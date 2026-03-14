let s="jkbfis@ml";
for(let i=0 ; i<s.length ; i++){
   s= s.replace(/[^a-zA-Z]/g,'');
}
console.log(s);