
// INFORMAÇÕES DOS FILMES

const filmes = {

    "como-eu-era": {
        titulo: "Como Eu Era Antes de Você",
        classificacao: "12 anos",
        duracao: "1h 50min",
        genero: "Drama / Romance",
        sinopse: "Louisa Clark começa a trabalhar como cuidadora de Will Traynor, um jovem que ficou tetraplégico após um acidente. Apesar das diferenças entre os dois, eles desenvolvem uma relação especial que transforma suas vidas e faz com que enxerguem o mundo de outra maneira.",
        trailer: "https://www.youtube.com/watch?v=PnqUs3xiAVI"
    },

    "culpa-estrelas": {
        titulo: "A Culpa é das Estrelas",
        classificacao: "12 anos",
        duracao: "2h 07min",
        genero: "Drama / Romance",
        sinopse: "Hazel Grace é uma adolescente que enfrenta problemas de saúde e conhece Augustus Waters em um grupo de apoio. Os dois se apaixonam e começam uma jornada marcada por descobertas, sonhos e momentos que mudam a maneira como enxergam a vida.",
        trailer: "https://www.youtube.com/watch?v=lFOOZJ1UChg"
    },

    "10-coisas": {
        titulo: "10 Coisas que Eu Odeio em Você",
        classificacao: "12 anos",
        duracao: "1h 37min",
        genero: "Comédia / Romance",
        sinopse: "Bianca deseja namorar, mas seu pai estabelece uma condição: sua irmã mais velha, Kat, precisa começar a sair com alguém primeiro. Para isso, um plano é organizado para aproximar Kat de Patrick, um rapaz misterioso que acaba despertando sentimentos inesperados.",
        trailer: "https://youtu.be/tD76OqlJRwQ?si=s-may0ga8FysO7A0"
    },

    "diario-paixao": {
        titulo: "Diário de uma Paixão",
        classificacao: "12 anos",
        duracao: "2h 04min",
        genero: "Drama / Romance",
        sinopse: "Noah e Allie são dois jovens de realidades diferentes que se apaixonam durante o verão. Apesar das dificuldades e da passagem dos anos, a história dos dois demonstra como um grande amor pode permanecer presente mesmo diante das mudanças da vida.",
        trailer: "https://youtu.be/DyfWPxB1pZM?si=lSsG0ctpgZ-5fMq0"
    },

    "esqueceram": {
        titulo: "Esqueceram de Mim",
        classificacao: "12 anos",
        duracao: "1h 43min",
        genero: "Comédia / Família",
        sinopse: "Kevin McCallister é um garoto que acaba sendo esquecido em casa enquanto sua família viaja durante o Natal. Sozinho, ele aproveita a liberdade, mas precisa usar sua criatividade e inteligência para proteger sua residência de dois ladrões atrapalhados.",
        trailer: "https://youtu.be/dzdpqRGA1qc?si=JKDP0ONSY1a2ECIg"
    },

    "guardioes": {
        titulo: "Guardiões da Galáxia",
        classificacao: "12 anos",
        duracao: "2h 01min",
        genero: "Ação / Ficção científica",
        sinopse: "Peter Quill, um aventureiro espacial, acaba se envolvendo em uma disputa pelo controle de um poderoso objeto. Para enfrentar uma grande ameaça, ele precisa unir forças com um grupo de criminosos e personagens incomuns, formando uma equipe improvável de heróis.",
        trailer: "https://youtu.be/8VN_l57QWyQ?si=xRO_oAczRwjsKIaO"
    },

    "meninas-malvadas": {
        titulo: "Meninas Malvadas",
        classificacao: "12 anos",
        duracao: "1h 37min",
        genero: "Comédia",
        sinopse: "Cady Heron passou grande parte da infância estudando em casa e agora precisa enfrentar os desafios de uma escola tradicional. Ao se aproximar do grupo das garotas mais populares, ela descobre um universo de rivalidades, fofocas e disputas sociais.",
        trailer: "https://youtu.be/EMzEmGfTuM4?si=_n0AKhx3cIOFss9w"
    },

    "gente-grande": {
        titulo: "Gente Grande",
        classificacao: "12 anos",
        duracao: "1h 42min",
        genero: "Comédia",
        sinopse: "Cinco amigos de infância se reencontram anos depois para passar um feriado juntos com suas famílias. Durante a viagem, eles revivem antigas lembranças, enfrentam situações engraçadas e descobrem que a amizade continua a mesma, mesmo depois de adultos.",
        trailer: "https://youtu.be/HKVve_VSz58?si=FdN8j-CxLyFdSrwL"
    },

    "jogos-vorazes": {
        titulo: "Jogos Vorazes: Em Chamas",
        classificacao: "14 anos",
        duracao: "2h 26min",
        genero: "Ação / Ficção científica",
        sinopse: "Após vencer os Jogos Vorazes, Katniss Everdeen e Peeta Mellark são obrigados a participar de uma turnê pelos distritos. Entretanto, a atitude de Katniss desperta esperança entre a população e ameaça o poder da Capital, levando os dois a enfrentarem uma nova competição.",
        trailer: "https://youtu.be/joPveEKnxaw?si=-xLvCfieuLtG-rW0"
    },

    "vingadores": {
        titulo: "Os Vingadores",
        classificacao: "12 anos",
        duracao: "2h 23min",
        genero: "Ação / Ficção científica",
        sinopse: "Quando uma ameaça coloca a humanidade em perigo, Nick Fury reúne alguns dos maiores heróis do planeta. Homem de Ferro, Capitão América, Thor, Hulk, Viúva Negra e Gavião Arqueiro precisam superar suas diferenças para proteger o mundo.",
        trailer: "https://youtu.be/xy9Wntkb7KU?si=ybclGfPjRs2T9SGv"
    },

    "xmen": {
        titulo: "X-Men 2",
        classificacao: "12 anos",
        duracao: "2h 14min",
        genero: "Ação / Ficção científica",
        sinopse: "Após um ataque contra o presidente dos Estados Unidos, os mutantes passam a enfrentar uma ameaça ainda maior. Enquanto o preconceito contra eles aumenta, os X-Men precisam unir forças até mesmo com antigos inimigos para proteger sua espécie.",
        trailer: "https://youtu.be/yElrPpaDOxE?si=Bh969dC_wYL83GBZ"
    },

    "homem-ferro": {
        titulo: "Homem de Ferro",
        classificacao: "12 anos",
        duracao: "2h 06min",
        genero: "Ação / Ficção científica",
        sinopse: "Tony Stark é um empresário e inventor milionário que tem sua vida transformada após ser capturado durante uma viagem. A experiência o faz repensar suas escolhas e desenvolver uma armadura tecnológica que se torna sua principal ferramenta para combater ameaças.",
        trailer: "https://youtu.be/8ugaeA-nMTc?si=04PSti1r1TEVAwqR"
    },

    "corra": {
        titulo: "Corra!",
        classificacao: "16 anos",
        duracao: "1h 44min",
        genero: "Terror / Suspense",
        sinopse: "Chris decide visitar a família de sua namorada, Rose, durante um fim de semana. Inicialmente, tudo parece normal, mas comportamentos estranhos e acontecimentos cada vez mais inquietantes fazem com que ele desconfie de que existe algo muito errado naquele lugar.",
        trailer: "https://youtu.be/mDGV5UucTu8?si=F9BTR8DZzyUtef9Z"
    },

    "hereditario": {
        titulo: "Hereditário",
        classificacao: "16 anos",
        duracao: "2h 07min",
        genero: "Terror / Drama",
        sinopse: "Após a morte da avó, a família Graham começa a vivenciar acontecimentos misteriosos e perturbadores. Enquanto tenta compreender os segredos deixados pela matriarca, a família descobre que seu passado esconde algo muito mais assustador do que imaginava.",
        trailer: "https://youtu.be/Ui13PlmyZhQ?si=5tY3s2INVbiMW9eU"
    },

    "invocacao": {
        titulo: "Invocação do Mal 1",
        classificacao: "16 anos",
        duracao: "1h 52min",
        genero: "Terror / Suspense",
        sinopse: "Os investigadores paranormais Ed e Lorraine Warren são chamados para ajudar uma família que está enfrentando acontecimentos inexplicáveis em sua nova casa. Ao investigar o local, eles descobrem uma presença sobrenatural que ameaça todos os moradores.",
        trailer: "https://youtu.be/GQrrXceHn2E?si=qGM5Et_c7wrWE09Y"
    },

    "it": {
        titulo: "It: A Coisa",
        classificacao: "16 anos",
        duracao: "2h 15min",
        genero: "Terror",
        sinopse: "Em uma pequena cidade, um grupo de crianças começa a investigar o desaparecimento de moradores e descobre a existência de uma criatura assustadora que assume a aparência de um palhaço chamado Pennywise. Juntos, eles precisam enfrentar seus maiores medos.",
        trailer: "https://youtu.be/dD264ZjfKlk?si=HKv76P6JO7wC5adO"
    },

    "interestelar": {
        titulo: "Interestelar",
        classificacao: "10 anos",
        duracao: "2h 49min",
        genero: "Ficção científica / Drama",
        sinopse: "Em um futuro no qual a Terra enfrenta graves problemas ambientais, um grupo de exploradores parte em uma missão espacial em busca de um novo planeta habitável. Durante a jornada, eles enfrentam desafios que envolvem o espaço, o tempo e os limites da humanidade.",
        trailer: "https://youtu.be/UpGFBQOrZmQ?si=ei1-1b5FMac3xLzW"
    },

    "oppenheimer": {
        titulo: "Oppenheimer",
        classificacao: "16 anos",
        duracao: "3h 00min",
        genero: "Drama / Histórico",
        sinopse: "O filme acompanha a trajetória do físico J. Robert Oppenheimer, responsável por liderar o desenvolvimento da primeira bomba atômica durante a Segunda Guerra Mundial. A história apresenta os desafios científicos, políticos e morais envolvidos nesse projeto histórico.",
        trailer: "https://youtu.be/uYPbbksJxIg?si=wQdXxfNAL5FGKLdI"
    },

    "quarteto": {
        titulo: "Quarteto Fantástico: Primeiros Passos",
        classificacao: "12 anos",
        duracao: "1h 55min",
        genero: "Ação / Ficção científica",
        sinopse: "Em uma realidade futurista inspirada nos anos 1960, Reed Richards, Sue Storm, Johnny Storm e Ben Grimm precisam equilibrar suas vidas pessoais com suas responsabilidades como heróis. Quando uma ameaça cósmica surge, o grupo precisa unir forças para proteger a humanidade.",
        trailer: "https://youtu.be/P273sRlm4tM?si=sK5r_qyxk8leilS3"
    },

    "mickey": {
        titulo: "Mickey 17",
        classificacao: "14 anos",
        duracao: "2h 17min",
        genero: "Ficção científica",
        sinopse: "Mickey Barnes participa de uma expedição para colonizar um planeta distante e assume uma função extremamente incomum: realizar tarefas perigosas e ser recriado sempre que morre. Porém, quando uma nova versão sua é produzida enquanto a anterior ainda está viva, sua missão se transforma em um grande problema.",
        trailer: "https://youtu.be/osYpGSz_0i4?si=XyNa_q7qAEbXxfIW"
    }

};


