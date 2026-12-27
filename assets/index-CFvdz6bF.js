var IS=Object.defineProperty;var KS=(e,n,t)=>n in e?IS(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Gi=(e,n,t)=>KS(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var kp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function GS(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var gg={exports:{}},ed={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var VS=Symbol.for("react.transitional.element"),QS=Symbol.for("react.fragment");function bg(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:VS,type:e,key:a,ref:n!==void 0?n:null,props:t}}ed.Fragment=QS;ed.jsx=bg;ed.jsxs=bg;gg.exports=ed;var s=gg.exports,xg={exports:{}},Ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cm=Symbol.for("react.transitional.element"),ZS=Symbol.for("react.portal"),XS=Symbol.for("react.fragment"),FS=Symbol.for("react.strict_mode"),WS=Symbol.for("react.profiler"),JS=Symbol.for("react.consumer"),ew=Symbol.for("react.context"),nw=Symbol.for("react.forward_ref"),tw=Symbol.for("react.suspense"),aw=Symbol.for("react.memo"),Sg=Symbol.for("react.lazy"),rw=Symbol.for("react.activity"),iw=Symbol.for("react.view_transition"),Up=Symbol.iterator;function sw(e){return e===null||typeof e!="object"?null:(e=Up&&e[Up]||e["@@iterator"],typeof e=="function"?e:null)}var wg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Tg=Object.assign,zg={};function Xs(e,n,t){this.props=e,this.context=n,this.refs=zg,this.updater=t||wg}Xs.prototype.isReactComponent={};Xs.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Xs.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Eg(){}Eg.prototype=Xs.prototype;function _m(e,n,t){this.props=e,this.context=n,this.refs=zg,this.updater=t||wg}var Om=_m.prototype=new Eg;Om.constructor=_m;Tg(Om,Xs.prototype);Om.isPureReactComponent=!0;var Bp=Array.isArray;function ih(){}var cn={H:null,A:null,T:null,S:null},jg=Object.prototype.hasOwnProperty;function Am(e,n,t){var a=t.ref;return{$$typeof:Cm,type:e,key:n,ref:a!==void 0?a:null,props:t}}function lw(e,n){return Am(e.type,n,e.props)}function Rm(e){return typeof e=="object"&&e!==null&&e.$$typeof===Cm}function ow(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Hp=/\/+/g;function cf(e,n){return typeof e=="object"&&e!==null&&e.key!=null?ow(""+e.key):n.toString(36)}function uw(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ih,ih):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function es(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Cm:case ZS:l=!0;break;case Sg:return l=e._init,es(l(e._payload),n,t,a,r)}}if(l)return r=r(e),l=a===""?"."+cf(e,0):a,Bp(r)?(t="",l!=null&&(t=l.replace(Hp,"$&/")+"/"),es(r,n,t,"",function(m){return m})):r!=null&&(Rm(r)&&(r=lw(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Hp,"$&/")+"/")+l)),n.push(r)),1;l=0;var c=a===""?".":a+":";if(Bp(e))for(var f=0;f<e.length;f++)a=e[f],i=c+cf(a,f),l+=es(a,n,t,i,r);else if(f=sw(e),typeof f=="function")for(e=f.call(e),f=0;!(a=e.next()).done;)a=a.value,i=c+cf(a,f++),l+=es(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return es(uw(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return l}function fu(e,n,t){if(e==null)return e;var a=[],r=0;return es(e,a,"","",function(i){return n.call(t,i,r++)}),a}function cw(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Lp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ng(e){var n=cn.T,t={};t.types=n!==null?n.types:null,cn.T=t;try{var a=e(),r=cn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(ih,Lp)}catch(i){Lp(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),cn.T=n}}function Cg(e){var n=cn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Ng(Cg.bind(null,e))}var dw={map:fu,forEach:function(e,n,t){fu(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return fu(e,function(){n++}),n},toArray:function(e){return fu(e,function(n){return n})||[]},only:function(e){if(!Rm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ae.Activity=rw;Ae.Children=dw;Ae.Component=Xs;Ae.Fragment=XS;Ae.Profiler=WS;Ae.PureComponent=_m;Ae.StrictMode=FS;Ae.Suspense=tw;Ae.ViewTransition=iw;Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=cn;Ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return cn.H.useMemoCache(e)}};Ae.addTransitionType=Cg;Ae.cache=function(e){return function(){return e.apply(null,arguments)}};Ae.cacheSignal=function(){return null};Ae.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Tg({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!jg.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var l=Array(i),c=0;c<i;c++)l[c]=arguments[c+2];a.children=l}return Am(e.type,r,a)};Ae.createContext=function(e){return e={$$typeof:ew,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:JS,_context:e},e};Ae.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)jg.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){for(var c=Array(l),f=0;f<l;f++)c[f]=arguments[f+2];r.children=c}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)r[a]===void 0&&(r[a]=l[a]);return Am(e,i,r)};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(e){return{$$typeof:nw,render:e}};Ae.isValidElement=Rm;Ae.lazy=function(e){return{$$typeof:Sg,_payload:{_status:-1,_result:e},_init:cw}};Ae.memo=function(e,n){return{$$typeof:aw,type:e,compare:n===void 0?null:n}};Ae.startTransition=Ng;Ae.unstable_useCacheRefresh=function(){return cn.H.useCacheRefresh()};Ae.use=function(e){return cn.H.use(e)};Ae.useActionState=function(e,n,t){return cn.H.useActionState(e,n,t)};Ae.useCallback=function(e,n){return cn.H.useCallback(e,n)};Ae.useContext=function(e){return cn.H.useContext(e)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(e,n){return cn.H.useDeferredValue(e,n)};Ae.useEffect=function(e,n){return cn.H.useEffect(e,n)};Ae.useEffectEvent=function(e){return cn.H.useEffectEvent(e)};Ae.useId=function(){return cn.H.useId()};Ae.useImperativeHandle=function(e,n,t){return cn.H.useImperativeHandle(e,n,t)};Ae.useInsertionEffect=function(e,n){return cn.H.useInsertionEffect(e,n)};Ae.useLayoutEffect=function(e,n){return cn.H.useLayoutEffect(e,n)};Ae.useMemo=function(e,n){return cn.H.useMemo(e,n)};Ae.useOptimistic=function(e,n){return cn.H.useOptimistic(e,n)};Ae.useReducer=function(e,n,t){return cn.H.useReducer(e,n,t)};Ae.useRef=function(e){return cn.H.useRef(e)};Ae.useState=function(e){return cn.H.useState(e)};Ae.useSyncExternalStore=function(e,n,t){return cn.H.useSyncExternalStore(e,n,t)};Ae.useTransition=function(){return cn.H.useTransition()};Ae.version="19.3.1";xg.exports=Ae;var H=xg.exports,_g={exports:{}},nd={},Og={exports:{}},Ag={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(te,he){var W=te.length;te.push(he);e:for(;0<W;){var de=W-1>>>1,K=te[de];if(0<r(K,he))te[de]=he,te[W]=K,W=de;else break e}}function t(te){return te.length===0?null:te[0]}function a(te){if(te.length===0)return null;var he=te[0],W=te.pop();if(W!==he){te[0]=W;e:for(var de=0,K=te.length,re=K>>>1;de<re;){var be=2*(de+1)-1,Ie=te[be],qe=be+1,nn=te[qe];if(0>r(Ie,W))qe<K&&0>r(nn,Ie)?(te[de]=nn,te[qe]=W,de=qe):(te[de]=Ie,te[be]=W,de=be);else if(qe<K&&0>r(nn,W))te[de]=nn,te[qe]=W,de=qe;else break e}}return he}function r(te,he){var W=te.sortIndex-he.sortIndex;return W!==0?W:te.id-he.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var l=Date,c=l.now();e.unstable_now=function(){return l.now()-c}}var f=[],m=[],g=1,x=null,v=3,S=!1,w=!1,C=!1,M=!1,j=typeof setTimeout=="function"?setTimeout:null,E=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function O(te){for(var he=t(m);he!==null;){if(he.callback===null)a(m);else if(he.startTime<=te)a(m),he.sortIndex=he.expirationTime,n(f,he);else break;he=t(m)}}function q(te){if(C=!1,O(te),!w)if(t(f)!==null)w=!0,G||(G=!0,sn());else{var he=t(m);he!==null&&Re(q,he.startTime-te)}}var G=!1,F=-1,ee=5,me=-1;function ce(){return M?!0:!(e.unstable_now()-me<ee)}function Ze(){if(M=!1,G){var te=e.unstable_now();me=te;var he=!0;try{e:{w=!1,C&&(C=!1,E(F),F=-1),S=!0;var W=v;try{n:{for(O(te),x=t(f);x!==null&&!(x.expirationTime>te&&ce());){var de=x.callback;if(typeof de=="function"){x.callback=null,v=x.priorityLevel;var K=de(x.expirationTime<=te);if(te=e.unstable_now(),typeof K=="function"){x.callback=K,O(te),he=!0;break n}x===t(f)&&a(f),O(te)}else a(f);x=t(f)}if(x!==null)he=!0;else{var re=t(m);re!==null&&Re(q,re.startTime-te),he=!1}}break e}finally{x=null,v=W,S=!1}he=void 0}}finally{he?sn():G=!1}}}var sn;if(typeof R=="function")sn=function(){R(Ze)};else if(typeof MessageChannel<"u"){var vn=new MessageChannel,en=vn.port2;vn.port1.onmessage=Ze,sn=function(){en.postMessage(null)}}else sn=function(){j(Ze,0)};function Re(te,he){F=j(function(){te(e.unstable_now())},he)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(te){te.callback=null},e.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ee=0<te?Math.floor(1e3/te):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_next=function(te){switch(v){case 1:case 2:case 3:var he=3;break;default:he=v}var W=v;v=he;try{return te()}finally{v=W}},e.unstable_requestPaint=function(){M=!0},e.unstable_runWithPriority=function(te,he){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var W=v;v=te;try{return he()}finally{v=W}},e.unstable_scheduleCallback=function(te,he,W){var de=e.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?de+W:de):W=de,te){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=W+K,te={id:g++,callback:he,priorityLevel:te,startTime:W,expirationTime:K,sortIndex:-1},W>de?(te.sortIndex=W,n(m,te),t(f)===null&&te===t(m)&&(C?(E(F),F=-1):C=!0,Re(q,W-de))):(te.sortIndex=K,n(f,te),w||S||(w=!0,G||(G=!0,sn()))),te},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(te){var he=v;return function(){var W=v;v=he;try{return te.apply(this,arguments)}finally{v=W}}}})(Ag);Og.exports=Ag;var fw=Og.exports,Rg={exports:{}},rt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hw=H;function Mg(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function rr(){}var ft={d:{f:rr,r:function(){throw Error(Mg(522))},D:rr,C:rr,L:rr,m:rr,X:rr,S:rr,M:rr},p:0,findDOMNode:null},mw=Symbol.for("react.portal"),pw=Symbol.for("react.recoverable"),$p=Symbol.for("react.optimistic_key");function vw(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mw,key:a==null?null:a===$p?$p:""+a,children:e,containerInfo:n,implementation:t}}var Ul=hw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function td(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ft;rt.browser=function(e){return{$$typeof:pw,_reason:e}};rt.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Mg(299));return vw(e,n,null,t)};rt.flushSync=function(e){var n=Ul.T,t=ft.p;try{if(Ul.T=null,ft.p=2,e)return e()}finally{Ul.T=n,ft.p=t,ft.d.f()}};rt.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,ft.d.C(e,n))};rt.prefetchDNS=function(e){typeof e=="string"&&ft.d.D(e)};rt.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=td(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?ft.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&ft.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};rt.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=td(n.as,n.crossOrigin);ft.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&ft.d.M(e)};rt.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=td(t,n.crossOrigin);ft.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};rt.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=td(n.as,n.crossOrigin);ft.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else ft.d.m(e)};rt.requestFormReset=function(e){ft.d.r(e)};rt.unstable_batchedUpdates=function(e,n){return e(n)};rt.useFormState=function(e,n,t){return Ul.H.useFormState(e,n,t)};rt.useFormStatus=function(){return Ul.H.useHostTransitionStatus()};rt.version="19.3.1";function Dg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dg)}catch(e){console.error(e)}}Dg(),Rg.exports=rt;var yw=Rg.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kn=fw,kg=H,gw=yw;function V(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ug(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function So(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Bg(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Hg(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function qp(e){if(So(e)!==e)throw Error(V(188))}function bw(e){var n=e.alternate;if(!n){if(n=So(e),n===null)throw Error(V(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return qp(r),e;if(i===a)return qp(r),n;i=i.sibling}throw Error(V(188))}if(t.return!==a.return)t=r,a=i;else{for(var l=!1,c=r.child;c;){if(c===t){l=!0,t=r,a=i;break}if(c===a){l=!0,a=r,t=i;break}c=c.sibling}if(!l){for(c=i.child;c;){if(c===t){l=!0,t=i,a=r;break}if(c===a){l=!0,a=i,t=r;break}c=c.sibling}if(!l)throw Error(V(189))}}if(t.alternate!==a)throw Error(V(190))}if(t.tag!==3)throw Error(V(188));return t.stateNode.current===t?e:n}function Lg(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Lg(e),n!==null)return n;e=e.sibling}return null}function Tt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&Tt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function ki(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Yp(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function $g(e){var n=[null,null],t=ki(e);return t===null||qg(n,e,t.child,{foundSelf:!1}),n}function qg(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&qg(e,n,t.child,a))return!0;t=t.sibling}return!1}function Dn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(V(559))}}var is=null,sh=null;function xw(e,n,t){return e===t?!0:e===n?(is=e,!0):!1}function Sw(e,n,t){return e===t?(sh=e,!1):e===n?(sh!==null&&(is=e),!0):!1}function Pp(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function lh(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var rn=Object.assign,ww=Symbol.for("react.element"),hu=Symbol.for("react.transitional.element"),Cl=Symbol.for("react.portal"),ss=Symbol.for("react.fragment"),Yg=Symbol.for("react.strict_mode"),oh=Symbol.for("react.profiler"),Pg=Symbol.for("react.consumer"),ga=Symbol.for("react.context"),Mm=Symbol.for("react.forward_ref"),uh=Symbol.for("react.suspense"),ch=Symbol.for("react.suspense_list"),Dm=Symbol.for("react.memo"),or=Symbol.for("react.lazy"),dh=Symbol.for("react.activity"),Tw=Symbol.for("react.legacy_hidden"),zw=Symbol.for("react.memo_cache_sentinel"),fh=Symbol.for("react.view_transition"),Ew=Symbol.for("react.recoverable"),Ip=Symbol.iterator;function vl(e){return e===null||typeof e!="object"?null:(e=Ip&&e[Ip]||e["@@iterator"],typeof e=="function"?e:null)}var jw=Symbol.for("react.client.reference");function hh(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===jw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ss:return"Fragment";case oh:return"Profiler";case Yg:return"StrictMode";case uh:return"Suspense";case ch:return"SuspenseList";case dh:return"Activity";case fh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Cl:return"Portal";case ga:return e.displayName||"Context";case Pg:return(e._context.displayName||"Context")+".Consumer";case Mm:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Dm:return n=e.displayName||null,n!==null?n:hh(e.type)||"Memo";case or:n=e._payload,e=e._init;try{return hh(e(n))}catch{}}return null}var _l=Array.isArray,_e=kg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe=gw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pi={pending:!1,data:null,method:null,action:null},mh=[],ls=-1;function Ea(e){return{current:e}}function Zn(e){0>ls||(e.current=mh[ls],mh[ls]=null,ls--)}function dn(e,n){ls++,mh[ls]=e.current,e.current=n}var wa=Ea(null),Jl=Ea(null),xr=Ea(null),mc=Ea(null);function pc(e,n){switch(dn(xr,n),dn(Jl,e),dn(wa,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?ay(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=ay(n),e=d2(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Zn(wa),dn(wa,e)}function Ds(){Zn(wa),Zn(Jl),Zn(xr)}function ph(e){var n=e.memoizedState;n!==null&&(Is._currentValue=n.memoizedState,dn(mc,e)),n=wa.current;var t=d2(n,e.type);n!==t&&(dn(Jl,e),dn(wa,t))}function vc(e){Jl.current===e&&(Zn(wa),Zn(Jl)),mc.current===e&&(Zn(mc),Is._currentValue=pi)}var df,Kp;function sr(e){if(df===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);df=n&&n[1]||"",Kp=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+df+e+Kp}var ff=!1;function hf(e,n){if(!e||ff)return"";ff=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var x=function(){throw Error()};if(Object.defineProperty(x.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(x,[])}catch(w){var v=w}Reflect.construct(e,[],x)}else{try{x.call()}catch(w){v=w}x=!1;try{var S=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),x=!0,new e}finally{x&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(w){v=w}(x=e())&&typeof x.catch=="function"&&x.catch(function(){})}}catch(w){if(w&&v&&typeof w.stack=="string")return[w.stack,v.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),l=i[0],c=i[1];if(l&&c){var f=l.split(`
`),m=c.split(`
`);for(r=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;r<m.length&&!m[r].includes("DetermineComponentFrameRoot");)r++;if(a===f.length||r===m.length)for(a=f.length-1,r=m.length-1;1<=a&&0<=r&&f[a]!==m[r];)r--;for(;1<=a&&0<=r;a--,r--)if(f[a]!==m[r]){if(a!==1||r!==1)do if(a--,r--,0>r||f[a]!==m[r]){var g=`
`+f[a].replace(" at new "," at ");return e.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",e.displayName)),g}while(1<=a&&0<=r);break}}}finally{ff=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?sr(t):""}function Nw(e,n){switch(e.tag){case 26:case 27:case 5:return sr(e.type);case 16:return sr("Lazy");case 13:return e.child!==n&&n!==null?sr("Suspense Fallback"):sr("Suspense");case 19:return sr("SuspenseList");case 0:case 15:return hf(e.type,!1);case 11:return hf(e.type.render,!1);case 1:return hf(e.type,!0);case 31:return sr("Activity");case 30:return sr("ViewTransition");default:return""}}function Gp(e){try{var n="",t=null;do n+=Nw(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var vh=Object.prototype.hasOwnProperty,km=kn.unstable_scheduleCallback,mf=kn.unstable_cancelCallback,Cw=kn.unstable_shouldYield,_w=kn.unstable_requestPaint,Mt=kn.unstable_now,Ow=kn.unstable_getCurrentPriorityLevel,Ig=kn.unstable_ImmediatePriority,Kg=kn.unstable_UserBlockingPriority,yc=kn.unstable_NormalPriority,Aw=kn.unstable_LowPriority,Gg=kn.unstable_IdlePriority,Rw=kn.log,Mw=kn.unstable_setDisableYieldValue,wo=null,Dt=null;function fr(e){if(typeof Rw=="function"&&Mw(e),Dt&&typeof Dt.setStrictMode=="function")try{Dt.setStrictMode(wo,e)}catch{}}var kt=Math.clz32?Math.clz32:Uw,Dw=Math.log,kw=Math.LN2;function Uw(e){return e>>>=0,e===0?32:31-(Dw(e)/kw|0)|0}var mu=256,pu=262144,vu=4194304;function li(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ad(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?r=li(a):(l&=c,l!==0?r=li(l):t||(t=c&~e,t!==0&&(r=li(t))))):(c=a&~i,c!==0?r=li(c):l!==0?r=li(l):t||(t=a&~e,t!==0&&(r=li(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function To(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Vg(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-kt(t),r=1<<a;n|=e[a],t&=~r}return n}function Bw(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qg(){var e=vu;return vu<<=1,!(vu&62914560)&&(vu=4194304),e}function pf(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function zo(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Hw(e,n,t,a,r,i){var l=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var c=e.entanglements,f=e.expirationTimes,m=e.hiddenUpdates;for(t=l&~t;0<t;){var g=31-kt(t),x=1<<g;c[g]=0,f[g]=-1;var v=m[g];if(v!==null)for(m[g]=null,g=0;g<v.length;g++){var S=v[g];S!==null&&(S.lane&=-536870913)}t&=~x}a!==0&&Zg(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(l&~n))}function Zg(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-kt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Xg(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-kt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function Fg(e,n){var t=n&-n;return t=t&42?1:Um(t),t&(e.suspendedLanes|n)?0:t}function Um(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Bm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Wg(){var e=Qe.p;return e!==0?e:(e=window.event,e===void 0?32:R2(e.type))}function Vp(e,n){var t=Qe.p;try{return Qe.p=e,n()}finally{Qe.p=t}}var Ga=Math.random().toString(36).slice(2),Vn="__reactFiber$"+Ga,zt="__reactProps$"+Ga,Fs="__reactContainer$"+Ga,Qp="__reactEvents$"+Ga,Lw="__reactListeners$"+Ga,$w="__reactHandles$"+Ga,Zp="__reactResources$"+Ga,Eo="__reactMarker$"+Ga,gc="__reactLoad$"+Ga;function rd(e){delete e[Vn],delete e[zt],delete e[Lw],delete e[$w]}function ci(e){var n;if(n=e[Vn])return n;for(var t=e.parentNode;t;){if(n=t[Fs]||t[Vn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=dy(e);e!==null;){if(t=e[Vn])return t;e=dy(e)}return n}e=t,t=e.parentNode}return null}function Ws(e){if(e=e[Vn]||e[Fs]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ol(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(V(33))}function xs(e){var n=e[Zp];return n||(n=e[Zp]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function $n(e){e[Eo]=!0}function Jg(e){e[gc]=void 0}var e1=new Set,n1={};function Ui(e,n){ks(e,n),ks(e+"Capture",n)}function ks(e,n){for(n1[e]=n,e=0;e<n.length;e++)e1.add(n[e])}var qw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Xp={},Fp={};function Yw(e){return vh.call(Fp,e)?!0:vh.call(Xp,e)?!1:qw.test(e)?Fp[e]=!0:(Xp[e]=!0,!1)}var Ge=!1;function Wp(){var e=Ge;return Ge=!1,e}function $u(e,n,t){if(Yw(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function yu(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Aa(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function _t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function t1(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Pw(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(l){t=""+l,i.call(this,l)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(l){t=""+l},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function yh(e){if(!e._valueTracker){var n=t1(e)?"checked":"value";e._valueTracker=Pw(e,n,""+e[n])}}function a1(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=t1(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Iw=/[\n"\\]/g;function Qt(e){return e.replace(Iw,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function gh(e,n,t,a,r,i,l,c){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),n!=null?l==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+_t(n)):e.value!==""+_t(n)&&(e.value=""+_t(n)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),n!=null?l==="number"&&e.value==n?vf(e,_t(e.value)):vf(e,_t(n)):t!=null?vf(e,_t(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+_t(c):e.removeAttribute("name")}function r1(e,n,t,a,r,i,l,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){yh(e);return}t=t!=null?""+_t(t):"",n=n!=null?""+_t(n):t,c||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),yh(e)}function vf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Ss(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+_t(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function i1(e,n,t){if(n!=null&&(n=""+_t(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+_t(t):""}function s1(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(V(92));if(_l(a)){if(1<a.length)throw Error(V(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=_t(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),yh(e)}function Us(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Kw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jp(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Kw.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function l1(e,n,t){if(n!=null&&typeof n!="object")throw Error(V(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ge=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(Jp(e,r,a),Ge=!0)}else for(var i in n)n.hasOwnProperty(i)&&Jp(e,i,n[i])}function Hm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Vw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qu(e){return Vw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ba(){}var bh=null;function Lm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var os=null,ws=null;function ev(e){var n=Ws(e);if(n&&(e=n.stateNode)){var t=e[zt]||null;e:switch(e=n.stateNode,n.type){case"input":if(gh(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Qt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[zt]||null;if(!r)throw Error(V(90));gh(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&a1(a)}break e;case"textarea":i1(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Ss(e,!!t.multiple,n,!1)}}}var yf=!1;function o1(e,n,t){if(yf)return e(n,t);yf=!0;try{var a=e(n);return a}finally{if(yf=!1,(os!==null||ws!==null)&&(gd(),os&&(n=os,e=ws,ws=os=null,ev(n),e)))for(n=0;n<e.length;n++)ev(e[n])}}function eo(e,n){var t=e.stateNode;if(t===null)return null;var a=t[zt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(V(231,n,typeof t));return t}var $a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xh=!1;if($a)try{var yl={};Object.defineProperty(yl,"passive",{get:function(){xh=!0}}),window.addEventListener("test",yl,yl),window.removeEventListener("test",yl,yl)}catch{xh=!1}var hr=null,$m=null,Yu=null;function u1(){if(Yu)return Yu;var e,n=$m,t=n.length,a,r="value"in hr?hr.value:hr.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var l=t-e;for(a=1;a<=l&&n[t-a]===r[i-a];a++);return Yu=r.slice(e,1<a?1-a:void 0)}function Pu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function gu(){return!0}function nv(){return!1}function ht(e){function n(t,a,r,i,l){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(t=e[c],this[c]=t?t(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?gu:nv,this.isPropagationStopped=nv,this}return rn(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=gu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=gu)},persist:function(){},isPersistent:gu}),n}var Lr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},id=ht(Lr),jo=rn({},Lr,{view:0,detail:0}),Qw=ht(jo),gf,bf,gl,sd=rn({},jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gl&&(gl&&e.type==="mousemove"?(gf=e.screenX-gl.screenX,bf=e.screenY-gl.screenY):bf=gf=0,gl=e),gf)},movementY:function(e){return"movementY"in e?e.movementY:bf}}),tv=ht(sd),Zw=rn({},sd,{dataTransfer:0}),Xw=ht(Zw),Fw=rn({},jo,{relatedTarget:0}),xf=ht(Fw),Ww=rn({},Lr,{animationName:0,elapsedTime:0,pseudoElement:0}),Jw=ht(Ww),e3=rn({},Lr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),n3=ht(e3),t3=rn({},Lr,{data:0}),av=ht(t3),a3={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},r3={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},i3={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function s3(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=i3[e])?!!n[e]:!1}function qm(){return s3}var l3=rn({},jo,{key:function(e){if(e.key){var n=a3[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Pu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?r3[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qm,charCode:function(e){return e.type==="keypress"?Pu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),o3=ht(l3),u3=rn({},sd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rv=ht(u3),c3=rn({},Lr,{submitter:0}),d3=ht(c3),f3=rn({},jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qm}),h3=ht(f3),m3=rn({},Lr,{propertyName:0,elapsedTime:0,pseudoElement:0}),p3=ht(m3),v3=rn({},sd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),y3=ht(v3),g3=rn({},Lr,{newState:0,oldState:0,source:0}),b3=ht(g3),x3=[9,13,27,32],Ym=$a&&"CompositionEvent"in window,Bl=null;$a&&"documentMode"in document&&(Bl=document.documentMode);var S3=$a&&"TextEvent"in window&&!Bl,c1=$a&&(!Ym||Bl&&8<Bl&&11>=Bl),iv=" ",sv=!1;function d1(e,n){switch(e){case"keyup":return x3.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function f1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var us=!1;function w3(e,n){switch(e){case"compositionend":return f1(n);case"keypress":return n.which!==32?null:(sv=!0,iv);case"textInput":return e=n.data,e===iv&&sv?null:e;default:return null}}function T3(e,n){if(us)return e==="compositionend"||!Ym&&d1(e,n)?(e=u1(),Yu=$m=hr=null,us=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return c1&&n.locale!=="ko"?null:n.data;default:return null}}var z3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lv(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!z3[e.type]:n==="textarea"}function h1(e,n,t,a){os?ws?ws.push(a):ws=[a]:os=a,n=$c(n,"onChange"),0<n.length&&(t=new id("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Hl=null,no=null;function E3(e){o2(e,0)}function ld(e){var n=Ol(e);if(a1(n))return e}function ov(e,n){if(e==="change")return n}var m1=!1;if($a){var Sf;if($a){var wf="oninput"in document;if(!wf){var uv=document.createElement("div");uv.setAttribute("oninput","return;"),wf=typeof uv.oninput=="function"}Sf=wf}else Sf=!1;m1=Sf&&(!document.documentMode||9<document.documentMode)}function cv(){Hl&&(Hl.detachEvent("onpropertychange",p1),no=Hl=null)}function p1(e){if(e.propertyName==="value"&&ld(no)){var n=[];h1(n,no,e,Lm(e)),o1(E3,n)}}function j3(e,n,t){e==="focusin"?(cv(),Hl=n,no=t,Hl.attachEvent("onpropertychange",p1)):e==="focusout"&&cv()}function N3(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ld(no)}function C3(e,n){if(e==="click")return ld(n)}function _3(e,n){if(e==="input"||e==="change")return ld(n)}function O3(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Bt=typeof Object.is=="function"?Object.is:O3;function to(e,n){if(Bt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!vh.call(n,r)||!Bt(e[r],n[r]))return!1}return!0}function Sh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function dv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function fv(e,n){var t=dv(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=dv(t)}}function v1(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?v1(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function y1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Sh(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Sh(e.document)}return n}function Pm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var A3=$a&&"documentMode"in document&&11>=document.documentMode,cs=null,wh=null,Ll=null,Th=!1;function hv(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Th||cs==null||cs!==Sh(a)||(a=cs,"selectionStart"in a&&Pm(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ll&&to(Ll,a)||(Ll=a,a=$c(wh,"onSelect"),0<a.length&&(n=new id("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=cs)))}function ei(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var ds={animationend:ei("Animation","AnimationEnd"),animationiteration:ei("Animation","AnimationIteration"),animationstart:ei("Animation","AnimationStart"),transitionrun:ei("Transition","TransitionRun"),transitionstart:ei("Transition","TransitionStart"),transitioncancel:ei("Transition","TransitionCancel"),transitionend:ei("Transition","TransitionEnd")},Tf={},g1={};$a&&(g1=document.createElement("div").style,"AnimationEvent"in window||(delete ds.animationend.animation,delete ds.animationiteration.animation,delete ds.animationstart.animation),"TransitionEvent"in window||delete ds.transitionend.transition);function Bi(e){if(Tf[e])return Tf[e];if(!ds[e])return e;var n=ds[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in g1)return Tf[e]=n[t];return e}var b1=Bi("animationend"),x1=Bi("animationiteration"),S1=Bi("animationstart"),R3=Bi("transitionrun"),M3=Bi("transitionstart"),D3=Bi("transitioncancel"),w1=Bi("transitionend"),T1=new Map,zh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");zh.push("scrollEnd");function oa(e,n){T1.set(e,n),Ui(n,[e])}var k3=0;function qa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=la.identifierPrefix;var t=k3++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function mv(e){if(e==null||typeof e=="string")return e;var n=null,t=_s;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Va(e,n){return e=mv(e),n=mv(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var bc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},It=[],fs=0,Im=0;function od(){for(var e=fs,n=Im=fs=0;n<e;){var t=It[n];It[n++]=null;var a=It[n];It[n++]=null;var r=It[n];It[n++]=null;var i=It[n];if(It[n++]=null,a!==null&&r!==null){var l=a.pending;l===null?r.next=r:(r.next=l.next,l.next=r),a.pending=r}i!==0&&z1(t,r,i)}}function ud(e,n,t,a){It[fs++]=e,It[fs++]=n,It[fs++]=t,It[fs++]=a,Im|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Km(e,n,t,a){return ud(e,n,t,a),xc(e)}function Hi(e,n){return ud(e,null,null,n),xc(e)}function z1(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-kt(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function xc(e){if(50<Zl)throw Zl=0,Ju=null,Error(V(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var hs={};function U3(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function St(e,n,t,a){return new U3(e,n,t,a)}function Gm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ba(e,n){var t=e.alternate;return t===null?(t=St(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function E1(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Iu(e,n,t,a,r,i){var l=0;if(a=e,typeof a=="function")Gm(a)&&(l=1);else if(typeof a=="string")l=cz(e,t,wa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case dh:return e=St(31,t,n,r),e.elementType=dh,e.lanes=i,e;case ss:return vi(t.children,r,i,n);case Yg:l=8,r|=24;break;case oh:return e=St(12,t,n,r|2),e.elementType=oh,e.lanes=i,e;case uh:return e=St(13,t,n,r),e.elementType=uh,e.lanes=i,e;case ch:return e=St(19,t,n,r),e.elementType=ch,e.lanes=i,e;case Tw:case fh:return e=r|32,e=St(30,t,n,e),e.elementType=fh,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ga:l=10;break e;case Pg:l=9;break e;case Mm:l=11;break e;case Dm:l=14;break e;case or:l=16,a=null;break e}l=29,t=Error(V(130,e===null?"null":typeof e,"")),a=null}return n=St(l,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function vi(e,n,t,a){return e=St(7,e,a,n),e.lanes=t,e}function zf(e,n,t){return e=St(6,e,null,n),e.lanes=t,e}function j1(e){var n=St(18,null,null,0);return n.stateNode=e,n}function Ef(e,n,t){return n=St(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var pv=new WeakMap;function Zt(e,n){if(typeof e=="object"&&e!==null){var t=pv.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Gp(n)},pv.set(e,n),n)}return{value:e,source:n,stack:Gp(n)}}var ms=[],ps=0,Sc=null,ao=0,Kt=[],Gt=0,Ar=null,xa=1,Sa="";function Da(e,n){ms[ps++]=ao,ms[ps++]=Sc,Sc=e,ao=n}function N1(e,n,t){Kt[Gt++]=xa,Kt[Gt++]=Sa,Kt[Gt++]=Ar,Ar=e;var a=xa;e=Sa;var r=32-kt(a)-1;a&=~(1<<r),t+=1;var i=32-kt(n)+r;if(30<i){var l=r-r%5;i=(a&(1<<l)-1).toString(32),a>>=l,r-=l,xa=1<<32-kt(n)+r|t<<r|a,Sa=i+e}else xa=1<<i|t<<r|a,Sa=e}function cd(e){e.return!==null&&(Da(e,1),N1(e,1,0))}function Vm(e){for(;e===Sc;)Sc=ms[--ps],ms[ps]=null,ao=ms[--ps],ms[ps]=null;for(;e===Ar;)Ar=Kt[--Gt],Kt[Gt]=null,Sa=Kt[--Gt],Kt[Gt]=null,xa=Kt[--Gt],Kt[Gt]=null}function C1(e,n){Kt[Gt++]=xa,Kt[Gt++]=Sa,Kt[Gt++]=Ar,xa=n.id,Sa=n.overflow,Ar=e}var qn=null,un=null,Ue=!1,Sr=null,Xt=!1,Eh=Error(V(519));function Rr(e){var n=Error(V(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ro(Zt(n,e)),Eh}function vv(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Vn]=e,n[zt]=a,t){case"dialog":Be("cancel",n),Be("close",n);break;case"iframe":case"object":case"embed":Be("load",n);break;case"video":case"audio":for(t=0;t<oo.length;t++)Be(oo[t],n);break;case"source":Be("error",n);break;case"img":case"image":case"link":Be("error",n),Be("load",n);break;case"details":Be("toggle",n);break;case"input":Be("invalid",n),r1(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Be("invalid",n);break;case"textarea":Be("invalid",n),s1(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||c2(n.textContent,t)?(a.popover!=null&&(Be("beforetoggle",n),Be("toggle",n)),a.onScroll!=null&&Be("scroll",n),a.onScrollEnd!=null&&Be("scrollend",n),a.onClick!=null&&(n.onclick=ba),n=!0):n=!1,n||Rr(e,!0)}function wc(e){for(qn=e.return;qn;)switch(qn.tag){case 5:case 31:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:qn=qn.return}}function Vi(e){if(e!==qn)return!1;if(!Ue)return wc(e),Ue=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||um(e.type,e.memoizedProps)),t=!t),t&&un&&Rr(e),wc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));un=cy(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));un=cy(e)}else n===27?(n=un,$r(e.type)?(e=hm,hm=null,un=e):un=n):un=qn?Ft(e.stateNode.nextSibling):null;return!0}function Ti(){un=qn=null,Ue=!1}function jf(){var e=Sr;return e!==null&&(bt===null?bt=e:bt.push.apply(bt,e),Sr=null),e}function ro(e){Sr===null?Sr=[e]:Sr.push(e)}var jh=Ea(null),Li=null,ka=null;function mr(e,n,t){dn(jh,n._currentValue),n._currentValue=t}function Ha(e){e._currentValue=jh.current,Zn(jh)}function Ku(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Nh(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var l=r.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=r;for(var f=0;f<n.length;f++)if(c.context===n[f]){i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Ku(i.return,t,e),a||(l=null);break e}i=c.next}}else if(r.tag===18){if(l=r.return,l===null)throw Error(V(341));l.lanes|=t,i=l.alternate,i!==null&&(i.lanes|=t),Ku(l,t,e),l=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,l=r.alternate,l!==null&&(l.lanes|=t),Ku(r.return,t,e),l=r.child,l=l!==null?l.sibling:null):l=r.child;if(l!==null)l.return=r;else for(l=r;l!==null;){if(l===e){l=null;break}if(r=l.sibling,r!==null){r.return=l.return,l=r;break}l=l.return}r=l}}function zi(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var l=r.alternate;if(l===null)throw Error(V(387));if(l=l.memoizedProps,l!==null){var c=r.type;Bt(r.pendingProps.value,l.value)||(e!==null?e.push(c):e=[c])}}else if(r===mc.current){if(l=r.alternate,l===null)throw Error(V(387));l.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Is):e=[Is])}r=r.return}return e!==null&&Nh(n,e,t,a),n.flags|=262144,e!==null}function Tc(e){for(e=e.firstContext;e!==null;){if(!Bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ei(e){Li=e,ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Qn(e){return _1(Li,e)}function bu(e,n){return Li===null&&Ei(e),_1(e,n)}function _1(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},ka===null){if(e===null)throw Error(V(308));ka=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ka=ka.next=n;return t}var B3=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},H3=kn.unstable_scheduleCallback,L3=kn.unstable_NormalPriority,Nn={$$typeof:ga,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Qm(){return{controller:new B3,data:new Map,refCount:0}}function No(e){e.refCount--,e.refCount===0&&H3(L3,function(){e.controller.abort()})}function yv(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Al=null;function $3(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var $l=null,Ch=0,ji=0,Ts=null;function q3(e,n){if($l===null){var t=$l=[];Ch=0,ji=w0(),Ts={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Ch++,n.then(gv,gv),n}function gv(){if(--Ch===0&&(Al=null,$l!==null)){Ts!==null&&(Ts.status="fulfilled");var e=$l;$l=null,ji=0,Ts=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Y3(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var bv=_e.S;_e.S=function(e,n){if(Vb=Mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&q3(e,n),Al!==null)for(var t=qs;t!==null;)yv(t,Al),t=t.next;if(t=e.types,t!==null){for(var a=qs;a!==null;)yv(a,t),a=a.next;if(ji!==0){a=Al,a===null&&(a=Al=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}bv!==null&&bv(e,n)};var yi=Ea(null);function Zm(){var e=yi.current;return e!==null?e:an.pooledCache}function Gu(e,n){n===null?dn(yi,yi.current):dn(yi,n.pool)}function O1(){var e=Zm();return e===null?null:{parent:Nn._currentValue,pool:e}}var Js=Error(V(460)),Xm=Error(V(474)),dd=Error(V(542)),zc={then:function(){}};function xv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function A1(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(ba,ba),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,wv(e),e===void 0&&!("reason"in n)?Error(V(600)):e;default:if(typeof n.status=="string")n.then(ba,ba);else{if(e=an,e!==null&&100<e.shellSuspendCounter)throw Error(V(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,wv(e),e}throw gi=n,Js}}function oi(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(gi=t,Js):t}}var gi=null;function Sv(){if(gi===null)throw Error(V(459));var e=gi;return gi=null,e}function wv(e){if(e===Js||e===dd)throw Error(V(483))}var zs=null,io=0;function xu(e){var n=io;return io+=1,zs===null&&(zs=[]),A1(zs,e,n)}function ir(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Su(e,n){throw n.$$typeof===ww?Error(V(525)):(e=Object.prototype.toString.call(n),Error(V(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function R1(e){function n(j,E){if(e){var R=j.deletions;R===null?(j.deletions=[E],j.flags|=16):R.push(E)}}function t(j,E){if(!e)return null;for(;E!==null;)n(j,E),E=E.sibling;return null}function a(j){for(var E=new Map;j!==null;)j.key===null?E.set(j.index,j):E.set(j.key,j),j=j.sibling;return E}function r(j,E){return j=Ba(j,E),j.index=0,j.sibling=null,j}function i(j,E,R){return j.index=R,e?(R=j.alternate,R!==null?(R=R.index,R<E?(j.flags|=2,E):R):(j.flags|=134217730,E)):(j.flags|=1048576,E)}function l(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function c(j,E,R,O){return E===null||E.tag!==6?(E=zf(R,j.mode,O),E.return=j,E):(E=r(E,R),E.return=j,E)}function f(j,E,R,O){var q=R.type;return q===ss?(j=g(j,E,R.props.children,O,R.key),ir(j,R),j):E!==null&&(E.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===or&&oi(q)===E.type)?(E=r(E,R.props),ir(E,R),E.return=j,E):(E=Iu(R.type,R.key,R.props,null,j.mode,O),ir(E,R),E.return=j,E)}function m(j,E,R,O){return E===null||E.tag!==4||E.stateNode.containerInfo!==R.containerInfo||E.stateNode.implementation!==R.implementation?(E=Ef(R,j.mode,O),E.return=j,E):(E=r(E,R.children||[]),E.return=j,E)}function g(j,E,R,O,q){return E===null||E.tag!==7?(E=vi(R,j.mode,O,q),E.return=j,E):(E=r(E,R),E.return=j,E)}function x(j,E,R){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=zf(""+E,j.mode,R),E.return=j,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case hu:return R=Iu(E.type,E.key,E.props,null,j.mode,R),ir(R,E),R.return=j,R;case Cl:return E=Ef(E,j.mode,R),E.return=j,E;case or:return E=oi(E),x(j,E,R)}if(_l(E)||vl(E))return E=vi(E,j.mode,R,null),E.return=j,E;if(typeof E.then=="function")return x(j,xu(E),R);if(E.$$typeof===ga)return x(j,bu(j,E),R);Su(j,E)}return null}function v(j,E,R,O){var q=E!==null?E.key:null;if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return q!==null?null:c(j,E,""+R,O);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case hu:return R.key===q?f(j,E,R,O):null;case Cl:return R.key===q?m(j,E,R,O):null;case or:return R=oi(R),v(j,E,R,O)}if(_l(R)||vl(R))return q!==null?null:g(j,E,R,O,null);if(typeof R.then=="function")return v(j,E,xu(R),O);if(R.$$typeof===ga)return v(j,E,bu(j,R),O);Su(j,R)}return null}function S(j,E,R,O,q){if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return j=j.get(R)||null,c(E,j,""+O,q);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case hu:return j=j.get(O.key===null?R:O.key)||null,f(E,j,O,q);case Cl:return j=j.get(O.key===null?R:O.key)||null,m(E,j,O,q);case or:return O=oi(O),S(j,E,R,O,q)}if(_l(O)||vl(O))return j=j.get(R)||null,g(E,j,O,q,null);if(typeof O.then=="function")return S(j,E,R,xu(O),q);if(O.$$typeof===ga)return S(j,E,R,bu(E,O),q);Su(E,O)}return null}function w(j,E,R,O){for(var q=null,G=null,F=E,ee=E=0,me=null;F!==null&&ee<R.length;ee++){F.index>ee?(me=F,F=null):me=F.sibling;var ce=v(j,F,R[ee],O);if(ce===null){F===null&&(F=me);break}e&&F&&ce.alternate===null&&n(j,F),E=i(ce,E,ee),G===null?q=ce:G.sibling=ce,G=ce,F=me}if(ee===R.length)return t(j,F),Ue&&Da(j,ee),q;if(F===null){for(;ee<R.length;ee++)F=x(j,R[ee],O),F!==null&&(E=i(F,E,ee),G===null?q=F:G.sibling=F,G=F);return Ue&&Da(j,ee),q}for(F=a(F);ee<R.length;ee++)me=S(F,j,ee,R[ee],O),me!==null&&(e&&(ce=me.alternate,ce!==null&&F.delete(ce.key===null?ee:ce.key)),E=i(me,E,ee),G===null?q=me:G.sibling=me,G=me);return e&&F.forEach(function(Ze){return n(j,Ze)}),Ue&&Da(j,ee),q}function C(j,E,R,O){if(R==null)throw Error(V(151));for(var q=null,G=null,F=E,ee=E=0,me=null,ce=R.next();F!==null&&!ce.done;ee++,ce=R.next()){F.index>ee?(me=F,F=null):me=F.sibling;var Ze=v(j,F,ce.value,O);if(Ze===null){F===null&&(F=me);break}e&&F&&Ze.alternate===null&&n(j,F),E=i(Ze,E,ee),G===null?q=Ze:G.sibling=Ze,G=Ze,F=me}if(ce.done)return t(j,F),Ue&&Da(j,ee),q;if(F===null){for(;!ce.done;ee++,ce=R.next())ce=x(j,ce.value,O),ce!==null&&(E=i(ce,E,ee),G===null?q=ce:G.sibling=ce,G=ce);return Ue&&Da(j,ee),q}for(F=a(F);!ce.done;ee++,ce=R.next())ce=S(F,j,ee,ce.value,O),ce!==null&&(e&&(me=ce.alternate,me!==null&&F.delete(me.key===null?ee:me.key)),E=i(ce,E,ee),G===null?q=ce:G.sibling=ce,G=ce);return e&&F.forEach(function(sn){return n(j,sn)}),Ue&&Da(j,ee),q}function M(j,E,R,O){if(typeof R=="object"&&R!==null&&R.type===ss&&R.key===null&&R.props.ref===void 0&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case hu:e:{for(var q=R.key;E!==null;){if(E.key===q){if(q=R.type,q===ss){if(E.tag===7){t(j,E.sibling),O=r(E,R.props.children),ir(O,R),O.return=j,j=O;break e}}else if(E.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===or&&oi(q)===E.type){t(j,E.sibling),O=r(E,R.props),ir(O,R),O.return=j,j=O;break e}t(j,E);break}else n(j,E);E=E.sibling}R.type===ss?(O=vi(R.props.children,j.mode,O,R.key),ir(O,R),O.return=j,j=O):(O=Iu(R.type,R.key,R.props,null,j.mode,O),ir(O,R),O.return=j,j=O)}return l(j);case Cl:e:{for(q=R.key;E!==null;){if(E.key===q)if(E.tag===4&&E.stateNode.containerInfo===R.containerInfo&&E.stateNode.implementation===R.implementation){t(j,E.sibling),O=r(E,R.children||[]),O.return=j,j=O;break e}else{t(j,E);break}else n(j,E);E=E.sibling}O=Ef(R,j.mode,O),O.return=j,j=O}return l(j);case or:return R=oi(R),M(j,E,R,O)}if(_l(R))return w(j,E,R,O);if(vl(R)){if(q=vl(R),typeof q!="function")throw Error(V(150));return R=q.call(R),C(j,E,R,O)}if(typeof R.then=="function")return M(j,E,xu(R),O);if(R.$$typeof===ga)return M(j,E,bu(j,R),O);Su(j,R)}return typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint"?(R=""+R,E!==null&&E.tag===6?(t(j,E.sibling),O=r(E,R),O.return=j,j=O):(t(j,E),O=zf(R,j.mode,O),O.return=j,j=O),l(j)):t(j,E)}return function(j,E,R,O){try{io=0;var q=M(j,E,R,O);return zs=null,q}catch(F){if(F===Js||F===dd)throw F;var G=St(29,F,null,j.mode);return G.lanes=O,G.return=j,G}finally{}}}var Ni=R1(!0),M1=R1(!1),ur=!1;function Fm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _h(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function wr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Tr(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ve&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=xc(e),z1(e,null,t),n}return ud(e,a,n,t),xc(e)}function ql(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Xg(e,t)}}function Nf(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var l={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=l:i=i.next=l,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Oh=!1;function Yl(){if(Oh){var e=Ts;if(e!==null)throw e}}function Pl(e,n,t,a){Oh=!1;var r=e.updateQueue;ur=!1;var i=r.firstBaseUpdate,l=r.lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var f=c,m=f.next;f.next=null,l===null?i=m:l.next=m,l=f;var g=e.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==l&&(c===null?g.firstBaseUpdate=m:c.next=m,g.lastBaseUpdate=f))}if(i!==null){var x=r.baseState;l=0,g=m=f=null,c=i;do{var v=c.lane&-536870913,S=v!==c.lane;if(S?($e&v)===v:(a&v)===v){v!==0&&v===ji&&(Oh=!0),g!==null&&(g=g.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var w=e,C=c;v=n;var M=t;switch(C.tag){case 1:if(w=C.payload,typeof w=="function"){x=w.call(M,x,v);break e}x=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=C.payload,v=typeof w=="function"?w.call(M,x,v):w,v==null)break e;x=rn({},x,v);break e;case 2:ur=!0}}v=c.callback,v!==null&&(e.flags|=64,S&&(e.flags|=8192),S=r.callbacks,S===null?r.callbacks=[v]:S.push(v))}else S={lane:v,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(m=g=S,f=x):g=g.next=S,l|=v;if(c=c.next,c===null){if(c=r.shared.pending,c===null)break;S=c,c=S.next,S.next=null,r.lastBaseUpdate=S,r.shared.pending=null}}while(!0);g===null&&(f=x),r.baseState=f,r.firstBaseUpdate=m,r.lastBaseUpdate=g,i===null&&(r.shared.lanes=0),kr|=l,e.lanes=l,e.memoizedState=x}}function D1(e,n){if(typeof e!="function")throw Error(V(191,e));e.call(n)}function k1(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)D1(t[e],n)}var Mr=Ea(null),Ec=Ea(0);function Tv(e,n){e=Ka,dn(Ec,e),dn(Mr,n),Ka=e|n.baseLanes}function Ah(){dn(Ec,Ka),dn(Mr,Mr.current)}function Wm(){Ka=Ec.current,Zn(Mr),Zn(Ec)}var Jn=Ea(null),at=null;function zr(e){var n=e.alternate;dn(Xn,Xn.current&1),dn(Jn,e),at===null&&(n===null||Mr.current!==null||n.memoizedState!==null)&&(at=e)}function Rh(e){dn(Xn,Xn.current),dn(Jn,e),at===null&&(at=e)}function U1(e){e.tag===22?(dn(Xn,Xn.current),dn(Jn,e),at===null&&(at=e)):Er()}function Er(){dn(Xn,Xn.current),dn(Jn,Jn.current)}function Ot(e){Zn(Jn),at===e&&(at=null),Zn(Xn)}var Xn=Ea(0);function so(e,n){dn(Jn,Jn.current),dn(Xn,n)}function Jm(e){Zn(Xn),Zn(Jn),at===e&&(at=null)}function jc(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||fm(t)||j0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ya=0,Me=null,tn=null,jn=null,Nc=!1,Es=!1,Ci=!1,Cc=0,lo=0,js=null,P3=0;function xn(){throw Error(V(321))}function e0(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Bt(e[t],n[t]))return!1;return!0}function n0(e,n,t,a,r,i){return Ya=i,Me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_e.H=e===null||e.memoizedState===null?hb:mb,Ci=!1,i=t(a,r),Ci=!1,Es&&(i=H1(n,t,a,r)),B1(e),i}function B1(e){_e.H=_c;var n=tn!==null&&tn.next!==null;if(Ya=0,jn=tn=Me=null,Nc=!1,lo=0,js=null,n)throw Error(V(300));e===null||Cn||(e=e.dependencies,e!==null&&Tc(e)&&(Cn=!0))}function H1(e,n,t,a){Me=e;var r=0;do{if(Es&&(js=null),lo=0,Es=!1,25<=r)throw Error(V(301));if(r+=1,jn=tn=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}_e.H=F3,i=n(t,a)}while(Es);return i}function I3(){var e=_e.H,n=e.useState()[0];return n=typeof n.then=="function"?Co(n):n,e=e.useState()[0],(tn!==null?tn.memoizedState:null)!==e&&(Me.flags|=1024),n}function t0(){var e=Cc!==0;return Cc=0,e}function a0(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function r0(e){if(Nc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Nc=!1}Ya=0,jn=tn=Me=null,Es=!1,lo=Cc=0,js=null}function ct(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return jn===null?Me.memoizedState=jn=e:jn=jn.next=e,jn}function zn(){if(tn===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=tn.next;var n=jn===null?Me.memoizedState:jn.next;if(n!==null)jn=n,tn=e;else{if(e===null)throw Me.alternate===null?Error(V(467)):Error(V(310));tn=e,e={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},jn===null?Me.memoizedState=jn=e:jn=jn.next=e}return jn}function fd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Co(e){var n=lo;return lo+=1,js===null&&(js=[]),e=A1(js,e,n),n=Me,(jn===null?n.memoizedState:jn.next)===null&&(n=n.alternate,_e.H=n===null||n.memoizedState===null?hb:mb),e}function hd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Co(e);if(e.$$typeof===Ew)return;if(e.$$typeof===ga)return Qn(e)}throw Error(V(438,String(e)))}function i0(e){var n=null,t=Me.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Me.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=fd(),Me.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=zw;return n.index++,t}function Pa(e,n){return typeof n=="function"?n(e):n}function Vu(e){var n=zn();return s0(n,tn,e)}function s0(e,n,t){var a=e.queue;if(a===null)throw Error(V(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var l=r.next;r.next=i.next,i.next=l}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var c=l=null,f=null,m=n,g=!1;do{var x=m.lane&-536870913;if(x!==m.lane?($e&x)===x:(Ya&x)===x){var v=m.revertLane;if(v===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),x===ji&&(g=!0);else if((Ya&v)===v){m=m.next,v===ji&&(g=!0);continue}else x={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(c=f=x,l=i):f=f.next=x,Me.lanes|=v,kr|=v;x=m.action,Ci&&t(i,x),i=m.hasEagerState?m.eagerState:t(i,x)}else v={lane:x,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(c=f=v,l=i):f=f.next=v,Me.lanes|=x,kr|=x;m=m.next}while(m!==null&&m!==n);if(f===null?l=i:f.next=c,!Bt(i,e.memoizedState)&&(Cn=!0,g&&(t=Ts,t!==null)))throw t;e.memoizedState=i,e.baseState=l,e.baseQueue=f,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Cf(e){var n=zn(),t=n.queue;if(t===null)throw Error(V(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var l=r=r.next;do i=e(i,l.action),l=l.next;while(l!==r);Bt(i,n.memoizedState)||(Cn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function L1(e,n,t){var a=Me,r=zn(),i=Ue;if(i){if(t===void 0)throw Error(V(407));t=t()}else t=n();var l=!Bt((tn||r).memoizedState,t);if(l&&(r.memoizedState=t,Cn=!0),r=r.queue,l0(Y1.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||l||jn!==null&&(jn.memoizedState.tag&1)!==0,Bs(e?9:8,{destroy:void 0},q1.bind(null,a,r,t,n),null),e){if(a.flags|=2048,an===null)throw Error(V(349));i||Ya&127||$1(a,n,t)}return t}function $1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Me.updateQueue,n===null?(n=fd(),Me.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function q1(e,n,t,a){n.value=t,n.getSnapshot=a,P1(n)&&I1(e)}function Y1(e,n,t){return t(function(){P1(n)&&I1(e)})}function P1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Bt(e,t)}catch{return!0}}function I1(e){var n=Hi(e,2);n!==null&&wt(n,e,2)}function Mh(e){var n=ct();if(typeof e=="function"){var t=e;if(e=t(),Ci){fr(!0);try{t()}finally{fr(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:e},n}function K1(e,n,t,a){return e.baseState=t,s0(e,tn,typeof a=="function"?a:Pa)}function K3(e,n,t,a,r){if(pd(e))throw Error(V(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){i.listeners.push(l)}};_e.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,G1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function G1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=_e.T,l={};l.types=i!==null?i.types:null,_e.T=l;try{var c=t(r,a),f=_e.S;f!==null&&f(l,c),zv(e,n,c)}catch(m){Dh(e,n,m)}finally{i!==null&&l.types!==null&&(i.types=l.types),_e.T=i}}else try{i=t(r,a),zv(e,n,i)}catch(m){Dh(e,n,m)}}function zv(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Ev(e,n,a)},function(a){return Dh(e,n,a)}):Ev(e,n,t)}function Ev(e,n,t){n.status="fulfilled",n.value=t,V1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,G1(e,t)))}function Dh(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,V1(n),n=n.next;while(n!==a)}e.action=null}function V1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Q1(e,n){return n}function jv(e,n){if(Ue){var t=an.formState;if(t!==null){e:{var a=Me;if(Ue){if(un){n:{for(var r=un,i=Xt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Ft(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){un=Ft(r.nextSibling),a=r.data==="F!";break e}}Rr(a)}a=!1}a&&(n=t[0])}}return t=ct(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Q1,lastRenderedState:n},t.queue=a,t=cb.bind(null,Me,a),a.dispatch=t,a=Mh(!1),i=d0.bind(null,Me,!1,a.queue),a=ct(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=K3.bind(null,Me,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Nv(e){var n=zn();return Z1(n,tn,e)}function Z1(e,n,t){if(n=s0(e,n,Q1)[0],e=Vu(Pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Co(n)}catch(l){throw l===Js?dd:l}else a=n;n=zn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(Me.flags|=2048,Bs(9,{destroy:void 0},G3.bind(null,r,t),null)),[a,i,e]}function G3(e,n){e.action=n}function Cv(e){var n=zn(),t=tn;if(t!==null)return Z1(n,t,e);zn(),n=n.memoizedState,t=zn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Bs(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Me.updateQueue,n===null&&(n=fd(),Me.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function X1(){return zn().memoizedState}function Qu(e,n,t,a){var r=ct();Me.flags|=e,r.memoizedState=Bs(1|n,{destroy:void 0},t,a===void 0?null:a)}function md(e,n,t,a){var r=zn();a=a===void 0?null:a;var i=r.memoizedState.inst;tn!==null&&a!==null&&e0(a,tn.memoizedState.deps)?r.memoizedState=Bs(n,i,t,a):(Me.flags|=e,r.memoizedState=Bs(1|n,i,t,a))}function _v(e,n){Qu(8390656,8,e,n)}function l0(e,n){md(2048,8,e,n)}function V3(e){Me.flags|=4;var n=Me.updateQueue;if(n===null)n=fd(),Me.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function F1(e){var n=zn().memoizedState;return V3({ref:n,nextImpl:e}),function(){if(Ve&2)throw Error(V(440));return n.impl.apply(void 0,arguments)}}function W1(e,n){return md(4,2,e,n)}function J1(e,n){return md(4,4,e,n)}function eb(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function nb(e,n,t){t=t!=null?t.concat([e]):null,md(4,4,eb.bind(null,n,e),t)}function o0(){}function tb(e,n){var t=zn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&e0(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function ab(e,n){var t=zn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&e0(n,a[1]))return a[0];if(a=e(),Ci){fr(!0);try{e()}finally{fr(!1)}}return t.memoizedState=[a,n],a}function u0(e,n,t){return t===void 0||Ya&1073741824&&!($e&261930)?e.memoizedState=n:(e.memoizedState=t,e=Zb(),Me.lanes|=e,kr|=e,t)}function rb(e,n,t,a){return Bt(t,n)?t:Mr.current!==null?(e=u0(e,t,a),Bt(e,n)||(Cn=!0),e):!(Ya&106)||Ya&1073741824&&!($e&261930)?(Cn=!0,e.memoizedState=t):(e=Zb(),Me.lanes|=e,kr|=e,n)}function ib(e,n,t,a,r){var i=Qe.p;Qe.p=i!==0&&8>i?i:8;var l=_e.T,c={};c.types=l!==null?l.types:null,_e.T=c,d0(e,!1,n,t);try{var f=r(),m=_e.S;if(m!==null&&m(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var g=Y3(f,a);Il(e,n,g,Ut(e))}else Il(e,n,a,Ut(e))}catch(x){Il(e,n,{then:function(){},status:"rejected",reason:x},Ut())}finally{Qe.p=i,l!==null&&c.types!==null&&(l.types=c.types),_e.T=l}}function Q3(){}function kh(e,n,t,a){if(e.tag!==5)throw Error(V(476));var r=sb(e).queue;ib(e,r,n,pi,t===null?Q3:function(){return lb(e),t(a)})}function sb(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:pi,baseState:pi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:pi},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Pa,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function lb(e){var n=sb(e);n.next===null&&(n=e.alternate.memoizedState),Il(e,n.next.queue,{},Ut())}function c0(){return Qn(Is)}function ob(){return zn().memoizedState}function ub(){return zn().memoizedState}function Z3(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Ut();e=wr(t);var a=Tr(n,e,t);a!==null&&(wt(a,n,t),ql(a,n,t)),n={cache:Qm()},e.payload=n;return}n=n.return}}function X3(e,n,t){var a=Ut();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},pd(e)?db(n,t):(t=Km(e,n,t,a),t!==null&&(wt(t,e,a),fb(t,n,a)))}function cb(e,n,t){var a=Ut();Il(e,n,t,a)}function Il(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(pd(e))db(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var l=n.lastRenderedState,c=i(l,t);if(r.hasEagerState=!0,r.eagerState=c,Bt(c,l))return ud(e,n,r,0),an===null&&od(),!1}catch{}finally{}if(t=Km(e,n,r,a),t!==null)return wt(t,e,a),fb(t,n,a),!0}return!1}function d0(e,n,t,a){if(a={lane:2,revertLane:w0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},pd(e)){if(n)throw Error(V(479))}else n=Km(e,t,a,2),n!==null&&wt(n,e,2)}function pd(e){var n=e.alternate;return e===Me||n!==null&&n===Me}function db(e,n){Es=Nc=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function fb(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Xg(e,t)}}var _c={readContext:Qn,use:hd,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useLayoutEffect:xn,useInsertionEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useSyncExternalStore:xn,useId:xn,useHostTransitionStatus:xn,useFormState:xn,useActionState:xn,useOptimistic:xn,useMemoCache:xn,useCacheRefresh:xn,useEffectEvent:xn},hb={readContext:Qn,use:hd,useCallback:function(e,n){return ct().memoizedState=[e,n===void 0?null:n],e},useContext:Qn,useEffect:_v,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,Qu(4194308,4,eb.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Qu(4194308,4,e,n)},useInsertionEffect:function(e,n){Qu(4,2,e,n)},useMemo:function(e,n){var t=ct();n=n===void 0?null:n;var a=e();if(Ci){fr(!0);try{e()}finally{fr(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=ct();if(t!==void 0){var r=t(n);if(Ci){fr(!0);try{t(n)}finally{fr(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=X3.bind(null,Me,e),[a.memoizedState,e]},useRef:function(e){var n=ct();return e={current:e},n.memoizedState=e},useState:function(e){e=Mh(e);var n=e.queue,t=cb.bind(null,Me,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:o0,useDeferredValue:function(e,n){var t=ct();return u0(t,e,n)},useTransition:function(){var e=Mh(!1);return e=ib.bind(null,Me,e.queue,!0,!1),ct().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Me,r=ct();if(Ue){if(t===void 0)throw Error(V(407));t=t()}else{if(t=n(),an===null)throw Error(V(349));$e&127||$1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,_v(Y1.bind(null,a,i,e),[e]),a.flags|=2048,Bs(9,{destroy:void 0},q1.bind(null,a,i,t,n),null),t},useId:function(){var e=ct(),n=an.identifierPrefix;if(Ue){var t=Sa,a=xa;t=(a&~(1<<32-kt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Cc++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=P3++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:c0,useFormState:jv,useActionState:jv,useOptimistic:function(e){var n=ct();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=d0.bind(null,Me,!0,t),t.dispatch=n,[e,n]},useMemoCache:i0,useCacheRefresh:function(){return ct().memoizedState=Z3.bind(null,Me)},useEffectEvent:function(e){var n=ct(),t={impl:e};return n.memoizedState=t,function(){if(Ve&2)throw Error(V(440));return t.impl.apply(void 0,arguments)}}},mb={readContext:Qn,use:hd,useCallback:tb,useContext:Qn,useEffect:l0,useImperativeHandle:nb,useInsertionEffect:W1,useLayoutEffect:J1,useMemo:ab,useReducer:Vu,useRef:X1,useState:function(){return Vu(Pa)},useDebugValue:o0,useDeferredValue:function(e,n){var t=zn();return rb(t,tn.memoizedState,e,n)},useTransition:function(){var e=Vu(Pa)[0],n=zn().memoizedState;return[typeof e=="boolean"?e:Co(e),n]},useSyncExternalStore:L1,useId:ob,useHostTransitionStatus:c0,useFormState:Nv,useActionState:Nv,useOptimistic:function(e,n){var t=zn();return K1(t,tn,e,n)},useMemoCache:i0,useCacheRefresh:ub,useEffectEvent:F1},F3={readContext:Qn,use:hd,useCallback:tb,useContext:Qn,useEffect:l0,useImperativeHandle:nb,useInsertionEffect:W1,useLayoutEffect:J1,useMemo:ab,useReducer:Cf,useRef:X1,useState:function(){return Cf(Pa)},useDebugValue:o0,useDeferredValue:function(e,n){var t=zn();return tn===null?u0(t,e,n):rb(t,tn.memoizedState,e,n)},useTransition:function(){var e=Cf(Pa)[0],n=zn().memoizedState;return[typeof e=="boolean"?e:Co(e),n]},useSyncExternalStore:L1,useId:ob,useHostTransitionStatus:c0,useFormState:Cv,useActionState:Cv,useOptimistic:function(e,n){var t=zn();return tn!==null?K1(t,tn,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:i0,useCacheRefresh:ub,useEffectEvent:F1};function _f(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:rn({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Uh={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Ut(),r=wr(a);r.payload=n,t!=null&&(r.callback=t),n=Tr(e,r,a),n!==null&&(wt(n,e,a),ql(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Ut(),r=wr(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=Tr(e,r,a),n!==null&&(wt(n,e,a),ql(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Ut(),a=wr(t);a.tag=2,n!=null&&(a.callback=n),n=Tr(e,a,t),n!==null&&(wt(n,e,t),ql(n,e,t))}};function Ov(e,n,t,a,r,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,l):n.prototype&&n.prototype.isPureReactComponent?!to(t,a)||!to(r,i):!0}function Av(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Uh.enqueueReplaceState(n,n.state,null)}function _i(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=rn({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function pb(e){bc(e)}function vb(e){console.error(e)}function yb(e){bc(e)}function Oc(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Rv(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Bh(e,n,t){return t=wr(t),t.tag=3,t.payload={element:null},t.callback=function(){Oc(e,n)},t}function gb(e){return e=wr(e),e.tag=3,e}function bb(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){Rv(n,t,a)}}var l=t.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){Rv(n,t,a),typeof r!="function"&&(jr===null?jr=new Set([this]):jr.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function W3(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&zi(n,t,r,!0),t=Jn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return at===null?Hc():t.alternate===null&&Sn===0&&(Sn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===zc?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Uf(e,a,r)),!1;case 22:return t.flags|=65536,a===zc?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Uf(e,a,r)),!1}throw Error(V(435,t.tag))}return Uf(e,a,r),Hc(),!1}if(Ue)return n=Jn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Eh&&(e=Error(V(422),{cause:a}),ro(Zt(e,t)))):(a!==Eh&&(n=Error(V(423),{cause:a}),ro(Zt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Zt(a,t),r=Bh(e.stateNode,a,r),Nf(e,r),Sn!==4&&(Sn=2)),!1;var i=Error(V(520),{cause:a});if(i=Zt(i,t),Ql===null?Ql=[i]:Ql.push(i),Sn!==4&&(Sn=2),n===null)return!0;a=Zt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Bh(t.stateNode,a,e),Nf(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(jr===null||!jr.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=gb(r),bb(r,e,t,a),Nf(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var f0=Error(V(461)),Cn=!1;function Mn(e,n,t,a){n.child=e===null?M1(n,null,t,a):Ni(n,e.child,t,a)}function Mv(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var l={};for(var c in a)c!=="ref"&&(l[c]=a[c])}else l=a;return Ei(n),a=n0(e,n,t,l,i,r),c=t0(),e!==null&&!Cn?(a0(e,n,r),Ia(e,n,r)):(Ue&&c&&cd(n),n.flags|=1,Mn(e,n,a,r),n.child)}function Dv(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!Gm(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,xb(e,n,i,a,r)):(e=Iu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!m0(e,r)){var l=i.memoizedProps;if(t=t.compare,t=t!==null?t:to,t(l,a)&&e.ref===n.ref)return Ia(e,n,r)}return n.flags|=1,e=Ba(i,a),e.ref=n.ref,e.return=n,n.child=e}function xb(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(to(i,a)&&e.ref===n.ref)if(Cn=!1,n.pendingProps=a=i,m0(e,r))e.flags&131072&&(Cn=!0);else return n.lanes=e.lanes,Ia(e,n,r)}return Hh(e,n,t,a,r)}function Sb(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return kv(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Gu(n,i!==null?i.cachePool:null),i!==null?Tv(n,i):Ah(),U1(n);else return a=n.lanes=536870912,kv(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Gu(n,i.cachePool),Tv(n,i),Er(),n.memoizedState=null):(e!==null&&Gu(n,null),Ah(),Er());return Mn(e,n,r,t),n.child}function Kl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function kv(e,n,t,a,r){var i=Zm();return i=i===null?null:{parent:Nn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Gu(n,null),Ah(),U1(n),e!==null&&zi(e,n,a,!0),n.childLanes=r,null}function Zu(e,n){return n=vd({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Uv(e,n,t){return Ni(n,e.child,null,t),e=Zu(n,n.pendingProps),e.flags|=2,Ot(n),n.memoizedState=null,e}function J3(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Ue){if(a.mode==="hidden")return e=Zu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Kl(null,e);if(Rh(n),(e=un)?(e=x2(e,Xt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ar!==null?{id:xa,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},t=j1(e),t.return=n,n.child=t,qn=n,un=null)):e=null,e===null)throw Rr(n);return n.lanes=536870912,null}return Zu(n,a)}var i=e.memoizedState;if(i!==null){var l=i.dehydrated;if(Rh(n),r)if(n.flags&256)n.flags&=-257,n=Uv(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(V(558));else if(Cn||zi(e,n,t,!1),r=(t&e.childLanes)!==0,Cn||r){if(Mr.current===null){if(a=an,a!==null&&(l=Fg(a,t),l!==0&&l!==i.retryLane))throw i.retryLane=l,Hi(e,l),wt(a,e,l),f0;Hc()}n=Uv(e,n,t)}else e=i.treeContext,un=Ft(l.nextSibling),qn=n,Ue=!0,Sr=null,Xt=!1,e!==null&&C1(n,e),n=Zu(n,a),n.flags|=134221824;return n}return e=Ba(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function ns(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(V(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Hh(e,n,t,a,r){return Ei(n),t=n0(e,n,t,a,void 0,r),a=t0(),e!==null&&!Cn?(a0(e,n,r),Ia(e,n,r)):(Ue&&a&&cd(n),n.flags|=1,Mn(e,n,t,r),n.child)}function Bv(e,n,t,a,r,i){return Ei(n),n.updateQueue=null,t=H1(n,a,t,r),B1(e),a=t0(),e!==null&&!Cn?(a0(e,n,i),Ia(e,n,i)):(Ue&&a&&cd(n),n.flags|=1,Mn(e,n,t,i),n.child)}function Hv(e,n,t,a,r){if(Ei(n),n.stateNode===null){var i=hs,l=t.contextType;typeof l=="object"&&l!==null&&(i=Qn(l)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Uh,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Fm(n),l=t.contextType,i.context=typeof l=="object"&&l!==null?Qn(l):hs,i.state=n.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(_f(n,t,l,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(l=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),l!==i.state&&Uh.enqueueReplaceState(i,i.state,null),Pl(n,a,i,r),Yl(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var c=n.memoizedProps,f=_i(t,c);i.props=f;var m=i.context,g=t.contextType;l=hs,typeof g=="object"&&g!==null&&(l=Qn(g));var x=t.getDerivedStateFromProps;g=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=n.pendingProps!==c,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||m!==l)&&Av(n,i,a,l),ur=!1;var v=n.memoizedState;i.state=v,Pl(n,a,i,r),Yl(),m=n.memoizedState,c||v!==m||ur?(typeof x=="function"&&(_f(n,t,x,a),m=n.memoizedState),(f=ur||Ov(n,t,f,a,v,m,l))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=m),i.props=a,i.state=m,i.context=l,a=f):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,_h(e,n),l=n.memoizedProps,g=_i(t,l),i.props=g,x=n.pendingProps,v=i.context,m=t.contextType,f=hs,typeof m=="object"&&m!==null&&(f=Qn(m)),c=t.getDerivedStateFromProps,(m=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==x||v!==f)&&Av(n,i,a,f),ur=!1,v=n.memoizedState,i.state=v,Pl(n,a,i,r),Yl();var S=n.memoizedState;l!==x||v!==S||ur||e!==null&&e.dependencies!==null&&Tc(e.dependencies)?(typeof c=="function"&&(_f(n,t,c,a),S=n.memoizedState),(g=ur||Ov(n,t,g,a,v,S,f)||e!==null&&e.dependencies!==null&&Tc(e.dependencies))?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,S,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,S,f)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=S),i.props=a,i.state=S,i.context=f,a=g):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,ns(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=Ni(n,e.child,null,r),n.child=Ni(n,null,t,r)):Mn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Ia(e,n,r),e}function Lv(e,n,t,a){return Ti(),n.flags|=256,Mn(e,n,t,a),n.child}var Lh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $h(e){return{baseLanes:e,cachePool:O1()}}function qh(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Rt),e}function wb(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(Xn.current&2)!==0),l&&(r=!0,n.flags&=-129),l=(n.flags&32)!==0,n.flags&=-33,e===null){if(Ue){if(r?zr(n):Er(),(e=un)?(e=x2(e,Xt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ar!==null?{id:xa,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},t=j1(e),t.return=n,n.child=t,qn=n,un=null)):e=null,e===null)throw Rr(n);return j0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Er(),r=n.mode,i=vd({mode:"hidden",children:i},r),a=vi(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=$h(t),a.childLanes=qh(e,l,t),n.memoizedState=Lh,Kl(null,a)):(zr(n),h0(n,i))}var c=e.memoizedState;if(c!==null){var f=c.dehydrated;if(f!==null)return eT(e,n,i,l,a,f,c,t)}return r?(Er(),r=a.fallback,i=n.mode,c=e.child,f=c.sibling,a=Ba(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,f!==null?r=Ba(f,r):(r=vi(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Kl(null,a),a=n.child,r=e.child.memoizedState,r===null?r=$h(t):(i=r.cachePool,i!==null?(c=Nn._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=O1(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=qh(e,l,t),n.memoizedState=Lh,Kl(e.child,a)):(zr(n),t=e.child,e=t.sibling,t=Ba(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(l=n.deletions,l===null?(n.deletions=[e],n.flags|=16):l.push(e)),n.child=t,n.memoizedState=null,t)}function h0(e,n){return n=vd({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function vd(e,n){return e=St(22,e,null,n),e.lanes=0,e}function wu(e,n,t){return Ni(n,e.child,null,t),e=h0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function eT(e,n,t,a,r,i,l,c){if(t)return n.flags&256?(zr(n),n.flags&=-257,wu(e,n,c)):n.memoizedState!==null?(Er(),n.child=e.child,n.flags|=128,null):(Er(),i=r.fallback,l=n.mode,r=vd({mode:"visible",children:r.children},l),i=vi(i,l,c,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,Ni(n,e.child,null,c),r=n.child,r.memoizedState=$h(c),r.childLanes=qh(e,a,c),n.memoizedState=Lh,Kl(null,r));if(zr(n),j0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var f=a.dgst;return a=f,a!==""&&(r=Error(V(419)),r.stack="",r.digest=a,ro({value:r,source:null,stack:null})),wu(e,n,c)}if(Cn||zi(e,n,c,!1),a=(c&e.childLanes)!==0,Cn||a){if(Mr.current!==null)return wu(e,n,c);if(a=an,a!==null&&(r=Fg(a,c),r!==0&&r!==l.retryLane))throw l.retryLane=r,Hi(e,r),wt(a,e,r),f0;return fm(i)||Hc(),wu(e,n,c)}return fm(i)?(n.flags|=192,n.child=e.child,null):(e=l.treeContext,un=Ft(i.nextSibling),qn=n,Ue=!0,Sr=null,Xt=!1,e!==null&&C1(n,e),n=h0(n,r.children),n.flags|=134221824,n)}function $v(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Ku(e.return,n,t)}function qv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&jc(t)===null&&(n=e),e=e.sibling}return n}function Tu(e,n,t,a,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(l.isBackwards=n,l.rendering=null,l.renderingStartTime=0,l.last=a,l.tail=t,l.tailMode=r,l.treeForkCount=i)}function Of(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Yh(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var l=Xn.current;if(n.flags&128)return so(n,l),null;var c=(l&2)!==0;if(c?(l=l&1|2,n.flags|=128):l&=1,so(n,l),r==="backwards"&&e!==null?(Of(e),Mn(e,n,a,t),Of(e)):Mn(e,n,a,t),a=Ue?ao:0,!c&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&$v(e,t,n);else if(e.tag===19)$v(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=qv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Of(n)),Tu(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&jc(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Tu(n,!0,t,null,i,a);break;case"together":Tu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=qv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),Tu(n,!1,r,t,i,a)}return n.child}function Yv(e,n,t){var a=n.pendingProps;return mr(n,n.type,a.value),Mn(e,n,a.children,t),n.child}function Ia(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),kr|=n.lanes,!(t&n.childLanes))if(e!==null){if(zi(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(V(153));if(n.child!==null){for(e=n.child,t=Ba(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ba(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function m0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&Tc(e)))}function nT(e,n,t){switch(n.tag){case 3:pc(n,n.stateNode.containerInfo),mr(n,Nn,e.memoizedState.cache),Ti();break;case 27:case 5:ph(n);break;case 4:pc(n,n.stateNode.containerInfo);break;case 10:mr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Rh(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return zr(n),n.flags|=128,null;a=zi(e,n,t,!1);var r=n.child.childLanes;return a||t&r?wb(e,n,t):(zr(n),e=Ia(e,n,t),e!==null?e.sibling:null)}zr(n);break;case 19:if(n.flags&128)return Yh(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(zi(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Yh(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),so(n,Xn.current),a)break;return null;case 22:return n.lanes=0,Sb(e,n,t,n.pendingProps);case 24:mr(n,Nn,e.memoizedState.cache)}return Ia(e,n,t)}function Tb(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)Cn=!0;else{if(!m0(e,t)&&!(n.flags&128))return Cn=!1,nT(e,n,t);Cn=!!(e.flags&131072)}else Cn=!1,Ue&&n.flags&1048576&&N1(n,ao,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=oi(n.elementType),n.type=e,typeof e=="function")Gm(e)?(a=_i(e,a),n.tag=1,n=Hv(null,n,e,a,t)):(n.tag=0,n=Hh(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===Mm){n.tag=11,n=Mv(null,n,e,a,t);break e}else if(r===Dm){n.tag=14,n=Dv(null,n,e,a,t);break e}else if(r===ga){n.tag=10,n.type=e,n=Yv(null,n,t);break e}}throw n=hh(e)||e,Error(V(306,n,""))}}return n;case 0:return Hh(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=_i(a,n.pendingProps),Hv(e,n,a,r,t);case 3:e:{if(pc(n,n.stateNode.containerInfo),e===null)throw Error(V(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,_h(e,n),Pl(n,a,null,t);var l=n.memoizedState;if(a=l.cache,mr(n,Nn,a),a!==i.cache&&Nh(n,[Nn],t,!0),Yl(),a=l.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:l.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=Lv(e,n,a,t);break e}else if(a!==r){r=Zt(Error(V(424)),n),ro(r),n=Lv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(un=Ft(e.firstChild),qn=n,Ue=!0,Sr=null,Xt=!0,t=M1(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Ti(),a===r){n=Ia(e,n,t);break e}Mn(e,n,a,t)}n=n.child}return n;case 26:return ns(e,n),e===null?(t=hy(n.type,null,n.pendingProps,null))?n.memoizedState=t:Ue||(n.stateNode=f2(n.type,n.pendingProps,xr.current,n)):n.memoizedState=hy(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ph(n),e===null&&Ue&&(a=n.stateNode=S2(n.type,n.pendingProps,xr.current),qn=n,Xt=!0,r=un,$r(n.type)?(hm=r,un=Ft(a.firstChild)):un=r),Mn(e,n,n.pendingProps.children,t),ns(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Ue&&((r=a=un)&&(a=ZT(a,n.type,n.pendingProps,Xt),a!==null?(n.stateNode=a,qn=n,un=Ft(a.firstChild),Xt=!1,r=!0):r=!1),r||Rr(n)),ph(n),r=n.type,i=n.pendingProps,l=e!==null?e.memoizedProps:null,a=i.children,um(r,i)?a=null:l!==null&&um(r,l)&&(n.flags|=32),n.memoizedState!==null&&(r=n0(e,n,I3,null,null,t),Is._currentValue=r),ns(e,n),Mn(e,n,a,t),n.child;case 6:return e===null&&Ue&&((e=t=un)&&(t=XT(t,n.pendingProps,Xt),t!==null?(n.stateNode=t,qn=n,un=null,e=!0):e=!1),e||Rr(n)),null;case 13:return wb(e,n,t);case 4:return pc(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Ni(n,null,a,t):Mn(e,n,a,t),n.child;case 11:return Mv(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,ns(e,n),Mn(e,n,a,t),n.child;case 8:return Mn(e,n,n.pendingProps.children,t),n.child;case 12:return Mn(e,n,n.pendingProps.children,t),n.child;case 10:return Yv(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Ei(n),r=Qn(r),a=a(r),n.flags|=1,Mn(e,n,a,t),n.child;case 14:return Dv(e,n,n.type,n.pendingProps,t);case 15:return xb(e,n,n.type,n.pendingProps,t);case 19:return Yh(e,n,t);case 31:return J3(e,n,t);case 22:return Sb(e,n,t,n.pendingProps);case 24:return Ei(n),a=Qn(Nn),e===null?(r=Zm(),r===null&&(r=an,i=Qm(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},Fm(n),mr(n,Nn,r)):(e.lanes&t&&(_h(e,n),Pl(n,null,null,t),Yl()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),mr(n,Nn,a)):(a=i.cache,mr(n,Nn,a),a!==r.cache&&Nh(n,[Nn],t,!0))),Mn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Ue&&cd(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:ns(e,n),Mn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(V(156,n.tag))}function Ra(e){e.flags|=4}function Af(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?vy(n,a):vy(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Wb())e.flags|=8192;else throw gi=zc,Xm}else e.flags&=-16777217}function Pv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!E2(n))if(Wb())e.flags|=8192;else throw gi=zc,Xm}function zu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Qg():536870912,e.lanes|=n,Hs|=n)}function bl(e,n){if(!Ue)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function on(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function tT(e,n,t){var a=n.pendingProps;switch(Vm(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return on(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ha(Nn),Ds(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Vi(n)?Ra(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,jf())),on(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Ra(n),i!==null?(on(n),Pv(n,i)):(on(n),Af(n,r,null,a,t))):i?i!==e.memoizedState?(Ra(n),on(n),Pv(n,i)):(on(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Ra(n),on(n),Af(n,r,e,a,t)),null;case 27:if(vc(n),t=xr.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ra(n);else{if(!a){if(n.stateNode===null)throw Error(V(166));return on(n),n.subtreeFlags&=-33554433,null}e=wa.current,Vi(n)?vv(n):(e=S2(r,a,t),n.stateNode=e,Ra(n))}return on(n),n.subtreeFlags&=-33554433,null;case 5:if(vc(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ra(n);else{if(!a){if(n.stateNode===null)throw Error(V(166));return on(n),n.subtreeFlags&=-33554433,null}if(i=wa.current,Vi(n))vv(n);else{var l=co(xr.current);switch(i){case 1:i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=l.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?l.createElement(r,{is:a.is}):l.createElement(r)}}i[Vn]=n,i[zt]=a;e:for(l=n.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===n)break e;for(;l.sibling===null;){if(l.return===null||l.return===n)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}n.stateNode=i;e:switch(Fn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Ra(n)}}return on(n),n.subtreeFlags&=-33554433,Af(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Ra(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(V(166));if(e=xr.current,Vi(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=qn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Vn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||c2(e.nodeValue,t)),e||Rr(n,!0)}else e=co(e).createTextNode(a),e[Vn]=n,n.stateNode=e}return on(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Vi(n),t!==null){if(e===null){if(!a)throw Error(V(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(557));e[Vn]=n}else Ti(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),e=!1}else t=jf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Ot(n),n):(Ot(n),null);if(n.flags&128)throw Error(V(558))}return on(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Vi(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(V(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(V(317));r[Vn]=n}else Ti(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),r=!1}else r=jf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(Ot(n),n):(Ot(n),null)}return Ot(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),zu(n,n.updateQueue),on(n),null);case 4:return Ds(),e===null&&T0(n.stateNode.containerInfo),n.flags|=67108864,on(n),null;case 10:return Ha(n.type),on(n),null;case 19:if(Jm(n),a=n.memoizedState,a===null)return on(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)bl(a,!1);else{if(Sn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=jc(e),i!==null){for(n.flags|=128,bl(a,!1),e=i.updateQueue,n.updateQueue=e,zu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)E1(t,e),t=t.sibling;return so(n,Xn.current&1|2),Ue&&Da(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Mt()>Uc&&(n.flags|=128,r=!0,bl(a,!1),n.lanes=4194304)}else{if(!r)if(e=jc(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,zu(n,e),bl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Ue)return on(n),null}else 2*Mt()-a.renderingStartTime>Uc&&t!==536870912&&(n.flags|=128,r=!0,bl(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Mt(),e.sibling=null,i=Xn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Ue?so(n,i):(t=i,dn(Jn,n),dn(Xn,t),at===null&&(at=n)),Ue&&Da(n,a.treeForkCount),e}return on(n),null;case 22:case 23:return Ot(n),Wm(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),t=n.updateQueue,t!==null&&zu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Zn(yi),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ha(Nn),on(n),null;case 25:return null;case 30:return n.flags|=33554432,on(n),null}throw Error(V(156,n.tag))}function aT(e,n){switch(Vm(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ha(Nn),Ds(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return vc(n),null;case 31:if(n.memoizedState!==null){if(Ot(n),n.alternate===null)throw Error(V(340));Ti()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Ot(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(V(340));Ti()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Jm(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Ds(),null;case 10:return Ha(n.type),null;case 22:case 23:return Ot(n),Wm(),e!==null&&Zn(yi),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ha(Nn),null;case 25:return null;default:return null}}function zb(e,n){switch(Vm(n),n.tag){case 3:Ha(Nn),Ds();break;case 26:case 27:case 5:vc(n);break;case 4:Ds();break;case 31:n.memoizedState!==null&&Ot(n);break;case 13:Ot(n);break;case 19:Jm(n);break;case 10:Ha(n.type);break;case 22:case 23:Ot(n),Wm(),e!==null&&Zn(yi);break;case 24:Ha(Nn)}}function _o(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,l=t.inst;a=i(),l.destroy=a}t=t.next}while(t!==r)}}catch(c){Je(n,n.return,c)}}function Dr(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var l=a.inst,c=l.destroy;if(c!==void 0){l.destroy=void 0,r=n;var f=t,m=c;try{m()}catch(g){Je(r,f,g)}}}a=a.next}while(a!==i)}}catch(g){Je(n,n.return,g)}}function Eb(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{k1(n,t)}catch(a){Je(e,e.return,a)}}}function jb(e,n,t){t.props=_i(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Je(e,n,a)}}function pa(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=qa(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=p2(i)),a=r.ref;break;case 7:if(e.stateNode===null){var l=new Ht(e);Tt(e.child,!1,VT,l,void 0,void 0),e.stateNode=l}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(c){Je(e,n,c)}}function Gn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Je(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Je(e,n,r)}else t.current=null}function Ac(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)b2(e.stateNode,n[t])}function Iv(e){for(var n=e.return;n!==null&&(v0(n)&&b2(e.stateNode,n.stateNode),!p0(n));)n=n.return}function Gl(e){for(var n=e.return;n!==null&&(v0(n)&&QT(e.stateNode,n.stateNode),!p0(n));)n=n.return}function p0(e){return e.tag===5||e.tag===3||e.tag===27}function v0(e){return e&&e.tag===7&&e.stateNode!==null}function Ph(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Je(e,e.return,r)}}function Rf(e,n,t){try{var a=e.stateNode;_T(a,e.type,t,n),a[zt]=n}catch(r){Je(e,e.return,r)}}function Nb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&$r(e.type)||e.tag===4}function Mf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Nb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&$r(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ih(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ba)),Ac(e,a),Ge=!0;else if(r!==4&&(r===27&&(Ac(e,a),a=null,$r(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Ih(e,n,t,a),e=e.sibling;e!==null;)Ih(e,n,t,a),e=e.sibling}function Rc(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Ac(e,a),Ge=!0;else if(r!==4&&(r===27&&(Ac(e,a),a=null,$r(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Rc(e,n,t,a),e=e.sibling;e!==null;)Rc(e,n,t,a),e=e.sibling}function Cb(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Fn(n,a,t),n[Vn]=e,n[zt]=t}catch(i){Je(e,e.return,i)}}var Mc=!1,At=null;function Kv(e){(e.tag===30||e.subtreeFlags&33554432)&&(Mc=!0)}var ya=null;function Gv(){var e=ya;return ya=null,e}var xt=0;function el(e,n,t,a,r){return xt=0,_b(e.child,n,t,a,r)}function _b(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(a!==null){var c=cm(l);a.push(c),c.view&&(i=!0)}else i||cm(l).view&&(i=!0);Mc=!0,h2(l,xt===0?n:n+"_"+xt,t),xt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||_b(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function za(e,n){for(;e!==null;)e.tag===5?m2(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||za(e.child,n)),e=e.sibling}function Xu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(V(544));var t=n.name;n=Va(n.default,n.share),n!=="none"&&(el(e,t,n,null,!1)||za(e.child,!1))}e=e.sibling}}function Kh(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=qa(a,t),i=Va(a.default,t.paired?a.share:a.enter);i!=="none"?el(e,r,i,null,!1)?(Xu(e),t.paired||n||Ls(e,a.onEnter)):za(e.child,!1):Xu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Kh(e,n),e=e.sibling;else Xu(e)}function Gh(e){if(At!==null&&At.size!==0){var n=At;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Va(t.default,t.share);if(i!=="none"&&(el(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,Ls(e,t.onShare)):za(e.child,!1)),n.delete(a),n.size===0)break}}}Gh(e)}e=e.sibling}}}function Vh(e){if(e.tag===30){var n=e.memoizedProps,t=qa(n,e.stateNode),a=At!==null?At.get(t):void 0,r=Va(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(el(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,At.delete(t),Ls(e,n.onShare)):Ls(e,n.onExit):za(e.child,!1)),At!==null&&Gh(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Vh(e),e=e.sibling;else At!==null&&Gh(e)}function Ob(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=qa(n,e.stateNode);n=Va(n.default,n.update),e.flags&=-5,n!=="none"&&el(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ob(e);e=e.sibling}}function Qh(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,za(e.child,!1))}Qh(e)}e=e.sibling}}function Fu(e){if(e.tag===30)e.stateNode.paired=null,za(e.child,!1),Qh(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Fu(e),e=e.sibling;else Qh(e)}function Ab(e){for(e=e.child;e!==null;)e.tag===30?za(e.child,!1):e.subtreeFlags&33554432&&Ab(e),e=e.sibling}function y0(e,n,t,a,r,i,l){for(var c=!1;n!==null;){if(n.tag===5){var f=n.stateNode;if(i!==null&&xt<i.length){var m=i[xt],g=cm(f);(m.view||g.view)&&(c=!0);var x;if(x=(e.flags&4)===0)if(g.clip)x=!0;else{x=m.rect;var v=g.rect;x=x.y!==v.y||x.x!==v.x||x.height!==v.height||x.width!==v.width}x&&(e.flags|=4),g.abs?g=!m.abs:(m=m.rect,g=g.rect,g=m.height!==g.height||m.width!==g.width),g&&(e.flags|=32)}else e.flags|=32;e.flags&4&&h2(f,xt===0?t:t+"_"+xt,r),c&&e.flags&4||(ya===null&&(ya=[]),ya.push(f,xt===0?a:a+"_"+xt,n.memoizedProps)),xt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&l?e.flags|=n.flags&32:y0(e,n.child,t,a,r,i,l)&&(c=!0));n=n.sibling}return c}function Rb(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=qa(t,a),i=Va(t.default,t.update),l;l=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;xt=0,r=y0(a,c,r,r,i,l,!1),e.flags&4&&r&&Ls(e,t.onUpdate)}else e.subtreeFlags&33554432&&Rb(e);e=e.sibling}}var Hn=!1,Xe=!1,ca=!1,Df=!1,Vv=typeof WeakSet=="function"?WeakSet:Set,Ln=null,da=!1,Rl=!1,Dc=!1,Zh=!1;function rT(e,n,t){if(e=e.containerInfo,lm=Ks,e=y1(e),Pm(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var c=0,f=-1,m=-1,g=0,x=0,v=e,S=null;n:for(;;){for(var w;v!==a||i!==0&&v.nodeType!==3||(f=c+i),v!==l||r!==0&&v.nodeType!==3||(m=c+r),v.nodeType===3&&(c+=v.nodeValue.length),(w=v.firstChild)!==null;)S=v,v=w;for(;;){if(v===e)break n;if(S===a&&++g===i&&(f=c),S===l&&++x===r&&(m=c),(w=v.nextSibling)!==null)break;v=S,S=v.parentNode}v=w}a=f===-1||m===-1?null:{start:f,end:m}}else a=null}a=a||{start:0,end:0}}else a=null;for(om={focusedElem:e,selectionRange:a},Ks=!1,t=(t&335544064)===t,Ln=n,n=t?9270:1024;Ln!==null;){if(e=Ln,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Vh(a[i]);if(e.alternate===null&&e.flags&2)t&&Kv(e),Eu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Vh(a),Eu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Kv(e),Eu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Ln=a):(t&&Ob(e),Eu(t))}}At=null}function Eu(e){for(;Ln!==null;){var n=Ln,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var l=_i(n.type,r);t=i.getSnapshotBeforeUpdate(l,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(c){Je(n,n.return,c)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)dm(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":dm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=qa(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Va(r.default,r.update),r!=="none"&&el(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(V(163))}if(a=n.sibling,a!==null){a.return=n.return,Ln=a;break}Ln=n.return}}function Mb(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:fa(e,t),a&4&&_o(5,t);break;case 1:if(fa(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(l){Je(t,t.return,l)}else{var r=_i(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Je(t,t.return,l)}}a&64&&Eb(t),a&512&&pa(t,t.return);break;case 3:if(fa(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{k1(e,n)}catch(l){Je(t,t.return,l)}}break;case 27:n===null&&a&4&&Cb(t);case 26:case 5:fa(e,t),n===null&&a&4&&Ph(t),a&512&&pa(t,t.return);break;case 12:fa(e,t);break;case 31:fa(e,t),a&4&&Bb(e,t);break;case 13:fa(e,t),a&4&&Hb(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=vT.bind(null,t),FT(e,t))));break;case 22:if(a=t.memoizedState!==null||Hn,!a){var i=n!==null&&n.memoizedState!==null||Xe;n=Hn,r=Xe,Hn=a,(Xe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),ra(e,t,a)):fa(e,t),Hn=n,Xe=r}break;case 30:fa(e,t),a&512&&pa(t,t.return);break;case 7:a&512&&pa(t,t.return);default:fa(e,t)}}function Xh(e,n){for(e=e.child;e!==null;)Db(e,n),e=e.sibling}function Db(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,l=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(f){Je(e,e.return,f)}Fh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ge=!0}catch(f){Je(e,e.return,f)}break;case 18:try{var c=e.stateNode;n?ly(c,!0):ly(e.stateNode,!1)}catch(f){Je(e,e.return,f)}break;case 22:case 23:e.memoizedState===null&&Xh(e,n);break;default:Xh(e,n)}}function Fh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Db(t,a);break e;case 22:t.memoizedState===null&&Fh(t,a);break e;default:Fh(t,a)}}e=e.sibling}}function kb(e){var n=e.alternate;n!==null&&(e.alternate=null,kb(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&rd(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pn=null,yt=!1;function ta(e,n,t){for(t=t.child;t!==null;)Ub(e,n,t),t=t.sibling}function Ub(e,n,t){if(Dt&&typeof Dt.onCommitFiberUnmount=="function")try{Dt.onCommitFiberUnmount(wo,t)}catch{}switch(t.tag){case 26:Xe||Gn(t,n),ta(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Xe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xe||Gn(t,n),Gl(t);var a=pn,r=yt;$r(t.type)&&(pn=t.stateNode,yt=!1),ta(e,n,t),w2(t.stateNode,t.type,t.memoizedProps),pn=a,yt=r;break;case 5:Xe||Gn(t,n),Gl(t);case 6:if(t.tag===6&&Gl(t),a=pn,r=yt,pn=null,ta(e,n,t),pn=a,yt=r,pn!==null)if(yt)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(t.stateNode),Ge=!0}catch(i){Je(t,n,i)}else try{pn.removeChild(t.stateNode),Ge=!0}catch(i){Je(t,n,i)}break;case 18:pn!==null&&(yt?(e=pn,sy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Gs(e)):sy(pn,t.stateNode));break;case 4:a=pn,r=yt,pn=t.stateNode.containerInfo,yt=!0,ta(e,n,t),pn=a,yt=r;break;case 0:case 11:case 14:case 15:Dr(2,t,n),Xe||Dr(4,t,n),ta(e,n,t);break;case 1:Xe||(Gn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&jb(t,n,a)),ta(e,n,t);break;case 21:ta(e,n,t);break;case 22:Xe=(a=Xe)||t.memoizedState!==null,ta(e,n,t),Xe=a;break;case 30:Gn(t,n),ta(e,n,t);break;case 7:Xe||Gn(t,n),ta(e,n,t);break;default:ta(e,n,t)}}function Bb(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Gs(e)}catch(t){Je(n,n.return,t)}}}function Hb(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Gs(e)}catch(t){Je(n,n.return,t)}}function iT(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Vv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Vv),n;default:throw Error(V(435,e.tag))}}function ju(e,n){var t=iT(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=yT.bind(null,e,a);a.then(r,r)}})}function ot(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],l=e,c=n,f=c;e:for(;f!==null;){switch(f.tag){case 27:if($r(f.type)){pn=f.stateNode,yt=!1;break e}break;case 5:pn=f.stateNode,yt=!1;break e;case 3:case 4:pn=f.stateNode.containerInfo,yt=!0;break e}f=f.return}if(pn===null)throw Error(V(160));Ub(l,c,i),pn=null,yt=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Lb(n,e,t),n=n.sibling}var ia=null;function Lb(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var l=a[i];l.ref.impl=l.nextImpl}ot(n,e,t),ut(e),r&4&&(Dr(3,e,e.return),_o(3,e),Dr(5,e,e.return));break;case 1:ot(n,e,t),ut(e),r&512&&(Xe||a===null||Gn(a,a.return)),r&64&&Hn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=ia,ot(n,e,t),ut(e),r&512&&(Xe||a===null||Gn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Hn)e.stateNode=f2(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Eo]||a[Vn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Fn(a,n,t),a[Vn]=e,$n(a),n=a;break e;case"link":if(i=py("link","href",r).get(n+(t.href||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(l,1);break n}}a=r.createElement(n),Fn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=py("meta","content",r).get(n+(t.content||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(l,1);break n}}a=r.createElement(n),Fn(a,n,t),r.head.appendChild(a);break;default:throw Error(V(468,n))}a[Vn]=e,$n(a),n=a}e.stateNode=n}else Hn||mm(i,e.type,e.stateNode);else e.stateNode=my(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Xe||n.parentNode.removeChild(n)):r.count--,t===null?Hn||mm(i,e.type,e.stateNode):my(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Rf(e,e.memoizedProps,a.memoizedProps);break;case 27:ot(n,e,t),ut(e),r&512&&(Xe||a===null||Gn(a,a.return)),a!==null&&r&4&&Rf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ca,ca=!1,ot(n,e,t),ca=i,ut(e),r&512&&(Xe||a===null||Gn(a,a.return)),e.flags&32){n=e.stateNode;try{Us(n,""),Ge=!0}catch(g){Je(e,e.return,g)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Rf(e,n,a!==null?a.memoizedProps:n)),r&1024&&(Df=!0);break;case 6:if(ot(n,e,t),ut(e),r&4){if(e.stateNode===null)throw Error(V(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ge=!0}catch(g){Je(e,e.return,g)}}break;case 3:if(Ge=!1,nc=null,i=ia,ia=fo(n.containerInfo),ot(n,e,t),ia=i,ut(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Gs(n.containerInfo)}catch(g){Je(e,e.return,g)}Df&&(Df=!1,$b(e)),Ge=!1;break;case 4:r=ca,ca=Hn,a=Wp(),i=ia,ia=fo(e.stateNode.containerInfo),ot(n,e,t),ut(e),ia=i,Ge&&Rl&&(Dc=!0),Ge=a,ca=r;break;case 12:ot(n,e,t),ut(e);break;case 31:ot(n,e,t),ut(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ju(e,n)));break;case 13:ot(n,e,t),ut(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(yd=Mt()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ju(e,n)));break;case 22:i=e.memoizedState!==null,l=a!==null&&a.memoizedState!==null;var c=Hn,f=Xe,m=ca;Hn=c||i,ca=m||i,Xe=f||l,ot(n,e,t),Xe=f,ca=m,Hn=c,ut(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||l||Hn||Xe||(n=l||Xe,t=Hn,a=Xe,Hn=i||Hn,Xe=n,lr(e,2),Hn=t,Xe=a),!i&&ca||Xh(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,ju(e,t))));break;case 19:ot(n,e,t),ut(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ju(e,n)));break;case 30:r&512&&(Xe||a===null||Gn(a,a.return)),r=Wp(),i=Rl,l=(t&335544064)===t,c=e.memoizedProps,Rl=l&&Va(c.default,c.update)!=="none",ot(n,e,t),ut(e),l&&a!==null&&Ge&&(e.flags|=4),Rl=i,Ge=r;break;case 21:break;case 7:r&512&&(Xe||a===null||Gn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:ot(n,e,t),ut(e)}}function ut(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Nb(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(v0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(p0(r))break;r=r.return}var l=a;if(t==null)throw Error(V(160));switch(t.tag){case 27:var c=t.stateNode,f=Mf(e);Rc(e,f,c,l);break;case 5:var m=t.stateNode;t.flags&32&&(Us(m,""),t.flags&=-33);var g=Mf(e);Rc(e,g,m,l);break;case 3:case 4:var x=t.stateNode.containerInfo,v=Mf(e);Ih(e,v,x,l);break;default:throw Error(V(161))}}catch(S){Je(e,e.return,S)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function $b(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;$b(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ks=!0,n.reset(),Ks=!1),e=e.sibling}}function Qi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)qb(n,e),n=n.sibling;else Rb(n)}function qb(e,n){var t=e.alternate;if(t===null)Kh(e,!1);else switch(e.tag){case 3:if(Zh=da=!1,Gv(),Qi(n,e),!da&&!Dc){if(e=ya,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];m2(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Zh=!0}ya=null;break;case 5:Qi(n,e);break;case 4:a=da,da=!1,Qi(n,e),da&&(Dc=!0),da=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Kh(e,!1):Qi(n,e));break;case 30:a=da,r=Gv(),da=!1,Qi(n,e),da&&(e.flags|=4);var i=e.memoizedProps,l=e.stateNode;n=qa(i,l),l=qa(t.memoizedProps,l);var c=Va(i.default,i.update);c==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,xt=0,n=y0(e,t,n,l,c,i,!0),xt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(Ls(e,e.memoizedProps.onUpdate),ya=r):r!==null&&(r.push.apply(r,ya),ya=r),da=e.flags&32?!0:a;break;default:Qi(n,e)}}function fa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Mb(e,n.alternate,n),n=n.sibling}function lr(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Dr(4,t,t.return),lr(t,a);break;case 1:Gn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&jb(t,t.return,r),lr(t,a);break;case 27:a&2&&w2(t.stateNode,t.type,t.memoizedProps);case 5:Gn(t,t.return),t.tag!==5&&t.tag!==27||Gl(t),lr(t,a);break;case 6:Gl(t);break;case 26:Gn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Xe||r.parentNode.removeChild(r),lr(t,a);break;case 22:t.memoizedState===null&&lr(t,a);break;case 30:Gn(t,t.return),lr(t,a);break;case 7:Gn(t,t.return);default:lr(t,a)}e=e.sibling}}function ra(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,l=i.flags,c=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:ra(r,i,t),_o(4,i);break;case 1:if(ra(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(g){Je(a,a.return,g)}if(a=i,r=a.updateQueue,r!==null){var f=a.stateNode;try{var m=r.shared.hiddenCallbacks;if(m!==null)for(r.shared.hiddenCallbacks=null,r=0;r<m.length;r++)D1(m[r],f)}catch(g){Je(a,a.return,g)}}c&&l&64&&Eb(i),pa(i,i.return);break;case 27:t&2&&Cb(i);case 5:i.tag!==5&&i.tag!==27||Iv(i),ra(r,i,t),c&&a===null&&l&4&&Ph(i),pa(i,i.return);break;case 6:Iv(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||Hn||mm(fo(f.ownerDocument),i.type,f),ra(r,i,t),c&&a===null&&l&4&&Ph(i),pa(i,i.return);break;case 12:ra(r,i,t);break;case 31:ra(r,i,t),c&&l&4&&Bb(r,i);break;case 13:ra(r,i,t),c&&l&4&&Hb(r,i);break;case 22:i.memoizedState===null&&ra(r,i,t),pa(i,i.return);break;case 30:ra(r,i,t),pa(i,i.return);break;case 7:pa(i,i.return);default:ra(r,i,t)}n=n.sibling}}function g0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&No(t))}function b0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&No(e))}function Yt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)Yb(e,n,t,a),n=n.sibling;else r&&Ab(n)}function Yb(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Fu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Yt(e,n,t,a),i&2048&&_o(9,n);break;case 1:Yt(e,n,t,a);break;case 3:Yt(e,n,t,a),r&&Zh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&No(i)));break;case 12:if(i&2048){Yt(e,n,t,a),i=n.stateNode;try{var l=n.memoizedProps,c=l.id,f=l.onPostCommit;typeof f=="function"&&f(c,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(m){Je(n,n.return,m)}}else Yt(e,n,t,a);break;case 31:Yt(e,n,t,a);break;case 13:Yt(e,n,t,a);break;case 23:break;case 22:l=n.stateNode,c=n.alternate,n.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&Fu(c),l._visibility&2?Yt(e,n,t,a):Vl(e,n)):(r&&c!==null&&c.memoizedState!==null&&Fu(n),l._visibility&2?Yt(e,n,t,a):(l._visibility|=2,ts(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&g0(c,n);break;case 24:Yt(e,n,t,a),i&2048&&b0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(za(i.child,!0),za(n.child,!0))),Yt(e,n,t,a);break;default:Yt(e,n,t,a)}}function ts(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,l=n,c=t,f=a,m=l.flags;switch(l.tag){case 0:case 11:case 15:ts(i,l,c,f,r),_o(8,l);break;case 23:break;case 22:var g=l.stateNode;l.memoizedState!==null?g._visibility&2?ts(i,l,c,f,r):Vl(i,l):(g._visibility|=2,ts(i,l,c,f,r)),r&&m&2048&&g0(l.alternate,l);break;case 24:ts(i,l,c,f,r),r&&m&2048&&b0(l.alternate,l);break;default:ts(i,l,c,f,r)}n=n.sibling}}function Vl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Vl(t,a),r&2048&&g0(a.alternate,a);break;case 24:Vl(t,a),r&2048&&b0(a.alternate,a);break;default:Vl(t,a)}n=n.sibling}}var ui=8192;function ni(e,n,t){if(e.subtreeFlags&ui)for(e=e.child;e!==null;)Pb(e,n,t),e=e.sibling}function Pb(e,n,t){switch(e.tag){case 26:ni(e,n,t),e.flags&ui&&(e.memoizedState!==null?dz(t,ia,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&yy(t,e)));break;case 5:ni(e,n,t),e.flags&ui&&(e=e.stateNode,(n&335544128)===n&&yy(t,e));break;case 3:case 4:var a=ia;ia=fo(e.stateNode.containerInfo),ni(e,n,t),ia=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ui,ui=16777216,ni(e,n,t),ui=a):ni(e,n,t));break;case 30:if(e.flags&ui&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,At===null&&(At=new Map),At.set(a,r)}ni(e,n,t);break;default:ni(e,n,t)}}function Ib(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function xl(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Ln=a,Gb(a,e)}Ib(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Kb(e),e=e.sibling}function Kb(e){switch(e.tag){case 0:case 11:case 15:xl(e),e.flags&2048&&Dr(9,e,e.return);break;case 3:xl(e);break;case 12:xl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Wu(e)):xl(e);break;default:xl(e)}}function Wu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Ln=a,Gb(a,e)}Ib(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Dr(8,n,n.return),Wu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Wu(n));break;default:Wu(n)}e=e.sibling}}function Gb(e,n){for(;Ln!==null;){var t=Ln;switch(t.tag){case 0:case 11:case 15:Dr(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:No(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Ln=a;else e:for(t=e;Ln!==null;){a=Ln;var r=a.sibling,i=a.return;if(kb(a),a===t){Ln=null;break e}if(r!==null){r.return=i,Ln=r;break e}Ln=i}}}var sT={getCacheForType:function(e){var n=Qn(Nn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Qn(Nn).controller.signal}},lT=typeof WeakMap=="function"?WeakMap:Map,Ve=0,an=null,He=null,$e=0,Fe=0,Ct=null,pr=!1,nl=!1,x0=!1,Ka=0,Sn=0,kr=0,bi=0,kc=0,Rt=0,Hs=0,Ql=null,bt=null,Wh=!1,yd=0,Vb=0,Uc=1/0,Bc=null,jr=null,bn=0,la=null,Oi=null,Ta=0,Jh=0,em=null,Qb=null,Ns=null,Cs=null,_s=null,Zl=0,Ju=null;function Ut(){return Ve&2&&$e!==0?$e&-$e:_e.T!==null?w0():Wg()}function Zb(){if(Rt===0)if(!($e&536870912)||Ue){var e=pu;pu<<=1,!(pu&3932160)&&(pu=262144),Rt=e}else Rt=536870912;return e=Jn.current,e!==null&&(e.flags|=32),Rt}function Ls(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=p2(qa(e.memoizedProps,t))),Cs===null&&(Cs=[]),Cs.push(n.bind(null,a))}}function wt(e,n,t){(e===an&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&($s(e,0),vr(e,$e,Rt,!1)),zo(e,t),(!(Ve&2)||e!==an)&&(e===an&&(!(Ve&2)&&(bi|=t),Sn===4&&vr(e,$e,Rt,!1)),ja(e))}function Xb(e,n,t){if(Ve&6)throw Error(V(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||To(e,n),r=a?cT(e,n):kf(e,n,!0),i=a;do{if(r===0){nl&&!a&&vr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!oT(t)){r=kf(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){n=l;e:{var c=e;r=Ql;var f=c.current.memoizedState.isDehydrated;if(f&&($s(c,l).flags|=256),l=kf(c,l,!1),l!==2&&l!==6){if(x0&&!f){c.errorRecoveryDisabledLanes|=i,bi|=i,r=4;break e}i=bt,bt=r,i!==null&&(bt===null?bt=i:bt.push.apply(bt,i))}r=l}if(i=!1,r!==2)continue}}if(r===1){$s(e,0),vr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(V(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:vr(a,n,Rt,!pr);break e;case 2:bt=null;break;case 3:case 5:break;default:throw Error(V(329))}if((n&62914560)===n&&(r=yd+300-Mt(),10<r)){if(vr(a,n,Rt,!pr),ad(a,0,!0)!==0)break e;Ta=n,a.timeoutHandle=z0(Qv.bind(null,a,t,bt,Bc,Wh,n,Rt,bi,Hs,pr,i,"Throttled",-0,0),r);break e}Qv(a,t,bt,Bc,Wh,n,Rt,bi,Hs,pr,i,null,-0,0)}}break}while(!0);ja(e)}function Qv(e,n,t,a,r,i,l,c,f,m,g,x,v,S){e.timeoutHandle=-1;var w=n.subtreeFlags,C=(i&335544064)===i;if(x=null,(C||w&8192||(w&16785408)===16785408)&&(x={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ba},At=null,Pb(n,i,x),C&&(w=x,C=e.containerInfo,C=(C.nodeType===9?C:C.ownerDocument).__reactViewTransition,C!=null&&(w.count++,w.waitingForViewTransition=!0,w=ho.bind(w),C.finished.then(w,w))),w=(i&62914560)===i?yd-Mt():(i&4194048)===i?Vb-Mt():0,w=fz(x,w),w!==null)){Ta=i,e.cancelPendingCommit=w(Xv.bind(null,e,n,i,t,a,r,l,c,f,m,g,x,null,v,S)),vr(e,i,l,!m);return}Xv(e,n,i,t,a,r,l,c,f,m,g,x)}function oT(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Bt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function vr(e,n,t,a){n=Vg(e,n),n&=~kc,n&=~bi,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-kt(r),l=1<<i;a[i]=-1,r&=~l}t!==0&&Zg(e,t,n)}function gd(){return Ve&6?!0:(Oo(0),!1)}function S0(){if(He!==null){if(Fe===0)var e=He.return;else e=He,ka=Li=null,r0(e),zs=null,io=0,e=He;for(;e!==null;)zb(e.alternate,e),e=e.return;He=null}}function $s(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,RT(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Ta=0,S0(),an=e,He=t=Ba(e.current,null),$e=n,Fe=0,Ct=null,pr=!1,nl=To(e,n),x0=!1,Hs=Rt=kc=bi=kr=Sn=0,bt=Ql=null,Wh=!1,Ka=Vg(e,n),od(),t}function Fb(e,n){Me=null,_e.H=_c,n===Js||n===dd?(n=Sv(),Fe=3):n===Xm?(n=Sv(),Fe=4):Fe=n===f0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ct=n,He===null&&(Sn=1,Oc(e,Zt(n,e.current)))}function Wb(){var e=Jn.current;return e===null?!0:($e&4194048)===$e?at===null:($e&62914560)===$e||$e&536870912?e===at:!1}function Jb(){var e=_e.H;return _e.H=_c,e===null?_c:e}function e2(){var e=_e.A;return _e.A=sT,e}function Hc(){Sn=4,pr||($e&4194048)!==$e&&Jn.current!==null||(nl=!0),!(kr&134217727)&&!(bi&134217727)||an===null||vr(an,$e,Rt,!1)}function kf(e,n,t){var a=Ve;Ve|=2;var r=Jb(),i=e2();(an!==e||$e!==n)&&(Bc=null,$s(e,n)),n=!1;var l=Sn;e:do try{if(Fe!==0&&He!==null){var c=He,f=Ct;switch(Fe){case 8:S0(),l=6;break e;case 3:case 2:case 9:case 6:Jn.current===null&&(n=!0);var m=Fe;if(Fe=0,Ct=null,vs(e,c,f,m),t&&nl){l=0;break e}break;default:m=Fe,Fe=0,Ct=null,vs(e,c,f,m)}}uT(),l=Sn;break}catch(g){Fb(e,g)}while(!0);return n&&e.shellSuspendCounter++,ka=Li=null,Ve=a,_e.H=r,_e.A=i,He===null&&(an=null,$e=0,od()),l}function uT(){for(;He!==null;)n2(He)}function cT(e,n){var t=Ve;Ve|=2;var a=Jb(),r=e2();an!==e||$e!==n?(Bc=null,Uc=Mt()+500,$s(e,n)):nl=To(e,n);e:do try{if(Fe!==0&&He!==null){n=He;var i=Ct;n:switch(Fe){case 1:Fe=0,Ct=null,vs(e,n,i,1);break;case 2:case 9:if(xv(i)){Fe=0,Ct=null,Zv(n);break}n=function(){Fe!==2&&Fe!==9||an!==e||(Fe=7),ja(e)},i.then(n,n);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:xv(i)?(Fe=0,Ct=null,Zv(n)):(Fe=0,Ct=null,vs(e,n,i,7));break;case 5:var l=null;switch(He.tag){case 26:l=He.memoizedState;case 5:case 27:var c=He;if(l?E2(l):c.stateNode.complete){Fe=0,Ct=null;var f=c.sibling;if(f!==null)He=f;else{var m=c.return;m!==null?(He=m,bd(m)):He=null}break n}}Fe=0,Ct=null,vs(e,n,i,5);break;case 6:Fe=0,Ct=null,vs(e,n,i,6);break;case 8:S0(),Sn=6;break e;default:throw Error(V(462))}}dT();break}catch(g){Fb(e,g)}while(!0);return ka=Li=null,_e.H=a,_e.A=r,Ve=t,He!==null?0:(an=null,$e=0,od(),Sn)}function dT(){for(;He!==null&&!Cw();)n2(He)}function n2(e){var n=Tb(e.alternate,e,Ka);e.memoizedProps=e.pendingProps,n===null?bd(e):He=n}function Zv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Bv(t,n,n.pendingProps,n.type,void 0,$e);break;case 11:n=Bv(t,n,n.pendingProps,n.type.render,n.ref,$e);break;case 5:r0(n);var a=n;a===qn&&(Ue?(wc(a),a.tag===5&&a.stateNode!=null&&(un=a.stateNode)):(wc(a),Ue=!0));default:zb(t,n),n=He=E1(n,Ka),n=Tb(t,n,Ka)}e.memoizedProps=e.pendingProps,n===null?bd(e):He=n}function vs(e,n,t,a){ka=Li=null,r0(n),zs=null,io=0;var r=n.return;try{if(W3(e,r,n,t,$e)){Sn=1,Oc(e,Zt(t,e.current)),He=null;return}}catch(i){if(r!==null)throw He=r,i;Sn=1,Oc(e,Zt(t,e.current)),He=null;return}n.flags&32768?(Ue||a===1?e=!0:nl||$e&536870912?e=!1:(pr=e=!0,(a===2||a===9||a===3||a===6)&&(a=Jn.current,a!==null&&a.tag===13&&(a.flags|=16384))),t2(n,e)):bd(n)}function bd(e){var n=e;do{if(n.flags&32768){t2(n,pr);return}e=n.return;var t=tT(n.alternate,n,Ka);if(t!==null){He=t;return}if(n=n.sibling,n!==null){He=n;return}He=n=e}while(n!==null);Sn===0&&(Sn=5)}function t2(e,n){do{var t=aT(e.alternate,e);if(t!==null){t.flags&=32767,He=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){He=e;return}He=e=t}while(e!==null);Sn=6,He=null}function Xv(e,n,t,a,r,i,l,c,f,m,g,x){e.cancelPendingCommit=null;do xd();while(bn!==0);if(Ve&6)throw Error(V(327));if(n!==null){if(n===e.current)throw Error(V(177));e===an&&(He=an=null,$e=0),Oi=n,la=e,Ta=t,em=r,Qb=a,fT(e,n,t,l,c,f,x)}}function fT(e,n,t,a,r,i,l){var c=n.lanes|n.childLanes;if(Jh=c,c|=Im,Hw(e,t,c,a,r,i),Cs=null,(t&335544064)===t?(_s=$3(e),a=10262):(_s=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,gT(yc,function(){return rm(),null})):(e.callbackNode=null,e.callbackPriority=0),Mc=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=_e.T,_e.T=null,r=Qe.p,Qe.p=2,i=Ve,Ve|=4;try{rT(e,n,t)}finally{Ve=i,Qe.p=r,_e.T=a}}bn=1,Mc?Ns=HT(l,e.containerInfo,_s,nm,tm,mT,am,rm,hT):(nm(),tm(),am())}function hT(e){if(bn!==0){var n=la.onRecoverableError;n(e,{componentStack:null})}}function mT(){bn===3&&(bn=0,qb(Oi,la),bn=4)}function nm(){if(bn===1){bn=0;var e=la,n=Oi,t=Ta,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=_e.T,_e.T=null;var r=Qe.p;Qe.p=2;var i=Ve;Ve|=4;try{Rl=Dc=!1,Lb(n,e,t),t=om;var l=y1(e.containerInfo),c=t.focusedElem,f=t.selectionRange;if(l!==c&&c&&c.ownerDocument&&v1(c.ownerDocument.documentElement,c)){if(f!==null&&Pm(c)){var m=f.start,g=f.end;if(g===void 0&&(g=m),"selectionStart"in c)c.selectionStart=m,c.selectionEnd=Math.min(g,c.value.length);else{var x=c.ownerDocument||document,v=x&&x.defaultView||window;if(v.getSelection){var S=v.getSelection(),w=c.textContent.length,C=Math.min(f.start,w),M=f.end===void 0?C:Math.min(f.end,w);!S.extend&&C>M&&(l=M,M=C,C=l);var j=fv(c,C),E=fv(c,M);if(j&&E&&(S.rangeCount!==1||S.anchorNode!==j.node||S.anchorOffset!==j.offset||S.focusNode!==E.node||S.focusOffset!==E.offset)){var R=x.createRange();R.setStart(j.node,j.offset),S.removeAllRanges(),C>M?(S.addRange(R),S.extend(E.node,E.offset)):(R.setEnd(E.node,E.offset),S.addRange(R))}}}}for(x=[],S=c;S=S.parentNode;)S.nodeType===1&&x.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<x.length;c++){var O=x[c];O.element.scrollLeft=O.left,O.element.scrollTop=O.top}}Ks=!!lm,om=lm=null}finally{Ve=i,Qe.p=r,_e.T=a}}e.current=n,bn=2}}function tm(){if(bn===2){bn=0;var e=la,n=Oi,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=_e.T,_e.T=null;var a=Qe.p;Qe.p=2;var r=Ve;Ve|=4;try{Mb(e,n.alternate,n)}finally{Ve=r,Qe.p=a,_e.T=t}}bn=3}}function am(){if(bn===4||bn===3){bn=0;var e=Ns;Ns=null,_w();var n=la,t=Oi,a=Ta,r=Qb,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?bn=5:(bn=0,Oi=la=null,a2(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(jr=null),Bm(a),t=t.stateNode,Dt&&typeof Dt.onCommitFiberRoot=="function")try{Dt.onCommitFiberRoot(wo,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=_e.T,i=Qe.p,Qe.p=2,_e.T=null;try{for(var l=n.onRecoverableError,c=0;c<r.length;c++){var f=r[c];l(f.value,{componentStack:f.stack})}}finally{_e.T=t,Qe.p=i}}if(r=Cs,l=_s,_s=null,r!==null&&(Cs=null,l===null&&(l=[]),e!==null))for(f=0;f<r.length;f++)t=(0,r[f])(l),t!==void 0&&e.finished.finally(t);Ta&3&&xd(),ja(n),i=n.pendingLanes,a&261930&&i&42?n===Ju?Zl++:(Zl=0,Ju=n):(Zl=0,Ju=null),Oo(0)}}function a2(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,No(n)))}function xd(){return Ns!==null&&(Ns.skipTransition(),Ns=null),nm(),tm(),am(),rm()}function rm(){if(bn!==5)return!1;var e=la,n=Jh;Jh=0;var t=Bm(Ta),a=_e.T,r=Qe.p;try{Qe.p=32>t?32:t,_e.T=null,t=em,em=null;var i=la,l=Ta;if(bn=0,Oi=la=null,Ta=0,Ve&6)throw Error(V(331));var c=Ve;if(Ve|=4,Kb(i.current),Yb(i,i.current,l,t),Ve=c,Oo(0,!1),Dt&&typeof Dt.onPostCommitFiberRoot=="function")try{Dt.onPostCommitFiberRoot(wo,i)}catch{}return!0}finally{Qe.p=r,_e.T=a,a2(e,n)}}function Fv(e,n,t){n=Zt(t,n),n=Bh(e.stateNode,n,2),e=Tr(e,n,2),e!==null&&(zo(e,2),ja(e))}function Je(e,n,t){if(e.tag===3)Fv(e,e,t);else for(;n!==null;){if(n.tag===3){Fv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(jr===null||!jr.has(a))){e=Zt(t,e),t=gb(2),a=Tr(n,t,2),a!==null&&(bb(t,a,n,e),zo(a,2),ja(a));break}}n=n.return}}function Uf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new lT;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(x0=!0,r.add(t),e=pT.bind(null,e,n,t),n.then(e,e))}function pT(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,an===e&&($e&t)===t&&(Sn===4||Sn===3&&($e&62914560)===$e&&300>Mt()-yd?Ve&2?kc|=t:$s(e,0):kc|=t,Hs===$e&&(Hs=0)),ja(e)}function r2(e,n){n===0&&(n=Qg()),e=Hi(e,n),e!==null&&(zo(e,n),ja(e))}function vT(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),r2(e,t)}function yT(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(V(314))}a!==null&&a.delete(n),r2(e,t)}function gT(e,n){return km(e,n)}var qs=null,as=null,im=!1,Lc=!1,Bf=!1,yr=0;function ja(e){e!==as&&e.next===null&&(as===null?qs=as=e:as=as.next=e),Lc=!0,im||(im=!0,xT())}function Oo(e,n){if(!Bf&&Lc){Bf=!0;do for(var t=!1,a=qs;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var l=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-kt(42|e)+1)-1,i&=r&~(l&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Wv(a,i))}else i=$e,i=ad(a,a===an?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||To(a,i)||(t=!0,Wv(a,i));a=a.next}while(t);Bf=!1}}function bT(){i2()}function i2(){Lc=im=!1;var e=0;yr!==0&&AT()&&(e=yr);for(var n=Mt(),t=null,a=qs;a!==null;){var r=a.next,i=s2(a,n);i===0?(a.next=null,t===null?qs=r:t.next=r,r===null&&(as=t)):(t=a,(e!==0||i&3)&&(Lc=!0)),a=r}bn!==0&&bn!==5||Oo(e),yr!==0&&(yr=0)}function s2(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var l=31-kt(i),c=1<<l,f=r[l];f===-1?(!(c&t)||c&a)&&(r[l]=Bw(c,n)):f<=n&&(e.expiredLanes|=c),i&=~c}if(n=an,t=$e,t=ad(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&mf(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||To(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&mf(a),Bm(t)){case 2:case 8:t=Kg;break;case 32:t=yc;break;case 268435456:t=Gg;break;default:t=yc}return a=l2.bind(null,e),t=km(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&mf(a),e.callbackPriority=2,e.callbackNode=null,2}function l2(e,n){if(bn!==0&&bn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(xd()&&e.callbackNode!==t)return null;var a=$e;return a=ad(e,e===an?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Xb(e,a,n),s2(e,Mt()),e.callbackNode!=null&&e.callbackNode===t?l2.bind(null,e):null)}function Wv(e,n){if(xd())return null;Xb(e,n,!0)}function xT(){MT(function(){Ve&6?km(Ig,bT):i2()})}function w0(){if(yr===0){var e=ji;e===0&&(e=mu,mu<<=1,!(mu&261888)&&(mu=256)),yr=e}return yr}function Jv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qu(e)}function ST(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=Jv((r[zt]||null).action),l=a.submitter;l&&(n=(n=l[zt]||null)?Jv(n.formAction):l.getAttribute("formAction"),n!==null&&(i=n,l=null));var c=new id("action","action",null,a,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(yr!==0){var f=new FormData(r,l);kh(t,{pending:!0,data:f,method:r.method,action:i},null,f)}}else typeof i=="function"&&(c.preventDefault(),f=new FormData(r,l),kh(t,{pending:!0,data:f,method:r.method,action:i},i,f))},currentTarget:r}]})}}for(var Hf=0;Hf<zh.length;Hf++){var Lf=zh[Hf],wT=Lf.toLowerCase(),TT=Lf[0].toUpperCase()+Lf.slice(1);oa(wT,"on"+TT)}oa(b1,"onAnimationEnd");oa(x1,"onAnimationIteration");oa(S1,"onAnimationStart");oa("dblclick","onDoubleClick");oa("focusin","onFocus");oa("focusout","onBlur");oa(R3,"onTransitionRun");oa(M3,"onTransitionStart");oa(D3,"onTransitionCancel");oa(w1,"onTransitionEnd");ks("onMouseEnter",["mouseout","mouseover"]);ks("onMouseLeave",["mouseout","mouseover"]);ks("onPointerEnter",["pointerout","pointerover"]);ks("onPointerLeave",["pointerout","pointerover"]);Ui("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ui("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ui("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ui("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ui("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ui("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oo));function o2(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var l=a.length-1;0<=l;l--){var c=a[l],f=c.instance,m=c.currentTarget;if(c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=m;try{i(r)}catch(g){bc(g)}r.currentTarget=null,i=f}else for(l=0;l<a.length;l++){if(c=a[l],f=c.instance,m=c.currentTarget,c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=m;try{i(r)}catch(g){bc(g)}r.currentTarget=null,i=f}}}}function Be(e,n){var t=n[Qp];t===void 0&&(t=n[Qp]=new Set);var a=e+"__bubble";t.has(a)||(u2(n,e,2,!1),t.add(a))}function $f(e,n,t){var a=0;n&&(a|=4),u2(t,e,a,n)}var Nu="_reactListening"+Math.random().toString(36).slice(2);function T0(e){if(!e[Nu]){e[Nu]=!0,e1.forEach(function(t){t!=="selectionchange"&&(zT.has(t)||$f(t,!1,e),$f(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Nu]||(n[Nu]=!0,$f("selectionchange",!1,n))}}function u2(e,n,t,a){switch(R2(n)){case 2:var r=vz;break;case 8:r=yz;break;default:r=O0}t=r.bind(null,n,t,e),r=void 0,!xh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function qf(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var l=a.tag;if(l===3||l===4){var c=a.stateNode.containerInfo;if(c===r)break;if(l===4)for(l=a.return;l!==null;){var f=l.tag;if((f===3||f===4)&&l.stateNode.containerInfo===r)return;l=l.return}for(;c!==null;){if(l=ci(c),l===null)return;if(f=l.tag,f===5||f===6||f===26||f===27){a=i=l;continue e}c=c.parentNode}}a=a.return}o1(function(){var m=i,g=Lm(t),x=[];e:{var v=T1.get(e);if(v!==void 0){var S=id,w=e;switch(e){case"keypress":if(Pu(t)===0)break e;case"keydown":case"keyup":S=o3;break;case"focusin":w="focus",S=xf;break;case"focusout":w="blur",S=xf;break;case"beforeblur":case"afterblur":S=xf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=tv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Xw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=h3;break;case b1:case x1:case S1:S=Jw;break;case w1:S=p3;break;case"scroll":case"scrollend":S=Qw;break;case"wheel":S=y3;break;case"copy":case"cut":case"paste":S=n3;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=rv;break;case"submit":S=d3;break;case"toggle":case"beforetoggle":S=b3}var C=(n&4)!==0,M=!C&&(e==="scroll"||e==="scrollend"),j=C?v!==null?v+"Capture":null:v;C=[];for(var E=m,R;E!==null;){var O=E;if(R=O.stateNode,O=O.tag,O!==5&&O!==26&&O!==27||R===null||j===null||(O=eo(E,j),O!=null&&C.push(uo(E,O,R))),M)break;E=E.return}0<C.length&&(v=new S(v,w,null,t,g),x.push({event:v,listeners:C}))}}if(!(n&7)){e:{if(S=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",S&&t!==bh&&(w=t.relatedTarget||t.fromElement)&&(ci(w)||w[Fs]))break e;(v||S)&&(w=g.window===g?g:(S=g.ownerDocument)?S.defaultView||S.parentWindow:window,v?(S=t.relatedTarget||t.toElement,v=m,S=S?ci(S):null,S!==null&&(M=So(S),C=S.tag,S!==M||C!==5&&C!==27&&C!==6)&&(S=null)):(v=null,S=m),v!==S&&(C=tv,O="onMouseLeave",j="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&(C=rv,O="onPointerLeave",j="onPointerEnter",E="pointer"),M=v==null?w:Ol(v),R=S==null?w:Ol(S),w=new C(O,E+"leave",v,t,g),w.target=M,w.relatedTarget=R,O=null,ci(g)===m&&(C=new C(j,E+"enter",S,t,g),C.target=R,C.relatedTarget=M,O=C),M=O,C=v&&S?lh(v,S,ET):null,v!==null&&ey(x,w,v,C,!1),S!==null&&M!==null&&ey(x,M,S,C,!0)))}e:{if(v=m?Ol(m):window,S=v.nodeName&&v.nodeName.toLowerCase(),S==="select"||S==="input"&&v.type==="file")var q=ov;else if(lv(v))if(m1)q=_3;else{q=N3;var G=j3}else S=v.nodeName,!S||S.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?m&&Hm(m.elementType)&&(q=ov):q=C3;if(q&&(q=q(e,m))){h1(x,q,t,g);break e}G&&G(e,v,m)}switch(G=m?Ol(m):window,e){case"focusin":(lv(G)||G.contentEditable==="true")&&(cs=G,wh=m,Ll=null);break;case"focusout":Ll=wh=cs=null;break;case"mousedown":Th=!0;break;case"contextmenu":case"mouseup":case"dragend":Th=!1,hv(x,t,g);break;case"selectionchange":if(A3)break;case"keydown":case"keyup":hv(x,t,g)}var F;if(Ym)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else us?d1(e,t)&&(ee="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ee="onCompositionStart");ee&&(c1&&t.locale!=="ko"&&(us||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&us&&(F=u1()):(hr=g,$m="value"in hr?hr.value:hr.textContent,us=!0)),G=$c(m,ee),0<G.length&&(ee=new av(ee,e,null,t,g),x.push({event:ee,listeners:G}),F?ee.data=F:(F=f1(t),F!==null&&(ee.data=F)))),(F=S3?w3(e,t):T3(e,t))&&(ee=$c(m,"onBeforeInput"),0<ee.length&&(G=new av("onBeforeInput","beforeinput",null,t,g),x.push({event:G,listeners:ee}),G.data=F)),ST(x,e,m,t,g)}o2(x,n)})}function uo(e,n,t){return{instance:e,listener:n,currentTarget:t}}function $c(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=eo(e,t),r!=null&&a.unshift(uo(e,r,i)),r=eo(e,n),r!=null&&a.push(uo(e,r,i))),e.tag===3)return a;e=e.return}return[]}function ET(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ey(e,n,t,a,r){for(var i=n._reactName,l=[];t!==null&&t!==a;){var c=t,f=c.alternate,m=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||m===null||(f=m,r?(m=eo(t,i),m!=null&&l.unshift(uo(t,m,f))):r||(m=eo(t,i),m!=null&&l.push(uo(t,m,f)))),t=t.return}l.length!==0&&e.push({event:n,listeners:l})}var jT=/\r\n?/g,NT=/\u0000|\uFFFD/g;function ny(e){return(typeof e=="string"?e:""+e).replace(jT,`
`).replace(NT,"")}function c2(e,n){return n=ny(n),ny(e)===n}function We(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Us(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Us(e,""+a);else return;break;case"className":yu(e,"class",a);break;case"tabIndex":yu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":yu(e,t,a);break;case"style":l1(e,a,i);return;case"data":if(n!=="object"){yu(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=qu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&We(e,n,"name",r.name,r,null),We(e,n,"formEncType",r.formEncType,r,null),We(e,n,"formMethod",r.formMethod,r,null),We(e,n,"formTarget",r.formTarget,r,null)):(We(e,n,"encType",r.encType,r,null),We(e,n,"method",r.method,r,null),We(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=qu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=ba);return;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=qu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Be("beforetoggle",e),Be("toggle",e),$u(e,"popover",a);break;case"xlinkActuate":Aa(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Aa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Aa(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Aa(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Aa(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Aa(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":$u(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Gw.get(t)||t,$u(e,t,a);else return}Ge=!0}function sm(e,n,t,a,r,i){switch(t){case"style":l1(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Us(e,a);else if(typeof a=="number"||typeof a=="bigint")Us(e,""+a);else return;break;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=ba);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!n1.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[zt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ge=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):$u(e,t,a)}return}Ge=!0}function Fn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",e),Be("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var l=t[i];if(l!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(V(137,n));default:We(e,n,i,l,t,null)}}r&&We(e,n,"srcSet",t.srcSet,t,null),a&&We(e,n,"src",t.src,t,null);return;case"input":Be("invalid",e);var c=i=l=r=null,f=null,m=null;for(a in t)if(t.hasOwnProperty(a)){var g=t[a];if(g!=null)switch(a){case"name":r=g;break;case"type":l=g;break;case"checked":f=g;break;case"defaultChecked":m=g;break;case"value":i=g;break;case"defaultValue":c=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(V(137,n));break;default:We(e,n,a,g,t,null)}}r1(e,i,c,f,m,l,r,!1);return;case"select":Be("invalid",e),a=l=i=null;for(r in t)if(t.hasOwnProperty(r)&&(c=t[r],c!=null))switch(r){case"value":i=c;break;case"defaultValue":l=c;break;case"multiple":a=c;default:We(e,n,r,c,t,null)}n=i,t=l,e.multiple=!!a,n!=null?Ss(e,!!a,n,!1):t!=null&&Ss(e,!!a,t,!0);return;case"textarea":Be("invalid",e),i=r=a=null;for(l in t)if(t.hasOwnProperty(l)&&(c=t[l],c!=null))switch(l){case"value":a=c;break;case"defaultValue":r=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(V(91));break;default:We(e,n,l,c,t,null)}s1(e,a,r,i);return;case"option":for(f in t)if(t.hasOwnProperty(f)&&(a=t[f],a!=null))switch(f){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:We(e,n,f,a,t,null)}return;case"dialog":Be("beforetoggle",e),Be("toggle",e),Be("cancel",e),Be("close",e);break;case"iframe":case"object":Be("load",e);break;case"video":case"audio":for(a=0;a<oo.length;a++)Be(oo[a],e);break;case"image":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"embed":case"source":case"link":Be("error",e),Be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(V(137,n));default:We(e,n,m,a,t,null)}return;default:if(Hm(n)){for(g in t)t.hasOwnProperty(g)&&(a=t[g],a!==void 0&&sm(e,n,g,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&We(e,n,c,a,t,null))}var CT={};function _T(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,l=null,c=null,f=null,m=null,g=null;for(S in t){var x=t[S];if(t.hasOwnProperty(S)&&x!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":f=x;default:a.hasOwnProperty(S)||We(e,n,S,null,a,x)}}for(var v in a){var S=a[v];if(x=t[v],a.hasOwnProperty(v)&&(S!=null||x!=null))switch(v){case"type":S!==x&&(Ge=!0),i=S;break;case"name":S!==x&&(Ge=!0),r=S;break;case"checked":S!==x&&(Ge=!0),m=S;break;case"defaultChecked":S!==x&&(Ge=!0),g=S;break;case"value":S!==x&&(Ge=!0),l=S;break;case"defaultValue":S!==x&&(Ge=!0),c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(V(137,n));break;default:S!==x&&We(e,n,v,S,a,x)}}gh(e,l,c,f,m,g,i,r);return;case"select":S=l=c=v=null;for(i in t)if(f=t[i],t.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":S=f;default:a.hasOwnProperty(i)||We(e,n,i,null,a,f)}for(r in a)if(i=a[r],f=t[r],a.hasOwnProperty(r)&&(i!=null||f!=null))switch(r){case"value":i!==f&&(Ge=!0),v=i;break;case"defaultValue":i!==f&&(Ge=!0),c=i;break;case"multiple":i!==f&&(Ge=!0),l=i;default:i!==f&&We(e,n,r,i,a,f)}n=c,t=l,a=S,v!=null?Ss(e,!!t,v,!1):!!a!=!!t&&(n!=null?Ss(e,!!t,n,!0):Ss(e,!!t,t?[]:"",!1));return;case"textarea":S=v=null;for(c in t)if(r=t[c],t.hasOwnProperty(c)&&r!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:We(e,n,c,null,a,r)}for(l in a)if(r=a[l],i=t[l],a.hasOwnProperty(l)&&(r!=null||i!=null))switch(l){case"value":r!==i&&(Ge=!0),v=r;break;case"defaultValue":r!==i&&(Ge=!0),S=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(V(91));break;default:r!==i&&We(e,n,l,r,a,i)}i1(e,v,S);return;case"option":for(var w in t)if(v=t[w],t.hasOwnProperty(w)&&v!=null&&!a.hasOwnProperty(w))switch(w){case"selected":e.selected=!1;break;default:We(e,n,w,null,a,v)}for(f in a)if(v=a[f],S=t[f],a.hasOwnProperty(f)&&v!==S&&(v!=null||S!=null))switch(f){case"selected":v!==S&&(Ge=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:We(e,n,f,v,a,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var C in t)v=t[C],t.hasOwnProperty(C)&&v!=null&&!a.hasOwnProperty(C)&&We(e,n,C,null,a,v);for(m in a)if(v=a[m],S=t[m],a.hasOwnProperty(m)&&v!==S&&(v!=null||S!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(V(137,n));break;default:We(e,n,m,v,a,S)}return;default:if(Hm(n)){for(var M in t)v=t[M],t.hasOwnProperty(M)&&v!==void 0&&!a.hasOwnProperty(M)&&sm(e,n,M,void 0,a,v);for(g in a)v=a[g],S=t[g],!a.hasOwnProperty(g)||v===S||v===void 0&&S===void 0||sm(e,n,g,v,a,S);return}}for(var j in t)v=t[j],t.hasOwnProperty(j)&&v!=null&&!a.hasOwnProperty(j)&&We(e,n,j,null,a,v);for(x in a)v=a[x],S=t[x],!a.hasOwnProperty(x)||v===S||v==null&&S==null||We(e,n,x,v,a,S)}function ty(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function OT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,l=r.initiatorType,c=r.duration;if(i&&c&&ty(l)){for(l=0,c=r.responseEnd,a+=1;a<t.length;a++){var f=t[a],m=f.startTime;if(m>c)break;var g=f.transferSize,x=f.initiatorType;g&&ty(x)&&(f=f.responseEnd,l+=g*(f<c?1:(c-m)/(f-m)))}if(--a,n+=8*(i+l)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var lm=null,om=null;function co(e){return e.nodeType===9?e:e.ownerDocument}function ay(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function d2(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function f2(e,n,t,a){return t=co(t).createElement(e),t[Vn]=a,t[zt]=n,Fn(t,e,n),$n(t),t}function um(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yf=null;function AT(){var e=window.event;return e&&e.type==="popstate"?e===Yf?!1:(Yf=e,!0):(Yf=null,!1)}var z0=typeof setTimeout=="function"?setTimeout:void 0,RT=typeof clearTimeout=="function"?clearTimeout:void 0,ry=typeof Promise=="function"?Promise:void 0,iy=typeof requestAnimationFrame=="function"?requestAnimationFrame:z0,MT=typeof queueMicrotask=="function"?queueMicrotask:typeof ry<"u"?function(e){return ry.resolve(null).then(e).catch(DT)}:z0;function DT(e){setTimeout(function(){throw e})}function $r(e){return e==="head"}function sy(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Gs(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")If(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,If(t);for(var i=t.firstChild;i;){var l=i.nextSibling,c=i.nodeName;i[Eo]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=l}}else t==="body"&&If(e.ownerDocument.body);t=r}while(t);Gs(n)}function ly(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function h2(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function m2(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function kT(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function cm(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return kT(n,t,e)}function UT(e){return e.documentElement.clientHeight}function BT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function HT(e,n,t,a,r,i,l,c,f){var m=n.nodeType===9?n:n.ownerDocument;try{var g=m.startViewTransition({update:function(){var v=m.defaultView,S=v.navigation&&v.navigation.transition,w=m.fonts.status;a();var C=[];if(w==="loaded"&&(UT(m),m.fonts.status==="loading"&&C.push(m.fonts.ready)),w=C.length,e!==null)for(var M=e.suspenseyImages,j=0,E=0;E<M.length;E++){var R=M[E];if(!R.complete){var O=R.getBoundingClientRect();if(0<O.bottom&&0<O.right&&O.top<v.innerHeight&&O.left<v.innerWidth){if(j+=j2(R),j>tc){C.length=w;break}R=new Promise(BT.bind(R)),C.push(R)}}}if(0<C.length)return v=Promise.race([Promise.all(C),new Promise(function(q){return setTimeout(q,500)})]).then(r,r),(S?Promise.allSettled([S.finished,v]):v).then(i,i);if(r(),S)return S.finished.then(i,i);i()},types:t});m.__reactViewTransition=g;var x=[];return g.ready.then(function(){for(var v=m.documentElement.getAnimations({subtree:!0}),S=0;S<v.length;S++){var w=v[S],C=w.effect,M=C.pseudoElement;if(M!=null&&M.startsWith("::view-transition")){x.push(w),w=C.getKeyframes();for(var j=M=void 0,E=!0,R=0;R<w.length;R++){var O=w[R],q=O.width;if(M===void 0)M=q;else if(M!==q){E=!1;break}if(q=O.height,j===void 0)j=q;else if(j!==q){E=!1;break}delete O.width,delete O.height,O.transform==="none"&&delete O.transform}E&&M!==void 0&&j!==void 0&&(C.setKeyframes(w),E=getComputedStyle(C.target,C.pseudoElement),E.width!==M||E.height!==j)&&(E=w[0],E.width=M,E.height=j,E=w[w.length-1],E.width=M,E.height=j,C.setKeyframes(w))}}l()},function(v){m.__reactViewTransition===g&&(m.__reactViewTransition=null);try{if(typeof v=="object"&&v!==null)switch(v.name){case"InvalidStateError":(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null)}v!==null&&f(v)}finally{a(),r(),l()}}),g.finished.finally(function(){for(var v=0;v<x.length;v++)x[v].cancel();m.__reactViewTransition===g&&(m.__reactViewTransition=null),c()}),g}catch{return a(),r(),l(),null}}function di(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}di.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:rn({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};di.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};di.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function p2(e){return{name:e,group:new di("group",e),imagePair:new di("image-pair",e),old:new di("old",e),new:new di("new",e)}}function Ht(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ht.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(v2(i,e,n,t)===-1){var l=this,c=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(c=function(f){l.removeEventListener(e,n,t),typeof n=="function"?n.call(this,f):n.handleEvent(f)}),a!==null&&(r=l.removeEventListener.bind(l,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Ys(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:c,cleanup:r}),Tt(this._fragmentFiber.child,!1,LT,e,c,a)}this._eventListeners=i}};function LT(e,n,t,a){return Dn(e).addEventListener(n,t,a),!1}Ht.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=v2(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=Ys(r.optionsOrUseCapture),Tt(this._fragmentFiber.child,!1,$T,e,t,r),a.splice(n,1),i!==null&&i()}};function $T(e,n,t,a){return Dn(e).removeEventListener(n,t,a),!1}function Ys(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function oy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function v2(e,n,t,a){if(e.length===0)return-1;a=oy(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&oy(i.optionsOrUseCapture)===a)return r}return-1}Ht.prototype.dispatchEvent=function(e){var n=ki(this._fragmentFiber);if(n===null)return!0;n=Dn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,Ys(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,Ys(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Ht.prototype.focus=function(e){Tt(this._fragmentFiber.child,!0,y2,e,void 0,void 0)};function y2(e,n){return e.tag===6?!1:(e=Dn(e),WT(e,n))}Ht.prototype.focusLast=function(e){var n=[];Tt(this._fragmentFiber.child,!0,E0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!y2(n[t],e);t--);};function E0(e,n){return n.push(e),!1}Ht.prototype.blur=function(){var e=ki(this._fragmentFiber);e!==null&&(e=Dn(e),e=co(e).activeElement,e!==null&&Tt(this._fragmentFiber.child,!1,qT,e,void 0,void 0))};function qT(e,n){return e.tag===6?!1:(e=Dn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ht.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Tt(this._fragmentFiber.child,!1,YT,e,void 0,void 0)};function YT(e,n){return e.tag===6||(e=Dn(e),n.observe(e)),!1}Ht.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),Tt(this._fragmentFiber.child,!1,PT,e,void 0,void 0);for(var t=n=0;t<sa.length;t++){var a=sa[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):sa[n++]=a}sa.length=n}};function PT(e,n){return e.tag===6||(e=Dn(e),n.unobserve(e)),!1}var sa=[],Pf=!1;function IT(e,n,t){sa.push({fragmentInstance:e,observer:n,instance:t}),Pf||(Pf=!0,JT(function(){Pf=!1;var a=sa;sa=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Ht.prototype.getClientRects=function(){var e=[];return Tt(this._fragmentFiber.child,!1,KT,e,void 0,void 0),e};function KT(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Dn(e),n.push.apply(n,e.getClientRects());return!1}Ht.prototype.getRootNode=function(e){var n=ki(this._fragmentFiber);return n===null?this:Dn(n).getRootNode(e)};Ht.prototype.compareDocumentPosition=function(e){var n=ki(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Tt(this._fragmentFiber.child,!1,E0,t,void 0,void 0);var a=Dn(n);if(t.length===0){if(t=a,Yp(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=$g(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Dn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Dn(t[0]),r=Dn(t[t.length-1]);var i=Yp(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=n.compareDocumentPosition(e),c=r.compareDocumentPosition(e),f=l&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&l&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||f||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||GT(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function GT(e,n,t,a,r){var i=ci(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=ki(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=lh(t,i,Pp),n===null?n=!1:(Tt(n,!0,xw,i,t),i=is,is=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=lh(a,i,Pp),n===null?n=!1:(Tt(n,!0,Sw,i,a),i=is,sh=is=null,n=i!==null)),n):!1}function uy(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ht.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(V(566));var n=[];Tt(this._fragmentFiber.child,!1,E0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=$g(this._fragmentFiber);if(a=t?a[1]||a[0]||ki(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Dn(a),uy(e,t);return}if(a=Dn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=Dn(r),uy(r,t)):Dn(r).scrollIntoView(e),a+=t?-1:1}};function VT(e,n){return e=Dn(e),g2(e,n),!1}function g2(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function b2(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Ys(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var l=0,c=0;c<sa.length;c++){var f=sa[c];(f.fragmentInstance!==n||f.observer!==i||f.instance!==e)&&(sa[l++]=f)}sa.length=l,i.observe(e)}),g2(e,n))}function QT(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Ys(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?IT(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function dm(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":dm(t),rd(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function ZT(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Eo])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ft(e.nextSibling),e===null)break}return null}function XT(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ft(e.nextSibling),e===null))return null;return e}function x2(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ft(e.nextSibling),e===null))return null;return e}function fm(e){return e.data==="$?"||e.data==="$~"}function j0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function FT(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Ft(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var hm=null;function cy(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Ft(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function dy(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function WT(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function JT(e){iy(function(){iy(function(n){return e(n)})})}function S2(e,n,t){switch(n=co(t),e){case"html":if(e=n.documentElement,!e)throw Error(V(452));return e;case"head":if(e=n.head,!e)throw Error(V(453));return e;case"body":if(e=n.body,!e)throw Error(V(454));return e;default:throw Error(V(451))}}function w2(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&We(e,n,a,null,CT,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ba&&(e.onclick=null),rd(e)}function If(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);rd(e)}var Wt=new Map,fy=new Set;function fo(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Qa=Qe.d;Qe.d={f:ez,r:nz,D:tz,C:az,L:rz,m:iz,X:lz,S:sz,M:oz};function ez(){var e=Qa.f(),n=gd();return e||n}function nz(e){var n=Ws(e);n!==null&&n.tag===5&&n.type==="form"?lb(n):Qa.r(e)}var tl=typeof document>"u"?null:document;function T2(e,n,t){var a=tl;if(a&&typeof n=="string"&&n){var r=Qt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),fy.has(r)||(fy.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Fn(n,"link",e),$n(n),a.head.appendChild(n)))}}function tz(e){Qa.D(e),T2("dns-prefetch",e,null)}function az(e,n){Qa.C(e,n),T2("preconnect",e,n)}function rz(e,n,t){Qa.L(e,n,t);var a=tl;if(a&&e&&n){var r='link[rel="preload"][as="'+Qt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Qt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Qt(t.imageSizes)+'"]')):r+='[href="'+Qt(e)+'"]';var i=r;switch(n){case"style":i=Ps(e);break;case"script":i=al(e)}if(!(Wt.has(i)||(e=rn({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Wt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Ao(i))||n==="script"&&a.querySelector(Ro(i))))){var l=a.createElement("link");Fn(l,"link",e),n==="style"&&(l[gc]=!0,l.onload=l.onerror=function(){Jg(l)}),$n(l),a.head.appendChild(l)}}}function iz(e,n){Qa.m(e,n);var t=tl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Qt(a)+'"][href="'+Qt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=al(e)}if(!Wt.has(i)&&(e=rn({rel:"modulepreload",href:e},n),Wt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Ro(i)))return}a=t.createElement("link"),Fn(a,"link",e),$n(a),t.head.appendChild(a)}}}function sz(e,n,t){Qa.S(e,n,t);var a=tl;if(a&&e){var r=xs(a).hoistableStyles,i=Ps(e);n=n||"default";var l=r.get(i);if(!l){var c={loading:0,preload:null};if(l=a.querySelector(Ao(i)))c.loading=5;else{e=rn({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Wt.get(i))&&N0(e,t);var f=l=a.createElement("link");$n(f),Fn(f,"link",e),f._p=new Promise(function(m,g){f.onload=m,f.onerror=g}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,ec(l,n,a)}l={type:"stylesheet",instance:l,count:1,state:c},r.set(i,l)}}}function lz(e,n){Qa.X(e,n);var t=tl;if(t&&e){var a=xs(t).hoistableScripts,r=al(e),i=a.get(r);i||(i=t.querySelector(Ro(r)),i||(e=rn({src:e,async:!0},n),(n=Wt.get(r))&&C0(e,n),i=t.createElement("script"),$n(i),Fn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function oz(e,n){Qa.M(e,n);var t=tl;if(t&&e){var a=xs(t).hoistableScripts,r=al(e),i=a.get(r);i||(i=t.querySelector(Ro(r)),i||(e=rn({src:e,async:!0,type:"module"},n),(n=Wt.get(r))&&C0(e,n),i=t.createElement("script"),$n(i),Fn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function hy(e,n,t,a){var r=(r=xr.current)?fo(r):null;if(!r)throw Error(V(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ps(t.href),n=xs(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ps(t.href);var i=xs(r).hoistableStyles,l=i.get(e);if(l||(r=r.ownerDocument||r,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,l),(i=r.querySelector(Ao(e)))?i._p||(l.instance=i,l.state.loading=5):(i=Wt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Wt.set(e,i)),uz(r,e,i,l.state))),n&&a===null)throw Error(V(528,""));return l}if(n&&a!==null)throw Error(V(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=al(t),n=xs(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(V(444,e))}}function Ps(e){return'href="'+Qt(e)+'"'}function Ao(e){return'link[rel="stylesheet"]['+e+"]"}function z2(e){return rn({},e,{"data-precedence":e.precedence,precedence:null})}function uz(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[gc]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[gc]=!0,n.onload=n.onerror=Jg.bind(null,n),Fn(n,"link",t),$n(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function al(e){return'[src="'+Qt(e)+'"]'}function Ro(e){return"script[async]"+e}function my(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Qt(t.href)+'"]');if(a)return n.instance=a,$n(a),a;var r=rn({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),$n(a),Fn(a,"style",r),ec(a,t.precedence,e),n.instance=a;case"stylesheet":r=Ps(t.href);var i=e.querySelector(Ao(r));if(i)return n.state.loading|=4,n.instance=i,$n(i),i;a=z2(t),(r=Wt.get(r))&&N0(a,r),i=(e.ownerDocument||e).createElement("link"),$n(i);var l=i;return l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Fn(i,"link",a),n.state.loading|=4,ec(i,t.precedence,e),n.instance=i;case"script":return i=al(t.src),(r=e.querySelector(Ro(i)))?(n.instance=r,$n(r),r):(a=t,(r=Wt.get(i))&&(a=rn({},t),C0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),$n(r),Fn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(V(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,ec(a,t.precedence,e));return n.instance}function ec(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,l=0;l<a.length;l++){var c=a[l];if(c.dataset.precedence===n)i=c;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function N0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function C0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var nc=null;function py(e,n,t){if(nc===null){var a=new Map,r=nc=new Map;r.set(t,a)}else r=nc,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[Eo]||i[Vn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var l=i.getAttribute(n)||"";l=e+l;var c=a.get(l);c?c.push(i):a.set(l,[i])}}return a}function mm(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function cz(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function vy(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function E2(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function j2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yy(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=j2(n),e.suspenseyImages.push(n)),e=hz.bind(e),n.decode().then(e,e))}function dz(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Ps(a.href),i=n.querySelector(Ao(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ho.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,$n(i);return}i=n.ownerDocument||n,a=z2(a),(r=Wt.get(r))&&N0(a,r),i=i.createElement("link"),$n(i);var l=i;l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Fn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=ho.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var tc=0;function fz(e,n){return e.stylesheets&&e.count===0&&ac(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&ac(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&tc===0&&(tc=62500*OT());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ac(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>tc?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function N2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ac(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ho(){this.count--,N2(this)}function hz(){this.imgCount--,N2(this)}var qc=null;function ac(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,qc=new Map,n.forEach(mz,e),qc=null,ho.call(e))}function mz(e,n){if(!(n.state.loading&4)){var t=qc.get(e);if(t)var a=t.get(null);else{t=new Map,qc.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var l=r[i];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(t.set(l.dataset.precedence,l),a=l)}a&&t.set(null,a)}r=n.instance,l=r.getAttribute("data-precedence"),i=t.get(l)||a,i===a&&t.set(null,r),t.set(l,r),this.count++,a=ho.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Is={$$typeof:ga,Provider:null,Consumer:null,_currentValue:pi,_currentValue2:pi,_threadCount:0};function pz(e,n,t,a,r,i,l,c,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=pf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=pf(0),this.hiddenUpdates=pf(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function C2(e,n,t,a,r,i,l,c,f,m,g,x){return e=new pz(e,n,t,l,f,m,g,x,c),n=1,i===!0&&(n|=24),i=St(3,null,null,n),e.current=i,i.stateNode=e,n=Qm(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},Fm(i),e}function _2(e){return e?(e=hs,e):hs}function O2(e,n,t,a,r,i){r=_2(r),a.context===null?a.context=r:a.pendingContext=r,a=wr(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=Tr(e,a,n),t!==null&&(wt(t,e,n),ql(t,e,n))}function gy(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function _0(e,n){gy(e,n),(e=e.alternate)&&gy(e,n)}function A2(e){if(e.tag===13||e.tag===31){var n=Hi(e,67108864);n!==null&&wt(n,e,67108864),_0(e,67108864)}}function by(e){if(e.tag===13||e.tag===31){var n=Ut();n=Um(n);var t=Hi(e,n);t!==null&&wt(t,e,n),_0(e,n)}}var Ks=!0;function vz(e,n,t,a){var r=_e.T;_e.T=null;var i=Qe.p;try{Qe.p=2,O0(e,n,t,a)}finally{Qe.p=i,_e.T=r}}function yz(e,n,t,a){var r=_e.T;_e.T=null;var i=Qe.p;try{Qe.p=8,O0(e,n,t,a)}finally{Qe.p=i,_e.T=r}}function O0(e,n,t,a){if(Ks){var r=pm(a);if(r===null)qf(e,n,a,Yc,t),xy(e,a);else if(bz(r,e,n,t,a))a.stopPropagation();else if(xy(e,a),n&4&&-1<gz.indexOf(e)){for(;r!==null;){var i=Ws(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var l=li(i.pendingLanes);if(l!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;l;){var f=1<<31-kt(l);c.entanglements[1]|=f,l&=~f}ja(i),!(Ve&6)&&(Uc=Mt()+500,Oo(0))}}break;case 31:case 13:c=Hi(i,2),c!==null&&wt(c,i,2),gd(),_0(i,2)}if(i=pm(a),i===null&&qf(e,n,a,Yc,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else qf(e,n,a,null,t)}}function pm(e){return e=Lm(e),A0(e)}var Yc=null;function A0(e){if(Yc=null,e=ci(e),e!==null){var n=So(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Bg(n),e!==null)return e;e=null}else if(t===31){if(e=Hg(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Yc=e,null}function R2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ow()){case Ig:return 2;case Kg:return 8;case yc:case Aw:return 32;case Gg:return 268435456;default:return 32}default:return 32}}var vm=!1,Nr=null,Cr=null,_r=null,mo=new Map,po=new Map,dr=[],gz="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function xy(e,n){switch(e){case"focusin":case"focusout":Nr=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":_r=null;break;case"pointerover":case"pointerout":mo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":po.delete(n.pointerId)}}function Sl(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Ws(n),n!==null&&A2(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function bz(e,n,t,a,r){switch(n){case"focusin":return Nr=Sl(Nr,e,n,t,a,r),!0;case"dragenter":return Cr=Sl(Cr,e,n,t,a,r),!0;case"mouseover":return _r=Sl(_r,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return mo.set(i,Sl(mo.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,po.set(i,Sl(po.get(i)||null,e,n,t,a,r)),!0}return!1}function M2(e){var n=ci(e.target);if(n!==null){var t=So(n);if(t!==null){if(n=t.tag,n===13){if(n=Bg(t),n!==null){e.blockedOn=n,Vp(e.priority,function(){by(t)});return}}else if(n===31){if(n=Hg(t),n!==null){e.blockedOn=n,Vp(e.priority,function(){by(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function rc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=pm(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);bh=a,t.target.dispatchEvent(a),bh=null}else return n=Ws(t),n!==null&&A2(n),e.blockedOn=t,!1;n.shift()}return!0}function Sy(e,n,t){rc(e)&&t.delete(n)}function xz(){vm=!1,Nr!==null&&rc(Nr)&&(Nr=null),Cr!==null&&rc(Cr)&&(Cr=null),_r!==null&&rc(_r)&&(_r=null),mo.forEach(Sy),po.forEach(Sy)}function Cu(e,n){e.blockedOn===n&&(e.blockedOn=null,vm||(vm=!0,kn.unstable_scheduleCallback(kn.unstable_NormalPriority,xz)))}var _u=null;function wy(e){_u!==e&&(_u=e,kn.unstable_scheduleCallback(kn.unstable_NormalPriority,function(){_u===e&&(_u=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(A0(a||t)===null)continue;break}var i=Ws(t);i!==null&&(e.splice(n,3),n-=3,kh(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Gs(e){function n(f){return Cu(f,e)}Nr!==null&&Cu(Nr,e),Cr!==null&&Cu(Cr,e),_r!==null&&Cu(_r,e),mo.forEach(n),po.forEach(n);for(var t=0;t<dr.length;t++){var a=dr[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<dr.length&&(t=dr[0],t.blockedOn===null);)M2(t),t.blockedOn===null&&dr.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],l=r[zt]||null;if(typeof i=="function")l||wy(t);else if(l){var c=null;if(i&&i.hasAttribute("formAction")){if(r=i,l=i[zt]||null)c=l.formAction;else if(A0(r)!==null)continue}else c=l.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),wy(t)}}}function D2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(l){return r=l})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function R0(e){this._internalRoot=e}Sd.prototype.render=R0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(V(409));var t=n.current,a=Ut();O2(t,a,e,n,null,null)};Sd.prototype.unmount=R0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;O2(e.current,2,null,e,null,null),gd(),n[Fs]=null}};function Sd(e){this._internalRoot=e}Sd.prototype.unstable_scheduleHydration=function(e){if(e){var n=Wg();e={blockedOn:null,target:e,priority:n};for(var t=0;t<dr.length&&n!==0&&n<dr[t].priority;t++);dr.splice(t,0,e),t===0&&M2(e)}};var Ty=kg.version;if(Ty!=="19.3.1")throw Error(V(527,Ty,"19.3.1"));Qe.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(V(188)):(e=Object.keys(e).join(","),Error(V(268,e)));return e=bw(n),e=e!==null?Lg(e):null,e=e===null?null:e.stateNode,e};var Sz={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_e,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ou=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ou.isDisabled&&Ou.supportsFiber)try{wo=Ou.inject(Sz),Dt=Ou}catch{}}nd.createRoot=function(e,n){if(!Ug(e))throw Error(V(299));var t=!1,a="",r=pb,i=vb,l=yb;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=C2(e,1,!1,null,null,t,a,null,r,i,l,D2),e[Fs]=n.current,T0(e),new R0(n)};nd.hydrateRoot=function(e,n,t){if(!Ug(e))throw Error(V(299));var a=!1,r="",i=pb,l=vb,c=yb,f=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(f=t.formState)),n=C2(e,1,!0,n,t??null,a,r,f,i,l,c,D2),n.context=_2(null),t=n.current,a=Ut(),a=Um(a),r=wr(a),r.callback=null,Tr(t,r,a),t=a,n.current.lanes=t,zo(n,t),ja(n),e[Fs]=n.current,T0(e),new Sd(n)};nd.version="19.3.1";function k2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(k2)}catch(e){console.error(e)}}k2(),_g.exports=nd;var wz=_g.exports;const Tz={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},zz="--accent",Ez=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function jz(e){return typeof e=="string"&&Ez.test(e.trim())}function Nz(e,n){var a;const t="documentElement"in n?n.documentElement:n;jz(e.accentColor)&&t.style.setProperty(zz,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,n)=>({zh:e,en:n}),Cz=[1,2,3],_z=["mainProduct","service","thirdParty"],Oz=[2,3,4,5],Az=[1,2,3,4,5],Rz=[1,2,3,4,5],Mz=["q1","q2","q3","q4","y2","y3","y4","y5"],zy={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},Dz=[-.5,.5],kz=[0,.6],Pc=[0,1],U2=[0,1e6],Ey=[0,1e8],Uz=[0,1e5],Bz=1,Hz=10,Lz=[1,50],$z=0,qz=.5,Yz=.1,B2={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},H2={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},Pz=["E","F","G","H"],Iz=["I","J","K","L","M"],Kz=["H","I","J","K","L"],Gz=["H","I","J","K","L","M","N","O"],Au={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},Vz={"product.stream.1.name":"s1.11-opportunity-analysis","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function Qz(e){const n=Vz[e.id];return n===void 0?e:{...e,anchor:n}}const xi=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),Zz=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),Xz=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),Fz=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${qz} && plan[${JSON.stringify(e)}] > ${Yz}`}),Wz=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Xl={source:"待補來源",asOf:"unverified"},Jz=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Xl},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Xl},{segment:"消費硬體回購",range:[.15,.4],...Xl}],eE=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Xl}]},nE=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Xl}],Vs=e=>ie(`收入流 ${e}`,`Stream ${e}`),tE=(e,n)=>ie(`收入流 ${e}：${zy[n].zh}`,`Stream ${e}: ${zy[n].en}`);function aE(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${Vs(e).zh}名稱`,`${Vs(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${B2[e].name}`,repeat:"stream"}}function rE(e,n,t){const a=`product.stream.${e}.element.${n}`,r=tE(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},l=Oz.map((x,v)=>({id:`${a}.priceChange.${x}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${x} 年調價`,`${r.en} price change, year ${x}`),question:ie(`第 ${x} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${x}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:Dz,...x===2?{benchmarks:nE()}:{},sanityRules:[Zz()],leverage:"low",source:`T1!${Pz[v]}${t}`,repeat:"year"})),c=Az.map((x,v)=>{const S=`${a}.grossMargin.${x}`,w=x>1?`${a}.grossMargin.${x-1}`:void 0;return{id:S,session:1,unit:"percent",label:ie(`${r.zh} 第 ${x} 年毛利率`,`${r.en} gross margin, year ${x}`),question:ie(`第 ${x} 年，每賣 100 元能留下幾元毛利？`,`In year ${x}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Pc,...x===1?{benchmarks:eE(n)}:{},sanityRules:w===void 0?[xi()]:[xi(),Wz(w)],leverage:"high",source:`T1!${Iz[v]}${t}`,repeat:"year"}}),f=(x,v,S,w,C,M)=>({id:`${a}.${x}`,session:1,unit:"percent",label:ie(`${r.zh} ${S}`,`${r.en} ${w}`),question:C,why:M,affects:["revenue","grossProfit"],default:0,validRange:Pc,sanityRules:[xi()],leverage:"medium",source:`T1!${v}${t}`,repeat:"element"}),m={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:Bz,sanityRules:[Xz()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function g(){return[f("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),f("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),f("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...l,...c,m,...g()]}function iE(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${Vs(e).zh} 回購率`,`${Vs(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:$z,benchmarks:Jz(),sanityRules:[xi(),Fz(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function sE(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${Vs(e).zh} 流失率`,`${Vs(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:kz,sanityRules:[xi()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function lE(e){const n=B2[e];return[aE(e),..._z.flatMap(t=>rE(e,t,n.elements[t])),iE(e,n.elements.mainProduct),sE(e)]}function oE(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:ie("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Ey,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Pc,sanityRules:[xi()],leverage:"low",source:"T1!F36"},a=Rz.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:ie("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:ie("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:Ey,leverage:"low",source:`T1!${Kz[i]}37`,repeat:"year"}));return[e,n,t,...a]}function uE(e,n,t){const a=H2[e],r=`product.${e}.role.${n}`,i=ie(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),l={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},c={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:U2,leverage:"low",source:`T1!D${t}`,repeat:"role"},f={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Pc,sanityRules:[xi()],leverage:"low",source:`T1!F${t}`,repeat:"role"},m={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},g=Mz.map((x,v)=>({id:`${r}.headcount.${x}`,session:1,unit:"count",label:ie(`${i.zh}人數（${Au[x].zh}）`,`${i.en} headcount (${Au[x].en})`),question:ie(`${Au[x].zh}這一期的起始人數是多少？`,`How many people do you start ${Au[x].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Uz,leverage:"low",source:`T1!${Gz[v]}${t}`,repeat:"period"}));return[l,c,f,m,...g]}function jy(e){const n=H2[e],t=[{id:`product.${e}.managementName`,session:1,unit:"text",label:ie(`${n.zh}主管職位名稱`,`${n.en} management role name`),question:ie("管理層的職位叫什麼名字？","What is the management role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:"Management",leverage:"low",source:`T1!B${n.managementRow}`},{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:U2,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:Hz,validRange:Lz,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>uE(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}function cE(){return{id:"product.dev.strategyNote",session:1,unit:"text",label:ie("發展團隊資源策略","Development team resources strategy"),question:ie("請用少於 200 字說明你的發展團隊資源策略。","Explain your Development Team Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.6"}}function dE(){return{id:"product.support.strategyNote",session:1,unit:"text",label:ie("支援服務資源策略","Support & Service resources strategy"),question:ie("請用少於 200 字說明你的支援服務資源策略。","Explain your Support & Service Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.7"}}const fE=[...Cz.flatMap(lE),...oE(),...jy("dev"),cE(),...jy("support"),dE()].map(Qz),M0=["q1","q2","q3","q4","y2","y3","y4","y5"],hE={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},L2={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},D0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},k0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},mE={1:0,2:25,3:50},va={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},pE={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function vE(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const yE={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},U0=[0,1e4],gE=[0,1e3],$2=[0,1e6],bE=[0,1e5],Ny=[0,1e8],xE=[1,100],SE=[0,1],wE=10,TE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],zE=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:TE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數（含本地市場）",labelEn:"Number of reseller cities (include local market)",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],EE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function jE(){const e=[];for(const n of[1,2,3])for(const t of zE)for(const a of M0){const r=t.id==="direct.local.unitsPerHC",i=[va];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(pE),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(vE(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${D0[a]}）`,en:`${t.labelEn} (${k0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?U0:gE,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${hE[a]}${t.row+mE[n]}`,repeat:EE})}return e}const ym=[{slug:"directLocal",label:{zh:"直接銷售 — 本地市場",en:"Direct Sales — Local Market"},question:{zh:"你會用業務親自拜訪客戶（本地市場）來賣嗎？",en:"Do you sell through in-person direct sales in your local market?"},why:{zh:"勾了才會出現本地業務人數與每人產能的欄位。",en:"Tick it to reveal the local sales headcount and productivity fields."},bases:["direct.local.salesHC","direct.local.unitsPerHC"]},{slug:"directOverseas",label:{zh:"直接銷售 — 海外市場",en:"Direct Sales — Overseas Market"},question:{zh:"你會在海外市場設點、派業務親自銷售嗎？",en:"Will you post salespeople to overseas markets?"},why:{zh:"勾了才會出現海外城市、每城人數與每人產能的欄位。",en:"Tick it to reveal overseas cities, headcount per city, and productivity."},bases:["direct.overseas.cities","direct.overseas.hcPerCity","direct.overseas.unitsPerHC"]},{slug:"insideSales",label:{zh:"內勤銷售 — 續約與回購",en:"Inside Sales — for renewal or repurchase sales"},question:{zh:"你會用內勤團隊（電話或線上）做續約與回購嗎？",en:"Do you run an inside-sales team for renewals and repurchases?"},why:{zh:"勾了才會出現每位內勤每月續約件的欄位。",en:"Tick it to reveal renewals per inside salesperson per month."},bases:["insideSales.renewalsPerHC"]},{slug:"onlineOwn",label:{zh:"線上通路 — 自有官網",en:"Online — self-owned"},question:{zh:"你會用自己的官網賣嗎？",en:"Do you sell through your own website?"},why:{zh:"勾了才會出現官網月銷量的欄位。",en:"Tick it to reveal own-site monthly units."},bases:["online.ownUnitsPerMonth"]},{slug:"onlineThird",label:{zh:"線上通路 — 第三方平台",en:"Online — third party"},question:{zh:"你會透過第三方平台（蝦皮、淘寶、Amazon 等）賣嗎？",en:"Do you sell through third-party platforms?"},why:{zh:"勾了才會出現平台數與每平台月銷量的欄位。",en:"Tick it to reveal platform count and units per platform."},bases:["online.thirdPartyChannels","online.unitsPerChannel"]},{slug:"storeOwn",label:{zh:"零售門市 — 自有店",en:"Retail Stores — self-owned"},question:{zh:"你會開自己的實體門市嗎？",en:"Do you run your own physical stores?"},why:{zh:"勾了才會出現自有門市數與每店月銷量，店租也跟著出現。",en:"Tick it to reveal own store counts, units per store, and store rent."},bases:["store.ownCount","store.ownUnitsPerStore"]},{slug:"storeThird",label:{zh:"零售門市 — 第三方店",en:"Retail Stores — third party"},question:{zh:"你的商品會放在別人的門市寄賣嗎？",en:"Will your goods sit in other people's stores?"},why:{zh:"勾了才會出現第三方門市數與每店月銷量的欄位。",en:"Tick it to reveal third-party store counts and units per store."},bases:["store.thirdPartyCount","store.thirdPartyUnitsPerStore"]},{slug:"reseller",label:{zh:"經銷通路",en:"Reseller channel"},question:{zh:"你會透過經銷商鋪貨賣嗎？",en:"Will you sell through resellers?"},why:{zh:"勾了才會出現經銷城市、每城家數與每家月銷量的欄位。",en:"Tick it to reveal reseller cities, resellers per city, and units per reseller."},bases:["reseller.cities","reseller.perCity","reseller.unitsPerReseller"]}];function NE(){const e=[];for(const n of[1,2,3])for(const t of ym)e.push({id:`gtm.stream.${n}.channelMix.${t.slug}`,session:2,unit:"boolean",label:t.label,question:t.question,why:t.why,affects:[],leverage:"low",default:!1,source:"NEW:R1.8",repeat:"<s> in 1|2|3"});return e}const vo=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],q2="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function CE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:q2}}function _E(){const e=[];for(const n of vo){const t=CE();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:$2,sanityRules:[va],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:wE,validRange:xE,sanityRules:[va],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of M0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${D0[a]}）`,en:`${n.roleEn} headcount (${k0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:U0,sanityRules:[va],source:`T2!${L2[a]}${n.row}`,repeat:q2})}return e}const wd=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],OE={1:"K",2:"L",3:"M",4:"N",5:"O"};function AE(){const e=[];for(const n of wd){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:$2,sanityRules:[va],source:`T2!D${n.row}`});for(const t of M0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${D0[t]}）`,en:`${n.roleEn} headcount (${k0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:U0,sanityRules:[va],source:`T2!${L2[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Ny,sanityRules:[va],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:SE,sanityRules:[va,yE],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Ny,sanityRules:[va],source:`T2!${OE[n]}112`,repeat:"year"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:bE,sanityRules:[va],source:"T2!D117"}),e}function RE(){return[{id:"gtm.network.strategyNote",session:2,unit:"text",label:{zh:"銷售網絡策略",en:"Sales Network Strategy"},question:{zh:"請用少於 200 字說明你的銷售網絡策略。",en:"Explain your Sales Network Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣部署銷售網絡。",en:"The strategy note tells report readers why the sales network is deployed this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.11"},{id:"gtm.salesStaffing.strategyNote",session:2,unit:"text",label:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},question:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排業務人數。",en:"The strategy note tells report readers why the sales headcount is arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.9"},{id:"gtm.marketing.strategyNote",session:2,unit:"text",label:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},question:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排行銷資源。",en:"The strategy note tells report readers why the marketing resources are arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.10"}]}const ME=[...jE(),...NE(),..._E(),...RE(),...AE()],Qs=[0,1],Ai=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),DE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",kE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:DE}),UE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Qs,sanityRules:[Ai()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Qs,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Ai(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],BE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],HE=BE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Qs,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Ai(),kE()],leverage:"high",source:`T3!${e.cell}`})),Y2=[1,2,3,4,5],P2=["D","E","F","G","H"],LE=Y2.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Qs,sanityRules:[Ai()],leverage:"low",source:`T3!${P2[n]}18`,repeat:"y=1..5"})),$E=Y2.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Qs,sanityRules:[Ai(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${P2[n]}19`,repeat:"y=1..5"})),qE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Qs,sanityRules:[Ai()],leverage:"high",source:"T3!D13"},...HE,...LE,...$E],B0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],YE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Td=[];B0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;Td.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});B0.forEach(({row:e},n)=>{const t=n+1;Td.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});B0.forEach(({row:e},n)=>{const t=n+1;YE.forEach(a=>{Td.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const PE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Ai()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],IE=[...UE,...qE,...Td,...PE],Mo=[...fE,...ME,...IE];function Cy(e){return Mo.filter(n=>n.session===e)}var I2={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(kp,function(){var t=function(o,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,h){d.__proto__=h}||function(d,h){for(var y in h)Object.prototype.hasOwnProperty.call(h,y)&&(d[y]=h[y])},t(o,u)};function a(o,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(o,u);function d(){this.constructor=o}o.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var r=function(){return r=Object.assign||function(u){for(var d,h=1,y=arguments.length;h<y;h++){d=arguments[h];for(var T in d)Object.prototype.hasOwnProperty.call(d,T)&&(u[T]=d[T])}return u},r.apply(this,arguments)};function i(o,u,d){for(var h=0,y=u.length,T;h<y;h++)(T||!(h in u))&&(T||(T=Array.prototype.slice.call(u,0,h)),T[h]=u[h]);return o.concat(T||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var l=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:kp,c=Object.keys,f=Array.isArray;typeof Promise<"u"&&!l.Promise&&(l.Promise=Promise);function m(o,u){return typeof u!="object"||c(u).forEach(function(d){o[d]=u[d]}),o}var g=Object.getPrototypeOf,x={}.hasOwnProperty;function v(o,u){return x.call(o,u)}function S(o,u){typeof u=="function"&&(u=u(g(o))),(typeof Reflect>"u"?c:Reflect.ownKeys)(u).forEach(function(d){C(o,d,u[d])})}var w=Object.defineProperty;function C(o,u,d,h){w(o,u,m(d&&v(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},h))}function M(o){return{from:function(u){return o.prototype=Object.create(u.prototype),C(o.prototype,"constructor",o),{extend:S.bind(null,o.prototype)}}}}var j=Object.getOwnPropertyDescriptor;function E(o,u){var d=j(o,u),h;return d||(h=g(o))&&E(h,u)}var R=[].slice;function O(o,u,d){return R.call(o,u,d)}function q(o,u){return u(o)}function G(o){if(!o)throw new Error("Assertion Failed")}function F(o){l.setImmediate?setImmediate(o):setTimeout(o,0)}function ee(o,u){return o.reduce(function(d,h,y){var T=u(h,y);return T&&(d[T[0]]=T[1]),d},{})}function me(o,u){if(typeof u=="string"&&v(o,u))return o[u];if(!u)return o;if(typeof u!="string"){for(var d=[],h=0,y=u.length;h<y;++h){var T=me(o,u[h]);d.push(T)}return d}var z=u.indexOf(".");if(z!==-1){var N=o[u.substr(0,z)];return N==null?void 0:me(N,u.substr(z+1))}}function ce(o,u,d){if(!(!o||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(o)))if(typeof u!="string"&&"length"in u){G(typeof d!="string"&&"length"in d);for(var h=0,y=u.length;h<y;++h)ce(o,u[h],d[h])}else{var T=u.indexOf(".");if(T!==-1){var z=u.substr(0,T),N=u.substr(T+1);if(N==="")d===void 0?f(o)&&!isNaN(parseInt(z))?o.splice(z,1):delete o[z]:o[z]=d;else{var _=o[z];if(!_||!v(o,z)){if(d===void 0)return;_=o[z]={}}ce(_,N,d)}}else d===void 0?f(o)&&!isNaN(parseInt(u))?o.splice(u,1):delete o[u]:o[u]=d}}function Ze(o,u){typeof u=="string"?ce(o,u,void 0):"length"in u&&[].map.call(u,function(d){ce(o,d,void 0)})}function sn(o){var u={};for(var d in o)v(o,d)&&(u[d]=o[d]);return u}var vn=[].concat;function en(o){return vn.apply([],o)}var Re="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(en([8,16,32,64].map(function(o){return["Int","Uint","Float"].map(function(u){return u+o+"Array"})}))).filter(function(o){return l[o]}),te=new Set(Re.map(function(o){return l[o]}));function he(o){var u={};for(var d in o)if(v(o,d)){var h=o[d];u[d]=!h||typeof h!="object"||te.has(h.constructor)?h:he(h)}return u}var W=null;function de(o){W=new WeakMap;var u=K(o);return W=null,u}function K(o){if(!o||typeof o!="object")return o;var u=W.get(o);if(u)return u;if(f(o)){u=[],W.set(o,u);for(var d=0,h=o.length;d<h;++d)u.push(K(o[d]))}else if(te.has(o.constructor))u=o;else{var y=g(o);u=y===Object.prototype?{}:Object.create(y),W.set(o,u);for(var T in o)v(o,T)&&(u[T]=K(o[T]))}return u}var re={}.toString;function be(o){return re.call(o).slice(8,-1)}var Ie=typeof Symbol<"u"?Symbol.iterator:"@@iterator",qe=typeof Ie=="symbol"?function(o){var u;return o!=null&&(u=o[Ie])&&u.apply(o)}:function(){return null};function nn(o,u){var d=o.indexOf(u);return d>=0&&o.splice(d,1),d>=0}var Yn={};function fn(o){var u,d,h,y;if(arguments.length===1){if(f(o))return o.slice();if(this===Yn&&typeof o=="string")return[o];if(y=qe(o)){for(d=[];h=y.next(),!h.done;)d.push(h.value);return d}if(o==null)return[o];if(u=o.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=o[u];return d}return[o]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var it=typeof Symbol<"u"?function(o){return o[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},ae=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],En=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Et=ae.concat(En),pe={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ye(o,u){this.name=o,this.message=u}M(ye).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ke(o,u){return o+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,h,y){return y.indexOf(d)===h}).join(`
`)}function ne(o,u,d,h){this.failures=u,this.failedKeys=h,this.successCount=d,this.message=ke(o,u)}M(ne).from(ye);function De(o,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=ke(o,this.failures)}M(De).from(ye);var hn=Et.reduce(function(o,u){return o[u]=u+"Error",o},{}),_n=ye,xe=Et.reduce(function(o,u){var d=u+"Error";function h(y,T){this.name=d,y?typeof y=="string"?(this.message="".concat(y).concat(T?`
 `+T:""),this.inner=T||null):typeof y=="object"&&(this.message="".concat(y.name," ").concat(y.message),this.inner=y):(this.message=pe[u]||d,this.inner=null)}return M(h).from(_n),o[u]=h,o},{});xe.Syntax=SyntaxError,xe.Type=TypeError,xe.Range=RangeError;var Pr=En.reduce(function(o,u){return o[u+"Error"]=xe[u],o},{});function Za(o,u){if(!o||o instanceof ye||o instanceof TypeError||o instanceof SyntaxError||!o.name||!Pr[o.name])return o;var d=new Pr[o.name](u||o.message,o);return"stack"in o&&C(d,"stack",{get:function(){return this.inner.stack}}),d}var mt=Et.reduce(function(o,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(o[u+"Error"]=xe[u]),o},{});mt.ModifyError=ne,mt.DexieError=ye,mt.BulkError=De;function Ye(){}function Lt(o){return o}function ve(o,u){return o==null||o===Lt?u:function(d){return u(o(d))}}function Ne(o,u){return function(){o.apply(this,arguments),u.apply(this,arguments)}}function Pn(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);d!==void 0&&(arguments[0]=d);var h=this.onsuccess,y=this.onerror;this.onsuccess=null,this.onerror=null;var T=u.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Ne(h,this.onsuccess):h),y&&(this.onerror=this.onerror?Ne(y,this.onerror):y),T!==void 0?T:d}}function On(o,u){return o===Ye?u:function(){o.apply(this,arguments);var d=this.onsuccess,h=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?Ne(d,this.onsuccess):d),h&&(this.onerror=this.onerror?Ne(h,this.onerror):h)}}function Jt(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments),h=arguments[0];m(h,d);var y=this.onsuccess,T=this.onerror;this.onsuccess=null,this.onerror=null;var z=u.apply(this,arguments);return y&&(this.onsuccess=this.onsuccess?Ne(y,this.onsuccess):y),T&&(this.onerror=this.onerror?Ne(T,this.onerror):T),d===void 0?z===void 0?void 0:z:m(d,z)}}function P(o,u){return o===Ye?u:function(){return u.apply(this,arguments)===!1?!1:o.apply(this,arguments)}}function se(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);if(d&&typeof d.then=="function"){for(var h=this,y=arguments.length,T=new Array(y);y--;)T[y]=arguments[y];return d.then(function(){return u.apply(h,T)})}return u.apply(this,arguments)}}var ze=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Un(o,u){ze=o}var In={},st=100,Xa=typeof Promise>"u"?[]:function(){var o=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[o,g(o),o];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,g(u),o]}(),Ir=Xa[0],An=Xa[1],Na=Xa[2],Ho=An&&An.then,ua=Ir&&Ir.constructor,Nd=!!Na;function Cx(){queueMicrotask(Ox)}var il=function(o,u){sl.push([o,u]),Lo&&(Cx(),Lo=!1)},Cd=!0,Lo=!0,Kr=[],$o=[],_d=Lt,Ca={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Ye,pgp:!1,env:{},finalize:Ye},Te=Ca,sl=[],Gr=0,qo=[];function fe(o){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=Te;if(typeof o!="function"){if(o!==In)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Ad(this,this._value);return}this._state=null,this._value=null,++u.ref,np(this,o)}var Od={get:function(){var o=Te,u=Ko;function d(h,y){var T=this,z=!o.global&&(o!==Te||u!==Ko),N=z&&!Wa(),_=new fe(function(A,D){Rd(T,new ep(rp(h,o,z,N),rp(y,o,z,N),A,D,o))});return this._consoleTask&&(_._consoleTask=this._consoleTask),_}return d.prototype=In,d},set:function(o){C(this,"then",o&&o.prototype===In?Od:{get:function(){return o},set:Od.set})}};S(fe.prototype,{then:Od,_then:function(o,u){Rd(this,new ep(null,null,o,u,Te))},catch:function(o){if(arguments.length===1)return this.then(null,o);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(h){return h instanceof u?d(h):Yo(h)}):this.then(null,function(h){return h&&h.name===u?d(h):Yo(h)})},finally:function(o){return this.then(function(u){return fe.resolve(o()).then(function(){return u})},function(u){return fe.resolve(o()).then(function(){return Yo(u)})})},timeout:function(o,u){var d=this;return o<1/0?new fe(function(h,y){var T=setTimeout(function(){return y(new xe.Timeout(u))},o);d.then(h,y).finally(clearTimeout.bind(null,T))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&C(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),Ca.env=ap();function ep(o,u,d,h,y){this.onFulfilled=typeof o=="function"?o:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=h,this.psd=y}S(fe,{all:function(){var o=fn.apply(null,arguments).map(Go);return new fe(function(u,d){o.length===0&&u([]);var h=o.length;o.forEach(function(y,T){return fe.resolve(y).then(function(z){o[T]=z,--h||u(o)},d)})})},resolve:function(o){if(o instanceof fe)return o;if(o&&typeof o.then=="function")return new fe(function(d,h){o.then(d,h)});var u=new fe(In,!0,o);return u},reject:Yo,race:function(){var o=fn.apply(null,arguments).map(Go);return new fe(function(u,d){o.map(function(h){return fe.resolve(h).then(u,d)})})},PSD:{get:function(){return Te},set:function(o){return Te=o}},totalEchoes:{get:function(){return Ko}},newPSD:Fa,usePSD:Vr,scheduler:{get:function(){return il},set:function(o){il=o}},rejectionMapper:{get:function(){return _d},set:function(o){_d=o}},follow:function(o,u){return new fe(function(d,h){return Fa(function(y,T){var z=Te;z.unhandleds=[],z.onunhandled=T,z.finalize=Ne(function(){var N=this;Ax(function(){N.unhandleds.length===0?y():T(N.unhandleds[0])})},z.finalize),o()},u,d,h)})}}),ua&&(ua.allSettled&&C(fe,"allSettled",function(){var o=fn.apply(null,arguments).map(Go);return new fe(function(u){o.length===0&&u([]);var d=o.length,h=new Array(d);o.forEach(function(y,T){return fe.resolve(y).then(function(z){return h[T]={status:"fulfilled",value:z}},function(z){return h[T]={status:"rejected",reason:z}}).then(function(){return--d||u(h)})})})}),ua.any&&typeof AggregateError<"u"&&C(fe,"any",function(){var o=fn.apply(null,arguments).map(Go);return new fe(function(u,d){o.length===0&&d(new AggregateError([]));var h=o.length,y=new Array(h);o.forEach(function(T,z){return fe.resolve(T).then(function(N){return u(N)},function(N){y[z]=N,--h||d(new AggregateError(y))})})})}),ua.withResolvers&&(fe.withResolvers=ua.withResolvers));function np(o,u){try{u(function(d){if(o._state===null){if(d===o)throw new TypeError("A promise cannot be resolved with itself.");var h=o._lib&&qi();d&&typeof d.then=="function"?np(o,function(y,T){d instanceof fe?d._then(y,T):d.then(y,T)}):(o._state=!0,o._value=d,tp(o)),h&&Yi()}},Ad.bind(null,o))}catch(d){Ad(o,d)}}function Ad(o,u){if($o.push(u),o._state===null){var d=o._lib&&qi();u=_d(u),o._state=!1,o._value=u,Rx(o),tp(o),d&&Yi()}}function tp(o){var u=o._listeners;o._listeners=[];for(var d=0,h=u.length;d<h;++d)Rd(o,u[d]);var y=o._PSD;--y.ref||y.finalize(),Gr===0&&(++Gr,il(function(){--Gr===0&&Md()},[]))}function Rd(o,u){if(o._state===null){o._listeners.push(u);return}var d=o._state?u.onFulfilled:u.onRejected;if(d===null)return(o._state?u.resolve:u.reject)(o._value);++u.psd.ref,++Gr,il(_x,[d,o,u])}function _x(o,u,d){try{var h,y=u._value;!u._state&&$o.length&&($o=[]),h=ze&&u._consoleTask?u._consoleTask.run(function(){return o(y)}):o(y),!u._state&&$o.indexOf(y)===-1&&Mx(u),d.resolve(h)}catch(T){d.reject(T)}finally{--Gr===0&&Md(),--d.psd.ref||d.psd.finalize()}}function Ox(){Vr(Ca,function(){qi()&&Yi()})}function qi(){var o=Cd;return Cd=!1,Lo=!1,o}function Yi(){var o,u,d;do for(;sl.length>0;)for(o=sl,sl=[],d=o.length,u=0;u<d;++u){var h=o[u];h[0].apply(null,h[1])}while(sl.length>0);Cd=!0,Lo=!0}function Md(){var o=Kr;Kr=[],o.forEach(function(h){h._PSD.onunhandled.call(null,h._value,h)});for(var u=qo.slice(0),d=u.length;d;)u[--d]()}function Ax(o){function u(){o(),qo.splice(qo.indexOf(u),1)}qo.push(u),++Gr,il(function(){--Gr===0&&Md()},[])}function Rx(o){Kr.some(function(u){return u._value===o._value})||Kr.push(o)}function Mx(o){for(var u=Kr.length;u;)if(Kr[--u]._value===o._value){Kr.splice(u,1);return}}function Yo(o){return new fe(In,!1,o)}function mn(o,u){var d=Te;return function(){var h=qi(),y=Te;try{return Ja(d,!0),o.apply(this,arguments)}catch(T){u&&u(T)}finally{Ja(y,!1),h&&Yi()}}}var Bn={awaits:0,echoes:0,id:0},Dx=0,Po=[],Io=0,Ko=0,kx=0;function Fa(o,u,d,h){var y=Te,T=Object.create(y);T.parent=y,T.ref=0,T.global=!1,T.id=++kx,Ca.env,T.env=Nd?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},u&&m(T,u),++y.ref,T.finalize=function(){--this.parent.ref||this.parent.finalize()};var z=Vr(T,o,d,h);return T.ref===0&&T.finalize(),z}function Pi(){return Bn.id||(Bn.id=++Dx),++Bn.awaits,Bn.echoes+=st,Bn.id}function Wa(){return Bn.awaits?(--Bn.awaits===0&&(Bn.id=0),Bn.echoes=Bn.awaits*st,!0):!1}(""+Ho).indexOf("[native code]")===-1&&(Pi=Wa=Ye);function Go(o){return Bn.echoes&&o&&o.constructor===ua?(Pi(),o.then(function(u){return Wa(),u},function(u){return Wa(),wn(u)})):o}function Ux(o){++Ko,(!Bn.echoes||--Bn.echoes===0)&&(Bn.echoes=Bn.awaits=Bn.id=0),Po.push(Te),Ja(o,!0)}function Bx(){var o=Po[Po.length-1];Po.pop(),Ja(o,!1)}function Ja(o,u){var d=Te;if((u?Bn.echoes&&(!Io++||o!==Te):Io&&(!--Io||o!==Te))&&queueMicrotask(u?Ux.bind(null,o):Bx),o!==Te&&(Te=o,d===Ca&&(Ca.env=ap()),Nd)){var h=Ca.env.Promise,y=o.env;(d.global||o.global)&&(Object.defineProperty(l,"Promise",y.PromiseProp),h.all=y.all,h.race=y.race,h.resolve=y.resolve,h.reject=y.reject,y.allSettled&&(h.allSettled=y.allSettled),y.any&&(h.any=y.any))}}function ap(){var o=l.Promise;return Nd?{Promise:o,PromiseProp:Object.getOwnPropertyDescriptor(l,"Promise"),all:o.all,race:o.race,allSettled:o.allSettled,any:o.any,resolve:o.resolve,reject:o.reject}:{}}function Vr(o,u,d,h,y){var T=Te;try{return Ja(o,!0),u(d,h,y)}finally{Ja(T,!1)}}function rp(o,u,d,h){return typeof o!="function"?o:function(){var y=Te;d&&Pi(),Ja(u,!0);try{return o.apply(this,arguments)}finally{Ja(y,!1),h&&queueMicrotask(Wa)}}}function Dd(o){Promise===ua&&Bn.echoes===0?Io===0?o():enqueueNativeMicroTask(o):setTimeout(o,0)}var wn=fe.reject;function kd(o,u,d,h){if(!o.idbdb||!o._state.openComplete&&!Te.letThrough&&!o._vip){if(o._state.openComplete)return wn(new xe.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen)return wn(new xe.DatabaseClosed);o.open().catch(Ye)}return o._state.dbReadyPromise.then(function(){return kd(o,u,d,h)})}else{var y=o._createTransaction(u,d,o._dbSchema);try{y.create(),o._state.PR1398_maxLoop=3}catch(T){return T.name===hn.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return kd(o,u,d,h)})):wn(T)}return y._promise(u,function(T,z){return Fa(function(){return Te.trans=y,h(T,z,y)})}).then(function(T){if(u==="readwrite")try{y.idbtrans.commit()}catch{}return u==="readonly"?T:y._completion.then(function(){return T})})}}var ip="4.4.7",Qr="￿",Ud=-1/0,_a="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",sp="String expected.",lp=1e3,Vo="__dbnames",Bd="readonly",Hd="readwrite";function Zr(o,u){return o?u?function(){return o.apply(this,arguments)&&u.apply(this,arguments)}:o:u}var op={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Qo(o){return typeof o=="string"&&!/\./.test(o)?function(u){return u[o]===void 0&&o in u&&(u=de(u),delete u[o]),u}:function(u){return u}}function up(){throw xe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pe(o,u){try{var d=cp(o),h=cp(u);if(d!==h)return d==="Array"?1:h==="Array"?-1:d==="binary"?1:h==="binary"?-1:d==="string"?1:h==="string"?-1:d==="Date"?1:h!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return o>u?1:o<u?-1:0;case"binary":return Lx(dp(o),dp(u));case"Array":return Hx(o,u)}}catch{}return NaN}function Hx(o,u){for(var d=o.length,h=u.length,y=d<h?d:h,T=0;T<y;++T){var z=Pe(o[T],u[T]);if(z!==0)return z}return d===h?0:d<h?-1:1}function Lx(o,u){for(var d=o.length,h=u.length,y=d<h?d:h,T=0;T<y;++T)if(o[T]!==u[T])return o[T]<u[T]?-1:1;return d===h?0:d<h?-1:1}function cp(o){var u=typeof o;if(u!=="object")return u;if(ArrayBuffer.isView(o))return"binary";var d=be(o);return d==="ArrayBuffer"?"binary":d}function dp(o){return o instanceof Uint8Array?o:ArrayBuffer.isView(o)?new Uint8Array(o.buffer,o.byteOffset,o.byteLength):new Uint8Array(o)}function Zo(o,u,d){var h=o.schema.yProps;return h?(u&&d.numFailures>0&&(u=u.filter(function(y,T){return!d.failures[T]})),Promise.all(h.map(function(y){var T=y.updatesTable;return u?o.db.table(T).where("k").anyOf(u).delete():o.db.table(T).clear()})).then(function(){return d})):d}var ll=function(){function o(u){this["@@propmod"]=u}return o.prototype.execute=function(u){var d,h=this["@@propmod"];if(h.add!==void 0){var y=h.add;if(f(y))return i(i([],f(u)?u:[],!0),y).sort();if(typeof y=="number")return(Number(u)||0)+y;if(typeof y=="bigint")try{return BigInt(u)+y}catch{return BigInt(0)+y}throw new TypeError("Invalid term ".concat(y))}if(h.remove!==void 0){var T=h.remove;if(f(T))return f(u)?u.filter(function(N){return!T.includes(N)}).sort():[];if(typeof T=="number")return Number(u)-T;if(typeof T=="bigint")try{return BigInt(u)-T}catch{return BigInt(0)-T}throw new TypeError("Invalid subtrahend ".concat(T))}var z=(d=h.replacePrefix)===null||d===void 0?void 0:d[0];return z&&typeof u=="string"&&u.startsWith(z)?h.replacePrefix[1]+u.substring(z.length):u},o}();function fp(o,u){for(var d=c(u),h=d.length,y=!1,T=0;T<h;++T){var z=d[T],N=u[z],_=me(o,z);N instanceof ll?(ce(o,z,N.execute(_)),y=!0):_!==N&&(ce(o,z,N),y=!0)}return y}var hp=function(){function o(){}return o.prototype._trans=function(u,d,h){var y=this._tx||Te.trans,T=this.name,z=ze&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function N(D,B,L){if(!L.schema[T])throw new xe.NotFound("Table "+T+" not part of transaction");return d(L.idbtrans,L)}var _=qi();try{var A=y&&y.db._novip===this.db._novip?y===Te.trans?y._promise(u,N,h):Fa(function(){return y._promise(u,N,h)},{trans:y,transless:Te.transless||Te}):kd(this.db,u,[this.name],N);return z&&(A._consoleTask=z,A=A.catch(function(D){return console.trace(D),wn(D)})),A}finally{_&&Yi()}},o.prototype.get=function(u,d){var h=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?wn(new xe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(y){return h.core.get({trans:y,key:u}).then(function(T){return h.hook.reading.fire(T)})}).then(d)},o.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(f(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=c(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var h=this.schema.indexes.concat(this.schema.primKey).filter(function(D){if(D.compound&&d.every(function(L){return D.keyPath.indexOf(L)>=0})){for(var B=0;B<d.length;++B)if(d.indexOf(D.keyPath[B])===-1)return!1;return!0}return!1}).sort(function(D,B){return D.keyPath.length-B.keyPath.length})[0];if(h&&this.db._maxKey!==Qr){var y=h.keyPath.slice(0,d.length);return this.where(y).equals(y.map(function(D){return u[D]}))}!h&&ze&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var T=this.schema.idxByName;function z(D,B){return Pe(D,B)===0}var N=d.reduce(function(D,B){var L=D[0],Z=D[1],k=T[B],U=u[B];return[L||k,L||!k?Zr(Z,k&&k.multi?function(Y){var $=me(Y,B);return f($)&&$.some(function(J){return z(U,J)})}:function(Y){return z(U,me(Y,B))}):Z]},[null,null]),_=N[0],A=N[1];return _?this.where(_.name).equals(u[_.keyPath]).filter(A):h?this.filter(A):this.where(d).equals("")},o.prototype.filter=function(u){return this.toCollection().and(u)},o.prototype.count=function(u){return this.toCollection().count(u)},o.prototype.offset=function(u){return this.toCollection().offset(u)},o.prototype.limit=function(u){return this.toCollection().limit(u)},o.prototype.each=function(u){return this.toCollection().each(u)},o.prototype.toArray=function(u){return this.toCollection().toArray(u)},o.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},o.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,f(u)?"[".concat(u.join("+"),"]"):u))},o.prototype.reverse=function(){return this.toCollection().reverse()},o.prototype.mapToClass=function(u){var d=this,h=d.db,y=d.name;this.schema.mappedClass=u,u.prototype instanceof up&&(u=function(_){a(A,_);function A(){return _!==null&&_.apply(this,arguments)||this}return Object.defineProperty(A.prototype,"db",{get:function(){return h},enumerable:!1,configurable:!0}),A.prototype.table=function(){return y},A}(u));for(var T=new Set,z=u.prototype;z;z=g(z))Object.getOwnPropertyNames(z).forEach(function(_){return T.add(_)});var N=function(_){if(!_)return _;var A=Object.create(u.prototype);for(var D in _)if(!T.has(D))try{A[D]=_[D]}catch{}return A};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=N,this.hook("reading",N),u},o.prototype.defineClass=function(){function u(d){m(this,d)}return this.mapToClass(u)},o.prototype.add=function(u,d){var h=this,y=this.schema.primKey,T=y.auto,z=y.keyPath,N=u;return z&&T&&(N=Qo(z)(u)),this._trans("readwrite",function(_){return h.core.mutate({trans:_,type:"add",keys:d!=null?[d]:null,values:[N]})}).then(function(_){return _.numFailures?fe.reject(_.failures[0]):_.lastResult}).then(function(_){if(z)try{ce(u,z,_)}catch{}return _})},o.prototype.upsert=function(u,d){var h=this,y=this.schema.primKey.keyPath;return this._trans("readwrite",function(T){return h.core.get({trans:T,key:u}).then(function(z){var N=z??{};return fp(N,d),y&&ce(N,y,u),h.core.mutate({trans:T,type:"put",values:[N],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(_){return _.numFailures?fe.reject(_.failures[0]):!!z})})})},o.prototype.update=function(u,d){if(typeof u=="object"&&!f(u)){var h=me(u,this.schema.primKey.keyPath);return h===void 0?wn(new xe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(h).modify(d)}else return this.where(":id").equals(u).modify(d)},o.prototype.put=function(u,d){var h=this,y=this.schema.primKey,T=y.auto,z=y.keyPath,N=u;return z&&T&&(N=Qo(z)(u)),this._trans("readwrite",function(_){return h.core.mutate({trans:_,type:"put",values:[N],keys:d!=null?[d]:null})}).then(function(_){return _.numFailures?fe.reject(_.failures[0]):_.lastResult}).then(function(_){if(z)try{ce(u,z,_)}catch{}return _})},o.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(h){return d.core.mutate({trans:h,type:"delete",keys:[u]}).then(function(y){return Zo(d,[u],y)}).then(function(y){return y.numFailures?fe.reject(y.failures[0]):void 0})})},o.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:op}).then(function(h){return Zo(u,null,h)})}).then(function(d){return d.numFailures?fe.reject(d.failures[0]):void 0})},o.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(h){return d.core.getMany({keys:u,trans:h}).then(function(y){return y.map(function(T){return d.hook.reading.fire(T)})})})},o.prototype.bulkAdd=function(u,d,h){var y=this,T=Array.isArray(d)?d:void 0;h=h||(T?void 0:d);var z=h?h.allKeys:void 0;return this._trans("readwrite",function(N){var _=y.schema.primKey,A=_.auto,D=_.keyPath;if(D&&T)throw new xe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var B=u.length,L=D&&A?u.map(Qo(D)):u;return y.core.mutate({trans:N,type:"add",keys:T,values:L,wantResults:z}).then(function(Z){var k=Z.numFailures,U=Z.results,Y=Z.lastResult,$=Z.failures,J=z?U:Y;if(k===0)return J;throw new De("".concat(y.name,".bulkAdd(): ").concat(k," of ").concat(B," operations failed"),$)})})},o.prototype.bulkPut=function(u,d,h){var y=this,T=Array.isArray(d)?d:void 0;h=h||(T?void 0:d);var z=h?h.allKeys:void 0;return this._trans("readwrite",function(N){var _=y.schema.primKey,A=_.auto,D=_.keyPath;if(D&&T)throw new xe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var B=u.length,L=D&&A?u.map(Qo(D)):u;return y.core.mutate({trans:N,type:"put",keys:T,values:L,wantResults:z}).then(function(Z){var k=Z.numFailures,U=Z.results,Y=Z.lastResult,$=Z.failures,J=z?U:Y;if(k===0)return J;throw new De("".concat(y.name,".bulkPut(): ").concat(k," of ").concat(B," operations failed"),$)})})},o.prototype.bulkUpdate=function(u){var d=this,h=u.map(function(z){return z.key}),y=u.map(function(z){return z.changes}),T=[];return this._trans("readwrite",function(z){var N=d.core;return N.getMany({trans:z,keys:h,cache:"clone"}).then(function(_){var A=N.schema.primaryKey,D=A.outbound,B=A.extractKey,L=[],Z=[];u.forEach(function(U,Y){var $=U.key,J=U.changes,X=_[Y];if(X){for(var I=0,Q=Object.keys(J);I<Q.length;I++){var ue=Q[I];ce(X,ue,J[ue])}if(!D&&Pe(B(X),$)!==0)throw new xe.Constraint("Cannot update primary key in bulkUpdate()");T.push(Y),L.push($),Z.push(X)}});var k=L.length;return N.mutate({trans:z,type:"put",keys:L,values:Z,updates:{keys:h,changeSpecs:y}}).then(function(U){var Y=U.numFailures,$=U.failures;if(Y===0)return k;for(var J=0,X=Object.keys($);J<X.length;J++){var I=X[J],Q=T[Number(I)];if(Q!=null){var ue=$[I];delete $[I],$[Q]=ue}}throw new De("".concat(d.name,".bulkUpdate(): ").concat(Y," of ").concat(k," operations failed"),$)})})})},o.prototype.bulkDelete=function(u){var d=this,h=u.length;return this._trans("readwrite",function(y){return d.core.mutate({trans:y,type:"delete",keys:u}).then(function(T){return Zo(d,u,T)})}).then(function(y){var T=y.numFailures,z=y.lastResult,N=y.failures;if(T===0)return z;throw new De("".concat(d.name,".bulkDelete(): ").concat(T," of ").concat(h," operations failed"),N)})},o}();function ol(o){var u={},d=function(N,_){if(_){for(var A=arguments.length,D=new Array(A-1);--A;)D[A-1]=arguments[A];return u[N].subscribe.apply(null,D),o}else if(typeof N=="string")return u[N]};d.addEventType=T;for(var h=1,y=arguments.length;h<y;++h)T(arguments[h]);return d;function T(N,_,A){if(typeof N=="object")return z(N);_||(_=P),A||(A=Ye);var D={subscribers:[],fire:A,subscribe:function(B){D.subscribers.indexOf(B)===-1&&(D.subscribers.push(B),D.fire=_(D.fire,B))},unsubscribe:function(B){D.subscribers=D.subscribers.filter(function(L){return L!==B}),D.fire=D.subscribers.reduce(_,A)}};return u[N]=d[N]=D,D}function z(N){c(N).forEach(function(_){var A=N[_];if(f(A))T(_,N[_][0],N[_][1]);else if(A==="asap")var D=T(_,Lt,function(){for(var L=arguments.length,Z=new Array(L);L--;)Z[L]=arguments[L];D.subscribers.forEach(function(k){F(function(){k.apply(null,Z)})})});else throw new xe.InvalidArgument("Invalid event config")})}}function ul(o,u){return M(u).from({prototype:o}),u}function $x(o){return ul(hp.prototype,function(d,h,y){this.db=o,this._tx=y,this.name=d,this.schema=h,this.hook=o._allTables[d]?o._allTables[d].hook:ol(null,{creating:[Pn,Ye],reading:[ve,Lt],updating:[Jt,Ye],deleting:[On,Ye]})})}function Ii(o,u){return!(o.filter||o.algorithm||o.or)&&(u?o.justLimit:!o.replayFilter)}function Ld(o,u){o.filter=Zr(o.filter,u)}function $d(o,u,d){var h=o.replayFilter;o.replayFilter=h?function(){return Zr(h(),u())}:u,o.justLimit=d&&!h}function qx(o,u){o.isMatch=Zr(o.isMatch,u)}function Xo(o,u){if(o.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(o.index);if(!d)throw new xe.Schema("KeyPath "+o.index+" on object store "+u.name+" is not indexed");return d}function mp(o,u,d){var h=Xo(o,u.schema);return u.openCursor({trans:d,values:!o.keysOnly,reverse:o.dir==="prev",unique:!!o.unique,query:{index:h,range:o.range}})}function Fo(o,u,d,h){var y=o.replayFilter?Zr(o.filter,o.replayFilter()):o.filter;if(o.or){var T={},z=function(N,_,A){if(!y||y(_,A,function(L){return _.stop(L)},function(L){return _.fail(L)})){var D=_.primaryKey,B=""+D;B==="[object ArrayBuffer]"&&(B=""+new Uint8Array(D)),v(T,B)||(T[B]=!0,u(N,_,A))}};return Promise.all([o.or._iterate(z,d),pp(mp(o,h,d),o.algorithm,z,!o.keysOnly&&o.valueMapper)])}else return pp(mp(o,h,d),Zr(o.algorithm,y),u,!o.keysOnly&&o.valueMapper)}function pp(o,u,d,h){var y=h?function(z,N,_){return d(h(z),N,_)}:d,T=mn(y);return o.then(function(z){if(z)return z.start(function(){var N=function(){return z.continue()};(!u||u(z,function(_){return N=_},function(_){z.stop(_),N=Ye},function(_){z.fail(_),N=Ye}))&&T(z.value,z,function(_){return N=_}),N()})})}var Yx=function(){function o(){}return o.prototype._read=function(u,d){var h=this._ctx;return h.error?h.table._trans(null,wn.bind(null,h.error)):h.table._trans("readonly",u).then(d)},o.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,wn.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},o.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=Zr(d.algorithm,u)},o.prototype._iterate=function(u,d){return Fo(this._ctx,u,d,this._ctx.table.core)},o.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),h=Object.create(this._ctx);return u&&m(h,u),d._ctx=h,d},o.prototype.raw=function(){return this._ctx.valueMapper=null,this},o.prototype.each=function(u){var d=this._ctx;return this._read(function(h){return Fo(d,u,h,d.table.core)})},o.prototype.count=function(u){var d=this;return this._read(function(h){var y=d._ctx,T=y.table.core;if(Ii(y,!0))return T.count({trans:h,query:{index:Xo(y,T.schema),range:y.range}}).then(function(N){return Math.min(N,y.limit)});var z=0;return Fo(y,function(){return++z,!1},h,T).then(function(){return z})}).then(u)},o.prototype.sortBy=function(u,d){var h=u.split(".").reverse(),y=h[0],T=h.length-1;function z(A,D){return D?z(A[h[D]],D-1):A[y]}var N=this._ctx.dir==="next"?1:-1;function _(A,D){var B=z(A,T),L=z(D,T);return Pe(B,L)*N}return this.toArray(function(A){return A.slice().sort(_)}).then(d)},o.prototype.toArray=function(u){var d=this;return this._read(function(h){var y=d._ctx;if(Ii(y,!0)&&y.limit>0){var T=y.valueMapper,z=Xo(y,y.table.core.schema);return y.table.core.query({trans:h,limit:y.limit,values:!0,direction:y.dir==="prev"?"prev":void 0,query:{index:z,range:y.range}}).then(function(_){var A=_.result;return T?A.map(T):A})}else{var N=[];return Fo(y,function(_){return N.push(_)},h,y.table.core).then(function(){return N})}},u)},o.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,Ii(d)?$d(d,function(){var h=u;return function(y,T){return h===0?!0:h===1?(--h,!1):(T(function(){y.advance(h),h=0}),!1)}}):$d(d,function(){var h=u;return function(){return--h<0}}),this)},o.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),$d(this._ctx,function(){var d=u;return function(h,y,T){return--d<=0&&y(T),d>=0}},!0),this},o.prototype.until=function(u,d){return Ld(this._ctx,function(h,y,T){return u(h.value)?(y(T),d):!0}),this},o.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},o.prototype.last=function(u){return this.reverse().first(u)},o.prototype.filter=function(u){return Ld(this._ctx,function(d){return u(d.value)}),qx(this._ctx,u),this},o.prototype.and=function(u){return this.filter(u)},o.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},o.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},o.prototype.desc=function(){return this.reverse()},o.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,y){u(y.key,y)})},o.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},o.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,y){u(y.primaryKey,y)})},o.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var h=[];return this.each(function(y,T){h.push(T.key)}).then(function(){return h}).then(u)},o.prototype.primaryKeys=function(u){var d=this._ctx;if(Ii(d,!0)&&d.limit>0)return this._read(function(y){var T=Xo(d,d.table.core.schema);return d.table.core.query({trans:y,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:T,range:d.range}})}).then(function(y){var T=y.result;return T}).then(u);d.keysOnly=!d.isMatch;var h=[];return this.each(function(y,T){h.push(T.primaryKey)}).then(function(){return h}).then(u)},o.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},o.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},o.prototype.lastKey=function(u){return this.reverse().firstKey(u)},o.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var h={};return Ld(this._ctx,function(y){var T=y.primaryKey.toString(),z=v(h,T);return h[T]=!0,!z}),this},o.prototype.modify=function(u){var d=this,h=this._ctx;return this._write(function(y){var T;typeof u=="function"?T=u:T=function($){return fp($,u)};var z=h.table.core,N=z.schema.primaryKey,_=N.outbound,A=N.extractKey,D=200,B=d.db._options.modifyChunkSize;B&&(typeof B=="object"?D=B[z.name]||B["*"]||200:D=B);var L=[],Z=0,k=[],U=function($,J){var X=J.failures,I=J.numFailures;Z+=$-I;for(var Q=0,ue=c(X);Q<ue.length;Q++){var le=ue[Q];L.push(X[le])}},Y=u===vp;return d.clone().primaryKeys().then(function($){var J=Ii(h)&&h.limit===1/0&&(typeof u!="function"||Y)&&{index:h.index,range:h.range},X=function(I){var Q=Math.min(D,$.length-I),ue=$.slice(I,I+Q);return(Y?Promise.resolve([]):z.getMany({trans:y,keys:ue,cache:"immutable"})).then(function(le){var oe=[],Se=[],Le=_?[]:null,Ee=Y?ue:[];if(!Y)for(var we=0;we<Q;++we){var Ce=le[we],Oe={value:de(Ce),primKey:$[I+we]};T.call(Oe,Oe.value,Oe)!==!1&&(Oe.value==null?Ee.push($[I+we]):!_&&Pe(A(Ce),A(Oe.value))!==0?(Ee.push($[I+we]),oe.push(Oe.value)):(Se.push(Oe.value),_&&Le.push($[I+we])))}return Promise.resolve(oe.length>0&&z.mutate({trans:y,type:"add",values:oe}).then(function(ln){for(var je in ln.failures)Ee.splice(parseInt(je),1);U(oe.length,ln)})).then(function(){return(Se.length>0||J&&typeof u=="object")&&z.mutate({trans:y,type:"put",keys:Le,values:Se,criteria:J,changeSpec:typeof u!="function"&&u,isAdditionalChunk:I>0}).then(function(ln){return U(Se.length,ln)})}).then(function(){return(Ee.length>0||J&&Y)&&z.mutate({trans:y,type:"delete",keys:Ee,criteria:J,isAdditionalChunk:I>0}).then(function(ln){return Zo(h.table,Ee,ln)}).then(function(ln){return U(Ee.length,ln)})}).then(function(){return $.length>I+Q&&X(I+D)})})};return X(0).then(function(){if(L.length>0)throw new ne("Error modifying one or more objects",L,Z,k);return $.length})})})},o.prototype.delete=function(){var u=this._ctx,d=u.range;return Ii(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(h){var y=u.table.core.schema.primaryKey,T=d;return u.table.core.count({trans:h,query:{index:y,range:T}}).then(function(z){return u.table.core.mutate({trans:h,type:"deleteRange",range:T}).then(function(N){var _=N.failures,A=N.numFailures;if(A)throw new ne("Could not delete some values",Object.keys(_).map(function(D){return _[D]}),z-A);return z-A})})}):this.modify(vp)},o}(),vp=function(o,u){return u.value=null};function Px(o){return ul(Yx.prototype,function(d,h){this.db=o;var y=op,T=null;if(h)try{y=h()}catch(A){T=A}var z=d._ctx,N=z.table,_=N.hook.reading.fire;this._ctx={table:N,index:z.index,isPrimKey:!z.index||N.schema.primKey.keyPath&&z.index===N.schema.primKey.name,range:y,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:T,or:z.or,valueMapper:_!==Lt?_:null}})}function Ix(o,u){return o<u?-1:o===u?0:1}function Kx(o,u){return o>u?-1:o===u?0:1}function jt(o,u,d){var h=o instanceof gp?new o.Collection(o):o;return h._ctx.error=d?new d(u):new TypeError(u),h}function Ki(o){var u=new o.Collection(o,function(){return yp("")});return u._addAlgorithm(function(){return!1}),u}function Gx(o){return o==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function Vx(o){return o==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function Qx(o,u,d,h,y,T){for(var z=Math.min(o.length,h.length),N=-1,_=0;_<z;++_){var A=u[_];if(A!==h[_])return y(o[_],d[_])<0?o.substr(0,_)+d[_]+d.substr(_+1):y(o[_],h[_])<0?o.substr(0,_)+h[_]+d.substr(_+1):N>=0?o.substr(0,N)+u[N]+d.substr(N+1):null;y(o[_],A)<0&&(N=_)}return z<h.length&&T==="next"?o+d.substr(o.length):z<o.length&&T==="prev"?o.substr(0,d.length):N<0?null:o.substr(0,N)+h[N]+d.substr(N+1)}function Wo(o,u,d,h){var y,T,z,N,_,A,D,B=d.length;if(!d.every(function(U){return typeof U=="string"}))return jt(o,sp);function L(U){y=Gx(U),T=Vx(U),z=U==="next"?Ix:Kx;var Y=d.map(function($){return{lower:T($),upper:y($)}}).sort(function($,J){return z($.lower,J.lower)});N=Y.map(function($){return $.upper}),_=Y.map(function($){return $.lower}),A=U,D=U==="next"?"":h}L("next");var Z=new o.Collection(o,function(){return er(N[0],_[B-1]+h)});Z._ondirectionchange=function(U){L(U)};var k=0;return Z._addAlgorithm(function(U,Y,$){var J=U.key;if(typeof J!="string")return!1;var X=T(J);if(u(X,_,k))return!0;for(var I=null,Q=k;Q<B;++Q){var ue=Qx(J,X,N[Q],_[Q],z,A);ue===null&&I===null?k=Q+1:(I===null||z(I,ue)>0)&&(I=ue)}return Y(I!==null?function(){U.continue(I+D)}:$),!1}),Z}function er(o,u,d,h){return{type:2,lower:o,upper:u,lowerOpen:d,upperOpen:h}}function yp(o){return{type:1,lower:o,upper:o}}var gp=function(){function o(){}return Object.defineProperty(o.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),o.prototype.between=function(u,d,h,y){h=h!==!1,y=y===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(h||y)&&!(h&&y)?Ki(this):new this.Collection(this,function(){return er(u,d,!h,!y)})}catch{return jt(this,_a)}},o.prototype.equals=function(u){return u==null?jt(this,_a):new this.Collection(this,function(){return yp(u)})},o.prototype.above=function(u){return u==null?jt(this,_a):new this.Collection(this,function(){return er(u,void 0,!0)})},o.prototype.aboveOrEqual=function(u){return u==null?jt(this,_a):new this.Collection(this,function(){return er(u,void 0,!1)})},o.prototype.below=function(u){return u==null?jt(this,_a):new this.Collection(this,function(){return er(void 0,u,!1,!0)})},o.prototype.belowOrEqual=function(u){return u==null?jt(this,_a):new this.Collection(this,function(){return er(void 0,u)})},o.prototype.startsWith=function(u){return typeof u!="string"?jt(this,sp):this.between(u,u+Qr,!0,!0)},o.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):Wo(this,function(d,h){return d.indexOf(h[0])===0},[u],Qr)},o.prototype.equalsIgnoreCase=function(u){return Wo(this,function(d,h){return d===h[0]},[u],"")},o.prototype.anyOfIgnoreCase=function(){var u=fn.apply(Yn,arguments);return u.length===0?Ki(this):Wo(this,function(d,h){return h.indexOf(d)!==-1},u,"")},o.prototype.startsWithAnyOfIgnoreCase=function(){var u=fn.apply(Yn,arguments);return u.length===0?Ki(this):Wo(this,function(d,h){return h.some(function(y){return d.indexOf(y)===0})},u,Qr)},o.prototype.anyOf=function(){var u=this,d=fn.apply(Yn,arguments),h=this._cmp;try{d.sort(h)}catch{return jt(this,_a)}if(d.length===0)return Ki(this);var y=new this.Collection(this,function(){return er(d[0],d[d.length-1])});y._ondirectionchange=function(z){h=z==="next"?u._ascending:u._descending,d.sort(h)};var T=0;return y._addAlgorithm(function(z,N,_){for(var A=z.key;h(A,d[T])>0;)if(++T,T===d.length)return N(_),!1;return h(A,d[T])===0?!0:(N(function(){z.continue(d[T])}),!1)}),y},o.prototype.notEqual=function(u){return this.inAnyRange([[Ud,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},o.prototype.noneOf=function(){var u=fn.apply(Yn,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return jt(this,_a)}var d=u.reduce(function(h,y){return h?h.concat([[h[h.length-1][1],y]]):[[Ud,y]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},o.prototype.inAnyRange=function(u,d){var h=this,y=this._cmp,T=this._ascending,z=this._descending,N=this._min,_=this._max;if(u.length===0)return Ki(this);if(!u.every(function(Q){return Q[0]!==void 0&&Q[1]!==void 0&&T(Q[0],Q[1])<=0}))return jt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",xe.InvalidArgument);var A=!d||d.includeLowers!==!1,D=d&&d.includeUppers===!0;function B(Q,ue){for(var le=0,oe=Q.length;le<oe;++le){var Se=Q[le];if(y(ue[0],Se[1])<0&&y(ue[1],Se[0])>0){Se[0]=N(Se[0],ue[0]),Se[1]=_(Se[1],ue[1]);break}}return le===oe&&Q.push(ue),Q}var L=T;function Z(Q,ue){return L(Q[0],ue[0])}var k;try{k=u.reduce(B,[]),k.sort(Z)}catch{return jt(this,_a)}var U=0,Y=D?function(Q){return T(Q,k[U][1])>0}:function(Q){return T(Q,k[U][1])>=0},$=A?function(Q){return z(Q,k[U][0])>0}:function(Q){return z(Q,k[U][0])>=0};function J(Q){return!Y(Q)&&!$(Q)}var X=Y,I=new this.Collection(this,function(){return er(k[0][0],k[k.length-1][1],!A,!D)});return I._ondirectionchange=function(Q){Q==="next"?(X=Y,L=T):(X=$,L=z),k.sort(Z)},I._addAlgorithm(function(Q,ue,le){for(var oe=Q.key;X(oe);)if(++U,U===k.length)return ue(le),!1;return J(oe)?!0:(h._cmp(oe,k[U][1])===0||h._cmp(oe,k[U][0])===0||ue(function(){L===T?Q.continue(k[U][0]):Q.continue(k[U][1])}),!1)}),I},o.prototype.startsWithAnyOf=function(){var u=fn.apply(Yn,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?Ki(this):this.inAnyRange(u.map(function(d){return[d,d+Qr]})):jt(this,"startsWithAnyOf() only works with strings")},o}();function Zx(o){return ul(gp.prototype,function(d,h,y){if(this.db=o,this._ctx={table:d,index:h===":id"?null:h,or:y},this._cmp=this._ascending=Pe,this._descending=function(T,z){return Pe(z,T)},this._max=function(T,z){return Pe(T,z)>0?T:z},this._min=function(T,z){return Pe(T,z)<0?T:z},this._IDBKeyRange=o._deps.IDBKeyRange,!this._IDBKeyRange)throw new xe.MissingAPI})}function ea(o){return mn(function(u){return cl(u),o(u.target.error),!1})}function cl(o){o.stopPropagation&&o.stopPropagation(),o.preventDefault&&o.preventDefault()}var Jo="storagemutated",qd="x-storagemutated-1",nr=ol(null,Jo),Xx=function(){function o(){}return o.prototype._lock=function(){return G(!Te.global),++this._reculock,this._reculock===1&&!Te.global&&(Te.lockOwnerFor=this),this},o.prototype._unlock=function(){if(G(!Te.global),--this._reculock===0)for(Te.global||(Te.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Vr(u[1],u[0])}catch{}}return this},o.prototype._locked=function(){return this._reculock&&Te.lockOwnerFor!==this},o.prototype.create=function(u){var d=this;if(!this.mode)return this;var h=this.db.idbdb,y=this.db._state.dbOpenError;if(G(!this.idbtrans),!u&&!h)switch(y&&y.name){case"DatabaseClosedError":throw new xe.DatabaseClosed(y);case"MissingAPIError":throw new xe.MissingAPI(y.message,y);default:throw new xe.OpenFailed(y)}if(!this.active)throw new xe.TransactionInactive;return G(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):h.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=mn(function(T){cl(T),d._reject(u.error)}),u.onabort=mn(function(T){cl(T),d.active&&d._reject(new xe.Abort(u.error)),d.active=!1,d.on("abort").fire(T)}),u.oncomplete=mn(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&nr.storagemutated.fire(u.mutatedParts)}),this},o.prototype._promise=function(u,d,h){var y=this;if(u==="readwrite"&&this.mode!=="readwrite")return wn(new xe.ReadOnly("Transaction is readonly"));if(!this.active)return wn(new xe.TransactionInactive);if(this._locked())return new fe(function(z,N){y._blockedFuncs.push([function(){y._promise(u,d,h).then(z,N)},Te])});if(h)return Fa(function(){var z=new fe(function(N,_){y._lock();var A=d(N,_,y);A&&A.then&&A.then(N,_)});return z.finally(function(){return y._unlock()}),z._lib=!0,z});var T=new fe(function(z,N){var _=d(z,N,y);_&&_.then&&_.then(z,N)});return T._lib=!0,T},o.prototype._root=function(){return this.parent?this.parent._root():this},o.prototype.waitFor=function(u){var d=this._root(),h=fe.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return h});else{d._waitingFor=h,d._waitingQueue=[];var y=d.idbtrans.objectStore(d.storeNames[0]);(function z(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(y.get(-1/0).onsuccess=z)})()}var T=d._waitingFor;return new fe(function(z,N){h.then(function(_){return d._waitingQueue.push(mn(z.bind(null,_)))},function(_){return d._waitingQueue.push(mn(N.bind(null,_)))}).finally(function(){d._waitingFor===T&&(d._waitingFor=null)})})},o.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new xe.Abort))},o.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(v(d,u))return d[u];var h=this.schema[u];if(!h)throw new xe.NotFound("Table "+u+" not part of transaction");var y=new this.db.Table(u,h,this);return y.core=this.db.core.table(u),d[u]=y,y},o}();function Fx(o){return ul(Xx.prototype,function(d,h,y,T,z){var N=this;d!=="readonly"&&h.forEach(function(_){var A,D=(A=y[_])===null||A===void 0?void 0:A.yProps;D&&(h=h.concat(D.map(function(B){return B.updatesTable})))}),this.db=o,this.mode=d,this.storeNames=h,this.schema=y,this.chromeTransactionDurability=T,this.idbtrans=null,this.on=ol(this,"complete","error","abort"),this.parent=z||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(_,A){N._resolve=_,N._reject=A}),this._completion.then(function(){N.active=!1,N.on.complete.fire()},function(_){var A=N.active;return N.active=!1,N.on.error.fire(_),N.parent?N.parent._reject(_):A&&N.idbtrans&&N.idbtrans.abort(),wn(_)})})}function Yd(o,u,d,h,y,T,z,N){return{name:o,keyPath:u,unique:d,multi:h,auto:y,compound:T,src:(d&&!z?"&":"")+(h?"*":"")+(y?"++":"")+bp(u),type:N}}function bp(o){return typeof o=="string"?o:o?"["+[].join.call(o,"+")+"]":""}function Pd(o,u,d){return{name:o,primKey:u,indexes:d,mappedClass:null,idxByName:ee(d,function(h){return[h.name,h]})}}function Wx(o){return o.length===1?o[0]:o}var dl=function(o){try{return o.only([[]]),dl=function(){return[[]]},[[]]}catch{return dl=function(){return Qr},Qr}};function Id(o){return o==null?function(){}:typeof o=="string"?Jx(o):function(u){return me(u,o)}}function Jx(o){var u=o.split(".");return u.length===1?function(d){return d[o]}:function(d){return me(d,o)}}function xp(o){return[].slice.call(o)}var eS=0;function fl(o){return o==null?":id":typeof o=="string"?o:"[".concat(o.join("+"),"]")}function nS(o,u,d){function h(L,Z){var k=xp(L.objectStoreNames),U=k.length>0?Z.objectStore(k[0]):{};return{schema:{name:L.name,tables:k.map(function(Y){return Z.objectStore(Y)}).map(function(Y){var $=Y.keyPath,J=Y.autoIncrement,X=f($),I=$==null,Q={},ue={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:I,compound:X,keyPath:$,autoIncrement:J,unique:!0,extractKey:Id($)},indexes:xp(Y.indexNames).map(function(le){return Y.index(le)}).map(function(le){var oe=le.name,Se=le.unique,Le=le.multiEntry,Ee=le.keyPath,we=f(Ee),Ce={name:oe,compound:we,keyPath:Ee,unique:Se,multiEntry:Le,extractKey:Id(Ee)};return Q[fl(Ee)]=Ce,Ce}),getIndexByKeyPath:function(le){return Q[fl(le)]}};return Q[":id"]=ue.primaryKey,$!=null&&(Q[fl($)]=ue.primaryKey),ue})},hasGetAll:k.length>0&&"getAll"in U&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in U}}function y(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Z=L.lower,k=L.upper,U=L.lowerOpen,Y=L.upperOpen,$=Z===void 0?k===void 0?null:u.upperBound(k,!!Y):k===void 0?u.lowerBound(Z,!!U):u.bound(Z,k,!!U,!!Y);return $}function T(L){var Z=L.name;function k($){var J=$.trans,X=$.type,I=$.keys,Q=$.values,ue=$.range;return new Promise(function(le,oe){le=mn(le);var Se=J.objectStore(Z),Le=Se.keyPath==null,Ee=X==="put"||X==="add";if(!Ee&&X!=="delete"&&X!=="deleteRange")throw new Error("Invalid operation type: "+X);var we=(I||Q||{length:1}).length;if(I&&Q&&I.length!==Q.length)throw new Error("Given keys array must have same length as given values array.");if(we===0)return le({numFailures:0,failures:{},results:[],lastResult:void 0});var Ce,Oe=[],ln=[],je=0,Rn=function(Kn){++je,cl(Kn)};if(X==="deleteRange"){if(ue.type===4)return le({numFailures:je,failures:ln,results:[],lastResult:void 0});ue.type===3?Oe.push(Ce=Se.clear()):Oe.push(Ce=Se.delete(y(ue)))}else{var $t=Ee?Le?[Q,I]:[Q,null]:[I,null],lt=$t[0],Wr=$t[1];if(Ee)for(var nt=0;nt<we;++nt)Oe.push(Ce=Wr&&Wr[nt]!==void 0?Se[X](lt[nt],Wr[nt]):Se[X](lt[nt])),Ce.onerror=Rn;else for(var nt=0;nt<we;++nt)Oe.push(Ce=Se[X](lt[nt])),Ce.onerror=Rn}var qt=function(Kn){var Jr=Kn.target.result;Oe.forEach(function(na,du){return na.error!=null&&(ln[du]=na.error)}),le({numFailures:je,failures:ln,results:X==="delete"?I:Oe.map(function(na){return na.result}),lastResult:Jr})};Ce.onerror=function(Kn){Rn(Kn),qt(Kn)},Ce.onsuccess=qt})}function U($){var J=$.trans,X=$.values,I=$.query,Q=$.reverse,ue=$.unique;return new Promise(function(le,oe){le=mn(le);var Se=I.index,Le=I.range,Ee=J.objectStore(Z),we=Se.isPrimaryKey?Ee:Ee.index(Se.name),Ce=Q?ue?"prevunique":"prev":ue?"nextunique":"next",Oe=X||!("openKeyCursor"in we)?we.openCursor(y(Le),Ce):we.openKeyCursor(y(Le),Ce);Oe.onerror=ea(oe),Oe.onsuccess=mn(function(ln){var je=Oe.result;if(!je){le(null);return}je.___id=++eS,je.done=!1;var Rn=je.continue.bind(je),$t=je.continuePrimaryKey;$t&&($t=$t.bind(je));var lt=je.advance.bind(je),Wr=function(){throw new Error("Cursor not started")},nt=function(){throw new Error("Cursor not stopped")};je.trans=J,je.stop=je.continue=je.continuePrimaryKey=je.advance=Wr,je.fail=mn(oe),je.next=function(){var qt=this,Kn=1;return this.start(function(){return Kn--?qt.continue():qt.stop()}).then(function(){return qt})},je.start=function(qt){var Kn=new Promise(function(na,du){na=mn(na),Oe.onerror=ea(du),je.fail=du,je.stop=function(PS){je.stop=je.continue=je.continuePrimaryKey=je.advance=nt,na(PS)}}),Jr=function(){if(Oe.result)try{qt()}catch(na){je.fail(na)}else je.done=!0,je.start=function(){throw new Error("Cursor behind last entry")},je.stop()};return Oe.onsuccess=mn(function(na){Oe.onsuccess=Jr,Jr()}),je.continue=Rn,je.continuePrimaryKey=$t,je.advance=lt,Jr(),Kn},le(je)},oe)})}function Y($,J){return function(X){return new Promise(function(I,Q){var ue;I=mn(I);var le=X.trans,oe=X.values,Se=X.limit,Le=X.query,Ee=(ue=X.direction)!==null&&ue!==void 0?ue:"next",we=Se===1/0?void 0:Se,Ce=Le.index,Oe=Le.range,ln=le.objectStore(Z),je=Ce.isPrimaryKey?ln:ln.index(Ce.name),Rn=y(Oe);if(Se===0)return I({result:[]});if(J){var $t={query:Rn,count:we,direction:Ee},lt=oe?je.getAll($t):je.getAllKeys($t);lt.onsuccess=function(Kn){return I({result:Kn.target.result})},lt.onerror=ea(Q)}else if($&&Ee==="next"){var lt=oe?je.getAll(Rn,we):je.getAllKeys(Rn,we);lt.onsuccess=function(Jr){return I({result:Jr.target.result})},lt.onerror=ea(Q)}else{var Wr=0,nt=oe||!("openKeyCursor"in je)?je.openCursor(Rn,Ee):je.openKeyCursor(Rn,Ee),qt=[];nt.onsuccess=function(){var Kn=nt.result;if(!Kn)return I({result:qt});if(qt.push(oe?Kn.value:Kn.primaryKey),++Wr===Se)return I({result:qt});Kn.continue()},nt.onerror=ea(Q)}})}}return{name:Z,schema:L,mutate:k,getMany:function($){var J=$.trans,X=$.keys;return new Promise(function(I,Q){I=mn(I);for(var ue=J.objectStore(Z),le=X.length,oe=new Array(le),Se=0,Le=0,Ee,we=function(je){var Rn=je.target;(oe[Rn._pos]=Rn.result)!=null,++Le===Se&&I(oe)},Ce=ea(Q),Oe=0;Oe<le;++Oe){var ln=X[Oe];ln!=null&&(Ee=ue.get(X[Oe]),Ee._pos=Oe,Ee.onsuccess=we,Ee.onerror=Ce,++Se)}Se===0&&I(oe)})},get:function($){var J=$.trans,X=$.key;return new Promise(function(I,Q){I=mn(I);var ue=J.objectStore(Z),le=ue.get(X);le.onsuccess=function(oe){return I(oe.target.result)},le.onerror=ea(Q)})},query:Y(_,A),openCursor:U,count:function($){var J=$.query,X=$.trans,I=J.index,Q=J.range;return new Promise(function(ue,le){var oe=X.objectStore(Z),Se=I.isPrimaryKey?oe:oe.index(I.name),Le=y(Q),Ee=Le?Se.count(Le):Se.count();Ee.onsuccess=mn(function(we){return ue(we.target.result)}),Ee.onerror=ea(le)})}}}var z=h(o,d),N=z.schema,_=z.hasGetAll,A=z.hasIdb3Features,D=N.tables.map(function(L){return T(L)}),B={};return D.forEach(function(L){return B[L.name]=L}),{stack:"dbcore",transaction:o.transaction.bind(o),table:function(L){var Z=B[L];if(!Z)throw new Error("Table '".concat(L,"' not found"));return B[L]},MIN_KEY:-1/0,MAX_KEY:dl(u),schema:N}}function tS(o,u){return u.reduce(function(d,h){var y=h.create;return r(r({},d),y(d))},o)}function aS(o,u,d,h){var y=d.IDBKeyRange;d.indexedDB;var T=tS(nS(u,y,h),o.dbcore);return{dbcore:T}}function eu(o,u){var d=u.db,h=aS(o._middlewares,d,o._deps,u);o.core=h.dbcore,o.tables.forEach(function(y){var T=y.name;o.core.schema.tables.some(function(z){return z.name===T})&&(y.core=o.core.table(T),o[T]instanceof o.Table&&(o[T].core=y.core))})}function nu(o,u,d,h){d.forEach(function(y){var T=h[y];u.forEach(function(z){var N=E(z,y);(!N||"value"in N&&N.value===void 0)&&(z===o.Transaction.prototype||z instanceof o.Transaction?C(z,y,{get:function(){return this.table(y)},set:function(_){w(this,y,{value:_,writable:!0,configurable:!0,enumerable:!0})}}):z[y]=new o.Table(y,T))})})}function Kd(o,u){u.forEach(function(d){for(var h in d)d[h]instanceof o.Table&&delete d[h]})}function rS(o,u){return o._cfg.version-u._cfg.version}function iS(o,u,d,h){var y=o._dbSchema;d.objectStoreNames.contains("$meta")&&!y.$meta&&(y.$meta=Pd("$meta",wp("")[0],[]),o._storeNames.push("$meta"));var T=o._createTransaction("readwrite",o._storeNames,y);T.create(d),T._completion.catch(h);var z=T._reject.bind(T),N=Te.transless||Te;Fa(function(){if(Te.trans=T,Te.transless=N,u===0)c(y).forEach(function(_){Vd(d,_,y[_].primKey,y[_].indexes)}),eu(o,d),fe.follow(function(){return o.on.populate.fire(T)}).catch(z);else return eu(o,d),lS(o,T,u).then(function(_){return oS(o,_,T,d)}).catch(z)})}function sS(o,u){Sp(o._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=au(o,o.idbdb,u);ru(o,o._dbSchema,u);for(var h=Gd(d,o._dbSchema),y=function(A){if(A.change.length||A.recreate)return console.warn("Unable to patch indexes of table ".concat(A.name," because it has changes on the type of index or primary key.")),{value:void 0};var D=u.objectStore(A.name);A.add.forEach(function(B){ze&&console.debug("Dexie upgrade patch: Creating missing index ".concat(A.name,".").concat(B.src)),tu(D,B)})},T=0,z=h.change;T<z.length;T++){var N=z[T],_=y(N);if(typeof _=="object")return _.value}}function lS(o,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(h){return h??d}):fe.resolve(d)}function oS(o,u,d,h){var y=[],T=o._versions,z=o._dbSchema=au(o,o.idbdb,h),N=T.filter(function(A){return A._cfg.version>=u});if(N.length===0)return fe.resolve();N.forEach(function(A){y.push(function(){var D=z,B=A._cfg.dbschema;ru(o,D,h),ru(o,B,h),z=o._dbSchema=B;var L=Gd(D,B);L.add.forEach(function(J){Vd(h,J[0],J[1].primKey,J[1].indexes)}),L.change.forEach(function(J){if(J.recreate)throw new xe.Upgrade("Not yet support for changing primary key");var X=h.objectStore(J.name);J.add.forEach(function(I){return tu(X,I)}),J.change.forEach(function(I){X.deleteIndex(I.name),tu(X,I)}),J.del.forEach(function(I){return X.deleteIndex(I)})});var Z=A._cfg.contentUpgrade;if(Z&&A._cfg.version>u){eu(o,h),d._memoizedTables={};var k=sn(B);L.del.forEach(function(J){k[J]=D[J]}),Kd(o,[o.Transaction.prototype]),nu(o,[o.Transaction.prototype],c(k),k),d.schema=k;var U=it(Z);U&&Pi();var Y,$=fe.follow(function(){if(Y=Z(d),Y&&U){var J=Wa.bind(null,null);Y.then(J,J)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):$.then(function(){return Y})}}),y.push(function(D){var B=A._cfg.dbschema;uS(B,D),Kd(o,[o.Transaction.prototype]),nu(o,[o.Transaction.prototype],o._storeNames,o._dbSchema),d.schema=o._dbSchema}),y.push(function(D){o.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(o.idbdb.version/10)===A._cfg.version?(o.idbdb.deleteObjectStore("$meta"),delete o._dbSchema.$meta,o._storeNames=o._storeNames.filter(function(B){return B!=="$meta"})):D.objectStore("$meta").put(A._cfg.version,"version"))})});function _(){return y.length?fe.resolve(y.shift()(d.idbtrans)).then(_):fe.resolve()}return _().then(function(){Sp(z,h)})}function Gd(o,u){var d={del:[],add:[],change:[]},h;for(h in o)u[h]||d.del.push(h);for(h in u){var y=o[h],T=u[h];if(!y)d.add.push([h,T]);else{var z={name:h,def:T,recreate:!1,del:[],add:[],change:[]};if(""+(y.primKey.keyPath||"")!=""+(T.primKey.keyPath||"")||y.primKey.auto!==T.primKey.auto)z.recreate=!0,d.change.push(z);else{var N=y.idxByName,_=T.idxByName,A=void 0;for(A in N)_[A]||z.del.push(A);for(A in _){var D=N[A],B=_[A];D?D.src!==B.src&&z.change.push(B):z.add.push(B)}(z.del.length>0||z.add.length>0||z.change.length>0)&&d.change.push(z)}}}return d}function Vd(o,u,d,h){var y=o.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return h.forEach(function(T){return tu(y,T)}),y}function Sp(o,u){c(o).forEach(function(d){u.db.objectStoreNames.contains(d)||(ze&&console.debug("Dexie: Creating missing table",d),Vd(u,d,o[d].primKey,o[d].indexes))})}function uS(o,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return o[d]==null&&u.db.deleteObjectStore(d)})}function tu(o,u){o.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function au(o,u,d){var h={},y=O(u.objectStoreNames,0);return y.forEach(function(T){for(var z=d.objectStore(T),N=z.keyPath,_=Yd(bp(N),N||"",!0,!1,!!z.autoIncrement,N&&typeof N!="string",!0),A=[],D=0;D<z.indexNames.length;++D){var B=z.index(z.indexNames[D]);N=B.keyPath;var L=Yd(B.name,N,!!B.unique,!!B.multiEntry,!1,N&&typeof N!="string",!1);A.push(L)}h[T]=Pd(T,_,A)}),h}function cS(o,u,d){o.verno=u.version/10;var h=o._dbSchema=au(o,u,d);o._storeNames=O(u.objectStoreNames,0),nu(o,[o._allTables],c(h),h)}function dS(o,u){var d=au(o,o.idbdb,u),h=Gd(d,o._dbSchema);return!(h.add.length||h.change.some(function(y){return y.add.length||y.change.length}))}function ru(o,u,d){for(var h=d.db.objectStoreNames,y=0;y<h.length;++y){var T=h[y],z=d.objectStore(T);o._hasGetAll="getAll"in z;for(var N=0;N<z.indexNames.length;++N){var _=z.indexNames[N],A=z.index(_).keyPath,D=typeof A=="string"?A:"["+O(A).join("+")+"]";if(u[T]){var B=u[T].idxByName[D];B&&(B.name=_,delete u[T].idxByName[D],u[T].idxByName[_]=B)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&l.WorkerGlobalScope&&l instanceof l.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(o._hasGetAll=!1)}function wp(o){return o.split(",").map(function(u,d){var h,y=u.split(":"),T=(h=y[1])===null||h===void 0?void 0:h.trim();u=y[0].trim();var z=u.replace(/([&*]|\+\+)/g,""),N=/^\[/.test(z)?z.match(/^\[(.*)\]$/)[1].split("+"):z;return Yd(z,N||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),f(N),d===0,T)})}var fS=function(){function o(){}return o.prototype._createTableSchema=function(u,d,h){return Pd(u,d,h)},o.prototype._parseIndexSyntax=function(u){return wp(u)},o.prototype._parseStoresSpec=function(u,d){var h=this;c(u).forEach(function(y){if(u[y]!==null){var T=h._parseIndexSyntax(u[y]),z=T.shift();if(!z)throw new xe.Schema("Invalid schema for table "+y+": "+u[y]);if(z.unique=!0,z.multi)throw new xe.Schema("Primary key cannot be multiEntry*");T.forEach(function(_){if(_.auto)throw new xe.Schema("Only primary key can be marked as autoIncrement (++)");if(!_.keyPath)throw new xe.Schema("Index must have a name and cannot be an empty string")});var N=h._createTableSchema(y,z,T);d[y]=N}})},o.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?m(this._cfg.storesSource,u):u;var h=d._versions,y={},T={};return h.forEach(function(z){m(y,z._cfg.storesSource),T=z._cfg.dbschema={},z._parseStoresSpec(y,T)}),d._dbSchema=T,Kd(d,[d._allTables,d,d.Transaction.prototype]),nu(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],c(T),T),d._storeNames=c(T),this},o.prototype.upgrade=function(u){return this._cfg.contentUpgrade=se(this._cfg.contentUpgrade||Ye,u),this},o}();function hS(o){return ul(fS.prototype,function(d){this.db=o,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var hl=mS();function mS(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var o=new Set,u=new FinalizationRegistry(function(z){o.delete(z)}),d=function(){return Array.from(o).map(function(z){return z.deref()}).filter(function(z){return z!==void 0})},h=function(z){var N=new WeakRef(z._novip);if(o.add(N),u.register(z._novip,N,N),o.size>z._options.maxConnections){var _=o.values().next().value;o.delete(_),u.unregister(_)}},y=function(z){if(z)for(var N=o.values(),_=N.next();!_.done;){var A=_.value;if(A.deref()===z._novip){o.delete(A),u.unregister(A);return}_=N.next()}};return{toArray:d,add:h,remove:y}}else{var T=[],d=function(){return T},h=function(A){T.push(A._novip)},y=function(A){if(A){var D=T.indexOf(A._novip);D!==-1&&T.splice(D,1)}};return{toArray:d,add:h,remove:y}}}function Qd(o,u){var d=o._dbNamesDB;return d||(d=o._dbNamesDB=new Oa(Vo,{addons:[],indexedDB:o,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function Zd(o){return o&&typeof o.databases=="function"}function pS(o){var u=o.indexedDB,d=o.IDBKeyRange;return Zd(u)?Promise.resolve(u.databases()).then(function(h){return h.map(function(y){return y.name}).filter(function(y){return y!==Vo})}):Qd(u,d).toCollection().primaryKeys()}function vS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!Zd(d)&&u!==Vo&&Qd(d,h).put({name:u}).catch(Ye)}function yS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!Zd(d)&&u!==Vo&&Qd(d,h).delete(u).catch(Ye)}function Xd(o){return Fa(function(){return Te.letThrough=!0,o()})}function gS(){var o=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!o||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var h=function(){return indexedDB.databases().finally(d)};u=setInterval(h,100),h()}).finally(function(){return clearInterval(u)})}var Fd;function Wd(o){return!("from"in o)}var et=function(o,u){if(this)m(this,arguments.length?{d:1,from:o,to:arguments.length>1?u:o}:{d:0});else{var d=new et;return o&&"d"in o&&m(d,o),d}};S(et.prototype,(Fd={add:function(o){return pl(this,o),this},addKey:function(o){return ml(this,o,o),this},addKeys:function(o){var u=this;return o.forEach(function(d){return ml(u,d,d)}),this},hasKey:function(o){var u=iu(this).next(o).value;return u&&Pe(u.from,o)<=0&&Pe(u.to,o)>=0}},Fd[Ie]=function(){return iu(this)},Fd));function ml(o,u,d){var h=Pe(u,d);if(!isNaN(h)){if(h>0)throw RangeError();if(Wd(o))return m(o,{from:u,to:d,d:1});var y=o.l,T=o.r;if(Pe(d,o.from)<0)return y?ml(y,u,d):o.l={from:u,to:d,d:1,l:null,r:null},zp(o);if(Pe(u,o.to)>0)return T?ml(T,u,d):o.r={from:u,to:d,d:1,l:null,r:null},zp(o);Pe(u,o.from)<0&&(o.from=u,o.l=null,o.d=T?T.d+1:1),Pe(d,o.to)>0&&(o.to=d,o.r=null,o.d=o.l?o.l.d+1:1);var z=!o.r;y&&!o.l&&pl(o,y),T&&z&&pl(o,T)}}function pl(o,u){function d(h,y){var T=y.from,z=y.to,N=y.l,_=y.r;ml(h,T,z),N&&d(h,N),_&&d(h,_)}Wd(u)||d(o,u)}function Tp(o,u){var d=iu(u),h=d.next();if(h.done)return!1;for(var y=h.value,T=iu(o),z=T.next(y.from),N=z.value;!h.done&&!z.done;){if(Pe(N.from,y.to)<=0&&Pe(N.to,y.from)>=0)return!0;Pe(y.from,N.from)<0?y=(h=d.next(N.from)).value:N=(z=T.next(y.from)).value}return!1}function iu(o){var u=Wd(o)?null:{s:0,n:o};return{next:function(d){for(var h=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,h)for(;u.n.l&&Pe(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!h||Pe(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function zp(o){var u,d,h=(((u=o.r)===null||u===void 0?void 0:u.d)||0)-(((d=o.l)===null||d===void 0?void 0:d.d)||0),y=h>1?"r":h<-1?"l":"";if(y){var T=y==="r"?"l":"r",z=r({},o),N=o[y];o.from=N.from,o.to=N.to,o[y]=N[y],z[y]=N[T],o[T]=z,z.d=Ep(z)}o.d=Ep(o)}function Ep(o){var u=o.r,d=o.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function su(o,u){return c(u).forEach(function(d){o[d]?pl(o[d],u[d]):o[d]=he(u[d])}),o}function Jd(o,u){return o.all||u.all||Object.keys(o).some(function(d){return u[d]&&Tp(u[d],o[d])})}var Xr={},ef={},nf=!1;function lu(o,u){su(ef,o),nf||(nf=!0,setTimeout(function(){nf=!1;var d=ef;ef={},tf(d,!1)},0))}function tf(o,u){u===void 0&&(u=!1);var d=new Set;if(o.all)for(var h=0,y=Object.values(Xr);h<y.length;h++){var T=y[h];jp(T,o,d,u)}else for(var z in o){var N=/^idb\:\/\/(.*)\/(.*)\//.exec(z);if(N){var _=N[1],A=N[2],T=Xr["idb://".concat(_,"/").concat(A)];T&&jp(T,o,d,u)}}d.forEach(function(D){return D()})}function jp(o,u,d,h){for(var y=[],T=0,z=Object.entries(o.queries.query);T<z.length;T++){for(var N=z[T],_=N[0],A=N[1],D=[],B=0,L=A;B<L.length;B++){var Z=L[B];Jd(u,Z.obsSet)?Z.subscribers.forEach(function($){return d.add($)}):h&&D.push(Z)}h&&y.push([_,D])}if(h)for(var k=0,U=y;k<U.length;k++){var Y=U[k],_=Y[0],D=Y[1];o.queries.query[_]=D}}function bS(o){var u=o._state,d=o._deps.indexedDB;if(u.isBeingOpened||o.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?wn(u.dbOpenError):o});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var h=u.openCanceller,y=Math.round(o.verno*10),T=!1;function z(){if(u.openCanceller!==h)throw new xe.DatabaseClosed("db.open() was cancelled")}var N=u.dbReadyResolve,_=null,A=!1,D=function(){return new fe(function(L,Z){if(z(),!d)throw new xe.MissingAPI;var k=o.name,U=u.autoSchema||!y?d.open(k):d.open(k,y);if(!U)throw new xe.MissingAPI;U.onerror=ea(Z),U.onblocked=mn(o._fireOnBlocked),U.onupgradeneeded=mn(function(Y){if(_=U.transaction,u.autoSchema&&!o._options.allowEmptyDB){U.onerror=cl,_.abort(),U.result.close();var $=d.deleteDatabase(k);$.onsuccess=$.onerror=mn(function(){Z(new xe.NoSuchDatabase("Database ".concat(k," doesnt exist")))})}else{_.onerror=ea(Z);var J=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;A=J<1,o.idbdb=U.result,T&&sS(o,_),iS(o,J/10,_,Z)}},Z),U.onsuccess=mn(function(){_=null;var Y=o.idbdb=U.result,$=O(Y.objectStoreNames);if($.length>0)try{var J=Y.transaction(Wx($),"readonly");if(u.autoSchema)cS(o,Y,J);else if(ru(o,o._dbSchema,J),!dS(o,J)&&!T)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),y=Y.version+1,T=!0,L(D());eu(o,J)}catch{}hl.add(o),Y.onversionchange=mn(function(X){u.vcFired=!0,o.on("versionchange").fire(X)}),Y.onclose=mn(function(){o.close({disableAutoOpen:!1})}),A&&vS(o._deps,k),L()},Z)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),D();break;case"VersionError":if(y>0)return y=0,D();break}return fe.reject(L)})},B=typeof navigator<"u"&&!!d&&d===l.indexedDB;return fe.race([h,(B?gS():fe.resolve()).then(D)]).then(function(){return z(),u.onReadyBeingFired=[],fe.resolve(Xd(function(){return o.on.ready.fire(o.vip)})).then(function L(){if(u.onReadyBeingFired.length>0){var Z=u.onReadyBeingFired.reduce(se,Ye);return u.onReadyBeingFired=[],fe.resolve(Xd(function(){return Z(o.vip)})).then(L)}})}).finally(function(){u.openCanceller===h&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(L){u.dbOpenError=L;try{_&&_.abort()}catch{}return h===u.openCanceller&&o._close(),wn(L)}).finally(function(){u.openComplete=!0,N()}).then(function(){if(A){var L={};o.tables.forEach(function(Z){Z.schema.indexes.forEach(function(k){k.name&&(L["idb://".concat(o.name,"/").concat(Z.name,"/").concat(k.name)]=new et(-1/0,[[[]]]))}),L["idb://".concat(o.name,"/").concat(Z.name,"/")]=L["idb://".concat(o.name,"/").concat(Z.name,"/:dels")]=new et(-1/0,[[[]]])}),nr(Jo).fire(L),tf(L,!0)}return o})}function af(o){var u=function(z){return o.next(z)},d=function(z){return o.throw(z)},h=T(u),y=T(d);function T(z){return function(N){var _=z(N),A=_.value;return _.done?A:!A||typeof A.then!="function"?f(A)?Promise.all(A).then(h,y):h(A):A.then(h,y)}}return T(u)()}function xS(o,u,d){var h=arguments.length;if(h<2)throw new xe.InvalidArgument("Too few arguments");for(var y=new Array(h-1);--h;)y[h-1]=arguments[h];d=y.pop();var T=en(y);return[o,T,d]}function Np(o,u,d,h,y){return fe.resolve().then(function(){var T=Te.transless||Te,z=o._createTransaction(u,d,o._dbSchema,h);z.explicit=!0;var N={trans:z,transless:T};if(h)z.idbtrans=h.idbtrans;else try{z.create(),z.idbtrans._explicit=!0,o._state.PR1398_maxLoop=3}catch(B){return B.name===hn.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return Np(o,u,d,null,y)})):wn(B)}var _=it(y);_&&Pi();var A,D=fe.follow(function(){if(A=y.call(z,z),A)if(_){var B=Wa.bind(null,null);A.then(B,B)}else typeof A.next=="function"&&typeof A.throw=="function"&&(A=af(A))},N);return(A&&typeof A.then=="function"?fe.resolve(A).then(function(B){return z.active?B:wn(new xe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):D.then(function(){return A})).then(function(B){return h&&z._resolve(),z._completion.then(function(){return B})}).catch(function(B){return z._reject(B),wn(B)})})}function ou(o,u,d){for(var h=f(o)?o.slice():[o],y=0;y<d;++y)h.push(u);return h}function SS(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema,y=Object.create(null),T=[];function z(U,Y,$){var J=fl(U),X=y[J]=y[J]||[],I=U==null?0:typeof U=="string"?1:U.length,Q=Y>0,ue=r(r({},$),{name:Q?"".concat(J,"(virtual-from:").concat($.name,")"):$.name,lowLevelIndex:$,isVirtual:Q,keyTail:Y,keyLength:I,extractKey:Id(U),unique:!Q&&$.unique});if(X.push(ue),ue.isPrimaryKey||T.push(ue),I>1){var le=I===2?U[0]:U.slice(0,I-1);z(le,Y+1,$)}return X.sort(function(oe,Se){return oe.keyTail-Se.keyTail}),ue}var N=z(h.primaryKey.keyPath,0,h.primaryKey);y[":id"]=[N];for(var _=0,A=h.indexes;_<A.length;_++){var D=A[_];z(D.keyPath,0,D)}function B(U){var Y=y[fl(U)];return Y&&Y[0]}function L(U,Y){return{type:U.type===1?2:U.type,lower:ou(U.lower,U.lowerOpen?o.MAX_KEY:o.MIN_KEY,Y),lowerOpen:!0,upper:ou(U.upper,U.upperOpen?o.MIN_KEY:o.MAX_KEY,Y),upperOpen:!0}}function Z(U){var Y=U.query.index;return Y.isVirtual?r(r({},U),{query:{index:Y.lowLevelIndex,range:L(U.query.range,Y.keyTail)}}):U}var k=r(r({},d),{schema:r(r({},h),{primaryKey:N,indexes:T,getIndexByKeyPath:B}),count:function(U){return d.count(Z(U))},query:function(U){return d.query(Z(U))},openCursor:function(U){var Y=U.query.index,$=Y.keyTail,J=Y.isVirtual,X=Y.keyLength;if(!J)return d.openCursor(U);function I(Q){function ue(oe){oe!=null?Q.continue(ou(oe,U.reverse?o.MAX_KEY:o.MIN_KEY,$)):U.unique?Q.continue(Q.key.slice(0,X).concat(U.reverse?o.MIN_KEY:o.MAX_KEY,$)):Q.continue()}var le=Object.create(Q,{continue:{value:ue},continuePrimaryKey:{value:function(oe,Se){Q.continuePrimaryKey(ou(oe,o.MAX_KEY,$),Se)}},primaryKey:{get:function(){return Q.primaryKey}},key:{get:function(){var oe=Q.key;return X===1?oe[0]:oe.slice(0,X)}},value:{get:function(){return Q.value}}});return le}return d.openCursor(Z(U)).then(function(Q){return Q&&I(Q)})}});return k}})}var wS={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:SS};function rf(o,u,d,h){return d=d||{},h=h||"",c(o).forEach(function(y){if(!v(u,y))d[h+y]=void 0;else{var T=o[y],z=u[y];if(typeof T=="object"&&typeof z=="object"&&T&&z){var N=be(T),_=be(z);N!==_?d[h+y]=u[y]:N==="Object"?rf(T,z,d,h+y+"."):T!==z&&(d[h+y]=u[y])}else T!==z&&(d[h+y]=u[y])}}),c(u).forEach(function(y){v(o,y)||(d[h+y]=u[y])}),d}function sf(o,u){return u.type==="delete"?u.keys:u.keys||u.values.map(o.extractKey)}var TS={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema.primaryKey,y=r(r({},d),{mutate:function(T){var z=Te.trans,N=z.table(u).hook,_=N.deleting,A=N.creating,D=N.updating;switch(T.type){case"add":if(A.fire===Ye)break;return z._promise("readwrite",function(){return B(T)},!0);case"put":if(A.fire===Ye&&D.fire===Ye)break;return z._promise("readwrite",function(){return B(T)},!0);case"delete":if(_.fire===Ye)break;return z._promise("readwrite",function(){return B(T)},!0);case"deleteRange":if(_.fire===Ye)break;return z._promise("readwrite",function(){return L(T)},!0)}return d.mutate(T);function B(k){var U=Te.trans,Y=k.keys||sf(h,k);if(!Y)throw new Error("Keys missing");return k=k.type==="add"||k.type==="put"?r(r({},k),{keys:Y}):r({},k),k.type!=="delete"&&(k.values=i([],k.values)),k.keys&&(k.keys=i([],k.keys)),zS(d,k,Y).then(function($){var J=Y.map(function(X,I){var Q=$[I],ue={onerror:null,onsuccess:null};if(k.type==="delete")_.fire.call(ue,X,Q,U);else if(k.type==="add"||Q===void 0){var le=A.fire.call(ue,X,k.values[I],U);X==null&&le!=null&&(X=le,k.keys[I]=X,h.outbound||ce(k.values[I],h.keyPath,X))}else{var oe=rf(Q,k.values[I]),Se=D.fire.call(ue,oe,X,Q,U);if(Se){var Le=k.values[I];Object.keys(Se).forEach(function(Ee){v(Le,Ee)?Le[Ee]=Se[Ee]:ce(Le,Ee,Se[Ee])})}}return ue});return d.mutate(k).then(function(X){for(var I=X.failures,Q=X.results,ue=X.numFailures,le=X.lastResult,oe=0;oe<Y.length;++oe){var Se=Q?Q[oe]:Y[oe],Le=J[oe];Se==null?Le.onerror&&Le.onerror(I[oe]):Le.onsuccess&&Le.onsuccess(k.type==="put"&&$[oe]?k.values[oe]:Se)}return{failures:I,results:Q,numFailures:ue,lastResult:le}}).catch(function(X){return J.forEach(function(I){return I.onerror&&I.onerror(X)}),Promise.reject(X)})})}function L(k){return Z(k.trans,k.range,1e4)}function Z(k,U,Y){return d.query({trans:k,values:!1,query:{index:h,range:U},limit:Y}).then(function($){var J=$.result;return B({type:"delete",keys:J,trans:k}).then(function(X){return X.numFailures>0?Promise.reject(X.failures[0]):J.length<Y?{failures:[],numFailures:0,lastResult:void 0}:Z(k,r(r({},U),{lower:J[J.length-1],lowerOpen:!0}),Y)})})}}});return y}})}};function zS(o,u,d){return u.type==="add"?Promise.resolve([]):o.getMany({trans:u.trans,keys:d,cache:"immutable"})}function Cp(o,u,d){try{if(!u||u.keys.length<o.length)return null;for(var h=[],y=0,T=0;y<u.keys.length&&T<o.length;++y)Pe(u.keys[y],o[T])===0&&(h.push(d?de(u.values[y]):u.values[y]),++T);return h.length===o.length?h:null}catch{return null}}var ES={stack:"dbcore",level:-1,create:function(o){return{table:function(u){var d=o.table(u);return r(r({},d),{getMany:function(h){if(!h.cache)return d.getMany(h);var y=Cp(h.keys,h.trans._cache,h.cache==="clone");return y?fe.resolve(y):d.getMany(h).then(function(T){return h.trans._cache={keys:h.keys,values:h.cache==="clone"?de(T):T},T})},mutate:function(h){return h.type!=="add"&&(h.trans._cache=null),d.mutate(h)}})}}}};function _p(o,u){return o.trans.mode==="readonly"&&!!o.subscr&&!o.trans.explicit&&o.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Op(o,u){switch(o){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var jS={stack:"dbcore",level:0,name:"Observability",create:function(o){var u=o.schema.name,d=new et(o.MIN_KEY,o.MAX_KEY);return r(r({},o),{transaction:function(h,y,T){if(Te.subscr&&y!=="readonly")throw new xe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Te.querier));return o.transaction(h,y,T)},table:function(h){var y=o.table(h),T=y.schema,z=T.primaryKey,N=T.indexes,_=z.extractKey,A=z.outbound,D=z.autoIncrement&&N.filter(function(k){return k.compound&&k.keyPath.includes(z.keyPath)}),B=r(r({},y),{mutate:function(k){var U,Y,$=k.trans,J=k.mutatedParts||(k.mutatedParts={}),X=function(Ce){var Oe="idb://".concat(u,"/").concat(h,"/").concat(Ce);return J[Oe]||(J[Oe]=new et)},I=X(""),Q=X(":dels"),ue=k.type,le=k.type==="deleteRange"?[k.range]:k.type==="delete"?[k.keys]:k.values.length<50?[sf(z,k).filter(function(Ce){return Ce!=null}),k.values]:[],oe=le[0],Se=le[1],Le=k.trans._cache;if(f(oe)){I.addKeys(oe);var Ee=ue==="delete"||oe.length===Se.length?Cp(oe,Le):null;Ee||Q.addKeys(oe),(Ee||Se)&&NS(X,T,Ee,Se)}else if(oe){var we={from:(U=oe.lower)!==null&&U!==void 0?U:o.MIN_KEY,to:(Y=oe.upper)!==null&&Y!==void 0?Y:o.MAX_KEY};Q.add(we),I.add(we)}else I.add(d),Q.add(d),T.indexes.forEach(function(Ce){return X(Ce.name).add(d)});return y.mutate(k).then(function(Ce){return oe&&(k.type==="add"||k.type==="put")&&(I.addKeys(Ce.results),D&&D.forEach(function(Oe){for(var ln=k.values.map(function(lt){return Oe.extractKey(lt)}),je=Oe.keyPath.findIndex(function(lt){return lt===z.keyPath}),Rn=0,$t=Ce.results.length;Rn<$t;++Rn)ln[Rn][je]=Ce.results[Rn];X(Oe.name).addKeys(ln)})),$.mutatedParts=su($.mutatedParts||{},J),Ce})}}),L=function(k){var U,Y,$=k.query,J=$.index,X=$.range;return[J,new et((U=X.lower)!==null&&U!==void 0?U:o.MIN_KEY,(Y=X.upper)!==null&&Y!==void 0?Y:o.MAX_KEY)]},Z={get:function(k){return[z,new et(k.key)]},getMany:function(k){return[z,new et().addKeys(k.keys)]},count:L,query:L,openCursor:L};return c(Z).forEach(function(k){B[k]=function(U){var Y=Te.subscr,$=!!Y,J=_p(Te,y)&&Op(k,U),X=J?U.obsSet={}:Y;if($){var I=function(Ee){var we="idb://".concat(u,"/").concat(h,"/").concat(Ee);return X[we]||(X[we]=new et)},Q=I(""),ue=I(":dels"),le=Z[k](U),oe=le[0],Se=le[1];if(k==="query"&&oe.isPrimaryKey&&!U.values?ue.add(Se):I(oe.name||"").add(Se),!oe.isPrimaryKey)if(k==="count")ue.add(d);else{var Le=k==="query"&&A&&U.values&&y.query(r(r({},U),{values:!1}));return y[k].apply(this,arguments).then(function(Ee){if(k==="query"){if(A&&U.values)return Le.then(function(ln){var je=ln.result;return Q.addKeys(je),Ee});var we=U.values?Ee.result.map(_):Ee.result;U.values?Q.addKeys(we):ue.addKeys(we)}else if(k==="openCursor"){var Ce=Ee,Oe=U.values;return Ce&&Object.create(Ce,{key:{get:function(){return ue.addKey(Ce.primaryKey),Ce.key}},primaryKey:{get:function(){var ln=Ce.primaryKey;return ue.addKey(ln),ln}},value:{get:function(){return Oe&&Q.addKey(Ce.primaryKey),Ce.value}}})}return Ee})}}return y[k].apply(this,arguments)}}),B}})}};function NS(o,u,d,h){function y(T){var z=o(T.name||"");function N(A){return A!=null?T.extractKey(A):null}var _=function(A){return T.multiEntry&&f(A)?A.forEach(function(D){return z.addKey(D)}):z.addKey(A)};(d||h).forEach(function(A,D){var B=d&&N(d[D]),L=h&&N(h[D]);Pe(B,L)!==0&&(B!=null&&_(B),L!=null&&_(L))})}u.indexes.forEach(y)}function Ap(o,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var h=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===h)return null;var y=r({},u);return f(y.keys)&&(y.keys=y.keys.filter(function(T,z){return!(z in d.failures)})),"values"in y&&f(y.values)&&(y.values=y.values.filter(function(T,z){return!(z in d.failures)})),y}function CS(o,u){return u.lower===void 0?!0:u.lowerOpen?Pe(o,u.lower)>0:Pe(o,u.lower)>=0}function _S(o,u){return u.upper===void 0?!0:u.upperOpen?Pe(o,u.upper)<0:Pe(o,u.upper)<=0}function lf(o,u){return CS(o,u)&&_S(o,u)}function Rp(o,u,d,h,y,T){if(!d||d.length===0)return o;var z=u.query.index,N=z.multiEntry,_=u.query.range,A=h.schema.primaryKey,D=A.extractKey,B=z.extractKey,L=(z.lowLevelIndex||z).extractKey,Z=d.reduce(function(U,Y){var $=U,J=[];if(Y.type==="add"||Y.type==="put")for(var X=new et,I=Y.values.length-1;I>=0;--I){var Q=Y.values[I],ue=D(Q);if(!X.hasKey(ue)){var le=B(Q);(N&&f(le)?le.some(function(we){return lf(we,_)}):lf(le,_))&&(X.addKey(ue),J.push(Q))}}switch(Y.type){case"add":{var oe=new et().addKeys(u.values?U.map(function(we){return D(we)}):U);$=U.concat(u.values?J.filter(function(we){var Ce=D(we);return oe.hasKey(Ce)?!1:(oe.addKey(Ce),!0)}):J.map(function(we){return D(we)}).filter(function(we){return oe.hasKey(we)?!1:(oe.addKey(we),!0)}));break}case"put":{var Se=new et().addKeys(Y.values.map(function(we){return D(we)}));$=U.filter(function(we){return!Se.hasKey(u.values?D(we):we)}).concat(u.values?J:J.map(function(we){return D(we)}));break}case"delete":var Le=new et().addKeys(Y.keys);$=U.filter(function(we){return!Le.hasKey(u.values?D(we):we)});break;case"deleteRange":var Ee=Y.range;$=U.filter(function(we){return!lf(D(we),Ee)});break}return $},o);if(Z===o)return o;var k=function(U,Y){return Pe(L(U),L(Y))||Pe(D(U),D(Y))};return Z.sort(u.direction==="prev"||u.direction==="prevunique"?function(U,Y){return k(Y,U)}:k),u.limit&&u.limit<1/0&&(Z.length>u.limit?Z.length=u.limit:o.length===u.limit&&Z.length<u.limit&&(y.dirty=!0)),T?Object.freeze(Z):Z}function Mp(o,u){return Pe(o.lower,u.lower)===0&&Pe(o.upper,u.upper)===0&&!!o.lowerOpen==!!u.lowerOpen&&!!o.upperOpen==!!u.upperOpen}function OS(o,u,d,h){if(o===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var y=Pe(o,u);if(y===0){if(d&&h)return 0;if(d)return 1;if(h)return-1}return y}function AS(o,u,d,h){if(o===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var y=Pe(o,u);if(y===0){if(d&&h)return 0;if(d)return-1;if(h)return 1}return y}function RS(o,u){return OS(o.lower,u.lower,o.lowerOpen,u.lowerOpen)<=0&&AS(o.upper,u.upper,o.upperOpen,u.upperOpen)>=0}function MS(o,u,d,h){var y,T=Xr["idb://".concat(o,"/").concat(u)];if(!T)return[];var z=T.queries[d];if(!z)return[null,!1,T,null];var N=h.query?h.query.index.name:null,_=z[N||""];if(!_)return[null,!1,T,null];switch(d){case"query":var A=(y=h.direction)!==null&&y!==void 0?y:"next",D=_.find(function(Z){var k;return Z.req.limit===h.limit&&Z.req.values===h.values&&((k=Z.req.direction)!==null&&k!==void 0?k:"next")===A&&Mp(Z.req.query.range,h.query.range)});if(D)return[D,!0,T,_];var B=_.find(function(Z){var k,U="limit"in Z.req?Z.req.limit:1/0;return U>=h.limit&&((k=Z.req.direction)!==null&&k!==void 0?k:"next")===A&&(h.values?Z.req.values:!0)&&RS(Z.req.query.range,h.query.range)});return[B,!1,T,_];case"count":var L=_.find(function(Z){return Mp(Z.req.query.range,h.query.range)});return[L,!!L,T,_]}}function DS(o,u,d,h){o.subscribers.add(d),h.addEventListener("abort",function(){o.subscribers.delete(d),o.subscribers.size===0&&kS(o,u)})}function kS(o,u){setTimeout(function(){o.subscribers.size===0&&nn(u,o)},3e3)}var US={stack:"dbcore",level:0,name:"Cache",create:function(o){var u=o.schema.name,d=r(r({},o),{transaction:function(h,y,T){var z=o.transaction(h,y,T);if(y==="readwrite"){var N=new AbortController,_=N.signal,A=function(D){return function(){if(N.abort(),y==="readwrite"){for(var B=new Set,L=0,Z=h;L<Z.length;L++){var k=Z[L],U=Xr["idb://".concat(u,"/").concat(k)];if(U){var Y=o.table(k),$=U.optimisticOps.filter(function(Oe){return Oe.trans===z});if(z._explicit&&D&&z.mutatedParts)for(var J=0,X=Object.values(U.queries.query);J<X.length;J++)for(var I=X[J],Q=0,ue=I.slice();Q<ue.length;Q++){var le=ue[Q];Jd(le.obsSet,z.mutatedParts)&&(nn(I,le),le.subscribers.forEach(function(Oe){return B.add(Oe)}))}else if($.length>0){U.optimisticOps=U.optimisticOps.filter(function(Oe){return Oe.trans!==z});for(var oe=0,Se=Object.values(U.queries.query);oe<Se.length;oe++)for(var I=Se[oe],Le=0,Ee=I.slice();Le<Ee.length;Le++){var le=Ee[Le];if(le.res!=null&&z.mutatedParts)if(D&&!le.dirty){var we=Object.isFrozen(le.res),Ce=Rp(le.res,le.req,$,Y,le,we);le.dirty?(nn(I,le),le.subscribers.forEach(function(je){return B.add(je)})):Ce!==le.res&&(le.res=Ce,le.promise=fe.resolve({result:Ce}))}else le.dirty&&nn(I,le),le.subscribers.forEach(function(je){return B.add(je)})}}}}B.forEach(function(Oe){return Oe()})}}};z.addEventListener("abort",A(!1),{signal:_}),z.addEventListener("error",A(!1),{signal:_}),z.addEventListener("complete",A(!0),{signal:_})}return z},table:function(h){var y=o.table(h),T=y.schema.primaryKey,z=r(r({},y),{mutate:function(N){var _=Te.trans;if(T.outbound||_.db._options.cache==="disabled"||_.explicit||_.idbtrans.mode!=="readwrite")return y.mutate(N);var A=Xr["idb://".concat(u,"/").concat(h)];if(!A)return y.mutate(N);var D=y.mutate(N);return(N.type==="add"||N.type==="put")&&(N.values.length>=50||sf(T,N).some(function(B){return B==null}))?D.then(function(B){var L=r(r({},N),{values:N.values.map(function(k,U){var Y;if(B.failures[U])return k;var $=!((Y=T.keyPath)===null||Y===void 0)&&Y.includes(".")?de(k):r({},k);return ce($,T.keyPath,B.results[U]),$})}),Z=Ap(A,L,B);A.optimisticOps.push(Z),queueMicrotask(function(){return N.mutatedParts&&lu(N.mutatedParts)})}):(A.optimisticOps.push(N),N.mutatedParts&&lu(N.mutatedParts),D.then(function(B){if(B.numFailures>0){nn(A.optimisticOps,N);var L=Ap(A,N,B);L&&A.optimisticOps.push(L),N.mutatedParts&&lu(N.mutatedParts)}}),D.catch(function(){nn(A.optimisticOps,N),N.mutatedParts&&lu(N.mutatedParts)})),D},query:function(N){var _;if(!_p(Te,y)||!Op("query",N))return y.query(N);var A=((_=Te.trans)===null||_===void 0?void 0:_.db._options.cache)==="immutable",D=Te,B=D.requery,L=D.signal,Z=MS(u,h,"query",N),k=Z[0],U=Z[1],Y=Z[2],$=Z[3];if(k&&U)k.obsSet=N.obsSet;else{var J=y.query(N).then(function(X){var I=X.result;if(k&&(k.res=I),A){for(var Q=0,ue=I.length;Q<ue;++Q)Object.freeze(I[Q]);Object.freeze(I)}return X}).catch(function(X){return $&&k&&nn($,k),Promise.reject(X)});k={obsSet:N.obsSet,promise:J,subscribers:new Set,type:"query",req:N,dirty:!1},$?$.push(k):($=[k],Y||(Y=Xr["idb://".concat(u,"/").concat(h)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[N.query.index.name||""]=$)}return DS(k,$,B,L),k.promise.then(function(X){var I=Rp(X.result,N,Y==null?void 0:Y.optimisticOps,y,k,A);return{result:A?I:de(I)}})}});return z}});return d}};function uu(o,u){return new Proxy(o,{get:function(d,h,y){return h==="db"?u:Reflect.get(d,h,y)}})}var Oa=function(){function o(u,d){var h=this;this._middlewares={},this.verno=0;var y=o.dependencies;this._options=d=r({addons:o.addons,autoOpen:!0,indexedDB:y.indexedDB,IDBKeyRange:y.IDBKeyRange,cache:"cloned",maxConnections:lp},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var T=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var z={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Ye,dbReadyPromise:null,cancelOpen:Ye,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};z.dbReadyPromise=new fe(function(_){z.dbReadyResolve=_}),z.openCanceller=new fe(function(_,A){z.cancelOpen=A}),this._state=z,this.name=u,this.on=ol(this,"populate","blocked","versionchange","close",{ready:[se,Ye]}),this.once=function(_,A){var D=function(){for(var B=[],L=0;L<arguments.length;L++)B[L]=arguments[L];h.on(_).unsubscribe(D),A.apply(h,B)};return h.on(_,D)},this.on.ready.subscribe=q(this.on.ready.subscribe,function(_){return function(A,D){o.vip(function(){var B=h._state;if(B.openComplete)B.dbOpenError||fe.resolve().then(A),D&&_(A);else if(B.onReadyBeingFired)B.onReadyBeingFired.push(A),D&&_(A);else{_(A);var L=h;D||_(function Z(){L.on.ready.unsubscribe(A),L.on.ready.unsubscribe(Z)})}})}}),this.Collection=Px(this),this.Table=$x(this),this.Transaction=Fx(this),this.Version=hS(this),this.WhereClause=Zx(this),this.on("versionchange",function(_){_.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(h.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(h.name,"'. Closing db now to resume the delete request.")),h.close({disableAutoOpen:!1})}),this.on("blocked",function(_){!_.newVersion||_.newVersion<_.oldVersion?console.warn("Dexie.delete('".concat(h.name,"') was blocked")):console.warn("Upgrade '".concat(h.name,"' blocked by other connection holding version ").concat(_.oldVersion/10))}),this._maxKey=dl(d.IDBKeyRange),this._createTransaction=function(_,A,D,B){return new h.Transaction(_,A,D,h._options.chromeTransactionDurability,B)},this._fireOnBlocked=function(_){h.on("blocked").fire(_),hl.toArray().filter(function(A){return A.name===h.name&&A!==h&&!A._state.vcFired}).map(function(A){return A.on("versionchange").fire(_)})},this.use(ES),this.use(US),this.use(jS),this.use(wS),this.use(TS);var N=new Proxy(this,{get:function(_,A,D){if(A==="_vip")return!0;if(A==="table")return function(L){return uu(h.table(L),N)};var B=Reflect.get(_,A,D);return B instanceof hp?uu(B,N):A==="tables"?B.map(function(L){return uu(L,N)}):A==="_createTransaction"?function(){var L=B.apply(this,arguments);return uu(L,N)}:B}});this.vip=N,T.forEach(function(_){return _(h)})}return o.prototype.version=function(u){if(isNaN(u)||u<.1)throw new xe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new xe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,h=d.filter(function(y){return y._cfg.version===u})[0];return h||(h=new this.Version(u),d.push(h),d.sort(rS),h.stores({}),this._state.autoSchema=!1,h)},o.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||Te.letThrough||this._vip)?u():new fe(function(h,y){if(d._state.openComplete)return y(new xe.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){y(new xe.DatabaseClosed);return}d.open().catch(Ye)}d._state.dbReadyPromise.then(h,y)}).then(u)},o.prototype.use=function(u){var d=u.stack,h=u.create,y=u.level,T=u.name;T&&this.unuse({stack:d,name:T});var z=this._middlewares[d]||(this._middlewares[d]=[]);return z.push({stack:d,create:h,level:y??10,name:T}),z.sort(function(N,_){return N.level-_.level}),this},o.prototype.unuse=function(u){var d=u.stack,h=u.name,y=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(T){return y?T.create!==y:h?T.name!==h:!1})),this},o.prototype.open=function(){var u=this;return Vr(Ca,function(){return bS(u)})},o.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(hl.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new fe(function(d){u.dbReadyResolve=d}),u.openCanceller=new fe(function(d,h){u.cancelOpen=h}))},o.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,h=d.disableAutoOpen,y=this._state;h?(y.isBeingOpened&&y.cancelOpen(new xe.DatabaseClosed),this._close(),y.autoOpen=!1,y.dbOpenError=new xe.DatabaseClosed):(this._close(),y.autoOpen=this._options.autoOpen||y.isBeingOpened,y.openComplete=!1,y.dbOpenError=null)},o.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var h=arguments.length>0&&typeof arguments[0]!="object",y=this._state;return new fe(function(T,z){var N=function(){d.close(u);var _=d._deps.indexedDB.deleteDatabase(d.name);_.onsuccess=mn(function(){yS(d._deps,d.name),T()}),_.onerror=ea(z),_.onblocked=d._fireOnBlocked};if(h)throw new xe.InvalidArgument("Invalid closeOptions argument to db.delete()");y.isBeingOpened?y.dbReadyPromise.then(N):N()})},o.prototype.backendDB=function(){return this.idbdb},o.prototype.isOpen=function(){return this.idbdb!==null},o.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},o.prototype.hasFailed=function(){return this._state.dbOpenError!==null},o.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(o.prototype,"tables",{get:function(){var u=this;return c(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),o.prototype.transaction=function(){var u=xS.apply(this,arguments);return this._transaction.apply(this,u)},o.prototype._transaction=function(u,d,h){var y=this,T=Te.trans;(!T||T.db!==this||u.indexOf("!")!==-1)&&(T=null);var z=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var N,_;try{if(_=d.map(function(D){var B=D instanceof y.Table?D.name:D;if(typeof B!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return B}),u=="r"||u===Bd)N=Bd;else if(u=="rw"||u==Hd)N=Hd;else throw new xe.InvalidArgument("Invalid transaction mode: "+u);if(T){if(T.mode===Bd&&N===Hd)if(z)T=null;else throw new xe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");T&&_.forEach(function(D){if(T&&T.storeNames.indexOf(D)===-1)if(z)T=null;else throw new xe.SubTransaction("Table "+D+" not included in parent transaction.")}),z&&T&&!T.active&&(T=null)}}catch(D){return T?T._promise(null,function(B,L){L(D)}):wn(D)}var A=Np.bind(null,this,N,_,T,h);return T?T._promise(N,A,"lock"):Te.trans?Vr(Te.transless,function(){return y._whenReady(A)}):this._whenReady(A)},o.prototype.table=function(u){if(!v(this._allTables,u))throw new xe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},o}(),BS=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",HS=function(){function o(u){this._subscribe=u}return o.prototype.subscribe=function(u,d,h){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:h}:u)},o.prototype[BS]=function(){return this},o}(),cu;try{cu={indexedDB:l.indexedDB||l.mozIndexedDB||l.webkitIndexedDB||l.msIndexedDB,IDBKeyRange:l.IDBKeyRange||l.webkitIDBKeyRange}}catch{cu={indexedDB:null,IDBKeyRange:null}}function Dp(o){var u=!1,d,h=new HS(function(y){var T=it(o);function z($){var J=qi();try{T&&Pi();var X=Fa(o,$);return T&&(X=X.finally(Wa)),X}finally{J&&Yi()}}var N=!1,_,A={},D={},B={get closed(){return N},unsubscribe:function(){N||(N=!0,_&&_.abort(),L&&nr.storagemutated.unsubscribe(U))}};y.start&&y.start(B);var L=!1,Z=function(){return Dd(Y)};function k(){return Jd(D,A)}var U=function($){su(A,$),k()&&Z()},Y=function(){if(!(N||!cu.indexedDB)){A={};var $={};_&&_.abort(),_=new AbortController;var J={subscr:$,signal:_.signal,requery:Z,querier:o,trans:null},X=z(J);L||(nr.storagemutated.subscribe(U),L=!0),Promise.resolve(X).then(function(I){u=!0,d=I,!(N||J.signal.aborted)&&(k()?Z():(D=$,k()?Z():(A={},Dd(function(){return!N&&y.next&&y.next(I)}))))},function(I){N||J.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(I==null?void 0:I.name)||N||Dd(function(){N||y.error&&y.error(I)}))})}};return setTimeout(Z,0),B});return h.hasValue=function(){return u},h.getValue=function(){return d},h}var Fr=Oa;S(Fr,r(r({},mt),{delete:function(o){var u=new Fr(o,{addons:[]});return u.delete()},exists:function(o){return new Fr(o,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(o){try{return pS(Fr.dependencies).then(o)}catch{return wn(new xe.MissingAPI)}},defineClass:function(){function o(u){m(this,u)}return o},ignoreTransaction:function(o){return Te.trans?Vr(Te.transless||Ca,o):o()},vip:Xd,async:function(o){return function(){try{var u=af(o.apply(this,arguments));return!u||typeof u.then!="function"?fe.resolve(u):u}catch(d){return wn(d)}}},spawn:function(o,u,d){try{var h=af(o.apply(d,u||[]));return!h||typeof h.then!="function"?fe.resolve(h):h}catch(y){return wn(y)}},currentTransaction:{get:function(){return Te.trans||null}},waitFor:function(o,u){var d=fe.resolve(typeof o=="function"?Fr.ignoreTransaction(o):o).timeout(u||6e4);return Te.trans?Te.trans.waitFor(d):d},Promise:fe,debug:{get:function(){return ze},set:function(o){Un(o)}},derive:M,extend:m,props:S,override:q,Events:ol,on:nr,liveQuery:Dp,extendObservabilitySet:su,getByKeyPath:me,setByKeyPath:ce,delByKeyPath:Ze,shallowClone:sn,deepClone:de,getObjectDiff:rf,cmp:Pe,asap:F,minKey:Ud,addons:[],connections:{get:hl.toArray},errnames:hn,dependencies:cu,cache:Xr,semVer:ip,version:ip.split(".").map(function(o){return parseInt(o)}).reduce(function(o,u,d){return o+u/Math.pow(10,d*2)})})),Fr.maxKey=dl(Fr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(nr(Jo,function(o){if(!tr){var u;u=new CustomEvent(qd,{detail:o}),tr=!0,dispatchEvent(u),tr=!1}}),addEventListener(qd,function(o){var u=o.detail;tr||of(u)}));function of(o){var u=tr;try{tr=!0,nr.storagemutated.fire(o),tf(o,!0)}finally{tr=u}}var tr=!1,ar,uf=function(){};typeof BroadcastChannel<"u"&&(uf=function(){ar=new BroadcastChannel(qd),ar.onmessage=function(o){return o.data&&of(o.data)}},uf(),typeof ar.unref=="function"&&ar.unref(),nr(Jo,function(o){tr||ar.postMessage(o)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(o){if(!Oa.disableBfCache&&o.persisted){ze&&console.debug("Dexie: handling persisted pagehide"),ar==null||ar.close();for(var u=0,d=hl.toArray();u<d.length;u++){var h=d[u];h.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(o){!Oa.disableBfCache&&o.persisted&&(ze&&console.debug("Dexie: handling persisted pageshow"),uf(),of({all:new et(-1/0,[[]])}))}));function LS(o){return new ll({add:o})}function $S(o){return new ll({remove:o})}function qS(o,u){return new ll({replacePrefix:[o,u]})}fe.rejectionMapper=Za,Un(ze);var YS=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:lp,Dexie:Oa,Entity:up,PropModification:ll,RangeSet:et,add:LS,cmp:Pe,default:Oa,liveQuery:Dp,mergeRanges:pl,rangesOverlap:Tp,remove:$S,replacePrefix:qS});return r(Oa,YS,{default:Oa}),Oa})})(I2);var KE=I2.exports;const gm=GS(KE),_y=Symbol.for("Dexie"),Ic=globalThis[_y]||(globalThis[_y]=gm);if(gm.semVer!==Ic.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${gm.semVer} and ${Ic.semVer}`);const{liveQuery:c4,mergeRanges:d4,rangesOverlap:f4,RangeSet:h4,cmp:m4,Entity:p4,PropModification:v4,replacePrefix:y4,add:g4,remove:b4,DexieYProvider:x4}=Ic;class GE extends Ic{constructor(){super("bpc");Gi(this,"plans");Gi(this,"videos");Gi(this,"scriptOverrides");Gi(this,"settings");Gi(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const ge=new GE;function Si(){return new Date().toISOString()}function K2(e,n=""){const t=Si();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const G2="course-intro",V2=e=>`module:${e}`,Fl=e=>`handout:${e}`,ic="brand-logo",sc=e=>`topic:${e}:doc`,lc=e=>`topic:${e}:video`,oc=e=>`guide:${e}`,Ml=e=>`lesson:${e}:video`,H0=(e,n)=>`strategy:${e}:${n}`;async function Q2(e,n){const t=H0(e,n),a=await ge.videos.get(t);if(a!==void 0)return a;if(n!=="network")return;const r=`strategy:${e}`,i=await ge.videos.get(r);if(i!==void 0)return await ge.videos.put({...i,unitId:t}),await ge.videos.delete(r),ge.videos.get(t)}async function VE(e,n,t,a){await ge.videos.put({unitId:H0(e,a),blob:n,name:t})}async function QE(e,n){await ge.videos.delete(H0(e,n))}const bm=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function zd(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function dt(e){return ge.videos.get(e)}async function ys(e,n){await ge.videos.put({unitId:e,url:n})}async function wl(e,n){await ge.videos.put({unitId:e,blob:n})}async function Ru(e){await ge.videos.delete(e)}async function Z2(e){var n;return(n=await ge.scriptOverrides.get(e))==null?void 0:n.markdown}async function ZE(e,n){await ge.scriptOverrides.put({unitId:e,markdown:n})}async function Oy(e){await ge.scriptOverrides.delete(e)}async function Zs(e){var n;return(n=await ge.settings.get(e))==null?void 0:n.value}async function Kc(e,n){await ge.settings.put({key:e,value:n})}async function Ay(e){await ge.settings.delete(e)}let xm=Promise.resolve();function Do(e){const n=xm.then(e,e);return xm=n.then(()=>{},()=>{}),n}function Gc(){return xm.then(()=>{})}async function XE(e,n){await Do(async()=>{const a={...await ge.plans.get(e)??K2(e),values:{...n},updatedAt:Si()};await ge.plans.put(a)})}async function ma(){return(await ge.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function uc(e){return ge.plans.get(e)}async function Kf(e,n,t,a={}){const r=F2(),i={...K2(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Si()}:{}};return await Do(()=>ge.plans.put(i)),i}function X2(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function FE(e,n){return Do(async()=>{const t=await ge.plans.get(e.id)??e,a=F2(),r={...t,id:a,createdAt:Si(),updatedAt:Si(),name:n.name,version:X2(t.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:t.versionFamilyId??t.id,savedAt:Si(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await ge.plans.put(r),r})}async function L0(e,n){return Do(async()=>{const t=await ge.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Si()};return await ge.plans.put(a),a})}async function WE(e){await Do(()=>ge.plans.delete(e))}const Ry="savedat-migration-v1",My="savedat-strict-v2",JE="2026-12-23T10:06:29Z";async function ej(){if(await Zs(Ry)===void 0){const a=await ma();for(const r of a)r.savedAt===void 0&&await ge.plans.update(r.id,{savedAt:r.updatedAt});await Kc(Ry,"done")}if(await Zs(My)===void 0){const a=Date.parse(JE),r=await ma();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await ge.plans.update(i.id,{savedAt:void 0});await Kc(My,"done")}const t=await ma();for(const a of t)a.savedAt===void 0&&await ge.plans.delete(a.id)}function nj(){const e={};for(const n of Mo){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function F2(){return crypto.randomUUID()}const tj="zh";function p(e,n){return e[n]}function W2(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))W2(n);return Object.freeze(e)}const b=W2({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"}},gtm:{channelMixHeading:{zh:"你的通路組合是什麼？",en:"What is your channel mix?"},channelMixEmpty:{zh:"先勾選你要用的通路，下面的欄位會一一出現。",en:"Tick the channels you will use, and their fields appear one by one."},networkRentHeading:{zh:"門市租金（只算自有店）",en:"Store rent (own stores only)"},staffingMarketMain:{zh:"主市場",en:"Main market"},staffingMarketOverseas:{zh:"海外",en:"Overseas"},marketingStaffHeading:{zh:"行銷人員",en:"Marketing staff"},marketingBudgetHeading:{zh:"行銷預算",en:"Marketing budget"},colRole:{zh:"職位",en:"Role"},salesSubtotal:{zh:"銷售人員小計",en:"Sales staff subtotal"},marketingSubtotal:{zh:"行銷人員小計",en:"Marketing staff subtotal"},staffingStrategyTitle:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},staffingStrategyAsk:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},marketingStrategyTitle:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},marketingStrategyAsk:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},chartSalesStaff:{zh:"銷售人員人數",en:"Sales Staff Headcount"},chartMarketingStaff:{zh:"行銷人員人數",en:"Marketing Staff Headcount"},budgetHeading:{zh:"年度行銷預算",en:"Annual Marketing Budget"},productivityHeading:{zh:"產能",en:"Productivity"},resourcesHeading:{zh:"通路資源",en:"Channel Resources"},viewResources:{zh:"資源數",en:"Resources"},viewProductivity:{zh:"產能",en:"Productivity"},viewUnits:{zh:"賣出件數",en:"Units sold"},viewAria:{zh:"切換通路圖表檢視",en:"Switch the channel chart view"},periodAria:{zh:"選擇期間",en:"Choose a period"},netPending:{zh:"系統計算的數字等引擎算好後顯示",en:"Engine-derived numbers appear once the model computes"},netYAxis:{zh:"數量",en:"Quantity"},chartDirect:{zh:"直接銷售",en:"Direct Sales"},chartOnline:{zh:"線上",en:"Online"},chartRetail:{zh:"零售門市",en:"Retail Stores"},chartReseller:{zh:"經銷通路",en:"Reseller Channel"},chartInside:{zh:"內勤銷售",en:"Inside Sales"},chartTotalSales:{zh:"總銷售件數",en:"Total Sales Quantity"},netProdYAxis:{zh:"每月賣出件數",en:"Units sold per month"},netProdEmpty:{zh:"先勾選要部署的通路，產能圖會跟著出現。",en:"Tick the channels you will deploy, and their productivity bars appear."},networkStrategyTitle:{zh:"銷售網絡策略",en:"Sales Network Strategy"},networkStrategyAsk:{zh:"請用少於 200 字說明你的銷售網絡策略。",en:"Explain your Sales Network Strategy in less than 200 words."},fileUpload:{zh:"上傳檔案",en:"Upload file"},fileReplace:{zh:"重新上傳",en:"Replace file"},fileRemove:{zh:"移除",en:"Remove"},fileEmpty:{zh:"尚未上傳檔案",en:"No file uploaded"},bpHeading:{zh:"BP 策略內容",en:"BP Strategy content"},bpHint:{zh:"這頁自動收集這份計畫（此版本）散在各頁的策略說明與已上傳的策略檔案，每段都標上公司、使用者、計畫版本與策略名稱。",en:"This page collects the strategy notes and uploaded files scattered across this plan (this version), each auto-labeled with the company, user, plan version, and strategy name."},bpPreparedBy:{zh:"填寫人",en:"Prepared by"},bpSavedAt:{zh:"儲存時間",en:"Saved at"},bpUnfilled:{zh:"未填",en:"Not filled in yet"}},devteam:{pending:{zh:"人數規劃等收入預測確定後顯示",en:"Headcount plan pending on revenue finalization"},yAxis:{zh:"人數",en:"Headcount"},xAxis:{zh:"期別",en:"Period"},groupY1:{zh:"Y1（四季）",en:"Y1 (quarterly)"},sectionMgmt:{zh:"管理層",en:"Management"},sectionStaff:{zh:"專業人員",en:"Professional staff"},colName:{zh:"名稱",en:"Role name"},colSalary:{zh:"月薪",en:"Monthly salary"},colSpan:{zh:"管理幅度",en:"Span of control"},colPct:{zh:"收入%",en:"% of revenue"},colMode:{zh:"人數來源",en:"Headcount source"},modeManual:{zh:"自己填（手動輸入）",en:"Manual input"},modeAuto:{zh:"系統算（系統輸入）",en:"System input"},legendMS:{zh:"M = 手動輸入（自己填）　S = 系統輸入（系統算）",en:"M = Manual input · S = System input"},chartMgmt:{zh:"管理層人數",en:"Management Headcount"},chartStaff:{zh:"專業人員人數",en:"Professional Staff Headcount"},incomplete:{zh:"人數規劃不完整：系統算的部分等收入預測確定後顯示",en:"Incomplete Headcount plan pending on revenue finalization"},staffSubtotal:{zh:"專業人員小計",en:"Professional staff subtotal"},strategyTitle:{zh:"發展團隊資源策略",en:"Development Team Resources Strategy"},strategyAsk:{zh:"請用少於 200 字說明你的發展團隊資源策略。",en:"Explain your Development Team Resources Strategy in less than 200 words."},strategyTitleSupport:{zh:"支援服務資源策略",en:"Support & Service Resources Strategy"},strategyAskSupport:{zh:"請用少於 200 字說明你的支援服務資源策略。",en:"Explain your Support & Service Resources Strategy in less than 200 words."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"},strategy:{zh:"BP 策略內容",en:"BP Strategy content"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"sales-network":{zh:"網絡",en:"Network"},"sales-staffing":{zh:"團隊",en:"Staffing"},"marketing-resources":{zh:"行銷",en:"Mktg"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Dl(){return ge.users.toArray()}async function kl(e){return ge.users.get(e)}async function Dy(e,n,t,a){return await ge.users.get(e)!==void 0?"exists":(await ge.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}}),"ok")}async function aj(){(await ge.users.toArray()).some(n=>n.role==="admin")||await ge.users.put({username:"Admin",password:"123456",role:"admin"})}async function rj(e,n){await ge.users.update(e,{lang:n})}async function J2(e,n){const t=await kl(e);return t!==void 0&&t.password===n}async function ij(e,n){await ge.users.update(e,{password:n})}async function sj(e,n){await ge.users.update(e,{company:n})}function lj({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=H.useState(""),[i,l]=H.useState(""),[c,f]=H.useState(!1),[m,g]=H.useState(!1);H.useEffect(()=>{let v=!1;return(async()=>(await aj(),v||await Dl()))(),()=>{v=!0}},[]);const x=()=>{(async()=>await J2(a.trim(),i)?n(a.trim()):f(!0))()};return s.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[s.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:s.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),s.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:p(b.brand,e)}),s.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:p(b.home.designedBy,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.startup.name,e),s.jsx("input",{"data-su-user":!0,value:a,onChange:v=>{r(v.currentTarget.value),f(!1)},autoComplete:"username",style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.startup.password,e),s.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:v=>{l(v.currentTarget.value),f(!1)},autoComplete:"current-password",onKeyDown:v=>{v.key==="Enter"&&x()},style:{marginTop:2}})]}),c&&s.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:p(b.startup.wrong,e)}),s.jsx("button",{type:"button","data-su-enter":!0,onClick:x,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:p(b.startup.signIn,e)}),s.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>g(v=>!v),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:p(b.startup.forgot,e)}),m&&s.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:p(b.startup.forgotHint,e)})]})}),s.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:s.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:p(b.home.copyright,e)})})]})}const ex="bpc.lang";function oj(e=nx()){const n=(e==null?void 0:e.getItem(ex))??"";return n==="zh"||n==="en"?n:tj}function ky(e,n=nx()){try{n==null||n.setItem(ex,e)}catch{}}function nx(){return typeof localStorage>"u"?void 0:localStorage}const $i=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援服務資源",en:"Support & Service Resources"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"sales-network",title:{zh:"銷售網絡",en:"Sales Network"},lessons:["s2.01-channel-is-a-promise","s2.02-capacity-not-demand","s2.04-channel-discount","s2.05-own-vs-third-party","s2.07-store-rent-only-own"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"sales-staffing",title:{zh:"業務團隊",en:"Sales Staffing"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.salesStaffing.mainMarket.salesDirector.salary"]},{id:"marketing-resources",title:{zh:"行銷資源",en:"Marketing Resources"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],tx="bpc-backup",ax=1;function uj(e){let n="";for(let a=0;a<e.length;a+=32768)n+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(n)}function cj(e){const n=atob(e),t=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)t[a]=n.charCodeAt(a);return t}function dj(e){const n=t=>String(t).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}.json`}async function fj(){const[e,n,t,a,r]=await Promise.all([ge.users.toArray(),ge.plans.toArray(),ge.settings.toArray(),ge.scriptOverrides.toArray(),ge.videos.toArray()]),i={users:e,plans:n,settings:t,scriptOverrides:a,videos:[]};for(const c of r)if(c.blob!==void 0){const f=new Uint8Array(await c.blob.arrayBuffer());i.videos.push({unitId:c.unitId,blobBase64:uj(f),blobType:c.blob.type,...c.name!==void 0?{name:c.name}:{}})}else i.videos.push({unitId:c.unitId,...c.url!==void 0?{url:c.url}:{},...c.name!==void 0?{name:c.name}:{}});const l={kind:tx,backupVersion:ax,exportedAt:new Date().toISOString(),data:i};return{filename:dj(new Date),json:JSON.stringify(l)}}async function hj(e){var r,i,l,c;const n=JSON.parse(e);if((n==null?void 0:n.kind)!==tx||typeof n.backupVersion!="number"||n.backupVersion>ax)throw new Error("unsupported-backup");const t=n.data,a=(t.videos??[]).map(f=>{if(f.blobBase64!==void 0){const m=cj(f.blobBase64),g=new Blob([m.buffer],{type:f.blobType??"application/octet-stream"});return{unitId:f.unitId,blob:g,...f.name!==void 0?{name:f.name}:{}}}return{unitId:f.unitId,...f.url!==void 0?{url:f.url}:{},...f.name!==void 0?{name:f.name}:{}}});return await ge.transaction("rw",ge.users,ge.plans,ge.settings,ge.scriptOverrides,ge.videos,async()=>{await Promise.all([ge.users.clear(),ge.plans.clear(),ge.settings.clear(),ge.scriptOverrides.clear(),ge.videos.clear()]),await Promise.all([ge.users.bulkAdd(t.users),ge.plans.bulkAdd(t.plans),ge.settings.bulkAdd(t.settings),ge.scriptOverrides.bulkAdd(t.scriptOverrides),ge.videos.bulkAdd(a)])}),{users:((r=t.users)==null?void 0:r.length)??0,plans:((i=t.plans)==null?void 0:i.length)??0,settings:((l=t.settings)==null?void 0:l.length)??0,scriptOverrides:((c=t.scriptOverrides)==null?void 0:c.length)??0,videos:a.length}}const mj="@session",rx="bp-session-v1",Tl=b.handouts.titles,yo=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:Tl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:Tl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:Tl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:Tl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:Tl[4]}];function ko({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),l=(n??"").trim();return l===""?null:s.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&s.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",s.jsx("span",{"data-identity-user":!0,children:l})]})}const pj=`---
id: s1.02-bundling
session: 1
order: 1
title:
  zh: 捆綁決策
  en: The Bundling Decision
drivers:
  - product.stream.1.element.mainProduct.price
runtimeMinutes: 6
learningOutcome:
  zh: 能判斷一個價格數字裡混了幾個元素，並說明捆綁會把毛利率拉到錯誤的區間
  en: Can tell how many elements are hidden inside one price figure, and explain that bundling drags the gross margin into the wrong band
selfCheck:
  question:
    zh: 定價 12,000 元，裡面含兩年的到場服務。service 這個 element 的 price 填 0，會發生什麼事？
    en: The price is 12,000 and includes two years of on-site service. The service element's price is left at 0. What happens?
  options:
    - zh: 沒關係，總收入是對的
      en: It is fine, total revenue is still correct
    - zh: 全部收入都用 mainProduct 的毛利率計算，毛利會被高估
      en: All revenue gets mainProduct's gross margin, so gross profit is overstated
    - zh: 模型會自動把服務成本抓出來
      en: The model extracts the service cost automatically
  answerIndex: 1
  explanation:
    zh: 毛利率是依 element 取值（MODEL-SPEC §4.1）。service 的價格填 0，代表那部分收入不存在，整包收入都用 mainProduct 的毛利率算。服務實際毛利較低，所以毛利被高估。
    en: Gross margin is read per element (MODEL-SPEC §4.1). A zero price on service means that revenue does not exist, so the whole bundle gets mainProduct's margin. Service margin is lower, so gross profit is overstated.
---

## 一個錯誤的決定

一個團隊賣機台，定價 12,000 元。這個價格含兩年的到場維修。

他們把 12,000 全部填在 \`mainProduct.price\`。\`service\` 這個 element 的價格填 0，理由是「客戶沒有單獨買服務」。

毛利率填 0.85，因為「我們是軟體公司」。

模型第 3 年顯示毛利 4.1 億。他們用這個數字去談融資。

盡職調查時，會計把兩年的到場人力成本拉出來，一年 6,000 萬。那 0.85 的毛利率裡，從來沒有這 6,000 萬。

問題不是毛利率填太高。問題是這個毛利率對應的 element 裡，被塞進了不該在裡面的東西。

## 這一欄在做什麼

\`product.stream.1.element.mainProduct.price\` 是 Y1 的單價。

這一欄真正的決定不在數字大小。決定是：這個價格裡包含幾個 element。

模型把每個 stream 拆成三個捆綁元素（MODEL-SPEC §1）：

- \`mainProduct\`：主產品
- \`service\`：服務
- \`thirdParty\`：轉售別人的東西

三個元素各有各的價格、各有各的毛利率、各有各的折扣。

捆綁就是把兩個元素的錢收進一個價格數字。這樣做在商業上常常是對的。客戶不想分開買。

但模型不知道你把什麼混在一起了。它只會照你填的 element 分。

一個具體例子。定價 12,000 元含兩年服務：

- 錯誤做法：\`mainProduct.price\` = 12,000，\`service.price\` = 0。
- 正確做法：\`mainProduct.price\` = 10,000，\`service.price\` = 2,000。總收入一樣是 12,000。

差別在毛利率。§4.1 規定毛利率是「依 element、依年度」取值。第二種做法下，那 2,000 元會用服務的毛利率計算，而不是軟體的毛利率。

## 它在模型裡接到哪裡

\`\`\`
mainProduct.price → 收入 → 毛利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 收入：\`docs/MODEL-SPEC.md\` §3.2。公式是 \`revenue = units × price × (1 − discount) / contractTerm\`。\`price\` 會再乘上年度漲價的累計因子。
- 毛利：§4.1。毛利率依 element 與年度取值。
- 安裝基數（決定 \`units\` 是多少）：§2.2 與 §2.3。
- 合約期切換：§3.1。

注意一個原模型的不一致（§4.2）：\`online\`、\`store\`、\`channel\` 這三個通路的毛利，是用 Y1 的 \`basePrice\` 重算的，沒有乘年度漲價因子。所以從第 2 年起，這三個通路顯示的毛利率會偏離你輸入的數字。這是原模型的既有行為，不是你的操作錯誤。

## 別人填多少

registry 對 \`price\` 這個欄位**沒有** benchmark。定價沒有客觀參考值，只有你的客戶說了算。

但捆綁決策真正影響的是毛利率，而 \`grossMargin.1\` 有 benchmark 區間。這些數字尚未驗證，請用你自己的實際數據取代：

- 軟體：\`0.70–0.90\`
- 服務：\`0.30–0.55\`
- 轉售：\`0.05–0.20\`

三個區間差很多。這正是為什麼把服務塞進主產品會影響結果。

registry 對 \`price\` 本身沒有區間。這個數字需要你自己找數據。

## 三個常見錯誤

1. 把服務塞進主產品的價格，然後用軟體的毛利率算整包。後果：毛利高估，而且高估的部分剛好是你最剛性的現金成本。
2. 拆得很細，但每個 element 填同一個毛利率。後果：等於沒拆，還多了維護成本。
3. 折扣填在全部數量上。後果：§1.1 規定折扣只扣在第三方子通路的數量上，自有通路不扣。你這樣填會低估自有通路收入。

## 動手做

找出你定價裡藏著的第二個元素。多數公司都有：安裝、教育訓練、保固、耗材、抽成。

把它拆成獨立的 element，給它自己的 \`price\` 與 \`grossMargin.1\`。總定價保持不變。

看第 1 年毛利變多少。對照上面服務與軟體的區間，你應該能看到毛利明顯下降。那個下降的數字，才是你原本藏起來的成本。

## 自我檢測

定價 12,000 元含兩年服務，\`service.price\` 填 0，會發生什麼事？

- 沒關係，總收入是對的
- 全部收入都用 mainProduct 的毛利率計算，毛利會被高估
- 模型會自動把服務成本抓出來

答案：第二個。

毛利率依 element 取值（MODEL-SPEC §4.1）。service 的價格填 0，那部分收入在模型裡就不存在，整包都用主產品的毛利率算。服務實際毛利較低，所以毛利被高估。
`,vj=`---
id: s1.03-margin-is-a-choice
session: 1
order: 2
title:
  zh: 毛利是決策，不是結果
  en: Gross Margin Is a Decision, Not a Result
drivers:
  - product.stream.1.element.mainProduct.grossMargin.1
runtimeMinutes: 6
learningOutcome:
  zh: 能說明毛利率在模型裡是輸入值而非計算結果，並指出第 2 年起三個通路的顯示毛利率會偏離輸入值
  en: Can explain that gross margin is an input in this model rather than a computed result, and identify the three channels whose displayed margin drifts from the input from year 2 onward
selfCheck:
  question:
    zh: 在這個模型裡，毛利率是怎麼來的？
    en: In this model, where does gross margin come from?
  options:
    - zh: 用成本除以收入算出來的
      en: It is computed by dividing cost by revenue
    - zh: 你自己輸入的，模型用它去算毛利金額
      en: You type it in, and the model uses it to compute gross profit
    - zh: 從同產業的平均數字自動帶入
      en: It is auto-filled from an industry average
  answerIndex: 1
  explanation:
    zh: 這個模型沒有成本明細。毛利率是輸入值（grossMargin.1 到 grossMargin.5），模型用「毛利 = 收入 × 毛利率」算出毛利金額（MODEL-SPEC §4.1）。你填多少，模型就承認多少。
    en: The model has no cost detail. Gross margin is an input (grossMargin.1 to grossMargin.5) and the model computes gross profit as revenue times margin (MODEL-SPEC §4.1). Whatever you type, the model accepts.
---

## 一個錯誤的決定

一個團隊做硬體加訂閱。硬體每台材料與組裝成本 9,000 元，售價 12,000 元。

他們在 \`grossMargin.1\`（第 1 年毛利率）填 0.85。

理由寫在備忘稿：「同產業上市公司毛利率 85%。」

問題是那些上市公司賣的是純軟體。這個團隊 70% 的收入來自硬體。

模型第 5 年顯示毛利 3.4 億。EBITDA（稅前息前折舊攤銷前獲利，簡單講就是營運賺不賺錢）看起來很漂亮。

實際的硬體毛利率是 12,000 分之（12,000 − 9,000），等於 0.25。差 0.60。

這個模型不會擋你。它沒有成本欄位，也沒有任何檢查會說「0.85 對硬體不合理」。你填 0.85，它就給你 0.85 的毛利。

## 這一欄在做什麼

\`product.stream.1.element.mainProduct.grossMargin.1\` 是第 1 年主產品的毛利率。

重點：在這個模型裡，毛利率是**輸入值**，不是計算結果。

模型沒有成本明細表。它只做一件事（MODEL-SPEC §4.1）：

\`\`\`
毛利金額 = 收入 × 毛利率
\`\`\`

所以毛利率不是「你的業務結果」。它是「你希望模型承認的假設」。

這不代表它可以亂填。它是一個決策，因為它決定了你有多少空間去養其他部門。

一個具體例子。同樣 1 億收入：

- 毛利率填 0.85，你有 8,500 萬去付薪資、行銷、研發。
- 毛利率填 0.25，你只有 2,500 萬。

第二個數字下，你的研發團隊可能只能有一半的人。這才是毛利率的意義：它決定了你能僱幾個人、能燒多久。

## 它在模型裡接到哪裡

\`\`\`
grossMargin.1 → 毛利 → EBITDA → 淨利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 毛利率依年度取值：\`docs/MODEL-SPEC.md\` §4.1。\`grossMargin.1\` 用在 Y1，\`.2\` 用在 Y2，以此類推。
- 毛利有兩條路徑：§4.2。
- 收入：§3.2。安裝基數：§2.2、§2.3。

§4.2 那兩條路徑很重要，你要知道你的收入走哪一條：

- \`renewal\` 與 \`direct\` 通路：毛利 = 收入 × 毛利率。你填的毛利率會被忠實執行。
- \`online\`、\`store\`、\`channel\` 通路：模型從數量重算毛利，再扣掉第三方抽成或經銷折扣。

第二條路徑有一個原模型的缺陷（§4.2 已標注）：它用的是 Y1 的 \`basePrice\`，**沒有**乘上年度漲價因子。

後果：從第 2 年起，這三個通路顯示的毛利率會偏離你輸入的數字。如果你同時又在漲價（s1.04），偏離會更大。這不是你的錯，但它會讓你的報表看起來自相矛盾。

## 別人填多少

以下區間來自 registry，全部標記為未驗證。這些數字尚未驗證，請用你自己的實際數據取代：

- 軟體：\`0.70–0.90\`
- 服務：\`0.30–0.55\`
- 轉售：\`0.05–0.20\`

三個區間不重疊。這代表一件事：先決定這個 element 屬於哪一類，毛利率才有意義。

如果你的業務是硬體加訂閱，你不該只填一個毛利率。拆成兩個 element，各填各的（見 s1.02）。

registry 只有 \`grossMargin.1\` 有 benchmark。\`grossMargin.2\` 到 \`.5\` 沒有區間可參考，那個區間需要你自己找數據。

## 三個常見錯誤

1. 拿純軟體公司的毛利率套到含硬體的業務。後果：毛利高估，後續所有部門預算都建立在一個不存在的錢包上。
2. 五個年度填同一個毛利率，假設規模會帶來效率。後果：如果第 2 年有漲價，§4.2 第二條路徑會讓 online、store、channel 的實際毛利率往下掉，而你沒有在任何地方記錄這件事。
3. 只填一個毛利率給整條 stream。後果：你把 0.85 的軟體和 0.25 的硬體混成一個數字，兩個都看不到。

## 動手做

先算你自己的毛利率。用你的實際成本，不用同業的。

然後把 \`grossMargin.1\` 從你原本填的數字往下調 0.10。看 EBITDA 從正轉負落在第幾年。

那個年份就是你的真實生存線。如果它比你預期的早很多，你需要的不是更好的毛利率數字，而是更少的固定成本。

## 自我檢測

在這個模型裡，毛利率是怎麼來的？

- 用成本除以收入算出來的
- 你自己輸入的，模型用它去算毛利金額
- 從同產業的平均數字自動帶入

答案：第二個。

模型沒有成本明細。毛利率是輸入值，模型用「毛利 = 收入 × 毛利率」算金額（MODEL-SPEC §4.1）。你填多少，模型就承認多少。
`,yj=`---
id: s1.04-price-level-vs-trajectory
session: 1
order: 3
title:
  zh: 定價：水準 vs. 軌跡
  en: Pricing — Level vs. Trajectory
drivers:
  - product.stream.1.element.mainProduct.priceChange.2
runtimeMinutes: 6
learningOutcome:
  zh: 能用手算說明漲價是累計相乘，並比較調整定價水準與調整漲價軌跡對第 5 年的不同影響
  en: Can hand-compute cumulative price escalation and compare how changing the price level versus the escalation path affects year 5
selfCheck:
  question:
    zh: Y1 定價 12,000 元，Y2 到 Y5 每年都漲 10%。第 5 年的單價是多少？
    en: Y1 price is 12,000 and you raise 10% each year from Y2 to Y5. What is the unit price in Y5?
  options:
    - zh: 16,800 元
      en: 16,800
    - zh: 17,569.2 元
      en: 17,569.2
    - zh: 17,200 元
      en: 17,200
  answerIndex: 1
  explanation:
    zh: 漲價是累計相乘，不是相加（MODEL-SPEC §3.2）。Y5 經過 Y2、Y3、Y4、Y5 四次漲價：12,000 × 1.10 的四次方 = 12,000 × 1.4641 = 17,569.2。用相加會得到 16,800，少 769.2。
    en: Escalation compounds, it does not add (MODEL-SPEC §3.2). Y5 sits after four raises: 12,000 × 1.10^4 = 12,000 × 1.4641 = 17,569.2. Adding instead gives 16,800, short by 769.2.
---

## 一個錯誤的決定

一個 SaaS 團隊定價每年 12,000 元。財務模型裡，Y2 到 Y5 的漲價都填 0.10。

他們在董事會報告寫：「五年後單價漲 40%。」

實際上是 46.4%。

12,000 × 1.10 的四次方 = 17,569.2 元。不是 12,000 × 1.40 = 16,800 元。

每台差 769.2 元。賣 5 萬台，差 3,846 萬。

這個錯誤的方向對董事會是壞消息還是好消息？兩個都不是。它是噪音。真正的問題是：這個團隊從來沒有想過「該不該漲價」，他們只是複製了別人模型裡的 0.10。

## 這一欄在做什麼

\`product.stream.1.element.mainProduct.priceChange.2\` 是第 2 年的漲價幅度。

定價有兩個完全不同的決策，很多團隊把它們混在一起：

- **水準**：\`price\`，今年一台賣多少。這是 \`price\` 那一欄（s1.02）。
- **軌跡**：\`priceChange.2\` 到 \`.5\`，未來每年漲多少。這是這一欄。

模型的公式（MODEL-SPEC §3.2）：

\`\`\`
price[m] = basePrice × Π (1 + priceChange[y])，y 從 2 到該月所在年度
\`\`\`

\`Π\` 是連乘。所以漲價會複利。

自己算一次。基準定價 12,000 元：

| 年度 | 累計因子 | 單價 |
|---|---|---|
| Y1 | 1 | 12,000 |
| Y2 | 1.10 | 13,200 |
| Y3 | 1.10 × 1.10 = 1.21 | 14,520 |
| Y4 | 1.331 | 15,972 |
| Y5 | 1.4641 | 17,569.2 |

三個要點：

1. Y1 沒有漲價欄。\`priceChange\` 只有 Y2 到 Y5 四個值。原模型就是這樣（§3.2，來源 T1 \`E\` 到 \`H\` 欄）。
2. 漲價只影響新計算的單價，對訂閱型業務（\`contractTerm\` = 12），整個安裝基數都按新單價計費。所以漲價的槓桿很大。
3. 水準與軌跡可以換算。每年漲 10%，效果等於在第 5 年把單價調高 46.4%（12,000 變 17,569.2）。換句話說，一次把 \`price\` 從 12,000 調到 17,569.2，和第 2 年起每年漲 10%，第 5 年的單價完全一樣。但兩者的現金流形狀完全不同：前者第 1 年就拿到錢，後者要等到第 2 年。

## 它在模型裡接到哪裡

\`\`\`
priceChange.2 → 單價 → 收入 → 毛利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 收入與漲價累計：\`docs/MODEL-SPEC.md\` §3.2。
- 訂閱型業務用安裝基數當數量：§3.1。安裝基數本身見 §2.2、§2.3。
- 毛利：§4.1、§4.2。

一個要注意的坑（§4.2）：\`online\`、\`store\`、\`channel\` 三個通路的毛利是用 Y1 的 \`basePrice\` 算的，**沒有**乘漲價因子。

後果：你漲價，這三個通路的**收入**會漲，但**毛利**不會跟著漲。收入被漲價因子放大，毛利沒有。依 §4.3，顯示的毛利率是毛利除以收入，所以分母變大、數字被稀釋。從第 2 年起，這三個通路顯示的毛利率會**低於**你輸入的數字。這是原模型的既有不一致。

## 別人填多少

以下區間來自 registry，尚未驗證，請用你自己的實際數據取代：

- \`priceChange.2\`：\`-0.05 – 0.10\`

這個區間包含負數。負數代表降價。硬體與消費性產品的價格通常逐年下滑，所以負值是正常且誠實的填法。

但要注意一個衝突：registry 有一條 \`range01\` 規則，對任何 percent 欄位，只要值小於 0 就會報 error。這代表目前你填不進負的漲價幅度。這是 registry 內部兩條規則互相矛盾，不是你的問題。遇到時先填 0，並在備註記下你實際想填的負值。

另一個警告：registry 有一條 \`renewalVsPrice\` 規則。如果你把 \`priceChange.2\` 填超過 0.10，同時 \`renewalRate\` 高於預設值，系統會跳出警告。這是在提醒你：漲價通常會讓客戶不續約。

## 三個常見錯誤

1. 把漲價想成相加而不是相乘。後果：第 5 年單價低估，而且誤差隨年度擴大。
2. 五個年度都填 0，理由是「不確定能不能漲」。後果：你的名目收入完全沒有通膨保護，第 5 年的實質收入被稀釋，但報表上看不出來。
3. 漲價但沒有同時下修 \`renewalRate\`。後果：你假設客戶完全無感，這在訂閱型業務幾乎不可能成立。

## 動手做

先做一個對照。把你的 \`price\`（水準）調高 46.4%，其他全部不動。記下第 1 年與第 5 年的總收入。

回到原值。這次把 \`priceChange.2\` 到 \`.5\` 全部填 0.10。再看同兩年。

第 5 年兩個數字應該一樣，因為累計因子都是 1.4641。第 1 年完全不同：調水準的那一個變好 46.4%，調軌跡的那一個完全不動，因為 \`priceChange\` 從 Y2 才開始生效。

這就是水準與軌跡的差別。缺錢的公司改水準，不缺錢的公司改軌跡。

## 自我檢測

Y1 定價 12,000 元，Y2 到 Y5 每年漲 10%。第 5 年單價是多少？

- 16,800 元
- 17,569.2 元
- 17,200 元

答案：第二個。

漲價是累計相乘（MODEL-SPEC §3.2）。Y5 經過四次漲價：12,000 × 1.10 的四次方 = 17,569.2。相加會得到 16,800，少 769.2。
`,gj=`---
id: s1.05-net-realization
session: 1
order: 4
title:
  zh: 淨收入實現率
  en: Net Revenue Realization
drivers:
  - product.stream.1.element.mainProduct.onlineCommission
runtimeMinutes: 5
learningOutcome:
  zh: 能說明抽成與折扣只扣在第三方子通路的數量上，並算出名目收入與實際入帳收入的差距
  en: Can explain that commissions and discounts apply only to third-party sub-channel volumes, and compute the gap between gross and booked revenue
selfCheck:
  question:
    zh: online 通路有 own site 與 3rd-party sites 兩個子通路。onlineCommission 填 0.20，誰會被扣？
    en: The online channel has two sub-channels: own site and third-party sites. onlineCommission is 0.20. Who gets reduced?
  options:
    - zh: 兩個子通路都扣 20%
      en: Both sub-channels are reduced by 20%
    - zh: 只有 3rd-party sites 的數量被扣，own site 不扣
      en: Only third-party site volumes are reduced, own site is not
    - zh: 都不扣，抽成從毛利扣
      en: Neither, the commission comes out of gross profit
  answerIndex: 1
  explanation:
    zh: MODEL-SPEC §1.1 明確寫：折扣只扣在第三方子通路的數量上，不扣自有通路。來源儲存格 I78 對 own site 用原數量，對 3rd-party sites 乘 (1 − onlineCommission)。
    en: MODEL-SPEC §1.1 states discounts apply only to third-party sub-channel volumes, not owned channels. Source cell I78 uses raw volume for own site and multiplies third-party volume by (1 − onlineCommission).
---

## 一個錯誤的決定

一個團隊賣 1,000 台，單價 12,000 元。名目收入 1,200 萬。

其中 600 台從自己的官網賣，400 台從第三方平台賣。平台抽成 20%。

他們在模型裡把 \`onlineCommission\`（線上抽成率）填 0.20，然後用 1,200 萬去做後續的費用預算。

實際入帳：

\`\`\`
own site:      600 × 12,000            =  7,200,000
3rd-party:     400 × 12,000 × 0.80     =  3,840,000
合計                                    = 11,040,000
\`\`\`

名目 1,200 萬，入帳 1,104 萬。差 96 萬，也就是 8%。

他們預算了 1,200 萬的支出能力。這 96 萬的缺口，在第 4 個月變成付不出來的薪資。

## 這一欄在做什麼

\`product.stream.1.element.mainProduct.onlineCommission\` 是第三方線上平台抽走的比例。

這一欄衡量的是淨收入實現率。白話說：你開出去的發票，最後有百分之幾變成你銀行的錢。

模型的通路與折扣對應（MODEL-SPEC §1.1）：

| 通路 | 自有子通路 | 第三方子通路 | 折扣來源 |
|---|---|---|---|
| \`renewal\` | 全部 | 無 | 無折扣 |
| \`direct\` | 本地 + 海外直銷 | 無 | 無折扣 |
| \`online\` | own site | 3rd-party sites | \`onlineCommission\` |
| \`store\` | own store | 3rd-party stores | \`storeCommission\` |
| \`channel\` | reseller | 無 | \`resellerDiscount\` |

關鍵規則只有一句：**折扣只扣在第三方子通路的數量上，不扣自有通路。**

來源儲存格 \`I78 = IF($Q$11=1, I18 + I20*(1-$O$11), I17 + I19*(1-$O$11))\`。可以看到 \`I18\`（own site）是原值，只有 \`I20\`（3rd-party）乘了 \`(1 − 0.20)\`。

所以這一欄不是「我的平均折扣多少」。它是「我每賣一台給平台，被剝走多少」。

## 它在模型裡接到哪裡

\`\`\`
onlineCommission → 有效數量 → 收入 → 毛利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 折扣只扣第三方子通路：\`docs/MODEL-SPEC.md\` §1.1。
- 收入：§3.2，\`revenue = units × price × (1 − discount) / contractTerm\`。
- 毛利：§4.2 第二條路徑。online 通路的毛利公式是
  \`(units_ownSite + units_3rdSite) × basePrice × margin − units_3rdSite × basePrice × onlineCommission\`。
- 數量從哪來：§2.1 新增、§2.2 續約、§2.3 基數累計。

注意一個容易看錯的地方：在 §4.2 的毛利公式裡，抽成是扣在**數量乘單價**上，不是扣在毛利上。所以抽成對毛利的侵蝕是直接的、全額的。

## 別人填多少

registry 對 \`onlineCommission\` **沒有** benchmark。

Session 1 的 T1 registry 只有三個欄位有 benchmark 區間：\`renewalRate\`、\`grossMargin.1\`、\`priceChange.2\`。其他欄位一律留空，因為我們不肯編數字。Session 2/3 另有自己的，不在本節範圍。

這一欄的數字不需要別人告訴你。你的平台後台就有。把它抄下來。

## 三個常見錯誤

1. 把抽成填在全部數量上，包含自有官網。後果：低估自有通路收入，然後把資源從最賺錢的通路移走。
2. 只填 \`onlineCommission\`，忘了 \`storeCommission\` 與 \`resellerDiscount\` 是另外三個獨立的欄位（§1.1）。後果：門市與經銷通路的收入全部高估。
3. 用名目收入做現金規劃。後果：費用預算建立在收不到的錢上。

## 動手做

算你自己的淨收入實現率。

把你各通路過去 12 個月的「開價金額」和「實際入帳金額」兩欄寫下來。後者除以前者。

如果這個比值低於 0.90，你的 \`onlineCommission\`、\`storeCommission\`、\`resellerDiscount\` 三欄一定有人填太低。

然後在模型裡把這三欄調到你算出來的實際水準，看第 1 年 EBITDA（稅前息前折舊攤銷前獲利）變多少。多數團隊會在這裡第一次看到自己的業務其實不賺錢。

## 自我檢測

\`onlineCommission\` 填 0.20，own site 與 3rd-party sites 誰會被扣？

- 兩個都扣 20%
- 只有 3rd-party sites 的數量被扣，own site 不扣
- 都不扣，抽成從毛利扣

答案：第二個。

MODEL-SPEC §1.1：折扣只扣在第三方子通路的數量上。來源儲存格 \`I78\` 對 own site 用原數量，只有 3rd-party 乘 \`(1 − onlineCommission)\`。
`,bj=`---
id: s1.06-renewal-math
session: 1
order: 5
title:
  zh: 黏著度：安裝基數數學
  en: Stickiness — The Installed-Base Math
drivers:
  - product.stream.1.renewalRate
runtimeMinutes: 8
learningOutcome:
  zh: 能用手算表格算出任一個月的續約數與安裝基數，並說明延遲是一個合約期（T 個月）與「讀上一期的新增加上一期的續約」這兩個規則
  en: Can hand-compute renewal volume and installed base for any month using a table, and explain that the lag is one contract term (T months) and that renewal reads the adds plus the renewals from one term back
selfCheck:
  question:
    zh: 續約率 0.50，第 3 個月新增 120 台。第 15 個月的續約數是多少？
    en: Renewal rate is 0.50 and month 3 adds 120 units. What is renewal volume in month 15?
  options:
    - zh: '60'
      en: '60'
    - zh: '840'
      en: '840'
    - zh: '0'
      en: '0'
  answerIndex: 0
  explanation:
    zh: 這一題沿用本節的年約，合約期 T = 12。MODEL-SPEC §2.2：m 大於 T 時，renewal[m] = ( 新增[m − T] + renewal[m − T] ) × 續約率。第 15 月看第 3 月：新增 120，第 3 月還在第 1 年、續約是 0，所以 (120 + 0) × 0.50 = 60。840 是「0.50 乘整個安裝基數」的算法（0.50 × 1,680），模型不是這樣算的。
    en: This question uses the yearly contract from this section, so T = 12. MODEL-SPEC §2.2: for m > T, renewal[m] = ( adds[m − T] + renewal[m − T] ) × renewalRate. Month 15 looks at month 3: adds are 120, and month 3 is still inside year 1 so its renewal is 0, giving (120 + 0) × 0.50 = 60. The 840 figure comes from multiplying the whole installed base (0.50 × 1,680), which is not how the model works.
---

## 一個錯誤的決定

一個團隊把 \`renewalRate\`（續約率）填 0.95。

理由寫在備忘稿：「我們的產品很好，客戶不會走。」

他們以為這個數字的意義是：安裝基數裡有 95% 每年會再付一次錢。

模型第 5 年顯示年收入 8,000 萬。

兩個地方錯了，而且都錯在對公式的理解，不是對產品的判斷。

第一，第 1 年的續約收入是 0。一元都沒有。

第二，續約不是對整個安裝基數計算，只對「一個合約期前那一批新增，加上那一批當時帶出來的續約」計算。

下一節的表格會把這兩件事算給你看。

## 這一欄在做什麼

\`product.stream.1.renewalRate\` 是續約率。

模型的公式只有兩行（MODEL-SPEC §2.2）。\`T\` 是這條 stream 的合約期（\`contractTerm\`），不是常數：

\`\`\`
renewal[m] = 0                                                  當 m ≤ T
renewal[m] = ( Σ 新增[m − T] + renewal[m − T] ) × renewalRate   當 m > T
\`\`\`

第二項 \`renewal[m − T]\` 是這一段的重點：**上一期續約過的那批，這一期的續約要把他們再算一次。** 少了這一項，續約只是「把舊客戶重新數一遍」；有了這一項，續約會自己再生續約。

引擎的陣列從 0 開始存、月份從 1 開始數，所以同一條式子在 \`src/engine/installed-base.ts\` 裡長這樣：

\`\`\`
renewal[m − 1] = ( adds.total[m − T − 1] + renewal[m − T − 1] ) × renewalRate
\`\`\`

等號右邊那兩項都指向第 \`m − T\` 個月：一個是那個月的**新增**，一個是那個月的**續約**。本節往下用月份編號（第 1 個月就寫 \`1\`），所以同一格寫成 \`renewal[m − T]\`。兩個寫法差的那個 \`1\` 是編號起點不同，不是兩種算法。

v6.2 只收 12 個月，所以原式把 \`T\` 寫死成 12。本專案開放 1 到 60 的整數月數之後，延遲跟著 \`T\` 走：\`T = 6\` 的計畫第 7 個月就有續約，\`T = 24\` 要到第 25 個月。本節下面的算例用 \`T = 12\`，所以第 1 年仍然一元續約都沒有。

\`Σ 新增\` 是該收入流全部 6 條通路的新增加總（direct、ownSite、3rdSite、ownStore、3rdStore、reseller）。來源儲存格 \`U15\`。

三個規則，讀的時候都會錯過：

1. **延遲是一個合約期。** 第 1 到第 \`T\` 個月，續約數一律是 0。本節算例 \`T = 12\`，所以第 1 年完全沒有續約；\`T = 6\` 的話第 7 個月就開始有。
2. **只看一個合約期前那一個月。** 看的是那個月的「新增加續約」，不是看整個安裝基數。
3. **第 \`2T + 1\` 個月之後，續約會自己再生續約。** 前 \`2T\` 個月裡，\`m − T\` 那個月的續約還是 0，所以第二項看不見；過了 \`2T\`，它開始有值，而且往後每一期都在滾。

第 3 條用具體數字看比較快。每月新增固定 100、續約率 0.80、\`T = 12\`，把引擎的值和「只看新增」那條式子並排：

| 月 | 引擎算的 | 只看新增會算 | 差幾倍 |
|---|---|---|---|
| m13 | 80.00 | 80.00 | 1.000 倍 |
| m24 | 80.00 | 80.00 | 1.000 倍 |
| m25 | 144.00 | 80.00 | 1.800 倍 |
| m37 | 195.20 | 80.00 | 2.440 倍 |
| m49 | 236.16 | 80.00 | 2.952 倍 |

第 25 個月是第一個分歧月。到第 49 個月，舊式子只剩實際值的三分之一不到——2.952 倍那個數正好是 1 + 0.8 + 0.64 + 0.512，也就是續約被自己滾了四層。續約率越高，這個差距越大。

現在自己算。設定：一個收入流，續約率 0.50。

每月新增數（6 條通路加總後的單一數字）：

- 第 1 月 40，第 2 月 80，第 3 到 12 月每月 120
- 第 13 到 15 月每月 200

第 1 到 9 月的新增加總：40 + 80 + 120 × 7 = 960。

安裝基數的規則（§2.3）：\`安裝基數[m] = 安裝基數[m − 1] + 新增[m] − 新增[m − T]\`。

這是一個滾動 \`T\` 個月視窗，不是純累計。每個客戶只待一個合約期：\`T = 12\` 時，第 13 個月要把第 1 個月那批扣掉，因為他們的合約到期了。沒續約的離開視窗，續約的經續約那條線重新進來。\`m ≤ T\` 時還沒有東西到期，扣減項是 0，所以前 12 個月看起來像純累計。

手算表格：

| 月 | 新增數 | 續約數 | 安裝基數 |
|---|---|---|---|
| m10 | 120 | 0 | 1,080 |
| m11 | 120 | 0 | 1,200 |
| m12 | 120 | 0 | 1,320 |
| m13 | 200 | 20 | 1,480 |
| m14 | 200 | 40 | 1,600 |
| m15 | 200 | 60 | 1,680 |

每一格都可以驗算：

- **續約數** = （一個合約期前那一個月的新增 + 那個月的續約）× 0.50，本例 \`T = 12\`。
  m13 看 m1：(40 + 0) × 0.50 = 20。m14 看 m2：(80 + 0) × 0.50 = 40。m15 看 m3：(120 + 0) × 0.50 = 60。
  這三行的第二項都是 0，因為 m1 到 m3 還在第 1 年，那時候續約還沒開始。
- **m10 到 m12 的續約數是 0**，因為 \`m − T\` 小於等於 0，還不存在。§2.2 規定 \`m ≤ T\` 時續約為 0，本例 \`T = 12\`。
- **安裝基數** = 上月安裝基數 + 本月新增 − 一個合約期前那個月的新增。
  m10 = 960 + 120 = 1,080。m11 = 1,080 + 120 = 1,200。m12 = 1,200 + 120 = 1,320。
  這三行還沒有東西出視窗，因為 \`m − T\` 還小於等於 0。
  從 m13 開始扣：m13 = 1,320 + 200 − 40 = 1,480（第 1 個月那批 40 到期）。m14 = 1,480 + 200 − 80 = 1,600。m15 = 1,600 + 200 − 120 = 1,680。

現在看 m15 這一列。安裝基數 1,680，續約數只有 60。

60 ÷ 1,680 = 3.6%。

如果你以為 0.50 代表一半的基數會回來，你會預期 840。實際是 60。差了 14 倍。

這 14 倍就是這個欄位最容易被誤解的地方。

上面那張表停在 m15，還在 \`2T = 24\` 以內，所以第二項一直是 0，讀者看不出公式還有後半段。往下再算十個月：m25 看的是 m13，那個月新增 200、續約 20，所以 m25 的續約是 (200 + 20) × 0.50 = 110，不是只看新增會算的 100。從這裡開始，續約那條線自己會滾自己。

最後一個細節，關於年度怎麼顯示（§0）：年度欄通常是該年 12 個月相加。但安裝基數是例外，它的年度值 = 該年最後一個月的值，因為它是存量不是流量。所以第 1 年的安裝基數顯示 1,320（m12 的值），不是 12 個月的加總。

## 它在模型裡接到哪裡

\`\`\`
續約率 → 續約數 ──────────────→ 收入 → 毛利 → 自由現金流 → 企業價值
新增數 → 安裝基數 ────────────→ 收入
                （續約數不會進安裝基數）
\`\`\`

那個括號講的是**新增那條線**的基數，仍然正確：工作簿 row 14 那類基數列的視窗讀的是新增列，不是續約列。但「基數」這個詞在模型裡有兩種，不要混：

- **新增那條線的安裝基數**：只吃新增，續約數不進去。括號那句講的是這一種。
- **續約通路自己的基數**：\`term > 1\` 時存在，是續約量的滾動 \`T\` 個月視窗，而且 \`term > 1\` 時續約收入照它計價（工作簿 \`U70 = IF(Q11=1, U15, U14)\`）。它不吃新增，也不回頭改變第一種。

逐條規則出處：

- 續約數：\`docs/MODEL-SPEC.md\` §2.2。延遲是一個合約期 \`T\`，對第 \`m − T\` 個月計算，取的是那個月的「新增加續約」；本節算例 \`T = 12\`。
- 安裝基數：§2.3。各通路各自累計，\`installedBase[m] = installedBase[m − 1] + newAdds[m] − newAdds[m − T]\`。
- 續約通路自己的基數：§2.4 與 N4.9b。\`term > 1\` 時續約收入照 \`renewalBase\`（續約量的滾動 \`T\` 個月視窗）計價，\`term = 1\` 時照續約量本身。
- 收入用哪個數量：§3.1。\`contractTerm\` = 1 用當月新增數，大於 1 用安裝基數。合約期接受 1 到 60 的整數月數，0、負數、半個月、61 以上會被模型擋掉。v6.2 只收 1 和 12，本專案刻意放寬，柵欄留著。
- 收入金額：§3.2。

還有一件事必須說清楚，不要美化。

**引擎的基數是滾動 \`T\` 個月視窗，不是純加法。** 每個客戶恰好待一個合約期：沒續約的離開視窗，續約的經續約那條線重新進來。這本身就是一種流失，模型內建，不用另外調。

不過「原 Excel 也沒有流失」這句話，之前是錯的，現在已推翻。§2.4 當初只核對了 \`I12\`、\`J12\` 兩個儲存格，也就是第 1 個月和第 2 個月；而原 Excel 基數的扣減項最早也要到第 13 個月才可能出現。逐月重讀之後：原 Excel 的基數是**滾動 12 個月**，會扣掉 12 個月前那一批，不是只增不減。

這條差異由 #32（安裝基數公式）與 #36（重算文案裡的基數數字）處理。**本節的安裝基數數字已按滾動視窗重算**（上面那張表的 m13 到 m15），並由 \`scripts/renewal-teaching-numbers.mjs\` 逐格對引擎把關。

續約率的作用是把「回購銷售量」加進去，不是把流失的客戶移出基數，這一句不受影響：續約那條線不讀安裝基數。

後果分兩種業務：

- 訂閱型業務：視窗讓基數在第 \`T\` 個月後停在一個平台上，不再無限累計。沒續約的客戶離開視窗，這是模型內建的行為。
- 硬體或消耗品回購型業務：比較站得住腳，因為基數可以解釋為「已出貨的單位數」。

另外還有一條獨立的流失欄位（\`churnRate\`，§2.4）。它不是視窗，是在視窗之上再乘一個衰減：\`IB[m] = IB[m − 1] × keep + newAdds[m] − newAdds[m − T] × keep^T\`，其中 \`keep = 1 − churnMonthly\`。\`churnRate = 0\` 時 \`keep = 1\`，公式退化成上面那個純視窗。

## 別人填多少

以下區間來自 registry，全部標記為未驗證。這些數字尚未驗證，請用你自己的實際數據取代：

- B2B SaaS，中小企業客戶：\`0.60 – 0.85\`
- B2B SaaS，大型企業客戶：\`0.85 – 0.97\`
- 消費硬體回購：\`0.15 – 0.40\`

開頭那個 0.95 落在哪裡？如果賣的是消費硬體，它遠超整個區間的上緣。如果是大型企業 SaaS，它落在區間內，但你需要拿出自己的實際續約數據來支持。

## 三個常見錯誤

1. 以為續約是對整個安裝基數計算。後果：第 2 年起的續約量高估一個數量級，第 5 年收入跟著高估。
2. 以為第 1 年就有續約收入。後果：第 1 年現金流高估，而第 1 年正是現金最緊的時候。
3. 以為安裝基數會自己縮。後果：訂閱型業務在第 5 年看起來收入持續成長，實際上客戶可能正在淨流失，而報表完全看不出來。引擎現在會縮：它扣掉 \`T\` 個月前那一批，跟原 Excel 一樣。這條差異已由 #32 修掉，本節的基數數字也照視窗重算過。

## 動手做

用上面那張表。把你的續約率從 0.50 改成 0.60，其他不動。

m13 的續約數會從 20 變成 24，m15 從 60 變成 72。安裝基數那一欄完全不會變，因為 §2.3 的公式裡根本沒有續約率。

再把表格畫到 m25，這裡會摔一跤。0.50 時 m25 = (200 + 20) × 0.50 = 110。改到 0.60，你大概會直接算 (200 + 20) × 0.60 = 132，但模型算的是 **134.4**。差在那個 \`+ 20\`：續約率一調，m13 的續約也從 20 變成 24，而 m13 的續約正是 m25 的第二項，所以它跟著變。

同一個 +0.10，在 m13 值 4.0，在 m25 值 24.4，差 6.1 倍。這就是「續約會自己再生續約」在數字上的樣子：你調的不只那一批，還有那之前所有已經滾起來的續約。

然後看第 1 年。續約率怎麼改，第 1 年都完全不動。因為 §2.2 的延遲是一個合約期，本例 \`T = 12\`，第 1 年整年都還在延遲裡面。如果你把合約期改成 6，第 7 個月就會開始動。

這個練習的重點是：續約率是一個「延遲生效、且只影響一部分」的欄位。它不會救你的第 1 年。

## 自我檢測

續約率 0.50，第 3 個月新增 120 台。第 15 個月的續約數是多少？

- 60
- 840
- 0

答案：第一個。

這一題沿用本節的年約，合約期 \`T = 12\`。§2.2：\`m\` 大於 \`T\` 時，\`renewal[m] = ( 新增[m − T] + renewal[m − T] ) × 續約率\`。第 15 月看第 3 月：新增 120，第 3 月還在第 1 年、續約是 0，所以 (120 + 0) × 0.50 = 60。840 是「0.50 乘整個安裝基數」的算法（0.50 × 1,680），模型不是這樣算的。

這一題在 m ≤ 24 範圍內，所以第二項剛好是 0，兩種算法答案一樣。把同一條式子拿到 m25 之後，那一個 0 就不見了。
`,xj=`---
id: s1.07-renewal-leverage
session: 1
order: 6
title:
  zh: 續約率的槓桿
  en: The Leverage of Renewal Rate
drivers:
  - product.stream.1.renewalRate
runtimeMinutes: 9
learningOutcome:
  zh: 能用手算比較續約率與定價對第 5 年續約線收入的影響，並說明為什麼續約率會自己複利、漲價不會
  en: Can hand-compute how renewal rate and price compare in their effect on year 5 renewal-line revenue, and explain why a rate rise compounds while a price rise does not
selfCheck:
  question:
    zh: 在這個沒有流失的模型裡，續約率加 5 個百分點對第 5 年續約線收入的影響，跟定價加 10% 比起來如何？
    en: In this churn-free model, how does plus 5 percentage points of renewal rate compare with a 10 percent price increase, in year 5 renewal-line revenue?
  options:
    - zh: 比較大，因為會複利
      en: Larger, because it compounds
    - zh: 比較小，但影響逐年變大
      en: Smaller, but its effect grows every year
    - zh: 兩者差不多
      en: About the same
  answerIndex: 0
  explanation:
    zh: 引擎算出來是 +14.81% 對 +10.00%。續約率的效果不只逐年變大（+10.00%、+11.64%、+13.37%、+14.81%），它從第 3 年開始就贏過漲價。原因是續約量會讀上一期的續約量，所以調高續約率會沿著階梯一路複利；漲價只是乘在結果上，永遠剛好 10%。
    en: The engine gives +14.81% versus +10.00%. The renewal effect not only grows every year (+10.00%, +11.64%, +13.37%, +14.81%) - from year 3 on it beats the price rise. Renewal reads its own value from one term back, so a rate increase compounds all the way down the ladder, while a price rise just multiplies the result and stays at exactly 10 percent.
---

## 一個錯誤的決定

一個團隊在會議上說：「留存是最大的槓桿。明年把續約率從 0.50 做到 0.55。」

他們在模型裡把 \`renewalRate\` 調高 0.05，看的是**總收入**那個格子。總收入只動了一點點，於是下結論：「原來留存沒那麼重要，還是漲價比較快。」

這個結論錯在一個很基本的地方：總收入是很多條線加起來的，續約只是其中一條。你把續約這條線放大 15%，總收入只會動「15% 乘上這條線的佔比」。用總收入去評估續約率的槓桿，等於先把它除了一個你沒看過的數字，然後再嫌它小。

這一節只算續約這一條線。算完你就知道，同樣是 0.05，它在這條線上的價值比直覺大，而且一年比一年大。

第二件事他們也沒算：漲價那 10% 要從哪裡來，客戶會不會跑。這一節不管這件事，只把兩個數字都算給你看。算得出來，你才知道該不該相信「留存是最大槓桿」這句話。

## 這一欄在做什麼

\`renewalRate\` 在 registry 裡標記為 \`high\` leverage（高槓桿欄位，意思是動它對結果影響較大）。

這一節不講概念。自己算。

以下續約的數字由本專案引擎算出，不是手算；但案例是單通路、無流失的簡化設定，非完整模型輸出。

案例設定，全部照 \`docs/MODEL-SPEC.md\` 的公式：

- 一個收入流、一個 element（\`mainProduct\`）、無通路折扣（§1.1：\`direct\` 與 \`renewal\` 無折扣）
- \`contractTerm\` = 12，也就是 \`T = 12\`
- \`basePrice\` = 1,200，\`priceChange\` 全為 0。§3.2 要除以 \`contractTerm\`，所以每單位每月入帳 1,200 ÷ 12 = 100
- 無流失（\`churnRate\` = 0，§2.4）
- 每月新增：Y1 為 100、Y2 為 200、Y3 為 300、Y4 為 400、Y5 為 500
- 基準續約率 0.50

算法，四步：

\`\`\`
續約量[m]       = 0                                        當 m ≤ T      （§2.2）
續約量[m]       = ( 新增[m − T] + 續約量[m − T] ) × 續約率  當 m > T      （§2.2）
續約基數[m]     = 續約基數[m − 1] + 續約量[m] − 續約量[m − T]             （§2.4、N4.9b）
續約線月收入[m] = 續約基數[m] × 1,200 ÷ 12                                （§3.1、§3.2）
年收入          = 該年 12 個月相加                                         （§0）
\`\`\`

第二式裡有兩個讀取值：一個合約期前的新增，加上**一個合約期前的續約**。第二項就是 s1.06 講的那件事——續約過的客戶下一個合約期會再續一次。它不是可選的修正項，引擎本來就這麼算，原模型的公式書也是。

第三式是這一節最容易看漏的一步。續約通路在 \`term > 1\` 時有**它自己的基數**：工作簿 row 14，是 row 15 那條續約流量的滾動 \`T\` 個月視窗，而收入格在 \`term > 1\` 時照它計價（\`U70 = IF(Q11=1, U15, U14)\`）。\`term = 1\` 時才照續約量本身計價。本節 \`T = 12\`，所以表裡的收入是照基數算的。

\`T\` 是合約期（\`contractTerm\`），本節設定 \`T = 12\`。延遲是一個合約期，不是固定 12 個月：\`T = 6\` 的計畫第 7 個月就有續約，\`T = 24\` 要到第 25 個月。本節全部數字都用 \`T = 12\`，所以第 1 年續約量仍是 0。

注意「累成一條基數」有對錯兩種。舊版這一節把續約量累加成一條**只增不減**的基數再乘上單價，那是把同一批客戶重複算了很多次，數字會大到脫離實際。引擎累的是**滾動 \`T\` 個月視窗**：每個月的續約量進來，\`T\` 個月前的續約量出去。同一批客戶在視窗裡只待一個合約期，不會重複算。

結果。續約量那條流量不受 #32 影響：引擎算續約量時只看新增，不看基數。但續約線的**收入**受影響：N4.9b 之後，\`term > 1\` 時引擎照續約基數計價，不是照流量。所以這張表把兩個都列出來——流量是 §2.2 算的、讀者手算得到的那個數；基數是真正拿去乘單價的那個數。

| 年 | 續約量合計（流量） | 續約基數合計（計價用） | 續約線收入（基準） | 續約率 0.55 | 定價 1,320 |
|---|---|---|---|---|---|
| Y1 | 0 | 0 | 0 | 0 | 0 |
| Y2 | 600.00 | 3,900.00 | 390,000 | 429,000 | 429,000 |
| Y3 | 1,500.00 | 13,050.00 | 1,305,000 | 1,456,950 | 1,435,500 |
| Y4 | 2,550.00 | 24,825.00 | 2,482,500 | 2,814,323 | 2,730,750 |
| Y5 | 3,675.00 | 37,912.50 | 3,791,250 | 4,352,877 | 4,170,375 |

換成差異：

| 手段 | Y1 | Y2 | Y3 | Y4 | Y5 |
|---|---|---|---|---|---|
| 續約率 0.50 → 0.55（加 5 個百分點） | — | +10.00% | +11.64% | +13.37% | +14.81% |
| 定價 1,200 → 1,320（加 10%） | — | +10.00% | +10.00% | +10.00% | +10.00% |

Y1 是破折號，不是 0%。那一年續約線收入本來就是 0，0 分之 0 沒有定義，寫成 0% 是假裝算得出來。

驗算其中一格，Y2 基準那一欄。這一欄可以整年用手算完，因為 Y2 的續約量每個月都一樣：

- 續約量 m13 到 m24 每月都是 ( 新增[1] 100 + 續約[1] 0.00 ) × 0.50 = 50.00
- 續約基數 m13 = 50.00（第一個月進視窗），m14 = 100.00，一路加到 m24 = 600.00。這 12 個月還沒有東西出視窗，因為 \`m13\` 之前的續約量全是 0
- 12 個月基數加總 = 50 × (1 + 2 + … + 12) = 50 × 78 = 3,900.00
- 收入 = 3,900.00 × (1,200 ÷ 12) = 390,000，就是表裡 Y2 基準那一格

Y5 那一格沒辦法整年手算，但流量那半可以。這一欄要一年一年算，因為每一年的月值會變成下一年的第二項：

- Y2 每月 = ( 新增[1] 100 + 續約[1] 0.00 ) × 0.55 = 55.00，全年 660.00
- Y3 每月 = ( 新增[13] 200 + 續約[13] 55.00 ) × 0.55 = 140.25，全年 1,683.00
- Y4 每月 = ( 新增[25] 300 + 續約[25] 140.25 ) × 0.55 = 242.14，全年 2,905.65
- Y5 每月 = ( 新增[37] 400 + 續約[37] 242.14 ) × 0.55 = 353.18，全年 4,238.11

4,238.11 是 Y5 的續約**流量**，不是拿去計價的那個數。把它丟進滾動 12 個月視窗，Y5 的續約基數合計是 43,528.77，收入 = 43,528.77 × (1,200 ÷ 12) = 4,352,877.37，四捨五入就是表裡的 4,352,877。

同一條路徑跑續約率 0.50，Y5 續約基數合計是 37,912.50，收入 3,791,250。4,352,877 ÷ 3,791,250 − 1 = +14.81%，就是差異表最後那一格。

看第二項怎麼長：0.00、55.00、140.25、242.14。這四個數全是上一期的續約量。漲價沒有這一項，所以漲價永遠剛好 +10%。

讀這張表要讀三件事：

1. 在續約這條線上，續約率加 5 個百分點比漲價 10% 強，而且從第 3 年開始每年都強：+11.64%、+13.37%、+14.81% 對永遠的 +10.00%。
2. 它逐年變大的原因不是「佔比在長」，是複利。續約量讀上一期的續約量，所以調高續約率會沿著 s1.06 那條階梯一路往下傳，一年比一年厚。漲價沒有這一項，所以它永遠停在 +10%。
3. 漲價 10% 不是免費的。registry 有一條 \`renewalVsPrice\` 警告規則，專門抓「漲價超過 10% 但續約率沒有跟著調低」這種輸入。

一個上限檢查。如果每月新增固定 100 不變，續約量最後會停在 100 × 續約率 ÷ (1 − 續約率)：0.50 停在 100.00，0.55 停在 122.22。所以續約率加 5 個百分點，對續約線的影響最後會趨近 +22.2%，而且一路單調爬上去。同一個固定新增的設定下，引擎算出第 5 年是 +17.56%。

舊版這一節寫的上限是 0.05 ÷ (1 + 0.50) = 3.3%，並說「永遠到不了 10%」。那個 3.3% 是拿總收入當分母、又用沒有遞迴的舊公式算出來的，兩個錯疊在一起才顯得那麼小。

那為什麼這個槓桿在總收入上幾乎看不見？因為這個案例沒有流失（\`churnRate\` = 0，§2.4）。

視窗已經讓沒續約的客戶離開基數，那部分模型內建。但續約那條線不回頭改變新增那條線的基數，它只是收入裡多的一條通路，佔比小——上面那 +14.81% 是續約線自己的數字，不是總收入的數字。

加入流失之後就不一樣了。§2.4 的公式是 \`IB[m] = IB[m − 1] × keep + newAdds[m] − newAdds[m − T] × keep^T\`，其中 \`keep = 1 − churnMonthly\`。這個公式裡，續約率與流失率是同一枚硬幣的兩面：如果流失率等於續約率，基數就不會成長。這時候續約率是決定基數擴大還是收縮的開關，槓桿完全不是同一個等級。

這一節前面留著一個「文字與儲存格互相矛盾」的問題，現在把它關掉。

原模型的公式書裡，續約那格寫的是 \`U15 = (I13 + I15 + I18 + I20 + I23 + I25 + I27) × T1!S11\`，其中 \`T1!S11\` 就是續約率那個儲存格。括號裡的 \`I15\` 是續約這條線本身，不是新增。所以原模型從一開始就是遞迴的：續約過的客戶下一個合約期會再續一次。§2.2 那句「只對去年那批新增計算」是文字寫漏了，不是另一種原意。

三條證據：

- 把 \`I15\` 拿掉、改成只讀新增，對照公式書自己存的 60 個月答案，第 13 到第 60 月有 36 個月對不上，第一個錯在第 25 月。照遞迴寫法，0 個月對不上。
- 續約那列（標籤 \`Renewal / Repurchase\`）確實加總進收入列 \`Revenue Stream 1\`，對帳差 0。它是收入的一條通路，不是備忘欄。
- 本專案引擎 \`renewal()\` 實作的就是遞迴式，上面每一格都是它算的。

所以這一節的續約數字不需要再「等引擎確認」，它已經確認過了。

## 它在模型裡接到哪裡

\`\`\`
續約率 → 續約量 → 續約基數 → 續約線收入 → 收入 → 毛利 → 自由現金流 → 企業價值
\`\`\`

續約量**不進「新增那條線」的安裝基數**。工作簿 row 17 那類基數列的視窗讀的是新增列，不是續約列，所以續約量不回頭改變新增那條線的基數。但續約通路在 \`term > 1\` 時有**屬於自己的基數**（row 14，續約量的滾動 \`T\` 個月視窗），收入在那個情況下照它計價。舊版這張圖把「安裝基數」畫在續約量後面，錯在把兩種基數畫成同一個；把續約通路自己的基數補上，接法就對了。

逐條規則出處：

- 續約量（含遞迴項）：\`docs/MODEL-SPEC.md\` §2.2。
- 續約基數（\`term > 1\` 時的計價數量）：§2.4 與 N4.9b。工作簿 row 14 = \`+U15 + T14 − I15\`，收入格 \`U70 = IF(Q11=1, U15, U14)\`。
- 續約線計入收入：§3.1、§3.2。
- 用新增還是基數當數量：§3.1。\`contractTerm\` = 1 用當月新增數，大於 1 用安裝基數。合約期接受 1 到 60 的整數月數，0、負數、半個月、61 以上會被模型擋掉。v6.2 只收 1 和 12，本專案刻意放寬，柵欄留著。這條對**新增**那條線與**續約**那條線都成立：\`term > 1\` 時續約線的數量就是 row 14 那個基數，它走同一條 term switch，不是例外。
- 收入金額與漲價累計：§3.2。
- 企業價值：§8.4。

最後一個注意（§8.5）：原模型的 \`enterpriseValue\` 把 5 年現金流與第 6 到 10 年的假設值混在同一個數字裡，不顯示各自佔比。對初創公司，這個終值常佔企業價值的 60% 到 80%。

這代表續約率的槓桿會被一個你看不見、也改不了的假設（終端成長率 2%，硬編在 \`H298\`）放大或掩蓋。看企業價值之前，先確認終值佔比。

## 別人填多少

以下區間來自 registry，全部標記為未驗證。這些數字尚未驗證，請用你自己的實際數據取代：

- \`renewalRate\`，B2B SaaS 中小企業客戶：\`0.60 – 0.85\`
- \`renewalRate\`，B2B SaaS 大型企業客戶：\`0.85 – 0.97\`
- \`renewalRate\`，消費硬體回購：\`0.15 – 0.40\`
- \`priceChange.2\`：\`-0.05 – 0.10\`

上面那個漲價 10% 正好落在 \`priceChange.2\` 區間的上緣。再高就會觸發 \`renewalVsPrice\` 警告。

## 三個常見錯誤

1. 把「續約率加 5%」當成加 5 個百分點。0.50 加 5 個百分點是 0.55；加 5% 相對值是 0.525。後果：你和別人的數字根本不是在比同一件事。
2. 只比收入，不比毛利。後果：漲價與留存的毛利效果可能和收入效果方向相反，因為不同通路的毛利率走 §4.2 的兩條不同路徑。
3. 在沒有流失的模型裡評估留存槓桿。後果：系統性低估留存，然後把資源全押在漲價上（§2.4）。

## 動手做

三步，每步記下第 5 年**續約線**收入，不是總收入。

1. 基準值記下來。本節的設定是 3,791,250。
2. \`renewalRate\` 加 0.05，記下變化量。這裡是 4,352,877，+14.81%。
3. 回到基準，\`price\` 加 10%，記下變化量。這裡是 4,170,375，+10.00%。

然後做第 4 步：兩個一起調。結果是 4,788,165，+26.30%。

它不等於各自相加。+14.81% 加 +10.00% 會給你 +24.81%，也就是 4,732,002，少算 56,163。兩個槓桿是**相乘**不是相加：1.1481 × 1.10 = 1.2630。差的那 1.48 個百分點就是交叉項，意思是漲價漲在「已經被續約放大過的那個量」上面。

這個交叉項在續約線上剛好是精確的乘法，因為計價用的那個量不讀價格：續約基數只吃續約量，價格是純乘數，兩條路不交叉。如果你在自己的計畫裡發現兩個槓桿加不起來、也乘不起來，那代表它們之間還有第三條路，通常是流失——那要另開一節算。

## 自我檢測

在這個沒有流失的模型裡，續約率加 5 個百分點對第 5 年續約線收入的影響，跟定價加 10% 比起來如何？

- 比較大，因為會複利
- 比較小，但影響逐年變大
- 兩者差不多

答案：第一個。

引擎算出來是 +14.81% 對 +10.00%。續約率的效果逐年變大（+10.00%、+11.64%、+13.37%、+14.81%），從第 3 年開始就超過漲價，因為續約量會讀上一期的續約量，調高續約率會自己複利。漲價只是乘在結果上，永遠剛好 10%。

這跟直覺相反的地方在於：很多人以為漲價比較快。在**總收入**上看起來確實如此，但那是因為續約線在總收入裡佔比小，不是因為續約率的槓桿小。把續約線單獨拿出來算，它比較強，而且每年更強。
`,Sj=`---
id: s1.08-rd-investment
session: 1
order: 7
title:
  zh: 研發投資：Capex vs. Opex
  en: R&D Investment — Capex vs. Opex
drivers:
  - product.capex.method
runtimeMinutes: 6
learningOutcome:
  zh: 能說明同一筆研發支出走 Opex 或 Capex 對 EBITDA 與自由現金流的不同影響，並指出原模型的折舊是累計列、誤差隨月數放大且在第 13 個月反號
  en: Can explain how the same R&D spend affects EBITDA versus free cash flow depending on Opex or Capex treatment, and identify that the model's depreciation line is cumulative, so its error grows with the month number and flips sign after month 12
selfCheck:
  question:
    zh: 把一筆工程師成本從薪資（Opex）改成資本支出（Capex），自由現金流會怎樣？
    en: If you move an engineering cost from salary (Opex) to capital expenditure (Capex), what happens to free cash flow?
  options:
    - zh: 變多，因為 EBITDA 變好了
      en: It increases, because EBITDA improves
    - zh: 不變，因為 capex 在自由現金流裡是全額扣除的
      en: It stays the same, because capex is deducted in full in free cash flow
    - zh: 變少，因為要攤提
      en: It decreases, because of amortisation
  answerIndex: 1
  explanation:
    zh: MODEL-SPEC §8.1：fcf = netIncome + depreciation − capex。資本化讓 EBITDA 好看，但 capex 全額扣現金，兩者相抵。現金一毛都沒多。
    en: MODEL-SPEC §8.1: fcf = netIncome + depreciation − capex. Capitalising flatters EBITDA, but capex is deducted in full, so they cancel. No extra cash appears.
---

## 一個錯誤的決定

一個團隊有 3 位工程師，一年 3,600,000 元。

投資人問 EBITDA（稅前息前折舊攤銷前獲利，簡單講就是營運本身賺不賺錢）。數字是負的。

團隊決定把這 3 位工程師的支出從薪資（Opex，營業費用）改成資本支出（Capex，把支出當成買設備一樣分年攤提）。理由是「他們在做的是開發資產」。

EBITDA 立刻變好 3,600,000 元。

自由現金流一毛錢都沒多。錢照樣每月從戶頭出去。

這個模型不會阻止你這樣做。\`product.capex.method\` 只是一個開關。你切過去，報表就變漂亮。

## 這一欄在做什麼

\`product.capex.method\` 決定資本支出怎麼算（MODEL-SPEC §7.2）：

\`\`\`
capex[y] = (method == "N") ? MAX(floor, pctOfRevenue × revenue[y]) : manual[y]
\`\`\`

- \`"N"\`：按收入百分比計算，並有一個地板值 \`floor\`。收入高就投得多。
- 其他值：用你手動填的金額 \`manual[y]\`，與收入無關。

這一欄真正的決定不是算法，是**你把哪些支出放在這一欄**。

兩條路的差別：

- 薪資走 Opex。它直接進 EBITDA，立刻讓 EBITDA 變差。
- 資本支出走 Capex。它完全不進 EBITDA。它只透過折舊，慢慢影響 EBIT（稅前獲利）。

所以「把成本從 Opex 移到 Capex」是報表魔術，不是經營改善。

自己算一次折舊。假設一年 capex 1,200,000 元，折舊年限 5 年。

正確算法：1,200,000 ÷ (12 × 5) = 每月 20,000 元，一年 240,000 元。

模型的算法（§7.1）：\`capex ÷ (144 × years)\` = 1,200,000 ÷ 720 = 每月 1,666.67 元，一年 20,000 元。

差了 12 倍。原模型多除了一次 12。

這是 MODEL-SPEC §7.1 的缺陷 (a)：每個月的**增加量**只有應有的十二分之一。但同一節還有缺陷 (b)，它比較嚴重，而且會改變錯誤的方向。

\`BP\` 工作表那一列不是「每月折舊」，是**累計餘額**：每個月都把上個月的數字加進來。所以第 m 個月那一格是 \`m × 1,666.67\`，不是固定值。正確值應該是每月固定 20,000 元。

誤差比因此是 \`m ÷ 12\`，它隨月數放大，而且會反號：

| 第幾個月 | 模型那一列 | 正確每月值 | 比值 | 效果 |
| --- | --- | --- | --- | --- |
| 1 | 1,667 | 20,000 | 0.083× | 低估 12 倍 |
| 12 | 20,000 | 20,000 | 1.00× | 剛好抵銷 |
| 24 | 40,000 | 20,000 | 2.00× | **高估** 2 倍 |
| 60 | 100,000 | 20,000 | 5.00× | **高估** 5 倍 |

年度加總：第 1 年共 130,000 元，只有應有 240,000 元的 0.54 倍。第 5 年共 1,090,000 元，是 240,000 元的 4.54 倍。

後果要分前後兩段講，因為方向相反。前 12 個月折舊低估，所以 EBIT 高估、計列的所得稅高估，獲利看起來比實際好。**第 13 個月起反轉**：折舊高估，EBIT 變成低估、計列的所得稅也偏低，獲利看起來比實際差。同一份報表裡，第 1 年和第 5 年錯在兩個相反的方向上。

## 它在模型裡接到哪裡

\`\`\`
capex.method → capex → 折舊 → EBIT → 所得稅 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- capex 算法：\`docs/MODEL-SPEC.md\` §7.2。
- 折舊：§7.1。含那個多除 12 的缺陷。
- EBIT：§7，\`EBIT = EBITDA − depreciation − interest\`。
- 所得稅與虧損結轉：§7.3。
- 自由現金流：§8.1，\`fcf = cfo + depreciation − capex\`，而 \`cfo = netIncome\`。
- 企業價值：§8.4。

關鍵在 §8.1 這一行。\`capex\` 是全額扣除的。所以：

- 把成本移到 Capex：EBITDA 變好，折舊幾乎沒增加（缺陷 (a)：每月增加量只有應有的十二分之一），EBIT 變好，但 \`− capex\` 那一項變大，自由現金流不變。
- 留在 Opex：EBITDA 變差，但自由現金流一樣。

兩個情境的現金完全一樣。只有報表第一行不同。

另外，研發人力還有另一條路（§5.1）：\`product.dev.role.<i>.pctOfRevenue\` 讓研發人數隨收入自動調整，或改用 \`manualFlag\` 手動填。這和 capex 是兩個獨立的開關，不要混。

## 別人填多少

registry 對 \`product.capex.method\` **沒有** benchmark。

Session 1 的 T1 registry 只有三個欄位有 benchmark 區間：\`renewalRate\`、\`grossMargin.1\`、\`priceChange.2\`。其他欄位一律留空。Session 2/3 另有自己的，不在本節範圍。

研發該投多少，取決於你的產品週期與競爭態勢。這個區間需要你自己找數據，沒有可抄的數字。

## 三個常見錯誤

1. 用資本化美化 EBITDA。後果：現金流沒變，但你在募資簡報上騙了自己，也騙了投資人一輪。
2. 用 \`"N"\` 模式卻忘了 \`MAX(floor, …)\` 的地板值（§7.2）。後果：收入為 0 的月份 capex 不為 0，虧損期的現金壓力被低估。
3. 沒發現 §7.1 的折舊是累計列。後果：EBIT 與所得稅都錯，而且前 12 個月讓獲利看起來比實際好、第 13 個月起反過來讓獲利看起來比實際差，兩個相反方向的錯混在同一份報表上。

## 動手做

先確認你的研發支出現在走哪一條路。看 \`product.capex.method\` 與 \`product.dev.role.<i>.pctOfRevenue\` 兩組欄位。

然後做這個實驗：把 \`capex.method\` 從 \`"N"\` 改成手動，金額填你原本算出來的同一個數字。看 \`capex\` 這一列有沒有變。不應該變。

接著把手動金額改成 0。看 EBITDA 變多少、自由現金流變多少。

EBITDA 變很多、自由現金流不變，就是這一欄的本質。

## 自我檢測

把一筆工程師成本從薪資改成資本支出，自由現金流會怎樣？

- 變多，因為 EBITDA 變好了
- 不變，因為 capex 在自由現金流裡是全額扣除的
- 變少，因為要攤提

答案：第二個。

§8.1：\`fcf = netIncome + depreciation − capex\`。資本化讓 EBITDA 好看，但 capex 全額扣現金，兩者相抵。
`,wj=`---
id: s1.09-team-and-span
session: 1
order: 8
title:
  zh: 發展團隊資源
  en: Development Team Resource
drivers:
  - product.dev.spanOfControl
runtimeMinutes: 5
learningOutcome:
  zh: 能用手算說明 spanOfControl 只決定主管人數，並算出 ROUNDUP 與 MAX(1, …) 兩個無條件進位規則造成的成本
  en: Can hand-compute how spanOfControl affects only manager count, and quantify the cost created by the ROUNDUP and MAX(1, …) rules
selfCheck:
  question:
    zh: 研發有 25 位工程師，spanOfControl 從 8 改成 3。什麼會變？
    en: Development has 25 engineers and you change spanOfControl from 8 to 3. What changes?
  options:
    - zh: 工程師人數變少
      en: The number of engineers drops
    - zh: 主管人數從 4 位變成 9 位
      en: Manager count goes from 4 to 9
    - zh: 工程師薪資變高
      en: Engineer salaries rise
  answerIndex: 1
  explanation:
    zh: MODEL-SPEC §5.2：managementHC = ROUNDUP(Σ staffHC ÷ spanOfControl, 0)。25 ÷ 8 = 3.125，進位得 4。25 ÷ 3 = 8.33，進位得 9。工程師人數由 §5.1 的另一個公式決定，這一欄碰不到它。
    en: MODEL-SPEC §5.2: managementHC = ROUNDUP(total staff / spanOfControl, 0). 25 / 8 = 3.125 rounds to 4. 25 / 3 = 8.33 rounds to 9. Engineer headcount comes from a different formula in §5.1; this field cannot touch it.
---

## 一個錯誤的決定

一個團隊把 \`spanOfControl\`（管理幅度，一位主管直接管幾位下屬）填 3。

理由：「我們重視管理品質，主管要能帶好每一個人。」

研發有 25 位工程師。模型算出 ROUNDUP(25 ÷ 3) = 9 位主管。

這 9 位主管不在原本那 25 人裡。他們是額外長出來的，薪水另外計（\`product.dev.managementSalary\`，來源 T1!D46）。

按每月 90,000 元算，9 位主管一年 9,720,000 元。如果 span 填 8，只需要 4 位，一年 4,320,000 元。

差 5,400,000 元。這 540 萬在報表上只表現為一個數字的改變，沒有任何警告。

## 這一欄在做什麼

\`product.dev.spanOfControl\` 是管理幅度。來源 T1!E46。

模型的規則（MODEL-SPEC §5.2）：

\`\`\`
主管人數 = ROUNDUP( Σ 工程師人數 ÷ spanOfControl , 0 )
\`\`\`

\`ROUNDUP\` 是無條件進位。3.125 變成 4。

這一欄**不決定工程師有幾位**。它只決定主管有幾位。

工程師人數由另一個公式決定（§5.1）：

\`\`\`
headcount = ROUNDUP( MAX( 1, 總收入 × pctOfRevenue ÷ (月薪 × (1 + benefitOverhead)) ) , 0 )
\`\`\`

兩個容易忽略的細節：

1. \`ROUNDUP\`：25 ÷ 8 = 3.125，模型算 4 位主管。多出來的那 1 位是純成本。
2. \`MAX(1, …)\`：這是地板。收入為 0 的月份，仍然會產生 1 人的成本。

自己算一次。25 位工程師，主管月薪 90,000 元：

| spanOfControl | 25 ÷ span | 無條件進位 | 主管年薪 |
|---|---|---|---|
| 3 | 8.33 | 9 | 9,720,000 |
| 5 | 5.00 | 5 | 5,400,000 |
| 8 | 3.125 | 4 | 4,320,000 |
| 12 | 2.08 | 3 | 3,240,000 |

注意 span 從 8 到 12 只省了 1 位主管。但從 5 到 3 多了 4 位。這個關係不是線性的，小團隊對這個數字特別敏感。

## 它在模型裡接到哪裡

\`\`\`
spanOfControl → 主管人數 → 薪資 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 主管人數：\`docs/MODEL-SPEC.md\` §5.2。來源 \`T1!H46 = ROUNDUP(SUM(H48:H51)/$E$46,0)\`。
- 工程師人數：§5.1，兩種編列法（依收入百分比，或手動輸入）。
- 薪資：§6.1，\`Σ 人數 × 月薪 × (1 + benefitOverhead)\`。\`benefitOverhead\`（勞健保等附加負擔）在 §5.1 與 §6.1 各出現一次，這是全負擔成本的正確算法。
- 總營業費用：§6.5。
- EBITDA：§7。

服務團隊有同一套結構，獨立的 span（§5.2 來源 \`T1!H59\`）。兩組要分開填。

## 別人填多少

registry 對 \`spanOfControl\` **沒有** benchmark。

Session 1 的 T1 registry 只有三個欄位有 benchmark 區間：\`renewalRate\`、\`grossMargin.1\`、\`priceChange.2\`。其他欄位一律留空，因為我們不肯編數字。Session 2/3 另有自己的，不在本節範圍。

管理幅度這個區間需要你自己找數據。你現在實際是幾對幾，就填幾。不要填「理想值」。

## 三個常見錯誤

1. 以為調 span 會改變工程師人數。後果：你改了模型，但工程師那條線完全沒動，你以為自己在控制成本。
2. 忘了 \`ROUNDUP\`。後果：25 人除以 8 得 3.125，模型算 4 位主管。團隊越小，這個進位造成的多餘成本占比越大。
3. 忘了 \`MAX(1, …)\` 的地板（§5.1）。後果：收入為 0 的月份仍有人力成本，但你以為是 0，於是最壞月份的現金缺口被低估。

## 動手做

先算你現在實際的管理幅度。直屬下屬人數，平均一下。把這個實際值填進去。

然後做對照：把 \`product.dev.spanOfControl\` 從你填的值改成 3，看主管人數與研發薪資那兩列。再改成 12 看一次。

三個數字記下來。如果 3 和 12 的年薪差超過你兩個月的薪資總額，這一欄就值得你認真填，而不是用預設值。

## 自我檢測

研發有 25 位工程師，\`spanOfControl\` 從 8 改成 3。什麼會變？

- 工程師人數變少
- 主管人數從 4 位變成 9 位
- 工程師薪資變高

答案：第二個。

§5.2：\`managementHC = ROUNDUP(Σ staffHC ÷ spanOfControl, 0)\`。25 ÷ 8 = 3.125 進位得 4；25 ÷ 3 = 8.33 進位得 9。工程師人數由 §5.1 的另一個公式決定。
`,Tj=`---
id: s1.10-service-cost-to-serve
session: 1
order: 9
title:
  zh: 服務是成本中心還是留存工具
  en: Is Service a Cost Centre or a Retention Tool
drivers:
  - product.support.role.1.headcount.q1
runtimeMinutes: 6
learningOutcome:
  zh: 能指出模型裡服務人力與續約率之間沒有任何連接，並說明砍服務時必須自己手動下修續約率
  en: Can point out that the model contains no link between support headcount and renewal rate, and explain that cutting service requires manually lowering the renewal rate yourself
selfCheck:
  question:
    zh: 把服務人力砍掉 40%，這個模型會怎麼反應？
    en: You cut support headcount by 40 percent. How does this model react?
  options:
    - zh: 成本變低，同時續約率自動變低
      en: Costs drop and the renewal rate automatically drops too
    - zh: 成本變低，但續約率不會自動變
      en: Costs drop, but the renewal rate does not move on its own
    - zh: 收入直接變低
      en: Revenue drops immediately
  answerIndex: 1
  explanation:
    zh: registry 裡沒有任何欄位把 support headcount 連到 renewalRate。服務只出現在薪資與營業費用（§5、§6）。服務到續約率這條線在模型裡不存在，要你自己手動下修。
    en: No registry field links support headcount to renewalRate. Service only appears in salary and opex (§5, §6). The service-to-renewal link does not exist in the model; you have to lower the rate yourself.
---

## 一個錯誤的決定

一個團隊要讓 EBITDA（稅前息前折舊攤銷前獲利）轉正。最容易被動的就是服務團隊。

他們把 \`product.support.role.1.headcount.q1\` 從 6 改成 3，砍掉一半。

模型顯示：成本下降，EBITDA 轉正，計畫可行。

第二年，續約率從 0.72 掉到 0.64。

模型完全沒有反應。它不知道這兩件事有關係。

在第 10 節裡，你已經知道續約率怎麼影響收入（s1.06）以及它的槓桿有多大（s1.07）。這個模型看不見的是：續約率是怎麼被你今天的決定改變的。

## 這一欄在做什麼

\`product.support.role.1.headcount.q1\` 是服務團隊第 1 季的人數。手動輸入。

季度展開規則（MODEL-SPEC §0.1）：每季第一個月取輸入值，季內其餘月份沿用前一月。

所以填 Q1 = 6，代表 m1、m2、m3 都是 6。Q2 填 3，代表 m4 一次跳到 3，不是漸進下降。

這一欄的重點不在公式。公式很簡單。重點是這個：

**registry 裡沒有任何欄位把服務人力連到 \`renewalRate\`。**

模型裡的接線只有一條方向：

\`\`\`
headcount.q1 → 薪資 → 營業費用 → EBITDA
\`\`\`

到 EBITDA 就斷了。

沒有接回去續約率的那條線。

這代表模型對服務的看法是純成本。它會一路獎勵你砍服務，因為砍了就變好賺，而且沒有任何代價出現在報表上。

## 它在模型裡接到哪裡

\`\`\`
headcount.q1 → 季度展開 → 薪資 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
                                    （到這裡斷掉，不會回到續約率）
\`\`\`

逐條規則出處：

- 季度展開：\`docs/MODEL-SPEC.md\` §0.1。
- 人力兩種編列法：§5.1。服務團隊用「手動輸入」這一條，由 \`manualFlag\` 切換。
- 服務主管人數：§5.2，來源 \`T1!H59 = ROUNDUP(H65/$E$59,0)\`。砍工程師人數，主管也會自動減少，這是另一層連動。
- 薪資：§6.1，含 \`benefitOverhead\`（勞健保等附加負擔）。
- 總營業費用：§6.5。EBITDA：§7。自由現金流：§8.1。

你必須自己補上斷掉的那條線。做法是：砍服務人力的同一個年度，手動把 \`renewalRate\` 下修。

多少？只有你能判斷。但如果你不調，你就是在假設「服務品質對續約完全沒有影響」。這個假設對訂閱型業務幾乎一定不成立。

## 別人填多少

registry 對服務人力 **沒有** benchmark。

本專案的 registry 只有六種欄位帶 benchmark 區間，而且全部標記為未驗證：T1 的 \`renewalRate\`、\`grossMargin.1\`、\`priceChange.2\`；T2 的 \`direct.local.unitsPerHC\`；T3 的 \`hr.benefitOverheadPct\`、\`finance.discountRate.l2\`。其他欄位一律留空。

這裡數的是種類，不是 id 數量。同一種欄位會依產品線、季度、年度展開成很多個 id，全部 832 個 driver 裡實際帶區間的是 47 個。服務人力不在這六種裡面。

服務團隊該幾個人，取決於你的產品複雜度與客戶結構。這個區間需要你自己找數據。

不過 \`grossMargin.1\` 的服務區間可以給你一個方向感（尚未驗證，請用你自己的實際數據取代）：服務 \`0.30 – 0.55\`。這代表服務這個 element 如果單獨計價，它的毛利率本來就不高。這是它容易被當成純成本的原因之一。

## 三個常見錯誤

1. 把服務當成純成本砍。後果：模型會獎勵你，因為它看不見留存的損失，於是你做出了一個報表好看但業務變差的決定。
2. 砍了服務但沒有下修 \`renewalRate\`。後果：第 3 年起的收入高估，而且錯的時點剛好落在現金最緊的時候。
3. 忘了季度展開會沿用前值（§0.1）。後果：你以為 Q2 從 6 到 3 是漸進的，模型在 m4 一次跳到 3，薪資曲線比你預期陡峭。

## 動手做

三步，一定要照順序做。

1. 把 \`product.support.role.1.headcount.q1\` 從你填的值減半。記下第 1 年 EBITDA 與自由現金流的變化量。這是砍服務的「好處」。
2. 回到基準。把 \`renewalRate\` 下修 0.08。記下第 5 年收入的變化量。這是砍服務的「代價」，只是它發生在後面。
3. 兩個一起調。看第 3 到第 5 年，你省下的薪資和失去的收入，哪一個大。

多數訂閱型業務在第 3 步會發現省下的錢比失去的收入少。這個模型不會自己告訴你，因為那條線不存在。

## 自我檢測

把服務人力砍掉 40%，這個模型會怎麼反應？

- 成本變低，同時續約率自動變低
- 成本變低，但續約率不會自動變
- 收入直接變低

答案：第二個。

registry 裡沒有任何欄位把 support headcount 連到 renewalRate。服務只出現在薪資與營業費用（§5、§6）。服務到續約率這條線在模型裡不存在，要你自己手動下修。
`,zj=`---
id: s1.11-opportunity-analysis
session: 1
order: 10
title:
  zh: 市場機會與產品組合
  en: Market Opportunity and Bundling
drivers:
  - product.stream.1.name
runtimeMinutes: 6
learningOutcome:
  zh: 能決定自己的收入流個數（一到三條）、替每條收入流與組合元素命名，並為每個元素寫出一句價值主張
  en: Can decide how many revenue streams (one to three) the business has, name each stream and bundle element, and write a one-sentence value proposition per element
selfCheck:
  question:
    zh: 你的生意是「賣設備一次，之後每年收保養費」。在模型裡應該怎麼切？
    en: Your business sells equipment once, then charges a yearly maintenance fee. How should the model split it?
  options:
    - zh: 一條收入流、一個元素，用平均合約期
      en: One stream, one element, using an average contract term
    - zh: 一條收入流、兩個元素：設備（合約期 1）和保養（合約期 12）
      en: One stream, two elements: equipment (term 1) and maintenance (term 12)
    - zh: 兩條收入流，一條只放保養
      en: Two streams, one holding only the maintenance
  answerIndex: 1
  explanation:
    zh: 合約期綁在元素上：一次性賣斷的設備填 1，期間合約的保養填 12。同一條收入流可以有兩種合約期，只要大於 1 的那個只有一種，所以一條流、兩個元素是正確切法。拆成兩條收入流是給「付錢的人不同」的生意用的，這裡付錢的是同一位客戶。填「平均」會讓兩種業務的收入都算錯：設備的收入被攤到未來，保養的收入被擠到當月。
    en: Contract term sits on the element. A one-off equipment sale is term 1; a yearly maintenance contract is term 12. One stream can carry both, as long as only one term above 1 exists, so one stream with two elements is the right split. Two streams are for buyers who differ, and here the buyer is the same customer. An average term misprices both: equipment revenue smears into future years, maintenance revenue crams into one month.
---

## 先想清楚誰付錢，再動手填數字

這一課是整份商業計畫的地基。模型裡的每一個數字欄位，都掛在「收入流 → 組合元素」的架構下。這裡切錯，後面每一格都會跟著錯，而且錯得很安靜：模型不會擋你。

## 你有幾條收入流？

一條收入流，就是「一群客戶為同一件事付錢」的一種方式。模型允許一條到三條。判準只有一個：**付錢的邏輯不同，才值得拆成兩條。**

- 客戶不同（企業 vs 一般消費者）、合約結構不同（一次買斷 vs 每年訂閱）、或價格邏輯不同（照人頭 vs 照用量）——這是拆的理由。
- 只是「產品型號不同」不是理由。兩個型號、同一種收費方式，放同一條流就好。

多拆不是免費的：每一條流都要填一整套價格、毛利率、通路與收費模式。拆三條，就是三倍的工作量。先從你真的說得清楚的那一條開始。

## 幫每條收入流命名，並寫下價值主張

名字會一路出現在報表裡。寫「客戶實際買的東西」，不要寫內部代號。例如「辦公套組訂閱」比「產品線 A」好。

價值主張是一句話，回答「為什麼有人願意為它付錢」。寫不出這一句，通常代表這條流還沒想清楚——這時候停下來想，比往下填數字更有價值。

## 組合元素：每條流最多三個槽位

每一條收入流底下，模型提供三個固定的元素槽位：主產品、服務、第三方產品。你可以：

- **改名**：例如主產品改成「雲端編輯器」，服務改成「導入顧問」。改名只換顯示的文字，計算方式不變。
- **標記不用**：用不到的槽位標記起來，它底下的欄位就不會出現，也不會要求你填。

每個元素也要一句價值主張：**為什麼它屬於這條流**。如果答案是「因為剛好一起賣」，再想一次——湊不出價值主張的元素，往往是成本而不是產品。

## 定義完之後會發生什麼

定義完成，系統會帶你一條流、一條流地填四組資料：價格與年度漲價、各年毛利率、通路折扣、收費模式。第一條流的必填欄位填完，第二條流的分頁才會解鎖。右側的趨勢圖會隨你輸入即時畫出各元素的價格與毛利率軌跡，讓你邊填邊看形狀是否合理。

## 三個常見錯誤

1. **把一種生意硬拆成多條流**，只為了讓報表上多幾列。後果：三倍的欄位、三倍的假設，而它們其實共用同一個客戶與同一種合約。
2. **元素掛名的價值主張寫功能不寫理由**。「它有報表功能」是功能；「客戶願意為省下的人工費每月付 300 元」才是價值主張。
3. **槽位全開但只填一半**。用不到的第三方槽位留在那裡，會讓未來的自己以為還有東西沒填。用不到就標記不用。

## 動手做

回到定義頁：決定收入流個數，命名每一條流並寫下價值主張，然後替每個元素命名、寫一句它為什麼在這條流裡。寫完之後，你再往下填的每一個數字，都會有一個明確的「這是為誰填的」。
`,Ej=`---
id: s1.12-pricing-model
session: 1
order: 11
title:
  zh: 定價決策
  en: Pricing Decisions
drivers:
  - product.stream.1.element.mainProduct.contractTerm
  - product.stream.1.renewalRate
runtimeMinutes: 6
learningOutcome:
  zh: 能為每個組合元素決定合約期（1 代表一次買斷），並為收入流填一個有依據的回購率，說出這兩個數字如何決定收入進帳的節奏
  en: Can set a contract term per bundle element (1 means a one-off sale) and enter a defensible renewal rate per revenue stream, explaining how the two numbers shape the rhythm of revenue
selfCheck:
  question:
    zh: 你的保養合約一簽 12 個月。第二年這條收入流的保養收入，主要從哪裡來？
    en: Your maintenance contracts run 12 months. Where does this stream's maintenance revenue in year two mainly come from?
  options:
    - zh: 從回購率來——今年簽約的客戶，明年按回購比例續約，滾進安裝基礎
      en: From the renewal rate — this year's sign-ups renew at that share and roll into the installed base
    - zh: 從新客戶來——回購率填 0 就好，反正會有新生意
      en: From new customers only — leave the renewal rate at 0, new business will cover it
    - zh: 引擎會自動把今年收入翻倍，不用填
      en: The engine doubles this year's revenue automatically, no input needed
  answerIndex: 0
  explanation:
    zh: 合約期 12 的保養收入，第二年靠的是「客戶續約」。回購率就是這個比例：它把今年的安裝基礎滾進後面每一年。填 0 等於宣稱沒有任何客戶續約，對訂閱型生意通常過於保守，也會把未來的收入全部算不見。引擎不會替你翻倍——高回購需要機制支撐（服務、續約提醒、客戶成功），模型只是誠實地照你填的數字算。
    en: With a 12-month term, year-two maintenance revenue comes from customers renewing. The renewal rate is exactly that share: it rolls this year's installed base into every later year. Entering 0 claims nobody renews — usually far too conservative for a subscription business, and it erases future revenue. The engine never doubles anything for you — a high renewal rate needs a mechanism (service, renewal reminders, customer success); the model just computes honestly from what you enter.
---

## 一個錯誤的決定

最貴的填法錯誤，是把「錢什麼時候進帳」填錯。

把一次賣斷的設備填成 12 個月合約期：設備的錢被攤到未來一年，第一個月的收入看起來突然變小，現金流斷了。反過來，把按月收費的保養填成 1：一整年的保養費擠進第一個月，後面十一個月顯示零收入。兩種錯法模型都不會擋你——它照你填的算。

## 這一欄在做什麼

**合約期（月）**問的是：客戶一次買多久？

- 填 **1**：一次性銷售。錢在賣掉的那個月全部認列。
- 填 **12**：一年合約。系統把這筆錢拆成 12 個月認列。
- 合約期越長，每個月認列的錢越少，客戶下次回來也越晚。

**回購率**問的是：今年買過的客戶，明年還會再買的比例是多少？留住老客戶比找新客戶便宜，這個數字會影響後面每一年的收入。

## 它在模型裡接到哪裡

合約期接到安裝基礎、收入與毛利：它決定一筆錢用幾個月認列，也決定客戶何時回到市場。回購率接到後面每一年的收入：今年的安裝基礎按這個比例滾進明年。

兩條規則要記住：**同一條收入流裡的合約產品要填一樣的合約期**（一次性銷售填 1，不受這條限制）；合約期的合法範圍是 1 到 60 的整數月，1、3、6、12、24 覆蓋大多數生意。

## 別人填多少

合約期：常見的填法是 1（買斷）、3、6、12（年約）、24。大多數模板的回購率預設是 0——等於宣稱沒有任何客戶回來，對有續約機制的生意通常過於保守。

回購率不要為了好看灌高。顧問常見的錯，是同時「漲價」和「宣稱九成客戶會回來」：漲價會把客戶推向競爭者，高回購需要機制支撐，不是需要一個大數字。

## 三個常見錯誤

1. **一次性賣斷填了 12**。設備的收入被攤到未來，第一年看起來虧，現金流規劃全錯。
2. **同一條流裡的合約產品填了不同合約期**。規則是一條流只允許一種大於 1 的合約期；真的有兩種收費節奏，就拆成兩個元素或兩條收入流。
3. **回購率灌高沒有機制**。九成的回購率需要九成的機制：服務、續約提醒、客戶成功。填一個你說不出怎麼達成的數字，等於把問題藏給未來的自己。

## 動手做

打開選單的「收費模式」項目，精靈會停在這兩格：

1. 填你主要產品的**合約期**：買斷填 1，年約填 12。
2. 填這條收入流的**回購率**：用你真實的續約或回購資料；沒有資料就用最保守的估計。
3. 點欄位旁的「教學」氣球，確認這兩格的規則你都沒踩線。

## 自我檢測

回答上面的單選題。如果選了「回購率填 0」，想想你的保養客戶明年真的全部消失嗎？如果選了「引擎會自動翻倍」，回到模型看一眼：引擎從不發明收入，它只誠實地照你填的數字算。
`,jj=`---
id: s2.01-channel-is-a-promise
session: 2
order: 1
title:
  zh: 通路是承諾，不是選項
  en: A Channel Is a Promise, Not an Option
drivers:
  - gtm.stream.1.store.ownCount.q1
runtimeMinutes: 6
learningOutcome:
  zh: 能說明自有門市數同時放大收入線與固定成本，並算出它在第 1 年鎖住多少店租
  en: Can explain that the own-store count scales both the revenue line and fixed cost, and can compute the rent it locks in for year 1
selfCheck:
  question:
    zh: 開 3 間自有門市，每間月租 150,000 元，四季都填 3 間。第 1 年店租多少？
    en: You open 3 own stores at 150,000 rent each per month and enter 3 for all four quarters. What is year-1 store rent?
  options:
    - zh: '5,400,000'
      en: '5,400,000'
    - zh: '1,350,000'
      en: '1,350,000'
    - zh: '450,000'
      en: '450,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §6.3：店租 = 每間月租 ×（三條收入流的自有門市數相加）。§0 規定年度值是該年 12 個月相加。3 × 150,000 × 12 = 5,400,000。1,350,000 是只算一季（3 個月）的結果；450,000 才是一個月的數字。
    en: MODEL-SPEC §6.3: store rent = monthly rent per store times the own-store counts of all three revenue streams. Section 0 says an annual figure is the sum of its 12 months. 3 x 150,000 x 12 = 5,400,000. The 1,350,000 figure counts a single quarter; the 450,000 figure counts a single month.
---

## 一個錯誤的決定

一個團隊在 \`gtm.stream.1.store.ownCount.q1\`（自有門市數，第 1 季）填 6。

理由：「通路越多，賣越多。」

每間店月租 120,000 元。模型從第 1 個月開始扣 720,000 元店租，一年 8,640,000 元。

同一時間，這 6 間店每間每月賣 25 台、單價 2,000 元，月收入 300,000 元。

店租是那些店收入的 2.4 倍。

第 8 個月現金轉負。他們以為問題是「賣得不夠快」，問題其實是第 1 個月就簽下去的租約。

## 這一欄在做什麼

\`gtm.stream.1.store.ownCount.q1\` 是第 1 季的自有門市數。單位是「間」，預設 0。

這一欄一個數字、兩條去處。

第一條，它變成銷量（MODEL-SPEC §2.1）：

\`\`\`
newAdds_ownStore[m] = numOwnStores × unitsPerStorePerMonth
\`\`\`

第二條，它變成固定成本（§6.3）：

\`\`\`
storeRental[m] = rentPerStorePerMonth × ( ownStores_s1[m] + ownStores_s2[m] + ownStores_s3[m] )
\`\`\`

來源 \`I272 = T2!$D$117 * (T2!D51 + T2!D76 + T2!D26)\`。

注意第二條公式裡**沒有銷量**。賣 0 也照付。這是固定成本的定義。

還有一件事容易看錯：第二條公式把**三條收入流**的自有門市數加在一起。你為收入流 2 和收入流 3 各填的門市數，也會乘到同一個單價上。

季度展開規則（§0.1）：每季第一個月取輸入值，季內其餘月份沿用前一月。

\`\`\`
newAdds[m] = (m ∈ {1,4,7,10}) ? quarterlyInput[quarter(m)] : newAdds[m-1]
\`\`\`

所以第 1 季填 6，代表 1、2、3 月每月都是 6 間。

## 它在模型裡接到哪裡

\`\`\`
自有門市數 → 新增數 → 安裝基數 → 收入 → 毛利 → 自由現金流 → 企業價值
自有門市數 → 店租 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 新增數：\`docs/MODEL-SPEC.md\` §2.1。來源 \`I23\`。
- 安裝基數：§2.3。各通路各自累計。
- 收入：§3.2。
- 毛利：§4.2 路徑 2。\`online\` / \`store\` / \`channel\` 從數量重算，再扣第三方抽成。
- 店租：§6.3。只算自有門市。
- 總營業費用：§6.5。
- EBITDA：§7。
- 自由現金流：§8.1。企業價值：§8.4。

這一欄是少數「同時出現在分子和分母」的輸入。調它之前，先問：我是要賣更多，還是要多簽一份租約？

## 別人填多少

registry 對 \`gtm.stream.1.store.ownCount.q1\` **沒有** benchmark 區間。

我們不肯編這個數字。開幾間店取決於你的資本、你的地段、你的團隊，這些資料只有你有。

填你**現在已經在付錢**的間數。不是你想開的間數，不是你計畫第 3 年會開的間數。

## 三個常見錯誤

1. 只看到這一欄會增加銷量，沒看到它同時鎖住固定成本（§6.3）。後果：收入要等客戶上門，租金第 1 個月就開始扣，兩者的時間點差好幾個月。
2. 把第三方門市也填進自有欄位。後果：店租與通路抽成被算兩次（§6.3 + §1.1），每多填一間就多算 1,440,000 的店租（120,000 × 12），而那間店的成本本來已經在抽成裡了。
3. 以為季中可以關店止血。後果：Y2 到 Y5 是**年度**輸入（§0.1），一填就是 12 個月同值，你想縮也縮不了。

## 動手做

把 \`gtm.stream.1.store.ownCount.q1\` 從 0 改成 3，把 \`gtm.store.rentPerStorePerMonth\` 填 120,000。

看店租那一列：每月 360,000，一年 4,320,000。這筆錢在你賣出第一台之前就要付。

然後把每間店的月產能改成 0。店租**完全不動**，收入變成 0。

這個練習的目的：讓你看到這一欄買的不是銷量，是「每月一定要付的錢」。銷量是另一欄（每間店每月產能）負責的。

## 自我檢測

開 3 間自有門市，每間月租 150,000 元，四季都填 3 間。第 1 年店租多少？

- 5,400,000
- 1,350,000
- 450,000

答案：第一個。

§6.3：店租 = 每間月租 ×（三條收入流的自有門市數相加）。§0 規定年度值是該年 12 個月相加。3 × 150,000 × 12 = 5,400,000。
`,Nj=`---
id: s2.02-capacity-not-demand
session: 2
order: 2
title:
  zh: 你填的是產能，不是需求
  en: You Enter Capacity, Not Demand
drivers:
  - gtm.stream.1.direct.local.unitsPerHC.q1
runtimeMinutes: 8
learningOutcome:
  zh: 能用手算表格說明季度欄的月度展開規則，並算出「把季度欄當成季度總量」會造成 3 倍誤差
  en: Can hand-compute the quarterly-to-monthly expansion and quantify the 3x error caused by reading the quarterly field as a quarterly total
selfCheck:
  question:
    zh: 第 3 季欄位填 12，業務 3 人，其餘季不動。第 8 個月新增幾件？
    en: You enter 12 in the Q3 field with 3 salespeople and leave other quarters alone. How many units are added in month 8?
  options:
    - zh: '36'
      en: '36'
    - zh: '12'
      en: '12'
    - zh: '108'
      en: '108'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §0.1：每季第一個月取值，季內其餘月份沿用前一月。第 7 月取第 3 季的值，第 8 月沿用第 7 月。§2.1：新增 = 業務人數 × 每人每月件數 = 3 × 12 = 36。108 是把 12 又乘了 3 個月，但這一欄本來就是每月值。
    en: MODEL-SPEC §0.1: the first month of each quarter takes the input and the rest of the quarter carries the prior month forward. Month 7 takes the Q3 value and month 8 repeats month 7. Section 2.1: adds = headcount x units per person per month = 3 x 12 = 36. The 108 figure multiplies by 3 months again, but this field is already a monthly rate.
---

## 一個錯誤的決定

一個創辦人在第 2 季那欄填 20。

他的意思是：「第 2 季總共賣 20 台。」

模型讀到的是：「4 月、5 月、6 月，**每個月**賣 20 台。」

第 2 季實際出貨 60 台。差 3 倍。

他後來照 60 台去跟工廠下單。

這一欄的名字裡藏了兩個容易跳過去的詞：「每人」「每月」。它既不是整季的總量，也不是整隊的產量。

## 這一欄在做什麼

\`gtm.stream.1.direct.local.unitsPerHC.q1\` 是本地業務**每人每月**成交件數，第 1 季。單位 \`unitsPerMonth\`，預設 0。

模型的公式（MODEL-SPEC §2.1）：

\`\`\`
newAdds_direct[s][m] = localHC × unitsPerHC
                       + overseasCities × HCperCity × unitsPerHC
\`\`\`

來源 \`I13\`。這一條是**純乘法**，沒有上限、沒有飽和項。

然後是季度展開（§0.1）。第 1 年的通路輸入是**季度**欄：\`D\`=Q1、\`E\`=Q2、\`F\`=Q3、\`G\`=Q4。展開規則是：

\`\`\`
newAdds[m] = (m ∈ {1,4,7,10}) ? quarterlyInput[quarter(m)] : newAdds[m-1]
\`\`\`

來源：\`I13 = T2!D12*T2!D13 + …\`，\`J13 = +I13\`，\`K13 = +J13\`，\`L13 = T2!E13*E12 + …\`。

翻譯成白話：每季第一個月取你填的數，季內其餘兩個月**沿用前一月**。

Y2 到 Y5 是**年度**輸入，展開為該年 12 個月同值（§0.1）。

現在自己算一次。設定：業務 2 人，Q1 填 10，Q2 填 20，Q3 填 20，Q4 填 20。

| 月 | 每人每月件數 | 業務人數 | 當月新增 |
|---|---|---|---|
| m1 | 10（Q1 取值） | 2 | 20 |
| m2 | 10（沿用 m1） | 2 | 20 |
| m3 | 10（沿用 m1） | 2 | 20 |
| m4 | 20（Q2 取值） | 2 | 40 |
| m5 | 20（沿用 m4） | 2 | 40 |
| m6 | 20（沿用 m4） | 2 | 40 |

Q1 出貨 60，Q2 出貨 120。

如果你以為「Q2 填 20」是「Q2 共 20 件」，你預期的是 20，實際是 120。

要讓 Q2 真的只有 20 件，你該填的是 20 ÷ 3 ÷ 2 ≈ 3.3。

## 它在模型裡接到哪裡

\`\`\`
每人每月件數 → 新增數 → 安裝基數 → 收入 → 毛利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 新增數：\`docs/MODEL-SPEC.md\` §2.1。來源 \`I13\`。
- 季度展開：§0.1。每季第一個月取值，季內沿用。
- 安裝基數：§2.3。\`installedBase[m] = newAdds[m] + installedBase[m − 1]\`。
- 收入：§3.2。\`revenue = units × price × (1 − discount) / contractTerm\`。
- 毛利：§4.2。

還有一件事要說清楚：這一欄是**產能**，不是需求。

模型不會問「市場要多少」。它只算「你有幾個人、每人每月做得幾件」，然後把結果當成出貨量。

所以這一欄的正確填法是：**你的業務團隊一個月實際能完成幾件**。不是市場規模，不是年度目標除以 12。

## 別人填多少

以下區間來自 registry，全部標記為未驗證。這些數字尚未驗證，請用你自己的實際數據取代：

- 低價高量 B2B：\`3 – 15\` 件／人／月
- 高價低量 B2B：\`0.2 – 1.5\` 件／人／月
- 零售門市：\`20 – 120\` 件／月

第三個區間的單位是「每間店每月」，不是每人。它屬於門市通路那條線，不要填進這一欄。

高價低量 B2B 那一條值得停一下：0.2 到 1.5 代表一位業務**一個月做不完一件到做一件半**。賣大型設備或企業級合約的團隊，填 5 就是錯的，錯在數量級。

## 三個常見錯誤

1. 把季度欄當成季度總量。後果：整個第 1 年的銷量高估 3 倍，而第 1 年正是你要照它去下單、招人、募錢的那一年。
2. 填「我想賣多少」而不是「一個人一個月做得完多少」。後果：這一欄從產能變成願望，模型照單全收，因為 §2.1 沒有任何檢查會擋你。
3. 改了 Q2 卻以為 Q1 也會跟著變。後果：§0.1 規定每季第一個月才取新值，Q1 完全不受 Q2 影響，你以為自己調過了。

## 動手做

先填一個你會後悔的數字：\`unitsPerHC.q1\` = 100，業務 1 人，其餘季度留 0。

看第 1 個月新增 100，第 2、3 月也是 100，第 4 月掉到 0。

這三個 100 就是「季度欄每月取值、季內沿用」的樣子。第 4 月掉到 0 是因為 Q2 那欄是 0，不是因為模型壞了。

然後改成你會用的數字：Q1 到 Q4 各填你實際的每人每月件數。看 12 個月的曲線——它應該是一階一階的台階，不是平滑的斜線。台階是正確的，平滑才是錯的。

## 自我檢測

第 3 季欄位填 12，業務 3 人，其餘季不動。第 8 個月新增幾件？

- 36
- 12
- 108

答案：第一個。

§0.1：第 7 月取第 3 季的值，第 8 月沿用第 7 月。§2.1：3 × 12 = 36。108 是把每月值又乘了 3 個月。
`,Cj=`---
id: s2.03-sales-ramp
session: 2
order: 3
title:
  zh: 業務產能怎麼放大
  en: How Sales Capacity Scales
drivers:
  - gtm.stream.1.direct.local.salesHC.q1
runtimeMinutes: 6
learningOutcome:
  zh: 能說明業務人數與每人產能是純乘法關係，並指出模型沒有到職訓練期、這個假設在第 1 年最危險
  en: Can explain that headcount and per-person output multiply linearly, and can point out that the model has no onboarding ramp, which is most dangerous in year 1
selfCheck:
  question:
    zh: 業務從 3 人變成 6 人，每人每月件數不動。模型的月產能怎麼變？
    en: Sales headcount goes from 3 to 6 and units per person per month stay the same. What happens to modelled monthly output?
  options:
    - zh: '正好翻倍，從第 1 個月就翻倍'
      en: 'It exactly doubles, from month 1'
    - zh: '前幾個月較慢，之後才翻倍'
      en: 'It grows slowly at first, then doubles'
    - zh: '不變，因為每人產能沒動'
      en: 'Nothing, because per-person output did not change'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §2.1：newAdds_direct = localHC × unitsPerHC。這是純乘法，沒有訓練期、沒有名額、沒有飽和項。人數翻倍，當月產能就翻倍。現實中新人前幾個月通常不到一半產能，模型不會幫你扣掉那一段。
    en: MODEL-SPEC §2.1: newAdds_direct = localHC x unitsPerHC. It is a pure product with no ramp, no quota and no saturation term. Double the headcount and output doubles that same month. In reality new hires run below half rate for months, and the model will not deduct that for you.
---

## 一個錯誤的決定

一個團隊第 1 季填業務 3 人，第 2 季填 6 人。

第 3 季填 12 人。

理由：「我們第 2 年的收入目標是第 1 年的 4 倍，所以業務也要 4 倍。」

模型照做。第 7 個月開始，產能是第 1 個月的 4 倍。

但薪資也從第 7 個月開始翻倍。而新進的 6 位業務，前 3 到 6 個月通常做不到老業務的一半。

模型不知道這件事。它只知道乘法。

## 這一欄在做什麼

\`gtm.stream.1.direct.local.salesHC.q1\` 是本地業務人數，第 1 季。單位 \`count\`，預設 0。

模型的公式（MODEL-SPEC §2.1）：

\`\`\`
newAdds_direct[s][m] = localHC × unitsPerHC
                       + overseasCities × HCperCity × unitsPerHC
\`\`\`

來源 \`I13\`。

這一條公式裡，放大產能只有兩個旋鈕：

1. 人多（\`salesHC\`）
2. 每人做得多（\`unitsPerHC\`）

兩個旋鈕在模型裡**完全等價**。2 人每人 20 件，和 4 人每人 10 件，模型算出來的收入一模一樣。

這是重點：模型分不出「小而強」和「大而弱」。

模型**沒有**的東西：

- 到職訓練期。你填的人第 1 個月就滿產能。
- 名額或市場飽和。§2.1 沒有上限項。
- 離職。人只增不減。
- 區域互相搶單。

季度展開同 §0.1：每季第一個月取值，季內其餘月份沿用前一月。

## 它在模型裡接到哪裡

\`\`\`
業務人數 → 新增數 → 安裝基數 → 收入 → 毛利 → 自由現金流 → 企業價值
業務人數 → 薪資 → 總營業費用 → EBITDA → 自由現金流
\`\`\`

逐條規則出處：

- 新增數：\`docs/MODEL-SPEC.md\` §2.1。來源 \`I13\`。
- 季度展開：§0.1。
- 收入：§3.2。合約期切換看 §3.1，\`contractTerm\` 接受 1 到 60 的整數月數：1 是一次性銷售，收入只看當月新增數；大於 1 是期間合約，收入看安裝基數。0、負數、半個月、61 以上會被模型擋掉。v6.2 只收 1 和 12，本專案刻意放寬，柵欄留著。
- 薪資：業務屬於 §5.3 的 Sales 分組，來源工作表 T2。全負擔成本的公式形態在 §6.1：\`Σ 人數 × 月薪 × (1 + benefitOverhead)\`。
- 總營業費用：§6.5。
- EBITDA：§7。

第二條路徑是這一欄的代價。第一條路徑是它的好處。

好處要等客戶簽單才進來，代價從到職那天就開始出去。這個時間差在第 1 年最致命，因為第 1 年現金最緊（§2.2 規定第 1 年沒有續約收入）。

## 別人填多少

registry 對 \`gtm.stream.1.direct.local.salesHC.q1\` **沒有** benchmark 區間。

我們不肯編這個數字。業務人數取決於你的資本與你打算花多久把人訓練好。

比較務實的做法是倒過來算：先決定你第 1 年養得起幾位業務（用 §6.1 的全負擔成本，不是薪資），再決定這幾位每人每月要完成幾件才夠。

## 三個常見錯誤

1. 以為模型會幫你算到職訓練期。後果：第 1 年銷量高估，而第 1 年正是現金最少的時候，你的現金缺口被低估。
2. 用第 2 年的收入目標決定第 1 年的人力。後果：薪資立刻發生（§6.1），收入要等合約期跑完才穩定（§3.1），中間那段就是你募資的額度。
3. 只調人數、不調每人產能。後果：兩個旋鈕在模型裡等價，但成本差很多——加人是永久固定成本，提高每人產能不用花錢。你選了較貴的那一個。

## 動手做

設定：\`salesHC.q1\` = 4，\`unitsPerHC.q1\` = 10。月產能 40。

現在做兩個版本，其他全部不動：

- 版本 A：\`salesHC.q1\` 改成 8，\`unitsPerHC.q1\` 維持 10。月產能 80。
- 版本 B：\`salesHC.q1\` 維持 4，\`unitsPerHC.q1\` 改成 20。月產能 80。

兩個版本的收入**完全相同**。

現在去看薪資那一列。版本 A 的業務薪資是版本 B 的兩倍。

同樣的收入，一個多花一倍的人事，一個不多花。這就是為什麼「先想怎麼提高每人產能，再想加人」。

## 自我檢測

業務從 3 人變成 6 人，每人每月件數不動。模型的月產能怎麼變？

- 正好翻倍，從第 1 個月就翻倍
- 前幾個月較慢，之後才翻倍
- 不變，因為每人產能沒動

答案：第一個。

§2.1 是純乘法，沒有訓練期也沒有飽和項。現實中新人前幾個月產能較低，模型不會替你扣掉那一段——那段損失要你自己用別的方式反映（例如把第 1 季的每人產能調低）。
`,_j=`---
id: s2.04-channel-discount
session: 2
order: 4
title:
  zh: 經銷抽成扣在誰身上
  en: Who Pays the Reseller's Cut
drivers:
  - product.stream.1.element.mainProduct.resellerDiscount
runtimeMinutes: 7
learningOutcome:
  zh: 能說明通路折扣只扣在該通路的銷售數量上，並算出抽成對毛利是 1 比 1 的侵蝕、以及抽成大於毛利率時毛利轉負
  en: Can explain that a channel discount is applied to that channel's unit volume, and can show that the cut erodes gross profit one-for-one and turns it negative once the cut exceeds the margin
selfCheck:
  question:
    zh: 經銷通路毛利率填 0.30、resellerDiscount 填 0.35。會發生什麼？
    en: The reseller channel has gross margin 0.30 and resellerDiscount 0.35. What happens?
  options:
    - zh: '毛利變成負的，賣越多虧越多'
      en: 'Gross profit goes negative; every extra unit loses money'
    - zh: '毛利率還是 30%，抽成只是少收一點'
      en: 'Margin is still 30%; the cut just trims revenue slightly'
    - zh: '模型會擋下來，不讓你這樣填'
      en: 'The model rejects the combination'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §4.2 路徑 2：gp_channel = units × basePrice × margin − units × basePrice × resellerDiscount，也就是 units × basePrice × (margin − discount)。0.30 − 0.35 = −0.05，毛利為負。模型不會擋，它照算。
    en: MODEL-SPEC §4.2 path 2: gp_channel = units x basePrice x margin − units x basePrice x resellerDiscount, i.e. units x basePrice x (margin − discount). 0.30 − 0.35 = −0.05, so gross profit is negative. The model does not stop you; it just computes.
---

## 一個錯誤的決定

一個團隊把 \`resellerDiscount\`（經銷商折扣）填 0.05。

問他們為什麼，他說：「我們給經銷商的折扣是 5%。」

再問：那經銷商從售價裡抽多少？

「30%。但那是經銷商自己從售價扣的，跟我們的報表無關。」

這就錯了。在這個模型裡，那 30% **完全有關**，而且它主要不吃收入，它吃毛利。

經銷通路每月 200 台、單價 2,000 元、毛利率 40%：

| \`resellerDiscount\` | 月收入 | 月毛利 |
|---|---|---|
| 0.05（你填的） | 380,000 | 140,000 |
| 0.30（實際的） | 280,000 | 40,000 |

收入少 26%，毛利少 **71%**。

## 這一欄在做什麼

\`product.stream.1.element.mainProduct.resellerDiscount\` 是收入流 1 主產品的經銷商折扣。單位 \`percent\`，預設 0。

這一欄在 T1 分頁（來源 T1 \`N\` 欄），不在 Session 2 的輸入表上。這是故意的：折扣是**產品定價**的一部分，但它的後果要到 Session 2 選了經銷通路才看得見。

MODEL-SPEC §1.1 的對應表：

| 通路 | 自有子通路 | 第三方子通路 | 折扣來源 |
|---|---|---|---|
| \`renewal\` | 全部 | — | 無折扣 |
| \`direct\` | 本地 + 海外直銷 | — | 無折扣 |
| \`online\` | own site | 3rd-party sites | \`onlineCommission\`（T1 \`O\` 欄） |
| \`store\` | own store | 3rd-party stores | \`storeCommission\`（T1 \`P\` 欄） |
| \`channel\` | reseller | — | \`resellerDiscount\`（T1 \`N\` 欄） |

規則（§1.1）：**折扣只扣在該通路第三方子通路的數量上，不扣自有通路。**

來源：\`I78 = IF($Q$11=1, I18 + I20*(1-$O$11), I17 + I19*(1-$O$11))\`

所以 \`direct\`（直銷）完全不受這一欄影響。你直銷賣 100 台就是 100 台。

收入公式（§3.2）：

\`\`\`
revenue = units × price × (1 − discount) / contractTerm
\`\`\`

毛利公式（§4.2 路徑 2，\`online\` / \`store\` / \`channel\` 走這條）：

\`\`\`
gp_channel = units_reseller × basePrice × margin[e][Y]
             − units_reseller × basePrice × resellerDiscount[e]
\`\`\`

來源：\`I152 = +I372*$I$11 − I372*$N$11\`。

把它因式分解，真相就出來了：

\`\`\`
gp_channel = units × basePrice × (margin − resellerDiscount)
\`\`\`

**抽成對毛利的侵蝕是 1 比 1。** 抽成多 10 個百分點，毛利率就少 10 個百分點。不是少 10% 的毛利，是少 10 個百分點。

抽成超過毛利率時，毛利轉負；剛好等於時毛利歸零。模型不會警告。

## 它在模型裡接到哪裡

\`\`\`
經銷折扣 → 經銷通路收入 → 總收入 → 毛利 → EBITDA → 自由現金流 → 企業價值
經銷折扣 → 經銷通路毛利扣項（§4.2 路徑 2）
\`\`\`

逐條規則出處：

- 折扣對應表：\`docs/MODEL-SPEC.md\` §1.1。
- 收入：§3.2。折扣以 \`(1 − discount)\` 乘在數量上。
- 毛利：§4.2 路徑 2。\`online\` / \`store\` / \`channel\` 從數量重算，再扣第三方折扣。
- 毛利率顯示：§4.3。\`grossMargin = gp / revenue\`。

一個原模型的不一致必須講清楚。

§4.2 路徑 2 用的是 \`basePrice\`（第 1 年定價），**沒有乘年度漲價因子**，但 §3.2 的收入公式有乘。後果：你從第 2 年起漲價，收入漲了，這三個通路的毛利**不跟著漲**，顯示出來的毛利率會自己往下漂。

例：basePrice 1,000、毛利率 0.40、抽成 0.15、第 2 年漲價 10%。

| 年 | 收入／台 | 毛利／台（原模型） | 顯示毛利率 |
|---|---|---|---|
| Y1 | 850 | 250 | 29.4% |
| Y2 | 935 | 250 | 26.7% |

你漲價 10%，毛利率從 29.4% 掉到 26.7%。

原模型如此，本系統已修正（偏離代號 \`R1.3-margin-path\`）。修正後毛利 = 收入 × 毛利率，顯示值就是你填的那個。

## 別人填多少

registry 對 \`resellerDiscount\` **沒有** benchmark 區間。

這一欄不該找業界數字，該翻你自己的經銷合約。合約上寫的抽成率就是這一欄該填的數。

如果同一個收入流有兩種經銷合約（例如北區 25%、南區 30%），填加權平均，並在備註裡寫清楚。

## 三個常見錯誤

1. 以為經銷商抽成「是經銷商從售價扣的，不影響我的報表」。後果：收入高估、毛利更高估，而毛利是現金流的來源（§8.1）。
2. 只填一個小折扣率，把真正的通路抽成漏掉。後果：毛利可以被吃掉三分之二以上，而報表上毛利率看起來完全正常。
3. 抽成填到等於或超過毛利率。後果：毛利轉負，賣越多虧越多，而模型不會擋你也不會警告。

## 動手做

先算一個數字：你的經銷通路毛利率減掉經銷抽成，還剩幾個百分點？

然後在模型裡做三個測試，其他欄位不動：

- 抽成填 0
- 抽成填你合約上的實際值
- 抽成填到剛好等於毛利率

第三個測試的時候，經銷通路的毛利會變成 0。看總毛利那一列掉了多少——那個金額就是經銷通路為你工作的全部代價。

最後把抽成再加 5 個百分點，毛利轉負。這是你這條產品線的**定價天花板**：抽成超過它，這個通路就不該做。

## 自我檢測

經銷通路毛利率填 0.30、\`resellerDiscount\` 填 0.35。會發生什麼？

- 毛利變成負的，賣越多虧越多
- 毛利率還是 30%，抽成只是少收一點
- 模型會擋下來，不讓你這樣填

答案：第一個。

§4.2 路徑 2：\`gp = units × basePrice × (margin − discount)\`。0.30 − 0.35 = −0.05。模型不會擋，它照算。
`,Oj=`---
id: s2.05-own-vs-third-party
session: 2
order: 5
title:
  zh: 自有通路 vs 第三方通路
  en: Own Channel vs Third-Party Channel
drivers:
  - gtm.stream.1.online.thirdPartyChannels.q1
runtimeMinutes: 6
learningOutcome:
  zh: 能算出自有與第三方通路混合後的淨實現率，並說明抽成只扣第三方、自有通路不打折
  en: Can compute the net realization rate of a mixed own plus third-party channel mix and explain that the commission applies only to the third-party volume
selfCheck:
  question:
    zh: 自有站每月賣 100 件、第三方賣 100 件、抽成 20%。淨實現率是多少？
    en: Your own site sells 100 units a month, third-party sites sell 100, commission is 20 percent. What is the net realization rate?
  options:
    - zh: '90%'
      en: '90%'
    - zh: '80%'
      en: '80%'
    - zh: '100%'
      en: '100%'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §1.1：抽成只扣第三方子通路的數量。自有 100 不打折，第三方 100 打八折變成 80，合計 180。180 ÷ 200 = 90%。80% 是把抽成套到全部銷量上，那是錯的。
    en: MODEL-SPEC §1.1: the commission reduces only the third-party sub-channel quantity. The 100 own-site units are untouched, the 100 third-party units become 80, total 180. 180 / 200 = 90 percent. The 80 percent figure applies the commission to all volume, which is wrong.
---

## 一個錯誤的決定

一個團隊一半銷量走自有網站，一半走第三方電商平台。平台抽成 20%。

財務在計畫書上寫：「通路抽成 20%，淨實現率 80%。」

模型算出來的是 90%。

差 10 個百分點。以年收入 5,000 萬計算，差 500 萬。

錯在把抽成套到了全部銷量上。自有網站那 50% **一元都不扣**。

## 這一欄在做什麼

\`gtm.stream.1.online.thirdPartyChannels.q1\` 是第三方電商平台**數量**，第 1 季。單位 \`count\`，預設 0。

注意它是「幾個平台」，不是「賣多少」。銷量是另一欄（每個平台的每月產能）負責的。

MODEL-SPEC §2.1 的公式：

\`\`\`
newAdds_3rdSite[s][m] = numOnlineChannels × unitsPerChannelPerMonth
\`\`\`

來源 \`I20\`。

所以平台數量是一個**乘數**。填 5 個平台，模型就假設 5 個平台每個都賣一樣多。

然後是折扣規則（§1.1）：

| 通路 | 自有子通路 | 第三方子通路 | 折扣來源 |
|---|---|---|---|
| \`online\` | own site | 3rd-party sites | \`onlineCommission\`（T1 \`O\` 欄） |
| \`store\` | own store | 3rd-party stores | \`storeCommission\`（T1 \`P\` 欄） |

**折扣只扣在第三方子通路的數量上，不扣自有通路。**

來源：\`I78 = IF($Q$11=1, I18 + I20*(1-$O$11), I17 + I19*(1-$O$11))\`

\`I18\` 是自有站數量，直接加進來，**沒有**乘 \`(1 − 抽成)\`。\`I20\` 是第三方數量，才乘。

自己算一次。設定：自有站每月 100 件，第三方平台 2 個、每平台每月 50 件（合計 100 件），抽成 20%。

| 項目 | 件數 | 折扣 | 計入件數 |
|---|---|---|---|
| 自有站 | 100 | 無 | 100 |
| 第三方 | 100 | 20% | 80 |
| 合計 | 200 | — | 180 |

淨實現率 = 180 ÷ 200 = **90%**。

現在把結構換一下：自有站 20 件、第三方 180 件、抽成一樣 20%。

計入 = 20 + 180 × 0.8 = 164。淨實現率 = 164 ÷ 200 = **82%**。

同樣的抽成率，不同的通路結構，淨實現率差 8 個百分點。**這一欄（平台數）就是在決定這個結構。**

## 它在模型裡接到哪裡

\`\`\`
第三方平台數 → 第三方新增數 → 安裝基數 → 收入 → 毛利 → 自由現金流 → 企業價值
第三方平台數 →（搭配抽成）→ 淨實現率
\`\`\`

逐條規則出處：

- 平台數當乘數：\`docs/MODEL-SPEC.md\` §2.1。來源 \`I20\`。
- 折扣只扣第三方：§1.1。來源 \`I78\`。
- 安裝基數：§2.3。各通路各自累計。
- 收入：§3.2。
- 毛利：§4.2 路徑 2。\`gp_online = (units_ownSite + units_3rdSite) × basePrice × margin − units_3rdSite × basePrice × onlineCommission\`。來源 \`I144 = +(I358+I361)*$I$11 − I361*$O$11\`。

注意 §4.2 那條公式：自有通路的數量**照樣貢獻毛利**，只有第三方那部分被抽成扣掉。這跟 §1.1 的規則一致。

## 別人填多少

registry 對 \`gtm.stream.1.online.thirdPartyChannels.q1\` **沒有** benchmark 區間。

這一欄不該用業界數字。你現在實際上了幾個平台，就填幾個。

但要小心一個陷阱：填 5 個平台，模型假設 5 個平台產能相同。如果你的實際情況是「一個大平台佔 90%、四個小平台佔 10%」，填 5 會嚴重高估小平台的貢獻。

這種情況下比較好的做法是：填 1（把大平台單獨建模），然後用「每平台每月產能」那欄反映實際總量。

## 三個常見錯誤

1. 把抽成率當成整體淨實現率。後果：自有通路被錯誤打折，收入低估；或者反過來，忘記第三方有抽成，收入高估。
2. 以為平台數越多越好。後果：§2.1 是 \`平台數 × 每平台產能\`，加平台在模型裡是免費的線性放大，但實際上每個平台都要上架費、金流、退貨規則、人力。
3. 忘了自有通路和第三方通路在 §4.2 走同一條毛利公式。後果：你另外加了一筆「平台抽成」費用，結果抽成被算兩次（§1.1 已經扣過）。

## 動手做

設定一個兩條腿的結構：自有站每月 100 件，第三方 2 個平台、每平台 50 件，抽成 20%。

先看總收入，自己算淨實現率應該是 90%。

然後把 \`thirdPartyChannels.q1\` 從 2 改成 4，其他不動。第三方產能翻倍，淨實現率變成：

計入 = 100 + 200 × 0.8 = 260，總件數 300，淨實現率 = 86.7%。

收入變多了，但淨實現率變低了。這個「變多的收入 vs 變低的實現率」的取捨，就是這一欄的實際意義。

## 自我檢測

自有站每月賣 100 件、第三方賣 100 件、抽成 20%。淨實現率是多少？

- 90%
- 80%
- 100%

答案：第一個。

§1.1：抽成只扣第三方。100 + 100 × 0.8 = 180，180 ÷ 200 = 90%。80% 是把抽成套到全部銷量上。
`,Aj=`---
id: s2.06-marketing-floor
session: 2
order: 6
title:
  zh: 行銷預算的地板值
  en: The Marketing Budget Floor
drivers:
  - gtm.marketing.budget.floor
runtimeMinutes: 5
learningOutcome:
  zh: 能說明 MAX 地板值讓收入為 0 時行銷預算不歸零，並能判斷填太高與填太低各自會高估或低估什麼
  en: Can explain that the MAX floor keeps marketing spend non-zero at zero revenue, and can judge what an over-high or under-low floor overstates or understates
selfCheck:
  question:
    zh: 地板值 600,000、pctOfRevenue 0.10、該年收入 0。該年行銷費用是多少？
    en: Floor is 600,000, pctOfRevenue is 0.10, and that year's revenue is 0. What is that year's marketing expense?
  options:
    - zh: '600,000'
      en: '600,000'
    - zh: '0'
      en: '0'
    - zh: '60,000'
      en: '60,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §6.2：method 為 N 時，預算 = MAX(地板值, pctOfRevenue × 該年總收入)。MAX(600,000, 0.10 × 0) = 600,000。地板值存在的目的就是不讓它變 0。
    en: MODEL-SPEC §6.2: with method N the budget is MAX(floor, pctOfRevenue x that year's total revenue). MAX(600,000, 0.10 x 0) = 600,000. Preventing a zero is the entire point of the floor.
---

## 一個錯誤的決定

一個團隊把行銷預算設成「收入的 10%」，地板值填 0。

理由：「還沒賺錢就別花行銷的錢。」

第 1 年模型收入 0。行銷費用也變成 0。

然後模型繼續假設業務團隊照常成交——因為這個模型裡，行銷預算**不驅動收入**。

結果報表呈現一家「不花行銷費也能賣東西」的公司。第 1 年燒錢速度被嚴重低估，而第 1 年正是現金最緊的時候。

## 這一欄在做什麼

\`gtm.marketing.budget.floor\` 是行銷預算地板值，**每年**金額。單位 \`currency\`，預設 0。

MODEL-SPEC §6.2 的公式：

\`\`\`
marketingBudget[m] = (method == "N")
    ? MAX( floorAmount, pctOfRevenue × totalRevenue[year] ) / 12
    : manualAmount[year] / 12
\`\`\`

來源：\`T2!K111 = IF($G$112="N", MAX($E$111, $F$111*'BP'!C67), " ")\`；\`BP!I271 = T2!$K$113/12\`

\`MAX\` 是重點。它保證預算有一個**下限**，收入再差也不會掉到 0。

自己算一次。地板值 1,200,000、pctOfRevenue 0.10：

| 年 | 該年收入 | pctOfRevenue × 收入 | MAX 取誰 | 每月預算 |
|---|---|---|---|---|
| Y1 | 0 | 0 | 地板 1,200,000 | 100,000 |
| Y2 | 6,000,000 | 600,000 | 地板 1,200,000 | 100,000 |
| Y3 | 15,000,000 | 1,500,000 | 百分比 1,500,000 | 125,000 |
| Y4 | 40,000,000 | 4,000,000 | 百分比 4,000,000 | 333,333 |

Y1 到 Y2 預算**完全不動**，即使收入從 0 漲到 600 萬。因為地板值還比百分比那條線高。

 crossover 點在 \`收入 = 地板值 ÷ pctOfRevenue = 1,200,000 ÷ 0.10 = 12,000,000\`。收入低於這個數，地板值說了算。

## 它在模型裡接到哪裡

\`\`\`
行銷預算地板值 → 行銷費用 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 行銷費用：\`docs/MODEL-SPEC.md\` §6.2。來源 \`T2!K111\`、\`BP!I271\`。
- 總營業費用：§6.5。\`totalOpex = 薪資 + 行銷 + 店租 + G&A + 呆帳\`。來源 \`I275 = SUM(I265, I271:I274)\`。
- EBITDA：§7。來源 \`I277 = +I133-I275\`。
- 自由現金流：§8.1。企業價值：§8.4。

有一件事現在就要講清楚，因為它違反直覺。

**這個模型裡，行銷預算不影響收入。**

收入的來源是 §2.1 的通路產能：業務人數 × 每人產能、門市數 × 每間產能、平台數 × 每平台產能。那六條公式裡**沒有任何一項引用行銷預算**。

所以行銷費用在模型裡是**純成本**。它不會帶來任何新增加。

這代表地板值的作用不是「驅動成長」，而是**誠實記錄你即使沒收入也會花的錢**。從這個角度說，§6.2 的 \`MAX\` 設計比常見做法好——它拒絕假設「沒收入就不用花行銷」。

同一個 \`MAX(地板值, 百分比 × 收入)\` 設計也用在資本支出上（§7.2，來源 \`T1!H36 = MAX($E$36, $F$36*'BP'!C67)\`）。

把這個性質寫成算式，它就是**最低燒錢速度**。算法只有兩步：

\`\`\`
每月停不掉的行銷錢   = 地板值 ÷ 12
收入歸零後只靠現金撐 = 現有現金 ÷ 每月停不掉的行銷錢
\`\`\`

地板值 1,200,000、手上現金 3,000,000：每月 100,000，收入完全歸零還能撐 30 個月。

地板值改成 6,000,000：每月 500,000，同樣的現金只剩 6 個月。

這個除法跟收入無關，這就是重點。地板值是一筆**收入崩跌時也不會縮減的承諾支出**，所以它決定了你最壞情況的存活時間。

一個警告：上面算的是**上限**。薪資（§6.1）與店租（§6.3）也不會隨收入縮，把它們加進去，實際月數會比較短。這裡只算行銷這一項，是因為它是六項營業費用裡最常被亂填的一項。

## 別人填多少

registry 對 \`gtm.marketing.budget.floor\` **沒有** benchmark 區間。

我們不肯編這個數字。地板值的正確來源是你自己的合約：約好的月最低投放、SaaS 工具的月費、簽了約的代理商服務費。這些是**合約金額**，不是比例。

如果你第 1 年真的打算一分錢行銷都不花，填 0 是正確的——但請先確認你的通路產能不是靠行銷填出來的。

## 三個常見錯誤

1. 地板值填 0。後果：收入為 0 的年份行銷費用也變 0，虧損期的燒錢速度被低估（§6.2 的 \`MAX\` 失效）。
2. 地板值填得遠超你實際會花的金額。後果：模型把還沒花出去的錢當成已花，燒錢速度被**高估**，於是你募了比需要的更多的錢、也稀釋了更多股份。
3. 忘了這一欄是「每年」，模型每月用 1/12（§6.2）。後果：你想填每月 10 萬，填了 10 萬，模型變成每月 8,333，行銷被低估 12 倍。

## 動手做

第一步，把收入相關的輸入全部歸零（業務人數 0、門市數 0、平台數 0）。

第二步，地板值填 600,000。看行銷費用那一列：每月 50,000，不是 0。這就是地板值在做的事。

第三步，地板值改回 0。行銷費用變 0。

第四步，比較兩個版本的累計現金。差 600,000。

第五步，拿你手上實際的現金除以 50,000。那就是收入歸零後、只有行銷停不掉時你還能撐的月數。然後把地板值改成 3,000,000，每月變成 250,000，是原本的 5 倍，同一筆現金能撐的月數只剩五分之一。

問自己一個問題：第 1 年你實際上會不會花行銷？如果會，第 3 步那個版本就是謊言，即使它在報表上看起來「比較省」。

## 自我檢測

地板值 600,000、pctOfRevenue 0.10、該年收入 0。該年行銷費用是多少？

- 600,000
- 0
- 60,000

答案：第一個。

§6.2：\`MAX(地板值, pctOfRevenue × 總收入)\` = \`MAX(600,000, 0)\` = 600,000。不讓它歸零就是地板值存在的原因。
`,Rj=`---
id: s2.07-store-rent-only-own
session: 2
order: 7
title:
  zh: 店租只算自有門市
  en: Rent Applies to Own Stores Only
drivers:
  - gtm.store.rentPerStorePerMonth
runtimeMinutes: 5
learningOutcome:
  zh: 能說明店租公式只乘自有門市數，並指出把第三方門市也算進店租會造成成本雙重計算
  en: Can show that the rent formula multiplies only own-store counts, and can identify the double counting that results from charging rent on third-party stores
selfCheck:
  question:
    zh: 自有門市 2 間、第三方門市 3 間、每間月租 120,000。模型的年度店租是多少？
    en: You have 2 own stores and 3 third-party stores, rent is 120,000 per store per month. What is the model's annual rent?
  options:
    - zh: '2,880,000'
      en: '2,880,000'
    - zh: '7,200,000'
      en: '7,200,000'
    - zh: '1,440,000'
      en: '1,440,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §6.3：店租 = 每間月租 ×（三條收入流的自有門市數相加），不含第三方門市。2 × 120,000 × 12 = 2,880,000。7,200,000 是把 5 間店都算進去了，那 3 間的成本已經走 storeCommission。
    en: MODEL-SPEC §6.3: rent = monthly rent per store times the own-store counts of the three revenue streams, excluding third-party stores. 2 x 120,000 x 12 = 2,880,000. The 7,200,000 figure charges all 5 stores; those 3 are already paid for through storeCommission.
---

## 一個錯誤的決定

一個團隊有 2 間自己經營的門市，另外在 3 家連鎖賣場裡設了專櫃。

財務把 \`rentPerStorePerMonth\` 填 120,000，然後在自有門市數那欄填了 5。

理由：「我們總共 5 間店在賣東西。」

模型年度店租變成 7,200,000 元。

實際上他自己那 2 間一年付 2,880,000 元。那 3 家賣場的專櫃，成本是賣場從售價抽成，**不另付租金**。

他多算了 4,320,000 元，而且那 3 間專櫃的抽成**另外還扣過一次**。同一筆通路成本被算兩遍。

## 這一欄在做什麼

\`gtm.store.rentPerStorePerMonth\` 是每間**自有**門市每月租金。單位 \`currencyPerMonth\`，預設 0。

MODEL-SPEC §6.3 的公式：

\`\`\`
storeRental[m] = rentPerStorePerMonth
                 × ( ownStores_s1[m] + ownStores_s2[m] + ownStores_s3[m] )
\`\`\`

來源：\`I272 = T2!$D$117 * (T2!D51 + T2!D76 + T2!D26)\`

兩個重點：

1. 括號裡只有**自有**門市。第三方門市不在這條公式裡。
2. 括號裡是**三條收入流**的自有門市相加。你為收入流 1、2、3 各填的自有門市數，都會乘到同一個單價上。

第三方門市的成本走哪條路？§1.1 的通路折扣表：

| 通路 | 自有子通路 | 第三方子通路 | 折扣來源 |
|---|---|---|---|
| \`store\` | own store | 3rd-party stores | \`storeCommission\`（T1 \`P\` 欄） |

§1.1 規定：折扣只扣在第三方子通路的數量上。來源 \`I78\`。

所以第三方專櫃的成本是「賣場從售價抽走一部分」，表現在收入被扣減，不是表現在費用增加。

自己算一次。自有 2 間、第三方 3 間、月租 120,000、抽成 25%、每間每月賣 30 件、單價 2,000。

| 項目 | 自有 2 間 | 第三方 3 間 |
|---|---|---|
| 每月件數 | 60 | 90 |
| 抽成扣件 | 無 | 90 × 0.25 = 22.5 件 |
| 每月店租 | 2 × 120,000 = 240,000 | 0 |

第三方那 3 間你付的代價是 22.5 件的收入，約 45,000 元。不是 360,000 元租金。

## 它在模型裡接到哪裡

\`\`\`
每間月租 → 店租 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 店租：\`docs/MODEL-SPEC.md\` §6.3。來源 \`I272\`。
- 總營業費用：§6.5。來源 \`I275 = SUM(I265, I271:I274)\`。
- EBITDA：§7。來源 \`I277 = +I133-I275\`。
- 自由現金流：§8.1。企業價值：§8.4。
- 自有門市數怎麼變成銷量：§2.1，\`newAdds_ownStore = numOwnStores × unitsPerStorePerMonth\`。
- 第三方門市抽成：§1.1 與 §4.2 路徑 2。

店租是**固定成本**。§6.3 的公式裡沒有銷量項，所以收入 0 也照付。這跟 §6.4 的 G&A 與呆帳形成對比——那兩個是 \`收入 × 百分比\`，純變動成本，收入 0 就是 0。

## 別人填多少

registry 對 \`gtm.store.rentPerStorePerMonth\` **沒有** benchmark 區間。

這一欄的正確來源是你的租約。填你實際每個月付的金額，含管理費。

如果三條收入流的門市租金差很多（例如直營旗艦店 30 萬、社區門市 8 萬），這一欄是**單一數字**，它會套到所有自有門市上。這種情況下填加權平均，並在備註寫清楚。

## 三個常見錯誤

1. 把第三方門市也填進自有門市數。後果：店租與通路抽成雙重計算（§6.3 + §1.1），本課的例子把 2,880,000 變成 7,200,000，多算 4,320,000，而這個錯誤在報表上看不出來。
2. 忘了這一欄會乘到三條收入流的自有門市總和。後果：你只為收入流 1 開了 2 間店，但也在收入流 2、3 各填了門市數，店租變成 3 倍。
3. 以為店租會隨銷量下降。後果：§6.3 沒有銷量項，收入掉到 0 店租不動，但你以為它會跟著縮，於是最壞月份的現金缺口被低估。

## 動手做

先算一個數字：你所有**自有**門市每月付多少租金？把租約上的數字加總，不要含專櫃。

然後在模型裡填 \`rentPerStorePerMonth\` = 那個總額 ÷ 自有間數。自有間數只填自己經營的。

看店租那一列，確認它等於你手上那個總額。

最後做一個測試：把某條收入流的自有門市數改成 0，看店租掉多少。那個差額就是那一條收入流替你背的固定成本。如果它比那條線貢獻的毛利還大（§4.2），那條線在賠錢。

## 自我檢測

自有門市 2 間、第三方門市 3 間、每間月租 120,000。模型的年度店租是多少？

- 2,880,000
- 7,200,000
- 1,440,000

答案：第一個。

§6.3：店租 = 每間月租 ×（三條收入流的自有門市數相加），不含第三方。2 × 120,000 × 12 = 2,880,000。
`,Mj=`---
id: s2.08-flat-output-rising-headcount
session: 2
order: 8
title:
  zh: 產能不變、人力增加 = 危險訊號
  en: Flat Output, Rising Headcount Is a Warning
drivers:
  - gtm.stream.1.direct.local.salesHC.q2
runtimeMinutes: 6
learningOutcome:
  zh: 能用每人每月產能這個比值診斷擴張計畫，並說明模型沒有邊際遞減項，所以爬坡風險要由使用者自己反映
  en: Can use the units-per-person ratio to diagnose an expansion plan, and can explain that the model has no diminishing-returns term so ramp risk must be entered by the user
selfCheck:
  question:
    zh: 業務從 5 人變成 10 人，unitsPerHC 維持 12。模型的月產能從 60 變成 120。這隱含了什麼假設？
    en: Headcount goes from 5 to 10 and unitsPerHC stays at 12, so modelled output goes from 60 to 120. What assumption does that hide?
  options:
    - zh: '新人第一天就和資深業務一樣強，而且客戶來源不會被抽乾'
      en: 'New hires are as productive as veterans on day one and the lead pool never runs dry'
    - zh: '行銷預算也必須同時翻倍'
      en: 'The marketing budget must double as well'
    - zh: '折現率變低了'
      en: 'The discount rate fell'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §2.1 是純乘法，沒有學習曲線也沒有飽和項。人數翻倍、每人產能不動，模型就讓產能立刻翻倍。這等於宣稱新人零訓練期、而且市場沒有上限。
    en: MODEL-SPEC §2.1 is a pure product with no learning curve and no saturation term. Double the headcount with unchanged per-person output and output doubles instantly. That asserts zero ramp time and an inexhaustible market.
---

## 一個錯誤的決定

一個團隊的擴張計畫長這樣：

| 季 | 業務人數 | 每人每月件數 | 月產能 |
|---|---|---|---|
| Q1 | 4 | 10 | 40 |
| Q2 | 8 | 10 | 80 |

第 2 季人數翻倍，每人產能**一個數字都沒改**。

模型老實回答：產能翻倍。

但「每人產能維持 10」這個決定，等於在宣稱兩件事：

1. 新進的 4 位業務，第 1 個月就和做了兩年的資深業務一樣強。
2. 團隊翻倍之後，每個人手上的客戶來源一樣充足。

這兩件事通常都不成立。這一欄（\`salesHC.q2\`）就是讓你看見這個假設的地方。

## 這一欄在做什麼

\`gtm.stream.1.direct.local.salesHC.q2\` 是本地業務人數，第 2 季。單位 \`count\`，預設 0。

模型的公式（MODEL-SPEC §2.1）：

\`\`\`
newAdds_direct[s][m] = localHC × unitsPerHC
                       + overseasCities × HCperCity × unitsPerHC
\`\`\`

來源 \`I13\`。

這一條公式**只有乘法**。它沒有：

- 學習曲線（新人產能較低）
- 邊際遞減（團隊越大，每人分到的資源越少）
- 市場飽和（潛在客戶總數有限）
- 離職

所以模型永遠不會告訴你「你加太多人了」。它只會把人數乘下去。

診斷方法很簡單，把兩個欄位除一下：

\`\`\`
每人每月產能 = 月產能 ÷ 業務人數
\`\`\`

這個比值就是 \`unitsPerHC\`。**人力上升而這個比值不動，就是危險訊號。**

現在把剛才那個計畫改成誠實的版本。假設新人前兩季只有 50% 產能：

| 季 | 資深 | 新人 | 實際月產能 | 模型若填 10 | 該填的比值 |
|---|---|---|---|---|---|
| Q1 | 4 | 0 | 4 × 10 = 40 | 40 | 10.0 |
| Q2 | 4 | 4 | 4 × 10 + 4 × 5 = 60 | 80 | 60 ÷ 8 = 7.5 |
| Q3 | 4 | 4 | 假設新人升到 8 成：72 | 80 | 9.0 |
| Q4 | 4 | 4 | 假設升到 95%：78 | 80 | 9.75 |

Q2 那一列：模型給你 80，實際你該期待 60。高估 33%。

第 2 季整季多出來的 20 件 × 3 個月 = 60 件。以單價 2,000 元算，是 120,000 元虛增的收入。

## 它在模型裡接到哪裡

\`\`\`
業務人數 → 新增數 → 安裝基數 → 收入 → 毛利 → 自由現金流 → 企業價值
業務人數 → 薪資 → 總營業費用 → EBITDA → 自由現金流
\`\`\`

逐條規則出處：

- 新增數：\`docs/MODEL-SPEC.md\` §2.1。來源 \`I13\`。純乘法，無飽和項。
- 季度展開：§0.1。第 4 月取 Q2 值，第 5、6 月沿用。
- 安裝基數：§2.3。
- 收入：§3.2。
- 薪資：業務屬 §5.3 的 Sales 分組；全負擔成本公式形態見 §6.1。
- 自由現金流：§8.1。

注意這個誤差的**方向**。產能高估 → 收入高估 → 毛利高估 → 自由現金流高估 → 你募的錢變少。

同時薪資那一側是**正確**的：你老實填了 8 個人，模型老實扣了 8 個人的錢。

所以這個錯誤只會讓情況看起來比實際好。它不會往反方向錯。

## 別人填多少

\`unitsPerHC\` 這個比值在 registry 有 benchmark 區間。以下全部標記為未驗證，這些數字尚未驗證，請用你自己的實際數據取代：

- 低價高量 B2B：\`3 – 15\` 件／人／月
- 高價低量 B2B：\`0.2 – 1.5\` 件／人／月
- 零售門市：\`20 – 120\` 件／月（單位是每間店，不是每人）

\`salesHC\` 本身**沒有** benchmark。

這三個區間在這裡的用法不是「找一個數字填進去」，而是當**檢查器**：如果你把人數翻倍、比值不動，而且那個比值落在區間上緣，你就是在假設一支翻倍大小的團隊、每一個人都是業界頂尖。

## 三個常見錯誤

1. 加人但不調低每人產能。後果：模型假設新人零訓練期，第 1 年銷量高估，而第 1 年正是現金最緊的時候。
2. 用同一個比值一路填到第 5 年。後果：你等於宣稱四年都沒有學習曲線、也沒有市場飽和。§2.1 不會反駁你，但市場會。
3. 想表達爬坡卻填不出來。後果：Y2 到 Y5 是**年度**輸入（§0.1），一年只有一個數字，你想畫的那條「先蹲後跳」曲線在 Y2 之後根本無法表達。

## 動手做

用你自己的擴張計畫。把每一季的人數填進去，每人產能先全部填同一個值。

然後逐季問自己一個問題：**這一季有幾成的人是新人？**

把比值調成 \`資深占比 + 新人占比 × 新人產能係數\` 再乘上原比值。第 2 季一半是新人、新人半產能，比值就乘 0.75。

改完之後看累計現金的最低點。那個最低點上升了多少，就是你原本用「加人就會成長」這個假設瞞過自己的金額。

最後一個檢查：如果調完之後你的計畫在第 5 年仍然要燒錢，那問題不是爬坡曲線，是單位經濟（unit economics）。

## 自我檢測

業務從 5 人變成 10 人，\`unitsPerHC\` 維持 12。模型的月產能從 60 變成 120。這隱含了什麼假設？

- 新人第一天就和資深業務一樣強，而且客戶來源不會被抽乾
- 行銷預算也必須同時翻倍
- 折現率變低了

答案：第一個。

§2.1 是純乘法，沒有學習曲線也沒有飽和項。要反映爬坡，你必須自己把 \`unitsPerHC\` 調低。模型不會替你調。
`,Dj=`---
id: s3.01-loaded-cost
session: 3
order: 1
title:
  zh: 薪資不等於人力成本
  en: A Salary Is Not What a Person Costs
drivers:
  - hr.benefitOverheadPct
runtimeMinutes: 6
learningOutcome:
  zh: 能說明全負擔成本如何同時放大薪資總額與自動推算的人數，並算出一個人一年的真實成本
  en: Can explain how the loaded-cost rate scales both the payroll total and the auto-derived headcount, and can compute the true annual cost of one person
selfCheck:
  question:
    zh: 月薪 60,000 元，全負擔成本率填 30%，1 個人第 1 年的薪資成本是多少？
    en: Monthly salary is 60,000 and the loaded-cost rate is 30 percent. What is the year-1 payroll cost of one person?
  options:
    - zh: '936,000'
      en: '936,000'
    - zh: '720,000'
      en: '720,000'
    - zh: '78,000'
      en: '78,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §6.1：薪資群組 =（人數乘月薪的總和）乘以（1 加全負擔成本率）。60,000 乘 1.30 等於 78,000，再乘 12 個月等於 936,000。720,000 是完全沒加負擔成本的結果。
    en: MODEL-SPEC section 6.1: the salary group is the sum of headcount times monthly salary, multiplied by one plus the loaded-cost rate. 60,000 times 1.30 is 78,000, times 12 months is 936,000. The 720,000 figure ignores the overhead entirely.
---

## 一個錯誤的決定

一個創辦人幫公司抓預算，在 \`hr.benefitOverheadPct\`（全負擔成本率）填 0。

理由：「我員工月薪 50,000 元，那成本就是 50,000 元。」

他計畫第一年招 10 個人，所以算出來的月薪總額是 500,000 元。

勞保、健保、勞退、團保、年假、員工旅遊、節金，這些他一個都沒算。這些大約是薪資的 25%。

真實數字是 625,000 元。一年差 1,500,000 元。

1,500,000 元大約是 2 個人年的成本。他以為自己請得起 10 個人，其實請得起 8 個。

## 這一欄在做什麼

\`hr.benefitOverheadPct\` 是薪資之外的負擔成本比例。單位是百分比，預設 0。

它是一個乘數，不是加一個固定數字。MODEL-SPEC §6.1：

\`\`\`
salaryGroup = ( Σ headcount × monthlySalary ) × ( 1 + benefitOverhead )
\`\`\`

來源 \`I266 = (I315*$H$315 + ... + I321*$H$321) * (1 + T3!$D$7)\`。

括號裡是「月薪乘人數」的總和，括號外才是這個乘數。所以它放大的是**整個薪資群組**，包含管理人力在內。

這一欄有第二個效果，很多人不知道。

§5.1 的方法 A 是「給預算，模型算人數」：

\`\`\`
headcount = ROUNDUP( budget / ( monthlySalary × ( 1 + benefitOverhead ) ) , 0 )
\`\`\`

分母裡有這個乘數。所以你把負擔成本率從 0 調到 0.25，同一筆預算自動算出來的人數會變少。

月薪 50,000、預算 300,000：

| 負擔成本率 | 每人每月 | 300,000 預算能請 |
| --- | --- | --- |
| 0 | 50,000 | 6 人 |
| 0.25 | 62,500 | 4.8，無條件進位 5 人 |

少 1 個人。這一欄同時動了「一個人多少錢」和「我請得起幾個人」。

## 它在模型裡接到哪裡

\`\`\`
全負擔成本率 → 薪資群組 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
全負擔成本率 → 方法 A 的分母 → 自動推算的人數 → 產能 → 收入
\`\`\`

逐條規則出處：

- 薪資群組：\`docs/MODEL-SPEC.md\` §6.1。
- 總營業費用：§6.5。
- EBITDA：§7。
- 自由現金流：§8.1。企業價值：§8.4。
- 方法 A 人數推算：§5.1。

還有一個地板要注意：§5.1 的公式外面包了 \`MAX( 1, ... )\`。營收 0 的時候，模型仍會算出至少 1 個人。這代表「把預算設 0 讓成本變 0」在這個模型裡做不到。

## 別人填多少

registry 對 \`hr.benefitOverheadPct\` 給的區間是 **[0.20, 0.45]**，標籤是軟體業的全負擔成本。

這個數字**尚未驗證，請用你自己的實際數據取代**。它是別人公司的平均，不是你的。

拿到真實數字的方法很簡單：把你上一年薪資總額拿出來，再加上勞保、健保、勞退、團保、年假折算、員工聚餐與節金，用第二個除以第一個。那就是你的比率。

如果你完全不知道，填 0.25 比填 0 好。填 0 不是保守，是假設你的公司沒有勞健保。

## 三個常見錯誤

1. 填 0。後果：薪資低估兩到四成（§6.1），而薪資通常是最大的單項費用，所以整張損益表的虧損都被低估。
2. 以為這一欄只影響成本。後果：用方法 A 的團隊會看到人數變少，以為模型壞了（§5.1）。它沒有壞，是同一個乘數在分母上。
3. 把「一次性」的支出也塞進去變成永久乘數。後果：這是一個人年的比率，會套到 60 個月。一次性的設備或訓練費不屬於這裡。

## 動手做

先把 \`hr.benefitOverheadPct\` 設 0，記下薪資那一列的金額。

然後改成 0.25。薪資那一列變成原本的 1.25 倍。

最後如果你用的是方法 A（填預算不填人數），把預算固定住，看人數那一列從幾個人變成幾個人。

這個練習的目的：讓你看到一個百分比欄位可以同時間改變成本與人數。它不是註解欄，它是乘數。

## 自我檢測

月薪 60,000 元，全負擔成本率填 30%，1 個人第 1 年的薪資成本是多少？

- 936,000
- 720,000
- 78,000

答案：第一個。

§6.1：薪資群組 =（人數乘月薪的總和）乘以（1 加負擔成本率）。60,000 乘 1.30 = 78,000，乘 12 個月 = 936,000。
`,kj=`---
id: s3.02-span-of-control
session: 3
order: 2
title:
  zh: 管理幅度：你能帶幾個人
  en: Span of Control: How Many People You Can Run
drivers:
  - product.dev.spanOfControl
runtimeMinutes: 5
learningOutcome:
  zh: 能說明管理幅度是獨立於工程師數的第二次人力推算，並算出給定團隊需要幾名主管
  en: Can explain that span of control is a second headcount derivation independent of staff count, and can compute how many managers a given team requires
selfCheck:
  question:
    zh: 21 名工程師，管理幅度填 10，模型算出幾名管理人力？
    en: You have 21 engineers and enter 10 for span of control. How many managers does the model derive?
  options:
    - zh: '3'
      en: '3'
    - zh: '2'
      en: '2'
    - zh: '21'
      en: '21'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §5.2：管理人力 = ROUNDUP(staffHC / spanOfControl, 0)。21 除以 10 等於 2.1，無條件進位是 3。2 是無條件捨去的結果，模型不會給你 2。
    en: MODEL-SPEC section 5.2: management headcount is ROUNDUP of staff headcount divided by span of control. 21 over 10 is 2.1, which rounds up to 3. The answer 2 comes from rounding down, which this model never does.
---

## 一個錯誤的決定

一個技術創辦人計畫第一年招 20 名工程師，在 \`product.dev.spanOfControl\`（管理幅度）填 20。

理由：「我是技術主管，20 個人我帶得動。」

模型算出管理人力 1 人，也就是他自己。薪資群組裡只有 21 個人。

第 10 個月，他發現自己每週 30 小時在一對一、排程、審 code、處理衝突，寫 code 的時間剩 5 小時。他變成團隊的瓶頸。

他真正需要的不是更會分配時間，是第 2 名主管。而第 2 名主管的薪資，模型本來就會替他算進去——只要這一欄不填 20。

## 這一欄在做什麼

\`product.dev.spanOfControl\` 是一名主管能帶幾名第一線人員。單位是「人」，預設 **10**。

MODEL-SPEC §5.2：

\`\`\`
managementHC = ROUNDUP( Σ staffHC / spanOfControl , 0 )
\`\`\`

來源有兩處，是兩個**互相獨立**的參數：

\`\`\`
T1!H46 = ROUNDUP( SUM(H48:H51) / $E$46 , 0 )     研發
T1!H59 = ROUNDUP( H65 / $E$59 , 0 )              服務
\`\`\`

研發一個幅度、服務一個幅度。你可以給研發填 8、服務填 15。它們不共用。

這裡的重點跟 \`s1.09\` 不一樣。\`s1.09\` 教的是 ROUNDUP 的進位機制。這一節要教的是**這個人力是額外長出來的**。

管理人力不是從工程師裡面轉 1 個出去。分母是工程師總數，結果是**另外加**的人。20 名工程師、幅度 10，模型給你 20 名工程師**加** 2 名主管，共 22 人。

第二個重點：ROUNDUP 是階梯函數，不是直線。

| 第一線人數 | 幅度 10 | 幅度 6 | 幅度 4 |
| --- | --- | --- | --- |
| 12 | 2 | 2 | 3 |
| 21 | 3 | 4 | 6 |
| 40 | 4 | 7 | 10 |
| 60 | 6 | 10 | 15 |

看幅度 10 那一欄：從 20 人到 21 人，主管從 2 變 3。多 1 個工程師，多 1 個主管。這就是階梯。

這代表這一欄填錯，誤差不會平均掉。它會在某個臨界點一次跳一整個人。

## 它在模型裡接到哪裡

\`\`\`
管理幅度 → 管理人力 → 薪資群組 → 總營業費用 → EBITDA → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 管理人力推算：\`docs/MODEL-SPEC.md\` §5.2。
- 薪資群組：§6.1。注意 §6.1 的乘數是「薪資群組」整體，所以主管薪資也會被全負擔成本率放大一次。見 \`s3.01\`。
- 總營業費用：§6.5。
- EBITDA：§7。
- 自由現金流：§8.1。企業價值：§8.4。

這一欄不會碰收入。它是一條純成本路徑。調小它，收入完全不動，成本上升。

## 別人填多少

registry 對 \`product.dev.spanOfControl\` **沒有** benchmark 區間。

我們不肯編這個數字。10 是原模型的預設值，不是查證過的事實。它只是「當年那份 Excel 裡填了 10」。

判斷依據是你要做多少決定。一名主管每週能認真處理的一對一大約是 6 到 8 個。如果每名第一線人員每週需要 1 小時主管時間，幅度 10 就代表主管每週 10 小時只花在人事上，還沒算審規格、招人、處理升級。

填你**上一份工作實際看過**的數字，不是組織圖上寫的數字。

## 三個常見錯誤

1. 填一個很大的數字（20、30）讓成本好看。後果：模型少算主管薪資（§6.1），EBITDA 高估，而代價在模型外面發生——創辦人變成瓶頸，第 10 個月才發現。
2. 以為管理人力是從第一線裡轉調。後果：你以為總人數不變，其實模型多加了人（§5.2），薪資比你預期的高。
3. 研發與服務共用同一個直覺數字。後果：服務團隊本質上幅度比較大（工作同質、流程標準），用研發的 6 去填服務會高估服務主管。來源公式是兩個獨立的儲存格，就是要你分開想。

## 動手做

把第一線人數固定成 21，記下管理人力。

然後把 \`product.dev.spanOfControl\` 從 10 改成 20。管理人力從 3 變成 2。

再改回 10，然後把第一線人數從 20 改成 21。管理人力從 2 跳到 3。

這個練習的目的：讓你看到這一欄不是「軟性管理理念」，它是一個除數，而且結果無條件進位。20 人和 21 人在成本上差一整個人。

## 自我檢測

21 名工程師，管理幅度填 10，模型算出幾名管理人力？

- 3
- 2
- 21

答案：第一個。

§5.2：管理人力 = ROUNDUP(staffHC / spanOfControl, 0)。21 / 10 = 2.1，無條件進位 = 3。
`,Uj=`---
id: s3.03-tax-and-loss-carryforward
session: 3
order: 3
title:
  zh: 虧損結轉：虧錢可以省未來的稅
  en: Loss Carryforward: A Loss Is a Tax Asset
drivers:
  - finance.taxRate
runtimeMinutes: 6
learningOutcome:
  zh: 能說明虧損結轉如何讓前幾年的虧損抵掉後來的應納稅額，並算出結轉後實際要繳多少稅
  en: Can explain how a loss carryforward offsets later tax bills, and can compute the tax actually payable after the carryforward
selfCheck:
  question:
    zh: 第 1 年虧 4,000,000，第 2 年賺 3,000,000，稅率 20%，有虧損結轉。第 2 年所得稅準備多少？
    en: Year 1 loses 4,000,000, year 2 earns 3,000,000, the tax rate is 20 percent and losses carry forward. What tax is provided in year 2?
  options:
    - zh: '0'
      en: '0'
    - zh: '600,000'
      en: '600,000'
    - zh: '800,000'
      en: '800,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §7.3：第 1 年虧損產生 800,000 的稅額結轉，第 2 年應納稅額只有 600,000，全部被結轉吸收，所以準備 0。600,000 是沒有結轉時的結果。
    en: MODEL-SPEC section 7.3: the year-1 loss creates 800,000 of carryforward, year 2 owes only 600,000, and the carryforward absorbs all of it, so the provision is zero. The 600,000 figure is what year 2 would owe with no carryforward.
---

## 一個錯誤的決定

一個團隊做三年財務模型，在第 2 年開始獲利，於是在 \`finance.taxRate\`（所得稅率）填 0.20，然後自己用紙筆算：第 2 年稅後淨利 = 3,000,000 減 600,000。

理由：「稅就是獲利乘稅率。」

他漏掉第一年虧的 4,000,000。

在多數稅制下，虧損不是消失，是留下來抵以後的獲利。他第一年那筆虧損值 800,000 的稅額抵減，第 2 年該繳的稅其實是 0。

他把自己的現金流低估了 600,000，然後據此少招了一個人。

## 這一欄在做什麼

\`finance.taxRate\` 是所得稅率。單位是百分比，預設 0。

MODEL-SPEC §7.3 是**年度**計算，不是月度。這跟模型其他地方（§0 的月度展開）不同，很容易看錯。

§7.3 的邏輯，用稅額單位表示：

\`\`\`
taxLiability[y]      = EBIT[y] × taxRate
cumLossUsed[y]       = 今年用掉多少結轉
cumLossBal[y]        = 還剩多少結轉
provision[y]         = 今年真的要繳的稅
\`\`\`

來源公式逐字（\`BP\` 工作表 row 287–289）：

\`\`\`
D287 = IF(D285<0, 0, IF((-C288)<D285, -C288, IF(D285+C288>0, D285+C288, D285)))
D288 = IF(C288+D287+D286>0, 0, C288+D286+D287)
C289 = IF(C285<0, 0, C285-C287)
\`\`\`

第三行最重要：\`IF(C285<0, 0, C285-C287)\`。今年虧損就準備 0，不負稅。今年獲利才扣掉用掉的結轉。

稅率 0.20、三年 EBIT 分別是 −4,000,000 / +3,000,000 / +5,000,000：

| 年 | EBIT | 應納稅額 | 結轉餘額 | 實際準備 |
| --- | --- | --- | --- | --- |
| 1 | −4,000,000 | −800,000 | 800,000 | 0 |
| 2 | +3,000,000 | +600,000 | 200,000 | 0 |
| 3 | +5,000,000 | +1,000,000 | 0 | 800,000 |

三年總共繳 800,000。

檢查一下這個數字對不對：三年 EBIT 合計 = 4,000,000，乘 0.20 = 800,000。對得上。

這就是虧損結轉的意義：**總稅額等於對累計獲利課稅**，不是對每個年度個別課稅。如果沒有結轉，第 2 年繳 600,000、第 3 年繳 1,000,000，合計 1,600,000。結轉省了 800,000。

## 它在模型裡接到哪裡

\`\`\`
稅率 → 應納稅額 → 虧損結轉 → 所得稅準備 → 淨利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 所得稅與結轉：\`docs/MODEL-SPEC.md\` §7.3。
- 淨利：§7。
- 自由現金流：§8.1。企業價值：§8.4。

另外有一個新欄位要認識：\`finance.nolExpiryYears\`（虧損抵用年限），範圍 0 到 20，預設 **0**。

0 在這裡的意義是**永不過期**，不是「不能用」。這是原 v6.2 的行為，本系統把它做成可調的（\`NEW:R1.5\`）。

填 0 等於假設你的虧損永遠都能抵。多數稅制有上限，常見 5 到 20 年。如果你的公司可能虧到第 6 年才回本，填 0 會高估第 6 年之後的淨利。

## 別人填多少

registry 對 \`finance.taxRate\` **沒有** benchmark 區間。

我們不肯編這個數字。稅率是你的公司註冊地、你的課稅方式、你的營業額級距決定的，這些資料只有你有。

最可靠的來源是你上一年度申報的營利事業所得稅結算申報書。如果你還沒開公司，查你打算登記的地方的營業稅與營所稅稅率，不要問朋友。

## 三個常見錯誤

1. 以為虧損年度會退稅。後果：§7.3 的 \`IF(C285<0, 0, ...)\` 讓虧損年度的準備是 0，不是負數。模型不會給你現金流入。把虧損當退稅會高估現金。
2. 填 0 當「反正我現在虧錢不用繳稅」。後果：稅率是常數，會套到獲利的那一年。第 1 年虧損跟稅率無關，跟稅率有關的是第 3 年你要繳多少。
3. \`nolExpiryYears\` 填 0 卻以為有設限。後果：0 是永不逾期（\`NEW:R1.5\`）。要設 10 年就填 10，填 0 不會幫你設 10。

## 動手做

把 \`finance.taxRate\` 從 0 改成 0.20，把第 1 年的 EBIT 做成負的、第 2 年做成正的。

看「所得稅準備」那一列：第 1 年是 0，不是負數。第 2 年如果結轉還夠，也是 0。

然後把 \`finance.nolExpiryYears\` 從 0 改成 1，看第 3 年的準備怎麼變。

這個練習的目的：讓你看到虧損在模型裡是一筆資產，而這一欄決定這筆資產值多少。

## 自我檢測

第 1 年虧 4,000,000，第 2 年賺 3,000,000，稅率 20%，有虧損結轉。第 2 年所得稅準備多少？

- 0
- 600,000
- 800,000

答案：第一個。

§7.3：第 1 年產生 800,000 結轉，第 2 年應納 600,000，全被吸收，準備 0。
`,Bj=`---
id: s3.04-cash-is-not-profit
session: 3
order: 4
title:
  zh: 有獲利不代表有現金
  en: Profit on Paper, Cash in the Customer's Bank
drivers:
  - finance.dsoDays
runtimeMinutes: 6
learningOutcome:
  zh: 能說明應收帳款如何把成長變成現金消耗，並算出給定收款天數壓住多少現金
  en: Can explain how receivables turn growth into a cash drain, and can compute how much cash a given collection period ties up
selfCheck:
  question:
    zh: 年營收 36,500,000 元，收款天數填 60 天，應收帳款壓住多少現金？
    en: Annual revenue is 36,500,000 and you enter 60 collection days. How much cash is tied up in receivables?
  options:
    - zh: '6,000,000'
      en: '6,000,000'
    - zh: '36,500,000'
      en: '36,500,000'
    - zh: '3,000,000'
      en: '3,000,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §8.2：應收帳款 = 收入 × dso ÷ 365。36,500,000 乘 60 除以 365 等於 6,000,000。3,000,000 是把天數當成 30 天的結果。
    en: MODEL-SPEC section 8.2: receivables equal revenue times dso divided by 365. 36,500,000 times 60 over 365 is 6,000,000. The 3,000,000 figure comes from using 30 days instead of 60.
---

## 一個錯誤的決定

一家做企業客戶的公司，報表上第 2 年獲利 2,000,000 元。創辦人看損益表是正的，就決定不募資。

第 7 個月供應商催款，他打開銀行帳戶，餘額不到 400,000。

理由很簡單：他的客戶都講好「月結 90 天」。第 2 年 24,000,000 元營收裡，有 5,917,808 元還在客戶手上。

模型原本完全看不到這件事。原 v6.2 的 §8.2 明寫：「v6.2 無營運資本，收入等於現金。」本系統把這三個天數欄位補回來了（\`NEW:R1.4\`）。

## 這一欄在做什麼

\`finance.dsoDays\` 是應收帳款收款天數。單位是「天」，預設 **0**。

MODEL-SPEC §8.2 新增的營運資本系統：

\`\`\`
ar   = revenue × dso / 365
inv  = cogs × dio / 365          cogs = revenue − grossProfit
ap   = opex × dpo / 365
nwc  = ar + inv − ap
ΔNWC[y] = nwc[y] − nwc[y−1]      nwc[0] = 0
fcf  = netIncome + depreciation − capex − ΔNWC
\`\`\`

最後一行的 \`− ΔNWC\` 就是全部的重點。

注意扣的不是「應收帳款」，是**應收帳款的變動**。這代表：

- 營收不變，應收帳款不變，\`ΔNWC = 0\`，現金不受影響。
- 營收**成長**，應收帳款跟著成長，\`ΔNWC > 0\`，現金被吃掉。

成長本身在消耗現金。這跟獲利與否無關。

收款天數 90 天的例子：

| 年 | 營收 | 應收帳款 | ΔNWC（現金被吃掉） |
| --- | --- | --- | --- |
| 1 | 12,000,000 | 2,958,904 | 2,958,904 |
| 2 | 24,000,000 | 5,917,808 | 2,958,904 |
| 3 | 30,000,000 | 7,397,260 | 1,479,452 |

第 1 年 12,000,000 × 90 ÷ 365 = 2,958,904，大約 3,000,000。也就是**一整季的營收壓在應收帳款裡**。

第 3 年成長變慢，ΔNWC 從 2,958,904 掉到 1,479,452。成長減速時現金會突然變好，即使獲利沒變。

三個天數預設都是 0。填 0 時 \`ar = inv = ap = 0\`，\`ΔNWC = 0\`，整套系統精確退化回 §8.1 的結果。這是有意的：不填就不假設。

## 它在模型裡接到哪裡

\`\`\`
收款天數 → 應收帳款 → 淨營運資本 → ΔNWC → 自由現金流 → 累計現金 → 企業價值
\`\`\`

逐條規則出處：

- 營運資本：\`docs/MODEL-SPEC.md\` §8.2（\`NEW:R1.4\`）。
- 自由現金流：§8.1 是沒有營運資本的版本，§8.2 是加了 \`− ΔNWC\` 的版本。
- 累計現金：§8.3。
- 企業價值：§8.4。

§8.2 自己給了一個規模感：B2B 業務的這個誤差可以到 **20 到 30%**。這不是四捨五入等級的差異。

## 別人填多少

registry 對 \`finance.dsoDays\` **沒有** benchmark 區間。

我們不肯編這個數字。收款天數寫在你的合約裡，只有你有。

拿到真實數字的方法：翻你最近 10 張發票，記下每張的開票日與實際入帳日，取平均。不要憑印象，印象通常偏樂觀——你會記得準時付錢的那幾個客戶。

如果你還在賣現金單（消費者刷卡、預付），填 0 是對的。這一欄是為帳期業務存在的。

## 三個常見錯誤

1. 留 0 卻做的是 B2B。後果：模型假設成交即入帳，§8.2 指出誤差可達 20 到 30%，於是你把跑道算得太長。
2. 用「應收帳款總額」判斷現金，忘了模型扣的是**變動**。後果：你把 5,917,808 當成第 2 年的現金損失，其實第 2 年只多壓 2,958,904。
3. 只調 dso 不調 dpo。後果：你只算了自己收錢慢，沒算自己付錢慢。兩個都是同一套公式（§8.2），見 \`s3.08\`。

## 動手做

先把 \`finance.dsoDays\` 填 0，記下自由現金流那一列。

然後填 90。看第 1 年自由現金流掉了多少——應該大約等於第 1 年營收的四分之一。

最後把營收做成「第 1 年 12,000,000、第 2 年 12,000,000、第 3 年 12,000,000」完全不成長。看 ΔNWC 從第 2 年開始變成 0。

這個練習的目的：讓你看到吃掉現金的不是虧損，是**成長的速度**。

## 自我檢測

年營收 36,500,000 元，收款天數填 60 天，應收帳款壓住多少現金？

- 6,000,000
- 36,500,000
- 3,000,000

答案：第一個。

§8.2：應收帳款 = 收入 × dso ÷ 365 = 36,500,000 × 60 ÷ 365 = 6,000,000。
`,Hj=`---
id: s3.05-depreciation
session: 3
order: 5
title:
  zh: 折舊：不花錢的成本，會省稅
  en: Depreciation: A Cost That Spends Nothing but Saves Tax
drivers:
  - finance.depreciationYears
runtimeMinutes: 5
learningOutcome:
  zh: 能說明折舊不影響現金只影響稅，並算出給定折舊年限下每年的稅盾價值
  en: Can explain that depreciation moves tax but not cash, and can compute the annual tax shield for a given depreciation life
selfCheck:
  question:
    zh: 每年資本支出 6,000,000 元，折舊年限填 5 年，稅率 20%。一年省多少稅？
    en: Annual capex is 6,000,000, depreciation life is 5 years, tax rate is 20 percent. How much tax do you save per year?
  options:
    - zh: '240,000'
      en: '240,000'
    - zh: '1,200,000'
      en: '1,200,000'
    - zh: '6,000,000'
      en: '6,000,000'
  answerIndex: 0
  explanation:
    zh: 每月折舊 = 6,000,000 除以（12 乘 5）等於 100,000，一年 1,200,000。省稅 = 1,200,000 乘 0.20 等於 240,000。1,200,000 是折舊總額，不是省到的稅。
    en: Monthly depreciation is 6,000,000 over 12 times 5, which is 100,000, so 1,200,000 a year. The tax saved is 1,200,000 times 0.20, which is 240,000. The 1,200,000 figure is the depreciation itself, not the tax you saved.
---

## 一個錯誤的決定

一個團隊買了 6,000,000 元的設備，在 \`finance.depreciationYears\`（折舊年限）填 0。

理由：「折舊是會計的事，跟現金無關，填 0 最簡單。」

結果模型裡折舊變成 0，EBIT 多 1,200,000，然後模型對這 1,200,000 課了 20% 的稅——240,000 元。

他們憑空多繳了 240,000 元。這筆錢在現實中是不用繳的，因為折舊本來就是可扣抵的成本。

填 0 不是「中性」，是**主動放棄一筆稅盾**。

## 這一欄在做什麼

\`finance.depreciationYears\` 是資產折舊攤提的年數。單位是「年」，預設 0。

本系統的做法：

\`\`\`
depreciationMonthly = capexAnnual / ( 12 × depreciationYears )
\`\`\`

非累計。每一年用那一年的資本支出除以年限，攤完就結束。

\`depreciationYears\` 填 0 時回傳 **0**，不會出現 \`Infinity\` 或 \`NaN\`。這是刻意設計的護欄，因為 \`depreciationYears\` 在分母上，0 會炸。

但 0 **不是建議值**。空白範本裡 \`T3!D12 = 0\`，而五份已完成檔案裡有三份（Double Ox、Sharlo、Spendsy）填 **5**，另兩份填 3 和 7。所以 0 的意義是「還沒填」，不是「折舊填零」。有一條 sanity rule \`depreciationZero\`（\`src/registry/t3-management.ts:253\`）會跳出提示要你填，看到它就把它改成你的實際年限。

**原模型是怎麼算的。**

原 v6.2 的 \`BP!row279\` 是一條**滾動餘額**，逐字公式：

\`\`\`
I279 = +I293/('T3-Management Decision'!$D$12*12)
J279 = +I279 + J293/('T3-Management Decision'!$D$12*12)
\`\`\`

每一個月把「上個月的折舊」加上「這一個月新買的資產要攤的錢」。注意 \`I293\` 是**每月**資本支出（\`I293 = +'T1-Product Decision'!$H$38/12\`，年度值在這一列就已經除以 12 了）。

這個寫法有一個真實的限制：**資產攤提到期後不會從餘額裡拿掉**。第 1 個月買的設備只該折 60 個月，但 row279 會一路把它留在餘額裡。本專案的模型範圍是 60 個月，所以在範圍內踩不到；第 6 年之後才會出問題。

本系統的做法是每筆資本支出各自攤 \`depreciationYears\` 年、到期歸零（白名單 \`R1.2-depreciation\`），不會無限累積。

## 它在模型裡接到哪裡

\`\`\`
折舊年限 → 每月折舊 → EBITDA → EBIT → 所得稅 → 淨利
每月折舊 → （加回）→ 自由現金流
\`\`\`

逐條規則出處：

- 折舊：\`docs/MODEL-SPEC.md\` §7.1（\`R1.2-depreciation\`）。
- EBITDA 與 EBIT：§7。折舊在 EBITDA 之後扣，所以它動 EBIT 不影響 EBITDA。
- 所得稅：§7.3。折舊降低 EBIT，因此降低應納稅額。
- 自由現金流：§8.1。§8.1 把折舊**加回來**。

最後一條是這一節的重點。折舊在 §8.1 被加回，代表它在現金流上淨影響是 0。

它唯一的現金效果是**稅**。

算例：每年資本支出 6,000,000、年限 5 年 → 每月折舊 100,000、一年 1,200,000。稅率 0.20 → 一年省 240,000 元真實現金。

5 年共省 1,200,000。這筆錢不填這一欄就不會出現在模型裡。

## 別人填多少

registry 對 \`finance.depreciationYears\` **沒有** benchmark 區間。

我們不肯編這個數字。折舊年限是稅法與資產實際壽命決定的，兩者還常常不一致。

實務做法：查你所在稅區的固定資產耐用年數表。設備、電腦、家具、裝修的年限不同，而這個模型只有一個欄位，所以填你**資本支出裡最大那一項**的年限。

如果你完全不知道，填 5 比填 0 好。五份已完成檔案裡有三份填 5，其餘兩份填 3 和 7，也就是實務上沒有人填 0。填 0 的意義是「這批設備永遠不折舊」，沒有任何資產是這樣。

## 三個常見錯誤

1. 填 0。後果：折歸 0，EBIT 虛高，模型對虛高的部分課稅（§7.3），淨利與現金都被低估。\`depreciationZero\` 會提示你，別忽略它。
2. 以為折舊是現金成本，因而把自由現金流看得比實際悲觀。後果：§8.1 把折舊加回，它不消耗現金；消耗現金的是 capex 那一筆，已經在同一條公式裡了。
3. 用一個年限套所有資產。後果：模型只有一個折舊欄位，把 3 年的電腦與 20 年的房產混在一起，會把前幾年的稅盾算錯。這是模型的限制，不是你的錯，但你要知道它在。

## 動手做

把 \`finance.depreciationYears\` 填 0，看 EBIT 與所得稅。

改成 5。EBIT 下降，所得稅下降，淨利下降的幅度只有 EBIT 降幅的 80%（稅率 0.20 時）。

然後看自由現金流那一列：它**幾乎不動**，只因為稅變少而變好。

這個練習的目的：讓你看到折舊是一條「名義成本、真實省稅」的路徑。它不影響 EBITDA，只影響稅。

## 自我檢測

每年資本支出 6,000,000 元，折舊年限填 5 年，稅率 20%。一年省多少稅？

- 240,000
- 1,200,000
- 6,000,000

答案：第一個。

每月折舊 = 6,000,000 ÷ (12 × 5) = 100,000，一年 1,200,000。省稅 = 1,200,000 × 0.20 = 240,000。
`,Lj=`---
id: s3.06-discount-rate
session: 3
order: 6
title:
  zh: 折現率：你要求多高的報酬
  en: The Discount Rate: How Much Return You Demand
drivers:
  - finance.discountRate.l1
runtimeMinutes: 5
learningOutcome:
  zh: 能說明折現率如何改變同一組現金流的符號，並算出遠期現金在不同折現率下的現值
  en: Can explain how the discount rate can flip the sign of the same cash-flow series, and can compute a distant cash flow's present value at different rates
selfCheck:
  question:
    zh: 第 5 年會收到 4,000,000 元，折現率 50%。這筆錢今天值多少？
    en: You will receive 4,000,000 in year 5 and the discount rate is 50 percent. What is it worth today?
  options:
    - zh: '526,749'
      en: '526,749'
    - zh: '2,483,685'
      en: '2,483,685'
    - zh: '800,000'
      en: '800,000'
  answerIndex: 0
  explanation:
    zh: 1.50 的五次方等於 7.59375，所以 4,000,000 除以 7.59375 等於 526,748.97，四捨五入 526,749。2,483,685 是折現率 10% 時的結果，差 4.7 倍。
    en: 1.50 to the fifth power is 7.59375, so 4,000,000 over 7.59375 is 526,748.97, which rounds to 526,749. The 2,483,685 figure is the answer at a 10 percent rate, 4.7 times larger.
---

## 一個錯誤的決定

一個創辦人把 \`finance.discountRate.l1\`（第一檔折現率）留著預設的 10%。

理由：「10% 是標準數字。」

他的公司是一家第 1、2 年都虧錢的初創。10% 是銀行放款給一家穩定公司的報酬率，不是投資一家初創要求的報酬率。

用 10% 折現，他的模型算出前 5 年現金流的現值（\`NPV5\`）是 +2,297,906 元。他只看這個數字，以為公司值兩百多萬。

同一組現金流用 50% 折現，答案是 **−460,905 元**。

同一間公司，同一組現金流，一個符號之差。差別只在這一欄。

## 這一欄在做什麼

\`finance.discountRate.l1\` 是第一檔折現率。單位是百分比，預設 **0.10**。

模型有**三檔**，不是單一值。MODEL-SPEC §8.4：

\`\`\`
NPV5[d]            = NPV(d, fcf[1..5])
enterpriseValue[d] = NPV5[d] + terminalValue[d] / (1 + d)^5
\`\`\`

\`terminalValue[d]\` 是**第 5 年時點**的價值（怎麼來的見 \`s3.07\`），所以它只能再折 5 期。

來源 \`C308 = NPV(C306,$I$299:$M$299)\`、\`C309 = NPV(C306,$C$299:$G$299,C308)\`。

注意：上面那行是 R27 裁決後本專案採用的寫法，**不是** v6.2 的原式。v6.2 的 \`C309\` 把終值當成 \`NPV\` 的第 6 個參數，等於把終值多折一期（變成除以 \`(1 + d)^6\`）。本專案不照抄，偏離記在白名單 \`R1.9-tv-discount-period\`。

本節下面那張表算的是 \`NPV5\`，也就是前 5 年現金流本身的現值，**不含終值**。它和企業價值差一個終值項，兩者不是同一個數字。

三檔來自 \`T3\` 工作表的 \`D15:F15\`，標籤 L1 / L2 / L3，值是 **10% / 20% / 50%**。

三檔的用意是敏感度：同一份計畫，用樂觀、中性、悲觀三種報酬要求各算一次。\`l1\` 是最樂觀的那一個檔位——你要求最低，所以估值最高。

NPV 在做的事只有一句：**未來的錢換成今天的錢，越遠扣越兇**。

第 5 年的 4,000,000 元：

| 折現率 | 換算到今天 |
| --- | --- |
| 10% | 2,483,685 |
| 20% | 1,607,510 |
| 50% | 526,749 |

50% 折現下，第 5 年的 400 萬只值 52 萬。倍數差 4.7 倍。

現在看整組現金流。\`fcf[1..5] = −2,000,000 / −1,000,000 / +1,000,000 / +2,500,000 / +4,000,000\`，未折現合計 **+4,500,000**：

| 折現率 | NPV5 |
| --- | --- |
| 10% | **+2,297,906** |
| 20% | +1,030,736 |
| 30% | +277,624 |
| 40% | −179,836 |
| 50% | **−460,905** |

符號在 30% 與 40% 之間翻轉。這組現金流的 IRR 是 **35.47%**——折現率要求高於 35.47%，這家公司的現值就是負的。

這就是為什麼這一欄不是裝飾。它不是「調整估值高低」，它可以決定估值的**正負**。

## 它在模型裡接到哪裡

\`\`\`
折現率 → NPV5 → 企業價值
折現率 → 終值的現值 → 企業價值
\`\`\`

逐條規則出處：

- NPV 與企業價值：\`docs/MODEL-SPEC.md\` §8.4。
- 內部報酬率：§8.4，\`C305 = IRR(C299:G299,10%)\`。注意 IRR 的**猜測值**是 10%，猜測值不影響正確收斂的 IRR，但它是同一個 10% 被重複使用的地方。
- 終值：§8.4，見 \`s3.07\`。

折現率不碰任何上游。它不動收入、不動成本、不動現金流。它只決定你**怎麼看**那組現金流。

## 別人填多少

registry 對 \`finance.discountRate.l2\` 給的區間是 **[0.25, 0.60]**，標籤是初創常用折現率。

這個數字**尚未驗證，請用你自己的實際數據取代**。

\`finance.discountRate.l1\` 和 \`finance.discountRate.l3\` **沒有** benchmark 區間。我們不肯編這些數字。

一個可用的判斷方式：問自己「如果我把這筆錢放別的地方，要求多少報酬？」放定存是 2%。買大盤長期約 8 到 10%。投一家你全職投入的初創，要求 25% 到 60% 是常見的——因為它有很大機率歸零。

預設 10% 對初創來說是**太樂觀**的數字。它是穩定公司的資金成本，不是創業者的機會成本。

## 三個常見錯誤

1. 留預設 10% 卻用它評估初創。後果：遠期現金幾乎不打折（§8.4），企業價值高估，而且可能把一筆 IRR 只有 35% 的投資看成穩賺。
2. 只報一檔折現率的結果。後果：模型刻意算三檔就是要你看區間。只報 10% 那欄等於把敏感度藏起來。
3. 以為折現率是「事實」。後果：它是你的**要求**，不是自然定律。同一份計畫的 \`NPV5\` 在 10% 下是 +230 萬、在 50% 下是 −46 萬，兩個都「對」。報給投資人時要講清楚你用的是哪一檔。

## 動手做

記下 \`NPV5\` 在 L1（10%）那一欄的數字。

把 \`finance.discountRate.l1\` 改成 0.50。看同一欄變成多少。

然後把第 5 年的現金流改成 0，其餘不動。再看兩檔的差距——差距會縮小，因為最遠、被折最兇的那筆消失了。

這個練習的目的：讓你看到估值不是事實，是「現金流 × 你要求的報酬率」的輸出。後者是你決定的。

## 自我檢測

第 5 年會收到 4,000,000 元，折現率 50%。這筆錢今天值多少？

- 526,749
- 2,483,685
- 800,000

答案：第一個。

1.50^5 = 7.59375，所以 4,000,000 ÷ 7.59375 = 526,748.97，四捨五入 526,749。10% 折現下同一筆是 2,483,685。
`,$j=`---
id: s3.07-terminal-value-trap
session: 3
order: 7
title:
  zh: 企業價值裡有多少是猜的
  en: How Much of Your Valuation Is a Guess
drivers:
  - valuation.includeTerminalValue
runtimeMinutes: 5
learningOutcome:
  zh: 能算出終值佔企業價值的比例，並說明關閉終值開關後估值會掉多少
  en: Can compute the share of enterprise value coming from the terminal value and state how far valuation drops when the terminal value is switched off
selfCheck:
  question:
    zh: 前 5 年現金流的現值是 829,797，終值折回今天 4,433,987。終值佔企業價值多少？
    en: The first five years are worth 829,797 in present value and the terminal value is worth 4,433,987. What share of enterprise value is the terminal value?
  options:
    - zh: '約 84%'
      en: 'about 84%'
    - zh: '約 20%'
      en: 'about 20%'
    - zh: '約 50%'
      en: 'about 50%'
  answerIndex: 0
  explanation:
    zh: 企業價值 = 829,797 + 4,433,987 = 5,263,784。4,433,987 除以 5,263,784 等於 84.2%。829,797 是前 5 年的現值，它是佔比的分母的一部分，不是答案。
    en: Enterprise value is 829,797 plus 4,433,987, which is 5,263,784. 4,433,987 over 5,263,784 is 84.2 percent. The 829,797 figure is the first five years, part of the denominator, not the answer.
---

## 一個錯誤的決定

一個團隊用模型算出企業價值 5,263,784 元，把它寫進簡報。

投資人問：「這 526 萬裡面，有幾塊是你**實際**會收到的錢？」

他答不出來。

拆開看：前 5 年全部現金流折現後是 **829,797 元**。其餘 **4,433,987 元**來自一個假設——第 6 到第 10 年每年都比前一年多成長 2%，然後把這 5 年折現回來。

84.2% 的估值來自第 6 年之後。而第 6 年不在任何一張報表上，也沒有任何人簽過任何合約。

更糟的是，在原本那份 Excel 裡，那個 2% 成長率**硬編在 \`BP!H298\`**，不在任何輸入表上。使用者看不到它，也改不了它。

## 這一欄在做什麼

\`valuation.includeTerminalValue\` 是一個開關，決定企業價值要不要計入終值。預設 **true**（計入）。

MODEL-SPEC §8.4 的終值公式：

\`\`\`
terminalFCF[k]     = fcf[5] × ( 1 + terminalGrowth )^k     k = 1..5
terminalValue[d]   = NPV( d, terminalFCF[1..5] )           ← 第 5 年時點的價值
NPV5[d]            = NPV( d, fcf[1..5] )
enterpriseValue[d] = NPV5[d] + terminalValue[d] / (1 + d)^5
\`\`\`

來源 \`I299 = +G299*(1+$H$298)\`、\`C308 = NPV(C306,$I$299:$M$299)\`、\`C309 = NPV(C306,$C$299:$G$299,C308)\`。

注意：最後那行是 R27 裁決後本專案採用的寫法，**不是** v6.2 的原式。\`C308\` 的第一筆是第 6 年現金流，Excel 的 \`NPV\` 把第一筆折一期，所以 \`C308\` 停在**第 5 年時點**；\`C309\` 卻把它當成第 6 個值再折一期。本專案只折 5 期，偏離記在白名單 \`R1.9-tv-discount-period\`。下面那張表就是照折 5 期算的。

白話：模型把第 5 年的現金流當成種子，用 2% 成長率長出第 6 到第 10 年，再把這 5 年折現。

算例。\`fcf[1..5] = −2,000,000 / −1,000,000 / +1,000,000 / +2,500,000 / +3,500,000\`，折現率 20%，終值成長率 2%：

| 項目 | 金額 |
| --- | --- |
| 前 5 年名目現金流合計 | +4,000,000 |
| 前 5 年折現後（NPV5） | **829,797** |
| 終值（第 5 年時點的價值） | 11,033,178 |
| 終值折回今天 | **4,433,987** |
| 企業價值 | 5,263,784 |
| **終值佔比** | **84.2%** |

把 \`valuation.includeTerminalValue\` 關掉，企業價值從 5,263,784 掉到 **829,797**。

掉 84%。

§8.5 說初創的終值佔比「常佔 60 到 80%」。這個例子是 84.2%，**比那個區間還高**。原因很直接：前 5 年有兩年是虧的，現值幾乎是零，分母太小。

一個坦白的說明：終值佔比會隨「終值折現幾期」而變。v6.2 的 \`C309\` 把終值放進 \`NPV\` 當第 6 個參數，等於多折一期。R27 已判定這是**缺陷**，不是另一種對等的慣例：本專案**主動偏離**，用教科書的折 5 期，偏離記在白名單 \`R1.9-tv-discount-period\`。

偏離的代價是兩個版本的數字不一樣。把上面那張表代回去，兩個版本都算得出來：

| | 終值折回今天 | 企業價值 | 終值佔比 |
| --- | --- | --- | --- |
| 本專案（折 5 期） | 4,433,987 | 5,263,784 | 84.2% |
| v6.2（折 6 期） | 3,694,989 | 4,524,786 | 81.7% |

v6.2 在這個例子上把企業價值低估了 14.0%。這個例子偏離特別大，是因為它的終值佔比特別高（前 5 年有兩年虧損，現值幾乎是零）。在真實工作簿的 case-01 上，終值佔比約 65%，同一個缺陷只讓企業價值低估 6.1%。所以「多折一期」的傷害不是固定比例，它取決於終值在企業價值裡佔多少。

不管用哪一版，本節的結論都不變：**佔比是八成，不是兩成**。

## 它在模型裡接到哪裡

\`\`\`
includeTerminalValue → 終值要不要計入 → 企業價值
終值成長率 → 第 6..10 年現金流 → 終值 → 企業價值
\`\`\`

逐條規則出處：

- 終值與企業價值：\`docs/MODEL-SPEC.md\` §8.4。
- 佔比未揭露的問題：§8.5。規格原話要求新系統「必須顯示：企業價值中 X% 來自第 6 到 10 年的假設，並提供關閉 TV 的開關」。這一欄就是那個開關。
- 終值成長率：原 v6.2 硬編 0.02 在 \`BP!H298\`，本系統開放為輸入（\`R1.6\`）。

這一欄是純開關。它不動現金流，不動成本，只決定報表上那個數字要不要包含第 6 年之後。

## 別人填多少

\`valuation.includeTerminalValue\` 是布林值，registry **沒有**也**不該有** benchmark 區間——它不是程度問題，是要不要看的問題。

我們不肯編一個「大家都開著」的結論給你。

建議的做法不是關掉它，是**兩個都算**。開著是完整估值，關掉是「只算你已經能推導出的 5 年」。兩個數字的差距就是「你願意為多遠的未來買單」。

如果你今天就要拿到一個可簽的數字，看關掉那個。

## 三個常見錯誤

1. 只報含終值的企業價值，不講佔比。後果：§8.5 點名的正是這件事。聽者會以為那 526 萬是 5 年現金流撐起來的，其實只有 83 萬是。
2. 以為終值成長率是可調的輸入。後果：在 v6.2 它硬編在 \`BP!H298\`，你改不了，模型照樣給你一個看起來很精確的數字。原模型如此，本系統已修正（\`R1.6\`），但你要知道這個數字的來源只是「有人選了 2%」。
3. 用終值當估值的全部論述。後果：終值對成長率極度敏感。把 2% 改成 4%，第 6 到第 10 年每一筆都變大，而你的前 5 年完全沒動。

## 動手做

先記下企業價值。

把 \`valuation.includeTerminalValue\` 關掉。看企業價值掉多少、掉幾成。

然後把它開回來，把終值成長率從 0.02 改成 0.04，再看一次。

三個數字擺在一起，你就有了投資人會問的那個問題的答案。

這個練習的目的：讓你分清楚「模型算出來的」和「模型假設出來的」。

## 自我檢測

前 5 年現金流的現值是 829,797，終值折回今天 4,433,987。終值佔企業價值多少？

- 約 84%
- 約 20%
- 約 50%

答案：第一個。

企業價值 = 829,797 + 4,433,987 = 5,263,784。4,433,987 ÷ 5,263,784 = 84.2%。
`,qj=`---
id: s3.08-runway-and-peak
session: 3
order: 8
title:
  zh: 跑道與資金缺口
  en: Runway and the Peak Funding Gap
drivers:
  - finance.dpoDays
runtimeMinutes: 6
learningOutcome:
  zh: 能區分跑道與最大資金缺口，並算出付款天數改變多少籌資需求
  en: Can tell runway apart from peak funding need, and can compute how much the payment period changes how much you must raise
selfCheck:
  question:
    zh: 年營業費用 18,250,000 元，付款天數填 40 天，應付帳款是多少？
    en: Annual opex is 18,250,000 and you enter 40 payment days. What are your payables?
  options:
    - zh: '2,000,000'
      en: '2,000,000'
    - zh: '1,000,000'
      en: '1,000,000'
    - zh: '18,250,000'
      en: '18,250,000'
  answerIndex: 0
  explanation:
    zh: MODEL-SPEC §8.2：應付帳款 = 營業費用 × dpo ÷ 365。18,250,000 乘 40 除以 365 等於 2,000,000。這筆錢是你暫借在供應商那裡的現金。
    en: MODEL-SPEC section 8.2: payables equal opex times dpo over 365. 18,250,000 times 40 over 365 is 2,000,000. That is cash you are borrowing from your suppliers.
---

## 一個錯誤的決定

一個創辦人只問一個問題：「我的跑道有幾個月？」

模型回答：第 1 年就轉負。

於是他結論：「那我需要 8 個月的錢。」他募了 4,000,000 元。

第 18 個月，他的累計現金到達最低點 **−9,397,260**。帳戶空了。

他算對了跑道，算錯了**缺口**。

跑道告訴你什麼時候開始沒錢。缺口告訴你**最少要籌多少才不會死在中間**。這是兩個不一樣的數字，而模型兩個都算得出來。

## 這一欄在做什麼

\`finance.dpoDays\` 是應付帳款付款天數。單位是「天」，範圍 0 到 180，預設 **0**。

兩個輸出的定義：

\`\`\`
runway      = 累計現金首次轉負的月份；從未轉負則為 60
peakFunding = max( 0, −min( cumCashflow ) )
\`\`\`

\`peakFunding\` 是**最低必須籌到的錢**，不是「建議籌到的錢」。它沒有考慮你籌到錢之後會加速花、也沒有預留緩衝。它是生存下限。

\`dpoDays\` 是這一節的槓桿。§8.2 的營運資本公式：

\`\`\`
ap  = opex × dpo / 365
nwc = ar + inv − ap
\`\`\`

\`ap\` 前面是**減號**。付款天數越長，應付帳款越大，淨營運資本越小，現金被壓住的越少。

晚付錢在現金流上是**好事**——那是供應商借你的錢。

算例。\`fcf\` 扣掉營運資本前 = −2,000,000 / −1,000,000 / +1,000,000；營收 12,000,000 / 24,000,000 / 30,000,000；營業費用 8,000,000 / 16,000,000 / 20,000,000；收款天數固定 90 天。

| | Y1 | Y2 | Y3 | peakFunding |
| --- | --- | --- | --- | --- |
| 付款 0 天，累計現金 | −4,958,904 | −8,917,808 | −9,397,260 | **9,397,260** |
| 付款 60 天，累計現金 | −3,643,836 | −6,287,671 | −6,109,589 | **6,287,671** |

差 **3,109,589 元**。只是把付款從「當場付清」改成「60 天後付」。

60 天時 Y1 的應付帳款 = 8,000,000 × 60 ÷ 365 = 1,315,068。

注意**跑道沒有變**：兩個版本都在第 1 年轉負。改變的只有缺口。

這正是兩個數字會分岔的地方。如果你只問跑道，你會以為兩個版本一樣；其實一個要募 940 萬，一個只要募 630 萬。

## 它在模型裡接到哪裡

\`\`\`
付款天數 → 應付帳款 → 淨營運資本 → ΔNWC → 自由現金流 → 累計現金 → peakFunding
\`\`\`

逐條規則出處：

- 營運資本：\`docs/MODEL-SPEC.md\` §8.2（\`NEW:R1.4\`）。三個天數預設都是 0，填 0 時整套退化回 §8.1。
- 自由現金流：§8.1 加上 §8.2 的 \`− ΔNWC\`。
- 累計現金：§8.3 的回收期間（payback）讀同一條累計現金。
- 企業價值：§8.4。

一個模型不會警告你的地方：\`validRange\` 是 0 到 180，但模型**不會懲罰不切實際的 dpo**。你填 180，它就老實給你 180 天的好處，不會提醒你供應商會斷料。

## 別人填多少

registry 對 \`finance.dpoDays\` **沒有** benchmark 區間。

我們不肯編這個數字。付款天數是你跟供應商談出來的，或是被合約決定的，只有你有。

拿到真實數字：翻你最近 10 張付出去的發票，記下收票日與實際匯款日，取平均。

然後問一個模型不會問你的問題：**這個天數你守得住嗎？** 填 180 天但實際上第 40 天就得付，否則供應商不出貨，那 180 是虛的。這一欄的數字必須是你能簽在合約上的數字。

## 三個常見錯誤

1. 只問跑道，不問缺口。後果：跑道告訴你何時轉負，\`peakFunding\` 告訴你最低要籌多少。兩個都轉負在同一個月，缺口可以差一倍，就像上面的 940 萬對 630 萬。
2. 把 \`peakFunding\` 當募資目標。後果：它是生存下限，沒有緩衝。實務上要在它上面加一段，因為你拿到錢之後會花得更快。
3. 把 dpo 填很長當免費現金。後果：§8.2 的公式照單全收，不會警告你。模型給你 180 天的好處，現實給你斷料、停貨、和更差的進價。

## 動手做

先把 \`finance.dpoDays\` 填 0，記下累計現金的最低點。

改成 60。看最低點上升多少——那就是你從供應商那裡借到的錢。

然後把 \`finance.dsoDays\`（收款天數）也拉長，看兩個槓桿怎麼互相抵銷。

最後看跑道有沒有變。多數情況下**不會變**，因為你還是同一年轉負。

這個練習的目的：讓你看到「能撐幾個月」和「最少要籌多少」是兩個問題，而後者才是你要拿去募資的那個數字。

## 自我檢測

年營業費用 18,250,000 元，付款天數填 40 天，應付帳款是多少？

- 2,000,000
- 1,000,000
- 18,250,000

答案：第一個。

§8.2：應付帳款 = 營業費用 × dpo ÷ 365 = 18,250,000 × 40 ÷ 365 = 2,000,000。
`;function Yj(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function cc(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Sm=/^([^:]+):\s*(.*)$/;function ix(e,n,t){return e[n].text.startsWith("- ")?Ij(e,n,t):Pj(e,n,t)}function Pj(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=Sm.exec(e[r].text);if(!i)break;const l=i[1].trim();if(i[2]!==""){a[l]=cc(i[2]),r+=1;continue}const c=e[r+1];if(c&&c.indent>t){const[f,m]=ix(e,r+1,c.indent);a[l]=f,r=m}else a[l]="",r+=1}return[a,r]}function Ij(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),l=Sm.exec(i);if(!l){a.push(cc(i)),r+=1;continue}const c={[l[1].trim()]:cc(l[2])};r+=1;const f=t+2;for(;r<e.length&&e[r].indent===f&&!e[r].text.startsWith("- ");){const m=Sm.exec(e[r].text);if(!m)break;c[m[1].trim()]=cc(m[2]),r+=1}a.push(c)}return[a,r]}function Kj(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=ix(Yj(n[1]),0,0),a=c=>typeof c=="string"?c:"",r=c=>{const f=c??{};return{zh:a(f.zh),en:a(f.en)}},i=c=>{const f=a(c),m=Number(f);return f!==""&&Number.isFinite(m)?m:0},l=c=>Array.isArray(c)?c.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:l(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const Gj=Object.assign({"../../content/s1-product/s1.02-bundling.mdx":pj,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":vj,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":yj,"../../content/s1-product/s1.05-net-realization.mdx":gj,"../../content/s1-product/s1.06-renewal-math.mdx":bj,"../../content/s1-product/s1.07-renewal-leverage.mdx":xj,"../../content/s1-product/s1.08-rd-investment.mdx":Sj,"../../content/s1-product/s1.09-team-and-span.mdx":wj,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":Tj,"../../content/s1-product/s1.11-opportunity-analysis.mdx":zj,"../../content/s1-product/s1.12-pricing-model.mdx":Ej,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":jj,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":Nj,"../../content/s2-gtm/s2.03-sales-ramp.mdx":Cj,"../../content/s2-gtm/s2.04-channel-discount.mdx":_j,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":Oj,"../../content/s2-gtm/s2.06-marketing-floor.mdx":Aj,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":Rj,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":Mj,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":Dj,"../../content/s3-mgmt/s3.02-span-of-control.mdx":kj,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":Uj,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":Bj,"../../content/s3-mgmt/s3.05-depreciation.mdx":Hj,"../../content/s3-mgmt/s3.06-discount-rate.mdx":Lj,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":$j,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":qj}),qr=Object.values(Gj).map(Kj).sort((e,n)=>e.session-n.session||e.order-n.order);function dc(e){return qr.filter(n=>n.session===e)}const Vj=new Map(qr.map(e=>[e.id,e.session]));function Qj(e,n){const t=e[n];return t==="read"||t==="done"}const Vc={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},Zj={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function Qc(e,n){const t=Zj[e];return t?p(t,n):e}const Xj=(()=>{const e=new Map;for(const n of qr)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function Fj(e){return Xj.get(e)??[]}function $0(e){const n=Vj.get(e);if(n!==1&&n!==2&&n!==3)return;const a=dc(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function Wj(e,n){var c;const t=e.fields.length,a=e.fields.filter(f=>n.values[f]!==void 0).length,r=(((c=e.plannedLessons)==null?void 0:c.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(f=>Qj(n.progress,f));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function Uy(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function By(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function q0(e,n){const t=e.map(f=>{const m=f.items.map(x=>({item:x,progress:Wj(x,n),target:x.lessons.length>0?$0(x.lessons[0]):void 0})),g=m.filter(By);return{section:f,rows:m,done:g.filter(x=>x.progress.status==="done").length,total:g.length}}),a=t.flatMap(f=>f.rows).filter(By),r=a.filter(f=>f.progress.status==="done").length,i=a.length,l=i===0?0:Math.round(r/i*100),c=a.find(f=>f.progress.status!=="done"&&f.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:l,next:c}}function Hy(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}const sx={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},Jj=["kpi","projection","investment","customers","funding","strategy"],Zi={...sx,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},zl={...sx,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},Mu={display:"flex",flexDirection:"column",gap:6,marginTop:6},eN={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function nN({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:l,plansList:c,planOpened:f=!1,onSwitchPlan:m,onDeletePlan:g,onNewPlan:x,onLogout:v,mediaHasVideo:S,mediaHasHandout:w,onPlayVideo:C,onOpenHandout:M,onOpenAdmin:j,isAdmin:E=!1,logoUrl:R,onOpenReport:O,companyName:q,userName:G,disclaimer:F}){const ee=q0($i,{progress:e,values:n}),me=p(b.brand,a),[ce,Ze]=H.useState({}),[sn,vn]=H.useState(!1),[en,Re]=H.useState(""),[te,he]=H.useState(""),[W,de]=H.useState(""),[K,re]=H.useState("0.0"),[be,Ie]=H.useState(null),[qe,nn]=H.useState(null),Yn=H.useRef(null),fn=()=>{(async()=>{try{const{filename:ne,json:De}=await fj(),hn=URL.createObjectURL(new Blob([De],{type:"application/json"})),_n=document.createElement("a");_n.href=hn,_n.download=ne,document.body.appendChild(_n),_n.click(),_n.remove(),URL.revokeObjectURL(hn),nn(`${p(b.menu.backup.done,a)}：${ne}`)}catch(ne){nn(`${p(b.menu.backup.failed,a)}：${String(ne)}`)}})()},it=ne=>{(async()=>{try{const De=await ne.text();if(!window.confirm(p(b.menu.backup.confirm,a)))return;const hn=await hj(De);nn(`${p(b.menu.backup.restored,a)}：${hn.users} ${p(b.menu.backup.accounts,a)} · ${hn.plans} ${p(b.menu.backup.plans,a)}`),window.sessionStorage.removeItem(rx),window.location.reload()}catch(De){nn(`${p(b.menu.backup.failed,a)}：${String(De)}`)}})()},[ae,En]=H.useState(""),[Et,pe]=H.useState(!1),ye=ne=>ce[ne]===!0,ke=ne=>{Ze(De=>({...De,[ne]:!(De[ne]??!1)}))};return s.jsxs("div",{className:"shell menu-shell",children:[s.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[s.jsx(ko,{companyName:q,userName:G,size:16,weight:600,color:"#111827"}),R!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:R,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),s.jsx("span",{className:"header-spacer"}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[p(b.language,a),s.jsxs("select",{id:"menu-lang",value:a,onChange:ne=>r==null?void 0:r(ne.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-logout":!0,onClick:v,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:p(b.home.logout,a)})]}),s.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":me,children:[ee.sections.map(ne=>{const De=`course:${ne.section.id}`,hn=ye(De);return s.jsxs("div",{"data-nav-id":De,"data-nav-expanded":hn?"true":"false",children:[s.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>ke(De),style:Zi,children:[s.jsx("span",{style:{fontWeight:700},children:p(ne.section.title,a)}),s.jsx("span",{"data-section-status":!0,style:{...eN,background:Vc[Uy(ne.rows)]??"#cbd5e1",color:"#ffffff"},children:Qc(Uy(ne.rows),a)}),s.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ne.done," / ",ne.total,"）"]})]}),hn&&s.jsx("div",{"data-nav-children":!0,style:Mu,children:ne.rows.map(_n=>s.jsx(tN,{row:_n,lang:a,onOpenItem:t},_n.item.id))})]},De)}),s.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Zi,children:p(b.tools.simulation,a)}),s.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ye("reporting")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("reporting"),style:Zi,children:s.jsx("span",{style:{fontWeight:700},children:p(b.tools.reporting,a)})}),ye("reporting")&&s.jsx("div",{"data-nav-children":!0,style:Mu,children:Jj.map(ne=>s.jsx("button",{type:"button","data-nav-id":`report:${ne}`,onClick:()=>O==null?void 0:O(ne),style:zl,children:p(b.reports[ne],a)},ne))})]}),s.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ye("videos")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("videos"),style:Zi,children:s.jsx("span",{style:{fontWeight:700},children:p(b.downloads.videoHeading,a)})}),ye("videos")&&s.jsxs("div",{"data-nav-children":!0,style:Mu,children:[s.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":S!=null&&S.intro?void 0:"true",disabled:!(S!=null&&S.intro),onClick:()=>C==null?void 0:C("course-intro"),style:{...zl,opacity:S!=null&&S.intro?1:.55},children:p(b.teaching.videoTemplate,a)}),yo.map((ne,De)=>{var _n;const hn=((_n=S==null?void 0:S.modules)==null?void 0:_n[ne.id])??!1;return s.jsx("button",{type:"button","data-nav-id":`video:module:${ne.id}`,"data-video-module-slot":ne.id,"data-nav-dim":hn?void 0:"true",disabled:!hn,onClick:()=>C==null?void 0:C(`module:${ne.id}`),style:{...zl,opacity:hn?1:.55},children:p(b.downloads.videoSlot,a).replace("{n}",String(De+1))},ne.id)})]})]}),s.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ye("scripts")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>ke("scripts"),style:Zi,children:s.jsx("span",{style:{fontWeight:700},children:p(b.downloads.scriptHeading,a)})}),ye("scripts")&&s.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:Mu,children:yo.map((ne,De)=>w!=null&&w[ne.id]?s.jsxs("button",{type:"button","data-handout-override":ne.id,onClick:()=>M==null?void 0:M(ne.id),style:{...zl},children:[De+1,". ",p(ne.title,a)]},ne.id):s.jsxs("a",{"data-handout-id":ne.id,href:`./handouts/${ne.file}`,download:!0,style:{...zl,textDecoration:"none"},children:[De+1,". ",p(ne.title,a)]},ne.id))})]}),E&&s.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>j==null?void 0:j(),style:Zi,children:p(b.admin.entry,a)})]}),s.jsxs("main",{className:"shell-main menu-main",children:[s.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:s.jsx("h1",{style:{margin:0},children:me})}),s.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:p(b.home.designedBy,a)}),l!==void 0&&s.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[s.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:l.name!==""?l.name:p(b.reporting.notFilled,a)}),s.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[p(b.version.label,a)," ",l.version??"—"]}),l.updatedAt!==void 0&&s.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[p(b.version.loaded,a)," ",Hy(l.updatedAt)]}),s.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[p(b.home.totalProgress,a)," ",ee.overallPct,"%"]})]}),c!==void 0&&s.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":p(b.version.plansHeading,a),children:[s.jsx("h2",{style:{fontSize:16},children:p(b.version.plansHeading,a)}),s.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[s.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[s.jsx("span",{children:p(b.version.nameCol,a)}),s.jsx("span",{children:p(b.version.usage,a)}),s.jsx("span",{children:p(b.version.completedBy,a)}),s.jsx("span",{children:p(b.version.label,a)}),s.jsx("span",{children:p(b.version.lastUsed,a)}),s.jsx("span",{})]}),c.map(ne=>s.jsxs("div",{"data-plan-row":!0,"data-plan-current":ne.id===(l==null?void 0:l.id)?"true":void 0,"data-plan-highlight":f&&ne.id===(l==null?void 0:l.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:f&&ne.id===(l==null?void 0:l.id)?"#ecfdf5":"#ffffff",boxShadow:f&&ne.id===(l==null?void 0:l.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[s.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:f&&ne.id===(l==null?void 0:l.id)?700:void 0},children:[ne.name!==""?ne.name:p(b.reporting.notFilled,a),ne.id===(l==null?void 0:l.id)&&s.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:p(b.version.current,a)})]}),s.jsx("span",{"data-plan-usage":!0,children:ne.versionNote!==void 0&&ne.versionNote!==""?ne.versionNote:p(b.reporting.notFilled,a)}),s.jsx("span",{"data-plan-completedby":!0,children:ne.preparedByName!==void 0&&ne.preparedByName!==""?ne.preparedByName:p(b.reporting.notFilled,a)}),s.jsx("span",{"data-plan-cell-version":!0,children:ne.version??"—"}),s.jsx("span",{"data-plan-lastused":!0,children:ne.updatedAt!==void 0?Hy(ne.updatedAt):"—"}),s.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[s.jsx("button",{type:"button","data-plan-open":ne.id,"aria-label":p(b.version.open,a),title:p(b.version.open,a),onClick:()=>m==null?void 0:m(ne.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:s.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),s.jsx("button",{type:"button","data-plan-delete":ne.id,"aria-label":p(b.version.delete,a),title:p(b.version.delete,a),onClick:()=>{Ie(ne),En(""),pe(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:s.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),s.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),s.jsx("path",{d:"M10 11v6"}),s.jsx("path",{d:"M14 11v6"})]})})]})]},ne.id))]}),be!==null&&s.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":p(b.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[p(b.version.deleteHeading,a),be.name!==""?be.name:p(b.reporting.notFilled,a)]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.startup.password,a),s.jsx("input",{type:"password","data-delete-password":!0,value:ae,onChange:ne=>En(ne.currentTarget.value),style:{marginTop:2}})]}),Et&&s.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:p(b.version.deleteWrong,a)}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-delete-confirm":!0,disabled:ae==="",onClick:()=>{(async()=>await(g==null?void 0:g(be.id,ae))?(Ie(null),En(""),pe(!1)):pe(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:p(b.version.delete,a)}),s.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ie(null),En(""),pe(!1)},style:{fontSize:12,padding:"4px 10px"},children:p(b.version.cancel,a)})]})]}),s.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{vn(!0),Re(""),he(""),de(""),re("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:p(b.version.newPlan,a)}),sn&&s.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":p(b.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.version.planName,a),s.jsx("input",{"data-newplan-name":!0,value:en,onChange:ne=>Re(ne.currentTarget.value),placeholder:p(b.version.planName,a),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.version.usage,a),s.jsx("input",{"data-newplan-usage":!0,value:te,onChange:ne=>he(ne.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.version.completedBy,a),s.jsx("input",{"data-newplan-completedby":!0,value:W,onChange:ne=>de(ne.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.version.label,a),s.jsx("input",{"data-newplan-version":!0,value:K,onChange:ne=>re(ne.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:en.trim()==="",onClick:()=>{x==null||x({name:en.trim(),usage:te.trim(),completedBy:W.trim(),version:K.trim()!==""?K.trim():"0.0"}),vn(!1),Re(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:p(b.version.create,a)}),s.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{vn(!1),Re(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:p(b.version.cancel,a)})]})]})]}),s.jsxs("p",{style:{marginTop:16},children:[p(b.home.totalProgress,a)," ",s.jsxs("strong",{children:[ee.overallPct,"%"]}),p(b.home.doneOf,a).replace("{done}",String(ee.overallDone)).replace("{total}",String(ee.overallTotal))]}),s.jsx("div",{role:"progressbar","aria-label":p(b.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ee.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:s.jsx("div",{style:{width:`${ee.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),s.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[s.jsx("h2",{style:{fontSize:16},children:p(b.disclaimer.heading,a)}),s.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:F??bm})]})]}),s.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[s.jsx("span",{children:p(b.home.footer,a)}),s.jsx("button",{type:"button","data-backup-export":!0,onClick:fn,style:{fontSize:12,padding:"2px 8px"},children:p(b.menu.backup.export,a)}),s.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var ne;return(ne=Yn.current)==null?void 0:ne.click()},style:{fontSize:12,padding:"2px 8px"},children:p(b.menu.backup.import,a)}),s.jsx("input",{ref:Yn,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:ne=>{var hn;const De=(hn=ne.currentTarget.files)==null?void 0:hn[0];ne.currentTarget.value="",De!==void 0&&it(De)}}),qe!==null&&s.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:qe}),s.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:p(b.home.copyright,a)})]})]})}function tN({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,l=r.planned||a.reserved===!0||i===void 0,c=r.planned?p(b.menu.planned,n):a.reserved===!0?p(b.menu.reserved,n):r.total>0?p(b.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return s.jsxs("button",{type:"button","data-item-row":!0,disabled:l,"aria-label":`${p(a.title,n)}：${Qc(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:l?.55:1},children:[s.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:Vc[r.status]??"#cbd5e1",flex:"none"}}),s.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:p(a.title,n)}),c!==""&&s.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:c})]})}const lx={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},aN={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},wm={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},Gf=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],rN={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function iN(){return qr.map(e=>({unitId:e.id,title:e.title}))}const Ly=iN(),$y=["s1.11-opportunity-analysis","s1.12-pricing-model"],qy=yo.map(e=>e.id);function sN({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[l,c]=H.useState(!1),[f,m]=H.useState(!1),[g,x]=H.useState({}),[v,S]=H.useState(null),[w,C]=H.useState({}),[M,j]=H.useState([]),[E,R]=H.useState(""),[O,q]=H.useState(""),[G,F]=H.useState(""),[ee,me]=H.useState("user"),[ce,Ze]=H.useState(null),[sn,vn]=H.useState(null),[en,Re]=H.useState(()=>Object.fromEntries(Gf.map(P=>[P,wm[P]!==void 0?"default":"none"]))),[te,he]=H.useState({}),[W,de]=H.useState({}),[K,re]=H.useState({});H.useEffect(()=>{let P=!1;return(async()=>{m(await dt(ic)!==void 0),c(!0);const se={};for(const An of Ly){const Na=await Z2(An.unitId);Na!==void 0&&(se[An.unitId]=Na)}P||x(se);const ze={};for(const An of qy)ze[An]=await dt(Fl(An))!==void 0;P||C(ze);const Un={},In={},st={};for(const An of Gf){const Na=await dt(sc(An));Un[An]=(Na==null?void 0:Na.url)===""?"cleared":Na!==void 0?"uploaded":wm[An]!==void 0?"default":"none",In[An]=await dt(lc(An))!==void 0;const Ho=await Zs(oc(An));if(Ho!==void 0)try{const ua=JSON.parse(Ho);st[An]={zh:ua.zh??"",en:ua.en??""}}catch{}}P||(Re(Un),he(In),de(st));const Xa={};for(const An of $y)Xa[An]=await dt(Ml(An))!==void 0;P||re(Xa);const Ir=await Zs("disclaimer");P||S(Ir??bm),P||j(await Dl())})(),()=>{P=!0}},[]);const be=()=>{t==null||t()},Ie=(P,se)=>{se!==""&&(async()=>(await ys(P,se),be()))()},qe=(P,se)=>{(async()=>(await wl(P,se),be()))()},nn=(P,se)=>{(async()=>(se===""?await Oy(P):await ZE(P,se),x(ze=>({...ze,[P]:se})),be()))()},Yn=P=>{(async()=>(await Oy(P),x(se=>{const ze={...se};return delete ze[P],ze}),be()))()},fn=()=>{v===null||v===""||(async()=>(await Kc("disclaimer",v),be()))()},it=()=>{(async()=>(await Ay("disclaimer"),S(bm),be()))()},ae=(P,se)=>{(async()=>(await wl(Fl(P),se),C(ze=>({...ze,[P]:!0})),be()))()},En=P=>{(async()=>(await Ru(Fl(P)),C(se=>({...se,[P]:!1})),be()))()},Et=(P,se)=>{(async()=>(await wl(sc(P),se),Re(ze=>({...ze,[P]:"uploaded"})),be()))()},pe=P=>{(async()=>(await ys(sc(P),""),Re(se=>({...se,[P]:"cleared"})),be()))()},ye=(P,se)=>{(async()=>(await ys(lc(P),se),he(ze=>({...ze,[P]:!0})),be()))()},ke=P=>{(async()=>(await Ru(lc(P)),he(se=>({...se,[P]:!1})),be()))()},ne=(P,se)=>{se!==""&&(async()=>(await ys(Ml(P),se),re(ze=>({...ze,[P]:!0})),be()))()},De=P=>{(async()=>(await Ru(Ml(P)),re(se=>({...se,[P]:!1})),be()))()},hn=(P,se)=>{(async()=>(await wl(Ml(P),se),re(ze=>({...ze,[P]:!0})),be()))()},_n=P=>{const se=W[P]??{zh:"",en:""};(async()=>(await Kc(oc(P),JSON.stringify({zh:se.zh,en:se.en})),be()))()},xe=P=>{(async()=>(await Ay(oc(P)),de(se=>({...se,[P]:{zh:"",en:""}})),be()))()},Pr=(P,se)=>{(async()=>(await ij(P,se),be()))()},Za=()=>{E===""||O===""||(Ze(null),(async()=>{if(await Dy(E,O,G===""?void 0:G,ee==="admin"?"admin":void 0)==="exists"){Ze(p(b.admin.userExists,e));return}j(await Dl()),R(""),q(""),F(""),me("user")})())},[mt,Ye]=H.useState(""),[Lt,ve]=H.useState(""),Ne=()=>{mt===""||Lt===""||(vn(null),(async()=>{if(await Dy(mt.trim(),Lt,void 0,"admin")==="exists"){vn(p(b.admin.userExists,e));return}j(await Dl()),Ye(""),ve("")})())},Pn=P=>{(async()=>(await wl(ic,P),m(!0),be()))()},On=()=>{(async()=>(await Ru(ic),m(!1),be()))()},Jt=(P,se)=>{(async()=>(await sj(P,se),j(await Dl())))()};return s.jsx("div",{className:"shell",children:s.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[s.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:p(b.admin.title,e)}),s.jsx(ko,{companyName:i,userName:r})]}),s.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:p(b.home.backToMenu,e)}),s.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:p(b.home.logout,e)})]}),l&&s.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{"data-admin-logo-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.logoHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:p(b.admin.logoHint,e)}),s.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[s.jsxs("label",{style:{fontSize:12},children:[p(b.admin.logoUpload,e),s.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:P=>{var ze;const se=(ze=P.currentTarget.files)==null?void 0:ze[0];se!==void 0&&Pn(se),P.currentTarget.value=""},style:{marginLeft:6}})]}),f&&s.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:On,style:{fontSize:12,padding:"4px 10px"},children:p(b.admin.logoClear,e)})]})]}),s.jsxs("section",{"data-admin-disclaimer-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.disclaimerHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:p(b.admin.disclaimerHint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[s.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:v??"",onChange:P=>S(P.currentTarget.value),style:{fontSize:12}}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:v===null||v==="",onClick:fn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:p(b.admin.saveDisclaimer,e)}),s.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:it,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:p(b.admin.resetDisclaimer,e)})]})]})]}),s.jsxs("section",{"data-admin-intro-row":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.courseIntro,e)}),s.jsx(uN,{lang:e,onSaved:be})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.moduleVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:qy.map((P,se)=>s.jsx(cN,{handoutId:P,index:se+1,lang:e,hasPdf:w[P]??!1,onPdf:ze=>ae(P,ze),onClearPdf:()=>En(P),onSaved:be},P))})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.lessonVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Ly.map(P=>s.jsx(fN,{lesson:P,lang:e,override:g[P.unitId]??"",onUrl:se=>Ie(P.unitId,se),onUpload:se=>qe(P.unitId,se),onSaveOverride:se=>nn(P.unitId,se),onClearOverride:()=>Yn(P.unitId)},P.unitId))})]}),s.jsxs("section",{"data-admin-topics":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.topics.topicsHeading,e)}),s.jsx("p",{className:"hint",children:p(b.admin.topics.topicsHint,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Gf.map(P=>s.jsx(lN,{topicId:P,lang:e,docState:en[P]??"none",hasVideo:te[P]??!1,guide:W[P]??{zh:"",en:""},onGuide:se=>de(ze=>{var Un,In;return{...ze,[P]:{zh:((Un=ze[P])==null?void 0:Un.zh)??"",en:((In=ze[P])==null?void 0:In.en)??"",...se}}}),onDoc:se=>Et(P,se),onClearDoc:()=>pe(P),onVideo:se=>ye(P,se),onClearVideo:()=>ke(P),onSaveGuide:()=>_n(P),onResetGuide:()=>xe(P)},P))})]}),s.jsxs("section",{"data-admin-lessons":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.lessonsHeading,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:$y.map(P=>s.jsx(oN,{unitId:P,lang:e,hasVideo:K[P]??!1,onUrl:se=>ne(P,se),onClear:()=>De(P),onUpload:se=>hn(P,se)},P))})]}),s.jsxs("section",{"data-admin-users":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:p(b.admin.usersHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:p(b.admin.usersHint,e)}),s.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:p(b.admin.userResetHint,e)}),s.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[s.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[p(b.admin.userNewName,e),s.jsx("input",{"data-admin-user-new-name":!0,value:E,placeholder:p(b.admin.userNewName,e),onChange:P=>R(P.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[p(b.admin.userNewPassword,e),s.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:O,placeholder:p(b.admin.userNewPassword,e),onChange:P=>q(P.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[p(b.admin.userNewCompany,e),s.jsx("input",{"data-admin-user-new-company":!0,value:G,placeholder:p(b.admin.userNewCompany,e),onChange:P=>F(P.currentTarget.value)})]}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[s.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ee==="admin",onChange:P=>me(P.currentTarget.checked?"admin":"user")}),p(b.admin.roleAdmin,e)]}),s.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:E===""||O==="",onClick:Za,style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.userNewCreate,e)})]}),ce!==null&&s.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),s.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[s.jsx("span",{style:{fontWeight:700},children:p(b.admin.backupHeading,e)}),s.jsx("input",{"data-admin-backup-name":!0,value:mt,placeholder:p(b.admin.backupId,e),onChange:P=>Ye(P.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),s.jsx("input",{"data-admin-backup-password":!0,type:"password",value:Lt,placeholder:p(b.admin.backupPassword,e),onChange:P=>ve(P.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:mt===""||Lt==="",onClick:Ne,style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.backupCreate,e)})]}),sn!==null&&s.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:sn}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:M.map(P=>s.jsx(dN,{username:P.username,company:P.company??"",role:P.role,lang:e,onReset:Pr,onCompany:Jt},P.username))})]})]})]})})}function lN({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:l,onClearDoc:c,onVideo:f,onClearVideo:m,onSaveGuide:g,onResetGuide:x}){const[v,S]=H.useState(""),w=b.admin.topics;return s.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:p(lx[e],n)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:p(w.docLabel,n)}),t==="default"&&s.jsx("span",{children:p(w.docDefault,n)}),t==="uploaded"&&s.jsx("span",{children:p(w.docUploaded,n)}),t==="cleared"&&s.jsx("span",{children:p(w.docCleared,n)}),s.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:C=>{var j;const M=(j=C.target.files)==null?void 0:j[0];M!==void 0&&l(M),C.target.value=""}}),t!=="none"&&s.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:c,children:p(w.docClear,n)})]}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:p(w.videoLabel,n)}),s.jsx("input",{type:"text","data-topic-video-url":e,value:v,placeholder:p(b.admin.videoUrl,n),onChange:C=>S(C.currentTarget.value)}),s.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{v!==""&&(f(v),S(""))},children:p(b.admin.saveUrl,n)}),a&&s.jsx("button",{type:"button","data-topic-video-clear":e,onClick:m,children:p(b.admin.clear,n)})]}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[p(w.guideLabel,n),s.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:C=>i({zh:C.currentTarget.value})})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[p(w.guideLabelEn,n),s.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:C=>i({en:C.currentTarget.value})})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-topic-guide-save":e,onClick:g,children:p(w.guideSave,n)}),s.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:x,children:p(w.guideReset,n)})]})]})]})}function oN({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var m;const[l,c]=H.useState(""),f=(m=qr.find(g=>g.id===e))==null?void 0:m.title;return s.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:f!==void 0?p(f,n):e}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:l,placeholder:p(b.admin.videoUrl,n),onChange:g=>c(g.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{l!==""&&(a(l),c(""))},children:p(b.admin.saveUrl,n)}),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:g=>{var v;const x=(v=g.target.files)==null?void 0:v[0];x!==void 0&&i(x),g.target.value=""}}),t&&s.jsxs(s.Fragment,{children:[s.jsx("span",{children:p(b.admin.topics.docUploaded,n)}),s.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:p(b.admin.clear,n)})]})]})]})}function uN({lang:e,onSaved:n}){const[t,a]=H.useState("");return s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[p(b.admin.videoUrl,e),s.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await ys(G2,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:p(b.admin.saveUrl,e)})]})}function cN({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:l}){const[c,f]=H.useState("");return s.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsxs("span",{style:{flex:"none"},children:[n,". ",p(b.downloads.videoSlot,t).replace("{n}",String(n))]}),s.jsx("input",{"data-admin-module-url":e,value:c,placeholder:p(b.admin.videoUrl,t),onChange:m=>f(m.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),s.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{c!==""&&(async()=>(await ys(V2(e),c),f(""),l()))()},style:{fontSize:12,padding:"4px 10px"},children:p(b.admin.saveUrl,t)}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[p(b.admin.uploadPdf,t),s.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:m=>{var x;const g=(x=m.currentTarget.files)==null?void 0:x[0];g!==void 0&&r(g)}})]}),a&&s.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.clear,t)})]})}function dN({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[l,c]=H.useState(""),[f,m]=H.useState(n);return s.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&s.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:p(b.admin.roleAdmin,a)}),s.jsx("input",{"data-admin-user-company":e,value:f,placeholder:p(b.admin.userNewCompany,a),onChange:g=>m(g.currentTarget.value),onBlur:()=>i(e,f),style:{flex:"1 1 160px",minWidth:160}}),s.jsx("input",{type:"password","data-admin-user-password":e,value:l,placeholder:p(b.admin.newPassword,a),onChange:g=>c(g.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-user-reset":e,disabled:l==="",onClick:()=>{r(e,l),c("")},style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.resetPassword,a)})]})}function fN({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:l}){const[c,f]=H.useState(""),[m,g]=H.useState(null),x=m??t,v=m!==null&&m!==t;return s.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[s.jsx("strong",{style:{fontSize:12},children:p(e.title,n)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[s.jsx("span",{style:{flex:"none"},children:p(b.admin.videoUrl,n)}),s.jsx("input",{"data-admin-lesson-url":e.unitId,value:c,onChange:S=>f(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{c!==""&&(a(c),f(""))},style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.saveUrl,n)}),s.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[p(b.admin.upload,n),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:S=>{var C;const w=(C=S.currentTarget.files)==null?void 0:C[0];w!==void 0&&r(w)}})]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[p(b.admin.scriptOverride,n),s.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:p(b.admin.overrideHint,n)}),s.jsx("textarea",{"data-admin-override":e.unitId,value:x,rows:3,onChange:S=>g(S.currentTarget.value),style:{fontSize:12}})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!v,onClick:()=>{i(x),g(null)},style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.saveOverride,n)}),t!==""&&s.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{l(),g(null)},style:{fontSize:12,padding:"4px 8px"},children:p(b.admin.clear,n)})]})]})}const hN="modulepreload",mN=function(e,n){return new URL(e,n).href},Yy={},pN=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(t.map(m=>{if(m=mN(m,a),m in Yy)return;Yy[m]=!0;const g=m.endsWith(".css"),x=g?'[rel="stylesheet"]':"";if(!!a)for(let w=l.length-1;w>=0;w--){const C=l[w];if(C.href===m&&(!g||C.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${x}`))return;const S=document.createElement("link");if(S.rel=g?"stylesheet":hN,g||(S.as="script"),S.crossOrigin="",S.href=m,f&&S.setAttribute("nonce",f),document.head.appendChild(S),g)return new Promise((w,C)=>{S.addEventListener("load",w),S.addEventListener("error",()=>C(new Error(`Unable to preload CSS for ${m}`)))})}))}function i(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return r.then(l=>{for(const c of l||[])c.status==="rejected"&&i(c.reason);return n().catch(i)})},vN=()=>new Worker(new URL(""+new URL("engine.worker-B6cCijHD.js",import.meta.url).href,import.meta.url),{type:"module"}),yN=async e=>(await pN(()=>import("./engine-B0HCHwLe.js"),[],import.meta.url)).runProjection(e);function gN(e=vN,n=yN){let t=null,a=!1,r=!1,i=0,l=0;const c=new Map,f=S=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${S}); falling back to main-thread computation. The UI may stall on large projections.`))},m=S=>{a=!0,f(S)},g=()=>{if(a)return null;if(t!==null)return t;try{const S=e();return S.onmessage=w=>{const C=w.data;if(typeof(C==null?void 0:C.id)!="number")return;const M=c.get(C.id);M&&(c.delete(C.id),C.ok&&C.result!==void 0?M.resolve(C.result):M.reject(new Error(C.error??"engine.worker: unknown failure")))},S.onerror=w=>{m(typeof w=="object"&&w!==null&&"message"in w?String(w.message):"onerror");const C=[...c.values()];c.clear(),t=null;for(const M of C)M.reject(new Error("engine.worker: worker terminated during computation"))},t=S,S}catch(S){return m(S instanceof Error?S.message:String(S)),null}};return{computeProjection:S=>{const w=++i,M=(async()=>{const j=g();return j!==null?new Promise((E,R)=>{c.set(w,{resolve:E,reject:R}),j.postMessage({id:w,inputs:S})}):n(S)})();return Object.defineProperty(M,"requestId",{value:w,enumerable:!1}),M},terminateWorker(){const S=t;t=null;const w=[...c.values()];c.clear();for(const C of w)C.reject(new Error("engine.worker: client terminated"));try{S==null||S.terminate()}catch{}},get usingFallback(){return a},tryApply:S=>S<=l?!1:(l=S,!0)}}let Vf=null;function bN(){return Vf===null&&(Vf=gN()),Vf}const xN=250;function SN(e){const n=e.delayMs??xN;let t=null,a=0,r=0,i=!1;const l=()=>{t!==null&&(clearTimeout(t),t=null);const c=++a;r=c,Promise.resolve().then(()=>e.run(c)).then(f=>{!i&&r===c&&e.publish(f,c)},f=>{!i&&r===c&&e.fail(f,c)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(l,n)},flush(){t!==null&&l()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const wN={result:null,loading:!1,error:null};function TN(e,n=bN()){let t=wN;const a=new Set;let r=null;const i=f=>{t=f;for(const m of a)m()},l=n,c=SN({delayMs:e,run:async()=>{const f=r;if(f===null)throw new Error("useProjection: scheduled with no inputs queued");const m=l.computeProjection(f);try{const g=await m;return l.tryApply(m.requestId)?g:null}catch(g){throw i({...t,loading:!1,error:zN(g)}),g}},publish:f=>{i(f===null?{...t,loading:!1}:{result:f,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(f){return a.add(f),()=>a.delete(f)},getSnapshot(){return t},push(f){r=f,t.result===null&&i({...t,loading:!0}),c.schedule()},flush(){c.flush()},dispose(){c.cancel(),a.clear()}}}function zN(e){return e instanceof Error?e.message:String(e)}function Y0(e){const n=H.useMemo(()=>TN(),[]);H.useEffect(()=>()=>n.dispose(),[n]);const t=H.useMemo(()=>JSON.stringify(e),[e]);H.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=H.useCallback(i=>n.subscribe(i),[n]),r=H.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Ri({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:l}){const c=[a?r:void 0,l!==void 0?`${String(e)}-hint`:void 0].filter(f=>typeof f=="string").join(" ");return s.jsxs(s.Fragment,{children:[s.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":c===""?void 0:c,children:e}),l!==void 0&&s.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:l})]})}const EN={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},jN={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},NN={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},CN={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function _N({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var l;const i=c=>s.jsx("span",{"data-status-dot":!0,"aria-label":Qc(c,a),style:{background:Vc[c]??Vc.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return s.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[s.jsx("div",{style:{display:"flex"},children:s.jsx("span",{style:CN,children:p(((l=$i.find(c=>c.id===e))==null?void 0:l.title)??{zh:"",en:""},a)})}),s.jsx("div",{"data-product-nav-row":!0,style:EN,children:n.map(c=>{const f=c.item.lessons.length>0&&c.item.reserved!==!0?c.target:void 0,m=c.progress.planned||c.item.reserved===!0||f===void 0,g=t!==void 0&&f!==void 0&&f.session===t.session&&f.unitIndex===t.unitIndex;return s.jsxs("button",{type:"button",disabled:m,"aria-current":g?"true":void 0,"aria-label":`${p(c.item.title,a)}：${Qc(c.progress.status,a)}`,onClick:()=>{f!==void 0&&r(f)},style:{...jN,...g?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:m?.55:1},children:[i(c.progress.status),s.jsxs("span",{style:NN,children:[p(c.item.title,a),c.item.reserved===!0?s.jsxs("span",{className:"menu-planned",children:[" ",p(b.menu.reserved,a)]}):null]})]},c.item.id)})})]})}function ON(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function AN({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:l,onSaveAs:c,saveError:f,lastSavedAt:m,filledCount:g}){const[x,v]=H.useState(!1),[S,w]=H.useState(!1),[C,M]=H.useState(""),[j,E]=H.useState("minor"),[R,O]=H.useState(""),[q,G]=H.useState(!1),[F,ee]=H.useState(""),[me,ce]=H.useState(""),Ze=((i==null?void 0:i.preparedByName)??"")==="",sn=()=>{M(n),E("minor"),O(""),ee((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),w(!0)},vn=()=>{if(Ze){ee((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),G(!0);return}l==null||l(),v(!0)},en=a?"2px 8px":"4px 10px",Re=a?6:8;return s.jsxs(s.Fragment,{children:[s.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Re,flexWrap:"wrap",marginTop:a?0:12},children:[s.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:p(b.reporting.notFilled,e)}),s.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[p(b.version.label,e)," ",t??"—"]}),r!==void 0&&s.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[p(b.home.totalProgress,e)," ",r,"%"]}),s.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Re,flexWrap:"nowrap",flex:"none"},children:[s.jsx("button",{type:"button","data-save-button":!0,onClick:vn,style:{fontSize:12,padding:en},children:p(b.version.save,e)}),s.jsx("button",{type:"button","data-saveas-button":!0,onClick:sn,style:{fontSize:12,padding:en},children:p(b.version.saveAs,e)}),m!=null&&m!==""&&s.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[p(b.version.lastSaved,e)," ",ON(m),g!=null?` · ${String(g)} ${p(b.version.filledUnit,e)}`:""]}),x&&!f&&s.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:p(b.version.saved,e)})]}),f!=null&&f!==""&&s.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[p(b.version.saveFailed,e),"：",f]})]}),S&&s.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":p(b.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.version.planName,e),s.jsx("input",{"data-saveas-name":!0,value:C,onChange:te=>M(te.currentTarget.value),placeholder:p(b.version.planName,e),style:{marginTop:2}})]}),s.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[s.jsx("legend",{children:p(b.version.revisionKind,e)}),s.jsxs("label",{style:{marginRight:12},children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:j==="minor",onChange:()=>E("minor")})," ",p(b.version.minor,e)]}),s.jsxs("label",{children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:j==="major",onChange:()=>E("major")})," ",p(b.version.major,e)]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.version.note,e),s.jsx("input",{"data-saveas-note":!0,value:R,onChange:te=>O(te.currentTarget.value),placeholder:p(b.version.notePlaceholder,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.reporting.preparedBy,e),s.jsx("input",{"data-saveas-person-name":!0,value:F,onChange:te=>ee(te.currentTarget.value),placeholder:p(b.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.planInfo.personTitle,e),s.jsx("input",{"data-saveas-person-title":!0,value:me,onChange:te=>ce(te.currentTarget.value),placeholder:p(b.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("p",{style:{fontSize:12,margin:0},children:[p(b.version.nextVersion,e),":"," ",s.jsx("strong",{"data-saveas-preview":!0,children:X2(t,j)})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{c==null||c({name:C,kind:j,note:R,preparedByName:F,preparedByTitle:me}),w(!1)},style:{fontSize:12,padding:en},children:p(b.version.confirm,e)}),s.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>w(!1),style:{fontSize:12,padding:en},children:p(b.version.cancel,e)})]})]}),q&&s.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":p(b.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsx("strong",{style:{fontSize:13},children:p(b.saveinfo.heading,e)}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:p(b.saveinfo.hint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.reporting.preparedBy,e),s.jsx("input",{"data-saveinfo-person-name":!0,value:F,onChange:te=>ee(te.currentTarget.value),placeholder:p(b.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[p(b.planInfo.personTitle,e),s.jsx("input",{"data-saveinfo-person-title":!0,value:me,onChange:te=>ce(te.currentTarget.value),placeholder:p(b.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{l==null||l({preparedByName:F,preparedByTitle:me}),G(!1),v(!0)},style:{fontSize:12,padding:en},children:p(b.version.confirm,e)}),s.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>G(!1),style:{fontSize:12,padding:en},children:p(b.version.cancel,e)})]})]})]})}const wi=1,Ua=3,ha="s1.11-opportunity-analysis",Ma="s1.12-pricing-model",Py={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},RN=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],ox=["renewalRate"],Ur=["mainProduct","service","thirdParty"],ux=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],MN=[...new Set(ux.flatMap(e=>[...e.elementFields]))],DN=[...new Set(ux.flatMap(e=>[...e.streamFields??[]]))];function kN(e){return e.startsWith("product.stream.")}function Pt(e){return e!==null&&typeof e=="object"?e:{}}function gt(e){return typeof e=="string"?e:void 0}function UN(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function Zc(){return[{category:"mainProduct"}]}function BN(e){const n=Pt(e),t=UN(n.category)?n.category:"mainProduct",a=gt(n.name),r=gt(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function HN(e){const n=[];for(const t of Ur){const a=Pt(e[t]);if(a.used===!1)continue;const r=gt(a.name),i=gt(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:Zc()}function Qf(e){const n=Pt(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(Ua,Math.max(wi,n.streamCount)):wi,a=Pt(n.streamWhy),r={1:"",2:"",3:""};for(const w of["1","2","3"]){const C=gt(a[w]);C!==void 0&&(r[w]=C)}const i=Pt(n.elements),l=["1","2","3"].some(w=>i[w]!==void 0),f=Ur.some(w=>i[w]!==void 0)&&!l?HN(i):void 0,m={};for(const w of["1","2","3"]){const C=i[w];if(Array.isArray(C)){const M=C.slice(0,Ua).map(BN);m[w]=M.length>0?M:Zc()}else f!==void 0?m[w]=f.map(M=>({...M})):m[w]=Zc()}const g=Pt(n.pricingWhy);let x;for(const w of["1","2","3"]){const C=Pt(g[w]),M={};for(const j of Ur){const E=Pt(C[j]),R=gt(E.positioning),O=gt(E.priceWhy)??R,q=gt(E.changeStrategy),G=gt(E.marginWhy),F=gt(E.channelWhy),ee=gt(E.modelWhy);O===void 0&&q===void 0&&G===void 0&&F===void 0&&ee===void 0||(M[j]={...O!==void 0?{priceWhy:O}:{},...q!==void 0?{changeStrategy:q}:{},...G!==void 0?{marginWhy:G}:{},...F!==void 0?{channelWhy:F}:{},...ee!==void 0?{modelWhy:ee}:{}})}Object.keys(M).length>0&&(x={...x??{},[w]:M})}const v=Pt(n.pricingWhyRs);let S;for(const w of["1","2","3"]){const C=Number(w),M=LN({elements:m},C),j=Pt(g[w]),E=G=>{for(const F of M){const ee=gt(Pt(j[F])[G]);if(ee!==void 0&&ee.trim()!=="")return ee}},R=Pt(v[w]),O=gt(R.priceWhy)??E("priceWhy"),q=gt(R.changeStrategy)??E("changeStrategy");(O!==void 0||q!==void 0)&&(S={...S??{},[w]:{...O!==void 0?{priceWhy:O}:{},...q!==void 0?{changeStrategy:q}:{}}})}return{streamCount:t,streamWhy:r,elements:m,...x!==void 0?{pricingWhy:x}:{},...S!==void 0?{pricingWhyRs:S}:{}}}function rl(e,n){return e.elements[String(n)]??Zc()}function LN(e,n){const t=[];for(const a of rl(e,n))t.includes(a.category)||t.push(a.category);return t}function Uo(e,n){return rl(e,n).map((t,a)=>Ur[Math.min(a,Ur.length-1)])}function $N(e,n){const t=Math.min(Ua,Math.max(wi,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(l=>l.category)),i=Ur.find(l=>!r.has(l))??"mainProduct";a.push({category:i})}return a}function qN(e,n,t){const a=rl(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Uo(n,e);if(r.length===0)return!1;for(const i of DN){const l=`product.stream.${String(e)}.${i}`;if(t[l]===void 0)return!1}for(const i of r)for(const l of MN){const c=`product.stream.${String(e)}.element.${i}.${l}`;if(t[c]===void 0)return!1}return!0}function cx(e){const[n,t]=H.useState(()=>Qf(void 0)),[a,r]=H.useState(!0),[i,l]=H.useState(null);H.useEffect(()=>{let f=!0;return r(!0),Gc().then(()=>uc(e)).then(m=>{f&&(t(Qf(m==null?void 0:m.bundling)),r(!1),l(null))}).catch(m=>{f&&(r(!1),l(m instanceof Error?m.message:String(m)))}),()=>{f=!1}},[e]);const c=H.useCallback(f=>{const m=Qf(f);t(m),L0(e,{bundling:m}).then(()=>l(null)).catch(g=>l(g instanceof Error?g.message:String(g)))},[e]);return{bundling:n,loading:a,error:i,update:c}}function Mi({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return s.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Iy=e=>{let n;const t=new Set,a=(m,g)=>{const x=typeof m=="function"?m(n):m;if(!Object.is(x,n)){const v=n;n=g??(typeof x!="object"||x===null)?x:Object.assign({},n,x),t.forEach(S=>S(n,v))}},r=()=>n,c={setState:a,getState:r,getInitialState:()=>f,subscribe:m=>(t.add(m),()=>t.delete(m))},f=n=e(a,r,c);return c},YN=e=>e?Iy(e):Iy;function PN(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function fc(e){return PN(e.values,e.saved)}function IN(e){const n=[["online",["onlineOwn","onlineThird"]],["store",["storeOwn","storeThird"]]];for(const t of[1,2,3])for(const[a,[r,i]]of n){const l=`gtm.stream.${t}.channelMix.${a}`,c=`gtm.stream.${t}.channelMix.${r}`,f=`gtm.stream.${t}.channelMix.${i}`;e[l]===!0&&!(c in e)&&!(f in e)&&(e[c]=!0,e[f]=!0)}}function KN(e){return YN()((t,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},l=()=>{i(),r=setTimeout(()=>{r=null;const c=a();!c.loading&&fc(c)&&c.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(c,f){const m={...a().values,[c]:f};t({values:m}),l()},reset(c){const{values:f,saved:m}=a();if(!(c in f))return;const g={...f};c in m?g[c]=m[c]:delete g[c],t({values:g})},async load(){try{await Gc();const c=await ge.plans.get(e),f={...(c==null?void 0:c.values)??{}};IN(f);const m={...f,...a().values};t({values:m,saved:f,loading:!1,error:null,lastSavedAt:(c==null?void 0:c.updatedAt)??null})}catch(c){t({loading:!1,error:c instanceof Error?c.message:String(c)})}},async save(){const{planId:c,loading:f}=a();if(!f){i();try{let m=0;for(;fc(a())&&m<50;){const g=a().values;await XE(c,g),t({saved:{...g},error:null,lastSavedAt:new Date().toISOString()}),m+=1}}catch(m){throw t({error:m instanceof Error?m.message:String(m)}),m}}},flushPending(){i();const c=a();!c.loading&&fc(c)&&c.save().catch(()=>{})}}})}function GN(e){const n=H.useMemo(()=>KN(e),[e]);H.useEffect(()=>{n.getState().load()},[n]);const t=H.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,flushPending:n.getState().flushPending,dirty:fc(t),loading:t.loading,error:t.error,lastSavedAt:t.lastSavedAt}}function VN({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:l,maxLabel:c,disabled:f=!1}){return s.jsxs("div",{className:"slider-row",children:[s.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:f,onChange:m=>i(Number(m.currentTarget.value)),"aria-valuetext":String(r)}),s.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[l,s.jsx("span",{className:"slider-bounds-sep",children:" → "}),c]})]})}function QN(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return ZN(a/100);default:return 1}}function ZN(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Br(e){e.currentTarget.select()}const XN=[1,3,6,12,24];function dx(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function FN(e,n){return dx(e)?`${n}-input-term1`:`${n}-input`}function go({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,noSlider:l=!1,dense:c=!1}){const f=H.useId(),m=FN(e,f),g=`${f}-hint`,x=`${f}-error`,v=a.filter(j=>j.level==="error"),S=a.filter(j=>j.level==="warning"),[w,C]=e.validRange??[void 0,void 0],M=w!==void 0&&C!==void 0&&typeof n=="number";return s.jsxs("div",{"data-driver-id":e.id,className:["field",c?"field-dense":"",v.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("div",{className:"field-head",children:s.jsx("label",{className:"field-label",htmlFor:m,children:i??p(e.label,t)})}),s.jsx("p",{className:"field-question",children:p(e.question,t)}),s.jsx(WN,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[w!==void 0?g:"",v.length>0?x:""].filter(Boolean).join(" ")}),M&&!l&&s.jsx(VN,{id:`${f}-slider`,min:w,max:C,step:QN(e.unit,w,C),value:typeof n=="number"?n:w,onChange:r,minLabel:gr(w,e,t),maxLabel:gr(C,e,t)}),w!==void 0&&C!==void 0&&s.jsxs("p",{id:g,className:"hint",children:[p(b.form.range,t),": ",gr(w,e,t)," –"," ",gr(C,e,t)]}),s.jsxs("div",{id:x,className:"field-messages",role:"status","aria-live":"polite",children:[v.map(j=>s.jsx("p",{className:"msg-error",children:p(j.message,t)},j.ruleId)),S.map(j=>s.jsx("p",{className:"msg-warning",children:p(j.message,t)},j.ruleId))]})]})}function WN({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:l}){var c,f,m,g;if(dx(e))return s.jsx(JN,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:l});switch(e.unit){case"enum":return s.jsx("select",{id:n,value:String(a),"aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.value),children:(e.enumValues??[]).map(x=>s.jsx("option",{value:x,children:x},x))});case"boolean":return s.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.checked)});case"text":return s.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.value)});default:{if(e.unit==="percent"){const x=typeof a=="number"?a:Number.NaN,v=Number.isFinite(x)?String(Math.round(x*1e8)/1e6):"",S=w=>w===void 0?void 0:Math.round(w*1e8)/1e6;return s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Br,value:v,min:S((c=e.validRange)==null?void 0:c[0]),max:S((f=e.validRange)==null?void 0:f[1]),step:1,"aria-describedby":l||void 0,onChange:w=>{const C=w.currentTarget.valueAsNumber;i(Number.isNaN(C)?C:C/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return s.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Br,value:typeof a=="number"?a:"",min:(m=e.validRange)==null?void 0:m[0],max:(g=e.validRange)==null?void 0:g[1],step:e.unit==="ratio"?.01:1,"aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.valueAsNumber)})}}}function JN({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:l}){const[c,f]=e.validRange??[1,60],m=typeof a=="number"?a:Number(a),g=Number.isFinite(m)?m:c,x=XN.filter(E=>E>=c&&E<=f),v=x.includes(g),S=`${t}-term`,w=`${t}-term-other`,[C,M]=H.useState(!1),j=C||!v;return s.jsxs("div",{className:"term-control",children:[s.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":p(e.label,r),children:x.map((E,R)=>s.jsxs("label",{className:"term-choice",htmlFor:R===0?n:`${t}-term${E}`,children:[s.jsx("input",{id:R===0?n:`${t}-term${E}`,type:"radio",name:S,value:E,checked:!j&&g===E,onChange:()=>{M(!1),i(E)}}),s.jsx("span",{className:"term-choice-text",children:E})]},E))}),s.jsxs("div",{className:"term-escape",children:[s.jsxs("label",{className:"term-escape-label",htmlFor:w,children:[s.jsx("input",{id:w,type:"radio",name:S,checked:j,onChange:()=>M(!0)}),s.jsx("span",{children:p(b.form.other,r)})]}),s.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:Br,min:c,max:f,step:1,value:j?g:"",disabled:!j,"aria-label":`${p(b.form.other,r)} — ${p(b.form.range,r)} ${c}–${f}`,"aria-describedby":l||void 0,onChange:E=>i(E.currentTarget.valueAsNumber)}),s.jsx("span",{className:"hint","aria-hidden":"true",children:p(b.form.monthsSuffix,r)})]})]})}function gr(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function El(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const l=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(s.jsx("code",{className:"md-code",children:r.slice(1,-1)},l));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(s.jsx("strong",{children:r.slice(2,-2)},l));return}r!==""&&t.push(r)}),t}function Ky(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function eC(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function nC({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const l=/^(#{1,6})\s+(.*)$/.exec(i);if(l!==null){const m=Math.min(l[1].length+1,6),g=`h-${String(a)}`,x=El(l[2],g);t.push(m===2?s.jsx("h3",{children:x},g):m===3?s.jsx("h4",{children:x},g):s.jsx("h5",{children:x},g)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&eC(n[a+1].trim())){const m=Ky(i);a+=2;const g=[];for(;a<n.length&&n[a].trim().startsWith("|");)g.push(Ky(n[a].trim())),a+=1;const x=`t-${String(a)}`;t.push(s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsx("tr",{children:m.map((v,S)=>s.jsx("th",{scope:"col",children:El(v,`${x}-h${String(S)}`)},`${x}-h${String(S)}`))})}),s.jsx("tbody",{children:g.map((v,S)=>s.jsx("tr",{children:v.map((w,C)=>s.jsx("td",{children:El(w,`${x}-r${String(S)}c${String(C)}`)},`${x}-r${String(S)}c${String(C)}`))},`${x}-r${String(S)}`))})]})},x));continue}if(/^[-*]\s+/.test(i)){const m=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)m.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const g=`l-${String(a)}`;t.push(s.jsx("ul",{children:m.map((x,v)=>s.jsx("li",{children:El(x,`${g}-${String(v)}`)},`${g}-${String(v)}`))},g));continue}const c=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)c.push(n[a].trim()),a+=1;const f=`p-${String(a)}`;t.push(s.jsx("p",{children:El(c.join(" "),f)},f))}return s.jsx("div",{className:"prose",children:t})}function fx({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=H.useState(!1),[l,c]=H.useState({}),[f,m]=H.useState({});return H.useEffect(()=>{if(!r){c({}),m({});return}let g=!1;return(async()=>{const x={},v={};for(const S of e){const w=await Z2(S.id);w!==void 0&&(x[S.id]=w);const C=await dt(S.id);C!==void 0&&(v[S.id]=C)}g||(c(x),m(v))})(),()=>{g=!0}},[r,e.map(g=>g.id).join("|")]),H.useEffect(()=>{if(!r)return;const g=x=>{x.key==="Escape"&&i(!1)};return document.addEventListener("keydown",g),()=>document.removeEventListener("keydown",g)},[r]),e.length===0?null:s.jsxs("span",{className:"lesson-balloon",children:[s.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(g=>!g),children:p(b.teaching.button,t)}),r&&s.jsxs("div",{role:"dialog","aria-label":p(b.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[s.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":p(b.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:p(b.teaching.closeGlyph,t)}),e.map(g=>{const x=n[g.id]??"todo";return s.jsxs("section",{"data-lesson-id":g.id,children:[s.jsx("h3",{children:p(g.title,t)}),s.jsxs("p",{className:"hint",children:[g.runtimeMinutes," ",p(b.unit.runtime,t)," ·"," ",p(b.unit.outcome,t)]}),s.jsx("p",{children:p(g.learningOutcome,t)}),s.jsx(nC,{source:l[g.id]??g.body}),s.jsxs("div",{className:"mark-row",children:[s.jsx(Ri,{onClick:()=>a(g.id,"read"),children:p(b.unit.markRead,t)}),s.jsx(Ri,{onClick:()=>a(g.id,"done"),children:p(b.unit.markDone,t)}),(x==="read"||x==="done")&&s.jsx("span",{className:"hint",children:p(x==="done"?b.unit.done:b.unit.read,t)})]})]},g.id)}),s.jsx("div",{className:"mark-row",children:(()=>{const g=e.map(x=>f[x.id]).find(x=>x!==void 0);return s.jsx("button",{type:"button","data-video-slot":!0,disabled:g===void 0,onClick:()=>{g!==void 0&&zd(g)},children:p(b.teaching.videoSlot,t)})})()})]})]})}function Hr(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function Tm(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function tC(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=Hr(r.id),l=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;l!==a&&(t.length>0&&n.push(t),t=[],a=l),t.push(r)}return t.length>0&&n.push(t),n}function aC(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function hx(e,n){if(e.length===0)return"";const t=e.map(f=>p(f.label,n));let a=t.reduce((f,m)=>aC(f,m),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const l=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));l>0&&(a=a.slice(0,l));const c=a.lastIndexOf(" ");return c>0&&(a=a.slice(0,c)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function rC({values:e,width:n=96,height:t=28}){const a=e.filter(S=>typeof S=="number"&&Number.isFinite(S));if(a.length===0)return null;const r=Math.min(0,...a),l=Math.max(0,...a)-r||1,c=2,f=t-3,m=f-c,g=f-(0-r)/l*m,x=n/e.length,v=x*.6;return s.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:e.map((S,w)=>{if(typeof S!="number"||!Number.isFinite(S))return null;const C=f-(S-r)/l*m,M=Math.min(C,g),j=Math.abs(g-C);return s.jsx("rect",{x:Number((w*x+(x-v)/2).toFixed(1)),y:Number(M.toFixed(1)),width:Number(v.toFixed(1)),height:Number(j.toFixed(1)),fill:"currentColor"},w)})})}function P0({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:l,teaching:c}){const f=l??hx(e.drivers,a),m=tC(e),g=e.drivers[0].question,x=e.drivers.map(S=>{const w=t==null?void 0:t[S.id];return typeof w=="number"&&Number.isFinite(w)?w:void 0}),v=(c==null?void 0:c.lessonsFor(e.drivers.map(S=>S.id)))??[];return s.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[s.jsxs("div",{className:"field-head",children:[s.jsx("span",{className:"field-label",children:f}),v.length>0&&c!==void 0&&s.jsx(fx,{lessons:v,progress:c.progress,lang:a,onMark:c.onMark})]}),s.jsx("p",{className:"field-question",children:p(g,a)}),s.jsx(rC,{values:x}),s.jsx("div",{className:"series-cells",children:m.map((S,w)=>{const C=S[0],M=Hr(C.id),j=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return s.jsxs("div",{className:"series-group",children:[s.jsx("span",{className:"series-year",children:p(b.summary.yearN,a).replace("{n}",String(j))}),s.jsx("div",{className:"series-cells-row",children:S.map(E=>s.jsx(sC,{driver:E,value:n[E.id]??iC(E),lang:a,violations:r.filter(R=>R.driverId===E.id),onChange:R=>i(E.id,R)},E.id))})]},`group-${String(w)}`)})})]})}function iC(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function sC({driver:e,value:n,lang:t,violations:a,onChange:r}){const l=`${H.useId()}-error`,[c,f]=e.validRange??[void 0,void 0],m=a.filter(w=>w.level==="error"),g=a.filter(w=>w.level==="warning"),x=Hr(e.id),v=(x==null?void 0:x.kind)==="quarter"?p(b.form.quarterCol,t).replace("{n}",String(x.n)):void 0,S=c!==void 0&&f!==void 0?`${p(b.form.range,t)}: ${gr(c,e,t)} – ${gr(f,e,t)}`:void 0;return s.jsxs("div",{"data-driver-id":e.id,className:["series-cell",m.length>0?"field-error":""].filter(Boolean).join(" "),children:[v!==void 0&&s.jsx("span",{className:"series-sub","aria-hidden":"true",children:v}),e.unit==="percent"?s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:typeof n=="number"?String(Math.round(n*1e8)/1e6):"","aria-label":p(e.label,t),"aria-describedby":m.length>0||g.length>0?l:void 0,title:S,min:c===void 0?void 0:Math.round(c*1e8)/1e6,max:f===void 0?void 0:Math.round(f*1e8)/1e6,step:1,onChange:w=>{const C=w.currentTarget.valueAsNumber;r(Number.isNaN(C)?C:C/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:typeof n=="number"?n:"","aria-label":p(e.label,t),"aria-describedby":m.length>0||g.length>0?l:void 0,title:S,min:c,max:f,step:e.unit==="ratio"?.01:1,onChange:w=>r(w.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[m.map(w=>s.jsx("p",{className:"msg-error",children:p(w.message,t)},w.ruleId)),g.map(w=>s.jsx("p",{className:"msg-warning",children:p(w.message,t)},w.ruleId))]})]})}function fi({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:l,teaching:c,dense:f=!1}){return e.length===0?null:s.jsx(s.Fragment,{children:e.map(m=>m.kind==="series"?s.jsx(P0,{series:m.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:l==null?void 0:l(m.series.drivers[0].id),teaching:c},m.series.base):s.jsxs("div",{className:"field-row",children:[s.jsx(go,{driver:m.driver,value:n[m.driver.id]??lC(m.driver),lang:a,violations:r.filter(g=>g.driverId===m.driver.id),onChange:g=>i(m.driver.id,g),displayLabel:l==null?void 0:l(m.driver.id),dense:f}),!f&&c!==void 0&&(()=>{const g=c.lessonsFor([m.driver.id]);return g.length>0?s.jsx(fx,{lessons:g,progress:c.progress,lang:a,onMark:c.onMark}):null})()]},m.driver.id))})}function lC(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function bo(e,n){const t=new Map;for(const i of n){const l=Tm(i.id),c=t.get(l);c!==void 0?c.push(i):t.set(l,[i])}const a=[],r=new Set;for(const i of e){const l=Tm(i.id);if(r.has(l))continue;const c=t.get(l);c!==void 0&&c.length>=2&&Hr(i.id)!==void 0?(r.add(l),a.push({kind:"series",series:{base:l,drivers:[...c].sort((f,m)=>{const g=x=>{const v=Hr(x);return v===void 0?0:v.kind==="quarter"?v.n:1e3+v.n};return g(f.id)-g(m.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function oC(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function Gy({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const l="advanced-heading",c=e.map(f=>({kind:"single",driver:f}));return s.jsxs("details",{className:"advanced",children:[s.jsxs("summary",{id:l,className:"advanced-summary",children:[p(b.form.advanced,t),s.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),s.jsx("p",{className:"hint",children:p(b.form.advancedHint,t)}),s.jsx(fi,{rows:c,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function jl(e){return`product.stream.${e}.name`}const Vy=[{category:"mainProduct"}];function Zf(e,n){var t;return e.length<=wi?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function uC(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(p(b.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(p(b.revenue.validationWhy,n)),t}function Du({lang:e,title:n,hint:t,children:a}){const[r,i]=H.useState(!1);return s.jsxs("div",{className:"question",children:[s.jsxs("div",{className:"question-head",children:[s.jsx("p",{className:"question-title",children:n}),s.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(l=>!l),children:p(b.teaching.button,e)})]}),s.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&s.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[s.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":p(b.teaching.close,e),onClick:()=>i(!1),children:p(b.teaching.closeGlyph,e)}),s.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:p(b.teaching.videoSlot,e)}),s.jsx("p",{className:"hint",children:p(b.revenue.tutorialPlaceholder,e)})]}),a]})}function cC({planId:e,lang:n,values:t,onChange:a,bundlingState:r,unfilledStreams:i}){const l=cx(e),{bundling:c,loading:f,update:m}=r??l,[g,x]=H.useState(1),[v,S]=H.useState(0),[w,C]=H.useState(null),[M,j]=H.useState({}),E=c.streamCount,R=Array.from({length:E},(W,de)=>de+1),O=Math.min(g,E),q=rl(c,O),G=Math.min(v,q.length-1),F=q[G],ee=W=>{m({...c,streamWhy:{...c.streamWhy,[String(O)]:W}})},me=W=>{m({...c,elements:{...c.elements,[String(O)]:W}})},ce=(W,de)=>{me(q.map((K,re)=>re===W?{...K,...de}:K))},Ze=()=>{if(E>=Ua)return;C(null);const W=E+1,de=String(W);m({...c,streamCount:W,streamWhy:{...c.streamWhy,[de]:""},elements:{...c.elements,[de]:Vy.map(re=>({...re}))}});const K=jl(W);j(re=>({...re,[K]:""})),a(K,""),x(W),S(0)},sn=W=>{if(E<=wi)return;const de=E-1,K=String(W);m({...c,streamCount:de,streamWhy:{...c.streamWhy,[K]:""},elements:{...c.elements,[K]:Vy.map(be=>({...be}))}});const re=jl(W);j(be=>({...be,[re]:""})),a(re,""),x(be=>Math.min(be,de)),S(0),C(null)},vn=()=>{q.length>=Ua||(C(null),me($N(q,q.length+1)),S(q.length))},en=W=>{Zf(q,W)||(me(q.filter((de,K)=>K!==W)),S(de=>Math.max(0,Math.min(de,q.length-2))),C(null))},Re=uC(q,n),te=W=>{const de=jl(W);if(de in M)return M[de]??"";const K=t[de];return typeof K=="string"?K:""},he=te(O).trim();return s.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":ha,"data-ready":f?"false":"true",children:[s.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:s.jsx(Du,{lang:n,title:p(b.revenue.createTitle,n),hint:p(b.revenue.createHint,n),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:E>=Ua,onClick:Ze,children:p(b.revenue.addRS,n)}),s.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:R.map(W=>{const de=p(b.bundling.streamTab,n).replace("{n}",String(W)),K=te(W).trim(),re=(w==null?void 0:w.kind)==="stream"&&w.slot===W;return s.jsxs("span",{className:"rs-tab-wrap",children:[s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":W,"aria-selected":W===O,onClick:()=>{x(W),S(0),C(null)},children:[(i==null?void 0:i[W])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),K.length>0?K:de]}),s.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":W,"aria-label":p(b.revenue.deleteRS,n),title:p(b.revenue.deleteRS,n),disabled:E<=wi,onClick:()=>{E>wi&&C({kind:"stream",slot:W})},children:"×"}),re&&s.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":W,children:[s.jsx("span",{className:"rs-bubble-msg",children:p(b.revenue.deleteRS,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>sn(W),children:p(b.revenue.confirmDelete,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>C(null),children:p(b.version.cancel,n)})]})]},W)})})]})})}),s.jsxs("fieldset",{className:"bundling-stream","data-stream-section":O,children:[s.jsx("legend",{children:he.length>0?he:p(b.bundling.streamTab,n).replace("{n}",String(O))}),s.jsx("div",{"data-stream-name-question":!0,children:s.jsx(Du,{lang:n,title:p(b.bundling.streamName,n),hint:p(b.revenue.nameHint,n),children:s.jsx("input",{type:"text","data-driver-id":jl(O),"data-stream-field":"name",value:te(O),placeholder:p(b.bundling.streamNamePlaceholder,n),onChange:W=>{const de=jl(O);j(K=>({...K,[de]:W.target.value})),a(de,W.target.value)}})})}),s.jsx("div",{"data-stream-why-question":!0,children:s.jsx(Du,{lang:n,title:p(b.revenue.valueProp,n),hint:p(b.revenue.whyHint,n),children:s.jsx("textarea",{"data-stream-field":"why",value:c.streamWhy[String(O)]??"",placeholder:p(b.revenue.valuePropPlaceholder,n),onChange:W=>ee(W.target.value)})})}),s.jsx("div",{"data-component-question":!0,children:s.jsx(Du,{lang:n,title:p(b.revenue.componentHeading,n),hint:p(b.revenue.componentHint,n),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:q.length>=Ua,onClick:vn,children:p(b.revenue.addComponent,n)}),s.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:q.map((W,de)=>s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${O}.${de+1}`,"aria-selected":de===G,onClick:()=>{S(de),C(null)},children:[s.jsx("span",{className:"cat-dot","data-cat-dot":W.category,"aria-hidden":"true"}),p(b.revenue.componentTab,n).replace("{i}",String(de+1))]},de))})]})})}),F!==void 0&&s.jsxs("div",{className:"bundling-entry","data-component-entry":`${O}.${G+1}`,children:[s.jsxs("div",{className:"bundling-entry-head",children:[s.jsx("span",{className:"bundling-entry-no",children:G+1}),s.jsx("select",{"data-component-category":!0,value:F.category,onChange:W=>ce(G,{category:W.target.value}),children:Ur.map(W=>s.jsx("option",{value:W,children:p(b.bundling.elements[W],n)},W))}),s.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":p(b.revenue.deleteComponent,n),title:p(b.revenue.deleteComponent,n),disabled:Zf(q,G),onClick:()=>{Zf(q,G)||C({kind:"component",slot:G})},children:"×"}),(w==null?void 0:w.kind)==="component"&&w.slot===G&&s.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[s.jsx("span",{className:"rs-bubble-msg",children:p(b.revenue.deleteComponent,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>en(G),children:p(b.revenue.confirmDelete,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>C(null),children:p(b.version.cancel,n)})]})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:p(b.revenue.entryName,n)}),s.jsx("input",{type:"text","data-component-name":!0,value:F.name??"",placeholder:p(b.bundling.elementNamePlaceholder,n),onChange:W=>ce(G,{name:W.target.value})})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:p(b.revenue.entryWhy,n)}),s.jsx("textarea",{"data-component-why":!0,value:F.why??"",placeholder:p(b.revenue.entryWhyPlaceholder,n),onChange:W=>ce(G,{why:W.target.value})})]})]}),s.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:Re.map(W=>s.jsx("p",{className:"validation",children:W},W))})]})]})}const ti="product.capex.method",dC="product.capex.pctOfRevenue",fC="product.capex.floor",hC="product.capex.manual";function mC({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const w of e)w.kind==="single"?l.set(w.driver.id,w.driver):w.series.base===hC&&(c=w.series);const f=l.get(ti),m=l.get(dC),g=l.get(fC),x=String(n[ti]??"N")!=="Y",v=r.filter(w=>w.driverId===ti&&w.level==="error"),S=r.filter(w=>w.driverId===ti&&w.level==="warning");return s.jsxs("div",{"data-capex-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":ti,"data-capex-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:p(f.label,a)})}),s.jsx("p",{className:"field-question",children:p(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":p(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:x,onChange:()=>i(ti,"N")}),s.jsx("span",{children:p(b.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!x,onChange:()=>i(ti,"Y")}),s.jsx("span",{children:p(b.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[v.map(w=>s.jsx("p",{className:"msg-error",children:p(w.message,a)},w.ruleId)),S.map(w=>s.jsx("p",{className:"msg-warning",children:p(w.message,a)},w.ruleId))]})]}),x?s.jsxs(s.Fragment,{children:[m!==void 0&&s.jsx(go,{driver:m,value:n[m.id]??m.default,lang:a,violations:r.filter(w=>w.driverId===m.id),onChange:w=>i(m.id,w),noSlider:!0}),g!==void 0&&s.jsx(go,{driver:g,value:n[g.id]??g.default,lang:a,violations:r.filter(w=>w.driverId===g.id),onChange:w=>i(g.id,w),noSlider:!0})]}):c!==void 0&&s.jsx(P0,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:p(b.capex.budgetHeading,a)})]})}function pC(e){return`product.stream.${e}.name`}function vC(e,n,t){const a=n[pC(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:p(b.bundling.streamTab,t).replace("{n}",String(e))}function yC(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:p(b.bundling.elements[e.category],n)}function gC({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return s.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":p(b.tree.ariaLabel,t),children:[s.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:p(b.tree.root,t)}),s.jsx("div",{className:"revenue-tree-card",children:s.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const l=(e==null?void 0:e.elements[String(i)])??[];return s.jsxs("li",{"data-tree-stream":i,children:[s.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:vC(i,n,t)}),s.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:l.map((c,f)=>s.jsx("li",{"data-tree-element":c.category,children:s.jsx("span",{className:"revenue-tree-node",children:yC(c,t)})},`${c.category}-${f}`))})]},i)})})}),s.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Ur.map(i=>s.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[s.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),p(b.bundling.elements[i],t)]},i))})]})}function mx({streams:e,active:n,names:t,lang:a,onSelect:r,unfilled:i}){return s.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":p(b.bundling.streamTablistAria,a),children:e.map(l=>{var c;return s.jsxs("button",{type:"button",role:"tab","data-stream-tab":l.index,"aria-selected":l.index===n,disabled:l.locked===!0,title:l.locked===!0?p(b.bundling.streamLocked,a):void 0,onClick:()=>r(l.index),style:{opacity:l.locked===!0?.55:1},children:[(i==null?void 0:i[l.index])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((c=t==null?void 0:t[l.index])==null?void 0:c.trim())||p(b.bundling.streamTab,a).replace("{n}",String(l.index))]},l.index)})})}const Qy=[1,2,3,4,5];function Zy(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function bC(e,n){const t=Hr(e.id),a=Hr(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function xC(e){var a;const n=new Map;for(const r of e){if(((a=Hr(r.id))==null?void 0:a.kind)!=="year")continue;const i=Tm(r.id),l=n.get(i);l!==void 0?l.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(bC)});return t}function SC(e,n=Mo){const t=Qy.map(()=>{});for(const a of xC(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Zy(e[r]);if(i===void 0)continue;let l=1;return Qy.map(c=>{if(c>=2){const f=Zy(e[`${a.base}.${String(c)}`]);f!==void 0&&(l*=1+f)}return i*l})}return t}const Xy={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Xi=300,ai=150,pt={left:42,right:12,top:10,bottom:36},Fy=[1,2,3,4,5];function Yr(e){const n=e>0?e:1;return[0,.25,.5,.75,1].map(t=>t*n)}const wC=e=>`${Math.round(e*100)}%`;function px(e,n,t){return e.map((a,r)=>a===void 0?null:`${n(r).toFixed(1)},${t(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function TC({kind:e,lines:n,lang:t,yTitle:a,yTick:r}){const i=n.filter(w=>w.points.some(C=>C!==void 0)),l=Math.max(...i.flatMap(w=>w.points.filter(C=>C!==void 0)),0),c=l>0?l:1,f=r??(w=>String(Math.round(w))),m=Xi-pt.left-pt.right,g=ai-pt.top-pt.bottom,x=pt.top+g,v=w=>pt.left+w*m/(Fy.length-1),S=w=>x-w/c*g;return s.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":p(b.bundling.chartAria,t),children:i.length===0?s.jsx("p",{className:"hint","data-chart-empty":!0,children:p(b.bundling.chartEmpty,t)}):s.jsxs(s.Fragment,{children:[s.jsxs("svg",{viewBox:`0 0 ${Xi} ${ai}`,width:Xi,height:ai,role:"img",children:[Yr(l).map((w,C)=>s.jsxs("g",{children:[s.jsx("line",{x1:pt.left,x2:Xi-pt.right,y1:S(w),y2:S(w),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:pt.left-6,y:S(w)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:f(w)})]},C)),s.jsx("line",{x1:pt.left,x2:Xi-pt.right,y1:x,y2:x,stroke:"#d1d5db",strokeWidth:1}),i.map(w=>s.jsx("polyline",{"data-chart-line":w.elementKey,...e==="grossMargin"?{"data-gm-line":w.elementKey}:{},fill:"none",stroke:Xy[w.elementKey]??"#64748b",strokeWidth:2,points:px(w.points,v,S)},w.elementKey)),Fy.map((w,C)=>s.jsx("text",{x:v(C),y:ai-pt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${w}`},w)),s.jsx("text",{x:Xi/2,y:ai-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:p(b.pricing.axisYear,t)}),a!==void 0&&s.jsx("text",{transform:`rotate(-90 ${pt.left-32} ${ai/2})`,x:pt.left-32,y:ai/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),s.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(w=>s.jsxs("li",{"data-legend-item":w.elementKey,children:[s.jsx("span",{className:"chart-swatch","data-gm-swatch":w.elementKey,...w.elementKey.startsWith("stream-")?{}:{style:{background:Xy[w.elementKey]??"#64748b"}},"aria-hidden":"true"}),w.label]},w.elementKey))})]})})}const zC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],EC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],jC=["resellerDiscount","onlineCommission","storeCommission"],NC=["contractTerm"],CC=["price","margin","channel","model"],_C={price:b.pricing.groupPrice,margin:b.pricing.groupMargin,channel:b.pricing.groupChannel,model:b.pricing.groupModel};function OC({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:l,onSelectStream:c,sessionDrivers:f,unfilledStreams:m}){var ae,En,Et;const g=i.bundling,x=t??{},v=H.useMemo(()=>{const pe=[];for(let ye=1;ye<=Ua;ye+=1){const ke=ye;pe.push({index:ke,complete:qN(ke,g,x),locked:ke>g.streamCount})}return pe},[g,x]),S=Math.min(l,g.streamCount),w=H.useMemo(()=>{const pe={};for(let ye=1;ye<=Ua;ye+=1){const ke=n[`product.stream.${String(ye)}.name`];typeof ke=="string"&&ke.trim().length>0&&(pe[ye]=ke)}return pe},[n]),C=rl(g,S),M=Uo(g,S),[j,E]=H.useState(0),R=Math.min(j,Math.max(0,C.length-1)),O=M[R]??"mainProduct",[q,G]=H.useState("price"),F=H.useMemo(()=>new Map(f.map(pe=>[pe.id,pe])),[f]),ee=`product.stream.${String(S)}.element.${O}.`,me=`product.stream.${String(S)}.`,ce=pe=>{var ye;return((ye=pe.name)==null?void 0:ye.trim())||p(b.bundling.elements[pe.category],e)},Ze=pe=>{const ye=n[`product.stream.${String(pe)}.name`];return typeof ye=="string"&&ye.trim().length>0?ye.trim():p(b.bundling.streamTab,e).replace("{n}",String(pe))},sn=pe=>{const ye=M.indexOf(pe),ke=ye>=0?C[ye]:void 0;return ke!==void 0?ce(ke):p(b.bundling.elements[pe],e)},vn=pe=>{if(pe===`${me}renewalRate`)return Ze(S);const ye=".element.",ke=pe.indexOf(ye);if(ke<0)return;const ne=pe.slice(ke+ye.length),De=ne.slice(0,ne.indexOf("."));if(De!=="")return`${Ze(S)}-${sn(De)}`},en=pe=>bo(pe.map(ye=>F.get(`${ee}${ye}`)).filter(ye=>ye!==void 0),f),Re=en(zC),te=en(EC),he=en(jC),W=M[0]??"mainProduct",de=`product.stream.${String(S)}.element.${W}.`,K=bo([`${de}${NC[0]}`,`${me}${ox[0]}`].map(pe=>F.get(pe)).filter(pe=>pe!==void 0),f),re=(pe,ye)=>{if(r(pe,ye),pe===`${de}contractTerm`)for(const ke of M)ke!==W&&r(`product.stream.${String(S)}.element.${ke}.contractTerm`,ye)},be=((En=(ae=g.pricingWhy)==null?void 0:ae[String(S)])==null?void 0:En[O])??{},Ie=(pe,ye)=>{const ke=String(S),ne=g.pricingWhy??{},De=ne[ke]??{};i.update({...g,pricingWhy:{...ne,[ke]:{...De,[O]:{...De[O],[pe]:ye}}}})},qe=(pe,ye)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:p(ye,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":`${String(S)}.${O}`,value:be[pe]??"",onChange:ke=>Ie(pe,ke.currentTarget.value)})]}),nn=((Et=g.pricingWhyRs)==null?void 0:Et[String(S)])??{},Yn=(pe,ye)=>{const ke=String(S),ne=g.pricingWhyRs??{};i.update({...g,pricingWhyRs:{...ne,[ke]:{...ne[ke],[pe]:ye}}})},fn=(pe,ye)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:p(ye,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":String(S),value:nn[pe]??"",onChange:ke=>Yn(pe,ke.currentTarget.value)})]}),it={values:n,filled:x,lang:e,violations:a,labelFor:vn};return s.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:p(b.pricing.levelStreams,e)}),s.jsx(mx,{streams:v,active:S,names:w,lang:e,onSelect:c,unfilled:m}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:p(b.pricing.levelComponents,e)}),s.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":p(b.pricing.componentTablistAria,e),children:C.map((pe,ye)=>s.jsxs("button",{type:"button",role:"tab","data-component-tab":String(ye),"data-component-tab-category":pe.category,"aria-selected":ye===R,disabled:q==="model",title:q==="model"?p(b.pricing.sharedNote,e):void 0,onClick:()=>E(ye),children:[s.jsx("span",{className:"cat-dot","data-cat-dot":pe.category,"aria-hidden":"true"}),ce(pe)]},`${pe.category}-${String(ye)}`))}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:p(b.pricing.levelPricing,e)}),s.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":p(b.pricing.groupTablistAria,e),children:CC.map(pe=>s.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":pe,"aria-selected":pe===q,onClick:()=>G(pe),children:p(_C[pe],e)},pe))}),s.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":O,"data-pricing-group":q,role:"tabpanel",children:[q==="price"&&s.jsxs(s.Fragment,{children:[s.jsx(fi,{rows:Re,onChange:r,...it}),fn("priceWhy",b.pricing.whyPrice),fn("changeStrategy",b.pricing.whyChange)]}),q==="margin"&&s.jsxs(s.Fragment,{children:[s.jsx(fi,{rows:te,onChange:r,...it}),qe("marginWhy",b.pricing.whyMargin)]}),q==="channel"&&s.jsxs(s.Fragment,{children:[s.jsx(fi,{rows:he,onChange:r,...it}),qe("channelWhy",b.pricing.whyChannel)]}),q==="model"&&s.jsxs(s.Fragment,{children:[s.jsx(fi,{rows:K,onChange:re,...it}),s.jsx("p",{"data-shared-note":!0,className:"hint",children:p(b.pricing.sharedNote,e)}),qe("modelWhy",b.pricing.whyModel)]})]})]})}const hc=[1,2,3,4,5];function AC(e,n,t){const a=Uo(n,t);return hc.map(r=>{const i=[];for(const l of a){const c=e[`product.stream.${String(t)}.element.${l}.grossMargin.${String(r)}`];typeof c=="number"&&Number.isFinite(c)&&i.push(c)}return i.length>0?i.reduce((l,c)=>l+c,0)/i.length:void 0})}const Fi=340,ri=190,vt={left:44,right:12,top:12,bottom:40},RC=e=>Math.round(e).toLocaleString("en-US");function MC({series:e,lang:n}){const t=Math.max(...hc.flatMap((m,g)=>e.map(x=>x.points[g]??0)),0),a=t>0?t:1,r=Fi-vt.left-vt.right,i=ri-vt.top-vt.bottom,l=vt.top+i,c=m=>vt.left+m*r/(hc.length-1),f=m=>l-m/a*i;return s.jsxs("svg",{viewBox:`0 0 ${Fi} ${ri}`,width:Fi,height:ri,"data-price-lines-chart":!0,role:"img","aria-label":p(b.pricing.priceChartTitle,n),children:[Yr(t).map((m,g)=>s.jsxs("g",{children:[s.jsx("line",{x1:vt.left,x2:Fi-vt.right,y1:f(m),y2:f(m),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:vt.left-6,y:f(m)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:RC(m)})]},g)),s.jsx("line",{x1:vt.left,x2:Fi-vt.right,y1:l,y2:l,stroke:"#d1d5db",strokeWidth:1}),e.filter(m=>m.points.some(g=>g!==void 0)).map(m=>s.jsx("polyline",{"data-price-line":m.key,fill:"none",points:px(m.points,c,f)},m.key)),hc.map((m,g)=>s.jsx("text",{x:c(g),y:ri-vt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${m}`},m)),s.jsx("text",{x:Fi/2,y:ri-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:p(b.pricing.axisYear,n)}),s.jsx("text",{transform:`rotate(-90 ${vt.left-34} ${ri/2})`,x:vt.left-34,y:ri/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:p(b.pricing.axisPrice,n)})]})}function DC({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const l=t??{},c=Math.min(i,a.streamCount),f=C=>{const M=n[`product.stream.${String(C)}.name`];return typeof M=="string"&&M.trim().length>0?M.trim():p(b.bundling.streamTab,e).replace("{n}",String(C))},m=rl(a,c),g=Uo(a,c),x=C=>{var M;return((M=C.name)==null?void 0:M.trim())||p(b.bundling.elements[C.category],e)},v=g.map(C=>({key:C,points:SC(l,r.filter(M=>M.id.startsWith(`product.stream.${String(c)}.element.${C}.`)))})),S=v.some(C=>C.points.some(M=>M!==void 0)),w=[];for(let C=1;C<=a.streamCount;C+=1){const M=C;w.push({elementKey:`stream-${String(M)}`,label:f(M),points:AC(l,a,M)})}return s.jsxs("div",{className:"pricing-charts",children:[s.jsxs("section",{"data-price-chart-card":!0,children:[s.jsxs("h4",{children:[s.jsx("span",{"data-price-chart-stream":!0,children:f(c)})," ·"," ",p(b.pricing.priceChartTitle,e)]}),s.jsx(MC,{series:v,lang:e}),!S&&s.jsx("p",{className:"hint","data-chart-empty":!0,children:p(b.bundling.chartEmpty,e)}),s.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:m.map((C,M)=>s.jsxs("li",{"data-price-legend-item":String(M),"data-price-legend-category":C.category,children:[s.jsx("span",{className:"chart-swatch","data-legend-swatch":g[M],"aria-hidden":"true"}),x(C)]},`${C.category}-${String(M)}`))})]}),s.jsxs("section",{"data-gm-average-card":!0,children:[s.jsx("h4",{children:p(b.pricing.gmChartTitle,e)}),s.jsx(TC,{kind:"grossMargin",lines:w,lang:e,yTitle:p(b.pricing.axisGrossMargin,e),yTick:wC})]})]})}function kC(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of Uo(e,t))for(const r of RN)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of ox)n.push(`product.stream.${String(t)}.${a}`)}return n}const Nl=360,Wi=210,Nt={left:60,right:16,top:16,bottom:56};function UC({lang:e,series:n,labels:t,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const l=n.filter(j=>j!==void 0),c=Math.max(...l,0),f=c>0?c:1,m=j=>String(Math.round(j)),g=Nl-Nt.left-Nt.right,x=Wi-Nt.top-Nt.bottom,v=Nt.top+x,S=j=>v-j/f*x,w=g/n.length,C=w*.55,M=j=>Nt.left+j*w+(w-C)/2;return s.jsx("div",{className:"tir-chart","aria-label":p(b.bundling.chartAria,e),children:s.jsxs("svg",{viewBox:`0 0 ${Nl} ${Wi}`,role:"img",children:[Yr(f).map((j,E)=>s.jsxs("g",{children:[s.jsx("line",{x1:Nt.left,x2:Nl-Nt.right,y1:S(j),y2:S(j),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:Nt.left-8,y:S(j)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:m(j)})]},E)),s.jsx("line",{x1:Nt.left,x2:Nl-Nt.right,y1:v,y2:v,stroke:"#d1d5db",strokeWidth:1}),n.map((j,E)=>j===void 0?null:s.jsx("rect",{...a(E),x:M(E),y:S(j),width:C,height:Math.max(v-S(j),0),fill:"#4f46e5"},E)),n.map((j,E)=>s.jsx("text",{x:Nt.left+E*w+w/2,y:Wi-Nt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:t[E]},E)),r!==void 0&&s.jsx("text",{x:Nl/2,y:Wi-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&s.jsx("text",{x:16,y:Wi/2,transform:`rotate(-90 16 ${Wi/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function BC({lang:e,values:n,filled:t,projection:a}){var x,v;const r=String(n["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(S=>{const w=t==null?void 0:t[`product.capex.manual.${String(S)}`];return typeof w=="number"&&Number.isFinite(w)?w:void 0}),l=(((x=a==null?void 0:a.result)==null?void 0:x.annual.revenue)??[]).some(S=>S>0),c=((v=a==null?void 0:a.result)==null?void 0:v.annual.capex.slice(0,5))??[],f=(a==null?void 0:a.result)!=null&&l&&c.length>0,m=r?i:c,g=m.some(S=>S!==void 0);return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:p(b.tir.capexChartTitle,e)}),!r&&!f?s.jsx("p",{className:"hint","data-chart-pending":!0,children:p(b.tir.capexPending,e)}):g?s.jsx(UC,{lang:e,series:m,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:S=>({"data-capex-bar":String(S+1)}),axisTitle:p(b.pricing.axisYear,e),yAxisTitle:p(b.tir.capexYAxis,e)}):s.jsx("p",{className:"hint","data-chart-empty":!0,children:p(b.bundling.chartEmpty,e)})]})}const Xc=60,Wy=12;function I0(e){if(!Number.isInteger(e)||e<1||e>5)throw new RangeError(`monthRangeOfYear: year must be 1..5, got ${e}`);return[(e-1)*Wy+1,e*Wy]}function Wn(){return new Array(Xc).fill(0)}function HC(e){if(!Array.isArray(e)||e.length!==4)throw new TypeError("expandQuarterly: expected exactly 4 quarterly values (Q1..Q4)");const n=Wn();let t=0;for(let a=1;a<=Xc;a++)a<=12&&(a-1)%3===0&&(t=e[(a-1)/3]),n[a-1]=t;return n}function K0(e,n=[]){if(n.length>4)throw new RangeError(`expandPeriods: annual covers Y2..Y5, got ${n.length} values`);const t=HC(e);for(let a=2;a<=5;a++){const r=a-2<n.length?n[a-2]:0,[i,l]=I0(a);for(let c=i;c<=l;c++)t[c-1]=r}return t}function S4(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[a,r]=I0(t);let i=0;for(let l=a;l<=r;l++)i+=e[l-1];n[`y${t}`]=i}return n}function w4(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[,a]=I0(t);n[`y${t}`]=e[a-1]}return n}const Di=[1,2,3],zm=["mainProduct","service","thirdParty"],G0=["renewal","direct","online","store","channel"],Ed=["direct","ownSite","3rdSite","ownStore","3rdStore","reseller"],LC={direct:"direct",ownSite:"online","3rdSite":"online",ownStore:"store","3rdStore":"store",reseller:"channel"};function Ke(e,n){const t=e[n];if(t==null||t==="")return 0;if(typeof t=="number"){if(!Number.isFinite(t))throw new TypeError(`driver "${n}": expected a finite number, got ${t}`);return t}if(typeof t=="boolean")throw new TypeError(`driver "${n}": expected a number, got boolean ${t}`);const a=Number(t);if(!Number.isFinite(a))throw new TypeError(`driver "${n}": expected a number, got "${t}"`);return a}function cr(...e){if(e.length===0)return Wn();const[n,...t]=e;return t.reduce((a,r)=>a.map((i,l)=>i*r[l]),[...n])}function Jy(...e){return e.reduce((n,t)=>n.map((a,r)=>a+t[r]),Wn())}function yn(e,n){return K0([Ke(e,`${n}.q1`),Ke(e,`${n}.q2`),Ke(e,`${n}.q3`),Ke(e,`${n}.q4`)],[Ke(e,`${n}.y2`),Ke(e,`${n}.y3`),Ke(e,`${n}.y4`),Ke(e,`${n}.y5`)])}function Fc(e,n){const t=l=>`gtm.stream.${e}.${l}`,a=cr(yn(n,t("direct.local.salesHC")),yn(n,t("direct.local.unitsPerHC"))),r=cr(yn(n,t("direct.overseas.cities")),yn(n,t("direct.overseas.hcPerCity")),yn(n,t("direct.overseas.unitsPerHC"))),i={direct:Jy(a,r),ownSite:yn(n,t("online.ownUnitsPerMonth")),"3rdSite":cr(yn(n,t("online.thirdPartyChannels")),yn(n,t("online.unitsPerChannel"))),ownStore:cr(yn(n,t("store.ownCount")),yn(n,t("store.ownUnitsPerStore"))),"3rdStore":cr(yn(n,t("store.thirdPartyCount")),yn(n,t("store.thirdPartyUnitsPerStore"))),reseller:cr(yn(n,t("reseller.cities")),yn(n,t("reseller.perCity")),yn(n,t("reseller.unitsPerReseller")))};return{bySub:i,directLocal:a,directOverseas:r,total:Jy(...Ed.map(l=>i[l]))}}function $C(e,n){const t=a=>`gtm.stream.${e}.${a}`;return{directLocalHC:yn(n,t("direct.local.salesHC")),directOverseasHC:cr(yn(n,t("direct.overseas.cities")),yn(n,t("direct.overseas.hcPerCity"))),thirdSiteChannels:yn(n,t("online.thirdPartyChannels")),ownStores:yn(n,t("store.ownCount")),thirdStores:yn(n,t("store.thirdPartyCount")),resellerCount:cr(yn(n,t("reseller.cities")),yn(n,t("reseller.perCity")))}}const eg=1,ng=60,qC=12;function vx(e,n){if(!Number.isInteger(n)||n<eg||n>ng)throw new RangeError(`${e}: contract term must be a whole number of months from ${eg} to ${ng} (1 = one-off sale, 12 = a one-year contract), got ${n}`);return n}function V0(e,n){let t=0,a=zm[0];for(const r of zm){const i=`product.stream.${e}.element.${r}.contractTerm`,l=n[i];if(l==null||l==="")continue;const c=vx(i,Ke(n,i));if(c!==1){if(t===0){t=c,a=r;continue}if(c!==t)throw new RangeError(`product.stream.${e}: element.${a} has contractTerm ${t} but element.${r} has contractTerm ${c}. One revenue stream renews as a single line, so its contract products must share one term. Make them equal, or keep one-off sales at 1.`)}}return t===0?qC:t}function Bo(e,n,t){const a=Ke(t,`product.stream.${e}.renewalRate`),r=V0(e,t),i=Wn();for(let l=r+1;l<=60;l++)i[l-1]=(n.total[l-r-1]+i[l-r-1])*a;return i}function YC(e,n,t){const a=Bo(e,n,t),r=V0(e,t),i=Wn();let l=0;for(let c=1;c<=60;c++){const f=c>r?a[c-r-1]:0;l=a[c-1]+l-f,i[c-1]=l}return i}function PC(e,n){const t=Ke(n,`product.stream.${e}.churnRate`);if(t<0||t>=1)throw new RangeError(`churnMonthly: product.stream.${e}.churnRate must be in [0, 1), got ${t}`);return t===0?0:1-Math.pow(1-t,1/12)}function IC(e,n,t,a){const r=1-PC(e,a),i=V0(e,a),l=Math.pow(r,i),c={};for(const f of Ed){const m=Wn();let g=0;for(let x=1;x<=60;x++){const v=x>i?n.bySub[f][x-i-1]*l:0;g=g*r+n.bySub[f][x-1]-v,m[x-1]=g}c[f]=m}return c}function Q0(e,n,t){const a=`product.stream.${e}.element.${n}.contractTerm`;return vx(a,Ke(t,a))}function KC(e,n,t,a){const r=t==="3rdSite"?"onlineCommission":t==="3rdStore"?"storeCommission":t==="reseller"?"resellerDiscount":null;return r===null?0:Ke(a,`product.stream.${e}.element.${n}.${r}`)}function GC(e,n,t,a,r){const l=Q0(e,n,r)===1?a.bySub:t,c={};for(const f of Ed)c[f]=[...l[f]];return c}function VC(e,n,t){const a=Ke(t,`product.stream.${e}.element.${n}.price`),r=Wn();let i=1,l=1;for(let c=1;c<=60;c++){const f=Math.ceil(c/12);for(;l<f;l++)i*=1+Ke(t,`product.stream.${e}.element.${n}.priceChange.${l+1}`);r[c-1]=a*i}return r}function QC(e,n,t,a,r){const i=GC(e,n,t,a,r),l={};for(const c of G0)l[c]=Wn();for(const c of Ed){const f=1-KC(e,n,c,r),m=LC[c];l[m]=l[m].map((g,x)=>g+i[c][x]*f)}return l.renewal=Q0(e,n,r)===1?Bo(e,a,r):YC(e,a,r),l}function ZC(e,n,t,a,r){const i=Q0(e,n,r),l={};for(const c of G0)l[c]=t[c].map((f,m)=>f*a[m]/i);return l}function yx(e,n){const t=Fc(e,n),a=Bo(e,t,n),r=IC(e,t,a,n),i=Wn();for(const l of zm){const c=QC(e,l,r,t,n),f=ZC(e,l,c,VC(e,l,n),n);for(const m of G0){const g=f[m];for(let x=0;x<60;x++)i[x]+=g[x]}}return i}const Os=["q1","q2","q3","q4","y2","y3","y4","y5"],XC={q1:1,q2:4,q3:7,q4:10,y2:13,y3:25,y4:37,y5:49},gs=e=>Math.ceil(e);function gx(e,n){const t=e[n];return t==null?"":String(t)}function T4(e){return e==="product.dev.management"?"product.dev.managementSalary":e==="product.support.management"?"product.support.managementSalary":`${e}.salary`}function FC(e,n){return Math.pow(1+Ke(e,"hr.salaryAdjustmentPct"),n-1)}function WC(e,n,t,a,r){const i=n*(1+a)*r;return i===0?1:gs(Math.max(1,e*t/i))}function jd(e){const n=[e.q1,e.q2,e.q3,e.q4],t=[e.y2,e.y3,e.y4,e.y5];return K0(n,t)}const JC=[1,2,3,4,5,6,7];function e5(e,n){const t=Wn();for(const a of JC){const r=`hq.role.${a}`,i={};for(const c of Os)i[c]=Ke(e,`${r}.headcount.${c}`);const l=jd(i);n[r]=l;for(let c=0;c<60;c++)t[c]+=l[c]}return t}const n5=[1,2,3,4];function tg(e,n,t,a){const r=Ke(e,"hr.benefitOverheadPct"),i=Wn();for(const m of n5){const g=`product.${n}.role.${m}`,x=gx(e,`${g}.manualFlag`)==="Y",v={};for(const w of Os){const C=Ke(e,`${g}.headcount.${w}`);if(x){v[w]=C;continue}const M=Ke(e,`${g}.pctOfRevenue`),j=Ke(e,`${g}.salary`);if(M===0){v[w]=1;continue}const E=XC[w],R=Math.ceil(E/12);v[w]=WC(t()[E-1],j,M,r,FC(e,R))}const S=jd(v);a[g]=S;for(let w=0;w<60;w++)i[w]+=S[w]}const l=Ke(e,`product.${n}.spanOfControl`),c=i.map(m=>l===0?0:gs(m/l));a[`product.${n}.management`]=c;const f=Wn();for(let m=0;m<60;m++)f[m]=i[m]+c[m];return f}const t5=[{market:"mainMarket",role:"salesDirector"},{market:"mainMarket",role:"accountManager"},{market:"mainMarket",role:"channelManager"},{market:"mainMarket",role:"insideSales"},{market:"overseas",role:"salesDirector"},{market:"overseas",role:"accountManager"},{market:"overseas",role:"other1"},{market:"overseas",role:"other2"}];function a5(e,n,t){const a=(l,c)=>`gtm.salesStaffing.${l}.${c}`,r={};for(const l of Os)r[l]={};for(const l of Os){let c=0,f=0,m=0;for(const w of Di)c+=Ke(e,`gtm.stream.${w}.direct.local.salesHC.${l}`),f+=Ke(e,`gtm.stream.${w}.reseller.cities.${l}`)*Ke(e,`gtm.stream.${w}.reseller.perCity.${l}`),m+=Ke(e,`gtm.stream.${w}.direct.overseas.cities.${l}`)*Ke(e,`gtm.stream.${w}.direct.overseas.hcPerCity.${l}`);const g=r[l];g["mainMarket.accountManager"]=gs(c);const x=Ke(e,"gtm.salesStaffing.mainMarket.channelManager.spanOfControl");g["mainMarket.channelManager"]=x===0?0:gs(Math.max(1,f/x));const v=Ke(e,"gtm.salesStaffing.mainMarket.salesDirector.spanOfControl");g["mainMarket.salesDirector"]=v===0?0:gs(Math.max(1,(g["mainMarket.accountManager"]+g["mainMarket.channelManager"])/v)),g["overseas.accountManager"]=m;const S=Ke(e,"gtm.salesStaffing.overseas.salesDirector.spanOfControl");g["overseas.salesDirector"]=S===0?0:gs(g["overseas.accountManager"]/S)}const i=Wn();for(const{market:l,role:c}of t5){const f=a(l,c),m=gx(e,`${f}.manualFlag`)==="Y";if(l==="mainMarket"&&c==="insideSales"&&!m){n[f]=[...t];for(let v=0;v<60;v++)i[v]+=t[v];continue}const g={};for(const v of Os)m?g[v]=Ke(e,`${f}.headcount.${v}`):c==="other1"||c==="other2"?g[v]=0:g[v]=r[v][`${l}.${c}`];const x=jd(g);n[f]=x;for(let v=0;v<60;v++)i[v]+=x[v]}return i}const r5=["marketingDirector","marketingManager"];function i5(e,n){const t=Wn();for(const a of r5){const r=`gtm.marketing.staff.${a}`,i={};for(const c of Os)i[c]=Ke(e,`${r}.headcount.${c}`);const l=jd(i);n[r]=l;for(let c=0;c<60;c++)t[c]+=l[c]}return t}function bx(e,n){const t={},a=n??Wn();if(!Array.isArray(a)||a.length!==60){const f=Array.isArray(a)?`length ${a.length}`:typeof a;throw new TypeError(`headcount: insideSales must be a 60-month Series, got ${f}`)}let r;const i=()=>{if(r===void 0){const f=Wn();for(const m of Di){const g=yx(m,e);for(let x=0;x<60;x++)f[x]+=g[x]}r=f}return r},l={headquarter:e5(e,t),development:tg(e,"dev",i,t),support:tg(e,"support",i,t),sales:a5(e,t,a),marketing:i5(e,t)},c=Wn();for(const f of Object.keys(l)){const m=l[f];for(let g=0;g<60;g++)c[g]+=m[g]}return{byRole:t,byGroup:l,total:c}}function Z0({planId:e,slot:n,prefix:t,lang:a}){const[r,i]=H.useState(null),l=H.useRef(null),c=S=>typeof URL.createObjectURL=="function"?URL.createObjectURL(S):"",f=S=>{S&&typeof URL.revokeObjectURL=="function"&&URL.revokeObjectURL(S)};H.useEffect(()=>{let S=!0;return Q2(e,n).then(w=>{if(!S||(w==null?void 0:w.blob)===void 0)return;const C=c(w.blob);l.current=C,i({name:w.name??"",url:C})}),()=>{S=!1,f(l.current),l.current=null}},[e,n]);const m={[`data-${t}-strategy-file`]:""},g={[`data-${t}-strategy-file-empty`]:""},x={[`data-${t}-strategy-file-link`]:""},v={[`data-${t}-strategy-file-remove`]:""};return s.jsxs("div",{className:"gtm-strategy-file",children:[r===null?s.jsx("span",{className:"hint",...g,children:p(b.gtm.fileEmpty,a)}):s.jsxs(s.Fragment,{children:[s.jsx("a",{...x,href:r.url,download:r.name,children:r.name}),s.jsx("button",{type:"button",className:"gtm-strategy-file-remove",...v,onClick:()=>{QE(e,n).then(()=>{f(l.current),l.current=null,i(null)})},children:p(b.gtm.fileRemove,a)})]}),s.jsxs("label",{className:"gtm-strategy-file-upload",children:[s.jsx("span",{children:p(r===null?b.gtm.fileUpload:b.gtm.fileReplace,a)}),s.jsx("input",{type:"file",...m,onChange:S=>{var C;const w=(C=S.target.files)==null?void 0:C[0];w!==void 0&&VE(e,w,w.name,n).then(()=>{f(l.current);const M=c(w);l.current=M,i({name:w.name,url:M})}),S.target.value=""}})]})]})}function X0(e,n){const t=e[n];return t==null?"":String(t)}function bs(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}function F0(e){var a;const n=((a=e.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g))==null?void 0:a.length)??0,t=e.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g," ").split(/\s+/).filter(Boolean).length;return n+t}const tt=["q1","q2","q3","q4","y2","y3","y4","y5"],s5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},W0={key:"dev",roles:[1,2,3,4].map(e=>`product.dev.role.${e}`),mgmtKey:"product.dev.management",mgmtNameId:"product.dev.managementName",mgmtSalaryId:"product.dev.managementSalary",spanId:"product.dev.spanOfControl",strategyId:"product.dev.strategyNote",strategyTitle:b.devteam.strategyTitle,strategyAsk:b.devteam.strategyAsk},ag={key:"support",roles:[1,2,3,4].map(e=>`product.support.role.${e}`),mgmtKey:"product.support.management",mgmtNameId:"product.support.managementName",mgmtSalaryId:"product.support.managementSalary",spanId:"product.support.spanOfControl",strategyId:"product.support.strategyNote",strategyTitle:b.devteam.strategyTitleSupport,strategyAsk:b.devteam.strategyAskSupport},rg=200,Xf=()=>tt.map(()=>0);function xx(e,n=W0){const t=n.roles.map(l=>X0(e,`${l}.manualFlag`)==="Y"),a=n.roles.map((l,c)=>!t[c]&&bs(e,`${l}.pctOfRevenue`)>0),r=l=>tt.map(c=>bs(e,`${l}.headcount.${c}`));let i=!1;try{for(const l of Di)if(yx(l,e).some(c=>c>0)){i=!0;break}}catch{i=!1}try{const l=bx(e),c=v=>tt.map(S=>v[s5[S]]),f=n.roles.map((v,S)=>({id:v,manual:t[S],chartReady:t[S]||!a[S]||i,periods:t[S]?r(v):c(l.byRole[v]??[])})),m=tt.map((v,S)=>f.reduce((w,C)=>w+(C.periods[S]??0),0)),g=c(l.byRole[n.mgmtKey]??[]);return{ok:!(a.some(Boolean)&&!i),revenueReady:i,roles:f,staff:m,management:g}}catch{return{ok:!1,revenueReady:i,roles:n.roles.map((l,c)=>({id:l,manual:t[c],chartReady:t[c],periods:t[c]?r(l):Xf()})),staff:Xf(),management:Xf()}}}function ii({driver:e,value:n,lang:t,violations:a,onChange:r,percent:i,disabled:l}){const c=(e==null?void 0:e.id)??"",f=a.filter(v=>v.driverId===c),m=(e==null?void 0:e.unit)==="text",g=!m&&(e==null?void 0:e.validRange)!==void 0?i?[Math.round(e.validRange[0]*1e8)/1e6,Math.round(e.validRange[1]*1e8)/1e6]:e.validRange:void 0,x=i?typeof n=="number"&&Number.isFinite(n)?String(Math.round(n*1e8)/1e6):"":String(typeof n=="number"?n:n??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":c,children:[s.jsx("input",{type:m?"text":"number",inputMode:m?void 0:"decimal",onFocus:Br,value:x,disabled:l===!0,"aria-label":e===void 0?c:p(e.label,t),min:g==null?void 0:g[0],max:g==null?void 0:g[1],step:m?void 0:1,onChange:v=>{if(m){r(c,v.currentTarget.value);return}const S=v.currentTarget.valueAsNumber;r(c,Number.isNaN(S)?S:i?S/100:S)}}),i&&s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"}),f.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:f.map(v=>s.jsx("p",{className:v.level==="error"?"msg-error":"msg-warning",children:p(v.message,t)},v.ruleId))})]})}function Ff({tag:e,value:n,pending:t}){return t?s.jsx("span",{className:"devteam-sys-pending","data-dev-hc":e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),"data-dev-hc":e,tabIndex:-1,"aria-hidden":"true"})}function ig({group:e,planId:n,rows:t,values:a,filled:r,lang:i,violations:l,onChange:c}){const f=new Map;for(const C of t)if(C.kind==="single")f.set(C.driver.id,C.driver);else for(const M of C.series.drivers)f.set(M.id,M);const m=e??W0,g=xx(a,m),x=!g.ok,v=String((r==null?void 0:r[m.strategyId])??""),S=F0(v),w=tt.map(C=>s.jsx("span",{className:"devteam-colhead",children:C.toUpperCase()},C));return s.jsxs("div",{"data-devteam-panel":!0,children:[s.jsxs("section",{className:"devteam-section","data-devteam-section":"management",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:p(b.devteam.sectionMgmt,i)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:p(b.devteam.groupY1,i)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colName,i)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colSalary,i)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colSpan,i)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colMode,i)}),w]}),s.jsxs("div",{className:"devteam-row","data-devteam-management":!0,children:[s.jsx(ii,{driver:f.get(m.mgmtNameId),value:a[m.mgmtNameId]??"",lang:i,violations:l,onChange:c}),s.jsx(ii,{driver:f.get(m.mgmtSalaryId),value:bs(a,m.mgmtSalaryId),lang:i,violations:l,onChange:c}),s.jsx(ii,{driver:f.get(m.spanId),value:bs(a,m.spanId),lang:i,violations:l,onChange:c}),s.jsx("span",{className:"devteam-cell devteam-source-s","data-devteam-source-s":!0,children:"S"}),tt.map(C=>s.jsx(Ff,{tag:`management-${C}`,value:g.management[tt.indexOf(C)],pending:x},C))]})]})]}),s.jsxs("section",{className:"devteam-section","data-devteam-section":"staff",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:p(b.devteam.sectionStaff,i)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:p(b.devteam.groupY1,i)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colName,i)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colSalary,i)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colPct,i)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colMode,i)}),w]}),m.roles.map((C,M)=>{const j=`${C}.manualFlag`,E=X0(a,j)==="Y",R=g.roles[M];return s.jsxs("div",{className:"devteam-row","data-devteam-role":C,children:[s.jsx(ii,{driver:f.get(`${C}.name`),value:a[`${C}.name`]??"",lang:i,violations:l,onChange:c}),s.jsx(ii,{driver:f.get(`${C}.salary`),value:bs(a,`${C}.salary`),lang:i,violations:l,onChange:c}),s.jsx(ii,{driver:f.get(`${C}.pctOfRevenue`),value:a[`${C}.pctOfRevenue`],lang:i,violations:l,onChange:c,percent:!0,disabled:E}),s.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":j,"data-dev-mode":j,role:"radiogroup",children:[s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:j,value:"Y",checked:E,"aria-label":p(b.devteam.modeManual,i),onChange:()=>c(j,"Y")}),s.jsx("span",{"aria-hidden":"true",children:"M"})]}),s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:j,value:"N",checked:!E,"aria-label":p(b.devteam.modeAuto,i),onChange:()=>c(j,"N")}),s.jsx("span",{"aria-hidden":"true",children:"S"})]})]}),tt.map(O=>E?s.jsx(ii,{driver:f.get(`${C}.headcount.${O}`),value:bs(a,`${C}.headcount.${O}`),lang:i,violations:l,onChange:c},O):s.jsx(Ff,{tag:`role-${M+1}-${O}`,value:R.periods[tt.indexOf(O)],pending:x},O))]},C)}),s.jsxs("div",{className:"devteam-row","data-devteam-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:p(b.devteam.staffSubtotal,i)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),tt.map(C=>s.jsx(Ff,{tag:`staff-${C}`,value:g.staff[tt.indexOf(C)],pending:x},C))]})]}),s.jsx("p",{className:"devteam-legend-ms","data-dev-legend":!0,children:p(b.devteam.legendMS,i)})]}),s.jsxs("section",{className:"devteam-section","data-devteam-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-strategy-title":!0,children:p(m.strategyTitle,i)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:p(m.strategyAsk,i)}),s.jsx("textarea",{rows:5,"data-dev-strategy-input":!0,"data-driver-id":m.strategyId,value:v,onChange:C=>c(m.strategyId,C.currentTarget.value)}),s.jsxs("span",{"data-dev-strategy-count":!0,className:S>rg?"devteam-wordcount over":"devteam-wordcount",children:[S," / ",rg]})]}),s.jsx(Z0,{planId:n,slot:m.key,prefix:"dev",lang:i})]})]})}const br=360,Vt=210,Tn={left:60,right:16,top:16,bottom:56};function l5({title:e,series:n,color:t,lang:a,pending:r}){if(r)return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:p(b.devteam.pending,a)})]});const i=tt.map(g=>g.toUpperCase()),l=Math.max(1,...n),c=g=>Tn.top+(1-g/l)*(Vt-Tn.top-Tn.bottom),f=g=>Tn.left+g*(br-Tn.left-Tn.right)/(i.length-1),m=n.map((g,x)=>`${f(x)},${c(g)}`).join(" ");return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("div",{className:"tir-chart","data-dev-chart":"management","aria-label":e,children:s.jsxs("svg",{viewBox:`0 0 ${br} ${Vt}`,role:"img",children:[Yr(l).map((g,x)=>s.jsxs("g",{children:[s.jsx("line",{x1:Tn.left,x2:br-Tn.right,y1:c(g),y2:c(g),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:Tn.left-8,y:c(g)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(g))})]},x)),i.map((g,x)=>s.jsx("text",{x:f(x),y:Vt-Tn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:g},g)),s.jsx("text",{x:br/2,y:Vt-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:p(b.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Vt/2,transform:`rotate(-90 16 ${Vt/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:p(b.devteam.yAxis,a)}),s.jsx("polyline",{points:m,fill:"none",stroke:t,strokeWidth:2,"data-dev-line":"management"})]})})]})}const ku=["#1d4ed8","#0d9488","#b45309","#6d28d9"];function o5({title:e,roles:n,incomplete:t,lang:a}){const r=tt.map(v=>v.toUpperCase()),i=tt.map((v,S)=>n.reduce((w,C)=>w+(C.chartReady?C.periods[S]??0:0),0)),l=Math.max(1,...i),c=v=>Tn.top+(1-v/l)*(Vt-Tn.top-Tn.bottom),f=(br-Tn.left-Tn.right)/r.length,m=22,g=v=>Tn.left+v*f+(f-m)/2,x=[];for(let v=0;v<tt.length;v++){let S=0;n.forEach((w,C)=>{if(!w.chartReady)return;const M=w.periods[v]??0;M>0&&(x.push({key:`${w.id}-${tt[v]}`,x:g(v),y:c(S+M),h:c(S)-c(S+M),fill:ku[C%ku.length],role:w.id,label:`${w.name} ${r[v]} ${Math.round(M)}`}),S+=M)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart","data-dev-chart":"staff","aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${br} ${Vt}`,role:"img",children:[Yr(l).map((v,S)=>s.jsxs("g",{children:[s.jsx("line",{x1:Tn.left,x2:br-Tn.right,y1:c(v),y2:c(v),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:Tn.left-8,y:c(v)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(v))})]},S)),r.map((v,S)=>s.jsx("text",{x:Tn.left+S*f+f/2,y:Vt-Tn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:v},v)),s.jsx("text",{x:br/2,y:Vt-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:p(b.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Vt/2,transform:`rotate(-90 16 ${Vt/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:p(b.devteam.yAxis,a)}),x.map(v=>s.jsx("rect",{x:v.x,y:v.y,width:m,height:v.h,fill:v.fill,"data-dev-seg":!0,"data-dev-seg-role":v.role,"aria-label":v.label},v.key))]}),s.jsx("div",{className:"dev-stack-legend","data-dev-stack-legend":!0,children:n.map((v,S)=>s.jsxs("span",{"data-dev-stack-chip":v.id,className:v.chartReady?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:ku[S%ku.length]},"aria-hidden":"true"}),v.name]},v.id))}),t&&s.jsx("p",{className:"dev-chart-note","data-dev-chart-incomplete":!0,children:p(b.devteam.incomplete,a)})]})]})}function u5({lang:e,values:n,group:t}){const a=xx(n,t??W0),r=!a.ok,i=a.roles.map(c=>({id:c.id,name:X0(n,`${c.id}.name`)||c.id,chartReady:c.chartReady,periods:c.periods})),l=a.roles.filter(c=>c.chartReady).length;return s.jsxs(s.Fragment,{children:[s.jsx(l5,{chartKey:"management",title:p(b.devteam.chartMgmt,e),series:a.management,color:"#2563eb",lang:e,pending:r}),l>0?s.jsx(o5,{title:p(b.devteam.chartStaff,e),roles:i,incomplete:l<a.roles.length,lang:e}):s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:p(b.devteam.chartStaff,e)}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:p(b.devteam.pending,e)})]})]})}const c5=["q1","q2","q3","q4","y2","y3","y4","y5"],d5={q1:2,q2:5,q3:8,q4:11,y2:18,y3:30,y4:42,y5:54};function f5(e){return e<0?-Math.round(-e):Math.round(e)}function Sx(e,n){for(const a of Di){const r=n[a];if(!Array.isArray(r)||r.length!==Xc){const i=r===void 0?"undefined":`length ${r.length}`;throw new TypeError(`insideSalesHeadcount: renewals[${a}] must be a ${Xc}-month Series, got ${i}`)}}const t={};for(const a of c5){const r=d5[a];let i=0;for(const l of Di){const c=Ke(e,`gtm.stream.${l}.insideSales.renewalsPerHC.${a}`);c!==0&&(i+=n[l][r-1]/c)}t[a]=f5(i)}return K0([t.q1,t.q2,t.q3,t.q4],[t.y2,t.y3,t.y4,t.y5])}function h5(e,n){const t=e[n];return t==null?"":String(t)}function m5(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}const hi=["q1","q2","q3","q4","y2","y3","y4","y5"],p5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},Wf=()=>hi.map(()=>0),Jf=vo.map(e=>`gtm.salesStaffing.${e.market}.${e.role}`),sg=wd.map(e=>`gtm.marketing.staff.${e.role}`);function J0(e){const n=Jf.map(a=>h5(e,`${a}.manualFlag`)==="Y"),t=a=>hi.map(r=>m5(e,`${a}.headcount.${r}`));try{const a={};for(const l of Di){const c=e;a[l]=Bo(l,Fc(l,c),c)}const r=bx(e,Sx(e,a)),i=l=>hi.map(c=>l[p5[c]]??0);return{ok:!0,roles:Jf.map((l,c)=>({key:l,manual:n[c],periods:n[c]?t(l):i(r.byRole[l]??[])})),salesTotal:i(r.byGroup.sales??[]),marketingRoles:sg.map(l=>({key:l,manual:!0,periods:t(l)})),marketingTotal:i(r.byGroup.marketing??[])}}catch{return{ok:!1,roles:Jf.map((a,r)=>({key:a,manual:n[r],periods:n[r]?t(a):Wf()})),salesTotal:Wf(),marketingRoles:sg.map(a=>({key:a,manual:!0,periods:t(a)})),marketingTotal:Wf()}}}const Uu=360,Ji=210,aa={left:60,right:16,top:16,bottom:56},v5=["#1d4ed8","#0d9488","#b45309","#6d28d9","#be185d","#15803d","#b91c1c","#4b5563"],y5=["#1d4ed8","#0d9488"];function Em({title:e,chartKey:n,roles:t,colors:a,lang:r,attrs:i,pendingText:l,incompleteText:c,yAxisText:f,header:m}){const g=hi.map(O=>O.toUpperCase()),x=t.filter(O=>O.ready).length;if(x===0)return s.jsxs("section",{"data-tir-chart-card":!0,children:[m??s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-gtm-chart-pending":!0,children:l??p(b.devteam.pending,r)})]});const v=i??(n==="staff"?{"data-gtm-chart-staff":""}:{"data-gtm-chart-marketing":""}),S=hi.map((O,q)=>t.reduce((G,F)=>G+(F.ready?F.periods[q]??0:0),0)),w=Math.max(1,...S),C=O=>aa.top+(1-O/w)*(Ji-aa.top-aa.bottom),M=(Uu-aa.left-aa.right)/g.length,j=22,E=O=>aa.left+O*M+(M-j)/2,R=[];for(let O=0;O<hi.length;O++){let q=0;t.forEach((G,F)=>{if(!G.ready)return;const ee=G.periods[O]??0;ee>0&&(R.push({key:`${G.key}-${hi[O]}`,x:E(O),y:C(q+ee),h:C(q)-C(q+ee),fill:a[F%a.length],role:G.key,label:`${G.name} ${g[O]} ${Math.round(ee)}`}),q+=ee)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[m??s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart",...v,"aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${Uu} ${Ji}`,role:"img",children:[Yr(w).map((O,q)=>s.jsxs("g",{children:[s.jsx("line",{x1:aa.left,x2:Uu-aa.right,y1:C(O),y2:C(O),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:aa.left-8,y:C(O)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(O))})]},q)),g.map((O,q)=>s.jsx("text",{x:aa.left+q*M+M/2,y:Ji-aa.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:O},O)),s.jsx("text",{x:Uu/2,y:Ji-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:p(b.devteam.xAxis,r)}),s.jsx("text",{x:16,y:Ji/2,transform:`rotate(-90 16 ${Ji/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:f??p(b.devteam.yAxis,r)}),R.map(O=>s.jsx("rect",{x:O.x,y:O.y,width:j,height:O.h,fill:O.fill,"data-gtm-seg":!0,"data-gtm-seg-role":O.role,"aria-label":O.label},O.key))]}),s.jsx("div",{className:"dev-stack-legend","data-gtm-stack-legend":!0,children:t.map((O,q)=>s.jsxs("span",{"data-gtm-stack-chip":O.key,className:O.ready?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:a[q%a.length]},"aria-hidden":"true"}),O.name]},O.key))}),x<t.length&&s.jsx("p",{className:"dev-chart-note","data-gtm-chart-incomplete":!0,children:c??p(b.devteam.incomplete,r)})]})]})}function lg({kind:e,lang:n,values:t}){const a=J0(t);return e==="marketing"?s.jsx(Em,{title:p(b.gtm.chartMarketingStaff,n),chartKey:"marketing",roles:a.marketingRoles.map(r=>{const i=wd.find(l=>`gtm.marketing.staff.${l.role}`===r.key);return{key:r.key,name:i?n==="en"?i.roleEn:i.roleZh:r.key,ready:a.ok,periods:r.periods}}),colors:y5,lang:n}):s.jsx(Em,{title:p(b.gtm.chartSalesStaff,n),chartKey:"staff",roles:a.roles.map(r=>{const i=vo.find(l=>`gtm.salesStaffing.${l.market}.${l.role}`===r.key);return{key:r.key,name:i?n==="en"?i.roleEn:i.roleZh:r.key,ready:a.ok,periods:r.periods}}),colors:v5,lang:n})}const La=["q1","q2","q3","q4","y2","y3","y4","y5"],g5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48};function b5(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}const eh=()=>La.map(()=>0),x5=()=>La.map(()=>1),S5={prodLocal:"directLocal",prodOverseas:"directOverseas",prodOwnSite:"onlineOwn",prodThirdSite:"onlineThird",prodOwnStore:"storeOwn",prodThirdStore:"storeThird",prodReseller:"reseller",prodInside:"insideSales"},og={localHC:{zh:"本地業務人數",en:"Local sales HC"},overseasHC:{zh:"海外業務人數",en:"Overseas sales HC"},ownSiteHC:{zh:"自有官網",en:"Own site"},localProd:{zh:"本地每人每月成交",en:"Local units per HC·month"},overseasProd:{zh:"海外每人每月成交",en:"Overseas units per HC·month"},localUnits:{zh:"本地成交件數",en:"Local units sold"},overseasUnits:{zh:"海外成交件數",en:"Overseas units sold"},thirdChannels:{zh:"第三方平台數",en:"3rd-party channels"},ownSiteProd:{zh:"自有官網每月件數",en:"Own-site units per month"},thirdSiteProd:{zh:"第三方每平台每月件數",en:"Units per 3rd-party channel"},ownSiteUnits:{zh:"自有官網成交",en:"Own-site units sold"},thirdSiteUnits:{zh:"第三方平台成交",en:"3rd-party units sold"},ownStores:{zh:"自有店數",en:"Own stores"},thirdStores:{zh:"第三方店數",en:"3rd-party stores"},ownStoreProd:{zh:"自有店每月件數",en:"Own-store units per month"},thirdStoreProd:{zh:"第三方店每月件數",en:"3rd-party store units per month"},ownStoreUnits:{zh:"自有店成交",en:"Own-store units sold"},thirdStoreUnits:{zh:"第三方店成交",en:"3rd-party store units sold"},resellerCount:{zh:"經銷商數",en:"Resellers"},resellerProd:{zh:"每經銷商每月件數",en:"Units per reseller·month"},resellerUnits:{zh:"經銷成交件數",en:"Reseller units sold"},insideHC:{zh:"內勤人數",en:"Inside sales HC"},insideProd:{zh:"每人每月續約件數",en:"Renewals per HC·month"},renewUnits:{zh:"續約成交件數",en:"Renewal units sold"}},wx=["prodLocal","prodOverseas","prodOwnSite","prodThirdSite","prodOwnStore","prodThirdStore","prodReseller","prodInside"],w5={prodLocal:{zh:"直接—本地",en:"Direct·Local"},prodOverseas:{zh:"直接—海外",en:"Direct·Overseas"},prodOwnSite:{zh:"官網",en:"Own site"},prodThirdSite:{zh:"第三方平台",en:"3rd party"},prodOwnStore:{zh:"自有店",en:"Own store"},prodThirdStore:{zh:"第三方店",en:"3rd store"},prodReseller:{zh:"經銷",en:"Reseller"},prodInside:{zh:"內勤",en:"Inside"}},T5=["resources","productivity","units"],z5={resources:{zh:"資源數",en:"Resources"},productivity:{zh:"產能",en:"Productivity"},units:{zh:"賣出件數",en:"Units sold"}},ug={direct:["#2563eb","#ea580c"],online:["#16a34a","#ca8a04"],retail:["#dc2626","#0d9488"],reseller:["#7c3aed"],inside:["#1d4ed8"]};function cg(e,n){const t=a=>La.map(r=>b5(e,`gtm.stream.${n}.${a}.${r}`));return{prodLocal:t("direct.local.unitsPerHC"),prodOverseas:t("direct.overseas.unitsPerHC"),prodOwnSite:t("online.ownUnitsPerMonth"),prodThirdSite:t("online.unitsPerChannel"),prodOwnStore:t("store.ownUnitsPerStore"),prodThirdStore:t("store.thirdPartyUnitsPerStore"),prodReseller:t("reseller.unitsPerReseller"),prodInside:t("insideSales.renewalsPerHC")}}function E5(e,n){const t=l=>La.map(c=>l[g5[c]]??0),a=(l,c,f)=>({key:l,ready:c,periods:f}),r={};for(const l of wx)r[l]=e[`gtm.stream.${n}.channelMix.${S5[l]}`]===!0;const i=a("ownSiteHC",!0,r.prodOwnSite?x5():eh());try{const l=e,c={};for(const v of Di)c[v]=Bo(v,Fc(v,l),l);const f=Fc(n,l),m=$C(n,l),g=Sx(l,c),x=cg(e,n);return{ok:!0,productivity:x,total:t(f.total),deployed:r,channels:{direct:{resources:{roles:[a("localHC",!0,t(m.directLocalHC)),a("overseasHC",!0,t(m.directOverseasHC))]},productivity:{roles:[a("localProd",!0,x.prodLocal),a("overseasProd",!0,x.prodOverseas)]},units:{roles:[a("localUnits",!0,t(f.directLocal)),a("overseasUnits",!0,t(f.directOverseas))]}},online:{resources:{roles:[i,a("thirdChannels",!0,t(m.thirdSiteChannels))]},productivity:{roles:[a("ownSiteProd",!0,x.prodOwnSite),a("thirdSiteProd",!0,x.prodThirdSite)]},units:{roles:[a("ownSiteUnits",!0,t(f.bySub.ownSite)),a("thirdSiteUnits",!0,t(f.bySub["3rdSite"]))]}},retail:{resources:{roles:[a("ownStores",!0,t(m.ownStores)),a("thirdStores",!0,t(m.thirdStores))]},productivity:{roles:[a("ownStoreProd",!0,x.prodOwnStore),a("thirdStoreProd",!0,x.prodThirdStore)]},units:{roles:[a("ownStoreUnits",!0,t(f.bySub.ownStore)),a("thirdStoreUnits",!0,t(f.bySub["3rdStore"]))]}},reseller:{resources:{roles:[a("resellerCount",!0,t(m.resellerCount))]},productivity:{roles:[a("resellerProd",!0,x.prodReseller)]},units:{roles:[a("resellerUnits",!0,t(f.bySub.reseller))]}},inside:{resources:{roles:[a("insideHC",!0,t(g))]},productivity:{roles:[a("insideProd",!0,x.prodInside)]},units:{roles:[a("renewUnits",!0,t(c[n]))]}}}}}catch{const c=m=>({key:m,ready:!1,periods:eh()}),f=cg(e,n);return{ok:!1,productivity:f,total:eh(),deployed:r,channels:{direct:{resources:{roles:[c("localHC"),c("overseasHC")]},productivity:{roles:[a("localProd",!0,f.prodLocal),a("overseasProd",!0,f.prodOverseas)]},units:{roles:[c("localUnits"),c("overseasUnits")]}},online:{resources:{roles:[i,c("thirdChannels")]},productivity:{roles:[a("ownSiteProd",!0,f.prodOwnSite),a("thirdSiteProd",!0,f.prodThirdSite)]},units:{roles:[c("ownSiteUnits"),c("thirdSiteUnits")]}},retail:{resources:{roles:[c("ownStores"),c("thirdStores")]},productivity:{roles:[a("ownStoreProd",!0,f.prodOwnStore),a("thirdStoreProd",!0,f.prodThirdStore)]},units:{roles:[c("ownStoreUnits"),c("thirdStoreUnits")]}},reseller:{resources:{roles:[c("resellerCount")]},productivity:{roles:[a("resellerProd",!0,f.prodReseller)]},units:{roles:[c("resellerUnits")]}},inside:{resources:{roles:[c("insideHC")]},productivity:{roles:[a("insideProd",!0,f.prodInside)]},units:{roles:[c("renewUnits")]}}}}}}const As=360,Rs=210,gn={left:40,right:12,top:18,bottom:56},Ms=26,Wc=e=>e.toFixed(2);function j5({computed:e,lang:n}){const t=e.total,a=Math.max(1,...t),r=c=>gn.top+(1-c/a)*(Rs-gn.top-gn.bottom),i=(As-gn.left-gn.right)/La.length,l=c=>gn.left+c*i+(i-Ms)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-total":!0,children:[s.jsx("div",{className:"gtm-net-chart-head",children:s.jsx("h4",{children:p(b.gtm.chartTotalSales,n)})}),e.ok?s.jsx("div",{className:"tir-chart","aria-label":p(b.gtm.chartTotalSales,n),children:s.jsxs("svg",{viewBox:`0 0 ${As} ${Rs}`,role:"img",children:[Yr(a).map((c,f)=>s.jsxs("g",{children:[s.jsx("line",{x1:gn.left,x2:As-gn.right,y1:r(c),y2:r(c),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:gn.left-6,y:r(c)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:Wc(c)})]},f)),La.map((c,f)=>{const m=t[f]??0;return s.jsxs("g",{"data-gtm-net-total-bar":c,children:[s.jsx("rect",{x:l(f),y:r(m),width:Ms,height:r(0)-r(m),fill:"#0f766e"}),s.jsx("text",{x:l(f)+Ms/2,y:r(m)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:Wc(m)})]},c)}),La.map((c,f)=>s.jsx("text",{x:gn.left+f*i+i/2,y:Rs-gn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:c.toUpperCase()},c))]})}):s.jsx("p",{className:"hint",children:p(b.gtm.netPending,n)})]})}function N5({computed:e,lang:n}){const[t,a]=H.useState("q1"),r=La.indexOf(t),i=wx.filter(x=>e.deployed[x]===!0),l=i.map(x=>{var v;return((v=e.productivity[x])==null?void 0:v[r])??0}),c=Math.max(1,...l),f=x=>gn.top+(1-x/c)*(Rs-gn.top-gn.bottom),m=(As-gn.left-gn.right)/Math.max(1,i.length),g=x=>gn.left+x*m+(m-Ms)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-productivity":!0,children:[s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:p(b.gtm.productivityHeading,n)}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":p(b.gtm.periodAria,n),children:La.map(x=>s.jsx("button",{type:"button","data-gtm-net-period-pill":x,className:t===x?"gtm-net-pill active":"gtm-net-pill","aria-pressed":t===x,onClick:()=>a(x),children:x.toUpperCase()},x))})]}),i.length===0?s.jsx("p",{className:"hint","data-gtm-net-prod-empty":!0,children:p(b.gtm.netProdEmpty,n)}):s.jsx("div",{className:"tir-chart","data-gtm-net-productivity-chart":!0,"aria-label":p(b.gtm.productivityHeading,n),children:s.jsxs("svg",{viewBox:`0 0 ${As} ${Rs}`,role:"img",children:[s.jsx("text",{x:gn.left,y:12,textAnchor:"start",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:p(b.gtm.netProdYAxis,n)}),Yr(c).map((x,v)=>s.jsxs("g",{children:[s.jsx("line",{x1:gn.left,x2:As-gn.right,y1:f(x),y2:f(x),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:gn.left-6,y:f(x)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:Wc(x)})]},v)),i.map((x,v)=>{const S=l[v]??0;return s.jsxs("g",{"data-gtm-net-prod-bar":x,children:[s.jsx("rect",{x:g(v),y:f(S),width:Ms,height:f(0)-f(S),fill:"#0284c7"}),s.jsx("text",{x:g(v)+Ms/2,y:f(S)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:Wc(S)})]},x)}),i.map((x,v)=>s.jsx("text",{x:gn.left+v*m+m/2,y:Rs-gn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:p(w5[x],n)},x))]})})]})}function C5({channelKey:e,title:n,channel:t,lang:a}){const[r,i]=H.useState("resources"),l=t[r],c=p(b.gtm.netPending,a),f=p(b.gtm.netYAxis,a),m=l.roles.map(x=>{var v,S;return{key:x.key,name:a==="en"?((v=og[x.key])==null?void 0:v.en)??x.key:((S=og[x.key])==null?void 0:S.zh)??x.key,ready:x.ready,periods:x.periods}}),g=s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:n}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":p(b.gtm.viewAria,a),children:T5.map(x=>s.jsx("button",{type:"button","data-gtm-net-view-pill":x,className:r===x?"gtm-net-pill active":"gtm-net-pill","aria-pressed":r===x,onClick:()=>i(x),children:p(z5[x],a)},x))})]});return s.jsx("section",{className:"gtm-net-chart-card","data-gtm-net-channel-card":e,children:s.jsx(Em,{title:"",chartKey:"staff",attrs:{"data-gtm-chart-network":e},roles:m,colors:ug[e]??ug.direct,lang:a,header:g,pendingText:c,incompleteText:c,yAxisText:f})})}function _5({lang:e,values:n,stream:t}){const a=H.useMemo(()=>E5(n,t),[n,t]),r={direct:b.gtm.chartDirect,online:b.gtm.chartOnline,retail:b.gtm.chartRetail,reseller:b.gtm.chartReseller,inside:b.gtm.chartInside};return s.jsxs("div",{"data-gtm-net-charts":!0,children:[s.jsx(j5,{computed:a,lang:e}),s.jsx(N5,{computed:a,lang:e}),s.jsxs("div",{className:"gtm-net-charts-resources","data-gtm-net-resources":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:p(b.gtm.resourcesHeading,e)}),["direct","online","retail","reseller","inside"].map(i=>s.jsx(C5,{channelKey:i,title:e==="en"?r[i].en:r[i].zh,channel:a.channels[i],lang:e},i))]})]})}const jm={"s2.01-channel-is-a-promise":"network","s2.02-capacity-not-demand":"network","s2.04-channel-discount":"network","s2.05-own-vs-third-party":"network","s2.07-store-rent-only-own":"network","s2.03-sales-ramp":"staffing","s2.08-flat-output-rising-headcount":"staffing","s2.06-marketing-floor":"marketing"},nh={network:"sales-network",staffing:"sales-staffing",marketing:"marketing-resources"};function O5(e){var t;const n=(t=$i.find(a=>a.id==="gtm"))==null?void 0:t.items.find(a=>a.id===nh[e]);return(n==null?void 0:n.title)??{zh:nh[e],en:nh[e]}}function A5({planId:e,tab:n,lang:t,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,streamCount:f,activeStream:m,onSelectStream:g,onChange:x}){const v=H.useMemo(()=>qr.filter(C=>jm[C.id]===n),[n]),S=H.useMemo(()=>{const C={};for(let M=1;M<=3;M+=1){const j=a[`product.stream.${String(M)}.name`];typeof j=="string"&&j.trim().length>0&&(C[M]=j)}return C},[a]),w=H.useMemo(()=>{const C=[];for(let M=1;M<=f;M+=1)C.push({index:M,complete:!0});return C},[f]);return s.jsxs(s.Fragment,{children:[s.jsx(mx,{streams:w,active:m,names:S,lang:t,onSelect:g}),s.jsxs("div",{className:"rs-layout rs-layout--pricing","data-rs-layout":!0,"data-gtm-layout":!0,"data-gtm-tab":n,children:[s.jsxs("div",{className:"wizard-form",children:[s.jsx("div",{className:"unit-slim rs-col-head","data-gtm-head":!0,children:s.jsx("h2",{children:p(O5(n),t)})}),s.jsxs(Mi,{className:"wizard-card",children:[n==="network"&&s.jsx(R5,{planId:e,lang:t,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,activeStream:m,onChange:x}),n==="staffing"&&s.jsx(k5,{planId:e,lang:t,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,onChange:x}),n==="marketing"&&s.jsx(U5,{planId:e,lang:t,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,onChange:x})]}),n==="network"&&s.jsx(M5,{planId:e,filled:r,lang:t,onChange:x})]}),s.jsxs("div",{className:"rs-charts-col","data-gtm-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-gtm-charts-head":!0,children:p(b.tir.chartsHeading,t)}),s.jsxs(Mi,{className:"wizard-card",children:[n==="network"&&s.jsx(_5,{lang:t,values:a,stream:m}),n==="staffing"&&s.jsx(lg,{kind:"staff",lang:t,values:a}),n==="marketing"&&s.jsx(lg,{kind:"marketing",lang:t,values:a})]})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:p(b.tree.tutorialHeading,t)}),v.map(C=>s.jsx(L5,{unit:C,lang:t},C.id))]})]})]})}const Or=["q1","q2","q3","q4","y2","y3","y4","y5"];function dg({driver:e,value:n,lang:t,violations:a,onChange:r}){const l=`${H.useId()}-msg`,[c,f]=e.validRange??[void 0,void 0],m=a.filter(v=>v.driverId===e.id&&v.level==="error"),g=a.filter(v=>v.driverId===e.id&&v.level==="warning"),x=c!==void 0&&f!==void 0?`${p(b.form.range,t)}: ${gr(c,e,t)} – ${gr(f,e,t)}`:void 0;return s.jsxs("span",{"data-driver-id":e.id,className:["gtm-net-cell",m.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:typeof n=="number"?n:"","aria-label":p(e.label,t),"aria-describedby":m.length>0||g.length>0?l:void 0,title:x,min:c,max:f,step:1,onChange:v=>r(e.id,v.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[m.map(v=>s.jsx("p",{className:"msg-error",children:p(v.message,t)},v.ruleId)),g.map(v=>s.jsx("p",{className:"msg-warning",children:p(v.message,t)},v.ruleId))]})]})}function R5({lang:e,values:n,violations:t,sessionDrivers:a,activeStream:r,onChange:i}){const{byId:l}=H.useMemo(()=>{const v=new Map;for(const S of a)v.set(S.id,S);return{byId:v}},[a]),c=H.useMemo(()=>ym.map(v=>l.get(`gtm.stream.${r}.channelMix.${v.slug}`)).filter(v=>v!==void 0),[l,r]),f=H.useMemo(()=>ym.filter(v=>n[`gtm.stream.${r}.channelMix.${v.slug}`]===!0),[n,r]),m=l.get("gtm.store.rentPerStorePerMonth"),g=H.useMemo(()=>f.map(v=>({def:v,rows:v.bases.map(S=>({base:S,drivers:Or.map(w=>l.get(`gtm.stream.${r}.${S}.${w}`)).filter(w=>w!==void 0)})).filter(S=>S.drivers.length>0)})).filter(v=>v.rows.length>0),[f,l,r]),x=v=>n[v.id]??(Array.isArray(v.default)?v.default[0]??0:v.default);return s.jsxs("div",{"data-gtm-network":!0,children:[s.jsxs("div",{"data-gtm-channel-mix":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:p(b.gtm.channelMixHeading,e)}),c.map(v=>s.jsxs("label",{className:"gtm-tick","data-driver-id":v.id,title:p(v.question,e),children:[s.jsx("span",{className:"gtm-tick-label",children:p(v.label,e)}),s.jsx("input",{type:"checkbox",checked:n[v.id]===!0,onChange:S=>i(v.id,S.currentTarget.checked)})]},v.id))]}),f.length===0&&s.jsx("p",{className:"hint","data-gtm-channel-empty":!0,children:p(b.gtm.channelMixEmpty,e)}),g.map(({def:v,rows:S})=>s.jsxs("div",{"data-gtm-channel-section":v.slug,children:[s.jsx("h4",{className:"gtm-section-heading",children:p(v.label,e)}),s.jsxs("div",{className:"gtm-net-scroll",children:[s.jsxs("div",{className:"gtm-net-row gtm-net-band","aria-hidden":"true","data-gtm-net-band":!0,children:[s.jsx("span",{}),s.jsx("span",{className:"gtm-net-group-y1",children:p(b.devteam.groupY1,e)})]}),s.jsxs("div",{className:"gtm-net-row gtm-net-head","data-gtm-net-head":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:p(v.label,e)}),Or.map(w=>s.jsx("span",{className:"gtm-net-colhead",children:w.toUpperCase()},w))]}),S.map(({base:w,drivers:C})=>s.jsxs("div",{className:"gtm-net-row","data-series-base":`gtm.stream.${r}.${w}`,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:hx(C,e)}),C.map(M=>s.jsx(dg,{driver:M,value:x(M),lang:e,violations:t,onChange:i},M.id))]},w))]}),v.slug==="storeOwn"&&m!==void 0&&s.jsxs("div",{className:"gtm-net-rentline","data-gtm-rent-section":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:p(b.gtm.networkRentHeading,e)}),s.jsx(dg,{driver:m,value:x(m),lang:e,violations:t,onChange:i})]})]},v.slug))]})}function Wl({driver:e,value:n,lang:t,violations:a,onChange:r}){const i=(e==null?void 0:e.id)??"",l=a.filter(g=>g.driverId===i),[c,f]=(e==null?void 0:e.validRange)??[void 0,void 0],m=String(typeof n=="number"?n:n??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":i,children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:m,"aria-label":e===void 0?i:p(e.label,t),min:c,max:f,step:1,onChange:g=>{const x=g.currentTarget.valueAsNumber;r(i,x)}}),l.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:l.map(g=>s.jsx("p",{className:g.level==="error"?"msg-error":"msg-warning",children:p(g.message,t)},g.ruleId))})]})}function Nm({attrs:e,value:n,pending:t}){return t?s.jsx("span",{className:"devteam-sys-pending",...e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),...e,tabIndex:-1,"aria-hidden":"true"})}const Jc=200,th="gtm.network.strategyNote";function M5({planId:e,filled:n,lang:t,onChange:a}){const r=String(n[th]??""),i=F0(r);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:p(b.gtm.networkStrategyTitle,t)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:p(b.gtm.networkStrategyAsk,t)}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":th,value:r,onChange:l=>a(th,l.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:i>Jc?"devteam-wordcount over":"devteam-wordcount",children:[i," / ",Jc]})]}),s.jsx(Z0,{planId:e,slot:"network",prefix:"gtm",lang:t})]})}function Tx({planId:e,slot:n,strategyId:t,title:a,ask:r,filled:i,lang:l,onChange:c}){const f=String(i[t]??""),m=F0(f);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:a}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:r}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":t,value:f,onChange:g=>c(t,g.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:m>Jc?"devteam-wordcount over":"devteam-wordcount",children:[m," / ",Jc]})]}),s.jsx(Z0,{planId:e,slot:n,prefix:"gtm",lang:l})]})}function D5({flagId:e,manual:n,lang:t,onChange:a}){return s.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":e,role:"radiogroup",children:[s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:e,value:"Y",checked:n,"aria-label":p(b.devteam.modeManual,t),onChange:()=>a(e,"Y")}),s.jsx("span",{"aria-hidden":"true",children:"M"})]}),s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:e,value:"N",checked:!n,"aria-label":p(b.devteam.modeAuto,t),onChange:()=>a(e,"N")}),s.jsx("span",{"aria-hidden":"true",children:"S"})]})]})}function k5({planId:e,lang:n,values:t,filled:a,violations:r,sessionDrivers:i,onChange:l}){const{byId:c}=H.useMemo(()=>{const g=new Map;for(const x of i)g.set(x.id,x);return{byId:g}},[i]),f=J0(t),m=["mainMarket","overseas"].map(g=>{const x=vo.filter(v=>v.market===g);return s.jsxs("div",{"data-gtm-section":g,children:[s.jsx("h4",{className:"gtm-section-heading",children:p(g==="mainMarket"?b.gtm.staffingMarketMain:b.gtm.staffingMarketOverseas,n)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:p(b.devteam.groupY1,n)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:p(b.gtm.colRole,n)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colSalary,n)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colSpan,n)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colMode,n)}),Or.map(v=>s.jsx("span",{className:"devteam-colhead",children:v.toUpperCase()},v))]}),x.map(v=>{const S=`gtm.salesStaffing.${g}.${v.role}`,w=`${S}.manualFlag`,C=String(t[w]??v.flagDefault)==="Y",M=f.roles[vo.indexOf(v)];return s.jsxs("div",{className:"devteam-row","data-gtm-role":`${g}.${v.role}`,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:n==="en"?v.roleEn:v.roleZh}),s.jsx(Wl,{driver:c.get(`${S}.salary`),value:t[`${S}.salary`],lang:n,violations:r,onChange:l}),v.spanRow!==void 0?s.jsx(Wl,{driver:c.get(`${S}.spanOfControl`),value:t[`${S}.spanOfControl`],lang:n,violations:r,onChange:l}):s.jsx("span",{className:"devteam-cell","data-gtm-nospan":!0,children:"—"}),s.jsx(D5,{flagId:w,manual:C,lang:n,onChange:l}),Or.map((j,E)=>C?s.jsx(Wl,{driver:c.get(`${S}.headcount.${j}`),value:t[`${S}.headcount.${j}`],lang:n,violations:r,onChange:l},j):s.jsx(Nm,{attrs:{"data-gtm-hc":`${S}.headcount.${j}`},value:(M==null?void 0:M.periods[E])??0,pending:!f.ok},j))]},v.role)})]})]},g)});return s.jsxs("div",{"data-gtm-staffing":!0,children:[m,s.jsx("div",{className:"devteam-scroll",children:s.jsxs("div",{className:"devteam-row","data-gtm-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:p(b.gtm.salesSubtotal,n)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),Or.map((g,x)=>s.jsx(Nm,{attrs:{"data-gtm-subtotal-cell":g},value:f.salesTotal[x]??0,pending:!f.ok},g))]})}),s.jsx("p",{className:"devteam-legend-ms","data-gtm-legend":!0,children:p(b.devteam.legendMS,n)}),s.jsx(Tx,{planId:e,slot:"staffing",strategyId:"gtm.salesStaffing.strategyNote",title:p(b.gtm.staffingStrategyTitle,n),ask:p(b.gtm.staffingStrategyAsk,n),filled:a,lang:n,onChange:l})]})}function U5({planId:e,lang:n,values:t,filled:a,violations:r,sessionDrivers:i,onChange:l}){const{byId:c,budgetRows:f}=H.useMemo(()=>{const g=new Map;for(const S of i)g.set(S.id,S);const v=bo((S=>S.map(w=>g.get(w)).filter(w=>w!==void 0))(["gtm.marketing.budget.method","gtm.marketing.budget.floor","gtm.marketing.budget.pctOfRevenue","gtm.marketing.budget.manual.1"]),i);return{byId:g,budgetRows:v}},[i]),m=J0(t);return s.jsxs("div",{"data-gtm-marketing":!0,children:[s.jsxs("div",{"data-gtm-section":"marketingStaff",children:[s.jsx("h4",{className:"gtm-section-heading",children:p(b.gtm.marketingStaffHeading,n)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:p(b.devteam.groupY1,n)})]}),s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:p(b.gtm.colRole,n)}),s.jsx("span",{className:"devteam-colhead",children:p(b.devteam.colSalary,n)}),Or.map(g=>s.jsx("span",{className:"devteam-colhead",children:g.toUpperCase()},g))]}),wd.map(g=>{const x=`gtm.marketing.staff.${g.role}`;return s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-role":x,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:n==="en"?g.roleEn:g.roleZh}),s.jsx(Wl,{driver:c.get(`${x}.salary`),value:t[`${x}.salary`],lang:n,violations:r,onChange:l}),Or.map(v=>s.jsx(Wl,{driver:c.get(`${x}.headcount.${v}`),value:t[`${x}.headcount.${v}`],lang:n,violations:r,onChange:l},v))]},g.role)}),s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-marketing-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:p(b.gtm.marketingSubtotal,n)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),Or.map((g,x)=>s.jsx(Nm,{attrs:{"data-gtm-subtotal-cell":g},value:m.marketingTotal[x]??0,pending:!m.ok},g))]})]})]}),s.jsxs("div",{"data-gtm-section":"marketingBudget",children:[s.jsx("h4",{className:"gtm-section-heading",children:p(b.gtm.marketingBudgetHeading,n)}),s.jsx(H5,{rows:f,values:t,filled:a,lang:n,violations:r,onChange:l})]}),s.jsx(Tx,{planId:e,slot:"marketing",strategyId:"gtm.marketing.strategyNote",title:p(b.gtm.marketingStrategyTitle,n),ask:p(b.gtm.marketingStrategyAsk,n),filled:a,lang:n,onChange:l})]})}const si="gtm.marketing.budget.method",B5="gtm.marketing.budget.manual";function H5({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const w of e)w.kind==="single"?l.set(w.driver.id,w.driver):w.series.base===B5&&(c=w.series);const f=l.get(si),m=l.get("gtm.marketing.budget.pctOfRevenue"),g=l.get("gtm.marketing.budget.floor"),x=String(n[si]??"N")!=="Y",v=r.filter(w=>w.driverId===si&&w.level==="error"),S=r.filter(w=>w.driverId===si&&w.level==="warning");return s.jsxs("div",{"data-gtm-budget-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":si,"data-gtm-budget-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:p(f.label,a)})}),s.jsx("p",{className:"field-question",children:p(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":p(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"system",checked:x,onChange:()=>i(si,"N")}),s.jsx("span",{children:p(b.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"manual",checked:!x,onChange:()=>i(si,"Y")}),s.jsx("span",{children:p(b.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[v.map(w=>s.jsx("p",{className:"msg-error",children:p(w.message,a)},w.ruleId)),S.map(w=>s.jsx("p",{className:"msg-warning",children:p(w.message,a)},w.ruleId))]})]}),x?s.jsxs(s.Fragment,{children:[m!==void 0&&s.jsx(go,{driver:m,value:n[m.id]??m.default,lang:a,violations:r.filter(w=>w.driverId===m.id),onChange:w=>i(m.id,w),noSlider:!0}),g!==void 0&&s.jsx(go,{driver:g,value:n[g.id]??g.default,lang:a,violations:r.filter(w=>w.driverId===g.id),onChange:w=>i(g.id,w),noSlider:!0})]}):c!==void 0&&s.jsx(P0,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:p(b.gtm.budgetHeading,a)})]})}function L5({unit:e,lang:n}){return s.jsx(Mi,{className:"wizard-card gtm-guide",children:s.jsxs("div",{"data-gtm-guide":!0,"data-gtm-guide-unit":e.id,children:[s.jsx("h4",{children:p(e.title,n)}),s.jsxs("p",{className:"hint",children:[e.runtimeMinutes," ",p(b.unit.runtime,n)]}),s.jsx("p",{children:p(e.learningOutcome,n)})]})})}function $5(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function q5({topicId:e,lang:n}){const[t,a]=H.useState(null);H.useEffect(()=>{let i=!1;const l=[];return(async()=>{const c=await Zs(oc(e));let f=aN[e][n];if(c!==void 0)try{const v=JSON.parse(c),S=n==="zh"?v.zh:v.en;typeof S=="string"&&S.length>0&&(f=S)}catch{}const m={guide:f},g=await dt(sc(e));if((g==null?void 0:g.blob)!==void 0){const v=$5(g.blob);v!==""&&l.push(v),m.doc={href:v}}else if((g==null?void 0:g.url)!==void 0)g.url!==""&&(m.doc={href:g.url});else{const v=wm[e];v!==void 0&&(m.doc={href:v})}const x=await dt(lc(e));if(x!==void 0&&(m.video=x),!i)a(m);else for(const v of l)URL.revokeObjectURL(v)})(),()=>{i=!0}},[e,n]);const r=lx[e];return s.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[s.jsx("h3",{children:p(r,n)}),s.jsxs("div",{"data-topic-guide":!0,children:[s.jsx("p",{className:"tutorial-label",children:p(b.tutorial.guideHeading,n)}),s.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&s.jsxs("div",{"data-topic-doc-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:p(b.tutorial.docHeading,n)}),s.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:p(b.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&s.jsxs("div",{"data-topic-video-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:p(b.tutorial.videoHeading,n)}),s.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>zd(t.video),children:p(b.tutorial.playVideo,n)})]})]})}const zx=[1,2,3],Y5={1:b.sessions.s1,2:b.sessions.s2,3:b.sessions.s3};function P5({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return s.jsxs("nav",{className:"session-nav","aria-label":p(b.a11y.mainNav,n),children:[s.jsx("ol",{className:"session-list",children:zx.map(i=>s.jsx("li",{children:s.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[p(Y5[i],n),t.has(i)&&s.jsxs("span",{className:"session-flag",children:[" · ",p(b.nav.blocked,n)]})]})},i))}),s.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?p(b.nav.blocked,n):""})]})}const fg=new Map;function I5(e){const n=fg.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return fg.set(e.test,t),t}function K5(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let l;try{l=I5(i)(n,t)}catch(c){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${c instanceof Error?c.message:String(c)}`,en:`Validation rule ${i.id} could not run: ${c instanceof Error?c.message:String(c)}`}});continue}l===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function G5(e,n,t){const a=[];for(const r of e)a.push(...K5(r,n[r],n,t.get(r)));return a}function V5(e){return e.some(n=>n.level==="error")}const hg={1:"product",2:"gtm",3:"operation"},Q5=new Set(["s1.08-rd-investment","s1.09-team-and-span","s1.10-service-cost-to-serve"]),Bu="s1.08-rd-investment",Z5="s1.09-team-and-span",mg="s1.10-service-cost-to-serve",X5=new Set(["s3.02-span-of-control"]),F5={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"},"s3.02-span-of-control":{zh:"支援服務對你生意的角色",en:"The Role of Support & Service to Your Business"}};function pg(e){const n=new Set;for(const t of $i)for(const a of t.items)if(a.lessons.includes(e))for(const r of a.lessons)n.add(r);return[...n]}function vg({tabs:e,activeUnitId:n,lang:t,onPick:a}){return e.length<2?null:s.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var c;const i=F5[r]??((c=qr.find(f=>f.id===r))==null?void 0:c.title)??{zh:r,en:r},l=X5.has(r)&&r!==n;return s.jsx("button",{type:"button",className:l?"unit-tab unit-tab--reserved":"unit-tab","data-unit-tab":r,"aria-current":r===n?"true":void 0,"aria-disabled":l?"true":void 0,onClick:l?void 0:()=>a(r),children:p(i,t)},r)})})}const W5=(()=>{var t;const e={1:"product",2:"gtm",3:"operation"},n={};for(const a of zx){const r=$i.find(c=>c.id===e[a]),i=(t=r==null?void 0:r.items[0])==null?void 0:t.lessons[0],l=i!==void 0?$0(i):void 0;n[a]=(l==null?void 0:l.unitIndex)??0}return n})(),J5={zh:"回選單",en:"Back to menu"};function Hu(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function ah(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function e4({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:l="zh",onLangChange:c=()=>{},onLogout:f,planInfo:m,companyName:g,userName:x,onSave:v,onSaveAs:S}){const[w,C]=H.useState(t),[M,j]=H.useState(n),[E,R]=H.useState(!1),[O,q]=H.useState(()=>{const ve=dc(t).length;return ve===0?0:Math.min(Math.max(a,0),ve-1)}),G=GN(e),F=cx(e),[ee,me]=H.useState(1),ce=Math.min(ee,F.bundling.streamCount),[Ze,sn]=H.useState(1),vn=Math.min(Ze,F.bundling.streamCount),en=H.useMemo(()=>{var ve;return((ve=q0($i,{progress:M,values:G.values}).sections.find(Ne=>Ne.section.id===hg[w]))==null?void 0:ve.rows)??[]},[M,G.values,w]),Re=H.useMemo(()=>({...nj(),...G.values}),[G.values]),te=H.useMemo(()=>dc(w),[w]),he=H.useMemo(()=>Cy(w),[w]),{rowsFor:W,memberIds:de,advanced:K}=H.useMemo(()=>{const ve=new Map;for(const On of he)ve.set(On.id,On);const Ne=new Set,Pn=new Map;for(const On of te){const Jt=[];for(const ze of On.drivers){const Un=ve.get(ze);Un!==void 0&&(Jt.some(In=>In.id===ze)||Jt.push(Un))}const P=Py[On.id];if(P!==void 0)for(const ze of he)ze.id.startsWith(P)&&!Jt.some(Un=>Un.id===ze.id)&&Jt.push(ze);const se=bo(Jt,he);Pn.set(On.id,se);for(const ze of se){const Un=ze.kind==="series"?ze.series.drivers:[ze.driver];for(const In of Un)Ne.add(In.id)}}return{rowsFor:Pn,memberIds:[...Ne],advanced:oC(w,he,new Set([...Ne,...he.filter(On=>kN(On.id)).map(On=>On.id)]))}},[te,he,w]),re=H.useMemo(()=>kC(F.bundling),[F.bundling]),be=H.useMemo(()=>{const ve=G.values,Ne=se=>{const ze=ve[se];return ze===void 0||ze===""},Pn=new Set,On=Cy(1),Jt=new Map(On.map(se=>[se.id,se]));for(const se of dc(1)){const ze=new Set(se.drivers),Un=new Set(se.drivers),In=se.drivers.map(st=>Jt.get(st)).filter(st=>st!==void 0);for(const st of bo(In,On)){const Xa=st.kind==="series"?st.series.drivers:[st.driver];for(const Ir of Xa)ze.has(Ir.id)||Un.add(Ir.id)}for(const st of Un)Pn.add(st)}for(const se of re)Pn.add(se);const P={};for(const se of Pn){const ze=/^product\.stream\.([123])\./.exec(se);ze!==null&&Ne(se)&&(P[Number(ze[1])]=!0)}return P},[G.values,re]),Ie=H.useMemo(()=>{const ve=new Map;for(const Ne of he)ve.set(Ne.id,Ne.sanityRules);return ve},[he]),qe=H.useMemo(()=>G5([...new Set([...de,...K.map(ve=>ve.id),...re])],Re,Ie),[de,K,re,Re,Ie]),nn=H.useMemo(()=>V5(qe)?new Set([w]):new Set,[qe,w]),Yn=H.useMemo(()=>({values:Re}),[Re]),fn=Y0(Yn),it=H.useRef(w);H.useEffect(()=>{it.current!==w&&(it.current=w,q(W5[w]??0))},[w]);const ae=te[O],En=(ae!==void 0?W.get(ae.id):void 0)??[],Et=(()=>{const ve=ae!==void 0?M[ae.id]??"todo":"todo";return ve in rh?ve:"todo"})(),{dirty:pe,save:ye}=G;H.useEffect(()=>{pe&&ye().catch(()=>{})},[pe,ye]);const ke=G.flushPending;H.useEffect(()=>()=>{ke()},[ke]);const ne=H.useCallback(ve=>{(async()=>{try{await G.save()}catch{}ve()})()},[G]),De=H.useCallback(ve=>{j(Ne=>{const Pn={...Ne,...ve};return L0(e,{tutorialProgress:Pn}),Pn})},[e]),hn=H.useCallback((ve,Ne)=>De({[ve]:Ne}),[De]),_n=H.useMemo(()=>({lessonsFor(ve){const Ne=new Set;for(const Pn of ve)for(const On of Fj(Pn))Ne.add(On);return qr.filter(Pn=>Ne.has(Pn.id))},progress:M,onMark:hn}),[M,hn]),xe=H.useCallback(ve=>{R(!1),C(ve),De({[mj]:String(ve)})},[De]),Pr=H.useCallback(ve=>{const Ne=$0(ve);Ne!==void 0&&(i??(()=>{}))(Ne)},[i]),Za=ae!==void 0&&(ae.id===ha||ae.id===Ma||ae.id in Py),mt=ae!==void 0&&Q5.has(ae.id),Ye=w===2&&ae!==void 0&&jm[ae.id]!==void 0,Lt=Za&&ae!==void 0?rN[ae.id]??[]:[];return s.jsxs("div",{className:Za||Ye?"shell shell--full":"shell",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("span",{className:"shell-brand",children:p(b.brand,l)}),s.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:p(b.home.designedBy,l)}),s.jsx(ko,{companyName:g,userName:x})]}),s.jsx("span",{className:"header-spacer"}),r!==void 0&&s.jsx(Ri,{onClick:r,children:p(J5,l)}),m!==void 0&&s.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:s.jsx(AN,{lang:l,name:m.name,version:m.version,compact:!0,completion:{preparedByName:m.preparedByName,preparedByTitle:m.preparedByTitle},onSave:v!==void 0?ve=>ne(()=>v(ve)):void 0,onSaveAs:S!==void 0?ve=>ne(()=>S(ve)):void 0,saveError:G.error??F.error??null,lastSavedAt:G.lastSavedAt,filledCount:Object.keys(G.values).length})}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[p(b.language,l),s.jsxs("select",{id:"wizard-lang",value:l,onChange:ve=>c(ve.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-wizard-logout":!0,onClick:f,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:p(b.home.logout,l)})]}),m!==void 0&&s.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[m.name,m.version!==void 0?` · v${m.version}`:""]}),s.jsx(P5,{current:w,lang:l,blocked:nn,onGo:xe}),en.length>0&&s.jsx(_N,{sectionId:hg[w],rows:en,current:{session:w,unitIndex:O},lang:l,onJump:i??(()=>{})}),s.jsxs("main",{className:"shell-main wizard-main",children:[E?s.jsx(a4,{lang:l,projection:fn,onRestart:()=>xe(1)}):Ye?s.jsx(A5,{planId:e,tab:jm[ae.id]??"network",lang:l,values:Re,filled:G.values,violations:qe,teaching:_n,sessionDrivers:he,streamCount:F.bundling.streamCount,activeStream:vn,onSelectStream:sn,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):Za?s.jsxs(s.Fragment,{children:[ae!==void 0&&s.jsx(vg,{tabs:pg(ae.id),activeUnitId:ae.id,lang:l,onPick:Pr}),s.jsxs("div",{className:(ae==null?void 0:ae.id)===ha?"rs-layout rs-layout--tree":(ae==null?void 0:ae.id)===Ma||mt?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:p(ae.title,l)}),ae.id===ha||ae.id===Ma||ae.id===Bu?s.jsx(n4,{unitId:ae.id,lang:l,...ae.id===Bu?{label:b.tir.lessonRnD}:{}}):s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",p(b.unit.runtime,l)," ·"," ",p(rh[Et],l)]})]}),s.jsxs(Mi,{className:"wizard-card",children:[(ae==null?void 0:ae.id)===Bu?s.jsx(mC,{rows:En,values:Re,filled:G.values,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):(ae==null?void 0:ae.id)===Z5?s.jsx(ig,{planId:e,rows:En,values:Re,filled:G.values,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):(ae==null?void 0:ae.id)===mg?s.jsx(ig,{group:ag,planId:e,rows:En,values:Re,filled:G.values,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):(ae==null?void 0:ae.id)===Ma?s.jsx(OC,{planId:e,lang:l,values:Re,filled:G.values,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne),bundlingState:F,activeStream:ce,onSelectStream:me,sessionDrivers:he,unfilledStreams:be}):(ae==null?void 0:ae.id)===ha?s.jsx(cC,{planId:e,lang:l,values:Re,onChange:(ve,Ne)=>G.setValue(ve,Ne),bundlingState:F,unfilledStreams:be}):s.jsx(fi,{rows:En,values:Re,filled:G.values,lang:l,violations:qe,teaching:_n,onChange:(ve,Ne)=>G.setValue(ve,Ne)}),En.length===0&&(ae==null?void 0:ae.id)!==ha&&(ae==null?void 0:ae.id)!==Ma&&s.jsx("p",{className:"hint",children:p(b.form.noUnitDrivers,l)})]}),s.jsx(Gy,{drivers:K,values:Re,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)})]}),(ae==null?void 0:ae.id)===ha&&s.jsx(gC,{bundling:F.bundling,values:Re,lang:l}),(ae==null?void 0:ae.id)===Ma&&s.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:p(b.pricing.chartsHeading,l)}),s.jsx(DC,{lang:l,values:Re,filled:G.values,bundling:F.bundling,sessionDrivers:he,activeStream:ce})]}),mt&&s.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:p(b.tir.chartsHeading,l)}),(ae==null?void 0:ae.id)===Bu?s.jsx(BC,{lang:l,values:Re,filled:G.values,projection:fn}):s.jsx(u5,{lang:l,values:Re,group:(ae==null?void 0:ae.id)===mg?ag:void 0})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((ae==null?void 0:ae.id)===ha||(ae==null?void 0:ae.id)===Ma||mt)&&s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:p(b.tree.tutorialHeading,l)}),Lt.map(ve=>s.jsx(q5,{topicId:ve,lang:l},ve)),ae!==void 0&&!mt&&ae.id!==ha&&ae.id!==Ma&&s.jsx(xo,{lang:l,projection:fn})]})]})]}):s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsx(vg,{tabs:pg(ae.id),activeUnitId:ae.id,lang:l,onPick:Pr}),ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:p(ae.title,l)}),s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",p(b.unit.runtime,l)," ·"," ",p(rh[Et],l)]})]}),s.jsxs(Mi,{className:"wizard-card",children:[s.jsx(fi,{rows:En,values:Re,filled:G.values,lang:l,violations:qe,teaching:_n,onChange:(ve,Ne)=>G.setValue(ve,Ne)}),En.length===0&&(ae==null?void 0:ae.id)!==ha&&(ae==null?void 0:ae.id)!==Ma&&s.jsx("p",{className:"hint",children:p(b.form.noUnitDrivers,l)})]}),s.jsx(Gy,{drivers:K,values:Re,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)})]}),s.jsx("aside",{className:"wizard-summary","aria-label":p(b.a11y.summaryRegion,l),children:!Za&&!Ye&&s.jsx(xo,{lang:l,projection:fn})})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:p(b.localFirst,l)})})]})}const rh={todo:b.unit.todo,read:b.unit.read,done:b.unit.done};function n4({unitId:e,lang:n,label:t}){const[a,r]=H.useState(void 0);return H.useEffect(()=>{let i=!1;return(async()=>{const l=await dt(Ml(e));i||r(c=>(c==null?void 0:c.url)===(l==null?void 0:l.url)&&(c==null?void 0:c.blob)===(l==null?void 0:l.blob)?c:l)})(),()=>{i=!0}}),s.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&zd(a)},style:{fontSize:12,padding:"2px 10px"},children:p(t??b.unit.lessonVideo,n)})}function xo({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return s.jsxs(Mi,{className:"summary-card",children:[s.jsx("h2",{children:p(b.summary.title,e)}),r!==null&&s.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[p(b.summary.error,e),": ",r]}),r===null&&t===null&&a&&s.jsx("p",{role:"status","aria-live":"polite",children:p(b.summary.computing,e)}),r===null&&t===null&&!a&&s.jsx("p",{role:"status","aria-live":"polite",children:p(b.summary.waiting,e)}),t!==null&&s.jsx(t4,{lang:e,result:t})]})}function t4({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:p(b.summary.revenue,e),value:Hu(n.annual.revenue[0]??0,e)},{label:p(b.summary.grossProfit,e),value:Hu(n.annual.grossProfit[0]??0,e)},{label:p(b.summary.ebitda,e),value:Hu(n.annual.ebitda[0]??0,e)},{label:p(b.summary.cashTrough,e),value:Hu(t,e)},{label:p(b.summary.runway,e),value:a>0?p(b.summary.months,e).replace("{n}",String(a)):p(b.summary.never,e)}];return s.jsx("dl",{className:"summary-rows",children:r.map(i=>s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:i.label}),s.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function a4({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return s.jsxs(Mi,{labelledBy:a,className:"wizard-card finish-card",children:[s.jsx("h2",{id:a,children:p(b.finish.title,e)}),s.jsx("p",{children:p(b.finish.lede,e)}),r!==null&&s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:p(b.summary.year,e)}),s.jsx("th",{scope:"col",children:p(b.summary.revenue,e)}),s.jsx("th",{scope:"col",children:p(b.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:p(b.summary.ebitda,e)})]})}),s.jsx("tbody",{children:r.annual.revenue.map((i,l)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(b.summary.yearN,e).replace("{n}",String(l+1))}),s.jsx("td",{className:"tabular",children:ah(r.annual.revenue[l]??0,e)}),s.jsx("td",{className:"tabular",children:ah(r.annual.grossProfit[l]??0,e)}),s.jsx("td",{className:"tabular",children:ah(r.annual.ebitda[l]??0,e)})]},l))})]})}),s.jsx("h3",{children:p(b.finish.nextSteps,e)}),s.jsxs("ul",{children:[s.jsx("li",{children:p(b.finish.step1,e)}),s.jsx("li",{children:p(b.finish.step2,e)}),s.jsx("li",{children:p(b.finish.step3,e)})]}),s.jsx(Ri,{disabled:!0,hint:p(b.finish.exportPlaceholder,e),children:p(b.finish.exportPlaceholder,e)}),s.jsx(Ri,{onClick:t,children:p(b.finish.restart,e)})]})}function rs(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function mi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function r4({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const l=Y0({values:e}),c=l.result;return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:p(b.tools.simulation,n)}),s.jsx(ko,{companyName:r,userName:i})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(Ri,{onClick:t,children:p(b.home.backToMenu,n)}),a&&s.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:p(b.home.logout,n)})]}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:p(b.simulation.hint,n)}),s.jsx(xo,{lang:n,projection:l}),l.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[p(b.summary.error,n),": ",l.error]}),s.jsx("h2",{style:{marginTop:20},children:p(b.simulation.tableHeading,n)}),c!==null&&s.jsx(Ex,{lang:n,result:c}),c===null&&s.jsx("p",{role:"status","aria-live":"polite",children:l.loading?p(b.summary.computing,n):p(b.summary.waiting,n)}),s.jsx("h2",{style:{marginTop:20},children:p(b.simulation.curves,n)}),c!==null&&s.jsx(jx,{lang:n,result:c})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:p(b.home.footer,n)})})]})}function Ex({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return s.jsxs("div",{className:"wide-scroll",children:[s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:p(b.summary.year,e)}),s.jsx("th",{scope:"col",children:p(b.summary.revenue,e)}),s.jsx("th",{scope:"col",children:p(b.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:p(b.summary.ebitda,e)}),s.jsx("th",{scope:"col",children:p(b.simulation.cumCash,e)})]})}),s.jsx("tbody",{children:n.annual.revenue.map((a,r)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(b.summary.yearN,e).replace("{n}",String(r+1))}),s.jsx("td",{className:"tabular",children:mi(n.annual.revenue[r]??0,e)}),s.jsx("td",{className:"tabular",children:mi(n.annual.grossProfit[r]??0,e)}),s.jsx("td",{className:"tabular",children:mi(n.annual.ebitda[r]??0,e)}),s.jsx("td",{className:"tabular",children:mi(t(r),e)})]},r))})]}),s.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[p(b.summary.cashTrough,e),"：",rs(Math.min(...n.annual.cumCashflow),e)]})]})}function jx({lang:e,result:n}){const t=[{label:p(b.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:p(b.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:p(b.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:p(b.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,l=t.flatMap(v=>v.points),c=Math.min(...l),m=Math.max(...l)-c||1,g=(v,S)=>i+v/Math.max(1,S-1)*(a-2*i),x=v=>r-i-(v-c)/m*(r-2*i);return s.jsxs("div",{"data-curve-chart":!0,children:[s.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(v=>s.jsx("polyline",{points:v.points.map((S,w)=>`${g(w,v.points.length)},${x(S)}`).join(" "),fill:"none",stroke:v.color,strokeWidth:2},v.label))}),s.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(v=>s.jsx("span",{style:{color:v.color},children:v.label},v.label))})]})}const Lu=["l1","l2","l3"],yg=[{slot:"dev",id:"product.dev.strategyNote"},{slot:"support",id:"product.support.strategyNote"},{slot:"network",id:"gtm.network.strategyNote"},{slot:"staffing",id:"gtm.salesStaffing.strategyNote"},{slot:"marketing",id:"gtm.marketing.strategyNote"}];function i4({plan:e,lang:n,companyName:t,userName:a}){const[r,i]=H.useState({});H.useEffect(()=>{let m=!0;const g=x=>typeof URL.createObjectURL=="function"?URL.createObjectURL(x):"";for(const{slot:x}of yg)Q2(e.id,x).then(v=>{!m||(v==null?void 0:v.blob)===void 0||v.name===void 0||i(S=>({...S,[x]:{name:v.name??"",url:g(v.blob)}}))});return()=>{m=!1}},[e.id]);const l=e.company?e.company:t,c=e.owner?e.owner:a,f=e.savedAt??e.updatedAt;return s.jsxs("section",{"data-bp-strategy":!0,style:{marginTop:12},children:[s.jsx("p",{className:"hint",children:p(b.gtm.bpHint,n)}),s.jsxs("section",{"data-bp-strategy-identity":!0,children:[s.jsx("h2",{children:p(b.reporting.infoHeading,n)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reporting.planName,n)}),s.jsxs("dd",{children:[e.name,e.version!==void 0&&e.version!==""?s.jsxs(s.Fragment,{children:[" ","— ",p(b.version.label,n)," ",e.version,e.versionNote!==void 0&&e.versionNote!==""?`（${e.versionNote}）`:""]}):null]})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reporting.company,n)}),s.jsx("dd",{children:l??p(b.reporting.notFilled,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.startup.name,n)}),s.jsx("dd",{children:c??p(b.reporting.notFilled,n)})]}),e.preparedByName?s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.gtm.bpPreparedBy,n)}),s.jsx("dd",{children:e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName})]}):null,f?s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.gtm.bpSavedAt,n)}),s.jsx("dd",{children:new Date(f).toLocaleString()})]}):null]})]}),yg.map(({slot:m,id:g})=>{const x=Mo.find(w=>w.id===g),v=e.values[g],S=r[m];return s.jsxs("section",{"data-bp-strategy-item":m,style:{marginTop:16},children:[s.jsx("h3",{children:x!==void 0?p(x.label,n):g}),typeof v=="string"&&v!==""&&v!=="—"?s.jsx("p",{"data-bp-strategy-note":m,style:{whiteSpace:"pre-wrap"},children:v}):s.jsx("p",{"data-bp-strategy-empty":!0,className:"hint",children:p(b.gtm.bpUnfilled,n)}),S!==void 0?s.jsx("p",{children:s.jsx("a",{"data-bp-strategy-file-link":!0,href:S.url,download:S.name,children:S.name})}):s.jsx("p",{className:"hint","data-bp-strategy-file-empty":!0,children:p(b.gtm.fileEmpty,n)})]},m)})]})}function s4({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:l}){const c=q0($i,{progress:e.tutorialProgress,values:e.values}),f=Y0({values:e.values}),m=Mo.filter(w=>e.values[w.id]!==void 0),g=f.result,x=a===void 0,v=p(a===void 0?b.tools.reporting:b.reports[a],n),S=s.jsx("p",{role:"status","aria-live":"polite",children:f.loading?p(b.summary.computing,n):p(b.summary.waiting,n)});return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:v}),s.jsx(ko,{companyName:i,userName:l})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(Ri,{onClick:t,children:p(b.home.backToMenu,n)}),r&&s.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:p(b.home.logout,n)})]}),x&&s.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[s.jsx("h2",{children:p(b.reporting.infoHeading,n)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reporting.planName,n)}),s.jsx("dd",{children:e.name!==""?e.name:p(b.reporting.notFilled,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reporting.company,n)}),s.jsx("dd",{children:e.company?e.company:p(b.reporting.notFilled,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reporting.preparedBy,n)}),s.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:p(b.reporting.notFilled,n)})]}),e.version!==void 0&&s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.version.label,n)}),s.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[s.jsx(xo,{lang:n,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[p(b.summary.error,n),": ",f.error]})]}),(x||a==="kpi")&&s.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[s.jsx("h2",{children:p(b.reporting.progressHeading,n)}),s.jsxs("p",{children:[p(b.home.totalProgress,n)," ",s.jsxs("strong",{children:[c.overallDone," / ",c.overallTotal]}),"（",c.overallPct,"%）"]})]}),x&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[s.jsx("h2",{children:p(b.reporting.figuresHeading,n)}),s.jsx(xo,{lang:n,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[p(b.summary.error,n),": ",f.error]})]}),a==="projection"&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{style:{marginTop:20},children:p(b.simulation.tableHeading,n)}),g!==null?s.jsx(Ex,{lang:n,result:g}):S,s.jsx("h2",{style:{marginTop:20},children:p(b.simulation.curves,n)}),g!==null&&s.jsx(jx,{lang:n,result:g})]}),a==="investment"&&s.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:g===null?S:s.jsxs(s.Fragment,{children:[s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reportMetrics.irr,n)}),s.jsx("dd",{className:"tabular",children:g.metrics.irr===null?"—":`${(g.metrics.irr*100).toFixed(1)}%`})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reportMetrics.payback,n)}),s.jsx("dd",{className:"tabular",children:p(b.summary.months,n).replace("{n}",mi(g.metrics.paybackMonths,n))})]})]}),s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),Lu.map(w=>s.jsx("th",{scope:"col",children:w.toUpperCase()},w))]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(b.reportMetrics.npv,n)}),Lu.map(w=>s.jsx("td",{className:"tabular",children:rs(g.metrics.npv[w],n)},w))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(b.reportMetrics.ev,n)}),Lu.map(w=>s.jsx("td",{className:"tabular",children:rs(g.metrics.enterpriseValue[w],n)},w))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(b.reportMetrics.tvs,n)}),Lu.map(w=>s.jsx("td",{className:"tabular",children:`${(g.metrics.terminalValueShare[w]*100).toFixed(1)}%`},w))]})]})]})}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:p(b.reportMetrics.tiersHint,n)})]})}),a==="customers"&&s.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:g===null?S:s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),g.metrics.cac.map((w,C)=>s.jsx("th",{scope:"col",children:p(b.summary.yearN,n).replace("{n}",String(C+1))},C))]})}),s.jsx("tbody",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(b.reportMetrics.cac,n)}),g.metrics.cac.map((w,C)=>s.jsx("td",{className:"tabular",children:Number.isNaN(w)?"—":rs(w,n)},C))]})})]})}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reportMetrics.ltv,n)}),s.jsx("dd",{className:"tabular",children:g.metrics.ltv===null?"—":rs(g.metrics.ltv,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reportMetrics.ltvToCac,n)}),s.jsx("dd",{className:"tabular",children:g.metrics.ltvToCac===null?"—":g.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&s.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:g===null?S:s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.summary.runway,n)}),s.jsx("dd",{className:"tabular",children:g.metrics.runwayMonths>0?p(b.summary.months,n).replace("{n}",mi(g.metrics.runwayMonths,n)):p(b.summary.never,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:p(b.reportMetrics.peakFunding,n)}),s.jsx("dd",{className:"tabular",children:rs(g.metrics.peakFunding,n)})]})]})}),a==="strategy"&&s.jsx(i4,{plan:e,lang:n,companyName:i,userName:l}),x&&s.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[s.jsx("h2",{children:p(b.reporting.driversHeading,n)}),m.length===0?s.jsx("p",{children:p(b.reporting.noDrivers,n)}):s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:p(b.form.driverLabel,n)}),s.jsx("th",{scope:"col",children:p(b.summary.year,n)})]})}),s.jsx("tbody",{children:m.map(w=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:p(w.label,n)}),s.jsx("td",{className:"tabular",children:l4(e.values[w.id],n)})]},w.id))})]})})]})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:p(b.home.footer,n)})})]})}function l4(e,n){return typeof e=="number"?mi(e,n):String(e)}function o4(){const[e,n]=H.useState(null),[t,a]=H.useState(null),[r,i]=H.useState(null),[l,c]=H.useState(null),[f,m]=H.useState(void 0),g=()=>{(async()=>{const K=await dt(ic);(K==null?void 0:K.blob)!==void 0&&typeof URL.createObjectURL=="function"?m(URL.createObjectURL(K.blob)):m(void 0)})()},[x,v]=H.useState(void 0),[S,w]=H.useState([]),[C,M]=H.useState(!1),[j,E]=H.useState(()=>oj()),R=K=>{E(K),ky(K),r!==null&&rj(r,K)},O=rx,q=K=>(async()=>{try{i(K),M(!1);const re=await kl(K),be=(re==null?void 0:re.role)==="admin";c(be?"admin":"user"),v(re==null?void 0:re.company),(re==null?void 0:re.lang)!==void 0&&re.lang!==j&&(E(re.lang),ky(re.lang)),await ej();const qe=(await ma()).filter(nn=>nn.savedAt!==void 0&&(!nn.owner||nn.owner===K))[0]??await Kf(p(b.brand,(re==null?void 0:re.lang)??j),K,(re==null?void 0:re.company)!==void 0?re.company:void 0);n(qe),w(await ma()),vn(),g(),me(be?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(O,JSON.stringify({username:K}))}catch(re){a(re instanceof Error?re.message:String(re))}})(),G=H.useRef(!1);H.useEffect(()=>{G.current||(G.current=!0,(async()=>{const K=localStorage.getItem(O);if(K===null)return;let re="";try{re=JSON.parse(K).username??""}catch{localStorage.removeItem(O);return}if(re===""){localStorage.removeItem(O);return}if(await kl(re)===void 0){localStorage.removeItem(O);return}await q(re)})())},[]);const F=()=>{localStorage.removeItem(O),i(null),c(null),me({kind:"menu"})},[ee,me]=H.useState({kind:"menu"}),[ce,Ze]=H.useState({intro:!1,modules:{},handouts:{}}),sn=async()=>{const K=await dt(G2)!==void 0,re={};for(const Ie of yo)re[Ie.id]=await dt(V2(Ie.id))!==void 0;const be={};for(const Ie of yo)be[Ie.id]=await dt(Fl(Ie.id))!==void 0;return{intro:K,modules:re,handouts:be}},vn=()=>{sn().then(Ze)},[en,Re]=H.useState(void 0),te=()=>{Zs("disclaimer").then(Re)},he=K=>{(async()=>{const re=await dt(K);re!==void 0&&zd(re)})()},W=K=>{(async()=>{const re=await dt(Fl(K));if((re==null?void 0:re.blob)!==void 0&&typeof URL.createObjectURL=="function"){const be=URL.createObjectURL(re.blob),Ie=document.createElement("a");Ie.href=be,Ie.download=`${K}.pdf`,document.body.appendChild(Ie),Ie.click(),Ie.remove(),URL.revokeObjectURL(be)}})()},de=()=>{vn(),te(),g(),(async()=>{if(r!==null){const K=await kl(r);v(K==null?void 0:K.company)}})()};return H.useEffect(()=>{vn(),te(),g()},[]),ee.kind==="admin"?s.jsx(sN,{lang:j,onBack:()=>me({kind:"menu"}),onChanged:de,onLogout:F,userName:r??"",companyName:x}):r===null?s.jsx(lj,{lang:j,logoUrl:f,onSignedIn:K=>{q(K)}}):t!==null?s.jsxs("div",{className:"shell",children:[s.jsx("main",{className:"shell-main",children:s.jsx("p",{className:"msg-error",role:"alert",children:t})}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:b.localFirst.zh})})]}):e===null?s.jsx("div",{className:"shell",children:s.jsx("main",{className:"shell-main",children:s.jsx("p",{role:"status","aria-live":"polite",children:b.summary.computing.zh})})}):ee.kind==="wizard"?s.jsx(e4,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ee.target.session,initialUnit:ee.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:x,userName:r??"",onSave:K=>{(async()=>{const re=await L0(e.id,K!==void 0?{preparedByName:K.preparedByName,preparedByTitle:K.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});re!==void 0&&n(re),w(await ma())})()},onSaveAs:K=>{(async()=>{const re=await FE(e,K);w(await ma()),n(re)})()},onExit:()=>{(async()=>{await Gc();const K=await uc(e.id);K!==void 0&&n(K),w(await ma()),me({kind:"menu"})})()},onJump:K=>{(async()=>{await Gc();const re=await uc(e.id);re!==void 0&&n(re),me({kind:"wizard",target:K})})()},lang:j,onLangChange:R,onLogout:F},`${String(e.id)}:${String(ee.target.session)}:${String(ee.target.unitIndex)}`):ee.kind==="simulation"||ee.kind==="reporting"?ee.kind==="simulation"?s.jsx(r4,{values:e.values,lang:j,onBack:()=>me({kind:"menu"}),onLogout:F,companyName:x,userName:r??""}):s.jsx(s4,{plan:e,lang:j,section:ee.section,onBack:()=>me({kind:"menu"}),onLogout:F,companyName:x,userName:r??""}):s.jsx(nN,{progress:e.tutorialProgress,values:e.values,lang:j,onLangChange:R,companyName:x,userName:r??"",planOpened:C,isAdmin:l==="admin",logoUrl:f,onOpenItem:K=>me({kind:"wizard",target:K}),onOpenTool:K=>me({kind:K}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:S.filter(K=>K.savedAt!==void 0&&(!K.owner||K.owner===r)).map(K=>({id:K.id,name:K.name,version:K.version,updatedAt:K.updatedAt,versionFamilyId:K.versionFamilyId,versionNote:K.versionNote,preparedByName:K.preparedByName})),onLogout:F,onSwitchPlan:K=>{(async()=>{const re=await uc(K);re!==void 0&&(n(re),M(!0))})()},onNewPlan:K=>{(async()=>{const re=r!==null?await kl(r):void 0,be=await Kf(K.name,r??void 0,re==null?void 0:re.company,{version:K.version.trim()!==""?K.version.trim():"0.0",versionNote:K.usage,preparedByName:K.completedBy,saved:!0});w(await ma()),n(be),M(!0)})()},onDeletePlan:(K,re)=>(async()=>{if(!await J2(r??"",re))return!1;const Ie=(e==null?void 0:e.id)===K;await WE(K);const qe=await ma();if(w(qe),Ie){const Yn=qe.filter(fn=>fn.savedAt!==void 0&&(!fn.owner||fn.owner===r))[0]??await Kf(p(b.brand,j),r??void 0,x!==void 0&&x!==""?x:void 0);n(Yn)}return!0})(),mediaHasVideo:ce,onPlayVideo:he,mediaHasHandout:ce.handouts,onOpenHandout:W,onOpenAdmin:()=>me({kind:"admin"}),onOpenReport:K=>me({kind:"reporting",section:K}),disclaimer:en})}typeof document<"u"&&Nz(Tz,document);const Nx=document.getElementById("root");if(Nx===null)throw new Error("main: #root is missing from index.html");wz.createRoot(Nx).render(s.jsx(H.StrictMode,{children:s.jsx(o4,{})}));export{G0 as C,zm as E,Xc as M,Di as S,S4 as a,w4 as b,PC as c,Fc as d,K0 as e,IC as f,ZC as g,bx as h,Sx as i,Ed as j,KC as k,Ke as n,VC as p,Bo as r,T4 as s,QC as u,Wn as z};
