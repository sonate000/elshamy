function getApi(){
    var xhttp =new XMLHttpRequest;

    xhttp.onreadystatechange = function(){

      if(this.readyState==4 && this.status == 200 ){
          var result = this.responseText; // string
          
          var sokar = JSON.parse(result);// string to json (array oh opject)
          var ahmed = sokar.products; 
          console.log(ahmed);  
         var myText ='';
        for(var i=0; i< ahmed.length; i++){

            var cartoona = `<div class="col-md-4 text-center mb-5 ">
                    <img src="${ ahmed[i].images[0]}" class='w-100' style=height:350px>
                    <h5>${ ahmed[i].title}</h5>
                    <h6>${ ahmed[i].publisher}</h6>
                    <h6>${ ahmed[i].rating}</h6>
                    <h6>${ ahmed[i].price$}</h6>
    
                   </div>`;
                    myText = myText + cartoona
    
                }
                
                document.querySelector(".test").innerHTML = myText ;

      }
     
    }
   
    xhttp.open("GET" , "https://dummyjson.com/products",true );    
    xhttp.send()

}
getApi()