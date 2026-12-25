(function(root){'use strict';
// Spine 175: source frames / 30 / (act[6] / JH_TIME_SPEED).
// Wait uses act[6] as a frame COUNT, not an animation playback speed.
// Pinned enum 2826995b sets JH_TIME_SPEED=1.
function phase(p){const speed=Number(p.raw['6'])||1;const idle=/^attack_idle\d+$/.test(p.reference||'');const duration=p.command==='wait'?Number(p.raw['6']||0)/30:p.frame.time!=null?p.frame.time/30/speed:1/speed;return {...p,idle,speed:p.command==='wait'?1:speed,start:(p.frame.begin_z||0)/30,duration,hit:p.frame.timedot==null?null:p.frame.timedot/30/speed,weight:Number(p.raw['5'])||0};}
function compile(action){if(!action)throw Error('原配置未给出动作序列');return action.phases.map(p=>{const out=phase(p);if(p.command==='animation'&&!p.animation&&!out.idle)throw Error('原动作未解析 '+p.reference);return out;});}
// Original spine prototype 169: move[1]/30 delay, move[2]/30 duration,
// move[3:4] displacement; move[5] 1 = fade in, 2 = fade out.
function movement(raw){return raw?{delay:Number(raw['1']||0)/30,duration:Number(raw['2']||0)/30,x:Number(raw['3']||0),y:Number(raw['4']||0),fade:Number(raw['5']||0)}:null;}
const api={phase,compile,movement};if(typeof module!=='undefined')module.exports=api;else root.BattleLabTimeline=api;
})(globalThis);
