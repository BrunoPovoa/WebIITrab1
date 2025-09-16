import { select, insert, remove, update, findById } from "../config/db.js"

// UTILIZANDO UM CONTROLLER SEM CLASSES
export function mostraListaUsuarios(req, res) {
    const filtros = req.query;

    let usuarios = select(filtros);

    usuarios.sort((a,b) => a.name.localeCompare(b.name));

    // Paginacao
    const paginaAtual = parseInt(req.query.page) || 1;
    const itensPorPagina = 2;

    // Calcula o total de paginas
    const totalDeItens = usuarios.length;
    const totalDePaginas = Math.ceil(totalDeItens / itensPorPagina);

    // Separa o array pra mostrar só os itens da pagina atual
    const inicio = (paginaAtual - 1) * itensPorPagina;
    const fim = inicio + itensPorPagina;
    const usuariosDaPagina = usuarios.slice(inicio, fim);


    res.render("users-lista", {
        usuarios: usuariosDaPagina,
        filtrosAtuais: filtros,
        paginacao: {
            totalDeItens,
            totalDePaginas,
            paginaAtual,
            itensPorPagina
        }
    });
}

export function mostraPaginaCriacaoUsuario(req, res) {
    res.render('users-criar');
}

export function criarUsuario(req, res) {
    const {name, email, role, status, password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
        return res.send("Passwords do not match");
    }

    const newUser = insert({
        name,
        email,
        role,
        status,
        username: "@" + name.toLowerCase().split(" ")[0],
    });

    console.log("Usuário criado:", newUser);
    res.redirect("/users/lista");
}

export function deletarUsuario(req, res) {

    const id = parseInt(req.params.id, 10);

    const user = findById(id);

    //Verifica se existe
    if (!user) {
        return res.status(404).send("Usuário não encontrado.");
    }

    //Verifica se é ADMIN (não pode deletar ADMINs)
    if (user.role === 'ADMIN') {
        return res.status(403).send("Não é permitido deletar usuários administradores.");
    }

    //Tenta Remover pelo ID
    const deleted = remove(id);

    //Mensagem de erro caso não consiga deletar
    if (!deleted) {
        return res.status(404).send("Usuario nao encontrado");
    }

    res.redirect("/users/lista");
}

export function mostrarPaginaEdicaoUsuario(req, res) {

    const id = parseInt(req.params.id, 10);
    const user = findById(id);

    if (!user) {
        return res.status(404).send("Usuario nao encontrado");
    }

    res.render('users-editar', { user });
}

export function editarUsuario(req, res) {
    const id = parseInt(req.params.id, 10);
    const dadosAtualizados = req.body; //Pega os dados do formularoi

    const sucesso = update(id, dadosAtualizados);

    if (!sucesso) {
        return res.status(404).send("Erro ao tentar atualizar o usuário.");
    }

    res.redirect("/users/lista");
}

export function exportarUsuariosCSV(req, res) {
    const filtros = req.query;
    const usuarios = select(filtros);

    const cabecalho = 'ID,Name,Email,Role,Status,Username,CreatedAt\n';

    const linhas = usuarios.map(user => {
        return `${user.id},"${user.name}","${user.email}","${user.role}","${user.status}","${user.username}","${user.createdAt}"`;
    });

    const conteudoCSV = cabecalho + linhas.join('\n');

    const dataAtual = new Date().toISOString().slice(0, 10); // Formato YYYY-MM-DD
    const nomeArquivo = `usuarios-${dataAtual}.csv`;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${nomeArquivo}"`);

    res.status(200).send(conteudoCSV);
}