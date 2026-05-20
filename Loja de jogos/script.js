const formatarMoeda = (valor) => {
    return new Intl.NumberFormat('pt-br', {style: 'currency', currency: 'BRL'}).format(valor);
};

const jogos = [
    {nome: "The Witcher 3: Wild", categoria: "RPG", preco: 149.90},
    {nome: "Hollow Knight", categoria: "Metroidvania", preco: 46.99},
    {nome: "Elden Ring", categoria: "RPG de Ação", preco: 249.00},
    {nome: "Stardew Valley", categoria: "Simulação", preco: 24.99},
    {nome: "Cyberpunk 2077", categoria: "RPG", preco: 199.90}
];

const containerCatalogo = document.getElementById('catalogo-jogos');

jogos.forEach(jogo => {
    containerCatalogo.innerHTML += `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm">
                <div class="card-body">
                    <h5 class="card-title">${jogo.nome}</h5>
                    <h6 class="card-subtitle mb-2 text-muted">${jogo.categoria}</h6>
                    <p class="card-text fw-bold mt-3">${formatarMoeda(jogo.preco)}</p>
                </div>
            </div>
        </div>
    `;
});

const containerPromocao = document.getElementById('promocao-jogos');

const jogosComDesconto = jogos.map(jogo => {
    return {
        nome: jogo.nome,
        precoOriginal: jogo.preco,
        precoNovo: jogo.preco * 0.80
    };
});

jogosComDesconto.forEach(jogo => {
    containerPromocao.innerHTML += `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm border-success">
                <div class="card-body">
                    <h5 class="card-title text-success">${jogo.nome}</h5>
                    <p class="card-text mb-0 text-decoration-line-through text-muted">
                        De: ${formatarMoeda(jogo.precoOriginal)}
                    </p>
                    <p class="card-text fw-bold text-success fs-5">
                        Por: ${formatarMoeda(jogo.precoNovo)}
                    </p>
                </div>
            </div>
        </div    
    `;
});

const containerFiltrados = document.getElementById('filtrados-jogos');

const jogosAcimaDe100 = jogos.filter(jogo => jogo.preco > 100);

jogosAcimaDe100.forEach(jogo => {
    containerFiltrados.innerHTML += `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100 shadow-sm border-danger">
                <div class="card-body">
                    <h5 class="card-title">${jogo.nome}</h5>
                    <h6 class="card-subtitle mb-0 text-muted">${jogo.categoria}</h6>
                    <p class="card-text fw-bold text-danger mt-3">${formatarMoeda(jogo.preco)}</p>
                </div>
            </div>
        </div>
    `;
});