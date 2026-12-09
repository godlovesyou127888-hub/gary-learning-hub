(function(root){
class TouchGamepad{
 constructor(buttons,{enabled,move,jump}){this.buttons=buttons;this.enabled=enabled;this.move=move;this.jump=jump;this.pointers={left:new Set(),right:new Set(),jump:new Set()};for(const id of ['left','right','jump']){const b=buttons[id];b.addEventListener('pointerdown',e=>{e.preventDefault();if(!this.enabled())return;b.setPointerCapture(e.pointerId);this.pointers[id].add(e.pointerId);b.classList.add('pressed');if(id==='jump')this.jump();else this.sync()});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,e=>{this.pointers[id].delete(e.pointerId);b.classList.toggle('pressed',this.pointers[id].size>0);this.sync()});b.addEventListener('contextmenu',e=>e.preventDefault())}}
 sync(){this.move(this.pointers.left.size>0,this.pointers.right.size>0)}
 release(){for(const id of ['left','right','jump']){this.pointers[id].clear();this.buttons[id].classList.remove('pressed')}this.sync()}
}
root.TouchGamepad=TouchGamepad;if(typeof module!=='undefined')module.exports=TouchGamepad;
})(typeof window!=='undefined'?window:globalThis);
