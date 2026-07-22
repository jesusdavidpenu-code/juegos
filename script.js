
const road=document.querySelector('.road'),player=document.getElementById('player');
const scoreEl=document.getElementById('score'),speedEl=document.getElementById('speed');
const lanes=[55,145,235];let lane=1,score=0,speed=5,over=false,enemies=[];
document.addEventListener('keydown',e=>{if(over)return;if(e.key==='ArrowLeft'&&lane>0)lane--;if(e.key==='ArrowRight'&&lane<2)lane++;player.style.left=lanes[lane]+'px';});
function enemy(){const d=document.createElement('div');d.className='enemy';d.style.left=lanes[Math.floor(Math.random()*3)]+'px';d.style.top='-120px';road.appendChild(d);enemies.push(d);}
setInterval(()=>{if(!over)enemy();},1200);
function hit(a,b){let r1=a.getBoundingClientRect(),r2=b.getBoundingClientRect();return!(r1.bottom<r2.top||r1.top>r2.bottom||r1.right<r2.left||r1.left>r2.right);}
function loop(){if(over)return;enemies.forEach((e,i)=>{let t=parseInt(e.style.top)+speed;e.style.top=t+'px';if(hit(player,e)){over=true;setTimeout(()=>{alert('Game Over\nPuntos: '+score);location.reload();},100);}if(t>700){e.remove();enemies.splice(i,1);score++;scoreEl.textContent=score;if(score%10===0){speed++;speedEl.textContent=speed;}}});requestAnimationFrame(loop);}
loop();
