const db = [
    {
        id: 1,
        name: "Vinicius Fritzen Machado",
        username: "@vfmachado",
        role: "ADMIN",
        status: "ACTIVE",
        email: "vinicius.machado@riogrande.ifrs.edu.br",
        createdAt: "2025-07-04"
    },
    {
        id: 2,
        name: "Theodoro Araujo Fritzen",
        username: "@theo",
        role: "ADMIN",
        status: "DELETED",
        email: "theo.fritzen@example.com",
        createdAt: "2025-05-18"
    },
    {
        id: 3,
        name: "David Maiato",
        username: "@david",
        role: "VIEWER",
        status: "INACTIVE",
        email: "david.maioto@aluno.riogrande.ifrs.edu.br",
        createdAt: "2024-12-01"
    }
];

export function findById(id) {
    return db.find(user => user.id === id); 
}

//retorna todos ou soh os que batem com o filtro
export function select(filtros) {
    let usuariosFiltrados = db; // Mostra todos

    // Filtro por nome
    if (filtros && filtros.search) {
        usuariosFiltrados = usuariosFiltrados.filter(user => 
            user.name.toLowerCase().includes(filtros.search.toLowerCase())
        );
    }

    // Filtro por Role
    if (filtros && filtros.role) {
        usuariosFiltrados = usuariosFiltrados.filter(user => 
            user.role === filtros.role
        );
    }

    // Filtro por Status
    if (filtros && filtros.status) {
        usuariosFiltrados = usuariosFiltrados.filter(user => 
            user.status === filtros.status
        );
    }
    
    return usuariosFiltrados;
}


export function insert(user) {
    let newId = 1;
    for (let i = 0; i < db.length; i++) {
        if (db[i].id >= newId) {
            newId = db[i].id + 1;
        }
    }

    const today = new Date();
    const createdAt = today.toISOString().split("T")[0];

    const newUser = {
        id: newId,
        createdAt: createdAt,
        name: user.name,
        username: user.username,
        role: user.role,
        status: user.status,
        email: user.email
    };

    db.push(newUser);
    return newUser;
}


export function update(id, updates) {
    for (let i = 0; i < db.length; i++) {
        if (db[i].id === id) {
            for (let key in updates) {
                db[i][key] = updates[key];
            }
            return db[i];
        }
    }
    return null;
}


export function remove(id) {
    for (let i = 0; i < db.length; i++) {
        if (db[i].id === id) {
            db.splice(i, 1);
            return true;
        }
    }
    return false;
}
