const Qoutes = [{
        "qoute": "“Be yourself; everyone else is already taken.”",
        "author": "― Oscar Wilde",
    },
    {
        "qoute": "“So many books, so little time.”",
        "author": "― Frank Zappa",
    },
    {
        "qoute": "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
        "author": "― Albert Einstein",
    },
    {
        "qoute": "“Live as if you were to die tomorrow. Learn as if you were to live forever.”",
        "author": "― Mahatma Gandhi",
    },
    {
        "qoute": "“Without music, life would be a mistake.”",
        "author": "― Friedrich Nietzsche",
    },
    {
        "qoute": "“I am so clever that sometimes I don't understand a single word of what I am saying.”",
        "author": "― Abdullah Ashraf",
    },
    {
        "qoute": "“To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.”",
        "author": "― Ralph Waldo Emerson",
    },
    {
        "qoute": "“Here's to the crazy ones... the ones who do.”",
        "author": "― Steve Jobs",
    },
    {
        "qoute": "“I believe that everything happens for a reason. People change so that you can learn to let go, things go wrong so that you appreciate them when they're right, you believe lies so you eventually learn to trust no one but yourself, and sometimes good things fall apart so better things can fall together.”",
        "author": "― Marilyn Monroe",
    },
    {
        "qoute": "“It is better to be hated for what you are than to be loved for what you are not.”",
        "author": "― Andre Gide, Autumn Leaves",
    },
    {
        "qoute": "“Twenty years from now you will be more disappointed by the things that you didn't do than by the ones you did do. So throw off the bowlines. Sail away from the safe harbor. Catch the trade winds in your sails. Explore. Dream. Discover.”",
        "author": "― H. Jackson Brown Jr., P.S. I Love You",
    },
    {
        "qoute": "“We accept the love we think we deserve.”",
        "author": "― Stephen Chbosky, The Perks of Being a Wallflower",
    },
];

var playList = [...Qoutes];

function displayQoutes() {
    if (playList.length === 0) {
        document.querySelector('#Quote').textContent = "Qoutes has been ended today....";
        document.querySelector('#author').textContent = "";
        return;
    }
    const index = Math.floor(Math.random() * playList.length);
    document.querySelector('#Quote').textContent = playList[index].qoute;
    document.querySelector('#author').textContent = playList[index].author;
    playList.splice(index, 1);
}