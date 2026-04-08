const cards = [
  {
    banner: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    title: "First Item",
    description: "This is the description of the first item."
  },
  {
    banner: "https://images.pexels.com/photos/414171/pexels-photo-414171.jpeg",
    title: "Second Item",
    description: "This is the description of the second item."
  },
  {
    banner: "https://tse3.mm.bing.net/th/id/OIP.zukKEUyBscBghyHw98DWpgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    title: "Third Item",
    description: "This is the description of the third item."
  },
  {
    banner: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg",
    title: "Fourth Item",
    description: "This is the description of the fourth item."
  }
];

console.log(cards);
var container=document.querySelector("#container")
var btn=document.querySelector("#btn")
btn.addEventListener("click",()=>
{
    cards.forEach((card)=>
    {
        let divEle=document.createElement('div')
        divEle.classList.add('card')
        let imgEle,h2Ele,pElem
        imgEle=document.createElement('img')
        imgEle.src=card.banner
        h2Ele=document.createElement('h2')
        h2Ele.textContent=card.title
        pElem=document.createElement('p')
        pElem.textContent=card.description
        divEle.appendChild(imgEle)
        divEle.appendChild(h2Ele)
        divEle.appendChild(pElem)
        container.appendChild(divEle)
    })
})