const botoesFilmes = document.querySelectorAll(".filme");
const modal = document.getElementById("modal-filme");
const botaoFechar = document.getElementById("fechar-card");

const tituloCard = document.getElementById("titulo-card");
const classificacaoCard = document.getElementById("classificacao-card");
const duracaoCard = document.getElementById("duracao-card");
const generoCard = document.getElementById("genero-card");
const sinopseCard = document.getElementById("sinopse-card");
const trailerFilme = document.getElementById("trailer-filme");


function pegarLinkTrailer(link) {
    if (!link) {
        return "";
    }

    const url = new URL(link);

    if (url.hostname.includes("youtube.com") && url.searchParams.has("v")) {
        return "https://www.youtube.com/embed/" + url.searchParams.get("v");
    }

    if (url.hostname.includes("youtu.be")) {
        return "https://www.youtube.com/embed/" + url.pathname.substring(1);
    }

    return "";
}

botoesFilmes.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const identificador = botao.dataset.filme;
        const filme = filmes[identificador];

        if (!filme) {
            return;
        }

        tituloCard.textContent = filme.titulo;
        classificacaoCard.textContent = filme.classificacao;
        duracaoCard.textContent = filme.duracao;
        generoCard.textContent = filme.genero;
        sinopseCard.textContent = filme.sinopse;

        trailerFilme.src = pegarLinkTrailer(filme.trailer);

        modal.classList.add("aberto");

    });

});


function fecharModal() {
    modal.classList.remove("aberto");
    trailerFilme.src = "";
}

botaoFechar.addEventListener("click", fecharModal);

modal.addEventListener("click", function(evento) {

    if (evento.target === modal) {
        fecharModal();
    }

});


const botaoTema = document.getElementById("tema");

botaoTema.addEventListener("click", function() {
    document.body.classList.toggle("tema-claro");
});
