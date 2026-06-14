const text = `So dear Jana,
It's officially June and today is your special day.
Here are a few things about you that you probably don't even realize:
how much importance and value you hold in someone else's life. ❤️
Someone said, "When God wants to bless you, He sends a June guy into your life." ❤️
And it's literally true. I have no reason to give up on you.
Even if you show me the worst part of yourself, I'll still be here.
I don't care how hard things get or how bad your mood is sometimes,
I'll still choose you in every lifetime. 💜
I'm naturally a distant person, so if I talk to you daily,
you must be someone I feel is very worthy of my time. 🥹
Thank you so much for always knowing how to make me laugh,
listening to me, making me feel safe, accepting me as I am,
never giving up on me, always being there when I need you,
and for everything. 😭❤️ It means a lot. ❤️
I pray that God heals you from the things
you may be secretly carrying alone.
You deserve to have a peaceful life. Ameen.
You are enough.
You are worth it.
And you are loved.
You don't have to carry everything in silence
just to be seen as strong.
Your feelings matter.
And so do you. ❤️
And always remember one thing:
I'm here for you forever. ❤️✨`;
let i = 0;
const letterText = document.getElementById("letterText");

setTimeout(() => {
    const type = setInterval(() => {
        letterText.innerHTML += text[i] === "\n" ? "<br>" : text[i];
        i++;

        if(i >= text.length){
            clearInterval(type);
        }
    }, 25);
}, 1800);