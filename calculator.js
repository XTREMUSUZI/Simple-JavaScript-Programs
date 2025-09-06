function calc(x,y,operation){
  if (operation=="addition"){
    return x+y;
  } else if(operation=="subtraction"){
    return x-y;
  } else if(operation=="multiplication"){
    return x*y;
  } else if(operation=="division"){
    return x/y;
  } else{
    return "invalid operation";
  }
}
