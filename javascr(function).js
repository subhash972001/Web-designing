<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Document</title>
  <style>
    nav{
      background-color:red
      color: white;
      position: sticky;
      top: 0;
    }
  </style>
 
</head>
<body>
  <h1 id="demo">Hello website</h1>
  <img src="img.jpg" id="image" width="100px" height="100px"></img>
  
  
   <button onclick="changeContent()">Change Content</button>
   <button onclick="changeContent()">Test</button>
   <button onclick="add(10, 3)">Add 2 numbers</button>
   <button onclick="sub(20, 10)">Sub 2 numbers</button>


   <script>
    function changeContent(){
      document.getElementById('demo').innerHTML = 'Good morning'
      document.getElementById('demo').style.color = 'red'
      document.getElementById('demo').style.backgroundColor = 'cyan'
      document.getElementById('demo').id = 'demo123'
      document.getElementById('image').src = '/Users/pavithrakj/Documents/download.jpeg'
      console.log(add(4, 8))
      console.log(sub(5, 2))
    }

    {/* //() to pass arguments and receive parameters */}

    var sum = add(10, 20)   // passing arguments
    console.log(sum)

    {/* //this method is used to add 2 number */}
    function add(a, b){   //receiving parameters
      var c = a + b;
      return c;
    }

    var minus = sub(50, 30)
    console.log(minus)

    function sub(x, y){
      var z = x - y
      return z
    }

    //return will be the last statment in the function 
    //we can return the value from calling function to called function
  </script>
  <script src="script.js"></script>
 
</body>
</html>


