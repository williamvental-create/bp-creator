var Eb=Object.defineProperty;var Tb=(e,n,t)=>n in e?Eb(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Ir=(e,n,t)=>Tb(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function t(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(r){if(r.ep)return;r.ep=!0;const l=t(r);fetch(r.href,l)}})();var Q0=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function zb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var tp={exports:{}},To={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cb=Symbol.for("react.transitional.element"),_b=Symbol.for("react.fragment");function ap(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:Cb,type:e,key:a,ref:n!==void 0?n:null,props:t}}To.Fragment=_b;To.jsx=ap;To.jsxs=ap;tp.exports=To;var c=tp.exports,rp={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vd=Symbol.for("react.transitional.element"),Ob=Symbol.for("react.portal"),Nb=Symbol.for("react.fragment"),Db=Symbol.for("react.strict_mode"),Ab=Symbol.for("react.profiler"),jb=Symbol.for("react.consumer"),Rb=Symbol.for("react.context"),Mb=Symbol.for("react.forward_ref"),Bb=Symbol.for("react.suspense"),Ub=Symbol.for("react.memo"),lp=Symbol.for("react.lazy"),Hb=Symbol.for("react.activity"),qb=Symbol.for("react.view_transition"),I0=Symbol.iterator;function Lb(e){return e===null||typeof e!="object"?null:(e=I0&&e[I0]||e["@@iterator"],typeof e=="function"?e:null)}var ip={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sp=Object.assign,up={};function Yl(e,n,t){this.props=e,this.context=n,this.refs=up,this.updater=t||ip}Yl.prototype.isReactComponent={};Yl.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Yl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function op(){}op.prototype=Yl.prototype;function $d(e,n,t){this.props=e,this.context=n,this.refs=up,this.updater=t||ip}var Qd=$d.prototype=new op;Qd.constructor=$d;sp(Qd,Yl.prototype);Qd.isPureReactComponent=!0;var Z0=Array.isArray;function Sf(){}var Xe={H:null,A:null,T:null,S:null},cp=Object.prototype.hasOwnProperty;function Id(e,n,t){var a=t.ref;return{$$typeof:Vd,type:e,key:n,ref:a!==void 0?a:null,props:t}}function Yb(e,n){return Id(e.type,n,e.props)}function Zd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Vd}function kb(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var X0=/\/+/g;function Rc(e,n){return typeof e=="object"&&e!==null&&e.key!=null?kb(""+e.key):n.toString(36)}function Kb(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Sf,Sf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Jr(e,n,t,a,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Vd:case Ob:u=!0;break;case lp:return u=e._init,Jr(u(e._payload),n,t,a,r)}}if(u)return r=r(e),u=a===""?"."+Rc(e,0):a,Z0(r)?(t="",u!=null&&(t=u.replace(X0,"$&/")+"/"),Jr(r,n,t,"",function(y){return y})):r!=null&&(Zd(r)&&(r=Yb(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(X0,"$&/")+"/")+u)),n.push(r)),1;u=0;var f=a===""?".":a+":";if(Z0(e))for(var m=0;m<e.length;m++)a=e[m],l=f+Rc(a,m),u+=Jr(a,n,t,l,r);else if(m=Lb(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,l=f+Rc(a,m++),u+=Jr(a,n,t,l,r);else if(l==="object"){if(typeof e.then=="function")return Jr(Kb(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function Is(e,n,t){if(e==null)return e;var a=[],r=0;return Jr(e,a,"","",function(l){return n.call(t,l,r++)}),a}function Pb(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var F0=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function fp(e){var n=Xe.T,t={};t.types=n!==null?n.types:null,Xe.T=t;try{var a=e(),r=Xe.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Sf,F0)}catch(l){F0(l)}finally{n!==null&&t.types!==null&&(n.types=t.types),Xe.T=n}}function dp(e){var n=Xe.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else fp(dp.bind(null,e))}var Gb={map:Is,forEach:function(e,n,t){Is(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Is(e,function(){n++}),n},toArray:function(e){return Is(e,function(n){return n})||[]},only:function(e){if(!Zd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Se.Activity=Hb;Se.Children=Gb;Se.Component=Yl;Se.Fragment=Nb;Se.Profiler=Ab;Se.PureComponent=$d;Se.StrictMode=Db;Se.Suspense=Bb;Se.ViewTransition=qb;Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xe;Se.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Xe.H.useMemoCache(e)}};Se.addTransitionType=dp;Se.cache=function(e){return function(){return e.apply(null,arguments)}};Se.cacheSignal=function(){return null};Se.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=sp({},e.props),r=e.key;if(n!=null)for(l in n.key!==void 0&&(r=""+n.key),n)!cp.call(n,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&n.ref===void 0||(a[l]=n[l]);var l=arguments.length-2;if(l===1)a.children=t;else if(1<l){for(var u=Array(l),f=0;f<l;f++)u[f]=arguments[f+2];a.children=u}return Id(e.type,r,a)};Se.createContext=function(e){return e={$$typeof:Rb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:jb,_context:e},e};Se.createElement=function(e,n,t){var a,r={},l=null;if(n!=null)for(a in n.key!==void 0&&(l=""+n.key),n)cp.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){for(var f=Array(u),m=0;m<u;m++)f[m]=arguments[m+2];r.children=f}if(e&&e.defaultProps)for(a in u=e.defaultProps,u)r[a]===void 0&&(r[a]=u[a]);return Id(e,l,r)};Se.createRef=function(){return{current:null}};Se.forwardRef=function(e){return{$$typeof:Mb,render:e}};Se.isValidElement=Zd;Se.lazy=function(e){return{$$typeof:lp,_payload:{_status:-1,_result:e},_init:Pb}};Se.memo=function(e,n){return{$$typeof:Ub,type:e,compare:n===void 0?null:n}};Se.startTransition=fp;Se.unstable_useCacheRefresh=function(){return Xe.H.useCacheRefresh()};Se.use=function(e){return Xe.H.use(e)};Se.useActionState=function(e,n,t){return Xe.H.useActionState(e,n,t)};Se.useCallback=function(e,n){return Xe.H.useCallback(e,n)};Se.useContext=function(e){return Xe.H.useContext(e)};Se.useDebugValue=function(){};Se.useDeferredValue=function(e,n){return Xe.H.useDeferredValue(e,n)};Se.useEffect=function(e,n){return Xe.H.useEffect(e,n)};Se.useEffectEvent=function(e){return Xe.H.useEffectEvent(e)};Se.useId=function(){return Xe.H.useId()};Se.useImperativeHandle=function(e,n,t){return Xe.H.useImperativeHandle(e,n,t)};Se.useInsertionEffect=function(e,n){return Xe.H.useInsertionEffect(e,n)};Se.useLayoutEffect=function(e,n){return Xe.H.useLayoutEffect(e,n)};Se.useMemo=function(e,n){return Xe.H.useMemo(e,n)};Se.useOptimistic=function(e,n){return Xe.H.useOptimistic(e,n)};Se.useReducer=function(e,n,t){return Xe.H.useReducer(e,n,t)};Se.useRef=function(e){return Xe.H.useRef(e)};Se.useState=function(e){return Xe.H.useState(e)};Se.useSyncExternalStore=function(e,n,t){return Xe.H.useSyncExternalStore(e,n,t)};Se.useTransition=function(){return Xe.H.useTransition()};Se.version="19.3.1";rp.exports=Se;var X=rp.exports,hp={exports:{}},zo={},mp={exports:{}},vp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(W,ye){var me=W.length;W.push(ye);e:for(;0<me;){var Me=me-1>>>1,Be=W[Me];if(0<r(Be,ye))W[Me]=ye,W[me]=Be,me=Me;else break e}}function t(W){return W.length===0?null:W[0]}function a(W){if(W.length===0)return null;var ye=W[0],me=W.pop();if(me!==ye){W[0]=me;e:for(var Me=0,Be=W.length,Nt=Be>>>1;Me<Nt;){var it=2*(Me+1)-1,ie=W[it],we=it+1,Ce=W[we];if(0>r(ie,me))we<Be&&0>r(Ce,ie)?(W[Me]=Ce,W[we]=me,Me=we):(W[Me]=ie,W[it]=me,Me=it);else if(we<Be&&0>r(Ce,me))W[Me]=Ce,W[we]=me,Me=we;else break e}}return ye}function r(W,ye){var me=W.sortIndex-ye.sortIndex;return me!==0?me:W.id-ye.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var m=[],y=[],w=1,b=null,g=3,S=!1,N=!1,A=!1,I=!1,_=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function M(W){for(var ye=t(y);ye!==null;){if(ye.callback===null)a(y);else if(ye.startTime<=W)a(y),ye.sortIndex=ye.expirationTime,n(m,ye);else break;ye=t(y)}}function G(W){if(A=!1,M(W),!N)if(t(m)!==null)N=!0,ne||(ne=!0,Ee());else{var ye=t(y);ye!==null&&se(G,ye.startTime-W)}}var ne=!1,J=-1,F=5,V=-1;function Z(){return I?!0:!(e.unstable_now()-V<F)}function oe(){if(I=!1,ne){var W=e.unstable_now();V=W;var ye=!0;try{e:{N=!1,A&&(A=!1,C(J),J=-1),S=!0;var me=g;try{n:{for(M(W),b=t(m);b!==null&&!(b.expirationTime>W&&Z());){var Me=b.callback;if(typeof Me=="function"){b.callback=null,g=b.priorityLevel;var Be=Me(b.expirationTime<=W);if(W=e.unstable_now(),typeof Be=="function"){b.callback=Be,M(W),ye=!0;break n}b===t(m)&&a(m),M(W)}else a(m);b=t(m)}if(b!==null)ye=!0;else{var Nt=t(y);Nt!==null&&se(G,Nt.startTime-W),ye=!1}}break e}finally{b=null,g=me,S=!1}ye=void 0}}finally{ye?Ee():ne=!1}}}var Ee;if(typeof D=="function")Ee=function(){D(oe)};else if(typeof MessageChannel<"u"){var De=new MessageChannel,Vn=De.port2;De.port1.onmessage=oe,Ee=function(){Vn.postMessage(null)}}else Ee=function(){_(oe,0)};function se(W,ye){J=_(function(){W(e.unstable_now())},ye)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(W){W.callback=null},e.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<W?Math.floor(1e3/W):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_next=function(W){switch(g){case 1:case 2:case 3:var ye=3;break;default:ye=g}var me=g;g=ye;try{return W()}finally{g=me}},e.unstable_requestPaint=function(){I=!0},e.unstable_runWithPriority=function(W,ye){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var me=g;g=W;try{return ye()}finally{g=me}},e.unstable_scheduleCallback=function(W,ye,me){var Me=e.unstable_now();switch(typeof me=="object"&&me!==null?(me=me.delay,me=typeof me=="number"&&0<me?Me+me:Me):me=Me,W){case 1:var Be=-1;break;case 2:Be=250;break;case 5:Be=1073741823;break;case 4:Be=1e4;break;default:Be=5e3}return Be=me+Be,W={id:w++,callback:ye,priorityLevel:W,startTime:me,expirationTime:Be,sortIndex:-1},me>Me?(W.sortIndex=me,n(y,W),t(m)===null&&W===t(y)&&(A?(C(J),J=-1):A=!0,se(G,me-Me))):(W.sortIndex=Be,n(m,W),N||S||(N=!0,ne||(ne=!0,Ee()))),W},e.unstable_shouldYield=Z,e.unstable_wrapCallback=function(W){var ye=g;return function(){var me=g;g=ye;try{return W.apply(this,arguments)}finally{g=me}}}})(vp);mp.exports=vp;var Vb=mp.exports,pp={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $b=X;function yp(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xa(){}var Un={d:{f:xa,r:function(){throw Error(yp(522))},D:xa,C:xa,L:xa,m:xa,X:xa,S:xa,M:xa},p:0,findDOMNode:null},Qb=Symbol.for("react.portal"),Ib=Symbol.for("react.recoverable"),J0=Symbol.for("react.optimistic_key");function Zb(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qb,key:a==null?null:a===J0?J0:""+a,children:e,containerInfo:n,implementation:t}}var wi=$b.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Co(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Un;An.browser=function(e){return{$$typeof:Ib,_reason:e}};An.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(yp(299));return Zb(e,n,null,t)};An.flushSync=function(e){var n=wi.T,t=Un.p;try{if(wi.T=null,Un.p=2,e)return e()}finally{wi.T=n,Un.p=t,Un.d.f()}};An.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Un.d.C(e,n))};An.prefetchDNS=function(e){typeof e=="string"&&Un.d.D(e)};An.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Co(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,l=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Un.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:l}):t==="script"&&Un.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:l,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};An.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Co(n.as,n.crossOrigin);Un.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Un.d.M(e)};An.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Co(t,n.crossOrigin);Un.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};An.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Co(n.as,n.crossOrigin);Un.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Un.d.m(e)};An.requestFormReset=function(e){Un.d.r(e)};An.unstable_batchedUpdates=function(e,n){return e(n)};An.useFormState=function(e,n,t){return wi.H.useFormState(e,n,t)};An.useFormStatus=function(){return wi.H.useHostTransitionStatus()};An.version="19.3.1";function gp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gp)}catch(e){console.error(e)}}gp(),pp.exports=An;var Xb=pp.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hn=Vb,bp=X,Fb=Xb;function k(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xp(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ls(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Sp(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function wp(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function W0(e){if(ls(e)!==e)throw Error(k(188))}function Jb(e){var n=e.alternate;if(!n){if(n=ls(e),n===null)throw Error(k(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var l=r.alternate;if(l===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===t)return W0(r),e;if(l===a)return W0(r),n;l=l.sibling}throw Error(k(188))}if(t.return!==a.return)t=r,a=l;else{for(var u=!1,f=r.child;f;){if(f===t){u=!0,t=r,a=l;break}if(f===a){u=!0,a=r,t=l;break}f=f.sibling}if(!u){for(f=l.child;f;){if(f===t){u=!0,t=l,a=r;break}if(f===a){u=!0,a=l,t=r;break}f=f.sibling}if(!u)throw Error(k(189))}}if(t.alternate!==a)throw Error(k(190))}if(t.tag!==3)throw Error(k(188));return t.stateNode.current===t?e:n}function Ep(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Ep(e),n!==null)return n;e=e.sibling}return null}function Pn(e,n,t,a,r,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,l)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&Pn(e.child,n,t,a,r,l))return!0;e=e.sibling}return!1}function Br(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function em(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Tp(e){var n=[null,null],t=Br(e);return t===null||zp(n,e,t.child,{foundSelf:!1}),n}function zp(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&zp(e,n,t.child,a))return!0;t=t.sibling}return!1}function dn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(k(559))}}var al=null,wf=null;function Wb(e,n,t){return e===t?!0:e===n?(al=e,!0):!1}function ex(e,n,t){return e===t?(wf=e,!1):e===n?(wf!==null&&(al=e),!0):!1}function nm(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ef(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var l=n;l;l=t(l))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var $e=Object.assign,nx=Symbol.for("react.element"),Zs=Symbol.for("react.transitional.element"),vi=Symbol.for("react.portal"),rl=Symbol.for("react.fragment"),Cp=Symbol.for("react.strict_mode"),Tf=Symbol.for("react.profiler"),_p=Symbol.for("react.consumer"),qt=Symbol.for("react.context"),Xd=Symbol.for("react.forward_ref"),zf=Symbol.for("react.suspense"),Cf=Symbol.for("react.suspense_list"),Fd=Symbol.for("react.memo"),za=Symbol.for("react.lazy"),_f=Symbol.for("react.activity"),tx=Symbol.for("react.legacy_hidden"),ax=Symbol.for("react.memo_cache_sentinel"),Of=Symbol.for("react.view_transition"),rx=Symbol.for("react.recoverable"),tm=Symbol.iterator;function ii(e){return e===null||typeof e!="object"?null:(e=tm&&e[tm]||e["@@iterator"],typeof e=="function"?e:null)}var lx=Symbol.for("react.client.reference");function Nf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===lx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case rl:return"Fragment";case Tf:return"Profiler";case Cp:return"StrictMode";case zf:return"Suspense";case Cf:return"SuspenseList";case _f:return"Activity";case Of:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case vi:return"Portal";case qt:return e.displayName||"Context";case _p:return(e._context.displayName||"Context")+".Consumer";case Xd:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Fd:return n=e.displayName||null,n!==null?n:Nf(e.type)||"Memo";case za:n=e._payload,e=e._init;try{return Nf(e(n))}catch{}}return null}var pi=Array.isArray,be=bp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Le=Fb.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xr={pending:!1,data:null,method:null,action:null},Df=[],ll=-1;function $t(e){return{current:e}}function En(e){0>ll||(e.current=Df[ll],Df[ll]=null,ll--)}function Fe(e,n){ll++,Df[ll]=e.current,e.current=n}var Kt=$t(null),Yi=$t(null),Ma=$t(null),Ku=$t(null);function Pu(e,n){switch(Fe(Ma,n),Fe(Yi,e),Fe(Kt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?vv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=vv(n),e=Z1(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}En(Kt),Fe(Kt,e)}function zl(){En(Kt),En(Yi),En(Ma)}function Af(e){var n=e.memoizedState;n!==null&&(Bl._currentValue=n.memoizedState,Fe(Ku,e)),n=Kt.current;var t=Z1(n,e.type);n!==t&&(Fe(Yi,e),Fe(Kt,t))}function Gu(e){Yi.current===e&&(En(Kt),En(Yi)),Ku.current===e&&(En(Ku),Bl._currentValue=xr)}var Mc,am;function wa(e){if(Mc===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Mc=n&&n[1]||"",am=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mc+e+am}var Bc=!1;function Uc(e,n){if(!e||Bc)return"";Bc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var b=function(){throw Error()};if(Object.defineProperty(b.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(b,[])}catch(N){var g=N}Reflect.construct(e,[],b)}else{try{b.call()}catch(N){g=N}b=!1;try{var S=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),b=!0,new e}finally{b&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(N){g=N}(b=e())&&typeof b.catch=="function"&&b.catch(function(){})}}catch(N){if(N&&g&&typeof N.stack=="string")return[N.stack,g.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),u=l[0],f=l[1];if(u&&f){var m=u.split(`
`),y=f.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<y.length&&!y[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===y.length)for(a=m.length-1,r=y.length-1;1<=a&&0<=r&&m[a]!==y[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==y[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==y[r]){var w=`
`+m[a].replace(" at new "," at ");return e.displayName&&w.includes("<anonymous>")&&(w=w.replace("<anonymous>",e.displayName)),w}while(1<=a&&0<=r);break}}}finally{Bc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?wa(t):""}function ix(e,n){switch(e.tag){case 26:case 27:case 5:return wa(e.type);case 16:return wa("Lazy");case 13:return e.child!==n&&n!==null?wa("Suspense Fallback"):wa("Suspense");case 19:return wa("SuspenseList");case 0:case 15:return Uc(e.type,!1);case 11:return Uc(e.type.render,!1);case 1:return Uc(e.type,!0);case 31:return wa("Activity");case 30:return wa("ViewTransition");default:return""}}function rm(e){try{var n="",t=null;do n+=ix(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var jf=Object.prototype.hasOwnProperty,Jd=hn.unstable_scheduleCallback,Hc=hn.unstable_cancelCallback,sx=hn.unstable_shouldYield,ux=hn.unstable_requestPaint,et=hn.unstable_now,ox=hn.unstable_getCurrentPriorityLevel,Op=hn.unstable_ImmediatePriority,Np=hn.unstable_UserBlockingPriority,Vu=hn.unstable_NormalPriority,cx=hn.unstable_LowPriority,Dp=hn.unstable_IdlePriority,fx=hn.log,dx=hn.unstable_setDisableYieldValue,is=null,nt=null;function Oa(e){if(typeof fx=="function"&&dx(e),nt&&typeof nt.setStrictMode=="function")try{nt.setStrictMode(is,e)}catch{}}var tt=Math.clz32?Math.clz32:vx,hx=Math.log,mx=Math.LN2;function vx(e){return e>>>=0,e===0?32:31-(hx(e)/mx|0)|0}var Xs=256,Fs=262144,Js=4194304;function hr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function _o(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,l=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~l,a!==0?r=hr(a):(u&=f,u!==0?r=hr(u):t||(t=f&~e,t!==0&&(r=hr(t))))):(f=a&~l,f!==0?r=hr(f):u!==0?r=hr(u):t||(t=a&~e,t!==0&&(r=hr(t)))),r===0?0:n!==0&&n!==r&&!(n&l)&&(l=r&-r,t=n&-n,l>=t||l===32&&(t&4194048)!==0)?n:r}function ss(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ap(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-tt(t),r=1<<a;n|=e[a],t&=~r}return n}function px(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jp(){var e=Js;return Js<<=1,!(Js&62914560)&&(Js=4194304),e}function qc(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function us(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yx(e,n,t,a,r,l){var u=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,y=e.hiddenUpdates;for(t=u&~t;0<t;){var w=31-tt(t),b=1<<w;f[w]=0,m[w]=-1;var g=y[w];if(g!==null)for(y[w]=null,w=0;w<g.length;w++){var S=g[w];S!==null&&(S.lane&=-536870913)}t&=~b}a!==0&&Rp(e,a,0),l!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=l&~(u&~n))}function Rp(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-tt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Mp(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-tt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function Bp(e,n){var t=n&-n;return t=t&42?1:Wd(t),t&(e.suspendedLanes|n)?0:t}function Wd(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function eh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Up(){var e=Le.p;return e!==0?e:(e=window.event,e===void 0?32:pg(e.type))}function lm(e,n){var t=Le.p;try{return Le.p=e,n()}finally{Le.p=t}}var ca=Math.random().toString(36).slice(2),Sn="__reactFiber$"+ca,Gn="__reactProps$"+ca,kl="__reactContainer$"+ca,im="__reactEvents$"+ca,gx="__reactListeners$"+ca,bx="__reactHandles$"+ca,sm="__reactResources$"+ca,os="__reactMarker$"+ca,$u="__reactLoad$"+ca;function Oo(e){delete e[Sn],delete e[Gn],delete e[gx],delete e[bx]}function yr(e){var n;if(n=e[Sn])return n;for(var t=e.parentNode;t;){if(n=t[kl]||t[Sn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Ev(e);e!==null;){if(t=e[Sn])return t;e=Ev(e)}return n}e=t,t=e.parentNode}return null}function Kl(e){if(e=e[Sn]||e[kl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function yi(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(k(33))}function vl(e){var n=e[sm];return n||(n=e[sm]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function yn(e){e[os]=!0}function Hp(e){e[$u]=void 0}var qp=new Set,Lp={};function Ur(e,n){Cl(e,n),Cl(e+"Capture",n)}function Cl(e,n){for(Lp[e]=n,e=0;e<n.length;e++)qp.add(n[e])}var xx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),um={},om={};function Sx(e){return jf.call(om,e)?!0:jf.call(um,e)?!1:xx.test(e)?om[e]=!0:(um[e]=!0,!1)}var He=!1;function cm(){var e=He;return He=!1,e}function bu(e,n,t){if(Sx(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Ws(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Jt(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Xn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Yp(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function wx(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(u){t=""+u,l.call(this,u)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Rf(e){if(!e._valueTracker){var n=Yp(e)?"checked":"value";e._valueTracker=wx(e,n,""+e[n])}}function kp(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Yp(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Ex=/[\n"\\]/g;function vt(e){return e.replace(Ex,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Mf(e,n,t,a,r,l,u,f){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),n!=null?u==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Xn(n)):e.value!==""+Xn(n)&&(e.value=""+Xn(n)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),n!=null?u==="number"&&e.value==n?Lc(e,Xn(e.value)):Lc(e,Xn(n)):t!=null?Lc(e,Xn(t)):a!=null&&e.removeAttribute("value"),r==null&&l!=null&&(e.defaultChecked=!!l),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Xn(f):e.removeAttribute("name")}function Kp(e,n,t,a,r,l,u,f){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),n!=null||t!=null){if(!(l!=="submit"&&l!=="reset"||n!=null)){Rf(e);return}t=t!=null?""+Xn(t):"",n=n!=null?""+Xn(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Rf(e)}function Lc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function pl(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Xn(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Pp(e,n,t){if(n!=null&&(n=""+Xn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Xn(t):""}function Gp(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(k(92));if(pi(a)){if(1<a.length)throw Error(k(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Xn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Rf(e)}function _l(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Tx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function fm(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Tx.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Vp(e,n,t){if(n!=null&&typeof n!="object")throw Error(k(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",He=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(fm(e,r,a),He=!0)}else for(var l in n)n.hasOwnProperty(l)&&fm(e,l,n[l])}function nh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Cx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xu(e){return Cx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Lt(){}var Bf=null;function th(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var il=null,yl=null;function dm(e){var n=Kl(e);if(n&&(e=n.stateNode)){var t=e[Gn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Mf(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+vt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[Gn]||null;if(!r)throw Error(k(90));Mf(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&kp(a)}break e;case"textarea":Pp(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&pl(e,!!t.multiple,n,!1)}}}var Yc=!1;function $p(e,n,t){if(Yc)return e(n,t);Yc=!0;try{var a=e(n);return a}finally{if(Yc=!1,(il!==null||yl!==null)&&(Ko(),il&&(n=il,e=yl,yl=il=null,dm(n),e)))for(n=0;n<e.length;n++)dm(e[n])}}function ki(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Gn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(k(231,n,typeof t));return t}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Uf=!1;if(ra)try{var si={};Object.defineProperty(si,"passive",{get:function(){Uf=!0}}),window.addEventListener("test",si,si),window.removeEventListener("test",si,si)}catch{Uf=!1}var Na=null,ah=null,Su=null;function Qp(){if(Su)return Su;var e,n=ah,t=n.length,a,r="value"in Na?Na.value:Na.textContent,l=r.length;for(e=0;e<t&&n[e]===r[e];e++);var u=t-e;for(a=1;a<=u&&n[t-a]===r[l-a];a++);return Su=r.slice(e,1<a?1-a:void 0)}function wu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function eu(){return!0}function hm(){return!1}function Hn(e){function n(t,a,r,l,u){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(l):l[f]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?eu:hm,this.isPropagationStopped=hm,this}return $e(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=eu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=eu)},persist:function(){},isPersistent:eu}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},No=Hn(Xa),cs=$e({},Xa,{view:0,detail:0}),_x=Hn(cs),kc,Kc,ui,Do=$e({},cs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:rh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ui&&(ui&&e.type==="mousemove"?(kc=e.screenX-ui.screenX,Kc=e.screenY-ui.screenY):Kc=kc=0,ui=e),kc)},movementY:function(e){return"movementY"in e?e.movementY:Kc}}),mm=Hn(Do),Ox=$e({},Do,{dataTransfer:0}),Nx=Hn(Ox),Dx=$e({},cs,{relatedTarget:0}),Pc=Hn(Dx),Ax=$e({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),jx=Hn(Ax),Rx=$e({},Xa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Mx=Hn(Rx),Bx=$e({},Xa,{data:0}),vm=Hn(Bx),Ux={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Hx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},qx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Lx(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=qx[e])?!!n[e]:!1}function rh(){return Lx}var Yx=$e({},cs,{key:function(e){if(e.key){var n=Ux[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=wu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Hx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:rh,charCode:function(e){return e.type==="keypress"?wu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?wu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kx=Hn(Yx),Kx=$e({},Do,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),pm=Hn(Kx),Px=$e({},Xa,{submitter:0}),Gx=Hn(Px),Vx=$e({},cs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:rh}),$x=Hn(Vx),Qx=$e({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ix=Hn(Qx),Zx=$e({},Do,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xx=Hn(Zx),Fx=$e({},Xa,{newState:0,oldState:0,source:0}),Jx=Hn(Fx),Wx=[9,13,27,32],lh=ra&&"CompositionEvent"in window,Ei=null;ra&&"documentMode"in document&&(Ei=document.documentMode);var eS=ra&&"TextEvent"in window&&!Ei,Ip=ra&&(!lh||Ei&&8<Ei&&11>=Ei),ym=" ",gm=!1;function Zp(e,n){switch(e){case"keyup":return Wx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xp(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var sl=!1;function nS(e,n){switch(e){case"compositionend":return Xp(n);case"keypress":return n.which!==32?null:(gm=!0,ym);case"textInput":return e=n.data,e===ym&&gm?null:e;default:return null}}function tS(e,n){if(sl)return e==="compositionend"||!lh&&Zp(e,n)?(e=Qp(),Su=ah=Na=null,sl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ip&&n.locale!=="ko"?null:n.data;default:return null}}var aS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!aS[e.type]:n==="textarea"}function Fp(e,n,t,a){il?yl?yl.push(a):yl=[a]:il=a,n=vo(n,"onChange"),0<n.length&&(t=new No("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Ti=null,Ki=null;function rS(e){$1(e,0)}function Ao(e){var n=yi(e);if(kp(n))return e}function xm(e,n){if(e==="change")return n}var Jp=!1;if(ra){var Gc;if(ra){var Vc="oninput"in document;if(!Vc){var Sm=document.createElement("div");Sm.setAttribute("oninput","return;"),Vc=typeof Sm.oninput=="function"}Gc=Vc}else Gc=!1;Jp=Gc&&(!document.documentMode||9<document.documentMode)}function wm(){Ti&&(Ti.detachEvent("onpropertychange",Wp),Ki=Ti=null)}function Wp(e){if(e.propertyName==="value"&&Ao(Ki)){var n=[];Fp(n,Ki,e,th(e)),$p(rS,n)}}function lS(e,n,t){e==="focusin"?(wm(),Ti=n,Ki=t,Ti.attachEvent("onpropertychange",Wp)):e==="focusout"&&wm()}function iS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ao(Ki)}function sS(e,n){if(e==="click")return Ao(n)}function uS(e,n){if(e==="input"||e==="change")return Ao(n)}function oS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var rt=typeof Object.is=="function"?Object.is:oS;function Pi(e,n){if(rt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!jf.call(n,r)||!rt(e[r],n[r]))return!1}return!0}function Hf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Em(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tm(e,n){var t=Em(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Em(t)}}function ey(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?ey(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function ny(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Hf(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Hf(e.document)}return n}function ih(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var cS=ra&&"documentMode"in document&&11>=document.documentMode,ul=null,qf=null,zi=null,Lf=!1;function zm(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Lf||ul==null||ul!==Hf(a)||(a=ul,"selectionStart"in a&&ih(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),zi&&Pi(zi,a)||(zi=a,a=vo(qf,"onSelect"),0<a.length&&(n=new No("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=ul)))}function fr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var ol={animationend:fr("Animation","AnimationEnd"),animationiteration:fr("Animation","AnimationIteration"),animationstart:fr("Animation","AnimationStart"),transitionrun:fr("Transition","TransitionRun"),transitionstart:fr("Transition","TransitionStart"),transitioncancel:fr("Transition","TransitionCancel"),transitionend:fr("Transition","TransitionEnd")},$c={},ty={};ra&&(ty=document.createElement("div").style,"AnimationEvent"in window||(delete ol.animationend.animation,delete ol.animationiteration.animation,delete ol.animationstart.animation),"TransitionEvent"in window||delete ol.transitionend.transition);function Hr(e){if($c[e])return $c[e];if(!ol[e])return e;var n=ol[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in ty)return $c[e]=n[t];return e}var ay=Hr("animationend"),ry=Hr("animationiteration"),ly=Hr("animationstart"),fS=Hr("transitionrun"),dS=Hr("transitionstart"),hS=Hr("transitioncancel"),iy=Hr("transitionend"),sy=new Map,Yf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yf.push("scrollEnd");function Ot(e,n){sy.set(e,n),Ur(n,[e])}var mS=0;function la(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=_t.identifierPrefix;var t=mS++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Cm(e){if(e==null||typeof e=="string")return e;var n=null,t=Tl;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function fa(e,n){return e=Cm(e),n=Cm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Qu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},dt=[],cl=0,sh=0;function jo(){for(var e=cl,n=sh=cl=0;n<e;){var t=dt[n];dt[n++]=null;var a=dt[n];dt[n++]=null;var r=dt[n];dt[n++]=null;var l=dt[n];if(dt[n++]=null,a!==null&&r!==null){var u=a.pending;u===null?r.next=r:(r.next=u.next,u.next=r),a.pending=r}l!==0&&uy(t,r,l)}}function Ro(e,n,t,a){dt[cl++]=e,dt[cl++]=n,dt[cl++]=t,dt[cl++]=a,sh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function uh(e,n,t,a){return Ro(e,n,t,a),Iu(e)}function qr(e,n){return Ro(e,null,null,n),Iu(e)}function uy(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,l=e.return;l!==null;)l.childLanes|=t,a=l.alternate,a!==null&&(a.childLanes|=t),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(r=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,r&&n!==null&&(r=31-tt(t),e=l.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),l):null}function Iu(e){if(50<Bi)throw Bi=0,ju=null,Error(k(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var fl={};function vS(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function kn(e,n,t,a){return new vS(e,n,t,a)}function oh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ta(e,n){var t=e.alternate;return t===null?(t=kn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function oy(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Eu(e,n,t,a,r,l){var u=0;if(a=e,typeof a=="function")oh(a)&&(u=1);else if(typeof a=="string")u=P3(e,t,Kt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case _f:return e=kn(31,t,n,r),e.elementType=_f,e.lanes=l,e;case rl:return Sr(t.children,r,l,n);case Cp:u=8,r|=24;break;case Tf:return e=kn(12,t,n,r|2),e.elementType=Tf,e.lanes=l,e;case zf:return e=kn(13,t,n,r),e.elementType=zf,e.lanes=l,e;case Cf:return e=kn(19,t,n,r),e.elementType=Cf,e.lanes=l,e;case tx:case Of:return e=r|32,e=kn(30,t,n,e),e.elementType=Of,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case qt:u=10;break e;case _p:u=9;break e;case Xd:u=11;break e;case Fd:u=14;break e;case za:u=16,a=null;break e}u=29,t=Error(k(130,e===null?"null":typeof e,"")),a=null}return n=kn(u,t,n,r),n.elementType=e,n.type=a,n.lanes=l,n}function Sr(e,n,t,a){return e=kn(7,e,a,n),e.lanes=t,e}function Qc(e,n,t){return e=kn(6,e,null,n),e.lanes=t,e}function cy(e){var n=kn(18,null,null,0);return n.stateNode=e,n}function Ic(e,n,t){return n=kn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var _m=new WeakMap;function pt(e,n){if(typeof e=="object"&&e!==null){var t=_m.get(e);return t!==void 0?t:(n={value:e,source:n,stack:rm(n)},_m.set(e,n),n)}return{value:e,source:n,stack:rm(n)}}var dl=[],hl=0,Zu=null,Gi=0,ht=[],mt=0,Ga=null,Yt=1,kt="";function ea(e,n){dl[hl++]=Gi,dl[hl++]=Zu,Zu=e,Gi=n}function fy(e,n,t){ht[mt++]=Yt,ht[mt++]=kt,ht[mt++]=Ga,Ga=e;var a=Yt;e=kt;var r=32-tt(a)-1;a&=~(1<<r),t+=1;var l=32-tt(n)+r;if(30<l){var u=r-r%5;l=(a&(1<<u)-1).toString(32),a>>=u,r-=u,Yt=1<<32-tt(n)+r|t<<r|a,kt=l+e}else Yt=1<<l|t<<r|a,kt=e}function Mo(e){e.return!==null&&(ea(e,1),fy(e,1,0))}function ch(e){for(;e===Zu;)Zu=dl[--hl],dl[hl]=null,Gi=dl[--hl],dl[hl]=null;for(;e===Ga;)Ga=ht[--mt],ht[mt]=null,kt=ht[--mt],ht[mt]=null,Yt=ht[--mt],ht[mt]=null}function dy(e,n){ht[mt++]=Yt,ht[mt++]=kt,ht[mt++]=Ga,Yt=n.id,kt=n.overflow,Ga=e}var gn=null,Ze=null,_e=!1,Ba=null,yt=!1,kf=Error(k(519));function Va(e){var n=Error(k(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vi(pt(n,e)),kf}function Om(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Sn]=e,n[Gn]=a,t){case"dialog":Oe("cancel",n),Oe("close",n);break;case"iframe":case"object":case"embed":Oe("load",n);break;case"video":case"audio":for(t=0;t<Zi.length;t++)Oe(Zi[t],n);break;case"source":Oe("error",n);break;case"img":case"image":case"link":Oe("error",n),Oe("load",n);break;case"details":Oe("toggle",n);break;case"input":Oe("invalid",n),Kp(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Oe("invalid",n);break;case"textarea":Oe("invalid",n),Gp(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||I1(n.textContent,t)?(a.popover!=null&&(Oe("beforetoggle",n),Oe("toggle",n)),a.onScroll!=null&&Oe("scroll",n),a.onScrollEnd!=null&&Oe("scrollend",n),a.onClick!=null&&(n.onclick=Lt),n=!0):n=!1,n||Va(e,!0)}function Xu(e){for(gn=e.return;gn;)switch(gn.tag){case 5:case 31:case 13:yt=!1;return;case 27:case 3:yt=!0;return;default:gn=gn.return}}function Zr(e){if(e!==gn)return!1;if(!_e)return Xu(e),_e=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||zd(e.type,e.memoizedProps)),t=!t),t&&Ze&&Va(e),Xu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));Ze=wv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(317));Ze=wv(e)}else n===27?(n=Ze,Fa(e.type)?(e=Nd,Nd=null,Ze=e):Ze=n):Ze=gn?gt(e.stateNode.nextSibling):null;return!0}function Cr(){Ze=gn=null,_e=!1}function Zc(){var e=Ba;return e!==null&&(Ln===null?Ln=e:Ln.push.apply(Ln,e),Ba=null),e}function Vi(e){Ba===null?Ba=[e]:Ba.push(e)}var Kf=$t(null),Lr=null,na=null;function Da(e,n,t){Fe(Kf,n._currentValue),n._currentValue=t}function aa(e){e._currentValue=Kf.current,En(Kf)}function Tu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Pf(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null){var u=r.child;l=l.firstContext;e:for(;l!==null;){var f=l;l=r;for(var m=0;m<n.length;m++)if(f.context===n[m]){l.lanes|=t,f=l.alternate,f!==null&&(f.lanes|=t),Tu(l.return,t,e),a||(u=null);break e}l=f.next}}else if(r.tag===18){if(u=r.return,u===null)throw Error(k(341));u.lanes|=t,l=u.alternate,l!==null&&(l.lanes|=t),Tu(u,t,e),u=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,u=r.alternate,u!==null&&(u.lanes|=t),Tu(r.return,t,e),u=r.child,u=u!==null?u.sibling:null):u=r.child;if(u!==null)u.return=r;else for(u=r;u!==null;){if(u===e){u=null;break}if(r=u.sibling,r!==null){r.return=u.return,u=r;break}u=u.return}r=u}}function _r(e,n,t,a){e=null;for(var r=n,l=!1;r!==null;){if(!l){if(r.flags&524288)l=!0;else if(r.flags&262144)break}if(r.tag===10){var u=r.alternate;if(u===null)throw Error(k(387));if(u=u.memoizedProps,u!==null){var f=r.type;rt(r.pendingProps.value,u.value)||(e!==null?e.push(f):e=[f])}}else if(r===Ku.current){if(u=r.alternate,u===null)throw Error(k(387));u.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Bl):e=[Bl])}r=r.return}return e!==null&&Pf(n,e,t,a),n.flags|=262144,e!==null}function Fu(e){for(e=e.firstContext;e!==null;){if(!rt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Or(e){Lr=e,na=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function wn(e){return hy(Lr,e)}function nu(e,n){return Lr===null&&Or(e),hy(e,n)}function hy(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},na===null){if(e===null)throw Error(k(308));na=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else na=na.next=n;return t}var pS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},yS=hn.unstable_scheduleCallback,gS=hn.unstable_NormalPriority,un={$$typeof:qt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fh(){return{controller:new pS,data:new Map,refCount:0}}function fs(e){e.refCount--,e.refCount===0&&yS(gS,function(){e.controller.abort()})}function Nm(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var gi=null;function bS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ci=null,Gf=0,Nr=0,gl=null;function xS(e,n){if(Ci===null){var t=Ci=[];Gf=0,Nr=Lh(),gl={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Gf++,n.then(Dm,Dm),n}function Dm(){if(--Gf===0&&(gi=null,Ci!==null)){gl!==null&&(gl.status="fulfilled");var e=Ci;Ci=null,Nr=0,gl=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function SS(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var Am=be.S;be.S=function(e,n){if(A1=et(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&xS(e,n),gi!==null)for(var t=jl;t!==null;)Nm(t,gi),t=t.next;if(t=e.types,t!==null){for(var a=jl;a!==null;)Nm(a,t),a=a.next;if(Nr!==0){a=gi,a===null&&(a=gi=[]);for(var r=0;r<t.length;r++){var l=t[r];a.indexOf(l)===-1&&a.push(l)}}}Am!==null&&Am(e,n)};var wr=$t(null);function dh(){var e=wr.current;return e!==null?e:Ve.pooledCache}function zu(e,n){n===null?Fe(wr,wr.current):Fe(wr,n.pool)}function my(){var e=dh();return e===null?null:{parent:un._currentValue,pool:e}}var Pl=Error(k(460)),hh=Error(k(474)),Bo=Error(k(542)),Ju={then:function(){}};function jm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function vy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Lt,Lt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Mm(e),e===void 0&&!("reason"in n)?Error(k(600)):e;default:if(typeof n.status=="string")n.then(Lt,Lt);else{if(e=Ve,e!==null&&100<e.shellSuspendCounter)throw Error(k(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Mm(e),e}throw Er=n,Pl}}function mr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Er=t,Pl):t}}var Er=null;function Rm(){if(Er===null)throw Error(k(459));var e=Er;return Er=null,e}function Mm(e){if(e===Pl||e===Bo)throw Error(k(483))}var bl=null,$i=0;function tu(e){var n=$i;return $i+=1,bl===null&&(bl=[]),vy(bl,e,n)}function Sa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function au(e,n){throw n.$$typeof===nx?Error(k(525)):(e=Object.prototype.toString.call(n),Error(k(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function py(e){function n(_,C){if(e){var D=_.deletions;D===null?(_.deletions=[C],_.flags|=16):D.push(C)}}function t(_,C){if(!e)return null;for(;C!==null;)n(_,C),C=C.sibling;return null}function a(_){for(var C=new Map;_!==null;)_.key===null?C.set(_.index,_):C.set(_.key,_),_=_.sibling;return C}function r(_,C){return _=ta(_,C),_.index=0,_.sibling=null,_}function l(_,C,D){return _.index=D,e?(D=_.alternate,D!==null?(D=D.index,D<C?(_.flags|=2,C):D):(_.flags|=134217730,C)):(_.flags|=1048576,C)}function u(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function f(_,C,D,M){return C===null||C.tag!==6?(C=Qc(D,_.mode,M),C.return=_,C):(C=r(C,D),C.return=_,C)}function m(_,C,D,M){var G=D.type;return G===rl?(_=w(_,C,D.props.children,M,D.key),Sa(_,D),_):C!==null&&(C.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===za&&mr(G)===C.type)?(C=r(C,D.props),Sa(C,D),C.return=_,C):(C=Eu(D.type,D.key,D.props,null,_.mode,M),Sa(C,D),C.return=_,C)}function y(_,C,D,M){return C===null||C.tag!==4||C.stateNode.containerInfo!==D.containerInfo||C.stateNode.implementation!==D.implementation?(C=Ic(D,_.mode,M),C.return=_,C):(C=r(C,D.children||[]),C.return=_,C)}function w(_,C,D,M,G){return C===null||C.tag!==7?(C=Sr(D,_.mode,M,G),C.return=_,C):(C=r(C,D),C.return=_,C)}function b(_,C,D){if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return C=Qc(""+C,_.mode,D),C.return=_,C;if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Zs:return D=Eu(C.type,C.key,C.props,null,_.mode,D),Sa(D,C),D.return=_,D;case vi:return C=Ic(C,_.mode,D),C.return=_,C;case za:return C=mr(C),b(_,C,D)}if(pi(C)||ii(C))return C=Sr(C,_.mode,D,null),C.return=_,C;if(typeof C.then=="function")return b(_,tu(C),D);if(C.$$typeof===qt)return b(_,nu(_,C),D);au(_,C)}return null}function g(_,C,D,M){var G=C!==null?C.key:null;if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return G!==null?null:f(_,C,""+D,M);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Zs:return D.key===G?m(_,C,D,M):null;case vi:return D.key===G?y(_,C,D,M):null;case za:return D=mr(D),g(_,C,D,M)}if(pi(D)||ii(D))return G!==null?null:w(_,C,D,M,null);if(typeof D.then=="function")return g(_,C,tu(D),M);if(D.$$typeof===qt)return g(_,C,nu(_,D),M);au(_,D)}return null}function S(_,C,D,M,G){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return _=_.get(D)||null,f(C,_,""+M,G);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Zs:return _=_.get(M.key===null?D:M.key)||null,m(C,_,M,G);case vi:return _=_.get(M.key===null?D:M.key)||null,y(C,_,M,G);case za:return M=mr(M),S(_,C,D,M,G)}if(pi(M)||ii(M))return _=_.get(D)||null,w(C,_,M,G,null);if(typeof M.then=="function")return S(_,C,D,tu(M),G);if(M.$$typeof===qt)return S(_,C,D,nu(C,M),G);au(C,M)}return null}function N(_,C,D,M){for(var G=null,ne=null,J=C,F=C=0,V=null;J!==null&&F<D.length;F++){J.index>F?(V=J,J=null):V=J.sibling;var Z=g(_,J,D[F],M);if(Z===null){J===null&&(J=V);break}e&&J&&Z.alternate===null&&n(_,J),C=l(Z,C,F),ne===null?G=Z:ne.sibling=Z,ne=Z,J=V}if(F===D.length)return t(_,J),_e&&ea(_,F),G;if(J===null){for(;F<D.length;F++)J=b(_,D[F],M),J!==null&&(C=l(J,C,F),ne===null?G=J:ne.sibling=J,ne=J);return _e&&ea(_,F),G}for(J=a(J);F<D.length;F++)V=S(J,_,F,D[F],M),V!==null&&(e&&(Z=V.alternate,Z!==null&&J.delete(Z.key===null?F:Z.key)),C=l(V,C,F),ne===null?G=V:ne.sibling=V,ne=V);return e&&J.forEach(function(oe){return n(_,oe)}),_e&&ea(_,F),G}function A(_,C,D,M){if(D==null)throw Error(k(151));for(var G=null,ne=null,J=C,F=C=0,V=null,Z=D.next();J!==null&&!Z.done;F++,Z=D.next()){J.index>F?(V=J,J=null):V=J.sibling;var oe=g(_,J,Z.value,M);if(oe===null){J===null&&(J=V);break}e&&J&&oe.alternate===null&&n(_,J),C=l(oe,C,F),ne===null?G=oe:ne.sibling=oe,ne=oe,J=V}if(Z.done)return t(_,J),_e&&ea(_,F),G;if(J===null){for(;!Z.done;F++,Z=D.next())Z=b(_,Z.value,M),Z!==null&&(C=l(Z,C,F),ne===null?G=Z:ne.sibling=Z,ne=Z);return _e&&ea(_,F),G}for(J=a(J);!Z.done;F++,Z=D.next())Z=S(J,_,F,Z.value,M),Z!==null&&(e&&(V=Z.alternate,V!==null&&J.delete(V.key===null?F:V.key)),C=l(Z,C,F),ne===null?G=Z:ne.sibling=Z,ne=Z);return e&&J.forEach(function(Ee){return n(_,Ee)}),_e&&ea(_,F),G}function I(_,C,D,M){if(typeof D=="object"&&D!==null&&D.type===rl&&D.key===null&&D.props.ref===void 0&&(D=D.props.children),typeof D=="object"&&D!==null){switch(D.$$typeof){case Zs:e:{for(var G=D.key;C!==null;){if(C.key===G){if(G=D.type,G===rl){if(C.tag===7){t(_,C.sibling),M=r(C,D.props.children),Sa(M,D),M.return=_,_=M;break e}}else if(C.elementType===G||typeof G=="object"&&G!==null&&G.$$typeof===za&&mr(G)===C.type){t(_,C.sibling),M=r(C,D.props),Sa(M,D),M.return=_,_=M;break e}t(_,C);break}else n(_,C);C=C.sibling}D.type===rl?(M=Sr(D.props.children,_.mode,M,D.key),Sa(M,D),M.return=_,_=M):(M=Eu(D.type,D.key,D.props,null,_.mode,M),Sa(M,D),M.return=_,_=M)}return u(_);case vi:e:{for(G=D.key;C!==null;){if(C.key===G)if(C.tag===4&&C.stateNode.containerInfo===D.containerInfo&&C.stateNode.implementation===D.implementation){t(_,C.sibling),M=r(C,D.children||[]),M.return=_,_=M;break e}else{t(_,C);break}else n(_,C);C=C.sibling}M=Ic(D,_.mode,M),M.return=_,_=M}return u(_);case za:return D=mr(D),I(_,C,D,M)}if(pi(D))return N(_,C,D,M);if(ii(D)){if(G=ii(D),typeof G!="function")throw Error(k(150));return D=G.call(D),A(_,C,D,M)}if(typeof D.then=="function")return I(_,C,tu(D),M);if(D.$$typeof===qt)return I(_,C,nu(_,D),M);au(_,D)}return typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint"?(D=""+D,C!==null&&C.tag===6?(t(_,C.sibling),M=r(C,D),M.return=_,_=M):(t(_,C),M=Qc(D,_.mode,M),M.return=_,_=M),u(_)):t(_,C)}return function(_,C,D,M){try{$i=0;var G=I(_,C,D,M);return bl=null,G}catch(J){if(J===Pl||J===Bo)throw J;var ne=kn(29,J,null,_.mode);return ne.lanes=M,ne.return=_,ne}finally{}}}var Dr=py(!0),yy=py(!1),Ca=!1;function mh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Vf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ua(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ha(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,qe&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Iu(e),uy(e,null,t),n}return Ro(e,a,n,t),Iu(e)}function _i(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Mp(e,t)}}function Xc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};l===null?r=l=u:l=l.next=u,t=t.next}while(t!==null);l===null?r=l=n:l=l.next=n}else r=l=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var $f=!1;function Oi(){if($f){var e=gl;if(e!==null)throw e}}function Ni(e,n,t,a){$f=!1;var r=e.updateQueue;Ca=!1;var l=r.firstBaseUpdate,u=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var m=f,y=m.next;m.next=null,u===null?l=y:u.next=y,u=m;var w=e.alternate;w!==null&&(w=w.updateQueue,f=w.lastBaseUpdate,f!==u&&(f===null?w.firstBaseUpdate=y:f.next=y,w.lastBaseUpdate=m))}if(l!==null){var b=r.baseState;u=0,w=y=m=null,f=l;do{var g=f.lane&-536870913,S=g!==f.lane;if(S?(je&g)===g:(a&g)===g){g!==0&&g===Nr&&($f=!0),w!==null&&(w=w.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var N=e,A=f;g=n;var I=t;switch(A.tag){case 1:if(N=A.payload,typeof N=="function"){b=N.call(I,b,g);break e}b=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=A.payload,g=typeof N=="function"?N.call(I,b,g):N,g==null)break e;b=$e({},b,g);break e;case 2:Ca=!0}}g=f.callback,g!==null&&(e.flags|=64,S&&(e.flags|=8192),S=r.callbacks,S===null?r.callbacks=[g]:S.push(g))}else S={lane:g,tag:f.tag,payload:f.payload,callback:f.callback,next:null},w===null?(y=w=S,m=b):w=w.next=S,u|=g;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;S=f,f=S.next,S.next=null,r.lastBaseUpdate=S,r.shared.pending=null}}while(!0);w===null&&(m=b),r.baseState=m,r.firstBaseUpdate=y,r.lastBaseUpdate=w,l===null&&(r.shared.lanes=0),Ia|=u,e.lanes=u,e.memoizedState=b}}function gy(e,n){if(typeof e!="function")throw Error(k(191,e));e.call(n)}function by(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)gy(t[e],n)}var $a=$t(null),Wu=$t(0);function Bm(e,n){e=oa,Fe(Wu,e),Fe($a,n),oa=e|n.baseLanes}function Qf(){Fe(Wu,oa),Fe($a,$a.current)}function vh(){oa=Wu.current,En($a),En(Wu)}var Cn=$t(null),Dn=null;function qa(e){var n=e.alternate;Fe(Tn,Tn.current&1),Fe(Cn,e),Dn===null&&(n===null||$a.current!==null||n.memoizedState!==null)&&(Dn=e)}function If(e){Fe(Tn,Tn.current),Fe(Cn,e),Dn===null&&(Dn=e)}function xy(e){e.tag===22?(Fe(Tn,Tn.current),Fe(Cn,e),Dn===null&&(Dn=e)):La()}function La(){Fe(Tn,Tn.current),Fe(Cn,Cn.current)}function Fn(e){En(Cn),Dn===e&&(Dn=null),En(Tn)}var Tn=$t(0);function Qi(e,n){Fe(Cn,Cn.current),Fe(Tn,n)}function ph(e){En(Tn),En(Cn),Dn===e&&(Dn=null)}function eo(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Od(t)||Ph(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ia=0,ze=null,Ge=null,sn=null,no=!1,xl=!1,Ar=!1,to=0,Ii=0,Sl=null,wS=0;function tn(){throw Error(k(321))}function yh(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!rt(e[t],n[t]))return!1;return!0}function gh(e,n,t,a,r,l){return ia=l,ze=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,be.H=e===null||e.memoizedState===null?Fy:Jy,Ar=!1,l=t(a,r),Ar=!1,xl&&(l=wy(n,t,a,r)),Sy(e),l}function Sy(e){be.H=ao;var n=Ge!==null&&Ge.next!==null;if(ia=0,sn=Ge=ze=null,no=!1,Ii=0,Sl=null,n)throw Error(k(300));e===null||on||(e=e.dependencies,e!==null&&Fu(e)&&(on=!0))}function wy(e,n,t,a){ze=e;var r=0;do{if(xl&&(Sl=null),Ii=0,xl=!1,25<=r)throw Error(k(301));if(r+=1,sn=Ge=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}be.H=DS,l=n(t,a)}while(xl);return l}function ES(){var e=be.H,n=e.useState()[0];return n=typeof n.then=="function"?ds(n):n,e=e.useState()[0],(Ge!==null?Ge.memoizedState:null)!==e&&(ze.flags|=1024),n}function bh(){var e=to!==0;return to=0,e}function xh(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Sh(e){if(no){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}no=!1}ia=0,sn=Ge=ze=null,xl=!1,Ii=to=0,Sl=null}function Bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?ze.memoizedState=sn=e:sn=sn.next=e,sn}function ln(){if(Ge===null){var e=ze.alternate;e=e!==null?e.memoizedState:null}else e=Ge.next;var n=sn===null?ze.memoizedState:sn.next;if(n!==null)sn=n,Ge=e;else{if(e===null)throw ze.alternate===null?Error(k(467)):Error(k(310));Ge=e,e={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},sn===null?ze.memoizedState=sn=e:sn=sn.next=e}return sn}function Uo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var n=Ii;return Ii+=1,Sl===null&&(Sl=[]),e=vy(Sl,e,n),n=ze,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,be.H=n===null||n.memoizedState===null?Fy:Jy),e}function Ho(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ds(e);if(e.$$typeof===rx)return;if(e.$$typeof===qt)return wn(e)}throw Error(k(438,String(e)))}function wh(e){var n=null,t=ze.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=ze.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Uo(),ze.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=ax;return n.index++,t}function sa(e,n){return typeof n=="function"?n(e):n}function Cu(e){var n=ln();return Eh(n,Ge,e)}function Eh(e,n,t){var a=e.queue;if(a===null)throw Error(k(311));a.lastRenderedReducer=t;var r=e.baseQueue,l=a.pending;if(l!==null){if(r!==null){var u=r.next;r.next=l.next,l.next=u}n.baseQueue=r=l,a.pending=null}if(l=e.baseState,r===null)e.memoizedState=l;else{n=r.next;var f=u=null,m=null,y=n,w=!1;do{var b=y.lane&-536870913;if(b!==y.lane?(je&b)===b:(ia&b)===b){var g=y.revertLane;if(g===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),b===Nr&&(w=!0);else if((ia&g)===g){y=y.next,g===Nr&&(w=!0);continue}else b={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=b,u=l):m=m.next=b,ze.lanes|=g,Ia|=g;b=y.action,Ar&&t(l,b),l=y.hasEagerState?y.eagerState:t(l,b)}else g={lane:b,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=g,u=l):m=m.next=g,ze.lanes|=b,Ia|=b;y=y.next}while(y!==null&&y!==n);if(m===null?u=l:m.next=f,!rt(l,e.memoizedState)&&(on=!0,w&&(t=gl,t!==null)))throw t;e.memoizedState=l,e.baseState=u,e.baseQueue=m,a.lastRenderedState=l}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Fc(e){var n=ln(),t=n.queue;if(t===null)throw Error(k(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,l=n.memoizedState;if(r!==null){t.pending=null;var u=r=r.next;do l=e(l,u.action),u=u.next;while(u!==r);rt(l,n.memoizedState)||(on=!0),n.memoizedState=l,n.baseQueue===null&&(n.baseState=l),t.lastRenderedState=l}return[l,a]}function Ey(e,n,t){var a=ze,r=ln(),l=_e;if(l){if(t===void 0)throw Error(k(407));t=t()}else t=n();var u=!rt((Ge||r).memoizedState,t);if(u&&(r.memoizedState=t,on=!0),r=r.queue,Th(Cy.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||u||sn!==null&&(sn.memoizedState.tag&1)!==0,Ol(e?9:8,{destroy:void 0},zy.bind(null,a,r,t,n),null),e){if(a.flags|=2048,Ve===null)throw Error(k(349));l||ia&127||Ty(a,n,t)}return t}function Ty(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=ze.updateQueue,n===null?(n=Uo(),ze.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function zy(e,n,t,a){n.value=t,n.getSnapshot=a,_y(n)&&Oy(e)}function Cy(e,n,t){return t(function(){_y(n)&&Oy(e)})}function _y(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!rt(e,t)}catch{return!0}}function Oy(e){var n=qr(e,2);n!==null&&Kn(n,e,2)}function Zf(e){var n=Bn();if(typeof e=="function"){var t=e;if(e=t(),Ar){Oa(!0);try{t()}finally{Oa(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:e},n}function Ny(e,n,t,a){return e.baseState=t,Eh(e,Ge,typeof a=="function"?a:sa)}function TS(e,n,t,a,r){if(Lo(e))throw Error(k(485));if(e=n.action,e!==null){var l={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){l.listeners.push(u)}};be.T!==null?t(!0):l.isTransition=!1,a(l),t=n.pending,t===null?(l.next=n.pending=l,Dy(n,l)):(l.next=t.next,n.pending=t.next=l)}}function Dy(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var l=be.T,u={};u.types=l!==null?l.types:null,be.T=u;try{var f=t(r,a),m=be.S;m!==null&&m(u,f),Um(e,n,f)}catch(y){Xf(e,n,y)}finally{l!==null&&u.types!==null&&(l.types=u.types),be.T=l}}else try{l=t(r,a),Um(e,n,l)}catch(y){Xf(e,n,y)}}function Um(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Hm(e,n,a)},function(a){return Xf(e,n,a)}):Hm(e,n,t)}function Hm(e,n,t){n.status="fulfilled",n.value=t,Ay(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Dy(e,t)))}function Xf(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Ay(n),n=n.next;while(n!==a)}e.action=null}function Ay(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function jy(e,n){return n}function qm(e,n){if(_e){var t=Ve.formState;if(t!==null){e:{var a=ze;if(_e){if(Ze){n:{for(var r=Ze,l=yt;r.nodeType!==8;){if(!l){r=null;break n}if(r=gt(r.nextSibling),r===null){r=null;break n}}l=r.data,r=l==="F!"||l==="F"?r:null}if(r){Ze=gt(r.nextSibling),a=r.data==="F!";break e}}Va(a)}a=!1}a&&(n=t[0])}}return t=Bn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:jy,lastRenderedState:n},t.queue=a,t=Iy.bind(null,ze,a),a.dispatch=t,a=Zf(!1),l=Oh.bind(null,ze,!1,a.queue),a=Bn(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=TS.bind(null,ze,r,l,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Lm(e){var n=ln();return Ry(n,Ge,e)}function Ry(e,n,t){if(n=Eh(e,n,jy)[0],e=Cu(sa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=ds(n)}catch(u){throw u===Pl?Bo:u}else a=n;n=ln();var r=n.queue,l=r.dispatch;return t!==n.memoizedState&&(ze.flags|=2048,Ol(9,{destroy:void 0},zS.bind(null,r,t),null)),[a,l,e]}function zS(e,n){e.action=n}function Ym(e){var n=ln(),t=Ge;if(t!==null)return Ry(n,t,e);ln(),n=n.memoizedState,t=ln();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Ol(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=ze.updateQueue,n===null&&(n=Uo(),ze.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function My(){return ln().memoizedState}function _u(e,n,t,a){var r=Bn();ze.flags|=e,r.memoizedState=Ol(1|n,{destroy:void 0},t,a===void 0?null:a)}function qo(e,n,t,a){var r=ln();a=a===void 0?null:a;var l=r.memoizedState.inst;Ge!==null&&a!==null&&yh(a,Ge.memoizedState.deps)?r.memoizedState=Ol(n,l,t,a):(ze.flags|=e,r.memoizedState=Ol(1|n,l,t,a))}function km(e,n){_u(8390656,8,e,n)}function Th(e,n){qo(2048,8,e,n)}function CS(e){ze.flags|=4;var n=ze.updateQueue;if(n===null)n=Uo(),ze.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function By(e){var n=ln().memoizedState;return CS({ref:n,nextImpl:e}),function(){if(qe&2)throw Error(k(440));return n.impl.apply(void 0,arguments)}}function Uy(e,n){return qo(4,2,e,n)}function Hy(e,n){return qo(4,4,e,n)}function qy(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Ly(e,n,t){t=t!=null?t.concat([e]):null,qo(4,4,qy.bind(null,n,e),t)}function zh(){}function Yy(e,n){var t=ln();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&yh(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function ky(e,n){var t=ln();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&yh(n,a[1]))return a[0];if(a=e(),Ar){Oa(!0);try{e()}finally{Oa(!1)}}return t.memoizedState=[a,n],a}function Ch(e,n,t){return t===void 0||ia&1073741824&&!(je&261930)?e.memoizedState=n:(e.memoizedState=t,e=R1(),ze.lanes|=e,Ia|=e,t)}function Ky(e,n,t,a){return rt(t,n)?t:$a.current!==null?(e=Ch(e,t,a),rt(e,n)||(on=!0),e):!(ia&106)||ia&1073741824&&!(je&261930)?(on=!0,e.memoizedState=t):(e=R1(),ze.lanes|=e,Ia|=e,n)}function Py(e,n,t,a,r){var l=Le.p;Le.p=l!==0&&8>l?l:8;var u=be.T,f={};f.types=u!==null?u.types:null,be.T=f,Oh(e,!1,n,t);try{var m=r(),y=be.S;if(y!==null&&y(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var w=SS(m,a);Di(e,n,w,at(e))}else Di(e,n,a,at(e))}catch(b){Di(e,n,{then:function(){},status:"rejected",reason:b},at())}finally{Le.p=l,u!==null&&f.types!==null&&(u.types=f.types),be.T=u}}function _S(){}function Ff(e,n,t,a){if(e.tag!==5)throw Error(k(476));var r=Gy(e).queue;Py(e,r,n,xr,t===null?_S:function(){return Vy(e),t(a)})}function Gy(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:xr,baseState:xr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:xr},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:sa,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Vy(e){var n=Gy(e);n.next===null&&(n=e.alternate.memoizedState),Di(e,n.next.queue,{},at())}function _h(){return wn(Bl)}function $y(){return ln().memoizedState}function Qy(){return ln().memoizedState}function OS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=at();e=Ua(t);var a=Ha(n,e,t);a!==null&&(Kn(a,n,t),_i(a,n,t)),n={cache:fh()},e.payload=n;return}n=n.return}}function NS(e,n,t){var a=at();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Lo(e)?Zy(n,t):(t=uh(e,n,t,a),t!==null&&(Kn(t,e,a),Xy(t,n,a)))}function Iy(e,n,t){var a=at();Di(e,n,t,a)}function Di(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Lo(e))Zy(n,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=n.lastRenderedReducer,l!==null))try{var u=n.lastRenderedState,f=l(u,t);if(r.hasEagerState=!0,r.eagerState=f,rt(f,u))return Ro(e,n,r,0),Ve===null&&jo(),!1}catch{}finally{}if(t=uh(e,n,r,a),t!==null)return Kn(t,e,a),Xy(t,n,a),!0}return!1}function Oh(e,n,t,a){if(a={lane:2,revertLane:Lh(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Lo(e)){if(n)throw Error(k(479))}else n=uh(e,t,a,2),n!==null&&Kn(n,e,2)}function Lo(e){var n=e.alternate;return e===ze||n!==null&&n===ze}function Zy(e,n){xl=no=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function Xy(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Mp(e,t)}}var ao={readContext:wn,use:Ho,useCallback:tn,useContext:tn,useEffect:tn,useImperativeHandle:tn,useLayoutEffect:tn,useInsertionEffect:tn,useMemo:tn,useReducer:tn,useRef:tn,useState:tn,useDebugValue:tn,useDeferredValue:tn,useTransition:tn,useSyncExternalStore:tn,useId:tn,useHostTransitionStatus:tn,useFormState:tn,useActionState:tn,useOptimistic:tn,useMemoCache:tn,useCacheRefresh:tn,useEffectEvent:tn},Fy={readContext:wn,use:Ho,useCallback:function(e,n){return Bn().memoizedState=[e,n===void 0?null:n],e},useContext:wn,useEffect:km,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,_u(4194308,4,qy.bind(null,n,e),t)},useLayoutEffect:function(e,n){return _u(4194308,4,e,n)},useInsertionEffect:function(e,n){_u(4,2,e,n)},useMemo:function(e,n){var t=Bn();n=n===void 0?null:n;var a=e();if(Ar){Oa(!0);try{e()}finally{Oa(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Bn();if(t!==void 0){var r=t(n);if(Ar){Oa(!0);try{t(n)}finally{Oa(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=NS.bind(null,ze,e),[a.memoizedState,e]},useRef:function(e){var n=Bn();return e={current:e},n.memoizedState=e},useState:function(e){e=Zf(e);var n=e.queue,t=Iy.bind(null,ze,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:zh,useDeferredValue:function(e,n){var t=Bn();return Ch(t,e,n)},useTransition:function(){var e=Zf(!1);return e=Py.bind(null,ze,e.queue,!0,!1),Bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=ze,r=Bn();if(_e){if(t===void 0)throw Error(k(407));t=t()}else{if(t=n(),Ve===null)throw Error(k(349));je&127||Ty(a,n,t)}r.memoizedState=t;var l={value:t,getSnapshot:n};return r.queue=l,km(Cy.bind(null,a,l,e),[e]),a.flags|=2048,Ol(9,{destroy:void 0},zy.bind(null,a,l,t,n),null),t},useId:function(){var e=Bn(),n=Ve.identifierPrefix;if(_e){var t=kt,a=Yt;t=(a&~(1<<32-tt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=to++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=wS++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:_h,useFormState:qm,useActionState:qm,useOptimistic:function(e){var n=Bn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Oh.bind(null,ze,!0,t),t.dispatch=n,[e,n]},useMemoCache:wh,useCacheRefresh:function(){return Bn().memoizedState=OS.bind(null,ze)},useEffectEvent:function(e){var n=Bn(),t={impl:e};return n.memoizedState=t,function(){if(qe&2)throw Error(k(440));return t.impl.apply(void 0,arguments)}}},Jy={readContext:wn,use:Ho,useCallback:Yy,useContext:wn,useEffect:Th,useImperativeHandle:Ly,useInsertionEffect:Uy,useLayoutEffect:Hy,useMemo:ky,useReducer:Cu,useRef:My,useState:function(){return Cu(sa)},useDebugValue:zh,useDeferredValue:function(e,n){var t=ln();return Ky(t,Ge.memoizedState,e,n)},useTransition:function(){var e=Cu(sa)[0],n=ln().memoizedState;return[typeof e=="boolean"?e:ds(e),n]},useSyncExternalStore:Ey,useId:$y,useHostTransitionStatus:_h,useFormState:Lm,useActionState:Lm,useOptimistic:function(e,n){var t=ln();return Ny(t,Ge,e,n)},useMemoCache:wh,useCacheRefresh:Qy,useEffectEvent:By},DS={readContext:wn,use:Ho,useCallback:Yy,useContext:wn,useEffect:Th,useImperativeHandle:Ly,useInsertionEffect:Uy,useLayoutEffect:Hy,useMemo:ky,useReducer:Fc,useRef:My,useState:function(){return Fc(sa)},useDebugValue:zh,useDeferredValue:function(e,n){var t=ln();return Ge===null?Ch(t,e,n):Ky(t,Ge.memoizedState,e,n)},useTransition:function(){var e=Fc(sa)[0],n=ln().memoizedState;return[typeof e=="boolean"?e:ds(e),n]},useSyncExternalStore:Ey,useId:$y,useHostTransitionStatus:_h,useFormState:Ym,useActionState:Ym,useOptimistic:function(e,n){var t=ln();return Ge!==null?Ny(t,Ge,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:wh,useCacheRefresh:Qy,useEffectEvent:By};function Jc(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:$e({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Jf={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=at(),r=Ua(a);r.payload=n,t!=null&&(r.callback=t),n=Ha(e,r,a),n!==null&&(Kn(n,e,a),_i(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=at(),r=Ua(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=Ha(e,r,a),n!==null&&(Kn(n,e,a),_i(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=at(),a=Ua(t);a.tag=2,n!=null&&(a.callback=n),n=Ha(e,a,t),n!==null&&(Kn(n,e,t),_i(n,e,t))}};function Km(e,n,t,a,r,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,l,u):n.prototype&&n.prototype.isPureReactComponent?!Pi(t,a)||!Pi(r,l):!0}function Pm(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Jf.enqueueReplaceState(n,n.state,null)}function jr(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=$e({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function Wy(e){Qu(e)}function e1(e){console.error(e)}function n1(e){Qu(e)}function ro(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Gm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Wf(e,n,t){return t=Ua(t),t.tag=3,t.payload={element:null},t.callback=function(){ro(e,n)},t}function t1(e){return e=Ua(e),e.tag=3,e}function a1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var l=a.value;e.payload=function(){return r(l)},e.callback=function(){Gm(n,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Gm(n,t,a),typeof r!="function"&&(Ya===null?Ya=new Set([this]):Ya.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function AS(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&_r(n,t,r,!0),t=Cn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Dn===null?ho():t.alternate===null&&an===0&&(an=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===Ju?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),lf(e,a,r)),!1;case 22:return t.flags|=65536,a===Ju?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),lf(e,a,r)),!1}throw Error(k(435,t.tag))}return lf(e,a,r),ho(),!1}if(_e)return n=Cn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==kf&&(e=Error(k(422),{cause:a}),Vi(pt(e,t)))):(a!==kf&&(n=Error(k(423),{cause:a}),Vi(pt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=pt(a,t),r=Wf(e.stateNode,a,r),Xc(e,r),an!==4&&(an=2)),!1;var l=Error(k(520),{cause:a});if(l=pt(l,t),Mi===null?Mi=[l]:Mi.push(l),an!==4&&(an=2),n===null)return!0;a=pt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Wf(t.stateNode,a,e),Xc(t,e),!1;case 1:if(n=t.type,l=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&(Ya===null||!Ya.has(l))))return t.flags|=65536,r&=-r,t.lanes|=r,r=t1(r),a1(r,e,t,a),Xc(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Nh=Error(k(461)),on=!1;function fn(e,n,t,a){n.child=e===null?yy(n,null,t,a):Dr(n,e.child,t,a)}function Vm(e,n,t,a,r){t=t.render;var l=n.ref;if("ref"in a){var u={};for(var f in a)f!=="ref"&&(u[f]=a[f])}else u=a;return Or(n),a=gh(e,n,t,u,l,r),f=bh(),e!==null&&!on?(xh(e,n,r),ua(e,n,r)):(_e&&f&&Mo(n),n.flags|=1,fn(e,n,a,r),n.child)}function $m(e,n,t,a,r){if(e===null){var l=t.type;return typeof l=="function"&&!oh(l)&&l.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=l,r1(e,n,l,a,r)):(e=Eu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(l=e.child,!Ah(e,r)){var u=l.memoizedProps;if(t=t.compare,t=t!==null?t:Pi,t(u,a)&&e.ref===n.ref)return ua(e,n,r)}return n.flags|=1,e=ta(l,a),e.ref=n.ref,e.return=n,n.child=e}function r1(e,n,t,a,r){if(e!==null){var l=e.memoizedProps;if(Pi(l,a)&&e.ref===n.ref)if(on=!1,n.pendingProps=a=l,Ah(e,r))e.flags&131072&&(on=!0);else return n.lanes=e.lanes,ua(e,n,r)}return ed(e,n,t,a,r)}function l1(e,n,t,a){var r=a.children,l=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(l=l!==null?l.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~l}else a=0,n.child=null;return Qm(e,n,l,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&zu(n,l!==null?l.cachePool:null),l!==null?Bm(n,l):Qf(),xy(n);else return a=n.lanes=536870912,Qm(e,n,l!==null?l.baseLanes|t:t,t,a)}else l!==null?(zu(n,l.cachePool),Bm(n,l),La(),n.memoizedState=null):(e!==null&&zu(n,null),Qf(),La());return fn(e,n,r,t),n.child}function Ai(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Qm(e,n,t,a,r){var l=dh();return l=l===null?null:{parent:un._currentValue,pool:l},n.memoizedState={baseLanes:t,cachePool:l},e!==null&&zu(n,null),Qf(),xy(n),e!==null&&_r(e,n,a,!0),n.childLanes=r,null}function Ou(e,n){return n=Yo({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Im(e,n,t){return Dr(n,e.child,null,t),e=Ou(n,n.pendingProps),e.flags|=2,Fn(n),n.memoizedState=null,e}function jS(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(_e){if(a.mode==="hidden")return e=Ou(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Ai(null,e);if(If(n),(e=Ze)?(e=rg(e,yt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Yt,overflow:kt}:null,retryLane:536870912,hydrationErrors:null},t=cy(e),t.return=n,n.child=t,gn=n,Ze=null)):e=null,e===null)throw Va(n);return n.lanes=536870912,null}return Ou(n,a)}var l=e.memoizedState;if(l!==null){var u=l.dehydrated;if(If(n),r)if(n.flags&256)n.flags&=-257,n=Im(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(k(558));else if(on||_r(e,n,t,!1),r=(t&e.childLanes)!==0,on||r){if($a.current===null){if(a=Ve,a!==null&&(u=Bp(a,t),u!==0&&u!==l.retryLane))throw l.retryLane=u,qr(e,u),Kn(a,e,u),Nh;ho()}n=Im(e,n,t)}else e=l.treeContext,Ze=gt(u.nextSibling),gn=n,_e=!0,Ba=null,yt=!1,e!==null&&dy(n,e),n=Ou(n,a),n.flags|=134221824;return n}return e=ta(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Wr(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(k(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function ed(e,n,t,a,r){return Or(n),t=gh(e,n,t,a,void 0,r),a=bh(),e!==null&&!on?(xh(e,n,r),ua(e,n,r)):(_e&&a&&Mo(n),n.flags|=1,fn(e,n,t,r),n.child)}function Zm(e,n,t,a,r,l){return Or(n),n.updateQueue=null,t=wy(n,a,t,r),Sy(e),a=bh(),e!==null&&!on?(xh(e,n,l),ua(e,n,l)):(_e&&a&&Mo(n),n.flags|=1,fn(e,n,t,l),n.child)}function Xm(e,n,t,a,r){if(Or(n),n.stateNode===null){var l=fl,u=t.contextType;typeof u=="object"&&u!==null&&(l=wn(u)),l=new t(a,l),n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=Jf,n.stateNode=l,l._reactInternals=n,l=n.stateNode,l.props=a,l.state=n.memoizedState,l.refs={},mh(n),u=t.contextType,l.context=typeof u=="object"&&u!==null?wn(u):fl,l.state=n.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(Jc(n,t,u,a),l.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(u=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),u!==l.state&&Jf.enqueueReplaceState(l,l.state,null),Ni(n,a,l,r),Oi(),l.state=n.memoizedState),typeof l.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){l=n.stateNode;var f=n.memoizedProps,m=jr(t,f);l.props=m;var y=l.context,w=t.contextType;u=fl,typeof w=="object"&&w!==null&&(u=wn(w));var b=t.getDerivedStateFromProps;w=typeof b=="function"||typeof l.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,w||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f||y!==u)&&Pm(n,l,a,u),Ca=!1;var g=n.memoizedState;l.state=g,Ni(n,a,l,r),Oi(),y=n.memoizedState,f||g!==y||Ca?(typeof b=="function"&&(Jc(n,t,b,a),y=n.memoizedState),(m=Ca||Km(n,t,m,a,g,y,u))?(w||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(n.flags|=4194308)):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=y),l.props=a,l.state=y,l.context=u,a=m):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{l=n.stateNode,Vf(e,n),u=n.memoizedProps,w=jr(t,u),l.props=w,b=n.pendingProps,g=l.context,y=t.contextType,m=fl,typeof y=="object"&&y!==null&&(m=wn(y)),f=t.getDerivedStateFromProps,(y=typeof f=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==b||g!==m)&&Pm(n,l,a,m),Ca=!1,g=n.memoizedState,l.state=g,Ni(n,a,l,r),Oi();var S=n.memoizedState;u!==b||g!==S||Ca||e!==null&&e.dependencies!==null&&Fu(e.dependencies)?(typeof f=="function"&&(Jc(n,t,f,a),S=n.memoizedState),(w=Ca||Km(n,t,w,a,g,S,m)||e!==null&&e.dependencies!==null&&Fu(e.dependencies))?(y||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(a,S,m),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(a,S,m)),typeof l.componentDidUpdate=="function"&&(n.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=S),l.props=a,l.state=S,l.context=m,a=w):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),a=!1)}return l=a,Wr(e,n),a=(n.flags&128)!==0,l||a?(l=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:l.render(),n.flags|=1,e!==null&&a?(n.child=Dr(n,e.child,null,r),n.child=Dr(n,null,t,r)):fn(e,n,t,r),n.memoizedState=l.state,e=n.child):e=ua(e,n,r),e}function Fm(e,n,t,a){return Cr(),n.flags|=256,fn(e,n,t,a),n.child}var nd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function td(e){return{baseLanes:e,cachePool:my()}}function ad(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Wn),e}function i1(e,n,t){var a=n.pendingProps,r=!1,l=(n.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(Tn.current&2)!==0),u&&(r=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,e===null){if(_e){if(r?qa(n):La(),(e=Ze)?(e=rg(e,yt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ga!==null?{id:Yt,overflow:kt}:null,retryLane:536870912,hydrationErrors:null},t=cy(e),t.return=n,n.child=t,gn=n,Ze=null)):e=null,e===null)throw Va(n);return Ph(e)?n.lanes=32:n.lanes=536870912,null}return l=a.children,a=a.fallback,r?(La(),r=n.mode,l=Yo({mode:"hidden",children:l},r),a=Sr(a,r,t,null),l.return=n,a.return=n,l.sibling=a,n.child=l,a=n.child,a.memoizedState=td(t),a.childLanes=ad(e,u,t),n.memoizedState=nd,Ai(null,a)):(qa(n),Dh(n,l))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return RS(e,n,l,u,a,m,f,t)}return r?(La(),r=a.fallback,l=n.mode,f=e.child,m=f.sibling,a=ta(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?r=ta(m,r):(r=Sr(r,l,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Ai(null,a),a=n.child,r=e.child.memoizedState,r===null?r=td(t):(l=r.cachePool,l!==null?(f=un._currentValue,l=l.parent!==f?{parent:f,pool:f}:l):l=my(),r={baseLanes:r.baseLanes|t,cachePool:l}),a.memoizedState=r,a.childLanes=ad(e,u,t),n.memoizedState=nd,Ai(e.child,a)):(qa(n),t=e.child,e=t.sibling,t=ta(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(u=n.deletions,u===null?(n.deletions=[e],n.flags|=16):u.push(e)),n.child=t,n.memoizedState=null,t)}function Dh(e,n){return n=Yo({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Yo(e,n){return e=kn(22,e,null,n),e.lanes=0,e}function ru(e,n,t){return Dr(n,e.child,null,t),e=Dh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function RS(e,n,t,a,r,l,u,f){if(t)return n.flags&256?(qa(n),n.flags&=-257,ru(e,n,f)):n.memoizedState!==null?(La(),n.child=e.child,n.flags|=128,null):(La(),l=r.fallback,u=n.mode,r=Yo({mode:"visible",children:r.children},u),l=Sr(l,u,f,null),l.flags|=2,r.return=n,l.return=n,r.sibling=l,n.child=r,Dr(n,e.child,null,f),r=n.child,r.memoizedState=td(f),r.childLanes=ad(e,a,f),n.memoizedState=nd,Ai(null,r));if(qa(n),Ph(l)){if(a=l.nextSibling&&l.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error(k(419)),r.stack="",r.digest=a,Vi({value:r,source:null,stack:null})),ru(e,n,f)}if(on||_r(e,n,f,!1),a=(f&e.childLanes)!==0,on||a){if($a.current!==null)return ru(e,n,f);if(a=Ve,a!==null&&(r=Bp(a,f),r!==0&&r!==u.retryLane))throw u.retryLane=r,qr(e,r),Kn(a,e,r),Nh;return Od(l)||ho(),ru(e,n,f)}return Od(l)?(n.flags|=192,n.child=e.child,null):(e=u.treeContext,Ze=gt(l.nextSibling),gn=n,_e=!0,Ba=null,yt=!1,e!==null&&dy(n,e),n=Dh(n,r.children),n.flags|=134221824,n)}function Jm(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Tu(e.return,n,t)}function Wm(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&eo(t)===null&&(n=e),e=e.sibling}return n}function lu(e,n,t,a,r,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:l}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=r,u.treeForkCount=l)}function Wc(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function rd(e,n,t){var a=n.pendingProps,r=a.revealOrder,l=a.tail;a=a.children;var u=Tn.current;if(n.flags&128)return Qi(n,u),null;var f=(u&2)!==0;if(f?(u=u&1|2,n.flags|=128):u&=1,Qi(n,u),r==="backwards"&&e!==null?(Wc(e),fn(e,n,a,t),Wc(e)):fn(e,n,a,t),a=_e?Gi:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Jm(e,t,n);else if(e.tag===19)Jm(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=Wm(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Wc(n)),lu(n,!0,r,null,l,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&eo(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}lu(n,!0,t,null,l,a);break;case"together":lu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=Wm(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),lu(n,!1,r,t,l,a)}return n.child}function ev(e,n,t){var a=n.pendingProps;return Da(n,n.type,a.value),fn(e,n,a.children,t),n.child}function ua(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Ia|=n.lanes,!(t&n.childLanes))if(e!==null){if(_r(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(k(153));if(n.child!==null){for(e=n.child,t=ta(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ta(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Ah(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&Fu(e)))}function MS(e,n,t){switch(n.tag){case 3:Pu(n,n.stateNode.containerInfo),Da(n,un,e.memoizedState.cache),Cr();break;case 27:case 5:Af(n);break;case 4:Pu(n,n.stateNode.containerInfo);break;case 10:Da(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,If(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return qa(n),n.flags|=128,null;a=_r(e,n,t,!1);var r=n.child.childLanes;return a||t&r?i1(e,n,t):(qa(n),e=ua(e,n,t),e!==null?e.sibling:null)}qa(n);break;case 19:if(n.flags&128)return rd(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(_r(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return rd(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Qi(n,Tn.current),a)break;return null;case 22:return n.lanes=0,l1(e,n,t,n.pendingProps);case 24:Da(n,un,e.memoizedState.cache)}return ua(e,n,t)}function s1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)on=!0;else{if(!Ah(e,t)&&!(n.flags&128))return on=!1,MS(e,n,t);on=!!(e.flags&131072)}else on=!1,_e&&n.flags&1048576&&fy(n,Gi,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=mr(n.elementType),n.type=e,typeof e=="function")oh(e)?(a=jr(e,a),n.tag=1,n=Xm(null,n,e,a,t)):(n.tag=0,n=ed(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===Xd){n.tag=11,n=Vm(null,n,e,a,t);break e}else if(r===Fd){n.tag=14,n=$m(null,n,e,a,t);break e}else if(r===qt){n.tag=10,n.type=e,n=ev(null,n,t);break e}}throw n=Nf(e)||e,Error(k(306,n,""))}}return n;case 0:return ed(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=jr(a,n.pendingProps),Xm(e,n,a,r,t);case 3:e:{if(Pu(n,n.stateNode.containerInfo),e===null)throw Error(k(387));a=n.pendingProps;var l=n.memoizedState;r=l.element,Vf(e,n),Ni(n,a,null,t);var u=n.memoizedState;if(a=u.cache,Da(n,un,a),a!==l.cache&&Pf(n,[un],t,!0),Oi(),a=u.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=l,n.memoizedState=l,n.flags&256){n=Fm(e,n,a,t);break e}else if(a!==r){r=pt(Error(k(424)),n),Vi(r),n=Fm(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ze=gt(e.firstChild),gn=n,_e=!0,Ba=null,yt=!0,t=yy(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Cr(),a===r){n=ua(e,n,t);break e}fn(e,n,a,t)}n=n.child}return n;case 26:return Wr(e,n),e===null?(t=zv(n.type,null,n.pendingProps,null))?n.memoizedState=t:_e||(n.stateNode=X1(n.type,n.pendingProps,Ma.current,n)):n.memoizedState=zv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Af(n),e===null&&_e&&(a=n.stateNode=lg(n.type,n.pendingProps,Ma.current),gn=n,yt=!0,r=Ze,Fa(n.type)?(Nd=r,Ze=gt(a.firstChild)):Ze=r),fn(e,n,n.pendingProps.children,t),Wr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&_e&&((r=a=Ze)&&(a=O3(a,n.type,n.pendingProps,yt),a!==null?(n.stateNode=a,gn=n,Ze=gt(a.firstChild),yt=!1,r=!0):r=!1),r||Va(n)),Af(n),r=n.type,l=n.pendingProps,u=e!==null?e.memoizedProps:null,a=l.children,zd(r,l)?a=null:u!==null&&zd(r,u)&&(n.flags|=32),n.memoizedState!==null&&(r=gh(e,n,ES,null,null,t),Bl._currentValue=r),Wr(e,n),fn(e,n,a,t),n.child;case 6:return e===null&&_e&&((e=t=Ze)&&(t=N3(t,n.pendingProps,yt),t!==null?(n.stateNode=t,gn=n,Ze=null,e=!0):e=!1),e||Va(n)),null;case 13:return i1(e,n,t);case 4:return Pu(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Dr(n,null,a,t):fn(e,n,a,t),n.child;case 11:return Vm(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Wr(e,n),fn(e,n,a,t),n.child;case 8:return fn(e,n,n.pendingProps.children,t),n.child;case 12:return fn(e,n,n.pendingProps.children,t),n.child;case 10:return ev(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Or(n),r=wn(r),a=a(r),n.flags|=1,fn(e,n,a,t),n.child;case 14:return $m(e,n,n.type,n.pendingProps,t);case 15:return r1(e,n,n.type,n.pendingProps,t);case 19:return rd(e,n,t);case 31:return jS(e,n,t);case 22:return l1(e,n,t,n.pendingProps);case 24:return Or(n),a=wn(un),e===null?(r=dh(),r===null&&(r=Ve,l=fh(),r.pooledCache=l,l.refCount++,l!==null&&(r.pooledCacheLanes|=t),r=l),n.memoizedState={parent:a,cache:r},mh(n),Da(n,un,r)):(e.lanes&t&&(Vf(e,n),Ni(n,null,null,t),Oi()),r=e.memoizedState,l=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),Da(n,un,a)):(a=l.cache,Da(n,un,a),a!==r.cache&&Pf(n,[un],t,!0))),fn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:_e&&Mo(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Wr(e,n),fn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(k(156,n.tag))}function Wt(e){e.flags|=4}function ef(e,n,t,a,r){var l;if((l=(e.mode&32)!==0)&&(l=t===null?Ov(n,a):Ov(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),l){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(U1())e.flags|=8192;else throw Er=Ju,hh}else e.flags&=-16777217}function nv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!og(n))if(U1())e.flags|=8192;else throw Er=Ju,hh}function iu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?jp():536870912,e.lanes|=n,Nl|=n)}function oi(e,n){if(!_e)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function Ie(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function BS(e,n,t){var a=n.pendingProps;switch(ch(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ie(n),null;case 1:return Ie(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),aa(un),zl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Zr(n)?Wt(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Zc())),Ie(n),null;case 26:var r=n.type,l=n.memoizedState;return e===null?(Wt(n),l!==null?(Ie(n),nv(n,l)):(Ie(n),ef(n,r,null,a,t))):l?l!==e.memoizedState?(Wt(n),Ie(n),nv(n,l)):(Ie(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Wt(n),Ie(n),ef(n,r,e,a,t)),null;case 27:if(Gu(n),t=Ma.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Wt(n);else{if(!a){if(n.stateNode===null)throw Error(k(166));return Ie(n),n.subtreeFlags&=-33554433,null}e=Kt.current,Zr(n)?Om(n):(e=lg(r,a,t),n.stateNode=e,Wt(n))}return Ie(n),n.subtreeFlags&=-33554433,null;case 5:if(Gu(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Wt(n);else{if(!a){if(n.stateNode===null)throw Error(k(166));return Ie(n),n.subtreeFlags&=-33554433,null}if(l=Kt.current,Zr(n))Om(n);else{var u=Fi(Ma.current);switch(l){case 1:l=u.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:l=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":l=u.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":l=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":l=u.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?u.createElement(r,{is:a.is}):u.createElement(r)}}l[Sn]=n,l[Gn]=a;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)l.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=l;e:switch(zn(l,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Wt(n)}}return Ie(n),n.subtreeFlags&=-33554433,ef(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Wt(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(k(166));if(e=Ma.current,Zr(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=gn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Sn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||I1(e.nodeValue,t)),e||Va(n,!0)}else e=Fi(e).createTextNode(a),e[Sn]=n,n.stateNode=e}return Ie(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Zr(n),t!==null){if(e===null){if(!a)throw Error(k(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(k(557));e[Sn]=n}else Cr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Ie(n),e=!1}else t=Zc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Fn(n),n):(Fn(n),null);if(n.flags&128)throw Error(k(558))}return Ie(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Zr(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(k(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(k(317));r[Sn]=n}else Cr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Ie(n),r=!1}else r=Zc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(Fn(n),n):(Fn(n),null)}return Fn(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),iu(n,n.updateQueue),Ie(n),null);case 4:return zl(),e===null&&Yh(n.stateNode.containerInfo),n.flags|=67108864,Ie(n),null;case 10:return aa(n.type),Ie(n),null;case 19:if(ph(n),a=n.memoizedState,a===null)return Ie(n),null;if(r=(n.flags&128)!==0,l=a.rendering,l===null)if(r)oi(a,!1);else{if(an!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(l=eo(e),l!==null){for(n.flags|=128,oi(a,!1),e=l.updateQueue,n.updateQueue=e,iu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)oy(t,e),t=t.sibling;return Qi(n,Tn.current&1|2),_e&&ea(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&et()>co&&(n.flags|=128,r=!0,oi(a,!1),n.lanes=4194304)}else{if(!r)if(e=eo(l),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,iu(n,e),oi(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!l.alternate&&!_e)return Ie(n),null}else 2*et()-a.renderingStartTime>co&&t!==536870912&&(n.flags|=128,r=!0,oi(a,!1),n.lanes=4194304);a.isBackwards?(l.sibling=n.child,n.child=l):(e=a.last,e!==null?e.sibling=l:n.child=l,a.last=l)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=et(),e.sibling=null,l=Tn.current,l=r?l&1|2:l&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||_e?Qi(n,l):(t=l,Fe(Cn,n),Fe(Tn,t),Dn===null&&(Dn=n)),_e&&ea(n,a.treeForkCount),e}return Ie(n),null;case 22:case 23:return Fn(n),vh(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(Ie(n),n.subtreeFlags&6&&(n.flags|=8192)):Ie(n),t=n.updateQueue,t!==null&&iu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&En(wr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),aa(un),Ie(n),null;case 25:return null;case 30:return n.flags|=33554432,Ie(n),null}throw Error(k(156,n.tag))}function US(e,n){switch(ch(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return aa(un),zl(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Gu(n),null;case 31:if(n.memoizedState!==null){if(Fn(n),n.alternate===null)throw Error(k(340));Cr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Fn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(k(340));Cr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return ph(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return zl(),null;case 10:return aa(n.type),null;case 22:case 23:return Fn(n),vh(),e!==null&&En(wr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return aa(un),null;case 25:return null;default:return null}}function u1(e,n){switch(ch(n),n.tag){case 3:aa(un),zl();break;case 26:case 27:case 5:Gu(n);break;case 4:zl();break;case 31:n.memoizedState!==null&&Fn(n);break;case 13:Fn(n);break;case 19:ph(n);break;case 10:aa(n.type);break;case 22:case 23:Fn(n),vh(),e!==null&&En(wr);break;case 24:aa(un)}}function hs(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var l=t.create,u=t.inst;a=l(),u.destroy=a}t=t.next}while(t!==r)}}catch(f){Pe(n,n.return,f)}}function Qa(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&e)===e){var u=a.inst,f=u.destroy;if(f!==void 0){u.destroy=void 0,r=n;var m=t,y=f;try{y()}catch(w){Pe(r,m,w)}}}a=a.next}while(a!==l)}}catch(w){Pe(n,n.return,w)}}function o1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{by(n,t)}catch(a){Pe(e,e.return,a)}}}function c1(e,n,t){t.props=jr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Pe(e,n,a)}}function Mt(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,l=la(e.memoizedProps,r);(r.ref===null||r.ref.name!==l)&&(r.ref=W1(l)),a=r.ref;break;case 7:if(e.stateNode===null){var u=new lt(e);Pn(e.child,!1,C3,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Pe(e,n,f)}}function xn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Pe(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Pe(e,n,r)}else t.current=null}function lo(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)ag(e.stateNode,n[t])}function tv(e){for(var n=e.return;n!==null&&(Rh(n)&&ag(e.stateNode,n.stateNode),!jh(n));)n=n.return}function ji(e){for(var n=e.return;n!==null&&(Rh(n)&&_3(e.stateNode,n.stateNode),!jh(n));)n=n.return}function jh(e){return e.tag===5||e.tag===3||e.tag===27}function Rh(e){return e&&e.tag===7&&e.stateNode!==null}function ld(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Pe(e,e.return,r)}}function nf(e,n,t){try{var a=e.stateNode;u3(a,e.type,t,n),a[Gn]=n}catch(r){Pe(e,e.return,r)}}function f1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Fa(e.type)||e.tag===4}function tf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||f1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Fa(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function id(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Lt)),lo(e,a),He=!0;else if(r!==4&&(r===27&&(lo(e,a),a=null,Fa(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(id(e,n,t,a),e=e.sibling;e!==null;)id(e,n,t,a),e=e.sibling}function io(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),lo(e,a),He=!0;else if(r!==4&&(r===27&&(lo(e,a),a=null,Fa(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(io(e,n,t,a),e=e.sibling;e!==null;)io(e,n,t,a),e=e.sibling}function d1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);zn(n,a,t),n[Sn]=e,n[Gn]=t}catch(l){Pe(e,e.return,l)}}var so=!1,Jn=null;function av(e){(e.tag===30||e.subtreeFlags&33554432)&&(so=!0)}var Ht=null;function rv(){var e=Ht;return Ht=null,e}var Yn=0;function Gl(e,n,t,a,r){return Yn=0,h1(e.child,n,t,a,r)}function h1(e,n,t,a,r){for(var l=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var f=Cd(u);a.push(f),f.view&&(l=!0)}else l||Cd(u).view&&(l=!0);so=!0,F1(u,Yn===0?n:n+"_"+Yn,t),Yn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||h1(e.child,n,t,a,r)&&(l=!0));e=e.sibling}return l}function Gt(e,n){for(;e!==null;)e.tag===5?J1(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Gt(e.child,n)),e=e.sibling}function Nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Nu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(k(544));var t=n.name;n=fa(n.default,n.share),n!=="none"&&(Gl(e,t,n,null,!1)||Gt(e.child,!1))}e=e.sibling}}function sd(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=la(a,t),l=fa(a.default,t.paired?a.share:a.enter);l!=="none"?Gl(e,r,l,null,!1)?(Nu(e),t.paired||n||Dl(e,a.onEnter)):Gt(e.child,!1):Nu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)sd(e,n),e=e.sibling;else Nu(e)}function ud(e){if(Jn!==null&&Jn.size!==0){var n=Jn;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var l=fa(t.default,t.share);if(l!=="none"&&(Gl(e,a,l,null,!1)?(l=e.stateNode,r.paired=l,l.paired=r,Dl(e,t.onShare)):Gt(e.child,!1)),n.delete(a),n.size===0)break}}}ud(e)}e=e.sibling}}}function od(e){if(e.tag===30){var n=e.memoizedProps,t=la(n,e.stateNode),a=Jn!==null?Jn.get(t):void 0,r=fa(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Gl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Jn.delete(t),Dl(e,n.onShare)):Dl(e,n.onExit):Gt(e.child,!1)),Jn!==null&&ud(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)od(e),e=e.sibling;else Jn!==null&&ud(e)}function m1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=la(n,e.stateNode);n=fa(n.default,n.update),e.flags&=-5,n!=="none"&&Gl(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&m1(e);e=e.sibling}}function cd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,Gt(e.child,!1))}cd(e)}e=e.sibling}}function Du(e){if(e.tag===30)e.stateNode.paired=null,Gt(e.child,!1),cd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Du(e),e=e.sibling;else cd(e)}function v1(e){for(e=e.child;e!==null;)e.tag===30?Gt(e.child,!1):e.subtreeFlags&33554432&&v1(e),e=e.sibling}function Mh(e,n,t,a,r,l,u){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(l!==null&&Yn<l.length){var y=l[Yn],w=Cd(m);(y.view||w.view)&&(f=!0);var b;if(b=(e.flags&4)===0)if(w.clip)b=!0;else{b=y.rect;var g=w.rect;b=b.y!==g.y||b.x!==g.x||b.height!==g.height||b.width!==g.width}b&&(e.flags|=4),w.abs?w=!y.abs:(y=y.rect,w=w.rect,w=y.height!==w.height||y.width!==w.width),w&&(e.flags|=32)}else e.flags|=32;e.flags&4&&F1(m,Yn===0?t:t+"_"+Yn,r),f&&e.flags&4||(Ht===null&&(Ht=[]),Ht.push(m,Yn===0?a:a+"_"+Yn,n.memoizedProps)),Yn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?e.flags|=n.flags&32:Mh(e,n.child,t,a,r,l,u)&&(f=!0));n=n.sibling}return f}function p1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=la(t,a),l=fa(t.default,t.update),u;u=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;Yn=0,r=Mh(a,f,r,r,l,u,!1),e.flags&4&&r&&Dl(e,t.onUpdate)}else e.subtreeFlags&33554432&&p1(e);e=e.sibling}}var vn=!1,Ye=!1,At=!1,af=!1,lv=typeof WeakSet=="function"?WeakSet:Set,pn=null,jt=!1,bi=!1,uo=!1,fd=!1;function HS(e,n,t){if(e=e.containerInfo,Ed=Ul,e=ny(e),ih(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var l=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var f=0,m=-1,y=-1,w=0,b=0,g=e,S=null;n:for(;;){for(var N;g!==a||l!==0&&g.nodeType!==3||(m=f+l),g!==u||r!==0&&g.nodeType!==3||(y=f+r),g.nodeType===3&&(f+=g.nodeValue.length),(N=g.firstChild)!==null;)S=g,g=N;for(;;){if(g===e)break n;if(S===a&&++w===l&&(m=f),S===u&&++b===r&&(y=f),(N=g.nextSibling)!==null)break;g=S,S=g.parentNode}g=N}a=m===-1||y===-1?null:{start:m,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(Td={focusedElem:e,selectionRange:a},Ul=!1,t=(t&335544064)===t,pn=n,n=t?9270:1024;pn!==null;){if(e=pn,t&&(a=e.deletions,a!==null))for(l=0;l<a.length;l++)t&&od(a[l]);if(e.alternate===null&&e.flags&2)t&&av(e),su(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&od(a),su(t);continue}else if(a!==null&&a.memoizedState!==null){t&&av(e),su(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,pn=a):(t&&m1(e),su(t))}}Jn=null}function su(e){for(;pn!==null;){var n=pn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var l=n.stateNode;try{var u=jr(n.type,r);t=l.getSnapshotBeforeUpdate(u,a),l.__reactInternalSnapshotBeforeUpdate=t}catch(f){Pe(n,n.return,f)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)_d(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":_d(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=la(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=fa(r.default,r.update),r!=="none"&&Gl(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(k(163))}if(a=n.sibling,a!==null){a.return=n.return,pn=a;break}pn=n.return}}function y1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Rt(e,t),a&4&&hs(5,t);break;case 1:if(Rt(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(u){Pe(t,t.return,u)}else{var r=jr(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Pe(t,t.return,u)}}a&64&&o1(t),a&512&&Mt(t,t.return);break;case 3:if(Rt(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{by(e,n)}catch(u){Pe(t,t.return,u)}}break;case 27:n===null&&a&4&&d1(t);case 26:case 5:Rt(e,t),n===null&&a&4&&ld(t),a&512&&Mt(t,t.return);break;case 12:Rt(e,t);break;case 31:Rt(e,t),a&4&&S1(e,t);break;case 13:Rt(e,t),a&4&&w1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=ZS.bind(null,t),D3(e,t))));break;case 22:if(a=t.memoizedState!==null||vn,!a){var l=n!==null&&n.memoizedState!==null||Ye;n=vn,r=Ye,vn=a,(Ye=l)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),Tt(e,t,a)):Rt(e,t),vn=n,Ye=r}break;case 30:Rt(e,t),a&512&&Mt(t,t.return);break;case 7:a&512&&Mt(t,t.return);default:Rt(e,t)}}function dd(e,n){for(e=e.child;e!==null;)g1(e,n),e=e.sibling}function g1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,l=e.memoizedProps.style,u=l!=null&&l.hasOwnProperty("display")?l.display:null;r.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(m){Pe(e,e.return,m)}hd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,He=!0}catch(m){Pe(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?bv(f,!0):bv(e.stateNode,!1)}catch(m){Pe(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&dd(e,n);break;default:dd(e,n)}}function hd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:g1(t,a);break e;case 22:t.memoizedState===null&&hd(t,a);break e;default:hd(t,a)}}e=e.sibling}}function b1(e){var n=e.alternate;n!==null&&(e.alternate=null,b1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Oo(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,qn=!1;function Et(e,n,t){for(t=t.child;t!==null;)x1(e,n,t),t=t.sibling}function x1(e,n,t){if(nt&&typeof nt.onCommitFiberUnmount=="function")try{nt.onCommitFiberUnmount(is,t)}catch{}switch(t.tag){case 26:Ye||xn(t,n),Et(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Ye&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ye||xn(t,n),ji(t);var a=We,r=qn;Fa(t.type)&&(We=t.stateNode,qn=!1),Et(e,n,t),ig(t.stateNode,t.type,t.memoizedProps),We=a,qn=r;break;case 5:Ye||xn(t,n),ji(t);case 6:if(t.tag===6&&ji(t),a=We,r=qn,We=null,Et(e,n,t),We=a,qn=r,We!==null)if(qn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(t.stateNode),He=!0}catch(l){Pe(t,n,l)}else try{We.removeChild(t.stateNode),He=!0}catch(l){Pe(t,n,l)}break;case 18:We!==null&&(qn?(e=We,gv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Hl(e)):gv(We,t.stateNode));break;case 4:a=We,r=qn,We=t.stateNode.containerInfo,qn=!0,Et(e,n,t),We=a,qn=r;break;case 0:case 11:case 14:case 15:Qa(2,t,n),Ye||Qa(4,t,n),Et(e,n,t);break;case 1:Ye||(xn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&c1(t,n,a)),Et(e,n,t);break;case 21:Et(e,n,t);break;case 22:Ye=(a=Ye)||t.memoizedState!==null,Et(e,n,t),Ye=a;break;case 30:xn(t,n),Et(e,n,t);break;case 7:Ye||xn(t,n),Et(e,n,t);break;default:Et(e,n,t)}}function S1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hl(e)}catch(t){Pe(n,n.return,t)}}}function w1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hl(e)}catch(t){Pe(n,n.return,t)}}function qS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new lv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new lv),n;default:throw Error(k(435,e.tag))}}function uu(e,n){var t=qS(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=XS.bind(null,e,a);a.then(r,r)}})}function Rn(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r],u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(Fa(m.type)){We=m.stateNode,qn=!1;break e}break;case 5:We=m.stateNode,qn=!1;break e;case 3:case 4:We=m.stateNode.containerInfo,qn=!0;break e}m=m.return}if(We===null)throw Error(k(160));x1(u,f,l),We=null,qn=!1,u=l.alternate,u!==null&&(u.return=null),l.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)E1(n,e,t),n=n.sibling}var zt=null;function E1(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var l=0;l<a.length;l++){var u=a[l];u.ref.impl=u.nextImpl}Rn(n,e,t),Mn(e),r&4&&(Qa(3,e,e.return),hs(3,e),Qa(5,e,e.return));break;case 1:Rn(n,e,t),Mn(e),r&512&&(Ye||a===null||xn(a,a.return)),r&64&&vn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(l=zt,Rn(n,e,t),Mn(e),r&512&&(Ye||a===null||xn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(vn)e.stateNode=X1(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=l.ownerDocument||l;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[os]||a[Sn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),zn(a,n,t),a[Sn]=e,yn(a),n=a;break e;case"link":if(l=_v("link","href",r).get(n+(t.href||""))){for(u=0;u<l.length;u++)if(a=l[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){l.splice(u,1);break n}}a=r.createElement(n),zn(a,n,t),r.head.appendChild(a);break;case"meta":if(l=_v("meta","content",r).get(n+(t.content||""))){for(u=0;u<l.length;u++)if(a=l[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){l.splice(u,1);break n}}a=r.createElement(n),zn(a,n,t),r.head.appendChild(a);break;default:throw Error(k(468,n))}a[Sn]=e,yn(a),n=a}e.stateNode=n}else vn||Dd(l,e.type,e.stateNode);else e.stateNode=Cv(l,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Ye||n.parentNode.removeChild(n)):r.count--,t===null?vn||Dd(l,e.type,e.stateNode):Cv(l,t,e.memoizedProps)):t===null&&e.stateNode!==null&&nf(e,e.memoizedProps,a.memoizedProps);break;case 27:Rn(n,e,t),Mn(e),r&512&&(Ye||a===null||xn(a,a.return)),a!==null&&r&4&&nf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(l=At,At=!1,Rn(n,e,t),At=l,Mn(e),r&512&&(Ye||a===null||xn(a,a.return)),e.flags&32){n=e.stateNode;try{_l(n,""),He=!0}catch(w){Pe(e,e.return,w)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,nf(e,n,a!==null?a.memoizedProps:n)),r&1024&&(af=!0);break;case 6:if(Rn(n,e,t),Mn(e),r&4){if(e.stateNode===null)throw Error(k(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,He=!0}catch(w){Pe(e,e.return,w)}}break;case 3:if(He=!1,Mu=null,l=zt,zt=Ji(n.containerInfo),Rn(n,e,t),zt=l,Mn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Hl(n.containerInfo)}catch(w){Pe(e,e.return,w)}af&&(af=!1,T1(e)),He=!1;break;case 4:r=At,At=vn,a=cm(),l=zt,zt=Ji(e.stateNode.containerInfo),Rn(n,e,t),Mn(e),zt=l,He&&bi&&(uo=!0),He=a,At=r;break;case 12:Rn(n,e,t),Mn(e);break;case 31:Rn(n,e,t),Mn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,uu(e,n)));break;case 13:Rn(n,e,t),Mn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ko=et()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,uu(e,n)));break;case 22:l=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var f=vn,m=Ye,y=At;vn=f||l,At=y||l,Ye=m||u,Rn(n,e,t),Ye=m,At=y,vn=f,Mn(e),r&8192&&(n=e.stateNode,n._visibility=l?n._visibility&-2:n._visibility|1,!l||a===null||u||vn||Ye||(n=u||Ye,t=vn,a=Ye,vn=l||vn,Ye=n,Ea(e,2),vn=t,Ye=a),!l&&At||dd(e,l)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,uu(e,t))));break;case 19:Rn(n,e,t),Mn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,uu(e,n)));break;case 30:r&512&&(Ye||a===null||xn(a,a.return)),r=cm(),l=bi,u=(t&335544064)===t,f=e.memoizedProps,bi=u&&fa(f.default,f.update)!=="none",Rn(n,e,t),Mn(e),u&&a!==null&&He&&(e.flags|=4),bi=l,He=r;break;case 21:break;case 7:r&512&&(Ye||a===null||xn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:Rn(n,e,t),Mn(e)}}function Mn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(f1(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Rh(r)){var l=r.stateNode;a===null?a=[l]:a.push(l)}if(jh(r))break;r=r.return}var u=a;if(t==null)throw Error(k(160));switch(t.tag){case 27:var f=t.stateNode,m=tf(e);io(e,m,f,u);break;case 5:var y=t.stateNode;t.flags&32&&(_l(y,""),t.flags&=-33);var w=tf(e);io(e,w,y,u);break;case 3:case 4:var b=t.stateNode.containerInfo,g=tf(e);id(e,g,b,u);break;default:throw Error(k(161))}}catch(S){Pe(e,e.return,S)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function T1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;T1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ul=!0,n.reset(),Ul=!1),e=e.sibling}}function Xr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)z1(n,e),n=n.sibling;else p1(n)}function z1(e,n){var t=e.alternate;if(t===null)sd(e,!1);else switch(e.tag){case 3:if(fd=jt=!1,rv(),Xr(n,e),!jt&&!uo){if(e=Ht,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];J1(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),fd=!0}Ht=null;break;case 5:Xr(n,e);break;case 4:a=jt,jt=!1,Xr(n,e),jt&&(uo=!0),jt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?sd(e,!1):Xr(n,e));break;case 30:a=jt,r=rv(),jt=!1,Xr(n,e),jt&&(e.flags|=4);var l=e.memoizedProps,u=e.stateNode;n=la(l,u),u=la(t.memoizedProps,u);var f=fa(l.default,l.update);f==="none"?n=!1:(l=t.memoizedState,t.memoizedState=null,t=e.child,Yn=0,n=Mh(e,t,n,u,f,l,!0),Yn!==(l===null?0:l.length)&&(e.flags|=32)),e.flags&4&&n?(Dl(e,e.memoizedProps.onUpdate),Ht=r):r!==null&&(r.push.apply(r,Ht),Ht=r),jt=e.flags&32?!0:a;break;default:Xr(n,e)}}function Rt(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)y1(e,n.alternate,n),n=n.sibling}function Ea(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Qa(4,t,t.return),Ea(t,a);break;case 1:xn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&c1(t,t.return,r),Ea(t,a);break;case 27:a&2&&ig(t.stateNode,t.type,t.memoizedProps);case 5:xn(t,t.return),t.tag!==5&&t.tag!==27||ji(t),Ea(t,a);break;case 6:ji(t);break;case 26:xn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Ye||r.parentNode.removeChild(r),Ea(t,a);break;case 22:t.memoizedState===null&&Ea(t,a);break;case 30:xn(t,t.return),Ea(t,a);break;case 7:xn(t,t.return);default:Ea(t,a)}e=e.sibling}}function Tt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,l=n,u=l.flags,f=(t&1)!==0;switch(l.tag){case 0:case 11:case 15:Tt(r,l,t),hs(4,l);break;case 1:if(Tt(r,l,t),a=l,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(w){Pe(a,a.return,w)}if(a=l,r=a.updateQueue,r!==null){var m=a.stateNode;try{var y=r.shared.hiddenCallbacks;if(y!==null)for(r.shared.hiddenCallbacks=null,r=0;r<y.length;r++)gy(y[r],m)}catch(w){Pe(a,a.return,w)}}f&&u&64&&o1(l),Mt(l,l.return);break;case 27:t&2&&d1(l);case 5:l.tag!==5&&l.tag!==27||tv(l),Tt(r,l,t),f&&a===null&&u&4&&ld(l),Mt(l,l.return);break;case 6:tv(l);break;case 26:m=l.stateNode,l.memoizedState!==null||m===null||vn||Dd(Ji(m.ownerDocument),l.type,m),Tt(r,l,t),f&&a===null&&u&4&&ld(l),Mt(l,l.return);break;case 12:Tt(r,l,t);break;case 31:Tt(r,l,t),f&&u&4&&S1(r,l);break;case 13:Tt(r,l,t),f&&u&4&&w1(r,l);break;case 22:l.memoizedState===null&&Tt(r,l,t),Mt(l,l.return);break;case 30:Tt(r,l,t),Mt(l,l.return);break;case 7:Mt(l,l.return);default:Tt(r,l,t)}n=n.sibling}}function Bh(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&fs(t))}function Uh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&fs(e))}function ft(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)C1(e,n,t,a),n=n.sibling;else r&&v1(n)}function C1(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Du(n);var l=n.flags;switch(n.tag){case 0:case 11:case 15:ft(e,n,t,a),l&2048&&hs(9,n);break;case 1:ft(e,n,t,a);break;case 3:ft(e,n,t,a),r&&fd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,n.alternate!==null&&(l=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==l&&(n.refCount++,l!=null&&fs(l)));break;case 12:if(l&2048){ft(e,n,t,a),l=n.stateNode;try{var u=n.memoizedProps,f=u.id,m=u.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(y){Pe(n,n.return,y)}}else ft(e,n,t,a);break;case 31:ft(e,n,t,a);break;case 13:ft(e,n,t,a);break;case 23:break;case 22:u=n.stateNode,f=n.alternate,n.memoizedState!==null?(r&&f!==null&&f.memoizedState===null&&Du(f),u._visibility&2?ft(e,n,t,a):Ri(e,n)):(r&&f!==null&&f.memoizedState!==null&&Du(n),u._visibility&2?ft(e,n,t,a):(u._visibility|=2,el(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),l&2048&&Bh(f,n);break;case 24:ft(e,n,t,a),l&2048&&Uh(n.alternate,n);break;case 30:r&&(l=n.alternate,l!==null&&(Gt(l.child,!0),Gt(n.child,!0))),ft(e,n,t,a);break;default:ft(e,n,t,a)}}function el(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var l=e,u=n,f=t,m=a,y=u.flags;switch(u.tag){case 0:case 11:case 15:el(l,u,f,m,r),hs(8,u);break;case 23:break;case 22:var w=u.stateNode;u.memoizedState!==null?w._visibility&2?el(l,u,f,m,r):Ri(l,u):(w._visibility|=2,el(l,u,f,m,r)),r&&y&2048&&Bh(u.alternate,u);break;case 24:el(l,u,f,m,r),r&&y&2048&&Uh(u.alternate,u);break;default:el(l,u,f,m,r)}n=n.sibling}}function Ri(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Ri(t,a),r&2048&&Bh(a.alternate,a);break;case 24:Ri(t,a),r&2048&&Uh(a.alternate,a);break;default:Ri(t,a)}n=n.sibling}}var vr=8192;function dr(e,n,t){if(e.subtreeFlags&vr)for(e=e.child;e!==null;)_1(e,n,t),e=e.sibling}function _1(e,n,t){switch(e.tag){case 26:dr(e,n,t),e.flags&vr&&(e.memoizedState!==null?G3(t,zt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Nv(t,e)));break;case 5:dr(e,n,t),e.flags&vr&&(e=e.stateNode,(n&335544128)===n&&Nv(t,e));break;case 3:case 4:var a=zt;zt=Ji(e.stateNode.containerInfo),dr(e,n,t),zt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=vr,vr=16777216,dr(e,n,t),vr=a):dr(e,n,t));break;case 30:if(e.flags&vr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Jn===null&&(Jn=new Map),Jn.set(a,r)}dr(e,n,t);break;default:dr(e,n,t)}}function O1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ci(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];pn=a,D1(a,e)}O1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)N1(e),e=e.sibling}function N1(e){switch(e.tag){case 0:case 11:case 15:ci(e),e.flags&2048&&Qa(9,e,e.return);break;case 3:ci(e);break;case 12:ci(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Au(e)):ci(e);break;default:ci(e)}}function Au(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];pn=a,D1(a,e)}O1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Qa(8,n,n.return),Au(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Au(n));break;default:Au(n)}e=e.sibling}}function D1(e,n){for(;pn!==null;){var t=pn;switch(t.tag){case 0:case 11:case 15:Qa(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:fs(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,pn=a;else e:for(t=e;pn!==null;){a=pn;var r=a.sibling,l=a.return;if(b1(a),a===t){pn=null;break e}if(r!==null){r.return=l,pn=r;break e}pn=l}}}var LS={getCacheForType:function(e){var n=wn(un),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return wn(un).controller.signal}},YS=typeof WeakMap=="function"?WeakMap:Map,qe=0,Ve=null,Ne=null,je=0,ke=0,Zn=null,Aa=!1,Vl=!1,Hh=!1,oa=0,an=0,Ia=0,Tr=0,oo=0,Wn=0,Nl=0,Mi=null,Ln=null,md=!1,ko=0,A1=0,co=1/0,fo=null,Ya=null,nn=0,_t=null,Rr=null,Pt=0,vd=0,pd=null,j1=null,wl=null,El=null,Tl=null,Bi=0,ju=null;function at(){return qe&2&&je!==0?je&-je:be.T!==null?Lh():Up()}function R1(){if(Wn===0)if(!(je&536870912)||_e){var e=Fs;Fs<<=1,!(Fs&3932160)&&(Fs=262144),Wn=e}else Wn=536870912;return e=Cn.current,e!==null&&(e.flags|=32),Wn}function Dl(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=W1(la(e.memoizedProps,t))),El===null&&(El=[]),El.push(n.bind(null,a))}}function Kn(e,n,t){(e===Ve&&(ke===2||ke===9)||e.cancelPendingCommit!==null)&&(Al(e,0),ja(e,je,Wn,!1)),us(e,t),(!(qe&2)||e!==Ve)&&(e===Ve&&(!(qe&2)&&(Tr|=t),an===4&&ja(e,je,Wn,!1)),Qt(e))}function M1(e,n,t){if(qe&6)throw Error(k(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||ss(e,n),r=a?PS(e,n):rf(e,n,!0),l=a;do{if(r===0){Vl&&!a&&ja(e,n,0,!1);break}else{if(t=e.current.alternate,l&&!kS(t)){r=rf(e,n,!1),l=!1;continue}if(r===2){if(l=n,e.errorRecoveryDisabledLanes&l)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;e:{var f=e;r=Mi;var m=f.current.memoizedState.isDehydrated;if(m&&(Al(f,u).flags|=256),u=rf(f,u,!1),u!==2&&u!==6){if(Hh&&!m){f.errorRecoveryDisabledLanes|=l,Tr|=l,r=4;break e}l=Ln,Ln=r,l!==null&&(Ln===null?Ln=l:Ln.push.apply(Ln,l))}r=u}if(l=!1,r!==2)continue}}if(r===1){Al(e,0),ja(e,n,0,!0);break}e:{switch(a=e,l=r,l){case 0:case 1:throw Error(k(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ja(a,n,Wn,!Aa);break e;case 2:Ln=null;break;case 3:case 5:break;default:throw Error(k(329))}if((n&62914560)===n&&(r=ko+300-et(),10<r)){if(ja(a,n,Wn,!Aa),_o(a,0,!0)!==0)break e;Pt=n,a.timeoutHandle=kh(iv.bind(null,a,t,Ln,fo,md,n,Wn,Tr,Nl,Aa,l,"Throttled",-0,0),r);break e}iv(a,t,Ln,fo,md,n,Wn,Tr,Nl,Aa,l,null,-0,0)}}break}while(!0);Qt(e)}function iv(e,n,t,a,r,l,u,f,m,y,w,b,g,S){e.timeoutHandle=-1;var N=n.subtreeFlags,A=(l&335544064)===l;if(b=null,(A||N&8192||(N&16785408)===16785408)&&(b={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Lt},Jn=null,_1(n,l,b),A&&(N=b,A=e.containerInfo,A=(A.nodeType===9?A:A.ownerDocument).__reactViewTransition,A!=null&&(N.count++,N.waitingForViewTransition=!0,N=Wi.bind(N),A.finished.then(N,N))),N=(l&62914560)===l?ko-et():(l&4194048)===l?A1-et():0,N=V3(b,N),N!==null)){Pt=l,e.cancelPendingCommit=N(uv.bind(null,e,n,l,t,a,r,u,f,m,y,w,b,null,g,S)),ja(e,l,u,!y);return}uv(e,n,l,t,a,r,u,f,m,y,w,b)}function kS(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],l=r.getSnapshot;r=r.value;try{if(!rt(l(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ja(e,n,t,a){n=Ap(e,n),n&=~oo,n&=~Tr,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var l=31-tt(r),u=1<<l;a[l]=-1,r&=~u}t!==0&&Rp(e,t,n)}function Ko(){return qe&6?!0:(ms(0),!1)}function qh(){if(Ne!==null){if(ke===0)var e=Ne.return;else e=Ne,na=Lr=null,Sh(e),bl=null,$i=0,e=Ne;for(;e!==null;)u1(e.alternate,e),e=e.return;Ne=null}}function Al(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,f3(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Pt=0,qh(),Ve=e,Ne=t=ta(e.current,null),je=n,ke=0,Zn=null,Aa=!1,Vl=ss(e,n),Hh=!1,Nl=Wn=oo=Tr=Ia=an=0,Ln=Mi=null,md=!1,oa=Ap(e,n),jo(),t}function B1(e,n){ze=null,be.H=ao,n===Pl||n===Bo?(n=Rm(),ke=3):n===hh?(n=Rm(),ke=4):ke=n===Nh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Zn=n,Ne===null&&(an=1,ro(e,pt(n,e.current)))}function U1(){var e=Cn.current;return e===null?!0:(je&4194048)===je?Dn===null:(je&62914560)===je||je&536870912?e===Dn:!1}function H1(){var e=be.H;return be.H=ao,e===null?ao:e}function q1(){var e=be.A;return be.A=LS,e}function ho(){an=4,Aa||(je&4194048)!==je&&Cn.current!==null||(Vl=!0),!(Ia&134217727)&&!(Tr&134217727)||Ve===null||ja(Ve,je,Wn,!1)}function rf(e,n,t){var a=qe;qe|=2;var r=H1(),l=q1();(Ve!==e||je!==n)&&(fo=null,Al(e,n)),n=!1;var u=an;e:do try{if(ke!==0&&Ne!==null){var f=Ne,m=Zn;switch(ke){case 8:qh(),u=6;break e;case 3:case 2:case 9:case 6:Cn.current===null&&(n=!0);var y=ke;if(ke=0,Zn=null,ml(e,f,m,y),t&&Vl){u=0;break e}break;default:y=ke,ke=0,Zn=null,ml(e,f,m,y)}}KS(),u=an;break}catch(w){B1(e,w)}while(!0);return n&&e.shellSuspendCounter++,na=Lr=null,qe=a,be.H=r,be.A=l,Ne===null&&(Ve=null,je=0,jo()),u}function KS(){for(;Ne!==null;)L1(Ne)}function PS(e,n){var t=qe;qe|=2;var a=H1(),r=q1();Ve!==e||je!==n?(fo=null,co=et()+500,Al(e,n)):Vl=ss(e,n);e:do try{if(ke!==0&&Ne!==null){n=Ne;var l=Zn;n:switch(ke){case 1:ke=0,Zn=null,ml(e,n,l,1);break;case 2:case 9:if(jm(l)){ke=0,Zn=null,sv(n);break}n=function(){ke!==2&&ke!==9||Ve!==e||(ke=7),Qt(e)},l.then(n,n);break e;case 3:ke=7;break e;case 4:ke=5;break e;case 7:jm(l)?(ke=0,Zn=null,sv(n)):(ke=0,Zn=null,ml(e,n,l,7));break;case 5:var u=null;switch(Ne.tag){case 26:u=Ne.memoizedState;case 5:case 27:var f=Ne;if(u?og(u):f.stateNode.complete){ke=0,Zn=null;var m=f.sibling;if(m!==null)Ne=m;else{var y=f.return;y!==null?(Ne=y,Po(y)):Ne=null}break n}}ke=0,Zn=null,ml(e,n,l,5);break;case 6:ke=0,Zn=null,ml(e,n,l,6);break;case 8:qh(),an=6;break e;default:throw Error(k(462))}}GS();break}catch(w){B1(e,w)}while(!0);return na=Lr=null,be.H=a,be.A=r,qe=t,Ne!==null?0:(Ve=null,je=0,jo(),an)}function GS(){for(;Ne!==null&&!sx();)L1(Ne)}function L1(e){var n=s1(e.alternate,e,oa);e.memoizedProps=e.pendingProps,n===null?Po(e):Ne=n}function sv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Zm(t,n,n.pendingProps,n.type,void 0,je);break;case 11:n=Zm(t,n,n.pendingProps,n.type.render,n.ref,je);break;case 5:Sh(n);var a=n;a===gn&&(_e?(Xu(a),a.tag===5&&a.stateNode!=null&&(Ze=a.stateNode)):(Xu(a),_e=!0));default:u1(t,n),n=Ne=oy(n,oa),n=s1(t,n,oa)}e.memoizedProps=e.pendingProps,n===null?Po(e):Ne=n}function ml(e,n,t,a){na=Lr=null,Sh(n),bl=null,$i=0;var r=n.return;try{if(AS(e,r,n,t,je)){an=1,ro(e,pt(t,e.current)),Ne=null;return}}catch(l){if(r!==null)throw Ne=r,l;an=1,ro(e,pt(t,e.current)),Ne=null;return}n.flags&32768?(_e||a===1?e=!0:Vl||je&536870912?e=!1:(Aa=e=!0,(a===2||a===9||a===3||a===6)&&(a=Cn.current,a!==null&&a.tag===13&&(a.flags|=16384))),Y1(n,e)):Po(n)}function Po(e){var n=e;do{if(n.flags&32768){Y1(n,Aa);return}e=n.return;var t=BS(n.alternate,n,oa);if(t!==null){Ne=t;return}if(n=n.sibling,n!==null){Ne=n;return}Ne=n=e}while(n!==null);an===0&&(an=5)}function Y1(e,n){do{var t=US(e.alternate,e);if(t!==null){t.flags&=32767,Ne=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Ne=e;return}Ne=e=t}while(e!==null);an=6,Ne=null}function uv(e,n,t,a,r,l,u,f,m,y,w,b){e.cancelPendingCommit=null;do Go();while(nn!==0);if(qe&6)throw Error(k(327));if(n!==null){if(n===e.current)throw Error(k(177));e===Ve&&(Ne=Ve=null,je=0),Rr=n,_t=e,Pt=t,pd=r,j1=a,VS(e,n,t,u,f,m,b)}}function VS(e,n,t,a,r,l,u){var f=n.lanes|n.childLanes;if(vd=f,f|=sh,yx(e,t,f,a,r,l),El=null,(t&335544064)===t?(Tl=bS(e),a=10262):(Tl=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,FS(Vu,function(){return xd(),null})):(e.callbackNode=null,e.callbackPriority=0),so=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=be.T,be.T=null,r=Le.p,Le.p=2,l=qe,qe|=4;try{HS(e,n,t)}finally{qe=l,Le.p=r,be.T=a}}nn=1,so?wl=y3(u,e.containerInfo,Tl,yd,gd,QS,bd,xd,$S):(yd(),gd(),bd())}function $S(e){if(nn!==0){var n=_t.onRecoverableError;n(e,{componentStack:null})}}function QS(){nn===3&&(nn=0,z1(Rr,_t),nn=4)}function yd(){if(nn===1){nn=0;var e=_t,n=Rr,t=Pt,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=be.T,be.T=null;var r=Le.p;Le.p=2;var l=qe;qe|=4;try{bi=uo=!1,E1(n,e,t),t=Td;var u=ny(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(u!==f&&f&&f.ownerDocument&&ey(f.ownerDocument.documentElement,f)){if(m!==null&&ih(f)){var y=m.start,w=m.end;if(w===void 0&&(w=y),"selectionStart"in f)f.selectionStart=y,f.selectionEnd=Math.min(w,f.value.length);else{var b=f.ownerDocument||document,g=b&&b.defaultView||window;if(g.getSelection){var S=g.getSelection(),N=f.textContent.length,A=Math.min(m.start,N),I=m.end===void 0?A:Math.min(m.end,N);!S.extend&&A>I&&(u=I,I=A,A=u);var _=Tm(f,A),C=Tm(f,I);if(_&&C&&(S.rangeCount!==1||S.anchorNode!==_.node||S.anchorOffset!==_.offset||S.focusNode!==C.node||S.focusOffset!==C.offset)){var D=b.createRange();D.setStart(_.node,_.offset),S.removeAllRanges(),A>I?(S.addRange(D),S.extend(C.node,C.offset)):(D.setEnd(C.node,C.offset),S.addRange(D))}}}}for(b=[],S=f;S=S.parentNode;)S.nodeType===1&&b.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<b.length;f++){var M=b[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}Ul=!!Ed,Td=Ed=null}finally{qe=l,Le.p=r,be.T=a}}e.current=n,nn=2}}function gd(){if(nn===2){nn=0;var e=_t,n=Rr,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=be.T,be.T=null;var a=Le.p;Le.p=2;var r=qe;qe|=4;try{y1(e,n.alternate,n)}finally{qe=r,Le.p=a,be.T=t}}nn=3}}function bd(){if(nn===4||nn===3){nn=0;var e=wl;wl=null,ux();var n=_t,t=Rr,a=Pt,r=j1,l=(a&335544064)===a?10262:10256;if(t.subtreeFlags&l||t.flags&l?nn=5:(nn=0,Rr=_t=null,k1(n,n.pendingLanes)),l=n.pendingLanes,l===0&&(Ya=null),eh(a),t=t.stateNode,nt&&typeof nt.onCommitFiberRoot=="function")try{nt.onCommitFiberRoot(is,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=be.T,l=Le.p,Le.p=2,be.T=null;try{for(var u=n.onRecoverableError,f=0;f<r.length;f++){var m=r[f];u(m.value,{componentStack:m.stack})}}finally{be.T=t,Le.p=l}}if(r=El,u=Tl,Tl=null,r!==null&&(El=null,u===null&&(u=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(u),t!==void 0&&e.finished.finally(t);Pt&3&&Go(),Qt(n),l=n.pendingLanes,a&261930&&l&42?n===ju?Bi++:(Bi=0,ju=n):(Bi=0,ju=null),ms(0)}}function k1(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,fs(n)))}function Go(){return wl!==null&&(wl.skipTransition(),wl=null),yd(),gd(),bd(),xd()}function xd(){if(nn!==5)return!1;var e=_t,n=vd;vd=0;var t=eh(Pt),a=be.T,r=Le.p;try{Le.p=32>t?32:t,be.T=null,t=pd,pd=null;var l=_t,u=Pt;if(nn=0,Rr=_t=null,Pt=0,qe&6)throw Error(k(331));var f=qe;if(qe|=4,N1(l.current),C1(l,l.current,u,t),qe=f,ms(0,!1),nt&&typeof nt.onPostCommitFiberRoot=="function")try{nt.onPostCommitFiberRoot(is,l)}catch{}return!0}finally{Le.p=r,be.T=a,k1(e,n)}}function ov(e,n,t){n=pt(t,n),n=Wf(e.stateNode,n,2),e=Ha(e,n,2),e!==null&&(us(e,2),Qt(e))}function Pe(e,n,t){if(e.tag===3)ov(e,e,t);else for(;n!==null;){if(n.tag===3){ov(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ya===null||!Ya.has(a))){e=pt(t,e),t=t1(2),a=Ha(n,t,2),a!==null&&(a1(t,a,n,e),us(a,2),Qt(a));break}}n=n.return}}function lf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new YS;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(Hh=!0,r.add(t),e=IS.bind(null,e,n,t),n.then(e,e))}function IS(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Ve===e&&(je&t)===t&&(an===4||an===3&&(je&62914560)===je&&300>et()-ko?qe&2?oo|=t:Al(e,0):oo|=t,Nl===je&&(Nl=0)),Qt(e)}function K1(e,n){n===0&&(n=jp()),e=qr(e,n),e!==null&&(us(e,n),Qt(e))}function ZS(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),K1(e,t)}function XS(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(k(314))}a!==null&&a.delete(n),K1(e,t)}function FS(e,n){return Jd(e,n)}var jl=null,nl=null,Sd=!1,mo=!1,sf=!1,Ra=0;function Qt(e){e!==nl&&e.next===null&&(nl===null?jl=nl=e:nl=nl.next=e),mo=!0,Sd||(Sd=!0,WS())}function ms(e,n){if(!sf&&mo){sf=!0;do for(var t=!1,a=jl;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var l=0;else{var u=a.suspendedLanes,f=a.pingedLanes;l=(1<<31-tt(42|e)+1)-1,l&=r&~(u&~f),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(t=!0,cv(a,l))}else l=je,l=_o(a,a===Ve?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(l&3)||ss(a,l)||(t=!0,cv(a,l));a=a.next}while(t);sf=!1}}function JS(){P1()}function P1(){mo=Sd=!1;var e=0;Ra!==0&&c3()&&(e=Ra);for(var n=et(),t=null,a=jl;a!==null;){var r=a.next,l=G1(a,n);l===0?(a.next=null,t===null?jl=r:t.next=r,r===null&&(nl=t)):(t=a,(e!==0||l&3)&&(mo=!0)),a=r}nn!==0&&nn!==5||ms(e),Ra!==0&&(Ra=0)}function G1(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var u=31-tt(l),f=1<<u,m=r[u];m===-1?(!(f&t)||f&a)&&(r[u]=px(f,n)):m<=n&&(e.expiredLanes|=f),l&=~f}if(n=Ve,t=je,t=_o(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(ke===2||ke===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Hc(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||ss(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Hc(a),eh(t)){case 2:case 8:t=Np;break;case 32:t=Vu;break;case 268435456:t=Dp;break;default:t=Vu}return a=V1.bind(null,e),t=Jd(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Hc(a),e.callbackPriority=2,e.callbackNode=null,2}function V1(e,n){if(nn!==0&&nn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Go()&&e.callbackNode!==t)return null;var a=je;return a=_o(e,e===Ve?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(M1(e,a,n),G1(e,et()),e.callbackNode!=null&&e.callbackNode===t?V1.bind(null,e):null)}function cv(e,n){if(Go())return null;M1(e,n,!0)}function WS(){d3(function(){qe&6?Jd(Op,JS):P1()})}function Lh(){if(Ra===0){var e=Nr;e===0&&(e=Xs,Xs<<=1,!(Xs&261888)&&(Xs=256)),Ra=e}return Ra}function fv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:xu(e)}function e3(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var l=fv((r[Gn]||null).action),u=a.submitter;u&&(n=(n=u[Gn]||null)?fv(n.formAction):u.getAttribute("formAction"),n!==null&&(l=n,u=null));var f=new No("action","action",null,a,r);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ra!==0){var m=new FormData(r,u);Ff(t,{pending:!0,data:m,method:r.method,action:l},null,m)}}else typeof l=="function"&&(f.preventDefault(),m=new FormData(r,u),Ff(t,{pending:!0,data:m,method:r.method,action:l},l,m))},currentTarget:r}]})}}for(var uf=0;uf<Yf.length;uf++){var of=Yf[uf],n3=of.toLowerCase(),t3=of[0].toUpperCase()+of.slice(1);Ot(n3,"on"+t3)}Ot(ay,"onAnimationEnd");Ot(ry,"onAnimationIteration");Ot(ly,"onAnimationStart");Ot("dblclick","onDoubleClick");Ot("focusin","onFocus");Ot("focusout","onBlur");Ot(fS,"onTransitionRun");Ot(dS,"onTransitionStart");Ot(hS,"onTransitionCancel");Ot(iy,"onTransitionEnd");Cl("onMouseEnter",["mouseout","mouseover"]);Cl("onMouseLeave",["mouseout","mouseover"]);Cl("onPointerEnter",["pointerout","pointerover"]);Cl("onPointerLeave",["pointerout","pointerover"]);Ur("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ur("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ur("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ur("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ur("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ur("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Zi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Zi));function $1(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var l=void 0;if(n)for(var u=a.length-1;0<=u;u--){var f=a[u],m=f.instance,y=f.currentTarget;if(f=f.listener,m!==l&&r.isPropagationStopped())break e;l=f,r.currentTarget=y;try{l(r)}catch(w){Qu(w)}r.currentTarget=null,l=m}else for(u=0;u<a.length;u++){if(f=a[u],m=f.instance,y=f.currentTarget,f=f.listener,m!==l&&r.isPropagationStopped())break e;l=f,r.currentTarget=y;try{l(r)}catch(w){Qu(w)}r.currentTarget=null,l=m}}}}function Oe(e,n){var t=n[im];t===void 0&&(t=n[im]=new Set);var a=e+"__bubble";t.has(a)||(Q1(n,e,2,!1),t.add(a))}function cf(e,n,t){var a=0;n&&(a|=4),Q1(t,e,a,n)}var ou="_reactListening"+Math.random().toString(36).slice(2);function Yh(e){if(!e[ou]){e[ou]=!0,qp.forEach(function(t){t!=="selectionchange"&&(a3.has(t)||cf(t,!1,e),cf(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[ou]||(n[ou]=!0,cf("selectionchange",!1,n))}}function Q1(e,n,t,a){switch(pg(n)){case 2:var r=Z3;break;case 8:r=X3;break;default:r=Qh}t=r.bind(null,n,t,e),r=void 0,!Uf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function ff(e,n,t,a,r){var l=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var f=a.stateNode.containerInfo;if(f===r)break;if(u===4)for(u=a.return;u!==null;){var m=u.tag;if((m===3||m===4)&&u.stateNode.containerInfo===r)return;u=u.return}for(;f!==null;){if(u=yr(f),u===null)return;if(m=u.tag,m===5||m===6||m===26||m===27){a=l=u;continue e}f=f.parentNode}}a=a.return}$p(function(){var y=l,w=th(t),b=[];e:{var g=sy.get(e);if(g!==void 0){var S=No,N=e;switch(e){case"keypress":if(wu(t)===0)break e;case"keydown":case"keyup":S=kx;break;case"focusin":N="focus",S=Pc;break;case"focusout":N="blur",S=Pc;break;case"beforeblur":case"afterblur":S=Pc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=mm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Nx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=$x;break;case ay:case ry:case ly:S=jx;break;case iy:S=Ix;break;case"scroll":case"scrollend":S=_x;break;case"wheel":S=Xx;break;case"copy":case"cut":case"paste":S=Mx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=pm;break;case"submit":S=Gx;break;case"toggle":case"beforetoggle":S=Jx}var A=(n&4)!==0,I=!A&&(e==="scroll"||e==="scrollend"),_=A?g!==null?g+"Capture":null:g;A=[];for(var C=y,D;C!==null;){var M=C;if(D=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||D===null||_===null||(M=ki(C,_),M!=null&&A.push(Xi(C,M,D))),I)break;C=C.return}0<A.length&&(g=new S(g,N,null,t,w),b.push({event:g,listeners:A}))}}if(!(n&7)){e:{if(S=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",S&&t!==Bf&&(N=t.relatedTarget||t.fromElement)&&(yr(N)||N[kl]))break e;(g||S)&&(N=w.window===w?w:(S=w.ownerDocument)?S.defaultView||S.parentWindow:window,g?(S=t.relatedTarget||t.toElement,g=y,S=S?yr(S):null,S!==null&&(I=ls(S),A=S.tag,S!==I||A!==5&&A!==27&&A!==6)&&(S=null)):(g=null,S=y),g!==S&&(A=mm,M="onMouseLeave",_="onMouseEnter",C="mouse",(e==="pointerout"||e==="pointerover")&&(A=pm,M="onPointerLeave",_="onPointerEnter",C="pointer"),I=g==null?N:yi(g),D=S==null?N:yi(S),N=new A(M,C+"leave",g,t,w),N.target=I,N.relatedTarget=D,M=null,yr(w)===y&&(A=new A(_,C+"enter",S,t,w),A.target=D,A.relatedTarget=I,M=A),I=M,A=g&&S?Ef(g,S,r3):null,g!==null&&dv(b,N,g,A,!1),S!==null&&I!==null&&dv(b,I,S,A,!0)))}e:{if(g=y?yi(y):window,S=g.nodeName&&g.nodeName.toLowerCase(),S==="select"||S==="input"&&g.type==="file")var G=xm;else if(bm(g))if(Jp)G=uS;else{G=iS;var ne=lS}else S=g.nodeName,!S||S.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?y&&nh(y.elementType)&&(G=xm):G=sS;if(G&&(G=G(e,y))){Fp(b,G,t,w);break e}ne&&ne(e,g,y)}switch(ne=y?yi(y):window,e){case"focusin":(bm(ne)||ne.contentEditable==="true")&&(ul=ne,qf=y,zi=null);break;case"focusout":zi=qf=ul=null;break;case"mousedown":Lf=!0;break;case"contextmenu":case"mouseup":case"dragend":Lf=!1,zm(b,t,w);break;case"selectionchange":if(cS)break;case"keydown":case"keyup":zm(b,t,w)}var J;if(lh)e:{switch(e){case"compositionstart":var F="onCompositionStart";break e;case"compositionend":F="onCompositionEnd";break e;case"compositionupdate":F="onCompositionUpdate";break e}F=void 0}else sl?Zp(e,t)&&(F="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(F="onCompositionStart");F&&(Ip&&t.locale!=="ko"&&(sl||F!=="onCompositionStart"?F==="onCompositionEnd"&&sl&&(J=Qp()):(Na=w,ah="value"in Na?Na.value:Na.textContent,sl=!0)),ne=vo(y,F),0<ne.length&&(F=new vm(F,e,null,t,w),b.push({event:F,listeners:ne}),J?F.data=J:(J=Xp(t),J!==null&&(F.data=J)))),(J=eS?nS(e,t):tS(e,t))&&(F=vo(y,"onBeforeInput"),0<F.length&&(ne=new vm("onBeforeInput","beforeinput",null,t,w),b.push({event:ne,listeners:F}),ne.data=J)),e3(b,e,y,t,w)}$1(b,n)})}function Xi(e,n,t){return{instance:e,listener:n,currentTarget:t}}function vo(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,l=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||l===null||(r=ki(e,t),r!=null&&a.unshift(Xi(e,r,l)),r=ki(e,n),r!=null&&a.push(Xi(e,r,l))),e.tag===3)return a;e=e.return}return[]}function r3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function dv(e,n,t,a,r){for(var l=n._reactName,u=[];t!==null&&t!==a;){var f=t,m=f.alternate,y=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||y===null||(m=y,r?(y=ki(t,l),y!=null&&u.unshift(Xi(t,y,m))):r||(y=ki(t,l),y!=null&&u.push(Xi(t,y,m)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var l3=/\r\n?/g,i3=/\u0000|\uFFFD/g;function hv(e){return(typeof e=="string"?e:""+e).replace(l3,`
`).replace(i3,"")}function I1(e,n){return n=hv(n),hv(e)===n}function Ke(e,n,t,a,r,l){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||_l(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&_l(e,""+a);else return;break;case"className":Ws(e,"class",a);break;case"tabIndex":Ws(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Ws(e,t,a);break;case"style":Vp(e,a,l);return;case"data":if(n!=="object"){Ws(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=xu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(t==="formAction"?(n!=="input"&&Ke(e,n,"name",r.name,r,null),Ke(e,n,"formEncType",r.formEncType,r,null),Ke(e,n,"formMethod",r.formMethod,r,null),Ke(e,n,"formTarget",r.formTarget,r,null)):(Ke(e,n,"encType",r.encType,r,null),Ke(e,n,"method",r.method,r,null),Ke(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=xu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Lt);return;case"onScroll":a!=null&&Oe("scroll",e);return;case"onScrollEnd":a!=null&&Oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(k(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(k(60));(l!=null?l.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=xu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Oe("beforetoggle",e),Oe("toggle",e),bu(e,"popover",a);break;case"xlinkActuate":Jt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Jt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Jt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Jt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Jt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Jt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Jt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":bu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=zx.get(t)||t,bu(e,t,a);else return}He=!0}function wd(e,n,t,a,r,l){switch(t){case"style":Vp(e,a,l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(k(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(k(60));(l!=null?l.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")_l(e,a);else if(typeof a=="number"||typeof a=="bigint")_l(e,""+a);else return;break;case"onScroll":a!=null&&Oe("scroll",e);return;case"onScrollEnd":a!=null&&Oe("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Lt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Lp.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),l=t.slice(2,r?t.length-7:void 0),n=e[Gn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(l,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(l,a,r);break e}He=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):bu(e,t,a)}return}He=!0}function zn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Oe("error",e),Oe("load",e);var a=!1,r=!1,l;for(l in t)if(t.hasOwnProperty(l)){var u=t[l];if(u!=null)switch(l){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(k(137,n));default:Ke(e,n,l,u,t,null)}}r&&Ke(e,n,"srcSet",t.srcSet,t,null),a&&Ke(e,n,"src",t.src,t,null);return;case"input":Oe("invalid",e);var f=l=u=r=null,m=null,y=null;for(a in t)if(t.hasOwnProperty(a)){var w=t[a];if(w!=null)switch(a){case"name":r=w;break;case"type":u=w;break;case"checked":m=w;break;case"defaultChecked":y=w;break;case"value":l=w;break;case"defaultValue":f=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(k(137,n));break;default:Ke(e,n,a,w,t,null)}}Kp(e,l,f,m,y,u,r,!1);return;case"select":Oe("invalid",e),a=u=l=null;for(r in t)if(t.hasOwnProperty(r)&&(f=t[r],f!=null))switch(r){case"value":l=f;break;case"defaultValue":u=f;break;case"multiple":a=f;default:Ke(e,n,r,f,t,null)}n=l,t=u,e.multiple=!!a,n!=null?pl(e,!!a,n,!1):t!=null&&pl(e,!!a,t,!0);return;case"textarea":Oe("invalid",e),l=r=a=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":a=f;break;case"defaultValue":r=f;break;case"children":l=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(k(91));break;default:Ke(e,n,u,f,t,null)}Gp(e,a,r,l);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ke(e,n,m,a,t,null)}return;case"dialog":Oe("beforetoggle",e),Oe("toggle",e),Oe("cancel",e),Oe("close",e);break;case"iframe":case"object":Oe("load",e);break;case"video":case"audio":for(a=0;a<Zi.length;a++)Oe(Zi[a],e);break;case"image":Oe("error",e),Oe("load",e);break;case"details":Oe("toggle",e);break;case"embed":case"source":case"link":Oe("error",e),Oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in t)if(t.hasOwnProperty(y)&&(a=t[y],a!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(k(137,n));default:Ke(e,n,y,a,t,null)}return;default:if(nh(n)){for(w in t)t.hasOwnProperty(w)&&(a=t[w],a!==void 0&&wd(e,n,w,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Ke(e,n,f,a,t,null))}var s3={};function u3(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,l=null,u=null,f=null,m=null,y=null,w=null;for(S in t){var b=t[S];if(t.hasOwnProperty(S)&&b!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":m=b;default:a.hasOwnProperty(S)||Ke(e,n,S,null,a,b)}}for(var g in a){var S=a[g];if(b=t[g],a.hasOwnProperty(g)&&(S!=null||b!=null))switch(g){case"type":S!==b&&(He=!0),l=S;break;case"name":S!==b&&(He=!0),r=S;break;case"checked":S!==b&&(He=!0),y=S;break;case"defaultChecked":S!==b&&(He=!0),w=S;break;case"value":S!==b&&(He=!0),u=S;break;case"defaultValue":S!==b&&(He=!0),f=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(k(137,n));break;default:S!==b&&Ke(e,n,g,S,a,b)}}Mf(e,u,f,m,y,w,l,r);return;case"select":S=u=f=g=null;for(l in t)if(m=t[l],t.hasOwnProperty(l)&&m!=null)switch(l){case"value":break;case"multiple":S=m;default:a.hasOwnProperty(l)||Ke(e,n,l,null,a,m)}for(r in a)if(l=a[r],m=t[r],a.hasOwnProperty(r)&&(l!=null||m!=null))switch(r){case"value":l!==m&&(He=!0),g=l;break;case"defaultValue":l!==m&&(He=!0),f=l;break;case"multiple":l!==m&&(He=!0),u=l;default:l!==m&&Ke(e,n,r,l,a,m)}n=f,t=u,a=S,g!=null?pl(e,!!t,g,!1):!!a!=!!t&&(n!=null?pl(e,!!t,n,!0):pl(e,!!t,t?[]:"",!1));return;case"textarea":S=g=null;for(f in t)if(r=t[f],t.hasOwnProperty(f)&&r!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Ke(e,n,f,null,a,r)}for(u in a)if(r=a[u],l=t[u],a.hasOwnProperty(u)&&(r!=null||l!=null))switch(u){case"value":r!==l&&(He=!0),g=r;break;case"defaultValue":r!==l&&(He=!0),S=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(k(91));break;default:r!==l&&Ke(e,n,u,r,a,l)}Pp(e,g,S);return;case"option":for(var N in t)if(g=t[N],t.hasOwnProperty(N)&&g!=null&&!a.hasOwnProperty(N))switch(N){case"selected":e.selected=!1;break;default:Ke(e,n,N,null,a,g)}for(m in a)if(g=a[m],S=t[m],a.hasOwnProperty(m)&&g!==S&&(g!=null||S!=null))switch(m){case"selected":g!==S&&(He=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:Ke(e,n,m,g,a,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in t)g=t[A],t.hasOwnProperty(A)&&g!=null&&!a.hasOwnProperty(A)&&Ke(e,n,A,null,a,g);for(y in a)if(g=a[y],S=t[y],a.hasOwnProperty(y)&&g!==S&&(g!=null||S!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(k(137,n));break;default:Ke(e,n,y,g,a,S)}return;default:if(nh(n)){for(var I in t)g=t[I],t.hasOwnProperty(I)&&g!==void 0&&!a.hasOwnProperty(I)&&wd(e,n,I,void 0,a,g);for(w in a)g=a[w],S=t[w],!a.hasOwnProperty(w)||g===S||g===void 0&&S===void 0||wd(e,n,w,g,a,S);return}}for(var _ in t)g=t[_],t.hasOwnProperty(_)&&g!=null&&!a.hasOwnProperty(_)&&Ke(e,n,_,null,a,g);for(b in a)g=a[b],S=t[b],!a.hasOwnProperty(b)||g===S||g==null&&S==null||Ke(e,n,b,g,a,S)}function mv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function o3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],l=r.transferSize,u=r.initiatorType,f=r.duration;if(l&&f&&mv(u)){for(u=0,f=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],y=m.startTime;if(y>f)break;var w=m.transferSize,b=m.initiatorType;w&&mv(b)&&(m=m.responseEnd,u+=w*(m<f?1:(f-y)/(m-y)))}if(--a,n+=8*(l+u)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Ed=null,Td=null;function Fi(e){return e.nodeType===9?e:e.ownerDocument}function vv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Z1(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function X1(e,n,t,a){return t=Fi(t).createElement(e),t[Sn]=a,t[Gn]=n,zn(t,e,n),yn(t),t}function zd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var df=null;function c3(){var e=window.event;return e&&e.type==="popstate"?e===df?!1:(df=e,!0):(df=null,!1)}var kh=typeof setTimeout=="function"?setTimeout:void 0,f3=typeof clearTimeout=="function"?clearTimeout:void 0,pv=typeof Promise=="function"?Promise:void 0,yv=typeof requestAnimationFrame=="function"?requestAnimationFrame:kh,d3=typeof queueMicrotask=="function"?queueMicrotask:typeof pv<"u"?function(e){return pv.resolve(null).then(e).catch(h3)}:kh;function h3(e){setTimeout(function(){throw e})}function Fa(e){return e==="head"}function gv(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Hl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")mf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,mf(t);for(var l=t.firstChild;l;){var u=l.nextSibling,f=l.nodeName;l[os]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&l.rel.toLowerCase()==="stylesheet"||t.removeChild(l),l=u}}else t==="body"&&mf(e.ownerDocument.body);t=r}while(t);Hl(n)}function bv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function F1(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var l=n[r];0<l.width&&0<l.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function J1(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function m3(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Cd(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return m3(n,t,e)}function v3(e){return e.documentElement.clientHeight}function p3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function y3(e,n,t,a,r,l,u,f,m){var y=n.nodeType===9?n:n.ownerDocument;try{var w=y.startViewTransition({update:function(){var g=y.defaultView,S=g.navigation&&g.navigation.transition,N=y.fonts.status;a();var A=[];if(N==="loaded"&&(v3(y),y.fonts.status==="loading"&&A.push(y.fonts.ready)),N=A.length,e!==null)for(var I=e.suspenseyImages,_=0,C=0;C<I.length;C++){var D=I[C];if(!D.complete){var M=D.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<g.innerHeight&&M.left<g.innerWidth){if(_+=cg(D),_>Bu){A.length=N;break}D=new Promise(p3.bind(D)),A.push(D)}}}if(0<A.length)return g=Promise.race([Promise.all(A),new Promise(function(G){return setTimeout(G,500)})]).then(r,r),(S?Promise.allSettled([S.finished,g]):g).then(l,l);if(r(),S)return S.finished.then(l,l);l()},types:t});y.__reactViewTransition=w;var b=[];return w.ready.then(function(){for(var g=y.documentElement.getAnimations({subtree:!0}),S=0;S<g.length;S++){var N=g[S],A=N.effect,I=A.pseudoElement;if(I!=null&&I.startsWith("::view-transition")){b.push(N),N=A.getKeyframes();for(var _=I=void 0,C=!0,D=0;D<N.length;D++){var M=N[D],G=M.width;if(I===void 0)I=G;else if(I!==G){C=!1;break}if(G=M.height,_===void 0)_=G;else if(_!==G){C=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}C&&I!==void 0&&_!==void 0&&(A.setKeyframes(N),C=getComputedStyle(A.target,A.pseudoElement),C.width!==I||C.height!==_)&&(C=N[0],C.width=I,C.height=_,C=N[N.length-1],C.width=I,C.height=_,A.setKeyframes(N))}}u()},function(g){y.__reactViewTransition===w&&(y.__reactViewTransition=null);try{if(typeof g=="object"&&g!==null)switch(g.name){case"InvalidStateError":(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null)}g!==null&&m(g)}finally{a(),r(),u()}}),w.finished.finally(function(){for(var g=0;g<b.length;g++)b[g].cancel();y.__reactViewTransition===w&&(y.__reactViewTransition=null),f()}),w}catch{return a(),r(),u(),null}}function gr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}gr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:$e({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};gr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var l=t[r].effect;l!==null&&l.target===e&&l.pseudoElement===n&&a.push(t[r])}return a};gr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function W1(e){return{name:e,group:new gr("group",e),imagePair:new gr("image-pair",e),old:new gr("old",e),new:new gr("new",e)}}function lt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}lt.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(eg(l,e,n,t)===-1){var u=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){u.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=u.removeEventListener.bind(u,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Rl(t),l.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:r}),Pn(this._fragmentFiber.child,!1,g3,e,f,a)}this._eventListeners=l}};function g3(e,n,t,a){return dn(e).addEventListener(n,t,a),!1}lt.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=eg(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var l=r.cleanup;r=Rl(r.optionsOrUseCapture),Pn(this._fragmentFiber.child,!1,b3,e,t,r),a.splice(n,1),l!==null&&l()}};function b3(e,n,t,a){return dn(e).removeEventListener(n,t,a),!1}function Rl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function xv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function eg(e,n,t,a){if(e.length===0)return-1;a=xv(a);for(var r=0;r<e.length;r++){var l=e[r];if(l.type===n&&l.listener===t&&xv(l.optionsOrUseCapture)===a)return r}return-1}lt.prototype.dispatchEvent=function(e){var n=Br(this._fragmentFiber);if(n===null)return!0;n=dn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var l=t[r];a.addEventListener(l.type,l.attachedListener,Rl(l.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)l=t[r],a.removeEventListener(l.type,l.attachedListener,Rl(l.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};lt.prototype.focus=function(e){Pn(this._fragmentFiber.child,!0,ng,e,void 0,void 0)};function ng(e,n){return e.tag===6?!1:(e=dn(e),A3(e,n))}lt.prototype.focusLast=function(e){var n=[];Pn(this._fragmentFiber.child,!0,Kh,n,void 0,void 0);for(var t=n.length-1;0<=t&&!ng(n[t],e);t--);};function Kh(e,n){return n.push(e),!1}lt.prototype.blur=function(){var e=Br(this._fragmentFiber);e!==null&&(e=dn(e),e=Fi(e).activeElement,e!==null&&Pn(this._fragmentFiber.child,!1,x3,e,void 0,void 0))};function x3(e,n){return e.tag===6?!1:(e=dn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}lt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Pn(this._fragmentFiber.child,!1,S3,e,void 0,void 0)};function S3(e,n){return e.tag===6||(e=dn(e),n.observe(e)),!1}lt.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),Pn(this._fragmentFiber.child,!1,w3,e,void 0,void 0);for(var t=n=0;t<Ct.length;t++){var a=Ct[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Ct[n++]=a}Ct.length=n}};function w3(e,n){return e.tag===6||(e=dn(e),n.unobserve(e)),!1}var Ct=[],hf=!1;function E3(e,n,t){Ct.push({fragmentInstance:e,observer:n,instance:t}),hf||(hf=!0,j3(function(){hf=!1;var a=Ct;Ct=[];for(var r=0;r<a.length;r++){var l=a[r];l.observer.unobserve(l.instance)}}))}lt.prototype.getClientRects=function(){var e=[];return Pn(this._fragmentFiber.child,!1,T3,e,void 0,void 0),e};function T3(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=dn(e),n.push.apply(n,e.getClientRects());return!1}lt.prototype.getRootNode=function(e){var n=Br(this._fragmentFiber);return n===null?this:dn(n).getRootNode(e)};lt.prototype.compareDocumentPosition=function(e){var n=Br(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Pn(this._fragmentFiber.child,!1,Kh,t,void 0,void 0);var a=dn(n);if(t.length===0){if(t=a,em(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Tp(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=dn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=dn(t[0]),r=dn(t[t.length-1]);var l=em(this._fragmentFiber)?n.parentElement:a;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=l.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(e),f=r.compareDocumentPosition(e),m=u&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&l&&u&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||l&&r===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!l&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||z3(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function z3(e,n,t,a,r){var l=yr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===n||l.alternate===n)){t=!0;break e}l=l.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=r.ownerDocument,r===l||r===l.documentElement||r===l.body;e:{for(l=n,n=Br(n);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==n&&l.alternate!==n)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!l)&&!(n=l===t)&&(n=Ef(t,l,nm),n===null?n=!1:(Pn(n,!0,Wb,l,t),l=al,al=null,n=l!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!l)&&!(n=l===a)&&(n=Ef(a,l,nm),n===null?n=!1:(Pn(n,!0,ex,l,a),l=al,wf=al=null,n=l!==null)),n):!1}function Sv(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}lt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(k(566));var n=[];Pn(this._fragmentFiber.child,!1,Kh,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Tp(this._fragmentFiber);if(a=t?a[1]||a[0]||Br(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=dn(a),Sv(e,t);return}if(a=dn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=dn(r),Sv(r,t)):dn(r).scrollIntoView(e),a+=t?-1:1}};function C3(e,n){return e=dn(e),tg(e,n),!1}function tg(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function ag(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Rl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(l){for(var u=0,f=0;f<Ct.length;f++){var m=Ct[f];(m.fragmentInstance!==n||m.observer!==l||m.instance!==e)&&(Ct[u++]=m)}Ct.length=u,l.observe(e)}),tg(e,n))}function _3(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Rl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(l){typeof l.rootMargin=="string"?E3(n,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function _d(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":_d(t),Oo(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function O3(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[os])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var l=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=gt(e.nextSibling),e===null)break}return null}function N3(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=gt(e.nextSibling),e===null))return null;return e}function rg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=gt(e.nextSibling),e===null))return null;return e}function Od(e){return e.data==="$?"||e.data==="$~"}function Ph(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function D3(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function gt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Nd=null;function wv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return gt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Ev(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function A3(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function j3(e){yv(function(){yv(function(n){return e(n)})})}function lg(e,n,t){switch(n=Fi(t),e){case"html":if(e=n.documentElement,!e)throw Error(k(452));return e;case"head":if(e=n.head,!e)throw Error(k(453));return e;case"body":if(e=n.body,!e)throw Error(k(454));return e;default:throw Error(k(451))}}function ig(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Ke(e,n,a,null,s3,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Lt&&(e.onclick=null),Oo(e)}function mf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Oo(e)}var bt=new Map,Tv=new Set;function Ji(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var da=Le.d;Le.d={f:R3,r:M3,D:B3,C:U3,L:H3,m:q3,X:Y3,S:L3,M:k3};function R3(){var e=da.f(),n=Ko();return e||n}function M3(e){var n=Kl(e);n!==null&&n.tag===5&&n.type==="form"?Vy(n):da.r(e)}var $l=typeof document>"u"?null:document;function sg(e,n,t){var a=$l;if(a&&typeof n=="string"&&n){var r=vt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Tv.has(r)||(Tv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),zn(n,"link",e),yn(n),a.head.appendChild(n)))}}function B3(e){da.D(e),sg("dns-prefetch",e,null)}function U3(e,n){da.C(e,n),sg("preconnect",e,n)}function H3(e,n,t){da.L(e,n,t);var a=$l;if(a&&e&&n){var r='link[rel="preload"][as="'+vt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+vt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+vt(t.imageSizes)+'"]')):r+='[href="'+vt(e)+'"]';var l=r;switch(n){case"style":l=Ml(e);break;case"script":l=Ql(e)}if(!(bt.has(l)||(e=$e({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),bt.set(l,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(vs(l))||n==="script"&&a.querySelector(ps(l))))){var u=a.createElement("link");zn(u,"link",e),n==="style"&&(u[$u]=!0,u.onload=u.onerror=function(){Hp(u)}),yn(u),a.head.appendChild(u)}}}function q3(e,n){da.m(e,n);var t=$l;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+vt(a)+'"][href="'+vt(e)+'"]',l=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Ql(e)}if(!bt.has(l)&&(e=$e({rel:"modulepreload",href:e},n),bt.set(l,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ps(l)))return}a=t.createElement("link"),zn(a,"link",e),yn(a),t.head.appendChild(a)}}}function L3(e,n,t){da.S(e,n,t);var a=$l;if(a&&e){var r=vl(a).hoistableStyles,l=Ml(e);n=n||"default";var u=r.get(l);if(!u){var f={loading:0,preload:null};if(u=a.querySelector(vs(l)))f.loading=5;else{e=$e({rel:"stylesheet",href:e,"data-precedence":n},t),(t=bt.get(l))&&Gh(e,t);var m=u=a.createElement("link");yn(m),zn(m,"link",e),m._p=new Promise(function(y,w){m.onload=y,m.onerror=w}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Ru(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:f},r.set(l,u)}}}function Y3(e,n){da.X(e,n);var t=$l;if(t&&e){var a=vl(t).hoistableScripts,r=Ql(e),l=a.get(r);l||(l=t.querySelector(ps(r)),l||(e=$e({src:e,async:!0},n),(n=bt.get(r))&&Vh(e,n),l=t.createElement("script"),yn(l),zn(l,"link",e),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(r,l))}}function k3(e,n){da.M(e,n);var t=$l;if(t&&e){var a=vl(t).hoistableScripts,r=Ql(e),l=a.get(r);l||(l=t.querySelector(ps(r)),l||(e=$e({src:e,async:!0,type:"module"},n),(n=bt.get(r))&&Vh(e,n),l=t.createElement("script"),yn(l),zn(l,"link",e),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(r,l))}}function zv(e,n,t,a){var r=(r=Ma.current)?Ji(r):null;if(!r)throw Error(k(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ml(t.href),n=vl(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ml(t.href);var l=vl(r).hoistableStyles,u=l.get(e);if(u||(r=r.ownerDocument||r,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,u),(l=r.querySelector(vs(e)))?l._p||(u.instance=l,u.state.loading=5):(l=bt.get(e),l||(l={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},bt.set(e,l)),K3(r,e,l,u.state))),n&&a===null)throw Error(k(528,""));return u}if(n&&a!==null)throw Error(k(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Ql(t),n=vl(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(k(444,e))}}function Ml(e){return'href="'+vt(e)+'"'}function vs(e){return'link[rel="stylesheet"]['+e+"]"}function ug(e){return $e({},e,{"data-precedence":e.precedence,precedence:null})}function K3(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[$u]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[$u]=!0,n.onload=n.onerror=Hp.bind(null,n),zn(n,"link",t),yn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Ql(e){return'[src="'+vt(e)+'"]'}function ps(e){return"script[async]"+e}function Cv(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+vt(t.href)+'"]');if(a)return n.instance=a,yn(a),a;var r=$e({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),yn(a),zn(a,"style",r),Ru(a,t.precedence,e),n.instance=a;case"stylesheet":r=Ml(t.href);var l=e.querySelector(vs(r));if(l)return n.state.loading|=4,n.instance=l,yn(l),l;a=ug(t),(r=bt.get(r))&&Gh(a,r),l=(e.ownerDocument||e).createElement("link"),yn(l);var u=l;return u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),zn(l,"link",a),n.state.loading|=4,Ru(l,t.precedence,e),n.instance=l;case"script":return l=Ql(t.src),(r=e.querySelector(ps(l)))?(n.instance=r,yn(r),r):(a=t,(r=bt.get(l))&&(a=$e({},t),Vh(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),yn(r),zn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(k(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Ru(a,t.precedence,e));return n.instance}function Ru(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,l=r,u=0;u<a.length;u++){var f=a[u];if(f.dataset.precedence===n)l=f;else if(l!==r)break}l?l.parentNode.insertBefore(e,l.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Gh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Vh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Mu=null;function _v(e,n,t){if(Mu===null){var a=new Map,r=Mu=new Map;r.set(t,a)}else r=Mu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var l=t[r];if(!(l[os]||l[Sn]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var u=l.getAttribute(n)||"";u=e+u;var f=a.get(u);f?f.push(l):a.set(u,[l])}}return a}function Dd(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function P3(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Ov(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function og(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function cg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=cg(n),e.suspenseyImages.push(n)),e=$3.bind(e),n.decode().then(e,e))}function G3(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Ml(a.href),l=n.querySelector(vs(r));if(l){n=l._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Wi.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=l,yn(l);return}l=n.ownerDocument||n,a=ug(a),(r=bt.get(r))&&Gh(a,r),l=l.createElement("link"),yn(l);var u=l;u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),zn(l,"link",a),t.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=Wi.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Bu=0;function V3(e,n){return e.stylesheets&&e.count===0&&Uu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Uu(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+n);0<e.imgBytes&&Bu===0&&(Bu=62500*o3());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Uu(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Bu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function fg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Uu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Wi(){this.count--,fg(this)}function $3(){this.imgCount--,fg(this)}var po=null;function Uu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,po=new Map,n.forEach(Q3,e),po=null,Wi.call(e))}function Q3(e,n){if(!(n.state.loading&4)){var t=po.get(e);if(t)var a=t.get(null);else{t=new Map,po.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<r.length;l++){var u=r[l];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}r=n.instance,u=r.getAttribute("data-precedence"),l=t.get(u)||a,l===a&&t.set(null,r),t.set(u,r),this.count++,a=Wi.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),l?l.parentNode.insertBefore(r,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Bl={$$typeof:qt,Provider:null,Consumer:null,_currentValue:xr,_currentValue2:xr,_threadCount:0};function I3(e,n,t,a,r,l,u,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=qc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=qc(0),this.hiddenUpdates=qc(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=l,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function dg(e,n,t,a,r,l,u,f,m,y,w,b){return e=new I3(e,n,t,u,m,y,w,b,f),n=1,l===!0&&(n|=24),l=kn(3,null,null,n),e.current=l,l.stateNode=e,n=fh(),n.refCount++,e.pooledCache=n,n.refCount++,l.memoizedState={element:a,isDehydrated:t,cache:n},mh(l),e}function hg(e){return e?(e=fl,e):fl}function mg(e,n,t,a,r,l){r=hg(r),a.context===null?a.context=r:a.pendingContext=r,a=Ua(n),a.payload={element:t},l=l===void 0?null:l,l!==null&&(a.callback=l),t=Ha(e,a,n),t!==null&&(Kn(t,e,n),_i(t,e,n))}function Dv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function $h(e,n){Dv(e,n),(e=e.alternate)&&Dv(e,n)}function vg(e){if(e.tag===13||e.tag===31){var n=qr(e,67108864);n!==null&&Kn(n,e,67108864),$h(e,67108864)}}function Av(e){if(e.tag===13||e.tag===31){var n=at();n=Wd(n);var t=qr(e,n);t!==null&&Kn(t,e,n),$h(e,n)}}var Ul=!0;function Z3(e,n,t,a){var r=be.T;be.T=null;var l=Le.p;try{Le.p=2,Qh(e,n,t,a)}finally{Le.p=l,be.T=r}}function X3(e,n,t,a){var r=be.T;be.T=null;var l=Le.p;try{Le.p=8,Qh(e,n,t,a)}finally{Le.p=l,be.T=r}}function Qh(e,n,t,a){if(Ul){var r=Ad(a);if(r===null)ff(e,n,a,yo,t),jv(e,a);else if(J3(r,e,n,t,a))a.stopPropagation();else if(jv(e,a),n&4&&-1<F3.indexOf(e)){for(;r!==null;){var l=Kl(r);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var u=hr(l.pendingLanes);if(u!==0){var f=l;for(f.pendingLanes|=2,f.entangledLanes|=2;u;){var m=1<<31-tt(u);f.entanglements[1]|=m,u&=~m}Qt(l),!(qe&6)&&(co=et()+500,ms(0))}}break;case 31:case 13:f=qr(l,2),f!==null&&Kn(f,l,2),Ko(),$h(l,2)}if(l=Ad(a),l===null&&ff(e,n,a,yo,t),l===r)break;r=l}r!==null&&a.stopPropagation()}else ff(e,n,a,null,t)}}function Ad(e){return e=th(e),Ih(e)}var yo=null;function Ih(e){if(yo=null,e=yr(e),e!==null){var n=ls(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Sp(n),e!==null)return e;e=null}else if(t===31){if(e=wp(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return yo=e,null}function pg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ox()){case Op:return 2;case Np:return 8;case Vu:case cx:return 32;case Dp:return 268435456;default:return 32}default:return 32}}var jd=!1,ka=null,Ka=null,Pa=null,es=new Map,ns=new Map,_a=[],F3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jv(e,n){switch(e){case"focusin":case"focusout":ka=null;break;case"dragenter":case"dragleave":Ka=null;break;case"mouseover":case"mouseout":Pa=null;break;case"pointerover":case"pointerout":es.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ns.delete(n.pointerId)}}function fi(e,n,t,a,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:l,targetContainers:[r]},n!==null&&(n=Kl(n),n!==null&&vg(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function J3(e,n,t,a,r){switch(n){case"focusin":return ka=fi(ka,e,n,t,a,r),!0;case"dragenter":return Ka=fi(Ka,e,n,t,a,r),!0;case"mouseover":return Pa=fi(Pa,e,n,t,a,r),!0;case"pointerover":var l=r.pointerId;return es.set(l,fi(es.get(l)||null,e,n,t,a,r)),!0;case"gotpointercapture":return l=r.pointerId,ns.set(l,fi(ns.get(l)||null,e,n,t,a,r)),!0}return!1}function yg(e){var n=yr(e.target);if(n!==null){var t=ls(n);if(t!==null){if(n=t.tag,n===13){if(n=Sp(t),n!==null){e.blockedOn=n,lm(e.priority,function(){Av(t)});return}}else if(n===31){if(n=wp(t),n!==null){e.blockedOn=n,lm(e.priority,function(){Av(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Hu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Ad(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Bf=a,t.target.dispatchEvent(a),Bf=null}else return n=Kl(t),n!==null&&vg(n),e.blockedOn=t,!1;n.shift()}return!0}function Rv(e,n,t){Hu(e)&&t.delete(n)}function W3(){jd=!1,ka!==null&&Hu(ka)&&(ka=null),Ka!==null&&Hu(Ka)&&(Ka=null),Pa!==null&&Hu(Pa)&&(Pa=null),es.forEach(Rv),ns.forEach(Rv)}function cu(e,n){e.blockedOn===n&&(e.blockedOn=null,jd||(jd=!0,hn.unstable_scheduleCallback(hn.unstable_NormalPriority,W3)))}var fu=null;function Mv(e){fu!==e&&(fu=e,hn.unstable_scheduleCallback(hn.unstable_NormalPriority,function(){fu===e&&(fu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(Ih(a||t)===null)continue;break}var l=Kl(t);l!==null&&(e.splice(n,3),n-=3,Ff(l,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Hl(e){function n(m){return cu(m,e)}ka!==null&&cu(ka,e),Ka!==null&&cu(Ka,e),Pa!==null&&cu(Pa,e),es.forEach(n),ns.forEach(n);for(var t=0;t<_a.length;t++){var a=_a[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<_a.length&&(t=_a[0],t.blockedOn===null);)yg(t),t.blockedOn===null&&_a.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],l=t[a+1],u=r[Gn]||null;if(typeof l=="function")u||Mv(t);else if(u){var f=null;if(l&&l.hasAttribute("formAction")){if(r=l,u=l[Gn]||null)f=u.formAction;else if(Ih(r)!==null)continue}else f=u.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),Mv(t)}}}function gg(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(u){return r=u})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function Zh(e){this._internalRoot=e}Vo.prototype.render=Zh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(k(409));var t=n.current,a=at();mg(t,a,e,n,null,null)};Vo.prototype.unmount=Zh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;mg(e.current,2,null,e,null,null),Ko(),n[kl]=null}};function Vo(e){this._internalRoot=e}Vo.prototype.unstable_scheduleHydration=function(e){if(e){var n=Up();e={blockedOn:null,target:e,priority:n};for(var t=0;t<_a.length&&n!==0&&n<_a[t].priority;t++);_a.splice(t,0,e),t===0&&yg(e)}};var Bv=bp.version;if(Bv!=="19.3.1")throw Error(k(527,Bv,"19.3.1"));Le.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(k(188)):(e=Object.keys(e).join(","),Error(k(268,e)));return e=Jb(n),e=e!==null?Ep(e):null,e=e===null?null:e.stateNode,e};var ew={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:be,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var du=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!du.isDisabled&&du.supportsFiber)try{is=du.inject(ew),nt=du}catch{}}zo.createRoot=function(e,n){if(!xp(e))throw Error(k(299));var t=!1,a="",r=Wy,l=e1,u=n1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=dg(e,1,!1,null,null,t,a,null,r,l,u,gg),e[kl]=n.current,Yh(e),new Zh(n)};zo.hydrateRoot=function(e,n,t){if(!xp(e))throw Error(k(299));var a=!1,r="",l=Wy,u=e1,f=n1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=dg(e,1,!0,n,t??null,a,r,m,l,u,f,gg),n.context=hg(null),t=n.current,a=at(),a=Wd(a),r=Ua(a),r.callback=null,Ha(t,r,a),t=a,n.current.lanes=t,us(n,t),Qt(n),e[kl]=n.current,Yh(e),new Vo(n)};zo.version="19.3.1";function bg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bg)}catch(e){console.error(e)}}bg(),hp.exports=zo;var nw=hp.exports;const tw={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},aw="--accent",rw=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function lw(e){return typeof e=="string"&&rw.test(e.trim())}function iw(e,n){var a;const t="documentElement"in n?n.documentElement:n;lw(e.accentColor)&&t.style.setProperty(aw,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ee=(e,n)=>({zh:e,en:n}),sw=[1,2,3],uw=["mainProduct","service","thirdParty"],ow=[2,3,4,5],cw=[1,2,3,4,5],fw=[1,2,3,4,5],dw=["q1","q2","q3","q4","y2","y3","y4","y5"],Uv={mainProduct:ee("主產品","Main product"),service:ee("服務","Service"),thirdParty:ee("第三方產品","Third-party product")},hw=[-.5,.5],mw=[0,.6],ts=[0,1],vw=[0,1e6],xg=[0,1e6],Hv=[0,1e8],pw=[0,1e5],yw=1,gw=10,bw=[1,50],xw=0,Sw=.5,ww=.1,Sg={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},wg={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},Ew=["E","F","G","H"],Tw=["I","J","K","L","M"],zw=["H","I","J","K","L"],Cw=["H","I","J","K","L","M","N","O"],hu={q1:ee("第 1 年 Q1","Y1 Q1"),q2:ee("第 1 年 Q2","Y1 Q2"),q3:ee("第 1 年 Q3","Y1 Q3"),q4:ee("第 1 年 Q4","Y1 Q4"),y2:ee("第 2 年","Year 2"),y3:ee("第 3 年","Year 3"),y4:ee("第 4 年","Year 4"),y5:ee("第 5 年","Year 5")},_w={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function Ow(e){const n=_w[e.id];return n===void 0?e:{...e,anchor:n}}const zr=()=>({id:"range01",level:"error",message:ee("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),Nw=()=>({id:"priceChangeRange",level:"error",message:ee("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),Dw=()=>({id:"termInteger",level:"error",message:ee("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),Aw=e=>({id:"renewalVsPrice",level:"warning",message:ee("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${Sw} && plan[${JSON.stringify(e)}] > ${ww}`}),jw=e=>({id:"marginJump",level:"warning",message:ee("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Ui={source:"待補來源",asOf:"unverified"},Rw=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Ui},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Ui},{segment:"消費硬體回購",range:[.15,.4],...Ui}],Mw=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Ui}]},Bw=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Ui}],ql=e=>ee(`收入流 ${e}`,`Stream ${e}`),Uw=(e,n)=>ee(`收入流 ${e}：${Uv[n].zh}`,`Stream ${e}: ${Uv[n].en}`);function Hw(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ee(`${ql(e).zh}名稱`,`${ql(e).en} name`),question:ee("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ee("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Sg[e].name}`,repeat:"stream"}}function qw(e,n,t){const a=`product.stream.${e}.element.${n}`,r=Uw(e,n),l={id:`${a}.price`,session:1,unit:"currency",label:ee(`${r.zh}單價`,`${r.en} price`),question:ee("一份合約賣多少錢？","What does one contract sell for?"),why:ee("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:vw,leverage:"high",source:`T1!D${t}`,repeat:"element"},u=ow.map((b,g)=>({id:`${a}.priceChange.${b}`,session:1,unit:"percent",label:ee(`${r.zh} 第 ${b} 年調價`,`${r.en} price change, year ${b}`),question:ee(`第 ${b} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${b}, up or down?`),why:ee("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:hw,...b===2?{benchmarks:Bw()}:{},sanityRules:[Nw()],leverage:"low",source:`T1!${Ew[g]}${t}`,repeat:"year"})),f=cw.map((b,g)=>{const S=`${a}.grossMargin.${b}`,N=b>1?`${a}.grossMargin.${b-1}`:void 0;return{id:S,session:1,unit:"percent",label:ee(`${r.zh} 第 ${b} 年毛利率`,`${r.en} gross margin, year ${b}`),question:ee(`第 ${b} 年，每賣 100 元能留下幾元毛利？`,`In year ${b}, of every 100 you sell, how much is gross profit?`),why:ee("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:ts,...b===1?{benchmarks:Mw(n)}:{},sanityRules:N===void 0?[zr()]:[zr(),jw(N)],leverage:"high",source:`T1!${Tw[g]}${t}`,repeat:"year"}}),m=(b,g,S,N,A,I)=>({id:`${a}.${b}`,session:1,unit:"percent",label:ee(`${r.zh} ${S}`,`${r.en} ${N}`),question:A,why:I,affects:["revenue","grossProfit"],default:0,validRange:ts,sanityRules:[zr()],leverage:"medium",source:`T1!${g}${t}`,repeat:"element"}),y={id:`${a}.contractTerm`,session:1,unit:"months",label:ee(`${r.zh} 合約期`,`${r.en} contract term`),question:ee("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ee("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:yw,validRange:[1,60],sanityRules:[Dw()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function w(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",ee("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ee("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",ee("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ee("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",ee("門市賣你的產品，抽多少比例？","What share does a store take?"),ee("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[l,...u,...f,y,...w()]}function Lw(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ee(`${ql(e).zh} 回購率`,`${ql(e).en} renewal rate`),question:ee("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ee("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:xw,validRange:ts,benchmarks:Rw(),sanityRules:[zr(),Aw(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function Yw(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ee(`${ql(e).zh} 流失率`,`${ql(e).en} churn rate`),question:ee("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ee("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:mw,sanityRules:[zr()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function kw(e){const n=Sg[e];return[Hw(e),...uw.flatMap(t=>qw(e,t,n.elements[t])),Lw(e,n.elements.mainProduct),Yw(e)]}function Kw(){const e={id:"product.capex.method",session:1,unit:"enum",label:ee("資本支出算法","Capex method"),question:ee("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:ee("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ee("資本支出最低金額","Capex floor"),question:ee("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:ee("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Hv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ee("資本支出佔營收比例","Capex share of revenue"),question:ee("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ee("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:ts,sanityRules:[zr()],leverage:"low",source:"T1!F36"},a=fw.map((r,l)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ee(`第 ${r} 年資本支出（自己填）`,`Capex you enter, year ${r}`),question:ee(`第 ${r} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${r}?`),why:ee("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Hv,leverage:"low",source:`T1!${zw[l]}37`,repeat:"year"}));return[e,n,t,...a]}function Pw(e,n,t){const a=wg[e],r=`product.${e}.role.${n}`,l=ee(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),u={id:`${r}.name`,session:1,unit:"text",label:ee(`${l.zh}名稱`,`${l.en} name`),question:ee("這個職位叫什麼名字？","What is this role called?"),why:ee("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ee(`${l.zh}月薪`,`${l.en} monthly salary`),question:ee("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ee("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:xg,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ee(`${l.zh}薪資佔營收比例`,`${l.en} salary share of revenue`),question:ee("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ee("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:ts,sanityRules:[zr()],leverage:"low",source:`T1!F${t}`,repeat:"role"},y={id:`${r}.manualFlag`,session:1,unit:"enum",label:ee(`${l.zh}人數自己填`,`${l.en} manual headcount`),question:ee("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ee("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},w=dw.map((b,g)=>({id:`${r}.headcount.${b}`,session:1,unit:"count",label:ee(`${l.zh}人數（${hu[b].zh}）`,`${l.en} headcount (${hu[b].en})`),question:ee(`${hu[b].zh}這一期的起始人數是多少？`,`How many people do you start ${hu[b].en} with?`),why:ee("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:pw,leverage:"low",source:`T1!${Cw[g]}${t}`,repeat:"period"}));return[u,f,m,y,...w]}function qv(e){const n=wg[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ee(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ee("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ee("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:xg,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ee(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ee("一個主管最多帶多少人？","How many people can one manager lead?"),why:ee("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:gw,validRange:bw,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,l)=>Pw(e,l+1,n.roleFirstRow+l)).flat();return[...t,...a]}const Gw=[...sw.flatMap(kw),...Kw(),...qv("dev"),...qv("support")].map(Ow),Xh=["q1","q2","q3","q4","y2","y3","y4","y5"],Vw={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},Eg={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},Fh={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},Jh={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},$w={1:0,2:25,3:50},Bt={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},Qw={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function Iw(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,l=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${l} === value`}}const Zw={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},Wh=[0,1e4],Xw=[0,1e3],Tg=[0,1e6],Fw=[0,1e5],Lv=[0,1e8],Jw=[1,100],Ww=[0,1],eE=10,nE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],tE=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:nE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],aE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function rE(){const e=[];for(const n of[1,2,3])for(const t of tE)for(const a of Xh){const r=t.id==="direct.local.unitsPerHC",l=[Bt];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&l.push(Qw),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&l.push(Iw(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${Fh[a]}）`,en:`${t.labelEn} (${Jh[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?Wh:Xw,benchmarks:t.benchmarks,sanityRules:l,leverage:t.leverage,source:`T2!${Vw[a]}${t.row+$w[n]}`,repeat:aE})}return e}const lE=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],zg="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function iE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:zg}}function sE(){const e=[];for(const n of lE){const t=iE();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Tg,sanityRules:[Bt],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:eE,validRange:Jw,sanityRules:[Bt],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of Xh)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${Fh[a]}）`,en:`${n.roleEn} headcount (${Jh[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:Wh,sanityRules:[Bt],source:`T2!${Eg[a]}${n.row}`,repeat:zg})}return e}const uE=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],oE={1:"K",2:"L",3:"M",4:"N",5:"O"};function cE(){const e=[];for(const n of uE){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Tg,sanityRules:[Bt],source:`T2!D${n.row}`});for(const t of Xh)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${Fh[t]}）`,en:`${n.roleEn} headcount (${Jh[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:Wh,sanityRules:[Bt],source:`T2!${Eg[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Lv,sanityRules:[Bt],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Ww,sanityRules:[Bt,Zw],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Lv,sanityRules:[Bt],source:`T2!${oE[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:Fw,sanityRules:[Bt],source:"T2!D117"}),e}const fE=[...rE(),...sE(),...cE()],Ll=[0,1],Mr=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),dE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",hE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:dE}),mE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Ll,sanityRules:[Mr()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Ll,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Mr(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],vE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],pE=vE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Ll,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Mr(),hE()],leverage:"high",source:`T3!${e.cell}`})),Cg=[1,2,3,4,5],_g=["D","E","F","G","H"],yE=Cg.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Ll,sanityRules:[Mr()],leverage:"low",source:`T3!${_g[n]}18`,repeat:"y=1..5"})),gE=Cg.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Ll,sanityRules:[Mr(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${_g[n]}19`,repeat:"y=1..5"})),bE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Ll,sanityRules:[Mr()],leverage:"high",source:"T3!D13"},...pE,...yE,...gE],e0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],xE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],$o=[];e0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;$o.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});e0.forEach(({row:e},n)=>{const t=n+1;$o.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});e0.forEach(({row:e},n)=>{const t=n+1;xE.forEach(a=>{$o.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const SE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Mr()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],wE=[...mE,...bE,...$o,...SE],ys=[...Gw,...fE,...wE];function EE(e){return ys.filter(n=>n.session===e)}var Og={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(Q0,function(){var t=function(i,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,d){o.__proto__=d}||function(o,d){for(var h in d)Object.prototype.hasOwnProperty.call(d,h)&&(o[h]=d[h])},t(i,s)};function a(i,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(i,s);function o(){this.constructor=i}i.prototype=s===null?Object.create(s):(o.prototype=s.prototype,new o)}var r=function(){return r=Object.assign||function(s){for(var o,d=1,h=arguments.length;d<h;d++){o=arguments[d];for(var v in o)Object.prototype.hasOwnProperty.call(o,v)&&(s[v]=o[v])}return s},r.apply(this,arguments)};function l(i,s,o){for(var d=0,h=s.length,v;d<h;d++)(v||!(d in s))&&(v||(v=Array.prototype.slice.call(s,0,d)),v[d]=s[d]);return i.concat(v||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var u=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Q0,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!u.Promise&&(u.Promise=Promise);function y(i,s){return typeof s!="object"||f(s).forEach(function(o){i[o]=s[o]}),i}var w=Object.getPrototypeOf,b={}.hasOwnProperty;function g(i,s){return b.call(i,s)}function S(i,s){typeof s=="function"&&(s=s(w(i))),(typeof Reflect>"u"?f:Reflect.ownKeys)(s).forEach(function(o){A(i,o,s[o])})}var N=Object.defineProperty;function A(i,s,o,d){N(i,s,y(o&&g(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},d))}function I(i){return{from:function(s){return i.prototype=Object.create(s.prototype),A(i.prototype,"constructor",i),{extend:S.bind(null,i.prototype)}}}}var _=Object.getOwnPropertyDescriptor;function C(i,s){var o=_(i,s),d;return o||(d=w(i))&&C(d,s)}var D=[].slice;function M(i,s,o){return D.call(i,s,o)}function G(i,s){return s(i)}function ne(i){if(!i)throw new Error("Assertion Failed")}function J(i){u.setImmediate?setImmediate(i):setTimeout(i,0)}function F(i,s){return i.reduce(function(o,d,h){var v=s(d,h);return v&&(o[v[0]]=v[1]),o},{})}function V(i,s){if(typeof s=="string"&&g(i,s))return i[s];if(!s)return i;if(typeof s!="string"){for(var o=[],d=0,h=s.length;d<h;++d){var v=V(i,s[d]);o.push(v)}return o}var p=s.indexOf(".");if(p!==-1){var T=i[s.substr(0,p)];return T==null?void 0:V(T,s.substr(p+1))}}function Z(i,s,o){if(!(!i||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(i)))if(typeof s!="string"&&"length"in s){ne(typeof o!="string"&&"length"in o);for(var d=0,h=s.length;d<h;++d)Z(i,s[d],o[d])}else{var v=s.indexOf(".");if(v!==-1){var p=s.substr(0,v),T=s.substr(v+1);if(T==="")o===void 0?m(i)&&!isNaN(parseInt(p))?i.splice(p,1):delete i[p]:i[p]=o;else{var z=i[p];if(!z||!g(i,p)){if(o===void 0)return;z=i[p]={}}Z(z,T,o)}}else o===void 0?m(i)&&!isNaN(parseInt(s))?i.splice(s,1):delete i[s]:i[s]=o}}function oe(i,s){typeof s=="string"?Z(i,s,void 0):"length"in s&&[].map.call(s,function(o){Z(i,o,void 0)})}function Ee(i){var s={};for(var o in i)g(i,o)&&(s[o]=i[o]);return s}var De=[].concat;function Vn(i){return De.apply([],i)}var se="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Vn([8,16,32,64].map(function(i){return["Int","Uint","Float"].map(function(s){return s+i+"Array"})}))).filter(function(i){return u[i]}),W=new Set(se.map(function(i){return u[i]}));function ye(i){var s={};for(var o in i)if(g(i,o)){var d=i[o];s[o]=!d||typeof d!="object"||W.has(d.constructor)?d:ye(d)}return s}var me=null;function Me(i){me=new WeakMap;var s=Be(i);return me=null,s}function Be(i){if(!i||typeof i!="object")return i;var s=me.get(i);if(s)return s;if(m(i)){s=[],me.set(i,s);for(var o=0,d=i.length;o<d;++o)s.push(Be(i[o]))}else if(W.has(i.constructor))s=i;else{var h=w(i);s=h===Object.prototype?{}:Object.create(h),me.set(i,s);for(var v in i)g(i,v)&&(s[v]=Be(i[v]))}return s}var Nt={}.toString;function it(i){return Nt.call(i).slice(8,-1)}var ie=typeof Symbol<"u"?Symbol.iterator:"@@iterator",we=typeof ie=="symbol"?function(i){var s;return i!=null&&(s=i[ie])&&s.apply(i)}:function(){return null};function Ce(i,s){var o=i.indexOf(s);return o>=0&&i.splice(o,1),o>=0}var st={};function $n(i){var s,o,d,h;if(arguments.length===1){if(m(i))return i.slice();if(this===st&&typeof i=="string")return[i];if(h=we(i)){for(o=[];d=h.next(),!d.done;)o.push(d.value);return o}if(i==null)return[i];if(s=i.length,typeof s=="number"){for(o=new Array(s);s--;)o[s]=i[s];return o}return[i]}for(s=arguments.length,o=new Array(s);s--;)o[s]=arguments[s];return o}var ut=typeof Symbol<"u"?function(i){return i[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},Ja=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Wa=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Yr=Ja.concat(Wa),Io={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function Qn(i,s){this.name=i,this.message=s}I(Qn).from(Error).extend({toString:function(){return this.name+": "+this.message}});function bs(i,s){return i+". Errors: "+Object.keys(s).map(function(o){return s[o].toString()}).filter(function(o,d,h){return h.indexOf(o)===d}).join(`
`)}function kr(i,s,o,d){this.failures=s,this.failedKeys=d,this.successCount=o,this.message=bs(i,s)}I(kr).from(Qn);function de(i,s){this.name="BulkError",this.failures=Object.keys(s).map(function(o){return s[o]}),this.failuresByPos=s,this.message=bs(i,this.failures)}I(de).from(Qn);var Te=Yr.reduce(function(i,s){return i[s]=s+"Error",i},{}),_n=Qn,ue=Yr.reduce(function(i,s){var o=s+"Error";function d(h,v){this.name=o,h?typeof h=="string"?(this.message="".concat(h).concat(v?`
 `+v:""),this.inner=v||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=Io[s]||o,this.inner=null)}return I(d).from(_n),i[s]=d,i},{});ue.Syntax=SyntaxError,ue.Type=TypeError,ue.Range=RangeError;var Kr=Wa.reduce(function(i,s){return i[s+"Error"]=ue[s],i},{});function xs(i,s){if(!i||i instanceof Qn||i instanceof TypeError||i instanceof SyntaxError||!i.name||!Kr[i.name])return i;var o=new Kr[i.name](s||i.message,i);return"stack"in i&&A(o,"stack",{get:function(){return this.inner.stack}}),o}var xt=Yr.reduce(function(i,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(i[s+"Error"]=ue[s]),i},{});xt.ModifyError=kr,xt.DexieError=Qn,xt.BulkError=de;function Ue(){}function It(i){return i}function e2(i,s){return i==null||i===It?s:function(o){return s(i(o))}}function er(i,s){return function(){i.apply(this,arguments),s.apply(this,arguments)}}function n2(i,s){return i===Ue?s:function(){var o=i.apply(this,arguments);o!==void 0&&(arguments[0]=o);var d=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var v=s.apply(this,arguments);return d&&(this.onsuccess=this.onsuccess?er(d,this.onsuccess):d),h&&(this.onerror=this.onerror?er(h,this.onerror):h),v!==void 0?v:o}}function t2(i,s){return i===Ue?s:function(){i.apply(this,arguments);var o=this.onsuccess,d=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?er(o,this.onsuccess):o),d&&(this.onerror=this.onerror?er(d,this.onerror):d)}}function a2(i,s){return i===Ue?s:function(){var o=i.apply(this,arguments),d=arguments[0];y(d,o);var h=this.onsuccess,v=this.onerror;this.onsuccess=null,this.onerror=null;var p=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?er(h,this.onsuccess):h),v&&(this.onerror=this.onerror?er(v,this.onerror):v),o===void 0?p===void 0?void 0:p:y(o,p)}}function r2(i,s){return i===Ue?s:function(){return s.apply(this,arguments)===!1?!1:i.apply(this,arguments)}}function Zo(i,s){return i===Ue?s:function(){var o=i.apply(this,arguments);if(o&&typeof o.then=="function"){for(var d=this,h=arguments.length,v=new Array(h);h--;)v[h]=arguments[h];return o.then(function(){return s.apply(d,v)})}return s.apply(this,arguments)}}var Dt=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function u0(i,s){Dt=i}var Il={},o0=100,Xo=typeof Promise>"u"?[]:function(){var i=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[i,w(i),i];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,w(s),i]}(),c0=Xo[0],f0=Xo[1],l2=Xo[2],i2=f0&&f0.then,nr=c0&&c0.constructor,Fo=!!l2;function s2(){queueMicrotask(o2)}var Zl=function(i,s){Xl.push([i,s]),Ss&&(s2(),Ss=!1)},Jo=!0,Ss=!0,tr=[],ws=[],Wo=It,Zt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Ue,pgp:!1,env:{},finalize:Ue},he=Zt,Xl=[],ar=0,Es=[];function le(i){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=he;if(typeof i!="function"){if(i!==Il)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&nc(this,this._value);return}this._state=null,this._value=null,++s.ref,h0(this,i)}var ec={get:function(){var i=he,s=_s;function o(d,h){var v=this,p=!i.global&&(i!==he||s!==_s),T=p&&!ma(),z=new le(function(O,j){tc(v,new d0(p0(d,i,p,T),p0(h,i,p,T),O,j,i))});return this._consoleTask&&(z._consoleTask=this._consoleTask),z}return o.prototype=Il,o},set:function(i){A(this,"then",i&&i.prototype===Il?ec:{get:function(){return i},set:ec.set})}};S(le.prototype,{then:ec,_then:function(i,s){tc(this,new d0(null,null,i,s,he))},catch:function(i){if(arguments.length===1)return this.then(null,i);var s=arguments[0],o=arguments[1];return typeof s=="function"?this.then(null,function(d){return d instanceof s?o(d):Ts(d)}):this.then(null,function(d){return d&&d.name===s?o(d):Ts(d)})},finally:function(i){return this.then(function(s){return le.resolve(i()).then(function(){return s})},function(s){return le.resolve(i()).then(function(){return Ts(s)})})},timeout:function(i,s){var o=this;return i<1/0?new le(function(d,h){var v=setTimeout(function(){return h(new ue.Timeout(s))},i);o.then(d,h).finally(clearTimeout.bind(null,v))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&A(le.prototype,Symbol.toStringTag,"Dexie.Promise"),Zt.env=v0();function d0(i,s,o,d,h){this.onFulfilled=typeof i=="function"?i:null,this.onRejected=typeof s=="function"?s:null,this.resolve=o,this.reject=d,this.psd=h}S(le,{all:function(){var i=$n.apply(null,arguments).map(Os);return new le(function(s,o){i.length===0&&s([]);var d=i.length;i.forEach(function(h,v){return le.resolve(h).then(function(p){i[v]=p,--d||s(i)},o)})})},resolve:function(i){if(i instanceof le)return i;if(i&&typeof i.then=="function")return new le(function(o,d){i.then(o,d)});var s=new le(Il,!0,i);return s},reject:Ts,race:function(){var i=$n.apply(null,arguments).map(Os);return new le(function(s,o){i.map(function(d){return le.resolve(d).then(s,o)})})},PSD:{get:function(){return he},set:function(i){return he=i}},totalEchoes:{get:function(){return _s}},newPSD:ha,usePSD:rr,scheduler:{get:function(){return Zl},set:function(i){Zl=i}},rejectionMapper:{get:function(){return Wo},set:function(i){Wo=i}},follow:function(i,s){return new le(function(o,d){return ha(function(h,v){var p=he;p.unhandleds=[],p.onunhandled=v,p.finalize=er(function(){var T=this;c2(function(){T.unhandleds.length===0?h():v(T.unhandleds[0])})},p.finalize),i()},s,o,d)})}}),nr&&(nr.allSettled&&A(le,"allSettled",function(){var i=$n.apply(null,arguments).map(Os);return new le(function(s){i.length===0&&s([]);var o=i.length,d=new Array(o);i.forEach(function(h,v){return le.resolve(h).then(function(p){return d[v]={status:"fulfilled",value:p}},function(p){return d[v]={status:"rejected",reason:p}}).then(function(){return--o||s(d)})})})}),nr.any&&typeof AggregateError<"u"&&A(le,"any",function(){var i=$n.apply(null,arguments).map(Os);return new le(function(s,o){i.length===0&&o(new AggregateError([]));var d=i.length,h=new Array(d);i.forEach(function(v,p){return le.resolve(v).then(function(T){return s(T)},function(T){h[p]=T,--d||o(new AggregateError(h))})})})}),nr.withResolvers&&(le.withResolvers=nr.withResolvers));function h0(i,s){try{s(function(o){if(i._state===null){if(o===i)throw new TypeError("A promise cannot be resolved with itself.");var d=i._lib&&Pr();o&&typeof o.then=="function"?h0(i,function(h,v){o instanceof le?o._then(h,v):o.then(h,v)}):(i._state=!0,i._value=o,m0(i)),d&&Gr()}},nc.bind(null,i))}catch(o){nc(i,o)}}function nc(i,s){if(ws.push(s),i._state===null){var o=i._lib&&Pr();s=Wo(s),i._state=!1,i._value=s,f2(i),m0(i),o&&Gr()}}function m0(i){var s=i._listeners;i._listeners=[];for(var o=0,d=s.length;o<d;++o)tc(i,s[o]);var h=i._PSD;--h.ref||h.finalize(),ar===0&&(++ar,Zl(function(){--ar===0&&ac()},[]))}function tc(i,s){if(i._state===null){i._listeners.push(s);return}var o=i._state?s.onFulfilled:s.onRejected;if(o===null)return(i._state?s.resolve:s.reject)(i._value);++s.psd.ref,++ar,Zl(u2,[o,i,s])}function u2(i,s,o){try{var d,h=s._value;!s._state&&ws.length&&(ws=[]),d=Dt&&s._consoleTask?s._consoleTask.run(function(){return i(h)}):i(h),!s._state&&ws.indexOf(h)===-1&&d2(s),o.resolve(d)}catch(v){o.reject(v)}finally{--ar===0&&ac(),--o.psd.ref||o.psd.finalize()}}function o2(){rr(Zt,function(){Pr()&&Gr()})}function Pr(){var i=Jo;return Jo=!1,Ss=!1,i}function Gr(){var i,s,o;do for(;Xl.length>0;)for(i=Xl,Xl=[],o=i.length,s=0;s<o;++s){var d=i[s];d[0].apply(null,d[1])}while(Xl.length>0);Jo=!0,Ss=!0}function ac(){var i=tr;tr=[],i.forEach(function(d){d._PSD.onunhandled.call(null,d._value,d)});for(var s=Es.slice(0),o=s.length;o;)s[--o]()}function c2(i){function s(){i(),Es.splice(Es.indexOf(s),1)}Es.push(s),++ar,Zl(function(){--ar===0&&ac()},[])}function f2(i){tr.some(function(s){return s._value===i._value})||tr.push(i)}function d2(i){for(var s=tr.length;s;)if(tr[--s]._value===i._value){tr.splice(s,1);return}}function Ts(i){return new le(Il,!1,i)}function Je(i,s){var o=he;return function(){var d=Pr(),h=he;try{return va(o,!0),i.apply(this,arguments)}catch(v){s&&s(v)}finally{va(h,!1),d&&Gr()}}}var mn={awaits:0,echoes:0,id:0},h2=0,zs=[],Cs=0,_s=0,m2=0;function ha(i,s,o,d){var h=he,v=Object.create(h);v.parent=h,v.ref=0,v.global=!1,v.id=++m2,Zt.env,v.env=Fo?{Promise:le,PromiseProp:{value:le,configurable:!0,writable:!0},all:le.all,race:le.race,allSettled:le.allSettled,any:le.any,resolve:le.resolve,reject:le.reject}:{},s&&y(v,s),++h.ref,v.finalize=function(){--this.parent.ref||this.parent.finalize()};var p=rr(v,i,o,d);return v.ref===0&&v.finalize(),p}function Vr(){return mn.id||(mn.id=++h2),++mn.awaits,mn.echoes+=o0,mn.id}function ma(){return mn.awaits?(--mn.awaits===0&&(mn.id=0),mn.echoes=mn.awaits*o0,!0):!1}(""+i2).indexOf("[native code]")===-1&&(Vr=ma=Ue);function Os(i){return mn.echoes&&i&&i.constructor===nr?(Vr(),i.then(function(s){return ma(),s},function(s){return ma(),rn(s)})):i}function v2(i){++_s,(!mn.echoes||--mn.echoes===0)&&(mn.echoes=mn.awaits=mn.id=0),zs.push(he),va(i,!0)}function p2(){var i=zs[zs.length-1];zs.pop(),va(i,!1)}function va(i,s){var o=he;if((s?mn.echoes&&(!Cs++||i!==he):Cs&&(!--Cs||i!==he))&&queueMicrotask(s?v2.bind(null,i):p2),i!==he&&(he=i,o===Zt&&(Zt.env=v0()),Fo)){var d=Zt.env.Promise,h=i.env;(o.global||i.global)&&(Object.defineProperty(u,"Promise",h.PromiseProp),d.all=h.all,d.race=h.race,d.resolve=h.resolve,d.reject=h.reject,h.allSettled&&(d.allSettled=h.allSettled),h.any&&(d.any=h.any))}}function v0(){var i=u.Promise;return Fo?{Promise:i,PromiseProp:Object.getOwnPropertyDescriptor(u,"Promise"),all:i.all,race:i.race,allSettled:i.allSettled,any:i.any,resolve:i.resolve,reject:i.reject}:{}}function rr(i,s,o,d,h){var v=he;try{return va(i,!0),s(o,d,h)}finally{va(v,!1)}}function p0(i,s,o,d){return typeof i!="function"?i:function(){var h=he;o&&Vr(),va(s,!0);try{return i.apply(this,arguments)}finally{va(h,!1),d&&queueMicrotask(ma)}}}function rc(i){Promise===nr&&mn.echoes===0?Cs===0?i():enqueueNativeMicroTask(i):setTimeout(i,0)}var rn=le.reject;function lc(i,s,o,d){if(!i.idbdb||!i._state.openComplete&&!he.letThrough&&!i._vip){if(i._state.openComplete)return rn(new ue.DatabaseClosed(i._state.dbOpenError));if(!i._state.isBeingOpened){if(!i._state.autoOpen)return rn(new ue.DatabaseClosed);i.open().catch(Ue)}return i._state.dbReadyPromise.then(function(){return lc(i,s,o,d)})}else{var h=i._createTransaction(s,o,i._dbSchema);try{h.create(),i._state.PR1398_maxLoop=3}catch(v){return v.name===Te.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return lc(i,s,o,d)})):rn(v)}return h._promise(s,function(v,p){return ha(function(){return he.trans=h,d(v,p,h)})}).then(function(v){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?v:h._completion.then(function(){return v})})}}var y0="4.4.7",lr="￿",ic=-1/0,Xt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",g0="String expected.",b0=1e3,Ns="__dbnames",sc="readonly",uc="readwrite";function ir(i,s){return i?s?function(){return i.apply(this,arguments)&&s.apply(this,arguments)}:i:s}var x0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Ds(i){return typeof i=="string"&&!/\./.test(i)?function(s){return s[i]===void 0&&i in s&&(s=Me(s),delete s[i]),s}:function(s){return s}}function S0(){throw ue.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Re(i,s){try{var o=w0(i),d=w0(s);if(o!==d)return o==="Array"?1:d==="Array"?-1:o==="binary"?1:d==="binary"?-1:o==="string"?1:d==="string"?-1:o==="Date"?1:d!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return i>s?1:i<s?-1:0;case"binary":return g2(E0(i),E0(s));case"Array":return y2(i,s)}}catch{}return NaN}function y2(i,s){for(var o=i.length,d=s.length,h=o<d?o:d,v=0;v<h;++v){var p=Re(i[v],s[v]);if(p!==0)return p}return o===d?0:o<d?-1:1}function g2(i,s){for(var o=i.length,d=s.length,h=o<d?o:d,v=0;v<h;++v)if(i[v]!==s[v])return i[v]<s[v]?-1:1;return o===d?0:o<d?-1:1}function w0(i){var s=typeof i;if(s!=="object")return s;if(ArrayBuffer.isView(i))return"binary";var o=it(i);return o==="ArrayBuffer"?"binary":o}function E0(i){return i instanceof Uint8Array?i:ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength):new Uint8Array(i)}function As(i,s,o){var d=i.schema.yProps;return d?(s&&o.numFailures>0&&(s=s.filter(function(h,v){return!o.failures[v]})),Promise.all(d.map(function(h){var v=h.updatesTable;return s?i.db.table(v).where("k").anyOf(s).delete():i.db.table(v).clear()})).then(function(){return o})):o}var Fl=function(){function i(s){this["@@propmod"]=s}return i.prototype.execute=function(s){var o,d=this["@@propmod"];if(d.add!==void 0){var h=d.add;if(m(h))return l(l([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(d.remove!==void 0){var v=d.remove;if(m(v))return m(s)?s.filter(function(T){return!v.includes(T)}).sort():[];if(typeof v=="number")return Number(s)-v;if(typeof v=="bigint")try{return BigInt(s)-v}catch{return BigInt(0)-v}throw new TypeError("Invalid subtrahend ".concat(v))}var p=(o=d.replacePrefix)===null||o===void 0?void 0:o[0];return p&&typeof s=="string"&&s.startsWith(p)?d.replacePrefix[1]+s.substring(p.length):s},i}();function T0(i,s){for(var o=f(s),d=o.length,h=!1,v=0;v<d;++v){var p=o[v],T=s[p],z=V(i,p);T instanceof Fl?(Z(i,p,T.execute(z)),h=!0):z!==T&&(Z(i,p,T),h=!0)}return h}var z0=function(){function i(){}return i.prototype._trans=function(s,o,d){var h=this._tx||he.trans,v=this.name,p=Dt&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function T(j,U,H){if(!H.schema[v])throw new ue.NotFound("Table "+v+" not part of transaction");return o(H.idbtrans,H)}var z=Pr();try{var O=h&&h.db._novip===this.db._novip?h===he.trans?h._promise(s,T,d):ha(function(){return h._promise(s,T,d)},{trans:h,transless:he.transless||he}):lc(this.db,s,[this.name],T);return p&&(O._consoleTask=p,O=O.catch(function(j){return console.trace(j),rn(j)})),O}finally{z&&Gr()}},i.prototype.get=function(s,o){var d=this;return s&&s.constructor===Object?this.where(s).first(o):s==null?rn(new ue.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return d.core.get({trans:h,key:s}).then(function(v){return d.hook.reading.fire(v)})}).then(o)},i.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var o=f(s);if(o.length===1)return this.where(o[0]).equals(s[o[0]]);var d=this.schema.indexes.concat(this.schema.primKey).filter(function(j){if(j.compound&&o.every(function(H){return j.keyPath.indexOf(H)>=0})){for(var U=0;U<o.length;++U)if(o.indexOf(j.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(j,U){return j.keyPath.length-U.keyPath.length})[0];if(d&&this.db._maxKey!==lr){var h=d.keyPath.slice(0,o.length);return this.where(h).equals(h.map(function(j){return s[j]}))}!d&&Dt&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var v=this.schema.idxByName;function p(j,U){return Re(j,U)===0}var T=o.reduce(function(j,U){var H=j[0],P=j[1],R=v[U],B=s[U];return[H||R,H||!R?ir(P,R&&R.multi?function(L){var q=V(L,U);return m(q)&&q.some(function(Q){return p(B,Q)})}:function(L){return p(B,V(L,U))}):P]},[null,null]),z=T[0],O=T[1];return z?this.where(z.name).equals(s[z.keyPath]).filter(O):d?this.filter(O):this.where(o).equals("")},i.prototype.filter=function(s){return this.toCollection().and(s)},i.prototype.count=function(s){return this.toCollection().count(s)},i.prototype.offset=function(s){return this.toCollection().offset(s)},i.prototype.limit=function(s){return this.toCollection().limit(s)},i.prototype.each=function(s){return this.toCollection().each(s)},i.prototype.toArray=function(s){return this.toCollection().toArray(s)},i.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},i.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},i.prototype.reverse=function(){return this.toCollection().reverse()},i.prototype.mapToClass=function(s){var o=this,d=o.db,h=o.name;this.schema.mappedClass=s,s.prototype instanceof S0&&(s=function(z){a(O,z);function O(){return z!==null&&z.apply(this,arguments)||this}return Object.defineProperty(O.prototype,"db",{get:function(){return d},enumerable:!1,configurable:!0}),O.prototype.table=function(){return h},O}(s));for(var v=new Set,p=s.prototype;p;p=w(p))Object.getOwnPropertyNames(p).forEach(function(z){return v.add(z)});var T=function(z){if(!z)return z;var O=Object.create(s.prototype);for(var j in z)if(!v.has(j))try{O[j]=z[j]}catch{}return O};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=T,this.hook("reading",T),s},i.prototype.defineClass=function(){function s(o){y(this,o)}return this.mapToClass(s)},i.prototype.add=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,p=h.keyPath,T=s;return p&&v&&(T=Ds(p)(s)),this._trans("readwrite",function(z){return d.core.mutate({trans:z,type:"add",keys:o!=null?[o]:null,values:[T]})}).then(function(z){return z.numFailures?le.reject(z.failures[0]):z.lastResult}).then(function(z){if(p)try{Z(s,p,z)}catch{}return z})},i.prototype.upsert=function(s,o){var d=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(v){return d.core.get({trans:v,key:s}).then(function(p){var T=p??{};return T0(T,o),h&&Z(T,h,s),d.core.mutate({trans:v,type:"put",values:[T],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[o]}}).then(function(z){return z.numFailures?le.reject(z.failures[0]):!!p})})})},i.prototype.update=function(s,o){if(typeof s=="object"&&!m(s)){var d=V(s,this.schema.primKey.keyPath);return d===void 0?rn(new ue.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(d).modify(o)}else return this.where(":id").equals(s).modify(o)},i.prototype.put=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,p=h.keyPath,T=s;return p&&v&&(T=Ds(p)(s)),this._trans("readwrite",function(z){return d.core.mutate({trans:z,type:"put",values:[T],keys:o!=null?[o]:null})}).then(function(z){return z.numFailures?le.reject(z.failures[0]):z.lastResult}).then(function(z){if(p)try{Z(s,p,z)}catch{}return z})},i.prototype.delete=function(s){var o=this;return this._trans("readwrite",function(d){return o.core.mutate({trans:d,type:"delete",keys:[s]}).then(function(h){return As(o,[s],h)}).then(function(h){return h.numFailures?le.reject(h.failures[0]):void 0})})},i.prototype.clear=function(){var s=this;return this._trans("readwrite",function(o){return s.core.mutate({trans:o,type:"deleteRange",range:x0}).then(function(d){return As(s,null,d)})}).then(function(o){return o.numFailures?le.reject(o.failures[0]):void 0})},i.prototype.bulkGet=function(s){var o=this;return this._trans("readonly",function(d){return o.core.getMany({keys:s,trans:d}).then(function(h){return h.map(function(v){return o.hook.reading.fire(v)})})})},i.prototype.bulkAdd=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var p=d?d.allKeys:void 0;return this._trans("readwrite",function(T){var z=h.schema.primKey,O=z.auto,j=z.keyPath;if(j&&v)throw new ue.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new ue.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,H=j&&O?s.map(Ds(j)):s;return h.core.mutate({trans:T,type:"add",keys:v,values:H,wantResults:p}).then(function(P){var R=P.numFailures,B=P.results,L=P.lastResult,q=P.failures,Q=p?B:L;if(R===0)return Q;throw new de("".concat(h.name,".bulkAdd(): ").concat(R," of ").concat(U," operations failed"),q)})})},i.prototype.bulkPut=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var p=d?d.allKeys:void 0;return this._trans("readwrite",function(T){var z=h.schema.primKey,O=z.auto,j=z.keyPath;if(j&&v)throw new ue.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new ue.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,H=j&&O?s.map(Ds(j)):s;return h.core.mutate({trans:T,type:"put",keys:v,values:H,wantResults:p}).then(function(P){var R=P.numFailures,B=P.results,L=P.lastResult,q=P.failures,Q=p?B:L;if(R===0)return Q;throw new de("".concat(h.name,".bulkPut(): ").concat(R," of ").concat(U," operations failed"),q)})})},i.prototype.bulkUpdate=function(s){var o=this,d=s.map(function(p){return p.key}),h=s.map(function(p){return p.changes}),v=[];return this._trans("readwrite",function(p){var T=o.core;return T.getMany({trans:p,keys:d,cache:"clone"}).then(function(z){var O=T.schema.primaryKey,j=O.outbound,U=O.extractKey,H=[],P=[];s.forEach(function(B,L){var q=B.key,Q=B.changes,$=z[L];if($){for(var Y=0,K=Object.keys(Q);Y<K.length;Y++){var re=K[Y];Z($,re,Q[re])}if(!j&&Re(U($),q)!==0)throw new ue.Constraint("Cannot update primary key in bulkUpdate()");v.push(L),H.push(q),P.push($)}});var R=H.length;return T.mutate({trans:p,type:"put",keys:H,values:P,updates:{keys:d,changeSpecs:h}}).then(function(B){var L=B.numFailures,q=B.failures;if(L===0)return R;for(var Q=0,$=Object.keys(q);Q<$.length;Q++){var Y=$[Q],K=v[Number(Y)];if(K!=null){var re=q[Y];delete q[Y],q[K]=re}}throw new de("".concat(o.name,".bulkUpdate(): ").concat(L," of ").concat(R," operations failed"),q)})})})},i.prototype.bulkDelete=function(s){var o=this,d=s.length;return this._trans("readwrite",function(h){return o.core.mutate({trans:h,type:"delete",keys:s}).then(function(v){return As(o,s,v)})}).then(function(h){var v=h.numFailures,p=h.lastResult,T=h.failures;if(v===0)return p;throw new de("".concat(o.name,".bulkDelete(): ").concat(v," of ").concat(d," operations failed"),T)})},i}();function Jl(i){var s={},o=function(T,z){if(z){for(var O=arguments.length,j=new Array(O-1);--O;)j[O-1]=arguments[O];return s[T].subscribe.apply(null,j),i}else if(typeof T=="string")return s[T]};o.addEventType=v;for(var d=1,h=arguments.length;d<h;++d)v(arguments[d]);return o;function v(T,z,O){if(typeof T=="object")return p(T);z||(z=r2),O||(O=Ue);var j={subscribers:[],fire:O,subscribe:function(U){j.subscribers.indexOf(U)===-1&&(j.subscribers.push(U),j.fire=z(j.fire,U))},unsubscribe:function(U){j.subscribers=j.subscribers.filter(function(H){return H!==U}),j.fire=j.subscribers.reduce(z,O)}};return s[T]=o[T]=j,j}function p(T){f(T).forEach(function(z){var O=T[z];if(m(O))v(z,T[z][0],T[z][1]);else if(O==="asap")var j=v(z,It,function(){for(var H=arguments.length,P=new Array(H);H--;)P[H]=arguments[H];j.subscribers.forEach(function(R){J(function(){R.apply(null,P)})})});else throw new ue.InvalidArgument("Invalid event config")})}}function Wl(i,s){return I(s).from({prototype:i}),s}function b2(i){return Wl(z0.prototype,function(o,d,h){this.db=i,this._tx=h,this.name=o,this.schema=d,this.hook=i._allTables[o]?i._allTables[o].hook:Jl(null,{creating:[n2,Ue],reading:[e2,It],updating:[a2,Ue],deleting:[t2,Ue]})})}function $r(i,s){return!(i.filter||i.algorithm||i.or)&&(s?i.justLimit:!i.replayFilter)}function oc(i,s){i.filter=ir(i.filter,s)}function cc(i,s,o){var d=i.replayFilter;i.replayFilter=d?function(){return ir(d(),s())}:s,i.justLimit=o&&!d}function x2(i,s){i.isMatch=ir(i.isMatch,s)}function js(i,s){if(i.isPrimKey)return s.primaryKey;var o=s.getIndexByKeyPath(i.index);if(!o)throw new ue.Schema("KeyPath "+i.index+" on object store "+s.name+" is not indexed");return o}function C0(i,s,o){var d=js(i,s.schema);return s.openCursor({trans:o,values:!i.keysOnly,reverse:i.dir==="prev",unique:!!i.unique,query:{index:d,range:i.range}})}function Rs(i,s,o,d){var h=i.replayFilter?ir(i.filter,i.replayFilter()):i.filter;if(i.or){var v={},p=function(T,z,O){if(!h||h(z,O,function(H){return z.stop(H)},function(H){return z.fail(H)})){var j=z.primaryKey,U=""+j;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(j)),g(v,U)||(v[U]=!0,s(T,z,O))}};return Promise.all([i.or._iterate(p,o),_0(C0(i,d,o),i.algorithm,p,!i.keysOnly&&i.valueMapper)])}else return _0(C0(i,d,o),ir(i.algorithm,h),s,!i.keysOnly&&i.valueMapper)}function _0(i,s,o,d){var h=d?function(p,T,z){return o(d(p),T,z)}:o,v=Je(h);return i.then(function(p){if(p)return p.start(function(){var T=function(){return p.continue()};(!s||s(p,function(z){return T=z},function(z){p.stop(z),T=Ue},function(z){p.fail(z),T=Ue}))&&v(p.value,p,function(z){return T=z}),T()})})}var S2=function(){function i(){}return i.prototype._read=function(s,o){var d=this._ctx;return d.error?d.table._trans(null,rn.bind(null,d.error)):d.table._trans("readonly",s).then(o)},i.prototype._write=function(s){var o=this._ctx;return o.error?o.table._trans(null,rn.bind(null,o.error)):o.table._trans("readwrite",s,"locked")},i.prototype._addAlgorithm=function(s){var o=this._ctx;o.algorithm=ir(o.algorithm,s)},i.prototype._iterate=function(s,o){return Rs(this._ctx,s,o,this._ctx.table.core)},i.prototype.clone=function(s){var o=Object.create(this.constructor.prototype),d=Object.create(this._ctx);return s&&y(d,s),o._ctx=d,o},i.prototype.raw=function(){return this._ctx.valueMapper=null,this},i.prototype.each=function(s){var o=this._ctx;return this._read(function(d){return Rs(o,s,d,o.table.core)})},i.prototype.count=function(s){var o=this;return this._read(function(d){var h=o._ctx,v=h.table.core;if($r(h,!0))return v.count({trans:d,query:{index:js(h,v.schema),range:h.range}}).then(function(T){return Math.min(T,h.limit)});var p=0;return Rs(h,function(){return++p,!1},d,v).then(function(){return p})}).then(s)},i.prototype.sortBy=function(s,o){var d=s.split(".").reverse(),h=d[0],v=d.length-1;function p(O,j){return j?p(O[d[j]],j-1):O[h]}var T=this._ctx.dir==="next"?1:-1;function z(O,j){var U=p(O,v),H=p(j,v);return Re(U,H)*T}return this.toArray(function(O){return O.slice().sort(z)}).then(o)},i.prototype.toArray=function(s){var o=this;return this._read(function(d){var h=o._ctx;if($r(h,!0)&&h.limit>0){var v=h.valueMapper,p=js(h,h.table.core.schema);return h.table.core.query({trans:d,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:p,range:h.range}}).then(function(z){var O=z.result;return v?O.map(v):O})}else{var T=[];return Rs(h,function(z){return T.push(z)},d,h.table.core).then(function(){return T})}},s)},i.prototype.offset=function(s){var o=this._ctx;return s<=0?this:(o.offset+=s,$r(o)?cc(o,function(){var d=s;return function(h,v){return d===0?!0:d===1?(--d,!1):(v(function(){h.advance(d),d=0}),!1)}}):cc(o,function(){var d=s;return function(){return--d<0}}),this)},i.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),cc(this._ctx,function(){var o=s;return function(d,h,v){return--o<=0&&h(v),o>=0}},!0),this},i.prototype.until=function(s,o){return oc(this._ctx,function(d,h,v){return s(d.value)?(h(v),o):!0}),this},i.prototype.first=function(s){return this.limit(1).toArray(function(o){return o[0]}).then(s)},i.prototype.last=function(s){return this.reverse().first(s)},i.prototype.filter=function(s){return oc(this._ctx,function(o){return s(o.value)}),x2(this._ctx,s),this},i.prototype.and=function(s){return this.filter(s)},i.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},i.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},i.prototype.desc=function(){return this.reverse()},i.prototype.eachKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.key,h)})},i.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},i.prototype.eachPrimaryKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.primaryKey,h)})},i.prototype.keys=function(s){var o=this._ctx;o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.key)}).then(function(){return d}).then(s)},i.prototype.primaryKeys=function(s){var o=this._ctx;if($r(o,!0)&&o.limit>0)return this._read(function(h){var v=js(o,o.table.core.schema);return o.table.core.query({trans:h,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:v,range:o.range}})}).then(function(h){var v=h.result;return v}).then(s);o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.primaryKey)}).then(function(){return d}).then(s)},i.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},i.prototype.firstKey=function(s){return this.limit(1).keys(function(o){return o[0]}).then(s)},i.prototype.lastKey=function(s){return this.reverse().firstKey(s)},i.prototype.distinct=function(){var s=this._ctx,o=s.index&&s.table.schema.idxByName[s.index];if(!o||!o.multi)return this;var d={};return oc(this._ctx,function(h){var v=h.primaryKey.toString(),p=g(d,v);return d[v]=!0,!p}),this},i.prototype.modify=function(s){var o=this,d=this._ctx;return this._write(function(h){var v;typeof s=="function"?v=s:v=function(q){return T0(q,s)};var p=d.table.core,T=p.schema.primaryKey,z=T.outbound,O=T.extractKey,j=200,U=o.db._options.modifyChunkSize;U&&(typeof U=="object"?j=U[p.name]||U["*"]||200:j=U);var H=[],P=0,R=[],B=function(q,Q){var $=Q.failures,Y=Q.numFailures;P+=q-Y;for(var K=0,re=f($);K<re.length;K++){var te=re[K];H.push($[te])}},L=s===O0;return o.clone().primaryKeys().then(function(q){var Q=$r(d)&&d.limit===1/0&&(typeof s!="function"||L)&&{index:d.index,range:d.range},$=function(Y){var K=Math.min(j,q.length-Y),re=q.slice(Y,Y+K);return(L?Promise.resolve([]):p.getMany({trans:h,keys:re,cache:"immutable"})).then(function(te){var ae=[],ce=[],Ae=z?[]:null,ve=L?re:[];if(!L)for(var fe=0;fe<K;++fe){var ge=te[fe],xe={value:Me(ge),primKey:q[Y+fe]};v.call(xe,xe.value,xe)!==!1&&(xe.value==null?ve.push(q[Y+fe]):!z&&Re(O(ge),O(xe.value))!==0?(ve.push(q[Y+fe]),ae.push(xe.value)):(ce.push(xe.value),z&&Ae.push(q[Y+fe])))}return Promise.resolve(ae.length>0&&p.mutate({trans:h,type:"add",values:ae}).then(function(Qe){for(var pe in Qe.failures)ve.splice(parseInt(pe),1);B(ae.length,Qe)})).then(function(){return(ce.length>0||Q&&typeof s=="object")&&p.mutate({trans:h,type:"put",keys:Ae,values:ce,criteria:Q,changeSpec:typeof s!="function"&&s,isAdditionalChunk:Y>0}).then(function(Qe){return B(ce.length,Qe)})}).then(function(){return(ve.length>0||Q&&L)&&p.mutate({trans:h,type:"delete",keys:ve,criteria:Q,isAdditionalChunk:Y>0}).then(function(Qe){return As(d.table,ve,Qe)}).then(function(Qe){return B(ve.length,Qe)})}).then(function(){return q.length>Y+K&&$(Y+j)})})};return $(0).then(function(){if(H.length>0)throw new kr("Error modifying one or more objects",H,P,R);return q.length})})})},i.prototype.delete=function(){var s=this._ctx,o=s.range;return $r(s)&&!s.table.schema.yProps&&(s.isPrimKey||o.type===3)?this._write(function(d){var h=s.table.core.schema.primaryKey,v=o;return s.table.core.count({trans:d,query:{index:h,range:v}}).then(function(p){return s.table.core.mutate({trans:d,type:"deleteRange",range:v}).then(function(T){var z=T.failures,O=T.numFailures;if(O)throw new kr("Could not delete some values",Object.keys(z).map(function(j){return z[j]}),p-O);return p-O})})}):this.modify(O0)},i}(),O0=function(i,s){return s.value=null};function w2(i){return Wl(S2.prototype,function(o,d){this.db=i;var h=x0,v=null;if(d)try{h=d()}catch(O){v=O}var p=o._ctx,T=p.table,z=T.hook.reading.fire;this._ctx={table:T,index:p.index,isPrimKey:!p.index||T.schema.primKey.keyPath&&p.index===T.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:v,or:p.or,valueMapper:z!==It?z:null}})}function E2(i,s){return i<s?-1:i===s?0:1}function T2(i,s){return i>s?-1:i===s?0:1}function In(i,s,o){var d=i instanceof D0?new i.Collection(i):i;return d._ctx.error=o?new o(s):new TypeError(s),d}function Qr(i){var s=new i.Collection(i,function(){return N0("")});return s._addAlgorithm(function(){return!1}),s}function z2(i){return i==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function C2(i){return i==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function _2(i,s,o,d,h,v){for(var p=Math.min(i.length,d.length),T=-1,z=0;z<p;++z){var O=s[z];if(O!==d[z])return h(i[z],o[z])<0?i.substr(0,z)+o[z]+o.substr(z+1):h(i[z],d[z])<0?i.substr(0,z)+d[z]+o.substr(z+1):T>=0?i.substr(0,T)+s[T]+o.substr(T+1):null;h(i[z],O)<0&&(T=z)}return p<d.length&&v==="next"?i+o.substr(i.length):p<i.length&&v==="prev"?i.substr(0,o.length):T<0?null:i.substr(0,T)+d[T]+o.substr(T+1)}function Ms(i,s,o,d){var h,v,p,T,z,O,j,U=o.length;if(!o.every(function(B){return typeof B=="string"}))return In(i,g0);function H(B){h=z2(B),v=C2(B),p=B==="next"?E2:T2;var L=o.map(function(q){return{lower:v(q),upper:h(q)}}).sort(function(q,Q){return p(q.lower,Q.lower)});T=L.map(function(q){return q.upper}),z=L.map(function(q){return q.lower}),O=B,j=B==="next"?"":d}H("next");var P=new i.Collection(i,function(){return pa(T[0],z[U-1]+d)});P._ondirectionchange=function(B){H(B)};var R=0;return P._addAlgorithm(function(B,L,q){var Q=B.key;if(typeof Q!="string")return!1;var $=v(Q);if(s($,z,R))return!0;for(var Y=null,K=R;K<U;++K){var re=_2(Q,$,T[K],z[K],p,O);re===null&&Y===null?R=K+1:(Y===null||p(Y,re)>0)&&(Y=re)}return L(Y!==null?function(){B.continue(Y+j)}:q),!1}),P}function pa(i,s,o,d){return{type:2,lower:i,upper:s,lowerOpen:o,upperOpen:d}}function N0(i){return{type:1,lower:i,upper:i}}var D0=function(){function i(){}return Object.defineProperty(i.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),i.prototype.between=function(s,o,d,h){d=d!==!1,h=h===!0;try{return this._cmp(s,o)>0||this._cmp(s,o)===0&&(d||h)&&!(d&&h)?Qr(this):new this.Collection(this,function(){return pa(s,o,!d,!h)})}catch{return In(this,Xt)}},i.prototype.equals=function(s){return s==null?In(this,Xt):new this.Collection(this,function(){return N0(s)})},i.prototype.above=function(s){return s==null?In(this,Xt):new this.Collection(this,function(){return pa(s,void 0,!0)})},i.prototype.aboveOrEqual=function(s){return s==null?In(this,Xt):new this.Collection(this,function(){return pa(s,void 0,!1)})},i.prototype.below=function(s){return s==null?In(this,Xt):new this.Collection(this,function(){return pa(void 0,s,!1,!0)})},i.prototype.belowOrEqual=function(s){return s==null?In(this,Xt):new this.Collection(this,function(){return pa(void 0,s)})},i.prototype.startsWith=function(s){return typeof s!="string"?In(this,g0):this.between(s,s+lr,!0,!0)},i.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):Ms(this,function(o,d){return o.indexOf(d[0])===0},[s],lr)},i.prototype.equalsIgnoreCase=function(s){return Ms(this,function(o,d){return o===d[0]},[s],"")},i.prototype.anyOfIgnoreCase=function(){var s=$n.apply(st,arguments);return s.length===0?Qr(this):Ms(this,function(o,d){return d.indexOf(o)!==-1},s,"")},i.prototype.startsWithAnyOfIgnoreCase=function(){var s=$n.apply(st,arguments);return s.length===0?Qr(this):Ms(this,function(o,d){return d.some(function(h){return o.indexOf(h)===0})},s,lr)},i.prototype.anyOf=function(){var s=this,o=$n.apply(st,arguments),d=this._cmp;try{o.sort(d)}catch{return In(this,Xt)}if(o.length===0)return Qr(this);var h=new this.Collection(this,function(){return pa(o[0],o[o.length-1])});h._ondirectionchange=function(p){d=p==="next"?s._ascending:s._descending,o.sort(d)};var v=0;return h._addAlgorithm(function(p,T,z){for(var O=p.key;d(O,o[v])>0;)if(++v,v===o.length)return T(z),!1;return d(O,o[v])===0?!0:(T(function(){p.continue(o[v])}),!1)}),h},i.prototype.notEqual=function(s){return this.inAnyRange([[ic,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},i.prototype.noneOf=function(){var s=$n.apply(st,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return In(this,Xt)}var o=s.reduce(function(d,h){return d?d.concat([[d[d.length-1][1],h]]):[[ic,h]]},null);return o.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},i.prototype.inAnyRange=function(s,o){var d=this,h=this._cmp,v=this._ascending,p=this._descending,T=this._min,z=this._max;if(s.length===0)return Qr(this);if(!s.every(function(K){return K[0]!==void 0&&K[1]!==void 0&&v(K[0],K[1])<=0}))return In(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",ue.InvalidArgument);var O=!o||o.includeLowers!==!1,j=o&&o.includeUppers===!0;function U(K,re){for(var te=0,ae=K.length;te<ae;++te){var ce=K[te];if(h(re[0],ce[1])<0&&h(re[1],ce[0])>0){ce[0]=T(ce[0],re[0]),ce[1]=z(ce[1],re[1]);break}}return te===ae&&K.push(re),K}var H=v;function P(K,re){return H(K[0],re[0])}var R;try{R=s.reduce(U,[]),R.sort(P)}catch{return In(this,Xt)}var B=0,L=j?function(K){return v(K,R[B][1])>0}:function(K){return v(K,R[B][1])>=0},q=O?function(K){return p(K,R[B][0])>0}:function(K){return p(K,R[B][0])>=0};function Q(K){return!L(K)&&!q(K)}var $=L,Y=new this.Collection(this,function(){return pa(R[0][0],R[R.length-1][1],!O,!j)});return Y._ondirectionchange=function(K){K==="next"?($=L,H=v):($=q,H=p),R.sort(P)},Y._addAlgorithm(function(K,re,te){for(var ae=K.key;$(ae);)if(++B,B===R.length)return re(te),!1;return Q(ae)?!0:(d._cmp(ae,R[B][1])===0||d._cmp(ae,R[B][0])===0||re(function(){H===v?K.continue(R[B][0]):K.continue(R[B][1])}),!1)}),Y},i.prototype.startsWithAnyOf=function(){var s=$n.apply(st,arguments);return s.every(function(o){return typeof o=="string"})?s.length===0?Qr(this):this.inAnyRange(s.map(function(o){return[o,o+lr]})):In(this,"startsWithAnyOf() only works with strings")},i}();function O2(i){return Wl(D0.prototype,function(o,d,h){if(this.db=i,this._ctx={table:o,index:d===":id"?null:d,or:h},this._cmp=this._ascending=Re,this._descending=function(v,p){return Re(p,v)},this._max=function(v,p){return Re(v,p)>0?v:p},this._min=function(v,p){return Re(v,p)<0?v:p},this._IDBKeyRange=i._deps.IDBKeyRange,!this._IDBKeyRange)throw new ue.MissingAPI})}function St(i){return Je(function(s){return ei(s),i(s.target.error),!1})}function ei(i){i.stopPropagation&&i.stopPropagation(),i.preventDefault&&i.preventDefault()}var Bs="storagemutated",fc="x-storagemutated-1",ya=Jl(null,Bs),N2=function(){function i(){}return i.prototype._lock=function(){return ne(!he.global),++this._reculock,this._reculock===1&&!he.global&&(he.lockOwnerFor=this),this},i.prototype._unlock=function(){if(ne(!he.global),--this._reculock===0)for(he.global||(he.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{rr(s[1],s[0])}catch{}}return this},i.prototype._locked=function(){return this._reculock&&he.lockOwnerFor!==this},i.prototype.create=function(s){var o=this;if(!this.mode)return this;var d=this.db.idbdb,h=this.db._state.dbOpenError;if(ne(!this.idbtrans),!s&&!d)switch(h&&h.name){case"DatabaseClosedError":throw new ue.DatabaseClosed(h);case"MissingAPIError":throw new ue.MissingAPI(h.message,h);default:throw new ue.OpenFailed(h)}if(!this.active)throw new ue.TransactionInactive;return ne(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):d.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=Je(function(v){ei(v),o._reject(s.error)}),s.onabort=Je(function(v){ei(v),o.active&&o._reject(new ue.Abort(s.error)),o.active=!1,o.on("abort").fire(v)}),s.oncomplete=Je(function(){o.active=!1,o._resolve(),"mutatedParts"in s&&ya.storagemutated.fire(s.mutatedParts)}),this},i.prototype._promise=function(s,o,d){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return rn(new ue.ReadOnly("Transaction is readonly"));if(!this.active)return rn(new ue.TransactionInactive);if(this._locked())return new le(function(p,T){h._blockedFuncs.push([function(){h._promise(s,o,d).then(p,T)},he])});if(d)return ha(function(){var p=new le(function(T,z){h._lock();var O=o(T,z,h);O&&O.then&&O.then(T,z)});return p.finally(function(){return h._unlock()}),p._lib=!0,p});var v=new le(function(p,T){var z=o(p,T,h);z&&z.then&&z.then(p,T)});return v._lib=!0,v},i.prototype._root=function(){return this.parent?this.parent._root():this},i.prototype.waitFor=function(s){var o=this._root(),d=le.resolve(s);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return d});else{o._waitingFor=d,o._waitingQueue=[];var h=o.idbtrans.objectStore(o.storeNames[0]);(function p(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(h.get(-1/0).onsuccess=p)})()}var v=o._waitingFor;return new le(function(p,T){d.then(function(z){return o._waitingQueue.push(Je(p.bind(null,z)))},function(z){return o._waitingQueue.push(Je(T.bind(null,z)))}).finally(function(){o._waitingFor===v&&(o._waitingFor=null)})})},i.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new ue.Abort))},i.prototype.table=function(s){var o=this._memoizedTables||(this._memoizedTables={});if(g(o,s))return o[s];var d=this.schema[s];if(!d)throw new ue.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,d,this);return h.core=this.db.core.table(s),o[s]=h,h},i}();function D2(i){return Wl(N2.prototype,function(o,d,h,v,p){var T=this;o!=="readonly"&&d.forEach(function(z){var O,j=(O=h[z])===null||O===void 0?void 0:O.yProps;j&&(d=d.concat(j.map(function(U){return U.updatesTable})))}),this.db=i,this.mode=o,this.storeNames=d,this.schema=h,this.chromeTransactionDurability=v,this.idbtrans=null,this.on=Jl(this,"complete","error","abort"),this.parent=p||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new le(function(z,O){T._resolve=z,T._reject=O}),this._completion.then(function(){T.active=!1,T.on.complete.fire()},function(z){var O=T.active;return T.active=!1,T.on.error.fire(z),T.parent?T.parent._reject(z):O&&T.idbtrans&&T.idbtrans.abort(),rn(z)})})}function dc(i,s,o,d,h,v,p,T){return{name:i,keyPath:s,unique:o,multi:d,auto:h,compound:v,src:(o&&!p?"&":"")+(d?"*":"")+(h?"++":"")+A0(s),type:T}}function A0(i){return typeof i=="string"?i:i?"["+[].join.call(i,"+")+"]":""}function hc(i,s,o){return{name:i,primKey:s,indexes:o,mappedClass:null,idxByName:F(o,function(d){return[d.name,d]})}}function A2(i){return i.length===1?i[0]:i}var ni=function(i){try{return i.only([[]]),ni=function(){return[[]]},[[]]}catch{return ni=function(){return lr},lr}};function mc(i){return i==null?function(){}:typeof i=="string"?j2(i):function(s){return V(s,i)}}function j2(i){var s=i.split(".");return s.length===1?function(o){return o[i]}:function(o){return V(o,i)}}function j0(i){return[].slice.call(i)}var R2=0;function ti(i){return i==null?":id":typeof i=="string"?i:"[".concat(i.join("+"),"]")}function M2(i,s,o){function d(H,P){var R=j0(H.objectStoreNames),B=R.length>0?P.objectStore(R[0]):{};return{schema:{name:H.name,tables:R.map(function(L){return P.objectStore(L)}).map(function(L){var q=L.keyPath,Q=L.autoIncrement,$=m(q),Y=q==null,K={},re={name:L.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:Y,compound:$,keyPath:q,autoIncrement:Q,unique:!0,extractKey:mc(q)},indexes:j0(L.indexNames).map(function(te){return L.index(te)}).map(function(te){var ae=te.name,ce=te.unique,Ae=te.multiEntry,ve=te.keyPath,fe=m(ve),ge={name:ae,compound:fe,keyPath:ve,unique:ce,multiEntry:Ae,extractKey:mc(ve)};return K[ti(ve)]=ge,ge}),getIndexByKeyPath:function(te){return K[ti(te)]}};return K[":id"]=re.primaryKey,q!=null&&(K[ti(q)]=re.primaryKey),re})},hasGetAll:R.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function h(H){if(H.type===3)return null;if(H.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var P=H.lower,R=H.upper,B=H.lowerOpen,L=H.upperOpen,q=P===void 0?R===void 0?null:s.upperBound(R,!!L):R===void 0?s.lowerBound(P,!!B):s.bound(P,R,!!B,!!L);return q}function v(H){var P=H.name;function R(q){var Q=q.trans,$=q.type,Y=q.keys,K=q.values,re=q.range;return new Promise(function(te,ae){te=Je(te);var ce=Q.objectStore(P),Ae=ce.keyPath==null,ve=$==="put"||$==="add";if(!ve&&$!=="delete"&&$!=="deleteRange")throw new Error("Invalid operation type: "+$);var fe=(Y||K||{length:1}).length;if(Y&&K&&Y.length!==K.length)throw new Error("Given keys array must have same length as given values array.");if(fe===0)return te({numFailures:0,failures:{},results:[],lastResult:void 0});var ge,xe=[],Qe=[],pe=0,cn=function(bn){++pe,ei(bn)};if($==="deleteRange"){if(re.type===4)return te({numFailures:pe,failures:Qe,results:[],lastResult:void 0});re.type===3?xe.push(ge=ce.clear()):xe.push(ge=ce.delete(h(re)))}else{var ot=ve?Ae?[K,Y]:[K,null]:[Y,null],jn=ot[0],or=ot[1];if(ve)for(var Nn=0;Nn<fe;++Nn)xe.push(ge=or&&or[Nn]!==void 0?ce[$](jn[Nn],or[Nn]):ce[$](jn[Nn])),ge.onerror=cn;else for(var Nn=0;Nn<fe;++Nn)xe.push(ge=ce[$](jn[Nn])),ge.onerror=cn}var ct=function(bn){var cr=bn.target.result;xe.forEach(function(wt,Qs){return wt.error!=null&&(Qe[Qs]=wt.error)}),te({numFailures:pe,failures:Qe,results:$==="delete"?Y:xe.map(function(wt){return wt.result}),lastResult:cr})};ge.onerror=function(bn){cn(bn),ct(bn)},ge.onsuccess=ct})}function B(q){var Q=q.trans,$=q.values,Y=q.query,K=q.reverse,re=q.unique;return new Promise(function(te,ae){te=Je(te);var ce=Y.index,Ae=Y.range,ve=Q.objectStore(P),fe=ce.isPrimaryKey?ve:ve.index(ce.name),ge=K?re?"prevunique":"prev":re?"nextunique":"next",xe=$||!("openKeyCursor"in fe)?fe.openCursor(h(Ae),ge):fe.openKeyCursor(h(Ae),ge);xe.onerror=St(ae),xe.onsuccess=Je(function(Qe){var pe=xe.result;if(!pe){te(null);return}pe.___id=++R2,pe.done=!1;var cn=pe.continue.bind(pe),ot=pe.continuePrimaryKey;ot&&(ot=ot.bind(pe));var jn=pe.advance.bind(pe),or=function(){throw new Error("Cursor not started")},Nn=function(){throw new Error("Cursor not stopped")};pe.trans=Q,pe.stop=pe.continue=pe.continuePrimaryKey=pe.advance=or,pe.fail=Je(ae),pe.next=function(){var ct=this,bn=1;return this.start(function(){return bn--?ct.continue():ct.stop()}).then(function(){return ct})},pe.start=function(ct){var bn=new Promise(function(wt,Qs){wt=Je(wt),xe.onerror=St(Qs),pe.fail=Qs,pe.stop=function(wb){pe.stop=pe.continue=pe.continuePrimaryKey=pe.advance=Nn,wt(wb)}}),cr=function(){if(xe.result)try{ct()}catch(wt){pe.fail(wt)}else pe.done=!0,pe.start=function(){throw new Error("Cursor behind last entry")},pe.stop()};return xe.onsuccess=Je(function(wt){xe.onsuccess=cr,cr()}),pe.continue=cn,pe.continuePrimaryKey=ot,pe.advance=jn,cr(),bn},te(pe)},ae)})}function L(q,Q){return function($){return new Promise(function(Y,K){var re;Y=Je(Y);var te=$.trans,ae=$.values,ce=$.limit,Ae=$.query,ve=(re=$.direction)!==null&&re!==void 0?re:"next",fe=ce===1/0?void 0:ce,ge=Ae.index,xe=Ae.range,Qe=te.objectStore(P),pe=ge.isPrimaryKey?Qe:Qe.index(ge.name),cn=h(xe);if(ce===0)return Y({result:[]});if(Q){var ot={query:cn,count:fe,direction:ve},jn=ae?pe.getAll(ot):pe.getAllKeys(ot);jn.onsuccess=function(bn){return Y({result:bn.target.result})},jn.onerror=St(K)}else if(q&&ve==="next"){var jn=ae?pe.getAll(cn,fe):pe.getAllKeys(cn,fe);jn.onsuccess=function(cr){return Y({result:cr.target.result})},jn.onerror=St(K)}else{var or=0,Nn=ae||!("openKeyCursor"in pe)?pe.openCursor(cn,ve):pe.openKeyCursor(cn,ve),ct=[];Nn.onsuccess=function(){var bn=Nn.result;if(!bn)return Y({result:ct});if(ct.push(ae?bn.value:bn.primaryKey),++or===ce)return Y({result:ct});bn.continue()},Nn.onerror=St(K)}})}}return{name:P,schema:H,mutate:R,getMany:function(q){var Q=q.trans,$=q.keys;return new Promise(function(Y,K){Y=Je(Y);for(var re=Q.objectStore(P),te=$.length,ae=new Array(te),ce=0,Ae=0,ve,fe=function(pe){var cn=pe.target;(ae[cn._pos]=cn.result)!=null,++Ae===ce&&Y(ae)},ge=St(K),xe=0;xe<te;++xe){var Qe=$[xe];Qe!=null&&(ve=re.get($[xe]),ve._pos=xe,ve.onsuccess=fe,ve.onerror=ge,++ce)}ce===0&&Y(ae)})},get:function(q){var Q=q.trans,$=q.key;return new Promise(function(Y,K){Y=Je(Y);var re=Q.objectStore(P),te=re.get($);te.onsuccess=function(ae){return Y(ae.target.result)},te.onerror=St(K)})},query:L(z,O),openCursor:B,count:function(q){var Q=q.query,$=q.trans,Y=Q.index,K=Q.range;return new Promise(function(re,te){var ae=$.objectStore(P),ce=Y.isPrimaryKey?ae:ae.index(Y.name),Ae=h(K),ve=Ae?ce.count(Ae):ce.count();ve.onsuccess=Je(function(fe){return re(fe.target.result)}),ve.onerror=St(te)})}}}var p=d(i,o),T=p.schema,z=p.hasGetAll,O=p.hasIdb3Features,j=T.tables.map(function(H){return v(H)}),U={};return j.forEach(function(H){return U[H.name]=H}),{stack:"dbcore",transaction:i.transaction.bind(i),table:function(H){var P=U[H];if(!P)throw new Error("Table '".concat(H,"' not found"));return U[H]},MIN_KEY:-1/0,MAX_KEY:ni(s),schema:T}}function B2(i,s){return s.reduce(function(o,d){var h=d.create;return r(r({},o),h(o))},i)}function U2(i,s,o,d){var h=o.IDBKeyRange;o.indexedDB;var v=B2(M2(s,h,d),i.dbcore);return{dbcore:v}}function Us(i,s){var o=s.db,d=U2(i._middlewares,o,i._deps,s);i.core=d.dbcore,i.tables.forEach(function(h){var v=h.name;i.core.schema.tables.some(function(p){return p.name===v})&&(h.core=i.core.table(v),i[v]instanceof i.Table&&(i[v].core=h.core))})}function Hs(i,s,o,d){o.forEach(function(h){var v=d[h];s.forEach(function(p){var T=C(p,h);(!T||"value"in T&&T.value===void 0)&&(p===i.Transaction.prototype||p instanceof i.Transaction?A(p,h,{get:function(){return this.table(h)},set:function(z){N(this,h,{value:z,writable:!0,configurable:!0,enumerable:!0})}}):p[h]=new i.Table(h,v))})})}function vc(i,s){s.forEach(function(o){for(var d in o)o[d]instanceof i.Table&&delete o[d]})}function H2(i,s){return i._cfg.version-s._cfg.version}function q2(i,s,o,d){var h=i._dbSchema;o.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=hc("$meta",M0("")[0],[]),i._storeNames.push("$meta"));var v=i._createTransaction("readwrite",i._storeNames,h);v.create(o),v._completion.catch(d);var p=v._reject.bind(v),T=he.transless||he;ha(function(){if(he.trans=v,he.transless=T,s===0)f(h).forEach(function(z){yc(o,z,h[z].primKey,h[z].indexes)}),Us(i,o),le.follow(function(){return i.on.populate.fire(v)}).catch(p);else return Us(i,o),Y2(i,v,s).then(function(z){return k2(i,z,v,o)}).catch(p)})}function L2(i,s){R0(i._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var o=Ls(i,i.idbdb,s);Ys(i,i._dbSchema,s);for(var d=pc(o,i._dbSchema),h=function(O){if(O.change.length||O.recreate)return console.warn("Unable to patch indexes of table ".concat(O.name," because it has changes on the type of index or primary key.")),{value:void 0};var j=s.objectStore(O.name);O.add.forEach(function(U){Dt&&console.debug("Dexie upgrade patch: Creating missing index ".concat(O.name,".").concat(U.src)),qs(j,U)})},v=0,p=d.change;v<p.length;v++){var T=p[v],z=h(T);if(typeof z=="object")return z.value}}function Y2(i,s,o){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(d){return d??o}):le.resolve(o)}function k2(i,s,o,d){var h=[],v=i._versions,p=i._dbSchema=Ls(i,i.idbdb,d),T=v.filter(function(O){return O._cfg.version>=s});if(T.length===0)return le.resolve();T.forEach(function(O){h.push(function(){var j=p,U=O._cfg.dbschema;Ys(i,j,d),Ys(i,U,d),p=i._dbSchema=U;var H=pc(j,U);H.add.forEach(function(Q){yc(d,Q[0],Q[1].primKey,Q[1].indexes)}),H.change.forEach(function(Q){if(Q.recreate)throw new ue.Upgrade("Not yet support for changing primary key");var $=d.objectStore(Q.name);Q.add.forEach(function(Y){return qs($,Y)}),Q.change.forEach(function(Y){$.deleteIndex(Y.name),qs($,Y)}),Q.del.forEach(function(Y){return $.deleteIndex(Y)})});var P=O._cfg.contentUpgrade;if(P&&O._cfg.version>s){Us(i,d),o._memoizedTables={};var R=Ee(U);H.del.forEach(function(Q){R[Q]=j[Q]}),vc(i,[i.Transaction.prototype]),Hs(i,[i.Transaction.prototype],f(R),R),o.schema=R;var B=ut(P);B&&Vr();var L,q=le.follow(function(){if(L=P(o),L&&B){var Q=ma.bind(null,null);L.then(Q,Q)}});return L&&typeof L.then=="function"?le.resolve(L):q.then(function(){return L})}}),h.push(function(j){var U=O._cfg.dbschema;K2(U,j),vc(i,[i.Transaction.prototype]),Hs(i,[i.Transaction.prototype],i._storeNames,i._dbSchema),o.schema=i._dbSchema}),h.push(function(j){i.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(i.idbdb.version/10)===O._cfg.version?(i.idbdb.deleteObjectStore("$meta"),delete i._dbSchema.$meta,i._storeNames=i._storeNames.filter(function(U){return U!=="$meta"})):j.objectStore("$meta").put(O._cfg.version,"version"))})});function z(){return h.length?le.resolve(h.shift()(o.idbtrans)).then(z):le.resolve()}return z().then(function(){R0(p,d)})}function pc(i,s){var o={del:[],add:[],change:[]},d;for(d in i)s[d]||o.del.push(d);for(d in s){var h=i[d],v=s[d];if(!h)o.add.push([d,v]);else{var p={name:d,def:v,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(v.primKey.keyPath||"")||h.primKey.auto!==v.primKey.auto)p.recreate=!0,o.change.push(p);else{var T=h.idxByName,z=v.idxByName,O=void 0;for(O in T)z[O]||p.del.push(O);for(O in z){var j=T[O],U=z[O];j?j.src!==U.src&&p.change.push(U):p.add.push(U)}(p.del.length>0||p.add.length>0||p.change.length>0)&&o.change.push(p)}}}return o}function yc(i,s,o,d){var h=i.db.createObjectStore(s,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return d.forEach(function(v){return qs(h,v)}),h}function R0(i,s){f(i).forEach(function(o){s.db.objectStoreNames.contains(o)||(Dt&&console.debug("Dexie: Creating missing table",o),yc(s,o,i[o].primKey,i[o].indexes))})}function K2(i,s){[].slice.call(s.db.objectStoreNames).forEach(function(o){return i[o]==null&&s.db.deleteObjectStore(o)})}function qs(i,s){i.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function Ls(i,s,o){var d={},h=M(s.objectStoreNames,0);return h.forEach(function(v){for(var p=o.objectStore(v),T=p.keyPath,z=dc(A0(T),T||"",!0,!1,!!p.autoIncrement,T&&typeof T!="string",!0),O=[],j=0;j<p.indexNames.length;++j){var U=p.index(p.indexNames[j]);T=U.keyPath;var H=dc(U.name,T,!!U.unique,!!U.multiEntry,!1,T&&typeof T!="string",!1);O.push(H)}d[v]=hc(v,z,O)}),d}function P2(i,s,o){i.verno=s.version/10;var d=i._dbSchema=Ls(i,s,o);i._storeNames=M(s.objectStoreNames,0),Hs(i,[i._allTables],f(d),d)}function G2(i,s){var o=Ls(i,i.idbdb,s),d=pc(o,i._dbSchema);return!(d.add.length||d.change.some(function(h){return h.add.length||h.change.length}))}function Ys(i,s,o){for(var d=o.db.objectStoreNames,h=0;h<d.length;++h){var v=d[h],p=o.objectStore(v);i._hasGetAll="getAll"in p;for(var T=0;T<p.indexNames.length;++T){var z=p.indexNames[T],O=p.index(z).keyPath,j=typeof O=="string"?O:"["+M(O).join("+")+"]";if(s[v]){var U=s[v].idxByName[j];U&&(U.name=z,delete s[v].idxByName[j],s[v].idxByName[z]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&u.WorkerGlobalScope&&u instanceof u.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(i._hasGetAll=!1)}function M0(i){return i.split(",").map(function(s,o){var d,h=s.split(":"),v=(d=h[1])===null||d===void 0?void 0:d.trim();s=h[0].trim();var p=s.replace(/([&*]|\+\+)/g,""),T=/^\[/.test(p)?p.match(/^\[(.*)\]$/)[1].split("+"):p;return dc(p,T||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(T),o===0,v)})}var V2=function(){function i(){}return i.prototype._createTableSchema=function(s,o,d){return hc(s,o,d)},i.prototype._parseIndexSyntax=function(s){return M0(s)},i.prototype._parseStoresSpec=function(s,o){var d=this;f(s).forEach(function(h){if(s[h]!==null){var v=d._parseIndexSyntax(s[h]),p=v.shift();if(!p)throw new ue.Schema("Invalid schema for table "+h+": "+s[h]);if(p.unique=!0,p.multi)throw new ue.Schema("Primary key cannot be multiEntry*");v.forEach(function(z){if(z.auto)throw new ue.Schema("Only primary key can be marked as autoIncrement (++)");if(!z.keyPath)throw new ue.Schema("Index must have a name and cannot be an empty string")});var T=d._createTableSchema(h,p,v);o[h]=T}})},i.prototype.stores=function(s){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?y(this._cfg.storesSource,s):s;var d=o._versions,h={},v={};return d.forEach(function(p){y(h,p._cfg.storesSource),v=p._cfg.dbschema={},p._parseStoresSpec(h,v)}),o._dbSchema=v,vc(o,[o._allTables,o,o.Transaction.prototype]),Hs(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],f(v),v),o._storeNames=f(v),this},i.prototype.upgrade=function(s){return this._cfg.contentUpgrade=Zo(this._cfg.contentUpgrade||Ue,s),this},i}();function $2(i){return Wl(V2.prototype,function(o){this.db=i,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ai=Q2();function Q2(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var i=new Set,s=new FinalizationRegistry(function(p){i.delete(p)}),o=function(){return Array.from(i).map(function(p){return p.deref()}).filter(function(p){return p!==void 0})},d=function(p){var T=new WeakRef(p._novip);if(i.add(T),s.register(p._novip,T,T),i.size>p._options.maxConnections){var z=i.values().next().value;i.delete(z),s.unregister(z)}},h=function(p){if(p)for(var T=i.values(),z=T.next();!z.done;){var O=z.value;if(O.deref()===p._novip){i.delete(O),s.unregister(O);return}z=T.next()}};return{toArray:o,add:d,remove:h}}else{var v=[],o=function(){return v},d=function(O){v.push(O._novip)},h=function(O){if(O){var j=v.indexOf(O._novip);j!==-1&&v.splice(j,1)}};return{toArray:o,add:d,remove:h}}}function gc(i,s){var o=i._dbNamesDB;return o||(o=i._dbNamesDB=new Ft(Ns,{addons:[],indexedDB:i,IDBKeyRange:s}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function bc(i){return i&&typeof i.databases=="function"}function I2(i){var s=i.indexedDB,o=i.IDBKeyRange;return bc(s)?Promise.resolve(s.databases()).then(function(d){return d.map(function(h){return h.name}).filter(function(h){return h!==Ns})}):gc(s,o).toCollection().primaryKeys()}function Z2(i,s){var o=i.indexedDB,d=i.IDBKeyRange;!bc(o)&&s!==Ns&&gc(o,d).put({name:s}).catch(Ue)}function X2(i,s){var o=i.indexedDB,d=i.IDBKeyRange;!bc(o)&&s!==Ns&&gc(o,d).delete(s).catch(Ue)}function xc(i){return ha(function(){return he.letThrough=!0,i()})}function F2(){var i=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!i||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(o){var d=function(){return indexedDB.databases().finally(o)};s=setInterval(d,100),d()}).finally(function(){return clearInterval(s)})}var Sc;function wc(i){return!("from"in i)}var On=function(i,s){if(this)y(this,arguments.length?{d:1,from:i,to:arguments.length>1?s:i}:{d:0});else{var o=new On;return i&&"d"in i&&y(o,i),o}};S(On.prototype,(Sc={add:function(i){return li(this,i),this},addKey:function(i){return ri(this,i,i),this},addKeys:function(i){var s=this;return i.forEach(function(o){return ri(s,o,o)}),this},hasKey:function(i){var s=ks(this).next(i).value;return s&&Re(s.from,i)<=0&&Re(s.to,i)>=0}},Sc[ie]=function(){return ks(this)},Sc));function ri(i,s,o){var d=Re(s,o);if(!isNaN(d)){if(d>0)throw RangeError();if(wc(i))return y(i,{from:s,to:o,d:1});var h=i.l,v=i.r;if(Re(o,i.from)<0)return h?ri(h,s,o):i.l={from:s,to:o,d:1,l:null,r:null},U0(i);if(Re(s,i.to)>0)return v?ri(v,s,o):i.r={from:s,to:o,d:1,l:null,r:null},U0(i);Re(s,i.from)<0&&(i.from=s,i.l=null,i.d=v?v.d+1:1),Re(o,i.to)>0&&(i.to=o,i.r=null,i.d=i.l?i.l.d+1:1);var p=!i.r;h&&!i.l&&li(i,h),v&&p&&li(i,v)}}function li(i,s){function o(d,h){var v=h.from,p=h.to,T=h.l,z=h.r;ri(d,v,p),T&&o(d,T),z&&o(d,z)}wc(s)||o(i,s)}function B0(i,s){var o=ks(s),d=o.next();if(d.done)return!1;for(var h=d.value,v=ks(i),p=v.next(h.from),T=p.value;!d.done&&!p.done;){if(Re(T.from,h.to)<=0&&Re(T.to,h.from)>=0)return!0;Re(h.from,T.from)<0?h=(d=o.next(T.from)).value:T=(p=v.next(h.from)).value}return!1}function ks(i){var s=wc(i)?null:{s:0,n:i};return{next:function(o){for(var d=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,d)for(;s.n.l&&Re(o,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!d||Re(o,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function U0(i){var s,o,d=(((s=i.r)===null||s===void 0?void 0:s.d)||0)-(((o=i.l)===null||o===void 0?void 0:o.d)||0),h=d>1?"r":d<-1?"l":"";if(h){var v=h==="r"?"l":"r",p=r({},i),T=i[h];i.from=T.from,i.to=T.to,i[h]=T[h],p[h]=T[v],i[v]=p,p.d=H0(p)}i.d=H0(i)}function H0(i){var s=i.r,o=i.l;return(s?o?Math.max(s.d,o.d):s.d:o?o.d:0)+1}function Ks(i,s){return f(s).forEach(function(o){i[o]?li(i[o],s[o]):i[o]=ye(s[o])}),i}function Ec(i,s){return i.all||s.all||Object.keys(i).some(function(o){return s[o]&&B0(s[o],i[o])})}var sr={},Tc={},zc=!1;function Ps(i,s){Ks(Tc,i),zc||(zc=!0,setTimeout(function(){zc=!1;var o=Tc;Tc={},Cc(o,!1)},0))}function Cc(i,s){s===void 0&&(s=!1);var o=new Set;if(i.all)for(var d=0,h=Object.values(sr);d<h.length;d++){var v=h[d];q0(v,i,o,s)}else for(var p in i){var T=/^idb\:\/\/(.*)\/(.*)\//.exec(p);if(T){var z=T[1],O=T[2],v=sr["idb://".concat(z,"/").concat(O)];v&&q0(v,i,o,s)}}o.forEach(function(j){return j()})}function q0(i,s,o,d){for(var h=[],v=0,p=Object.entries(i.queries.query);v<p.length;v++){for(var T=p[v],z=T[0],O=T[1],j=[],U=0,H=O;U<H.length;U++){var P=H[U];Ec(s,P.obsSet)?P.subscribers.forEach(function(q){return o.add(q)}):d&&j.push(P)}d&&h.push([z,j])}if(d)for(var R=0,B=h;R<B.length;R++){var L=B[R],z=L[0],j=L[1];i.queries.query[z]=j}}function J2(i){var s=i._state,o=i._deps.indexedDB;if(s.isBeingOpened||i.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?rn(s.dbOpenError):i});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var d=s.openCanceller,h=Math.round(i.verno*10),v=!1;function p(){if(s.openCanceller!==d)throw new ue.DatabaseClosed("db.open() was cancelled")}var T=s.dbReadyResolve,z=null,O=!1,j=function(){return new le(function(H,P){if(p(),!o)throw new ue.MissingAPI;var R=i.name,B=s.autoSchema||!h?o.open(R):o.open(R,h);if(!B)throw new ue.MissingAPI;B.onerror=St(P),B.onblocked=Je(i._fireOnBlocked),B.onupgradeneeded=Je(function(L){if(z=B.transaction,s.autoSchema&&!i._options.allowEmptyDB){B.onerror=ei,z.abort(),B.result.close();var q=o.deleteDatabase(R);q.onsuccess=q.onerror=Je(function(){P(new ue.NoSuchDatabase("Database ".concat(R," doesnt exist")))})}else{z.onerror=St(P);var Q=L.oldVersion>Math.pow(2,62)?0:L.oldVersion;O=Q<1,i.idbdb=B.result,v&&L2(i,z),q2(i,Q/10,z,P)}},P),B.onsuccess=Je(function(){z=null;var L=i.idbdb=B.result,q=M(L.objectStoreNames);if(q.length>0)try{var Q=L.transaction(A2(q),"readonly");if(s.autoSchema)P2(i,L,Q);else if(Ys(i,i._dbSchema,Q),!G2(i,Q)&&!v)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),L.close(),h=L.version+1,v=!0,H(j());Us(i,Q)}catch{}ai.add(i),L.onversionchange=Je(function($){s.vcFired=!0,i.on("versionchange").fire($)}),L.onclose=Je(function(){i.close({disableAutoOpen:!1})}),O&&Z2(i._deps,R),H()},P)}).catch(function(H){switch(H==null?void 0:H.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),j();break;case"VersionError":if(h>0)return h=0,j();break}return le.reject(H)})},U=typeof navigator<"u"&&!!o&&o===u.indexedDB;return le.race([d,(U?F2():le.resolve()).then(j)]).then(function(){return p(),s.onReadyBeingFired=[],le.resolve(xc(function(){return i.on.ready.fire(i.vip)})).then(function H(){if(s.onReadyBeingFired.length>0){var P=s.onReadyBeingFired.reduce(Zo,Ue);return s.onReadyBeingFired=[],le.resolve(xc(function(){return P(i.vip)})).then(H)}})}).finally(function(){s.openCanceller===d&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(H){s.dbOpenError=H;try{z&&z.abort()}catch{}return d===s.openCanceller&&i._close(),rn(H)}).finally(function(){s.openComplete=!0,T()}).then(function(){if(O){var H={};i.tables.forEach(function(P){P.schema.indexes.forEach(function(R){R.name&&(H["idb://".concat(i.name,"/").concat(P.name,"/").concat(R.name)]=new On(-1/0,[[[]]]))}),H["idb://".concat(i.name,"/").concat(P.name,"/")]=H["idb://".concat(i.name,"/").concat(P.name,"/:dels")]=new On(-1/0,[[[]]])}),ya(Bs).fire(H),Cc(H,!0)}return i})}function _c(i){var s=function(p){return i.next(p)},o=function(p){return i.throw(p)},d=v(s),h=v(o);function v(p){return function(T){var z=p(T),O=z.value;return z.done?O:!O||typeof O.then!="function"?m(O)?Promise.all(O).then(d,h):d(O):O.then(d,h)}}return v(s)()}function W2(i,s,o){var d=arguments.length;if(d<2)throw new ue.InvalidArgument("Too few arguments");for(var h=new Array(d-1);--d;)h[d-1]=arguments[d];o=h.pop();var v=Vn(h);return[i,v,o]}function L0(i,s,o,d,h){return le.resolve().then(function(){var v=he.transless||he,p=i._createTransaction(s,o,i._dbSchema,d);p.explicit=!0;var T={trans:p,transless:v};if(d)p.idbtrans=d.idbtrans;else try{p.create(),p.idbtrans._explicit=!0,i._state.PR1398_maxLoop=3}catch(U){return U.name===Te.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return L0(i,s,o,null,h)})):rn(U)}var z=ut(h);z&&Vr();var O,j=le.follow(function(){if(O=h.call(p,p),O)if(z){var U=ma.bind(null,null);O.then(U,U)}else typeof O.next=="function"&&typeof O.throw=="function"&&(O=_c(O))},T);return(O&&typeof O.then=="function"?le.resolve(O).then(function(U){return p.active?U:rn(new ue.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):j.then(function(){return O})).then(function(U){return d&&p._resolve(),p._completion.then(function(){return U})}).catch(function(U){return p._reject(U),rn(U)})})}function Gs(i,s,o){for(var d=m(i)?i.slice():[i],h=0;h<o;++h)d.push(s);return d}function eb(i){return r(r({},i),{table:function(s){var o=i.table(s),d=o.schema,h=Object.create(null),v=[];function p(B,L,q){var Q=ti(B),$=h[Q]=h[Q]||[],Y=B==null?0:typeof B=="string"?1:B.length,K=L>0,re=r(r({},q),{name:K?"".concat(Q,"(virtual-from:").concat(q.name,")"):q.name,lowLevelIndex:q,isVirtual:K,keyTail:L,keyLength:Y,extractKey:mc(B),unique:!K&&q.unique});if($.push(re),re.isPrimaryKey||v.push(re),Y>1){var te=Y===2?B[0]:B.slice(0,Y-1);p(te,L+1,q)}return $.sort(function(ae,ce){return ae.keyTail-ce.keyTail}),re}var T=p(d.primaryKey.keyPath,0,d.primaryKey);h[":id"]=[T];for(var z=0,O=d.indexes;z<O.length;z++){var j=O[z];p(j.keyPath,0,j)}function U(B){var L=h[ti(B)];return L&&L[0]}function H(B,L){return{type:B.type===1?2:B.type,lower:Gs(B.lower,B.lowerOpen?i.MAX_KEY:i.MIN_KEY,L),lowerOpen:!0,upper:Gs(B.upper,B.upperOpen?i.MIN_KEY:i.MAX_KEY,L),upperOpen:!0}}function P(B){var L=B.query.index;return L.isVirtual?r(r({},B),{query:{index:L.lowLevelIndex,range:H(B.query.range,L.keyTail)}}):B}var R=r(r({},o),{schema:r(r({},d),{primaryKey:T,indexes:v,getIndexByKeyPath:U}),count:function(B){return o.count(P(B))},query:function(B){return o.query(P(B))},openCursor:function(B){var L=B.query.index,q=L.keyTail,Q=L.isVirtual,$=L.keyLength;if(!Q)return o.openCursor(B);function Y(K){function re(ae){ae!=null?K.continue(Gs(ae,B.reverse?i.MAX_KEY:i.MIN_KEY,q)):B.unique?K.continue(K.key.slice(0,$).concat(B.reverse?i.MIN_KEY:i.MAX_KEY,q)):K.continue()}var te=Object.create(K,{continue:{value:re},continuePrimaryKey:{value:function(ae,ce){K.continuePrimaryKey(Gs(ae,i.MAX_KEY,q),ce)}},primaryKey:{get:function(){return K.primaryKey}},key:{get:function(){var ae=K.key;return $===1?ae[0]:ae.slice(0,$)}},value:{get:function(){return K.value}}});return te}return o.openCursor(P(B)).then(function(K){return K&&Y(K)})}});return R}})}var nb={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:eb};function Oc(i,s,o,d){return o=o||{},d=d||"",f(i).forEach(function(h){if(!g(s,h))o[d+h]=void 0;else{var v=i[h],p=s[h];if(typeof v=="object"&&typeof p=="object"&&v&&p){var T=it(v),z=it(p);T!==z?o[d+h]=s[h]:T==="Object"?Oc(v,p,o,d+h+"."):v!==p&&(o[d+h]=s[h])}else v!==p&&(o[d+h]=s[h])}}),f(s).forEach(function(h){g(i,h)||(o[d+h]=s[h])}),o}function Nc(i,s){return s.type==="delete"?s.keys:s.keys||s.values.map(i.extractKey)}var tb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(i){return r(r({},i),{table:function(s){var o=i.table(s),d=o.schema.primaryKey,h=r(r({},o),{mutate:function(v){var p=he.trans,T=p.table(s).hook,z=T.deleting,O=T.creating,j=T.updating;switch(v.type){case"add":if(O.fire===Ue)break;return p._promise("readwrite",function(){return U(v)},!0);case"put":if(O.fire===Ue&&j.fire===Ue)break;return p._promise("readwrite",function(){return U(v)},!0);case"delete":if(z.fire===Ue)break;return p._promise("readwrite",function(){return U(v)},!0);case"deleteRange":if(z.fire===Ue)break;return p._promise("readwrite",function(){return H(v)},!0)}return o.mutate(v);function U(R){var B=he.trans,L=R.keys||Nc(d,R);if(!L)throw new Error("Keys missing");return R=R.type==="add"||R.type==="put"?r(r({},R),{keys:L}):r({},R),R.type!=="delete"&&(R.values=l([],R.values)),R.keys&&(R.keys=l([],R.keys)),ab(o,R,L).then(function(q){var Q=L.map(function($,Y){var K=q[Y],re={onerror:null,onsuccess:null};if(R.type==="delete")z.fire.call(re,$,K,B);else if(R.type==="add"||K===void 0){var te=O.fire.call(re,$,R.values[Y],B);$==null&&te!=null&&($=te,R.keys[Y]=$,d.outbound||Z(R.values[Y],d.keyPath,$))}else{var ae=Oc(K,R.values[Y]),ce=j.fire.call(re,ae,$,K,B);if(ce){var Ae=R.values[Y];Object.keys(ce).forEach(function(ve){g(Ae,ve)?Ae[ve]=ce[ve]:Z(Ae,ve,ce[ve])})}}return re});return o.mutate(R).then(function($){for(var Y=$.failures,K=$.results,re=$.numFailures,te=$.lastResult,ae=0;ae<L.length;++ae){var ce=K?K[ae]:L[ae],Ae=Q[ae];ce==null?Ae.onerror&&Ae.onerror(Y[ae]):Ae.onsuccess&&Ae.onsuccess(R.type==="put"&&q[ae]?R.values[ae]:ce)}return{failures:Y,results:K,numFailures:re,lastResult:te}}).catch(function($){return Q.forEach(function(Y){return Y.onerror&&Y.onerror($)}),Promise.reject($)})})}function H(R){return P(R.trans,R.range,1e4)}function P(R,B,L){return o.query({trans:R,values:!1,query:{index:d,range:B},limit:L}).then(function(q){var Q=q.result;return U({type:"delete",keys:Q,trans:R}).then(function($){return $.numFailures>0?Promise.reject($.failures[0]):Q.length<L?{failures:[],numFailures:0,lastResult:void 0}:P(R,r(r({},B),{lower:Q[Q.length-1],lowerOpen:!0}),L)})})}}});return h}})}};function ab(i,s,o){return s.type==="add"?Promise.resolve([]):i.getMany({trans:s.trans,keys:o,cache:"immutable"})}function Y0(i,s,o){try{if(!s||s.keys.length<i.length)return null;for(var d=[],h=0,v=0;h<s.keys.length&&v<i.length;++h)Re(s.keys[h],i[v])===0&&(d.push(o?Me(s.values[h]):s.values[h]),++v);return d.length===i.length?d:null}catch{return null}}var rb={stack:"dbcore",level:-1,create:function(i){return{table:function(s){var o=i.table(s);return r(r({},o),{getMany:function(d){if(!d.cache)return o.getMany(d);var h=Y0(d.keys,d.trans._cache,d.cache==="clone");return h?le.resolve(h):o.getMany(d).then(function(v){return d.trans._cache={keys:d.keys,values:d.cache==="clone"?Me(v):v},v})},mutate:function(d){return d.type!=="add"&&(d.trans._cache=null),o.mutate(d)}})}}}};function k0(i,s){return i.trans.mode==="readonly"&&!!i.subscr&&!i.trans.explicit&&i.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function K0(i,s){switch(i){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var lb={stack:"dbcore",level:0,name:"Observability",create:function(i){var s=i.schema.name,o=new On(i.MIN_KEY,i.MAX_KEY);return r(r({},i),{transaction:function(d,h,v){if(he.subscr&&h!=="readonly")throw new ue.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(he.querier));return i.transaction(d,h,v)},table:function(d){var h=i.table(d),v=h.schema,p=v.primaryKey,T=v.indexes,z=p.extractKey,O=p.outbound,j=p.autoIncrement&&T.filter(function(R){return R.compound&&R.keyPath.includes(p.keyPath)}),U=r(r({},h),{mutate:function(R){var B,L,q=R.trans,Q=R.mutatedParts||(R.mutatedParts={}),$=function(ge){var xe="idb://".concat(s,"/").concat(d,"/").concat(ge);return Q[xe]||(Q[xe]=new On)},Y=$(""),K=$(":dels"),re=R.type,te=R.type==="deleteRange"?[R.range]:R.type==="delete"?[R.keys]:R.values.length<50?[Nc(p,R).filter(function(ge){return ge!=null}),R.values]:[],ae=te[0],ce=te[1],Ae=R.trans._cache;if(m(ae)){Y.addKeys(ae);var ve=re==="delete"||ae.length===ce.length?Y0(ae,Ae):null;ve||K.addKeys(ae),(ve||ce)&&ib($,v,ve,ce)}else if(ae){var fe={from:(B=ae.lower)!==null&&B!==void 0?B:i.MIN_KEY,to:(L=ae.upper)!==null&&L!==void 0?L:i.MAX_KEY};K.add(fe),Y.add(fe)}else Y.add(o),K.add(o),v.indexes.forEach(function(ge){return $(ge.name).add(o)});return h.mutate(R).then(function(ge){return ae&&(R.type==="add"||R.type==="put")&&(Y.addKeys(ge.results),j&&j.forEach(function(xe){for(var Qe=R.values.map(function(jn){return xe.extractKey(jn)}),pe=xe.keyPath.findIndex(function(jn){return jn===p.keyPath}),cn=0,ot=ge.results.length;cn<ot;++cn)Qe[cn][pe]=ge.results[cn];$(xe.name).addKeys(Qe)})),q.mutatedParts=Ks(q.mutatedParts||{},Q),ge})}}),H=function(R){var B,L,q=R.query,Q=q.index,$=q.range;return[Q,new On((B=$.lower)!==null&&B!==void 0?B:i.MIN_KEY,(L=$.upper)!==null&&L!==void 0?L:i.MAX_KEY)]},P={get:function(R){return[p,new On(R.key)]},getMany:function(R){return[p,new On().addKeys(R.keys)]},count:H,query:H,openCursor:H};return f(P).forEach(function(R){U[R]=function(B){var L=he.subscr,q=!!L,Q=k0(he,h)&&K0(R,B),$=Q?B.obsSet={}:L;if(q){var Y=function(ve){var fe="idb://".concat(s,"/").concat(d,"/").concat(ve);return $[fe]||($[fe]=new On)},K=Y(""),re=Y(":dels"),te=P[R](B),ae=te[0],ce=te[1];if(R==="query"&&ae.isPrimaryKey&&!B.values?re.add(ce):Y(ae.name||"").add(ce),!ae.isPrimaryKey)if(R==="count")re.add(o);else{var Ae=R==="query"&&O&&B.values&&h.query(r(r({},B),{values:!1}));return h[R].apply(this,arguments).then(function(ve){if(R==="query"){if(O&&B.values)return Ae.then(function(Qe){var pe=Qe.result;return K.addKeys(pe),ve});var fe=B.values?ve.result.map(z):ve.result;B.values?K.addKeys(fe):re.addKeys(fe)}else if(R==="openCursor"){var ge=ve,xe=B.values;return ge&&Object.create(ge,{key:{get:function(){return re.addKey(ge.primaryKey),ge.key}},primaryKey:{get:function(){var Qe=ge.primaryKey;return re.addKey(Qe),Qe}},value:{get:function(){return xe&&K.addKey(ge.primaryKey),ge.value}}})}return ve})}}return h[R].apply(this,arguments)}}),U}})}};function ib(i,s,o,d){function h(v){var p=i(v.name||"");function T(O){return O!=null?v.extractKey(O):null}var z=function(O){return v.multiEntry&&m(O)?O.forEach(function(j){return p.addKey(j)}):p.addKey(O)};(o||d).forEach(function(O,j){var U=o&&T(o[j]),H=d&&T(d[j]);Re(U,H)!==0&&(U!=null&&z(U),H!=null&&z(H))})}s.indexes.forEach(h)}function P0(i,s,o){if(o.numFailures===0)return s;if(s.type==="deleteRange")return null;var d=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(o.numFailures===d)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(v,p){return!(p in o.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(v,p){return!(p in o.failures)})),h}function sb(i,s){return s.lower===void 0?!0:s.lowerOpen?Re(i,s.lower)>0:Re(i,s.lower)>=0}function ub(i,s){return s.upper===void 0?!0:s.upperOpen?Re(i,s.upper)<0:Re(i,s.upper)<=0}function Dc(i,s){return sb(i,s)&&ub(i,s)}function G0(i,s,o,d,h,v){if(!o||o.length===0)return i;var p=s.query.index,T=p.multiEntry,z=s.query.range,O=d.schema.primaryKey,j=O.extractKey,U=p.extractKey,H=(p.lowLevelIndex||p).extractKey,P=o.reduce(function(B,L){var q=B,Q=[];if(L.type==="add"||L.type==="put")for(var $=new On,Y=L.values.length-1;Y>=0;--Y){var K=L.values[Y],re=j(K);if(!$.hasKey(re)){var te=U(K);(T&&m(te)?te.some(function(fe){return Dc(fe,z)}):Dc(te,z))&&($.addKey(re),Q.push(K))}}switch(L.type){case"add":{var ae=new On().addKeys(s.values?B.map(function(fe){return j(fe)}):B);q=B.concat(s.values?Q.filter(function(fe){var ge=j(fe);return ae.hasKey(ge)?!1:(ae.addKey(ge),!0)}):Q.map(function(fe){return j(fe)}).filter(function(fe){return ae.hasKey(fe)?!1:(ae.addKey(fe),!0)}));break}case"put":{var ce=new On().addKeys(L.values.map(function(fe){return j(fe)}));q=B.filter(function(fe){return!ce.hasKey(s.values?j(fe):fe)}).concat(s.values?Q:Q.map(function(fe){return j(fe)}));break}case"delete":var Ae=new On().addKeys(L.keys);q=B.filter(function(fe){return!Ae.hasKey(s.values?j(fe):fe)});break;case"deleteRange":var ve=L.range;q=B.filter(function(fe){return!Dc(j(fe),ve)});break}return q},i);if(P===i)return i;var R=function(B,L){return Re(H(B),H(L))||Re(j(B),j(L))};return P.sort(s.direction==="prev"||s.direction==="prevunique"?function(B,L){return R(L,B)}:R),s.limit&&s.limit<1/0&&(P.length>s.limit?P.length=s.limit:i.length===s.limit&&P.length<s.limit&&(h.dirty=!0)),v?Object.freeze(P):P}function V0(i,s){return Re(i.lower,s.lower)===0&&Re(i.upper,s.upper)===0&&!!i.lowerOpen==!!s.lowerOpen&&!!i.upperOpen==!!s.upperOpen}function ob(i,s,o,d){if(i===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=Re(i,s);if(h===0){if(o&&d)return 0;if(o)return 1;if(d)return-1}return h}function cb(i,s,o,d){if(i===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=Re(i,s);if(h===0){if(o&&d)return 0;if(o)return-1;if(d)return 1}return h}function fb(i,s){return ob(i.lower,s.lower,i.lowerOpen,s.lowerOpen)<=0&&cb(i.upper,s.upper,i.upperOpen,s.upperOpen)>=0}function db(i,s,o,d){var h,v=sr["idb://".concat(i,"/").concat(s)];if(!v)return[];var p=v.queries[o];if(!p)return[null,!1,v,null];var T=d.query?d.query.index.name:null,z=p[T||""];if(!z)return[null,!1,v,null];switch(o){case"query":var O=(h=d.direction)!==null&&h!==void 0?h:"next",j=z.find(function(P){var R;return P.req.limit===d.limit&&P.req.values===d.values&&((R=P.req.direction)!==null&&R!==void 0?R:"next")===O&&V0(P.req.query.range,d.query.range)});if(j)return[j,!0,v,z];var U=z.find(function(P){var R,B="limit"in P.req?P.req.limit:1/0;return B>=d.limit&&((R=P.req.direction)!==null&&R!==void 0?R:"next")===O&&(d.values?P.req.values:!0)&&fb(P.req.query.range,d.query.range)});return[U,!1,v,z];case"count":var H=z.find(function(P){return V0(P.req.query.range,d.query.range)});return[H,!!H,v,z]}}function hb(i,s,o,d){i.subscribers.add(o),d.addEventListener("abort",function(){i.subscribers.delete(o),i.subscribers.size===0&&mb(i,s)})}function mb(i,s){setTimeout(function(){i.subscribers.size===0&&Ce(s,i)},3e3)}var vb={stack:"dbcore",level:0,name:"Cache",create:function(i){var s=i.schema.name,o=r(r({},i),{transaction:function(d,h,v){var p=i.transaction(d,h,v);if(h==="readwrite"){var T=new AbortController,z=T.signal,O=function(j){return function(){if(T.abort(),h==="readwrite"){for(var U=new Set,H=0,P=d;H<P.length;H++){var R=P[H],B=sr["idb://".concat(s,"/").concat(R)];if(B){var L=i.table(R),q=B.optimisticOps.filter(function(xe){return xe.trans===p});if(p._explicit&&j&&p.mutatedParts)for(var Q=0,$=Object.values(B.queries.query);Q<$.length;Q++)for(var Y=$[Q],K=0,re=Y.slice();K<re.length;K++){var te=re[K];Ec(te.obsSet,p.mutatedParts)&&(Ce(Y,te),te.subscribers.forEach(function(xe){return U.add(xe)}))}else if(q.length>0){B.optimisticOps=B.optimisticOps.filter(function(xe){return xe.trans!==p});for(var ae=0,ce=Object.values(B.queries.query);ae<ce.length;ae++)for(var Y=ce[ae],Ae=0,ve=Y.slice();Ae<ve.length;Ae++){var te=ve[Ae];if(te.res!=null&&p.mutatedParts)if(j&&!te.dirty){var fe=Object.isFrozen(te.res),ge=G0(te.res,te.req,q,L,te,fe);te.dirty?(Ce(Y,te),te.subscribers.forEach(function(pe){return U.add(pe)})):ge!==te.res&&(te.res=ge,te.promise=le.resolve({result:ge}))}else te.dirty&&Ce(Y,te),te.subscribers.forEach(function(pe){return U.add(pe)})}}}}U.forEach(function(xe){return xe()})}}};p.addEventListener("abort",O(!1),{signal:z}),p.addEventListener("error",O(!1),{signal:z}),p.addEventListener("complete",O(!0),{signal:z})}return p},table:function(d){var h=i.table(d),v=h.schema.primaryKey,p=r(r({},h),{mutate:function(T){var z=he.trans;if(v.outbound||z.db._options.cache==="disabled"||z.explicit||z.idbtrans.mode!=="readwrite")return h.mutate(T);var O=sr["idb://".concat(s,"/").concat(d)];if(!O)return h.mutate(T);var j=h.mutate(T);return(T.type==="add"||T.type==="put")&&(T.values.length>=50||Nc(v,T).some(function(U){return U==null}))?j.then(function(U){var H=r(r({},T),{values:T.values.map(function(R,B){var L;if(U.failures[B])return R;var q=!((L=v.keyPath)===null||L===void 0)&&L.includes(".")?Me(R):r({},R);return Z(q,v.keyPath,U.results[B]),q})}),P=P0(O,H,U);O.optimisticOps.push(P),queueMicrotask(function(){return T.mutatedParts&&Ps(T.mutatedParts)})}):(O.optimisticOps.push(T),T.mutatedParts&&Ps(T.mutatedParts),j.then(function(U){if(U.numFailures>0){Ce(O.optimisticOps,T);var H=P0(O,T,U);H&&O.optimisticOps.push(H),T.mutatedParts&&Ps(T.mutatedParts)}}),j.catch(function(){Ce(O.optimisticOps,T),T.mutatedParts&&Ps(T.mutatedParts)})),j},query:function(T){var z;if(!k0(he,h)||!K0("query",T))return h.query(T);var O=((z=he.trans)===null||z===void 0?void 0:z.db._options.cache)==="immutable",j=he,U=j.requery,H=j.signal,P=db(s,d,"query",T),R=P[0],B=P[1],L=P[2],q=P[3];if(R&&B)R.obsSet=T.obsSet;else{var Q=h.query(T).then(function($){var Y=$.result;if(R&&(R.res=Y),O){for(var K=0,re=Y.length;K<re;++K)Object.freeze(Y[K]);Object.freeze(Y)}return $}).catch(function($){return q&&R&&Ce(q,R),Promise.reject($)});R={obsSet:T.obsSet,promise:Q,subscribers:new Set,type:"query",req:T,dirty:!1},q?q.push(R):(q=[R],L||(L=sr["idb://".concat(s,"/").concat(d)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),L.queries.query[T.query.index.name||""]=q)}return hb(R,q,U,H),R.promise.then(function($){var Y=G0($.result,T,L==null?void 0:L.optimisticOps,h,R,O);return{result:O?Y:Me(Y)}})}});return p}});return o}};function Vs(i,s){return new Proxy(i,{get:function(o,d,h){return d==="db"?s:Reflect.get(o,d,h)}})}var Ft=function(){function i(s,o){var d=this;this._middlewares={},this.verno=0;var h=i.dependencies;this._options=o=r({addons:i.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:b0},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var v=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var p={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Ue,dbReadyPromise:null,cancelOpen:Ue,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};p.dbReadyPromise=new le(function(z){p.dbReadyResolve=z}),p.openCanceller=new le(function(z,O){p.cancelOpen=O}),this._state=p,this.name=s,this.on=Jl(this,"populate","blocked","versionchange","close",{ready:[Zo,Ue]}),this.once=function(z,O){var j=function(){for(var U=[],H=0;H<arguments.length;H++)U[H]=arguments[H];d.on(z).unsubscribe(j),O.apply(d,U)};return d.on(z,j)},this.on.ready.subscribe=G(this.on.ready.subscribe,function(z){return function(O,j){i.vip(function(){var U=d._state;if(U.openComplete)U.dbOpenError||le.resolve().then(O),j&&z(O);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(O),j&&z(O);else{z(O);var H=d;j||z(function P(){H.on.ready.unsubscribe(O),H.on.ready.unsubscribe(P)})}})}}),this.Collection=w2(this),this.Table=b2(this),this.Transaction=D2(this),this.Version=$2(this),this.WhereClause=O2(this),this.on("versionchange",function(z){z.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(d.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(d.name,"'. Closing db now to resume the delete request.")),d.close({disableAutoOpen:!1})}),this.on("blocked",function(z){!z.newVersion||z.newVersion<z.oldVersion?console.warn("Dexie.delete('".concat(d.name,"') was blocked")):console.warn("Upgrade '".concat(d.name,"' blocked by other connection holding version ").concat(z.oldVersion/10))}),this._maxKey=ni(o.IDBKeyRange),this._createTransaction=function(z,O,j,U){return new d.Transaction(z,O,j,d._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(z){d.on("blocked").fire(z),ai.toArray().filter(function(O){return O.name===d.name&&O!==d&&!O._state.vcFired}).map(function(O){return O.on("versionchange").fire(z)})},this.use(rb),this.use(vb),this.use(lb),this.use(nb),this.use(tb);var T=new Proxy(this,{get:function(z,O,j){if(O==="_vip")return!0;if(O==="table")return function(H){return Vs(d.table(H),T)};var U=Reflect.get(z,O,j);return U instanceof z0?Vs(U,T):O==="tables"?U.map(function(H){return Vs(H,T)}):O==="_createTransaction"?function(){var H=U.apply(this,arguments);return Vs(H,T)}:U}});this.vip=T,v.forEach(function(z){return z(d)})}return i.prototype.version=function(s){if(isNaN(s)||s<.1)throw new ue.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new ue.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var o=this._versions,d=o.filter(function(h){return h._cfg.version===s})[0];return d||(d=new this.Version(s),o.push(d),o.sort(H2),d.stores({}),this._state.autoSchema=!1,d)},i.prototype._whenReady=function(s){var o=this;return this.idbdb&&(this._state.openComplete||he.letThrough||this._vip)?s():new le(function(d,h){if(o._state.openComplete)return h(new ue.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){h(new ue.DatabaseClosed);return}o.open().catch(Ue)}o._state.dbReadyPromise.then(d,h)}).then(s)},i.prototype.use=function(s){var o=s.stack,d=s.create,h=s.level,v=s.name;v&&this.unuse({stack:o,name:v});var p=this._middlewares[o]||(this._middlewares[o]=[]);return p.push({stack:o,create:d,level:h??10,name:v}),p.sort(function(T,z){return T.level-z.level}),this},i.prototype.unuse=function(s){var o=s.stack,d=s.name,h=s.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(v){return h?v.create!==h:d?v.name!==d:!1})),this},i.prototype.open=function(){var s=this;return rr(Zt,function(){return J2(s)})},i.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(ai.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new le(function(o){s.dbReadyResolve=o}),s.openCanceller=new le(function(o,d){s.cancelOpen=d}))},i.prototype.close=function(s){var o=s===void 0?{disableAutoOpen:!0}:s,d=o.disableAutoOpen,h=this._state;d?(h.isBeingOpened&&h.cancelOpen(new ue.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new ue.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},i.prototype.delete=function(s){var o=this;s===void 0&&(s={disableAutoOpen:!0});var d=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new le(function(v,p){var T=function(){o.close(s);var z=o._deps.indexedDB.deleteDatabase(o.name);z.onsuccess=Je(function(){X2(o._deps,o.name),v()}),z.onerror=St(p),z.onblocked=o._fireOnBlocked};if(d)throw new ue.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(T):T()})},i.prototype.backendDB=function(){return this.idbdb},i.prototype.isOpen=function(){return this.idbdb!==null},i.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},i.prototype.hasFailed=function(){return this._state.dbOpenError!==null},i.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(i.prototype,"tables",{get:function(){var s=this;return f(this._allTables).map(function(o){return s._allTables[o]})},enumerable:!1,configurable:!0}),i.prototype.transaction=function(){var s=W2.apply(this,arguments);return this._transaction.apply(this,s)},i.prototype._transaction=function(s,o,d){var h=this,v=he.trans;(!v||v.db!==this||s.indexOf("!")!==-1)&&(v=null);var p=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var T,z;try{if(z=o.map(function(j){var U=j instanceof h.Table?j.name:j;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),s=="r"||s===sc)T=sc;else if(s=="rw"||s==uc)T=uc;else throw new ue.InvalidArgument("Invalid transaction mode: "+s);if(v){if(v.mode===sc&&T===uc)if(p)v=null;else throw new ue.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");v&&z.forEach(function(j){if(v&&v.storeNames.indexOf(j)===-1)if(p)v=null;else throw new ue.SubTransaction("Table "+j+" not included in parent transaction.")}),p&&v&&!v.active&&(v=null)}}catch(j){return v?v._promise(null,function(U,H){H(j)}):rn(j)}var O=L0.bind(null,this,T,z,v,d);return v?v._promise(T,O,"lock"):he.trans?rr(he.transless,function(){return h._whenReady(O)}):this._whenReady(O)},i.prototype.table=function(s){if(!g(this._allTables,s))throw new ue.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},i}(),pb=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",yb=function(){function i(s){this._subscribe=s}return i.prototype.subscribe=function(s,o,d){return this._subscribe(!s||typeof s=="function"?{next:s,error:o,complete:d}:s)},i.prototype[pb]=function(){return this},i}(),$s;try{$s={indexedDB:u.indexedDB||u.mozIndexedDB||u.webkitIndexedDB||u.msIndexedDB,IDBKeyRange:u.IDBKeyRange||u.webkitIDBKeyRange}}catch{$s={indexedDB:null,IDBKeyRange:null}}function $0(i){var s=!1,o,d=new yb(function(h){var v=ut(i);function p(q){var Q=Pr();try{v&&Vr();var $=ha(i,q);return v&&($=$.finally(ma)),$}finally{Q&&Gr()}}var T=!1,z,O={},j={},U={get closed(){return T},unsubscribe:function(){T||(T=!0,z&&z.abort(),H&&ya.storagemutated.unsubscribe(B))}};h.start&&h.start(U);var H=!1,P=function(){return rc(L)};function R(){return Ec(j,O)}var B=function(q){Ks(O,q),R()&&P()},L=function(){if(!(T||!$s.indexedDB)){O={};var q={};z&&z.abort(),z=new AbortController;var Q={subscr:q,signal:z.signal,requery:P,querier:i,trans:null},$=p(Q);H||(ya.storagemutated.subscribe(B),H=!0),Promise.resolve($).then(function(Y){s=!0,o=Y,!(T||Q.signal.aborted)&&(R()?P():(j=q,R()?P():(O={},rc(function(){return!T&&h.next&&h.next(Y)}))))},function(Y){T||Q.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(Y==null?void 0:Y.name)||T||rc(function(){T||h.error&&h.error(Y)}))})}};return setTimeout(P,0),U});return d.hasValue=function(){return s},d.getValue=function(){return o},d}var ur=Ft;S(ur,r(r({},xt),{delete:function(i){var s=new ur(i,{addons:[]});return s.delete()},exists:function(i){return new ur(i,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(i){try{return I2(ur.dependencies).then(i)}catch{return rn(new ue.MissingAPI)}},defineClass:function(){function i(s){y(this,s)}return i},ignoreTransaction:function(i){return he.trans?rr(he.transless||Zt,i):i()},vip:xc,async:function(i){return function(){try{var s=_c(i.apply(this,arguments));return!s||typeof s.then!="function"?le.resolve(s):s}catch(o){return rn(o)}}},spawn:function(i,s,o){try{var d=_c(i.apply(o,s||[]));return!d||typeof d.then!="function"?le.resolve(d):d}catch(h){return rn(h)}},currentTransaction:{get:function(){return he.trans||null}},waitFor:function(i,s){var o=le.resolve(typeof i=="function"?ur.ignoreTransaction(i):i).timeout(s||6e4);return he.trans?he.trans.waitFor(o):o},Promise:le,debug:{get:function(){return Dt},set:function(i){u0(i)}},derive:I,extend:y,props:S,override:G,Events:Jl,on:ya,liveQuery:$0,extendObservabilitySet:Ks,getByKeyPath:V,setByKeyPath:Z,delByKeyPath:oe,shallowClone:Ee,deepClone:Me,getObjectDiff:Oc,cmp:Re,asap:J,minKey:ic,addons:[],connections:{get:ai.toArray},errnames:Te,dependencies:$s,cache:sr,semVer:y0,version:y0.split(".").map(function(i){return parseInt(i)}).reduce(function(i,s,o){return i+s/Math.pow(10,o*2)})})),ur.maxKey=ni(ur.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(ya(Bs,function(i){if(!ga){var s;s=new CustomEvent(fc,{detail:i}),ga=!0,dispatchEvent(s),ga=!1}}),addEventListener(fc,function(i){var s=i.detail;ga||Ac(s)}));function Ac(i){var s=ga;try{ga=!0,ya.storagemutated.fire(i),Cc(i,!0)}finally{ga=s}}var ga=!1,ba,jc=function(){};typeof BroadcastChannel<"u"&&(jc=function(){ba=new BroadcastChannel(fc),ba.onmessage=function(i){return i.data&&Ac(i.data)}},jc(),typeof ba.unref=="function"&&ba.unref(),ya(Bs,function(i){ga||ba.postMessage(i)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(i){if(!Ft.disableBfCache&&i.persisted){Dt&&console.debug("Dexie: handling persisted pagehide"),ba==null||ba.close();for(var s=0,o=ai.toArray();s<o.length;s++){var d=o[s];d.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(i){!Ft.disableBfCache&&i.persisted&&(Dt&&console.debug("Dexie: handling persisted pageshow"),jc(),Ac({all:new On(-1/0,[[]])}))}));function gb(i){return new Fl({add:i})}function bb(i){return new Fl({remove:i})}function xb(i,s){return new Fl({replacePrefix:[i,s]})}le.rejectionMapper=xs,u0(Dt);var Sb=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:b0,Dexie:Ft,Entity:S0,PropModification:Fl,RangeSet:On,add:gb,cmp:Re,default:Ft,liveQuery:$0,mergeRanges:li,rangesOverlap:B0,remove:bb,replacePrefix:xb});return r(Ft,Sb,{default:Ft}),Ft})})(Og);var TE=Og.exports;const Rd=zb(TE),Yv=Symbol.for("Dexie"),go=globalThis[Yv]||(globalThis[Yv]=Rd);if(Rd.semVer!==go.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Rd.semVer} and ${go.semVer}`);const{liveQuery:Xz,mergeRanges:Fz,rangesOverlap:Jz,RangeSet:Wz,cmp:e5,Entity:n5,PropModification:t5,replacePrefix:a5,add:r5,remove:l5,DexieYProvider:i5}=go;class zE extends go{constructor(){super("bpc");Ir(this,"plans");Ir(this,"videos");Ir(this,"scriptOverrides");Ir(this,"settings");Ir(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const en=new zE;function as(){return new Date().toISOString()}function Ng(e,n=""){const t=as();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}async function xi(){return(await en.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function Si(e){return en.plans.get(e)}async function kv(e,n,t){const a=Ag(),r={...Ng(a,e),version:"1.0",versionFamilyId:a,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{}};return await en.plans.put(r),r}function Dg(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),l=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${l+1}`}async function Kv(e,n){const t=Ag(),a={...e,id:t,createdAt:as(),updatedAt:as(),name:n.name,version:Dg(e.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:e.versionFamilyId??e.id,...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await en.plans.put(a),a}async function bo(e,n){const t=await en.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:as()};return await en.plans.put(a),a}function CE(){const e={};for(const n of ys){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function Ag(){return crypto.randomUUID()}const _E="zh";function x(e,n){return e[n]}function jg(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))jg(n);return Object.freeze(e)}const E=jg({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Vental 2027",en:"Vental 2027"}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},setupHint:{zh:"設定管理密碼",en:"Set the admin passcode"},unlockHint:{zh:"輸入管理密碼",en:"Enter the admin passcode"},passcode:{zh:"密碼",en:"Passcode"},set:{zh:"設定",en:"Set"},unlock:{zh:"解鎖",en:"Unlock"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong passcode; try again."},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{heading:{zh:"選擇使用者與計畫",en:"Choose a user and a plan"},chooseUser:{zh:"選擇使用者",en:"Choose a user"},newUser:{zh:"新增使用者",en:"New user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},create:{zh:"建立",en:"Create"},enter:{zh:"進入",en:"Sign in"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."},nameTaken:{zh:"這個名稱已經有了。",en:"That name already exists."},choosePlan:{zh:"選擇計畫與版本",en:"Choose a plan and version"},noPlans:{zh:"還沒有計畫。",en:"No plans yet."},newPlan:{zh:"開新計畫",en:"Start a new plan"},back:{zh:"回上一步",en:"Back"},adminHint:{zh:"這台裝置還沒有帳號。帳號由管理員建立。",en:"No accounts on this device yet. Accounts are created by the administrator."},adminEntry:{zh:"管理員設定",en:"Administrator setup"}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},planned:{zh:"施工中",en:"In the works"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"opportunity-analysis":{zh:"機會組合",en:"Combo"},"revenue-stream":{zh:"收入流",en:"Revenue"},bundling:{zh:"綑綁",en:"Bundle"},"component-price":{zh:"單價",en:"Price"},"gross-margin":{zh:"毛利",en:"Margin"},"price-change":{zh:"調價",en:"Chg"},"pricing-model":{zh:"收費模式",en:"Pricing"},"net-realization":{zh:"淨實現",en:"Realize"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function qu(){return en.users.toArray()}async function Lu(e){return en.users.get(e)}async function OE(e,n,t){await en.users.put(t!==void 0?{username:e,password:n,company:t}:{username:e,password:n})}async function NE(e,n){const t=await Lu(e);return t!==void 0&&t.password===n}async function DE(e,n){await en.users.update(e,{password:n})}async function AE(e,n){await en.users.update(e,{company:n})}function jE({lang:e,onLangChange:n,onStart:t,onAdminEntry:a}){var J;const[r,l]=X.useState("choose-user"),[u,f]=X.useState([]),[m,y]=X.useState(""),[w,b]=X.useState(""),[g,S]=X.useState(!1),[N,A]=X.useState(null),[I,_]=X.useState([]),[C,D]=X.useState(null),M=C!==null&&I.some(F=>F.id===C)?C:((J=I[0])==null?void 0:J.id)??null;X.useEffect(()=>{let F=!1;return(async()=>{const V=await qu();F||(f(V.map(Z=>Z.username)),y(Z=>{var oe;return Z===""?((oe=V[0])==null?void 0:oe.username)??"":Z}))})(),()=>{F=!0}},[]),X.useEffect(()=>{if(N===null)return;let F=!1;return(async()=>{const V=await xi();F||_(V.filter(Z=>Z.owner===void 0||Z.owner===N))})(),()=>{F=!0}},[N]);const G=()=>{(async()=>{const F=m!==""?m:u[0]??"";await NE(F,w)?(S(!1),b(""),A(F),l("choose-plan")):S(!0)})()},ne=r==="choose-user";return c.jsx("div",{className:"shell",children:c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[c.jsx("h1",{style:{margin:0},children:x(E.startup.heading,e)}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"startup-lang",children:[x(E.language,e),c.jsxs("select",{id:"startup-lang",value:e,onChange:F=>n(F.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]})]}),ne&&c.jsx("div",{"data-su-gate":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:8,maxWidth:360},children:u.length===0?c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"hint","data-su-admin-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:x(E.startup.adminHint,e)}),c.jsx("button",{type:"button","data-su-admin":!0,onClick:a,style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:x(E.startup.adminEntry,e)})]}):c.jsxs(c.Fragment,{children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.startup.chooseUser,e),c.jsx("select",{"data-su-user":!0,value:m,onChange:F=>{const V=F.currentTarget.value;y(V)},children:u.map(F=>c.jsx("option",{value:F,children:F},F))})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.startup.password,e),c.jsx("input",{"data-su-password":!0,type:"password",value:w,onChange:F=>{const V=F.currentTarget.value;b(V)},style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[c.jsx("button",{type:"button","data-su-enter":!0,onClick:G,style:{fontSize:12,padding:"4px 10px"},children:x(E.startup.enter,e)}),g&&c.jsx("span",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626"},children:x(E.startup.wrong,e)})]})]})}),r==="choose-plan"&&N!==null&&c.jsxs("div",{"data-su-choose-plan":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:8,maxWidth:480},children:[c.jsx("h2",{style:{fontSize:14,margin:0},children:x(E.startup.choosePlan,e)}),I.length===0&&c.jsx("p",{className:"hint","data-su-no-plans":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:x(E.startup.noPlans,e)}),I.map(F=>c.jsxs("button",{type:"button","data-su-plan-row":F.id,"aria-pressed":M===F.id,onClick:()=>D(F.id),style:{textAlign:"left",fontSize:13,padding:"8px 10px",border:`1px solid ${M===F.id?"#2563eb":"#e2e8f0"}`,borderRadius:8},children:[F.name,c.jsxs("span",{style:{marginLeft:8,fontSize:12,color:"#6b7280"},children:[x(E.version.label,e)," ",F.version??"—"]})]},F.id)),c.jsx("button",{type:"button","data-su-start":!0,disabled:M===null,onClick:()=>{M!==null&&t(N,M)},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 12px"},children:x(E.startup.enter,e)}),c.jsx("button",{type:"button","data-su-new-plan":!0,onClick:()=>t(N,null),style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:x(E.startup.newPlan,e)}),c.jsx("button",{type:"button","data-su-back":!0,onClick:()=>{A(null),l("choose-user")},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:x(E.startup.back,e)})]})]})})}const Rg="bpc.lang";function RE(e=Mg()){const n=(e==null?void 0:e.getItem(Rg))??"";return n==="zh"||n==="en"?n:_E}function ME(e,n=Mg()){try{n==null||n.setItem(Rg,e)}catch{}}function Mg(){return typeof localStorage>"u"?void 0:localStorage}const gs=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"opportunity-analysis",title:{zh:"市場機會與產品組合",en:"Market Opportunity and Bundling"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"revenue-stream",title:{zh:"收入流：誰付錢、付什麼",en:"Revenue Stream: Who Pays, and For What"},lessons:["s1.01-who-pays"],fields:["product.stream.1.name"]},{id:"bundling",title:{zh:"價值綑綁",en:"Bundling"},lessons:["s1.02-bundling"],fields:[]},{id:"component-price",title:{zh:"元件單價",en:"Price per Component"},lessons:["s1.02-bundling"],fields:["product.stream.1.element.mainProduct.price"]},{id:"gross-margin",title:{zh:"毛利率",en:"Gross Profit Margin"},lessons:["s1.03-margin-is-a-choice"],fields:["product.stream.1.element.mainProduct.grossMargin.1"]},{id:"price-change",title:{zh:"價格變動",en:"Price Change"},lessons:["s1.04-price-level-vs-trajectory"],fields:["product.stream.1.element.mainProduct.priceChange.2"]},{id:"pricing-model",title:{zh:"收費模式",en:"Pricing Model"},lessons:["s1.06-renewal-math","s1.07-renewal-leverage","s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"net-realization",title:{zh:"淨實現",en:"Net Realization"},lessons:["s1.05-net-realization","s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"],crossListedWith:"net-realization"}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],di=E.handouts.titles,rs=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:di[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:di[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:di[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:di[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:di[4]}];function Bg({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:l,onSave:u,onSaveAs:f}){const[m,y]=X.useState(!1),[w,b]=X.useState(!1),[g,S]=X.useState(""),[N,A]=X.useState("minor"),[I,_]=X.useState(""),[C,D]=X.useState(!1),[M,G]=X.useState(""),[ne,J]=X.useState(""),F=((l==null?void 0:l.preparedByName)??"")==="",V=()=>{S(n),A("minor"),_(""),G((l==null?void 0:l.preparedByName)??""),J((l==null?void 0:l.preparedByTitle)??""),b(!0)},Z=()=>{if(F){G((l==null?void 0:l.preparedByName)??""),J((l==null?void 0:l.preparedByTitle)??""),D(!0);return}u==null||u(),y(!0)},oe=a?"2px 8px":"4px 10px",Ee=a?6:8;return c.jsxs(c.Fragment,{children:[c.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Ee,flexWrap:"wrap",marginTop:a?0:12},children:[c.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:x(E.reporting.notFilled,e)}),c.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[x(E.version.label,e)," ",t??"—"]}),r!==void 0&&c.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[x(E.home.totalProgress,e)," ",r,"%"]}),c.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Ee,flexWrap:"nowrap",flex:"none"},children:[c.jsx("button",{type:"button","data-save-button":!0,onClick:Z,style:{fontSize:12,padding:oe},children:x(E.version.save,e)}),c.jsx("button",{type:"button","data-saveas-button":!0,onClick:V,style:{fontSize:12,padding:oe},children:x(E.version.saveAs,e)}),m&&c.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:x(E.version.saved,e)})]})]}),w&&c.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":x(E.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.version.planName,e),c.jsx("input",{"data-saveas-name":!0,value:g,onChange:De=>S(De.currentTarget.value),placeholder:x(E.version.planName,e),style:{marginTop:2}})]}),c.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[c.jsx("legend",{children:x(E.version.revisionKind,e)}),c.jsxs("label",{style:{marginRight:12},children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:N==="minor",onChange:()=>A("minor")})," ",x(E.version.minor,e)]}),c.jsxs("label",{children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:N==="major",onChange:()=>A("major")})," ",x(E.version.major,e)]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.version.note,e),c.jsx("input",{"data-saveas-note":!0,value:I,onChange:De=>_(De.currentTarget.value),placeholder:x(E.version.notePlaceholder,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.reporting.preparedBy,e),c.jsx("input",{"data-saveas-person-name":!0,value:M,onChange:De=>G(De.currentTarget.value),placeholder:x(E.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.planInfo.personTitle,e),c.jsx("input",{"data-saveas-person-title":!0,value:ne,onChange:De=>J(De.currentTarget.value),placeholder:x(E.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("p",{style:{fontSize:12,margin:0},children:[x(E.version.nextVersion,e),":"," ",c.jsx("strong",{"data-saveas-preview":!0,children:Dg(t,N)})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{f==null||f({name:g,kind:N,note:I,preparedByName:M,preparedByTitle:ne}),b(!1)},style:{fontSize:12,padding:oe},children:x(E.version.confirm,e)}),c.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>b(!1),style:{fontSize:12,padding:oe},children:x(E.version.cancel,e)})]})]}),C&&c.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":x(E.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsx("strong",{style:{fontSize:13},children:x(E.saveinfo.heading,e)}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:x(E.saveinfo.hint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.reporting.preparedBy,e),c.jsx("input",{"data-saveinfo-person-name":!0,value:M,onChange:De=>G(De.currentTarget.value),placeholder:x(E.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.planInfo.personTitle,e),c.jsx("input",{"data-saveinfo-person-title":!0,value:ne,onChange:De=>J(De.currentTarget.value),placeholder:x(E.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{u==null||u({preparedByName:M,preparedByTitle:ne}),D(!1),y(!0)},style:{fontSize:12,padding:oe},children:x(E.version.confirm,e)}),c.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>D(!1),style:{fontSize:12,padding:oe},children:x(E.version.cancel,e)})]})]})]})}const Ug="course-intro",Hg=e=>`module:${e}`,Hi=e=>`handout:${e}`,Md=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function qg(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function pr(e){return en.videos.get(e)}async function n0(e,n){await en.videos.put({unitId:e,url:n})}async function Pv(e,n){await en.videos.put({unitId:e,blob:n})}async function BE(e){await en.videos.delete(e)}async function Lg(e){var n;return(n=await en.scriptOverrides.get(e))==null?void 0:n.markdown}async function UE(e,n){await en.scriptOverrides.put({unitId:e,markdown:n})}async function Gv(e){await en.scriptOverrides.delete(e)}async function Yu(e){var n;return(n=await en.settings.get(e))==null?void 0:n.value}async function Vv(e,n){await en.settings.put({key:e,value:n})}async function HE(e){await en.settings.delete(e)}const qE=`---
id: s1.01-who-pays
session: 1
order: 1
title:
  zh: 誰付錢、付什麼
  en: Who Pays, and For What
drivers:
  - product.stream.1.name
runtimeMinutes: 5
learningOutcome:
  zh: 能把自己的業務切成正確的 revenue stream 與 element，並說明為什麼切錯會一路錯到企業價值
  en: Can split a business into the right revenue streams and bundle elements, and explain why a wrong split propagates all the way to enterprise value
selfCheck:
  question:
    zh: 一次性賣出的硬體，和每年收費的訂閱，應該怎麼放？
    en: How should one-time hardware sales and yearly subscriptions be placed?
  options:
    - zh: 放同一條 stream 的同一個 element，用平均合約期
      en: Same stream, same element, using an average contract term
    - zh: 放同一條 stream 的兩個 element，因為 contractTerm 綁在 element 上，一次性那一個填 1
      en: Same stream, two elements, because contractTerm sits on the element and the one-off sale is 1
    - zh: 只能選一種，模型不支援兩種合約期
      en: Pick one only, the model does not support two contract terms
  answerIndex: 1
  explanation:
    zh: contractTerm 是 stream 加 element 層級的欄位，接受 1 到 60 的整數月數（MODEL-SPEC §3.1）。1 是一次性銷售，收入只看當月新增數。大於 1 是期間合約，收入看安裝基數。這一欄綁在 element 上，所以同一條 stream 裡可以分開填。但同一條 stream 只能有一種大於 1 的合約期，1 不算在內。這一題是 1 加 12，所以放同一條 stream 的兩個 element 就對了。如果同時有 12 個月約和 24 個月約，拆成兩個 element 會被模型擋掉，只能拆成兩條 stream。填「平均」會讓兩種業務的收入都算錯。
    en: contractTerm sits on stream plus element and accepts any whole month from 1 to 60 (MODEL-SPEC §3.1). Use 1 for a one-off sale: its revenue reads that month's new adds only. Any term above 1 is a contract: its revenue reads the installed base. The field sits on the element, so one stream can carry two different entries. But a stream allows only one term above 1, and 1 does not count. This question pairs 1 with 12, so two elements in one stream is correct. A 12-month contract and a 24-month contract cannot share a stream even as two elements: the model rejects that, and you need two streams. An "average" term misprices both businesses.
---

## 一個錯誤的決定

一個團隊只做了一條收入線，名字填「智慧硬體」。

硬體一台 12,000 元，一次性賣出。訂閱服務每年 2,400 元。兩件事混在同一條線裡。

他們把 \`contractTerm\`（合約期，客戶一次買幾個月）填 6，覺得這樣「一半硬一半軟」。

模型第 5 年顯示年收入 1.9 億。實際開帳，訂閱收入只有數字的三分之一。

原因不在公式算錯。公式完全照輸入算。原因是這一條線把兩種完全不同的商業模式壓成一個合約期，而合約期決定了模型用哪個數量去乘單價。

## 這一欄在做什麼

\`product.stream.1.name\` 是文字欄。它不進任何公式。

但它決定一件事：這條線上的客戶，買的是什麼。

模型的結構是固定的三維矩陣。3 條收入流（\`RevenueStream\`，s1、s2、s3）、5 個通路（\`Channel\`）、3 個捆綁元素（\`BundleElement\`：\`mainProduct\`、\`service\`、\`thirdParty\`）。全部組合共 45 條收入線（MODEL-SPEC §1）。

你只有 3 個名字可以填。每個名字要對應一種「誰、買什麼、買多久」。

一個具體例子。假設你賣機台加年費：

- \`product.stream.1.name\` 填「機台（一次性）」，\`mainProduct\` 的 \`contractTerm\` 填 1。
- 年費是另一種付費行為，它需要自己的 \`contractTerm\` 填 12，所以它必須是同一條 stream 下的另一個 element，或是另一條 stream。

你不能把它們塞在同一個 element。因為 \`contractTerm\` 只有一個值。

## 它在模型裡接到哪裡

名稱本身不進公式。它決定公式套在哪裡。接線如下：

\`\`\`
product.stream.1.name → 決定 element 怎麼分組 → contractTerm / renewalRate 的適用範圍
→ 安裝基數 → 收入 → 毛利 → 自由現金流 → 企業價值
\`\`\`

逐條規則出處：

- 安裝基數：\`docs/MODEL-SPEC.md\` §2.2（續約，延遲是一個合約期 \`T\`）與 §2.3（基數累計）。
- 合約期切換：§3.1。\`contractTerm\` 等於 1 時，收入用「當月新增數」。大於 1 時，收入用「安裝基數」。
- 收入：§3.2。
- \`contractTerm\` 接受 1 到 60 的整數月數。0、負數、半個月、61 以上會被模型擋掉（§3.1）。原模型 v6.2 只收 1 和 12，其他值顯示 \`Term Error\`；本專案把可填範圍放寬成整數月，柵欄留著。

這是最關鍵的一點：同一個 \`contractTerm\` 套到兩種業務，其中一種一定錯。一次性銷售被當成訂閱，收入會低估。訂閱被當成一次性，收入會高估。

## 別人填多少

registry 對 \`product.stream.1.name\` 沒有 benchmark。這是文字欄，沒有別人填多少的問題。

Session 1 的 T1 registry 只有三個欄位有 benchmark 區間，而且全部標記為未驗證：\`renewalRate\`、\`grossMargin.1\`、\`priceChange.2\`。Session 2 與 Session 3 另有自己的三個以內，不在本節範圍。

所以這一節沒有參考數字給你抄。這一欄只能靠你自己想清楚業務結構。

## 三個常見錯誤

1. 用產品線的名字，不用付費行為的名字。後果：同一條線裡混了兩種合約期，收入從第 1 年就錯。
2. 三條 stream 只填一條，另外兩條留空但保留預設值。後果：45 條收入線裡有 30 條帶著預設值在跑，報表上看不出問題。
3. 名字填行銷口號，例如「核心解決方案」。後果：三個月後你自己都不知道這條線包含哪些 element，改不動。

## 動手做

把你的業務寫成三行，一行一個 element。每行寫三件事：誰付錢、付什麼、買多久（填幾個月，1 到 60）。

然後檢查有沒有一行同時出現兩種「買多久」。

如果兩個「買多久」都大於 1，拆成兩個 element 救不了，模型會擋掉，只能拆成兩條 stream。如果其中一個是 1，也就是一次性銷售，同一條 stream 的兩個 element 就可以。改完看第 1 年與第 5 年的總收入差多少。一次性業務占比越高，你原本錯得越多。

## 自我檢測

一次性賣出的硬體，和每年收費的訂閱，應該怎麼放？

- 放同一條 stream 的同一個 element，用平均合約期
- 放同一條 stream 的兩個 element，因為 contractTerm 綁在 element 上
- 只能選一種，模型不支援兩種合約期

答案：第二個。

\`contractTerm\` 是 stream 加 element 層級的欄位，接受 1 到 60 的整數月數（MODEL-SPEC §3.1）。1 是一次性銷售，大於 1 是期間合約。這一欄綁在 element 上，所以同一條 stream 裡可以分開填。但同一條 stream 只能有一種大於 1 的合約期，1 不算在內。這一題是 1 加 12，所以兩個 element 同一條 stream 就對了。12 個月約和 24 個月約不能塞在同一條 stream，拆成兩個 element 也一樣會被擋掉，那種情況要拆成兩條 stream。填「平均」會讓兩種業務的收入都算錯。
`,LE=`---
id: s1.02-bundling
session: 1
order: 2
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
`,YE=`---
id: s1.03-margin-is-a-choice
session: 1
order: 3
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
`,kE=`---
id: s1.04-price-level-vs-trajectory
session: 1
order: 4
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
`,KE=`---
id: s1.05-net-realization
session: 1
order: 5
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
`,PE=`---
id: s1.06-renewal-math
session: 1
order: 6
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
`,GE=`---
id: s1.07-renewal-leverage
session: 1
order: 7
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
`,VE=`---
id: s1.08-rd-investment
session: 1
order: 8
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
`,$E=`---
id: s1.09-team-and-span
session: 1
order: 9
title:
  zh: 團隊規模與管理幅度
  en: Team Size and Span of Control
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
`,QE=`---
id: s1.10-service-cost-to-serve
session: 1
order: 10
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
`,IE=`---
id: s1.11-opportunity-analysis
session: 1
order: 11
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
`,ZE=`---
id: s1.12-pricing-model
session: 1
order: 12
title:
  zh: 收費模式：合約期與回購率
  en: Charging Model: Contract Term and Renewal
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
`,XE=`---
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
`,FE=`---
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
`,JE=`---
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
`,WE=`---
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
`,eT=`---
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
`,nT=`---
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
`,tT=`---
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
`,aT=`---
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
`,rT=`---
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
`,lT=`---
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
`,iT=`---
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
`,sT=`---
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
`,uT=`---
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
`,oT=`---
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
`,cT=`---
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
`,fT=`---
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
`;function dT(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function ku(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Bd=/^([^:]+):\s*(.*)$/;function Yg(e,n,t){return e[n].text.startsWith("- ")?mT(e,n,t):hT(e,n,t)}function hT(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const l=Bd.exec(e[r].text);if(!l)break;const u=l[1].trim();if(l[2]!==""){a[u]=ku(l[2]),r+=1;continue}const f=e[r+1];if(f&&f.indent>t){const[m,y]=Yg(e,r+1,f.indent);a[u]=m,r=y}else a[u]="",r+=1}return[a,r]}function mT(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const l=e[r].text.slice(2).trim(),u=Bd.exec(l);if(!u){a.push(ku(l)),r+=1;continue}const f={[u[1].trim()]:ku(u[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const y=Bd.exec(e[r].text);if(!y)break;f[y[1].trim()]=ku(y[2]),r+=1}a.push(f)}return[a,r]}function vT(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=Yg(dT(n[1]),0,0),a=f=>typeof f=="string"?f:"",r=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},l=f=>{const m=a(f),y=Number(m);return m!==""&&Number.isFinite(y)?y:0},u=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:l(t.session),order:l(t.order),title:r(t.title),drivers:u(t.drivers),runtimeMinutes:l(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const pT=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":qE,"../../content/s1-product/s1.02-bundling.mdx":LE,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":YE,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":kE,"../../content/s1-product/s1.05-net-realization.mdx":KE,"../../content/s1-product/s1.06-renewal-math.mdx":PE,"../../content/s1-product/s1.07-renewal-leverage.mdx":GE,"../../content/s1-product/s1.08-rd-investment.mdx":VE,"../../content/s1-product/s1.09-team-and-span.mdx":$E,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":QE,"../../content/s1-product/s1.11-opportunity-analysis.mdx":IE,"../../content/s1-product/s1.12-pricing-model.mdx":ZE,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":XE,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":FE,"../../content/s2-gtm/s2.03-sales-ramp.mdx":JE,"../../content/s2-gtm/s2.04-channel-discount.mdx":WE,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":eT,"../../content/s2-gtm/s2.06-marketing-floor.mdx":nT,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":tT,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":aT,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":rT,"../../content/s3-mgmt/s3.02-span-of-control.mdx":lT,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":iT,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":sT,"../../content/s3-mgmt/s3.05-depreciation.mdx":uT,"../../content/s3-mgmt/s3.06-discount-rate.mdx":oT,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":cT,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":fT}),t0=Object.values(pT).map(vT).sort((e,n)=>e.session-n.session||e.order-n.order);function Ud(e){return t0.filter(n=>n.session===e)}const yT=new Map(t0.map(e=>[e.id,e.session]));function gT(e,n){const t=e[n];return t==="read"||t==="done"}const xo={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},bT={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function qi(e,n){const t=bT[e];return t?x(t,n):e}const xT=(()=>{const e=new Map;for(const n of gs)for(const t of n.items)for(const a of t.fields){const r=e.get(a)??[];for(const l of t.lessons)r.includes(l)||r.push(l);e.set(a,r)}return e})();function ST(e){return xT.get(e)??[]}function Hd(e){const n=yT.get(e);if(n!==1&&n!==2&&n!==3)return;const a=Ud(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function wT(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const l=e.lessons.every(m=>gT(n.progress,m));return{status:l&&a===t?"done":a>0||l?"partial":"todo",filled:a,total:t,planned:r}}function qd(e){const n=e.filter(t=>!t.progress.planned).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function $v(e){return!e.progress.planned&&e.item.crossListedWith===void 0}function a0(e,n){const t=e.map(m=>{const y=m.items.map(b=>({item:b,progress:wT(b,n),target:b.lessons.length>0?Hd(b.lessons[0]):void 0})),w=y.filter($v);return{section:m,rows:y,done:w.filter(b=>b.progress.status==="done").length,total:w.length}}),a=t.flatMap(m=>m.rows).filter($v),r=a.filter(m=>m.progress.status==="done").length,l=a.length,u=l===0?0:Math.round(r/l*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:l,overallPct:u,next:f}}const ET={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},Li={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},vf={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},TT=E.menu.abbr;function zT(e,n){const t=TT[e.id];return x(t??e.title,n)}const CT={flex:"0 0 auto",alignSelf:"stretch",display:"inline-flex",alignItems:"center",padding:"0 10px",borderRadius:8,color:"#ffffff",fontSize:12,whiteSpace:"nowrap"},_T={template:"#4f46e5",course:"#0f766e",stream:"#b45309"},OT={product:1,gtm:2,operation:3};function NT({activeSectionId:e,currentSession:n,progress:t,values:a,streams:r,lang:l,onJump:u,onSelectSection:f}){const[m,y]=X.useState(e);X.useEffect(()=>{y(e)},[e]);const w=a0(gs,{progress:t,values:a}),b=w.sections.find(A=>A.section.id===m)??w.sections[0],g=A=>{f!==void 0?f(A):y(A)},S=A=>c.jsx("span",{"data-status-dot":!0,"aria-label":qi(A,l),style:{background:xo[A]??xo.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}}),N=(A,I)=>c.jsx("div",{"data-layer":A,children:c.jsxs("div",{"data-layer-row":!0,style:ET,children:[c.jsx("span",{style:{...CT,background:_T[A]},children:x(E.menu.layers[A],l)}),I]})});return c.jsxs("nav",{className:"menu-layers","data-menu-layers":!0,"aria-label":x(E.menu.navAria,l),children:[N("template",w.sections.map(A=>{const I=qd(A.rows),_=OT[A.section.id]===n;return c.jsxs("button",{type:"button","aria-current":_?"true":void 0,onClick:()=>g(A.section.id),style:Li,children:[S(I),c.jsx("span",{style:vf,children:x(A.section.title,l)})]},A.section.id)})),N("course",b.rows.map(A=>{const I=A.item.lessons.length>0?Hd(A.item.lessons[0]):void 0,_=A.progress.planned||I===void 0;return c.jsxs("button",{type:"button",disabled:_,"aria-label":`${x(A.item.title,l)}：${qi(A.progress.status,l)}`,onClick:()=>{I!==void 0&&u(I)},style:{...Li,opacity:_?.55:1},children:[S(A.progress.status),c.jsxs("span",{style:vf,children:[zT(A.item,l),A.progress.planned&&c.jsxs("span",{className:"menu-planned",children:[" ",x(E.menu.planned,l)]})]})]},A.item.id)})),N("stream",r.map(A=>c.jsxs("button",{type:"button",disabled:A.locked===!0,"aria-label":`${x(E.bundling.streamTab,l).replace("{n}",String(A.index))}：${qi(A.complete?"done":"todo",l)}`,onClick:()=>{const I=Hd("s1.11-opportunity-analysis");I!==void 0&&u(I)},style:{...Li,opacity:A.locked?.55:1},children:[S(A.complete?"done":"todo"),c.jsx("span",{style:vf,children:x(E.bundling.streamTab,l).replace("{n}",String(A.index))})]},A.index)))]})}const DT=["kpi","projection","investment","customers","funding"],Fr={...Li,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},hi={...Li,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},mu={display:"flex",flexDirection:"column",gap:6,marginTop:6},AT={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function jT({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:l,planInfo:u,plansList:f,onSave:m,onSaveAs:y,onSwitchPlan:w,onNewPlan:b,mediaHasVideo:g,mediaHasHandout:S,onPlayVideo:N,onOpenHandout:A,onOpenAdmin:I,onOpenReport:_,companyName:C,disclaimer:D}){const M=a0(gs,{progress:e,values:n}),G=x(E.home.title,a),ne=x(E.home.title,a==="zh"?"en":"zh"),[J,F]=X.useState({}),[V,Z]=X.useState(!1),[oe,Ee]=X.useState(""),De=se=>J[se]===!0,Vn=se=>{F(W=>({...W,[se]:!(W[se]??!1)}))};return c.jsxs("div",{className:"shell menu-shell",children:[c.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[c.jsx("span",{className:"shell-brand",children:x(E.brand,a)}),c.jsx("span",{className:"header-spacer"}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[x(E.language,a),c.jsxs("select",{id:"menu-lang",value:a,onChange:se=>r==null?void 0:r(se.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]})]}),c.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":G,children:[M.sections.map(se=>{const W=`course:${se.section.id}`,ye=De(W);return c.jsxs("div",{"data-nav-id":W,"data-nav-expanded":ye?"true":"false",children:[c.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Vn(W),style:Fr,children:[c.jsxs("span",{style:{fontWeight:700},children:[x(se.section.title,a)," ",c.jsx("span",{className:"shell-brand-en",children:x(se.section.title,a==="zh"?"en":"zh")})]}),c.jsx("span",{"data-section-status":!0,style:{...AT,background:xo[qd(se.rows)]??"#cbd5e1",color:"#ffffff"},children:qi(qd(se.rows),a)}),c.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",se.done," / ",se.total,"）"]})]}),ye&&c.jsx("div",{"data-nav-children":!0,style:mu,children:se.rows.map(me=>c.jsx(RT,{row:me,lang:a,onOpenItem:t},me.item.id))})]},W)}),c.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>l==null?void 0:l("simulation"),style:Fr,children:x(E.tools.simulation,a)}),c.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":De("reporting")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Vn("reporting"),style:Fr,children:c.jsx("span",{style:{fontWeight:700},children:x(E.tools.reporting,a)})}),De("reporting")&&c.jsx("div",{"data-nav-children":!0,style:mu,children:DT.map(se=>c.jsx("button",{type:"button","data-nav-id":`report:${se}`,onClick:()=>_==null?void 0:_(se),style:hi,children:x(E.reports[se],a)},se))})]}),c.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":De("videos")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Vn("videos"),style:Fr,children:c.jsx("span",{style:{fontWeight:700},children:x(E.downloads.videoHeading,a)})}),De("videos")&&c.jsxs("div",{"data-nav-children":!0,style:mu,children:[c.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":g!=null&&g.intro?void 0:"true",disabled:!(g!=null&&g.intro),onClick:()=>N==null?void 0:N("course-intro"),style:{...hi,opacity:g!=null&&g.intro?1:.55},children:x(E.teaching.videoTemplate,a)}),rs.map((se,W)=>{var me;const ye=((me=g==null?void 0:g.modules)==null?void 0:me[se.id])??!1;return c.jsx("button",{type:"button","data-nav-id":`video:module:${se.id}`,"data-video-module-slot":se.id,"data-nav-dim":ye?void 0:"true",disabled:!ye,onClick:()=>N==null?void 0:N(`module:${se.id}`),style:{...hi,opacity:ye?1:.55},children:x(E.downloads.videoSlot,a).replace("{n}",String(W+1))},se.id)})]})]}),c.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":De("scripts")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Vn("scripts"),style:Fr,children:c.jsx("span",{style:{fontWeight:700},children:x(E.downloads.scriptHeading,a)})}),De("scripts")&&c.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:mu,children:rs.map((se,W)=>S!=null&&S[se.id]?c.jsxs("button",{type:"button","data-handout-override":se.id,onClick:()=>A==null?void 0:A(se.id),style:{...hi},children:[W+1,". ",x(se.title,a)]},se.id):c.jsxs("a",{"data-handout-id":se.id,href:`./handouts/${se.file}`,download:!0,style:{...hi,textDecoration:"none"},children:[W+1,". ",x(se.title,a)]},se.id))})]}),c.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>I==null?void 0:I(),style:Fr,children:x(E.admin.entry,a)})]}),c.jsxs("main",{className:"shell-main menu-main",children:[c.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:c.jsxs("h1",{style:{margin:0},children:[G," ",c.jsx("span",{className:"shell-brand-en",children:ne})]})}),C!==void 0&&C!==""&&c.jsx("p",{"data-company-name":!0,style:{margin:"2px 0 0",fontSize:13,fontWeight:600},children:C}),u!==void 0&&c.jsx(Bg,{lang:a,name:u.name,version:u.version,progressPct:M.overallPct,completion:{preparedByName:u.preparedByName,preparedByTitle:u.preparedByTitle},onSave:m,onSaveAs:y}),f!==void 0&&f.length>0&&c.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":x(E.version.plansHeading,a),children:[c.jsx("h2",{style:{fontSize:16},children:x(E.version.plansHeading,a)}),c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:6,maxWidth:480},children:[f.map(se=>c.jsxs("div",{"data-plan-row":!0,"data-plan-current":se.id===(u==null?void 0:u.id)?"true":void 0,style:{display:"flex",alignItems:"center",gap:8,border:"1px solid #e2e8f0",borderRadius:8,padding:"6px 10px",background:se.id===(u==null?void 0:u.id)?"#f8fafc":"#ffffff"},children:[c.jsxs("span",{style:{flex:"1 1 auto",minWidth:0,display:"flex",flexDirection:"column",gap:2},children:[c.jsxs("span",{style:{whiteSpace:"normal"},children:[se.name!==""?se.name:x(E.reporting.notFilled,a),se.id===(u==null?void 0:u.id)&&c.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:x(E.version.current,a)})]}),c.jsxs("span",{style:{fontSize:12,color:"#6b7280",display:"flex",gap:10,flexWrap:"wrap"},children:[c.jsxs("span",{"data-plan-usage":!0,children:[x(E.version.usage,a),":"," ",se.versionNote!==void 0&&se.versionNote!==""?se.versionNote:x(E.reporting.notFilled,a)]}),c.jsxs("span",{"data-plan-completedby":!0,children:[x(E.version.completedBy,a),":"," ",se.preparedByName!==void 0&&se.preparedByName!==""?se.preparedByName:x(E.reporting.notFilled,a)]})]})]}),c.jsxs("span",{style:{flex:"none",fontSize:12,color:"#6b7280"},children:[x(E.version.label,a)," ",se.version??"—",se.updatedAt!==void 0&&` · ${se.updatedAt.slice(0,10)}`]}),se.id!==(u==null?void 0:u.id)&&c.jsx("button",{type:"button","data-plan-open":se.id,onClick:()=>w==null?void 0:w(se.id),style:{flex:"none",fontSize:12,padding:"2px 8px"},children:x(E.version.open,a)})]},se.id)),c.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>Z(!0),style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:x(E.version.newPlan,a)})]}),V&&c.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":x(E.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.version.planName,a),c.jsx("input",{"data-newplan-name":!0,value:oe,onChange:se=>Ee(se.currentTarget.value),placeholder:x(E.version.planName,a),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:oe.trim()==="",onClick:()=>{b==null||b(oe.trim()),Z(!1),Ee("")},style:{fontSize:12,padding:"4px 10px"},children:x(E.version.create,a)}),c.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{Z(!1),Ee("")},style:{fontSize:12,padding:"4px 10px"},children:x(E.version.cancel,a)})]})]})]}),c.jsxs("p",{style:{marginTop:16},children:[x(E.home.totalProgress,a)," ",c.jsxs("strong",{children:[M.overallPct,"%"]}),x(E.home.doneOf,a).replace("{done}",String(M.overallDone)).replace("{total}",String(M.overallTotal))]}),c.jsx("div",{role:"progressbar","aria-label":x(E.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":M.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:c.jsx("div",{style:{width:`${M.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),c.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24,maxWidth:720},children:[c.jsx("h2",{style:{fontSize:16},children:x(E.disclaimer.heading,a)}),c.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:D??Md})]})]}),c.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[c.jsx("span",{children:x(E.home.footer,a)}),c.jsx("span",{"data-footer-copyright":!0,children:x(E.home.copyright,a)})]})]})}function RT({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:l}=e,u=r.planned||l===void 0,f=r.planned?x(E.menu.planned,n):r.total>0?x(E.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return c.jsxs("button",{type:"button","data-item-row":!0,disabled:u,"aria-label":`${x(a.title,n)}：${qi(r.status,n)}`,onClick:()=>{l!==void 0&&t(l)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:u?.55:1},children:[c.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:xo[r.status]??"#cbd5e1",flex:"none"}}),c.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:x(a.title,n)}),f!==""&&c.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:f})]})}function MT(){const e=new Set,n=[];for(const t of gs)for(const a of t.items)for(const r of a.lessons)e.has(r)||(e.add(r),n.push({unitId:r,title:a.title}));return n}const Qv=MT(),Iv=rs.map(e=>e.id);function BT({lang:e,onBack:n,onChanged:t}){const[a,r]=X.useState("locked"),[l,u]=X.useState(""),[f,m]=X.useState(!1),[y,w]=X.useState(!1),[b,g]=X.useState({}),[S,N]=X.useState(null),[A,I]=X.useState({}),[_,C]=X.useState([]),[D,M]=X.useState(""),[G,ne]=X.useState(""),[J,F]=X.useState("");X.useEffect(()=>{let ie=!1;return(async()=>{const we=await Yu("admin.passcode");if(ie)return;r(we===void 0?"setup":"locked"),w(!0);const Ce={};for(const ut of Qv){const Ja=await Lg(ut.unitId);Ja!==void 0&&(Ce[ut.unitId]=Ja)}ie||g(Ce);const st={};for(const ut of Iv)st[ut]=await pr(Hi(ut))!==void 0;ie||I(st);const $n=await Yu("disclaimer");ie||N($n??Md),ie||C(await qu())})(),()=>{ie=!0}},[]);const V=()=>{t==null||t()},Z=()=>{l!==""&&(async()=>(await Vv("admin.passcode",l),u(""),r("open")))()},oe=()=>{(async()=>{const ie=await Yu("admin.passcode");ie!==void 0&&ie===l?(u(""),m(!1),r("open")):m(!0)})()},Ee=(ie,we)=>{we!==""&&(async()=>(await n0(ie,we),V()))()},De=(ie,we)=>{(async()=>(await Pv(ie,we),V()))()},Vn=(ie,we)=>{(async()=>(we===""?await Gv(ie):await UE(ie,we),g(Ce=>({...Ce,[ie]:we})),V()))()},se=ie=>{(async()=>(await Gv(ie),g(we=>{const Ce={...we};return delete Ce[ie],Ce}),V()))()},W=()=>{S===null||S===""||(async()=>(await Vv("disclaimer",S),V()))()},ye=()=>{(async()=>(await HE("disclaimer"),N(Md),V()))()},me=(ie,we)=>{(async()=>(await Pv(Hi(ie),we),I(Ce=>({...Ce,[ie]:!0})),V()))()},Me=ie=>{(async()=>(await BE(Hi(ie)),I(we=>({...we,[ie]:!1})),V()))()},Be=(ie,we)=>{(async()=>(await DE(ie,we),V()))()},Nt=()=>{D===""||G===""||(async()=>(await OE(D,G,J===""?void 0:J),C(await qu()),M(""),ne(""),F("")))()},it=(ie,we)=>{(async()=>(await AE(ie,we),C(await qu())))()};return c.jsx("div",{className:"shell",children:c.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[c.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[c.jsx("h1",{style:{margin:0},children:x(E.admin.title,e)}),c.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:x(E.home.backToMenu,e)})]}),y&&a!=="open"&&c.jsxs("div",{"data-admin-setup":a==="setup"?"true":void 0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:8,maxWidth:360},children:[c.jsx("p",{style:{fontSize:12,margin:0},children:x(a==="setup"?E.admin.setupHint:E.admin.unlockHint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[x(E.admin.passcode,e),c.jsx("input",{"data-admin-passcode":!0,type:"password",value:l,onChange:ie=>{const we=ie.currentTarget.value;u(we)},style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[c.jsx("button",{type:"button","data-admin-set":a==="setup"?"true":void 0,"data-admin-unlock-button":a==="locked"?"true":void 0,onClick:a==="setup"?Z:oe,style:{fontSize:12,padding:"4px 10px"},children:x(a==="setup"?E.admin.set:E.admin.unlock,e)}),f&&c.jsx("span",{"data-admin-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626"},children:x(E.admin.wrong,e)})]})]}),a==="open"&&c.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{"data-admin-disclaimer-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:x(E.admin.disclaimerHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:x(E.admin.disclaimerHint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[c.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:S??"",onChange:ie=>N(ie.currentTarget.value),style:{fontSize:12}}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:S===null||S==="",onClick:W,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:x(E.admin.saveDisclaimer,e)}),c.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:ye,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:x(E.admin.resetDisclaimer,e)})]})]})]}),c.jsxs("section",{"data-admin-intro-row":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:x(E.admin.courseIntro,e)}),c.jsx(UT,{lang:e,onSaved:V})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:x(E.admin.moduleVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Iv.map((ie,we)=>c.jsx(HT,{handoutId:ie,index:we+1,lang:e,hasPdf:A[ie]??!1,onPdf:Ce=>me(ie,Ce),onClearPdf:()=>Me(ie),onSaved:V},ie))})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:x(E.admin.lessonVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Qv.map(ie=>c.jsx(LT,{lesson:ie,lang:e,override:b[ie.unitId]??"",onUrl:we=>Ee(ie.unitId,we),onUpload:we=>De(ie.unitId,we),onSaveOverride:we=>Vn(ie.unitId,we),onClearOverride:()=>se(ie.unitId)},ie.unitId))})]}),c.jsxs("section",{"data-admin-users":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:x(E.admin.usersHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:x(E.admin.usersHint,e)}),c.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[c.jsx("input",{"data-admin-user-new-name":!0,value:D,placeholder:x(E.admin.userNewName,e),onChange:ie=>M(ie.currentTarget.value),style:{flex:"1 1 120px",minWidth:120}}),c.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:G,placeholder:x(E.admin.userNewPassword,e),onChange:ie=>ne(ie.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("input",{"data-admin-user-new-company":!0,value:J,placeholder:x(E.admin.userNewCompany,e),onChange:ie=>F(ie.currentTarget.value),style:{flex:"1 1 160px",minWidth:160}}),c.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:D===""||G==="",onClick:Nt,style:{fontSize:12,padding:"4px 8px"},children:x(E.admin.userNewCreate,e)})]}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:_.map(ie=>c.jsx(qT,{username:ie.username,company:ie.company??"",lang:e,onReset:Be,onCompany:it},ie.username))})]})]})]})})}function UT({lang:e,onSaved:n}){const[t,a]=X.useState("");return c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[x(E.admin.videoUrl,e),c.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),c.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await n0(Ug,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:x(E.admin.saveUrl,e)})]})}function HT({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:l,onSaved:u}){const[f,m]=X.useState("");return c.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsxs("span",{style:{flex:"none"},children:[n,". ",x(E.downloads.videoSlot,t).replace("{n}",String(n))]}),c.jsx("input",{"data-admin-module-url":e,value:f,placeholder:x(E.admin.videoUrl,t),onChange:y=>m(y.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),c.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{f!==""&&(async()=>(await n0(Hg(e),f),m(""),u()))()},style:{fontSize:12,padding:"4px 10px"},children:x(E.admin.saveUrl,t)}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[x(E.admin.uploadPdf,t),c.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:y=>{var b;const w=(b=y.currentTarget.files)==null?void 0:b[0];w!==void 0&&r(w)}})]}),a&&c.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:l,style:{fontSize:12,padding:"4px 8px"},children:x(E.admin.clear,t)})]})}function qT({username:e,company:n,lang:t,onReset:a,onCompany:r}){const[l,u]=X.useState(""),[f,m]=X.useState(n);return c.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsx("span",{style:{flex:"none",minWidth:120},children:e}),c.jsx("input",{"data-admin-user-company":e,value:f,placeholder:x(E.admin.userNewCompany,t),onChange:y=>m(y.currentTarget.value),onBlur:()=>r(e,f),style:{flex:"1 1 160px",minWidth:160}}),c.jsx("input",{type:"password","data-admin-user-password":e,value:l,placeholder:x(E.admin.newPassword,t),onChange:y=>u(y.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-user-reset":e,disabled:l==="",onClick:()=>{a(e,l),u("")},style:{fontSize:12,padding:"4px 8px"},children:x(E.admin.resetPassword,t)})]})}function LT({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:l,onClearOverride:u}){const[f,m]=X.useState(""),[y,w]=X.useState(null),b=y??t,g=y!==null&&y!==t;return c.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[c.jsx("strong",{style:{fontSize:12},children:x(e.title,n)}),c.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[c.jsx("span",{style:{flex:"none"},children:x(E.admin.videoUrl,n)}),c.jsx("input",{"data-admin-lesson-url":e.unitId,value:f,onChange:S=>m(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{f!==""&&(a(f),m(""))},style:{fontSize:12,padding:"4px 8px"},children:x(E.admin.saveUrl,n)}),c.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[x(E.admin.upload,n),c.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:S=>{var A;const N=(A=S.currentTarget.files)==null?void 0:A[0];N!==void 0&&r(N)}})]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[x(E.admin.scriptOverride,n),c.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:x(E.admin.overrideHint,n)}),c.jsx("textarea",{"data-admin-override":e.unitId,value:b,rows:3,onChange:S=>w(S.currentTarget.value),style:{fontSize:12}})]}),c.jsxs("div",{style:{display:"flex",gap:6},children:[c.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!g,onClick:()=>{l(b),w(null)},style:{fontSize:12,padding:"4px 8px"},children:x(E.admin.saveOverride,n)}),t!==""&&c.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{u(),w(null)},style:{fontSize:12,padding:"4px 8px"},children:x(E.admin.clear,n)})]})]})}const YT="modulepreload",kT=function(e,n){return new URL(e,n).href},Zv={},KT=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const u=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=Promise.allSettled(t.map(y=>{if(y=kT(y,a),y in Zv)return;Zv[y]=!0;const w=y.endsWith(".css"),b=w?'[rel="stylesheet"]':"";if(!!a)for(let N=u.length-1;N>=0;N--){const A=u[N];if(A.href===y&&(!w||A.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${b}`))return;const S=document.createElement("link");if(S.rel=w?"stylesheet":YT,w||(S.as="script"),S.crossOrigin="",S.href=y,m&&S.setAttribute("nonce",m),document.head.appendChild(S),w)return new Promise((N,A)=>{S.addEventListener("load",N),S.addEventListener("error",()=>A(new Error(`Unable to preload CSS for ${y}`)))})}))}function l(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return r.then(u=>{for(const f of u||[])f.status==="rejected"&&l(f.reason);return n().catch(l)})},PT=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),GT=async e=>(await KT(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function VT(e=PT,n=GT){let t=null,a=!1,r=!1,l=0,u=0;const f=new Map,m=S=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${S}); falling back to main-thread computation. The UI may stall on large projections.`))},y=S=>{a=!0,m(S)},w=()=>{if(a)return null;if(t!==null)return t;try{const S=e();return S.onmessage=N=>{const A=N.data;if(typeof(A==null?void 0:A.id)!="number")return;const I=f.get(A.id);I&&(f.delete(A.id),A.ok&&A.result!==void 0?I.resolve(A.result):I.reject(new Error(A.error??"engine.worker: unknown failure")))},S.onerror=N=>{y(typeof N=="object"&&N!==null&&"message"in N?String(N.message):"onerror");const A=[...f.values()];f.clear(),t=null;for(const I of A)I.reject(new Error("engine.worker: worker terminated during computation"))},t=S,S}catch(S){return y(S instanceof Error?S.message:String(S)),null}};return{computeProjection:S=>{const N=++l,I=(async()=>{const _=w();return _!==null?new Promise((C,D)=>{f.set(N,{resolve:C,reject:D}),_.postMessage({id:N,inputs:S})}):n(S)})();return Object.defineProperty(I,"requestId",{value:N,enumerable:!1}),I},terminateWorker(){const S=t;t=null;const N=[...f.values()];f.clear();for(const A of N)A.reject(new Error("engine.worker: client terminated"));try{S==null||S.terminate()}catch{}},get usingFallback(){return a},tryApply:S=>S<=u?!1:(u=S,!0)}}let pf=null;function $T(){return pf===null&&(pf=VT()),pf}const QT=250;function IT(e){const n=e.delayMs??QT;let t=null,a=0,r=0,l=!1;const u=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;r=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!l&&r===f&&e.publish(m,f)},m=>{!l&&r===f&&e.fail(m,f)})};return{schedule(){l=!1,t!==null&&clearTimeout(t),t=setTimeout(u,n)},flush(){t!==null&&u()},cancel(){l=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const ZT={result:null,loading:!1,error:null};function XT(e,n=$T()){let t=ZT;const a=new Set;let r=null;const l=m=>{t=m;for(const y of a)y()},u=n,f=IT({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const y=u.computeProjection(m);try{const w=await y;return u.tryApply(y.requestId)?w:null}catch(w){throw l({...t,loading:!1,error:FT(w)}),w}},publish:m=>{l(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{l({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&l({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function FT(e){return e instanceof Error?e.message:String(e)}function r0(e){const n=X.useMemo(()=>XT(),[]);X.useEffect(()=>()=>n.dispose(),[n]);const t=X.useMemo(()=>JSON.stringify(e),[e]);X.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=X.useCallback(l=>n.subscribe(l),[n]),r=X.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Vt({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:l,hint:u}){const f=[a?r:void 0,u!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return c.jsxs(c.Fragment,{children:[c.jsx("button",{type:t,className:["touch-target",l].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),u!==void 0&&c.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:u})]})}const So=1,Ld=3,Yd="s1.11-opportunity-analysis",Qo=["mainProduct","service","thirdParty"],l0=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],JT=[...new Set(l0.flatMap(e=>[...e.elementFields]))],WT=[...new Set(l0.flatMap(e=>[...e.streamFields??[]]))];function ez(e){return e.startsWith("product.stream.")}function vu(e){return e!==null&&typeof e=="object"?e:{}}function yf(e){return typeof e=="string"?e:void 0}function gf(e){const n=vu(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(Ld,Math.max(So,n.streamCount)):So,a=vu(n.streamWhy),r={1:"",2:"",3:""};for(const f of["1","2","3"]){const m=yf(a[f]);m!==void 0&&(r[f]=m)}const l=vu(n.elements),u={};for(const f of Qo){const m=vu(l[f]);u[f]={used:m.used!==!1,name:yf(m.name),why:yf(m.why)}}return{streamCount:t,streamWhy:r,elements:u}}function kg(e,n){var a,r;const t=(r=(a=e==null?void 0:e.elements[n])==null?void 0:a.name)==null?void 0:r.trim();return t!==void 0&&t.length>0?t:void 0}function Xv(e,n,t){const a=Qo.filter(r=>n.elements[r].used);if(a.length===0)return!1;for(const r of WT){const l=`product.stream.${String(e)}.${r}`;if(t[l]===void 0)return!1}for(const r of a)for(const l of JT){const u=`product.stream.${String(e)}.element.${r}.${l}`;if(t[u]===void 0)return!1}return!0}function Kg(e){const[n,t]=X.useState(()=>gf(void 0)),[a,r]=X.useState(!0),l=X.useRef(Promise.resolve());X.useEffect(()=>{let f=!0;return r(!0),Si(e).then(m=>{f&&(t(gf(m==null?void 0:m.bundling)),r(!1))}).catch(()=>{f&&r(!1)}),()=>{f=!1}},[e]);const u=X.useCallback(f=>{const m=gf(f);t(m),l.current=l.current.then(()=>bo(e,{bundling:m}))},[e]);return{bundling:n,loading:a,update:u}}const nz="@session";function i0({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return c.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Fv=e=>{let n;const t=new Set,a=(y,w)=>{const b=typeof y=="function"?y(n):y;if(!Object.is(b,n)){const g=n;n=w??(typeof b!="object"||b===null)?b:Object.assign({},n,b),t.forEach(S=>S(n,g))}},r=()=>n,f={setState:a,getState:r,getInitialState:()=>m,subscribe:y=>(t.add(y),()=>t.delete(y))},m=n=e(a,r,f);return f},tz=e=>e?Fv(e):Fv;function az(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function rz(e){return az(e.values,e.saved)}function lz(e){return tz()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(r,l){const u={...a().values,[r]:l};t({values:u})},reset(r){const{values:l,saved:u}=a();if(!(r in l))return;const f={...l};r in u?f[r]=u[r]:delete f[r],t({values:f})},async load(){try{const r=await en.plans.get(e),l={...(r==null?void 0:r.values)??{}};t({values:l,saved:{...l},loading:!1,error:null})}catch(r){t({loading:!1,error:r instanceof Error?r.message:String(r)})}},async save(){const{planId:r,values:l}=a();try{const m={...await en.plans.get(r)??Ng(r),values:{...l},updatedAt:as()};await en.plans.put(m),t({saved:{...l},error:null})}catch(u){throw t({error:u instanceof Error?u.message:String(u)}),u}}}))}function iz(e){const n=X.useMemo(()=>lz(e),[e]);X.useEffect(()=>{n.getState().load()},[n]);const t=X.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:rz(t),loading:t.loading,error:t.error}}function sz({id:e,min:n,max:t,step:a,value:r,onChange:l,minLabel:u,maxLabel:f,disabled:m=!1}){return c.jsxs("div",{className:"slider-row",children:[c.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:y=>l(Number(y.currentTarget.value)),"aria-valuetext":String(r)}),c.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[u,c.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function uz(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return oz(a/100);default:return 1}}function oz(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Pg({label:e,children:n,tone:t="neutral"}){return c.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[c.jsx("summary",{className:"tooltip-trigger",children:e}),c.jsx("div",{className:"tooltip-body",children:n})]})}const cz=[1,3,6,12,24];function Gg(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function fz(e,n){return Gg(e)?`${n}-input-term1`:`${n}-input`}function dz({driver:e,value:n,lang:t,violations:a,onChange:r,onReset:l,dense:u=!1}){const f=X.useId(),m=fz(e,f),y=`${f}-why`,w=`${f}-hint`,b=`${f}-error`,g=a.filter(_=>_.level==="error"),S=a.filter(_=>_.level==="warning"),[N,A]=e.validRange??[void 0,void 0],I=N!==void 0&&A!==void 0&&typeof n=="number";return c.jsxs("div",{"data-driver-id":e.id,className:["field",u?"field-dense":"",e.leverage==="high"?"field-high-leverage":"",g.length>0?"field-error":""].filter(Boolean).join(" "),children:[c.jsxs("div",{className:"field-head",children:[c.jsx("label",{className:"field-label",htmlFor:m,children:x(e.label,t)}),e.leverage==="high"&&c.jsx("span",{className:"leverage-tag",title:x(E.form.leverageHint,t),children:x(E.form.leverage,t)})]}),c.jsx("p",{className:"field-question",children:x(e.question,t)}),e.why!==void 0&&c.jsx(Pg,{label:x(E.form.why,t),children:c.jsx("p",{id:y,children:x(e.why,t)})}),c.jsx(hz,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[N!==void 0?w:"",g.length>0?b:""].filter(Boolean).join(" ")}),I&&c.jsx(sz,{id:`${f}-slider`,min:N,max:A,step:uz(e.unit,N,A),value:typeof n=="number"?n:N,onChange:r,minLabel:Ut(N,e,t),maxLabel:Ut(A,e,t)}),N!==void 0&&A!==void 0&&c.jsxs("p",{id:w,className:"hint",children:[x(E.form.range,t),": ",Ut(N,e,t)," –"," ",Ut(A,e,t)]}),e.benchmarks!==void 0&&e.benchmarks.length>0&&c.jsx("ul",{className:"benchmarks",children:e.benchmarks.map((_,C)=>{const D=_.asOf==="unverified";return c.jsxs("li",{className:D?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:_.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Ut(_.range[0],e,t)," – ",Ut(_.range[1],e,t)]})," ",D&&c.jsx("span",{className:"unverified-tag",children:x(E.form.unverified,t)})]},`${_.segment}-${String(C)}`)})}),c.jsxs("div",{id:b,className:"field-messages",role:"status","aria-live":"polite",children:[g.map(_=>c.jsx("p",{className:"msg-error",children:x(_.message,t)},_.ruleId)),S.map(_=>c.jsx("p",{className:"msg-warning",children:x(_.message,t)},_.ruleId))]}),c.jsx(Vt,{onClick:l,className:"field-reset",children:x(E.form.reset,t)})]})}function hz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:l,describedBy:u}){var f,m;if(Gg(e))return c.jsx(mz,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:l,describedBy:u});switch(e.unit){case"enum":return c.jsx("select",{id:n,value:String(a),"aria-describedby":u||void 0,onChange:y=>l(y.currentTarget.value),children:(e.enumValues??[]).map(y=>c.jsx("option",{value:y,children:y},y))});case"boolean":return c.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":u||void 0,onChange:y=>l(y.currentTarget.checked)});case"text":return c.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":u||void 0,onChange:y=>l(y.currentTarget.value)});default:return c.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":u||void 0,onChange:y=>l(y.currentTarget.valueAsNumber)})}}function mz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:l,describedBy:u}){const[f,m]=e.validRange??[1,60],y=typeof a=="number"?a:Number(a),w=Number.isFinite(y)?y:f,b=cz.filter(C=>C>=f&&C<=m),g=b.includes(w),S=`${t}-term`,N=`${t}-term-other`,[A,I]=X.useState(!1),_=A||!g;return c.jsxs("div",{className:"term-control",children:[c.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":x(e.label,r),children:b.map((C,D)=>c.jsxs("label",{className:"term-choice",htmlFor:D===0?n:`${t}-term${C}`,children:[c.jsx("input",{id:D===0?n:`${t}-term${C}`,type:"radio",name:S,value:C,checked:!_&&w===C,onChange:()=>{I(!1),l(C)}}),c.jsx("span",{className:"term-choice-text",children:C})]},C))}),c.jsxs("div",{className:"term-escape",children:[c.jsxs("label",{className:"term-escape-label",htmlFor:N,children:[c.jsx("input",{id:N,type:"radio",name:S,checked:_,onChange:()=>I(!0)}),c.jsx("span",{children:x(E.form.other,r)})]}),c.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:_?w:"",disabled:!_,"aria-label":`${x(E.form.other,r)} — ${x(E.form.range,r)} ${f}–${m}`,"aria-describedby":u||void 0,onChange:C=>l(C.currentTarget.valueAsNumber)}),c.jsx("span",{className:"hint","aria-hidden":"true",children:x(E.form.monthsSuffix,r)})]})]})}function Ut(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function mi(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,l)=>{const u=`${n}-${String(l)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(c.jsx("code",{className:"md-code",children:r.slice(1,-1)},u));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(c.jsx("strong",{children:r.slice(2,-2)},u));return}r!==""&&t.push(r)}),t}function Jv(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function vz(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function pz({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const l=n[a].trim();if(l===""){a+=1;continue}const u=/^(#{1,6})\s+(.*)$/.exec(l);if(u!==null){const y=Math.min(u[1].length+1,6),w=`h-${String(a)}`,b=mi(u[2],w);t.push(y===2?c.jsx("h3",{children:b},w):y===3?c.jsx("h4",{children:b},w):c.jsx("h5",{children:b},w)),a+=1;continue}if(l.startsWith("|")&&a+1<n.length&&vz(n[a+1].trim())){const y=Jv(l);a+=2;const w=[];for(;a<n.length&&n[a].trim().startsWith("|");)w.push(Jv(n[a].trim())),a+=1;const b=`t-${String(a)}`;t.push(c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsx("tr",{children:y.map((g,S)=>c.jsx("th",{scope:"col",children:mi(g,`${b}-h${String(S)}`)},`${b}-h${String(S)}`))})}),c.jsx("tbody",{children:w.map((g,S)=>c.jsx("tr",{children:g.map((N,A)=>c.jsx("td",{children:mi(N,`${b}-r${String(S)}c${String(A)}`)},`${b}-r${String(S)}c${String(A)}`))},`${b}-r${String(S)}`))})]})},b));continue}if(/^[-*]\s+/.test(l)){const y=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)y.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const w=`l-${String(a)}`;t.push(c.jsx("ul",{children:y.map((b,g)=>c.jsx("li",{children:mi(b,`${w}-${String(g)}`)},`${w}-${String(g)}`))},w));continue}const f=[l];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(c.jsx("p",{children:mi(f.join(" "),m)},m))}return c.jsx("div",{className:"prose",children:t})}function Vg({lessons:e,progress:n,lang:t,onMark:a}){const[r,l]=X.useState(!1),[u,f]=X.useState({}),[m,y]=X.useState({});return X.useEffect(()=>{if(!r){f({}),y({});return}let w=!1;return(async()=>{const b={},g={};for(const S of e){const N=await Lg(S.id);N!==void 0&&(b[S.id]=N);const A=await pr(S.id);A!==void 0&&(g[S.id]=A)}w||(f(b),y(g))})(),()=>{w=!0}},[r,e.map(w=>w.id).join("|")]),X.useEffect(()=>{if(!r)return;const w=b=>{b.key==="Escape"&&l(!1)};return document.addEventListener("keydown",w),()=>document.removeEventListener("keydown",w)},[r]),e.length===0?null:c.jsxs("span",{className:"lesson-balloon",children:[c.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>l(w=>!w),children:x(E.teaching.button,t)}),r&&c.jsxs("div",{role:"dialog","aria-label":x(E.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[c.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":x(E.teaching.close,t),onClick:()=>l(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:x(E.teaching.closeGlyph,t)}),e.map(w=>{const b=n[w.id]??"todo";return c.jsxs("section",{"data-lesson-id":w.id,children:[c.jsx("h3",{children:x(w.title,t)}),c.jsxs("p",{className:"hint",children:[w.runtimeMinutes," ",x(E.unit.runtime,t)," ·"," ",x(E.unit.outcome,t)]}),c.jsx("p",{children:x(w.learningOutcome,t)}),c.jsx(pz,{source:u[w.id]??w.body}),c.jsxs("div",{className:"mark-row",children:[c.jsx(Vt,{onClick:()=>a(w.id,"read"),children:x(E.unit.markRead,t)}),c.jsx(Vt,{onClick:()=>a(w.id,"done"),children:x(E.unit.markDone,t)}),(b==="read"||b==="done")&&c.jsx("span",{className:"hint",children:x(b==="done"?E.unit.done:E.unit.read,t)})]})]},w.id)}),c.jsx("div",{className:"mark-row",children:(()=>{const w=e.map(b=>m[b.id]).find(b=>b!==void 0);return c.jsx("button",{type:"button","data-video-slot":!0,disabled:w===void 0,onClick:()=>{w!==void 0&&qg(w)},children:x(E.teaching.videoSlot,t)})})()})]})]})}function Za(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function kd(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function yz(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const l=Za(r.id),u=(l==null?void 0:l.kind)==="quarter"?1:(l==null?void 0:l.n)??1;u!==a&&(t.length>0&&n.push(t),t=[],a=u),t.push(r)}return t.length>0&&n.push(t),n}function gz(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function $g(e,n){if(e.length===0)return"";const t=e.map(m=>x(m.label,n));let a=t.reduce((m,y)=>gz(m,y),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),l=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>l&&(a=a.slice(0,r));const u=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));u>0&&(a=a.slice(0,u));const f=a.lastIndexOf(" ");return f>0&&(a=a.slice(0,f)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function Qg({values:e,width:n=96,height:t=28}){const a=e.filter(b=>typeof b=="number"&&Number.isFinite(b));if(a.length===0)return null;const r=Math.min(...a),u=Math.max(...a)-r,f=b=>e.length<=1?n/2:2+b/(e.length-1)*(n-4),m=b=>u===0?t/2:t-3-(b-r)/u*(t-6),y=e.map((b,g)=>typeof b=="number"&&Number.isFinite(b)?`${f(g).toFixed(1)},${m(b).toFixed(1)}`:null).filter(b=>b!==null),w=e.findIndex(b=>typeof b=="number"&&Number.isFinite(b));return c.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:y.length>=2?c.jsx("polyline",{points:y.join(" "),fill:"none",stroke:"currentColor",strokeWidth:"1.5"}):c.jsx("circle",{cx:f(w),cy:m(a[0]),r:"2.5",fill:"currentColor"})})}function bz({series:e,values:n,filled:t,lang:a,violations:r,onChange:l,teaching:u}){var A,I;const f=$g(e.drivers,a),m=yz(e),y=e.drivers[0].question,w=(A=e.drivers.find(_=>_.why!==void 0))==null?void 0:A.why,b=(I=e.drivers.find(_=>{var C;return(((C=_.benchmarks)==null?void 0:C.length)??0)>0}))==null?void 0:I.benchmarks,g=e.drivers.some(_=>_.leverage==="high"),S=e.drivers.map(_=>{const C=t==null?void 0:t[_.id];return typeof C=="number"&&Number.isFinite(C)?C:void 0}),N=(u==null?void 0:u.lessonsFor(e.drivers.map(_=>_.id)))??[];return c.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[c.jsxs("div",{className:"field-head",children:[c.jsx("span",{className:"field-label",children:f}),g&&c.jsx("span",{className:"leverage-tag",title:x(E.form.leverageHint,a),children:x(E.form.leverage,a)}),N.length>0&&u!==void 0&&c.jsx(Vg,{lessons:N,progress:u.progress,lang:a,onMark:u.onMark})]}),c.jsx("p",{className:"field-question",children:x(y,a)}),w!==void 0&&c.jsx(Pg,{label:x(E.form.why,a),children:c.jsx("p",{children:x(w,a)})}),c.jsx(Qg,{values:S}),b!==void 0&&b.length>0&&c.jsx("ul",{className:"benchmarks",children:b.map((_,C)=>{const D=_.asOf==="unverified";return c.jsxs("li",{className:D?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:_.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Ut(_.range[0],e.drivers[0],a)," –"," ",Ut(_.range[1],e.drivers[0],a)]})," ",D&&c.jsx("span",{className:"unverified-tag",children:x(E.form.unverified,a)})]},`${_.segment}-${String(C)}`)})}),c.jsx("div",{className:"series-cells",children:m.map((_,C)=>{const D=_[0],M=Za(D.id),G=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return c.jsxs("div",{className:"series-group",children:[c.jsx("span",{className:"series-year",children:x(E.summary.yearN,a).replace("{n}",String(G))}),c.jsx("div",{className:"series-cells-row",children:_.map(ne=>c.jsx(Sz,{driver:ne,value:n[ne.id]??xz(ne),lang:a,violations:r.filter(J=>J.driverId===ne.id),onChange:J=>l(ne.id,J)},ne.id))})]},`group-${String(C)}`)})})]})}function xz(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function Sz({driver:e,value:n,lang:t,violations:a,onChange:r}){const u=`${X.useId()}-error`,[f,m]=e.validRange??[void 0,void 0],y=a.filter(N=>N.level==="error"),w=a.filter(N=>N.level==="warning"),b=Za(e.id),g=(b==null?void 0:b.kind)==="quarter"?x(E.form.quarterCol,t).replace("{n}",String(b.n)):void 0,S=f!==void 0&&m!==void 0?`${x(E.form.range,t)}: ${Ut(f,e,t)} – ${Ut(m,e,t)}`:void 0;return c.jsxs("div",{"data-driver-id":e.id,className:["series-cell",y.length>0?"field-error":""].filter(Boolean).join(" "),children:[g!==void 0&&c.jsx("span",{className:"series-sub","aria-hidden":"true",children:g}),c.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":x(e.label,t),"aria-describedby":y.length>0||w.length>0?u:void 0,title:S,min:f,max:m,step:e.unit==="percent"||e.unit==="ratio"?.01:1,onChange:N=>r(N.currentTarget.valueAsNumber)}),c.jsxs("div",{id:u,className:"field-messages",role:"status","aria-live":"polite",children:[y.map(N=>c.jsx("p",{className:"msg-error",children:x(N.message,t)},N.ruleId)),w.map(N=>c.jsx("p",{className:"msg-warning",children:x(N.message,t)},N.ruleId))]})]})}function s0({rows:e,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u,teaching:f,dense:m=!1}){return e.length===0?null:c.jsx(c.Fragment,{children:e.map(y=>y.kind==="series"?c.jsx(bz,{series:y.series,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u,teaching:f},y.series.base):c.jsxs("div",{className:"field-row",children:[c.jsx(dz,{driver:y.driver,value:n[y.driver.id]??wz(y.driver),lang:a,violations:r.filter(w=>w.driverId===y.driver.id),onChange:w=>l(y.driver.id,w),onReset:()=>u(y.driver.id),dense:m}),!m&&f!==void 0&&(()=>{const w=f.lessonsFor([y.driver.id]);return w.length>0?c.jsx(Vg,{lessons:w,progress:f.progress,lang:a,onMark:f.onMark}):null})()]},y.driver.id))})}function wz(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function Ig(e,n){const t=new Map;for(const l of n){const u=kd(l.id),f=t.get(u);f!==void 0?f.push(l):t.set(u,[l])}const a=[],r=new Set;for(const l of e){const u=kd(l.id);if(r.has(u))continue;const f=t.get(u);f!==void 0&&f.length>=2&&Za(l.id)!==void 0?(r.add(u),a.push({kind:"series",series:{base:u,drivers:[...f].sort((m,y)=>{const w=b=>{const g=Za(b);return g===void 0?0:g.kind==="quarter"?g.n:1e3+g.n};return w(m.id)-w(y.id)})}})):(r.add(l.id),a.push({kind:"single",driver:l}))}return a}function Ez(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function Tz({drivers:e,values:n,lang:t,violations:a,onChange:r,onReset:l}){if(e.length===0)return null;const u="advanced-heading",f=e.map(m=>({kind:"single",driver:m}));return c.jsxs("details",{className:"advanced",children:[c.jsxs("summary",{id:u,className:"advanced-summary",children:[x(E.form.advanced,t),c.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),c.jsx("p",{className:"hint",children:x(E.form.advancedHint,t)}),c.jsx(s0,{rows:f,values:n,lang:t,violations:a,onChange:r,onReset:l,dense:!0})]})}function zz(e){return`product.stream.${e}.name`}function Cz({planId:e,lang:n,values:t,onChange:a,bundlingState:r}){const l=Kg(e),{bundling:u,loading:f,update:m}=r??l,y=g=>{const S=Math.min(Ld,Math.max(So,g));m({...u,streamCount:S})},w=(g,S)=>{const N=String(g);m({...u,streamWhy:{...u.streamWhy,[N]:S}})},b=(g,S)=>{m({...u,elements:{...u.elements,[g]:{...u.elements[g],...S}}})};return c.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":Yd,"data-ready":f?"false":"true",children:[c.jsxs("section",{className:"bundling-streams",children:[c.jsx("h3",{children:x(E.bundling.streamCountLabel,n).replace("{n}",String(u.streamCount))}),c.jsxs("div",{className:"bundling-stepper",children:[c.jsx("button",{type:"button","data-stream-action":"add",disabled:u.streamCount>=Ld,onClick:()=>y(u.streamCount+1),children:x(E.bundling.addStream,n)}),c.jsx("button",{type:"button","data-stream-action":"remove",disabled:u.streamCount<=So,onClick:()=>y(u.streamCount-1),children:x(E.bundling.removeStream,n)})]}),Array.from({length:u.streamCount},(g,S)=>S+1).map(g=>{const S=String(g),N=zz(g),A=t[N];return c.jsxs("fieldset",{className:"bundling-stream","data-stream-slot":g,children:[c.jsx("legend",{children:x(E.bundling.streamTab,n).replace("{n}",String(g))}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:x(E.bundling.streamName,n)}),c.jsx("input",{type:"text","data-driver-id":N,"data-stream-field":"name",value:typeof A=="string"?A:"",placeholder:x(E.bundling.streamNamePlaceholder,n),onChange:I=>a(N,I.target.value)})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:x(E.bundling.streamWhy,n)}),c.jsx("textarea",{"data-stream-field":"why",value:u.streamWhy[S]??"",placeholder:x(E.bundling.streamWhyPlaceholder,n),onChange:I=>w(g,I.target.value)})]})]},g)})]}),c.jsxs("section",{className:"bundling-elements",children:[c.jsx("h3",{children:x(E.bundling.elementsTitle,n)}),c.jsx("p",{className:"hint",children:x(E.bundling.elementsHint,n)}),Qo.map(g=>{const S=u.elements[g],N=kg(u,g)??x(E.bundling.elements[g],n);return c.jsxs("div",{className:"bundling-element","data-element-row":g,children:[c.jsxs("label",{className:"bundling-element-head",children:[c.jsx("input",{type:"checkbox","data-element-field":"used",checked:S.used,onChange:A=>b(g,{used:A.target.checked})}),c.jsx("span",{"data-element-label":!0,children:N})]}),S.used?c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:x(E.bundling.elementName,n)}),c.jsx("input",{type:"text","data-element-field":"name",value:S.name??"",placeholder:x(E.bundling.elementNamePlaceholder,n),onChange:A=>b(g,{name:A.target.value})})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:x(E.bundling.elementWhy,n)}),c.jsx("textarea",{"data-element-field":"why",value:S.why??"",placeholder:x(E.bundling.elementWhyPlaceholder,n),onChange:A=>b(g,{why:A.target.value})})]})]}):c.jsx("p",{className:"hint",children:x(E.bundling.elementSkipped,n)})]},g)})]})]})}function _z({streams:e,active:n,lang:t,onSelect:a}){return c.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":x(E.bundling.streamTablistAria,t),children:e.map(r=>c.jsx("button",{type:"button",role:"tab","data-stream-tab":r.index,"aria-selected":r.index===n,disabled:r.locked===!0,title:r.locked===!0?x(E.bundling.streamLocked,t):void 0,onClick:()=>a(r.index),style:{opacity:r.locked===!0?.55:1},children:x(E.bundling.streamTab,t).replace("{n}",String(r.index))},r.index))})}const Kd=[1,2,3,4,5];function Pd(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function Oz(e,n){const t=Za(e.id),a=Za(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function Zg(e){var a;const n=new Map;for(const r of e){if(((a=Za(r.id))==null?void 0:a.kind)!=="year")continue;const l=kd(r.id),u=n.get(l);u!==void 0?u.push(r):n.set(l,[r])}const t=[];for(const[r,l]of n)l.length>=2&&t.push({base:r,drivers:[...l].sort(Oz)});return t}function Xg(e,n=ys){const t=Kd.map(()=>{});for(const a of Zg(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const l=Pd(e[r]);if(l===void 0)continue;let u=1;return Kd.map(f=>{if(f>=2){const m=Pd(e[`${a.base}.${String(f)}`]);m!==void 0&&(u*=1+m)}return l*u})}return t}function Nz({values:e,lang:n,drivers:t=ys}){const a=[],r=Xg(e,t);r.some(l=>l!==void 0)&&a.push({label:x(E.trajectory.priceLine,n),points:r});for(const l of Zg(t)){const u=Kd.map(f=>Pd(e[`${l.base}.${String(f)}`]));u.some(f=>f!==void 0)&&a.push({label:$g(l.drivers,n),points:u})}return c.jsxs("section",{className:"summary-card trajectory-card","aria-label":x(E.trajectory.title,n),children:[c.jsx("h2",{children:x(E.trajectory.title,n)}),a.length===0?c.jsx("p",{className:"hint",children:x(E.trajectory.empty,n)}):c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"hint",children:x(E.trajectory.hint,n)}),c.jsx("ul",{className:"trajectory-lines",children:a.map((l,u)=>c.jsxs("li",{children:[c.jsx("span",{className:"trajectory-label",children:l.label}),c.jsx(Qg,{values:l.points,width:140,height:32})]},`${l.label}-${String(u)}`))})]})]})}const Wv={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Gd=260,wo=88,pu=6;function Dz({kind:e,lines:n,lang:t}){const a=n.filter(r=>r.points.some(l=>l!==void 0));return c.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":x(E.bundling.chartAria,t),children:a.length===0?c.jsx("p",{className:"hint","data-chart-empty":!0,children:x(E.bundling.chartEmpty,t)}):c.jsxs(c.Fragment,{children:[c.jsx("svg",{viewBox:`0 0 ${Gd} ${wo}`,width:Gd,height:wo,role:"img",children:a.map(r=>c.jsx("polyline",{"data-chart-line":r.elementKey,fill:"none",stroke:Wv[r.elementKey],strokeWidth:2,points:Az(r.points)},r.elementKey))}),c.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:a.map(r=>c.jsxs("li",{"data-legend-item":r.elementKey,children:[c.jsx("span",{className:"chart-swatch",style:{background:Wv[r.elementKey]},"aria-hidden":"true"}),r.label]},r.elementKey))})]})})}function Az(e){const n=e.filter(u=>u!==void 0),t=Math.min(...n),r=Math.max(...n)-t||1,l=n.length>1?n.length-1:1;return n.map((u,f)=>{const m=pu+f*(Gd-pu*2)/l,y=wo-pu-(u-t)/r*(wo-pu*2);return`${m.toFixed(1)},${y.toFixed(1)}`}).join(" ")}function jz(e,n,t,a={},r="zh"){const l=new Map(t.map(b=>[b.id,b])),u=Qo.filter(b=>n.elements[b].used),f=b=>kg(n,b)??x(E.bundling.elements[b],r),m=[],y=[],w=[1,2,3,4,5];for(const b of u){const g=`product.stream.${e}.element.${b}.`,S=t.filter(N=>N.id.startsWith(g));m.push({elementKey:b,label:f(b),points:Xg(a,S)}),y.push({elementKey:b,label:f(b),points:w.map(N=>{const A=a[`${g}grossMargin.${String(N)}`];return typeof A=="number"&&Number.isFinite(A)?A:void 0})})}return l0.map(b=>{const g=[];for(const N of u)for(const A of b.elementFields)g.push(`product.stream.${e}.element.${N}.${A}`);for(const N of b.streamFields??[])g.push(`product.stream.${e}.${N}`);const S=g.map(N=>l.get(N)).filter(N=>N!==void 0);return{id:b.id,rows:Ig(S,t),chart:b.id==="a"?{kind:"price",lines:m}:b.id==="b"?{kind:"grossMargin",lines:y}:void 0}})}function Rz({groups:e,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u}){return e.length===0?null:c.jsx("div",{className:"step-groups",children:e.map((f,m)=>{const y=e[m+1];return c.jsxs("section",{className:"step-group","data-step-group":f.id,children:[c.jsx("h4",{children:x(E.bundling.steps[f.id],a)}),c.jsx(s0,{rows:f.rows,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u}),f.chart!==void 0&&c.jsx(Dz,{kind:f.chart.kind,lines:f.chart.lines,lang:a}),y!==void 0&&c.jsx("button",{type:"button",className:"step-next","data-step-next":f.id,onClick:()=>{const w=document.querySelector(`[data-step-group="${y.id}"]`);if(w!==null&&typeof w.scrollIntoView=="function")try{w.scrollIntoView({behavior:"smooth",block:"start"})}catch{}},children:x(E.bundling.nextStep,a)})]},f.id)})})}const Ta=[1,2,3],Mz={1:E.sessions.s1,2:E.sessions.s2,3:E.sessions.s3};function Bz({current:e,lang:n,blocked:t,reached:a,onGo:r}){const l=t.has(e);return c.jsxs("nav",{className:"session-nav","aria-label":x(E.a11y.mainNav,n),children:[c.jsx("ol",{className:"session-list",children:Ta.filter(u=>u<=a).map(u=>c.jsx("li",{children:c.jsxs("button",{type:"button",className:["session-pill",u===e?"session-pill-current":"",t.has(u)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>r(u),"aria-current":u===e?"step":void 0,children:[x(Mz[u],n),t.has(u)&&c.jsxs("span",{className:"session-flag",children:[" · ",x(E.nav.blocked,n)]})]})},u))}),c.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:l?x(E.nav.blocked,n):""})]})}function Uz({lang:e,isFirst:n,isLast:t,nextBlocked:a,nextBlockedReason:r,onPrevious:l,onNext:u}){const f="next-blocked-reason";return c.jsxs("div",{className:"session-step",children:[c.jsx(Vt,{onClick:l,disabled:n,children:x(E.nav.previous,e)}),c.jsx(Vt,{onClick:u,disabled:a,describedBy:a?f:void 0,children:x(t?E.nav.finish:E.nav.next,e)}),c.jsx("span",{id:f,className:"nav-status",role:"status","aria-live":"polite",children:a?r??"":""})]})}const ep=new Map;function Hz(e){const n=ep.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return ep.set(e.test,t),t}function qz(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const l of a){let u;try{u=Hz(l)(n,t)}catch(f){r.push({ruleId:l.id,level:"error",driverId:e,message:{zh:`驗證規則 ${l.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${l.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}u===!0&&r.push({ruleId:l.id,level:l.level,driverId:e,message:l.message})}return r}function Lz(e,n,t){const a=[];for(const r of e)a.push(...qz(r,n[r],n,t.get(r)));return a}function bf(e){return e.some(n=>n.level==="error")}const Yz={1:"product",2:"gtm",3:"operation"},kz={zh:"回選單",en:"Back to menu"};function yu(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function xf(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function Kz({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:l,lang:u="zh",onLangChange:f=()=>{},planInfo:m,onSave:y,onSaveAs:w}){const[b,g]=X.useState(t),[S,N]=X.useState(t),[A,I]=X.useState(n),[_,C]=X.useState(!1),[D,M]=X.useState(()=>{const de=Ud(t).length;return de===0?0:Math.min(Math.max(a,0),de-1)}),G=iz(e),ne=Kg(e),J=X.useMemo(()=>{const de=[];for(let Te=1;Te<=ne.bundling.streamCount;Te+=1){const _n=Te;de.push({index:_n,complete:Xv(_n,ne.bundling,G.values),locked:_n>1&&!Xv(_n-1,ne.bundling,G.values)})}return de},[ne.bundling,G.values]),[F,V]=X.useState(1),Z=Math.min(F,ne.bundling.streamCount),oe=X.useMemo(()=>({...CE(),...G.values}),[G.values]),Ee=X.useMemo(()=>Ud(b),[b]),De=X.useMemo(()=>EE(b),[b]),{rowsFor:Vn,memberIds:se,advanced:W}=X.useMemo(()=>{const de=new Map;for(const ue of De)de.set(ue.id,ue);const Te=new Set,_n=new Map;for(const ue of Ee){const Kr=[];for(const xt of ue.drivers){const Ue=de.get(xt);Ue!==void 0&&(Kr.some(It=>It.id===xt)||Kr.push(Ue))}const xs=Ig(Kr,De);_n.set(ue.id,xs);for(const xt of xs){const Ue=xt.kind==="series"?xt.series.drivers:[xt.driver];for(const It of Ue)Te.add(It.id)}}return{rowsFor:_n,memberIds:[...Te],advanced:Ez(b,De,new Set([...Te,...De.filter(ue=>ez(ue.id)).map(ue=>ue.id)]))}},[Ee,De,b]),ye=X.useMemo(()=>jz(Z,ne.bundling,De,G.values,u),[Z,ne.bundling,De,G.values,u]),me=X.useMemo(()=>ye.flatMap(de=>de.rows.flatMap(Te=>Te.kind==="series"?Te.series.drivers:[Te.driver]).map(Te=>Te.id)),[ye]),Me=X.useMemo(()=>{const de=new Map;for(const Te of De)de.set(Te.id,Te.sanityRules);return de},[De]),Be=X.useMemo(()=>Lz([...new Set([...se,...W.map(de=>de.id),...me])],oe,Me),[se,W,me,oe,Me]),Nt=X.useMemo(()=>bf(Be)?new Set([b]):new Set,[Be,b]),it=X.useMemo(()=>({values:oe}),[oe]),ie=r0(it),we=X.useRef(b);X.useEffect(()=>{we.current!==b&&(we.current=b,M(0))},[b]);const Ce=Ee[D],st=(Ce!==void 0?Vn.get(Ce.id):void 0)??[],$n=(()=>{const de=Ce!==void 0?A[Ce.id]??"todo":"todo";return de in np?de:"todo"})(),{dirty:ut,save:Ja}=G;X.useEffect(()=>{ut&&Ja()},[ut,Ja]);const Wa=X.useCallback(de=>{I(Te=>{const _n={...Te,...de};return bo(e,{tutorialProgress:_n}),_n})},[e]),Yr=X.useCallback((de,Te)=>Wa({[de]:Te}),[Wa]),Io=X.useMemo(()=>({lessonsFor(de){const Te=new Set;for(const _n of de)for(const ue of ST(_n))Te.add(ue);return t0.filter(_n=>Te.has(_n.id))},progress:A,onMark:Yr}),[A,Yr]),Qn=X.useCallback(de=>{C(!1),g(de),N(Te=>de>Te?de:Te),Wa({[nz]:String(de)})},[Wa]),bs=X.useCallback(()=>{if(bf(Be))return;if(D<Ee.length-1){M(Te=>Te+1);return}const de=Ta[Ta.indexOf(b)+1];de===void 0?C(!0):Qn(de)},[Be,D,Ee.length,b,Qn]),kr=X.useCallback(()=>{if(D>0){M(Te=>Te-1);return}const de=Ta[Ta.indexOf(b)-1];de!==void 0&&Qn(de)},[D,b,Qn]);return c.jsxs("div",{className:"shell",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("span",{className:"shell-brand",children:x(E.brand,u)}),c.jsx("span",{className:"shell-brand-en",children:x(E.brandNote,u)}),c.jsx("span",{className:"header-spacer"}),r!==void 0&&c.jsx(Vt,{onClick:r,children:x(kz,u)}),m!==void 0&&c.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:c.jsx(Bg,{lang:u,name:m.name,version:m.version,compact:!0,completion:{preparedByName:m.preparedByName,preparedByTitle:m.preparedByTitle},onSave:y,onSaveAs:w})}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[x(E.language,u),c.jsxs("select",{id:"wizard-lang",value:u,onChange:de=>f(de.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]})]}),c.jsx(Bz,{current:b,lang:u,blocked:Nt,reached:S,onGo:Qn}),c.jsx(NT,{activeSectionId:Yz[b],currentSession:b,progress:A,values:G.values,streams:J,lang:u,onJump:l??(()=>{})}),c.jsxs("main",{className:"shell-main wizard-main",children:[_?c.jsx(Gz,{lang:u,projection:ie,onRestart:()=>Qn(1)}):c.jsxs("div",{className:"wizard-form",children:[Ce!==void 0&&c.jsxs("div",{className:"unit-slim","data-unit-id":Ce.id,children:[c.jsx("h2",{children:x(Ce.title,u)}),c.jsxs("p",{className:"hint",children:[Ce.runtimeMinutes," ",x(E.unit.runtime,u)," ·"," ",x(np[$n],u)]})]}),c.jsxs(i0,{className:"wizard-card",children:[(Ce==null?void 0:Ce.id)===Yd?c.jsxs(c.Fragment,{children:[c.jsx(Cz,{planId:e,lang:u,values:oe,onChange:(de,Te)=>G.setValue(de,Te),bundlingState:ne}),c.jsxs("div",{"data-stream-tabs":!0,className:"stream-tabs-region",children:[c.jsx(_z,{streams:J,active:Z,lang:u,onSelect:V}),c.jsx(Rz,{groups:ye,values:oe,filled:G.values,lang:u,violations:Be,onChange:(de,Te)=>G.setValue(de,Te),onReset:de=>G.reset(de)})]})]}):c.jsx(s0,{rows:st,values:oe,filled:G.values,lang:u,violations:Be,teaching:Io,onChange:(de,Te)=>G.setValue(de,Te),onReset:de=>G.reset(de)}),st.length===0&&(Ce==null?void 0:Ce.id)!==Yd&&c.jsx("p",{className:"hint",children:x(E.form.noUnitDrivers,u)})]}),c.jsx(Tz,{drivers:W,values:oe,lang:u,violations:Be,onChange:(de,Te)=>G.setValue(de,Te),onReset:de=>G.reset(de)}),c.jsx(Uz,{lang:u,isFirst:b===Ta[0]&&D===0,isLast:b===Ta[Ta.length-1]&&D===Ee.length-1,nextBlocked:bf(Be),nextBlockedReason:x(E.nav.blocked,u),onPrevious:kr,onNext:bs})]}),c.jsxs("aside",{className:"wizard-summary","aria-label":x(E.a11y.summaryRegion,u),children:[c.jsx(Eo,{lang:u,projection:ie}),c.jsx(Nz,{values:G.values,lang:u})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:x(E.localFirst,u)})})]})}const np={todo:E.unit.todo,read:E.unit.read,done:E.unit.done};function Eo({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return c.jsxs(i0,{className:"summary-card",children:[c.jsx("h2",{children:x(E.summary.title,e)}),r!==null&&c.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[x(E.summary.error,e),": ",r]}),r===null&&t===null&&a&&c.jsx("p",{role:"status","aria-live":"polite",children:x(E.summary.computing,e)}),r===null&&t===null&&!a&&c.jsx("p",{role:"status","aria-live":"polite",children:x(E.summary.waiting,e)}),t!==null&&c.jsx(Pz,{lang:e,result:t})]})}function Pz({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:x(E.summary.revenue,e),value:yu(n.annual.revenue[0]??0,e)},{label:x(E.summary.grossProfit,e),value:yu(n.annual.grossProfit[0]??0,e)},{label:x(E.summary.ebitda,e),value:yu(n.annual.ebitda[0]??0,e)},{label:x(E.summary.cashTrough,e),value:yu(t,e)},{label:x(E.summary.runway,e),value:a>0?x(E.summary.months,e).replace("{n}",String(a)):x(E.summary.never,e)}];return c.jsx("dl",{className:"summary-rows",children:r.map(l=>c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:l.label}),c.jsx("dd",{className:"tabular",children:l.value})]},l.label))})}function Gz({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return c.jsxs(i0,{labelledBy:a,className:"wizard-card finish-card",children:[c.jsx("h2",{id:a,children:x(E.finish.title,e)}),c.jsx("p",{children:x(E.finish.lede,e)}),r!==null&&c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:x(E.summary.year,e)}),c.jsx("th",{scope:"col",children:x(E.summary.revenue,e)}),c.jsx("th",{scope:"col",children:x(E.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:x(E.summary.ebitda,e)})]})}),c.jsx("tbody",{children:r.annual.revenue.map((l,u)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(E.summary.yearN,e).replace("{n}",String(u+1))}),c.jsx("td",{className:"tabular",children:xf(r.annual.revenue[u]??0,e)}),c.jsx("td",{className:"tabular",children:xf(r.annual.grossProfit[u]??0,e)}),c.jsx("td",{className:"tabular",children:xf(r.annual.ebitda[u]??0,e)})]},u))})]})}),c.jsx("h3",{children:x(E.finish.nextSteps,e)}),c.jsxs("ul",{children:[c.jsx("li",{children:x(E.finish.step1,e)}),c.jsx("li",{children:x(E.finish.step2,e)}),c.jsx("li",{children:x(E.finish.step3,e)})]}),c.jsx(Vt,{disabled:!0,hint:x(E.finish.exportPlaceholder,e),children:x(E.finish.exportPlaceholder,e)}),c.jsx(Vt,{onClick:t,children:x(E.finish.restart,e)})]})}function tl(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function br(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function Vz({values:e,lang:n,onBack:t}){const a=r0({values:e}),r=a.result;return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:x(E.tools.simulation,n)}),c.jsx("span",{className:"header-spacer"}),c.jsx(Vt,{onClick:t,children:x(E.home.backToMenu,n)})]}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:x(E.simulation.hint,n)}),c.jsx(Eo,{lang:n,projection:a}),a.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[x(E.summary.error,n),": ",a.error]}),c.jsx("h2",{style:{marginTop:20},children:x(E.simulation.tableHeading,n)}),r!==null&&c.jsx(Fg,{lang:n,result:r}),r===null&&c.jsx("p",{role:"status","aria-live":"polite",children:a.loading?x(E.summary.computing,n):x(E.summary.waiting,n)}),c.jsx("h2",{style:{marginTop:20},children:x(E.simulation.curves,n)}),r!==null&&c.jsx(Jg,{lang:n,result:r})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:x(E.home.footer,n)})})]})}function Fg({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return c.jsxs("div",{className:"wide-scroll",children:[c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:x(E.summary.year,e)}),c.jsx("th",{scope:"col",children:x(E.summary.revenue,e)}),c.jsx("th",{scope:"col",children:x(E.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:x(E.summary.ebitda,e)}),c.jsx("th",{scope:"col",children:x(E.simulation.cumCash,e)})]})}),c.jsx("tbody",{children:n.annual.revenue.map((a,r)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(E.summary.yearN,e).replace("{n}",String(r+1))}),c.jsx("td",{className:"tabular",children:br(n.annual.revenue[r]??0,e)}),c.jsx("td",{className:"tabular",children:br(n.annual.grossProfit[r]??0,e)}),c.jsx("td",{className:"tabular",children:br(n.annual.ebitda[r]??0,e)}),c.jsx("td",{className:"tabular",children:br(t(r),e)})]},r))})]}),c.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[x(E.summary.cashTrough,e),"：",tl(Math.min(...n.annual.cumCashflow),e)]})]})}function Jg({lang:e,result:n}){const t=[{label:x(E.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:x(E.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:x(E.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:x(E.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,l=8,u=t.flatMap(g=>g.points),f=Math.min(...u),y=Math.max(...u)-f||1,w=(g,S)=>l+g/Math.max(1,S-1)*(a-2*l),b=g=>r-l-(g-f)/y*(r-2*l);return c.jsxs("div",{"data-curve-chart":!0,children:[c.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(g=>c.jsx("polyline",{points:g.points.map((S,N)=>`${w(N,g.points.length)},${b(S)}`).join(" "),fill:"none",stroke:g.color,strokeWidth:2},g.label))}),c.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(g=>c.jsx("span",{style:{color:g.color},children:g.label},g.label))})]})}const gu=["l1","l2","l3"];function $z({plan:e,lang:n,onBack:t,section:a}){const r=a0(gs,{progress:e.tutorialProgress,values:e.values}),l=r0({values:e.values}),u=ys.filter(b=>e.values[b.id]!==void 0),f=l.result,m=a===void 0,y=x(a===void 0?E.tools.reporting:E.reports[a],n),w=c.jsx("p",{role:"status","aria-live":"polite",children:l.loading?x(E.summary.computing,n):x(E.summary.waiting,n)});return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:y}),c.jsx("span",{className:"header-spacer"}),c.jsx(Vt,{onClick:t,children:x(E.home.backToMenu,n)})]}),m&&c.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[c.jsx("h2",{children:x(E.reporting.infoHeading,n)}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reporting.planName,n)}),c.jsx("dd",{children:e.name!==""?e.name:x(E.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reporting.company,n)}),c.jsx("dd",{children:e.company?e.company:x(E.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reporting.preparedBy,n)}),c.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:x(E.reporting.notFilled,n)})]}),e.version!==void 0&&c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.version.label,n)}),c.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[c.jsx(Eo,{lang:n,projection:l}),l.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[x(E.summary.error,n),": ",l.error]})]}),(m||a==="kpi")&&c.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[c.jsx("h2",{children:x(E.reporting.progressHeading,n)}),c.jsxs("p",{children:[x(E.home.totalProgress,n)," ",c.jsxs("strong",{children:[r.overallDone," / ",r.overallTotal]}),"（",r.overallPct,"%）"]})]}),m&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[c.jsx("h2",{children:x(E.reporting.figuresHeading,n)}),c.jsx(Eo,{lang:n,projection:l}),l.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[x(E.summary.error,n),": ",l.error]})]}),a==="projection"&&c.jsxs(c.Fragment,{children:[c.jsx("h2",{style:{marginTop:20},children:x(E.simulation.tableHeading,n)}),f!==null?c.jsx(Fg,{lang:n,result:f}):w,c.jsx("h2",{style:{marginTop:20},children:x(E.simulation.curves,n)}),f!==null&&c.jsx(Jg,{lang:n,result:f})]}),a==="investment"&&c.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:f===null?w:c.jsxs(c.Fragment,{children:[c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reportMetrics.irr,n)}),c.jsx("dd",{className:"tabular",children:f.metrics.irr===null?"—":`${(f.metrics.irr*100).toFixed(1)}%`})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reportMetrics.payback,n)}),c.jsx("dd",{className:"tabular",children:x(E.summary.months,n).replace("{n}",br(f.metrics.paybackMonths,n))})]})]}),c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),gu.map(b=>c.jsx("th",{scope:"col",children:b.toUpperCase()},b))]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(E.reportMetrics.npv,n)}),gu.map(b=>c.jsx("td",{className:"tabular",children:tl(f.metrics.npv[b],n)},b))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(E.reportMetrics.ev,n)}),gu.map(b=>c.jsx("td",{className:"tabular",children:tl(f.metrics.enterpriseValue[b],n)},b))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(E.reportMetrics.tvs,n)}),gu.map(b=>c.jsx("td",{className:"tabular",children:`${(f.metrics.terminalValueShare[b]*100).toFixed(1)}%`},b))]})]})]})}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:x(E.reportMetrics.tiersHint,n)})]})}),a==="customers"&&c.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:f===null?w:c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),f.metrics.cac.map((b,g)=>c.jsx("th",{scope:"col",children:x(E.summary.yearN,n).replace("{n}",String(g+1))},g))]})}),c.jsx("tbody",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(E.reportMetrics.cac,n)}),f.metrics.cac.map((b,g)=>c.jsx("td",{className:"tabular",children:Number.isNaN(b)?"—":tl(b,n)},g))]})})]})}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reportMetrics.ltv,n)}),c.jsx("dd",{className:"tabular",children:f.metrics.ltv===null?"—":tl(f.metrics.ltv,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reportMetrics.ltvToCac,n)}),c.jsx("dd",{className:"tabular",children:f.metrics.ltvToCac===null?"—":f.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&c.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:f===null?w:c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.summary.runway,n)}),c.jsx("dd",{className:"tabular",children:f.metrics.runwayMonths>0?x(E.summary.months,n).replace("{n}",br(f.metrics.runwayMonths,n)):x(E.summary.never,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:x(E.reportMetrics.peakFunding,n)}),c.jsx("dd",{className:"tabular",children:tl(f.metrics.peakFunding,n)})]})]})}),m&&c.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[c.jsx("h2",{children:x(E.reporting.driversHeading,n)}),u.length===0?c.jsx("p",{children:x(E.reporting.noDrivers,n)}):c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:x(E.form.driverLabel,n)}),c.jsx("th",{scope:"col",children:x(E.summary.year,n)})]})}),c.jsx("tbody",{children:u.map(b=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:x(b.label,n)}),c.jsx("td",{className:"tabular",children:Qz(e.values[b.id],n)})]},b.id))})]})})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:x(E.home.footer,n)})})]})}function Qz(e,n){return typeof e=="number"?br(e,n):String(e)}function Iz(){const[e,n]=X.useState(null),[t,a]=X.useState(null),[r,l]=X.useState(null),[u,f]=X.useState(void 0),[m,y]=X.useState([]),[w,b]=X.useState(()=>RE()),g=V=>{b(V),ME(V)},[S,N]=X.useState({kind:"menu"}),[A,I]=X.useState({intro:!1,modules:{},handouts:{}}),_=async()=>{const V=await pr(Ug)!==void 0,Z={};for(const Ee of rs)Z[Ee.id]=await pr(Hg(Ee.id))!==void 0;const oe={};for(const Ee of rs)oe[Ee.id]=await pr(Hi(Ee.id))!==void 0;return{intro:V,modules:Z,handouts:oe}},C=()=>{_().then(I)},[D,M]=X.useState(void 0),G=()=>{Yu("disclaimer").then(M)},ne=V=>{(async()=>{const Z=await pr(V);Z!==void 0&&qg(Z)})()},J=V=>{(async()=>{const Z=await pr(Hi(V));if((Z==null?void 0:Z.blob)!==void 0&&typeof URL.createObjectURL=="function"){const oe=URL.createObjectURL(Z.blob),Ee=document.createElement("a");Ee.href=oe,Ee.download=`${V}.pdf`,document.body.appendChild(Ee),Ee.click(),Ee.remove(),URL.revokeObjectURL(oe)}})()},F=()=>{C(),G(),(async()=>{if(r!==null){const V=await Lu(r);f(V==null?void 0:V.company)}})()};return X.useEffect(()=>{C(),G()},[]),S.kind==="admin"?c.jsx(BT,{lang:w,onBack:()=>N({kind:"menu"}),onChanged:F}):r===null?c.jsx(jE,{lang:w,onLangChange:g,onAdminEntry:()=>N({kind:"admin"}),onStart:(V,Z)=>{(async()=>{try{l(V);const oe=await Lu(V);if(f(oe==null?void 0:oe.company),Z===null)n(await kv(E.brand.zh,V,(oe==null?void 0:oe.company)!==void 0?oe.company:void 0));else{const Ee=await Si(Z);if(Ee===void 0)throw new Error("plan not found");n(Ee)}y(await xi()),C()}catch(oe){a(oe instanceof Error?oe.message:String(oe))}})()}}):t!==null?c.jsxs("div",{className:"shell",children:[c.jsx("main",{className:"shell-main",children:c.jsx("p",{className:"msg-error",role:"alert",children:t})}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:E.localFirst.zh})})]}):e===null?c.jsx("div",{className:"shell",children:c.jsx("main",{className:"shell-main",children:c.jsx("p",{role:"status","aria-live":"polite",children:E.summary.computing.zh})})}):S.kind==="wizard"?c.jsx(Kz,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:S.target.session,initialUnit:S.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},onSave:V=>{(async()=>{const Z=await bo(e.id,V!==void 0?{preparedByName:V.preparedByName,preparedByTitle:V.preparedByTitle}:{});Z!==void 0&&n(Z)})()},onSaveAs:V=>{(async()=>{const Z=await Kv(e,V);y(await xi()),n(Z)})()},onExit:()=>{(async()=>{const V=await Si(e.id);V!==void 0&&n(V),N({kind:"menu"})})()},onJump:V=>{(async()=>{const Z=await Si(e.id);Z!==void 0&&n(Z),N({kind:"wizard",target:V})})()},lang:w,onLangChange:g},`${String(S.target.session)}:${String(S.target.unitIndex)}`):S.kind==="simulation"||S.kind==="reporting"?S.kind==="simulation"?c.jsx(Vz,{values:e.values,lang:w,onBack:()=>N({kind:"menu"})}):c.jsx($z,{plan:e,lang:w,section:S.section,onBack:()=>N({kind:"menu"})}):c.jsx(jT,{progress:e.tutorialProgress,values:e.values,lang:w,onLangChange:g,companyName:u,onOpenItem:V=>N({kind:"wizard",target:V}),onOpenTool:V=>N({kind:V}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:m.filter(V=>!V.owner||V.owner===r).map(V=>({id:V.id,name:V.name,version:V.version,updatedAt:V.updatedAt,versionFamilyId:V.versionFamilyId,versionNote:V.versionNote})),onSave:V=>{(async()=>{const Z=await bo(e.id,V!==void 0?{preparedByName:V.preparedByName,preparedByTitle:V.preparedByTitle}:{});Z!==void 0&&n(Z)})()},onSaveAs:V=>{(async()=>{const Z=await Kv(e,V);y(await xi()),n(Z)})()},onSwitchPlan:V=>{(async()=>{const Z=await Si(V);Z!==void 0&&n(Z)})()},onNewPlan:V=>{(async()=>{const Z=r!==null?await Lu(r):void 0,oe=await kv(V,r??void 0,Z==null?void 0:Z.company);y(await xi()),n(oe)})()},mediaHasVideo:A,onPlayVideo:ne,mediaHasHandout:A.handouts,onOpenHandout:J,onOpenAdmin:()=>N({kind:"admin"}),onOpenReport:V=>N({kind:"reporting",section:V}),disclaimer:D})}typeof document<"u"&&iw(tw,document);const Wg=document.getElementById("root");if(Wg===null)throw new Error("main: #root is missing from index.html");nw.createRoot(Wg).render(c.jsx(X.StrictMode,{children:c.jsx(Iz,{})}));
