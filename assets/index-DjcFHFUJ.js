var HS=Object.defineProperty;var LS=(e,n,t)=>n in e?HS(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Ki=(e,n,t)=>LS(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var _p=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function $S(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var fg={exports:{}},Zc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qS=Symbol.for("react.transitional.element"),YS=Symbol.for("react.fragment");function hg(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:qS,type:e,key:a,ref:n!==void 0?n:null,props:t}}Zc.Fragment=YS;Zc.jsx=hg;Zc.jsxs=hg;fg.exports=Zc;var s=fg.exports,mg={exports:{}},Ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zm=Symbol.for("react.transitional.element"),PS=Symbol.for("react.portal"),IS=Symbol.for("react.fragment"),KS=Symbol.for("react.strict_mode"),VS=Symbol.for("react.profiler"),GS=Symbol.for("react.consumer"),QS=Symbol.for("react.context"),ZS=Symbol.for("react.forward_ref"),XS=Symbol.for("react.suspense"),FS=Symbol.for("react.memo"),pg=Symbol.for("react.lazy"),WS=Symbol.for("react.activity"),JS=Symbol.for("react.view_transition"),Op=Symbol.iterator;function ew(e){return e===null||typeof e!="object"?null:(e=Op&&e[Op]||e["@@iterator"],typeof e=="function"?e:null)}var vg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yg=Object.assign,gg={};function Vs(e,n,t){this.props=e,this.context=n,this.refs=gg,this.updater=t||vg}Vs.prototype.isReactComponent={};Vs.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Vs.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function bg(){}bg.prototype=Vs.prototype;function jm(e,n,t){this.props=e,this.context=n,this.refs=gg,this.updater=t||vg}var Cm=jm.prototype=new bg;Cm.constructor=jm;yg(Cm,Vs.prototype);Cm.isPureReactComponent=!0;var Ap=Array.isArray;function th(){}var cn={H:null,A:null,T:null,S:null},xg=Object.prototype.hasOwnProperty;function Nm(e,n,t){var a=t.ref;return{$$typeof:zm,type:e,key:n,ref:a!==void 0?a:null,props:t}}function nw(e,n){return Nm(e.type,n,e.props)}function _m(e){return typeof e=="object"&&e!==null&&e.$$typeof===zm}function tw(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Rp=/\/+/g;function sf(e,n){return typeof e=="object"&&e!==null&&e.key!=null?tw(""+e.key):n.toString(36)}function aw(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(th,th):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ji(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case zm:case PS:l=!0;break;case pg:return l=e._init,Ji(l(e._payload),n,t,a,r)}}if(l)return r=r(e),l=a===""?"."+sf(e,0):a,Ap(r)?(t="",l!=null&&(t=l.replace(Rp,"$&/")+"/"),Ji(r,n,t,"",function(m){return m})):r!=null&&(_m(r)&&(r=nw(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Rp,"$&/")+"/")+l)),n.push(r)),1;l=0;var c=a===""?".":a+":";if(Ap(e))for(var f=0;f<e.length;f++)a=e[f],i=c+sf(a,f),l+=Ji(a,n,t,i,r);else if(f=ew(e),typeof f=="function")for(e=f.call(e),f=0;!(a=e.next()).done;)a=a.value,i=c+sf(a,f++),l+=Ji(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Ji(aw(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return l}function ou(e,n,t){if(e==null)return e;var a=[],r=0;return Ji(e,a,"","",function(i){return n.call(t,i,r++)}),a}function rw(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Mp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Sg(e){var n=cn.T,t={};t.types=n!==null?n.types:null,cn.T=t;try{var a=e(),r=cn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(th,Mp)}catch(i){Mp(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),cn.T=n}}function wg(e){var n=cn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Sg(wg.bind(null,e))}var iw={map:ou,forEach:function(e,n,t){ou(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return ou(e,function(){n++}),n},toArray:function(e){return ou(e,function(n){return n})||[]},only:function(e){if(!_m(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ae.Activity=WS;Ae.Children=iw;Ae.Component=Vs;Ae.Fragment=IS;Ae.Profiler=VS;Ae.PureComponent=jm;Ae.StrictMode=KS;Ae.Suspense=XS;Ae.ViewTransition=JS;Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=cn;Ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return cn.H.useMemoCache(e)}};Ae.addTransitionType=wg;Ae.cache=function(e){return function(){return e.apply(null,arguments)}};Ae.cacheSignal=function(){return null};Ae.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=yg({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!xg.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var l=Array(i),c=0;c<i;c++)l[c]=arguments[c+2];a.children=l}return Nm(e.type,r,a)};Ae.createContext=function(e){return e={$$typeof:QS,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:GS,_context:e},e};Ae.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)xg.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var l=arguments.length-2;if(l===1)r.children=t;else if(1<l){for(var c=Array(l),f=0;f<l;f++)c[f]=arguments[f+2];r.children=c}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)r[a]===void 0&&(r[a]=l[a]);return Nm(e,i,r)};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(e){return{$$typeof:ZS,render:e}};Ae.isValidElement=_m;Ae.lazy=function(e){return{$$typeof:pg,_payload:{_status:-1,_result:e},_init:rw}};Ae.memo=function(e,n){return{$$typeof:FS,type:e,compare:n===void 0?null:n}};Ae.startTransition=Sg;Ae.unstable_useCacheRefresh=function(){return cn.H.useCacheRefresh()};Ae.use=function(e){return cn.H.use(e)};Ae.useActionState=function(e,n,t){return cn.H.useActionState(e,n,t)};Ae.useCallback=function(e,n){return cn.H.useCallback(e,n)};Ae.useContext=function(e){return cn.H.useContext(e)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(e,n){return cn.H.useDeferredValue(e,n)};Ae.useEffect=function(e,n){return cn.H.useEffect(e,n)};Ae.useEffectEvent=function(e){return cn.H.useEffectEvent(e)};Ae.useId=function(){return cn.H.useId()};Ae.useImperativeHandle=function(e,n,t){return cn.H.useImperativeHandle(e,n,t)};Ae.useInsertionEffect=function(e,n){return cn.H.useInsertionEffect(e,n)};Ae.useLayoutEffect=function(e,n){return cn.H.useLayoutEffect(e,n)};Ae.useMemo=function(e,n){return cn.H.useMemo(e,n)};Ae.useOptimistic=function(e,n){return cn.H.useOptimistic(e,n)};Ae.useReducer=function(e,n,t){return cn.H.useReducer(e,n,t)};Ae.useRef=function(e){return cn.H.useRef(e)};Ae.useState=function(e){return cn.H.useState(e)};Ae.useSyncExternalStore=function(e,n,t){return cn.H.useSyncExternalStore(e,n,t)};Ae.useTransition=function(){return cn.H.useTransition()};Ae.version="19.3.1";mg.exports=Ae;var H=mg.exports,Tg={exports:{}},Xc={},Eg={exports:{}},zg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(te,he){var W=te.length;te.push(he);e:for(;0<W;){var de=W-1>>>1,K=te[de];if(0<r(K,he))te[de]=he,te[W]=K,W=de;else break e}}function t(te){return te.length===0?null:te[0]}function a(te){if(te.length===0)return null;var he=te[0],W=te.pop();if(W!==he){te[0]=W;e:for(var de=0,K=te.length,re=K>>>1;de<re;){var ge=2*(de+1)-1,Ie=te[ge],qe=ge+1,nn=te[qe];if(0>r(Ie,W))qe<K&&0>r(nn,Ie)?(te[de]=nn,te[qe]=W,de=qe):(te[de]=Ie,te[ge]=W,de=ge);else if(qe<K&&0>r(nn,W))te[de]=nn,te[qe]=W,de=qe;else break e}}return he}function r(te,he){var W=te.sortIndex-he.sortIndex;return W!==0?W:te.id-he.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var l=Date,c=l.now();e.unstable_now=function(){return l.now()-c}}var f=[],m=[],p=1,w=null,g=3,T=!1,x=!1,_=!1,M=!1,N=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,R=typeof setImmediate<"u"?setImmediate:null;function A(te){for(var he=t(m);he!==null;){if(he.callback===null)a(m);else if(he.startTime<=te)a(m),he.sortIndex=he.expirationTime,n(f,he);else break;he=t(m)}}function q(te){if(_=!1,A(te),!x)if(t(f)!==null)x=!0,V||(V=!0,sn());else{var he=t(m);he!==null&&Re(q,he.startTime-te)}}var V=!1,F=-1,ee=5,me=-1;function ce(){return M?!0:!(e.unstable_now()-me<ee)}function Ze(){if(M=!1,V){var te=e.unstable_now();me=te;var he=!0;try{e:{x=!1,_&&(_=!1,z(F),F=-1),T=!0;var W=g;try{n:{for(A(te),w=t(f);w!==null&&!(w.expirationTime>te&&ce());){var de=w.callback;if(typeof de=="function"){w.callback=null,g=w.priorityLevel;var K=de(w.expirationTime<=te);if(te=e.unstable_now(),typeof K=="function"){w.callback=K,A(te),he=!0;break n}w===t(f)&&a(f),A(te)}else a(f);w=t(f)}if(w!==null)he=!0;else{var re=t(m);re!==null&&Re(q,re.startTime-te),he=!1}}break e}finally{w=null,g=W,T=!1}he=void 0}}finally{he?sn():V=!1}}}var sn;if(typeof R=="function")sn=function(){R(Ze)};else if(typeof MessageChannel<"u"){var vn=new MessageChannel,en=vn.port2;vn.port1.onmessage=Ze,sn=function(){en.postMessage(null)}}else sn=function(){N(Ze,0)};function Re(te,he){F=N(function(){te(e.unstable_now())},he)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(te){te.callback=null},e.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ee=0<te?Math.floor(1e3/te):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_next=function(te){switch(g){case 1:case 2:case 3:var he=3;break;default:he=g}var W=g;g=he;try{return te()}finally{g=W}},e.unstable_requestPaint=function(){M=!0},e.unstable_runWithPriority=function(te,he){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var W=g;g=te;try{return he()}finally{g=W}},e.unstable_scheduleCallback=function(te,he,W){var de=e.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?de+W:de):W=de,te){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=W+K,te={id:p++,callback:he,priorityLevel:te,startTime:W,expirationTime:K,sortIndex:-1},W>de?(te.sortIndex=W,n(m,te),t(f)===null&&te===t(m)&&(_?(z(F),F=-1):_=!0,Re(q,W-de))):(te.sortIndex=K,n(f,te),x||T||(x=!0,V||(V=!0,sn()))),te},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(te){var he=g;return function(){var W=g;g=he;try{return te.apply(this,arguments)}finally{g=W}}}})(zg);Eg.exports=zg;var sw=Eg.exports,jg={exports:{}},at={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lw=H;function Cg(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ar(){}var dt={d:{f:ar,r:function(){throw Error(Cg(522))},D:ar,C:ar,L:ar,m:ar,X:ar,S:ar,M:ar},p:0,findDOMNode:null},ow=Symbol.for("react.portal"),uw=Symbol.for("react.recoverable"),Dp=Symbol.for("react.optimistic_key");function cw(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ow,key:a==null?null:a===Dp?Dp:""+a,children:e,containerInfo:n,implementation:t}}var Rl=lw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Fc(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}at.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=dt;at.browser=function(e){return{$$typeof:uw,_reason:e}};at.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Cg(299));return cw(e,n,null,t)};at.flushSync=function(e){var n=Rl.T,t=dt.p;try{if(Rl.T=null,dt.p=2,e)return e()}finally{Rl.T=n,dt.p=t,dt.d.f()}};at.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,dt.d.C(e,n))};at.prefetchDNS=function(e){typeof e=="string"&&dt.d.D(e)};at.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Fc(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?dt.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&dt.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};at.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Fc(n.as,n.crossOrigin);dt.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&dt.d.M(e)};at.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Fc(t,n.crossOrigin);dt.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};at.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Fc(n.as,n.crossOrigin);dt.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else dt.d.m(e)};at.requestFormReset=function(e){dt.d.r(e)};at.unstable_batchedUpdates=function(e,n){return e(n)};at.useFormState=function(e,n,t){return Rl.H.useFormState(e,n,t)};at.useFormStatus=function(){return Rl.H.useHostTransitionStatus()};at.version="19.3.1";function Ng(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ng)}catch(e){console.error(e)}}Ng(),jg.exports=at;var dw=jg.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dn=sw,_g=H,fw=dw;function G(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Og(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function go(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Ag(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Rg(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function kp(e){if(go(e)!==e)throw Error(G(188))}function hw(e){var n=e.alternate;if(!n){if(n=go(e),n===null)throw Error(G(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return kp(r),e;if(i===a)return kp(r),n;i=i.sibling}throw Error(G(188))}if(t.return!==a.return)t=r,a=i;else{for(var l=!1,c=r.child;c;){if(c===t){l=!0,t=r,a=i;break}if(c===a){l=!0,a=r,t=i;break}c=c.sibling}if(!l){for(c=i.child;c;){if(c===t){l=!0,t=i,a=r;break}if(c===a){l=!0,a=i,t=r;break}c=c.sibling}if(!l)throw Error(G(189))}}if(t.alternate!==a)throw Error(G(190))}if(t.tag!==3)throw Error(G(188));return t.stateNode.current===t?e:n}function Mg(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Mg(e),n!==null)return n;e=e.sibling}return null}function wt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&wt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function Mi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Bp(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Dg(e){var n=[null,null],t=Mi(e);return t===null||kg(n,e,t.child,{foundSelf:!1}),n}function kg(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&kg(e,n,t.child,a))return!0;t=t.sibling}return!1}function Mn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(G(559))}}var rs=null,ah=null;function mw(e,n,t){return e===t?!0:e===n?(rs=e,!0):!1}function pw(e,n,t){return e===t?(ah=e,!1):e===n?(ah!==null&&(rs=e),!0):!1}function Up(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function rh(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var rn=Object.assign,vw=Symbol.for("react.element"),uu=Symbol.for("react.transitional.element"),El=Symbol.for("react.portal"),is=Symbol.for("react.fragment"),Bg=Symbol.for("react.strict_mode"),ih=Symbol.for("react.profiler"),Ug=Symbol.for("react.consumer"),ga=Symbol.for("react.context"),Om=Symbol.for("react.forward_ref"),sh=Symbol.for("react.suspense"),lh=Symbol.for("react.suspense_list"),Am=Symbol.for("react.memo"),lr=Symbol.for("react.lazy"),oh=Symbol.for("react.activity"),yw=Symbol.for("react.legacy_hidden"),gw=Symbol.for("react.memo_cache_sentinel"),uh=Symbol.for("react.view_transition"),bw=Symbol.for("react.recoverable"),Hp=Symbol.iterator;function fl(e){return e===null||typeof e!="object"?null:(e=Hp&&e[Hp]||e["@@iterator"],typeof e=="function"?e:null)}var xw=Symbol.for("react.client.reference");function ch(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===xw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case is:return"Fragment";case ih:return"Profiler";case Bg:return"StrictMode";case sh:return"Suspense";case lh:return"SuspenseList";case oh:return"Activity";case uh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case El:return"Portal";case ga:return e.displayName||"Context";case Ug:return(e._context.displayName||"Context")+".Consumer";case Om:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Am:return n=e.displayName||null,n!==null?n:ch(e.type)||"Memo";case lr:n=e._payload,e=e._init;try{return ch(e(n))}catch{}}return null}var zl=Array.isArray,_e=_g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe=fw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,hi={pending:!1,data:null,method:null,action:null},dh=[],ss=-1;function za(e){return{current:e}}function Qn(e){0>ss||(e.current=dh[ss],dh[ss]=null,ss--)}function dn(e,n){ss++,dh[ss]=e.current,e.current=n}var wa=za(null),Zl=za(null),br=za(null),dc=za(null);function fc(e,n){switch(dn(br,n),dn(Zl,e),dn(wa,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Fv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Fv(n),e=i2(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Qn(wa),dn(wa,e)}function Os(){Qn(wa),Qn(Zl),Qn(br)}function fh(e){var n=e.memoizedState;n!==null&&($s._currentValue=n.memoizedState,dn(dc,e)),n=wa.current;var t=i2(n,e.type);n!==t&&(dn(Zl,e),dn(wa,t))}function hc(e){Zl.current===e&&(Qn(wa),Qn(Zl)),dc.current===e&&(Qn(dc),$s._currentValue=hi)}var lf,Lp;function ir(e){if(lf===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);lf=n&&n[1]||"",Lp=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lf+e+Lp}var of=!1;function uf(e,n){if(!e||of)return"";of=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var w=function(){throw Error()};if(Object.defineProperty(w.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(w,[])}catch(x){var g=x}Reflect.construct(e,[],w)}else{try{w.call()}catch(x){g=x}w=!1;try{var T=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),w=!0,new e}finally{w&&(T!==void 0?Object.defineProperty(e.prototype,"props",T):delete e.prototype.props)}}}else{try{throw Error()}catch(x){g=x}(w=e())&&typeof w.catch=="function"&&w.catch(function(){})}}catch(x){if(x&&g&&typeof x.stack=="string")return[x.stack,g.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),l=i[0],c=i[1];if(l&&c){var f=l.split(`
`),m=c.split(`
`);for(r=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;r<m.length&&!m[r].includes("DetermineComponentFrameRoot");)r++;if(a===f.length||r===m.length)for(a=f.length-1,r=m.length-1;1<=a&&0<=r&&f[a]!==m[r];)r--;for(;1<=a&&0<=r;a--,r--)if(f[a]!==m[r]){if(a!==1||r!==1)do if(a--,r--,0>r||f[a]!==m[r]){var p=`
`+f[a].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=a&&0<=r);break}}}finally{of=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?ir(t):""}function Sw(e,n){switch(e.tag){case 26:case 27:case 5:return ir(e.type);case 16:return ir("Lazy");case 13:return e.child!==n&&n!==null?ir("Suspense Fallback"):ir("Suspense");case 19:return ir("SuspenseList");case 0:case 15:return uf(e.type,!1);case 11:return uf(e.type.render,!1);case 1:return uf(e.type,!0);case 31:return ir("Activity");case 30:return ir("ViewTransition");default:return""}}function $p(e){try{var n="",t=null;do n+=Sw(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var hh=Object.prototype.hasOwnProperty,Rm=Dn.unstable_scheduleCallback,cf=Dn.unstable_cancelCallback,ww=Dn.unstable_shouldYield,Tw=Dn.unstable_requestPaint,Rt=Dn.unstable_now,Ew=Dn.unstable_getCurrentPriorityLevel,Hg=Dn.unstable_ImmediatePriority,Lg=Dn.unstable_UserBlockingPriority,mc=Dn.unstable_NormalPriority,zw=Dn.unstable_LowPriority,$g=Dn.unstable_IdlePriority,jw=Dn.log,Cw=Dn.unstable_setDisableYieldValue,bo=null,Mt=null;function dr(e){if(typeof jw=="function"&&Cw(e),Mt&&typeof Mt.setStrictMode=="function")try{Mt.setStrictMode(bo,e)}catch{}}var Dt=Math.clz32?Math.clz32:Ow,Nw=Math.log,_w=Math.LN2;function Ow(e){return e>>>=0,e===0?32:31-(Nw(e)/_w|0)|0}var cu=256,du=262144,fu=4194304;function ii(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Wc(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?r=ii(a):(l&=c,l!==0?r=ii(l):t||(t=c&~e,t!==0&&(r=ii(t))))):(c=a&~i,c!==0?r=ii(c):l!==0?r=ii(l):t||(t=a&~e,t!==0&&(r=ii(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function xo(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function qg(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Dt(t),r=1<<a;n|=e[a],t&=~r}return n}function Aw(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Yg(){var e=fu;return fu<<=1,!(fu&62914560)&&(fu=4194304),e}function df(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function So(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Rw(e,n,t,a,r,i){var l=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var c=e.entanglements,f=e.expirationTimes,m=e.hiddenUpdates;for(t=l&~t;0<t;){var p=31-Dt(t),w=1<<p;c[p]=0,f[p]=-1;var g=m[p];if(g!==null)for(m[p]=null,p=0;p<g.length;p++){var T=g[p];T!==null&&(T.lane&=-536870913)}t&=~w}a!==0&&Pg(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(l&~n))}function Pg(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Dt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Ig(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Dt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function Kg(e,n){var t=n&-n;return t=t&42?1:Mm(t),t&(e.suspendedLanes|n)?0:t}function Mm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Dm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Vg(){var e=Qe.p;return e!==0?e:(e=window.event,e===void 0?32:j2(e.type))}function qp(e,n){var t=Qe.p;try{return Qe.p=e,n()}finally{Qe.p=t}}var Ka=Math.random().toString(36).slice(2),Vn="__reactFiber$"+Ka,Tt="__reactProps$"+Ka,Gs="__reactContainer$"+Ka,Yp="__reactEvents$"+Ka,Mw="__reactListeners$"+Ka,Dw="__reactHandles$"+Ka,Pp="__reactResources$"+Ka,wo="__reactMarker$"+Ka,pc="__reactLoad$"+Ka;function Jc(e){delete e[Vn],delete e[Tt],delete e[Mw],delete e[Dw]}function oi(e){var n;if(n=e[Vn])return n;for(var t=e.parentNode;t;){if(n=t[Gs]||t[Vn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=iy(e);e!==null;){if(t=e[Vn])return t;e=iy(e)}return n}e=t,t=e.parentNode}return null}function Qs(e){if(e=e[Vn]||e[Gs]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function jl(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(G(33))}function bs(e){var n=e[Pp];return n||(n=e[Pp]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ln(e){e[wo]=!0}function Gg(e){e[pc]=void 0}var Qg=new Set,Zg={};function Di(e,n){As(e,n),As(e+"Capture",n)}function As(e,n){for(Zg[e]=n,e=0;e<n.length;e++)Qg.add(n[e])}var kw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ip={},Kp={};function Bw(e){return hh.call(Kp,e)?!0:hh.call(Ip,e)?!1:kw.test(e)?Kp[e]=!0:(Ip[e]=!0,!1)}var Ve=!1;function Vp(){var e=Ve;return Ve=!1,e}function Uu(e,n,t){if(Bw(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function hu(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Aa(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Nt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xg(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Uw(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(l){t=""+l,i.call(this,l)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(l){t=""+l},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function mh(e){if(!e._valueTracker){var n=Xg(e)?"checked":"value";e._valueTracker=Uw(e,n,""+e[n])}}function Fg(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Xg(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Hw=/[\n"\\]/g;function Gt(e){return e.replace(Hw,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ph(e,n,t,a,r,i,l,c){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),n!=null?l==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Nt(n)):e.value!==""+Nt(n)&&(e.value=""+Nt(n)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),n!=null?l==="number"&&e.value==n?ff(e,Nt(e.value)):ff(e,Nt(n)):t!=null?ff(e,Nt(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Nt(c):e.removeAttribute("name")}function Wg(e,n,t,a,r,i,l,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){mh(e);return}t=t!=null?""+Nt(t):"",n=n!=null?""+Nt(n):t,c||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),mh(e)}function ff(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function xs(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Nt(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Jg(e,n,t){if(n!=null&&(n=""+Nt(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Nt(t):""}function e1(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(G(92));if(zl(a)){if(1<a.length)throw Error(G(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Nt(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),mh(e)}function Rs(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Lw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gp(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Lw.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function n1(e,n,t){if(n!=null&&typeof n!="object")throw Error(G(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ve=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(Gp(e,r,a),Ve=!0)}else for(var i in n)n.hasOwnProperty(i)&&Gp(e,i,n[i])}function km(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var $w=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Hu(e){return qw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ba(){}var vh=null;function Bm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ls=null,Ss=null;function Qp(e){var n=Qs(e);if(n&&(e=n.stateNode)){var t=e[Tt]||null;e:switch(e=n.stateNode,n.type){case"input":if(ph(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Gt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[Tt]||null;if(!r)throw Error(G(90));ph(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&Fg(a)}break e;case"textarea":Jg(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&xs(e,!!t.multiple,n,!1)}}}var hf=!1;function t1(e,n,t){if(hf)return e(n,t);hf=!0;try{var a=e(n);return a}finally{if(hf=!1,(ls!==null||Ss!==null)&&(hd(),ls&&(n=ls,e=Ss,Ss=ls=null,Qp(n),e)))for(n=0;n<e.length;n++)Qp(e[n])}}function Xl(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Tt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(G(231,n,typeof t));return t}var La=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yh=!1;if(La)try{var hl={};Object.defineProperty(hl,"passive",{get:function(){yh=!0}}),window.addEventListener("test",hl,hl),window.removeEventListener("test",hl,hl)}catch{yh=!1}var fr=null,Um=null,Lu=null;function a1(){if(Lu)return Lu;var e,n=Um,t=n.length,a,r="value"in fr?fr.value:fr.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var l=t-e;for(a=1;a<=l&&n[t-a]===r[i-a];a++);return Lu=r.slice(e,1<a?1-a:void 0)}function $u(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function mu(){return!0}function Zp(){return!1}function ft(e){function n(t,a,r,i,l){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(t=e[c],this[c]=t?t(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?mu:Zp,this.isPropagationStopped=Zp,this}return rn(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=mu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=mu)},persist:function(){},isPersistent:mu}),n}var Hr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ed=ft(Hr),To=rn({},Hr,{view:0,detail:0}),Yw=ft(To),mf,pf,ml,nd=rn({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ml&&(ml&&e.type==="mousemove"?(mf=e.screenX-ml.screenX,pf=e.screenY-ml.screenY):pf=mf=0,ml=e),mf)},movementY:function(e){return"movementY"in e?e.movementY:pf}}),Xp=ft(nd),Pw=rn({},nd,{dataTransfer:0}),Iw=ft(Pw),Kw=rn({},To,{relatedTarget:0}),vf=ft(Kw),Vw=rn({},Hr,{animationName:0,elapsedTime:0,pseudoElement:0}),Gw=ft(Vw),Qw=rn({},Hr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Zw=ft(Qw),Xw=rn({},Hr,{data:0}),Fp=ft(Xw),Fw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ww={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function e3(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Jw[e])?!!n[e]:!1}function Hm(){return e3}var n3=rn({},To,{key:function(e){if(e.key){var n=Fw[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=$u(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Ww[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hm,charCode:function(e){return e.type==="keypress"?$u(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$u(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),t3=ft(n3),a3=rn({},nd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wp=ft(a3),r3=rn({},Hr,{submitter:0}),i3=ft(r3),s3=rn({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hm}),l3=ft(s3),o3=rn({},Hr,{propertyName:0,elapsedTime:0,pseudoElement:0}),u3=ft(o3),c3=rn({},nd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),d3=ft(c3),f3=rn({},Hr,{newState:0,oldState:0,source:0}),h3=ft(f3),m3=[9,13,27,32],Lm=La&&"CompositionEvent"in window,Ml=null;La&&"documentMode"in document&&(Ml=document.documentMode);var p3=La&&"TextEvent"in window&&!Ml,r1=La&&(!Lm||Ml&&8<Ml&&11>=Ml),Jp=" ",ev=!1;function i1(e,n){switch(e){case"keyup":return m3.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function s1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var os=!1;function v3(e,n){switch(e){case"compositionend":return s1(n);case"keypress":return n.which!==32?null:(ev=!0,Jp);case"textInput":return e=n.data,e===Jp&&ev?null:e;default:return null}}function y3(e,n){if(os)return e==="compositionend"||!Lm&&i1(e,n)?(e=a1(),Lu=Um=fr=null,os=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return r1&&n.locale!=="ko"?null:n.data;default:return null}}var g3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nv(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!g3[e.type]:n==="textarea"}function l1(e,n,t,a){ls?Ss?Ss.push(a):Ss=[a]:ls=a,n=Uc(n,"onChange"),0<n.length&&(t=new ed("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Dl=null,Fl=null;function b3(e){t2(e,0)}function td(e){var n=jl(e);if(Fg(n))return e}function tv(e,n){if(e==="change")return n}var o1=!1;if(La){var yf;if(La){var gf="oninput"in document;if(!gf){var av=document.createElement("div");av.setAttribute("oninput","return;"),gf=typeof av.oninput=="function"}yf=gf}else yf=!1;o1=yf&&(!document.documentMode||9<document.documentMode)}function rv(){Dl&&(Dl.detachEvent("onpropertychange",u1),Fl=Dl=null)}function u1(e){if(e.propertyName==="value"&&td(Fl)){var n=[];l1(n,Fl,e,Bm(e)),t1(b3,n)}}function x3(e,n,t){e==="focusin"?(rv(),Dl=n,Fl=t,Dl.attachEvent("onpropertychange",u1)):e==="focusout"&&rv()}function S3(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return td(Fl)}function w3(e,n){if(e==="click")return td(n)}function T3(e,n){if(e==="input"||e==="change")return td(n)}function E3(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Bt=typeof Object.is=="function"?Object.is:E3;function Wl(e,n){if(Bt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!hh.call(n,r)||!Bt(e[r],n[r]))return!1}return!0}function gh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function iv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function sv(e,n){var t=iv(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=iv(t)}}function c1(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?c1(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function d1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=gh(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=gh(e.document)}return n}function $m(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var z3=La&&"documentMode"in document&&11>=document.documentMode,us=null,bh=null,kl=null,xh=!1;function lv(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;xh||us==null||us!==gh(a)||(a=us,"selectionStart"in a&&$m(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),kl&&Wl(kl,a)||(kl=a,a=Uc(bh,"onSelect"),0<a.length&&(n=new ed("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=us)))}function Wr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var cs={animationend:Wr("Animation","AnimationEnd"),animationiteration:Wr("Animation","AnimationIteration"),animationstart:Wr("Animation","AnimationStart"),transitionrun:Wr("Transition","TransitionRun"),transitionstart:Wr("Transition","TransitionStart"),transitioncancel:Wr("Transition","TransitionCancel"),transitionend:Wr("Transition","TransitionEnd")},bf={},f1={};La&&(f1=document.createElement("div").style,"AnimationEvent"in window||(delete cs.animationend.animation,delete cs.animationiteration.animation,delete cs.animationstart.animation),"TransitionEvent"in window||delete cs.transitionend.transition);function ki(e){if(bf[e])return bf[e];if(!cs[e])return e;var n=cs[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in f1)return bf[e]=n[t];return e}var h1=ki("animationend"),m1=ki("animationiteration"),p1=ki("animationstart"),j3=ki("transitionrun"),C3=ki("transitionstart"),N3=ki("transitioncancel"),v1=ki("transitionend"),y1=new Map,Sh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Sh.push("scrollEnd");function oa(e,n){y1.set(e,n),Di(n,[e])}var _3=0;function $a(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=la.identifierPrefix;var t=_3++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function ov(e){if(e==null||typeof e=="string")return e;var n=null,t=Ns;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Va(e,n){return e=ov(e),n=ov(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var vc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Pt=[],ds=0,qm=0;function ad(){for(var e=ds,n=qm=ds=0;n<e;){var t=Pt[n];Pt[n++]=null;var a=Pt[n];Pt[n++]=null;var r=Pt[n];Pt[n++]=null;var i=Pt[n];if(Pt[n++]=null,a!==null&&r!==null){var l=a.pending;l===null?r.next=r:(r.next=l.next,l.next=r),a.pending=r}i!==0&&g1(t,r,i)}}function rd(e,n,t,a){Pt[ds++]=e,Pt[ds++]=n,Pt[ds++]=t,Pt[ds++]=a,qm|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Ym(e,n,t,a){return rd(e,n,t,a),yc(e)}function Bi(e,n){return rd(e,null,null,n),yc(e)}function g1(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-Dt(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function yc(e){if(50<Kl)throw Kl=0,Xu=null,Error(G(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var fs={};function O3(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xt(e,n,t,a){return new O3(e,n,t,a)}function Pm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ua(e,n){var t=e.alternate;return t===null?(t=xt(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function b1(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function qu(e,n,t,a,r,i){var l=0;if(a=e,typeof a=="function")Pm(a)&&(l=1);else if(typeof a=="string")l=rE(e,t,wa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case oh:return e=xt(31,t,n,r),e.elementType=oh,e.lanes=i,e;case is:return mi(t.children,r,i,n);case Bg:l=8,r|=24;break;case ih:return e=xt(12,t,n,r|2),e.elementType=ih,e.lanes=i,e;case sh:return e=xt(13,t,n,r),e.elementType=sh,e.lanes=i,e;case lh:return e=xt(19,t,n,r),e.elementType=lh,e.lanes=i,e;case yw:case uh:return e=r|32,e=xt(30,t,n,e),e.elementType=uh,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ga:l=10;break e;case Ug:l=9;break e;case Om:l=11;break e;case Am:l=14;break e;case lr:l=16,a=null;break e}l=29,t=Error(G(130,e===null?"null":typeof e,"")),a=null}return n=xt(l,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function mi(e,n,t,a){return e=xt(7,e,a,n),e.lanes=t,e}function xf(e,n,t){return e=xt(6,e,null,n),e.lanes=t,e}function x1(e){var n=xt(18,null,null,0);return n.stateNode=e,n}function Sf(e,n,t){return n=xt(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var uv=new WeakMap;function Qt(e,n){if(typeof e=="object"&&e!==null){var t=uv.get(e);return t!==void 0?t:(n={value:e,source:n,stack:$p(n)},uv.set(e,n),n)}return{value:e,source:n,stack:$p(n)}}var hs=[],ms=0,gc=null,Jl=0,It=[],Kt=0,Or=null,xa=1,Sa="";function Da(e,n){hs[ms++]=Jl,hs[ms++]=gc,gc=e,Jl=n}function S1(e,n,t){It[Kt++]=xa,It[Kt++]=Sa,It[Kt++]=Or,Or=e;var a=xa;e=Sa;var r=32-Dt(a)-1;a&=~(1<<r),t+=1;var i=32-Dt(n)+r;if(30<i){var l=r-r%5;i=(a&(1<<l)-1).toString(32),a>>=l,r-=l,xa=1<<32-Dt(n)+r|t<<r|a,Sa=i+e}else xa=1<<i|t<<r|a,Sa=e}function id(e){e.return!==null&&(Da(e,1),S1(e,1,0))}function Im(e){for(;e===gc;)gc=hs[--ms],hs[ms]=null,Jl=hs[--ms],hs[ms]=null;for(;e===Or;)Or=It[--Kt],It[Kt]=null,Sa=It[--Kt],It[Kt]=null,xa=It[--Kt],It[Kt]=null}function w1(e,n){It[Kt++]=xa,It[Kt++]=Sa,It[Kt++]=Or,xa=n.id,Sa=n.overflow,Or=e}var $n=null,un=null,Be=!1,xr=null,Zt=!1,wh=Error(G(519));function Ar(e){var n=Error(G(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw eo(Qt(n,e)),wh}function cv(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Vn]=e,n[Tt]=a,t){case"dialog":Ue("cancel",n),Ue("close",n);break;case"iframe":case"object":case"embed":Ue("load",n);break;case"video":case"audio":for(t=0;t<ro.length;t++)Ue(ro[t],n);break;case"source":Ue("error",n);break;case"img":case"image":case"link":Ue("error",n),Ue("load",n);break;case"details":Ue("toggle",n);break;case"input":Ue("invalid",n),Wg(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ue("invalid",n);break;case"textarea":Ue("invalid",n),e1(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||r2(n.textContent,t)?(a.popover!=null&&(Ue("beforetoggle",n),Ue("toggle",n)),a.onScroll!=null&&Ue("scroll",n),a.onScrollEnd!=null&&Ue("scrollend",n),a.onClick!=null&&(n.onclick=ba),n=!0):n=!1,n||Ar(e,!0)}function bc(e){for($n=e.return;$n;)switch($n.tag){case 5:case 31:case 13:Zt=!1;return;case 27:case 3:Zt=!0;return;default:$n=$n.return}}function Vi(e){if(e!==$n)return!1;if(!Be)return bc(e),Be=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||sm(e.type,e.memoizedProps)),t=!t),t&&un&&Ar(e),bc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(317));un=ry(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(317));un=ry(e)}else n===27?(n=un,Lr(e.type)?(e=cm,cm=null,un=e):un=n):un=$n?Xt(e.stateNode.nextSibling):null;return!0}function Si(){un=$n=null,Be=!1}function wf(){var e=xr;return e!==null&&(gt===null?gt=e:gt.push.apply(gt,e),xr=null),e}function eo(e){xr===null?xr=[e]:xr.push(e)}var Th=za(null),Ui=null,ka=null;function hr(e,n,t){dn(Th,n._currentValue),n._currentValue=t}function Ha(e){e._currentValue=Th.current,Qn(Th)}function Yu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Eh(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var l=r.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=r;for(var f=0;f<n.length;f++)if(c.context===n[f]){i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Yu(i.return,t,e),a||(l=null);break e}i=c.next}}else if(r.tag===18){if(l=r.return,l===null)throw Error(G(341));l.lanes|=t,i=l.alternate,i!==null&&(i.lanes|=t),Yu(l,t,e),l=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,l=r.alternate,l!==null&&(l.lanes|=t),Yu(r.return,t,e),l=r.child,l=l!==null?l.sibling:null):l=r.child;if(l!==null)l.return=r;else for(l=r;l!==null;){if(l===e){l=null;break}if(r=l.sibling,r!==null){r.return=l.return,l=r;break}l=l.return}r=l}}function wi(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var l=r.alternate;if(l===null)throw Error(G(387));if(l=l.memoizedProps,l!==null){var c=r.type;Bt(r.pendingProps.value,l.value)||(e!==null?e.push(c):e=[c])}}else if(r===dc.current){if(l=r.alternate,l===null)throw Error(G(387));l.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push($s):e=[$s])}r=r.return}return e!==null&&Eh(n,e,t,a),n.flags|=262144,e!==null}function xc(e){for(e=e.firstContext;e!==null;){if(!Bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ti(e){Ui=e,ka=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Gn(e){return T1(Ui,e)}function pu(e,n){return Ui===null&&Ti(e),T1(e,n)}function T1(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},ka===null){if(e===null)throw Error(G(308));ka=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ka=ka.next=n;return t}var A3=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},R3=Dn.unstable_scheduleCallback,M3=Dn.unstable_NormalPriority,jn={$$typeof:ga,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Km(){return{controller:new A3,data:new Map,refCount:0}}function Eo(e){e.refCount--,e.refCount===0&&R3(M3,function(){e.controller.abort()})}function dv(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Cl=null;function D3(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Bl=null,zh=0,Ei=0,ws=null;function k3(e,n){if(Bl===null){var t=Bl=[];zh=0,Ei=b0(),ws={status:"pending",value:void 0,then:function(a){t.push(a)}}}return zh++,n.then(fv,fv),n}function fv(){if(--zh===0&&(Cl=null,Bl!==null)){ws!==null&&(ws.status="fulfilled");var e=Bl;Bl=null,Ei=0,ws=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function B3(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var hv=_e.S;_e.S=function(e,n){if(qb=Rt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&k3(e,n),Cl!==null)for(var t=Us;t!==null;)dv(t,Cl),t=t.next;if(t=e.types,t!==null){for(var a=Us;a!==null;)dv(a,t),a=a.next;if(Ei!==0){a=Cl,a===null&&(a=Cl=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}hv!==null&&hv(e,n)};var pi=za(null);function Vm(){var e=pi.current;return e!==null?e:an.pooledCache}function Pu(e,n){n===null?dn(pi,pi.current):dn(pi,n.pool)}function E1(){var e=Vm();return e===null?null:{parent:jn._currentValue,pool:e}}var Zs=Error(G(460)),Gm=Error(G(474)),sd=Error(G(542)),Sc={then:function(){}};function mv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function z1(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(ba,ba),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,vv(e),e===void 0&&!("reason"in n)?Error(G(600)):e;default:if(typeof n.status=="string")n.then(ba,ba);else{if(e=an,e!==null&&100<e.shellSuspendCounter)throw Error(G(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,vv(e),e}throw vi=n,Zs}}function si(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(vi=t,Zs):t}}var vi=null;function pv(){if(vi===null)throw Error(G(459));var e=vi;return vi=null,e}function vv(e){if(e===Zs||e===sd)throw Error(G(483))}var Ts=null,no=0;function vu(e){var n=no;return no+=1,Ts===null&&(Ts=[]),z1(Ts,e,n)}function rr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function yu(e,n){throw n.$$typeof===vw?Error(G(525)):(e=Object.prototype.toString.call(n),Error(G(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function j1(e){function n(N,z){if(e){var R=N.deletions;R===null?(N.deletions=[z],N.flags|=16):R.push(z)}}function t(N,z){if(!e)return null;for(;z!==null;)n(N,z),z=z.sibling;return null}function a(N){for(var z=new Map;N!==null;)N.key===null?z.set(N.index,N):z.set(N.key,N),N=N.sibling;return z}function r(N,z){return N=Ua(N,z),N.index=0,N.sibling=null,N}function i(N,z,R){return N.index=R,e?(R=N.alternate,R!==null?(R=R.index,R<z?(N.flags|=2,z):R):(N.flags|=134217730,z)):(N.flags|=1048576,z)}function l(N){return e&&N.alternate===null&&(N.flags|=134217730),N}function c(N,z,R,A){return z===null||z.tag!==6?(z=xf(R,N.mode,A),z.return=N,z):(z=r(z,R),z.return=N,z)}function f(N,z,R,A){var q=R.type;return q===is?(N=p(N,z,R.props.children,A,R.key),rr(N,R),N):z!==null&&(z.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===lr&&si(q)===z.type)?(z=r(z,R.props),rr(z,R),z.return=N,z):(z=qu(R.type,R.key,R.props,null,N.mode,A),rr(z,R),z.return=N,z)}function m(N,z,R,A){return z===null||z.tag!==4||z.stateNode.containerInfo!==R.containerInfo||z.stateNode.implementation!==R.implementation?(z=Sf(R,N.mode,A),z.return=N,z):(z=r(z,R.children||[]),z.return=N,z)}function p(N,z,R,A,q){return z===null||z.tag!==7?(z=mi(R,N.mode,A,q),z.return=N,z):(z=r(z,R),z.return=N,z)}function w(N,z,R){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=xf(""+z,N.mode,R),z.return=N,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case uu:return R=qu(z.type,z.key,z.props,null,N.mode,R),rr(R,z),R.return=N,R;case El:return z=Sf(z,N.mode,R),z.return=N,z;case lr:return z=si(z),w(N,z,R)}if(zl(z)||fl(z))return z=mi(z,N.mode,R,null),z.return=N,z;if(typeof z.then=="function")return w(N,vu(z),R);if(z.$$typeof===ga)return w(N,pu(N,z),R);yu(N,z)}return null}function g(N,z,R,A){var q=z!==null?z.key:null;if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return q!==null?null:c(N,z,""+R,A);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case uu:return R.key===q?f(N,z,R,A):null;case El:return R.key===q?m(N,z,R,A):null;case lr:return R=si(R),g(N,z,R,A)}if(zl(R)||fl(R))return q!==null?null:p(N,z,R,A,null);if(typeof R.then=="function")return g(N,z,vu(R),A);if(R.$$typeof===ga)return g(N,z,pu(N,R),A);yu(N,R)}return null}function T(N,z,R,A,q){if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return N=N.get(R)||null,c(z,N,""+A,q);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case uu:return N=N.get(A.key===null?R:A.key)||null,f(z,N,A,q);case El:return N=N.get(A.key===null?R:A.key)||null,m(z,N,A,q);case lr:return A=si(A),T(N,z,R,A,q)}if(zl(A)||fl(A))return N=N.get(R)||null,p(z,N,A,q,null);if(typeof A.then=="function")return T(N,z,R,vu(A),q);if(A.$$typeof===ga)return T(N,z,R,pu(z,A),q);yu(z,A)}return null}function x(N,z,R,A){for(var q=null,V=null,F=z,ee=z=0,me=null;F!==null&&ee<R.length;ee++){F.index>ee?(me=F,F=null):me=F.sibling;var ce=g(N,F,R[ee],A);if(ce===null){F===null&&(F=me);break}e&&F&&ce.alternate===null&&n(N,F),z=i(ce,z,ee),V===null?q=ce:V.sibling=ce,V=ce,F=me}if(ee===R.length)return t(N,F),Be&&Da(N,ee),q;if(F===null){for(;ee<R.length;ee++)F=w(N,R[ee],A),F!==null&&(z=i(F,z,ee),V===null?q=F:V.sibling=F,V=F);return Be&&Da(N,ee),q}for(F=a(F);ee<R.length;ee++)me=T(F,N,ee,R[ee],A),me!==null&&(e&&(ce=me.alternate,ce!==null&&F.delete(ce.key===null?ee:ce.key)),z=i(me,z,ee),V===null?q=me:V.sibling=me,V=me);return e&&F.forEach(function(Ze){return n(N,Ze)}),Be&&Da(N,ee),q}function _(N,z,R,A){if(R==null)throw Error(G(151));for(var q=null,V=null,F=z,ee=z=0,me=null,ce=R.next();F!==null&&!ce.done;ee++,ce=R.next()){F.index>ee?(me=F,F=null):me=F.sibling;var Ze=g(N,F,ce.value,A);if(Ze===null){F===null&&(F=me);break}e&&F&&Ze.alternate===null&&n(N,F),z=i(Ze,z,ee),V===null?q=Ze:V.sibling=Ze,V=Ze,F=me}if(ce.done)return t(N,F),Be&&Da(N,ee),q;if(F===null){for(;!ce.done;ee++,ce=R.next())ce=w(N,ce.value,A),ce!==null&&(z=i(ce,z,ee),V===null?q=ce:V.sibling=ce,V=ce);return Be&&Da(N,ee),q}for(F=a(F);!ce.done;ee++,ce=R.next())ce=T(F,N,ee,ce.value,A),ce!==null&&(e&&(me=ce.alternate,me!==null&&F.delete(me.key===null?ee:me.key)),z=i(ce,z,ee),V===null?q=ce:V.sibling=ce,V=ce);return e&&F.forEach(function(sn){return n(N,sn)}),Be&&Da(N,ee),q}function M(N,z,R,A){if(typeof R=="object"&&R!==null&&R.type===is&&R.key===null&&R.props.ref===void 0&&(R=R.props.children),typeof R=="object"&&R!==null){switch(R.$$typeof){case uu:e:{for(var q=R.key;z!==null;){if(z.key===q){if(q=R.type,q===is){if(z.tag===7){t(N,z.sibling),A=r(z,R.props.children),rr(A,R),A.return=N,N=A;break e}}else if(z.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===lr&&si(q)===z.type){t(N,z.sibling),A=r(z,R.props),rr(A,R),A.return=N,N=A;break e}t(N,z);break}else n(N,z);z=z.sibling}R.type===is?(A=mi(R.props.children,N.mode,A,R.key),rr(A,R),A.return=N,N=A):(A=qu(R.type,R.key,R.props,null,N.mode,A),rr(A,R),A.return=N,N=A)}return l(N);case El:e:{for(q=R.key;z!==null;){if(z.key===q)if(z.tag===4&&z.stateNode.containerInfo===R.containerInfo&&z.stateNode.implementation===R.implementation){t(N,z.sibling),A=r(z,R.children||[]),A.return=N,N=A;break e}else{t(N,z);break}else n(N,z);z=z.sibling}A=Sf(R,N.mode,A),A.return=N,N=A}return l(N);case lr:return R=si(R),M(N,z,R,A)}if(zl(R))return x(N,z,R,A);if(fl(R)){if(q=fl(R),typeof q!="function")throw Error(G(150));return R=q.call(R),_(N,z,R,A)}if(typeof R.then=="function")return M(N,z,vu(R),A);if(R.$$typeof===ga)return M(N,z,pu(N,R),A);yu(N,R)}return typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint"?(R=""+R,z!==null&&z.tag===6?(t(N,z.sibling),A=r(z,R),A.return=N,N=A):(t(N,z),A=xf(R,N.mode,A),A.return=N,N=A),l(N)):t(N,z)}return function(N,z,R,A){try{no=0;var q=M(N,z,R,A);return Ts=null,q}catch(F){if(F===Zs||F===sd)throw F;var V=xt(29,F,null,N.mode);return V.lanes=A,V.return=N,V}finally{}}}var zi=j1(!0),C1=j1(!1),or=!1;function Qm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function jh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wr(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ge&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=yc(e),g1(e,null,t),n}return rd(e,a,n,t),yc(e)}function Ul(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Ig(e,t)}}function Tf(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var l={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=l:i=i.next=l,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Ch=!1;function Hl(){if(Ch){var e=ws;if(e!==null)throw e}}function Ll(e,n,t,a){Ch=!1;var r=e.updateQueue;or=!1;var i=r.firstBaseUpdate,l=r.lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var f=c,m=f.next;f.next=null,l===null?i=m:l.next=m,l=f;var p=e.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==l&&(c===null?p.firstBaseUpdate=m:c.next=m,p.lastBaseUpdate=f))}if(i!==null){var w=r.baseState;l=0,p=m=f=null,c=i;do{var g=c.lane&-536870913,T=g!==c.lane;if(T?($e&g)===g:(a&g)===g){g!==0&&g===Ei&&(Ch=!0),p!==null&&(p=p.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var x=e,_=c;g=n;var M=t;switch(_.tag){case 1:if(x=_.payload,typeof x=="function"){w=x.call(M,w,g);break e}w=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=_.payload,g=typeof x=="function"?x.call(M,w,g):x,g==null)break e;w=rn({},w,g);break e;case 2:or=!0}}g=c.callback,g!==null&&(e.flags|=64,T&&(e.flags|=8192),T=r.callbacks,T===null?r.callbacks=[g]:T.push(g))}else T={lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(m=p=T,f=w):p=p.next=T,l|=g;if(c=c.next,c===null){if(c=r.shared.pending,c===null)break;T=c,c=T.next,T.next=null,r.lastBaseUpdate=T,r.shared.pending=null}}while(!0);p===null&&(f=w),r.baseState=f,r.firstBaseUpdate=m,r.lastBaseUpdate=p,i===null&&(r.shared.lanes=0),Dr|=l,e.lanes=l,e.memoizedState=w}}function N1(e,n){if(typeof e!="function")throw Error(G(191,e));e.call(n)}function _1(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)N1(t[e],n)}var Rr=za(null),wc=za(0);function yv(e,n){e=Ia,dn(wc,e),dn(Rr,n),Ia=e|n.baseLanes}function Nh(){dn(wc,Ia),dn(Rr,Rr.current)}function Zm(){Ia=wc.current,Qn(Rr),Qn(wc)}var Wn=za(null),tt=null;function Tr(e){var n=e.alternate;dn(Zn,Zn.current&1),dn(Wn,e),tt===null&&(n===null||Rr.current!==null||n.memoizedState!==null)&&(tt=e)}function _h(e){dn(Zn,Zn.current),dn(Wn,e),tt===null&&(tt=e)}function O1(e){e.tag===22?(dn(Zn,Zn.current),dn(Wn,e),tt===null&&(tt=e)):Er()}function Er(){dn(Zn,Zn.current),dn(Wn,Wn.current)}function _t(e){Qn(Wn),tt===e&&(tt=null),Qn(Zn)}var Zn=za(0);function to(e,n){dn(Wn,Wn.current),dn(Zn,n)}function Xm(e){Qn(Zn),Qn(Wn),tt===e&&(tt=null)}function Tc(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||um(t)||T0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var qa=0,Me=null,tn=null,zn=null,Ec=!1,Es=!1,ji=!1,zc=0,ao=0,zs=null,U3=0;function bn(){throw Error(G(321))}function Fm(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Bt(e[t],n[t]))return!1;return!0}function Wm(e,n,t,a,r,i){return qa=i,Me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_e.H=e===null||e.memoizedState===null?lb:ob,ji=!1,i=t(a,r),ji=!1,Es&&(i=R1(n,t,a,r)),A1(e),i}function A1(e){_e.H=jc;var n=tn!==null&&tn.next!==null;if(qa=0,zn=tn=Me=null,Ec=!1,ao=0,zs=null,n)throw Error(G(300));e===null||Cn||(e=e.dependencies,e!==null&&xc(e)&&(Cn=!0))}function R1(e,n,t,a){Me=e;var r=0;do{if(Es&&(zs=null),ao=0,Es=!1,25<=r)throw Error(G(301));if(r+=1,zn=tn=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}_e.H=K3,i=n(t,a)}while(Es);return i}function H3(){var e=_e.H,n=e.useState()[0];return n=typeof n.then=="function"?zo(n):n,e=e.useState()[0],(tn!==null?tn.memoizedState:null)!==e&&(Me.flags|=1024),n}function Jm(){var e=zc!==0;return zc=0,e}function e0(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function n0(e){if(Ec){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Ec=!1}qa=0,zn=tn=Me=null,Es=!1,ao=zc=0,zs=null}function ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zn===null?Me.memoizedState=zn=e:zn=zn.next=e,zn}function Tn(){if(tn===null){var e=Me.alternate;e=e!==null?e.memoizedState:null}else e=tn.next;var n=zn===null?Me.memoizedState:zn.next;if(n!==null)zn=n,tn=e;else{if(e===null)throw Me.alternate===null?Error(G(467)):Error(G(310));tn=e,e={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},zn===null?Me.memoizedState=zn=e:zn=zn.next=e}return zn}function ld(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(e){var n=ao;return ao+=1,zs===null&&(zs=[]),e=z1(zs,e,n),n=Me,(zn===null?n.memoizedState:zn.next)===null&&(n=n.alternate,_e.H=n===null||n.memoizedState===null?lb:ob),e}function od(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return zo(e);if(e.$$typeof===bw)return;if(e.$$typeof===ga)return Gn(e)}throw Error(G(438,String(e)))}function t0(e){var n=null,t=Me.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Me.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=ld(),Me.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=gw;return n.index++,t}function Ya(e,n){return typeof n=="function"?n(e):n}function Iu(e){var n=Tn();return a0(n,tn,e)}function a0(e,n,t){var a=e.queue;if(a===null)throw Error(G(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var l=r.next;r.next=i.next,i.next=l}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var c=l=null,f=null,m=n,p=!1;do{var w=m.lane&-536870913;if(w!==m.lane?($e&w)===w:(qa&w)===w){var g=m.revertLane;if(g===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),w===Ei&&(p=!0);else if((qa&g)===g){m=m.next,g===Ei&&(p=!0);continue}else w={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(c=f=w,l=i):f=f.next=w,Me.lanes|=g,Dr|=g;w=m.action,ji&&t(i,w),i=m.hasEagerState?m.eagerState:t(i,w)}else g={lane:w,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(c=f=g,l=i):f=f.next=g,Me.lanes|=w,Dr|=w;m=m.next}while(m!==null&&m!==n);if(f===null?l=i:f.next=c,!Bt(i,e.memoizedState)&&(Cn=!0,p&&(t=ws,t!==null)))throw t;e.memoizedState=i,e.baseState=l,e.baseQueue=f,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ef(e){var n=Tn(),t=n.queue;if(t===null)throw Error(G(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var l=r=r.next;do i=e(i,l.action),l=l.next;while(l!==r);Bt(i,n.memoizedState)||(Cn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function M1(e,n,t){var a=Me,r=Tn(),i=Be;if(i){if(t===void 0)throw Error(G(407));t=t()}else t=n();var l=!Bt((tn||r).memoizedState,t);if(l&&(r.memoizedState=t,Cn=!0),r=r.queue,r0(B1.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||l||zn!==null&&(zn.memoizedState.tag&1)!==0,Ms(e?9:8,{destroy:void 0},k1.bind(null,a,r,t,n),null),e){if(a.flags|=2048,an===null)throw Error(G(349));i||qa&127||D1(a,n,t)}return t}function D1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Me.updateQueue,n===null?(n=ld(),Me.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function k1(e,n,t,a){n.value=t,n.getSnapshot=a,U1(n)&&H1(e)}function B1(e,n,t){return t(function(){U1(n)&&H1(e)})}function U1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Bt(e,t)}catch{return!0}}function H1(e){var n=Bi(e,2);n!==null&&St(n,e,2)}function Oh(e){var n=ut();if(typeof e=="function"){var t=e;if(e=t(),ji){dr(!0);try{t()}finally{dr(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:e},n}function L1(e,n,t,a){return e.baseState=t,a0(e,tn,typeof a=="function"?a:Ya)}function L3(e,n,t,a,r){if(cd(e))throw Error(G(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){i.listeners.push(l)}};_e.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,$1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function $1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=_e.T,l={};l.types=i!==null?i.types:null,_e.T=l;try{var c=t(r,a),f=_e.S;f!==null&&f(l,c),gv(e,n,c)}catch(m){Ah(e,n,m)}finally{i!==null&&l.types!==null&&(i.types=l.types),_e.T=i}}else try{i=t(r,a),gv(e,n,i)}catch(m){Ah(e,n,m)}}function gv(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){bv(e,n,a)},function(a){return Ah(e,n,a)}):bv(e,n,t)}function bv(e,n,t){n.status="fulfilled",n.value=t,q1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,$1(e,t)))}function Ah(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,q1(n),n=n.next;while(n!==a)}e.action=null}function q1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Y1(e,n){return n}function xv(e,n){if(Be){var t=an.formState;if(t!==null){e:{var a=Me;if(Be){if(un){n:{for(var r=un,i=Zt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Xt(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){un=Xt(r.nextSibling),a=r.data==="F!";break e}}Ar(a)}a=!1}a&&(n=t[0])}}return t=ut(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Y1,lastRenderedState:n},t.queue=a,t=rb.bind(null,Me,a),a.dispatch=t,a=Oh(!1),i=o0.bind(null,Me,!1,a.queue),a=ut(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=L3.bind(null,Me,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Sv(e){var n=Tn();return P1(n,tn,e)}function P1(e,n,t){if(n=a0(e,n,Y1)[0],e=Iu(Ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=zo(n)}catch(l){throw l===Zs?sd:l}else a=n;n=Tn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(Me.flags|=2048,Ms(9,{destroy:void 0},$3.bind(null,r,t),null)),[a,i,e]}function $3(e,n){e.action=n}function wv(e){var n=Tn(),t=tn;if(t!==null)return P1(n,t,e);Tn(),n=n.memoizedState,t=Tn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Ms(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Me.updateQueue,n===null&&(n=ld(),Me.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function I1(){return Tn().memoizedState}function Ku(e,n,t,a){var r=ut();Me.flags|=e,r.memoizedState=Ms(1|n,{destroy:void 0},t,a===void 0?null:a)}function ud(e,n,t,a){var r=Tn();a=a===void 0?null:a;var i=r.memoizedState.inst;tn!==null&&a!==null&&Fm(a,tn.memoizedState.deps)?r.memoizedState=Ms(n,i,t,a):(Me.flags|=e,r.memoizedState=Ms(1|n,i,t,a))}function Tv(e,n){Ku(8390656,8,e,n)}function r0(e,n){ud(2048,8,e,n)}function q3(e){Me.flags|=4;var n=Me.updateQueue;if(n===null)n=ld(),Me.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function K1(e){var n=Tn().memoizedState;return q3({ref:n,nextImpl:e}),function(){if(Ge&2)throw Error(G(440));return n.impl.apply(void 0,arguments)}}function V1(e,n){return ud(4,2,e,n)}function G1(e,n){return ud(4,4,e,n)}function Q1(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Z1(e,n,t){t=t!=null?t.concat([e]):null,ud(4,4,Q1.bind(null,n,e),t)}function i0(){}function X1(e,n){var t=Tn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Fm(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function F1(e,n){var t=Tn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Fm(n,a[1]))return a[0];if(a=e(),ji){dr(!0);try{e()}finally{dr(!1)}}return t.memoizedState=[a,n],a}function s0(e,n,t){return t===void 0||qa&1073741824&&!($e&261930)?e.memoizedState=n:(e.memoizedState=t,e=Pb(),Me.lanes|=e,Dr|=e,t)}function W1(e,n,t,a){return Bt(t,n)?t:Rr.current!==null?(e=s0(e,t,a),Bt(e,n)||(Cn=!0),e):!(qa&106)||qa&1073741824&&!($e&261930)?(Cn=!0,e.memoizedState=t):(e=Pb(),Me.lanes|=e,Dr|=e,n)}function J1(e,n,t,a,r){var i=Qe.p;Qe.p=i!==0&&8>i?i:8;var l=_e.T,c={};c.types=l!==null?l.types:null,_e.T=c,o0(e,!1,n,t);try{var f=r(),m=_e.S;if(m!==null&&m(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var p=B3(f,a);$l(e,n,p,kt(e))}else $l(e,n,a,kt(e))}catch(w){$l(e,n,{then:function(){},status:"rejected",reason:w},kt())}finally{Qe.p=i,l!==null&&c.types!==null&&(l.types=c.types),_e.T=l}}function Y3(){}function Rh(e,n,t,a){if(e.tag!==5)throw Error(G(476));var r=eb(e).queue;J1(e,r,n,hi,t===null?Y3:function(){return nb(e),t(a)})}function eb(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:hi,baseState:hi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:hi},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function nb(e){var n=eb(e);n.next===null&&(n=e.alternate.memoizedState),$l(e,n.next.queue,{},kt())}function l0(){return Gn($s)}function tb(){return Tn().memoizedState}function ab(){return Tn().memoizedState}function P3(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=kt();e=Sr(t);var a=wr(n,e,t);a!==null&&(St(a,n,t),Ul(a,n,t)),n={cache:Km()},e.payload=n;return}n=n.return}}function I3(e,n,t){var a=kt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},cd(e)?ib(n,t):(t=Ym(e,n,t,a),t!==null&&(St(t,e,a),sb(t,n,a)))}function rb(e,n,t){var a=kt();$l(e,n,t,a)}function $l(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(cd(e))ib(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var l=n.lastRenderedState,c=i(l,t);if(r.hasEagerState=!0,r.eagerState=c,Bt(c,l))return rd(e,n,r,0),an===null&&ad(),!1}catch{}finally{}if(t=Ym(e,n,r,a),t!==null)return St(t,e,a),sb(t,n,a),!0}return!1}function o0(e,n,t,a){if(a={lane:2,revertLane:b0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cd(e)){if(n)throw Error(G(479))}else n=Ym(e,t,a,2),n!==null&&St(n,e,2)}function cd(e){var n=e.alternate;return e===Me||n!==null&&n===Me}function ib(e,n){Es=Ec=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function sb(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Ig(e,t)}}var jc={readContext:Gn,use:od,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useLayoutEffect:bn,useInsertionEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useSyncExternalStore:bn,useId:bn,useHostTransitionStatus:bn,useFormState:bn,useActionState:bn,useOptimistic:bn,useMemoCache:bn,useCacheRefresh:bn,useEffectEvent:bn},lb={readContext:Gn,use:od,useCallback:function(e,n){return ut().memoizedState=[e,n===void 0?null:n],e},useContext:Gn,useEffect:Tv,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,Ku(4194308,4,Q1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Ku(4194308,4,e,n)},useInsertionEffect:function(e,n){Ku(4,2,e,n)},useMemo:function(e,n){var t=ut();n=n===void 0?null:n;var a=e();if(ji){dr(!0);try{e()}finally{dr(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=ut();if(t!==void 0){var r=t(n);if(ji){dr(!0);try{t(n)}finally{dr(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=I3.bind(null,Me,e),[a.memoizedState,e]},useRef:function(e){var n=ut();return e={current:e},n.memoizedState=e},useState:function(e){e=Oh(e);var n=e.queue,t=rb.bind(null,Me,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:i0,useDeferredValue:function(e,n){var t=ut();return s0(t,e,n)},useTransition:function(){var e=Oh(!1);return e=J1.bind(null,Me,e.queue,!0,!1),ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Me,r=ut();if(Be){if(t===void 0)throw Error(G(407));t=t()}else{if(t=n(),an===null)throw Error(G(349));$e&127||D1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,Tv(B1.bind(null,a,i,e),[e]),a.flags|=2048,Ms(9,{destroy:void 0},k1.bind(null,a,i,t,n),null),t},useId:function(){var e=ut(),n=an.identifierPrefix;if(Be){var t=Sa,a=xa;t=(a&~(1<<32-Dt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=zc++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=U3++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:l0,useFormState:xv,useActionState:xv,useOptimistic:function(e){var n=ut();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=o0.bind(null,Me,!0,t),t.dispatch=n,[e,n]},useMemoCache:t0,useCacheRefresh:function(){return ut().memoizedState=P3.bind(null,Me)},useEffectEvent:function(e){var n=ut(),t={impl:e};return n.memoizedState=t,function(){if(Ge&2)throw Error(G(440));return t.impl.apply(void 0,arguments)}}},ob={readContext:Gn,use:od,useCallback:X1,useContext:Gn,useEffect:r0,useImperativeHandle:Z1,useInsertionEffect:V1,useLayoutEffect:G1,useMemo:F1,useReducer:Iu,useRef:I1,useState:function(){return Iu(Ya)},useDebugValue:i0,useDeferredValue:function(e,n){var t=Tn();return W1(t,tn.memoizedState,e,n)},useTransition:function(){var e=Iu(Ya)[0],n=Tn().memoizedState;return[typeof e=="boolean"?e:zo(e),n]},useSyncExternalStore:M1,useId:tb,useHostTransitionStatus:l0,useFormState:Sv,useActionState:Sv,useOptimistic:function(e,n){var t=Tn();return L1(t,tn,e,n)},useMemoCache:t0,useCacheRefresh:ab,useEffectEvent:K1},K3={readContext:Gn,use:od,useCallback:X1,useContext:Gn,useEffect:r0,useImperativeHandle:Z1,useInsertionEffect:V1,useLayoutEffect:G1,useMemo:F1,useReducer:Ef,useRef:I1,useState:function(){return Ef(Ya)},useDebugValue:i0,useDeferredValue:function(e,n){var t=Tn();return tn===null?s0(t,e,n):W1(t,tn.memoizedState,e,n)},useTransition:function(){var e=Ef(Ya)[0],n=Tn().memoizedState;return[typeof e=="boolean"?e:zo(e),n]},useSyncExternalStore:M1,useId:tb,useHostTransitionStatus:l0,useFormState:wv,useActionState:wv,useOptimistic:function(e,n){var t=Tn();return tn!==null?L1(t,tn,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:t0,useCacheRefresh:ab,useEffectEvent:K1};function zf(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:rn({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Mh={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=kt(),r=Sr(a);r.payload=n,t!=null&&(r.callback=t),n=wr(e,r,a),n!==null&&(St(n,e,a),Ul(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=kt(),r=Sr(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=wr(e,r,a),n!==null&&(St(n,e,a),Ul(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=kt(),a=Sr(t);a.tag=2,n!=null&&(a.callback=n),n=wr(e,a,t),n!==null&&(St(n,e,t),Ul(n,e,t))}};function Ev(e,n,t,a,r,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,l):n.prototype&&n.prototype.isPureReactComponent?!Wl(t,a)||!Wl(r,i):!0}function zv(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Mh.enqueueReplaceState(n,n.state,null)}function Ci(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=rn({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function ub(e){vc(e)}function cb(e){console.error(e)}function db(e){vc(e)}function Cc(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function jv(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Dh(e,n,t){return t=Sr(t),t.tag=3,t.payload={element:null},t.callback=function(){Cc(e,n)},t}function fb(e){return e=Sr(e),e.tag=3,e}function hb(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){jv(n,t,a)}}var l=t.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){jv(n,t,a),typeof r!="function"&&(zr===null?zr=new Set([this]):zr.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function V3(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&wi(n,t,r,!0),t=Wn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return tt===null?kc():t.alternate===null&&xn===0&&(xn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===Sc?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Rf(e,a,r)),!1;case 22:return t.flags|=65536,a===Sc?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Rf(e,a,r)),!1}throw Error(G(435,t.tag))}return Rf(e,a,r),kc(),!1}if(Be)return n=Wn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==wh&&(e=Error(G(422),{cause:a}),eo(Qt(e,t)))):(a!==wh&&(n=Error(G(423),{cause:a}),eo(Qt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Qt(a,t),r=Dh(e.stateNode,a,r),Tf(e,r),xn!==4&&(xn=2)),!1;var i=Error(G(520),{cause:a});if(i=Qt(i,t),Il===null?Il=[i]:Il.push(i),xn!==4&&(xn=2),n===null)return!0;a=Qt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Dh(t.stateNode,a,e),Tf(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(zr===null||!zr.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=fb(r),hb(r,e,t,a),Tf(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var u0=Error(G(461)),Cn=!1;function Rn(e,n,t,a){n.child=e===null?C1(n,null,t,a):zi(n,e.child,t,a)}function Cv(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var l={};for(var c in a)c!=="ref"&&(l[c]=a[c])}else l=a;return Ti(n),a=Wm(e,n,t,l,i,r),c=Jm(),e!==null&&!Cn?(e0(e,n,r),Pa(e,n,r)):(Be&&c&&id(n),n.flags|=1,Rn(e,n,a,r),n.child)}function Nv(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!Pm(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,mb(e,n,i,a,r)):(e=qu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!d0(e,r)){var l=i.memoizedProps;if(t=t.compare,t=t!==null?t:Wl,t(l,a)&&e.ref===n.ref)return Pa(e,n,r)}return n.flags|=1,e=Ua(i,a),e.ref=n.ref,e.return=n,n.child=e}function mb(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Wl(i,a)&&e.ref===n.ref)if(Cn=!1,n.pendingProps=a=i,d0(e,r))e.flags&131072&&(Cn=!0);else return n.lanes=e.lanes,Pa(e,n,r)}return kh(e,n,t,a,r)}function pb(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return _v(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Pu(n,i!==null?i.cachePool:null),i!==null?yv(n,i):Nh(),O1(n);else return a=n.lanes=536870912,_v(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Pu(n,i.cachePool),yv(n,i),Er(),n.memoizedState=null):(e!==null&&Pu(n,null),Nh(),Er());return Rn(e,n,r,t),n.child}function ql(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function _v(e,n,t,a,r){var i=Vm();return i=i===null?null:{parent:jn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Pu(n,null),Nh(),O1(n),e!==null&&wi(e,n,a,!0),n.childLanes=r,null}function Vu(e,n){return n=dd({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Ov(e,n,t){return zi(n,e.child,null,t),e=Vu(n,n.pendingProps),e.flags|=2,_t(n),n.memoizedState=null,e}function G3(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Be){if(a.mode==="hidden")return e=Vu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ql(null,e);if(_h(n),(e=un)?(e=m2(e,Zt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Or!==null?{id:xa,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},t=x1(e),t.return=n,n.child=t,$n=n,un=null)):e=null,e===null)throw Ar(n);return n.lanes=536870912,null}return Vu(n,a)}var i=e.memoizedState;if(i!==null){var l=i.dehydrated;if(_h(n),r)if(n.flags&256)n.flags&=-257,n=Ov(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(G(558));else if(Cn||wi(e,n,t,!1),r=(t&e.childLanes)!==0,Cn||r){if(Rr.current===null){if(a=an,a!==null&&(l=Kg(a,t),l!==0&&l!==i.retryLane))throw i.retryLane=l,Bi(e,l),St(a,e,l),u0;kc()}n=Ov(e,n,t)}else e=i.treeContext,un=Xt(l.nextSibling),$n=n,Be=!0,xr=null,Zt=!1,e!==null&&w1(n,e),n=Vu(n,a),n.flags|=134221824;return n}return e=Ua(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function es(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(G(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function kh(e,n,t,a,r){return Ti(n),t=Wm(e,n,t,a,void 0,r),a=Jm(),e!==null&&!Cn?(e0(e,n,r),Pa(e,n,r)):(Be&&a&&id(n),n.flags|=1,Rn(e,n,t,r),n.child)}function Av(e,n,t,a,r,i){return Ti(n),n.updateQueue=null,t=R1(n,a,t,r),A1(e),a=Jm(),e!==null&&!Cn?(e0(e,n,i),Pa(e,n,i)):(Be&&a&&id(n),n.flags|=1,Rn(e,n,t,i),n.child)}function Rv(e,n,t,a,r){if(Ti(n),n.stateNode===null){var i=fs,l=t.contextType;typeof l=="object"&&l!==null&&(i=Gn(l)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Mh,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Qm(n),l=t.contextType,i.context=typeof l=="object"&&l!==null?Gn(l):fs,i.state=n.memoizedState,l=t.getDerivedStateFromProps,typeof l=="function"&&(zf(n,t,l,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(l=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),l!==i.state&&Mh.enqueueReplaceState(i,i.state,null),Ll(n,a,i,r),Hl(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var c=n.memoizedProps,f=Ci(t,c);i.props=f;var m=i.context,p=t.contextType;l=fs,typeof p=="object"&&p!==null&&(l=Gn(p));var w=t.getDerivedStateFromProps;p=typeof w=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=n.pendingProps!==c,p||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||m!==l)&&zv(n,i,a,l),or=!1;var g=n.memoizedState;i.state=g,Ll(n,a,i,r),Hl(),m=n.memoizedState,c||g!==m||or?(typeof w=="function"&&(zf(n,t,w,a),m=n.memoizedState),(f=or||Ev(n,t,f,a,g,m,l))?(p||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=m),i.props=a,i.state=m,i.context=l,a=f):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,jh(e,n),l=n.memoizedProps,p=Ci(t,l),i.props=p,w=n.pendingProps,g=i.context,m=t.contextType,f=fs,typeof m=="object"&&m!==null&&(f=Gn(m)),c=t.getDerivedStateFromProps,(m=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==w||g!==f)&&zv(n,i,a,f),or=!1,g=n.memoizedState,i.state=g,Ll(n,a,i,r),Hl();var T=n.memoizedState;l!==w||g!==T||or||e!==null&&e.dependencies!==null&&xc(e.dependencies)?(typeof c=="function"&&(zf(n,t,c,a),T=n.memoizedState),(p=or||Ev(n,t,p,a,g,T,f)||e!==null&&e.dependencies!==null&&xc(e.dependencies))?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,T,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,T,f)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=T),i.props=a,i.state=T,i.context=f,a=p):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,es(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=zi(n,e.child,null,r),n.child=zi(n,null,t,r)):Rn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Pa(e,n,r),e}function Mv(e,n,t,a){return Si(),n.flags|=256,Rn(e,n,t,a),n.child}var Bh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Uh(e){return{baseLanes:e,cachePool:E1()}}function Hh(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=At),e}function vb(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(Zn.current&2)!==0),l&&(r=!0,n.flags&=-129),l=(n.flags&32)!==0,n.flags&=-33,e===null){if(Be){if(r?Tr(n):Er(),(e=un)?(e=m2(e,Zt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Or!==null?{id:xa,overflow:Sa}:null,retryLane:536870912,hydrationErrors:null},t=x1(e),t.return=n,n.child=t,$n=n,un=null)):e=null,e===null)throw Ar(n);return T0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Er(),r=n.mode,i=dd({mode:"hidden",children:i},r),a=mi(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=Uh(t),a.childLanes=Hh(e,l,t),n.memoizedState=Bh,ql(null,a)):(Tr(n),c0(n,i))}var c=e.memoizedState;if(c!==null){var f=c.dehydrated;if(f!==null)return Q3(e,n,i,l,a,f,c,t)}return r?(Er(),r=a.fallback,i=n.mode,c=e.child,f=c.sibling,a=Ua(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,f!==null?r=Ua(f,r):(r=mi(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,ql(null,a),a=n.child,r=e.child.memoizedState,r===null?r=Uh(t):(i=r.cachePool,i!==null?(c=jn._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=E1(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=Hh(e,l,t),n.memoizedState=Bh,ql(e.child,a)):(Tr(n),t=e.child,e=t.sibling,t=Ua(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(l=n.deletions,l===null?(n.deletions=[e],n.flags|=16):l.push(e)),n.child=t,n.memoizedState=null,t)}function c0(e,n){return n=dd({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function dd(e,n){return e=xt(22,e,null,n),e.lanes=0,e}function gu(e,n,t){return zi(n,e.child,null,t),e=c0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Q3(e,n,t,a,r,i,l,c){if(t)return n.flags&256?(Tr(n),n.flags&=-257,gu(e,n,c)):n.memoizedState!==null?(Er(),n.child=e.child,n.flags|=128,null):(Er(),i=r.fallback,l=n.mode,r=dd({mode:"visible",children:r.children},l),i=mi(i,l,c,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,zi(n,e.child,null,c),r=n.child,r.memoizedState=Uh(c),r.childLanes=Hh(e,a,c),n.memoizedState=Bh,ql(null,r));if(Tr(n),T0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var f=a.dgst;return a=f,a!==""&&(r=Error(G(419)),r.stack="",r.digest=a,eo({value:r,source:null,stack:null})),gu(e,n,c)}if(Cn||wi(e,n,c,!1),a=(c&e.childLanes)!==0,Cn||a){if(Rr.current!==null)return gu(e,n,c);if(a=an,a!==null&&(r=Kg(a,c),r!==0&&r!==l.retryLane))throw l.retryLane=r,Bi(e,r),St(a,e,r),u0;return um(i)||kc(),gu(e,n,c)}return um(i)?(n.flags|=192,n.child=e.child,null):(e=l.treeContext,un=Xt(i.nextSibling),$n=n,Be=!0,xr=null,Zt=!1,e!==null&&w1(n,e),n=c0(n,r.children),n.flags|=134221824,n)}function Dv(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Yu(e.return,n,t)}function kv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Tc(t)===null&&(n=e),e=e.sibling}return n}function bu(e,n,t,a,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(l.isBackwards=n,l.rendering=null,l.renderingStartTime=0,l.last=a,l.tail=t,l.tailMode=r,l.treeForkCount=i)}function jf(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Lh(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var l=Zn.current;if(n.flags&128)return to(n,l),null;var c=(l&2)!==0;if(c?(l=l&1|2,n.flags|=128):l&=1,to(n,l),r==="backwards"&&e!==null?(jf(e),Rn(e,n,a,t),jf(e)):Rn(e,n,a,t),a=Be?Jl:0,!c&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dv(e,t,n);else if(e.tag===19)Dv(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=kv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,jf(n)),bu(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Tc(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}bu(n,!0,t,null,i,a);break;case"together":bu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=kv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),bu(n,!1,r,t,i,a)}return n.child}function Bv(e,n,t){var a=n.pendingProps;return hr(n,n.type,a.value),Rn(e,n,a.children,t),n.child}function Pa(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Dr|=n.lanes,!(t&n.childLanes))if(e!==null){if(wi(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(G(153));if(n.child!==null){for(e=n.child,t=Ua(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ua(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function d0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&xc(e)))}function Z3(e,n,t){switch(n.tag){case 3:fc(n,n.stateNode.containerInfo),hr(n,jn,e.memoizedState.cache),Si();break;case 27:case 5:fh(n);break;case 4:fc(n,n.stateNode.containerInfo);break;case 10:hr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,_h(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Tr(n),n.flags|=128,null;a=wi(e,n,t,!1);var r=n.child.childLanes;return a||t&r?vb(e,n,t):(Tr(n),e=Pa(e,n,t),e!==null?e.sibling:null)}Tr(n);break;case 19:if(n.flags&128)return Lh(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(wi(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Lh(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),to(n,Zn.current),a)break;return null;case 22:return n.lanes=0,pb(e,n,t,n.pendingProps);case 24:hr(n,jn,e.memoizedState.cache)}return Pa(e,n,t)}function yb(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)Cn=!0;else{if(!d0(e,t)&&!(n.flags&128))return Cn=!1,Z3(e,n,t);Cn=!!(e.flags&131072)}else Cn=!1,Be&&n.flags&1048576&&S1(n,Jl,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=si(n.elementType),n.type=e,typeof e=="function")Pm(e)?(a=Ci(e,a),n.tag=1,n=Rv(null,n,e,a,t)):(n.tag=0,n=kh(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===Om){n.tag=11,n=Cv(null,n,e,a,t);break e}else if(r===Am){n.tag=14,n=Nv(null,n,e,a,t);break e}else if(r===ga){n.tag=10,n.type=e,n=Bv(null,n,t);break e}}throw n=ch(e)||e,Error(G(306,n,""))}}return n;case 0:return kh(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=Ci(a,n.pendingProps),Rv(e,n,a,r,t);case 3:e:{if(fc(n,n.stateNode.containerInfo),e===null)throw Error(G(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,jh(e,n),Ll(n,a,null,t);var l=n.memoizedState;if(a=l.cache,hr(n,jn,a),a!==i.cache&&Eh(n,[jn],t,!0),Hl(),a=l.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:l.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=Mv(e,n,a,t);break e}else if(a!==r){r=Qt(Error(G(424)),n),eo(r),n=Mv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(un=Xt(e.firstChild),$n=n,Be=!0,xr=null,Zt=!0,t=C1(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Si(),a===r){n=Pa(e,n,t);break e}Rn(e,n,a,t)}n=n.child}return n;case 26:return es(e,n),e===null?(t=ly(n.type,null,n.pendingProps,null))?n.memoizedState=t:Be||(n.stateNode=s2(n.type,n.pendingProps,br.current,n)):n.memoizedState=ly(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return fh(n),e===null&&Be&&(a=n.stateNode=p2(n.type,n.pendingProps,br.current),$n=n,Zt=!0,r=un,Lr(n.type)?(cm=r,un=Xt(a.firstChild)):un=r),Rn(e,n,n.pendingProps.children,t),es(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Be&&((r=a=un)&&(a=PT(a,n.type,n.pendingProps,Zt),a!==null?(n.stateNode=a,$n=n,un=Xt(a.firstChild),Zt=!1,r=!0):r=!1),r||Ar(n)),fh(n),r=n.type,i=n.pendingProps,l=e!==null?e.memoizedProps:null,a=i.children,sm(r,i)?a=null:l!==null&&sm(r,l)&&(n.flags|=32),n.memoizedState!==null&&(r=Wm(e,n,H3,null,null,t),$s._currentValue=r),es(e,n),Rn(e,n,a,t),n.child;case 6:return e===null&&Be&&((e=t=un)&&(t=IT(t,n.pendingProps,Zt),t!==null?(n.stateNode=t,$n=n,un=null,e=!0):e=!1),e||Ar(n)),null;case 13:return vb(e,n,t);case 4:return fc(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=zi(n,null,a,t):Rn(e,n,a,t),n.child;case 11:return Cv(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,es(e,n),Rn(e,n,a,t),n.child;case 8:return Rn(e,n,n.pendingProps.children,t),n.child;case 12:return Rn(e,n,n.pendingProps.children,t),n.child;case 10:return Bv(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Ti(n),r=Gn(r),a=a(r),n.flags|=1,Rn(e,n,a,t),n.child;case 14:return Nv(e,n,n.type,n.pendingProps,t);case 15:return mb(e,n,n.type,n.pendingProps,t);case 19:return Lh(e,n,t);case 31:return G3(e,n,t);case 22:return pb(e,n,t,n.pendingProps);case 24:return Ti(n),a=Gn(jn),e===null?(r=Vm(),r===null&&(r=an,i=Km(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},Qm(n),hr(n,jn,r)):(e.lanes&t&&(jh(e,n),Ll(n,null,null,t),Hl()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),hr(n,jn,a)):(a=i.cache,hr(n,jn,a),a!==r.cache&&Eh(n,[jn],t,!0))),Rn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Be&&id(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:es(e,n),Rn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(G(156,n.tag))}function Ra(e){e.flags|=4}function Cf(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?cy(n,a):cy(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Vb())e.flags|=8192;else throw vi=Sc,Gm}else e.flags&=-16777217}function Uv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!b2(n))if(Vb())e.flags|=8192;else throw vi=Sc,Gm}function xu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Yg():536870912,e.lanes|=n,Ds|=n)}function pl(e,n){if(!Be)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function on(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function X3(e,n,t){var a=n.pendingProps;switch(Im(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return on(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ha(jn),Os(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Vi(n)?Ra(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,wf())),on(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Ra(n),i!==null?(on(n),Uv(n,i)):(on(n),Cf(n,r,null,a,t))):i?i!==e.memoizedState?(Ra(n),on(n),Uv(n,i)):(on(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Ra(n),on(n),Cf(n,r,e,a,t)),null;case 27:if(hc(n),t=br.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ra(n);else{if(!a){if(n.stateNode===null)throw Error(G(166));return on(n),n.subtreeFlags&=-33554433,null}e=wa.current,Vi(n)?cv(n):(e=p2(r,a,t),n.stateNode=e,Ra(n))}return on(n),n.subtreeFlags&=-33554433,null;case 5:if(hc(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ra(n);else{if(!a){if(n.stateNode===null)throw Error(G(166));return on(n),n.subtreeFlags&=-33554433,null}if(i=wa.current,Vi(n))cv(n);else{var l=so(br.current);switch(i){case 1:i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=l.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?l.createElement(r,{is:a.is}):l.createElement(r)}}i[Vn]=n,i[Tt]=a;e:for(l=n.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===n)break e;for(;l.sibling===null;){if(l.return===null||l.return===n)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}n.stateNode=i;e:switch(Xn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Ra(n)}}return on(n),n.subtreeFlags&=-33554433,Cf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Ra(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(G(166));if(e=br.current,Vi(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=$n,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Vn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||r2(e.nodeValue,t)),e||Ar(n,!0)}else e=so(e).createTextNode(a),e[Vn]=n,n.stateNode=e}return on(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Vi(n),t!==null){if(e===null){if(!a)throw Error(G(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(557));e[Vn]=n}else Si(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),e=!1}else t=wf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(_t(n),n):(_t(n),null);if(n.flags&128)throw Error(G(558))}return on(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Vi(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(G(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(G(317));r[Vn]=n}else Si(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),r=!1}else r=wf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(_t(n),n):(_t(n),null)}return _t(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),xu(n,n.updateQueue),on(n),null);case 4:return Os(),e===null&&x0(n.stateNode.containerInfo),n.flags|=67108864,on(n),null;case 10:return Ha(n.type),on(n),null;case 19:if(Xm(n),a=n.memoizedState,a===null)return on(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)pl(a,!1);else{if(xn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=Tc(e),i!==null){for(n.flags|=128,pl(a,!1),e=i.updateQueue,n.updateQueue=e,xu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)b1(t,e),t=t.sibling;return to(n,Zn.current&1|2),Be&&Da(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Rt()>Mc&&(n.flags|=128,r=!0,pl(a,!1),n.lanes=4194304)}else{if(!r)if(e=Tc(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,xu(n,e),pl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Be)return on(n),null}else 2*Rt()-a.renderingStartTime>Mc&&t!==536870912&&(n.flags|=128,r=!0,pl(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Rt(),e.sibling=null,i=Zn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Be?to(n,i):(t=i,dn(Wn,n),dn(Zn,t),tt===null&&(tt=n)),Be&&Da(n,a.treeForkCount),e}return on(n),null;case 22:case 23:return _t(n),Zm(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),t=n.updateQueue,t!==null&&xu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Qn(pi),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ha(jn),on(n),null;case 25:return null;case 30:return n.flags|=33554432,on(n),null}throw Error(G(156,n.tag))}function F3(e,n){switch(Im(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ha(jn),Os(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return hc(n),null;case 31:if(n.memoizedState!==null){if(_t(n),n.alternate===null)throw Error(G(340));Si()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(_t(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(G(340));Si()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Xm(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Os(),null;case 10:return Ha(n.type),null;case 22:case 23:return _t(n),Zm(),e!==null&&Qn(pi),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ha(jn),null;case 25:return null;default:return null}}function gb(e,n){switch(Im(n),n.tag){case 3:Ha(jn),Os();break;case 26:case 27:case 5:hc(n);break;case 4:Os();break;case 31:n.memoizedState!==null&&_t(n);break;case 13:_t(n);break;case 19:Xm(n);break;case 10:Ha(n.type);break;case 22:case 23:_t(n),Zm(),e!==null&&Qn(pi);break;case 24:Ha(jn)}}function jo(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,l=t.inst;a=i(),l.destroy=a}t=t.next}while(t!==r)}}catch(c){Je(n,n.return,c)}}function Mr(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var l=a.inst,c=l.destroy;if(c!==void 0){l.destroy=void 0,r=n;var f=t,m=c;try{m()}catch(p){Je(r,f,p)}}}a=a.next}while(a!==i)}}catch(p){Je(n,n.return,p)}}function bb(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{_1(n,t)}catch(a){Je(e,e.return,a)}}}function xb(e,n,t){t.props=Ci(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Je(e,n,a)}}function pa(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=$a(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=u2(i)),a=r.ref;break;case 7:if(e.stateNode===null){var l=new Ut(e);wt(e.child,!1,qT,l,void 0,void 0),e.stateNode=l}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(c){Je(e,n,c)}}function Kn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Je(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Je(e,n,r)}else t.current=null}function Nc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)h2(e.stateNode,n[t])}function Hv(e){for(var n=e.return;n!==null&&(h0(n)&&h2(e.stateNode,n.stateNode),!f0(n));)n=n.return}function Yl(e){for(var n=e.return;n!==null&&(h0(n)&&YT(e.stateNode,n.stateNode),!f0(n));)n=n.return}function f0(e){return e.tag===5||e.tag===3||e.tag===27}function h0(e){return e&&e.tag===7&&e.stateNode!==null}function $h(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Je(e,e.return,r)}}function Nf(e,n,t){try{var a=e.stateNode;TT(a,e.type,t,n),a[Tt]=n}catch(r){Je(e,e.return,r)}}function Sb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Lr(e.type)||e.tag===4}function _f(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Sb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Lr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function qh(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ba)),Nc(e,a),Ve=!0;else if(r!==4&&(r===27&&(Nc(e,a),a=null,Lr(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(qh(e,n,t,a),e=e.sibling;e!==null;)qh(e,n,t,a),e=e.sibling}function _c(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Nc(e,a),Ve=!0;else if(r!==4&&(r===27&&(Nc(e,a),a=null,Lr(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(_c(e,n,t,a),e=e.sibling;e!==null;)_c(e,n,t,a),e=e.sibling}function wb(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Xn(n,a,t),n[Vn]=e,n[Tt]=t}catch(i){Je(e,e.return,i)}}var Oc=!1,Ot=null;function Lv(e){(e.tag===30||e.subtreeFlags&33554432)&&(Oc=!0)}var ya=null;function $v(){var e=ya;return ya=null,e}var bt=0;function Xs(e,n,t,a,r){return bt=0,Tb(e.child,n,t,a,r)}function Tb(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(a!==null){var c=lm(l);a.push(c),c.view&&(i=!0)}else i||lm(l).view&&(i=!0);Oc=!0,l2(l,bt===0?n:n+"_"+bt,t),bt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||Tb(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function Ea(e,n){for(;e!==null;)e.tag===5?o2(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ea(e.child,n)),e=e.sibling}function Gu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Gu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(G(544));var t=n.name;n=Va(n.default,n.share),n!=="none"&&(Xs(e,t,n,null,!1)||Ea(e.child,!1))}e=e.sibling}}function Yh(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=$a(a,t),i=Va(a.default,t.paired?a.share:a.enter);i!=="none"?Xs(e,r,i,null,!1)?(Gu(e),t.paired||n||ks(e,a.onEnter)):Ea(e.child,!1):Gu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Yh(e,n),e=e.sibling;else Gu(e)}function Ph(e){if(Ot!==null&&Ot.size!==0){var n=Ot;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Va(t.default,t.share);if(i!=="none"&&(Xs(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,ks(e,t.onShare)):Ea(e.child,!1)),n.delete(a),n.size===0)break}}}Ph(e)}e=e.sibling}}}function Ih(e){if(e.tag===30){var n=e.memoizedProps,t=$a(n,e.stateNode),a=Ot!==null?Ot.get(t):void 0,r=Va(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Xs(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Ot.delete(t),ks(e,n.onShare)):ks(e,n.onExit):Ea(e.child,!1)),Ot!==null&&Ph(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ih(e),e=e.sibling;else Ot!==null&&Ph(e)}function Eb(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=$a(n,e.stateNode);n=Va(n.default,n.update),e.flags&=-5,n!=="none"&&Xs(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Eb(e);e=e.sibling}}function Kh(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ea(e.child,!1))}Kh(e)}e=e.sibling}}function Qu(e){if(e.tag===30)e.stateNode.paired=null,Ea(e.child,!1),Kh(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Qu(e),e=e.sibling;else Kh(e)}function zb(e){for(e=e.child;e!==null;)e.tag===30?Ea(e.child,!1):e.subtreeFlags&33554432&&zb(e),e=e.sibling}function m0(e,n,t,a,r,i,l){for(var c=!1;n!==null;){if(n.tag===5){var f=n.stateNode;if(i!==null&&bt<i.length){var m=i[bt],p=lm(f);(m.view||p.view)&&(c=!0);var w;if(w=(e.flags&4)===0)if(p.clip)w=!0;else{w=m.rect;var g=p.rect;w=w.y!==g.y||w.x!==g.x||w.height!==g.height||w.width!==g.width}w&&(e.flags|=4),p.abs?p=!m.abs:(m=m.rect,p=p.rect,p=m.height!==p.height||m.width!==p.width),p&&(e.flags|=32)}else e.flags|=32;e.flags&4&&l2(f,bt===0?t:t+"_"+bt,r),c&&e.flags&4||(ya===null&&(ya=[]),ya.push(f,bt===0?a:a+"_"+bt,n.memoizedProps)),bt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&l?e.flags|=n.flags&32:m0(e,n.child,t,a,r,i,l)&&(c=!0));n=n.sibling}return c}function jb(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=$a(t,a),i=Va(t.default,t.update),l;l=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;bt=0,r=m0(a,c,r,r,i,l,!1),e.flags&4&&r&&ks(e,t.onUpdate)}else e.subtreeFlags&33554432&&jb(e);e=e.sibling}}var Un=!1,Xe=!1,ca=!1,Of=!1,qv=typeof WeakSet=="function"?WeakSet:Set,Hn=null,da=!1,Nl=!1,Ac=!1,Vh=!1;function W3(e,n,t){if(e=e.containerInfo,rm=qs,e=d1(e),$m(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var c=0,f=-1,m=-1,p=0,w=0,g=e,T=null;n:for(;;){for(var x;g!==a||i!==0&&g.nodeType!==3||(f=c+i),g!==l||r!==0&&g.nodeType!==3||(m=c+r),g.nodeType===3&&(c+=g.nodeValue.length),(x=g.firstChild)!==null;)T=g,g=x;for(;;){if(g===e)break n;if(T===a&&++p===i&&(f=c),T===l&&++w===r&&(m=c),(x=g.nextSibling)!==null)break;g=T,T=g.parentNode}g=x}a=f===-1||m===-1?null:{start:f,end:m}}else a=null}a=a||{start:0,end:0}}else a=null;for(im={focusedElem:e,selectionRange:a},qs=!1,t=(t&335544064)===t,Hn=n,n=t?9270:1024;Hn!==null;){if(e=Hn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Ih(a[i]);if(e.alternate===null&&e.flags&2)t&&Lv(e),Su(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Ih(a),Su(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Lv(e),Su(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Hn=a):(t&&Eb(e),Su(t))}}Ot=null}function Su(e){for(;Hn!==null;){var n=Hn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var l=Ci(n.type,r);t=i.getSnapshotBeforeUpdate(l,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(c){Je(n,n.return,c)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)om(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":om(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=$a(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Va(r.default,r.update),r!=="none"&&Xs(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(G(163))}if(a=n.sibling,a!==null){a.return=n.return,Hn=a;break}Hn=n.return}}function Cb(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:fa(e,t),a&4&&jo(5,t);break;case 1:if(fa(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(l){Je(t,t.return,l)}else{var r=Ci(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Je(t,t.return,l)}}a&64&&bb(t),a&512&&pa(t,t.return);break;case 3:if(fa(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{_1(e,n)}catch(l){Je(t,t.return,l)}}break;case 27:n===null&&a&4&&wb(t);case 26:case 5:fa(e,t),n===null&&a&4&&$h(t),a&512&&pa(t,t.return);break;case 12:fa(e,t);break;case 31:fa(e,t),a&4&&Ab(e,t);break;case 13:fa(e,t),a&4&&Rb(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=cT.bind(null,t),KT(e,t))));break;case 22:if(a=t.memoizedState!==null||Un,!a){var i=n!==null&&n.memoizedState!==null||Xe;n=Un,r=Xe,Un=a,(Xe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),ra(e,t,a)):fa(e,t),Un=n,Xe=r}break;case 30:fa(e,t),a&512&&pa(t,t.return);break;case 7:a&512&&pa(t,t.return);default:fa(e,t)}}function Gh(e,n){for(e=e.child;e!==null;)Nb(e,n),e=e.sibling}function Nb(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,l=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(f){Je(e,e.return,f)}Qh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ve=!0}catch(f){Je(e,e.return,f)}break;case 18:try{var c=e.stateNode;n?ny(c,!0):ny(e.stateNode,!1)}catch(f){Je(e,e.return,f)}break;case 22:case 23:e.memoizedState===null&&Gh(e,n);break;default:Gh(e,n)}}function Qh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Nb(t,a);break e;case 22:t.memoizedState===null&&Qh(t,a);break e;default:Qh(t,a)}}e=e.sibling}}function _b(e){var n=e.alternate;n!==null&&(e.alternate=null,_b(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Jc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pn=null,vt=!1;function na(e,n,t){for(t=t.child;t!==null;)Ob(e,n,t),t=t.sibling}function Ob(e,n,t){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(bo,t)}catch{}switch(t.tag){case 26:Xe||Kn(t,n),na(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Xe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xe||Kn(t,n),Yl(t);var a=pn,r=vt;Lr(t.type)&&(pn=t.stateNode,vt=!1),na(e,n,t),v2(t.stateNode,t.type,t.memoizedProps),pn=a,vt=r;break;case 5:Xe||Kn(t,n),Yl(t);case 6:if(t.tag===6&&Yl(t),a=pn,r=vt,pn=null,na(e,n,t),pn=a,vt=r,pn!==null)if(vt)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(t.stateNode),Ve=!0}catch(i){Je(t,n,i)}else try{pn.removeChild(t.stateNode),Ve=!0}catch(i){Je(t,n,i)}break;case 18:pn!==null&&(vt?(e=pn,ey(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Ys(e)):ey(pn,t.stateNode));break;case 4:a=pn,r=vt,pn=t.stateNode.containerInfo,vt=!0,na(e,n,t),pn=a,vt=r;break;case 0:case 11:case 14:case 15:Mr(2,t,n),Xe||Mr(4,t,n),na(e,n,t);break;case 1:Xe||(Kn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&xb(t,n,a)),na(e,n,t);break;case 21:na(e,n,t);break;case 22:Xe=(a=Xe)||t.memoizedState!==null,na(e,n,t),Xe=a;break;case 30:Kn(t,n),na(e,n,t);break;case 7:Xe||Kn(t,n),na(e,n,t);break;default:na(e,n,t)}}function Ab(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ys(e)}catch(t){Je(n,n.return,t)}}}function Rb(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ys(e)}catch(t){Je(n,n.return,t)}}function J3(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new qv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new qv),n;default:throw Error(G(435,e.tag))}}function wu(e,n){var t=J3(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=dT.bind(null,e,a);a.then(r,r)}})}function lt(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],l=e,c=n,f=c;e:for(;f!==null;){switch(f.tag){case 27:if(Lr(f.type)){pn=f.stateNode,vt=!1;break e}break;case 5:pn=f.stateNode,vt=!1;break e;case 3:case 4:pn=f.stateNode.containerInfo,vt=!0;break e}f=f.return}if(pn===null)throw Error(G(160));Ob(l,c,i),pn=null,vt=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Mb(n,e,t),n=n.sibling}var ia=null;function Mb(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var l=a[i];l.ref.impl=l.nextImpl}lt(n,e,t),ot(e),r&4&&(Mr(3,e,e.return),jo(3,e),Mr(5,e,e.return));break;case 1:lt(n,e,t),ot(e),r&512&&(Xe||a===null||Kn(a,a.return)),r&64&&Un&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=ia,lt(n,e,t),ot(e),r&512&&(Xe||a===null||Kn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Un)e.stateNode=s2(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[wo]||a[Vn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Xn(a,n,t),a[Vn]=e,Ln(a),n=a;break e;case"link":if(i=uy("link","href",r).get(n+(t.href||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(l,1);break n}}a=r.createElement(n),Xn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=uy("meta","content",r).get(n+(t.content||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(l,1);break n}}a=r.createElement(n),Xn(a,n,t),r.head.appendChild(a);break;default:throw Error(G(468,n))}a[Vn]=e,Ln(a),n=a}e.stateNode=n}else Un||dm(i,e.type,e.stateNode);else e.stateNode=oy(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Xe||n.parentNode.removeChild(n)):r.count--,t===null?Un||dm(i,e.type,e.stateNode):oy(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Nf(e,e.memoizedProps,a.memoizedProps);break;case 27:lt(n,e,t),ot(e),r&512&&(Xe||a===null||Kn(a,a.return)),a!==null&&r&4&&Nf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ca,ca=!1,lt(n,e,t),ca=i,ot(e),r&512&&(Xe||a===null||Kn(a,a.return)),e.flags&32){n=e.stateNode;try{Rs(n,""),Ve=!0}catch(p){Je(e,e.return,p)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Nf(e,n,a!==null?a.memoizedProps:n)),r&1024&&(Of=!0);break;case 6:if(lt(n,e,t),ot(e),r&4){if(e.stateNode===null)throw Error(G(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ve=!0}catch(p){Je(e,e.return,p)}}break;case 3:if(Ve=!1,Wu=null,i=ia,ia=lo(n.containerInfo),lt(n,e,t),ia=i,ot(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Ys(n.containerInfo)}catch(p){Je(e,e.return,p)}Of&&(Of=!1,Db(e)),Ve=!1;break;case 4:r=ca,ca=Un,a=Vp(),i=ia,ia=lo(e.stateNode.containerInfo),lt(n,e,t),ot(e),ia=i,Ve&&Nl&&(Ac=!0),Ve=a,ca=r;break;case 12:lt(n,e,t),ot(e);break;case 31:lt(n,e,t),ot(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,wu(e,n)));break;case 13:lt(n,e,t),ot(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(fd=Rt()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,wu(e,n)));break;case 22:i=e.memoizedState!==null,l=a!==null&&a.memoizedState!==null;var c=Un,f=Xe,m=ca;Un=c||i,ca=m||i,Xe=f||l,lt(n,e,t),Xe=f,ca=m,Un=c,ot(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||l||Un||Xe||(n=l||Xe,t=Un,a=Xe,Un=i||Un,Xe=n,sr(e,2),Un=t,Xe=a),!i&&ca||Gh(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,wu(e,t))));break;case 19:lt(n,e,t),ot(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,wu(e,n)));break;case 30:r&512&&(Xe||a===null||Kn(a,a.return)),r=Vp(),i=Nl,l=(t&335544064)===t,c=e.memoizedProps,Nl=l&&Va(c.default,c.update)!=="none",lt(n,e,t),ot(e),l&&a!==null&&Ve&&(e.flags|=4),Nl=i,Ve=r;break;case 21:break;case 7:r&512&&(Xe||a===null||Kn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:lt(n,e,t),ot(e)}}function ot(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Sb(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(h0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(f0(r))break;r=r.return}var l=a;if(t==null)throw Error(G(160));switch(t.tag){case 27:var c=t.stateNode,f=_f(e);_c(e,f,c,l);break;case 5:var m=t.stateNode;t.flags&32&&(Rs(m,""),t.flags&=-33);var p=_f(e);_c(e,p,m,l);break;case 3:case 4:var w=t.stateNode.containerInfo,g=_f(e);qh(e,g,w,l);break;default:throw Error(G(161))}}catch(T){Je(e,e.return,T)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Db(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Db(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,qs=!0,n.reset(),qs=!1),e=e.sibling}}function Gi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)kb(n,e),n=n.sibling;else jb(n)}function kb(e,n){var t=e.alternate;if(t===null)Yh(e,!1);else switch(e.tag){case 3:if(Vh=da=!1,$v(),Gi(n,e),!da&&!Ac){if(e=ya,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];o2(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Vh=!0}ya=null;break;case 5:Gi(n,e);break;case 4:a=da,da=!1,Gi(n,e),da&&(Ac=!0),da=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Yh(e,!1):Gi(n,e));break;case 30:a=da,r=$v(),da=!1,Gi(n,e),da&&(e.flags|=4);var i=e.memoizedProps,l=e.stateNode;n=$a(i,l),l=$a(t.memoizedProps,l);var c=Va(i.default,i.update);c==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,bt=0,n=m0(e,t,n,l,c,i,!0),bt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(ks(e,e.memoizedProps.onUpdate),ya=r):r!==null&&(r.push.apply(r,ya),ya=r),da=e.flags&32?!0:a;break;default:Gi(n,e)}}function fa(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Cb(e,n.alternate,n),n=n.sibling}function sr(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Mr(4,t,t.return),sr(t,a);break;case 1:Kn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&xb(t,t.return,r),sr(t,a);break;case 27:a&2&&v2(t.stateNode,t.type,t.memoizedProps);case 5:Kn(t,t.return),t.tag!==5&&t.tag!==27||Yl(t),sr(t,a);break;case 6:Yl(t);break;case 26:Kn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Xe||r.parentNode.removeChild(r),sr(t,a);break;case 22:t.memoizedState===null&&sr(t,a);break;case 30:Kn(t,t.return),sr(t,a);break;case 7:Kn(t,t.return);default:sr(t,a)}e=e.sibling}}function ra(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,l=i.flags,c=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:ra(r,i,t),jo(4,i);break;case 1:if(ra(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(p){Je(a,a.return,p)}if(a=i,r=a.updateQueue,r!==null){var f=a.stateNode;try{var m=r.shared.hiddenCallbacks;if(m!==null)for(r.shared.hiddenCallbacks=null,r=0;r<m.length;r++)N1(m[r],f)}catch(p){Je(a,a.return,p)}}c&&l&64&&bb(i),pa(i,i.return);break;case 27:t&2&&wb(i);case 5:i.tag!==5&&i.tag!==27||Hv(i),ra(r,i,t),c&&a===null&&l&4&&$h(i),pa(i,i.return);break;case 6:Hv(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||Un||dm(lo(f.ownerDocument),i.type,f),ra(r,i,t),c&&a===null&&l&4&&$h(i),pa(i,i.return);break;case 12:ra(r,i,t);break;case 31:ra(r,i,t),c&&l&4&&Ab(r,i);break;case 13:ra(r,i,t),c&&l&4&&Rb(r,i);break;case 22:i.memoizedState===null&&ra(r,i,t),pa(i,i.return);break;case 30:ra(r,i,t),pa(i,i.return);break;case 7:pa(i,i.return);default:ra(r,i,t)}n=n.sibling}}function p0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Eo(t))}function v0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Eo(e))}function qt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)Bb(e,n,t,a),n=n.sibling;else r&&zb(n)}function Bb(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Qu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:qt(e,n,t,a),i&2048&&jo(9,n);break;case 1:qt(e,n,t,a);break;case 3:qt(e,n,t,a),r&&Vh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&Eo(i)));break;case 12:if(i&2048){qt(e,n,t,a),i=n.stateNode;try{var l=n.memoizedProps,c=l.id,f=l.onPostCommit;typeof f=="function"&&f(c,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(m){Je(n,n.return,m)}}else qt(e,n,t,a);break;case 31:qt(e,n,t,a);break;case 13:qt(e,n,t,a);break;case 23:break;case 22:l=n.stateNode,c=n.alternate,n.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&Qu(c),l._visibility&2?qt(e,n,t,a):Pl(e,n)):(r&&c!==null&&c.memoizedState!==null&&Qu(n),l._visibility&2?qt(e,n,t,a):(l._visibility|=2,ns(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&p0(c,n);break;case 24:qt(e,n,t,a),i&2048&&v0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(Ea(i.child,!0),Ea(n.child,!0))),qt(e,n,t,a);break;default:qt(e,n,t,a)}}function ns(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,l=n,c=t,f=a,m=l.flags;switch(l.tag){case 0:case 11:case 15:ns(i,l,c,f,r),jo(8,l);break;case 23:break;case 22:var p=l.stateNode;l.memoizedState!==null?p._visibility&2?ns(i,l,c,f,r):Pl(i,l):(p._visibility|=2,ns(i,l,c,f,r)),r&&m&2048&&p0(l.alternate,l);break;case 24:ns(i,l,c,f,r),r&&m&2048&&v0(l.alternate,l);break;default:ns(i,l,c,f,r)}n=n.sibling}}function Pl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Pl(t,a),r&2048&&p0(a.alternate,a);break;case 24:Pl(t,a),r&2048&&v0(a.alternate,a);break;default:Pl(t,a)}n=n.sibling}}var li=8192;function Jr(e,n,t){if(e.subtreeFlags&li)for(e=e.child;e!==null;)Ub(e,n,t),e=e.sibling}function Ub(e,n,t){switch(e.tag){case 26:Jr(e,n,t),e.flags&li&&(e.memoizedState!==null?iE(t,ia,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&dy(t,e)));break;case 5:Jr(e,n,t),e.flags&li&&(e=e.stateNode,(n&335544128)===n&&dy(t,e));break;case 3:case 4:var a=ia;ia=lo(e.stateNode.containerInfo),Jr(e,n,t),ia=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=li,li=16777216,Jr(e,n,t),li=a):Jr(e,n,t));break;case 30:if(e.flags&li&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Ot===null&&(Ot=new Map),Ot.set(a,r)}Jr(e,n,t);break;default:Jr(e,n,t)}}function Hb(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function vl(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Hn=a,$b(a,e)}Hb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Lb(e),e=e.sibling}function Lb(e){switch(e.tag){case 0:case 11:case 15:vl(e),e.flags&2048&&Mr(9,e,e.return);break;case 3:vl(e);break;case 12:vl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Zu(e)):vl(e);break;default:vl(e)}}function Zu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Hn=a,$b(a,e)}Hb(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Mr(8,n,n.return),Zu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Zu(n));break;default:Zu(n)}e=e.sibling}}function $b(e,n){for(;Hn!==null;){var t=Hn;switch(t.tag){case 0:case 11:case 15:Mr(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Eo(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Hn=a;else e:for(t=e;Hn!==null;){a=Hn;var r=a.sibling,i=a.return;if(_b(a),a===t){Hn=null;break e}if(r!==null){r.return=i,Hn=r;break e}Hn=i}}}var eT={getCacheForType:function(e){var n=Gn(jn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Gn(jn).controller.signal}},nT=typeof WeakMap=="function"?WeakMap:Map,Ge=0,an=null,He=null,$e=0,Fe=0,Ct=null,mr=!1,Fs=!1,y0=!1,Ia=0,xn=0,Dr=0,yi=0,Rc=0,At=0,Ds=0,Il=null,gt=null,Zh=!1,fd=0,qb=0,Mc=1/0,Dc=null,zr=null,gn=0,la=null,Ni=null,Ta=0,Xh=0,Fh=null,Yb=null,js=null,Cs=null,Ns=null,Kl=0,Xu=null;function kt(){return Ge&2&&$e!==0?$e&-$e:_e.T!==null?b0():Vg()}function Pb(){if(At===0)if(!($e&536870912)||Be){var e=du;du<<=1,!(du&3932160)&&(du=262144),At=e}else At=536870912;return e=Wn.current,e!==null&&(e.flags|=32),At}function ks(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=u2($a(e.memoizedProps,t))),Cs===null&&(Cs=[]),Cs.push(n.bind(null,a))}}function St(e,n,t){(e===an&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(Bs(e,0),pr(e,$e,At,!1)),So(e,t),(!(Ge&2)||e!==an)&&(e===an&&(!(Ge&2)&&(yi|=t),xn===4&&pr(e,$e,At,!1)),ja(e))}function Ib(e,n,t){if(Ge&6)throw Error(G(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||xo(e,n),r=a?rT(e,n):Af(e,n,!0),i=a;do{if(r===0){Fs&&!a&&pr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!tT(t)){r=Af(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){n=l;e:{var c=e;r=Il;var f=c.current.memoizedState.isDehydrated;if(f&&(Bs(c,l).flags|=256),l=Af(c,l,!1),l!==2&&l!==6){if(y0&&!f){c.errorRecoveryDisabledLanes|=i,yi|=i,r=4;break e}i=gt,gt=r,i!==null&&(gt===null?gt=i:gt.push.apply(gt,i))}r=l}if(i=!1,r!==2)continue}}if(r===1){Bs(e,0),pr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(G(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:pr(a,n,At,!mr);break e;case 2:gt=null;break;case 3:case 5:break;default:throw Error(G(329))}if((n&62914560)===n&&(r=fd+300-Rt(),10<r)){if(pr(a,n,At,!mr),Wc(a,0,!0)!==0)break e;Ta=n,a.timeoutHandle=S0(Yv.bind(null,a,t,gt,Dc,Zh,n,At,yi,Ds,mr,i,"Throttled",-0,0),r);break e}Yv(a,t,gt,Dc,Zh,n,At,yi,Ds,mr,i,null,-0,0)}}break}while(!0);ja(e)}function Yv(e,n,t,a,r,i,l,c,f,m,p,w,g,T){e.timeoutHandle=-1;var x=n.subtreeFlags,_=(i&335544064)===i;if(w=null,(_||x&8192||(x&16785408)===16785408)&&(w={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ba},Ot=null,Ub(n,i,w),_&&(x=w,_=e.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(x.count++,x.waitingForViewTransition=!0,x=oo.bind(x),_.finished.then(x,x))),x=(i&62914560)===i?fd-Rt():(i&4194048)===i?qb-Rt():0,x=sE(w,x),x!==null)){Ta=i,e.cancelPendingCommit=x(Iv.bind(null,e,n,i,t,a,r,l,c,f,m,p,w,null,g,T)),pr(e,i,l,!m);return}Iv(e,n,i,t,a,r,l,c,f,m,p,w)}function tT(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Bt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function pr(e,n,t,a){n=qg(e,n),n&=~Rc,n&=~yi,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-Dt(r),l=1<<i;a[i]=-1,r&=~l}t!==0&&Pg(e,t,n)}function hd(){return Ge&6?!0:(Co(0),!1)}function g0(){if(He!==null){if(Fe===0)var e=He.return;else e=He,ka=Ui=null,n0(e),Ts=null,no=0,e=He;for(;e!==null;)gb(e.alternate,e),e=e.return;He=null}}function Bs(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,jT(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Ta=0,g0(),an=e,He=t=Ua(e.current,null),$e=n,Fe=0,Ct=null,mr=!1,Fs=xo(e,n),y0=!1,Ds=At=Rc=yi=Dr=xn=0,gt=Il=null,Zh=!1,Ia=qg(e,n),ad(),t}function Kb(e,n){Me=null,_e.H=jc,n===Zs||n===sd?(n=pv(),Fe=3):n===Gm?(n=pv(),Fe=4):Fe=n===u0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ct=n,He===null&&(xn=1,Cc(e,Qt(n,e.current)))}function Vb(){var e=Wn.current;return e===null?!0:($e&4194048)===$e?tt===null:($e&62914560)===$e||$e&536870912?e===tt:!1}function Gb(){var e=_e.H;return _e.H=jc,e===null?jc:e}function Qb(){var e=_e.A;return _e.A=eT,e}function kc(){xn=4,mr||($e&4194048)!==$e&&Wn.current!==null||(Fs=!0),!(Dr&134217727)&&!(yi&134217727)||an===null||pr(an,$e,At,!1)}function Af(e,n,t){var a=Ge;Ge|=2;var r=Gb(),i=Qb();(an!==e||$e!==n)&&(Dc=null,Bs(e,n)),n=!1;var l=xn;e:do try{if(Fe!==0&&He!==null){var c=He,f=Ct;switch(Fe){case 8:g0(),l=6;break e;case 3:case 2:case 9:case 6:Wn.current===null&&(n=!0);var m=Fe;if(Fe=0,Ct=null,ps(e,c,f,m),t&&Fs){l=0;break e}break;default:m=Fe,Fe=0,Ct=null,ps(e,c,f,m)}}aT(),l=xn;break}catch(p){Kb(e,p)}while(!0);return n&&e.shellSuspendCounter++,ka=Ui=null,Ge=a,_e.H=r,_e.A=i,He===null&&(an=null,$e=0,ad()),l}function aT(){for(;He!==null;)Zb(He)}function rT(e,n){var t=Ge;Ge|=2;var a=Gb(),r=Qb();an!==e||$e!==n?(Dc=null,Mc=Rt()+500,Bs(e,n)):Fs=xo(e,n);e:do try{if(Fe!==0&&He!==null){n=He;var i=Ct;n:switch(Fe){case 1:Fe=0,Ct=null,ps(e,n,i,1);break;case 2:case 9:if(mv(i)){Fe=0,Ct=null,Pv(n);break}n=function(){Fe!==2&&Fe!==9||an!==e||(Fe=7),ja(e)},i.then(n,n);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:mv(i)?(Fe=0,Ct=null,Pv(n)):(Fe=0,Ct=null,ps(e,n,i,7));break;case 5:var l=null;switch(He.tag){case 26:l=He.memoizedState;case 5:case 27:var c=He;if(l?b2(l):c.stateNode.complete){Fe=0,Ct=null;var f=c.sibling;if(f!==null)He=f;else{var m=c.return;m!==null?(He=m,md(m)):He=null}break n}}Fe=0,Ct=null,ps(e,n,i,5);break;case 6:Fe=0,Ct=null,ps(e,n,i,6);break;case 8:g0(),xn=6;break e;default:throw Error(G(462))}}iT();break}catch(p){Kb(e,p)}while(!0);return ka=Ui=null,_e.H=a,_e.A=r,Ge=t,He!==null?0:(an=null,$e=0,ad(),xn)}function iT(){for(;He!==null&&!ww();)Zb(He)}function Zb(e){var n=yb(e.alternate,e,Ia);e.memoizedProps=e.pendingProps,n===null?md(e):He=n}function Pv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Av(t,n,n.pendingProps,n.type,void 0,$e);break;case 11:n=Av(t,n,n.pendingProps,n.type.render,n.ref,$e);break;case 5:n0(n);var a=n;a===$n&&(Be?(bc(a),a.tag===5&&a.stateNode!=null&&(un=a.stateNode)):(bc(a),Be=!0));default:gb(t,n),n=He=b1(n,Ia),n=yb(t,n,Ia)}e.memoizedProps=e.pendingProps,n===null?md(e):He=n}function ps(e,n,t,a){ka=Ui=null,n0(n),Ts=null,no=0;var r=n.return;try{if(V3(e,r,n,t,$e)){xn=1,Cc(e,Qt(t,e.current)),He=null;return}}catch(i){if(r!==null)throw He=r,i;xn=1,Cc(e,Qt(t,e.current)),He=null;return}n.flags&32768?(Be||a===1?e=!0:Fs||$e&536870912?e=!1:(mr=e=!0,(a===2||a===9||a===3||a===6)&&(a=Wn.current,a!==null&&a.tag===13&&(a.flags|=16384))),Xb(n,e)):md(n)}function md(e){var n=e;do{if(n.flags&32768){Xb(n,mr);return}e=n.return;var t=X3(n.alternate,n,Ia);if(t!==null){He=t;return}if(n=n.sibling,n!==null){He=n;return}He=n=e}while(n!==null);xn===0&&(xn=5)}function Xb(e,n){do{var t=F3(e.alternate,e);if(t!==null){t.flags&=32767,He=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){He=e;return}He=e=t}while(e!==null);xn=6,He=null}function Iv(e,n,t,a,r,i,l,c,f,m,p,w){e.cancelPendingCommit=null;do pd();while(gn!==0);if(Ge&6)throw Error(G(327));if(n!==null){if(n===e.current)throw Error(G(177));e===an&&(He=an=null,$e=0),Ni=n,la=e,Ta=t,Fh=r,Yb=a,sT(e,n,t,l,c,f,w)}}function sT(e,n,t,a,r,i,l){var c=n.lanes|n.childLanes;if(Xh=c,c|=qm,Rw(e,t,c,a,r,i),Cs=null,(t&335544064)===t?(Ns=D3(e),a=10262):(Ns=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,fT(mc,function(){return nm(),null})):(e.callbackNode=null,e.callbackPriority=0),Oc=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=_e.T,_e.T=null,r=Qe.p,Qe.p=2,i=Ge,Ge|=4;try{W3(e,n,t)}finally{Ge=i,Qe.p=r,_e.T=a}}gn=1,Oc?js=RT(l,e.containerInfo,Ns,Wh,Jh,oT,em,nm,lT):(Wh(),Jh(),em())}function lT(e){if(gn!==0){var n=la.onRecoverableError;n(e,{componentStack:null})}}function oT(){gn===3&&(gn=0,kb(Ni,la),gn=4)}function Wh(){if(gn===1){gn=0;var e=la,n=Ni,t=Ta,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=_e.T,_e.T=null;var r=Qe.p;Qe.p=2;var i=Ge;Ge|=4;try{Nl=Ac=!1,Mb(n,e,t),t=im;var l=d1(e.containerInfo),c=t.focusedElem,f=t.selectionRange;if(l!==c&&c&&c.ownerDocument&&c1(c.ownerDocument.documentElement,c)){if(f!==null&&$m(c)){var m=f.start,p=f.end;if(p===void 0&&(p=m),"selectionStart"in c)c.selectionStart=m,c.selectionEnd=Math.min(p,c.value.length);else{var w=c.ownerDocument||document,g=w&&w.defaultView||window;if(g.getSelection){var T=g.getSelection(),x=c.textContent.length,_=Math.min(f.start,x),M=f.end===void 0?_:Math.min(f.end,x);!T.extend&&_>M&&(l=M,M=_,_=l);var N=sv(c,_),z=sv(c,M);if(N&&z&&(T.rangeCount!==1||T.anchorNode!==N.node||T.anchorOffset!==N.offset||T.focusNode!==z.node||T.focusOffset!==z.offset)){var R=w.createRange();R.setStart(N.node,N.offset),T.removeAllRanges(),_>M?(T.addRange(R),T.extend(z.node,z.offset)):(R.setEnd(z.node,z.offset),T.addRange(R))}}}}for(w=[],T=c;T=T.parentNode;)T.nodeType===1&&w.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<w.length;c++){var A=w[c];A.element.scrollLeft=A.left,A.element.scrollTop=A.top}}qs=!!rm,im=rm=null}finally{Ge=i,Qe.p=r,_e.T=a}}e.current=n,gn=2}}function Jh(){if(gn===2){gn=0;var e=la,n=Ni,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=_e.T,_e.T=null;var a=Qe.p;Qe.p=2;var r=Ge;Ge|=4;try{Cb(e,n.alternate,n)}finally{Ge=r,Qe.p=a,_e.T=t}}gn=3}}function em(){if(gn===4||gn===3){gn=0;var e=js;js=null,Tw();var n=la,t=Ni,a=Ta,r=Yb,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?gn=5:(gn=0,Ni=la=null,Fb(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(zr=null),Dm(a),t=t.stateNode,Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(bo,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=_e.T,i=Qe.p,Qe.p=2,_e.T=null;try{for(var l=n.onRecoverableError,c=0;c<r.length;c++){var f=r[c];l(f.value,{componentStack:f.stack})}}finally{_e.T=t,Qe.p=i}}if(r=Cs,l=Ns,Ns=null,r!==null&&(Cs=null,l===null&&(l=[]),e!==null))for(f=0;f<r.length;f++)t=(0,r[f])(l),t!==void 0&&e.finished.finally(t);Ta&3&&pd(),ja(n),i=n.pendingLanes,a&261930&&i&42?n===Xu?Kl++:(Kl=0,Xu=n):(Kl=0,Xu=null),Co(0)}}function Fb(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Eo(n)))}function pd(){return js!==null&&(js.skipTransition(),js=null),Wh(),Jh(),em(),nm()}function nm(){if(gn!==5)return!1;var e=la,n=Xh;Xh=0;var t=Dm(Ta),a=_e.T,r=Qe.p;try{Qe.p=32>t?32:t,_e.T=null,t=Fh,Fh=null;var i=la,l=Ta;if(gn=0,Ni=la=null,Ta=0,Ge&6)throw Error(G(331));var c=Ge;if(Ge|=4,Lb(i.current),Bb(i,i.current,l,t),Ge=c,Co(0,!1),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(bo,i)}catch{}return!0}finally{Qe.p=r,_e.T=a,Fb(e,n)}}function Kv(e,n,t){n=Qt(t,n),n=Dh(e.stateNode,n,2),e=wr(e,n,2),e!==null&&(So(e,2),ja(e))}function Je(e,n,t){if(e.tag===3)Kv(e,e,t);else for(;n!==null;){if(n.tag===3){Kv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(zr===null||!zr.has(a))){e=Qt(t,e),t=fb(2),a=wr(n,t,2),a!==null&&(hb(t,a,n,e),So(a,2),ja(a));break}}n=n.return}}function Rf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new nT;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(y0=!0,r.add(t),e=uT.bind(null,e,n,t),n.then(e,e))}function uT(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,an===e&&($e&t)===t&&(xn===4||xn===3&&($e&62914560)===$e&&300>Rt()-fd?Ge&2?Rc|=t:Bs(e,0):Rc|=t,Ds===$e&&(Ds=0)),ja(e)}function Wb(e,n){n===0&&(n=Yg()),e=Bi(e,n),e!==null&&(So(e,n),ja(e))}function cT(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Wb(e,t)}function dT(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(G(314))}a!==null&&a.delete(n),Wb(e,t)}function fT(e,n){return Rm(e,n)}var Us=null,ts=null,tm=!1,Bc=!1,Mf=!1,vr=0;function ja(e){e!==ts&&e.next===null&&(ts===null?Us=ts=e:ts=ts.next=e),Bc=!0,tm||(tm=!0,mT())}function Co(e,n){if(!Mf&&Bc){Mf=!0;do for(var t=!1,a=Us;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var l=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Dt(42|e)+1)-1,i&=r&~(l&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Vv(a,i))}else i=$e,i=Wc(a,a===an?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||xo(a,i)||(t=!0,Vv(a,i));a=a.next}while(t);Mf=!1}}function hT(){Jb()}function Jb(){Bc=tm=!1;var e=0;vr!==0&&zT()&&(e=vr);for(var n=Rt(),t=null,a=Us;a!==null;){var r=a.next,i=e2(a,n);i===0?(a.next=null,t===null?Us=r:t.next=r,r===null&&(ts=t)):(t=a,(e!==0||i&3)&&(Bc=!0)),a=r}gn!==0&&gn!==5||Co(e),vr!==0&&(vr=0)}function e2(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var l=31-Dt(i),c=1<<l,f=r[l];f===-1?(!(c&t)||c&a)&&(r[l]=Aw(c,n)):f<=n&&(e.expiredLanes|=c),i&=~c}if(n=an,t=$e,t=Wc(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&cf(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||xo(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&cf(a),Dm(t)){case 2:case 8:t=Lg;break;case 32:t=mc;break;case 268435456:t=$g;break;default:t=mc}return a=n2.bind(null,e),t=Rm(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&cf(a),e.callbackPriority=2,e.callbackNode=null,2}function n2(e,n){if(gn!==0&&gn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(pd()&&e.callbackNode!==t)return null;var a=$e;return a=Wc(e,e===an?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Ib(e,a,n),e2(e,Rt()),e.callbackNode!=null&&e.callbackNode===t?n2.bind(null,e):null)}function Vv(e,n){if(pd())return null;Ib(e,n,!0)}function mT(){CT(function(){Ge&6?Rm(Hg,hT):Jb()})}function b0(){if(vr===0){var e=Ei;e===0&&(e=cu,cu<<=1,!(cu&261888)&&(cu=256)),vr=e}return vr}function Gv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Hu(e)}function pT(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=Gv((r[Tt]||null).action),l=a.submitter;l&&(n=(n=l[Tt]||null)?Gv(n.formAction):l.getAttribute("formAction"),n!==null&&(i=n,l=null));var c=new ed("action","action",null,a,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(vr!==0){var f=new FormData(r,l);Rh(t,{pending:!0,data:f,method:r.method,action:i},null,f)}}else typeof i=="function"&&(c.preventDefault(),f=new FormData(r,l),Rh(t,{pending:!0,data:f,method:r.method,action:i},i,f))},currentTarget:r}]})}}for(var Df=0;Df<Sh.length;Df++){var kf=Sh[Df],vT=kf.toLowerCase(),yT=kf[0].toUpperCase()+kf.slice(1);oa(vT,"on"+yT)}oa(h1,"onAnimationEnd");oa(m1,"onAnimationIteration");oa(p1,"onAnimationStart");oa("dblclick","onDoubleClick");oa("focusin","onFocus");oa("focusout","onBlur");oa(j3,"onTransitionRun");oa(C3,"onTransitionStart");oa(N3,"onTransitionCancel");oa(v1,"onTransitionEnd");As("onMouseEnter",["mouseout","mouseover"]);As("onMouseLeave",["mouseout","mouseover"]);As("onPointerEnter",["pointerout","pointerover"]);As("onPointerLeave",["pointerout","pointerover"]);Di("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Di("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Di("onBeforeInput",["compositionend","keypress","textInput","paste"]);Di("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Di("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Di("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ro="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ro));function t2(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var l=a.length-1;0<=l;l--){var c=a[l],f=c.instance,m=c.currentTarget;if(c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=m;try{i(r)}catch(p){vc(p)}r.currentTarget=null,i=f}else for(l=0;l<a.length;l++){if(c=a[l],f=c.instance,m=c.currentTarget,c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=m;try{i(r)}catch(p){vc(p)}r.currentTarget=null,i=f}}}}function Ue(e,n){var t=n[Yp];t===void 0&&(t=n[Yp]=new Set);var a=e+"__bubble";t.has(a)||(a2(n,e,2,!1),t.add(a))}function Bf(e,n,t){var a=0;n&&(a|=4),a2(t,e,a,n)}var Tu="_reactListening"+Math.random().toString(36).slice(2);function x0(e){if(!e[Tu]){e[Tu]=!0,Qg.forEach(function(t){t!=="selectionchange"&&(gT.has(t)||Bf(t,!1,e),Bf(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Tu]||(n[Tu]=!0,Bf("selectionchange",!1,n))}}function a2(e,n,t,a){switch(j2(n)){case 2:var r=cE;break;case 8:r=dE;break;default:r=C0}t=r.bind(null,n,t,e),r=void 0,!yh||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Uf(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var l=a.tag;if(l===3||l===4){var c=a.stateNode.containerInfo;if(c===r)break;if(l===4)for(l=a.return;l!==null;){var f=l.tag;if((f===3||f===4)&&l.stateNode.containerInfo===r)return;l=l.return}for(;c!==null;){if(l=oi(c),l===null)return;if(f=l.tag,f===5||f===6||f===26||f===27){a=i=l;continue e}c=c.parentNode}}a=a.return}t1(function(){var m=i,p=Bm(t),w=[];e:{var g=y1.get(e);if(g!==void 0){var T=ed,x=e;switch(e){case"keypress":if($u(t)===0)break e;case"keydown":case"keyup":T=t3;break;case"focusin":x="focus",T=vf;break;case"focusout":x="blur",T=vf;break;case"beforeblur":case"afterblur":T=vf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Xp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=Iw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=l3;break;case h1:case m1:case p1:T=Gw;break;case v1:T=u3;break;case"scroll":case"scrollend":T=Yw;break;case"wheel":T=d3;break;case"copy":case"cut":case"paste":T=Zw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Wp;break;case"submit":T=i3;break;case"toggle":case"beforetoggle":T=h3}var _=(n&4)!==0,M=!_&&(e==="scroll"||e==="scrollend"),N=_?g!==null?g+"Capture":null:g;_=[];for(var z=m,R;z!==null;){var A=z;if(R=A.stateNode,A=A.tag,A!==5&&A!==26&&A!==27||R===null||N===null||(A=Xl(z,N),A!=null&&_.push(io(z,A,R))),M)break;z=z.return}0<_.length&&(g=new T(g,x,null,t,p),w.push({event:g,listeners:_}))}}if(!(n&7)){e:{if(T=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",T&&t!==vh&&(x=t.relatedTarget||t.fromElement)&&(oi(x)||x[Gs]))break e;(g||T)&&(x=p.window===p?p:(T=p.ownerDocument)?T.defaultView||T.parentWindow:window,g?(T=t.relatedTarget||t.toElement,g=m,T=T?oi(T):null,T!==null&&(M=go(T),_=T.tag,T!==M||_!==5&&_!==27&&_!==6)&&(T=null)):(g=null,T=m),g!==T&&(_=Xp,A="onMouseLeave",N="onMouseEnter",z="mouse",(e==="pointerout"||e==="pointerover")&&(_=Wp,A="onPointerLeave",N="onPointerEnter",z="pointer"),M=g==null?x:jl(g),R=T==null?x:jl(T),x=new _(A,z+"leave",g,t,p),x.target=M,x.relatedTarget=R,A=null,oi(p)===m&&(_=new _(N,z+"enter",T,t,p),_.target=R,_.relatedTarget=M,A=_),M=A,_=g&&T?rh(g,T,bT):null,g!==null&&Qv(w,x,g,_,!1),T!==null&&M!==null&&Qv(w,M,T,_,!0)))}e:{if(g=m?jl(m):window,T=g.nodeName&&g.nodeName.toLowerCase(),T==="select"||T==="input"&&g.type==="file")var q=tv;else if(nv(g))if(o1)q=T3;else{q=S3;var V=x3}else T=g.nodeName,!T||T.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?m&&km(m.elementType)&&(q=tv):q=w3;if(q&&(q=q(e,m))){l1(w,q,t,p);break e}V&&V(e,g,m)}switch(V=m?jl(m):window,e){case"focusin":(nv(V)||V.contentEditable==="true")&&(us=V,bh=m,kl=null);break;case"focusout":kl=bh=us=null;break;case"mousedown":xh=!0;break;case"contextmenu":case"mouseup":case"dragend":xh=!1,lv(w,t,p);break;case"selectionchange":if(z3)break;case"keydown":case"keyup":lv(w,t,p)}var F;if(Lm)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else os?i1(e,t)&&(ee="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ee="onCompositionStart");ee&&(r1&&t.locale!=="ko"&&(os||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&os&&(F=a1()):(fr=p,Um="value"in fr?fr.value:fr.textContent,os=!0)),V=Uc(m,ee),0<V.length&&(ee=new Fp(ee,e,null,t,p),w.push({event:ee,listeners:V}),F?ee.data=F:(F=s1(t),F!==null&&(ee.data=F)))),(F=p3?v3(e,t):y3(e,t))&&(ee=Uc(m,"onBeforeInput"),0<ee.length&&(V=new Fp("onBeforeInput","beforeinput",null,t,p),w.push({event:V,listeners:ee}),V.data=F)),pT(w,e,m,t,p)}t2(w,n)})}function io(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Uc(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Xl(e,t),r!=null&&a.unshift(io(e,r,i)),r=Xl(e,n),r!=null&&a.push(io(e,r,i))),e.tag===3)return a;e=e.return}return[]}function bT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Qv(e,n,t,a,r){for(var i=n._reactName,l=[];t!==null&&t!==a;){var c=t,f=c.alternate,m=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||m===null||(f=m,r?(m=Xl(t,i),m!=null&&l.unshift(io(t,m,f))):r||(m=Xl(t,i),m!=null&&l.push(io(t,m,f)))),t=t.return}l.length!==0&&e.push({event:n,listeners:l})}var xT=/\r\n?/g,ST=/\u0000|\uFFFD/g;function Zv(e){return(typeof e=="string"?e:""+e).replace(xT,`
`).replace(ST,"")}function r2(e,n){return n=Zv(n),Zv(e)===n}function We(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Rs(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Rs(e,""+a);else return;break;case"className":hu(e,"class",a);break;case"tabIndex":hu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":hu(e,t,a);break;case"style":n1(e,a,i);return;case"data":if(n!=="object"){hu(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Hu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&We(e,n,"name",r.name,r,null),We(e,n,"formEncType",r.formEncType,r,null),We(e,n,"formMethod",r.formMethod,r,null),We(e,n,"formTarget",r.formTarget,r,null)):(We(e,n,"encType",r.encType,r,null),We(e,n,"method",r.method,r,null),We(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Hu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=ba);return;case"onScroll":a!=null&&Ue("scroll",e);return;case"onScrollEnd":a!=null&&Ue("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(G(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(G(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Hu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Ue("beforetoggle",e),Ue("toggle",e),Uu(e,"popover",a);break;case"xlinkActuate":Aa(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Aa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Aa(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Aa(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Aa(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Aa(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Aa(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Uu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=$w.get(t)||t,Uu(e,t,a);else return}Ve=!0}function am(e,n,t,a,r,i){switch(t){case"style":n1(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(G(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(G(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Rs(e,a);else if(typeof a=="number"||typeof a=="bigint")Rs(e,""+a);else return;break;case"onScroll":a!=null&&Ue("scroll",e);return;case"onScrollEnd":a!=null&&Ue("scrollend",e);return;case"onClick":a!=null&&(e.onclick=ba);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Zg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[Tt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ve=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Uu(e,t,a)}return}Ve=!0}function Xn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ue("error",e),Ue("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var l=t[i];if(l!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(G(137,n));default:We(e,n,i,l,t,null)}}r&&We(e,n,"srcSet",t.srcSet,t,null),a&&We(e,n,"src",t.src,t,null);return;case"input":Ue("invalid",e);var c=i=l=r=null,f=null,m=null;for(a in t)if(t.hasOwnProperty(a)){var p=t[a];if(p!=null)switch(a){case"name":r=p;break;case"type":l=p;break;case"checked":f=p;break;case"defaultChecked":m=p;break;case"value":i=p;break;case"defaultValue":c=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(G(137,n));break;default:We(e,n,a,p,t,null)}}Wg(e,i,c,f,m,l,r,!1);return;case"select":Ue("invalid",e),a=l=i=null;for(r in t)if(t.hasOwnProperty(r)&&(c=t[r],c!=null))switch(r){case"value":i=c;break;case"defaultValue":l=c;break;case"multiple":a=c;default:We(e,n,r,c,t,null)}n=i,t=l,e.multiple=!!a,n!=null?xs(e,!!a,n,!1):t!=null&&xs(e,!!a,t,!0);return;case"textarea":Ue("invalid",e),i=r=a=null;for(l in t)if(t.hasOwnProperty(l)&&(c=t[l],c!=null))switch(l){case"value":a=c;break;case"defaultValue":r=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(G(91));break;default:We(e,n,l,c,t,null)}e1(e,a,r,i);return;case"option":for(f in t)if(t.hasOwnProperty(f)&&(a=t[f],a!=null))switch(f){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:We(e,n,f,a,t,null)}return;case"dialog":Ue("beforetoggle",e),Ue("toggle",e),Ue("cancel",e),Ue("close",e);break;case"iframe":case"object":Ue("load",e);break;case"video":case"audio":for(a=0;a<ro.length;a++)Ue(ro[a],e);break;case"image":Ue("error",e),Ue("load",e);break;case"details":Ue("toggle",e);break;case"embed":case"source":case"link":Ue("error",e),Ue("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(G(137,n));default:We(e,n,m,a,t,null)}return;default:if(km(n)){for(p in t)t.hasOwnProperty(p)&&(a=t[p],a!==void 0&&am(e,n,p,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&We(e,n,c,a,t,null))}var wT={};function TT(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,l=null,c=null,f=null,m=null,p=null;for(T in t){var w=t[T];if(t.hasOwnProperty(T)&&w!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":f=w;default:a.hasOwnProperty(T)||We(e,n,T,null,a,w)}}for(var g in a){var T=a[g];if(w=t[g],a.hasOwnProperty(g)&&(T!=null||w!=null))switch(g){case"type":T!==w&&(Ve=!0),i=T;break;case"name":T!==w&&(Ve=!0),r=T;break;case"checked":T!==w&&(Ve=!0),m=T;break;case"defaultChecked":T!==w&&(Ve=!0),p=T;break;case"value":T!==w&&(Ve=!0),l=T;break;case"defaultValue":T!==w&&(Ve=!0),c=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(G(137,n));break;default:T!==w&&We(e,n,g,T,a,w)}}ph(e,l,c,f,m,p,i,r);return;case"select":T=l=c=g=null;for(i in t)if(f=t[i],t.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":T=f;default:a.hasOwnProperty(i)||We(e,n,i,null,a,f)}for(r in a)if(i=a[r],f=t[r],a.hasOwnProperty(r)&&(i!=null||f!=null))switch(r){case"value":i!==f&&(Ve=!0),g=i;break;case"defaultValue":i!==f&&(Ve=!0),c=i;break;case"multiple":i!==f&&(Ve=!0),l=i;default:i!==f&&We(e,n,r,i,a,f)}n=c,t=l,a=T,g!=null?xs(e,!!t,g,!1):!!a!=!!t&&(n!=null?xs(e,!!t,n,!0):xs(e,!!t,t?[]:"",!1));return;case"textarea":T=g=null;for(c in t)if(r=t[c],t.hasOwnProperty(c)&&r!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:We(e,n,c,null,a,r)}for(l in a)if(r=a[l],i=t[l],a.hasOwnProperty(l)&&(r!=null||i!=null))switch(l){case"value":r!==i&&(Ve=!0),g=r;break;case"defaultValue":r!==i&&(Ve=!0),T=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(G(91));break;default:r!==i&&We(e,n,l,r,a,i)}Jg(e,g,T);return;case"option":for(var x in t)if(g=t[x],t.hasOwnProperty(x)&&g!=null&&!a.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:We(e,n,x,null,a,g)}for(f in a)if(g=a[f],T=t[f],a.hasOwnProperty(f)&&g!==T&&(g!=null||T!=null))switch(f){case"selected":g!==T&&(Ve=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:We(e,n,f,g,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in t)g=t[_],t.hasOwnProperty(_)&&g!=null&&!a.hasOwnProperty(_)&&We(e,n,_,null,a,g);for(m in a)if(g=a[m],T=t[m],a.hasOwnProperty(m)&&g!==T&&(g!=null||T!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(G(137,n));break;default:We(e,n,m,g,a,T)}return;default:if(km(n)){for(var M in t)g=t[M],t.hasOwnProperty(M)&&g!==void 0&&!a.hasOwnProperty(M)&&am(e,n,M,void 0,a,g);for(p in a)g=a[p],T=t[p],!a.hasOwnProperty(p)||g===T||g===void 0&&T===void 0||am(e,n,p,g,a,T);return}}for(var N in t)g=t[N],t.hasOwnProperty(N)&&g!=null&&!a.hasOwnProperty(N)&&We(e,n,N,null,a,g);for(w in a)g=a[w],T=t[w],!a.hasOwnProperty(w)||g===T||g==null&&T==null||We(e,n,w,g,a,T)}function Xv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ET(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,l=r.initiatorType,c=r.duration;if(i&&c&&Xv(l)){for(l=0,c=r.responseEnd,a+=1;a<t.length;a++){var f=t[a],m=f.startTime;if(m>c)break;var p=f.transferSize,w=f.initiatorType;p&&Xv(w)&&(f=f.responseEnd,l+=p*(f<c?1:(c-m)/(f-m)))}if(--a,n+=8*(i+l)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var rm=null,im=null;function so(e){return e.nodeType===9?e:e.ownerDocument}function Fv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function i2(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function s2(e,n,t,a){return t=so(t).createElement(e),t[Vn]=a,t[Tt]=n,Xn(t,e,n),Ln(t),t}function sm(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Hf=null;function zT(){var e=window.event;return e&&e.type==="popstate"?e===Hf?!1:(Hf=e,!0):(Hf=null,!1)}var S0=typeof setTimeout=="function"?setTimeout:void 0,jT=typeof clearTimeout=="function"?clearTimeout:void 0,Wv=typeof Promise=="function"?Promise:void 0,Jv=typeof requestAnimationFrame=="function"?requestAnimationFrame:S0,CT=typeof queueMicrotask=="function"?queueMicrotask:typeof Wv<"u"?function(e){return Wv.resolve(null).then(e).catch(NT)}:S0;function NT(e){setTimeout(function(){throw e})}function Lr(e){return e==="head"}function ey(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Ys(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")$f(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,$f(t);for(var i=t.firstChild;i;){var l=i.nextSibling,c=i.nodeName;i[wo]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=l}}else t==="body"&&$f(e.ownerDocument.body);t=r}while(t);Ys(n)}function ny(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function l2(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function o2(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function _T(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function lm(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return _T(n,t,e)}function OT(e){return e.documentElement.clientHeight}function AT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function RT(e,n,t,a,r,i,l,c,f){var m=n.nodeType===9?n:n.ownerDocument;try{var p=m.startViewTransition({update:function(){var g=m.defaultView,T=g.navigation&&g.navigation.transition,x=m.fonts.status;a();var _=[];if(x==="loaded"&&(OT(m),m.fonts.status==="loading"&&_.push(m.fonts.ready)),x=_.length,e!==null)for(var M=e.suspenseyImages,N=0,z=0;z<M.length;z++){var R=M[z];if(!R.complete){var A=R.getBoundingClientRect();if(0<A.bottom&&0<A.right&&A.top<g.innerHeight&&A.left<g.innerWidth){if(N+=x2(R),N>Ju){_.length=x;break}R=new Promise(AT.bind(R)),_.push(R)}}}if(0<_.length)return g=Promise.race([Promise.all(_),new Promise(function(q){return setTimeout(q,500)})]).then(r,r),(T?Promise.allSettled([T.finished,g]):g).then(i,i);if(r(),T)return T.finished.then(i,i);i()},types:t});m.__reactViewTransition=p;var w=[];return p.ready.then(function(){for(var g=m.documentElement.getAnimations({subtree:!0}),T=0;T<g.length;T++){var x=g[T],_=x.effect,M=_.pseudoElement;if(M!=null&&M.startsWith("::view-transition")){w.push(x),x=_.getKeyframes();for(var N=M=void 0,z=!0,R=0;R<x.length;R++){var A=x[R],q=A.width;if(M===void 0)M=q;else if(M!==q){z=!1;break}if(q=A.height,N===void 0)N=q;else if(N!==q){z=!1;break}delete A.width,delete A.height,A.transform==="none"&&delete A.transform}z&&M!==void 0&&N!==void 0&&(_.setKeyframes(x),z=getComputedStyle(_.target,_.pseudoElement),z.width!==M||z.height!==N)&&(z=x[0],z.width=M,z.height=N,z=x[x.length-1],z.width=M,z.height=N,_.setKeyframes(x))}}l()},function(g){m.__reactViewTransition===p&&(m.__reactViewTransition=null);try{if(typeof g=="object"&&g!==null)switch(g.name){case"InvalidStateError":(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null)}g!==null&&f(g)}finally{a(),r(),l()}}),p.finished.finally(function(){for(var g=0;g<w.length;g++)w[g].cancel();m.__reactViewTransition===p&&(m.__reactViewTransition=null),c()}),p}catch{return a(),r(),l(),null}}function ui(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}ui.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:rn({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};ui.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};ui.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function u2(e){return{name:e,group:new ui("group",e),imagePair:new ui("image-pair",e),old:new ui("old",e),new:new ui("new",e)}}function Ut(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ut.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(c2(i,e,n,t)===-1){var l=this,c=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(c=function(f){l.removeEventListener(e,n,t),typeof n=="function"?n.call(this,f):n.handleEvent(f)}),a!==null&&(r=l.removeEventListener.bind(l,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Hs(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:c,cleanup:r}),wt(this._fragmentFiber.child,!1,MT,e,c,a)}this._eventListeners=i}};function MT(e,n,t,a){return Mn(e).addEventListener(n,t,a),!1}Ut.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=c2(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=Hs(r.optionsOrUseCapture),wt(this._fragmentFiber.child,!1,DT,e,t,r),a.splice(n,1),i!==null&&i()}};function DT(e,n,t,a){return Mn(e).removeEventListener(n,t,a),!1}function Hs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function ty(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function c2(e,n,t,a){if(e.length===0)return-1;a=ty(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&ty(i.optionsOrUseCapture)===a)return r}return-1}Ut.prototype.dispatchEvent=function(e){var n=Mi(this._fragmentFiber);if(n===null)return!0;n=Mn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,Hs(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,Hs(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Ut.prototype.focus=function(e){wt(this._fragmentFiber.child,!0,d2,e,void 0,void 0)};function d2(e,n){return e.tag===6?!1:(e=Mn(e),VT(e,n))}Ut.prototype.focusLast=function(e){var n=[];wt(this._fragmentFiber.child,!0,w0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!d2(n[t],e);t--);};function w0(e,n){return n.push(e),!1}Ut.prototype.blur=function(){var e=Mi(this._fragmentFiber);e!==null&&(e=Mn(e),e=so(e).activeElement,e!==null&&wt(this._fragmentFiber.child,!1,kT,e,void 0,void 0))};function kT(e,n){return e.tag===6?!1:(e=Mn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ut.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),wt(this._fragmentFiber.child,!1,BT,e,void 0,void 0)};function BT(e,n){return e.tag===6||(e=Mn(e),n.observe(e)),!1}Ut.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),wt(this._fragmentFiber.child,!1,UT,e,void 0,void 0);for(var t=n=0;t<sa.length;t++){var a=sa[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):sa[n++]=a}sa.length=n}};function UT(e,n){return e.tag===6||(e=Mn(e),n.unobserve(e)),!1}var sa=[],Lf=!1;function HT(e,n,t){sa.push({fragmentInstance:e,observer:n,instance:t}),Lf||(Lf=!0,GT(function(){Lf=!1;var a=sa;sa=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Ut.prototype.getClientRects=function(){var e=[];return wt(this._fragmentFiber.child,!1,LT,e,void 0,void 0),e};function LT(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Mn(e),n.push.apply(n,e.getClientRects());return!1}Ut.prototype.getRootNode=function(e){var n=Mi(this._fragmentFiber);return n===null?this:Mn(n).getRootNode(e)};Ut.prototype.compareDocumentPosition=function(e){var n=Mi(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];wt(this._fragmentFiber.child,!1,w0,t,void 0,void 0);var a=Mn(n);if(t.length===0){if(t=a,Bp(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Dg(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Mn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Mn(t[0]),r=Mn(t[t.length-1]);var i=Bp(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=n.compareDocumentPosition(e),c=r.compareDocumentPosition(e),f=l&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&l&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||f||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||$T(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function $T(e,n,t,a,r){var i=oi(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=Mi(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=rh(t,i,Up),n===null?n=!1:(wt(n,!0,mw,i,t),i=rs,rs=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=rh(a,i,Up),n===null?n=!1:(wt(n,!0,pw,i,a),i=rs,ah=rs=null,n=i!==null)),n):!1}function ay(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ut.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(G(566));var n=[];wt(this._fragmentFiber.child,!1,w0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Dg(this._fragmentFiber);if(a=t?a[1]||a[0]||Mi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Mn(a),ay(e,t);return}if(a=Mn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=Mn(r),ay(r,t)):Mn(r).scrollIntoView(e),a+=t?-1:1}};function qT(e,n){return e=Mn(e),f2(e,n),!1}function f2(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function h2(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Hs(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var l=0,c=0;c<sa.length;c++){var f=sa[c];(f.fragmentInstance!==n||f.observer!==i||f.instance!==e)&&(sa[l++]=f)}sa.length=l,i.observe(e)}),f2(e,n))}function YT(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Hs(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?HT(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function om(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":om(t),Jc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function PT(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[wo])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function IT(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function m2(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Xt(e.nextSibling),e===null))return null;return e}function um(e){return e.data==="$?"||e.data==="$~"}function T0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function KT(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Xt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var cm=null;function ry(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Xt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function iy(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function VT(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function GT(e){Jv(function(){Jv(function(n){return e(n)})})}function p2(e,n,t){switch(n=so(t),e){case"html":if(e=n.documentElement,!e)throw Error(G(452));return e;case"head":if(e=n.head,!e)throw Error(G(453));return e;case"body":if(e=n.body,!e)throw Error(G(454));return e;default:throw Error(G(451))}}function v2(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&We(e,n,a,null,wT,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ba&&(e.onclick=null),Jc(e)}function $f(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Jc(e)}var Ft=new Map,sy=new Set;function lo(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ga=Qe.d;Qe.d={f:QT,r:ZT,D:XT,C:FT,L:WT,m:JT,X:nE,S:eE,M:tE};function QT(){var e=Ga.f(),n=hd();return e||n}function ZT(e){var n=Qs(e);n!==null&&n.tag===5&&n.type==="form"?nb(n):Ga.r(e)}var Ws=typeof document>"u"?null:document;function y2(e,n,t){var a=Ws;if(a&&typeof n=="string"&&n){var r=Gt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),sy.has(r)||(sy.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Xn(n,"link",e),Ln(n),a.head.appendChild(n)))}}function XT(e){Ga.D(e),y2("dns-prefetch",e,null)}function FT(e,n){Ga.C(e,n),y2("preconnect",e,n)}function WT(e,n,t){Ga.L(e,n,t);var a=Ws;if(a&&e&&n){var r='link[rel="preload"][as="'+Gt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Gt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Gt(t.imageSizes)+'"]')):r+='[href="'+Gt(e)+'"]';var i=r;switch(n){case"style":i=Ls(e);break;case"script":i=Js(e)}if(!(Ft.has(i)||(e=rn({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Ft.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(No(i))||n==="script"&&a.querySelector(_o(i))))){var l=a.createElement("link");Xn(l,"link",e),n==="style"&&(l[pc]=!0,l.onload=l.onerror=function(){Gg(l)}),Ln(l),a.head.appendChild(l)}}}function JT(e,n){Ga.m(e,n);var t=Ws;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Gt(a)+'"][href="'+Gt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Js(e)}if(!Ft.has(i)&&(e=rn({rel:"modulepreload",href:e},n),Ft.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(_o(i)))return}a=t.createElement("link"),Xn(a,"link",e),Ln(a),t.head.appendChild(a)}}}function eE(e,n,t){Ga.S(e,n,t);var a=Ws;if(a&&e){var r=bs(a).hoistableStyles,i=Ls(e);n=n||"default";var l=r.get(i);if(!l){var c={loading:0,preload:null};if(l=a.querySelector(No(i)))c.loading=5;else{e=rn({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Ft.get(i))&&E0(e,t);var f=l=a.createElement("link");Ln(f),Xn(f,"link",e),f._p=new Promise(function(m,p){f.onload=m,f.onerror=p}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Fu(l,n,a)}l={type:"stylesheet",instance:l,count:1,state:c},r.set(i,l)}}}function nE(e,n){Ga.X(e,n);var t=Ws;if(t&&e){var a=bs(t).hoistableScripts,r=Js(e),i=a.get(r);i||(i=t.querySelector(_o(r)),i||(e=rn({src:e,async:!0},n),(n=Ft.get(r))&&z0(e,n),i=t.createElement("script"),Ln(i),Xn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function tE(e,n){Ga.M(e,n);var t=Ws;if(t&&e){var a=bs(t).hoistableScripts,r=Js(e),i=a.get(r);i||(i=t.querySelector(_o(r)),i||(e=rn({src:e,async:!0,type:"module"},n),(n=Ft.get(r))&&z0(e,n),i=t.createElement("script"),Ln(i),Xn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function ly(e,n,t,a){var r=(r=br.current)?lo(r):null;if(!r)throw Error(G(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ls(t.href),n=bs(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ls(t.href);var i=bs(r).hoistableStyles,l=i.get(e);if(l||(r=r.ownerDocument||r,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,l),(i=r.querySelector(No(e)))?i._p||(l.instance=i,l.state.loading=5):(i=Ft.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ft.set(e,i)),aE(r,e,i,l.state))),n&&a===null)throw Error(G(528,""));return l}if(n&&a!==null)throw Error(G(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Js(t),n=bs(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(G(444,e))}}function Ls(e){return'href="'+Gt(e)+'"'}function No(e){return'link[rel="stylesheet"]['+e+"]"}function g2(e){return rn({},e,{"data-precedence":e.precedence,precedence:null})}function aE(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[pc]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[pc]=!0,n.onload=n.onerror=Gg.bind(null,n),Xn(n,"link",t),Ln(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Js(e){return'[src="'+Gt(e)+'"]'}function _o(e){return"script[async]"+e}function oy(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Gt(t.href)+'"]');if(a)return n.instance=a,Ln(a),a;var r=rn({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ln(a),Xn(a,"style",r),Fu(a,t.precedence,e),n.instance=a;case"stylesheet":r=Ls(t.href);var i=e.querySelector(No(r));if(i)return n.state.loading|=4,n.instance=i,Ln(i),i;a=g2(t),(r=Ft.get(r))&&E0(a,r),i=(e.ownerDocument||e).createElement("link"),Ln(i);var l=i;return l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Xn(i,"link",a),n.state.loading|=4,Fu(i,t.precedence,e),n.instance=i;case"script":return i=Js(t.src),(r=e.querySelector(_o(i)))?(n.instance=r,Ln(r),r):(a=t,(r=Ft.get(i))&&(a=rn({},t),z0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Ln(r),Xn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(G(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Fu(a,t.precedence,e));return n.instance}function Fu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,l=0;l<a.length;l++){var c=a[l];if(c.dataset.precedence===n)i=c;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function E0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function z0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Wu=null;function uy(e,n,t){if(Wu===null){var a=new Map,r=Wu=new Map;r.set(t,a)}else r=Wu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[wo]||i[Vn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var l=i.getAttribute(n)||"";l=e+l;var c=a.get(l);c?c.push(i):a.set(l,[i])}}return a}function dm(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function rE(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function cy(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function b2(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function x2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function dy(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=x2(n),e.suspenseyImages.push(n)),e=lE.bind(e),n.decode().then(e,e))}function iE(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Ls(a.href),i=n.querySelector(No(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=oo.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Ln(i);return}i=n.ownerDocument||n,a=g2(a),(r=Ft.get(r))&&E0(a,r),i=i.createElement("link"),Ln(i);var l=i;l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Xn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=oo.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Ju=0;function sE(e,n){return e.stylesheets&&e.count===0&&ec(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&ec(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Ju===0&&(Ju=62500*ET());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ec(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Ju?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function S2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ec(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function oo(){this.count--,S2(this)}function lE(){this.imgCount--,S2(this)}var Hc=null;function ec(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hc=new Map,n.forEach(oE,e),Hc=null,oo.call(e))}function oE(e,n){if(!(n.state.loading&4)){var t=Hc.get(e);if(t)var a=t.get(null);else{t=new Map,Hc.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var l=r[i];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(t.set(l.dataset.precedence,l),a=l)}a&&t.set(null,a)}r=n.instance,l=r.getAttribute("data-precedence"),i=t.get(l)||a,i===a&&t.set(null,r),t.set(l,r),this.count++,a=oo.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var $s={$$typeof:ga,Provider:null,Consumer:null,_currentValue:hi,_currentValue2:hi,_threadCount:0};function uE(e,n,t,a,r,i,l,c,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=df(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=df(0),this.hiddenUpdates=df(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function w2(e,n,t,a,r,i,l,c,f,m,p,w){return e=new uE(e,n,t,l,f,m,p,w,c),n=1,i===!0&&(n|=24),i=xt(3,null,null,n),e.current=i,i.stateNode=e,n=Km(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},Qm(i),e}function T2(e){return e?(e=fs,e):fs}function E2(e,n,t,a,r,i){r=T2(r),a.context===null?a.context=r:a.pendingContext=r,a=Sr(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=wr(e,a,n),t!==null&&(St(t,e,n),Ul(t,e,n))}function fy(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function j0(e,n){fy(e,n),(e=e.alternate)&&fy(e,n)}function z2(e){if(e.tag===13||e.tag===31){var n=Bi(e,67108864);n!==null&&St(n,e,67108864),j0(e,67108864)}}function hy(e){if(e.tag===13||e.tag===31){var n=kt();n=Mm(n);var t=Bi(e,n);t!==null&&St(t,e,n),j0(e,n)}}var qs=!0;function cE(e,n,t,a){var r=_e.T;_e.T=null;var i=Qe.p;try{Qe.p=2,C0(e,n,t,a)}finally{Qe.p=i,_e.T=r}}function dE(e,n,t,a){var r=_e.T;_e.T=null;var i=Qe.p;try{Qe.p=8,C0(e,n,t,a)}finally{Qe.p=i,_e.T=r}}function C0(e,n,t,a){if(qs){var r=fm(a);if(r===null)Uf(e,n,a,Lc,t),my(e,a);else if(hE(r,e,n,t,a))a.stopPropagation();else if(my(e,a),n&4&&-1<fE.indexOf(e)){for(;r!==null;){var i=Qs(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var l=ii(i.pendingLanes);if(l!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;l;){var f=1<<31-Dt(l);c.entanglements[1]|=f,l&=~f}ja(i),!(Ge&6)&&(Mc=Rt()+500,Co(0))}}break;case 31:case 13:c=Bi(i,2),c!==null&&St(c,i,2),hd(),j0(i,2)}if(i=fm(a),i===null&&Uf(e,n,a,Lc,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Uf(e,n,a,null,t)}}function fm(e){return e=Bm(e),N0(e)}var Lc=null;function N0(e){if(Lc=null,e=oi(e),e!==null){var n=go(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Ag(n),e!==null)return e;e=null}else if(t===31){if(e=Rg(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Lc=e,null}function j2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ew()){case Hg:return 2;case Lg:return 8;case mc:case zw:return 32;case $g:return 268435456;default:return 32}default:return 32}}var hm=!1,jr=null,Cr=null,Nr=null,uo=new Map,co=new Map,cr=[],fE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function my(e,n){switch(e){case"focusin":case"focusout":jr=null;break;case"dragenter":case"dragleave":Cr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":uo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":co.delete(n.pointerId)}}function yl(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Qs(n),n!==null&&z2(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function hE(e,n,t,a,r){switch(n){case"focusin":return jr=yl(jr,e,n,t,a,r),!0;case"dragenter":return Cr=yl(Cr,e,n,t,a,r),!0;case"mouseover":return Nr=yl(Nr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return uo.set(i,yl(uo.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,co.set(i,yl(co.get(i)||null,e,n,t,a,r)),!0}return!1}function C2(e){var n=oi(e.target);if(n!==null){var t=go(n);if(t!==null){if(n=t.tag,n===13){if(n=Ag(t),n!==null){e.blockedOn=n,qp(e.priority,function(){hy(t)});return}}else if(n===31){if(n=Rg(t),n!==null){e.blockedOn=n,qp(e.priority,function(){hy(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function nc(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=fm(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);vh=a,t.target.dispatchEvent(a),vh=null}else return n=Qs(t),n!==null&&z2(n),e.blockedOn=t,!1;n.shift()}return!0}function py(e,n,t){nc(e)&&t.delete(n)}function mE(){hm=!1,jr!==null&&nc(jr)&&(jr=null),Cr!==null&&nc(Cr)&&(Cr=null),Nr!==null&&nc(Nr)&&(Nr=null),uo.forEach(py),co.forEach(py)}function Eu(e,n){e.blockedOn===n&&(e.blockedOn=null,hm||(hm=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,mE)))}var zu=null;function vy(e){zu!==e&&(zu=e,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,function(){zu===e&&(zu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(N0(a||t)===null)continue;break}var i=Qs(t);i!==null&&(e.splice(n,3),n-=3,Rh(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Ys(e){function n(f){return Eu(f,e)}jr!==null&&Eu(jr,e),Cr!==null&&Eu(Cr,e),Nr!==null&&Eu(Nr,e),uo.forEach(n),co.forEach(n);for(var t=0;t<cr.length;t++){var a=cr[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<cr.length&&(t=cr[0],t.blockedOn===null);)C2(t),t.blockedOn===null&&cr.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],l=r[Tt]||null;if(typeof i=="function")l||vy(t);else if(l){var c=null;if(i&&i.hasAttribute("formAction")){if(r=i,l=i[Tt]||null)c=l.formAction;else if(N0(r)!==null)continue}else c=l.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),vy(t)}}}function N2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(l){return r=l})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function _0(e){this._internalRoot=e}vd.prototype.render=_0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(G(409));var t=n.current,a=kt();E2(t,a,e,n,null,null)};vd.prototype.unmount=_0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;E2(e.current,2,null,e,null,null),hd(),n[Gs]=null}};function vd(e){this._internalRoot=e}vd.prototype.unstable_scheduleHydration=function(e){if(e){var n=Vg();e={blockedOn:null,target:e,priority:n};for(var t=0;t<cr.length&&n!==0&&n<cr[t].priority;t++);cr.splice(t,0,e),t===0&&C2(e)}};var yy=_g.version;if(yy!=="19.3.1")throw Error(G(527,yy,"19.3.1"));Qe.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(G(188)):(e=Object.keys(e).join(","),Error(G(268,e)));return e=hw(n),e=e!==null?Mg(e):null,e=e===null?null:e.stateNode,e};var pE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_e,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ju.isDisabled&&ju.supportsFiber)try{bo=ju.inject(pE),Mt=ju}catch{}}Xc.createRoot=function(e,n){if(!Og(e))throw Error(G(299));var t=!1,a="",r=ub,i=cb,l=db;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=w2(e,1,!1,null,null,t,a,null,r,i,l,N2),e[Gs]=n.current,x0(e),new _0(n)};Xc.hydrateRoot=function(e,n,t){if(!Og(e))throw Error(G(299));var a=!1,r="",i=ub,l=cb,c=db,f=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(l=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(f=t.formState)),n=w2(e,1,!0,n,t??null,a,r,f,i,l,c,N2),n.context=T2(null),t=n.current,a=kt(),a=Mm(a),r=Sr(a),r.callback=null,wr(t,r,a),t=a,n.current.lanes=t,So(n,t),ja(n),e[Gs]=n.current,x0(e),new vd(n)};Xc.version="19.3.1";function _2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_2)}catch(e){console.error(e)}}_2(),Tg.exports=Xc;var vE=Tg.exports;const yE={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},gE="--accent",bE=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function xE(e){return typeof e=="string"&&bE.test(e.trim())}function SE(e,n){var a;const t="documentElement"in n?n.documentElement:n;xE(e.accentColor)&&t.style.setProperty(gE,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,n)=>({zh:e,en:n}),wE=[1,2,3],TE=["mainProduct","service","thirdParty"],EE=[2,3,4,5],zE=[1,2,3,4,5],jE=[1,2,3,4,5],CE=["q1","q2","q3","q4","y2","y3","y4","y5"],gy={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},NE=[-.5,.5],_E=[0,.6],$c=[0,1],O2=[0,1e6],by=[0,1e8],OE=[0,1e5],AE=1,RE=10,ME=[1,50],DE=0,kE=.5,BE=.1,A2={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},R2={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},UE=["E","F","G","H"],HE=["I","J","K","L","M"],LE=["H","I","J","K","L"],$E=["H","I","J","K","L","M","N","O"],Cu={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},qE={"product.stream.1.name":"s1.11-opportunity-analysis","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function YE(e){const n=qE[e.id];return n===void 0?e:{...e,anchor:n}}const gi=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),PE=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),IE=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),KE=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${kE} && plan[${JSON.stringify(e)}] > ${BE}`}),VE=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Vl={source:"待補來源",asOf:"unverified"},GE=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Vl},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Vl},{segment:"消費硬體回購",range:[.15,.4],...Vl}],QE=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Vl}]},ZE=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Vl}],Ps=e=>ie(`收入流 ${e}`,`Stream ${e}`),XE=(e,n)=>ie(`收入流 ${e}：${gy[n].zh}`,`Stream ${e}: ${gy[n].en}`);function FE(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${Ps(e).zh}名稱`,`${Ps(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${A2[e].name}`,repeat:"stream"}}function WE(e,n,t){const a=`product.stream.${e}.element.${n}`,r=XE(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},l=EE.map((w,g)=>({id:`${a}.priceChange.${w}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${w} 年調價`,`${r.en} price change, year ${w}`),question:ie(`第 ${w} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${w}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:NE,...w===2?{benchmarks:ZE()}:{},sanityRules:[PE()],leverage:"low",source:`T1!${UE[g]}${t}`,repeat:"year"})),c=zE.map((w,g)=>{const T=`${a}.grossMargin.${w}`,x=w>1?`${a}.grossMargin.${w-1}`:void 0;return{id:T,session:1,unit:"percent",label:ie(`${r.zh} 第 ${w} 年毛利率`,`${r.en} gross margin, year ${w}`),question:ie(`第 ${w} 年，每賣 100 元能留下幾元毛利？`,`In year ${w}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:$c,...w===1?{benchmarks:QE(n)}:{},sanityRules:x===void 0?[gi()]:[gi(),VE(x)],leverage:"high",source:`T1!${HE[g]}${t}`,repeat:"year"}}),f=(w,g,T,x,_,M)=>({id:`${a}.${w}`,session:1,unit:"percent",label:ie(`${r.zh} ${T}`,`${r.en} ${x}`),question:_,why:M,affects:["revenue","grossProfit"],default:0,validRange:$c,sanityRules:[gi()],leverage:"medium",source:`T1!${g}${t}`,repeat:"element"}),m={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:AE,sanityRules:[IE()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function p(){return[f("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),f("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),f("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...l,...c,m,...p()]}function JE(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${Ps(e).zh} 回購率`,`${Ps(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:DE,benchmarks:GE(),sanityRules:[gi(),KE(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function ez(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${Ps(e).zh} 流失率`,`${Ps(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:_E,sanityRules:[gi()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function nz(e){const n=A2[e];return[FE(e),...TE.flatMap(t=>WE(e,t,n.elements[t])),JE(e,n.elements.mainProduct),ez(e)]}function tz(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:ie("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:by,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:$c,sanityRules:[gi()],leverage:"low",source:"T1!F36"},a=jE.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:ie("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:ie("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:by,leverage:"low",source:`T1!${LE[i]}37`,repeat:"year"}));return[e,n,t,...a]}function az(e,n,t){const a=R2[e],r=`product.${e}.role.${n}`,i=ie(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),l={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},c={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:O2,leverage:"low",source:`T1!D${t}`,repeat:"role"},f={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:$c,sanityRules:[gi()],leverage:"low",source:`T1!F${t}`,repeat:"role"},m={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},p=CE.map((w,g)=>({id:`${r}.headcount.${w}`,session:1,unit:"count",label:ie(`${i.zh}人數（${Cu[w].zh}）`,`${i.en} headcount (${Cu[w].en})`),question:ie(`${Cu[w].zh}這一期的起始人數是多少？`,`How many people do you start ${Cu[w].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:OE,leverage:"low",source:`T1!${$E[g]}${t}`,repeat:"period"}));return[l,c,f,m,...p]}function xy(e){const n=R2[e],t=[{id:`product.${e}.managementName`,session:1,unit:"text",label:ie(`${n.zh}主管職位名稱`,`${n.en} management role name`),question:ie("管理層的職位叫什麼名字？","What is the management role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:"Management",leverage:"low",source:`T1!B${n.managementRow}`},{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:O2,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:RE,validRange:ME,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>az(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}function rz(){return{id:"product.dev.strategyNote",session:1,unit:"text",label:ie("發展團隊資源策略","Development team resources strategy"),question:ie("請用少於 200 字說明你的發展團隊資源策略。","Explain your Development Team Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.6"}}function iz(){return{id:"product.support.strategyNote",session:1,unit:"text",label:ie("支援服務資源策略","Support & Service resources strategy"),question:ie("請用少於 200 字說明你的支援服務資源策略。","Explain your Support & Service Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.7"}}const sz=[...wE.flatMap(nz),...tz(),...xy("dev"),rz(),...xy("support"),iz()].map(YE),O0=["q1","q2","q3","q4","y2","y3","y4","y5"],lz={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},M2={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},A0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},R0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},oz={1:0,2:25,3:50},va={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},uz={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function cz(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const dz={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},M0=[0,1e4],fz=[0,1e3],D2=[0,1e6],hz=[0,1e5],Sy=[0,1e8],mz=[1,100],pz=[0,1],vz=10,yz=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],gz=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:yz},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數（含本地市場）",labelEn:"Number of reseller cities (include local market)",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],bz="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function xz(){const e=[];for(const n of[1,2,3])for(const t of gz)for(const a of O0){const r=t.id==="direct.local.unitsPerHC",i=[va];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(uz),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(cz(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${A0[a]}）`,en:`${t.labelEn} (${R0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?M0:fz,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${lz[a]}${t.row+oz[n]}`,repeat:bz})}return e}const mm=[{slug:"directLocal",label:{zh:"直接銷售 — 本地市場",en:"Direct Sales — Local Market"},question:{zh:"你會用業務親自拜訪客戶（本地市場）來賣嗎？",en:"Do you sell through in-person direct sales in your local market?"},why:{zh:"勾了才會出現本地業務人數與每人產能的欄位。",en:"Tick it to reveal the local sales headcount and productivity fields."},bases:["direct.local.salesHC","direct.local.unitsPerHC"]},{slug:"directOverseas",label:{zh:"直接銷售 — 海外市場",en:"Direct Sales — Overseas Market"},question:{zh:"你會在海外市場設點、派業務親自銷售嗎？",en:"Will you post salespeople to overseas markets?"},why:{zh:"勾了才會出現海外城市、每城人數與每人產能的欄位。",en:"Tick it to reveal overseas cities, headcount per city, and productivity."},bases:["direct.overseas.cities","direct.overseas.hcPerCity","direct.overseas.unitsPerHC"]},{slug:"insideSales",label:{zh:"內勤銷售 — 續約與回購",en:"Inside Sales — for renewal or repurchase sales"},question:{zh:"你會用內勤團隊（電話或線上）做續約與回購嗎？",en:"Do you run an inside-sales team for renewals and repurchases?"},why:{zh:"勾了才會出現每位內勤每月續約件的欄位。",en:"Tick it to reveal renewals per inside salesperson per month."},bases:["insideSales.renewalsPerHC"]},{slug:"onlineOwn",label:{zh:"線上通路 — 自有官網",en:"Online — self-owned"},question:{zh:"你會用自己的官網賣嗎？",en:"Do you sell through your own website?"},why:{zh:"勾了才會出現官網月銷量的欄位。",en:"Tick it to reveal own-site monthly units."},bases:["online.ownUnitsPerMonth"]},{slug:"onlineThird",label:{zh:"線上通路 — 第三方平台",en:"Online — third party"},question:{zh:"你會透過第三方平台（蝦皮、淘寶、Amazon 等）賣嗎？",en:"Do you sell through third-party platforms?"},why:{zh:"勾了才會出現平台數與每平台月銷量的欄位。",en:"Tick it to reveal platform count and units per platform."},bases:["online.thirdPartyChannels","online.unitsPerChannel"]},{slug:"storeOwn",label:{zh:"零售門市 — 自有店",en:"Retail Stores — self-owned"},question:{zh:"你會開自己的實體門市嗎？",en:"Do you run your own physical stores?"},why:{zh:"勾了才會出現自有門市數與每店月銷量，店租也跟著出現。",en:"Tick it to reveal own store counts, units per store, and store rent."},bases:["store.ownCount","store.ownUnitsPerStore"]},{slug:"storeThird",label:{zh:"零售門市 — 第三方店",en:"Retail Stores — third party"},question:{zh:"你的商品會放在別人的門市寄賣嗎？",en:"Will your goods sit in other people's stores?"},why:{zh:"勾了才會出現第三方門市數與每店月銷量的欄位。",en:"Tick it to reveal third-party store counts and units per store."},bases:["store.thirdPartyCount","store.thirdPartyUnitsPerStore"]},{slug:"reseller",label:{zh:"經銷通路",en:"Reseller channel"},question:{zh:"你會透過經銷商鋪貨賣嗎？",en:"Will you sell through resellers?"},why:{zh:"勾了才會出現經銷城市、每城家數與每家月銷量的欄位。",en:"Tick it to reveal reseller cities, resellers per city, and units per reseller."},bases:["reseller.cities","reseller.perCity","reseller.unitsPerReseller"]}];function Sz(){const e=[];for(const n of[1,2,3])for(const t of mm)e.push({id:`gtm.stream.${n}.channelMix.${t.slug}`,session:2,unit:"boolean",label:t.label,question:t.question,why:t.why,affects:[],leverage:"low",default:!1,source:"NEW:R1.8",repeat:"<s> in 1|2|3"});return e}const fo=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],k2="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function wz(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:k2}}function Tz(){const e=[];for(const n of fo){const t=wz();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:D2,sanityRules:[va],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:vz,validRange:mz,sanityRules:[va],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of O0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${A0[a]}）`,en:`${n.roleEn} headcount (${R0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:M0,sanityRules:[va],source:`T2!${M2[a]}${n.row}`,repeat:k2})}return e}const yd=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],Ez={1:"K",2:"L",3:"M",4:"N",5:"O"};function zz(){const e=[];for(const n of yd){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:D2,sanityRules:[va],source:`T2!D${n.row}`});for(const t of O0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${A0[t]}）`,en:`${n.roleEn} headcount (${R0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:M0,sanityRules:[va],source:`T2!${M2[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Sy,sanityRules:[va],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:pz,sanityRules:[va,dz],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Sy,sanityRules:[va],source:`T2!${Ez[n]}112`,repeat:"year"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:hz,sanityRules:[va],source:"T2!D117"}),e}function jz(){return[{id:"gtm.salesStaffing.strategyNote",session:2,unit:"text",label:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},question:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排業務人數。",en:"The strategy note tells report readers why the sales headcount is arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.9"},{id:"gtm.marketing.strategyNote",session:2,unit:"text",label:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},question:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排行銷資源。",en:"The strategy note tells report readers why the marketing resources are arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.10"}]}const Cz=[...xz(),...Sz(),...Tz(),...jz(),...zz()],Is=[0,1],_i=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),Nz="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",_z=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:Nz}),Oz=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Is,sanityRules:[_i()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Is,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[_i(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],Az=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],Rz=Az.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Is,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[_i(),_z()],leverage:"high",source:`T3!${e.cell}`})),B2=[1,2,3,4,5],U2=["D","E","F","G","H"],Mz=B2.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Is,sanityRules:[_i()],leverage:"low",source:`T3!${U2[n]}18`,repeat:"y=1..5"})),Dz=B2.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Is,sanityRules:[_i(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${U2[n]}19`,repeat:"y=1..5"})),kz=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Is,sanityRules:[_i()],leverage:"high",source:"T3!D13"},...Rz,...Mz,...Dz],D0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],Bz=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],gd=[];D0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;gd.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});D0.forEach(({row:e},n)=>{const t=n+1;gd.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});D0.forEach(({row:e},n)=>{const t=n+1;Bz.forEach(a=>{gd.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const Uz=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[_i()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],Hz=[...Oz,...kz,...gd,...Uz],bd=[...sz,...Cz,...Hz];function wy(e){return bd.filter(n=>n.session===e)}var H2={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(_p,function(){var t=function(o,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,h){d.__proto__=h}||function(d,h){for(var v in h)Object.prototype.hasOwnProperty.call(h,v)&&(d[v]=h[v])},t(o,u)};function a(o,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(o,u);function d(){this.constructor=o}o.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var r=function(){return r=Object.assign||function(u){for(var d,h=1,v=arguments.length;h<v;h++){d=arguments[h];for(var S in d)Object.prototype.hasOwnProperty.call(d,S)&&(u[S]=d[S])}return u},r.apply(this,arguments)};function i(o,u,d){for(var h=0,v=u.length,S;h<v;h++)(S||!(h in u))&&(S||(S=Array.prototype.slice.call(u,0,h)),S[h]=u[h]);return o.concat(S||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var l=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:_p,c=Object.keys,f=Array.isArray;typeof Promise<"u"&&!l.Promise&&(l.Promise=Promise);function m(o,u){return typeof u!="object"||c(u).forEach(function(d){o[d]=u[d]}),o}var p=Object.getPrototypeOf,w={}.hasOwnProperty;function g(o,u){return w.call(o,u)}function T(o,u){typeof u=="function"&&(u=u(p(o))),(typeof Reflect>"u"?c:Reflect.ownKeys)(u).forEach(function(d){_(o,d,u[d])})}var x=Object.defineProperty;function _(o,u,d,h){x(o,u,m(d&&g(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},h))}function M(o){return{from:function(u){return o.prototype=Object.create(u.prototype),_(o.prototype,"constructor",o),{extend:T.bind(null,o.prototype)}}}}var N=Object.getOwnPropertyDescriptor;function z(o,u){var d=N(o,u),h;return d||(h=p(o))&&z(h,u)}var R=[].slice;function A(o,u,d){return R.call(o,u,d)}function q(o,u){return u(o)}function V(o){if(!o)throw new Error("Assertion Failed")}function F(o){l.setImmediate?setImmediate(o):setTimeout(o,0)}function ee(o,u){return o.reduce(function(d,h,v){var S=u(h,v);return S&&(d[S[0]]=S[1]),d},{})}function me(o,u){if(typeof u=="string"&&g(o,u))return o[u];if(!u)return o;if(typeof u!="string"){for(var d=[],h=0,v=u.length;h<v;++h){var S=me(o,u[h]);d.push(S)}return d}var E=u.indexOf(".");if(E!==-1){var j=o[u.substr(0,E)];return j==null?void 0:me(j,u.substr(E+1))}}function ce(o,u,d){if(!(!o||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(o)))if(typeof u!="string"&&"length"in u){V(typeof d!="string"&&"length"in d);for(var h=0,v=u.length;h<v;++h)ce(o,u[h],d[h])}else{var S=u.indexOf(".");if(S!==-1){var E=u.substr(0,S),j=u.substr(S+1);if(j==="")d===void 0?f(o)&&!isNaN(parseInt(E))?o.splice(E,1):delete o[E]:o[E]=d;else{var C=o[E];if(!C||!g(o,E)){if(d===void 0)return;C=o[E]={}}ce(C,j,d)}}else d===void 0?f(o)&&!isNaN(parseInt(u))?o.splice(u,1):delete o[u]:o[u]=d}}function Ze(o,u){typeof u=="string"?ce(o,u,void 0):"length"in u&&[].map.call(u,function(d){ce(o,d,void 0)})}function sn(o){var u={};for(var d in o)g(o,d)&&(u[d]=o[d]);return u}var vn=[].concat;function en(o){return vn.apply([],o)}var Re="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(en([8,16,32,64].map(function(o){return["Int","Uint","Float"].map(function(u){return u+o+"Array"})}))).filter(function(o){return l[o]}),te=new Set(Re.map(function(o){return l[o]}));function he(o){var u={};for(var d in o)if(g(o,d)){var h=o[d];u[d]=!h||typeof h!="object"||te.has(h.constructor)?h:he(h)}return u}var W=null;function de(o){W=new WeakMap;var u=K(o);return W=null,u}function K(o){if(!o||typeof o!="object")return o;var u=W.get(o);if(u)return u;if(f(o)){u=[],W.set(o,u);for(var d=0,h=o.length;d<h;++d)u.push(K(o[d]))}else if(te.has(o.constructor))u=o;else{var v=p(o);u=v===Object.prototype?{}:Object.create(v),W.set(o,u);for(var S in o)g(o,S)&&(u[S]=K(o[S]))}return u}var re={}.toString;function ge(o){return re.call(o).slice(8,-1)}var Ie=typeof Symbol<"u"?Symbol.iterator:"@@iterator",qe=typeof Ie=="symbol"?function(o){var u;return o!=null&&(u=o[Ie])&&u.apply(o)}:function(){return null};function nn(o,u){var d=o.indexOf(u);return d>=0&&o.splice(d,1),d>=0}var qn={};function fn(o){var u,d,h,v;if(arguments.length===1){if(f(o))return o.slice();if(this===qn&&typeof o=="string")return[o];if(v=qe(o)){for(d=[];h=v.next(),!h.done;)d.push(h.value);return d}if(o==null)return[o];if(u=o.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=o[u];return d}return[o]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var rt=typeof Symbol<"u"?function(o){return o[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},ae=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],En=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Et=ae.concat(En),pe={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ye(o,u){this.name=o,this.message=u}M(ye).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ke(o,u){return o+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,h,v){return v.indexOf(d)===h}).join(`
`)}function ne(o,u,d,h){this.failures=u,this.failedKeys=h,this.successCount=d,this.message=ke(o,u)}M(ne).from(ye);function De(o,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=ke(o,this.failures)}M(De).from(ye);var hn=Et.reduce(function(o,u){return o[u]=u+"Error",o},{}),Nn=ye,be=Et.reduce(function(o,u){var d=u+"Error";function h(v,S){this.name=d,v?typeof v=="string"?(this.message="".concat(v).concat(S?`
 `+S:""),this.inner=S||null):typeof v=="object"&&(this.message="".concat(v.name," ").concat(v.message),this.inner=v):(this.message=pe[u]||d,this.inner=null)}return M(h).from(Nn),o[u]=h,o},{});be.Syntax=SyntaxError,be.Type=TypeError,be.Range=RangeError;var qr=En.reduce(function(o,u){return o[u+"Error"]=be[u],o},{});function Qa(o,u){if(!o||o instanceof ye||o instanceof TypeError||o instanceof SyntaxError||!o.name||!qr[o.name])return o;var d=new qr[o.name](u||o.message,o);return"stack"in o&&_(d,"stack",{get:function(){return this.inner.stack}}),d}var ht=Et.reduce(function(o,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(o[u+"Error"]=be[u]),o},{});ht.ModifyError=ne,ht.DexieError=ye,ht.BulkError=De;function Ye(){}function Ht(o){return o}function ve(o,u){return o==null||o===Ht?u:function(d){return u(o(d))}}function Ce(o,u){return function(){o.apply(this,arguments),u.apply(this,arguments)}}function Yn(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);d!==void 0&&(arguments[0]=d);var h=this.onsuccess,v=this.onerror;this.onsuccess=null,this.onerror=null;var S=u.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Ce(h,this.onsuccess):h),v&&(this.onerror=this.onerror?Ce(v,this.onerror):v),S!==void 0?S:d}}function _n(o,u){return o===Ye?u:function(){o.apply(this,arguments);var d=this.onsuccess,h=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?Ce(d,this.onsuccess):d),h&&(this.onerror=this.onerror?Ce(h,this.onerror):h)}}function Wt(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments),h=arguments[0];m(h,d);var v=this.onsuccess,S=this.onerror;this.onsuccess=null,this.onerror=null;var E=u.apply(this,arguments);return v&&(this.onsuccess=this.onsuccess?Ce(v,this.onsuccess):v),S&&(this.onerror=this.onerror?Ce(S,this.onerror):S),d===void 0?E===void 0?void 0:E:m(d,E)}}function P(o,u){return o===Ye?u:function(){return u.apply(this,arguments)===!1?!1:o.apply(this,arguments)}}function se(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);if(d&&typeof d.then=="function"){for(var h=this,v=arguments.length,S=new Array(v);v--;)S[v]=arguments[v];return d.then(function(){return u.apply(h,S)})}return u.apply(this,arguments)}}var Te=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function kn(o,u){Te=o}var Pn={},it=100,Za=typeof Promise>"u"?[]:function(){var o=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[o,p(o),o];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,p(u),o]}(),Yr=Za[0],On=Za[1],Ca=Za[2],Do=On&&On.then,ua=Yr&&Yr.constructor,Td=!!Ca;function wx(){queueMicrotask(Ex)}var nl=function(o,u){tl.push([o,u]),ko&&(wx(),ko=!1)},Ed=!0,ko=!0,Pr=[],Bo=[],zd=Ht,Na={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Ye,pgp:!1,env:{},finalize:Ye},we=Na,tl=[],Ir=0,Uo=[];function fe(o){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=we;if(typeof o!="function"){if(o!==Pn)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Cd(this,this._value);return}this._state=null,this._value=null,++u.ref,Z0(this,o)}var jd={get:function(){var o=we,u=qo;function d(h,v){var S=this,E=!o.global&&(o!==we||u!==qo),j=E&&!Fa(),C=new fe(function(O,D){Nd(S,new Q0(W0(h,o,E,j),W0(v,o,E,j),O,D,o))});return this._consoleTask&&(C._consoleTask=this._consoleTask),C}return d.prototype=Pn,d},set:function(o){_(this,"then",o&&o.prototype===Pn?jd:{get:function(){return o},set:jd.set})}};T(fe.prototype,{then:jd,_then:function(o,u){Nd(this,new Q0(null,null,o,u,we))},catch:function(o){if(arguments.length===1)return this.then(null,o);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(h){return h instanceof u?d(h):Ho(h)}):this.then(null,function(h){return h&&h.name===u?d(h):Ho(h)})},finally:function(o){return this.then(function(u){return fe.resolve(o()).then(function(){return u})},function(u){return fe.resolve(o()).then(function(){return Ho(u)})})},timeout:function(o,u){var d=this;return o<1/0?new fe(function(h,v){var S=setTimeout(function(){return v(new be.Timeout(u))},o);d.then(h,v).finally(clearTimeout.bind(null,S))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&_(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),Na.env=F0();function Q0(o,u,d,h,v){this.onFulfilled=typeof o=="function"?o:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=h,this.psd=v}T(fe,{all:function(){var o=fn.apply(null,arguments).map(Yo);return new fe(function(u,d){o.length===0&&u([]);var h=o.length;o.forEach(function(v,S){return fe.resolve(v).then(function(E){o[S]=E,--h||u(o)},d)})})},resolve:function(o){if(o instanceof fe)return o;if(o&&typeof o.then=="function")return new fe(function(d,h){o.then(d,h)});var u=new fe(Pn,!0,o);return u},reject:Ho,race:function(){var o=fn.apply(null,arguments).map(Yo);return new fe(function(u,d){o.map(function(h){return fe.resolve(h).then(u,d)})})},PSD:{get:function(){return we},set:function(o){return we=o}},totalEchoes:{get:function(){return qo}},newPSD:Xa,usePSD:Kr,scheduler:{get:function(){return nl},set:function(o){nl=o}},rejectionMapper:{get:function(){return zd},set:function(o){zd=o}},follow:function(o,u){return new fe(function(d,h){return Xa(function(v,S){var E=we;E.unhandleds=[],E.onunhandled=S,E.finalize=Ce(function(){var j=this;zx(function(){j.unhandleds.length===0?v():S(j.unhandleds[0])})},E.finalize),o()},u,d,h)})}}),ua&&(ua.allSettled&&_(fe,"allSettled",function(){var o=fn.apply(null,arguments).map(Yo);return new fe(function(u){o.length===0&&u([]);var d=o.length,h=new Array(d);o.forEach(function(v,S){return fe.resolve(v).then(function(E){return h[S]={status:"fulfilled",value:E}},function(E){return h[S]={status:"rejected",reason:E}}).then(function(){return--d||u(h)})})})}),ua.any&&typeof AggregateError<"u"&&_(fe,"any",function(){var o=fn.apply(null,arguments).map(Yo);return new fe(function(u,d){o.length===0&&d(new AggregateError([]));var h=o.length,v=new Array(h);o.forEach(function(S,E){return fe.resolve(S).then(function(j){return u(j)},function(j){v[E]=j,--h||d(new AggregateError(v))})})})}),ua.withResolvers&&(fe.withResolvers=ua.withResolvers));function Z0(o,u){try{u(function(d){if(o._state===null){if(d===o)throw new TypeError("A promise cannot be resolved with itself.");var h=o._lib&&$i();d&&typeof d.then=="function"?Z0(o,function(v,S){d instanceof fe?d._then(v,S):d.then(v,S)}):(o._state=!0,o._value=d,X0(o)),h&&qi()}},Cd.bind(null,o))}catch(d){Cd(o,d)}}function Cd(o,u){if(Bo.push(u),o._state===null){var d=o._lib&&$i();u=zd(u),o._state=!1,o._value=u,jx(o),X0(o),d&&qi()}}function X0(o){var u=o._listeners;o._listeners=[];for(var d=0,h=u.length;d<h;++d)Nd(o,u[d]);var v=o._PSD;--v.ref||v.finalize(),Ir===0&&(++Ir,nl(function(){--Ir===0&&_d()},[]))}function Nd(o,u){if(o._state===null){o._listeners.push(u);return}var d=o._state?u.onFulfilled:u.onRejected;if(d===null)return(o._state?u.resolve:u.reject)(o._value);++u.psd.ref,++Ir,nl(Tx,[d,o,u])}function Tx(o,u,d){try{var h,v=u._value;!u._state&&Bo.length&&(Bo=[]),h=Te&&u._consoleTask?u._consoleTask.run(function(){return o(v)}):o(v),!u._state&&Bo.indexOf(v)===-1&&Cx(u),d.resolve(h)}catch(S){d.reject(S)}finally{--Ir===0&&_d(),--d.psd.ref||d.psd.finalize()}}function Ex(){Kr(Na,function(){$i()&&qi()})}function $i(){var o=Ed;return Ed=!1,ko=!1,o}function qi(){var o,u,d;do for(;tl.length>0;)for(o=tl,tl=[],d=o.length,u=0;u<d;++u){var h=o[u];h[0].apply(null,h[1])}while(tl.length>0);Ed=!0,ko=!0}function _d(){var o=Pr;Pr=[],o.forEach(function(h){h._PSD.onunhandled.call(null,h._value,h)});for(var u=Uo.slice(0),d=u.length;d;)u[--d]()}function zx(o){function u(){o(),Uo.splice(Uo.indexOf(u),1)}Uo.push(u),++Ir,nl(function(){--Ir===0&&_d()},[])}function jx(o){Pr.some(function(u){return u._value===o._value})||Pr.push(o)}function Cx(o){for(var u=Pr.length;u;)if(Pr[--u]._value===o._value){Pr.splice(u,1);return}}function Ho(o){return new fe(Pn,!1,o)}function mn(o,u){var d=we;return function(){var h=$i(),v=we;try{return Wa(d,!0),o.apply(this,arguments)}catch(S){u&&u(S)}finally{Wa(v,!1),h&&qi()}}}var Bn={awaits:0,echoes:0,id:0},Nx=0,Lo=[],$o=0,qo=0,_x=0;function Xa(o,u,d,h){var v=we,S=Object.create(v);S.parent=v,S.ref=0,S.global=!1,S.id=++_x,Na.env,S.env=Td?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},u&&m(S,u),++v.ref,S.finalize=function(){--this.parent.ref||this.parent.finalize()};var E=Kr(S,o,d,h);return S.ref===0&&S.finalize(),E}function Yi(){return Bn.id||(Bn.id=++Nx),++Bn.awaits,Bn.echoes+=it,Bn.id}function Fa(){return Bn.awaits?(--Bn.awaits===0&&(Bn.id=0),Bn.echoes=Bn.awaits*it,!0):!1}(""+Do).indexOf("[native code]")===-1&&(Yi=Fa=Ye);function Yo(o){return Bn.echoes&&o&&o.constructor===ua?(Yi(),o.then(function(u){return Fa(),u},function(u){return Fa(),Sn(u)})):o}function Ox(o){++qo,(!Bn.echoes||--Bn.echoes===0)&&(Bn.echoes=Bn.awaits=Bn.id=0),Lo.push(we),Wa(o,!0)}function Ax(){var o=Lo[Lo.length-1];Lo.pop(),Wa(o,!1)}function Wa(o,u){var d=we;if((u?Bn.echoes&&(!$o++||o!==we):$o&&(!--$o||o!==we))&&queueMicrotask(u?Ox.bind(null,o):Ax),o!==we&&(we=o,d===Na&&(Na.env=F0()),Td)){var h=Na.env.Promise,v=o.env;(d.global||o.global)&&(Object.defineProperty(l,"Promise",v.PromiseProp),h.all=v.all,h.race=v.race,h.resolve=v.resolve,h.reject=v.reject,v.allSettled&&(h.allSettled=v.allSettled),v.any&&(h.any=v.any))}}function F0(){var o=l.Promise;return Td?{Promise:o,PromiseProp:Object.getOwnPropertyDescriptor(l,"Promise"),all:o.all,race:o.race,allSettled:o.allSettled,any:o.any,resolve:o.resolve,reject:o.reject}:{}}function Kr(o,u,d,h,v){var S=we;try{return Wa(o,!0),u(d,h,v)}finally{Wa(S,!1)}}function W0(o,u,d,h){return typeof o!="function"?o:function(){var v=we;d&&Yi(),Wa(u,!0);try{return o.apply(this,arguments)}finally{Wa(v,!1),h&&queueMicrotask(Fa)}}}function Od(o){Promise===ua&&Bn.echoes===0?$o===0?o():enqueueNativeMicroTask(o):setTimeout(o,0)}var Sn=fe.reject;function Ad(o,u,d,h){if(!o.idbdb||!o._state.openComplete&&!we.letThrough&&!o._vip){if(o._state.openComplete)return Sn(new be.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen)return Sn(new be.DatabaseClosed);o.open().catch(Ye)}return o._state.dbReadyPromise.then(function(){return Ad(o,u,d,h)})}else{var v=o._createTransaction(u,d,o._dbSchema);try{v.create(),o._state.PR1398_maxLoop=3}catch(S){return S.name===hn.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return Ad(o,u,d,h)})):Sn(S)}return v._promise(u,function(S,E){return Xa(function(){return we.trans=v,h(S,E,v)})}).then(function(S){if(u==="readwrite")try{v.idbtrans.commit()}catch{}return u==="readonly"?S:v._completion.then(function(){return S})})}}var J0="4.4.7",Vr="￿",Rd=-1/0,_a="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",ep="String expected.",np=1e3,Po="__dbnames",Md="readonly",Dd="readwrite";function Gr(o,u){return o?u?function(){return o.apply(this,arguments)&&u.apply(this,arguments)}:o:u}var tp={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Io(o){return typeof o=="string"&&!/\./.test(o)?function(u){return u[o]===void 0&&o in u&&(u=de(u),delete u[o]),u}:function(u){return u}}function ap(){throw be.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pe(o,u){try{var d=rp(o),h=rp(u);if(d!==h)return d==="Array"?1:h==="Array"?-1:d==="binary"?1:h==="binary"?-1:d==="string"?1:h==="string"?-1:d==="Date"?1:h!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return o>u?1:o<u?-1:0;case"binary":return Mx(ip(o),ip(u));case"Array":return Rx(o,u)}}catch{}return NaN}function Rx(o,u){for(var d=o.length,h=u.length,v=d<h?d:h,S=0;S<v;++S){var E=Pe(o[S],u[S]);if(E!==0)return E}return d===h?0:d<h?-1:1}function Mx(o,u){for(var d=o.length,h=u.length,v=d<h?d:h,S=0;S<v;++S)if(o[S]!==u[S])return o[S]<u[S]?-1:1;return d===h?0:d<h?-1:1}function rp(o){var u=typeof o;if(u!=="object")return u;if(ArrayBuffer.isView(o))return"binary";var d=ge(o);return d==="ArrayBuffer"?"binary":d}function ip(o){return o instanceof Uint8Array?o:ArrayBuffer.isView(o)?new Uint8Array(o.buffer,o.byteOffset,o.byteLength):new Uint8Array(o)}function Ko(o,u,d){var h=o.schema.yProps;return h?(u&&d.numFailures>0&&(u=u.filter(function(v,S){return!d.failures[S]})),Promise.all(h.map(function(v){var S=v.updatesTable;return u?o.db.table(S).where("k").anyOf(u).delete():o.db.table(S).clear()})).then(function(){return d})):d}var al=function(){function o(u){this["@@propmod"]=u}return o.prototype.execute=function(u){var d,h=this["@@propmod"];if(h.add!==void 0){var v=h.add;if(f(v))return i(i([],f(u)?u:[],!0),v).sort();if(typeof v=="number")return(Number(u)||0)+v;if(typeof v=="bigint")try{return BigInt(u)+v}catch{return BigInt(0)+v}throw new TypeError("Invalid term ".concat(v))}if(h.remove!==void 0){var S=h.remove;if(f(S))return f(u)?u.filter(function(j){return!S.includes(j)}).sort():[];if(typeof S=="number")return Number(u)-S;if(typeof S=="bigint")try{return BigInt(u)-S}catch{return BigInt(0)-S}throw new TypeError("Invalid subtrahend ".concat(S))}var E=(d=h.replacePrefix)===null||d===void 0?void 0:d[0];return E&&typeof u=="string"&&u.startsWith(E)?h.replacePrefix[1]+u.substring(E.length):u},o}();function sp(o,u){for(var d=c(u),h=d.length,v=!1,S=0;S<h;++S){var E=d[S],j=u[E],C=me(o,E);j instanceof al?(ce(o,E,j.execute(C)),v=!0):C!==j&&(ce(o,E,j),v=!0)}return v}var lp=function(){function o(){}return o.prototype._trans=function(u,d,h){var v=this._tx||we.trans,S=this.name,E=Te&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function j(D,U,L){if(!L.schema[S])throw new be.NotFound("Table "+S+" not part of transaction");return d(L.idbtrans,L)}var C=$i();try{var O=v&&v.db._novip===this.db._novip?v===we.trans?v._promise(u,j,h):Xa(function(){return v._promise(u,j,h)},{trans:v,transless:we.transless||we}):Ad(this.db,u,[this.name],j);return E&&(O._consoleTask=E,O=O.catch(function(D){return console.trace(D),Sn(D)})),O}finally{C&&qi()}},o.prototype.get=function(u,d){var h=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?Sn(new be.Type("Invalid argument to Table.get()")):this._trans("readonly",function(v){return h.core.get({trans:v,key:u}).then(function(S){return h.hook.reading.fire(S)})}).then(d)},o.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(f(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=c(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var h=this.schema.indexes.concat(this.schema.primKey).filter(function(D){if(D.compound&&d.every(function(L){return D.keyPath.indexOf(L)>=0})){for(var U=0;U<d.length;++U)if(d.indexOf(D.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(D,U){return D.keyPath.length-U.keyPath.length})[0];if(h&&this.db._maxKey!==Vr){var v=h.keyPath.slice(0,d.length);return this.where(v).equals(v.map(function(D){return u[D]}))}!h&&Te&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var S=this.schema.idxByName;function E(D,U){return Pe(D,U)===0}var j=d.reduce(function(D,U){var L=D[0],Z=D[1],k=S[U],B=u[U];return[L||k,L||!k?Gr(Z,k&&k.multi?function(Y){var $=me(Y,U);return f($)&&$.some(function(J){return E(B,J)})}:function(Y){return E(B,me(Y,U))}):Z]},[null,null]),C=j[0],O=j[1];return C?this.where(C.name).equals(u[C.keyPath]).filter(O):h?this.filter(O):this.where(d).equals("")},o.prototype.filter=function(u){return this.toCollection().and(u)},o.prototype.count=function(u){return this.toCollection().count(u)},o.prototype.offset=function(u){return this.toCollection().offset(u)},o.prototype.limit=function(u){return this.toCollection().limit(u)},o.prototype.each=function(u){return this.toCollection().each(u)},o.prototype.toArray=function(u){return this.toCollection().toArray(u)},o.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},o.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,f(u)?"[".concat(u.join("+"),"]"):u))},o.prototype.reverse=function(){return this.toCollection().reverse()},o.prototype.mapToClass=function(u){var d=this,h=d.db,v=d.name;this.schema.mappedClass=u,u.prototype instanceof ap&&(u=function(C){a(O,C);function O(){return C!==null&&C.apply(this,arguments)||this}return Object.defineProperty(O.prototype,"db",{get:function(){return h},enumerable:!1,configurable:!0}),O.prototype.table=function(){return v},O}(u));for(var S=new Set,E=u.prototype;E;E=p(E))Object.getOwnPropertyNames(E).forEach(function(C){return S.add(C)});var j=function(C){if(!C)return C;var O=Object.create(u.prototype);for(var D in C)if(!S.has(D))try{O[D]=C[D]}catch{}return O};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=j,this.hook("reading",j),u},o.prototype.defineClass=function(){function u(d){m(this,d)}return this.mapToClass(u)},o.prototype.add=function(u,d){var h=this,v=this.schema.primKey,S=v.auto,E=v.keyPath,j=u;return E&&S&&(j=Io(E)(u)),this._trans("readwrite",function(C){return h.core.mutate({trans:C,type:"add",keys:d!=null?[d]:null,values:[j]})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(E)try{ce(u,E,C)}catch{}return C})},o.prototype.upsert=function(u,d){var h=this,v=this.schema.primKey.keyPath;return this._trans("readwrite",function(S){return h.core.get({trans:S,key:u}).then(function(E){var j=E??{};return sp(j,d),v&&ce(j,v,u),h.core.mutate({trans:S,type:"put",values:[j],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):!!E})})})},o.prototype.update=function(u,d){if(typeof u=="object"&&!f(u)){var h=me(u,this.schema.primKey.keyPath);return h===void 0?Sn(new be.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(h).modify(d)}else return this.where(":id").equals(u).modify(d)},o.prototype.put=function(u,d){var h=this,v=this.schema.primKey,S=v.auto,E=v.keyPath,j=u;return E&&S&&(j=Io(E)(u)),this._trans("readwrite",function(C){return h.core.mutate({trans:C,type:"put",values:[j],keys:d!=null?[d]:null})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(E)try{ce(u,E,C)}catch{}return C})},o.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(h){return d.core.mutate({trans:h,type:"delete",keys:[u]}).then(function(v){return Ko(d,[u],v)}).then(function(v){return v.numFailures?fe.reject(v.failures[0]):void 0})})},o.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:tp}).then(function(h){return Ko(u,null,h)})}).then(function(d){return d.numFailures?fe.reject(d.failures[0]):void 0})},o.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(h){return d.core.getMany({keys:u,trans:h}).then(function(v){return v.map(function(S){return d.hook.reading.fire(S)})})})},o.prototype.bulkAdd=function(u,d,h){var v=this,S=Array.isArray(d)?d:void 0;h=h||(S?void 0:d);var E=h?h.allKeys:void 0;return this._trans("readwrite",function(j){var C=v.schema.primKey,O=C.auto,D=C.keyPath;if(D&&S)throw new be.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(S&&S.length!==u.length)throw new be.InvalidArgument("Arguments objects and keys must have the same length");var U=u.length,L=D&&O?u.map(Io(D)):u;return v.core.mutate({trans:j,type:"add",keys:S,values:L,wantResults:E}).then(function(Z){var k=Z.numFailures,B=Z.results,Y=Z.lastResult,$=Z.failures,J=E?B:Y;if(k===0)return J;throw new De("".concat(v.name,".bulkAdd(): ").concat(k," of ").concat(U," operations failed"),$)})})},o.prototype.bulkPut=function(u,d,h){var v=this,S=Array.isArray(d)?d:void 0;h=h||(S?void 0:d);var E=h?h.allKeys:void 0;return this._trans("readwrite",function(j){var C=v.schema.primKey,O=C.auto,D=C.keyPath;if(D&&S)throw new be.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(S&&S.length!==u.length)throw new be.InvalidArgument("Arguments objects and keys must have the same length");var U=u.length,L=D&&O?u.map(Io(D)):u;return v.core.mutate({trans:j,type:"put",keys:S,values:L,wantResults:E}).then(function(Z){var k=Z.numFailures,B=Z.results,Y=Z.lastResult,$=Z.failures,J=E?B:Y;if(k===0)return J;throw new De("".concat(v.name,".bulkPut(): ").concat(k," of ").concat(U," operations failed"),$)})})},o.prototype.bulkUpdate=function(u){var d=this,h=u.map(function(E){return E.key}),v=u.map(function(E){return E.changes}),S=[];return this._trans("readwrite",function(E){var j=d.core;return j.getMany({trans:E,keys:h,cache:"clone"}).then(function(C){var O=j.schema.primaryKey,D=O.outbound,U=O.extractKey,L=[],Z=[];u.forEach(function(B,Y){var $=B.key,J=B.changes,X=C[Y];if(X){for(var I=0,Q=Object.keys(J);I<Q.length;I++){var ue=Q[I];ce(X,ue,J[ue])}if(!D&&Pe(U(X),$)!==0)throw new be.Constraint("Cannot update primary key in bulkUpdate()");S.push(Y),L.push($),Z.push(X)}});var k=L.length;return j.mutate({trans:E,type:"put",keys:L,values:Z,updates:{keys:h,changeSpecs:v}}).then(function(B){var Y=B.numFailures,$=B.failures;if(Y===0)return k;for(var J=0,X=Object.keys($);J<X.length;J++){var I=X[J],Q=S[Number(I)];if(Q!=null){var ue=$[I];delete $[I],$[Q]=ue}}throw new De("".concat(d.name,".bulkUpdate(): ").concat(Y," of ").concat(k," operations failed"),$)})})})},o.prototype.bulkDelete=function(u){var d=this,h=u.length;return this._trans("readwrite",function(v){return d.core.mutate({trans:v,type:"delete",keys:u}).then(function(S){return Ko(d,u,S)})}).then(function(v){var S=v.numFailures,E=v.lastResult,j=v.failures;if(S===0)return E;throw new De("".concat(d.name,".bulkDelete(): ").concat(S," of ").concat(h," operations failed"),j)})},o}();function rl(o){var u={},d=function(j,C){if(C){for(var O=arguments.length,D=new Array(O-1);--O;)D[O-1]=arguments[O];return u[j].subscribe.apply(null,D),o}else if(typeof j=="string")return u[j]};d.addEventType=S;for(var h=1,v=arguments.length;h<v;++h)S(arguments[h]);return d;function S(j,C,O){if(typeof j=="object")return E(j);C||(C=P),O||(O=Ye);var D={subscribers:[],fire:O,subscribe:function(U){D.subscribers.indexOf(U)===-1&&(D.subscribers.push(U),D.fire=C(D.fire,U))},unsubscribe:function(U){D.subscribers=D.subscribers.filter(function(L){return L!==U}),D.fire=D.subscribers.reduce(C,O)}};return u[j]=d[j]=D,D}function E(j){c(j).forEach(function(C){var O=j[C];if(f(O))S(C,j[C][0],j[C][1]);else if(O==="asap")var D=S(C,Ht,function(){for(var L=arguments.length,Z=new Array(L);L--;)Z[L]=arguments[L];D.subscribers.forEach(function(k){F(function(){k.apply(null,Z)})})});else throw new be.InvalidArgument("Invalid event config")})}}function il(o,u){return M(u).from({prototype:o}),u}function Dx(o){return il(lp.prototype,function(d,h,v){this.db=o,this._tx=v,this.name=d,this.schema=h,this.hook=o._allTables[d]?o._allTables[d].hook:rl(null,{creating:[Yn,Ye],reading:[ve,Ht],updating:[Wt,Ye],deleting:[_n,Ye]})})}function Pi(o,u){return!(o.filter||o.algorithm||o.or)&&(u?o.justLimit:!o.replayFilter)}function kd(o,u){o.filter=Gr(o.filter,u)}function Bd(o,u,d){var h=o.replayFilter;o.replayFilter=h?function(){return Gr(h(),u())}:u,o.justLimit=d&&!h}function kx(o,u){o.isMatch=Gr(o.isMatch,u)}function Vo(o,u){if(o.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(o.index);if(!d)throw new be.Schema("KeyPath "+o.index+" on object store "+u.name+" is not indexed");return d}function op(o,u,d){var h=Vo(o,u.schema);return u.openCursor({trans:d,values:!o.keysOnly,reverse:o.dir==="prev",unique:!!o.unique,query:{index:h,range:o.range}})}function Go(o,u,d,h){var v=o.replayFilter?Gr(o.filter,o.replayFilter()):o.filter;if(o.or){var S={},E=function(j,C,O){if(!v||v(C,O,function(L){return C.stop(L)},function(L){return C.fail(L)})){var D=C.primaryKey,U=""+D;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(D)),g(S,U)||(S[U]=!0,u(j,C,O))}};return Promise.all([o.or._iterate(E,d),up(op(o,h,d),o.algorithm,E,!o.keysOnly&&o.valueMapper)])}else return up(op(o,h,d),Gr(o.algorithm,v),u,!o.keysOnly&&o.valueMapper)}function up(o,u,d,h){var v=h?function(E,j,C){return d(h(E),j,C)}:d,S=mn(v);return o.then(function(E){if(E)return E.start(function(){var j=function(){return E.continue()};(!u||u(E,function(C){return j=C},function(C){E.stop(C),j=Ye},function(C){E.fail(C),j=Ye}))&&S(E.value,E,function(C){return j=C}),j()})})}var Bx=function(){function o(){}return o.prototype._read=function(u,d){var h=this._ctx;return h.error?h.table._trans(null,Sn.bind(null,h.error)):h.table._trans("readonly",u).then(d)},o.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,Sn.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},o.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=Gr(d.algorithm,u)},o.prototype._iterate=function(u,d){return Go(this._ctx,u,d,this._ctx.table.core)},o.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),h=Object.create(this._ctx);return u&&m(h,u),d._ctx=h,d},o.prototype.raw=function(){return this._ctx.valueMapper=null,this},o.prototype.each=function(u){var d=this._ctx;return this._read(function(h){return Go(d,u,h,d.table.core)})},o.prototype.count=function(u){var d=this;return this._read(function(h){var v=d._ctx,S=v.table.core;if(Pi(v,!0))return S.count({trans:h,query:{index:Vo(v,S.schema),range:v.range}}).then(function(j){return Math.min(j,v.limit)});var E=0;return Go(v,function(){return++E,!1},h,S).then(function(){return E})}).then(u)},o.prototype.sortBy=function(u,d){var h=u.split(".").reverse(),v=h[0],S=h.length-1;function E(O,D){return D?E(O[h[D]],D-1):O[v]}var j=this._ctx.dir==="next"?1:-1;function C(O,D){var U=E(O,S),L=E(D,S);return Pe(U,L)*j}return this.toArray(function(O){return O.slice().sort(C)}).then(d)},o.prototype.toArray=function(u){var d=this;return this._read(function(h){var v=d._ctx;if(Pi(v,!0)&&v.limit>0){var S=v.valueMapper,E=Vo(v,v.table.core.schema);return v.table.core.query({trans:h,limit:v.limit,values:!0,direction:v.dir==="prev"?"prev":void 0,query:{index:E,range:v.range}}).then(function(C){var O=C.result;return S?O.map(S):O})}else{var j=[];return Go(v,function(C){return j.push(C)},h,v.table.core).then(function(){return j})}},u)},o.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,Pi(d)?Bd(d,function(){var h=u;return function(v,S){return h===0?!0:h===1?(--h,!1):(S(function(){v.advance(h),h=0}),!1)}}):Bd(d,function(){var h=u;return function(){return--h<0}}),this)},o.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),Bd(this._ctx,function(){var d=u;return function(h,v,S){return--d<=0&&v(S),d>=0}},!0),this},o.prototype.until=function(u,d){return kd(this._ctx,function(h,v,S){return u(h.value)?(v(S),d):!0}),this},o.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},o.prototype.last=function(u){return this.reverse().first(u)},o.prototype.filter=function(u){return kd(this._ctx,function(d){return u(d.value)}),kx(this._ctx,u),this},o.prototype.and=function(u){return this.filter(u)},o.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},o.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},o.prototype.desc=function(){return this.reverse()},o.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,v){u(v.key,v)})},o.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},o.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,v){u(v.primaryKey,v)})},o.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var h=[];return this.each(function(v,S){h.push(S.key)}).then(function(){return h}).then(u)},o.prototype.primaryKeys=function(u){var d=this._ctx;if(Pi(d,!0)&&d.limit>0)return this._read(function(v){var S=Vo(d,d.table.core.schema);return d.table.core.query({trans:v,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:S,range:d.range}})}).then(function(v){var S=v.result;return S}).then(u);d.keysOnly=!d.isMatch;var h=[];return this.each(function(v,S){h.push(S.primaryKey)}).then(function(){return h}).then(u)},o.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},o.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},o.prototype.lastKey=function(u){return this.reverse().firstKey(u)},o.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var h={};return kd(this._ctx,function(v){var S=v.primaryKey.toString(),E=g(h,S);return h[S]=!0,!E}),this},o.prototype.modify=function(u){var d=this,h=this._ctx;return this._write(function(v){var S;typeof u=="function"?S=u:S=function($){return sp($,u)};var E=h.table.core,j=E.schema.primaryKey,C=j.outbound,O=j.extractKey,D=200,U=d.db._options.modifyChunkSize;U&&(typeof U=="object"?D=U[E.name]||U["*"]||200:D=U);var L=[],Z=0,k=[],B=function($,J){var X=J.failures,I=J.numFailures;Z+=$-I;for(var Q=0,ue=c(X);Q<ue.length;Q++){var le=ue[Q];L.push(X[le])}},Y=u===cp;return d.clone().primaryKeys().then(function($){var J=Pi(h)&&h.limit===1/0&&(typeof u!="function"||Y)&&{index:h.index,range:h.range},X=function(I){var Q=Math.min(D,$.length-I),ue=$.slice(I,I+Q);return(Y?Promise.resolve([]):E.getMany({trans:v,keys:ue,cache:"immutable"})).then(function(le){var oe=[],xe=[],Le=C?[]:null,Ee=Y?ue:[];if(!Y)for(var Se=0;Se<Q;++Se){var Ne=le[Se],Oe={value:de(Ne),primKey:$[I+Se]};S.call(Oe,Oe.value,Oe)!==!1&&(Oe.value==null?Ee.push($[I+Se]):!C&&Pe(O(Ne),O(Oe.value))!==0?(Ee.push($[I+Se]),oe.push(Oe.value)):(xe.push(Oe.value),C&&Le.push($[I+Se])))}return Promise.resolve(oe.length>0&&E.mutate({trans:v,type:"add",values:oe}).then(function(ln){for(var ze in ln.failures)Ee.splice(parseInt(ze),1);B(oe.length,ln)})).then(function(){return(xe.length>0||J&&typeof u=="object")&&E.mutate({trans:v,type:"put",keys:Le,values:xe,criteria:J,changeSpec:typeof u!="function"&&u,isAdditionalChunk:I>0}).then(function(ln){return B(xe.length,ln)})}).then(function(){return(Ee.length>0||J&&Y)&&E.mutate({trans:v,type:"delete",keys:Ee,criteria:J,isAdditionalChunk:I>0}).then(function(ln){return Ko(h.table,Ee,ln)}).then(function(ln){return B(Ee.length,ln)})}).then(function(){return $.length>I+Q&&X(I+D)})})};return X(0).then(function(){if(L.length>0)throw new ne("Error modifying one or more objects",L,Z,k);return $.length})})})},o.prototype.delete=function(){var u=this._ctx,d=u.range;return Pi(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(h){var v=u.table.core.schema.primaryKey,S=d;return u.table.core.count({trans:h,query:{index:v,range:S}}).then(function(E){return u.table.core.mutate({trans:h,type:"deleteRange",range:S}).then(function(j){var C=j.failures,O=j.numFailures;if(O)throw new ne("Could not delete some values",Object.keys(C).map(function(D){return C[D]}),E-O);return E-O})})}):this.modify(cp)},o}(),cp=function(o,u){return u.value=null};function Ux(o){return il(Bx.prototype,function(d,h){this.db=o;var v=tp,S=null;if(h)try{v=h()}catch(O){S=O}var E=d._ctx,j=E.table,C=j.hook.reading.fire;this._ctx={table:j,index:E.index,isPrimKey:!E.index||j.schema.primKey.keyPath&&E.index===j.schema.primKey.name,range:v,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:S,or:E.or,valueMapper:C!==Ht?C:null}})}function Hx(o,u){return o<u?-1:o===u?0:1}function Lx(o,u){return o>u?-1:o===u?0:1}function zt(o,u,d){var h=o instanceof fp?new o.Collection(o):o;return h._ctx.error=d?new d(u):new TypeError(u),h}function Ii(o){var u=new o.Collection(o,function(){return dp("")});return u._addAlgorithm(function(){return!1}),u}function $x(o){return o==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function qx(o){return o==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function Yx(o,u,d,h,v,S){for(var E=Math.min(o.length,h.length),j=-1,C=0;C<E;++C){var O=u[C];if(O!==h[C])return v(o[C],d[C])<0?o.substr(0,C)+d[C]+d.substr(C+1):v(o[C],h[C])<0?o.substr(0,C)+h[C]+d.substr(C+1):j>=0?o.substr(0,j)+u[j]+d.substr(j+1):null;v(o[C],O)<0&&(j=C)}return E<h.length&&S==="next"?o+d.substr(o.length):E<o.length&&S==="prev"?o.substr(0,d.length):j<0?null:o.substr(0,j)+h[j]+d.substr(j+1)}function Qo(o,u,d,h){var v,S,E,j,C,O,D,U=d.length;if(!d.every(function(B){return typeof B=="string"}))return zt(o,ep);function L(B){v=$x(B),S=qx(B),E=B==="next"?Hx:Lx;var Y=d.map(function($){return{lower:S($),upper:v($)}}).sort(function($,J){return E($.lower,J.lower)});j=Y.map(function($){return $.upper}),C=Y.map(function($){return $.lower}),O=B,D=B==="next"?"":h}L("next");var Z=new o.Collection(o,function(){return Ja(j[0],C[U-1]+h)});Z._ondirectionchange=function(B){L(B)};var k=0;return Z._addAlgorithm(function(B,Y,$){var J=B.key;if(typeof J!="string")return!1;var X=S(J);if(u(X,C,k))return!0;for(var I=null,Q=k;Q<U;++Q){var ue=Yx(J,X,j[Q],C[Q],E,O);ue===null&&I===null?k=Q+1:(I===null||E(I,ue)>0)&&(I=ue)}return Y(I!==null?function(){B.continue(I+D)}:$),!1}),Z}function Ja(o,u,d,h){return{type:2,lower:o,upper:u,lowerOpen:d,upperOpen:h}}function dp(o){return{type:1,lower:o,upper:o}}var fp=function(){function o(){}return Object.defineProperty(o.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),o.prototype.between=function(u,d,h,v){h=h!==!1,v=v===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(h||v)&&!(h&&v)?Ii(this):new this.Collection(this,function(){return Ja(u,d,!h,!v)})}catch{return zt(this,_a)}},o.prototype.equals=function(u){return u==null?zt(this,_a):new this.Collection(this,function(){return dp(u)})},o.prototype.above=function(u){return u==null?zt(this,_a):new this.Collection(this,function(){return Ja(u,void 0,!0)})},o.prototype.aboveOrEqual=function(u){return u==null?zt(this,_a):new this.Collection(this,function(){return Ja(u,void 0,!1)})},o.prototype.below=function(u){return u==null?zt(this,_a):new this.Collection(this,function(){return Ja(void 0,u,!1,!0)})},o.prototype.belowOrEqual=function(u){return u==null?zt(this,_a):new this.Collection(this,function(){return Ja(void 0,u)})},o.prototype.startsWith=function(u){return typeof u!="string"?zt(this,ep):this.between(u,u+Vr,!0,!0)},o.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):Qo(this,function(d,h){return d.indexOf(h[0])===0},[u],Vr)},o.prototype.equalsIgnoreCase=function(u){return Qo(this,function(d,h){return d===h[0]},[u],"")},o.prototype.anyOfIgnoreCase=function(){var u=fn.apply(qn,arguments);return u.length===0?Ii(this):Qo(this,function(d,h){return h.indexOf(d)!==-1},u,"")},o.prototype.startsWithAnyOfIgnoreCase=function(){var u=fn.apply(qn,arguments);return u.length===0?Ii(this):Qo(this,function(d,h){return h.some(function(v){return d.indexOf(v)===0})},u,Vr)},o.prototype.anyOf=function(){var u=this,d=fn.apply(qn,arguments),h=this._cmp;try{d.sort(h)}catch{return zt(this,_a)}if(d.length===0)return Ii(this);var v=new this.Collection(this,function(){return Ja(d[0],d[d.length-1])});v._ondirectionchange=function(E){h=E==="next"?u._ascending:u._descending,d.sort(h)};var S=0;return v._addAlgorithm(function(E,j,C){for(var O=E.key;h(O,d[S])>0;)if(++S,S===d.length)return j(C),!1;return h(O,d[S])===0?!0:(j(function(){E.continue(d[S])}),!1)}),v},o.prototype.notEqual=function(u){return this.inAnyRange([[Rd,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},o.prototype.noneOf=function(){var u=fn.apply(qn,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return zt(this,_a)}var d=u.reduce(function(h,v){return h?h.concat([[h[h.length-1][1],v]]):[[Rd,v]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},o.prototype.inAnyRange=function(u,d){var h=this,v=this._cmp,S=this._ascending,E=this._descending,j=this._min,C=this._max;if(u.length===0)return Ii(this);if(!u.every(function(Q){return Q[0]!==void 0&&Q[1]!==void 0&&S(Q[0],Q[1])<=0}))return zt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",be.InvalidArgument);var O=!d||d.includeLowers!==!1,D=d&&d.includeUppers===!0;function U(Q,ue){for(var le=0,oe=Q.length;le<oe;++le){var xe=Q[le];if(v(ue[0],xe[1])<0&&v(ue[1],xe[0])>0){xe[0]=j(xe[0],ue[0]),xe[1]=C(xe[1],ue[1]);break}}return le===oe&&Q.push(ue),Q}var L=S;function Z(Q,ue){return L(Q[0],ue[0])}var k;try{k=u.reduce(U,[]),k.sort(Z)}catch{return zt(this,_a)}var B=0,Y=D?function(Q){return S(Q,k[B][1])>0}:function(Q){return S(Q,k[B][1])>=0},$=O?function(Q){return E(Q,k[B][0])>0}:function(Q){return E(Q,k[B][0])>=0};function J(Q){return!Y(Q)&&!$(Q)}var X=Y,I=new this.Collection(this,function(){return Ja(k[0][0],k[k.length-1][1],!O,!D)});return I._ondirectionchange=function(Q){Q==="next"?(X=Y,L=S):(X=$,L=E),k.sort(Z)},I._addAlgorithm(function(Q,ue,le){for(var oe=Q.key;X(oe);)if(++B,B===k.length)return ue(le),!1;return J(oe)?!0:(h._cmp(oe,k[B][1])===0||h._cmp(oe,k[B][0])===0||ue(function(){L===S?Q.continue(k[B][0]):Q.continue(k[B][1])}),!1)}),I},o.prototype.startsWithAnyOf=function(){var u=fn.apply(qn,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?Ii(this):this.inAnyRange(u.map(function(d){return[d,d+Vr]})):zt(this,"startsWithAnyOf() only works with strings")},o}();function Px(o){return il(fp.prototype,function(d,h,v){if(this.db=o,this._ctx={table:d,index:h===":id"?null:h,or:v},this._cmp=this._ascending=Pe,this._descending=function(S,E){return Pe(E,S)},this._max=function(S,E){return Pe(S,E)>0?S:E},this._min=function(S,E){return Pe(S,E)<0?S:E},this._IDBKeyRange=o._deps.IDBKeyRange,!this._IDBKeyRange)throw new be.MissingAPI})}function Jt(o){return mn(function(u){return sl(u),o(u.target.error),!1})}function sl(o){o.stopPropagation&&o.stopPropagation(),o.preventDefault&&o.preventDefault()}var Zo="storagemutated",Ud="x-storagemutated-1",er=rl(null,Zo),Ix=function(){function o(){}return o.prototype._lock=function(){return V(!we.global),++this._reculock,this._reculock===1&&!we.global&&(we.lockOwnerFor=this),this},o.prototype._unlock=function(){if(V(!we.global),--this._reculock===0)for(we.global||(we.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Kr(u[1],u[0])}catch{}}return this},o.prototype._locked=function(){return this._reculock&&we.lockOwnerFor!==this},o.prototype.create=function(u){var d=this;if(!this.mode)return this;var h=this.db.idbdb,v=this.db._state.dbOpenError;if(V(!this.idbtrans),!u&&!h)switch(v&&v.name){case"DatabaseClosedError":throw new be.DatabaseClosed(v);case"MissingAPIError":throw new be.MissingAPI(v.message,v);default:throw new be.OpenFailed(v)}if(!this.active)throw new be.TransactionInactive;return V(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):h.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=mn(function(S){sl(S),d._reject(u.error)}),u.onabort=mn(function(S){sl(S),d.active&&d._reject(new be.Abort(u.error)),d.active=!1,d.on("abort").fire(S)}),u.oncomplete=mn(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&er.storagemutated.fire(u.mutatedParts)}),this},o.prototype._promise=function(u,d,h){var v=this;if(u==="readwrite"&&this.mode!=="readwrite")return Sn(new be.ReadOnly("Transaction is readonly"));if(!this.active)return Sn(new be.TransactionInactive);if(this._locked())return new fe(function(E,j){v._blockedFuncs.push([function(){v._promise(u,d,h).then(E,j)},we])});if(h)return Xa(function(){var E=new fe(function(j,C){v._lock();var O=d(j,C,v);O&&O.then&&O.then(j,C)});return E.finally(function(){return v._unlock()}),E._lib=!0,E});var S=new fe(function(E,j){var C=d(E,j,v);C&&C.then&&C.then(E,j)});return S._lib=!0,S},o.prototype._root=function(){return this.parent?this.parent._root():this},o.prototype.waitFor=function(u){var d=this._root(),h=fe.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return h});else{d._waitingFor=h,d._waitingQueue=[];var v=d.idbtrans.objectStore(d.storeNames[0]);(function E(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(v.get(-1/0).onsuccess=E)})()}var S=d._waitingFor;return new fe(function(E,j){h.then(function(C){return d._waitingQueue.push(mn(E.bind(null,C)))},function(C){return d._waitingQueue.push(mn(j.bind(null,C)))}).finally(function(){d._waitingFor===S&&(d._waitingFor=null)})})},o.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new be.Abort))},o.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(g(d,u))return d[u];var h=this.schema[u];if(!h)throw new be.NotFound("Table "+u+" not part of transaction");var v=new this.db.Table(u,h,this);return v.core=this.db.core.table(u),d[u]=v,v},o}();function Kx(o){return il(Ix.prototype,function(d,h,v,S,E){var j=this;d!=="readonly"&&h.forEach(function(C){var O,D=(O=v[C])===null||O===void 0?void 0:O.yProps;D&&(h=h.concat(D.map(function(U){return U.updatesTable})))}),this.db=o,this.mode=d,this.storeNames=h,this.schema=v,this.chromeTransactionDurability=S,this.idbtrans=null,this.on=rl(this,"complete","error","abort"),this.parent=E||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(C,O){j._resolve=C,j._reject=O}),this._completion.then(function(){j.active=!1,j.on.complete.fire()},function(C){var O=j.active;return j.active=!1,j.on.error.fire(C),j.parent?j.parent._reject(C):O&&j.idbtrans&&j.idbtrans.abort(),Sn(C)})})}function Hd(o,u,d,h,v,S,E,j){return{name:o,keyPath:u,unique:d,multi:h,auto:v,compound:S,src:(d&&!E?"&":"")+(h?"*":"")+(v?"++":"")+hp(u),type:j}}function hp(o){return typeof o=="string"?o:o?"["+[].join.call(o,"+")+"]":""}function Ld(o,u,d){return{name:o,primKey:u,indexes:d,mappedClass:null,idxByName:ee(d,function(h){return[h.name,h]})}}function Vx(o){return o.length===1?o[0]:o}var ll=function(o){try{return o.only([[]]),ll=function(){return[[]]},[[]]}catch{return ll=function(){return Vr},Vr}};function $d(o){return o==null?function(){}:typeof o=="string"?Gx(o):function(u){return me(u,o)}}function Gx(o){var u=o.split(".");return u.length===1?function(d){return d[o]}:function(d){return me(d,o)}}function mp(o){return[].slice.call(o)}var Qx=0;function ol(o){return o==null?":id":typeof o=="string"?o:"[".concat(o.join("+"),"]")}function Zx(o,u,d){function h(L,Z){var k=mp(L.objectStoreNames),B=k.length>0?Z.objectStore(k[0]):{};return{schema:{name:L.name,tables:k.map(function(Y){return Z.objectStore(Y)}).map(function(Y){var $=Y.keyPath,J=Y.autoIncrement,X=f($),I=$==null,Q={},ue={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:I,compound:X,keyPath:$,autoIncrement:J,unique:!0,extractKey:$d($)},indexes:mp(Y.indexNames).map(function(le){return Y.index(le)}).map(function(le){var oe=le.name,xe=le.unique,Le=le.multiEntry,Ee=le.keyPath,Se=f(Ee),Ne={name:oe,compound:Se,keyPath:Ee,unique:xe,multiEntry:Le,extractKey:$d(Ee)};return Q[ol(Ee)]=Ne,Ne}),getIndexByKeyPath:function(le){return Q[ol(le)]}};return Q[":id"]=ue.primaryKey,$!=null&&(Q[ol($)]=ue.primaryKey),ue})},hasGetAll:k.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function v(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Z=L.lower,k=L.upper,B=L.lowerOpen,Y=L.upperOpen,$=Z===void 0?k===void 0?null:u.upperBound(k,!!Y):k===void 0?u.lowerBound(Z,!!B):u.bound(Z,k,!!B,!!Y);return $}function S(L){var Z=L.name;function k($){var J=$.trans,X=$.type,I=$.keys,Q=$.values,ue=$.range;return new Promise(function(le,oe){le=mn(le);var xe=J.objectStore(Z),Le=xe.keyPath==null,Ee=X==="put"||X==="add";if(!Ee&&X!=="delete"&&X!=="deleteRange")throw new Error("Invalid operation type: "+X);var Se=(I||Q||{length:1}).length;if(I&&Q&&I.length!==Q.length)throw new Error("Given keys array must have same length as given values array.");if(Se===0)return le({numFailures:0,failures:{},results:[],lastResult:void 0});var Ne,Oe=[],ln=[],ze=0,An=function(In){++ze,sl(In)};if(X==="deleteRange"){if(ue.type===4)return le({numFailures:ze,failures:ln,results:[],lastResult:void 0});ue.type===3?Oe.push(Ne=xe.clear()):Oe.push(Ne=xe.delete(v(ue)))}else{var Lt=Ee?Le?[Q,I]:[Q,null]:[I,null],st=Lt[0],Xr=Lt[1];if(Ee)for(var et=0;et<Se;++et)Oe.push(Ne=Xr&&Xr[et]!==void 0?xe[X](st[et],Xr[et]):xe[X](st[et])),Ne.onerror=An;else for(var et=0;et<Se;++et)Oe.push(Ne=xe[X](st[et])),Ne.onerror=An}var $t=function(In){var Fr=In.target.result;Oe.forEach(function(ea,lu){return ea.error!=null&&(ln[lu]=ea.error)}),le({numFailures:ze,failures:ln,results:X==="delete"?I:Oe.map(function(ea){return ea.result}),lastResult:Fr})};Ne.onerror=function(In){An(In),$t(In)},Ne.onsuccess=$t})}function B($){var J=$.trans,X=$.values,I=$.query,Q=$.reverse,ue=$.unique;return new Promise(function(le,oe){le=mn(le);var xe=I.index,Le=I.range,Ee=J.objectStore(Z),Se=xe.isPrimaryKey?Ee:Ee.index(xe.name),Ne=Q?ue?"prevunique":"prev":ue?"nextunique":"next",Oe=X||!("openKeyCursor"in Se)?Se.openCursor(v(Le),Ne):Se.openKeyCursor(v(Le),Ne);Oe.onerror=Jt(oe),Oe.onsuccess=mn(function(ln){var ze=Oe.result;if(!ze){le(null);return}ze.___id=++Qx,ze.done=!1;var An=ze.continue.bind(ze),Lt=ze.continuePrimaryKey;Lt&&(Lt=Lt.bind(ze));var st=ze.advance.bind(ze),Xr=function(){throw new Error("Cursor not started")},et=function(){throw new Error("Cursor not stopped")};ze.trans=J,ze.stop=ze.continue=ze.continuePrimaryKey=ze.advance=Xr,ze.fail=mn(oe),ze.next=function(){var $t=this,In=1;return this.start(function(){return In--?$t.continue():$t.stop()}).then(function(){return $t})},ze.start=function($t){var In=new Promise(function(ea,lu){ea=mn(ea),Oe.onerror=Jt(lu),ze.fail=lu,ze.stop=function(US){ze.stop=ze.continue=ze.continuePrimaryKey=ze.advance=et,ea(US)}}),Fr=function(){if(Oe.result)try{$t()}catch(ea){ze.fail(ea)}else ze.done=!0,ze.start=function(){throw new Error("Cursor behind last entry")},ze.stop()};return Oe.onsuccess=mn(function(ea){Oe.onsuccess=Fr,Fr()}),ze.continue=An,ze.continuePrimaryKey=Lt,ze.advance=st,Fr(),In},le(ze)},oe)})}function Y($,J){return function(X){return new Promise(function(I,Q){var ue;I=mn(I);var le=X.trans,oe=X.values,xe=X.limit,Le=X.query,Ee=(ue=X.direction)!==null&&ue!==void 0?ue:"next",Se=xe===1/0?void 0:xe,Ne=Le.index,Oe=Le.range,ln=le.objectStore(Z),ze=Ne.isPrimaryKey?ln:ln.index(Ne.name),An=v(Oe);if(xe===0)return I({result:[]});if(J){var Lt={query:An,count:Se,direction:Ee},st=oe?ze.getAll(Lt):ze.getAllKeys(Lt);st.onsuccess=function(In){return I({result:In.target.result})},st.onerror=Jt(Q)}else if($&&Ee==="next"){var st=oe?ze.getAll(An,Se):ze.getAllKeys(An,Se);st.onsuccess=function(Fr){return I({result:Fr.target.result})},st.onerror=Jt(Q)}else{var Xr=0,et=oe||!("openKeyCursor"in ze)?ze.openCursor(An,Ee):ze.openKeyCursor(An,Ee),$t=[];et.onsuccess=function(){var In=et.result;if(!In)return I({result:$t});if($t.push(oe?In.value:In.primaryKey),++Xr===xe)return I({result:$t});In.continue()},et.onerror=Jt(Q)}})}}return{name:Z,schema:L,mutate:k,getMany:function($){var J=$.trans,X=$.keys;return new Promise(function(I,Q){I=mn(I);for(var ue=J.objectStore(Z),le=X.length,oe=new Array(le),xe=0,Le=0,Ee,Se=function(ze){var An=ze.target;(oe[An._pos]=An.result)!=null,++Le===xe&&I(oe)},Ne=Jt(Q),Oe=0;Oe<le;++Oe){var ln=X[Oe];ln!=null&&(Ee=ue.get(X[Oe]),Ee._pos=Oe,Ee.onsuccess=Se,Ee.onerror=Ne,++xe)}xe===0&&I(oe)})},get:function($){var J=$.trans,X=$.key;return new Promise(function(I,Q){I=mn(I);var ue=J.objectStore(Z),le=ue.get(X);le.onsuccess=function(oe){return I(oe.target.result)},le.onerror=Jt(Q)})},query:Y(C,O),openCursor:B,count:function($){var J=$.query,X=$.trans,I=J.index,Q=J.range;return new Promise(function(ue,le){var oe=X.objectStore(Z),xe=I.isPrimaryKey?oe:oe.index(I.name),Le=v(Q),Ee=Le?xe.count(Le):xe.count();Ee.onsuccess=mn(function(Se){return ue(Se.target.result)}),Ee.onerror=Jt(le)})}}}var E=h(o,d),j=E.schema,C=E.hasGetAll,O=E.hasIdb3Features,D=j.tables.map(function(L){return S(L)}),U={};return D.forEach(function(L){return U[L.name]=L}),{stack:"dbcore",transaction:o.transaction.bind(o),table:function(L){var Z=U[L];if(!Z)throw new Error("Table '".concat(L,"' not found"));return U[L]},MIN_KEY:-1/0,MAX_KEY:ll(u),schema:j}}function Xx(o,u){return u.reduce(function(d,h){var v=h.create;return r(r({},d),v(d))},o)}function Fx(o,u,d,h){var v=d.IDBKeyRange;d.indexedDB;var S=Xx(Zx(u,v,h),o.dbcore);return{dbcore:S}}function Xo(o,u){var d=u.db,h=Fx(o._middlewares,d,o._deps,u);o.core=h.dbcore,o.tables.forEach(function(v){var S=v.name;o.core.schema.tables.some(function(E){return E.name===S})&&(v.core=o.core.table(S),o[S]instanceof o.Table&&(o[S].core=v.core))})}function Fo(o,u,d,h){d.forEach(function(v){var S=h[v];u.forEach(function(E){var j=z(E,v);(!j||"value"in j&&j.value===void 0)&&(E===o.Transaction.prototype||E instanceof o.Transaction?_(E,v,{get:function(){return this.table(v)},set:function(C){x(this,v,{value:C,writable:!0,configurable:!0,enumerable:!0})}}):E[v]=new o.Table(v,S))})})}function qd(o,u){u.forEach(function(d){for(var h in d)d[h]instanceof o.Table&&delete d[h]})}function Wx(o,u){return o._cfg.version-u._cfg.version}function Jx(o,u,d,h){var v=o._dbSchema;d.objectStoreNames.contains("$meta")&&!v.$meta&&(v.$meta=Ld("$meta",vp("")[0],[]),o._storeNames.push("$meta"));var S=o._createTransaction("readwrite",o._storeNames,v);S.create(d),S._completion.catch(h);var E=S._reject.bind(S),j=we.transless||we;Xa(function(){if(we.trans=S,we.transless=j,u===0)c(v).forEach(function(C){Pd(d,C,v[C].primKey,v[C].indexes)}),Xo(o,d),fe.follow(function(){return o.on.populate.fire(S)}).catch(E);else return Xo(o,d),nS(o,S,u).then(function(C){return tS(o,C,S,d)}).catch(E)})}function eS(o,u){pp(o._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=Jo(o,o.idbdb,u);eu(o,o._dbSchema,u);for(var h=Yd(d,o._dbSchema),v=function(O){if(O.change.length||O.recreate)return console.warn("Unable to patch indexes of table ".concat(O.name," because it has changes on the type of index or primary key.")),{value:void 0};var D=u.objectStore(O.name);O.add.forEach(function(U){Te&&console.debug("Dexie upgrade patch: Creating missing index ".concat(O.name,".").concat(U.src)),Wo(D,U)})},S=0,E=h.change;S<E.length;S++){var j=E[S],C=v(j);if(typeof C=="object")return C.value}}function nS(o,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(h){return h??d}):fe.resolve(d)}function tS(o,u,d,h){var v=[],S=o._versions,E=o._dbSchema=Jo(o,o.idbdb,h),j=S.filter(function(O){return O._cfg.version>=u});if(j.length===0)return fe.resolve();j.forEach(function(O){v.push(function(){var D=E,U=O._cfg.dbschema;eu(o,D,h),eu(o,U,h),E=o._dbSchema=U;var L=Yd(D,U);L.add.forEach(function(J){Pd(h,J[0],J[1].primKey,J[1].indexes)}),L.change.forEach(function(J){if(J.recreate)throw new be.Upgrade("Not yet support for changing primary key");var X=h.objectStore(J.name);J.add.forEach(function(I){return Wo(X,I)}),J.change.forEach(function(I){X.deleteIndex(I.name),Wo(X,I)}),J.del.forEach(function(I){return X.deleteIndex(I)})});var Z=O._cfg.contentUpgrade;if(Z&&O._cfg.version>u){Xo(o,h),d._memoizedTables={};var k=sn(U);L.del.forEach(function(J){k[J]=D[J]}),qd(o,[o.Transaction.prototype]),Fo(o,[o.Transaction.prototype],c(k),k),d.schema=k;var B=rt(Z);B&&Yi();var Y,$=fe.follow(function(){if(Y=Z(d),Y&&B){var J=Fa.bind(null,null);Y.then(J,J)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):$.then(function(){return Y})}}),v.push(function(D){var U=O._cfg.dbschema;aS(U,D),qd(o,[o.Transaction.prototype]),Fo(o,[o.Transaction.prototype],o._storeNames,o._dbSchema),d.schema=o._dbSchema}),v.push(function(D){o.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(o.idbdb.version/10)===O._cfg.version?(o.idbdb.deleteObjectStore("$meta"),delete o._dbSchema.$meta,o._storeNames=o._storeNames.filter(function(U){return U!=="$meta"})):D.objectStore("$meta").put(O._cfg.version,"version"))})});function C(){return v.length?fe.resolve(v.shift()(d.idbtrans)).then(C):fe.resolve()}return C().then(function(){pp(E,h)})}function Yd(o,u){var d={del:[],add:[],change:[]},h;for(h in o)u[h]||d.del.push(h);for(h in u){var v=o[h],S=u[h];if(!v)d.add.push([h,S]);else{var E={name:h,def:S,recreate:!1,del:[],add:[],change:[]};if(""+(v.primKey.keyPath||"")!=""+(S.primKey.keyPath||"")||v.primKey.auto!==S.primKey.auto)E.recreate=!0,d.change.push(E);else{var j=v.idxByName,C=S.idxByName,O=void 0;for(O in j)C[O]||E.del.push(O);for(O in C){var D=j[O],U=C[O];D?D.src!==U.src&&E.change.push(U):E.add.push(U)}(E.del.length>0||E.add.length>0||E.change.length>0)&&d.change.push(E)}}}return d}function Pd(o,u,d,h){var v=o.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return h.forEach(function(S){return Wo(v,S)}),v}function pp(o,u){c(o).forEach(function(d){u.db.objectStoreNames.contains(d)||(Te&&console.debug("Dexie: Creating missing table",d),Pd(u,d,o[d].primKey,o[d].indexes))})}function aS(o,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return o[d]==null&&u.db.deleteObjectStore(d)})}function Wo(o,u){o.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function Jo(o,u,d){var h={},v=A(u.objectStoreNames,0);return v.forEach(function(S){for(var E=d.objectStore(S),j=E.keyPath,C=Hd(hp(j),j||"",!0,!1,!!E.autoIncrement,j&&typeof j!="string",!0),O=[],D=0;D<E.indexNames.length;++D){var U=E.index(E.indexNames[D]);j=U.keyPath;var L=Hd(U.name,j,!!U.unique,!!U.multiEntry,!1,j&&typeof j!="string",!1);O.push(L)}h[S]=Ld(S,C,O)}),h}function rS(o,u,d){o.verno=u.version/10;var h=o._dbSchema=Jo(o,u,d);o._storeNames=A(u.objectStoreNames,0),Fo(o,[o._allTables],c(h),h)}function iS(o,u){var d=Jo(o,o.idbdb,u),h=Yd(d,o._dbSchema);return!(h.add.length||h.change.some(function(v){return v.add.length||v.change.length}))}function eu(o,u,d){for(var h=d.db.objectStoreNames,v=0;v<h.length;++v){var S=h[v],E=d.objectStore(S);o._hasGetAll="getAll"in E;for(var j=0;j<E.indexNames.length;++j){var C=E.indexNames[j],O=E.index(C).keyPath,D=typeof O=="string"?O:"["+A(O).join("+")+"]";if(u[S]){var U=u[S].idxByName[D];U&&(U.name=C,delete u[S].idxByName[D],u[S].idxByName[C]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&l.WorkerGlobalScope&&l instanceof l.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(o._hasGetAll=!1)}function vp(o){return o.split(",").map(function(u,d){var h,v=u.split(":"),S=(h=v[1])===null||h===void 0?void 0:h.trim();u=v[0].trim();var E=u.replace(/([&*]|\+\+)/g,""),j=/^\[/.test(E)?E.match(/^\[(.*)\]$/)[1].split("+"):E;return Hd(E,j||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),f(j),d===0,S)})}var sS=function(){function o(){}return o.prototype._createTableSchema=function(u,d,h){return Ld(u,d,h)},o.prototype._parseIndexSyntax=function(u){return vp(u)},o.prototype._parseStoresSpec=function(u,d){var h=this;c(u).forEach(function(v){if(u[v]!==null){var S=h._parseIndexSyntax(u[v]),E=S.shift();if(!E)throw new be.Schema("Invalid schema for table "+v+": "+u[v]);if(E.unique=!0,E.multi)throw new be.Schema("Primary key cannot be multiEntry*");S.forEach(function(C){if(C.auto)throw new be.Schema("Only primary key can be marked as autoIncrement (++)");if(!C.keyPath)throw new be.Schema("Index must have a name and cannot be an empty string")});var j=h._createTableSchema(v,E,S);d[v]=j}})},o.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?m(this._cfg.storesSource,u):u;var h=d._versions,v={},S={};return h.forEach(function(E){m(v,E._cfg.storesSource),S=E._cfg.dbschema={},E._parseStoresSpec(v,S)}),d._dbSchema=S,qd(d,[d._allTables,d,d.Transaction.prototype]),Fo(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],c(S),S),d._storeNames=c(S),this},o.prototype.upgrade=function(u){return this._cfg.contentUpgrade=se(this._cfg.contentUpgrade||Ye,u),this},o}();function lS(o){return il(sS.prototype,function(d){this.db=o,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ul=oS();function oS(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var o=new Set,u=new FinalizationRegistry(function(E){o.delete(E)}),d=function(){return Array.from(o).map(function(E){return E.deref()}).filter(function(E){return E!==void 0})},h=function(E){var j=new WeakRef(E._novip);if(o.add(j),u.register(E._novip,j,j),o.size>E._options.maxConnections){var C=o.values().next().value;o.delete(C),u.unregister(C)}},v=function(E){if(E)for(var j=o.values(),C=j.next();!C.done;){var O=C.value;if(O.deref()===E._novip){o.delete(O),u.unregister(O);return}C=j.next()}};return{toArray:d,add:h,remove:v}}else{var S=[],d=function(){return S},h=function(O){S.push(O._novip)},v=function(O){if(O){var D=S.indexOf(O._novip);D!==-1&&S.splice(D,1)}};return{toArray:d,add:h,remove:v}}}function Id(o,u){var d=o._dbNamesDB;return d||(d=o._dbNamesDB=new Oa(Po,{addons:[],indexedDB:o,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function Kd(o){return o&&typeof o.databases=="function"}function uS(o){var u=o.indexedDB,d=o.IDBKeyRange;return Kd(u)?Promise.resolve(u.databases()).then(function(h){return h.map(function(v){return v.name}).filter(function(v){return v!==Po})}):Id(u,d).toCollection().primaryKeys()}function cS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!Kd(d)&&u!==Po&&Id(d,h).put({name:u}).catch(Ye)}function dS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!Kd(d)&&u!==Po&&Id(d,h).delete(u).catch(Ye)}function Vd(o){return Xa(function(){return we.letThrough=!0,o()})}function fS(){var o=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!o||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var h=function(){return indexedDB.databases().finally(d)};u=setInterval(h,100),h()}).finally(function(){return clearInterval(u)})}var Gd;function Qd(o){return!("from"in o)}var Jn=function(o,u){if(this)m(this,arguments.length?{d:1,from:o,to:arguments.length>1?u:o}:{d:0});else{var d=new Jn;return o&&"d"in o&&m(d,o),d}};T(Jn.prototype,(Gd={add:function(o){return dl(this,o),this},addKey:function(o){return cl(this,o,o),this},addKeys:function(o){var u=this;return o.forEach(function(d){return cl(u,d,d)}),this},hasKey:function(o){var u=nu(this).next(o).value;return u&&Pe(u.from,o)<=0&&Pe(u.to,o)>=0}},Gd[Ie]=function(){return nu(this)},Gd));function cl(o,u,d){var h=Pe(u,d);if(!isNaN(h)){if(h>0)throw RangeError();if(Qd(o))return m(o,{from:u,to:d,d:1});var v=o.l,S=o.r;if(Pe(d,o.from)<0)return v?cl(v,u,d):o.l={from:u,to:d,d:1,l:null,r:null},gp(o);if(Pe(u,o.to)>0)return S?cl(S,u,d):o.r={from:u,to:d,d:1,l:null,r:null},gp(o);Pe(u,o.from)<0&&(o.from=u,o.l=null,o.d=S?S.d+1:1),Pe(d,o.to)>0&&(o.to=d,o.r=null,o.d=o.l?o.l.d+1:1);var E=!o.r;v&&!o.l&&dl(o,v),S&&E&&dl(o,S)}}function dl(o,u){function d(h,v){var S=v.from,E=v.to,j=v.l,C=v.r;cl(h,S,E),j&&d(h,j),C&&d(h,C)}Qd(u)||d(o,u)}function yp(o,u){var d=nu(u),h=d.next();if(h.done)return!1;for(var v=h.value,S=nu(o),E=S.next(v.from),j=E.value;!h.done&&!E.done;){if(Pe(j.from,v.to)<=0&&Pe(j.to,v.from)>=0)return!0;Pe(v.from,j.from)<0?v=(h=d.next(j.from)).value:j=(E=S.next(v.from)).value}return!1}function nu(o){var u=Qd(o)?null:{s:0,n:o};return{next:function(d){for(var h=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,h)for(;u.n.l&&Pe(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!h||Pe(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function gp(o){var u,d,h=(((u=o.r)===null||u===void 0?void 0:u.d)||0)-(((d=o.l)===null||d===void 0?void 0:d.d)||0),v=h>1?"r":h<-1?"l":"";if(v){var S=v==="r"?"l":"r",E=r({},o),j=o[v];o.from=j.from,o.to=j.to,o[v]=j[v],E[v]=j[S],o[S]=E,E.d=bp(E)}o.d=bp(o)}function bp(o){var u=o.r,d=o.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function tu(o,u){return c(u).forEach(function(d){o[d]?dl(o[d],u[d]):o[d]=he(u[d])}),o}function Zd(o,u){return o.all||u.all||Object.keys(o).some(function(d){return u[d]&&yp(u[d],o[d])})}var Qr={},Xd={},Fd=!1;function au(o,u){tu(Xd,o),Fd||(Fd=!0,setTimeout(function(){Fd=!1;var d=Xd;Xd={},Wd(d,!1)},0))}function Wd(o,u){u===void 0&&(u=!1);var d=new Set;if(o.all)for(var h=0,v=Object.values(Qr);h<v.length;h++){var S=v[h];xp(S,o,d,u)}else for(var E in o){var j=/^idb\:\/\/(.*)\/(.*)\//.exec(E);if(j){var C=j[1],O=j[2],S=Qr["idb://".concat(C,"/").concat(O)];S&&xp(S,o,d,u)}}d.forEach(function(D){return D()})}function xp(o,u,d,h){for(var v=[],S=0,E=Object.entries(o.queries.query);S<E.length;S++){for(var j=E[S],C=j[0],O=j[1],D=[],U=0,L=O;U<L.length;U++){var Z=L[U];Zd(u,Z.obsSet)?Z.subscribers.forEach(function($){return d.add($)}):h&&D.push(Z)}h&&v.push([C,D])}if(h)for(var k=0,B=v;k<B.length;k++){var Y=B[k],C=Y[0],D=Y[1];o.queries.query[C]=D}}function hS(o){var u=o._state,d=o._deps.indexedDB;if(u.isBeingOpened||o.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Sn(u.dbOpenError):o});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var h=u.openCanceller,v=Math.round(o.verno*10),S=!1;function E(){if(u.openCanceller!==h)throw new be.DatabaseClosed("db.open() was cancelled")}var j=u.dbReadyResolve,C=null,O=!1,D=function(){return new fe(function(L,Z){if(E(),!d)throw new be.MissingAPI;var k=o.name,B=u.autoSchema||!v?d.open(k):d.open(k,v);if(!B)throw new be.MissingAPI;B.onerror=Jt(Z),B.onblocked=mn(o._fireOnBlocked),B.onupgradeneeded=mn(function(Y){if(C=B.transaction,u.autoSchema&&!o._options.allowEmptyDB){B.onerror=sl,C.abort(),B.result.close();var $=d.deleteDatabase(k);$.onsuccess=$.onerror=mn(function(){Z(new be.NoSuchDatabase("Database ".concat(k," doesnt exist")))})}else{C.onerror=Jt(Z);var J=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;O=J<1,o.idbdb=B.result,S&&eS(o,C),Jx(o,J/10,C,Z)}},Z),B.onsuccess=mn(function(){C=null;var Y=o.idbdb=B.result,$=A(Y.objectStoreNames);if($.length>0)try{var J=Y.transaction(Vx($),"readonly");if(u.autoSchema)rS(o,Y,J);else if(eu(o,o._dbSchema,J),!iS(o,J)&&!S)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),v=Y.version+1,S=!0,L(D());Xo(o,J)}catch{}ul.add(o),Y.onversionchange=mn(function(X){u.vcFired=!0,o.on("versionchange").fire(X)}),Y.onclose=mn(function(){o.close({disableAutoOpen:!1})}),O&&cS(o._deps,k),L()},Z)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),D();break;case"VersionError":if(v>0)return v=0,D();break}return fe.reject(L)})},U=typeof navigator<"u"&&!!d&&d===l.indexedDB;return fe.race([h,(U?fS():fe.resolve()).then(D)]).then(function(){return E(),u.onReadyBeingFired=[],fe.resolve(Vd(function(){return o.on.ready.fire(o.vip)})).then(function L(){if(u.onReadyBeingFired.length>0){var Z=u.onReadyBeingFired.reduce(se,Ye);return u.onReadyBeingFired=[],fe.resolve(Vd(function(){return Z(o.vip)})).then(L)}})}).finally(function(){u.openCanceller===h&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(L){u.dbOpenError=L;try{C&&C.abort()}catch{}return h===u.openCanceller&&o._close(),Sn(L)}).finally(function(){u.openComplete=!0,j()}).then(function(){if(O){var L={};o.tables.forEach(function(Z){Z.schema.indexes.forEach(function(k){k.name&&(L["idb://".concat(o.name,"/").concat(Z.name,"/").concat(k.name)]=new Jn(-1/0,[[[]]]))}),L["idb://".concat(o.name,"/").concat(Z.name,"/")]=L["idb://".concat(o.name,"/").concat(Z.name,"/:dels")]=new Jn(-1/0,[[[]]])}),er(Zo).fire(L),Wd(L,!0)}return o})}function Jd(o){var u=function(E){return o.next(E)},d=function(E){return o.throw(E)},h=S(u),v=S(d);function S(E){return function(j){var C=E(j),O=C.value;return C.done?O:!O||typeof O.then!="function"?f(O)?Promise.all(O).then(h,v):h(O):O.then(h,v)}}return S(u)()}function mS(o,u,d){var h=arguments.length;if(h<2)throw new be.InvalidArgument("Too few arguments");for(var v=new Array(h-1);--h;)v[h-1]=arguments[h];d=v.pop();var S=en(v);return[o,S,d]}function Sp(o,u,d,h,v){return fe.resolve().then(function(){var S=we.transless||we,E=o._createTransaction(u,d,o._dbSchema,h);E.explicit=!0;var j={trans:E,transless:S};if(h)E.idbtrans=h.idbtrans;else try{E.create(),E.idbtrans._explicit=!0,o._state.PR1398_maxLoop=3}catch(U){return U.name===hn.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return Sp(o,u,d,null,v)})):Sn(U)}var C=rt(v);C&&Yi();var O,D=fe.follow(function(){if(O=v.call(E,E),O)if(C){var U=Fa.bind(null,null);O.then(U,U)}else typeof O.next=="function"&&typeof O.throw=="function"&&(O=Jd(O))},j);return(O&&typeof O.then=="function"?fe.resolve(O).then(function(U){return E.active?U:Sn(new be.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):D.then(function(){return O})).then(function(U){return h&&E._resolve(),E._completion.then(function(){return U})}).catch(function(U){return E._reject(U),Sn(U)})})}function ru(o,u,d){for(var h=f(o)?o.slice():[o],v=0;v<d;++v)h.push(u);return h}function pS(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema,v=Object.create(null),S=[];function E(B,Y,$){var J=ol(B),X=v[J]=v[J]||[],I=B==null?0:typeof B=="string"?1:B.length,Q=Y>0,ue=r(r({},$),{name:Q?"".concat(J,"(virtual-from:").concat($.name,")"):$.name,lowLevelIndex:$,isVirtual:Q,keyTail:Y,keyLength:I,extractKey:$d(B),unique:!Q&&$.unique});if(X.push(ue),ue.isPrimaryKey||S.push(ue),I>1){var le=I===2?B[0]:B.slice(0,I-1);E(le,Y+1,$)}return X.sort(function(oe,xe){return oe.keyTail-xe.keyTail}),ue}var j=E(h.primaryKey.keyPath,0,h.primaryKey);v[":id"]=[j];for(var C=0,O=h.indexes;C<O.length;C++){var D=O[C];E(D.keyPath,0,D)}function U(B){var Y=v[ol(B)];return Y&&Y[0]}function L(B,Y){return{type:B.type===1?2:B.type,lower:ru(B.lower,B.lowerOpen?o.MAX_KEY:o.MIN_KEY,Y),lowerOpen:!0,upper:ru(B.upper,B.upperOpen?o.MIN_KEY:o.MAX_KEY,Y),upperOpen:!0}}function Z(B){var Y=B.query.index;return Y.isVirtual?r(r({},B),{query:{index:Y.lowLevelIndex,range:L(B.query.range,Y.keyTail)}}):B}var k=r(r({},d),{schema:r(r({},h),{primaryKey:j,indexes:S,getIndexByKeyPath:U}),count:function(B){return d.count(Z(B))},query:function(B){return d.query(Z(B))},openCursor:function(B){var Y=B.query.index,$=Y.keyTail,J=Y.isVirtual,X=Y.keyLength;if(!J)return d.openCursor(B);function I(Q){function ue(oe){oe!=null?Q.continue(ru(oe,B.reverse?o.MAX_KEY:o.MIN_KEY,$)):B.unique?Q.continue(Q.key.slice(0,X).concat(B.reverse?o.MIN_KEY:o.MAX_KEY,$)):Q.continue()}var le=Object.create(Q,{continue:{value:ue},continuePrimaryKey:{value:function(oe,xe){Q.continuePrimaryKey(ru(oe,o.MAX_KEY,$),xe)}},primaryKey:{get:function(){return Q.primaryKey}},key:{get:function(){var oe=Q.key;return X===1?oe[0]:oe.slice(0,X)}},value:{get:function(){return Q.value}}});return le}return d.openCursor(Z(B)).then(function(Q){return Q&&I(Q)})}});return k}})}var vS={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:pS};function ef(o,u,d,h){return d=d||{},h=h||"",c(o).forEach(function(v){if(!g(u,v))d[h+v]=void 0;else{var S=o[v],E=u[v];if(typeof S=="object"&&typeof E=="object"&&S&&E){var j=ge(S),C=ge(E);j!==C?d[h+v]=u[v]:j==="Object"?ef(S,E,d,h+v+"."):S!==E&&(d[h+v]=u[v])}else S!==E&&(d[h+v]=u[v])}}),c(u).forEach(function(v){g(o,v)||(d[h+v]=u[v])}),d}function nf(o,u){return u.type==="delete"?u.keys:u.keys||u.values.map(o.extractKey)}var yS={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema.primaryKey,v=r(r({},d),{mutate:function(S){var E=we.trans,j=E.table(u).hook,C=j.deleting,O=j.creating,D=j.updating;switch(S.type){case"add":if(O.fire===Ye)break;return E._promise("readwrite",function(){return U(S)},!0);case"put":if(O.fire===Ye&&D.fire===Ye)break;return E._promise("readwrite",function(){return U(S)},!0);case"delete":if(C.fire===Ye)break;return E._promise("readwrite",function(){return U(S)},!0);case"deleteRange":if(C.fire===Ye)break;return E._promise("readwrite",function(){return L(S)},!0)}return d.mutate(S);function U(k){var B=we.trans,Y=k.keys||nf(h,k);if(!Y)throw new Error("Keys missing");return k=k.type==="add"||k.type==="put"?r(r({},k),{keys:Y}):r({},k),k.type!=="delete"&&(k.values=i([],k.values)),k.keys&&(k.keys=i([],k.keys)),gS(d,k,Y).then(function($){var J=Y.map(function(X,I){var Q=$[I],ue={onerror:null,onsuccess:null};if(k.type==="delete")C.fire.call(ue,X,Q,B);else if(k.type==="add"||Q===void 0){var le=O.fire.call(ue,X,k.values[I],B);X==null&&le!=null&&(X=le,k.keys[I]=X,h.outbound||ce(k.values[I],h.keyPath,X))}else{var oe=ef(Q,k.values[I]),xe=D.fire.call(ue,oe,X,Q,B);if(xe){var Le=k.values[I];Object.keys(xe).forEach(function(Ee){g(Le,Ee)?Le[Ee]=xe[Ee]:ce(Le,Ee,xe[Ee])})}}return ue});return d.mutate(k).then(function(X){for(var I=X.failures,Q=X.results,ue=X.numFailures,le=X.lastResult,oe=0;oe<Y.length;++oe){var xe=Q?Q[oe]:Y[oe],Le=J[oe];xe==null?Le.onerror&&Le.onerror(I[oe]):Le.onsuccess&&Le.onsuccess(k.type==="put"&&$[oe]?k.values[oe]:xe)}return{failures:I,results:Q,numFailures:ue,lastResult:le}}).catch(function(X){return J.forEach(function(I){return I.onerror&&I.onerror(X)}),Promise.reject(X)})})}function L(k){return Z(k.trans,k.range,1e4)}function Z(k,B,Y){return d.query({trans:k,values:!1,query:{index:h,range:B},limit:Y}).then(function($){var J=$.result;return U({type:"delete",keys:J,trans:k}).then(function(X){return X.numFailures>0?Promise.reject(X.failures[0]):J.length<Y?{failures:[],numFailures:0,lastResult:void 0}:Z(k,r(r({},B),{lower:J[J.length-1],lowerOpen:!0}),Y)})})}}});return v}})}};function gS(o,u,d){return u.type==="add"?Promise.resolve([]):o.getMany({trans:u.trans,keys:d,cache:"immutable"})}function wp(o,u,d){try{if(!u||u.keys.length<o.length)return null;for(var h=[],v=0,S=0;v<u.keys.length&&S<o.length;++v)Pe(u.keys[v],o[S])===0&&(h.push(d?de(u.values[v]):u.values[v]),++S);return h.length===o.length?h:null}catch{return null}}var bS={stack:"dbcore",level:-1,create:function(o){return{table:function(u){var d=o.table(u);return r(r({},d),{getMany:function(h){if(!h.cache)return d.getMany(h);var v=wp(h.keys,h.trans._cache,h.cache==="clone");return v?fe.resolve(v):d.getMany(h).then(function(S){return h.trans._cache={keys:h.keys,values:h.cache==="clone"?de(S):S},S})},mutate:function(h){return h.type!=="add"&&(h.trans._cache=null),d.mutate(h)}})}}}};function Tp(o,u){return o.trans.mode==="readonly"&&!!o.subscr&&!o.trans.explicit&&o.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Ep(o,u){switch(o){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var xS={stack:"dbcore",level:0,name:"Observability",create:function(o){var u=o.schema.name,d=new Jn(o.MIN_KEY,o.MAX_KEY);return r(r({},o),{transaction:function(h,v,S){if(we.subscr&&v!=="readonly")throw new be.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(we.querier));return o.transaction(h,v,S)},table:function(h){var v=o.table(h),S=v.schema,E=S.primaryKey,j=S.indexes,C=E.extractKey,O=E.outbound,D=E.autoIncrement&&j.filter(function(k){return k.compound&&k.keyPath.includes(E.keyPath)}),U=r(r({},v),{mutate:function(k){var B,Y,$=k.trans,J=k.mutatedParts||(k.mutatedParts={}),X=function(Ne){var Oe="idb://".concat(u,"/").concat(h,"/").concat(Ne);return J[Oe]||(J[Oe]=new Jn)},I=X(""),Q=X(":dels"),ue=k.type,le=k.type==="deleteRange"?[k.range]:k.type==="delete"?[k.keys]:k.values.length<50?[nf(E,k).filter(function(Ne){return Ne!=null}),k.values]:[],oe=le[0],xe=le[1],Le=k.trans._cache;if(f(oe)){I.addKeys(oe);var Ee=ue==="delete"||oe.length===xe.length?wp(oe,Le):null;Ee||Q.addKeys(oe),(Ee||xe)&&SS(X,S,Ee,xe)}else if(oe){var Se={from:(B=oe.lower)!==null&&B!==void 0?B:o.MIN_KEY,to:(Y=oe.upper)!==null&&Y!==void 0?Y:o.MAX_KEY};Q.add(Se),I.add(Se)}else I.add(d),Q.add(d),S.indexes.forEach(function(Ne){return X(Ne.name).add(d)});return v.mutate(k).then(function(Ne){return oe&&(k.type==="add"||k.type==="put")&&(I.addKeys(Ne.results),D&&D.forEach(function(Oe){for(var ln=k.values.map(function(st){return Oe.extractKey(st)}),ze=Oe.keyPath.findIndex(function(st){return st===E.keyPath}),An=0,Lt=Ne.results.length;An<Lt;++An)ln[An][ze]=Ne.results[An];X(Oe.name).addKeys(ln)})),$.mutatedParts=tu($.mutatedParts||{},J),Ne})}}),L=function(k){var B,Y,$=k.query,J=$.index,X=$.range;return[J,new Jn((B=X.lower)!==null&&B!==void 0?B:o.MIN_KEY,(Y=X.upper)!==null&&Y!==void 0?Y:o.MAX_KEY)]},Z={get:function(k){return[E,new Jn(k.key)]},getMany:function(k){return[E,new Jn().addKeys(k.keys)]},count:L,query:L,openCursor:L};return c(Z).forEach(function(k){U[k]=function(B){var Y=we.subscr,$=!!Y,J=Tp(we,v)&&Ep(k,B),X=J?B.obsSet={}:Y;if($){var I=function(Ee){var Se="idb://".concat(u,"/").concat(h,"/").concat(Ee);return X[Se]||(X[Se]=new Jn)},Q=I(""),ue=I(":dels"),le=Z[k](B),oe=le[0],xe=le[1];if(k==="query"&&oe.isPrimaryKey&&!B.values?ue.add(xe):I(oe.name||"").add(xe),!oe.isPrimaryKey)if(k==="count")ue.add(d);else{var Le=k==="query"&&O&&B.values&&v.query(r(r({},B),{values:!1}));return v[k].apply(this,arguments).then(function(Ee){if(k==="query"){if(O&&B.values)return Le.then(function(ln){var ze=ln.result;return Q.addKeys(ze),Ee});var Se=B.values?Ee.result.map(C):Ee.result;B.values?Q.addKeys(Se):ue.addKeys(Se)}else if(k==="openCursor"){var Ne=Ee,Oe=B.values;return Ne&&Object.create(Ne,{key:{get:function(){return ue.addKey(Ne.primaryKey),Ne.key}},primaryKey:{get:function(){var ln=Ne.primaryKey;return ue.addKey(ln),ln}},value:{get:function(){return Oe&&Q.addKey(Ne.primaryKey),Ne.value}}})}return Ee})}}return v[k].apply(this,arguments)}}),U}})}};function SS(o,u,d,h){function v(S){var E=o(S.name||"");function j(O){return O!=null?S.extractKey(O):null}var C=function(O){return S.multiEntry&&f(O)?O.forEach(function(D){return E.addKey(D)}):E.addKey(O)};(d||h).forEach(function(O,D){var U=d&&j(d[D]),L=h&&j(h[D]);Pe(U,L)!==0&&(U!=null&&C(U),L!=null&&C(L))})}u.indexes.forEach(v)}function zp(o,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var h=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===h)return null;var v=r({},u);return f(v.keys)&&(v.keys=v.keys.filter(function(S,E){return!(E in d.failures)})),"values"in v&&f(v.values)&&(v.values=v.values.filter(function(S,E){return!(E in d.failures)})),v}function wS(o,u){return u.lower===void 0?!0:u.lowerOpen?Pe(o,u.lower)>0:Pe(o,u.lower)>=0}function TS(o,u){return u.upper===void 0?!0:u.upperOpen?Pe(o,u.upper)<0:Pe(o,u.upper)<=0}function tf(o,u){return wS(o,u)&&TS(o,u)}function jp(o,u,d,h,v,S){if(!d||d.length===0)return o;var E=u.query.index,j=E.multiEntry,C=u.query.range,O=h.schema.primaryKey,D=O.extractKey,U=E.extractKey,L=(E.lowLevelIndex||E).extractKey,Z=d.reduce(function(B,Y){var $=B,J=[];if(Y.type==="add"||Y.type==="put")for(var X=new Jn,I=Y.values.length-1;I>=0;--I){var Q=Y.values[I],ue=D(Q);if(!X.hasKey(ue)){var le=U(Q);(j&&f(le)?le.some(function(Se){return tf(Se,C)}):tf(le,C))&&(X.addKey(ue),J.push(Q))}}switch(Y.type){case"add":{var oe=new Jn().addKeys(u.values?B.map(function(Se){return D(Se)}):B);$=B.concat(u.values?J.filter(function(Se){var Ne=D(Se);return oe.hasKey(Ne)?!1:(oe.addKey(Ne),!0)}):J.map(function(Se){return D(Se)}).filter(function(Se){return oe.hasKey(Se)?!1:(oe.addKey(Se),!0)}));break}case"put":{var xe=new Jn().addKeys(Y.values.map(function(Se){return D(Se)}));$=B.filter(function(Se){return!xe.hasKey(u.values?D(Se):Se)}).concat(u.values?J:J.map(function(Se){return D(Se)}));break}case"delete":var Le=new Jn().addKeys(Y.keys);$=B.filter(function(Se){return!Le.hasKey(u.values?D(Se):Se)});break;case"deleteRange":var Ee=Y.range;$=B.filter(function(Se){return!tf(D(Se),Ee)});break}return $},o);if(Z===o)return o;var k=function(B,Y){return Pe(L(B),L(Y))||Pe(D(B),D(Y))};return Z.sort(u.direction==="prev"||u.direction==="prevunique"?function(B,Y){return k(Y,B)}:k),u.limit&&u.limit<1/0&&(Z.length>u.limit?Z.length=u.limit:o.length===u.limit&&Z.length<u.limit&&(v.dirty=!0)),S?Object.freeze(Z):Z}function Cp(o,u){return Pe(o.lower,u.lower)===0&&Pe(o.upper,u.upper)===0&&!!o.lowerOpen==!!u.lowerOpen&&!!o.upperOpen==!!u.upperOpen}function ES(o,u,d,h){if(o===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var v=Pe(o,u);if(v===0){if(d&&h)return 0;if(d)return 1;if(h)return-1}return v}function zS(o,u,d,h){if(o===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var v=Pe(o,u);if(v===0){if(d&&h)return 0;if(d)return-1;if(h)return 1}return v}function jS(o,u){return ES(o.lower,u.lower,o.lowerOpen,u.lowerOpen)<=0&&zS(o.upper,u.upper,o.upperOpen,u.upperOpen)>=0}function CS(o,u,d,h){var v,S=Qr["idb://".concat(o,"/").concat(u)];if(!S)return[];var E=S.queries[d];if(!E)return[null,!1,S,null];var j=h.query?h.query.index.name:null,C=E[j||""];if(!C)return[null,!1,S,null];switch(d){case"query":var O=(v=h.direction)!==null&&v!==void 0?v:"next",D=C.find(function(Z){var k;return Z.req.limit===h.limit&&Z.req.values===h.values&&((k=Z.req.direction)!==null&&k!==void 0?k:"next")===O&&Cp(Z.req.query.range,h.query.range)});if(D)return[D,!0,S,C];var U=C.find(function(Z){var k,B="limit"in Z.req?Z.req.limit:1/0;return B>=h.limit&&((k=Z.req.direction)!==null&&k!==void 0?k:"next")===O&&(h.values?Z.req.values:!0)&&jS(Z.req.query.range,h.query.range)});return[U,!1,S,C];case"count":var L=C.find(function(Z){return Cp(Z.req.query.range,h.query.range)});return[L,!!L,S,C]}}function NS(o,u,d,h){o.subscribers.add(d),h.addEventListener("abort",function(){o.subscribers.delete(d),o.subscribers.size===0&&_S(o,u)})}function _S(o,u){setTimeout(function(){o.subscribers.size===0&&nn(u,o)},3e3)}var OS={stack:"dbcore",level:0,name:"Cache",create:function(o){var u=o.schema.name,d=r(r({},o),{transaction:function(h,v,S){var E=o.transaction(h,v,S);if(v==="readwrite"){var j=new AbortController,C=j.signal,O=function(D){return function(){if(j.abort(),v==="readwrite"){for(var U=new Set,L=0,Z=h;L<Z.length;L++){var k=Z[L],B=Qr["idb://".concat(u,"/").concat(k)];if(B){var Y=o.table(k),$=B.optimisticOps.filter(function(Oe){return Oe.trans===E});if(E._explicit&&D&&E.mutatedParts)for(var J=0,X=Object.values(B.queries.query);J<X.length;J++)for(var I=X[J],Q=0,ue=I.slice();Q<ue.length;Q++){var le=ue[Q];Zd(le.obsSet,E.mutatedParts)&&(nn(I,le),le.subscribers.forEach(function(Oe){return U.add(Oe)}))}else if($.length>0){B.optimisticOps=B.optimisticOps.filter(function(Oe){return Oe.trans!==E});for(var oe=0,xe=Object.values(B.queries.query);oe<xe.length;oe++)for(var I=xe[oe],Le=0,Ee=I.slice();Le<Ee.length;Le++){var le=Ee[Le];if(le.res!=null&&E.mutatedParts)if(D&&!le.dirty){var Se=Object.isFrozen(le.res),Ne=jp(le.res,le.req,$,Y,le,Se);le.dirty?(nn(I,le),le.subscribers.forEach(function(ze){return U.add(ze)})):Ne!==le.res&&(le.res=Ne,le.promise=fe.resolve({result:Ne}))}else le.dirty&&nn(I,le),le.subscribers.forEach(function(ze){return U.add(ze)})}}}}U.forEach(function(Oe){return Oe()})}}};E.addEventListener("abort",O(!1),{signal:C}),E.addEventListener("error",O(!1),{signal:C}),E.addEventListener("complete",O(!0),{signal:C})}return E},table:function(h){var v=o.table(h),S=v.schema.primaryKey,E=r(r({},v),{mutate:function(j){var C=we.trans;if(S.outbound||C.db._options.cache==="disabled"||C.explicit||C.idbtrans.mode!=="readwrite")return v.mutate(j);var O=Qr["idb://".concat(u,"/").concat(h)];if(!O)return v.mutate(j);var D=v.mutate(j);return(j.type==="add"||j.type==="put")&&(j.values.length>=50||nf(S,j).some(function(U){return U==null}))?D.then(function(U){var L=r(r({},j),{values:j.values.map(function(k,B){var Y;if(U.failures[B])return k;var $=!((Y=S.keyPath)===null||Y===void 0)&&Y.includes(".")?de(k):r({},k);return ce($,S.keyPath,U.results[B]),$})}),Z=zp(O,L,U);O.optimisticOps.push(Z),queueMicrotask(function(){return j.mutatedParts&&au(j.mutatedParts)})}):(O.optimisticOps.push(j),j.mutatedParts&&au(j.mutatedParts),D.then(function(U){if(U.numFailures>0){nn(O.optimisticOps,j);var L=zp(O,j,U);L&&O.optimisticOps.push(L),j.mutatedParts&&au(j.mutatedParts)}}),D.catch(function(){nn(O.optimisticOps,j),j.mutatedParts&&au(j.mutatedParts)})),D},query:function(j){var C;if(!Tp(we,v)||!Ep("query",j))return v.query(j);var O=((C=we.trans)===null||C===void 0?void 0:C.db._options.cache)==="immutable",D=we,U=D.requery,L=D.signal,Z=CS(u,h,"query",j),k=Z[0],B=Z[1],Y=Z[2],$=Z[3];if(k&&B)k.obsSet=j.obsSet;else{var J=v.query(j).then(function(X){var I=X.result;if(k&&(k.res=I),O){for(var Q=0,ue=I.length;Q<ue;++Q)Object.freeze(I[Q]);Object.freeze(I)}return X}).catch(function(X){return $&&k&&nn($,k),Promise.reject(X)});k={obsSet:j.obsSet,promise:J,subscribers:new Set,type:"query",req:j,dirty:!1},$?$.push(k):($=[k],Y||(Y=Qr["idb://".concat(u,"/").concat(h)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[j.query.index.name||""]=$)}return NS(k,$,U,L),k.promise.then(function(X){var I=jp(X.result,j,Y==null?void 0:Y.optimisticOps,v,k,O);return{result:O?I:de(I)}})}});return E}});return d}};function iu(o,u){return new Proxy(o,{get:function(d,h,v){return h==="db"?u:Reflect.get(d,h,v)}})}var Oa=function(){function o(u,d){var h=this;this._middlewares={},this.verno=0;var v=o.dependencies;this._options=d=r({addons:o.addons,autoOpen:!0,indexedDB:v.indexedDB,IDBKeyRange:v.IDBKeyRange,cache:"cloned",maxConnections:np},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var S=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var E={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Ye,dbReadyPromise:null,cancelOpen:Ye,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};E.dbReadyPromise=new fe(function(C){E.dbReadyResolve=C}),E.openCanceller=new fe(function(C,O){E.cancelOpen=O}),this._state=E,this.name=u,this.on=rl(this,"populate","blocked","versionchange","close",{ready:[se,Ye]}),this.once=function(C,O){var D=function(){for(var U=[],L=0;L<arguments.length;L++)U[L]=arguments[L];h.on(C).unsubscribe(D),O.apply(h,U)};return h.on(C,D)},this.on.ready.subscribe=q(this.on.ready.subscribe,function(C){return function(O,D){o.vip(function(){var U=h._state;if(U.openComplete)U.dbOpenError||fe.resolve().then(O),D&&C(O);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(O),D&&C(O);else{C(O);var L=h;D||C(function Z(){L.on.ready.unsubscribe(O),L.on.ready.unsubscribe(Z)})}})}}),this.Collection=Ux(this),this.Table=Dx(this),this.Transaction=Kx(this),this.Version=lS(this),this.WhereClause=Px(this),this.on("versionchange",function(C){C.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(h.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(h.name,"'. Closing db now to resume the delete request.")),h.close({disableAutoOpen:!1})}),this.on("blocked",function(C){!C.newVersion||C.newVersion<C.oldVersion?console.warn("Dexie.delete('".concat(h.name,"') was blocked")):console.warn("Upgrade '".concat(h.name,"' blocked by other connection holding version ").concat(C.oldVersion/10))}),this._maxKey=ll(d.IDBKeyRange),this._createTransaction=function(C,O,D,U){return new h.Transaction(C,O,D,h._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(C){h.on("blocked").fire(C),ul.toArray().filter(function(O){return O.name===h.name&&O!==h&&!O._state.vcFired}).map(function(O){return O.on("versionchange").fire(C)})},this.use(bS),this.use(OS),this.use(xS),this.use(vS),this.use(yS);var j=new Proxy(this,{get:function(C,O,D){if(O==="_vip")return!0;if(O==="table")return function(L){return iu(h.table(L),j)};var U=Reflect.get(C,O,D);return U instanceof lp?iu(U,j):O==="tables"?U.map(function(L){return iu(L,j)}):O==="_createTransaction"?function(){var L=U.apply(this,arguments);return iu(L,j)}:U}});this.vip=j,S.forEach(function(C){return C(h)})}return o.prototype.version=function(u){if(isNaN(u)||u<.1)throw new be.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new be.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,h=d.filter(function(v){return v._cfg.version===u})[0];return h||(h=new this.Version(u),d.push(h),d.sort(Wx),h.stores({}),this._state.autoSchema=!1,h)},o.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||we.letThrough||this._vip)?u():new fe(function(h,v){if(d._state.openComplete)return v(new be.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){v(new be.DatabaseClosed);return}d.open().catch(Ye)}d._state.dbReadyPromise.then(h,v)}).then(u)},o.prototype.use=function(u){var d=u.stack,h=u.create,v=u.level,S=u.name;S&&this.unuse({stack:d,name:S});var E=this._middlewares[d]||(this._middlewares[d]=[]);return E.push({stack:d,create:h,level:v??10,name:S}),E.sort(function(j,C){return j.level-C.level}),this},o.prototype.unuse=function(u){var d=u.stack,h=u.name,v=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(S){return v?S.create!==v:h?S.name!==h:!1})),this},o.prototype.open=function(){var u=this;return Kr(Na,function(){return hS(u)})},o.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(ul.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new fe(function(d){u.dbReadyResolve=d}),u.openCanceller=new fe(function(d,h){u.cancelOpen=h}))},o.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,h=d.disableAutoOpen,v=this._state;h?(v.isBeingOpened&&v.cancelOpen(new be.DatabaseClosed),this._close(),v.autoOpen=!1,v.dbOpenError=new be.DatabaseClosed):(this._close(),v.autoOpen=this._options.autoOpen||v.isBeingOpened,v.openComplete=!1,v.dbOpenError=null)},o.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var h=arguments.length>0&&typeof arguments[0]!="object",v=this._state;return new fe(function(S,E){var j=function(){d.close(u);var C=d._deps.indexedDB.deleteDatabase(d.name);C.onsuccess=mn(function(){dS(d._deps,d.name),S()}),C.onerror=Jt(E),C.onblocked=d._fireOnBlocked};if(h)throw new be.InvalidArgument("Invalid closeOptions argument to db.delete()");v.isBeingOpened?v.dbReadyPromise.then(j):j()})},o.prototype.backendDB=function(){return this.idbdb},o.prototype.isOpen=function(){return this.idbdb!==null},o.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},o.prototype.hasFailed=function(){return this._state.dbOpenError!==null},o.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(o.prototype,"tables",{get:function(){var u=this;return c(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),o.prototype.transaction=function(){var u=mS.apply(this,arguments);return this._transaction.apply(this,u)},o.prototype._transaction=function(u,d,h){var v=this,S=we.trans;(!S||S.db!==this||u.indexOf("!")!==-1)&&(S=null);var E=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var j,C;try{if(C=d.map(function(D){var U=D instanceof v.Table?D.name:D;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),u=="r"||u===Md)j=Md;else if(u=="rw"||u==Dd)j=Dd;else throw new be.InvalidArgument("Invalid transaction mode: "+u);if(S){if(S.mode===Md&&j===Dd)if(E)S=null;else throw new be.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");S&&C.forEach(function(D){if(S&&S.storeNames.indexOf(D)===-1)if(E)S=null;else throw new be.SubTransaction("Table "+D+" not included in parent transaction.")}),E&&S&&!S.active&&(S=null)}}catch(D){return S?S._promise(null,function(U,L){L(D)}):Sn(D)}var O=Sp.bind(null,this,j,C,S,h);return S?S._promise(j,O,"lock"):we.trans?Kr(we.transless,function(){return v._whenReady(O)}):this._whenReady(O)},o.prototype.table=function(u){if(!g(this._allTables,u))throw new be.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},o}(),AS=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",RS=function(){function o(u){this._subscribe=u}return o.prototype.subscribe=function(u,d,h){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:h}:u)},o.prototype[AS]=function(){return this},o}(),su;try{su={indexedDB:l.indexedDB||l.mozIndexedDB||l.webkitIndexedDB||l.msIndexedDB,IDBKeyRange:l.IDBKeyRange||l.webkitIDBKeyRange}}catch{su={indexedDB:null,IDBKeyRange:null}}function Np(o){var u=!1,d,h=new RS(function(v){var S=rt(o);function E($){var J=$i();try{S&&Yi();var X=Xa(o,$);return S&&(X=X.finally(Fa)),X}finally{J&&qi()}}var j=!1,C,O={},D={},U={get closed(){return j},unsubscribe:function(){j||(j=!0,C&&C.abort(),L&&er.storagemutated.unsubscribe(B))}};v.start&&v.start(U);var L=!1,Z=function(){return Od(Y)};function k(){return Zd(D,O)}var B=function($){tu(O,$),k()&&Z()},Y=function(){if(!(j||!su.indexedDB)){O={};var $={};C&&C.abort(),C=new AbortController;var J={subscr:$,signal:C.signal,requery:Z,querier:o,trans:null},X=E(J);L||(er.storagemutated.subscribe(B),L=!0),Promise.resolve(X).then(function(I){u=!0,d=I,!(j||J.signal.aborted)&&(k()?Z():(D=$,k()?Z():(O={},Od(function(){return!j&&v.next&&v.next(I)}))))},function(I){j||J.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(I==null?void 0:I.name)||j||Od(function(){j||v.error&&v.error(I)}))})}};return setTimeout(Z,0),U});return h.hasValue=function(){return u},h.getValue=function(){return d},h}var Zr=Oa;T(Zr,r(r({},ht),{delete:function(o){var u=new Zr(o,{addons:[]});return u.delete()},exists:function(o){return new Zr(o,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(o){try{return uS(Zr.dependencies).then(o)}catch{return Sn(new be.MissingAPI)}},defineClass:function(){function o(u){m(this,u)}return o},ignoreTransaction:function(o){return we.trans?Kr(we.transless||Na,o):o()},vip:Vd,async:function(o){return function(){try{var u=Jd(o.apply(this,arguments));return!u||typeof u.then!="function"?fe.resolve(u):u}catch(d){return Sn(d)}}},spawn:function(o,u,d){try{var h=Jd(o.apply(d,u||[]));return!h||typeof h.then!="function"?fe.resolve(h):h}catch(v){return Sn(v)}},currentTransaction:{get:function(){return we.trans||null}},waitFor:function(o,u){var d=fe.resolve(typeof o=="function"?Zr.ignoreTransaction(o):o).timeout(u||6e4);return we.trans?we.trans.waitFor(d):d},Promise:fe,debug:{get:function(){return Te},set:function(o){kn(o)}},derive:M,extend:m,props:T,override:q,Events:rl,on:er,liveQuery:Np,extendObservabilitySet:tu,getByKeyPath:me,setByKeyPath:ce,delByKeyPath:Ze,shallowClone:sn,deepClone:de,getObjectDiff:ef,cmp:Pe,asap:F,minKey:Rd,addons:[],connections:{get:ul.toArray},errnames:hn,dependencies:su,cache:Qr,semVer:J0,version:J0.split(".").map(function(o){return parseInt(o)}).reduce(function(o,u,d){return o+u/Math.pow(10,d*2)})})),Zr.maxKey=ll(Zr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(er(Zo,function(o){if(!nr){var u;u=new CustomEvent(Ud,{detail:o}),nr=!0,dispatchEvent(u),nr=!1}}),addEventListener(Ud,function(o){var u=o.detail;nr||af(u)}));function af(o){var u=nr;try{nr=!0,er.storagemutated.fire(o),Wd(o,!0)}finally{nr=u}}var nr=!1,tr,rf=function(){};typeof BroadcastChannel<"u"&&(rf=function(){tr=new BroadcastChannel(Ud),tr.onmessage=function(o){return o.data&&af(o.data)}},rf(),typeof tr.unref=="function"&&tr.unref(),er(Zo,function(o){nr||tr.postMessage(o)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(o){if(!Oa.disableBfCache&&o.persisted){Te&&console.debug("Dexie: handling persisted pagehide"),tr==null||tr.close();for(var u=0,d=ul.toArray();u<d.length;u++){var h=d[u];h.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(o){!Oa.disableBfCache&&o.persisted&&(Te&&console.debug("Dexie: handling persisted pageshow"),rf(),af({all:new Jn(-1/0,[[]])}))}));function MS(o){return new al({add:o})}function DS(o){return new al({remove:o})}function kS(o,u){return new al({replacePrefix:[o,u]})}fe.rejectionMapper=Qa,kn(Te);var BS=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:np,Dexie:Oa,Entity:ap,PropModification:al,RangeSet:Jn,add:MS,cmp:Pe,default:Oa,liveQuery:Np,mergeRanges:dl,rangesOverlap:yp,remove:DS,replacePrefix:kS});return r(Oa,BS,{default:Oa}),Oa})})(H2);var Lz=H2.exports;const pm=$S(Lz),Ty=Symbol.for("Dexie"),qc=globalThis[Ty]||(globalThis[Ty]=pm);if(pm.semVer!==qc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${pm.semVer} and ${qc.semVer}`);const{liveQuery:W5,mergeRanges:J5,rangesOverlap:e4,RangeSet:n4,cmp:t4,Entity:a4,PropModification:r4,replacePrefix:i4,add:s4,remove:l4,DexieYProvider:o4}=qc;class $z extends qc{constructor(){super("bpc");Ki(this,"plans");Ki(this,"videos");Ki(this,"scriptOverrides");Ki(this,"settings");Ki(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const je=new $z;function bi(){return new Date().toISOString()}function L2(e,n=""){const t=bi();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const $2="course-intro",q2=e=>`module:${e}`,Gl=e=>`handout:${e}`,tc="brand-logo",ac=e=>`topic:${e}:doc`,rc=e=>`topic:${e}:video`,ic=e=>`guide:${e}`,_l=e=>`lesson:${e}:video`,vm=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function xd(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function ct(e){return je.videos.get(e)}async function vs(e,n){await je.videos.put({unitId:e,url:n})}async function gl(e,n){await je.videos.put({unitId:e,blob:n})}async function Nu(e){await je.videos.delete(e)}async function Y2(e){var n;return(n=await je.scriptOverrides.get(e))==null?void 0:n.markdown}async function qz(e,n){await je.scriptOverrides.put({unitId:e,markdown:n})}async function Ey(e){await je.scriptOverrides.delete(e)}async function Ks(e){var n;return(n=await je.settings.get(e))==null?void 0:n.value}async function Yc(e,n){await je.settings.put({key:e,value:n})}async function zy(e){await je.settings.delete(e)}let ym=Promise.resolve();function Oo(e){const n=ym.then(e,e);return ym=n.then(()=>{},()=>{}),n}function Pc(){return ym.then(()=>{})}async function Yz(e,n){await Oo(async()=>{const a={...await je.plans.get(e)??L2(e),values:{...n},updatedAt:bi()};await je.plans.put(a)})}async function ma(){return(await je.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function sc(e){return je.plans.get(e)}async function qf(e,n,t,a={}){const r=I2(),i={...L2(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:bi()}:{}};return await Oo(()=>je.plans.put(i)),i}function P2(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function Pz(e,n){return Oo(async()=>{const t=await je.plans.get(e.id)??e,a=I2(),r={...t,id:a,createdAt:bi(),updatedAt:bi(),name:n.name,version:P2(t.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:t.versionFamilyId??t.id,savedAt:bi(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await je.plans.put(r),r})}async function k0(e,n){return Oo(async()=>{const t=await je.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:bi()};return await je.plans.put(a),a})}async function Iz(e){await Oo(()=>je.plans.delete(e))}const jy="savedat-migration-v1",Cy="savedat-strict-v2",Kz="2026-12-23T10:06:29Z";async function Vz(){if(await Ks(jy)===void 0){const a=await ma();for(const r of a)r.savedAt===void 0&&await je.plans.update(r.id,{savedAt:r.updatedAt});await Yc(jy,"done")}if(await Ks(Cy)===void 0){const a=Date.parse(Kz),r=await ma();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await je.plans.update(i.id,{savedAt:void 0});await Yc(Cy,"done")}const t=await ma();for(const a of t)a.savedAt===void 0&&await je.plans.delete(a.id)}function Gz(){const e={};for(const n of bd){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function I2(){return crypto.randomUUID()}const Qz="zh",K2="v54";function y(e,n){return e[n]}function V2(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))V2(n);return Object.freeze(e)}const b=V2({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"}},gtm:{channelMixHeading:{zh:"你的通路組合是什麼？",en:"What is your channel mix?"},channelMixEmpty:{zh:"先勾選你要用的通路，下面的欄位會一一出現。",en:"Tick the channels you will use, and their fields appear one by one."},networkRentHeading:{zh:"門市租金（只算自有店）",en:"Store rent (own stores only)"},staffingMarketMain:{zh:"主市場",en:"Main market"},staffingMarketOverseas:{zh:"海外",en:"Overseas"},marketingStaffHeading:{zh:"行銷人員",en:"Marketing staff"},marketingBudgetHeading:{zh:"行銷預算",en:"Marketing budget"},colRole:{zh:"職位",en:"Role"},salesSubtotal:{zh:"銷售人員小計",en:"Sales staff subtotal"},marketingSubtotal:{zh:"行銷人員小計",en:"Marketing staff subtotal"},staffingStrategyTitle:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},staffingStrategyAsk:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},marketingStrategyTitle:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},marketingStrategyAsk:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},chartSalesStaff:{zh:"銷售人員人數",en:"Sales Staff Headcount"},chartMarketingStaff:{zh:"行銷人員人數",en:"Marketing Staff Headcount"},budgetHeading:{zh:"年度行銷預算",en:"Annual Marketing Budget"},productivityHeading:{zh:"產能",en:"Productivity"},resourcesHeading:{zh:"通路資源",en:"Channel Resources"},viewResources:{zh:"資源數",en:"Resources"},viewProductivity:{zh:"產能",en:"Productivity"},viewUnits:{zh:"賣出件數",en:"Units sold"},viewAria:{zh:"切換通路圖表檢視",en:"Switch the channel chart view"},periodAria:{zh:"選擇期間",en:"Choose a period"},netPending:{zh:"系統計算的數字等引擎算好後顯示",en:"Engine-derived numbers appear once the model computes"},netYAxis:{zh:"數量",en:"Quantity"},chartDirect:{zh:"直接銷售",en:"Direct Sales"},chartOnline:{zh:"線上",en:"Online"},chartRetail:{zh:"零售門市",en:"Retail Stores"},chartReseller:{zh:"經銷通路",en:"Reseller Channel"},chartInside:{zh:"內勤銷售",en:"Inside Sales"}},devteam:{pending:{zh:"人數規劃等收入預測確定後顯示",en:"Headcount plan pending on revenue finalization"},yAxis:{zh:"人數",en:"Headcount"},xAxis:{zh:"期別",en:"Period"},groupY1:{zh:"Y1（四季）",en:"Y1 (quarterly)"},sectionMgmt:{zh:"管理層",en:"Management"},sectionStaff:{zh:"專業人員",en:"Professional staff"},colName:{zh:"名稱",en:"Role name"},colSalary:{zh:"月薪",en:"Monthly salary"},colSpan:{zh:"管理幅度",en:"Span of control"},colPct:{zh:"收入%",en:"% of revenue"},colMode:{zh:"人數來源",en:"Headcount source"},modeManual:{zh:"自己填（手動輸入）",en:"Manual input"},modeAuto:{zh:"系統算（系統輸入）",en:"System input"},legendMS:{zh:"M = 手動輸入（自己填）　S = 系統輸入（系統算）",en:"M = Manual input · S = System input"},chartMgmt:{zh:"管理層人數",en:"Management Headcount"},chartStaff:{zh:"專業人員人數",en:"Professional Staff Headcount"},incomplete:{zh:"人數規劃不完整：系統算的部分等收入預測確定後顯示",en:"Incomplete Headcount plan pending on revenue finalization"},staffSubtotal:{zh:"專業人員小計",en:"Professional staff subtotal"},strategyTitle:{zh:"發展團隊資源策略",en:"Development Team Resources Strategy"},strategyAsk:{zh:"請用少於 200 字說明你的發展團隊資源策略。",en:"Explain your Development Team Resources Strategy in less than 200 words."},strategyTitleSupport:{zh:"支援服務資源策略",en:"Support & Service Resources Strategy"},strategyAskSupport:{zh:"請用少於 200 字說明你的支援服務資源策略。",en:"Explain your Support & Service Resources Strategy in less than 200 words."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"sales-network":{zh:"網絡",en:"Network"},"sales-staffing":{zh:"團隊",en:"Staffing"},"marketing-resources":{zh:"行銷",en:"Mktg"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Ol(){return je.users.toArray()}async function Al(e){return je.users.get(e)}async function Ny(e,n,t,a){return await je.users.get(e)!==void 0?"exists":(await je.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}}),"ok")}async function Zz(){(await je.users.toArray()).some(n=>n.role==="admin")||await je.users.put({username:"Admin",password:"123456",role:"admin"})}async function Xz(e,n){await je.users.update(e,{lang:n})}async function G2(e,n){const t=await Al(e);return t!==void 0&&t.password===n}async function Fz(e,n){await je.users.update(e,{password:n})}async function Wz(e,n){await je.users.update(e,{company:n})}function Jz({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=H.useState(""),[i,l]=H.useState(""),[c,f]=H.useState(!1),[m,p]=H.useState(!1);H.useEffect(()=>{let g=!1;return(async()=>(await Zz(),g||await Ol()))(),()=>{g=!0}},[]);const w=()=>{(async()=>await G2(a.trim(),i)?n(a.trim()):f(!0))()};return s.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[s.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:s.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),s.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:y(b.brand,e)}),s.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:y(b.home.designedBy,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.startup.name,e),s.jsx("input",{"data-su-user":!0,value:a,onChange:g=>{r(g.currentTarget.value),f(!1)},autoComplete:"username",style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.startup.password,e),s.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:g=>{l(g.currentTarget.value),f(!1)},autoComplete:"current-password",onKeyDown:g=>{g.key==="Enter"&&w()},style:{marginTop:2}})]}),c&&s.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:y(b.startup.wrong,e)}),s.jsx("button",{type:"button","data-su-enter":!0,onClick:w,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:y(b.startup.signIn,e)}),s.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>p(g=>!g),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:y(b.startup.forgot,e)}),m&&s.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:y(b.startup.forgotHint,e)})]})}),s.jsxs("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:[s.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:y(b.home.copyright,e)}),s.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280",marginLeft:12},children:K2})]})]})}const Q2="bpc.lang";function ej(e=Z2()){const n=(e==null?void 0:e.getItem(Q2))??"";return n==="zh"||n==="en"?n:Qz}function _y(e,n=Z2()){try{n==null||n.setItem(Q2,e)}catch{}}function Z2(){return typeof localStorage>"u"?void 0:localStorage}const Hi=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援服務資源",en:"Support & Service Resources"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"sales-network",title:{zh:"銷售網絡",en:"Sales Network"},lessons:["s2.01-channel-is-a-promise","s2.02-capacity-not-demand","s2.04-channel-discount","s2.05-own-vs-third-party","s2.07-store-rent-only-own"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"sales-staffing",title:{zh:"業務團隊",en:"Sales Staffing"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.salesStaffing.mainMarket.salesDirector.salary"]},{id:"marketing-resources",title:{zh:"行銷資源",en:"Marketing Resources"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],X2="bpc-backup",F2=1;function nj(e){let n="";for(let a=0;a<e.length;a+=32768)n+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(n)}function tj(e){const n=atob(e),t=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)t[a]=n.charCodeAt(a);return t}function aj(e){const n=t=>String(t).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}.json`}async function rj(){const[e,n,t,a,r]=await Promise.all([je.users.toArray(),je.plans.toArray(),je.settings.toArray(),je.scriptOverrides.toArray(),je.videos.toArray()]),i={users:e,plans:n,settings:t,scriptOverrides:a,videos:[]};for(const c of r)if(c.blob!==void 0){const f=new Uint8Array(await c.blob.arrayBuffer());i.videos.push({unitId:c.unitId,blobBase64:nj(f),blobType:c.blob.type})}else i.videos.push({unitId:c.unitId,...c.url!==void 0?{url:c.url}:{}});const l={kind:X2,backupVersion:F2,exportedAt:new Date().toISOString(),data:i};return{filename:aj(new Date),json:JSON.stringify(l)}}async function ij(e){var r,i,l,c;const n=JSON.parse(e);if((n==null?void 0:n.kind)!==X2||typeof n.backupVersion!="number"||n.backupVersion>F2)throw new Error("unsupported-backup");const t=n.data,a=(t.videos??[]).map(f=>{if(f.blobBase64!==void 0){const m=tj(f.blobBase64),p=new Blob([m.buffer],{type:f.blobType??"application/octet-stream"});return{unitId:f.unitId,blob:p}}return{unitId:f.unitId,...f.url!==void 0?{url:f.url}:{}}});return await je.transaction("rw",je.users,je.plans,je.settings,je.scriptOverrides,je.videos,async()=>{await Promise.all([je.users.clear(),je.plans.clear(),je.settings.clear(),je.scriptOverrides.clear(),je.videos.clear()]),await Promise.all([je.users.bulkAdd(t.users),je.plans.bulkAdd(t.plans),je.settings.bulkAdd(t.settings),je.scriptOverrides.bulkAdd(t.scriptOverrides),je.videos.bulkAdd(a)])}),{users:((r=t.users)==null?void 0:r.length)??0,plans:((i=t.plans)==null?void 0:i.length)??0,settings:((l=t.settings)==null?void 0:l.length)??0,scriptOverrides:((c=t.scriptOverrides)==null?void 0:c.length)??0,videos:a.length}}const sj="@session",W2="bp-session-v1",bl=b.handouts.titles,ho=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:bl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:bl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:bl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:bl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:bl[4]}];function Ao({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),l=(n??"").trim();return l===""?null:s.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&s.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",s.jsx("span",{"data-identity-user":!0,children:l})]})}const lj=`---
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
`,oj=`---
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
`,uj=`---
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
`,cj=`---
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
`,dj=`---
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
`,fj=`---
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
`,hj=`---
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
`,mj=`---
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
`,pj=`---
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
`,vj=`---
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
`,yj=`---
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
`,gj=`---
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
`,bj=`---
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
`,xj=`---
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
`,Sj=`---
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
`,wj=`---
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
`,Tj=`---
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
`,Ej=`---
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
`,zj=`---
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
`,jj=`---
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
`,Cj=`---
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
`,Nj=`---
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
`,_j=`---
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
`,Oj=`---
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
`,Aj=`---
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
`,Rj=`---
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
`,Mj=`---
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
`;function Dj(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function lc(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const gm=/^([^:]+):\s*(.*)$/;function J2(e,n,t){return e[n].text.startsWith("- ")?Bj(e,n,t):kj(e,n,t)}function kj(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=gm.exec(e[r].text);if(!i)break;const l=i[1].trim();if(i[2]!==""){a[l]=lc(i[2]),r+=1;continue}const c=e[r+1];if(c&&c.indent>t){const[f,m]=J2(e,r+1,c.indent);a[l]=f,r=m}else a[l]="",r+=1}return[a,r]}function Bj(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),l=gm.exec(i);if(!l){a.push(lc(i)),r+=1;continue}const c={[l[1].trim()]:lc(l[2])};r+=1;const f=t+2;for(;r<e.length&&e[r].indent===f&&!e[r].text.startsWith("- ");){const m=gm.exec(e[r].text);if(!m)break;c[m[1].trim()]=lc(m[2]),r+=1}a.push(c)}return[a,r]}function Uj(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=J2(Dj(n[1]),0,0),a=c=>typeof c=="string"?c:"",r=c=>{const f=c??{};return{zh:a(f.zh),en:a(f.en)}},i=c=>{const f=a(c),m=Number(f);return f!==""&&Number.isFinite(m)?m:0},l=c=>Array.isArray(c)?c.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:l(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const Hj=Object.assign({"../../content/s1-product/s1.02-bundling.mdx":lj,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":oj,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":uj,"../../content/s1-product/s1.05-net-realization.mdx":cj,"../../content/s1-product/s1.06-renewal-math.mdx":dj,"../../content/s1-product/s1.07-renewal-leverage.mdx":fj,"../../content/s1-product/s1.08-rd-investment.mdx":hj,"../../content/s1-product/s1.09-team-and-span.mdx":mj,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":pj,"../../content/s1-product/s1.11-opportunity-analysis.mdx":vj,"../../content/s1-product/s1.12-pricing-model.mdx":yj,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":gj,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":bj,"../../content/s2-gtm/s2.03-sales-ramp.mdx":xj,"../../content/s2-gtm/s2.04-channel-discount.mdx":Sj,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":wj,"../../content/s2-gtm/s2.06-marketing-floor.mdx":Tj,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":Ej,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":zj,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":jj,"../../content/s3-mgmt/s3.02-span-of-control.mdx":Cj,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":Nj,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":_j,"../../content/s3-mgmt/s3.05-depreciation.mdx":Oj,"../../content/s3-mgmt/s3.06-discount-rate.mdx":Aj,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":Rj,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":Mj}),$r=Object.values(Hj).map(Uj).sort((e,n)=>e.session-n.session||e.order-n.order);function oc(e){return $r.filter(n=>n.session===e)}const Lj=new Map($r.map(e=>[e.id,e.session]));function $j(e,n){const t=e[n];return t==="read"||t==="done"}const Ic={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},qj={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function Kc(e,n){const t=qj[e];return t?y(t,n):e}const Yj=(()=>{const e=new Map;for(const n of $r)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function Pj(e){return Yj.get(e)??[]}function B0(e){const n=Lj.get(e);if(n!==1&&n!==2&&n!==3)return;const a=oc(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function Ij(e,n){var c;const t=e.fields.length,a=e.fields.filter(f=>n.values[f]!==void 0).length,r=(((c=e.plannedLessons)==null?void 0:c.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(f=>$j(n.progress,f));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function Oy(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function Ay(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function U0(e,n){const t=e.map(f=>{const m=f.items.map(w=>({item:w,progress:Ij(w,n),target:w.lessons.length>0?B0(w.lessons[0]):void 0})),p=m.filter(Ay);return{section:f,rows:m,done:p.filter(w=>w.progress.status==="done").length,total:p.length}}),a=t.flatMap(f=>f.rows).filter(Ay),r=a.filter(f=>f.progress.status==="done").length,i=a.length,l=i===0?0:Math.round(r/i*100),c=a.find(f=>f.progress.status!=="done"&&f.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:l,next:c}}function Ry(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}const ex={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},Kj=["kpi","projection","investment","customers","funding"],Qi={...ex,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},xl={...ex,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},_u={display:"flex",flexDirection:"column",gap:6,marginTop:6},Vj={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function Gj({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:l,plansList:c,planOpened:f=!1,onSwitchPlan:m,onDeletePlan:p,onNewPlan:w,onLogout:g,mediaHasVideo:T,mediaHasHandout:x,onPlayVideo:_,onOpenHandout:M,onOpenAdmin:N,isAdmin:z=!1,logoUrl:R,onOpenReport:A,companyName:q,userName:V,disclaimer:F}){const ee=U0(Hi,{progress:e,values:n}),me=y(b.brand,a),[ce,Ze]=H.useState({}),[sn,vn]=H.useState(!1),[en,Re]=H.useState(""),[te,he]=H.useState(""),[W,de]=H.useState(""),[K,re]=H.useState("0.0"),[ge,Ie]=H.useState(null),[qe,nn]=H.useState(null),qn=H.useRef(null),fn=()=>{(async()=>{try{const{filename:ne,json:De}=await rj(),hn=URL.createObjectURL(new Blob([De],{type:"application/json"})),Nn=document.createElement("a");Nn.href=hn,Nn.download=ne,document.body.appendChild(Nn),Nn.click(),Nn.remove(),URL.revokeObjectURL(hn),nn(`${y(b.menu.backup.done,a)}：${ne}`)}catch(ne){nn(`${y(b.menu.backup.failed,a)}：${String(ne)}`)}})()},rt=ne=>{(async()=>{try{const De=await ne.text();if(!window.confirm(y(b.menu.backup.confirm,a)))return;const hn=await ij(De);nn(`${y(b.menu.backup.restored,a)}：${hn.users} ${y(b.menu.backup.accounts,a)} · ${hn.plans} ${y(b.menu.backup.plans,a)}`),window.sessionStorage.removeItem(W2),window.location.reload()}catch(De){nn(`${y(b.menu.backup.failed,a)}：${String(De)}`)}})()},[ae,En]=H.useState(""),[Et,pe]=H.useState(!1),ye=ne=>ce[ne]===!0,ke=ne=>{Ze(De=>({...De,[ne]:!(De[ne]??!1)}))};return s.jsxs("div",{className:"shell menu-shell",children:[s.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[s.jsx(Ao,{companyName:q,userName:V,size:16,weight:600,color:"#111827"}),R!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:R,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),s.jsx("span",{className:"header-spacer"}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[y(b.language,a),s.jsxs("select",{id:"menu-lang",value:a,onChange:ne=>r==null?void 0:r(ne.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-logout":!0,onClick:g,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:y(b.home.logout,a)})]}),s.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":me,children:[ee.sections.map(ne=>{const De=`course:${ne.section.id}`,hn=ye(De);return s.jsxs("div",{"data-nav-id":De,"data-nav-expanded":hn?"true":"false",children:[s.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>ke(De),style:Qi,children:[s.jsx("span",{style:{fontWeight:700},children:y(ne.section.title,a)}),s.jsx("span",{"data-section-status":!0,style:{...Vj,background:Ic[Oy(ne.rows)]??"#cbd5e1",color:"#ffffff"},children:Kc(Oy(ne.rows),a)}),s.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ne.done," / ",ne.total,"）"]})]}),hn&&s.jsx("div",{"data-nav-children":!0,style:_u,children:ne.rows.map(Nn=>s.jsx(Qj,{row:Nn,lang:a,onOpenItem:t},Nn.item.id))})]},De)}),s.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Qi,children:y(b.tools.simulation,a)}),s.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ye("reporting")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("reporting"),style:Qi,children:s.jsx("span",{style:{fontWeight:700},children:y(b.tools.reporting,a)})}),ye("reporting")&&s.jsx("div",{"data-nav-children":!0,style:_u,children:Kj.map(ne=>s.jsx("button",{type:"button","data-nav-id":`report:${ne}`,onClick:()=>A==null?void 0:A(ne),style:xl,children:y(b.reports[ne],a)},ne))})]}),s.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ye("videos")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("videos"),style:Qi,children:s.jsx("span",{style:{fontWeight:700},children:y(b.downloads.videoHeading,a)})}),ye("videos")&&s.jsxs("div",{"data-nav-children":!0,style:_u,children:[s.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":T!=null&&T.intro?void 0:"true",disabled:!(T!=null&&T.intro),onClick:()=>_==null?void 0:_("course-intro"),style:{...xl,opacity:T!=null&&T.intro?1:.55},children:y(b.teaching.videoTemplate,a)}),ho.map((ne,De)=>{var Nn;const hn=((Nn=T==null?void 0:T.modules)==null?void 0:Nn[ne.id])??!1;return s.jsx("button",{type:"button","data-nav-id":`video:module:${ne.id}`,"data-video-module-slot":ne.id,"data-nav-dim":hn?void 0:"true",disabled:!hn,onClick:()=>_==null?void 0:_(`module:${ne.id}`),style:{...xl,opacity:hn?1:.55},children:y(b.downloads.videoSlot,a).replace("{n}",String(De+1))},ne.id)})]})]}),s.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ye("scripts")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>ke("scripts"),style:Qi,children:s.jsx("span",{style:{fontWeight:700},children:y(b.downloads.scriptHeading,a)})}),ye("scripts")&&s.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:_u,children:ho.map((ne,De)=>x!=null&&x[ne.id]?s.jsxs("button",{type:"button","data-handout-override":ne.id,onClick:()=>M==null?void 0:M(ne.id),style:{...xl},children:[De+1,". ",y(ne.title,a)]},ne.id):s.jsxs("a",{"data-handout-id":ne.id,href:`./handouts/${ne.file}`,download:!0,style:{...xl,textDecoration:"none"},children:[De+1,". ",y(ne.title,a)]},ne.id))})]}),z&&s.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>N==null?void 0:N(),style:Qi,children:y(b.admin.entry,a)})]}),s.jsxs("main",{className:"shell-main menu-main",children:[s.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:s.jsx("h1",{style:{margin:0},children:me})}),s.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:y(b.home.designedBy,a)}),l!==void 0&&s.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[s.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:l.name!==""?l.name:y(b.reporting.notFilled,a)}),s.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[y(b.version.label,a)," ",l.version??"—"]}),l.updatedAt!==void 0&&s.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[y(b.version.loaded,a)," ",Ry(l.updatedAt)]}),s.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[y(b.home.totalProgress,a)," ",ee.overallPct,"%"]})]}),c!==void 0&&s.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":y(b.version.plansHeading,a),children:[s.jsx("h2",{style:{fontSize:16},children:y(b.version.plansHeading,a)}),s.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[s.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[s.jsx("span",{children:y(b.version.nameCol,a)}),s.jsx("span",{children:y(b.version.usage,a)}),s.jsx("span",{children:y(b.version.completedBy,a)}),s.jsx("span",{children:y(b.version.label,a)}),s.jsx("span",{children:y(b.version.lastUsed,a)}),s.jsx("span",{})]}),c.map(ne=>s.jsxs("div",{"data-plan-row":!0,"data-plan-current":ne.id===(l==null?void 0:l.id)?"true":void 0,"data-plan-highlight":f&&ne.id===(l==null?void 0:l.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:f&&ne.id===(l==null?void 0:l.id)?"#ecfdf5":"#ffffff",boxShadow:f&&ne.id===(l==null?void 0:l.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[s.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:f&&ne.id===(l==null?void 0:l.id)?700:void 0},children:[ne.name!==""?ne.name:y(b.reporting.notFilled,a),ne.id===(l==null?void 0:l.id)&&s.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:y(b.version.current,a)})]}),s.jsx("span",{"data-plan-usage":!0,children:ne.versionNote!==void 0&&ne.versionNote!==""?ne.versionNote:y(b.reporting.notFilled,a)}),s.jsx("span",{"data-plan-completedby":!0,children:ne.preparedByName!==void 0&&ne.preparedByName!==""?ne.preparedByName:y(b.reporting.notFilled,a)}),s.jsx("span",{"data-plan-cell-version":!0,children:ne.version??"—"}),s.jsx("span",{"data-plan-lastused":!0,children:ne.updatedAt!==void 0?Ry(ne.updatedAt):"—"}),s.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[s.jsx("button",{type:"button","data-plan-open":ne.id,"aria-label":y(b.version.open,a),title:y(b.version.open,a),onClick:()=>m==null?void 0:m(ne.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:s.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),s.jsx("button",{type:"button","data-plan-delete":ne.id,"aria-label":y(b.version.delete,a),title:y(b.version.delete,a),onClick:()=>{Ie(ne),En(""),pe(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:s.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),s.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),s.jsx("path",{d:"M10 11v6"}),s.jsx("path",{d:"M14 11v6"})]})})]})]},ne.id))]}),ge!==null&&s.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":y(b.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[y(b.version.deleteHeading,a),ge.name!==""?ge.name:y(b.reporting.notFilled,a)]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.startup.password,a),s.jsx("input",{type:"password","data-delete-password":!0,value:ae,onChange:ne=>En(ne.currentTarget.value),style:{marginTop:2}})]}),Et&&s.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:y(b.version.deleteWrong,a)}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-delete-confirm":!0,disabled:ae==="",onClick:()=>{(async()=>await(p==null?void 0:p(ge.id,ae))?(Ie(null),En(""),pe(!1)):pe(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:y(b.version.delete,a)}),s.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ie(null),En(""),pe(!1)},style:{fontSize:12,padding:"4px 10px"},children:y(b.version.cancel,a)})]})]}),s.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{vn(!0),Re(""),he(""),de(""),re("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:y(b.version.newPlan,a)}),sn&&s.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":y(b.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.version.planName,a),s.jsx("input",{"data-newplan-name":!0,value:en,onChange:ne=>Re(ne.currentTarget.value),placeholder:y(b.version.planName,a),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.version.usage,a),s.jsx("input",{"data-newplan-usage":!0,value:te,onChange:ne=>he(ne.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.version.completedBy,a),s.jsx("input",{"data-newplan-completedby":!0,value:W,onChange:ne=>de(ne.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.version.label,a),s.jsx("input",{"data-newplan-version":!0,value:K,onChange:ne=>re(ne.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:en.trim()==="",onClick:()=>{w==null||w({name:en.trim(),usage:te.trim(),completedBy:W.trim(),version:K.trim()!==""?K.trim():"0.0"}),vn(!1),Re(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:y(b.version.create,a)}),s.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{vn(!1),Re(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:y(b.version.cancel,a)})]})]})]}),s.jsxs("p",{style:{marginTop:16},children:[y(b.home.totalProgress,a)," ",s.jsxs("strong",{children:[ee.overallPct,"%"]}),y(b.home.doneOf,a).replace("{done}",String(ee.overallDone)).replace("{total}",String(ee.overallTotal))]}),s.jsx("div",{role:"progressbar","aria-label":y(b.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ee.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:s.jsx("div",{style:{width:`${ee.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),s.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[s.jsx("h2",{style:{fontSize:16},children:y(b.disclaimer.heading,a)}),s.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:F??vm})]})]}),s.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[s.jsx("span",{children:y(b.home.footer,a)}),s.jsx("button",{type:"button","data-backup-export":!0,onClick:fn,style:{fontSize:12,padding:"2px 8px"},children:y(b.menu.backup.export,a)}),s.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var ne;return(ne=qn.current)==null?void 0:ne.click()},style:{fontSize:12,padding:"2px 8px"},children:y(b.menu.backup.import,a)}),s.jsx("input",{ref:qn,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:ne=>{var hn;const De=(hn=ne.currentTarget.files)==null?void 0:hn[0];ne.currentTarget.value="",De!==void 0&&rt(De)}}),qe!==null&&s.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:qe}),s.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:y(b.home.copyright,a)}),s.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280"},children:K2})]})]})}function Qj({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,l=r.planned||a.reserved===!0||i===void 0,c=r.planned?y(b.menu.planned,n):a.reserved===!0?y(b.menu.reserved,n):r.total>0?y(b.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return s.jsxs("button",{type:"button","data-item-row":!0,disabled:l,"aria-label":`${y(a.title,n)}：${Kc(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:l?.55:1},children:[s.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:Ic[r.status]??"#cbd5e1",flex:"none"}}),s.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:y(a.title,n)}),c!==""&&s.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:c})]})}const nx={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},Zj={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},bm={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},Yf=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],Xj={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function Fj(){return $r.map(e=>({unitId:e.id,title:e.title}))}const My=Fj(),Dy=["s1.11-opportunity-analysis","s1.12-pricing-model"],ky=ho.map(e=>e.id);function Wj({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[l,c]=H.useState(!1),[f,m]=H.useState(!1),[p,w]=H.useState({}),[g,T]=H.useState(null),[x,_]=H.useState({}),[M,N]=H.useState([]),[z,R]=H.useState(""),[A,q]=H.useState(""),[V,F]=H.useState(""),[ee,me]=H.useState("user"),[ce,Ze]=H.useState(null),[sn,vn]=H.useState(null),[en,Re]=H.useState(()=>Object.fromEntries(Yf.map(P=>[P,bm[P]!==void 0?"default":"none"]))),[te,he]=H.useState({}),[W,de]=H.useState({}),[K,re]=H.useState({});H.useEffect(()=>{let P=!1;return(async()=>{m(await ct(tc)!==void 0),c(!0);const se={};for(const On of My){const Ca=await Y2(On.unitId);Ca!==void 0&&(se[On.unitId]=Ca)}P||w(se);const Te={};for(const On of ky)Te[On]=await ct(Gl(On))!==void 0;P||_(Te);const kn={},Pn={},it={};for(const On of Yf){const Ca=await ct(ac(On));kn[On]=(Ca==null?void 0:Ca.url)===""?"cleared":Ca!==void 0?"uploaded":bm[On]!==void 0?"default":"none",Pn[On]=await ct(rc(On))!==void 0;const Do=await Ks(ic(On));if(Do!==void 0)try{const ua=JSON.parse(Do);it[On]={zh:ua.zh??"",en:ua.en??""}}catch{}}P||(Re(kn),he(Pn),de(it));const Za={};for(const On of Dy)Za[On]=await ct(_l(On))!==void 0;P||re(Za);const Yr=await Ks("disclaimer");P||T(Yr??vm),P||N(await Ol())})(),()=>{P=!0}},[]);const ge=()=>{t==null||t()},Ie=(P,se)=>{se!==""&&(async()=>(await vs(P,se),ge()))()},qe=(P,se)=>{(async()=>(await gl(P,se),ge()))()},nn=(P,se)=>{(async()=>(se===""?await Ey(P):await qz(P,se),w(Te=>({...Te,[P]:se})),ge()))()},qn=P=>{(async()=>(await Ey(P),w(se=>{const Te={...se};return delete Te[P],Te}),ge()))()},fn=()=>{g===null||g===""||(async()=>(await Yc("disclaimer",g),ge()))()},rt=()=>{(async()=>(await zy("disclaimer"),T(vm),ge()))()},ae=(P,se)=>{(async()=>(await gl(Gl(P),se),_(Te=>({...Te,[P]:!0})),ge()))()},En=P=>{(async()=>(await Nu(Gl(P)),_(se=>({...se,[P]:!1})),ge()))()},Et=(P,se)=>{(async()=>(await gl(ac(P),se),Re(Te=>({...Te,[P]:"uploaded"})),ge()))()},pe=P=>{(async()=>(await vs(ac(P),""),Re(se=>({...se,[P]:"cleared"})),ge()))()},ye=(P,se)=>{(async()=>(await vs(rc(P),se),he(Te=>({...Te,[P]:!0})),ge()))()},ke=P=>{(async()=>(await Nu(rc(P)),he(se=>({...se,[P]:!1})),ge()))()},ne=(P,se)=>{se!==""&&(async()=>(await vs(_l(P),se),re(Te=>({...Te,[P]:!0})),ge()))()},De=P=>{(async()=>(await Nu(_l(P)),re(se=>({...se,[P]:!1})),ge()))()},hn=(P,se)=>{(async()=>(await gl(_l(P),se),re(Te=>({...Te,[P]:!0})),ge()))()},Nn=P=>{const se=W[P]??{zh:"",en:""};(async()=>(await Yc(ic(P),JSON.stringify({zh:se.zh,en:se.en})),ge()))()},be=P=>{(async()=>(await zy(ic(P)),de(se=>({...se,[P]:{zh:"",en:""}})),ge()))()},qr=(P,se)=>{(async()=>(await Fz(P,se),ge()))()},Qa=()=>{z===""||A===""||(Ze(null),(async()=>{if(await Ny(z,A,V===""?void 0:V,ee==="admin"?"admin":void 0)==="exists"){Ze(y(b.admin.userExists,e));return}N(await Ol()),R(""),q(""),F(""),me("user")})())},[ht,Ye]=H.useState(""),[Ht,ve]=H.useState(""),Ce=()=>{ht===""||Ht===""||(vn(null),(async()=>{if(await Ny(ht.trim(),Ht,void 0,"admin")==="exists"){vn(y(b.admin.userExists,e));return}N(await Ol()),Ye(""),ve("")})())},Yn=P=>{(async()=>(await gl(tc,P),m(!0),ge()))()},_n=()=>{(async()=>(await Nu(tc),m(!1),ge()))()},Wt=(P,se)=>{(async()=>(await Wz(P,se),N(await Ol())))()};return s.jsx("div",{className:"shell",children:s.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[s.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:y(b.admin.title,e)}),s.jsx(Ao,{companyName:i,userName:r})]}),s.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:y(b.home.backToMenu,e)}),s.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:y(b.home.logout,e)})]}),l&&s.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{"data-admin-logo-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.logoHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(b.admin.logoHint,e)}),s.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[s.jsxs("label",{style:{fontSize:12},children:[y(b.admin.logoUpload,e),s.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:P=>{var Te;const se=(Te=P.currentTarget.files)==null?void 0:Te[0];se!==void 0&&Yn(se),P.currentTarget.value=""},style:{marginLeft:6}})]}),f&&s.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:_n,style:{fontSize:12,padding:"4px 10px"},children:y(b.admin.logoClear,e)})]})]}),s.jsxs("section",{"data-admin-disclaimer-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.disclaimerHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(b.admin.disclaimerHint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[s.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:g??"",onChange:P=>T(P.currentTarget.value),style:{fontSize:12}}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:g===null||g==="",onClick:fn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:y(b.admin.saveDisclaimer,e)}),s.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:rt,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:y(b.admin.resetDisclaimer,e)})]})]})]}),s.jsxs("section",{"data-admin-intro-row":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.courseIntro,e)}),s.jsx(nC,{lang:e,onSaved:ge})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.moduleVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ky.map((P,se)=>s.jsx(tC,{handoutId:P,index:se+1,lang:e,hasPdf:x[P]??!1,onPdf:Te=>ae(P,Te),onClearPdf:()=>En(P),onSaved:ge},P))})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.lessonVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:My.map(P=>s.jsx(rC,{lesson:P,lang:e,override:p[P.unitId]??"",onUrl:se=>Ie(P.unitId,se),onUpload:se=>qe(P.unitId,se),onSaveOverride:se=>nn(P.unitId,se),onClearOverride:()=>qn(P.unitId)},P.unitId))})]}),s.jsxs("section",{"data-admin-topics":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.topics.topicsHeading,e)}),s.jsx("p",{className:"hint",children:y(b.admin.topics.topicsHint,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Yf.map(P=>s.jsx(Jj,{topicId:P,lang:e,docState:en[P]??"none",hasVideo:te[P]??!1,guide:W[P]??{zh:"",en:""},onGuide:se=>de(Te=>{var kn,Pn;return{...Te,[P]:{zh:((kn=Te[P])==null?void 0:kn.zh)??"",en:((Pn=Te[P])==null?void 0:Pn.en)??"",...se}}}),onDoc:se=>Et(P,se),onClearDoc:()=>pe(P),onVideo:se=>ye(P,se),onClearVideo:()=>ke(P),onSaveGuide:()=>Nn(P),onResetGuide:()=>be(P)},P))})]}),s.jsxs("section",{"data-admin-lessons":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.lessonsHeading,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Dy.map(P=>s.jsx(eC,{unitId:P,lang:e,hasVideo:K[P]??!1,onUrl:se=>ne(P,se),onClear:()=>De(P),onUpload:se=>hn(P,se)},P))})]}),s.jsxs("section",{"data-admin-users":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(b.admin.usersHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(b.admin.usersHint,e)}),s.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(b.admin.userResetHint,e)}),s.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[s.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[y(b.admin.userNewName,e),s.jsx("input",{"data-admin-user-new-name":!0,value:z,placeholder:y(b.admin.userNewName,e),onChange:P=>R(P.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[y(b.admin.userNewPassword,e),s.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:A,placeholder:y(b.admin.userNewPassword,e),onChange:P=>q(P.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[y(b.admin.userNewCompany,e),s.jsx("input",{"data-admin-user-new-company":!0,value:V,placeholder:y(b.admin.userNewCompany,e),onChange:P=>F(P.currentTarget.value)})]}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[s.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ee==="admin",onChange:P=>me(P.currentTarget.checked?"admin":"user")}),y(b.admin.roleAdmin,e)]}),s.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:z===""||A==="",onClick:Qa,style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.userNewCreate,e)})]}),ce!==null&&s.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),s.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[s.jsx("span",{style:{fontWeight:700},children:y(b.admin.backupHeading,e)}),s.jsx("input",{"data-admin-backup-name":!0,value:ht,placeholder:y(b.admin.backupId,e),onChange:P=>Ye(P.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),s.jsx("input",{"data-admin-backup-password":!0,type:"password",value:Ht,placeholder:y(b.admin.backupPassword,e),onChange:P=>ve(P.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:ht===""||Ht==="",onClick:Ce,style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.backupCreate,e)})]}),sn!==null&&s.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:sn}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:M.map(P=>s.jsx(aC,{username:P.username,company:P.company??"",role:P.role,lang:e,onReset:qr,onCompany:Wt},P.username))})]})]})]})})}function Jj({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:l,onClearDoc:c,onVideo:f,onClearVideo:m,onSaveGuide:p,onResetGuide:w}){const[g,T]=H.useState(""),x=b.admin.topics;return s.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:y(nx[e],n)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:y(x.docLabel,n)}),t==="default"&&s.jsx("span",{children:y(x.docDefault,n)}),t==="uploaded"&&s.jsx("span",{children:y(x.docUploaded,n)}),t==="cleared"&&s.jsx("span",{children:y(x.docCleared,n)}),s.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:_=>{var N;const M=(N=_.target.files)==null?void 0:N[0];M!==void 0&&l(M),_.target.value=""}}),t!=="none"&&s.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:c,children:y(x.docClear,n)})]}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:y(x.videoLabel,n)}),s.jsx("input",{type:"text","data-topic-video-url":e,value:g,placeholder:y(b.admin.videoUrl,n),onChange:_=>T(_.currentTarget.value)}),s.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{g!==""&&(f(g),T(""))},children:y(b.admin.saveUrl,n)}),a&&s.jsx("button",{type:"button","data-topic-video-clear":e,onClick:m,children:y(b.admin.clear,n)})]}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[y(x.guideLabel,n),s.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:_=>i({zh:_.currentTarget.value})})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[y(x.guideLabelEn,n),s.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:_=>i({en:_.currentTarget.value})})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-topic-guide-save":e,onClick:p,children:y(x.guideSave,n)}),s.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:w,children:y(x.guideReset,n)})]})]})]})}function eC({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var m;const[l,c]=H.useState(""),f=(m=$r.find(p=>p.id===e))==null?void 0:m.title;return s.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:f!==void 0?y(f,n):e}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:l,placeholder:y(b.admin.videoUrl,n),onChange:p=>c(p.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{l!==""&&(a(l),c(""))},children:y(b.admin.saveUrl,n)}),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:p=>{var g;const w=(g=p.target.files)==null?void 0:g[0];w!==void 0&&i(w),p.target.value=""}}),t&&s.jsxs(s.Fragment,{children:[s.jsx("span",{children:y(b.admin.topics.docUploaded,n)}),s.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:y(b.admin.clear,n)})]})]})]})}function nC({lang:e,onSaved:n}){const[t,a]=H.useState("");return s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[y(b.admin.videoUrl,e),s.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await vs($2,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:y(b.admin.saveUrl,e)})]})}function tC({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:l}){const[c,f]=H.useState("");return s.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsxs("span",{style:{flex:"none"},children:[n,". ",y(b.downloads.videoSlot,t).replace("{n}",String(n))]}),s.jsx("input",{"data-admin-module-url":e,value:c,placeholder:y(b.admin.videoUrl,t),onChange:m=>f(m.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),s.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{c!==""&&(async()=>(await vs(q2(e),c),f(""),l()))()},style:{fontSize:12,padding:"4px 10px"},children:y(b.admin.saveUrl,t)}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[y(b.admin.uploadPdf,t),s.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:m=>{var w;const p=(w=m.currentTarget.files)==null?void 0:w[0];p!==void 0&&r(p)}})]}),a&&s.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.clear,t)})]})}function aC({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[l,c]=H.useState(""),[f,m]=H.useState(n);return s.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&s.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:y(b.admin.roleAdmin,a)}),s.jsx("input",{"data-admin-user-company":e,value:f,placeholder:y(b.admin.userNewCompany,a),onChange:p=>m(p.currentTarget.value),onBlur:()=>i(e,f),style:{flex:"1 1 160px",minWidth:160}}),s.jsx("input",{type:"password","data-admin-user-password":e,value:l,placeholder:y(b.admin.newPassword,a),onChange:p=>c(p.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-user-reset":e,disabled:l==="",onClick:()=>{r(e,l),c("")},style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.resetPassword,a)})]})}function rC({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:l}){const[c,f]=H.useState(""),[m,p]=H.useState(null),w=m??t,g=m!==null&&m!==t;return s.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[s.jsx("strong",{style:{fontSize:12},children:y(e.title,n)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[s.jsx("span",{style:{flex:"none"},children:y(b.admin.videoUrl,n)}),s.jsx("input",{"data-admin-lesson-url":e.unitId,value:c,onChange:T=>f(T.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{c!==""&&(a(c),f(""))},style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.saveUrl,n)}),s.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[y(b.admin.upload,n),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:T=>{var _;const x=(_=T.currentTarget.files)==null?void 0:_[0];x!==void 0&&r(x)}})]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[y(b.admin.scriptOverride,n),s.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:y(b.admin.overrideHint,n)}),s.jsx("textarea",{"data-admin-override":e.unitId,value:w,rows:3,onChange:T=>p(T.currentTarget.value),style:{fontSize:12}})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!g,onClick:()=>{i(w),p(null)},style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.saveOverride,n)}),t!==""&&s.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{l(),p(null)},style:{fontSize:12,padding:"4px 8px"},children:y(b.admin.clear,n)})]})]})}const iC="modulepreload",sC=function(e,n){return new URL(e,n).href},By={},lC=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(t.map(m=>{if(m=sC(m,a),m in By)return;By[m]=!0;const p=m.endsWith(".css"),w=p?'[rel="stylesheet"]':"";if(!!a)for(let x=l.length-1;x>=0;x--){const _=l[x];if(_.href===m&&(!p||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${w}`))return;const T=document.createElement("link");if(T.rel=p?"stylesheet":iC,p||(T.as="script"),T.crossOrigin="",T.href=m,f&&T.setAttribute("nonce",f),document.head.appendChild(T),p)return new Promise((x,_)=>{T.addEventListener("load",x),T.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${m}`)))})}))}function i(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return r.then(l=>{for(const c of l||[])c.status==="rejected"&&i(c.reason);return n().catch(i)})},oC=()=>new Worker(new URL(""+new URL("engine.worker-B6cCijHD.js",import.meta.url).href,import.meta.url),{type:"module"}),uC=async e=>(await lC(()=>import("./engine-BrUl4_sD.js"),[],import.meta.url)).runProjection(e);function cC(e=oC,n=uC){let t=null,a=!1,r=!1,i=0,l=0;const c=new Map,f=T=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${T}); falling back to main-thread computation. The UI may stall on large projections.`))},m=T=>{a=!0,f(T)},p=()=>{if(a)return null;if(t!==null)return t;try{const T=e();return T.onmessage=x=>{const _=x.data;if(typeof(_==null?void 0:_.id)!="number")return;const M=c.get(_.id);M&&(c.delete(_.id),_.ok&&_.result!==void 0?M.resolve(_.result):M.reject(new Error(_.error??"engine.worker: unknown failure")))},T.onerror=x=>{m(typeof x=="object"&&x!==null&&"message"in x?String(x.message):"onerror");const _=[...c.values()];c.clear(),t=null;for(const M of _)M.reject(new Error("engine.worker: worker terminated during computation"))},t=T,T}catch(T){return m(T instanceof Error?T.message:String(T)),null}};return{computeProjection:T=>{const x=++i,M=(async()=>{const N=p();return N!==null?new Promise((z,R)=>{c.set(x,{resolve:z,reject:R}),N.postMessage({id:x,inputs:T})}):n(T)})();return Object.defineProperty(M,"requestId",{value:x,enumerable:!1}),M},terminateWorker(){const T=t;t=null;const x=[...c.values()];c.clear();for(const _ of x)_.reject(new Error("engine.worker: client terminated"));try{T==null||T.terminate()}catch{}},get usingFallback(){return a},tryApply:T=>T<=l?!1:(l=T,!0)}}let Pf=null;function dC(){return Pf===null&&(Pf=cC()),Pf}const fC=250;function hC(e){const n=e.delayMs??fC;let t=null,a=0,r=0,i=!1;const l=()=>{t!==null&&(clearTimeout(t),t=null);const c=++a;r=c,Promise.resolve().then(()=>e.run(c)).then(f=>{!i&&r===c&&e.publish(f,c)},f=>{!i&&r===c&&e.fail(f,c)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(l,n)},flush(){t!==null&&l()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const mC={result:null,loading:!1,error:null};function pC(e,n=dC()){let t=mC;const a=new Set;let r=null;const i=f=>{t=f;for(const m of a)m()},l=n,c=hC({delayMs:e,run:async()=>{const f=r;if(f===null)throw new Error("useProjection: scheduled with no inputs queued");const m=l.computeProjection(f);try{const p=await m;return l.tryApply(m.requestId)?p:null}catch(p){throw i({...t,loading:!1,error:vC(p)}),p}},publish:f=>{i(f===null?{...t,loading:!1}:{result:f,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(f){return a.add(f),()=>a.delete(f)},getSnapshot(){return t},push(f){r=f,t.result===null&&i({...t,loading:!0}),c.schedule()},flush(){c.flush()},dispose(){c.cancel(),a.clear()}}}function vC(e){return e instanceof Error?e.message:String(e)}function H0(e){const n=H.useMemo(()=>pC(),[]);H.useEffect(()=>()=>n.dispose(),[n]);const t=H.useMemo(()=>JSON.stringify(e),[e]);H.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=H.useCallback(i=>n.subscribe(i),[n]),r=H.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Oi({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:l}){const c=[a?r:void 0,l!==void 0?`${String(e)}-hint`:void 0].filter(f=>typeof f=="string").join(" ");return s.jsxs(s.Fragment,{children:[s.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":c===""?void 0:c,children:e}),l!==void 0&&s.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:l})]})}const yC={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},gC={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},bC={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},xC={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function SC({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var l;const i=c=>s.jsx("span",{"data-status-dot":!0,"aria-label":Kc(c,a),style:{background:Ic[c]??Ic.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return s.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[s.jsx("div",{style:{display:"flex"},children:s.jsx("span",{style:xC,children:y(((l=Hi.find(c=>c.id===e))==null?void 0:l.title)??{zh:"",en:""},a)})}),s.jsx("div",{"data-product-nav-row":!0,style:yC,children:n.map(c=>{const f=c.item.lessons.length>0&&c.item.reserved!==!0?c.target:void 0,m=c.progress.planned||c.item.reserved===!0||f===void 0,p=t!==void 0&&f!==void 0&&f.session===t.session&&f.unitIndex===t.unitIndex;return s.jsxs("button",{type:"button",disabled:m,"aria-current":p?"true":void 0,"aria-label":`${y(c.item.title,a)}：${Kc(c.progress.status,a)}`,onClick:()=>{f!==void 0&&r(f)},style:{...gC,...p?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:m?.55:1},children:[i(c.progress.status),s.jsxs("span",{style:bC,children:[y(c.item.title,a),c.item.reserved===!0?s.jsxs("span",{className:"menu-planned",children:[" ",y(b.menu.reserved,a)]}):null]})]},c.item.id)})})]})}function wC(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function TC({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:l,onSaveAs:c,saveError:f,lastSavedAt:m,filledCount:p}){const[w,g]=H.useState(!1),[T,x]=H.useState(!1),[_,M]=H.useState(""),[N,z]=H.useState("minor"),[R,A]=H.useState(""),[q,V]=H.useState(!1),[F,ee]=H.useState(""),[me,ce]=H.useState(""),Ze=((i==null?void 0:i.preparedByName)??"")==="",sn=()=>{M(n),z("minor"),A(""),ee((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),x(!0)},vn=()=>{if(Ze){ee((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),V(!0);return}l==null||l(),g(!0)},en=a?"2px 8px":"4px 10px",Re=a?6:8;return s.jsxs(s.Fragment,{children:[s.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Re,flexWrap:"wrap",marginTop:a?0:12},children:[s.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:y(b.reporting.notFilled,e)}),s.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[y(b.version.label,e)," ",t??"—"]}),r!==void 0&&s.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[y(b.home.totalProgress,e)," ",r,"%"]}),s.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Re,flexWrap:"nowrap",flex:"none"},children:[s.jsx("button",{type:"button","data-save-button":!0,onClick:vn,style:{fontSize:12,padding:en},children:y(b.version.save,e)}),s.jsx("button",{type:"button","data-saveas-button":!0,onClick:sn,style:{fontSize:12,padding:en},children:y(b.version.saveAs,e)}),m!=null&&m!==""&&s.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[y(b.version.lastSaved,e)," ",wC(m),p!=null?` · ${String(p)} ${y(b.version.filledUnit,e)}`:""]}),w&&!f&&s.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:y(b.version.saved,e)})]}),f!=null&&f!==""&&s.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[y(b.version.saveFailed,e),"：",f]})]}),T&&s.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":y(b.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.version.planName,e),s.jsx("input",{"data-saveas-name":!0,value:_,onChange:te=>M(te.currentTarget.value),placeholder:y(b.version.planName,e),style:{marginTop:2}})]}),s.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[s.jsx("legend",{children:y(b.version.revisionKind,e)}),s.jsxs("label",{style:{marginRight:12},children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:N==="minor",onChange:()=>z("minor")})," ",y(b.version.minor,e)]}),s.jsxs("label",{children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:N==="major",onChange:()=>z("major")})," ",y(b.version.major,e)]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.version.note,e),s.jsx("input",{"data-saveas-note":!0,value:R,onChange:te=>A(te.currentTarget.value),placeholder:y(b.version.notePlaceholder,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.reporting.preparedBy,e),s.jsx("input",{"data-saveas-person-name":!0,value:F,onChange:te=>ee(te.currentTarget.value),placeholder:y(b.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.planInfo.personTitle,e),s.jsx("input",{"data-saveas-person-title":!0,value:me,onChange:te=>ce(te.currentTarget.value),placeholder:y(b.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("p",{style:{fontSize:12,margin:0},children:[y(b.version.nextVersion,e),":"," ",s.jsx("strong",{"data-saveas-preview":!0,children:P2(t,N)})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{c==null||c({name:_,kind:N,note:R,preparedByName:F,preparedByTitle:me}),x(!1)},style:{fontSize:12,padding:en},children:y(b.version.confirm,e)}),s.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>x(!1),style:{fontSize:12,padding:en},children:y(b.version.cancel,e)})]})]}),q&&s.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":y(b.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsx("strong",{style:{fontSize:13},children:y(b.saveinfo.heading,e)}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:y(b.saveinfo.hint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.reporting.preparedBy,e),s.jsx("input",{"data-saveinfo-person-name":!0,value:F,onChange:te=>ee(te.currentTarget.value),placeholder:y(b.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(b.planInfo.personTitle,e),s.jsx("input",{"data-saveinfo-person-title":!0,value:me,onChange:te=>ce(te.currentTarget.value),placeholder:y(b.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{l==null||l({preparedByName:F,preparedByTitle:me}),V(!1),g(!0)},style:{fontSize:12,padding:en},children:y(b.version.confirm,e)}),s.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>V(!1),style:{fontSize:12,padding:en},children:y(b.version.cancel,e)})]})]})]})}const xi=1,Ba=3,ha="s1.11-opportunity-analysis",Ma="s1.12-pricing-model",Uy={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},EC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],tx=["renewalRate"],kr=["mainProduct","service","thirdParty"],ax=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],zC=[...new Set(ax.flatMap(e=>[...e.elementFields]))],jC=[...new Set(ax.flatMap(e=>[...e.streamFields??[]]))];function CC(e){return e.startsWith("product.stream.")}function Yt(e){return e!==null&&typeof e=="object"?e:{}}function yt(e){return typeof e=="string"?e:void 0}function NC(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function Vc(){return[{category:"mainProduct"}]}function _C(e){const n=Yt(e),t=NC(n.category)?n.category:"mainProduct",a=yt(n.name),r=yt(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function OC(e){const n=[];for(const t of kr){const a=Yt(e[t]);if(a.used===!1)continue;const r=yt(a.name),i=yt(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:Vc()}function If(e){const n=Yt(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(Ba,Math.max(xi,n.streamCount)):xi,a=Yt(n.streamWhy),r={1:"",2:"",3:""};for(const x of["1","2","3"]){const _=yt(a[x]);_!==void 0&&(r[x]=_)}const i=Yt(n.elements),l=["1","2","3"].some(x=>i[x]!==void 0),f=kr.some(x=>i[x]!==void 0)&&!l?OC(i):void 0,m={};for(const x of["1","2","3"]){const _=i[x];if(Array.isArray(_)){const M=_.slice(0,Ba).map(_C);m[x]=M.length>0?M:Vc()}else f!==void 0?m[x]=f.map(M=>({...M})):m[x]=Vc()}const p=Yt(n.pricingWhy);let w;for(const x of["1","2","3"]){const _=Yt(p[x]),M={};for(const N of kr){const z=Yt(_[N]),R=yt(z.positioning),A=yt(z.priceWhy)??R,q=yt(z.changeStrategy),V=yt(z.marginWhy),F=yt(z.channelWhy),ee=yt(z.modelWhy);A===void 0&&q===void 0&&V===void 0&&F===void 0&&ee===void 0||(M[N]={...A!==void 0?{priceWhy:A}:{},...q!==void 0?{changeStrategy:q}:{},...V!==void 0?{marginWhy:V}:{},...F!==void 0?{channelWhy:F}:{},...ee!==void 0?{modelWhy:ee}:{}})}Object.keys(M).length>0&&(w={...w??{},[x]:M})}const g=Yt(n.pricingWhyRs);let T;for(const x of["1","2","3"]){const _=Number(x),M=AC({elements:m},_),N=Yt(p[x]),z=V=>{for(const F of M){const ee=yt(Yt(N[F])[V]);if(ee!==void 0&&ee.trim()!=="")return ee}},R=Yt(g[x]),A=yt(R.priceWhy)??z("priceWhy"),q=yt(R.changeStrategy)??z("changeStrategy");(A!==void 0||q!==void 0)&&(T={...T??{},[x]:{...A!==void 0?{priceWhy:A}:{},...q!==void 0?{changeStrategy:q}:{}}})}return{streamCount:t,streamWhy:r,elements:m,...w!==void 0?{pricingWhy:w}:{},...T!==void 0?{pricingWhyRs:T}:{}}}function el(e,n){return e.elements[String(n)]??Vc()}function AC(e,n){const t=[];for(const a of el(e,n))t.includes(a.category)||t.push(a.category);return t}function Ro(e,n){return el(e,n).map((t,a)=>kr[Math.min(a,kr.length-1)])}function RC(e,n){const t=Math.min(Ba,Math.max(xi,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(l=>l.category)),i=kr.find(l=>!r.has(l))??"mainProduct";a.push({category:i})}return a}function MC(e,n,t){const a=el(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Ro(n,e);if(r.length===0)return!1;for(const i of jC){const l=`product.stream.${String(e)}.${i}`;if(t[l]===void 0)return!1}for(const i of r)for(const l of zC){const c=`product.stream.${String(e)}.element.${i}.${l}`;if(t[c]===void 0)return!1}return!0}function rx(e){const[n,t]=H.useState(()=>If(void 0)),[a,r]=H.useState(!0),[i,l]=H.useState(null);H.useEffect(()=>{let f=!0;return r(!0),Pc().then(()=>sc(e)).then(m=>{f&&(t(If(m==null?void 0:m.bundling)),r(!1),l(null))}).catch(m=>{f&&(r(!1),l(m instanceof Error?m.message:String(m)))}),()=>{f=!1}},[e]);const c=H.useCallback(f=>{const m=If(f);t(m),k0(e,{bundling:m}).then(()=>l(null)).catch(p=>l(p instanceof Error?p.message:String(p)))},[e]);return{bundling:n,loading:a,error:i,update:c}}function Ai({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return s.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Hy=e=>{let n;const t=new Set,a=(m,p)=>{const w=typeof m=="function"?m(n):m;if(!Object.is(w,n)){const g=n;n=p??(typeof w!="object"||w===null)?w:Object.assign({},n,w),t.forEach(T=>T(n,g))}},r=()=>n,c={setState:a,getState:r,getInitialState:()=>f,subscribe:m=>(t.add(m),()=>t.delete(m))},f=n=e(a,r,c);return c},DC=e=>e?Hy(e):Hy;function kC(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function uc(e){return kC(e.values,e.saved)}function BC(e){const n=[["online",["onlineOwn","onlineThird"]],["store",["storeOwn","storeThird"]]];for(const t of[1,2,3])for(const[a,[r,i]]of n){const l=`gtm.stream.${t}.channelMix.${a}`,c=`gtm.stream.${t}.channelMix.${r}`,f=`gtm.stream.${t}.channelMix.${i}`;e[l]===!0&&!(c in e)&&!(f in e)&&(e[c]=!0,e[f]=!0)}}function UC(e){return DC()((t,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},l=()=>{i(),r=setTimeout(()=>{r=null;const c=a();!c.loading&&uc(c)&&c.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(c,f){const m={...a().values,[c]:f};t({values:m}),l()},reset(c){const{values:f,saved:m}=a();if(!(c in f))return;const p={...f};c in m?p[c]=m[c]:delete p[c],t({values:p})},async load(){try{await Pc();const c=await je.plans.get(e),f={...(c==null?void 0:c.values)??{}};BC(f);const m={...f,...a().values};t({values:m,saved:f,loading:!1,error:null,lastSavedAt:(c==null?void 0:c.updatedAt)??null})}catch(c){t({loading:!1,error:c instanceof Error?c.message:String(c)})}},async save(){const{planId:c,loading:f}=a();if(!f){i();try{let m=0;for(;uc(a())&&m<50;){const p=a().values;await Yz(c,p),t({saved:{...p},error:null,lastSavedAt:new Date().toISOString()}),m+=1}}catch(m){throw t({error:m instanceof Error?m.message:String(m)}),m}}},flushPending(){i();const c=a();!c.loading&&uc(c)&&c.save().catch(()=>{})}}})}function HC(e){const n=H.useMemo(()=>UC(e),[e]);H.useEffect(()=>{n.getState().load()},[n]);const t=H.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,flushPending:n.getState().flushPending,dirty:uc(t),loading:t.loading,error:t.error,lastSavedAt:t.lastSavedAt}}function LC({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:l,maxLabel:c,disabled:f=!1}){return s.jsxs("div",{className:"slider-row",children:[s.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:f,onChange:m=>i(Number(m.currentTarget.value)),"aria-valuetext":String(r)}),s.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[l,s.jsx("span",{className:"slider-bounds-sep",children:" → "}),c]})]})}function $C(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return qC(a/100);default:return 1}}function qC(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Br(e){e.currentTarget.select()}const YC=[1,3,6,12,24];function ix(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function PC(e,n){return ix(e)?`${n}-input-term1`:`${n}-input`}function mo({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,noSlider:l=!1,dense:c=!1}){const f=H.useId(),m=PC(e,f),p=`${f}-hint`,w=`${f}-error`,g=a.filter(N=>N.level==="error"),T=a.filter(N=>N.level==="warning"),[x,_]=e.validRange??[void 0,void 0],M=x!==void 0&&_!==void 0&&typeof n=="number";return s.jsxs("div",{"data-driver-id":e.id,className:["field",c?"field-dense":"",g.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("div",{className:"field-head",children:s.jsx("label",{className:"field-label",htmlFor:m,children:i??y(e.label,t)})}),s.jsx("p",{className:"field-question",children:y(e.question,t)}),s.jsx(IC,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[x!==void 0?p:"",g.length>0?w:""].filter(Boolean).join(" ")}),M&&!l&&s.jsx(LC,{id:`${f}-slider`,min:x,max:_,step:$C(e.unit,x,_),value:typeof n=="number"?n:x,onChange:r,minLabel:yr(x,e,t),maxLabel:yr(_,e,t)}),x!==void 0&&_!==void 0&&s.jsxs("p",{id:p,className:"hint",children:[y(b.form.range,t),": ",yr(x,e,t)," –"," ",yr(_,e,t)]}),s.jsxs("div",{id:w,className:"field-messages",role:"status","aria-live":"polite",children:[g.map(N=>s.jsx("p",{className:"msg-error",children:y(N.message,t)},N.ruleId)),T.map(N=>s.jsx("p",{className:"msg-warning",children:y(N.message,t)},N.ruleId))]})]})}function IC({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:l}){var c,f,m,p;if(ix(e))return s.jsx(KC,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:l});switch(e.unit){case"enum":return s.jsx("select",{id:n,value:String(a),"aria-describedby":l||void 0,onChange:w=>i(w.currentTarget.value),children:(e.enumValues??[]).map(w=>s.jsx("option",{value:w,children:w},w))});case"boolean":return s.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":l||void 0,onChange:w=>i(w.currentTarget.checked)});case"text":return s.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":l||void 0,onChange:w=>i(w.currentTarget.value)});default:{if(e.unit==="percent"){const w=typeof a=="number"?a:Number.NaN,g=Number.isFinite(w)?String(Math.round(w*1e8)/1e6):"",T=x=>x===void 0?void 0:Math.round(x*1e8)/1e6;return s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Br,value:g,min:T((c=e.validRange)==null?void 0:c[0]),max:T((f=e.validRange)==null?void 0:f[1]),step:1,"aria-describedby":l||void 0,onChange:x=>{const _=x.currentTarget.valueAsNumber;i(Number.isNaN(_)?_:_/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return s.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Br,value:typeof a=="number"?a:"",min:(m=e.validRange)==null?void 0:m[0],max:(p=e.validRange)==null?void 0:p[1],step:e.unit==="ratio"?.01:1,"aria-describedby":l||void 0,onChange:w=>i(w.currentTarget.valueAsNumber)})}}}function KC({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:l}){const[c,f]=e.validRange??[1,60],m=typeof a=="number"?a:Number(a),p=Number.isFinite(m)?m:c,w=YC.filter(z=>z>=c&&z<=f),g=w.includes(p),T=`${t}-term`,x=`${t}-term-other`,[_,M]=H.useState(!1),N=_||!g;return s.jsxs("div",{className:"term-control",children:[s.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":y(e.label,r),children:w.map((z,R)=>s.jsxs("label",{className:"term-choice",htmlFor:R===0?n:`${t}-term${z}`,children:[s.jsx("input",{id:R===0?n:`${t}-term${z}`,type:"radio",name:T,value:z,checked:!N&&p===z,onChange:()=>{M(!1),i(z)}}),s.jsx("span",{className:"term-choice-text",children:z})]},z))}),s.jsxs("div",{className:"term-escape",children:[s.jsxs("label",{className:"term-escape-label",htmlFor:x,children:[s.jsx("input",{id:x,type:"radio",name:T,checked:N,onChange:()=>M(!0)}),s.jsx("span",{children:y(b.form.other,r)})]}),s.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:Br,min:c,max:f,step:1,value:N?p:"",disabled:!N,"aria-label":`${y(b.form.other,r)} — ${y(b.form.range,r)} ${c}–${f}`,"aria-describedby":l||void 0,onChange:z=>i(z.currentTarget.valueAsNumber)}),s.jsx("span",{className:"hint","aria-hidden":"true",children:y(b.form.monthsSuffix,r)})]})]})}function yr(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function Sl(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const l=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(s.jsx("code",{className:"md-code",children:r.slice(1,-1)},l));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(s.jsx("strong",{children:r.slice(2,-2)},l));return}r!==""&&t.push(r)}),t}function Ly(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function VC(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function GC({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const l=/^(#{1,6})\s+(.*)$/.exec(i);if(l!==null){const m=Math.min(l[1].length+1,6),p=`h-${String(a)}`,w=Sl(l[2],p);t.push(m===2?s.jsx("h3",{children:w},p):m===3?s.jsx("h4",{children:w},p):s.jsx("h5",{children:w},p)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&VC(n[a+1].trim())){const m=Ly(i);a+=2;const p=[];for(;a<n.length&&n[a].trim().startsWith("|");)p.push(Ly(n[a].trim())),a+=1;const w=`t-${String(a)}`;t.push(s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsx("tr",{children:m.map((g,T)=>s.jsx("th",{scope:"col",children:Sl(g,`${w}-h${String(T)}`)},`${w}-h${String(T)}`))})}),s.jsx("tbody",{children:p.map((g,T)=>s.jsx("tr",{children:g.map((x,_)=>s.jsx("td",{children:Sl(x,`${w}-r${String(T)}c${String(_)}`)},`${w}-r${String(T)}c${String(_)}`))},`${w}-r${String(T)}`))})]})},w));continue}if(/^[-*]\s+/.test(i)){const m=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)m.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const p=`l-${String(a)}`;t.push(s.jsx("ul",{children:m.map((w,g)=>s.jsx("li",{children:Sl(w,`${p}-${String(g)}`)},`${p}-${String(g)}`))},p));continue}const c=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)c.push(n[a].trim()),a+=1;const f=`p-${String(a)}`;t.push(s.jsx("p",{children:Sl(c.join(" "),f)},f))}return s.jsx("div",{className:"prose",children:t})}function sx({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=H.useState(!1),[l,c]=H.useState({}),[f,m]=H.useState({});return H.useEffect(()=>{if(!r){c({}),m({});return}let p=!1;return(async()=>{const w={},g={};for(const T of e){const x=await Y2(T.id);x!==void 0&&(w[T.id]=x);const _=await ct(T.id);_!==void 0&&(g[T.id]=_)}p||(c(w),m(g))})(),()=>{p=!0}},[r,e.map(p=>p.id).join("|")]),H.useEffect(()=>{if(!r)return;const p=w=>{w.key==="Escape"&&i(!1)};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[r]),e.length===0?null:s.jsxs("span",{className:"lesson-balloon",children:[s.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(p=>!p),children:y(b.teaching.button,t)}),r&&s.jsxs("div",{role:"dialog","aria-label":y(b.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[s.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":y(b.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:y(b.teaching.closeGlyph,t)}),e.map(p=>{const w=n[p.id]??"todo";return s.jsxs("section",{"data-lesson-id":p.id,children:[s.jsx("h3",{children:y(p.title,t)}),s.jsxs("p",{className:"hint",children:[p.runtimeMinutes," ",y(b.unit.runtime,t)," ·"," ",y(b.unit.outcome,t)]}),s.jsx("p",{children:y(p.learningOutcome,t)}),s.jsx(GC,{source:l[p.id]??p.body}),s.jsxs("div",{className:"mark-row",children:[s.jsx(Oi,{onClick:()=>a(p.id,"read"),children:y(b.unit.markRead,t)}),s.jsx(Oi,{onClick:()=>a(p.id,"done"),children:y(b.unit.markDone,t)}),(w==="read"||w==="done")&&s.jsx("span",{className:"hint",children:y(w==="done"?b.unit.done:b.unit.read,t)})]})]},p.id)}),s.jsx("div",{className:"mark-row",children:(()=>{const p=e.map(w=>f[w.id]).find(w=>w!==void 0);return s.jsx("button",{type:"button","data-video-slot":!0,disabled:p===void 0,onClick:()=>{p!==void 0&&xd(p)},children:y(b.teaching.videoSlot,t)})})()})]})]})}function Ur(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function xm(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function QC(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=Ur(r.id),l=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;l!==a&&(t.length>0&&n.push(t),t=[],a=l),t.push(r)}return t.length>0&&n.push(t),n}function ZC(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function lx(e,n){if(e.length===0)return"";const t=e.map(f=>y(f.label,n));let a=t.reduce((f,m)=>ZC(f,m),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const l=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));l>0&&(a=a.slice(0,l));const c=a.lastIndexOf(" ");return c>0&&(a=a.slice(0,c)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function XC({values:e,width:n=96,height:t=28}){const a=e.filter(T=>typeof T=="number"&&Number.isFinite(T));if(a.length===0)return null;const r=Math.min(0,...a),l=Math.max(0,...a)-r||1,c=2,f=t-3,m=f-c,p=f-(0-r)/l*m,w=n/e.length,g=w*.6;return s.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:e.map((T,x)=>{if(typeof T!="number"||!Number.isFinite(T))return null;const _=f-(T-r)/l*m,M=Math.min(_,p),N=Math.abs(p-_);return s.jsx("rect",{x:Number((x*w+(w-g)/2).toFixed(1)),y:Number(M.toFixed(1)),width:Number(g.toFixed(1)),height:Number(N.toFixed(1)),fill:"currentColor"},x)})})}function L0({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:l,teaching:c}){const f=l??lx(e.drivers,a),m=QC(e),p=e.drivers[0].question,w=e.drivers.map(T=>{const x=t==null?void 0:t[T.id];return typeof x=="number"&&Number.isFinite(x)?x:void 0}),g=(c==null?void 0:c.lessonsFor(e.drivers.map(T=>T.id)))??[];return s.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[s.jsxs("div",{className:"field-head",children:[s.jsx("span",{className:"field-label",children:f}),g.length>0&&c!==void 0&&s.jsx(sx,{lessons:g,progress:c.progress,lang:a,onMark:c.onMark})]}),s.jsx("p",{className:"field-question",children:y(p,a)}),s.jsx(XC,{values:w}),s.jsx("div",{className:"series-cells",children:m.map((T,x)=>{const _=T[0],M=Ur(_.id),N=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return s.jsxs("div",{className:"series-group",children:[s.jsx("span",{className:"series-year",children:y(b.summary.yearN,a).replace("{n}",String(N))}),s.jsx("div",{className:"series-cells-row",children:T.map(z=>s.jsx(WC,{driver:z,value:n[z.id]??FC(z),lang:a,violations:r.filter(R=>R.driverId===z.id),onChange:R=>i(z.id,R)},z.id))})]},`group-${String(x)}`)})})]})}function FC(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function WC({driver:e,value:n,lang:t,violations:a,onChange:r}){const l=`${H.useId()}-error`,[c,f]=e.validRange??[void 0,void 0],m=a.filter(x=>x.level==="error"),p=a.filter(x=>x.level==="warning"),w=Ur(e.id),g=(w==null?void 0:w.kind)==="quarter"?y(b.form.quarterCol,t).replace("{n}",String(w.n)):void 0,T=c!==void 0&&f!==void 0?`${y(b.form.range,t)}: ${yr(c,e,t)} – ${yr(f,e,t)}`:void 0;return s.jsxs("div",{"data-driver-id":e.id,className:["series-cell",m.length>0?"field-error":""].filter(Boolean).join(" "),children:[g!==void 0&&s.jsx("span",{className:"series-sub","aria-hidden":"true",children:g}),e.unit==="percent"?s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:typeof n=="number"?String(Math.round(n*1e8)/1e6):"","aria-label":y(e.label,t),"aria-describedby":m.length>0||p.length>0?l:void 0,title:T,min:c===void 0?void 0:Math.round(c*1e8)/1e6,max:f===void 0?void 0:Math.round(f*1e8)/1e6,step:1,onChange:x=>{const _=x.currentTarget.valueAsNumber;r(Number.isNaN(_)?_:_/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:typeof n=="number"?n:"","aria-label":y(e.label,t),"aria-describedby":m.length>0||p.length>0?l:void 0,title:T,min:c,max:f,step:e.unit==="ratio"?.01:1,onChange:x=>r(x.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[m.map(x=>s.jsx("p",{className:"msg-error",children:y(x.message,t)},x.ruleId)),p.map(x=>s.jsx("p",{className:"msg-warning",children:y(x.message,t)},x.ruleId))]})]})}function ci({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:l,teaching:c,dense:f=!1}){return e.length===0?null:s.jsx(s.Fragment,{children:e.map(m=>m.kind==="series"?s.jsx(L0,{series:m.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:l==null?void 0:l(m.series.drivers[0].id),teaching:c},m.series.base):s.jsxs("div",{className:"field-row",children:[s.jsx(mo,{driver:m.driver,value:n[m.driver.id]??JC(m.driver),lang:a,violations:r.filter(p=>p.driverId===m.driver.id),onChange:p=>i(m.driver.id,p),displayLabel:l==null?void 0:l(m.driver.id),dense:f}),!f&&c!==void 0&&(()=>{const p=c.lessonsFor([m.driver.id]);return p.length>0?s.jsx(sx,{lessons:p,progress:c.progress,lang:a,onMark:c.onMark}):null})()]},m.driver.id))})}function JC(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function po(e,n){const t=new Map;for(const i of n){const l=xm(i.id),c=t.get(l);c!==void 0?c.push(i):t.set(l,[i])}const a=[],r=new Set;for(const i of e){const l=xm(i.id);if(r.has(l))continue;const c=t.get(l);c!==void 0&&c.length>=2&&Ur(i.id)!==void 0?(r.add(l),a.push({kind:"series",series:{base:l,drivers:[...c].sort((f,m)=>{const p=w=>{const g=Ur(w);return g===void 0?0:g.kind==="quarter"?g.n:1e3+g.n};return p(f.id)-p(m.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function eN(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function $y({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const l="advanced-heading",c=e.map(f=>({kind:"single",driver:f}));return s.jsxs("details",{className:"advanced",children:[s.jsxs("summary",{id:l,className:"advanced-summary",children:[y(b.form.advanced,t),s.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),s.jsx("p",{className:"hint",children:y(b.form.advancedHint,t)}),s.jsx(ci,{rows:c,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function wl(e){return`product.stream.${e}.name`}const qy=[{category:"mainProduct"}];function Kf(e,n){var t;return e.length<=xi?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function nN(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(y(b.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(y(b.revenue.validationWhy,n)),t}function Ou({lang:e,title:n,hint:t,children:a}){const[r,i]=H.useState(!1);return s.jsxs("div",{className:"question",children:[s.jsxs("div",{className:"question-head",children:[s.jsx("p",{className:"question-title",children:n}),s.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(l=>!l),children:y(b.teaching.button,e)})]}),s.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&s.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[s.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":y(b.teaching.close,e),onClick:()=>i(!1),children:y(b.teaching.closeGlyph,e)}),s.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:y(b.teaching.videoSlot,e)}),s.jsx("p",{className:"hint",children:y(b.revenue.tutorialPlaceholder,e)})]}),a]})}function tN({planId:e,lang:n,values:t,onChange:a,bundlingState:r,unfilledStreams:i}){const l=rx(e),{bundling:c,loading:f,update:m}=r??l,[p,w]=H.useState(1),[g,T]=H.useState(0),[x,_]=H.useState(null),[M,N]=H.useState({}),z=c.streamCount,R=Array.from({length:z},(W,de)=>de+1),A=Math.min(p,z),q=el(c,A),V=Math.min(g,q.length-1),F=q[V],ee=W=>{m({...c,streamWhy:{...c.streamWhy,[String(A)]:W}})},me=W=>{m({...c,elements:{...c.elements,[String(A)]:W}})},ce=(W,de)=>{me(q.map((K,re)=>re===W?{...K,...de}:K))},Ze=()=>{if(z>=Ba)return;_(null);const W=z+1,de=String(W);m({...c,streamCount:W,streamWhy:{...c.streamWhy,[de]:""},elements:{...c.elements,[de]:qy.map(re=>({...re}))}});const K=wl(W);N(re=>({...re,[K]:""})),a(K,""),w(W),T(0)},sn=W=>{if(z<=xi)return;const de=z-1,K=String(W);m({...c,streamCount:de,streamWhy:{...c.streamWhy,[K]:""},elements:{...c.elements,[K]:qy.map(ge=>({...ge}))}});const re=wl(W);N(ge=>({...ge,[re]:""})),a(re,""),w(ge=>Math.min(ge,de)),T(0),_(null)},vn=()=>{q.length>=Ba||(_(null),me(RC(q,q.length+1)),T(q.length))},en=W=>{Kf(q,W)||(me(q.filter((de,K)=>K!==W)),T(de=>Math.max(0,Math.min(de,q.length-2))),_(null))},Re=nN(q,n),te=W=>{const de=wl(W);if(de in M)return M[de]??"";const K=t[de];return typeof K=="string"?K:""},he=te(A).trim();return s.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":ha,"data-ready":f?"false":"true",children:[s.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:s.jsx(Ou,{lang:n,title:y(b.revenue.createTitle,n),hint:y(b.revenue.createHint,n),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:z>=Ba,onClick:Ze,children:y(b.revenue.addRS,n)}),s.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:R.map(W=>{const de=y(b.bundling.streamTab,n).replace("{n}",String(W)),K=te(W).trim(),re=(x==null?void 0:x.kind)==="stream"&&x.slot===W;return s.jsxs("span",{className:"rs-tab-wrap",children:[s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":W,"aria-selected":W===A,onClick:()=>{w(W),T(0),_(null)},children:[(i==null?void 0:i[W])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),K.length>0?K:de]}),s.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":W,"aria-label":y(b.revenue.deleteRS,n),title:y(b.revenue.deleteRS,n),disabled:z<=xi,onClick:()=>{z>xi&&_({kind:"stream",slot:W})},children:"×"}),re&&s.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":W,children:[s.jsx("span",{className:"rs-bubble-msg",children:y(b.revenue.deleteRS,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>sn(W),children:y(b.revenue.confirmDelete,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>_(null),children:y(b.version.cancel,n)})]})]},W)})})]})})}),s.jsxs("fieldset",{className:"bundling-stream","data-stream-section":A,children:[s.jsx("legend",{children:he.length>0?he:y(b.bundling.streamTab,n).replace("{n}",String(A))}),s.jsx("div",{"data-stream-name-question":!0,children:s.jsx(Ou,{lang:n,title:y(b.bundling.streamName,n),hint:y(b.revenue.nameHint,n),children:s.jsx("input",{type:"text","data-driver-id":wl(A),"data-stream-field":"name",value:te(A),placeholder:y(b.bundling.streamNamePlaceholder,n),onChange:W=>{const de=wl(A);N(K=>({...K,[de]:W.target.value})),a(de,W.target.value)}})})}),s.jsx("div",{"data-stream-why-question":!0,children:s.jsx(Ou,{lang:n,title:y(b.revenue.valueProp,n),hint:y(b.revenue.whyHint,n),children:s.jsx("textarea",{"data-stream-field":"why",value:c.streamWhy[String(A)]??"",placeholder:y(b.revenue.valuePropPlaceholder,n),onChange:W=>ee(W.target.value)})})}),s.jsx("div",{"data-component-question":!0,children:s.jsx(Ou,{lang:n,title:y(b.revenue.componentHeading,n),hint:y(b.revenue.componentHint,n),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:q.length>=Ba,onClick:vn,children:y(b.revenue.addComponent,n)}),s.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:q.map((W,de)=>s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${A}.${de+1}`,"aria-selected":de===V,onClick:()=>{T(de),_(null)},children:[s.jsx("span",{className:"cat-dot","data-cat-dot":W.category,"aria-hidden":"true"}),y(b.revenue.componentTab,n).replace("{i}",String(de+1))]},de))})]})})}),F!==void 0&&s.jsxs("div",{className:"bundling-entry","data-component-entry":`${A}.${V+1}`,children:[s.jsxs("div",{className:"bundling-entry-head",children:[s.jsx("span",{className:"bundling-entry-no",children:V+1}),s.jsx("select",{"data-component-category":!0,value:F.category,onChange:W=>ce(V,{category:W.target.value}),children:kr.map(W=>s.jsx("option",{value:W,children:y(b.bundling.elements[W],n)},W))}),s.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":y(b.revenue.deleteComponent,n),title:y(b.revenue.deleteComponent,n),disabled:Kf(q,V),onClick:()=>{Kf(q,V)||_({kind:"component",slot:V})},children:"×"}),(x==null?void 0:x.kind)==="component"&&x.slot===V&&s.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[s.jsx("span",{className:"rs-bubble-msg",children:y(b.revenue.deleteComponent,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>en(V),children:y(b.revenue.confirmDelete,n)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>_(null),children:y(b.version.cancel,n)})]})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:y(b.revenue.entryName,n)}),s.jsx("input",{type:"text","data-component-name":!0,value:F.name??"",placeholder:y(b.bundling.elementNamePlaceholder,n),onChange:W=>ce(V,{name:W.target.value})})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:y(b.revenue.entryWhy,n)}),s.jsx("textarea",{"data-component-why":!0,value:F.why??"",placeholder:y(b.revenue.entryWhyPlaceholder,n),onChange:W=>ce(V,{why:W.target.value})})]})]}),s.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:Re.map(W=>s.jsx("p",{className:"validation",children:W},W))})]})]})}const ei="product.capex.method",aN="product.capex.pctOfRevenue",rN="product.capex.floor",iN="product.capex.manual";function sN({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const x of e)x.kind==="single"?l.set(x.driver.id,x.driver):x.series.base===iN&&(c=x.series);const f=l.get(ei),m=l.get(aN),p=l.get(rN),w=String(n[ei]??"N")!=="Y",g=r.filter(x=>x.driverId===ei&&x.level==="error"),T=r.filter(x=>x.driverId===ei&&x.level==="warning");return s.jsxs("div",{"data-capex-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":ei,"data-capex-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:y(f.label,a)})}),s.jsx("p",{className:"field-question",children:y(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":y(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:w,onChange:()=>i(ei,"N")}),s.jsx("span",{children:y(b.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!w,onChange:()=>i(ei,"Y")}),s.jsx("span",{children:y(b.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[g.map(x=>s.jsx("p",{className:"msg-error",children:y(x.message,a)},x.ruleId)),T.map(x=>s.jsx("p",{className:"msg-warning",children:y(x.message,a)},x.ruleId))]})]}),w?s.jsxs(s.Fragment,{children:[m!==void 0&&s.jsx(mo,{driver:m,value:n[m.id]??m.default,lang:a,violations:r.filter(x=>x.driverId===m.id),onChange:x=>i(m.id,x),noSlider:!0}),p!==void 0&&s.jsx(mo,{driver:p,value:n[p.id]??p.default,lang:a,violations:r.filter(x=>x.driverId===p.id),onChange:x=>i(p.id,x),noSlider:!0})]}):c!==void 0&&s.jsx(L0,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:y(b.capex.budgetHeading,a)})]})}function lN(e){return`product.stream.${e}.name`}function oN(e,n,t){const a=n[lN(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:y(b.bundling.streamTab,t).replace("{n}",String(e))}function uN(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:y(b.bundling.elements[e.category],n)}function cN({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return s.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":y(b.tree.ariaLabel,t),children:[s.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:y(b.tree.root,t)}),s.jsx("div",{className:"revenue-tree-card",children:s.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const l=(e==null?void 0:e.elements[String(i)])??[];return s.jsxs("li",{"data-tree-stream":i,children:[s.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:oN(i,n,t)}),s.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:l.map((c,f)=>s.jsx("li",{"data-tree-element":c.category,children:s.jsx("span",{className:"revenue-tree-node",children:uN(c,t)})},`${c.category}-${f}`))})]},i)})})}),s.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:kr.map(i=>s.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[s.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),y(b.bundling.elements[i],t)]},i))})]})}function ox({streams:e,active:n,names:t,lang:a,onSelect:r,unfilled:i}){return s.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":y(b.bundling.streamTablistAria,a),children:e.map(l=>{var c;return s.jsxs("button",{type:"button",role:"tab","data-stream-tab":l.index,"aria-selected":l.index===n,disabled:l.locked===!0,title:l.locked===!0?y(b.bundling.streamLocked,a):void 0,onClick:()=>r(l.index),style:{opacity:l.locked===!0?.55:1},children:[(i==null?void 0:i[l.index])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((c=t==null?void 0:t[l.index])==null?void 0:c.trim())||y(b.bundling.streamTab,a).replace("{n}",String(l.index))]},l.index)})})}const Yy=[1,2,3,4,5];function Py(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function dN(e,n){const t=Ur(e.id),a=Ur(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function fN(e){var a;const n=new Map;for(const r of e){if(((a=Ur(r.id))==null?void 0:a.kind)!=="year")continue;const i=xm(r.id),l=n.get(i);l!==void 0?l.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(dN)});return t}function hN(e,n=bd){const t=Yy.map(()=>{});for(const a of fN(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Py(e[r]);if(i===void 0)continue;let l=1;return Yy.map(c=>{if(c>=2){const f=Py(e[`${a.base}.${String(c)}`]);f!==void 0&&(l*=1+f)}return i*l})}return t}const Iy={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Zi=300,ni=150,mt={left:42,right:12,top:10,bottom:36},Ky=[1,2,3,4,5];function Li(e){const n=e>0?e:1;return[0,.25,.5,.75,1].map(t=>t*n)}const mN=e=>`${Math.round(e*100)}%`;function ux(e,n,t){return e.map((a,r)=>a===void 0?null:`${n(r).toFixed(1)},${t(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function pN({kind:e,lines:n,lang:t,yTitle:a,yTick:r}){const i=n.filter(x=>x.points.some(_=>_!==void 0)),l=Math.max(...i.flatMap(x=>x.points.filter(_=>_!==void 0)),0),c=l>0?l:1,f=r??(x=>String(Math.round(x))),m=Zi-mt.left-mt.right,p=ni-mt.top-mt.bottom,w=mt.top+p,g=x=>mt.left+x*m/(Ky.length-1),T=x=>w-x/c*p;return s.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":y(b.bundling.chartAria,t),children:i.length===0?s.jsx("p",{className:"hint","data-chart-empty":!0,children:y(b.bundling.chartEmpty,t)}):s.jsxs(s.Fragment,{children:[s.jsxs("svg",{viewBox:`0 0 ${Zi} ${ni}`,width:Zi,height:ni,role:"img",children:[Li(l).map((x,_)=>s.jsxs("g",{children:[s.jsx("line",{x1:mt.left,x2:Zi-mt.right,y1:T(x),y2:T(x),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:mt.left-6,y:T(x)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:f(x)})]},_)),s.jsx("line",{x1:mt.left,x2:Zi-mt.right,y1:w,y2:w,stroke:"#d1d5db",strokeWidth:1}),i.map(x=>s.jsx("polyline",{"data-chart-line":x.elementKey,...e==="grossMargin"?{"data-gm-line":x.elementKey}:{},fill:"none",stroke:Iy[x.elementKey]??"#64748b",strokeWidth:2,points:ux(x.points,g,T)},x.elementKey)),Ky.map((x,_)=>s.jsx("text",{x:g(_),y:ni-mt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${x}`},x)),s.jsx("text",{x:Zi/2,y:ni-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(b.pricing.axisYear,t)}),a!==void 0&&s.jsx("text",{transform:`rotate(-90 ${mt.left-32} ${ni/2})`,x:mt.left-32,y:ni/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),s.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(x=>s.jsxs("li",{"data-legend-item":x.elementKey,children:[s.jsx("span",{className:"chart-swatch","data-gm-swatch":x.elementKey,...x.elementKey.startsWith("stream-")?{}:{style:{background:Iy[x.elementKey]??"#64748b"}},"aria-hidden":"true"}),x.label]},x.elementKey))})]})})}const vN=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],yN=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],gN=["resellerDiscount","onlineCommission","storeCommission"],bN=["contractTerm"],xN=["price","margin","channel","model"],SN={price:b.pricing.groupPrice,margin:b.pricing.groupMargin,channel:b.pricing.groupChannel,model:b.pricing.groupModel};function wN({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:l,onSelectStream:c,sessionDrivers:f,unfilledStreams:m}){var ae,En,Et;const p=i.bundling,w=t??{},g=H.useMemo(()=>{const pe=[];for(let ye=1;ye<=Ba;ye+=1){const ke=ye;pe.push({index:ke,complete:MC(ke,p,w),locked:ke>p.streamCount})}return pe},[p,w]),T=Math.min(l,p.streamCount),x=H.useMemo(()=>{const pe={};for(let ye=1;ye<=Ba;ye+=1){const ke=n[`product.stream.${String(ye)}.name`];typeof ke=="string"&&ke.trim().length>0&&(pe[ye]=ke)}return pe},[n]),_=el(p,T),M=Ro(p,T),[N,z]=H.useState(0),R=Math.min(N,Math.max(0,_.length-1)),A=M[R]??"mainProduct",[q,V]=H.useState("price"),F=H.useMemo(()=>new Map(f.map(pe=>[pe.id,pe])),[f]),ee=`product.stream.${String(T)}.element.${A}.`,me=`product.stream.${String(T)}.`,ce=pe=>{var ye;return((ye=pe.name)==null?void 0:ye.trim())||y(b.bundling.elements[pe.category],e)},Ze=pe=>{const ye=n[`product.stream.${String(pe)}.name`];return typeof ye=="string"&&ye.trim().length>0?ye.trim():y(b.bundling.streamTab,e).replace("{n}",String(pe))},sn=pe=>{const ye=M.indexOf(pe),ke=ye>=0?_[ye]:void 0;return ke!==void 0?ce(ke):y(b.bundling.elements[pe],e)},vn=pe=>{if(pe===`${me}renewalRate`)return Ze(T);const ye=".element.",ke=pe.indexOf(ye);if(ke<0)return;const ne=pe.slice(ke+ye.length),De=ne.slice(0,ne.indexOf("."));if(De!=="")return`${Ze(T)}-${sn(De)}`},en=pe=>po(pe.map(ye=>F.get(`${ee}${ye}`)).filter(ye=>ye!==void 0),f),Re=en(vN),te=en(yN),he=en(gN),W=M[0]??"mainProduct",de=`product.stream.${String(T)}.element.${W}.`,K=po([`${de}${bN[0]}`,`${me}${tx[0]}`].map(pe=>F.get(pe)).filter(pe=>pe!==void 0),f),re=(pe,ye)=>{if(r(pe,ye),pe===`${de}contractTerm`)for(const ke of M)ke!==W&&r(`product.stream.${String(T)}.element.${ke}.contractTerm`,ye)},ge=((En=(ae=p.pricingWhy)==null?void 0:ae[String(T)])==null?void 0:En[A])??{},Ie=(pe,ye)=>{const ke=String(T),ne=p.pricingWhy??{},De=ne[ke]??{};i.update({...p,pricingWhy:{...ne,[ke]:{...De,[A]:{...De[A],[pe]:ye}}}})},qe=(pe,ye)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:y(ye,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":`${String(T)}.${A}`,value:ge[pe]??"",onChange:ke=>Ie(pe,ke.currentTarget.value)})]}),nn=((Et=p.pricingWhyRs)==null?void 0:Et[String(T)])??{},qn=(pe,ye)=>{const ke=String(T),ne=p.pricingWhyRs??{};i.update({...p,pricingWhyRs:{...ne,[ke]:{...ne[ke],[pe]:ye}}})},fn=(pe,ye)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:y(ye,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":String(T),value:nn[pe]??"",onChange:ke=>qn(pe,ke.currentTarget.value)})]}),rt={values:n,filled:w,lang:e,violations:a,labelFor:vn};return s.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:y(b.pricing.levelStreams,e)}),s.jsx(ox,{streams:g,active:T,names:x,lang:e,onSelect:c,unfilled:m}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:y(b.pricing.levelComponents,e)}),s.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":y(b.pricing.componentTablistAria,e),children:_.map((pe,ye)=>s.jsxs("button",{type:"button",role:"tab","data-component-tab":String(ye),"data-component-tab-category":pe.category,"aria-selected":ye===R,disabled:q==="model",title:q==="model"?y(b.pricing.sharedNote,e):void 0,onClick:()=>z(ye),children:[s.jsx("span",{className:"cat-dot","data-cat-dot":pe.category,"aria-hidden":"true"}),ce(pe)]},`${pe.category}-${String(ye)}`))}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:y(b.pricing.levelPricing,e)}),s.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":y(b.pricing.groupTablistAria,e),children:xN.map(pe=>s.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":pe,"aria-selected":pe===q,onClick:()=>V(pe),children:y(SN[pe],e)},pe))}),s.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":A,"data-pricing-group":q,role:"tabpanel",children:[q==="price"&&s.jsxs(s.Fragment,{children:[s.jsx(ci,{rows:Re,onChange:r,...rt}),fn("priceWhy",b.pricing.whyPrice),fn("changeStrategy",b.pricing.whyChange)]}),q==="margin"&&s.jsxs(s.Fragment,{children:[s.jsx(ci,{rows:te,onChange:r,...rt}),qe("marginWhy",b.pricing.whyMargin)]}),q==="channel"&&s.jsxs(s.Fragment,{children:[s.jsx(ci,{rows:he,onChange:r,...rt}),qe("channelWhy",b.pricing.whyChannel)]}),q==="model"&&s.jsxs(s.Fragment,{children:[s.jsx(ci,{rows:K,onChange:re,...rt}),s.jsx("p",{"data-shared-note":!0,className:"hint",children:y(b.pricing.sharedNote,e)}),qe("modelWhy",b.pricing.whyModel)]})]})]})}const cc=[1,2,3,4,5];function TN(e,n,t){const a=Ro(n,t);return cc.map(r=>{const i=[];for(const l of a){const c=e[`product.stream.${String(t)}.element.${l}.grossMargin.${String(r)}`];typeof c=="number"&&Number.isFinite(c)&&i.push(c)}return i.length>0?i.reduce((l,c)=>l+c,0)/i.length:void 0})}const Xi=340,ti=190,pt={left:44,right:12,top:12,bottom:40},EN=e=>Math.round(e).toLocaleString("en-US");function zN({series:e,lang:n}){const t=Math.max(...cc.flatMap((m,p)=>e.map(w=>w.points[p]??0)),0),a=t>0?t:1,r=Xi-pt.left-pt.right,i=ti-pt.top-pt.bottom,l=pt.top+i,c=m=>pt.left+m*r/(cc.length-1),f=m=>l-m/a*i;return s.jsxs("svg",{viewBox:`0 0 ${Xi} ${ti}`,width:Xi,height:ti,"data-price-lines-chart":!0,role:"img","aria-label":y(b.pricing.priceChartTitle,n),children:[Li(t).map((m,p)=>s.jsxs("g",{children:[s.jsx("line",{x1:pt.left,x2:Xi-pt.right,y1:f(m),y2:f(m),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:pt.left-6,y:f(m)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:EN(m)})]},p)),s.jsx("line",{x1:pt.left,x2:Xi-pt.right,y1:l,y2:l,stroke:"#d1d5db",strokeWidth:1}),e.filter(m=>m.points.some(p=>p!==void 0)).map(m=>s.jsx("polyline",{"data-price-line":m.key,fill:"none",points:ux(m.points,c,f)},m.key)),cc.map((m,p)=>s.jsx("text",{x:c(p),y:ti-pt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${m}`},m)),s.jsx("text",{x:Xi/2,y:ti-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(b.pricing.axisYear,n)}),s.jsx("text",{transform:`rotate(-90 ${pt.left-34} ${ti/2})`,x:pt.left-34,y:ti/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:y(b.pricing.axisPrice,n)})]})}function jN({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const l=t??{},c=Math.min(i,a.streamCount),f=_=>{const M=n[`product.stream.${String(_)}.name`];return typeof M=="string"&&M.trim().length>0?M.trim():y(b.bundling.streamTab,e).replace("{n}",String(_))},m=el(a,c),p=Ro(a,c),w=_=>{var M;return((M=_.name)==null?void 0:M.trim())||y(b.bundling.elements[_.category],e)},g=p.map(_=>({key:_,points:hN(l,r.filter(M=>M.id.startsWith(`product.stream.${String(c)}.element.${_}.`)))})),T=g.some(_=>_.points.some(M=>M!==void 0)),x=[];for(let _=1;_<=a.streamCount;_+=1){const M=_;x.push({elementKey:`stream-${String(M)}`,label:f(M),points:TN(l,a,M)})}return s.jsxs("div",{className:"pricing-charts",children:[s.jsxs("section",{"data-price-chart-card":!0,children:[s.jsxs("h4",{children:[s.jsx("span",{"data-price-chart-stream":!0,children:f(c)})," ·"," ",y(b.pricing.priceChartTitle,e)]}),s.jsx(zN,{series:g,lang:e}),!T&&s.jsx("p",{className:"hint","data-chart-empty":!0,children:y(b.bundling.chartEmpty,e)}),s.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:m.map((_,M)=>s.jsxs("li",{"data-price-legend-item":String(M),"data-price-legend-category":_.category,children:[s.jsx("span",{className:"chart-swatch","data-legend-swatch":p[M],"aria-hidden":"true"}),w(_)]},`${_.category}-${String(M)}`))})]}),s.jsxs("section",{"data-gm-average-card":!0,children:[s.jsx("h4",{children:y(b.pricing.gmChartTitle,e)}),s.jsx(pN,{kind:"grossMargin",lines:x,lang:e,yTitle:y(b.pricing.axisGrossMargin,e),yTick:mN})]})]})}function CN(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of Ro(e,t))for(const r of EC)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of tx)n.push(`product.stream.${String(t)}.${a}`)}return n}const Tl=360,Fi=210,jt={left:60,right:16,top:16,bottom:56};function NN({lang:e,series:n,labels:t,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const l=n.filter(N=>N!==void 0),c=Math.max(...l,0),f=c>0?c:1,m=N=>String(Math.round(N)),p=Tl-jt.left-jt.right,w=Fi-jt.top-jt.bottom,g=jt.top+w,T=N=>g-N/f*w,x=p/n.length,_=x*.55,M=N=>jt.left+N*x+(x-_)/2;return s.jsx("div",{className:"tir-chart","aria-label":y(b.bundling.chartAria,e),children:s.jsxs("svg",{viewBox:`0 0 ${Tl} ${Fi}`,role:"img",children:[Li(f).map((N,z)=>s.jsxs("g",{children:[s.jsx("line",{x1:jt.left,x2:Tl-jt.right,y1:T(N),y2:T(N),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:jt.left-8,y:T(N)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:m(N)})]},z)),s.jsx("line",{x1:jt.left,x2:Tl-jt.right,y1:g,y2:g,stroke:"#d1d5db",strokeWidth:1}),n.map((N,z)=>N===void 0?null:s.jsx("rect",{...a(z),x:M(z),y:T(N),width:_,height:Math.max(g-T(N),0),fill:"#4f46e5"},z)),n.map((N,z)=>s.jsx("text",{x:jt.left+z*x+x/2,y:Fi-jt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:t[z]},z)),r!==void 0&&s.jsx("text",{x:Tl/2,y:Fi-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&s.jsx("text",{x:16,y:Fi/2,transform:`rotate(-90 16 ${Fi/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function _N({lang:e,values:n,filled:t,projection:a}){var w,g;const r=String(n["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(T=>{const x=t==null?void 0:t[`product.capex.manual.${String(T)}`];return typeof x=="number"&&Number.isFinite(x)?x:void 0}),l=(((w=a==null?void 0:a.result)==null?void 0:w.annual.revenue)??[]).some(T=>T>0),c=((g=a==null?void 0:a.result)==null?void 0:g.annual.capex.slice(0,5))??[],f=(a==null?void 0:a.result)!=null&&l&&c.length>0,m=r?i:c,p=m.some(T=>T!==void 0);return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:y(b.tir.capexChartTitle,e)}),!r&&!f?s.jsx("p",{className:"hint","data-chart-pending":!0,children:y(b.tir.capexPending,e)}):p?s.jsx(NN,{lang:e,series:m,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:T=>({"data-capex-bar":String(T+1)}),axisTitle:y(b.pricing.axisYear,e),yAxisTitle:y(b.tir.capexYAxis,e)}):s.jsx("p",{className:"hint","data-chart-empty":!0,children:y(b.bundling.chartEmpty,e)})]})}const Gc=60,Vy=12;function $0(e){if(!Number.isInteger(e)||e<1||e>5)throw new RangeError(`monthRangeOfYear: year must be 1..5, got ${e}`);return[(e-1)*Vy+1,e*Vy]}function Fn(){return new Array(Gc).fill(0)}function ON(e){if(!Array.isArray(e)||e.length!==4)throw new TypeError("expandQuarterly: expected exactly 4 quarterly values (Q1..Q4)");const n=Fn();let t=0;for(let a=1;a<=Gc;a++)a<=12&&(a-1)%3===0&&(t=e[(a-1)/3]),n[a-1]=t;return n}function q0(e,n=[]){if(n.length>4)throw new RangeError(`expandPeriods: annual covers Y2..Y5, got ${n.length} values`);const t=ON(e);for(let a=2;a<=5;a++){const r=a-2<n.length?n[a-2]:0,[i,l]=$0(a);for(let c=i;c<=l;c++)t[c-1]=r}return t}function u4(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[a,r]=$0(t);let i=0;for(let l=a;l<=r;l++)i+=e[l-1];n[`y${t}`]=i}return n}function c4(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[,a]=$0(t);n[`y${t}`]=e[a-1]}return n}const Ri=[1,2,3],Sm=["mainProduct","service","thirdParty"],Y0=["renewal","direct","online","store","channel"],Sd=["direct","ownSite","3rdSite","ownStore","3rdStore","reseller"],AN={direct:"direct",ownSite:"online","3rdSite":"online",ownStore:"store","3rdStore":"store",reseller:"channel"};function Ke(e,n){const t=e[n];if(t==null||t==="")return 0;if(typeof t=="number"){if(!Number.isFinite(t))throw new TypeError(`driver "${n}": expected a finite number, got ${t}`);return t}if(typeof t=="boolean")throw new TypeError(`driver "${n}": expected a number, got boolean ${t}`);const a=Number(t);if(!Number.isFinite(a))throw new TypeError(`driver "${n}": expected a number, got "${t}"`);return a}function ur(...e){if(e.length===0)return Fn();const[n,...t]=e;return t.reduce((a,r)=>a.map((i,l)=>i*r[l]),[...n])}function Gy(...e){return e.reduce((n,t)=>n.map((a,r)=>a+t[r]),Fn())}function yn(e,n){return q0([Ke(e,`${n}.q1`),Ke(e,`${n}.q2`),Ke(e,`${n}.q3`),Ke(e,`${n}.q4`)],[Ke(e,`${n}.y2`),Ke(e,`${n}.y3`),Ke(e,`${n}.y4`),Ke(e,`${n}.y5`)])}function Qc(e,n){const t=l=>`gtm.stream.${e}.${l}`,a=ur(yn(n,t("direct.local.salesHC")),yn(n,t("direct.local.unitsPerHC"))),r=ur(yn(n,t("direct.overseas.cities")),yn(n,t("direct.overseas.hcPerCity")),yn(n,t("direct.overseas.unitsPerHC"))),i={direct:Gy(a,r),ownSite:yn(n,t("online.ownUnitsPerMonth")),"3rdSite":ur(yn(n,t("online.thirdPartyChannels")),yn(n,t("online.unitsPerChannel"))),ownStore:ur(yn(n,t("store.ownCount")),yn(n,t("store.ownUnitsPerStore"))),"3rdStore":ur(yn(n,t("store.thirdPartyCount")),yn(n,t("store.thirdPartyUnitsPerStore"))),reseller:ur(yn(n,t("reseller.cities")),yn(n,t("reseller.perCity")),yn(n,t("reseller.unitsPerReseller")))};return{bySub:i,directLocal:a,directOverseas:r,total:Gy(...Sd.map(l=>i[l]))}}function RN(e,n){const t=a=>`gtm.stream.${e}.${a}`;return{directLocalHC:yn(n,t("direct.local.salesHC")),directOverseasHC:ur(yn(n,t("direct.overseas.cities")),yn(n,t("direct.overseas.hcPerCity"))),thirdSiteChannels:yn(n,t("online.thirdPartyChannels")),ownStores:yn(n,t("store.ownCount")),thirdStores:yn(n,t("store.thirdPartyCount")),resellerCount:ur(yn(n,t("reseller.cities")),yn(n,t("reseller.perCity")))}}const Qy=1,Zy=60,MN=12;function cx(e,n){if(!Number.isInteger(n)||n<Qy||n>Zy)throw new RangeError(`${e}: contract term must be a whole number of months from ${Qy} to ${Zy} (1 = one-off sale, 12 = a one-year contract), got ${n}`);return n}function P0(e,n){let t=0,a=Sm[0];for(const r of Sm){const i=`product.stream.${e}.element.${r}.contractTerm`,l=n[i];if(l==null||l==="")continue;const c=cx(i,Ke(n,i));if(c!==1){if(t===0){t=c,a=r;continue}if(c!==t)throw new RangeError(`product.stream.${e}: element.${a} has contractTerm ${t} but element.${r} has contractTerm ${c}. One revenue stream renews as a single line, so its contract products must share one term. Make them equal, or keep one-off sales at 1.`)}}return t===0?MN:t}function Mo(e,n,t){const a=Ke(t,`product.stream.${e}.renewalRate`),r=P0(e,t),i=Fn();for(let l=r+1;l<=60;l++)i[l-1]=(n.total[l-r-1]+i[l-r-1])*a;return i}function DN(e,n,t){const a=Mo(e,n,t),r=P0(e,t),i=Fn();let l=0;for(let c=1;c<=60;c++){const f=c>r?a[c-r-1]:0;l=a[c-1]+l-f,i[c-1]=l}return i}function kN(e,n){const t=Ke(n,`product.stream.${e}.churnRate`);if(t<0||t>=1)throw new RangeError(`churnMonthly: product.stream.${e}.churnRate must be in [0, 1), got ${t}`);return t===0?0:1-Math.pow(1-t,1/12)}function BN(e,n,t,a){const r=1-kN(e,a),i=P0(e,a),l=Math.pow(r,i),c={};for(const f of Sd){const m=Fn();let p=0;for(let w=1;w<=60;w++){const g=w>i?n.bySub[f][w-i-1]*l:0;p=p*r+n.bySub[f][w-1]-g,m[w-1]=p}c[f]=m}return c}function I0(e,n,t){const a=`product.stream.${e}.element.${n}.contractTerm`;return cx(a,Ke(t,a))}function UN(e,n,t,a){const r=t==="3rdSite"?"onlineCommission":t==="3rdStore"?"storeCommission":t==="reseller"?"resellerDiscount":null;return r===null?0:Ke(a,`product.stream.${e}.element.${n}.${r}`)}function HN(e,n,t,a,r){const l=I0(e,n,r)===1?a.bySub:t,c={};for(const f of Sd)c[f]=[...l[f]];return c}function LN(e,n,t){const a=Ke(t,`product.stream.${e}.element.${n}.price`),r=Fn();let i=1,l=1;for(let c=1;c<=60;c++){const f=Math.ceil(c/12);for(;l<f;l++)i*=1+Ke(t,`product.stream.${e}.element.${n}.priceChange.${l+1}`);r[c-1]=a*i}return r}function $N(e,n,t,a,r){const i=HN(e,n,t,a,r),l={};for(const c of Y0)l[c]=Fn();for(const c of Sd){const f=1-UN(e,n,c,r),m=AN[c];l[m]=l[m].map((p,w)=>p+i[c][w]*f)}return l.renewal=I0(e,n,r)===1?Mo(e,a,r):DN(e,a,r),l}function qN(e,n,t,a,r){const i=I0(e,n,r),l={};for(const c of Y0)l[c]=t[c].map((f,m)=>f*a[m]/i);return l}function dx(e,n){const t=Qc(e,n),a=Mo(e,t,n),r=BN(e,t,a,n),i=Fn();for(const l of Sm){const c=$N(e,l,r,t,n),f=qN(e,l,c,LN(e,l,n),n);for(const m of Y0){const p=f[m];for(let w=0;w<60;w++)i[w]+=p[w]}}return i}const _s=["q1","q2","q3","q4","y2","y3","y4","y5"],YN={q1:1,q2:4,q3:7,q4:10,y2:13,y3:25,y4:37,y5:49},ys=e=>Math.ceil(e);function fx(e,n){const t=e[n];return t==null?"":String(t)}function d4(e){return e==="product.dev.management"?"product.dev.managementSalary":e==="product.support.management"?"product.support.managementSalary":`${e}.salary`}function PN(e,n){return Math.pow(1+Ke(e,"hr.salaryAdjustmentPct"),n-1)}function IN(e,n,t,a,r){const i=n*(1+a)*r;return i===0?1:ys(Math.max(1,e*t/i))}function wd(e){const n=[e.q1,e.q2,e.q3,e.q4],t=[e.y2,e.y3,e.y4,e.y5];return q0(n,t)}const KN=[1,2,3,4,5,6,7];function VN(e,n){const t=Fn();for(const a of KN){const r=`hq.role.${a}`,i={};for(const c of _s)i[c]=Ke(e,`${r}.headcount.${c}`);const l=wd(i);n[r]=l;for(let c=0;c<60;c++)t[c]+=l[c]}return t}const GN=[1,2,3,4];function Xy(e,n,t,a){const r=Ke(e,"hr.benefitOverheadPct"),i=Fn();for(const m of GN){const p=`product.${n}.role.${m}`,w=fx(e,`${p}.manualFlag`)==="Y",g={};for(const x of _s){const _=Ke(e,`${p}.headcount.${x}`);if(w){g[x]=_;continue}const M=Ke(e,`${p}.pctOfRevenue`),N=Ke(e,`${p}.salary`);if(M===0){g[x]=1;continue}const z=YN[x],R=Math.ceil(z/12);g[x]=IN(t()[z-1],N,M,r,PN(e,R))}const T=wd(g);a[p]=T;for(let x=0;x<60;x++)i[x]+=T[x]}const l=Ke(e,`product.${n}.spanOfControl`),c=i.map(m=>l===0?0:ys(m/l));a[`product.${n}.management`]=c;const f=Fn();for(let m=0;m<60;m++)f[m]=i[m]+c[m];return f}const QN=[{market:"mainMarket",role:"salesDirector"},{market:"mainMarket",role:"accountManager"},{market:"mainMarket",role:"channelManager"},{market:"mainMarket",role:"insideSales"},{market:"overseas",role:"salesDirector"},{market:"overseas",role:"accountManager"},{market:"overseas",role:"other1"},{market:"overseas",role:"other2"}];function ZN(e,n,t){const a=(l,c)=>`gtm.salesStaffing.${l}.${c}`,r={};for(const l of _s)r[l]={};for(const l of _s){let c=0,f=0,m=0;for(const x of Ri)c+=Ke(e,`gtm.stream.${x}.direct.local.salesHC.${l}`),f+=Ke(e,`gtm.stream.${x}.reseller.cities.${l}`)*Ke(e,`gtm.stream.${x}.reseller.perCity.${l}`),m+=Ke(e,`gtm.stream.${x}.direct.overseas.cities.${l}`)*Ke(e,`gtm.stream.${x}.direct.overseas.hcPerCity.${l}`);const p=r[l];p["mainMarket.accountManager"]=ys(c);const w=Ke(e,"gtm.salesStaffing.mainMarket.channelManager.spanOfControl");p["mainMarket.channelManager"]=w===0?0:ys(Math.max(1,f/w));const g=Ke(e,"gtm.salesStaffing.mainMarket.salesDirector.spanOfControl");p["mainMarket.salesDirector"]=g===0?0:ys(Math.max(1,(p["mainMarket.accountManager"]+p["mainMarket.channelManager"])/g)),p["overseas.accountManager"]=m;const T=Ke(e,"gtm.salesStaffing.overseas.salesDirector.spanOfControl");p["overseas.salesDirector"]=T===0?0:ys(p["overseas.accountManager"]/T)}const i=Fn();for(const{market:l,role:c}of QN){const f=a(l,c),m=fx(e,`${f}.manualFlag`)==="Y";if(l==="mainMarket"&&c==="insideSales"&&!m){n[f]=[...t];for(let g=0;g<60;g++)i[g]+=t[g];continue}const p={};for(const g of _s)m?p[g]=Ke(e,`${f}.headcount.${g}`):c==="other1"||c==="other2"?p[g]=0:p[g]=r[g][`${l}.${c}`];const w=wd(p);n[f]=w;for(let g=0;g<60;g++)i[g]+=w[g]}return i}const XN=["marketingDirector","marketingManager"];function FN(e,n){const t=Fn();for(const a of XN){const r=`gtm.marketing.staff.${a}`,i={};for(const c of _s)i[c]=Ke(e,`${r}.headcount.${c}`);const l=wd(i);n[r]=l;for(let c=0;c<60;c++)t[c]+=l[c]}return t}function hx(e,n){const t={},a=n??Fn();if(!Array.isArray(a)||a.length!==60){const f=Array.isArray(a)?`length ${a.length}`:typeof a;throw new TypeError(`headcount: insideSales must be a 60-month Series, got ${f}`)}let r;const i=()=>{if(r===void 0){const f=Fn();for(const m of Ri){const p=dx(m,e);for(let w=0;w<60;w++)f[w]+=p[w]}r=f}return r},l={headquarter:VN(e,t),development:Xy(e,"dev",i,t),support:Xy(e,"support",i,t),sales:ZN(e,t,a),marketing:FN(e,t)},c=Fn();for(const f of Object.keys(l)){const m=l[f];for(let p=0;p<60;p++)c[p]+=m[p]}return{byRole:t,byGroup:l,total:c}}function K0(e,n){const t=e[n];return t==null?"":String(t)}function gs(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}function mx(e){var a;const n=((a=e.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g))==null?void 0:a.length)??0,t=e.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g," ").split(/\s+/).filter(Boolean).length;return n+t}const nt=["q1","q2","q3","q4","y2","y3","y4","y5"],WN={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},V0={key:"dev",roles:[1,2,3,4].map(e=>`product.dev.role.${e}`),mgmtKey:"product.dev.management",mgmtNameId:"product.dev.managementName",mgmtSalaryId:"product.dev.managementSalary",spanId:"product.dev.spanOfControl",strategyId:"product.dev.strategyNote",strategyTitle:b.devteam.strategyTitle,strategyAsk:b.devteam.strategyAsk},Fy={key:"support",roles:[1,2,3,4].map(e=>`product.support.role.${e}`),mgmtKey:"product.support.management",mgmtNameId:"product.support.managementName",mgmtSalaryId:"product.support.managementSalary",spanId:"product.support.spanOfControl",strategyId:"product.support.strategyNote",strategyTitle:b.devteam.strategyTitleSupport,strategyAsk:b.devteam.strategyAskSupport},Wy=200,Vf=()=>nt.map(()=>0);function px(e,n=V0){const t=n.roles.map(l=>K0(e,`${l}.manualFlag`)==="Y"),a=n.roles.map((l,c)=>!t[c]&&gs(e,`${l}.pctOfRevenue`)>0),r=l=>nt.map(c=>gs(e,`${l}.headcount.${c}`));let i=!1;try{for(const l of Ri)if(dx(l,e).some(c=>c>0)){i=!0;break}}catch{i=!1}try{const l=hx(e),c=g=>nt.map(T=>g[WN[T]]),f=n.roles.map((g,T)=>({id:g,manual:t[T],chartReady:t[T]||!a[T]||i,periods:t[T]?r(g):c(l.byRole[g]??[])})),m=nt.map((g,T)=>f.reduce((x,_)=>x+(_.periods[T]??0),0)),p=c(l.byRole[n.mgmtKey]??[]);return{ok:!(a.some(Boolean)&&!i),revenueReady:i,roles:f,staff:m,management:p}}catch{return{ok:!1,revenueReady:i,roles:n.roles.map((l,c)=>({id:l,manual:t[c],chartReady:t[c],periods:t[c]?r(l):Vf()})),staff:Vf(),management:Vf()}}}function ai({driver:e,value:n,lang:t,violations:a,onChange:r,percent:i,disabled:l}){const c=(e==null?void 0:e.id)??"",f=a.filter(g=>g.driverId===c),m=(e==null?void 0:e.unit)==="text",p=!m&&(e==null?void 0:e.validRange)!==void 0?i?[Math.round(e.validRange[0]*1e8)/1e6,Math.round(e.validRange[1]*1e8)/1e6]:e.validRange:void 0,w=i?typeof n=="number"&&Number.isFinite(n)?String(Math.round(n*1e8)/1e6):"":String(typeof n=="number"?n:n??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":c,children:[s.jsx("input",{type:m?"text":"number",inputMode:m?void 0:"decimal",onFocus:Br,value:w,disabled:l===!0,"aria-label":e===void 0?c:y(e.label,t),min:p==null?void 0:p[0],max:p==null?void 0:p[1],step:m?void 0:1,onChange:g=>{if(m){r(c,g.currentTarget.value);return}const T=g.currentTarget.valueAsNumber;r(c,Number.isNaN(T)?T:i?T/100:T)}}),i&&s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"}),f.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:f.map(g=>s.jsx("p",{className:g.level==="error"?"msg-error":"msg-warning",children:y(g.message,t)},g.ruleId))})]})}function Gf({tag:e,value:n,pending:t}){return t?s.jsx("span",{className:"devteam-sys-pending","data-dev-hc":e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),"data-dev-hc":e,tabIndex:-1,"aria-hidden":"true"})}function Jy({group:e,rows:n,values:t,filled:a,lang:r,violations:i,onChange:l}){const c=new Map;for(const x of n)if(x.kind==="single")c.set(x.driver.id,x.driver);else for(const _ of x.series.drivers)c.set(_.id,_);const f=e??V0,m=px(t,f),p=!m.ok,w=String((a==null?void 0:a[f.strategyId])??""),g=mx(w),T=nt.map(x=>s.jsx("span",{className:"devteam-colhead",children:x.toUpperCase()},x));return s.jsxs("div",{"data-devteam-panel":!0,children:[s.jsxs("section",{className:"devteam-section","data-devteam-section":"management",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:y(b.devteam.sectionMgmt,r)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:y(b.devteam.groupY1,r)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colName,r)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colSalary,r)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colSpan,r)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colMode,r)}),T]}),s.jsxs("div",{className:"devteam-row","data-devteam-management":!0,children:[s.jsx(ai,{driver:c.get(f.mgmtNameId),value:t[f.mgmtNameId]??"",lang:r,violations:i,onChange:l}),s.jsx(ai,{driver:c.get(f.mgmtSalaryId),value:gs(t,f.mgmtSalaryId),lang:r,violations:i,onChange:l}),s.jsx(ai,{driver:c.get(f.spanId),value:gs(t,f.spanId),lang:r,violations:i,onChange:l}),s.jsx("span",{className:"devteam-cell devteam-source-s","data-devteam-source-s":!0,children:"S"}),nt.map(x=>s.jsx(Gf,{tag:`management-${x}`,value:m.management[nt.indexOf(x)],pending:p},x))]})]})]}),s.jsxs("section",{className:"devteam-section","data-devteam-section":"staff",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:y(b.devteam.sectionStaff,r)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:y(b.devteam.groupY1,r)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colName,r)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colSalary,r)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colPct,r)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colMode,r)}),T]}),f.roles.map((x,_)=>{const M=`${x}.manualFlag`,N=K0(t,M)==="Y",z=m.roles[_];return s.jsxs("div",{className:"devteam-row","data-devteam-role":x,children:[s.jsx(ai,{driver:c.get(`${x}.name`),value:t[`${x}.name`]??"",lang:r,violations:i,onChange:l}),s.jsx(ai,{driver:c.get(`${x}.salary`),value:gs(t,`${x}.salary`),lang:r,violations:i,onChange:l}),s.jsx(ai,{driver:c.get(`${x}.pctOfRevenue`),value:t[`${x}.pctOfRevenue`],lang:r,violations:i,onChange:l,percent:!0,disabled:N}),s.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":M,"data-dev-mode":M,role:"radiogroup",children:[s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:M,value:"Y",checked:N,"aria-label":y(b.devteam.modeManual,r),onChange:()=>l(M,"Y")}),s.jsx("span",{"aria-hidden":"true",children:"M"})]}),s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:M,value:"N",checked:!N,"aria-label":y(b.devteam.modeAuto,r),onChange:()=>l(M,"N")}),s.jsx("span",{"aria-hidden":"true",children:"S"})]})]}),nt.map(R=>N?s.jsx(ai,{driver:c.get(`${x}.headcount.${R}`),value:gs(t,`${x}.headcount.${R}`),lang:r,violations:i,onChange:l},R):s.jsx(Gf,{tag:`role-${_+1}-${R}`,value:z.periods[nt.indexOf(R)],pending:p},R))]},x)}),s.jsxs("div",{className:"devteam-row","data-devteam-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:y(b.devteam.staffSubtotal,r)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),nt.map(x=>s.jsx(Gf,{tag:`staff-${x}`,value:m.staff[nt.indexOf(x)],pending:p},x))]})]}),s.jsx("p",{className:"devteam-legend-ms","data-dev-legend":!0,children:y(b.devteam.legendMS,r)})]}),s.jsxs("section",{className:"devteam-section","data-devteam-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-strategy-title":!0,children:y(f.strategyTitle,r)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:y(f.strategyAsk,r)}),s.jsx("textarea",{rows:5,"data-dev-strategy-input":!0,"data-driver-id":f.strategyId,value:w,onChange:x=>l(f.strategyId,x.currentTarget.value)}),s.jsxs("span",{"data-dev-strategy-count":!0,className:g>Wy?"devteam-wordcount over":"devteam-wordcount",children:[g," / ",Wy]})]})]})]})}const gr=360,Vt=210,wn={left:60,right:16,top:16,bottom:56};function JN({title:e,series:n,color:t,lang:a,pending:r}){if(r)return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:y(b.devteam.pending,a)})]});const i=nt.map(p=>p.toUpperCase()),l=Math.max(1,...n),c=p=>wn.top+(1-p/l)*(Vt-wn.top-wn.bottom),f=p=>wn.left+p*(gr-wn.left-wn.right)/(i.length-1),m=n.map((p,w)=>`${f(w)},${c(p)}`).join(" ");return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("div",{className:"tir-chart","data-dev-chart":"management","aria-label":e,children:s.jsxs("svg",{viewBox:`0 0 ${gr} ${Vt}`,role:"img",children:[Li(l).map((p,w)=>s.jsxs("g",{children:[s.jsx("line",{x1:wn.left,x2:gr-wn.right,y1:c(p),y2:c(p),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:wn.left-8,y:c(p)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(p))})]},w)),i.map((p,w)=>s.jsx("text",{x:f(w),y:Vt-wn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:p},p)),s.jsx("text",{x:gr/2,y:Vt-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(b.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Vt/2,transform:`rotate(-90 16 ${Vt/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:y(b.devteam.yAxis,a)}),s.jsx("polyline",{points:m,fill:"none",stroke:t,strokeWidth:2,"data-dev-line":"management"})]})})]})}const Au=["#1d4ed8","#0d9488","#b45309","#6d28d9"];function e5({title:e,roles:n,incomplete:t,lang:a}){const r=nt.map(g=>g.toUpperCase()),i=nt.map((g,T)=>n.reduce((x,_)=>x+(_.chartReady?_.periods[T]??0:0),0)),l=Math.max(1,...i),c=g=>wn.top+(1-g/l)*(Vt-wn.top-wn.bottom),f=(gr-wn.left-wn.right)/r.length,m=22,p=g=>wn.left+g*f+(f-m)/2,w=[];for(let g=0;g<nt.length;g++){let T=0;n.forEach((x,_)=>{if(!x.chartReady)return;const M=x.periods[g]??0;M>0&&(w.push({key:`${x.id}-${nt[g]}`,x:p(g),y:c(T+M),h:c(T)-c(T+M),fill:Au[_%Au.length],role:x.id,label:`${x.name} ${r[g]} ${Math.round(M)}`}),T+=M)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart","data-dev-chart":"staff","aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${gr} ${Vt}`,role:"img",children:[Li(l).map((g,T)=>s.jsxs("g",{children:[s.jsx("line",{x1:wn.left,x2:gr-wn.right,y1:c(g),y2:c(g),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:wn.left-8,y:c(g)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(g))})]},T)),r.map((g,T)=>s.jsx("text",{x:wn.left+T*f+f/2,y:Vt-wn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:g},g)),s.jsx("text",{x:gr/2,y:Vt-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(b.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Vt/2,transform:`rotate(-90 16 ${Vt/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:y(b.devteam.yAxis,a)}),w.map(g=>s.jsx("rect",{x:g.x,y:g.y,width:m,height:g.h,fill:g.fill,"data-dev-seg":!0,"data-dev-seg-role":g.role,"aria-label":g.label},g.key))]}),s.jsx("div",{className:"dev-stack-legend","data-dev-stack-legend":!0,children:n.map((g,T)=>s.jsxs("span",{"data-dev-stack-chip":g.id,className:g.chartReady?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:Au[T%Au.length]},"aria-hidden":"true"}),g.name]},g.id))}),t&&s.jsx("p",{className:"dev-chart-note","data-dev-chart-incomplete":!0,children:y(b.devteam.incomplete,a)})]})]})}function n5({lang:e,values:n,group:t}){const a=px(n,t??V0),r=!a.ok,i=a.roles.map(c=>({id:c.id,name:K0(n,`${c.id}.name`)||c.id,chartReady:c.chartReady,periods:c.periods})),l=a.roles.filter(c=>c.chartReady).length;return s.jsxs(s.Fragment,{children:[s.jsx(JN,{chartKey:"management",title:y(b.devteam.chartMgmt,e),series:a.management,color:"#2563eb",lang:e,pending:r}),l>0?s.jsx(e5,{title:y(b.devteam.chartStaff,e),roles:i,incomplete:l<a.roles.length,lang:e}):s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:y(b.devteam.chartStaff,e)}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:y(b.devteam.pending,e)})]})]})}const t5=["q1","q2","q3","q4","y2","y3","y4","y5"],a5={q1:2,q2:5,q3:8,q4:11,y2:18,y3:30,y4:42,y5:54};function r5(e){return e<0?-Math.round(-e):Math.round(e)}function vx(e,n){for(const a of Ri){const r=n[a];if(!Array.isArray(r)||r.length!==Gc){const i=r===void 0?"undefined":`length ${r.length}`;throw new TypeError(`insideSalesHeadcount: renewals[${a}] must be a ${Gc}-month Series, got ${i}`)}}const t={};for(const a of t5){const r=a5[a];let i=0;for(const l of Ri){const c=Ke(e,`gtm.stream.${l}.insideSales.renewalsPerHC.${a}`);c!==0&&(i+=n[l][r-1]/c)}t[a]=r5(i)}return q0([t.q1,t.q2,t.q3,t.q4],[t.y2,t.y3,t.y4,t.y5])}function i5(e,n){const t=e[n];return t==null?"":String(t)}function s5(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}const di=["q1","q2","q3","q4","y2","y3","y4","y5"],l5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},Qf=()=>di.map(()=>0),Zf=fo.map(e=>`gtm.salesStaffing.${e.market}.${e.role}`),eg=yd.map(e=>`gtm.marketing.staff.${e.role}`);function G0(e){const n=Zf.map(a=>i5(e,`${a}.manualFlag`)==="Y"),t=a=>di.map(r=>s5(e,`${a}.headcount.${r}`));try{const a={};for(const l of Ri){const c=e;a[l]=Mo(l,Qc(l,c),c)}const r=hx(e,vx(e,a)),i=l=>di.map(c=>l[l5[c]]??0);return{ok:!0,roles:Zf.map((l,c)=>({key:l,manual:n[c],periods:n[c]?t(l):i(r.byRole[l]??[])})),salesTotal:i(r.byGroup.sales??[]),marketingRoles:eg.map(l=>({key:l,manual:!0,periods:t(l)})),marketingTotal:i(r.byGroup.marketing??[])}}catch{return{ok:!1,roles:Zf.map((a,r)=>({key:a,manual:n[r],periods:n[r]?t(a):Qf()})),salesTotal:Qf(),marketingRoles:eg.map(a=>({key:a,manual:!0,periods:t(a)})),marketingTotal:Qf()}}}const Ru=360,Wi=210,ta={left:60,right:16,top:16,bottom:56},o5=["#1d4ed8","#0d9488","#b45309","#6d28d9","#be185d","#15803d","#b91c1c","#4b5563"],u5=["#1d4ed8","#0d9488"];function wm({title:e,chartKey:n,roles:t,colors:a,lang:r,attrs:i,pendingText:l,incompleteText:c,yAxisText:f,header:m}){const p=di.map(A=>A.toUpperCase()),w=t.filter(A=>A.ready).length;if(w===0)return s.jsxs("section",{"data-tir-chart-card":!0,children:[m??s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-gtm-chart-pending":!0,children:l??y(b.devteam.pending,r)})]});const g=i??(n==="staff"?{"data-gtm-chart-staff":""}:{"data-gtm-chart-marketing":""}),T=di.map((A,q)=>t.reduce((V,F)=>V+(F.ready?F.periods[q]??0:0),0)),x=Math.max(1,...T),_=A=>ta.top+(1-A/x)*(Wi-ta.top-ta.bottom),M=(Ru-ta.left-ta.right)/p.length,N=22,z=A=>ta.left+A*M+(M-N)/2,R=[];for(let A=0;A<di.length;A++){let q=0;t.forEach((V,F)=>{if(!V.ready)return;const ee=V.periods[A]??0;ee>0&&(R.push({key:`${V.key}-${di[A]}`,x:z(A),y:_(q+ee),h:_(q)-_(q+ee),fill:a[F%a.length],role:V.key,label:`${V.name} ${p[A]} ${Math.round(ee)}`}),q+=ee)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[m??s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart",...g,"aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${Ru} ${Wi}`,role:"img",children:[Li(x).map((A,q)=>s.jsxs("g",{children:[s.jsx("line",{x1:ta.left,x2:Ru-ta.right,y1:_(A),y2:_(A),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:ta.left-8,y:_(A)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(A))})]},q)),p.map((A,q)=>s.jsx("text",{x:ta.left+q*M+M/2,y:Wi-ta.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:A},A)),s.jsx("text",{x:Ru/2,y:Wi-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(b.devteam.xAxis,r)}),s.jsx("text",{x:16,y:Wi/2,transform:`rotate(-90 16 ${Wi/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:f??y(b.devteam.yAxis,r)}),R.map(A=>s.jsx("rect",{x:A.x,y:A.y,width:N,height:A.h,fill:A.fill,"data-gtm-seg":!0,"data-gtm-seg-role":A.role,"aria-label":A.label},A.key))]}),s.jsx("div",{className:"dev-stack-legend","data-gtm-stack-legend":!0,children:t.map((A,q)=>s.jsxs("span",{"data-gtm-stack-chip":A.key,className:A.ready?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:a[q%a.length]},"aria-hidden":"true"}),A.name]},A.key))}),w<t.length&&s.jsx("p",{className:"dev-chart-note","data-gtm-chart-incomplete":!0,children:c??y(b.devteam.incomplete,r)})]})]})}function ng({kind:e,lang:n,values:t}){const a=G0(t);return e==="marketing"?s.jsx(wm,{title:y(b.gtm.chartMarketingStaff,n),chartKey:"marketing",roles:a.marketingRoles.map(r=>{const i=yd.find(l=>`gtm.marketing.staff.${l.role}`===r.key);return{key:r.key,name:i?n==="en"?i.roleEn:i.roleZh:r.key,ready:a.ok,periods:r.periods}}),colors:u5,lang:n}):s.jsx(wm,{title:y(b.gtm.chartSalesStaff,n),chartKey:"staff",roles:a.roles.map(r=>{const i=fo.find(l=>`gtm.salesStaffing.${l.market}.${l.role}`===r.key);return{key:r.key,name:i?n==="en"?i.roleEn:i.roleZh:r.key,ready:a.ok,periods:r.periods}}),colors:o5,lang:n})}const vo=["q1","q2","q3","q4","y2","y3","y4","y5"],c5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48};function d5(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}const f5=()=>vo.map(()=>0),tg={localHC:{zh:"本地業務人數",en:"Local sales HC"},overseasHC:{zh:"海外業務人數",en:"Overseas sales HC"},localProd:{zh:"本地每人每月成交",en:"Local units per HC·month"},overseasProd:{zh:"海外每人每月成交",en:"Overseas units per HC·month"},localUnits:{zh:"本地成交件數",en:"Local units sold"},overseasUnits:{zh:"海外成交件數",en:"Overseas units sold"},thirdChannels:{zh:"第三方平台數",en:"3rd-party channels"},ownSiteProd:{zh:"自有官網每月件數",en:"Own-site units per month"},thirdSiteProd:{zh:"第三方每平台每月件數",en:"Units per 3rd-party channel"},ownSiteUnits:{zh:"自有官網成交",en:"Own-site units sold"},thirdSiteUnits:{zh:"第三方平台成交",en:"3rd-party units sold"},ownStores:{zh:"自有店數",en:"Own stores"},thirdStores:{zh:"第三方店數",en:"3rd-party stores"},ownStoreProd:{zh:"自有店每月件數",en:"Own-store units per month"},thirdStoreProd:{zh:"第三方店每月件數",en:"3rd-party store units per month"},ownStoreUnits:{zh:"自有店成交",en:"Own-store units sold"},thirdStoreUnits:{zh:"第三方店成交",en:"3rd-party store units sold"},resellerCount:{zh:"經銷商數",en:"Resellers"},resellerProd:{zh:"每經銷商每月件數",en:"Units per reseller·month"},resellerUnits:{zh:"經銷成交件數",en:"Reseller units sold"},insideHC:{zh:"內勤人數",en:"Inside sales HC"},insideProd:{zh:"每人每月續約件數",en:"Renewals per HC·month"},renewUnits:{zh:"續約成交件數",en:"Renewal units sold"}},Mu=["prodLocal","prodOverseas","prodOwnSite","prodThirdSite","prodOwnStore","prodThirdStore","prodReseller","prodInside"],h5={prodLocal:{zh:"直接—本地",en:"Direct·Local"},prodOverseas:{zh:"直接—海外",en:"Direct·Overseas"},prodOwnSite:{zh:"官網",en:"Own site"},prodThirdSite:{zh:"第三方平台",en:"3rd party"},prodOwnStore:{zh:"自有店",en:"Own store"},prodThirdStore:{zh:"第三方店",en:"3rd store"},prodReseller:{zh:"經銷",en:"Reseller"},prodInside:{zh:"內勤",en:"Inside"}},m5=["resources","productivity","units"],p5={resources:{zh:"資源數",en:"Resources"},productivity:{zh:"產能",en:"Productivity"},units:{zh:"賣出件數",en:"Units sold"}},ag={direct:["#0284c7","#7c3aed"],online:["#16a34a","#ca8a04"],retail:["#dc2626","#0d9488"],reseller:["#7c3aed"],inside:["#1d4ed8"]};function rg(e,n){const t=a=>vo.map(r=>d5(e,`gtm.stream.${n}.${a}.${r}`));return{prodLocal:t("direct.local.unitsPerHC"),prodOverseas:t("direct.overseas.unitsPerHC"),prodOwnSite:t("online.ownUnitsPerMonth"),prodThirdSite:t("online.unitsPerChannel"),prodOwnStore:t("store.ownUnitsPerStore"),prodThirdStore:t("store.thirdPartyUnitsPerStore"),prodReseller:t("reseller.unitsPerReseller"),prodInside:t("insideSales.renewalsPerHC")}}function v5(e,n){const t=r=>vo.map(i=>r[c5[i]]??0),a=(r,i,l)=>({key:r,ready:i,periods:l});try{const r=e,i={};for(const p of Ri)i[p]=Mo(p,Qc(p,r),r);const l=Qc(n,r),c=RN(n,r),f=vx(r,i),m=rg(e,n);return{ok:!0,productivity:m,channels:{direct:{resources:{roles:[a("localHC",!0,t(c.directLocalHC)),a("overseasHC",!0,t(c.directOverseasHC))]},productivity:{roles:[a("localProd",!0,m.prodLocal),a("overseasProd",!0,m.prodOverseas)]},units:{roles:[a("localUnits",!0,t(l.directLocal)),a("overseasUnits",!0,t(l.directOverseas))]}},online:{resources:{roles:[a("thirdChannels",!0,t(c.thirdSiteChannels))]},productivity:{roles:[a("ownSiteProd",!0,m.prodOwnSite),a("thirdSiteProd",!0,m.prodThirdSite)]},units:{roles:[a("ownSiteUnits",!0,t(l.bySub.ownSite)),a("thirdSiteUnits",!0,t(l.bySub["3rdSite"]))]}},retail:{resources:{roles:[a("ownStores",!0,t(c.ownStores)),a("thirdStores",!0,t(c.thirdStores))]},productivity:{roles:[a("ownStoreProd",!0,m.prodOwnStore),a("thirdStoreProd",!0,m.prodThirdStore)]},units:{roles:[a("ownStoreUnits",!0,t(l.bySub.ownStore)),a("thirdStoreUnits",!0,t(l.bySub["3rdStore"]))]}},reseller:{resources:{roles:[a("resellerCount",!0,t(c.resellerCount))]},productivity:{roles:[a("resellerProd",!0,m.prodReseller)]},units:{roles:[a("resellerUnits",!0,t(l.bySub.reseller))]}},inside:{resources:{roles:[a("insideHC",!0,t(f))]},productivity:{roles:[a("insideProd",!0,m.prodInside)]},units:{roles:[a("renewUnits",!0,t(i[n]))]}}}}}catch{const i=c=>({key:c,ready:!1,periods:f5()}),l=rg(e,n);return{ok:!1,productivity:l,channels:{direct:{resources:{roles:[i("localHC"),i("overseasHC")]},productivity:{roles:[a("localProd",!0,l.prodLocal),a("overseasProd",!0,l.prodOverseas)]},units:{roles:[i("localUnits"),i("overseasUnits")]}},online:{resources:{roles:[i("thirdChannels")]},productivity:{roles:[a("ownSiteProd",!0,l.prodOwnSite),a("thirdSiteProd",!0,l.prodThirdSite)]},units:{roles:[i("ownSiteUnits"),i("thirdSiteUnits")]}},retail:{resources:{roles:[i("ownStores"),i("thirdStores")]},productivity:{roles:[a("ownStoreProd",!0,l.prodOwnStore),a("thirdStoreProd",!0,l.prodThirdStore)]},units:{roles:[i("ownStoreUnits"),i("thirdStoreUnits")]}},reseller:{resources:{roles:[i("resellerCount")]},productivity:{roles:[a("resellerProd",!0,l.prodReseller)]},units:{roles:[i("resellerUnits")]}},inside:{resources:{roles:[i("insideHC")]},productivity:{roles:[a("insideProd",!0,l.prodInside)]},units:{roles:[i("renewUnits")]}}}}}}const Xf=360,Ff=210,aa={left:40,right:12,top:18,bottom:56},Wf=26;function y5({computed:e,lang:n}){const[t,a]=H.useState("q1"),r=vo.indexOf(t),i=Mu.map(p=>{var w;return((w=e.productivity[p])==null?void 0:w[r])??0}),l=Math.max(1,...i),c=p=>aa.top+(1-p/l)*(Ff-aa.top-aa.bottom),f=(Xf-aa.left-aa.right)/Mu.length,m=p=>aa.left+p*f+(f-Wf)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-productivity":!0,children:[s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:y(b.gtm.productivityHeading,n)}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":y(b.gtm.periodAria,n),children:vo.map(p=>s.jsx("button",{type:"button","data-gtm-net-period-pill":p,className:t===p?"gtm-net-pill active":"gtm-net-pill","aria-pressed":t===p,onClick:()=>a(p),children:p.toUpperCase()},p))})]}),s.jsx("div",{className:"tir-chart","data-gtm-net-productivity-chart":!0,"aria-label":y(b.gtm.productivityHeading,n),children:s.jsxs("svg",{viewBox:`0 0 ${Xf} ${Ff}`,role:"img",children:[Li(l).map((p,w)=>s.jsxs("g",{children:[s.jsx("line",{x1:aa.left,x2:Xf-aa.right,y1:c(p),y2:c(p),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:aa.left-6,y:c(p)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(p))})]},w)),Mu.map((p,w)=>{const g=i[w]??0;return s.jsxs("g",{"data-gtm-net-prod-bar":p,children:[s.jsx("rect",{x:m(w),y:c(g),width:Wf,height:c(0)-c(g),fill:"#0284c7"}),s.jsx("text",{x:m(w)+Wf/2,y:c(g)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:String(g)})]},p)}),Mu.map((p,w)=>s.jsx("text",{x:aa.left+w*f+f/2,y:Ff-aa.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:y(h5[p],n)},p))]})})]})}function g5({channelKey:e,title:n,channel:t,lang:a}){const[r,i]=H.useState("resources"),l=t[r],c=y(b.gtm.netPending,a),f=y(b.gtm.netYAxis,a),m=l.roles.map(w=>{var g,T;return{key:w.key,name:a==="en"?((g=tg[w.key])==null?void 0:g.en)??w.key:((T=tg[w.key])==null?void 0:T.zh)??w.key,ready:w.ready,periods:w.periods}}),p=s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:n}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":y(b.gtm.viewAria,a),children:m5.map(w=>s.jsx("button",{type:"button","data-gtm-net-view-pill":w,className:r===w?"gtm-net-pill active":"gtm-net-pill","aria-pressed":r===w,onClick:()=>i(w),children:y(p5[w],a)},w))})]});return s.jsx("section",{className:"gtm-net-chart-card","data-gtm-net-channel-card":e,children:s.jsx(wm,{title:"",chartKey:"staff",attrs:{"data-gtm-chart-network":e},roles:m,colors:ag[e]??ag.direct,lang:a,header:p,pendingText:c,incompleteText:c,yAxisText:f})})}function b5({lang:e,values:n,stream:t}){const a=H.useMemo(()=>v5(n,t),[n,t]),r={direct:b.gtm.chartDirect,online:b.gtm.chartOnline,retail:b.gtm.chartRetail,reseller:b.gtm.chartReseller,inside:b.gtm.chartInside};return s.jsxs("div",{"data-gtm-net-charts":!0,children:[s.jsx(y5,{computed:a,lang:e}),s.jsxs("div",{className:"gtm-net-charts-resources","data-gtm-net-resources":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:y(b.gtm.resourcesHeading,e)}),["direct","online","retail","reseller","inside"].map(i=>s.jsx(g5,{channelKey:i,title:e==="en"?r[i].en:r[i].zh,channel:a.channels[i],lang:e},i))]})]})}const Tm={"s2.01-channel-is-a-promise":"network","s2.02-capacity-not-demand":"network","s2.04-channel-discount":"network","s2.05-own-vs-third-party":"network","s2.07-store-rent-only-own":"network","s2.03-sales-ramp":"staffing","s2.08-flat-output-rising-headcount":"staffing","s2.06-marketing-floor":"marketing"},Jf={network:"sales-network",staffing:"sales-staffing",marketing:"marketing-resources"};function x5(e){var t;const n=(t=Hi.find(a=>a.id==="gtm"))==null?void 0:t.items.find(a=>a.id===Jf[e]);return(n==null?void 0:n.title)??{zh:Jf[e],en:Jf[e]}}function S5({tab:e,lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:l,streamCount:c,activeStream:f,onSelectStream:m,onChange:p}){const w=H.useMemo(()=>$r.filter(x=>Tm[x.id]===e),[e]),g=H.useMemo(()=>{const x={};for(let _=1;_<=3;_+=1){const M=t[`product.stream.${String(_)}.name`];typeof M=="string"&&M.trim().length>0&&(x[_]=M)}return x},[t]),T=H.useMemo(()=>{const x=[];for(let _=1;_<=c;_+=1)x.push({index:_,complete:!0});return x},[c]);return s.jsxs(s.Fragment,{children:[s.jsx(ox,{streams:T,active:f,names:g,lang:n,onSelect:m}),s.jsxs("div",{className:"rs-layout rs-layout--pricing","data-rs-layout":!0,"data-gtm-layout":!0,"data-gtm-tab":e,children:[s.jsxs("div",{className:"wizard-form",children:[s.jsx("div",{className:"unit-slim rs-col-head","data-gtm-head":!0,children:s.jsx("h2",{children:y(x5(e),n)})}),s.jsxs(Ai,{className:"wizard-card",children:[e==="network"&&s.jsx(w5,{lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:l,activeStream:f,onChange:p}),e==="staffing"&&s.jsx(E5,{lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:l,onChange:p}),e==="marketing"&&s.jsx(z5,{lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:l,onChange:p})]})]}),s.jsxs("div",{className:"rs-charts-col","data-gtm-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-gtm-charts-head":!0,children:y(b.tir.chartsHeading,n)}),s.jsxs(Ai,{className:"wizard-card",children:[e==="network"&&s.jsx(b5,{lang:n,values:t,stream:f}),e==="staffing"&&s.jsx(ng,{kind:"staff",lang:n,values:t}),e==="marketing"&&s.jsx(ng,{kind:"marketing",lang:n,values:t})]})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:y(b.tree.tutorialHeading,n)}),w.map(x=>s.jsx(N5,{unit:x,lang:n},x.id))]})]})]})}const _r=["q1","q2","q3","q4","y2","y3","y4","y5"];function ig({driver:e,value:n,lang:t,violations:a,onChange:r}){const l=`${H.useId()}-msg`,[c,f]=e.validRange??[void 0,void 0],m=a.filter(g=>g.driverId===e.id&&g.level==="error"),p=a.filter(g=>g.driverId===e.id&&g.level==="warning"),w=c!==void 0&&f!==void 0?`${y(b.form.range,t)}: ${yr(c,e,t)} – ${yr(f,e,t)}`:void 0;return s.jsxs("span",{"data-driver-id":e.id,className:["gtm-net-cell",m.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:typeof n=="number"?n:"","aria-label":y(e.label,t),"aria-describedby":m.length>0||p.length>0?l:void 0,title:w,min:c,max:f,step:1,onChange:g=>r(e.id,g.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[m.map(g=>s.jsx("p",{className:"msg-error",children:y(g.message,t)},g.ruleId)),p.map(g=>s.jsx("p",{className:"msg-warning",children:y(g.message,t)},g.ruleId))]})]})}function w5({lang:e,values:n,violations:t,sessionDrivers:a,activeStream:r,onChange:i}){const{byId:l}=H.useMemo(()=>{const g=new Map;for(const T of a)g.set(T.id,T);return{byId:g}},[a]),c=H.useMemo(()=>mm.map(g=>l.get(`gtm.stream.${r}.channelMix.${g.slug}`)).filter(g=>g!==void 0),[l,r]),f=H.useMemo(()=>mm.filter(g=>n[`gtm.stream.${r}.channelMix.${g.slug}`]===!0),[n,r]),m=l.get("gtm.store.rentPerStorePerMonth"),p=H.useMemo(()=>f.map(g=>({def:g,rows:g.bases.map(T=>({base:T,drivers:_r.map(x=>l.get(`gtm.stream.${r}.${T}.${x}`)).filter(x=>x!==void 0)})).filter(T=>T.drivers.length>0)})).filter(g=>g.rows.length>0),[f,l,r]),w=g=>n[g.id]??(Array.isArray(g.default)?g.default[0]??0:g.default);return s.jsxs("div",{"data-gtm-network":!0,children:[s.jsxs("div",{"data-gtm-channel-mix":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:y(b.gtm.channelMixHeading,e)}),c.map(g=>s.jsxs("label",{className:"gtm-tick","data-driver-id":g.id,title:y(g.question,e),children:[s.jsx("span",{className:"gtm-tick-label",children:y(g.label,e)}),s.jsx("input",{type:"checkbox",checked:n[g.id]===!0,onChange:T=>i(g.id,T.currentTarget.checked)})]},g.id))]}),f.length===0&&s.jsx("p",{className:"hint","data-gtm-channel-empty":!0,children:y(b.gtm.channelMixEmpty,e)}),p.map(({def:g,rows:T})=>s.jsxs("div",{"data-gtm-channel-section":g.slug,children:[s.jsx("h4",{className:"gtm-section-heading",children:y(g.label,e)}),s.jsxs("div",{className:"gtm-net-scroll",children:[s.jsxs("div",{className:"gtm-net-row gtm-net-band","aria-hidden":"true","data-gtm-net-band":!0,children:[s.jsx("span",{}),s.jsx("span",{className:"gtm-net-group-y1",children:y(b.devteam.groupY1,e)})]}),s.jsxs("div",{className:"gtm-net-row gtm-net-head","data-gtm-net-head":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:y(g.label,e)}),_r.map(x=>s.jsx("span",{className:"gtm-net-colhead",children:x.toUpperCase()},x))]}),T.map(({base:x,drivers:_})=>s.jsxs("div",{className:"gtm-net-row","data-series-base":`gtm.stream.${r}.${x}`,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:lx(_,e)}),_.map(M=>s.jsx(ig,{driver:M,value:w(M),lang:e,violations:t,onChange:i},M.id))]},x))]}),g.slug==="storeOwn"&&m!==void 0&&s.jsxs("div",{className:"gtm-net-rentline","data-gtm-rent-section":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:y(b.gtm.networkRentHeading,e)}),s.jsx(ig,{driver:m,value:w(m),lang:e,violations:t,onChange:i})]})]},g.slug))]})}function Ql({driver:e,value:n,lang:t,violations:a,onChange:r}){const i=(e==null?void 0:e.id)??"",l=a.filter(p=>p.driverId===i),[c,f]=(e==null?void 0:e.validRange)??[void 0,void 0],m=String(typeof n=="number"?n:n??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":i,children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Br,value:m,"aria-label":e===void 0?i:y(e.label,t),min:c,max:f,step:1,onChange:p=>{const w=p.currentTarget.valueAsNumber;r(i,w)}}),l.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:l.map(p=>s.jsx("p",{className:p.level==="error"?"msg-error":"msg-warning",children:y(p.message,t)},p.ruleId))})]})}function Em({attrs:e,value:n,pending:t}){return t?s.jsx("span",{className:"devteam-sys-pending",...e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),...e,tabIndex:-1,"aria-hidden":"true"})}const sg=200;function yx({strategyId:e,title:n,ask:t,filled:a,lang:r,onChange:i}){const l=String(a[e]??""),c=mx(l);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:n}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:t}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":e,value:l,onChange:f=>i(e,f.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:c>sg?"devteam-wordcount over":"devteam-wordcount",children:[c," / ",sg]})]})]})}function T5({flagId:e,manual:n,lang:t,onChange:a}){return s.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":e,role:"radiogroup",children:[s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:e,value:"Y",checked:n,"aria-label":y(b.devteam.modeManual,t),onChange:()=>a(e,"Y")}),s.jsx("span",{"aria-hidden":"true",children:"M"})]}),s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:e,value:"N",checked:!n,"aria-label":y(b.devteam.modeAuto,t),onChange:()=>a(e,"N")}),s.jsx("span",{"aria-hidden":"true",children:"S"})]})]})}function E5({lang:e,values:n,filled:t,violations:a,sessionDrivers:r,onChange:i}){const{byId:l}=H.useMemo(()=>{const m=new Map;for(const p of r)m.set(p.id,p);return{byId:m}},[r]),c=G0(n),f=["mainMarket","overseas"].map(m=>{const p=fo.filter(w=>w.market===m);return s.jsxs("div",{"data-gtm-section":m,children:[s.jsx("h4",{className:"gtm-section-heading",children:y(m==="mainMarket"?b.gtm.staffingMarketMain:b.gtm.staffingMarketOverseas,e)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:y(b.devteam.groupY1,e)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:y(b.gtm.colRole,e)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colSalary,e)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colSpan,e)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colMode,e)}),_r.map(w=>s.jsx("span",{className:"devteam-colhead",children:w.toUpperCase()},w))]}),p.map(w=>{const g=`gtm.salesStaffing.${m}.${w.role}`,T=`${g}.manualFlag`,x=String(n[T]??w.flagDefault)==="Y",_=c.roles[fo.indexOf(w)];return s.jsxs("div",{className:"devteam-row","data-gtm-role":`${m}.${w.role}`,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:e==="en"?w.roleEn:w.roleZh}),s.jsx(Ql,{driver:l.get(`${g}.salary`),value:n[`${g}.salary`],lang:e,violations:a,onChange:i}),w.spanRow!==void 0?s.jsx(Ql,{driver:l.get(`${g}.spanOfControl`),value:n[`${g}.spanOfControl`],lang:e,violations:a,onChange:i}):s.jsx("span",{className:"devteam-cell","data-gtm-nospan":!0,children:"—"}),s.jsx(T5,{flagId:T,manual:x,lang:e,onChange:i}),_r.map((M,N)=>x?s.jsx(Ql,{driver:l.get(`${g}.headcount.${M}`),value:n[`${g}.headcount.${M}`],lang:e,violations:a,onChange:i},M):s.jsx(Em,{attrs:{"data-gtm-hc":`${g}.headcount.${M}`},value:(_==null?void 0:_.periods[N])??0,pending:!c.ok},M))]},w.role)})]})]},m)});return s.jsxs("div",{"data-gtm-staffing":!0,children:[f,s.jsx("div",{className:"devteam-scroll",children:s.jsxs("div",{className:"devteam-row","data-gtm-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:y(b.gtm.salesSubtotal,e)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),_r.map((m,p)=>s.jsx(Em,{attrs:{"data-gtm-subtotal-cell":m},value:c.salesTotal[p]??0,pending:!c.ok},m))]})}),s.jsx("p",{className:"devteam-legend-ms","data-gtm-legend":!0,children:y(b.devteam.legendMS,e)}),s.jsx(yx,{strategyId:"gtm.salesStaffing.strategyNote",title:y(b.gtm.staffingStrategyTitle,e),ask:y(b.gtm.staffingStrategyAsk,e),filled:t,lang:e,onChange:i})]})}function z5({lang:e,values:n,filled:t,violations:a,sessionDrivers:r,onChange:i}){const{byId:l,budgetRows:c}=H.useMemo(()=>{const m=new Map;for(const g of r)m.set(g.id,g);const w=po((g=>g.map(T=>m.get(T)).filter(T=>T!==void 0))(["gtm.marketing.budget.method","gtm.marketing.budget.floor","gtm.marketing.budget.pctOfRevenue","gtm.marketing.budget.manual.1"]),r);return{byId:m,budgetRows:w}},[r]),f=G0(n);return s.jsxs("div",{"data-gtm-marketing":!0,children:[s.jsxs("div",{"data-gtm-section":"marketingStaff",children:[s.jsx("h4",{className:"gtm-section-heading",children:y(b.gtm.marketingStaffHeading,e)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:y(b.devteam.groupY1,e)})]}),s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:y(b.gtm.colRole,e)}),s.jsx("span",{className:"devteam-colhead",children:y(b.devteam.colSalary,e)}),_r.map(m=>s.jsx("span",{className:"devteam-colhead",children:m.toUpperCase()},m))]}),yd.map(m=>{const p=`gtm.marketing.staff.${m.role}`;return s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-role":p,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:e==="en"?m.roleEn:m.roleZh}),s.jsx(Ql,{driver:l.get(`${p}.salary`),value:n[`${p}.salary`],lang:e,violations:a,onChange:i}),_r.map(w=>s.jsx(Ql,{driver:l.get(`${p}.headcount.${w}`),value:n[`${p}.headcount.${w}`],lang:e,violations:a,onChange:i},w))]},m.role)}),s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-marketing-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:y(b.gtm.marketingSubtotal,e)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),_r.map((m,p)=>s.jsx(Em,{attrs:{"data-gtm-subtotal-cell":m},value:f.marketingTotal[p]??0,pending:!f.ok},m))]})]})]}),s.jsxs("div",{"data-gtm-section":"marketingBudget",children:[s.jsx("h4",{className:"gtm-section-heading",children:y(b.gtm.marketingBudgetHeading,e)}),s.jsx(C5,{rows:c,values:n,filled:t,lang:e,violations:a,onChange:i})]}),s.jsx(yx,{strategyId:"gtm.marketing.strategyNote",title:y(b.gtm.marketingStrategyTitle,e),ask:y(b.gtm.marketingStrategyAsk,e),filled:t,lang:e,onChange:i})]})}const ri="gtm.marketing.budget.method",j5="gtm.marketing.budget.manual";function C5({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const x of e)x.kind==="single"?l.set(x.driver.id,x.driver):x.series.base===j5&&(c=x.series);const f=l.get(ri),m=l.get("gtm.marketing.budget.pctOfRevenue"),p=l.get("gtm.marketing.budget.floor"),w=String(n[ri]??"N")!=="Y",g=r.filter(x=>x.driverId===ri&&x.level==="error"),T=r.filter(x=>x.driverId===ri&&x.level==="warning");return s.jsxs("div",{"data-gtm-budget-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":ri,"data-gtm-budget-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:y(f.label,a)})}),s.jsx("p",{className:"field-question",children:y(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":y(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"system",checked:w,onChange:()=>i(ri,"N")}),s.jsx("span",{children:y(b.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"manual",checked:!w,onChange:()=>i(ri,"Y")}),s.jsx("span",{children:y(b.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[g.map(x=>s.jsx("p",{className:"msg-error",children:y(x.message,a)},x.ruleId)),T.map(x=>s.jsx("p",{className:"msg-warning",children:y(x.message,a)},x.ruleId))]})]}),w?s.jsxs(s.Fragment,{children:[m!==void 0&&s.jsx(mo,{driver:m,value:n[m.id]??m.default,lang:a,violations:r.filter(x=>x.driverId===m.id),onChange:x=>i(m.id,x),noSlider:!0}),p!==void 0&&s.jsx(mo,{driver:p,value:n[p.id]??p.default,lang:a,violations:r.filter(x=>x.driverId===p.id),onChange:x=>i(p.id,x),noSlider:!0})]}):c!==void 0&&s.jsx(L0,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:y(b.gtm.budgetHeading,a)})]})}function N5({unit:e,lang:n}){return s.jsx(Ai,{className:"wizard-card gtm-guide",children:s.jsxs("div",{"data-gtm-guide":!0,"data-gtm-guide-unit":e.id,children:[s.jsx("h4",{children:y(e.title,n)}),s.jsxs("p",{className:"hint",children:[e.runtimeMinutes," ",y(b.unit.runtime,n)]}),s.jsx("p",{children:y(e.learningOutcome,n)})]})})}function _5(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function O5({topicId:e,lang:n}){const[t,a]=H.useState(null);H.useEffect(()=>{let i=!1;const l=[];return(async()=>{const c=await Ks(ic(e));let f=Zj[e][n];if(c!==void 0)try{const g=JSON.parse(c),T=n==="zh"?g.zh:g.en;typeof T=="string"&&T.length>0&&(f=T)}catch{}const m={guide:f},p=await ct(ac(e));if((p==null?void 0:p.blob)!==void 0){const g=_5(p.blob);g!==""&&l.push(g),m.doc={href:g}}else if((p==null?void 0:p.url)!==void 0)p.url!==""&&(m.doc={href:p.url});else{const g=bm[e];g!==void 0&&(m.doc={href:g})}const w=await ct(rc(e));if(w!==void 0&&(m.video=w),!i)a(m);else for(const g of l)URL.revokeObjectURL(g)})(),()=>{i=!0}},[e,n]);const r=nx[e];return s.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[s.jsx("h3",{children:y(r,n)}),s.jsxs("div",{"data-topic-guide":!0,children:[s.jsx("p",{className:"tutorial-label",children:y(b.tutorial.guideHeading,n)}),s.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&s.jsxs("div",{"data-topic-doc-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:y(b.tutorial.docHeading,n)}),s.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:y(b.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&s.jsxs("div",{"data-topic-video-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:y(b.tutorial.videoHeading,n)}),s.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>xd(t.video),children:y(b.tutorial.playVideo,n)})]})]})}const gx=[1,2,3],A5={1:b.sessions.s1,2:b.sessions.s2,3:b.sessions.s3};function R5({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return s.jsxs("nav",{className:"session-nav","aria-label":y(b.a11y.mainNav,n),children:[s.jsx("ol",{className:"session-list",children:gx.map(i=>s.jsx("li",{children:s.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[y(A5[i],n),t.has(i)&&s.jsxs("span",{className:"session-flag",children:[" · ",y(b.nav.blocked,n)]})]})},i))}),s.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?y(b.nav.blocked,n):""})]})}const lg=new Map;function M5(e){const n=lg.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return lg.set(e.test,t),t}function D5(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let l;try{l=M5(i)(n,t)}catch(c){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${c instanceof Error?c.message:String(c)}`,en:`Validation rule ${i.id} could not run: ${c instanceof Error?c.message:String(c)}`}});continue}l===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function k5(e,n,t){const a=[];for(const r of e)a.push(...D5(r,n[r],n,t.get(r)));return a}function B5(e){return e.some(n=>n.level==="error")}const og={1:"product",2:"gtm",3:"operation"},U5=new Set(["s1.08-rd-investment","s1.09-team-and-span","s1.10-service-cost-to-serve"]),Du="s1.08-rd-investment",H5="s1.09-team-and-span",ug="s1.10-service-cost-to-serve",L5=new Set(["s3.02-span-of-control"]),$5={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"},"s3.02-span-of-control":{zh:"支援服務對你生意的角色",en:"The Role of Support & Service to Your Business"}};function cg(e){const n=new Set;for(const t of Hi)for(const a of t.items)if(a.lessons.includes(e))for(const r of a.lessons)n.add(r);return[...n]}function dg({tabs:e,activeUnitId:n,lang:t,onPick:a}){return e.length<2?null:s.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var c;const i=$5[r]??((c=$r.find(f=>f.id===r))==null?void 0:c.title)??{zh:r,en:r},l=L5.has(r)&&r!==n;return s.jsx("button",{type:"button",className:l?"unit-tab unit-tab--reserved":"unit-tab","data-unit-tab":r,"aria-current":r===n?"true":void 0,"aria-disabled":l?"true":void 0,onClick:l?void 0:()=>a(r),children:y(i,t)},r)})})}const q5=(()=>{var t;const e={1:"product",2:"gtm",3:"operation"},n={};for(const a of gx){const r=Hi.find(c=>c.id===e[a]),i=(t=r==null?void 0:r.items[0])==null?void 0:t.lessons[0],l=i!==void 0?B0(i):void 0;n[a]=(l==null?void 0:l.unitIndex)??0}return n})(),Y5={zh:"回選單",en:"Back to menu"};function ku(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function eh(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function P5({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:l="zh",onLangChange:c=()=>{},onLogout:f,planInfo:m,companyName:p,userName:w,onSave:g,onSaveAs:T}){const[x,_]=H.useState(t),[M,N]=H.useState(n),[z,R]=H.useState(!1),[A,q]=H.useState(()=>{const ve=oc(t).length;return ve===0?0:Math.min(Math.max(a,0),ve-1)}),V=HC(e),F=rx(e),[ee,me]=H.useState(1),ce=Math.min(ee,F.bundling.streamCount),[Ze,sn]=H.useState(1),vn=Math.min(Ze,F.bundling.streamCount),en=H.useMemo(()=>{var ve;return((ve=U0(Hi,{progress:M,values:V.values}).sections.find(Ce=>Ce.section.id===og[x]))==null?void 0:ve.rows)??[]},[M,V.values,x]),Re=H.useMemo(()=>({...Gz(),...V.values}),[V.values]),te=H.useMemo(()=>oc(x),[x]),he=H.useMemo(()=>wy(x),[x]),{rowsFor:W,memberIds:de,advanced:K}=H.useMemo(()=>{const ve=new Map;for(const _n of he)ve.set(_n.id,_n);const Ce=new Set,Yn=new Map;for(const _n of te){const Wt=[];for(const Te of _n.drivers){const kn=ve.get(Te);kn!==void 0&&(Wt.some(Pn=>Pn.id===Te)||Wt.push(kn))}const P=Uy[_n.id];if(P!==void 0)for(const Te of he)Te.id.startsWith(P)&&!Wt.some(kn=>kn.id===Te.id)&&Wt.push(Te);const se=po(Wt,he);Yn.set(_n.id,se);for(const Te of se){const kn=Te.kind==="series"?Te.series.drivers:[Te.driver];for(const Pn of kn)Ce.add(Pn.id)}}return{rowsFor:Yn,memberIds:[...Ce],advanced:eN(x,he,new Set([...Ce,...he.filter(_n=>CC(_n.id)).map(_n=>_n.id)]))}},[te,he,x]),re=H.useMemo(()=>CN(F.bundling),[F.bundling]),ge=H.useMemo(()=>{const ve=V.values,Ce=se=>{const Te=ve[se];return Te===void 0||Te===""},Yn=new Set,_n=wy(1),Wt=new Map(_n.map(se=>[se.id,se]));for(const se of oc(1)){const Te=new Set(se.drivers),kn=new Set(se.drivers),Pn=se.drivers.map(it=>Wt.get(it)).filter(it=>it!==void 0);for(const it of po(Pn,_n)){const Za=it.kind==="series"?it.series.drivers:[it.driver];for(const Yr of Za)Te.has(Yr.id)||kn.add(Yr.id)}for(const it of kn)Yn.add(it)}for(const se of re)Yn.add(se);const P={};for(const se of Yn){const Te=/^product\.stream\.([123])\./.exec(se);Te!==null&&Ce(se)&&(P[Number(Te[1])]=!0)}return P},[V.values,re]),Ie=H.useMemo(()=>{const ve=new Map;for(const Ce of he)ve.set(Ce.id,Ce.sanityRules);return ve},[he]),qe=H.useMemo(()=>k5([...new Set([...de,...K.map(ve=>ve.id),...re])],Re,Ie),[de,K,re,Re,Ie]),nn=H.useMemo(()=>B5(qe)?new Set([x]):new Set,[qe,x]),qn=H.useMemo(()=>({values:Re}),[Re]),fn=H0(qn),rt=H.useRef(x);H.useEffect(()=>{rt.current!==x&&(rt.current=x,q(q5[x]??0))},[x]);const ae=te[A],En=(ae!==void 0?W.get(ae.id):void 0)??[],Et=(()=>{const ve=ae!==void 0?M[ae.id]??"todo":"todo";return ve in nh?ve:"todo"})(),{dirty:pe,save:ye}=V;H.useEffect(()=>{pe&&ye().catch(()=>{})},[pe,ye]);const ke=V.flushPending;H.useEffect(()=>()=>{ke()},[ke]);const ne=H.useCallback(ve=>{(async()=>{try{await V.save()}catch{}ve()})()},[V]),De=H.useCallback(ve=>{N(Ce=>{const Yn={...Ce,...ve};return k0(e,{tutorialProgress:Yn}),Yn})},[e]),hn=H.useCallback((ve,Ce)=>De({[ve]:Ce}),[De]),Nn=H.useMemo(()=>({lessonsFor(ve){const Ce=new Set;for(const Yn of ve)for(const _n of Pj(Yn))Ce.add(_n);return $r.filter(Yn=>Ce.has(Yn.id))},progress:M,onMark:hn}),[M,hn]),be=H.useCallback(ve=>{R(!1),_(ve),De({[sj]:String(ve)})},[De]),qr=H.useCallback(ve=>{const Ce=B0(ve);Ce!==void 0&&(i??(()=>{}))(Ce)},[i]),Qa=ae!==void 0&&(ae.id===ha||ae.id===Ma||ae.id in Uy),ht=ae!==void 0&&U5.has(ae.id),Ye=x===2&&ae!==void 0&&Tm[ae.id]!==void 0,Ht=Qa&&ae!==void 0?Xj[ae.id]??[]:[];return s.jsxs("div",{className:Qa||Ye?"shell shell--full":"shell",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("span",{className:"shell-brand",children:y(b.brand,l)}),s.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:y(b.home.designedBy,l)}),s.jsx(Ao,{companyName:p,userName:w})]}),s.jsx("span",{className:"header-spacer"}),r!==void 0&&s.jsx(Oi,{onClick:r,children:y(Y5,l)}),m!==void 0&&s.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:s.jsx(TC,{lang:l,name:m.name,version:m.version,compact:!0,completion:{preparedByName:m.preparedByName,preparedByTitle:m.preparedByTitle},onSave:g!==void 0?ve=>ne(()=>g(ve)):void 0,onSaveAs:T!==void 0?ve=>ne(()=>T(ve)):void 0,saveError:V.error??F.error??null,lastSavedAt:V.lastSavedAt,filledCount:Object.keys(V.values).length})}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[y(b.language,l),s.jsxs("select",{id:"wizard-lang",value:l,onChange:ve=>c(ve.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-wizard-logout":!0,onClick:f,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:y(b.home.logout,l)})]}),m!==void 0&&s.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[m.name,m.version!==void 0?` · v${m.version}`:""]}),s.jsx(R5,{current:x,lang:l,blocked:nn,onGo:be}),en.length>0&&s.jsx(SC,{sectionId:og[x],rows:en,current:{session:x,unitIndex:A},lang:l,onJump:i??(()=>{})}),s.jsxs("main",{className:"shell-main wizard-main",children:[z?s.jsx(V5,{lang:l,projection:fn,onRestart:()=>be(1)}):Ye?s.jsx(S5,{tab:Tm[ae.id]??"network",lang:l,values:Re,filled:V.values,violations:qe,teaching:Nn,sessionDrivers:he,streamCount:F.bundling.streamCount,activeStream:vn,onSelectStream:sn,onChange:(ve,Ce)=>V.setValue(ve,Ce)}):Qa?s.jsxs(s.Fragment,{children:[ae!==void 0&&s.jsx(dg,{tabs:cg(ae.id),activeUnitId:ae.id,lang:l,onPick:qr}),s.jsxs("div",{className:(ae==null?void 0:ae.id)===ha?"rs-layout rs-layout--tree":(ae==null?void 0:ae.id)===Ma||ht?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:y(ae.title,l)}),ae.id===ha||ae.id===Ma||ae.id===Du?s.jsx(I5,{unitId:ae.id,lang:l,...ae.id===Du?{label:b.tir.lessonRnD}:{}}):s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",y(b.unit.runtime,l)," ·"," ",y(nh[Et],l)]})]}),s.jsxs(Ai,{className:"wizard-card",children:[(ae==null?void 0:ae.id)===Du?s.jsx(sN,{rows:En,values:Re,filled:V.values,lang:l,violations:qe,onChange:(ve,Ce)=>V.setValue(ve,Ce)}):(ae==null?void 0:ae.id)===H5?s.jsx(Jy,{rows:En,values:Re,filled:V.values,lang:l,violations:qe,onChange:(ve,Ce)=>V.setValue(ve,Ce)}):(ae==null?void 0:ae.id)===ug?s.jsx(Jy,{group:Fy,rows:En,values:Re,filled:V.values,lang:l,violations:qe,onChange:(ve,Ce)=>V.setValue(ve,Ce)}):(ae==null?void 0:ae.id)===Ma?s.jsx(wN,{planId:e,lang:l,values:Re,filled:V.values,violations:qe,onChange:(ve,Ce)=>V.setValue(ve,Ce),bundlingState:F,activeStream:ce,onSelectStream:me,sessionDrivers:he,unfilledStreams:ge}):(ae==null?void 0:ae.id)===ha?s.jsx(tN,{planId:e,lang:l,values:Re,onChange:(ve,Ce)=>V.setValue(ve,Ce),bundlingState:F,unfilledStreams:ge}):s.jsx(ci,{rows:En,values:Re,filled:V.values,lang:l,violations:qe,teaching:Nn,onChange:(ve,Ce)=>V.setValue(ve,Ce)}),En.length===0&&(ae==null?void 0:ae.id)!==ha&&(ae==null?void 0:ae.id)!==Ma&&s.jsx("p",{className:"hint",children:y(b.form.noUnitDrivers,l)})]}),s.jsx($y,{drivers:K,values:Re,lang:l,violations:qe,onChange:(ve,Ce)=>V.setValue(ve,Ce)})]}),(ae==null?void 0:ae.id)===ha&&s.jsx(cN,{bundling:F.bundling,values:Re,lang:l}),(ae==null?void 0:ae.id)===Ma&&s.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:y(b.pricing.chartsHeading,l)}),s.jsx(jN,{lang:l,values:Re,filled:V.values,bundling:F.bundling,sessionDrivers:he,activeStream:ce})]}),ht&&s.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:y(b.tir.chartsHeading,l)}),(ae==null?void 0:ae.id)===Du?s.jsx(_N,{lang:l,values:Re,filled:V.values,projection:fn}):s.jsx(n5,{lang:l,values:Re,group:(ae==null?void 0:ae.id)===ug?Fy:void 0})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((ae==null?void 0:ae.id)===ha||(ae==null?void 0:ae.id)===Ma||ht)&&s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:y(b.tree.tutorialHeading,l)}),Ht.map(ve=>s.jsx(O5,{topicId:ve,lang:l},ve)),ae!==void 0&&!ht&&ae.id!==ha&&ae.id!==Ma&&s.jsx(yo,{lang:l,projection:fn})]})]})]}):s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsx(dg,{tabs:cg(ae.id),activeUnitId:ae.id,lang:l,onPick:qr}),ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:y(ae.title,l)}),s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",y(b.unit.runtime,l)," ·"," ",y(nh[Et],l)]})]}),s.jsxs(Ai,{className:"wizard-card",children:[s.jsx(ci,{rows:En,values:Re,filled:V.values,lang:l,violations:qe,teaching:Nn,onChange:(ve,Ce)=>V.setValue(ve,Ce)}),En.length===0&&(ae==null?void 0:ae.id)!==ha&&(ae==null?void 0:ae.id)!==Ma&&s.jsx("p",{className:"hint",children:y(b.form.noUnitDrivers,l)})]}),s.jsx($y,{drivers:K,values:Re,lang:l,violations:qe,onChange:(ve,Ce)=>V.setValue(ve,Ce)})]}),s.jsx("aside",{className:"wizard-summary","aria-label":y(b.a11y.summaryRegion,l),children:!Qa&&!Ye&&s.jsx(yo,{lang:l,projection:fn})})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:y(b.localFirst,l)})})]})}const nh={todo:b.unit.todo,read:b.unit.read,done:b.unit.done};function I5({unitId:e,lang:n,label:t}){const[a,r]=H.useState(void 0);return H.useEffect(()=>{let i=!1;return(async()=>{const l=await ct(_l(e));i||r(c=>(c==null?void 0:c.url)===(l==null?void 0:l.url)&&(c==null?void 0:c.blob)===(l==null?void 0:l.blob)?c:l)})(),()=>{i=!0}}),s.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&xd(a)},style:{fontSize:12,padding:"2px 10px"},children:y(t??b.unit.lessonVideo,n)})}function yo({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return s.jsxs(Ai,{className:"summary-card",children:[s.jsx("h2",{children:y(b.summary.title,e)}),r!==null&&s.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[y(b.summary.error,e),": ",r]}),r===null&&t===null&&a&&s.jsx("p",{role:"status","aria-live":"polite",children:y(b.summary.computing,e)}),r===null&&t===null&&!a&&s.jsx("p",{role:"status","aria-live":"polite",children:y(b.summary.waiting,e)}),t!==null&&s.jsx(K5,{lang:e,result:t})]})}function K5({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:y(b.summary.revenue,e),value:ku(n.annual.revenue[0]??0,e)},{label:y(b.summary.grossProfit,e),value:ku(n.annual.grossProfit[0]??0,e)},{label:y(b.summary.ebitda,e),value:ku(n.annual.ebitda[0]??0,e)},{label:y(b.summary.cashTrough,e),value:ku(t,e)},{label:y(b.summary.runway,e),value:a>0?y(b.summary.months,e).replace("{n}",String(a)):y(b.summary.never,e)}];return s.jsx("dl",{className:"summary-rows",children:r.map(i=>s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:i.label}),s.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function V5({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return s.jsxs(Ai,{labelledBy:a,className:"wizard-card finish-card",children:[s.jsx("h2",{id:a,children:y(b.finish.title,e)}),s.jsx("p",{children:y(b.finish.lede,e)}),r!==null&&s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:y(b.summary.year,e)}),s.jsx("th",{scope:"col",children:y(b.summary.revenue,e)}),s.jsx("th",{scope:"col",children:y(b.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:y(b.summary.ebitda,e)})]})}),s.jsx("tbody",{children:r.annual.revenue.map((i,l)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(b.summary.yearN,e).replace("{n}",String(l+1))}),s.jsx("td",{className:"tabular",children:eh(r.annual.revenue[l]??0,e)}),s.jsx("td",{className:"tabular",children:eh(r.annual.grossProfit[l]??0,e)}),s.jsx("td",{className:"tabular",children:eh(r.annual.ebitda[l]??0,e)})]},l))})]})}),s.jsx("h3",{children:y(b.finish.nextSteps,e)}),s.jsxs("ul",{children:[s.jsx("li",{children:y(b.finish.step1,e)}),s.jsx("li",{children:y(b.finish.step2,e)}),s.jsx("li",{children:y(b.finish.step3,e)})]}),s.jsx(Oi,{disabled:!0,hint:y(b.finish.exportPlaceholder,e),children:y(b.finish.exportPlaceholder,e)}),s.jsx(Oi,{onClick:t,children:y(b.finish.restart,e)})]})}function as(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function fi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function G5({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const l=H0({values:e}),c=l.result;return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:y(b.tools.simulation,n)}),s.jsx(Ao,{companyName:r,userName:i})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(Oi,{onClick:t,children:y(b.home.backToMenu,n)}),a&&s.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:y(b.home.logout,n)})]}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:y(b.simulation.hint,n)}),s.jsx(yo,{lang:n,projection:l}),l.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[y(b.summary.error,n),": ",l.error]}),s.jsx("h2",{style:{marginTop:20},children:y(b.simulation.tableHeading,n)}),c!==null&&s.jsx(bx,{lang:n,result:c}),c===null&&s.jsx("p",{role:"status","aria-live":"polite",children:l.loading?y(b.summary.computing,n):y(b.summary.waiting,n)}),s.jsx("h2",{style:{marginTop:20},children:y(b.simulation.curves,n)}),c!==null&&s.jsx(xx,{lang:n,result:c})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:y(b.home.footer,n)})})]})}function bx({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return s.jsxs("div",{className:"wide-scroll",children:[s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:y(b.summary.year,e)}),s.jsx("th",{scope:"col",children:y(b.summary.revenue,e)}),s.jsx("th",{scope:"col",children:y(b.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:y(b.summary.ebitda,e)}),s.jsx("th",{scope:"col",children:y(b.simulation.cumCash,e)})]})}),s.jsx("tbody",{children:n.annual.revenue.map((a,r)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(b.summary.yearN,e).replace("{n}",String(r+1))}),s.jsx("td",{className:"tabular",children:fi(n.annual.revenue[r]??0,e)}),s.jsx("td",{className:"tabular",children:fi(n.annual.grossProfit[r]??0,e)}),s.jsx("td",{className:"tabular",children:fi(n.annual.ebitda[r]??0,e)}),s.jsx("td",{className:"tabular",children:fi(t(r),e)})]},r))})]}),s.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[y(b.summary.cashTrough,e),"：",as(Math.min(...n.annual.cumCashflow),e)]})]})}function xx({lang:e,result:n}){const t=[{label:y(b.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:y(b.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:y(b.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:y(b.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,l=t.flatMap(g=>g.points),c=Math.min(...l),m=Math.max(...l)-c||1,p=(g,T)=>i+g/Math.max(1,T-1)*(a-2*i),w=g=>r-i-(g-c)/m*(r-2*i);return s.jsxs("div",{"data-curve-chart":!0,children:[s.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(g=>s.jsx("polyline",{points:g.points.map((T,x)=>`${p(x,g.points.length)},${w(T)}`).join(" "),fill:"none",stroke:g.color,strokeWidth:2},g.label))}),s.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(g=>s.jsx("span",{style:{color:g.color},children:g.label},g.label))})]})}const Bu=["l1","l2","l3"];function Q5({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:l}){const c=U0(Hi,{progress:e.tutorialProgress,values:e.values}),f=H0({values:e.values}),m=bd.filter(x=>e.values[x.id]!==void 0),p=f.result,w=a===void 0,g=y(a===void 0?b.tools.reporting:b.reports[a],n),T=s.jsx("p",{role:"status","aria-live":"polite",children:f.loading?y(b.summary.computing,n):y(b.summary.waiting,n)});return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:g}),s.jsx(Ao,{companyName:i,userName:l})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(Oi,{onClick:t,children:y(b.home.backToMenu,n)}),r&&s.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:y(b.home.logout,n)})]}),w&&s.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[s.jsx("h2",{children:y(b.reporting.infoHeading,n)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reporting.planName,n)}),s.jsx("dd",{children:e.name!==""?e.name:y(b.reporting.notFilled,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reporting.company,n)}),s.jsx("dd",{children:e.company?e.company:y(b.reporting.notFilled,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reporting.preparedBy,n)}),s.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:y(b.reporting.notFilled,n)})]}),e.version!==void 0&&s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.version.label,n)}),s.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[s.jsx(yo,{lang:n,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[y(b.summary.error,n),": ",f.error]})]}),(w||a==="kpi")&&s.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[s.jsx("h2",{children:y(b.reporting.progressHeading,n)}),s.jsxs("p",{children:[y(b.home.totalProgress,n)," ",s.jsxs("strong",{children:[c.overallDone," / ",c.overallTotal]}),"（",c.overallPct,"%）"]})]}),w&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[s.jsx("h2",{children:y(b.reporting.figuresHeading,n)}),s.jsx(yo,{lang:n,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[y(b.summary.error,n),": ",f.error]})]}),a==="projection"&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{style:{marginTop:20},children:y(b.simulation.tableHeading,n)}),p!==null?s.jsx(bx,{lang:n,result:p}):T,s.jsx("h2",{style:{marginTop:20},children:y(b.simulation.curves,n)}),p!==null&&s.jsx(xx,{lang:n,result:p})]}),a==="investment"&&s.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:p===null?T:s.jsxs(s.Fragment,{children:[s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reportMetrics.irr,n)}),s.jsx("dd",{className:"tabular",children:p.metrics.irr===null?"—":`${(p.metrics.irr*100).toFixed(1)}%`})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reportMetrics.payback,n)}),s.jsx("dd",{className:"tabular",children:y(b.summary.months,n).replace("{n}",fi(p.metrics.paybackMonths,n))})]})]}),s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),Bu.map(x=>s.jsx("th",{scope:"col",children:x.toUpperCase()},x))]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(b.reportMetrics.npv,n)}),Bu.map(x=>s.jsx("td",{className:"tabular",children:as(p.metrics.npv[x],n)},x))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(b.reportMetrics.ev,n)}),Bu.map(x=>s.jsx("td",{className:"tabular",children:as(p.metrics.enterpriseValue[x],n)},x))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(b.reportMetrics.tvs,n)}),Bu.map(x=>s.jsx("td",{className:"tabular",children:`${(p.metrics.terminalValueShare[x]*100).toFixed(1)}%`},x))]})]})]})}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:y(b.reportMetrics.tiersHint,n)})]})}),a==="customers"&&s.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:p===null?T:s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),p.metrics.cac.map((x,_)=>s.jsx("th",{scope:"col",children:y(b.summary.yearN,n).replace("{n}",String(_+1))},_))]})}),s.jsx("tbody",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(b.reportMetrics.cac,n)}),p.metrics.cac.map((x,_)=>s.jsx("td",{className:"tabular",children:Number.isNaN(x)?"—":as(x,n)},_))]})})]})}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reportMetrics.ltv,n)}),s.jsx("dd",{className:"tabular",children:p.metrics.ltv===null?"—":as(p.metrics.ltv,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reportMetrics.ltvToCac,n)}),s.jsx("dd",{className:"tabular",children:p.metrics.ltvToCac===null?"—":p.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&s.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:p===null?T:s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.summary.runway,n)}),s.jsx("dd",{className:"tabular",children:p.metrics.runwayMonths>0?y(b.summary.months,n).replace("{n}",fi(p.metrics.runwayMonths,n)):y(b.summary.never,n)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:y(b.reportMetrics.peakFunding,n)}),s.jsx("dd",{className:"tabular",children:as(p.metrics.peakFunding,n)})]})]})}),w&&s.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[s.jsx("h2",{children:y(b.reporting.driversHeading,n)}),m.length===0?s.jsx("p",{children:y(b.reporting.noDrivers,n)}):s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:y(b.form.driverLabel,n)}),s.jsx("th",{scope:"col",children:y(b.summary.year,n)})]})}),s.jsx("tbody",{children:m.map(x=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:y(x.label,n)}),s.jsx("td",{className:"tabular",children:Z5(e.values[x.id],n)})]},x.id))})]})})]})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:y(b.home.footer,n)})})]})}function Z5(e,n){return typeof e=="number"?fi(e,n):String(e)}function X5(){const[e,n]=H.useState(null),[t,a]=H.useState(null),[r,i]=H.useState(null),[l,c]=H.useState(null),[f,m]=H.useState(void 0),p=()=>{(async()=>{const K=await ct(tc);(K==null?void 0:K.blob)!==void 0&&typeof URL.createObjectURL=="function"?m(URL.createObjectURL(K.blob)):m(void 0)})()},[w,g]=H.useState(void 0),[T,x]=H.useState([]),[_,M]=H.useState(!1),[N,z]=H.useState(()=>ej()),R=K=>{z(K),_y(K),r!==null&&Xz(r,K)},A=W2,q=K=>(async()=>{try{i(K),M(!1);const re=await Al(K),ge=(re==null?void 0:re.role)==="admin";c(ge?"admin":"user"),g(re==null?void 0:re.company),(re==null?void 0:re.lang)!==void 0&&re.lang!==N&&(z(re.lang),_y(re.lang)),await Vz();const qe=(await ma()).filter(nn=>nn.savedAt!==void 0&&(!nn.owner||nn.owner===K))[0]??await qf(y(b.brand,(re==null?void 0:re.lang)??N),K,(re==null?void 0:re.company)!==void 0?re.company:void 0);n(qe),x(await ma()),vn(),p(),me(ge?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(A,JSON.stringify({username:K}))}catch(re){a(re instanceof Error?re.message:String(re))}})(),V=H.useRef(!1);H.useEffect(()=>{V.current||(V.current=!0,(async()=>{const K=localStorage.getItem(A);if(K===null)return;let re="";try{re=JSON.parse(K).username??""}catch{localStorage.removeItem(A);return}if(re===""){localStorage.removeItem(A);return}if(await Al(re)===void 0){localStorage.removeItem(A);return}await q(re)})())},[]);const F=()=>{localStorage.removeItem(A),i(null),c(null),me({kind:"menu"})},[ee,me]=H.useState({kind:"menu"}),[ce,Ze]=H.useState({intro:!1,modules:{},handouts:{}}),sn=async()=>{const K=await ct($2)!==void 0,re={};for(const Ie of ho)re[Ie.id]=await ct(q2(Ie.id))!==void 0;const ge={};for(const Ie of ho)ge[Ie.id]=await ct(Gl(Ie.id))!==void 0;return{intro:K,modules:re,handouts:ge}},vn=()=>{sn().then(Ze)},[en,Re]=H.useState(void 0),te=()=>{Ks("disclaimer").then(Re)},he=K=>{(async()=>{const re=await ct(K);re!==void 0&&xd(re)})()},W=K=>{(async()=>{const re=await ct(Gl(K));if((re==null?void 0:re.blob)!==void 0&&typeof URL.createObjectURL=="function"){const ge=URL.createObjectURL(re.blob),Ie=document.createElement("a");Ie.href=ge,Ie.download=`${K}.pdf`,document.body.appendChild(Ie),Ie.click(),Ie.remove(),URL.revokeObjectURL(ge)}})()},de=()=>{vn(),te(),p(),(async()=>{if(r!==null){const K=await Al(r);g(K==null?void 0:K.company)}})()};return H.useEffect(()=>{vn(),te(),p()},[]),ee.kind==="admin"?s.jsx(Wj,{lang:N,onBack:()=>me({kind:"menu"}),onChanged:de,onLogout:F,userName:r??"",companyName:w}):r===null?s.jsx(Jz,{lang:N,logoUrl:f,onSignedIn:K=>{q(K)}}):t!==null?s.jsxs("div",{className:"shell",children:[s.jsx("main",{className:"shell-main",children:s.jsx("p",{className:"msg-error",role:"alert",children:t})}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:b.localFirst.zh})})]}):e===null?s.jsx("div",{className:"shell",children:s.jsx("main",{className:"shell-main",children:s.jsx("p",{role:"status","aria-live":"polite",children:b.summary.computing.zh})})}):ee.kind==="wizard"?s.jsx(P5,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ee.target.session,initialUnit:ee.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:w,userName:r??"",onSave:K=>{(async()=>{const re=await k0(e.id,K!==void 0?{preparedByName:K.preparedByName,preparedByTitle:K.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});re!==void 0&&n(re),x(await ma())})()},onSaveAs:K=>{(async()=>{const re=await Pz(e,K);x(await ma()),n(re)})()},onExit:()=>{(async()=>{await Pc();const K=await sc(e.id);K!==void 0&&n(K),x(await ma()),me({kind:"menu"})})()},onJump:K=>{(async()=>{await Pc();const re=await sc(e.id);re!==void 0&&n(re),me({kind:"wizard",target:K})})()},lang:N,onLangChange:R,onLogout:F},`${String(e.id)}:${String(ee.target.session)}:${String(ee.target.unitIndex)}`):ee.kind==="simulation"||ee.kind==="reporting"?ee.kind==="simulation"?s.jsx(G5,{values:e.values,lang:N,onBack:()=>me({kind:"menu"}),onLogout:F,companyName:w,userName:r??""}):s.jsx(Q5,{plan:e,lang:N,section:ee.section,onBack:()=>me({kind:"menu"}),onLogout:F,companyName:w,userName:r??""}):s.jsx(Gj,{progress:e.tutorialProgress,values:e.values,lang:N,onLangChange:R,companyName:w,userName:r??"",planOpened:_,isAdmin:l==="admin",logoUrl:f,onOpenItem:K=>me({kind:"wizard",target:K}),onOpenTool:K=>me({kind:K}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:T.filter(K=>K.savedAt!==void 0&&(!K.owner||K.owner===r)).map(K=>({id:K.id,name:K.name,version:K.version,updatedAt:K.updatedAt,versionFamilyId:K.versionFamilyId,versionNote:K.versionNote,preparedByName:K.preparedByName})),onLogout:F,onSwitchPlan:K=>{(async()=>{const re=await sc(K);re!==void 0&&(n(re),M(!0))})()},onNewPlan:K=>{(async()=>{const re=r!==null?await Al(r):void 0,ge=await qf(K.name,r??void 0,re==null?void 0:re.company,{version:K.version.trim()!==""?K.version.trim():"0.0",versionNote:K.usage,preparedByName:K.completedBy,saved:!0});x(await ma()),n(ge),M(!0)})()},onDeletePlan:(K,re)=>(async()=>{if(!await G2(r??"",re))return!1;const Ie=(e==null?void 0:e.id)===K;await Iz(K);const qe=await ma();if(x(qe),Ie){const qn=qe.filter(fn=>fn.savedAt!==void 0&&(!fn.owner||fn.owner===r))[0]??await qf(y(b.brand,N),r??void 0,w!==void 0&&w!==""?w:void 0);n(qn)}return!0})(),mediaHasVideo:ce,onPlayVideo:he,mediaHasHandout:ce.handouts,onOpenHandout:W,onOpenAdmin:()=>me({kind:"admin"}),onOpenReport:K=>me({kind:"reporting",section:K}),disclaimer:en})}typeof document<"u"&&SE(yE,document);const Sx=document.getElementById("root");if(Sx===null)throw new Error("main: #root is missing from index.html");vE.createRoot(Sx).render(s.jsx(H.StrictMode,{children:s.jsx(X5,{})}));export{Y0 as C,Sm as E,Gc as M,Ri as S,u4 as a,c4 as b,kN as c,Qc as d,q0 as e,BN as f,qN as g,hx as h,vx as i,Sd as j,UN as k,Ke as n,LN as p,Mo as r,d4 as s,$N as u,Fn as z};
