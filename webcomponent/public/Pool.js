
/**
 * @class
 * @param {Array<Object>} objectArray 
 */
export default function Pool(objectArray){
    this.poolAvailable = objectArray; 
    this.poolActive = [];    
}
Pool.prototype.get = function(){
	const o = this.poolAvailable.pop();
	if(!o) return null;
    this.poolActive.push(o);
    return o;
}
Pool.prototype.release = function(o){
	this.poolActive.splice(this.poolActive.indexOf(o), 1);
	o.element.style.display = "none";
    this.poolAvailable.push(o);
}
Pool.prototype.put = function(o){
	this.poolActive.push(o);
}
