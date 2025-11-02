// IIFE (즉시실행함수)
// 재귀함수
// 중첩함수
// 콜백함수

// const foo = () =>{
//     console.log('foo4');
// }

// foo();

(function foo() {
    console.log('foo4');
})(); //즉시실행 함수

function foo() {
    console.log('foo4');
    foo();
};//재귀함수

function foo() {
    function bar() {
        console.log('bar');
        
    };//재귀함수
    bar();
    console.log('foo4');
};//재귀함수

foo();