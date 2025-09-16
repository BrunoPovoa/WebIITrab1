

export function logActions(req, res, next) {
    // Captura as informações da requisição ANTES de ela chegar na rota
    const ip = req.ip;
    const method = req.method;
    const url = req.originalUrl;
    const timestamp = new Date().toISOString();

    // Uma função especial para esconder senhas do corpo da requisição
    const sanitizeBody = (body) => {
        if (!body) {
            return null;
        }
        // Cria uma cópia para não alterar o body original
        const bodyCopy = { ...body }; 
        
        // Lista de chaves que queremos esconder
        const keysToHide = ['password', 'senha', 'confirmPassword'];

        keysToHide.forEach(key => {
            if (bodyCopy[key]) {
                bodyCopy[key] = '[HIDDEN]';
            }
        });

        return JSON.stringify(bodyCopy);
    };
    
    const payload = sanitizeBody(req.body);

    // O status code só fica disponível QUANDO a resposta é finalizada.
    // Por isso, escutamos o evento 'finish' do objeto 'res'.
    res.on('finish', () => {
        const statusCode = res.statusCode;
        
        // mensagem de log final
        const logMessage = `[${timestamp}] IP: ${ip} | ${method} ${url} | Status: ${statusCode} | Payload: ${payload}`;
        
        console.log(logMessage);
    });
    
    //segue o fluxo
    next();
}