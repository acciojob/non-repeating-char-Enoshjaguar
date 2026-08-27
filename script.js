function firstNonRepeatedChar(str) {
 // Write your code here
	let map = new Map()
	let res=null
	for(let i=0;i<str.length;i++){
		if(map.has(str[i])){
			map.set(str[i].map.get(str[i])+1)
		}
		else{
			map.set(str[i],1)
		}
	}
	for(const [key,value] of map){
		if(value==1){
			res=key
			break
		}
	}
	return res
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
