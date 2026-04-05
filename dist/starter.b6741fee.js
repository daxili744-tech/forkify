var e,t,r,n,i,o,a,s,c,u,l,f,p,h,d,v=globalThis;function g(e){return e&&e.__esModule?e.default:e}var y={},m={},b=function(e){return e&&e.Math===Math&&e};m=b("object"==typeof globalThis&&globalThis)||b("object"==typeof window&&window)||b("object"==typeof self&&self)||b("object"==typeof v&&v)||b("object"==typeof m&&m)||function(){return this}()||Function("return this")();var _={},w={};_=!(w=function(e){try{return!!e()}catch(e){return!0}})(function(){return 7!==Object.defineProperty({},1,{get:function(){return 7}})[1]});var E={},S={};S=!w(function(){var e=(function(){}).bind();return"function"!=typeof e||e.hasOwnProperty("prototype")});var j=Function.prototype.call;E=S?j.bind(j):function(){return j.apply(j,arguments)};var k={}.propertyIsEnumerable,$=Object.getOwnPropertyDescriptor;r=$&&!k.call({1:2},1)?function(e){var t=$(this,e);return!!t&&t.enumerable}:k;var O={};O=function(e,t){return{enumerable:!(1&e),configurable:!(2&e),writable:!(4&e),value:t}};var L={},P={},x={},M=Function.prototype,T=M.call,A=S&&M.bind.bind(T,T),N={},F=(x=S?A:function(e){return function(){return T.apply(e,arguments)}})({}.toString),I=x("".slice);N=function(e){return I(F(e),8,-1)};var C=Object,D=x("".split);P=w(function(){return!C("z").propertyIsEnumerable(0)})?function(e){return"String"===N(e)?D(e,""):C(e)}:C;var q={},H={};H=function(e){return null==e};var R=TypeError;q=function(e){if(H(e))throw new R("Can't call method on "+e);return e},L=function(e){return P(q(e))};var B={},G={},U={},z={},W="object"==typeof document&&document.all;z=void 0===W&&void 0!==W?function(e){return"function"==typeof e||e===W}:function(e){return"function"==typeof e},U=function(e){return"object"==typeof e?null!==e:z(e)};var Y={},J={};J=function(e,t){var r;return arguments.length<2?(r=m[e],z(r)?r:void 0):m[e]&&m[e][t]};var K={};K=x({}.isPrototypeOf);var Q={},V={},X={},Z={},ee=m.navigator,et=ee&&ee.userAgent;Z=et?String(et):"";var er=m.process,en=m.Deno,ei=er&&er.versions||en&&en.version,eo=ei&&ei.v8;eo&&(i=(n=eo.split("."))[0]>0&&n[0]<4?1:+(n[0]+n[1])),!i&&Z&&(!(n=Z.match(/Edge\/(\d+)/))||n[1]>=74)&&(n=Z.match(/Chrome\/(\d+)/))&&(i=+n[1]),X=i;var ea=m.String;Q=(V=!!Object.getOwnPropertySymbols&&!w(function(){var e=Symbol("symbol detection");return!ea(e)||!(Object(e)instanceof Symbol)||!Symbol.sham&&X&&X<41}))&&!Symbol.sham&&"symbol"==typeof Symbol.iterator;var es=Object;Y=Q?function(e){return"symbol"==typeof e}:function(e){var t=J("Symbol");return z(t)&&K(t.prototype,es(e))};var ec={},eu={},el={},ef=String;el=function(e){try{return ef(e)}catch(e){return"Object"}};var ep=TypeError;eu=function(e){if(z(e))return e;throw new ep(el(e)+" is not a function")},ec=function(e,t){var r=e[t];return H(r)?void 0:eu(r)};var eh={},ed=TypeError;eh=function(e,t){var r,n;if("string"===t&&z(r=e.toString)&&!U(n=E(r,e))||z(r=e.valueOf)&&!U(n=E(r,e))||"string"!==t&&z(r=e.toString)&&!U(n=E(r,e)))return n;throw new ed("Can't convert object to primitive value")};var ev={},eg={},ey={};ey=!1;var em={},eb=Object.defineProperty;em=function(e,t){try{eb(m,e,{value:t,configurable:!0,writable:!0})}catch(r){m[e]=t}return t};var e_="__core-js_shared__",ew=eg=m[e_]||em(e_,{});(ew.versions||(ew.versions=[])).push({version:"3.49.0",mode:ey?"pure":"global",copyright:"© 2013–2025 Denis Pushkarev (zloirock.ru), 2025–2026 CoreJS Company (core-js.io). All rights reserved.",license:"https://github.com/zloirock/core-js/blob/v3.49.0/LICENSE",source:"https://github.com/zloirock/core-js"}),ev=function(e,t){return eg[e]||(eg[e]=t||{})};var eE={},eS={},ej=Object;eS=function(e){return ej(q(e))};var ek=x({}.hasOwnProperty);eE=Object.hasOwn||function(e,t){return ek(eS(e),t)};var e$={},eO=0,eL=Math.random(),eP=x(1.1.toString);e$=function(e){return"Symbol("+(void 0===e?"":e)+")_"+eP(++eO+eL,36)};var ex=m.Symbol,eM=ev("wks"),eT=Q?ex.for||ex:ex&&ex.withoutSetter||e$,eA=TypeError,eN=function(e){return eE(eM,e)||(eM[e]=V&&eE(ex,e)?ex[e]:eT("Symbol."+e)),eM[e]}("toPrimitive");G=function(e,t){if(!U(e)||Y(e))return e;var r,n=ec(e,eN);if(n){if(void 0===t&&(t="default"),r=E(n,e,t),!U(r)||Y(r))return r;throw new eA("Can't convert object to primitive value")}return void 0===t&&(t="number"),eh(e,t)},B=function(e){var t=G(e,"string");return Y(t)?t:t+""};var eF={},eI={},eC=m.document,eD=U(eC)&&U(eC.createElement);eI=function(e){return eD?eC.createElement(e):{}},eF=!_&&!w(function(){return 7!==Object.defineProperty(eI("div"),"a",{get:function(){return 7}}).a});var eq=Object.getOwnPropertyDescriptor;t=_?eq:function(e,t){if(e=L(e),t=B(t),eF)try{return eq(e,t)}catch(e){}if(eE(e,t))return O(!E(r,e,t),e[t])};var eH={},eR={};eR=_&&w(function(){return 42!==Object.defineProperty(function(){},"prototype",{value:42,writable:!1}).prototype});var eB={},eG=String,eU=TypeError;eB=function(e){if(U(e))return e;throw new eU(eG(e)+" is not an object")};var ez=TypeError,eW=Object.defineProperty,eY=Object.getOwnPropertyDescriptor,eJ="enumerable",eK="configurable",eQ="writable";o=_?eR?function(e,t,r){if(eB(e),t=B(t),eB(r),"function"==typeof e&&"prototype"===t&&"value"in r&&eQ in r&&!r[eQ]){var n=eY(e,t);n&&n[eQ]&&(e[t]=r.value,r={configurable:eK in r?r[eK]:n[eK],enumerable:eJ in r?r[eJ]:n[eJ],writable:!1})}return eW(e,t,r)}:eW:function(e,t,r){if(eB(e),t=B(t),eB(r),eF)try{return eW(e,t,r)}catch(e){}if("get"in r||"set"in r)throw new ez("Accessors not supported");return"value"in r&&(e[t]=r.value),e},eH=_?function(e,t,r){return o(e,t,O(1,r))}:function(e,t,r){return e[t]=r,e};var eV={},eX={},eZ=Function.prototype,e0=_&&Object.getOwnPropertyDescriptor,e1=eE(eZ,"name"),e2=e1&&(!_||_&&e0(eZ,"name").configurable),e4={},e3=x(Function.toString);z(eg.inspectSource)||(eg.inspectSource=function(e){return e3(e)}),e4=eg.inspectSource;var e5={},e7={},e8=m.WeakMap;e7=z(e8)&&/native code/.test(String(e8));var e6={},e9=ev("keys");e6=function(e){return e9[e]||(e9[e]=e$(e))};var te={};te={};var tt="Object already initialized",tr=m.TypeError,tn=m.WeakMap;if(e7||eg.state){var ti=eg.state||(eg.state=new tn);ti.get=ti.get,ti.has=ti.has,ti.set=ti.set,a=function(e,t){if(ti.has(e))throw new tr(tt);return t.facade=e,ti.set(e,t),t},s=function(e){return ti.get(e)||{}},c=function(e){return ti.has(e)}}else{var to=e6("state");te[to]=!0,a=function(e,t){if(eE(e,to))throw new tr(tt);return t.facade=e,eH(e,to,t),t},s=function(e){return eE(e,to)?e[to]:{}},c=function(e){return eE(e,to)}}var ta=(e5={set:a,get:s,has:c,enforce:function(e){return c(e)?s(e):a(e,{})},getterFor:function(e){return function(t){var r;if(!U(t)||(r=s(t)).type!==e)throw new tr("Incompatible receiver, "+e+" required");return r}}}).enforce,ts=e5.get,tc=String,tu=Object.defineProperty,tl=x("".slice),tf=x("".replace),tp=x([].join),th=_&&!w(function(){return 8!==tu(function(){},"length",{value:8}).length}),td=String(String).split("String"),tv=eX=function(e,t,r){"Symbol("===tl(tc(t),0,7)&&(t="["+tf(tc(t),/^Symbol\(([^)]*)\).*$/,"$1")+"]"),r&&r.getter&&(t="get "+t),r&&r.setter&&(t="set "+t),(!eE(e,"name")||e2&&e.name!==t)&&(_?tu(e,"name",{value:t,configurable:!0}):e.name=t),th&&r&&eE(r,"arity")&&e.length!==r.arity&&tu(e,"length",{value:r.arity});try{r&&eE(r,"constructor")&&r.constructor?_&&tu(e,"prototype",{writable:!1}):e.prototype&&(e.prototype=void 0)}catch(e){}var n=ta(e);return eE(n,"source")||(n.source=tp(td,"string"==typeof t?t:"")),e};Function.prototype.toString=tv(function(){return z(this)&&ts(this).source||e4(this)},"toString"),eV=function(e,t,r,n){n||(n={});var i=n.enumerable,a=void 0!==n.name?n.name:t;if(z(r)&&eX(r,a,n),n.global)i?e[t]=r:em(t,r);else{try{n.unsafe?e[t]&&(i=!0):delete e[t]}catch(e){}i?e[t]=r:o(e,t,{value:r,enumerable:!1,configurable:!n.nonConfigurable,writable:!n.nonWritable})}return e};var tg={},ty={},tm={},tb={},t_={},tw={},tE=Math.ceil,tS=Math.floor;tw=Math.trunc||function(e){var t=+e;return(t>0?tS:tE)(t)},t_=function(e){var t=+e;return t!=t||0===t?0:tw(t)};var tj=Math.max,tk=Math.min;tb=function(e,t){var r=t_(e);return r<0?tj(r+t,0):tk(r,t)};var t$={},tO={},tL=Math.min;tO=function(e){var t=t_(e);return t>0?tL(t,0x1fffffffffffff):0},t$=function(e){return tO(e.length)};var tP=function(e){return function(t,r,n){var i,o=L(t),a=t$(o);if(0===a)return!e&&-1;var s=tb(n,a);if(e&&r!=r){for(;a>s;)if((i=o[s++])!=i)return!0}else for(;a>s;s++)if((e||s in o)&&o[s]===r)return e||s||0;return!e&&-1}},tx={includes:tP(!0),indexOf:tP(!1)}.indexOf,tM=x([].push);tm=function(e,t){var r,n=L(e),i=0,o=[];for(r in n)!eE(te,r)&&eE(n,r)&&tM(o,r);for(;t.length>i;)eE(n,r=t[i++])&&(~tx(o,r)||tM(o,r));return o};var tT=["constructor","hasOwnProperty","isPrototypeOf","propertyIsEnumerable","toLocaleString","toString","valueOf"].concat("length","prototype");u=Object.getOwnPropertyNames||function(e){return tm(e,tT)},l=Object.getOwnPropertySymbols;var tA=x([].concat);ty=J("Reflect","ownKeys")||function(e){var t=u(eB(e));return l?tA(t,l(e)):t},tg=function(e,r,n){for(var i=ty(r),a=0;a<i.length;a++){var s=i[a];eE(e,s)||n&&eE(n,s)||o(e,s,t(r,s))}};var tN={},tF=/#|\.prototype\./,tI=function(e,t){var r=tD[tC(e)];return r===tH||r!==tq&&(z(t)?w(t):!!t)},tC=tI.normalize=function(e){return String(e).replace(tF,".").toLowerCase()},tD=tI.data={},tq=tI.NATIVE="N",tH=tI.POLYFILL="P";tN=tI,y=function(e,r){var n,i,o,a,s,c=e.target,u=e.global,l=e.stat;if(n=u?m:l?m[c]||em(c,{}):m[c]&&m[c].prototype)for(i in r){if(a=r[i],o=e.dontCallGetSet?(s=t(n,i))&&s.value:n[i],!tN(u?i:c+(l?".":"#")+i,e.forced)&&void 0!==o){if(typeof a==typeof o)continue;tg(a,o)}(e.sham||o&&o.sham)&&eH(a,"sham",!0),eV(n,i,a,e)}};var tR={},tB={},tG=Function.prototype,tU=tG.apply,tz=tG.call;tB="object"==typeof Reflect&&Reflect.apply||(S?tz.bind(tU):function(){return tz.apply(tU,arguments)});var tW={},tY={},tJ=(tY=function(e){if("Function"===N(e))return x(e)})(tY.bind);tW=function(e,t){return eu(e),void 0===t?e:S?tJ(e,t):function(){return e.apply(t,arguments)}};var tK={};tK=J("document","documentElement");var tQ={};tQ=x([].slice);var tV={},tX=TypeError;tV=function(e,t){if(e<t)throw new tX("Not enough arguments");return e};var tZ={};tZ=/ipad|iphone|ipod/i.test(Z)&&/applewebkit/i.test(Z);var t0={},t1={},t2=function(e){return Z.slice(0,e.length)===e};t0="NODE"===(t1=t2("Bun/")?"BUN":t2("Cloudflare-Workers")?"CLOUDFLARE":t2("Deno/")?"DENO":t2("Node.js/")?"NODE":m.Bun&&"string"==typeof Bun.version?"BUN":m.Deno&&"object"==typeof Deno.version?"DENO":"process"===N(m.process)?"NODE":m.window&&m.document?"BROWSER":"REST");var t4=m.setImmediate,t3=m.clearImmediate,t5=m.process,t7=m.Dispatch,t8=m.Function,t6=m.MessageChannel,t9=m.String,re=0,rt={},rr="onreadystatechange";w(function(){f=m.location});var rn=function(e){if(eE(rt,e)){var t=rt[e];delete rt[e],t()}},ri=function(e){return function(){rn(e)}},ro=function(e){rn(e.data)},ra=function(e){m.postMessage(t9(e),f.protocol+"//"+f.host)};t4&&t3||(t4=function(e){tV(arguments.length,1);var t=z(e)?e:t8(e),r=tQ(arguments,1);return rt[++re]=function(){tB(t,void 0,r)},p(re),re},t3=function(e){delete rt[e]},t0?p=function(e){t5.nextTick(ri(e))}:t7&&t7.now?p=function(e){t7.now(ri(e))}:t6&&!tZ?(d=(h=new t6).port2,h.port1.onmessage=ro,p=tW(d.postMessage,d)):m.addEventListener&&z(m.postMessage)&&!m.importScripts&&f&&"file:"!==f.protocol&&!w(ra)?(p=ra,m.addEventListener("message",ro,!1)):p=rr in eI("script")?function(e){tK.appendChild(eI("script"))[rr]=function(){tK.removeChild(this),rn(e)}}:function(e){setTimeout(ri(e),0)});var rs=(tR={set:t4,clear:t3}).clear;y({global:!0,bind:!0,enumerable:!0,forced:m.clearImmediate!==rs},{clearImmediate:rs});var rc=tR.set,ru={},rl=m.Function,rf=/MSIE .\./.test(Z)||"BUN"===t1&&((e=m.Bun.version.split(".")).length<3||"0"===e[0]&&(e[1]<3||"3"===e[1]&&"0"===e[2]));ru=function(e,t){var r=t?2:1;return rf?function(n,i){var o=tV(arguments.length,1)>r,a=z(n)?n:rl(n),s=o?tQ(arguments,r):[],c=o?function(){tB(a,this,s)}:a;return t?e(c,i):e(c)}:e};var rp=m.setImmediate?ru(rc,!1):rc;y({global:!0,bind:!0,enumerable:!0,forced:m.setImmediate!==rp},{setImmediate:rp});var rh=function(e){var t,r=Object.prototype,n=r.hasOwnProperty,i=Object.defineProperty||function(e,t,r){e[t]=r.value},o="function"==typeof Symbol?Symbol:{},a=o.iterator||"@@iterator",s=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag";function u(e,t,r){return Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{u({},"")}catch(e){u=function(e,t,r){return e[t]=r}}function l(e,r,n,o){var a,s,c,u,l=Object.create((r&&r.prototype instanceof g?r:g).prototype);return i(l,"_invoke",{value:(a=e,s=n,c=new O(o||[]),u=p,function(e,r){if(u===h)throw Error("Generator is already running");if(u===d){if("throw"===e)throw r;return{value:t,done:!0}}for(c.method=e,c.arg=r;;){var n=c.delegate;if(n){var i=function e(r,n){var i=n.method,o=r.iterator[i];if(o===t)return(n.delegate=null,"throw"===i&&r.iterator.return&&(n.method="return",n.arg=t,e(r,n),"throw"===n.method))?v:("return"!==i&&(n.method="throw",n.arg=TypeError("The iterator does not provide a '"+i+"' method")),v);var a=f(o,r.iterator,n.arg);if("throw"===a.type)return n.method="throw",n.arg=a.arg,n.delegate=null,v;var s=a.arg;return s?s.done?(n[r.resultName]=s.value,n.next=r.nextLoc,"return"!==n.method&&(n.method="next",n.arg=t),n.delegate=null,v):s:(n.method="throw",n.arg=TypeError("iterator result is not an object"),n.delegate=null,v)}(n,c);if(i){if(i===v)continue;return i}}if("next"===c.method)c.sent=c._sent=c.arg;else if("throw"===c.method){if(u===p)throw u=d,c.arg;c.dispatchException(c.arg)}else"return"===c.method&&c.abrupt("return",c.arg);u=h;var o=f(a,s,c);if("normal"===o.type){if(u=c.done?d:"suspendedYield",o.arg===v)continue;return{value:o.arg,done:c.done}}"throw"===o.type&&(u=d,c.method="throw",c.arg=o.arg)}})}),l}function f(e,t,r){try{return{type:"normal",arg:e.call(t,r)}}catch(e){return{type:"throw",arg:e}}}e.wrap=l;var p="suspendedStart",h="executing",d="completed",v={};function g(){}function y(){}function m(){}var b={};u(b,a,function(){return this});var _=Object.getPrototypeOf,w=_&&_(_(L([])));w&&w!==r&&n.call(w,a)&&(b=w);var E=m.prototype=g.prototype=Object.create(b);function S(e){["next","throw","return"].forEach(function(t){u(e,t,function(e){return this._invoke(t,e)})})}function j(e,t){var r;i(this,"_invoke",{value:function(i,o){function a(){return new t(function(r,a){!function r(i,o,a,s){var c=f(e[i],e,o);if("throw"===c.type)s(c.arg);else{var u=c.arg,l=u.value;return l&&"object"==typeof l&&n.call(l,"__await")?t.resolve(l.__await).then(function(e){r("next",e,a,s)},function(e){r("throw",e,a,s)}):t.resolve(l).then(function(e){u.value=e,a(u)},function(e){return r("throw",e,a,s)})}}(i,o,r,a)})}return r=r?r.then(a,a):a()}})}function k(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function $(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function O(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(k,this),this.reset(!0)}function L(e){if(null!=e){var r=e[a];if(r)return r.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var i=-1,o=function r(){for(;++i<e.length;)if(n.call(e,i))return r.value=e[i],r.done=!1,r;return r.value=t,r.done=!0,r};return o.next=o}}throw TypeError(typeof e+" is not iterable")}return y.prototype=m,i(E,"constructor",{value:m,configurable:!0}),i(m,"constructor",{value:y,configurable:!0}),y.displayName=u(m,c,"GeneratorFunction"),e.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===y||"GeneratorFunction"===(t.displayName||t.name))},e.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,m):(e.__proto__=m,u(e,c,"GeneratorFunction")),e.prototype=Object.create(E),e},e.awrap=function(e){return{__await:e}},S(j.prototype),u(j.prototype,s,function(){return this}),e.AsyncIterator=j,e.async=function(t,r,n,i,o){void 0===o&&(o=Promise);var a=new j(l(t,r,n,i),o);return e.isGeneratorFunction(r)?a:a.next().then(function(e){return e.done?e.value:a.next()})},S(E),u(E,c,"Generator"),u(E,a,function(){return this}),u(E,"toString",function(){return"[object Generator]"}),e.keys=function(e){var t=Object(e),r=[];for(var n in t)r.push(n);return r.reverse(),function e(){for(;r.length;){var n=r.pop();if(n in t)return e.value=n,e.done=!1,e}return e.done=!0,e}},e.values=L,O.prototype={constructor:O,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach($),!e)for(var r in this)"t"===r.charAt(0)&&n.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=t)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var r=this;function i(n,i){return s.type="throw",s.arg=e,r.next=n,i&&(r.method="next",r.arg=t),!!i}for(var o=this.tryEntries.length-1;o>=0;--o){var a=this.tryEntries[o],s=a.completion;if("root"===a.tryLoc)return i("end");if(a.tryLoc<=this.prev){var c=n.call(a,"catchLoc"),u=n.call(a,"finallyLoc");if(c&&u){if(this.prev<a.catchLoc)return i(a.catchLoc,!0);else if(this.prev<a.finallyLoc)return i(a.finallyLoc)}else if(c){if(this.prev<a.catchLoc)return i(a.catchLoc,!0)}else if(u){if(this.prev<a.finallyLoc)return i(a.finallyLoc)}else throw Error("try statement without catch or finally")}}},abrupt:function(e,t){for(var r=this.tryEntries.length-1;r>=0;--r){var i=this.tryEntries[r];if(i.tryLoc<=this.prev&&n.call(i,"finallyLoc")&&this.prev<i.finallyLoc){var o=i;break}}o&&("break"===e||"continue"===e)&&o.tryLoc<=t&&t<=o.finallyLoc&&(o=null);var a=o?o.completion:{};return(a.type=e,a.arg=t,o)?(this.method="next",this.next=o.finallyLoc,v):this.complete(a)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),v},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.finallyLoc===e)return this.complete(r.completion,r.afterLoc),$(r),v}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var r=this.tryEntries[t];if(r.tryLoc===e){var n=r.completion;if("throw"===n.type){var i=n.arg;$(r)}return i}}throw Error("illegal catch attempt")},delegateYield:function(e,r,n){return this.delegate={iterator:L(e),resultName:r,nextLoc:n},"next"===this.method&&(this.arg=t),v}},e}({});try{regeneratorRuntime=rh}catch(e){"object"==typeof globalThis?globalThis.regeneratorRuntime=rh:Function("r","regeneratorRuntime = r")(rh)}let rd="https://forkify-api.jonas.io/api/v2/recipes/",rv=async function(e){try{let t=await Promise.race([fetch(e),new Promise(function(e,t){setTimeout(function(){t(Error("Request took too long! Timeout after 5 second"))},5e3)})]),r=await t.json();if(!t.ok)throw Error(`${r.message} (${t.status})`);return r}catch(e){throw e}},rg={recipe:{},search:{query:"",results:[],page:1,resultsPerPage:10}},ry=async function(e){try{let t=await rv(`${rd}${e}`);return rg.recipe={id:t.data.recipe.id,title:t.data.recipe.title,image:t.data.recipe.image,publisher:t.data.recipe.publisher,ingredients:t.data.recipe.ingredients,servings:t.data.recipe.servings,cookingTime:t.data.recipe.cooking_time,sourceUrl:t.data.recipe.source_url},rg.recipe}catch(e){throw console.error(`Error loading recipe: ${e.message}`),e}},rm=async function(e){try{rg.search.query=e;let t=await AJAX(`${rd}?search=${e}&key=${KEY}`);console.log(t),rg.search.results=t.data.recipes.map(e=>({id:e.id,title:e.title,publisher:e.publisher,image:e.image_url,...e.key&&{key:e.key}})),rg.search.page=1}catch(e){throw console.error(`${e} \u{1F4A5}\u{1F4A5}\u{1F4A5}\u{1F4A5}`),e}},rb=function(e=rg.search.page){rg.search.page=e;let t=(e-1)*rg.search.resultsPerPage,r=e*rg.search.resultsPerPage;return rg.search.results.slice(t,r)};var r_={};r_=import.meta.resolve("eyyUD");class rw{_data;render(e,t=!0){if(!e||Array.isArray(e)&&0===e.length)return this.renderError();this._data=e;let r=this._generateMarkup();if(!t)return r;this._clear(),this._parentElement.insertAdjacentHTML("afterbegin",r)}update(e){this._data=e;let t=this._generateMarkup(),r=Array.from(document.createRange().createContextualFragment(t).querySelectorAll("*")),n=Array.from(this._parentElement.querySelectorAll("*"));r.forEach((e,t)=>{let r=n[t];e.isEqualNode(r)||e.firstChild?.nodeValue.trim()===""||(r.textContent=e.textContent),e.isEqualNode(r)||Array.from(e.attributes).forEach(e=>r.setAttribute(e.name,e.value))})}_clear(){this._parentElement.innerHTML=""}renderSpinner(){let e=`
      <div class="spinner">
        <svg>
          <use href="${g(r_)}#icon-loader"></use>
        </svg>
      </div>
    `;this._clear(),this._parentElement.insertAdjacentHTML("afterbegin",e)}renderError(e=this._errorMessage){let t=`
      <div class="error">
        <div>
          <svg>
            <use href="${g(r_)}#icon-alert-triangle"></use>
          </svg>
        </div>
        <p>${e}</p>
      </div>
    `;this._clear(),this._parentElement.insertAdjacentHTML("afterbegin",t)}renderMessage(e=this._message){let t=`
      <div class="message">
        <div>
          <svg>
            <use href="${g(r_)}#icon-smile"></use>
          </svg>
        </div>
        <p>${e}</p>
      </div>
    `;this._clear(),this._parentElement.insertAdjacentHTML("afterbegin",t)}}class rE extends rw{_parentElement=document.querySelector(".recipe");_errorMessage="We could not find that recipe. Please try another one!";_message="";addHandlerRender(e){["hashchange","load"].forEach(t=>window.addEventListener(t,e))}addHandlerUpdateServings(e){this._parentElement.addEventListener("click",function(t){let r=t.target.closest(".btn--update-servings");if(!r)return;let{updateTo:n}=r.dataset;+n>0&&e(+n)})}addHandlerAddBookmark(e){this._parentElement.addEventListener("click",function(t){t.target.closest(".btn--bookmark")&&e()})}_generateMarkup(){return`
      <figure class="recipe__fig">
        <img src="${this._data.image}" alt="${this._data.title}" class="recipe__img" />
        <h1 class="recipe__title">
          <span>${this._data.title}</span>
        </h1>
      </figure>

      <div class="recipe__details">
        <div class="recipe__info">
          <svg class="recipe__info-icon">
            <use href="${g(r_)}#icon-clock"></use>
          </svg>
          <span class="recipe__info-data recipe__info-data--minutes">${this._data.cookingTime}</span>
          <span class="recipe__info-text">minutes</span>
        </div>
        <div class="recipe__info">
          <svg class="recipe__info-icon">
            <use href="${g(r_)}#icon-users"></use>
          </svg>
          <span class="recipe__info-data recipe__info-data--people">${this._data.servings}</span>
          <span class="recipe__info-text">servings</span>

          <div class="recipe__info-buttons">
            <button class="btn--tiny btn--update-servings" data-update-to="${this._data.servings-1}">
              <svg>
                <use href="${g(r_)}#icon-minus-circle"></use>
              </svg>
            </button>
            <button class="btn--tiny btn--update-servings" data-update-to="${this._data.servings+1}">
              <svg>
                <use href="${g(r_)}#icon-plus-circle"></use>
              </svg>
            </button>
          </div>
        </div>

        <div class="recipe__user-generated ${this._data.key?"":"hidden"}">
          <svg>
            <use href="${g(r_)}#icon-user"></use>
          </svg>
        </div>
        <button class="btn--round btn--bookmark">
          <svg class="">
            <use href="${g(r_)}#icon-bookmark${this._data.bookmarked?"-fill":""}"></use>
          </svg>
        </button>
      </div>

      <div class="recipe__ingredients">
        <h2 class="heading--2">Recipe ingredients</h2>
        <ul class="recipe__ingredient-list">
          ${this._data.ingredients.map(this._generateMarkupIngredient).join("")}
      </div>

      <div class="recipe__directions">
        <h2 class="heading--2">How to cook it</h2>
        <p class="recipe__directions-text">
          This recipe was carefully designed and tested by
          <span class="recipe__publisher">${this._data.publisher}</span>. Please check out
          directions at their website.
        </p>
        <a
          class="btn--small recipe__btn"
          href="${this._data.sourceUrl}"
          target="_blank"
        >
          <span>Directions</span>
          <svg class="search__icon">
            <use href="${g(r_)}#icon-arrow-right"></use>
          </svg>
        </a>
      </div>
    `}_generateMarkupIngredient(e){return`
    <li class="recipe__ingredient">
      <svg class="recipe__icon">
        <use href="${g(r_)}#icon-check"></use>
      </svg>
      <div class="recipe__quantity">${e.quantity}
      </div>
      <div class="recipe__description">
        <span class="recipe__unit">${e.unit}</span>
        ${e.description}
      </div>
    </li>
  `}}var rS=new rE;class rj{_parentEl=document.querySelector(".search");getQuery(){let e=this._parentEl.querySelector(".search__field").value;return this._clearInput(),e}_clearInput(){this._parentEl.querySelector(".search__field").value=""}addHandlerSearch(e){this._parentEl.addEventListener("submit",function(t){t.preventDefault(),e()})}}var rk=new rj,r$=new class extends rw{_parentElement="";_generateMarkup(){let e=window.location.hash.slice(1);return`
      <li class="preview">
        <a class="preview__link ${this._data.id===e?"preview__link--active":""}" href="#${this._data.id}">
          <figure class="preview__fig">
            <img src="${this._data.image}" alt="${this._data.title}" />
          </figure>
          <div class="preview__data">
            <h4 class="preview__title">${this._data.title}</h4>
            <p class="preview__publisher">${this._data.publisher}</p>
            <div class="preview__user-generated ${this._data.key?"":"hidden"}">
              <svg>
              <use href="${g(r_)}#icon-user"></use>
              </svg>
            </div>
          </div>
        </a>
      </li>
    `}};class rO extends rw{_parentElement=document.querySelector(".results");_errorMessage="No recipes found for your query! Please try again ;)";_message="";_generateMarkup(){return this._data.map(e=>r$.render(e,!1)).join("")}}var rL=new rO;class rP extends rw{_parentElement=document.querySelector(".pagination");addHandlerClick(e){this._parentElement.addEventListener("click",function(t){let r=t.target.closest(".btn--inline");r&&e(+r.dataset.goto)})}_generateMarkup(){let e=this._data.page,t=Math.ceil(this._data.results.length/this._data.resultsPerPage);return 1===e&&t>1?`
        <button data-goto="${e+1}" class="btn--inline pagination__btn--next">
          <span>Page ${e+1}</span>
          <svg class="search__icon">
            <use href="${g(r_)}#icon-arrow-right"></use>
          </svg>
        </button>
      `:e===t&&t>1?`
        <button data-goto="${e-1}" class="btn--inline pagination__btn--prev">
          <svg class="search__icon">
            <use href="${g(r_)}#icon-arrow-left"></use>
          </svg>
          <span>Page ${e-1}</span>
        </button>
      `:e<t?`
        <button data-goto="${e-1}" class="btn--inline pagination__btn--prev">
          <svg class="search__icon">
            <use href="${g(r_)}#icon-arrow-left"></use>
          </svg>
          <span>Page ${e-1}</span>
        </button>
        <button data-goto="${e+1}" class="btn--inline pagination__btn--next">
          <span>Page ${e+1}</span>
          <svg class="search__icon">
            <use href="${g(r_)}#icon-arrow-right"></use>
          </svg>
        </button>
      `:""}}var rx=new rP;let rM=document.querySelector(".recipe"),rT=function(e){let t=`
    <div class="spinner">
      <svg>
        <use href="${icons}#icon-loader"></use>
      </svg>
    </div>
  `;e.innerHTML="",e.insertAdjacentHTML("afterbegin",t)},rA=async function(){try{let e=window.location.hash.slice(1);if(console.log(window.location),!e)return;rS.renderSpinner(),await ry(e),console.log(rg.recipe),rS.render(rg.recipe)}catch(e){console.error("💥💥💥"),rT(rM,!1)}};rA(),["hashchange","load"].forEach(e=>window.addEventListener(e,rA));let rN=async function(){try{rL.renderSpinner();let e=rk.getQuery();if(!e)return;await rm(e),rL.render(rb()),rx.render(rg.search)}catch(e){console.log(e)}};rS.addHandlerRender(controlRecipes),rk.addHandlerSearch(rN),rx.addHandlerClick(function(e){rL.render(rb(e)),rx.render(rg.search)});
//# sourceMappingURL=starter.b6741fee.js.map
