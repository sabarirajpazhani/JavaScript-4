function checkEven(arr, callback){
    let result = [];
    for(let i of arr){
        if(callback(i)){
            result.push(i)
        }
    }
    return result;
}

function isEven(n){
    if(n%2==0){
        return true;
    }
}


const arr = [1,2,3,4,5,6,7,8,9,10];
console.log(checkEven(arr, isEven));


//Closure function
function counter() {
    let count = 0;

    return{
        increase: (function(){
            count++;
            return count;
        }),
        decrease: (function(){
            count--;
            return count;
        })
    }
}

const counting = counter();
console.log(counting.increase());
console.log(counting.increase());
console.log(counting.increase());
console.log(counting.decrease());