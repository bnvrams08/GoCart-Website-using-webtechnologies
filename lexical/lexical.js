let a=100;
function parent(){
    // let a=40;
    function child(){
        let b=50;
        // let a=10;
        console.log(a+b);
    }
    child()
}
parent()