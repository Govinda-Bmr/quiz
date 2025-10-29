url = "https://dog.ceo/api/breeds/image/random";
let img = document.querySelector("img");

 async function getApi() {
   try{
     let result = await axios.get(url);
    console.log(result);
    img.src = result.data.message;
   }catch(e){
    console.log("erroer",e);

   }
}