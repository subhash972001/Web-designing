const accessKey = "RZW5nhMtkXI4EmpVUgBGsNO-mMD19r0THRib_fCpp1Y"

const formEL = document.querySelector("form")
const searchInputEL = document.getElementNyId("search-input")
const searchResultsEL = document.querySelector(".search-results")
const showMoreButton = document.getElementById("show-more-button")



let inputData= "";
let page = 1;
async function searchImages(){
    inputData = searchInputEL.value;

    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
console.log(url);
const response = await fetch(url);
const data = await response.json();
if(page ==1){
searchresultsEl.innerHTML = "";
}

const results = data.results;

if(page >1){
    showmoreButton.style.display = block;
}
console.log(results)
}

formEL.addEventListener("submit", (event)=>{
event.preventDefault();
   page = 1;
    searchImages();
});