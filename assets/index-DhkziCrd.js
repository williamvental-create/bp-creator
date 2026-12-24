var kb=Object.defineProperty;var Kb=(e,n,t)=>n in e?kb(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var ai=(e,n,t)=>Kb(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var om=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Pb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var _p={exports:{}},Ko={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vb=Symbol.for("react.transitional.element"),Gb=Symbol.for("react.fragment");function Np(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:Vb,type:e,key:a,ref:n!==void 0?n:null,props:t}}Ko.Fragment=Gb;Ko.jsx=Np;Ko.jsxs=Np;_p.exports=Ko;var c=_p.exports,Op={exports:{}},ze={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oh=Symbol.for("react.transitional.element"),Ib=Symbol.for("react.portal"),$b=Symbol.for("react.fragment"),Qb=Symbol.for("react.strict_mode"),Zb=Symbol.for("react.profiler"),Xb=Symbol.for("react.consumer"),Fb=Symbol.for("react.context"),Jb=Symbol.for("react.forward_ref"),Wb=Symbol.for("react.suspense"),ex=Symbol.for("react.memo"),jp=Symbol.for("react.lazy"),nx=Symbol.for("react.activity"),tx=Symbol.for("react.view_transition"),cm=Symbol.iterator;function ax(e){return e===null||typeof e!="object"?null:(e=cm&&e[cm]||e["@@iterator"],typeof e=="function"?e:null)}var Dp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ap=Object.assign,Rp={};function Fi(e,n,t){this.props=e,this.context=n,this.refs=Rp,this.updater=t||Dp}Fi.prototype.isReactComponent={};Fi.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Fi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Mp(){}Mp.prototype=Fi.prototype;function ch(e,n,t){this.props=e,this.context=n,this.refs=Rp,this.updater=t||Dp}var fh=ch.prototype=new Mp;fh.constructor=ch;Ap(fh,Fi.prototype);fh.isPureReactComponent=!0;var fm=Array.isArray;function Pf(){}var tn={H:null,A:null,T:null,S:null},Bp=Object.prototype.hasOwnProperty;function dh(e,n,t){var a=t.ref;return{$$typeof:oh,type:e,key:n,ref:a!==void 0?a:null,props:t}}function rx(e,n){return dh(e.type,n,e.props)}function hh(e){return typeof e=="object"&&e!==null&&e.$$typeof===oh}function ix(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var dm=/\/+/g;function Wc(e,n){return typeof e=="object"&&e!==null&&e.key!=null?ix(""+e.key):n.toString(36)}function lx(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Pf,Pf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function si(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case oh:case Ib:u=!0;break;case jp:return u=e._init,si(u(e._payload),n,t,a,r)}}if(u)return r=r(e),u=a===""?"."+Wc(e,0):a,fm(r)?(t="",u!=null&&(t=u.replace(dm,"$&/")+"/"),si(r,n,t,"",function(g){return g})):r!=null&&(hh(r)&&(r=rx(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(dm,"$&/")+"/")+u)),n.push(r)),1;u=0;var f=a===""?".":a+":";if(fm(e))for(var m=0;m<e.length;m++)a=e[m],i=f+Wc(a,m),u+=si(a,n,t,i,r);else if(m=ax(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,i=f+Wc(a,m++),u+=si(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return si(lx(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function su(e,n,t){if(e==null)return e;var a=[],r=0;return si(e,a,"","",function(i){return n.call(t,i,r++)}),a}function sx(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var hm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Up(e){var n=tn.T,t={};t.types=n!==null?n.types:null,tn.T=t;try{var a=e(),r=tn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Pf,hm)}catch(i){hm(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),tn.T=n}}function Hp(e){var n=tn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Up(Hp.bind(null,e))}var ux={map:su,forEach:function(e,n,t){su(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return su(e,function(){n++}),n},toArray:function(e){return su(e,function(n){return n})||[]},only:function(e){if(!hh(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ze.Activity=nx;ze.Children=ux;ze.Component=Fi;ze.Fragment=$b;ze.Profiler=Zb;ze.PureComponent=ch;ze.StrictMode=Qb;ze.Suspense=Wb;ze.ViewTransition=tx;ze.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=tn;ze.__COMPILER_RUNTIME={__proto__:null,c:function(e){return tn.H.useMemoCache(e)}};ze.addTransitionType=Hp;ze.cache=function(e){return function(){return e.apply(null,arguments)}};ze.cacheSignal=function(){return null};ze.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Ap({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!Bp.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var u=Array(i),f=0;f<i;f++)u[f]=arguments[f+2];a.children=u}return dh(e.type,r,a)};ze.createContext=function(e){return e={$$typeof:Fb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Xb,_context:e},e};ze.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Bp.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){for(var f=Array(u),m=0;m<u;m++)f[m]=arguments[m+2];r.children=f}if(e&&e.defaultProps)for(a in u=e.defaultProps,u)r[a]===void 0&&(r[a]=u[a]);return dh(e,i,r)};ze.createRef=function(){return{current:null}};ze.forwardRef=function(e){return{$$typeof:Jb,render:e}};ze.isValidElement=hh;ze.lazy=function(e){return{$$typeof:jp,_payload:{_status:-1,_result:e},_init:sx}};ze.memo=function(e,n){return{$$typeof:ex,type:e,compare:n===void 0?null:n}};ze.startTransition=Up;ze.unstable_useCacheRefresh=function(){return tn.H.useCacheRefresh()};ze.use=function(e){return tn.H.use(e)};ze.useActionState=function(e,n,t){return tn.H.useActionState(e,n,t)};ze.useCallback=function(e,n){return tn.H.useCallback(e,n)};ze.useContext=function(e){return tn.H.useContext(e)};ze.useDebugValue=function(){};ze.useDeferredValue=function(e,n){return tn.H.useDeferredValue(e,n)};ze.useEffect=function(e,n){return tn.H.useEffect(e,n)};ze.useEffectEvent=function(e){return tn.H.useEffectEvent(e)};ze.useId=function(){return tn.H.useId()};ze.useImperativeHandle=function(e,n,t){return tn.H.useImperativeHandle(e,n,t)};ze.useInsertionEffect=function(e,n){return tn.H.useInsertionEffect(e,n)};ze.useLayoutEffect=function(e,n){return tn.H.useLayoutEffect(e,n)};ze.useMemo=function(e,n){return tn.H.useMemo(e,n)};ze.useOptimistic=function(e,n){return tn.H.useOptimistic(e,n)};ze.useReducer=function(e,n,t){return tn.H.useReducer(e,n,t)};ze.useRef=function(e){return tn.H.useRef(e)};ze.useState=function(e){return tn.H.useState(e)};ze.useSyncExternalStore=function(e,n,t){return tn.H.useSyncExternalStore(e,n,t)};ze.useTransition=function(){return tn.H.useTransition()};ze.version="19.3.1";Op.exports=ze;var K=Op.exports,Lp={exports:{}},Po={},qp={exports:{}},Yp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(X,de){var me=X.length;X.push(de);e:for(;0<me;){var je=me-1>>>1,F=X[je];if(0<r(F,de))X[je]=de,X[me]=F,me=je;else break e}}function t(X){return X.length===0?null:X[0]}function a(X){if(X.length===0)return null;var de=X[0],me=X.pop();if(me!==de){X[0]=me;e:for(var je=0,F=X.length,ce=F>>>1;je<ce;){var se=2*(je+1)-1,Le=X[se],on=se+1,Ze=X[on];if(0>r(Le,me))on<F&&0>r(Ze,Le)?(X[je]=Ze,X[on]=me,je=on):(X[je]=Le,X[se]=me,je=se);else if(on<F&&0>r(Ze,me))X[je]=Ze,X[on]=me,je=on;else break e}}return de}function r(X,de){var me=X.sortIndex-de.sortIndex;return me!==0?me:X.id-de.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var m=[],g=[],S=1,E=null,p=3,T=!1,j=!1,M=!1,Z=!1,C=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(X){for(var de=t(g);de!==null;){if(de.callback===null)a(g);else if(de.startTime<=X)a(g),de.sortIndex=de.expirationTime,n(m,de);else break;de=t(g)}}function J(X){if(M=!1,D(X),!j)if(t(m)!==null)j=!0,W||(W=!0,Qe());else{var de=t(g);de!==null&&ge(J,de.startTime-X)}}var W=!1,ee=-1,ne=5,fe=-1;function oe(){return Z?!0:!(e.unstable_now()-fe<ne)}function Ce(){if(Z=!1,W){var X=e.unstable_now();fe=X;var de=!0;try{e:{j=!1,M&&(M=!1,_(ee),ee=-1),T=!0;var me=p;try{n:{for(D(X),E=t(m);E!==null&&!(E.expirationTime>X&&oe());){var je=E.callback;if(typeof je=="function"){E.callback=null,p=E.priorityLevel;var F=je(E.expirationTime<=X);if(X=e.unstable_now(),typeof F=="function"){E.callback=F,D(X),de=!0;break n}E===t(m)&&a(m),D(X)}else a(m);E=t(m)}if(E!==null)de=!0;else{var ce=t(g);ce!==null&&ge(J,ce.startTime-X),de=!1}}break e}finally{E=null,p=me,T=!1}de=void 0}}finally{de?Qe():W=!1}}}var Qe;if(typeof O=="function")Qe=function(){O(Ce)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,$=Me.port2;Me.port1.onmessage=Ce,Qe=function(){$.postMessage(null)}}else Qe=function(){C(Ce,0)};function ge(X,de){ee=C(function(){X(e.unstable_now())},de)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(X){X.callback=null},e.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ne=0<X?Math.floor(1e3/X):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_next=function(X){switch(p){case 1:case 2:case 3:var de=3;break;default:de=p}var me=p;p=de;try{return X()}finally{p=me}},e.unstable_requestPaint=function(){Z=!0},e.unstable_runWithPriority=function(X,de){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var me=p;p=X;try{return de()}finally{p=me}},e.unstable_scheduleCallback=function(X,de,me){var je=e.unstable_now();switch(typeof me=="object"&&me!==null?(me=me.delay,me=typeof me=="number"&&0<me?je+me:je):me=je,X){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=me+F,X={id:S++,callback:de,priorityLevel:X,startTime:me,expirationTime:F,sortIndex:-1},me>je?(X.sortIndex=me,n(g,X),t(m)===null&&X===t(g)&&(M?(_(ee),ee=-1):M=!0,ge(J,me-je))):(X.sortIndex=F,n(m,X),j||T||(j=!0,W||(W=!0,Qe()))),X},e.unstable_shouldYield=oe,e.unstable_wrapCallback=function(X){var de=p;return function(){var me=p;p=de;try{return X.apply(this,arguments)}finally{p=me}}}})(Yp);qp.exports=Yp;var ox=qp.exports,kp={exports:{}},Pn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cx=K;function Kp(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Aa(){}var Xn={d:{f:Aa,r:function(){throw Error(Kp(522))},D:Aa,C:Aa,L:Aa,m:Aa,X:Aa,S:Aa,M:Aa},p:0,findDOMNode:null},fx=Symbol.for("react.portal"),dx=Symbol.for("react.recoverable"),mm=Symbol.for("react.optimistic_key");function hx(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:fx,key:a==null?null:a===mm?mm:""+a,children:e,containerInfo:n,implementation:t}}var Ml=cx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Vo(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xn;Pn.browser=function(e){return{$$typeof:dx,_reason:e}};Pn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Kp(299));return hx(e,n,null,t)};Pn.flushSync=function(e){var n=Ml.T,t=Xn.p;try{if(Ml.T=null,Xn.p=2,e)return e()}finally{Ml.T=n,Xn.p=t,Xn.d.f()}};Pn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Xn.d.C(e,n))};Pn.prefetchDNS=function(e){typeof e=="string"&&Xn.d.D(e)};Pn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Vo(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Xn.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&Xn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Pn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Vo(n.as,n.crossOrigin);Xn.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Xn.d.M(e)};Pn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Vo(t,n.crossOrigin);Xn.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Pn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Vo(n.as,n.crossOrigin);Xn.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Xn.d.m(e)};Pn.requestFormReset=function(e){Xn.d.r(e)};Pn.unstable_batchedUpdates=function(e,n){return e(n)};Pn.useFormState=function(e,n,t){return Ml.H.useFormState(e,n,t)};Pn.useFormStatus=function(){return Ml.H.useHostTransitionStatus()};Pn.version="19.3.1";function Pp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Pp)}catch(e){console.error(e)}}Pp(),kp.exports=Pn;var mx=kp.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tn=ox,Vp=K,vx=mx;function P(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Gp(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function gs(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Ip(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function $p(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function vm(e){if(gs(e)!==e)throw Error(P(188))}function px(e){var n=e.alternate;if(!n){if(n=gs(e),n===null)throw Error(P(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return vm(r),e;if(i===a)return vm(r),n;i=i.sibling}throw Error(P(188))}if(t.return!==a.return)t=r,a=i;else{for(var u=!1,f=r.child;f;){if(f===t){u=!0,t=r,a=i;break}if(f===a){u=!0,a=r,t=i;break}f=f.sibling}if(!u){for(f=i.child;f;){if(f===t){u=!0,t=i,a=r;break}if(f===a){u=!0,a=i,t=r;break}f=f.sibling}if(!u)throw Error(P(189))}}if(t.alternate!==a)throw Error(P(190))}if(t.tag!==3)throw Error(P(188));return t.stateNode.current===t?e:n}function Qp(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Qp(e),n!==null)return n;e=e.sibling}return null}function rt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&rt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function $r(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function pm(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Zp(e){var n=[null,null],t=$r(e);return t===null||Xp(n,e,t.child,{foundSelf:!1}),n}function Xp(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Xp(e,n,t.child,a))return!0;t=t.sibling}return!1}function En(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(P(559))}}var di=null,Vf=null;function yx(e,n,t){return e===t?!0:e===n?(di=e,!0):!1}function gx(e,n,t){return e===t?(Vf=e,!1):e===n?(Vf!==null&&(di=e),!0):!1}function ym(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Gf(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var Je=Object.assign,bx=Symbol.for("react.element"),uu=Symbol.for("react.transitional.element"),_l=Symbol.for("react.portal"),hi=Symbol.for("react.fragment"),Fp=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),Jp=Symbol.for("react.consumer"),Xt=Symbol.for("react.context"),mh=Symbol.for("react.forward_ref"),$f=Symbol.for("react.suspense"),Qf=Symbol.for("react.suspense_list"),vh=Symbol.for("react.memo"),Ua=Symbol.for("react.lazy"),Zf=Symbol.for("react.activity"),xx=Symbol.for("react.legacy_hidden"),Sx=Symbol.for("react.memo_cache_sentinel"),Xf=Symbol.for("react.view_transition"),wx=Symbol.for("react.recoverable"),gm=Symbol.iterator;function yl(e){return e===null||typeof e!="object"?null:(e=gm&&e[gm]||e["@@iterator"],typeof e=="function"?e:null)}var Ex=Symbol.for("react.client.reference");function Ff(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Ex?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case hi:return"Fragment";case If:return"Profiler";case Fp:return"StrictMode";case $f:return"Suspense";case Qf:return"SuspenseList";case Zf:return"Activity";case Xf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case _l:return"Portal";case Xt:return e.displayName||"Context";case Jp:return(e._context.displayName||"Context")+".Consumer";case mh:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case vh:return n=e.displayName||null,n!==null?n:Ff(e.type)||"Memo";case Ua:n=e._payload,e=e._init;try{return Ff(e(n))}catch{}}return null}var Nl=Array.isArray,Ee=Vp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ke=vx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dr={pending:!1,data:null,method:null,action:null},Jf=[],mi=-1;function ra(e){return{current:e}}function Mn(e){0>mi||(e.current=Jf[mi],Jf[mi]=null,mi--)}function an(e,n){mi++,Jf[mi]=e.current,e.current=n}var ea=ra(null),Jl=ra(null),$a=ra(null),io=ra(null);function lo(e,n){switch(an($a,n),an(Jl,e),an(ea,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Dv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Dv(n),e=xg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Mn(ea),an(ea,e)}function Mi(){Mn(ea),Mn(Jl),Mn($a)}function Wf(e){var n=e.memoizedState;n!==null&&(Vi._currentValue=n.memoizedState,an(io,e)),n=ea.current;var t=xg(n,e.type);n!==t&&(an(Jl,e),an(ea,t))}function so(e){Jl.current===e&&(Mn(ea),Mn(Jl)),io.current===e&&(Mn(io),Vi._currentValue=Dr)}var ef,bm;function Ma(e){if(ef===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);ef=n&&n[1]||"",bm=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ef+e+bm}var nf=!1;function tf(e,n){if(!e||nf)return"";nf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(j){var p=j}Reflect.construct(e,[],E)}else{try{E.call()}catch(j){p=j}E=!1;try{var T=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),E=!0,new e}finally{E&&(T!==void 0?Object.defineProperty(e.prototype,"props",T):delete e.prototype.props)}}}else{try{throw Error()}catch(j){p=j}(E=e())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(j){if(j&&p&&typeof j.stack=="string")return[j.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),u=i[0],f=i[1];if(u&&f){var m=u.split(`
`),g=f.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<g.length&&!g[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===g.length)for(a=m.length-1,r=g.length-1;1<=a&&0<=r&&m[a]!==g[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==g[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==g[r]){var S=`
`+m[a].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=a&&0<=r);break}}}finally{nf=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Ma(t):""}function Tx(e,n){switch(e.tag){case 26:case 27:case 5:return Ma(e.type);case 16:return Ma("Lazy");case 13:return e.child!==n&&n!==null?Ma("Suspense Fallback"):Ma("Suspense");case 19:return Ma("SuspenseList");case 0:case 15:return tf(e.type,!1);case 11:return tf(e.type.render,!1);case 1:return tf(e.type,!0);case 31:return Ma("Activity");case 30:return Ma("ViewTransition");default:return""}}function xm(e){try{var n="",t=null;do n+=Tx(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ed=Object.prototype.hasOwnProperty,ph=Tn.unstable_scheduleCallback,af=Tn.unstable_cancelCallback,zx=Tn.unstable_shouldYield,Cx=Tn.unstable_requestPaint,ht=Tn.unstable_now,_x=Tn.unstable_getCurrentPriorityLevel,Wp=Tn.unstable_ImmediatePriority,ey=Tn.unstable_UserBlockingPriority,uo=Tn.unstable_NormalPriority,Nx=Tn.unstable_LowPriority,ny=Tn.unstable_IdlePriority,Ox=Tn.log,jx=Tn.unstable_setDisableYieldValue,bs=null,mt=null;function Ya(e){if(typeof Ox=="function"&&jx(e),mt&&typeof mt.setStrictMode=="function")try{mt.setStrictMode(bs,e)}catch{}}var vt=Math.clz32?Math.clz32:Rx,Dx=Math.log,Ax=Math.LN2;function Rx(e){return e>>>=0,e===0?32:31-(Dx(e)/Ax|0)|0}var ou=256,cu=262144,fu=4194304;function Tr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Go(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~i,a!==0?r=Tr(a):(u&=f,u!==0?r=Tr(u):t||(t=f&~e,t!==0&&(r=Tr(t))))):(f=a&~i,f!==0?r=Tr(f):u!==0?r=Tr(u):t||(t=a&~e,t!==0&&(r=Tr(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function xs(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function ty(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-vt(t),r=1<<a;n|=e[a],t&=~r}return n}function Mx(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ay(){var e=fu;return fu<<=1,!(fu&62914560)&&(fu=4194304),e}function rf(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Ss(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Bx(e,n,t,a,r,i){var u=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,g=e.hiddenUpdates;for(t=u&~t;0<t;){var S=31-vt(t),E=1<<S;f[S]=0,m[S]=-1;var p=g[S];if(p!==null)for(g[S]=null,S=0;S<p.length;S++){var T=p[S];T!==null&&(T.lane&=-536870913)}t&=~E}a!==0&&ry(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~n))}function ry(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-vt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function iy(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-vt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function ly(e,n){var t=n&-n;return t=t&42?1:yh(t),t&(e.suspendedLanes|n)?0:t}function yh(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function sy(){var e=ke.p;return e!==0?e:(e=window.event,e===void 0?32:kg(e.type))}function Sm(e,n){var t=ke.p;try{return ke.p=e,n()}finally{ke.p=t}}var wa=Math.random().toString(36).slice(2),An="__reactFiber$"+wa,it="__reactProps$"+wa,Ji="__reactContainer$"+wa,wm="__reactEvents$"+wa,Ux="__reactListeners$"+wa,Hx="__reactHandles$"+wa,Em="__reactResources$"+wa,ws="__reactMarker$"+wa,oo="__reactLoad$"+wa;function Io(e){delete e[An],delete e[it],delete e[Ux],delete e[Hx]}function _r(e){var n;if(n=e[An])return n;for(var t=e.parentNode;t;){if(n=t[Ji]||t[An]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=qv(e);e!==null;){if(t=e[An])return t;e=qv(e)}return n}e=t,t=e.parentNode}return null}function Wi(e){if(e=e[An]||e[Ji]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ol(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(P(33))}function Ti(e){var n=e[Em];return n||(n=e[Em]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Nn(e){e[ws]=!0}function uy(e){e[oo]=void 0}var oy=new Set,cy={};function Qr(e,n){Bi(e,n),Bi(e+"Capture",n)}function Bi(e,n){for(cy[e]=n,e=0;e<n.length;e++)oy.add(n[e])}var Lx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tm={},zm={};function qx(e){return ed.call(zm,e)?!0:ed.call(Tm,e)?!1:Lx.test(e)?zm[e]=!0:(Tm[e]=!0,!1)}var qe=!1;function Cm(){var e=qe;return qe=!1,e}function Mu(e,n,t){if(qx(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function du(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function ca(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function ut(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fy(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Yx(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(u){t=""+u,i.call(this,u)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function nd(e){if(!e._valueTracker){var n=fy(e)?"checked":"value";e._valueTracker=Yx(e,n,""+e[n])}}function dy(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=fy(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var kx=/[\n"\\]/g;function Ct(e){return e.replace(kx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function td(e,n,t,a,r,i,u,f){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),n!=null?u==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+ut(n)):e.value!==""+ut(n)&&(e.value=""+ut(n)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),n!=null?u==="number"&&e.value==n?lf(e,ut(e.value)):lf(e,ut(n)):t!=null?lf(e,ut(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+ut(f):e.removeAttribute("name")}function hy(e,n,t,a,r,i,u,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){nd(e);return}t=t!=null?""+ut(t):"",n=n!=null?""+ut(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),nd(e)}function lf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function zi(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+ut(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function my(e,n,t){if(n!=null&&(n=""+ut(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+ut(t):""}function vy(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(P(92));if(Nl(a)){if(1<a.length)throw Error(P(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=ut(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),nd(e)}function Ui(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Kx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _m(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Kx.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function py(e,n,t){if(n!=null&&typeof n!="object")throw Error(P(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",qe=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(_m(e,r,a),qe=!0)}else for(var i in n)n.hasOwnProperty(i)&&_m(e,i,n[i])}function bh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Px=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Vx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bu(e){return Vx.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ft(){}var ad=null;function xh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var vi=null,Ci=null;function Nm(e){var n=Wi(e);if(n&&(e=n.stateNode)){var t=e[it]||null;e:switch(e=n.stateNode,n.type){case"input":if(td(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Ct(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[it]||null;if(!r)throw Error(P(90));td(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&dy(a)}break e;case"textarea":my(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&zi(e,!!t.multiple,n,!1)}}}var sf=!1;function yy(e,n,t){if(sf)return e(n,t);sf=!0;try{var a=e(n);return a}finally{if(sf=!1,(vi!==null||Ci!==null)&&(lc(),vi&&(n=vi,e=Ci,Ci=vi=null,Nm(n),e)))for(n=0;n<e.length;n++)Nm(e[n])}}function Wl(e,n){var t=e.stateNode;if(t===null)return null;var a=t[it]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(P(231,n,typeof t));return t}var pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rd=!1;if(pa)try{var gl={};Object.defineProperty(gl,"passive",{get:function(){rd=!0}}),window.addEventListener("test",gl,gl),window.removeEventListener("test",gl,gl)}catch{rd=!1}var ka=null,Sh=null,Uu=null;function gy(){if(Uu)return Uu;var e,n=Sh,t=n.length,a,r="value"in ka?ka.value:ka.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var u=t-e;for(a=1;a<=u&&n[t-a]===r[i-a];a++);return Uu=r.slice(e,1<a?1-a:void 0)}function Hu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function hu(){return!0}function Om(){return!1}function Fn(e){function n(t,a,r,i,u){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?hu:Om,this.isPropagationStopped=Om,this}return Je(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=hu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=hu)},persist:function(){},isPersistent:hu}),n}var or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$o=Fn(or),Es=Je({},or,{view:0,detail:0}),Gx=Fn(Es),uf,of,bl,Qo=Je({},Es,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:wh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==bl&&(bl&&e.type==="mousemove"?(uf=e.screenX-bl.screenX,of=e.screenY-bl.screenY):of=uf=0,bl=e),uf)},movementY:function(e){return"movementY"in e?e.movementY:of}}),jm=Fn(Qo),Ix=Je({},Qo,{dataTransfer:0}),$x=Fn(Ix),Qx=Je({},Es,{relatedTarget:0}),cf=Fn(Qx),Zx=Je({},or,{animationName:0,elapsedTime:0,pseudoElement:0}),Xx=Fn(Zx),Fx=Je({},or,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Jx=Fn(Fx),Wx=Je({},or,{data:0}),Dm=Fn(Wx),eS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},tS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function aS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=tS[e])?!!n[e]:!1}function wh(){return aS}var rS=Je({},Es,{key:function(e){if(e.key){var n=eS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Hu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?nS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:wh,charCode:function(e){return e.type==="keypress"?Hu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Hu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),iS=Fn(rS),lS=Je({},Qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=Fn(lS),sS=Je({},or,{submitter:0}),uS=Fn(sS),oS=Je({},Es,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:wh}),cS=Fn(oS),fS=Je({},or,{propertyName:0,elapsedTime:0,pseudoElement:0}),dS=Fn(fS),hS=Je({},Qo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),mS=Fn(hS),vS=Je({},or,{newState:0,oldState:0,source:0}),pS=Fn(vS),yS=[9,13,27,32],Eh=pa&&"CompositionEvent"in window,Bl=null;pa&&"documentMode"in document&&(Bl=document.documentMode);var gS=pa&&"TextEvent"in window&&!Bl,by=pa&&(!Eh||Bl&&8<Bl&&11>=Bl),Rm=" ",Mm=!1;function xy(e,n){switch(e){case"keyup":return yS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Sy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var pi=!1;function bS(e,n){switch(e){case"compositionend":return Sy(n);case"keypress":return n.which!==32?null:(Mm=!0,Rm);case"textInput":return e=n.data,e===Rm&&Mm?null:e;default:return null}}function xS(e,n){if(pi)return e==="compositionend"||!Eh&&xy(e,n)?(e=gy(),Uu=Sh=ka=null,pi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return by&&n.locale!=="ko"?null:n.data;default:return null}}var SS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!SS[e.type]:n==="textarea"}function wy(e,n,t,a){vi?Ci?Ci.push(a):Ci=[a]:vi=a,n=Ao(n,"onChange"),0<n.length&&(t=new $o("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Ul=null,es=null;function wS(e){yg(e,0)}function Zo(e){var n=Ol(e);if(dy(n))return e}function Um(e,n){if(e==="change")return n}var Ey=!1;if(pa){var ff;if(pa){var df="oninput"in document;if(!df){var Hm=document.createElement("div");Hm.setAttribute("oninput","return;"),df=typeof Hm.oninput=="function"}ff=df}else ff=!1;Ey=ff&&(!document.documentMode||9<document.documentMode)}function Lm(){Ul&&(Ul.detachEvent("onpropertychange",Ty),es=Ul=null)}function Ty(e){if(e.propertyName==="value"&&Zo(es)){var n=[];wy(n,es,e,xh(e)),yy(wS,n)}}function ES(e,n,t){e==="focusin"?(Lm(),Ul=n,es=t,Ul.attachEvent("onpropertychange",Ty)):e==="focusout"&&Lm()}function TS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Zo(es)}function zS(e,n){if(e==="click")return Zo(n)}function CS(e,n){if(e==="input"||e==="change")return Zo(n)}function _S(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var yt=typeof Object.is=="function"?Object.is:_S;function ns(e,n){if(yt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!ed.call(n,r)||!yt(e[r],n[r]))return!1}return!0}function id(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function qm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ym(e,n){var t=qm(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=qm(t)}}function zy(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?zy(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Cy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=id(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=id(e.document)}return n}function Th(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var NS=pa&&"documentMode"in document&&11>=document.documentMode,yi=null,ld=null,Hl=null,sd=!1;function km(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;sd||yi==null||yi!==id(a)||(a=yi,"selectionStart"in a&&Th(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Hl&&ns(Hl,a)||(Hl=a,a=Ao(ld,"onSelect"),0<a.length&&(n=new $o("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=yi)))}function wr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var gi={animationend:wr("Animation","AnimationEnd"),animationiteration:wr("Animation","AnimationIteration"),animationstart:wr("Animation","AnimationStart"),transitionrun:wr("Transition","TransitionRun"),transitionstart:wr("Transition","TransitionStart"),transitioncancel:wr("Transition","TransitionCancel"),transitionend:wr("Transition","TransitionEnd")},hf={},_y={};pa&&(_y=document.createElement("div").style,"AnimationEvent"in window||(delete gi.animationend.animation,delete gi.animationiteration.animation,delete gi.animationstart.animation),"TransitionEvent"in window||delete gi.transitionend.transition);function Zr(e){if(hf[e])return hf[e];if(!gi[e])return e;var n=gi[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in _y)return hf[e]=n[t];return e}var Ny=Zr("animationend"),Oy=Zr("animationiteration"),jy=Zr("animationstart"),OS=Zr("transitionrun"),jS=Zr("transitionstart"),DS=Zr("transitioncancel"),Dy=Zr("transitionend"),Ay=new Map,ud="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ud.push("scrollEnd");function Yt(e,n){Ay.set(e,n),Qr(n,[e])}var AS=0;function ya(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=qt.identifierPrefix;var t=AS++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Km(e){if(e==null||typeof e=="string")return e;var n=null,t=Ri;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Ea(e,n){return e=Km(e),n=Km(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var co=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Et=[],bi=0,zh=0;function Xo(){for(var e=bi,n=zh=bi=0;n<e;){var t=Et[n];Et[n++]=null;var a=Et[n];Et[n++]=null;var r=Et[n];Et[n++]=null;var i=Et[n];if(Et[n++]=null,a!==null&&r!==null){var u=a.pending;u===null?r.next=r:(r.next=u.next,u.next=r),a.pending=r}i!==0&&Ry(t,r,i)}}function Fo(e,n,t,a){Et[bi++]=e,Et[bi++]=n,Et[bi++]=t,Et[bi++]=a,zh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Ch(e,n,t,a){return Fo(e,n,t,a),fo(e)}function Xr(e,n){return Fo(e,null,null,n),fo(e)}function Ry(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-vt(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function fo(e){if(50<$l)throw $l=0,$u=null,Error(P(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var xi={};function RS(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function tt(e,n,t,a){return new RS(e,n,t,a)}function _h(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ma(e,n){var t=e.alternate;return t===null?(t=tt(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function My(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Lu(e,n,t,a,r,i){var u=0;if(a=e,typeof a=="function")_h(a)&&(u=1);else if(typeof a=="string")u=s3(e,t,ea.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Zf:return e=tt(31,t,n,r),e.elementType=Zf,e.lanes=i,e;case hi:return Ar(t.children,r,i,n);case Fp:u=8,r|=24;break;case If:return e=tt(12,t,n,r|2),e.elementType=If,e.lanes=i,e;case $f:return e=tt(13,t,n,r),e.elementType=$f,e.lanes=i,e;case Qf:return e=tt(19,t,n,r),e.elementType=Qf,e.lanes=i,e;case xx:case Xf:return e=r|32,e=tt(30,t,n,e),e.elementType=Xf,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Xt:u=10;break e;case Jp:u=9;break e;case mh:u=11;break e;case vh:u=14;break e;case Ua:u=16,a=null;break e}u=29,t=Error(P(130,e===null?"null":typeof e,"")),a=null}return n=tt(u,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Ar(e,n,t,a){return e=tt(7,e,a,n),e.lanes=t,e}function mf(e,n,t){return e=tt(6,e,null,n),e.lanes=t,e}function By(e){var n=tt(18,null,null,0);return n.stateNode=e,n}function vf(e,n,t){return n=tt(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Pm=new WeakMap;function _t(e,n){if(typeof e=="object"&&e!==null){var t=Pm.get(e);return t!==void 0?t:(n={value:e,source:n,stack:xm(n)},Pm.set(e,n),n)}return{value:e,source:n,stack:xm(n)}}var Si=[],wi=0,ho=null,ts=0,Tt=[],zt=0,ar=null,Jt=1,Wt="";function da(e,n){Si[wi++]=ts,Si[wi++]=ho,ho=e,ts=n}function Uy(e,n,t){Tt[zt++]=Jt,Tt[zt++]=Wt,Tt[zt++]=ar,ar=e;var a=Jt;e=Wt;var r=32-vt(a)-1;a&=~(1<<r),t+=1;var i=32-vt(n)+r;if(30<i){var u=r-r%5;i=(a&(1<<u)-1).toString(32),a>>=u,r-=u,Jt=1<<32-vt(n)+r|t<<r|a,Wt=i+e}else Jt=1<<i|t<<r|a,Wt=e}function Jo(e){e.return!==null&&(da(e,1),Uy(e,1,0))}function Nh(e){for(;e===ho;)ho=Si[--wi],Si[wi]=null,ts=Si[--wi],Si[wi]=null;for(;e===ar;)ar=Tt[--zt],Tt[zt]=null,Wt=Tt[--zt],Tt[zt]=null,Jt=Tt[--zt],Tt[zt]=null}function Hy(e,n){Tt[zt++]=Jt,Tt[zt++]=Wt,Tt[zt++]=ar,Jt=n.id,Wt=n.overflow,ar=e}var On=null,nn=null,De=!1,Qa=null,Nt=!1,od=Error(P(519));function rr(e){var n=Error(P(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw as(_t(n,e)),od}function Vm(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[An]=e,n[it]=a,t){case"dialog":Ae("cancel",n),Ae("close",n);break;case"iframe":case"object":case"embed":Ae("load",n);break;case"video":case"audio":for(t=0;t<ss.length;t++)Ae(ss[t],n);break;case"source":Ae("error",n);break;case"img":case"image":case"link":Ae("error",n),Ae("load",n);break;case"details":Ae("toggle",n);break;case"input":Ae("invalid",n),hy(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ae("invalid",n);break;case"textarea":Ae("invalid",n),vy(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||bg(n.textContent,t)?(a.popover!=null&&(Ae("beforetoggle",n),Ae("toggle",n)),a.onScroll!=null&&Ae("scroll",n),a.onScrollEnd!=null&&Ae("scrollend",n),a.onClick!=null&&(n.onclick=Ft),n=!0):n=!1,n||rr(e,!0)}function mo(e){for(On=e.return;On;)switch(On.tag){case 5:case 31:case 13:Nt=!1;return;case 27:case 3:Nt=!0;return;default:On=On.return}}function ri(e){if(e!==On)return!1;if(!De)return mo(e),De=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||$d(e.type,e.memoizedProps)),t=!t),t&&nn&&rr(e),mo(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(317));nn=Lv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(317));nn=Lv(e)}else n===27?(n=nn,cr(e.type)?(e=Fd,Fd=null,nn=e):nn=n):nn=On?Ot(e.stateNode.nextSibling):null;return!0}function Lr(){nn=On=null,De=!1}function pf(){var e=Qa;return e!==null&&(et===null?et=e:et.push.apply(et,e),Qa=null),e}function as(e){Qa===null?Qa=[e]:Qa.push(e)}var cd=ra(null),Fr=null,ha=null;function Ka(e,n,t){an(cd,n._currentValue),n._currentValue=t}function va(e){e._currentValue=cd.current,Mn(cd)}function qu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function fd(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var u=r.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=r;for(var m=0;m<n.length;m++)if(f.context===n[m]){i.lanes|=t,f=i.alternate,f!==null&&(f.lanes|=t),qu(i.return,t,e),a||(u=null);break e}i=f.next}}else if(r.tag===18){if(u=r.return,u===null)throw Error(P(341));u.lanes|=t,i=u.alternate,i!==null&&(i.lanes|=t),qu(u,t,e),u=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,u=r.alternate,u!==null&&(u.lanes|=t),qu(r.return,t,e),u=r.child,u=u!==null?u.sibling:null):u=r.child;if(u!==null)u.return=r;else for(u=r;u!==null;){if(u===e){u=null;break}if(r=u.sibling,r!==null){r.return=u.return,u=r;break}u=u.return}r=u}}function qr(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var u=r.alternate;if(u===null)throw Error(P(387));if(u=u.memoizedProps,u!==null){var f=r.type;yt(r.pendingProps.value,u.value)||(e!==null?e.push(f):e=[f])}}else if(r===io.current){if(u=r.alternate,u===null)throw Error(P(387));u.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Vi):e=[Vi])}r=r.return}return e!==null&&fd(n,e,t,a),n.flags|=262144,e!==null}function vo(e){for(e=e.firstContext;e!==null;){if(!yt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Yr(e){Fr=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Rn(e){return Ly(Fr,e)}function mu(e,n){return Fr===null&&Yr(e),Ly(e,n)}function Ly(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},ha===null){if(e===null)throw Error(P(308));ha=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else ha=ha.next=n;return t}var MS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},BS=Tn.unstable_scheduleCallback,US=Tn.unstable_NormalPriority,bn={$$typeof:Xt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Oh(){return{controller:new MS,data:new Map,refCount:0}}function Ts(e){e.refCount--,e.refCount===0&&BS(US,function(){e.controller.abort()})}function Gm(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var jl=null;function HS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Ll=null,dd=0,kr=0,_i=null;function LS(e,n){if(Ll===null){var t=Ll=[];dd=0,kr=a0(),_i={status:"pending",value:void 0,then:function(a){t.push(a)}}}return dd++,n.then(Im,Im),n}function Im(){if(--dd===0&&(jl=null,Ll!==null)){_i!==null&&(_i.status="fulfilled");var e=Ll;Ll=null,kr=0,_i=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function qS(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var $m=Ee.S;Ee.S=function(e,n){if(tg=ht(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&LS(e,n),jl!==null)for(var t=ki;t!==null;)Gm(t,jl),t=t.next;if(t=e.types,t!==null){for(var a=ki;a!==null;)Gm(a,t),a=a.next;if(kr!==0){a=jl,a===null&&(a=jl=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}$m!==null&&$m(e,n)};var Rr=ra(null);function jh(){var e=Rr.current;return e!==null?e:Fe.pooledCache}function Yu(e,n){n===null?an(Rr,Rr.current):an(Rr,n.pool)}function qy(){var e=jh();return e===null?null:{parent:bn._currentValue,pool:e}}var el=Error(P(460)),Dh=Error(P(474)),Wo=Error(P(542)),po={then:function(){}};function Qm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Yy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Ft,Ft),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Xm(e),e===void 0&&!("reason"in n)?Error(P(600)):e;default:if(typeof n.status=="string")n.then(Ft,Ft);else{if(e=Fe,e!==null&&100<e.shellSuspendCounter)throw Error(P(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Xm(e),e}throw Mr=n,el}}function zr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Mr=t,el):t}}var Mr=null;function Zm(){if(Mr===null)throw Error(P(459));var e=Mr;return Mr=null,e}function Xm(e){if(e===el||e===Wo)throw Error(P(483))}var Ni=null,rs=0;function vu(e){var n=rs;return rs+=1,Ni===null&&(Ni=[]),Yy(Ni,e,n)}function Ra(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function pu(e,n){throw n.$$typeof===bx?Error(P(525)):(e=Object.prototype.toString.call(n),Error(P(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function ky(e){function n(C,_){if(e){var O=C.deletions;O===null?(C.deletions=[_],C.flags|=16):O.push(_)}}function t(C,_){if(!e)return null;for(;_!==null;)n(C,_),_=_.sibling;return null}function a(C){for(var _=new Map;C!==null;)C.key===null?_.set(C.index,C):_.set(C.key,C),C=C.sibling;return _}function r(C,_){return C=ma(C,_),C.index=0,C.sibling=null,C}function i(C,_,O){return C.index=O,e?(O=C.alternate,O!==null?(O=O.index,O<_?(C.flags|=2,_):O):(C.flags|=134217730,_)):(C.flags|=1048576,_)}function u(C){return e&&C.alternate===null&&(C.flags|=134217730),C}function f(C,_,O,D){return _===null||_.tag!==6?(_=mf(O,C.mode,D),_.return=C,_):(_=r(_,O),_.return=C,_)}function m(C,_,O,D){var J=O.type;return J===hi?(C=S(C,_,O.props.children,D,O.key),Ra(C,O),C):_!==null&&(_.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===Ua&&zr(J)===_.type)?(_=r(_,O.props),Ra(_,O),_.return=C,_):(_=Lu(O.type,O.key,O.props,null,C.mode,D),Ra(_,O),_.return=C,_)}function g(C,_,O,D){return _===null||_.tag!==4||_.stateNode.containerInfo!==O.containerInfo||_.stateNode.implementation!==O.implementation?(_=vf(O,C.mode,D),_.return=C,_):(_=r(_,O.children||[]),_.return=C,_)}function S(C,_,O,D,J){return _===null||_.tag!==7?(_=Ar(O,C.mode,D,J),_.return=C,_):(_=r(_,O),_.return=C,_)}function E(C,_,O){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=mf(""+_,C.mode,O),_.return=C,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case uu:return O=Lu(_.type,_.key,_.props,null,C.mode,O),Ra(O,_),O.return=C,O;case _l:return _=vf(_,C.mode,O),_.return=C,_;case Ua:return _=zr(_),E(C,_,O)}if(Nl(_)||yl(_))return _=Ar(_,C.mode,O,null),_.return=C,_;if(typeof _.then=="function")return E(C,vu(_),O);if(_.$$typeof===Xt)return E(C,mu(C,_),O);pu(C,_)}return null}function p(C,_,O,D){var J=_!==null?_.key:null;if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return J!==null?null:f(C,_,""+O,D);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case uu:return O.key===J?m(C,_,O,D):null;case _l:return O.key===J?g(C,_,O,D):null;case Ua:return O=zr(O),p(C,_,O,D)}if(Nl(O)||yl(O))return J!==null?null:S(C,_,O,D,null);if(typeof O.then=="function")return p(C,_,vu(O),D);if(O.$$typeof===Xt)return p(C,_,mu(C,O),D);pu(C,O)}return null}function T(C,_,O,D,J){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return C=C.get(O)||null,f(_,C,""+D,J);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case uu:return C=C.get(D.key===null?O:D.key)||null,m(_,C,D,J);case _l:return C=C.get(D.key===null?O:D.key)||null,g(_,C,D,J);case Ua:return D=zr(D),T(C,_,O,D,J)}if(Nl(D)||yl(D))return C=C.get(O)||null,S(_,C,D,J,null);if(typeof D.then=="function")return T(C,_,O,vu(D),J);if(D.$$typeof===Xt)return T(C,_,O,mu(_,D),J);pu(_,D)}return null}function j(C,_,O,D){for(var J=null,W=null,ee=_,ne=_=0,fe=null;ee!==null&&ne<O.length;ne++){ee.index>ne?(fe=ee,ee=null):fe=ee.sibling;var oe=p(C,ee,O[ne],D);if(oe===null){ee===null&&(ee=fe);break}e&&ee&&oe.alternate===null&&n(C,ee),_=i(oe,_,ne),W===null?J=oe:W.sibling=oe,W=oe,ee=fe}if(ne===O.length)return t(C,ee),De&&da(C,ne),J;if(ee===null){for(;ne<O.length;ne++)ee=E(C,O[ne],D),ee!==null&&(_=i(ee,_,ne),W===null?J=ee:W.sibling=ee,W=ee);return De&&da(C,ne),J}for(ee=a(ee);ne<O.length;ne++)fe=T(ee,C,ne,O[ne],D),fe!==null&&(e&&(oe=fe.alternate,oe!==null&&ee.delete(oe.key===null?ne:oe.key)),_=i(fe,_,ne),W===null?J=fe:W.sibling=fe,W=fe);return e&&ee.forEach(function(Ce){return n(C,Ce)}),De&&da(C,ne),J}function M(C,_,O,D){if(O==null)throw Error(P(151));for(var J=null,W=null,ee=_,ne=_=0,fe=null,oe=O.next();ee!==null&&!oe.done;ne++,oe=O.next()){ee.index>ne?(fe=ee,ee=null):fe=ee.sibling;var Ce=p(C,ee,oe.value,D);if(Ce===null){ee===null&&(ee=fe);break}e&&ee&&Ce.alternate===null&&n(C,ee),_=i(Ce,_,ne),W===null?J=Ce:W.sibling=Ce,W=Ce,ee=fe}if(oe.done)return t(C,ee),De&&da(C,ne),J;if(ee===null){for(;!oe.done;ne++,oe=O.next())oe=E(C,oe.value,D),oe!==null&&(_=i(oe,_,ne),W===null?J=oe:W.sibling=oe,W=oe);return De&&da(C,ne),J}for(ee=a(ee);!oe.done;ne++,oe=O.next())oe=T(ee,C,ne,oe.value,D),oe!==null&&(e&&(fe=oe.alternate,fe!==null&&ee.delete(fe.key===null?ne:fe.key)),_=i(oe,_,ne),W===null?J=oe:W.sibling=oe,W=oe);return e&&ee.forEach(function(Qe){return n(C,Qe)}),De&&da(C,ne),J}function Z(C,_,O,D){if(typeof O=="object"&&O!==null&&O.type===hi&&O.key===null&&O.props.ref===void 0&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case uu:e:{for(var J=O.key;_!==null;){if(_.key===J){if(J=O.type,J===hi){if(_.tag===7){t(C,_.sibling),D=r(_,O.props.children),Ra(D,O),D.return=C,C=D;break e}}else if(_.elementType===J||typeof J=="object"&&J!==null&&J.$$typeof===Ua&&zr(J)===_.type){t(C,_.sibling),D=r(_,O.props),Ra(D,O),D.return=C,C=D;break e}t(C,_);break}else n(C,_);_=_.sibling}O.type===hi?(D=Ar(O.props.children,C.mode,D,O.key),Ra(D,O),D.return=C,C=D):(D=Lu(O.type,O.key,O.props,null,C.mode,D),Ra(D,O),D.return=C,C=D)}return u(C);case _l:e:{for(J=O.key;_!==null;){if(_.key===J)if(_.tag===4&&_.stateNode.containerInfo===O.containerInfo&&_.stateNode.implementation===O.implementation){t(C,_.sibling),D=r(_,O.children||[]),D.return=C,C=D;break e}else{t(C,_);break}else n(C,_);_=_.sibling}D=vf(O,C.mode,D),D.return=C,C=D}return u(C);case Ua:return O=zr(O),Z(C,_,O,D)}if(Nl(O))return j(C,_,O,D);if(yl(O)){if(J=yl(O),typeof J!="function")throw Error(P(150));return O=J.call(O),M(C,_,O,D)}if(typeof O.then=="function")return Z(C,_,vu(O),D);if(O.$$typeof===Xt)return Z(C,_,mu(C,O),D);pu(C,O)}return typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint"?(O=""+O,_!==null&&_.tag===6?(t(C,_.sibling),D=r(_,O),D.return=C,C=D):(t(C,_),D=mf(O,C.mode,D),D.return=C,C=D),u(C)):t(C,_)}return function(C,_,O,D){try{rs=0;var J=Z(C,_,O,D);return Ni=null,J}catch(ee){if(ee===el||ee===Wo)throw ee;var W=tt(29,ee,null,C.mode);return W.lanes=D,W.return=C,W}finally{}}}var Kr=ky(!0),Ky=ky(!1),Ha=!1;function Ah(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hd(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Za(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Xa(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ye&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=fo(e),Ry(e,null,t),n}return Fo(e,a,n,t),fo(e)}function ql(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,iy(e,t)}}function yf(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=u:i=i.next=u,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var md=!1;function Yl(){if(md){var e=_i;if(e!==null)throw e}}function kl(e,n,t,a){md=!1;var r=e.updateQueue;Ha=!1;var i=r.firstBaseUpdate,u=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var m=f,g=m.next;m.next=null,u===null?i=g:u.next=g,u=m;var S=e.alternate;S!==null&&(S=S.updateQueue,f=S.lastBaseUpdate,f!==u&&(f===null?S.firstBaseUpdate=g:f.next=g,S.lastBaseUpdate=m))}if(i!==null){var E=r.baseState;u=0,S=g=m=null,f=i;do{var p=f.lane&-536870913,T=p!==f.lane;if(T?(Ue&p)===p:(a&p)===p){p!==0&&p===kr&&(md=!0),S!==null&&(S=S.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var j=e,M=f;p=n;var Z=t;switch(M.tag){case 1:if(j=M.payload,typeof j=="function"){E=j.call(Z,E,p);break e}E=j;break e;case 3:j.flags=j.flags&-65537|128;case 0:if(j=M.payload,p=typeof j=="function"?j.call(Z,E,p):j,p==null)break e;E=Je({},E,p);break e;case 2:Ha=!0}}p=f.callback,p!==null&&(e.flags|=64,T&&(e.flags|=8192),T=r.callbacks,T===null?r.callbacks=[p]:T.push(p))}else T={lane:p,tag:f.tag,payload:f.payload,callback:f.callback,next:null},S===null?(g=S=T,m=E):S=S.next=T,u|=p;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;T=f,f=T.next,T.next=null,r.lastBaseUpdate=T,r.shared.pending=null}}while(!0);S===null&&(m=E),r.baseState=m,r.firstBaseUpdate=g,r.lastBaseUpdate=S,i===null&&(r.shared.lanes=0),sr|=u,e.lanes=u,e.memoizedState=E}}function Py(e,n){if(typeof e!="function")throw Error(P(191,e));e.call(n)}function Vy(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Py(t[e],n)}var ir=ra(null),yo=ra(0);function Fm(e,n){e=Sa,an(yo,e),an(ir,n),Sa=e|n.baseLanes}function vd(){an(yo,Sa),an(ir,ir.current)}function Rh(){Sa=yo.current,Mn(ir),Mn(yo)}var Hn=ra(null),Kn=null;function Fa(e){var n=e.alternate;an(Bn,Bn.current&1),an(Hn,e),Kn===null&&(n===null||ir.current!==null||n.memoizedState!==null)&&(Kn=e)}function pd(e){an(Bn,Bn.current),an(Hn,e),Kn===null&&(Kn=e)}function Gy(e){e.tag===22?(an(Bn,Bn.current),an(Hn,e),Kn===null&&(Kn=e)):Ja()}function Ja(){an(Bn,Bn.current),an(Hn,Hn.current)}function ot(e){Mn(Hn),Kn===e&&(Kn=null),Mn(Bn)}var Bn=ra(0);function is(e,n){an(Hn,Hn.current),an(Bn,n)}function Mh(e){Mn(Bn),Mn(Hn),Kn===e&&(Kn=null)}function go(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Xd(t)||s0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ga=0,Ne=null,$e=null,gn=null,bo=!1,Oi=!1,Pr=!1,xo=0,ls=0,ji=null,YS=0;function dn(){throw Error(P(321))}function Bh(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!yt(e[t],n[t]))return!1;return!0}function Uh(e,n,t,a,r,i){return ga=i,Ne=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ee.H=e===null||e.memoizedState===null?w1:E1,Pr=!1,i=t(a,r),Pr=!1,Oi&&(i=$y(n,t,a,r)),Iy(e),i}function Iy(e){Ee.H=So;var n=$e!==null&&$e.next!==null;if(ga=0,gn=$e=Ne=null,bo=!1,ls=0,ji=null,n)throw Error(P(300));e===null||xn||(e=e.dependencies,e!==null&&vo(e)&&(xn=!0))}function $y(e,n,t,a){Ne=e;var r=0;do{if(Oi&&(ji=null),ls=0,Oi=!1,25<=r)throw Error(P(301));if(r+=1,gn=$e=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Ee.H=QS,i=n(t,a)}while(Oi);return i}function kS(){var e=Ee.H,n=e.useState()[0];return n=typeof n.then=="function"?zs(n):n,e=e.useState()[0],($e!==null?$e.memoizedState:null)!==e&&(Ne.flags|=1024),n}function Hh(){var e=xo!==0;return xo=0,e}function Lh(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function qh(e){if(bo){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}bo=!1}ga=0,gn=$e=Ne=null,Oi=!1,ls=xo=0,ji=null}function Zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Ne.memoizedState=gn=e:gn=gn.next=e,gn}function yn(){if($e===null){var e=Ne.alternate;e=e!==null?e.memoizedState:null}else e=$e.next;var n=gn===null?Ne.memoizedState:gn.next;if(n!==null)gn=n,$e=e;else{if(e===null)throw Ne.alternate===null?Error(P(467)):Error(P(310));$e=e,e={memoizedState:$e.memoizedState,baseState:$e.baseState,baseQueue:$e.baseQueue,queue:$e.queue,next:null},gn===null?Ne.memoizedState=gn=e:gn=gn.next=e}return gn}function ec(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zs(e){var n=ls;return ls+=1,ji===null&&(ji=[]),e=Yy(ji,e,n),n=Ne,(gn===null?n.memoizedState:gn.next)===null&&(n=n.alternate,Ee.H=n===null||n.memoizedState===null?w1:E1),e}function nc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return zs(e);if(e.$$typeof===wx)return;if(e.$$typeof===Xt)return Rn(e)}throw Error(P(438,String(e)))}function Yh(e){var n=null,t=Ne.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Ne.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=ec(),Ne.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=Sx;return n.index++,t}function ba(e,n){return typeof n=="function"?n(e):n}function ku(e){var n=yn();return kh(n,$e,e)}function kh(e,n,t){var a=e.queue;if(a===null)throw Error(P(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var u=r.next;r.next=i.next,i.next=u}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var f=u=null,m=null,g=n,S=!1;do{var E=g.lane&-536870913;if(E!==g.lane?(Ue&E)===E:(ga&E)===E){var p=g.revertLane;if(p===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),E===kr&&(S=!0);else if((ga&p)===p){g=g.next,p===kr&&(S=!0);continue}else E={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(f=m=E,u=i):m=m.next=E,Ne.lanes|=p,sr|=p;E=g.action,Pr&&t(i,E),i=g.hasEagerState?g.eagerState:t(i,E)}else p={lane:E,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(f=m=p,u=i):m=m.next=p,Ne.lanes|=E,sr|=E;g=g.next}while(g!==null&&g!==n);if(m===null?u=i:m.next=f,!yt(i,e.memoizedState)&&(xn=!0,S&&(t=_i,t!==null)))throw t;e.memoizedState=i,e.baseState=u,e.baseQueue=m,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function gf(e){var n=yn(),t=n.queue;if(t===null)throw Error(P(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var u=r=r.next;do i=e(i,u.action),u=u.next;while(u!==r);yt(i,n.memoizedState)||(xn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function Qy(e,n,t){var a=Ne,r=yn(),i=De;if(i){if(t===void 0)throw Error(P(407));t=t()}else t=n();var u=!yt(($e||r).memoizedState,t);if(u&&(r.memoizedState=t,xn=!0),r=r.queue,Kh(Fy.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||u||gn!==null&&(gn.memoizedState.tag&1)!==0,Hi(e?9:8,{destroy:void 0},Xy.bind(null,a,r,t,n),null),e){if(a.flags|=2048,Fe===null)throw Error(P(349));i||ga&127||Zy(a,n,t)}return t}function Zy(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Ne.updateQueue,n===null?(n=ec(),Ne.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Xy(e,n,t,a){n.value=t,n.getSnapshot=a,Jy(n)&&Wy(e)}function Fy(e,n,t){return t(function(){Jy(n)&&Wy(e)})}function Jy(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!yt(e,t)}catch{return!0}}function Wy(e){var n=Xr(e,2);n!==null&&at(n,e,2)}function yd(e){var n=Zn();if(typeof e=="function"){var t=e;if(e=t(),Pr){Ya(!0);try{t()}finally{Ya(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:e},n}function e1(e,n,t,a){return e.baseState=t,kh(e,$e,typeof a=="function"?a:ba)}function KS(e,n,t,a,r){if(ac(e))throw Error(P(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};Ee.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,n1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function n1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=Ee.T,u={};u.types=i!==null?i.types:null,Ee.T=u;try{var f=t(r,a),m=Ee.S;m!==null&&m(u,f),Jm(e,n,f)}catch(g){gd(e,n,g)}finally{i!==null&&u.types!==null&&(i.types=u.types),Ee.T=i}}else try{i=t(r,a),Jm(e,n,i)}catch(g){gd(e,n,g)}}function Jm(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Wm(e,n,a)},function(a){return gd(e,n,a)}):Wm(e,n,t)}function Wm(e,n,t){n.status="fulfilled",n.value=t,t1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,n1(e,t)))}function gd(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,t1(n),n=n.next;while(n!==a)}e.action=null}function t1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function a1(e,n){return n}function ev(e,n){if(De){var t=Fe.formState;if(t!==null){e:{var a=Ne;if(De){if(nn){n:{for(var r=nn,i=Nt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Ot(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){nn=Ot(r.nextSibling),a=r.data==="F!";break e}}rr(a)}a=!1}a&&(n=t[0])}}return t=Zn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a1,lastRenderedState:n},t.queue=a,t=b1.bind(null,Ne,a),a.dispatch=t,a=yd(!1),i=Ih.bind(null,Ne,!1,a.queue),a=Zn(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=KS.bind(null,Ne,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function nv(e){var n=yn();return r1(n,$e,e)}function r1(e,n,t){if(n=kh(e,n,a1)[0],e=ku(ba)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=zs(n)}catch(u){throw u===el?Wo:u}else a=n;n=yn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(Ne.flags|=2048,Hi(9,{destroy:void 0},PS.bind(null,r,t),null)),[a,i,e]}function PS(e,n){e.action=n}function tv(e){var n=yn(),t=$e;if(t!==null)return r1(n,t,e);yn(),n=n.memoizedState,t=yn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Hi(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Ne.updateQueue,n===null&&(n=ec(),Ne.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function i1(){return yn().memoizedState}function Ku(e,n,t,a){var r=Zn();Ne.flags|=e,r.memoizedState=Hi(1|n,{destroy:void 0},t,a===void 0?null:a)}function tc(e,n,t,a){var r=yn();a=a===void 0?null:a;var i=r.memoizedState.inst;$e!==null&&a!==null&&Bh(a,$e.memoizedState.deps)?r.memoizedState=Hi(n,i,t,a):(Ne.flags|=e,r.memoizedState=Hi(1|n,i,t,a))}function av(e,n){Ku(8390656,8,e,n)}function Kh(e,n){tc(2048,8,e,n)}function VS(e){Ne.flags|=4;var n=Ne.updateQueue;if(n===null)n=ec(),Ne.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function l1(e){var n=yn().memoizedState;return VS({ref:n,nextImpl:e}),function(){if(Ye&2)throw Error(P(440));return n.impl.apply(void 0,arguments)}}function s1(e,n){return tc(4,2,e,n)}function u1(e,n){return tc(4,4,e,n)}function o1(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function c1(e,n,t){t=t!=null?t.concat([e]):null,tc(4,4,o1.bind(null,n,e),t)}function Ph(){}function f1(e,n){var t=yn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Bh(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function d1(e,n){var t=yn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Bh(n,a[1]))return a[0];if(a=e(),Pr){Ya(!0);try{e()}finally{Ya(!1)}}return t.memoizedState=[a,n],a}function Vh(e,n,t){return t===void 0||ga&1073741824&&!(Ue&261930)?e.memoizedState=n:(e.memoizedState=t,e=rg(),Ne.lanes|=e,sr|=e,t)}function h1(e,n,t,a){return yt(t,n)?t:ir.current!==null?(e=Vh(e,t,a),yt(e,n)||(xn=!0),e):!(ga&106)||ga&1073741824&&!(Ue&261930)?(xn=!0,e.memoizedState=t):(e=rg(),Ne.lanes|=e,sr|=e,n)}function m1(e,n,t,a,r){var i=ke.p;ke.p=i!==0&&8>i?i:8;var u=Ee.T,f={};f.types=u!==null?u.types:null,Ee.T=f,Ih(e,!1,n,t);try{var m=r(),g=Ee.S;if(g!==null&&g(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var S=qS(m,a);Kl(e,n,S,pt(e))}else Kl(e,n,a,pt(e))}catch(E){Kl(e,n,{then:function(){},status:"rejected",reason:E},pt())}finally{ke.p=i,u!==null&&f.types!==null&&(u.types=f.types),Ee.T=u}}function GS(){}function bd(e,n,t,a){if(e.tag!==5)throw Error(P(476));var r=v1(e).queue;m1(e,r,n,Dr,t===null?GS:function(){return p1(e),t(a)})}function v1(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Dr,baseState:Dr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:Dr},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function p1(e){var n=v1(e);n.next===null&&(n=e.alternate.memoizedState),Kl(e,n.next.queue,{},pt())}function Gh(){return Rn(Vi)}function y1(){return yn().memoizedState}function g1(){return yn().memoizedState}function IS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=pt();e=Za(t);var a=Xa(n,e,t);a!==null&&(at(a,n,t),ql(a,n,t)),n={cache:Oh()},e.payload=n;return}n=n.return}}function $S(e,n,t){var a=pt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ac(e)?x1(n,t):(t=Ch(e,n,t,a),t!==null&&(at(t,e,a),S1(t,n,a)))}function b1(e,n,t){var a=pt();Kl(e,n,t,a)}function Kl(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ac(e))x1(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var u=n.lastRenderedState,f=i(u,t);if(r.hasEagerState=!0,r.eagerState=f,yt(f,u))return Fo(e,n,r,0),Fe===null&&Xo(),!1}catch{}finally{}if(t=Ch(e,n,r,a),t!==null)return at(t,e,a),S1(t,n,a),!0}return!1}function Ih(e,n,t,a){if(a={lane:2,revertLane:a0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ac(e)){if(n)throw Error(P(479))}else n=Ch(e,t,a,2),n!==null&&at(n,e,2)}function ac(e){var n=e.alternate;return e===Ne||n!==null&&n===Ne}function x1(e,n){Oi=bo=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function S1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,iy(e,t)}}var So={readContext:Rn,use:nc,useCallback:dn,useContext:dn,useEffect:dn,useImperativeHandle:dn,useLayoutEffect:dn,useInsertionEffect:dn,useMemo:dn,useReducer:dn,useRef:dn,useState:dn,useDebugValue:dn,useDeferredValue:dn,useTransition:dn,useSyncExternalStore:dn,useId:dn,useHostTransitionStatus:dn,useFormState:dn,useActionState:dn,useOptimistic:dn,useMemoCache:dn,useCacheRefresh:dn,useEffectEvent:dn},w1={readContext:Rn,use:nc,useCallback:function(e,n){return Zn().memoizedState=[e,n===void 0?null:n],e},useContext:Rn,useEffect:av,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,Ku(4194308,4,o1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Ku(4194308,4,e,n)},useInsertionEffect:function(e,n){Ku(4,2,e,n)},useMemo:function(e,n){var t=Zn();n=n===void 0?null:n;var a=e();if(Pr){Ya(!0);try{e()}finally{Ya(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Zn();if(t!==void 0){var r=t(n);if(Pr){Ya(!0);try{t(n)}finally{Ya(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=$S.bind(null,Ne,e),[a.memoizedState,e]},useRef:function(e){var n=Zn();return e={current:e},n.memoizedState=e},useState:function(e){e=yd(e);var n=e.queue,t=b1.bind(null,Ne,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Ph,useDeferredValue:function(e,n){var t=Zn();return Vh(t,e,n)},useTransition:function(){var e=yd(!1);return e=m1.bind(null,Ne,e.queue,!0,!1),Zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Ne,r=Zn();if(De){if(t===void 0)throw Error(P(407));t=t()}else{if(t=n(),Fe===null)throw Error(P(349));Ue&127||Zy(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,av(Fy.bind(null,a,i,e),[e]),a.flags|=2048,Hi(9,{destroy:void 0},Xy.bind(null,a,i,t,n),null),t},useId:function(){var e=Zn(),n=Fe.identifierPrefix;if(De){var t=Wt,a=Jt;t=(a&~(1<<32-vt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=xo++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=YS++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Gh,useFormState:ev,useActionState:ev,useOptimistic:function(e){var n=Zn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Ih.bind(null,Ne,!0,t),t.dispatch=n,[e,n]},useMemoCache:Yh,useCacheRefresh:function(){return Zn().memoizedState=IS.bind(null,Ne)},useEffectEvent:function(e){var n=Zn(),t={impl:e};return n.memoizedState=t,function(){if(Ye&2)throw Error(P(440));return t.impl.apply(void 0,arguments)}}},E1={readContext:Rn,use:nc,useCallback:f1,useContext:Rn,useEffect:Kh,useImperativeHandle:c1,useInsertionEffect:s1,useLayoutEffect:u1,useMemo:d1,useReducer:ku,useRef:i1,useState:function(){return ku(ba)},useDebugValue:Ph,useDeferredValue:function(e,n){var t=yn();return h1(t,$e.memoizedState,e,n)},useTransition:function(){var e=ku(ba)[0],n=yn().memoizedState;return[typeof e=="boolean"?e:zs(e),n]},useSyncExternalStore:Qy,useId:y1,useHostTransitionStatus:Gh,useFormState:nv,useActionState:nv,useOptimistic:function(e,n){var t=yn();return e1(t,$e,e,n)},useMemoCache:Yh,useCacheRefresh:g1,useEffectEvent:l1},QS={readContext:Rn,use:nc,useCallback:f1,useContext:Rn,useEffect:Kh,useImperativeHandle:c1,useInsertionEffect:s1,useLayoutEffect:u1,useMemo:d1,useReducer:gf,useRef:i1,useState:function(){return gf(ba)},useDebugValue:Ph,useDeferredValue:function(e,n){var t=yn();return $e===null?Vh(t,e,n):h1(t,$e.memoizedState,e,n)},useTransition:function(){var e=gf(ba)[0],n=yn().memoizedState;return[typeof e=="boolean"?e:zs(e),n]},useSyncExternalStore:Qy,useId:y1,useHostTransitionStatus:Gh,useFormState:tv,useActionState:tv,useOptimistic:function(e,n){var t=yn();return $e!==null?e1(t,$e,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Yh,useCacheRefresh:g1,useEffectEvent:l1};function bf(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:Je({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var xd={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=pt(),r=Za(a);r.payload=n,t!=null&&(r.callback=t),n=Xa(e,r,a),n!==null&&(at(n,e,a),ql(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=pt(),r=Za(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=Xa(e,r,a),n!==null&&(at(n,e,a),ql(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=pt(),a=Za(t);a.tag=2,n!=null&&(a.callback=n),n=Xa(e,a,t),n!==null&&(at(n,e,t),ql(n,e,t))}};function rv(e,n,t,a,r,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,u):n.prototype&&n.prototype.isPureReactComponent?!ns(t,a)||!ns(r,i):!0}function iv(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&xd.enqueueReplaceState(n,n.state,null)}function Vr(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=Je({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function T1(e){co(e)}function z1(e){console.error(e)}function C1(e){co(e)}function wo(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function lv(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Sd(e,n,t){return t=Za(t),t.tag=3,t.payload={element:null},t.callback=function(){wo(e,n)},t}function _1(e){return e=Za(e),e.tag=3,e}function N1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){lv(n,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){lv(n,t,a),typeof r!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function ZS(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&qr(n,t,r,!0),t=Hn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Kn===null?jo():t.alternate===null&&hn===0&&(hn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===po?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Cf(e,a,r)),!1;case 22:return t.flags|=65536,a===po?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Cf(e,a,r)),!1}throw Error(P(435,t.tag))}return Cf(e,a,r),jo(),!1}if(De)return n=Hn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==od&&(e=Error(P(422),{cause:a}),as(_t(e,t)))):(a!==od&&(n=Error(P(423),{cause:a}),as(_t(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=_t(a,t),r=Sd(e.stateNode,a,r),yf(e,r),hn!==4&&(hn=2)),!1;var i=Error(P(520),{cause:a});if(i=_t(i,t),Il===null?Il=[i]:Il.push(i),hn!==4&&(hn=2),n===null)return!0;a=_t(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Sd(t.stateNode,a,e),yf(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Wa===null||!Wa.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=_1(r),N1(r,e,t,a),yf(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var $h=Error(P(461)),xn=!1;function wn(e,n,t,a){n.child=e===null?Ky(n,null,t,a):Kr(n,e.child,t,a)}function sv(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var u={};for(var f in a)f!=="ref"&&(u[f]=a[f])}else u=a;return Yr(n),a=Uh(e,n,t,u,i,r),f=Hh(),e!==null&&!xn?(Lh(e,n,r),xa(e,n,r)):(De&&f&&Jo(n),n.flags|=1,wn(e,n,a,r),n.child)}function uv(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!_h(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,O1(e,n,i,a,r)):(e=Lu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!Zh(e,r)){var u=i.memoizedProps;if(t=t.compare,t=t!==null?t:ns,t(u,a)&&e.ref===n.ref)return xa(e,n,r)}return n.flags|=1,e=ma(i,a),e.ref=n.ref,e.return=n,n.child=e}function O1(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(ns(i,a)&&e.ref===n.ref)if(xn=!1,n.pendingProps=a=i,Zh(e,r))e.flags&131072&&(xn=!0);else return n.lanes=e.lanes,xa(e,n,r)}return wd(e,n,t,a,r)}function j1(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return ov(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yu(n,i!==null?i.cachePool:null),i!==null?Fm(n,i):vd(),Gy(n);else return a=n.lanes=536870912,ov(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Yu(n,i.cachePool),Fm(n,i),Ja(),n.memoizedState=null):(e!==null&&Yu(n,null),vd(),Ja());return wn(e,n,r,t),n.child}function Pl(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function ov(e,n,t,a,r){var i=jh();return i=i===null?null:{parent:bn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Yu(n,null),vd(),Gy(n),e!==null&&qr(e,n,a,!0),n.childLanes=r,null}function Pu(e,n){return n=rc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function cv(e,n,t){return Kr(n,e.child,null,t),e=Pu(n,n.pendingProps),e.flags|=2,ot(n),n.memoizedState=null,e}function XS(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(De){if(a.mode==="hidden")return e=Pu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Pl(null,e);if(pd(n),(e=nn)?(e=Og(e,Nt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ar!==null?{id:Jt,overflow:Wt}:null,retryLane:536870912,hydrationErrors:null},t=By(e),t.return=n,n.child=t,On=n,nn=null)):e=null,e===null)throw rr(n);return n.lanes=536870912,null}return Pu(n,a)}var i=e.memoizedState;if(i!==null){var u=i.dehydrated;if(pd(n),r)if(n.flags&256)n.flags&=-257,n=cv(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(P(558));else if(xn||qr(e,n,t,!1),r=(t&e.childLanes)!==0,xn||r){if(ir.current===null){if(a=Fe,a!==null&&(u=ly(a,t),u!==0&&u!==i.retryLane))throw i.retryLane=u,Xr(e,u),at(a,e,u),$h;jo()}n=cv(e,n,t)}else e=i.treeContext,nn=Ot(u.nextSibling),On=n,De=!0,Qa=null,Nt=!1,e!==null&&Hy(n,e),n=Pu(n,a),n.flags|=134221824;return n}return e=ma(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function ui(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(P(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function wd(e,n,t,a,r){return Yr(n),t=Uh(e,n,t,a,void 0,r),a=Hh(),e!==null&&!xn?(Lh(e,n,r),xa(e,n,r)):(De&&a&&Jo(n),n.flags|=1,wn(e,n,t,r),n.child)}function fv(e,n,t,a,r,i){return Yr(n),n.updateQueue=null,t=$y(n,a,t,r),Iy(e),a=Hh(),e!==null&&!xn?(Lh(e,n,i),xa(e,n,i)):(De&&a&&Jo(n),n.flags|=1,wn(e,n,t,i),n.child)}function dv(e,n,t,a,r){if(Yr(n),n.stateNode===null){var i=xi,u=t.contextType;typeof u=="object"&&u!==null&&(i=Rn(u)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=xd,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Ah(n),u=t.contextType,i.context=typeof u=="object"&&u!==null?Rn(u):xi,i.state=n.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(bf(n,t,u,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&xd.enqueueReplaceState(i,i.state,null),kl(n,a,i,r),Yl(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var f=n.memoizedProps,m=Vr(t,f);i.props=m;var g=i.context,S=t.contextType;u=xi,typeof S=="object"&&S!==null&&(u=Rn(S));var E=t.getDerivedStateFromProps;S=typeof E=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||g!==u)&&iv(n,i,a,u),Ha=!1;var p=n.memoizedState;i.state=p,kl(n,a,i,r),Yl(),g=n.memoizedState,f||p!==g||Ha?(typeof E=="function"&&(bf(n,t,E,a),g=n.memoizedState),(m=Ha||rv(n,t,m,a,p,g,u))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=g),i.props=a,i.state=g,i.context=u,a=m):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,hd(e,n),u=n.memoizedProps,S=Vr(t,u),i.props=S,E=n.pendingProps,p=i.context,g=t.contextType,m=xi,typeof g=="object"&&g!==null&&(m=Rn(g)),f=t.getDerivedStateFromProps,(g=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==E||p!==m)&&iv(n,i,a,m),Ha=!1,p=n.memoizedState,i.state=p,kl(n,a,i,r),Yl();var T=n.memoizedState;u!==E||p!==T||Ha||e!==null&&e.dependencies!==null&&vo(e.dependencies)?(typeof f=="function"&&(bf(n,t,f,a),T=n.memoizedState),(S=Ha||rv(n,t,S,a,p,T,m)||e!==null&&e.dependencies!==null&&vo(e.dependencies))?(g||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,T,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,T,m)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=T),i.props=a,i.state=T,i.context=m,a=S):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,ui(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=Kr(n,e.child,null,r),n.child=Kr(n,null,t,r)):wn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=xa(e,n,r),e}function hv(e,n,t,a){return Lr(),n.flags|=256,wn(e,n,t,a),n.child}var Ed={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Td(e){return{baseLanes:e,cachePool:qy()}}function zd(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=dt),e}function D1(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(Bn.current&2)!==0),u&&(r=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,e===null){if(De){if(r?Fa(n):Ja(),(e=nn)?(e=Og(e,Nt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ar!==null?{id:Jt,overflow:Wt}:null,retryLane:536870912,hydrationErrors:null},t=By(e),t.return=n,n.child=t,On=n,nn=null)):e=null,e===null)throw rr(n);return s0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Ja(),r=n.mode,i=rc({mode:"hidden",children:i},r),a=Ar(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=Td(t),a.childLanes=zd(e,u,t),n.memoizedState=Ed,Pl(null,a)):(Fa(n),Qh(n,i))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return FS(e,n,i,u,a,m,f,t)}return r?(Ja(),r=a.fallback,i=n.mode,f=e.child,m=f.sibling,a=ma(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?r=ma(m,r):(r=Ar(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Pl(null,a),a=n.child,r=e.child.memoizedState,r===null?r=Td(t):(i=r.cachePool,i!==null?(f=bn._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=qy(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=zd(e,u,t),n.memoizedState=Ed,Pl(e.child,a)):(Fa(n),t=e.child,e=t.sibling,t=ma(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(u=n.deletions,u===null?(n.deletions=[e],n.flags|=16):u.push(e)),n.child=t,n.memoizedState=null,t)}function Qh(e,n){return n=rc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function rc(e,n){return e=tt(22,e,null,n),e.lanes=0,e}function yu(e,n,t){return Kr(n,e.child,null,t),e=Qh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function FS(e,n,t,a,r,i,u,f){if(t)return n.flags&256?(Fa(n),n.flags&=-257,yu(e,n,f)):n.memoizedState!==null?(Ja(),n.child=e.child,n.flags|=128,null):(Ja(),i=r.fallback,u=n.mode,r=rc({mode:"visible",children:r.children},u),i=Ar(i,u,f,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,Kr(n,e.child,null,f),r=n.child,r.memoizedState=Td(f),r.childLanes=zd(e,a,f),n.memoizedState=Ed,Pl(null,r));if(Fa(n),s0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error(P(419)),r.stack="",r.digest=a,as({value:r,source:null,stack:null})),yu(e,n,f)}if(xn||qr(e,n,f,!1),a=(f&e.childLanes)!==0,xn||a){if(ir.current!==null)return yu(e,n,f);if(a=Fe,a!==null&&(r=ly(a,f),r!==0&&r!==u.retryLane))throw u.retryLane=r,Xr(e,r),at(a,e,r),$h;return Xd(i)||jo(),yu(e,n,f)}return Xd(i)?(n.flags|=192,n.child=e.child,null):(e=u.treeContext,nn=Ot(i.nextSibling),On=n,De=!0,Qa=null,Nt=!1,e!==null&&Hy(n,e),n=Qh(n,r.children),n.flags|=134221824,n)}function mv(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),qu(e.return,n,t)}function vv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&go(t)===null&&(n=e),e=e.sibling}return n}function gu(e,n,t,a,r,i){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=r,u.treeForkCount=i)}function xf(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Cd(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var u=Bn.current;if(n.flags&128)return is(n,u),null;var f=(u&2)!==0;if(f?(u=u&1|2,n.flags|=128):u&=1,is(n,u),r==="backwards"&&e!==null?(xf(e),wn(e,n,a,t),xf(e)):wn(e,n,a,t),a=De?ts:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&mv(e,t,n);else if(e.tag===19)mv(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=vv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,xf(n)),gu(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&go(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}gu(n,!0,t,null,i,a);break;case"together":gu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=vv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),gu(n,!1,r,t,i,a)}return n.child}function pv(e,n,t){var a=n.pendingProps;return Ka(n,n.type,a.value),wn(e,n,a.children,t),n.child}function xa(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),sr|=n.lanes,!(t&n.childLanes))if(e!==null){if(qr(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(P(153));if(n.child!==null){for(e=n.child,t=ma(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ma(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Zh(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&vo(e)))}function JS(e,n,t){switch(n.tag){case 3:lo(n,n.stateNode.containerInfo),Ka(n,bn,e.memoizedState.cache),Lr();break;case 27:case 5:Wf(n);break;case 4:lo(n,n.stateNode.containerInfo);break;case 10:Ka(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,pd(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Fa(n),n.flags|=128,null;a=qr(e,n,t,!1);var r=n.child.childLanes;return a||t&r?D1(e,n,t):(Fa(n),e=xa(e,n,t),e!==null?e.sibling:null)}Fa(n);break;case 19:if(n.flags&128)return Cd(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(qr(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Cd(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),is(n,Bn.current),a)break;return null;case 22:return n.lanes=0,j1(e,n,t,n.pendingProps);case 24:Ka(n,bn,e.memoizedState.cache)}return xa(e,n,t)}function A1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)xn=!0;else{if(!Zh(e,t)&&!(n.flags&128))return xn=!1,JS(e,n,t);xn=!!(e.flags&131072)}else xn=!1,De&&n.flags&1048576&&Uy(n,ts,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=zr(n.elementType),n.type=e,typeof e=="function")_h(e)?(a=Vr(e,a),n.tag=1,n=dv(null,n,e,a,t)):(n.tag=0,n=wd(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===mh){n.tag=11,n=sv(null,n,e,a,t);break e}else if(r===vh){n.tag=14,n=uv(null,n,e,a,t);break e}else if(r===Xt){n.tag=10,n.type=e,n=pv(null,n,t);break e}}throw n=Ff(e)||e,Error(P(306,n,""))}}return n;case 0:return wd(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=Vr(a,n.pendingProps),dv(e,n,a,r,t);case 3:e:{if(lo(n,n.stateNode.containerInfo),e===null)throw Error(P(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,hd(e,n),kl(n,a,null,t);var u=n.memoizedState;if(a=u.cache,Ka(n,bn,a),a!==i.cache&&fd(n,[bn],t,!0),Yl(),a=u.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=hv(e,n,a,t);break e}else if(a!==r){r=_t(Error(P(424)),n),as(r),n=hv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(nn=Ot(e.firstChild),On=n,De=!0,Qa=null,Nt=!0,t=Ky(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Lr(),a===r){n=xa(e,n,t);break e}wn(e,n,a,t)}n=n.child}return n;case 26:return ui(e,n),e===null?(t=kv(n.type,null,n.pendingProps,null))?n.memoizedState=t:De||(n.stateNode=Sg(n.type,n.pendingProps,$a.current,n)):n.memoizedState=kv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Wf(n),e===null&&De&&(a=n.stateNode=jg(n.type,n.pendingProps,$a.current),On=n,Nt=!0,r=nn,cr(n.type)?(Fd=r,nn=Ot(a.firstChild)):nn=r),wn(e,n,n.pendingProps.children,t),ui(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&De&&((r=a=nn)&&(a=Iw(a,n.type,n.pendingProps,Nt),a!==null?(n.stateNode=a,On=n,nn=Ot(a.firstChild),Nt=!1,r=!0):r=!1),r||rr(n)),Wf(n),r=n.type,i=n.pendingProps,u=e!==null?e.memoizedProps:null,a=i.children,$d(r,i)?a=null:u!==null&&$d(r,u)&&(n.flags|=32),n.memoizedState!==null&&(r=Uh(e,n,kS,null,null,t),Vi._currentValue=r),ui(e,n),wn(e,n,a,t),n.child;case 6:return e===null&&De&&((e=t=nn)&&(t=$w(t,n.pendingProps,Nt),t!==null?(n.stateNode=t,On=n,nn=null,e=!0):e=!1),e||rr(n)),null;case 13:return D1(e,n,t);case 4:return lo(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Kr(n,null,a,t):wn(e,n,a,t),n.child;case 11:return sv(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,ui(e,n),wn(e,n,a,t),n.child;case 8:return wn(e,n,n.pendingProps.children,t),n.child;case 12:return wn(e,n,n.pendingProps.children,t),n.child;case 10:return pv(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Yr(n),r=Rn(r),a=a(r),n.flags|=1,wn(e,n,a,t),n.child;case 14:return uv(e,n,n.type,n.pendingProps,t);case 15:return O1(e,n,n.type,n.pendingProps,t);case 19:return Cd(e,n,t);case 31:return XS(e,n,t);case 22:return j1(e,n,t,n.pendingProps);case 24:return Yr(n),a=Rn(bn),e===null?(r=jh(),r===null&&(r=Fe,i=Oh(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},Ah(n),Ka(n,bn,r)):(e.lanes&t&&(hd(e,n),kl(n,null,null,t),Yl()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),Ka(n,bn,a)):(a=i.cache,Ka(n,bn,a),a!==r.cache&&fd(n,[bn],t,!0))),wn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:De&&Jo(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:ui(e,n),wn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(P(156,n.tag))}function fa(e){e.flags|=4}function Sf(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Vv(n,a):Vv(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(sg())e.flags|=8192;else throw Mr=po,Dh}else e.flags&=-16777217}function yv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Mg(n))if(sg())e.flags|=8192;else throw Mr=po,Dh}function bu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ay():536870912,e.lanes|=n,Li|=n)}function xl(e,n){if(!De)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function en(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function WS(e,n,t){var a=n.pendingProps;switch(Nh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),va(bn),Mi(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(ri(n)?fa(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,pf())),en(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(fa(n),i!==null?(en(n),yv(n,i)):(en(n),Sf(n,r,null,a,t))):i?i!==e.memoizedState?(fa(n),en(n),yv(n,i)):(en(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&fa(n),en(n),Sf(n,r,e,a,t)),null;case 27:if(so(n),t=$a.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&fa(n);else{if(!a){if(n.stateNode===null)throw Error(P(166));return en(n),n.subtreeFlags&=-33554433,null}e=ea.current,ri(n)?Vm(n):(e=jg(r,a,t),n.stateNode=e,fa(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(so(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&fa(n);else{if(!a){if(n.stateNode===null)throw Error(P(166));return en(n),n.subtreeFlags&=-33554433,null}if(i=ea.current,ri(n))Vm(n);else{var u=os($a.current);switch(i){case 1:i=u.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=u.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=u.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?u.createElement(r,{is:a.is}):u.createElement(r)}}i[An]=n,i[it]=a;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)i.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=i;e:switch(Un(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&fa(n)}}return en(n),n.subtreeFlags&=-33554433,Sf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&fa(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(P(166));if(e=$a.current,ri(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=On,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[An]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||bg(e.nodeValue,t)),e||rr(n,!0)}else e=os(e).createTextNode(a),e[An]=n,n.stateNode=e}return en(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=ri(n),t!==null){if(e===null){if(!a)throw Error(P(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(P(557));e[An]=n}else Lr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;en(n),e=!1}else t=pf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(ot(n),n):(ot(n),null);if(n.flags&128)throw Error(P(558))}return en(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=ri(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(P(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(P(317));r[An]=n}else Lr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;en(n),r=!1}else r=pf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(ot(n),n):(ot(n),null)}return ot(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),bu(n,n.updateQueue),en(n),null);case 4:return Mi(),e===null&&r0(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return va(n.type),en(n),null;case 19:if(Mh(n),a=n.memoizedState,a===null)return en(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)xl(a,!1);else{if(hn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=go(e),i!==null){for(n.flags|=128,xl(a,!1),e=i.updateQueue,n.updateQueue=e,bu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)My(t,e),t=t.sibling;return is(n,Bn.current&1|2),De&&da(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&ht()>No&&(n.flags|=128,r=!0,xl(a,!1),n.lanes=4194304)}else{if(!r)if(e=go(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,bu(n,e),xl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!De)return en(n),null}else 2*ht()-a.renderingStartTime>No&&t!==536870912&&(n.flags|=128,r=!0,xl(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ht(),e.sibling=null,i=Bn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||De?is(n,i):(t=i,an(Hn,n),an(Bn,t),Kn===null&&(Kn=n)),De&&da(n,a.treeForkCount),e}return en(n),null;case 22:case 23:return ot(n),Rh(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),t=n.updateQueue,t!==null&&bu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Mn(Rr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),va(bn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(P(156,n.tag))}function ew(e,n){switch(Nh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return va(bn),Mi(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return so(n),null;case 31:if(n.memoizedState!==null){if(ot(n),n.alternate===null)throw Error(P(340));Lr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(ot(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(P(340));Lr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Mh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Mi(),null;case 10:return va(n.type),null;case 22:case 23:return ot(n),Rh(),e!==null&&Mn(Rr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return va(bn),null;case 25:return null;default:return null}}function R1(e,n){switch(Nh(n),n.tag){case 3:va(bn),Mi();break;case 26:case 27:case 5:so(n);break;case 4:Mi();break;case 31:n.memoizedState!==null&&ot(n);break;case 13:ot(n);break;case 19:Mh(n);break;case 10:va(n.type);break;case 22:case 23:ot(n),Rh(),e!==null&&Mn(Rr);break;case 24:va(bn)}}function Cs(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,u=t.inst;a=i(),u.destroy=a}t=t.next}while(t!==r)}}catch(f){Ie(n,n.return,f)}}function lr(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var u=a.inst,f=u.destroy;if(f!==void 0){u.destroy=void 0,r=n;var m=t,g=f;try{g()}catch(S){Ie(r,m,S)}}}a=a.next}while(a!==i)}}catch(S){Ie(n,n.return,S)}}function M1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{Vy(n,t)}catch(a){Ie(e,e.return,a)}}}function B1(e,n,t){t.props=Vr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ie(e,n,a)}}function It(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=ya(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=Tg(i)),a=r.ref;break;case 7:if(e.stateNode===null){var u=new gt(e);rt(e.child,!1,Vw,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Ie(e,n,f)}}function Dn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Ie(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Ie(e,n,r)}else t.current=null}function Eo(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Ng(e.stateNode,n[t])}function gv(e){for(var n=e.return;n!==null&&(Fh(n)&&Ng(e.stateNode,n.stateNode),!Xh(n));)n=n.return}function Vl(e){for(var n=e.return;n!==null&&(Fh(n)&&Gw(e.stateNode,n.stateNode),!Xh(n));)n=n.return}function Xh(e){return e.tag===5||e.tag===3||e.tag===27}function Fh(e){return e&&e.tag===7&&e.stateNode!==null}function _d(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Ie(e,e.return,r)}}function wf(e,n,t){try{var a=e.stateNode;Cw(a,e.type,t,n),a[it]=n}catch(r){Ie(e,e.return,r)}}function U1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&cr(e.type)||e.tag===4}function Ef(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||U1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&cr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Nd(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Ft)),Eo(e,a),qe=!0;else if(r!==4&&(r===27&&(Eo(e,a),a=null,cr(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Nd(e,n,t,a),e=e.sibling;e!==null;)Nd(e,n,t,a),e=e.sibling}function To(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Eo(e,a),qe=!0;else if(r!==4&&(r===27&&(Eo(e,a),a=null,cr(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(To(e,n,t,a),e=e.sibling;e!==null;)To(e,n,t,a),e=e.sibling}function H1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Un(n,a,t),n[An]=e,n[it]=t}catch(i){Ie(e,e.return,i)}}var zo=!1,ft=null;function bv(e){(e.tag===30||e.subtreeFlags&33554432)&&(zo=!0)}var Zt=null;function xv(){var e=Zt;return Zt=null,e}var nt=0;function nl(e,n,t,a,r){return nt=0,L1(e.child,n,t,a,r)}function L1(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var f=Qd(u);a.push(f),f.view&&(i=!0)}else i||Qd(u).view&&(i=!0);zo=!0,wg(u,nt===0?n:n+"_"+nt,t),nt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||L1(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function ta(e,n){for(;e!==null;)e.tag===5?Eg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ta(e.child,n)),e=e.sibling}function Vu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Vu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(P(544));var t=n.name;n=Ea(n.default,n.share),n!=="none"&&(nl(e,t,n,null,!1)||ta(e.child,!1))}e=e.sibling}}function Od(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=ya(a,t),i=Ea(a.default,t.paired?a.share:a.enter);i!=="none"?nl(e,r,i,null,!1)?(Vu(e),t.paired||n||qi(e,a.onEnter)):ta(e.child,!1):Vu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Od(e,n),e=e.sibling;else Vu(e)}function jd(e){if(ft!==null&&ft.size!==0){var n=ft;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Ea(t.default,t.share);if(i!=="none"&&(nl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,qi(e,t.onShare)):ta(e.child,!1)),n.delete(a),n.size===0)break}}}jd(e)}e=e.sibling}}}function Dd(e){if(e.tag===30){var n=e.memoizedProps,t=ya(n,e.stateNode),a=ft!==null?ft.get(t):void 0,r=Ea(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(nl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,ft.delete(t),qi(e,n.onShare)):qi(e,n.onExit):ta(e.child,!1)),ft!==null&&jd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Dd(e),e=e.sibling;else ft!==null&&jd(e)}function q1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=ya(n,e.stateNode);n=Ea(n.default,n.update),e.flags&=-5,n!=="none"&&nl(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&q1(e);e=e.sibling}}function Ad(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,ta(e.child,!1))}Ad(e)}e=e.sibling}}function Gu(e){if(e.tag===30)e.stateNode.paired=null,ta(e.child,!1),Ad(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Gu(e),e=e.sibling;else Ad(e)}function Y1(e){for(e=e.child;e!==null;)e.tag===30?ta(e.child,!1):e.subtreeFlags&33554432&&Y1(e),e=e.sibling}function Jh(e,n,t,a,r,i,u){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(i!==null&&nt<i.length){var g=i[nt],S=Qd(m);(g.view||S.view)&&(f=!0);var E;if(E=(e.flags&4)===0)if(S.clip)E=!0;else{E=g.rect;var p=S.rect;E=E.y!==p.y||E.x!==p.x||E.height!==p.height||E.width!==p.width}E&&(e.flags|=4),S.abs?S=!g.abs:(g=g.rect,S=S.rect,S=g.height!==S.height||g.width!==S.width),S&&(e.flags|=32)}else e.flags|=32;e.flags&4&&wg(m,nt===0?t:t+"_"+nt,r),f&&e.flags&4||(Zt===null&&(Zt=[]),Zt.push(m,nt===0?a:a+"_"+nt,n.memoizedProps)),nt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?e.flags|=n.flags&32:Jh(e,n.child,t,a,r,i,u)&&(f=!0));n=n.sibling}return f}function k1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=ya(t,a),i=Ea(t.default,t.update),u;u=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;nt=0,r=Jh(a,f,r,r,i,u,!1),e.flags&4&&r&&qi(e,t.onUpdate)}else e.subtreeFlags&33554432&&k1(e);e=e.sibling}}var Cn=!1,Pe=!1,Kt=!1,Tf=!1,Sv=typeof WeakSet=="function"?WeakSet:Set,_n=null,Pt=!1,Dl=!1,Co=!1,Rd=!1;function nw(e,n,t){if(e=e.containerInfo,Gd=Gi,e=Cy(e),Th(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var f=0,m=-1,g=-1,S=0,E=0,p=e,T=null;n:for(;;){for(var j;p!==a||i!==0&&p.nodeType!==3||(m=f+i),p!==u||r!==0&&p.nodeType!==3||(g=f+r),p.nodeType===3&&(f+=p.nodeValue.length),(j=p.firstChild)!==null;)T=p,p=j;for(;;){if(p===e)break n;if(T===a&&++S===i&&(m=f),T===u&&++E===r&&(g=f),(j=p.nextSibling)!==null)break;p=T,T=p.parentNode}p=j}a=m===-1||g===-1?null:{start:m,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(Id={focusedElem:e,selectionRange:a},Gi=!1,t=(t&335544064)===t,_n=n,n=t?9270:1024;_n!==null;){if(e=_n,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Dd(a[i]);if(e.alternate===null&&e.flags&2)t&&bv(e),xu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Dd(a),xu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&bv(e),xu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,_n=a):(t&&q1(e),xu(t))}}ft=null}function xu(e){for(;_n!==null;){var n=_n,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var u=Vr(n.type,r);t=i.getSnapshotBeforeUpdate(u,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(f){Ie(n,n.return,f)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Zd(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Zd(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=ya(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Ea(r.default,r.update),r!=="none"&&nl(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(P(163))}if(a=n.sibling,a!==null){a.return=n.return,_n=a;break}_n=n.return}}function K1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vt(e,t),a&4&&Cs(5,t);break;case 1:if(Vt(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(u){Ie(t,t.return,u)}else{var r=Vr(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Ie(t,t.return,u)}}a&64&&M1(t),a&512&&It(t,t.return);break;case 3:if(Vt(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{Vy(e,n)}catch(u){Ie(t,t.return,u)}}break;case 27:n===null&&a&4&&H1(t);case 26:case 5:Vt(e,t),n===null&&a&4&&_d(t),a&512&&It(t,t.return);break;case 12:Vt(e,t);break;case 31:Vt(e,t),a&4&&I1(e,t);break;case 13:Vt(e,t),a&4&&$1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=hw.bind(null,t),Qw(e,t))));break;case 22:if(a=t.memoizedState!==null||Cn,!a){var i=n!==null&&n.memoizedState!==null||Pe;n=Cn,r=Pe,Cn=a,(Pe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),Bt(e,t,a)):Vt(e,t),Cn=n,Pe=r}break;case 30:Vt(e,t),a&512&&It(t,t.return);break;case 7:a&512&&It(t,t.return);default:Vt(e,t)}}function Md(e,n){for(e=e.child;e!==null;)P1(e,n),e=e.sibling}function P1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,u=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(m){Ie(e,e.return,m)}Bd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,qe=!0}catch(m){Ie(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?Bv(f,!0):Bv(e.stateNode,!1)}catch(m){Ie(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&Md(e,n);break;default:Md(e,n)}}function Bd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:P1(t,a);break e;case 22:t.memoizedState===null&&Bd(t,a);break e;default:Bd(t,a)}}e=e.sibling}}function V1(e){var n=e.alternate;n!==null&&(e.alternate=null,V1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Io(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var un=null,Wn=!1;function Mt(e,n,t){for(t=t.child;t!==null;)G1(e,n,t),t=t.sibling}function G1(e,n,t){if(mt&&typeof mt.onCommitFiberUnmount=="function")try{mt.onCommitFiberUnmount(bs,t)}catch{}switch(t.tag){case 26:Pe||Dn(t,n),Mt(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Pe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Pe||Dn(t,n),Vl(t);var a=un,r=Wn;cr(t.type)&&(un=t.stateNode,Wn=!1),Mt(e,n,t),Dg(t.stateNode,t.type,t.memoizedProps),un=a,Wn=r;break;case 5:Pe||Dn(t,n),Vl(t);case 6:if(t.tag===6&&Vl(t),a=un,r=Wn,un=null,Mt(e,n,t),un=a,Wn=r,un!==null)if(Wn)try{(un.nodeType===9?un.body:un.nodeName==="HTML"?un.ownerDocument.body:un).removeChild(t.stateNode),qe=!0}catch(i){Ie(t,n,i)}else try{un.removeChild(t.stateNode),qe=!0}catch(i){Ie(t,n,i)}break;case 18:un!==null&&(Wn?(e=un,Mv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Ii(e)):Mv(un,t.stateNode));break;case 4:a=un,r=Wn,un=t.stateNode.containerInfo,Wn=!0,Mt(e,n,t),un=a,Wn=r;break;case 0:case 11:case 14:case 15:lr(2,t,n),Pe||lr(4,t,n),Mt(e,n,t);break;case 1:Pe||(Dn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&B1(t,n,a)),Mt(e,n,t);break;case 21:Mt(e,n,t);break;case 22:Pe=(a=Pe)||t.memoizedState!==null,Mt(e,n,t),Pe=a;break;case 30:Dn(t,n),Mt(e,n,t);break;case 7:Pe||Dn(t,n),Mt(e,n,t);break;default:Mt(e,n,t)}}function I1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ii(e)}catch(t){Ie(n,n.return,t)}}}function $1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ii(e)}catch(t){Ie(n,n.return,t)}}function tw(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Sv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Sv),n;default:throw Error(P(435,e.tag))}}function Su(e,n){var t=tw(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=mw.bind(null,e,a);a.then(r,r)}})}function $n(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(cr(m.type)){un=m.stateNode,Wn=!1;break e}break;case 5:un=m.stateNode,Wn=!1;break e;case 3:case 4:un=m.stateNode.containerInfo,Wn=!0;break e}m=m.return}if(un===null)throw Error(P(160));G1(u,f,i),un=null,Wn=!1,u=i.alternate,u!==null&&(u.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Q1(n,e,t),n=n.sibling}var Ht=null;function Q1(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var u=a[i];u.ref.impl=u.nextImpl}$n(n,e,t),Qn(e),r&4&&(lr(3,e,e.return),Cs(3,e),lr(5,e,e.return));break;case 1:$n(n,e,t),Qn(e),r&512&&(Pe||a===null||Dn(a,a.return)),r&64&&Cn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=Ht,$n(n,e,t),Qn(e),r&512&&(Pe||a===null||Dn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Cn)e.stateNode=Sg(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[ws]||a[An]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Un(a,n,t),a[An]=e,Nn(a),n=a;break e;case"link":if(i=Pv("link","href",r).get(n+(t.href||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(u,1);break n}}a=r.createElement(n),Un(a,n,t),r.head.appendChild(a);break;case"meta":if(i=Pv("meta","content",r).get(n+(t.content||""))){for(u=0;u<i.length;u++)if(a=i[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(u,1);break n}}a=r.createElement(n),Un(a,n,t),r.head.appendChild(a);break;default:throw Error(P(468,n))}a[An]=e,Nn(a),n=a}e.stateNode=n}else Cn||Jd(i,e.type,e.stateNode);else e.stateNode=Kv(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Pe||n.parentNode.removeChild(n)):r.count--,t===null?Cn||Jd(i,e.type,e.stateNode):Kv(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&wf(e,e.memoizedProps,a.memoizedProps);break;case 27:$n(n,e,t),Qn(e),r&512&&(Pe||a===null||Dn(a,a.return)),a!==null&&r&4&&wf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=Kt,Kt=!1,$n(n,e,t),Kt=i,Qn(e),r&512&&(Pe||a===null||Dn(a,a.return)),e.flags&32){n=e.stateNode;try{Ui(n,""),qe=!0}catch(S){Ie(e,e.return,S)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,wf(e,n,a!==null?a.memoizedProps:n)),r&1024&&(Tf=!0);break;case 6:if($n(n,e,t),Qn(e),r&4){if(e.stateNode===null)throw Error(P(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,qe=!0}catch(S){Ie(e,e.return,S)}}break;case 3:if(qe=!1,Zu=null,i=Ht,Ht=cs(n.containerInfo),$n(n,e,t),Ht=i,Qn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Ii(n.containerInfo)}catch(S){Ie(e,e.return,S)}Tf&&(Tf=!1,Z1(e)),qe=!1;break;case 4:r=Kt,Kt=Cn,a=Cm(),i=Ht,Ht=cs(e.stateNode.containerInfo),$n(n,e,t),Qn(e),Ht=i,qe&&Dl&&(Co=!0),qe=a,Kt=r;break;case 12:$n(n,e,t),Qn(e);break;case 31:$n(n,e,t),Qn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Su(e,n)));break;case 13:$n(n,e,t),Qn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(ic=ht()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Su(e,n)));break;case 22:i=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var f=Cn,m=Pe,g=Kt;Cn=f||i,Kt=g||i,Pe=m||u,$n(n,e,t),Pe=m,Kt=g,Cn=f,Qn(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||u||Cn||Pe||(n=u||Pe,t=Cn,a=Pe,Cn=i||Cn,Pe=n,Ba(e,2),Cn=t,Pe=a),!i&&Kt||Md(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Su(e,t))));break;case 19:$n(n,e,t),Qn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Su(e,n)));break;case 30:r&512&&(Pe||a===null||Dn(a,a.return)),r=Cm(),i=Dl,u=(t&335544064)===t,f=e.memoizedProps,Dl=u&&Ea(f.default,f.update)!=="none",$n(n,e,t),Qn(e),u&&a!==null&&qe&&(e.flags|=4),Dl=i,qe=r;break;case 21:break;case 7:r&512&&(Pe||a===null||Dn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:$n(n,e,t),Qn(e)}}function Qn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(U1(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Fh(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(Xh(r))break;r=r.return}var u=a;if(t==null)throw Error(P(160));switch(t.tag){case 27:var f=t.stateNode,m=Ef(e);To(e,m,f,u);break;case 5:var g=t.stateNode;t.flags&32&&(Ui(g,""),t.flags&=-33);var S=Ef(e);To(e,S,g,u);break;case 3:case 4:var E=t.stateNode.containerInfo,p=Ef(e);Nd(e,p,E,u);break;default:throw Error(P(161))}}catch(T){Ie(e,e.return,T)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Z1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Z1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gi=!0,n.reset(),Gi=!1),e=e.sibling}}function ii(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)X1(n,e),n=n.sibling;else k1(n)}function X1(e,n){var t=e.alternate;if(t===null)Od(e,!1);else switch(e.tag){case 3:if(Rd=Pt=!1,xv(),ii(n,e),!Pt&&!Co){if(e=Zt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Eg(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Rd=!0}Zt=null;break;case 5:ii(n,e);break;case 4:a=Pt,Pt=!1,ii(n,e),Pt&&(Co=!0),Pt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Od(e,!1):ii(n,e));break;case 30:a=Pt,r=xv(),Pt=!1,ii(n,e),Pt&&(e.flags|=4);var i=e.memoizedProps,u=e.stateNode;n=ya(i,u),u=ya(t.memoizedProps,u);var f=Ea(i.default,i.update);f==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,nt=0,n=Jh(e,t,n,u,f,i,!0),nt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(qi(e,e.memoizedProps.onUpdate),Zt=r):r!==null&&(r.push.apply(r,Zt),Zt=r),Pt=e.flags&32?!0:a;break;default:ii(n,e)}}function Vt(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)K1(e,n.alternate,n),n=n.sibling}function Ba(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:lr(4,t,t.return),Ba(t,a);break;case 1:Dn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&B1(t,t.return,r),Ba(t,a);break;case 27:a&2&&Dg(t.stateNode,t.type,t.memoizedProps);case 5:Dn(t,t.return),t.tag!==5&&t.tag!==27||Vl(t),Ba(t,a);break;case 6:Vl(t);break;case 26:Dn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Pe||r.parentNode.removeChild(r),Ba(t,a);break;case 22:t.memoizedState===null&&Ba(t,a);break;case 30:Dn(t,t.return),Ba(t,a);break;case 7:Dn(t,t.return);default:Ba(t,a)}e=e.sibling}}function Bt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,u=i.flags,f=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:Bt(r,i,t),Cs(4,i);break;case 1:if(Bt(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(S){Ie(a,a.return,S)}if(a=i,r=a.updateQueue,r!==null){var m=a.stateNode;try{var g=r.shared.hiddenCallbacks;if(g!==null)for(r.shared.hiddenCallbacks=null,r=0;r<g.length;r++)Py(g[r],m)}catch(S){Ie(a,a.return,S)}}f&&u&64&&M1(i),It(i,i.return);break;case 27:t&2&&H1(i);case 5:i.tag!==5&&i.tag!==27||gv(i),Bt(r,i,t),f&&a===null&&u&4&&_d(i),It(i,i.return);break;case 6:gv(i);break;case 26:m=i.stateNode,i.memoizedState!==null||m===null||Cn||Jd(cs(m.ownerDocument),i.type,m),Bt(r,i,t),f&&a===null&&u&4&&_d(i),It(i,i.return);break;case 12:Bt(r,i,t);break;case 31:Bt(r,i,t),f&&u&4&&I1(r,i);break;case 13:Bt(r,i,t),f&&u&4&&$1(r,i);break;case 22:i.memoizedState===null&&Bt(r,i,t),It(i,i.return);break;case 30:Bt(r,i,t),It(i,i.return);break;case 7:It(i,i.return);default:Bt(r,i,t)}n=n.sibling}}function Wh(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Ts(t))}function e0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ts(e))}function wt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)F1(e,n,t,a),n=n.sibling;else r&&Y1(n)}function F1(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Gu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:wt(e,n,t,a),i&2048&&Cs(9,n);break;case 1:wt(e,n,t,a);break;case 3:wt(e,n,t,a),r&&Rd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&Ts(i)));break;case 12:if(i&2048){wt(e,n,t,a),i=n.stateNode;try{var u=n.memoizedProps,f=u.id,m=u.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(g){Ie(n,n.return,g)}}else wt(e,n,t,a);break;case 31:wt(e,n,t,a);break;case 13:wt(e,n,t,a);break;case 23:break;case 22:u=n.stateNode,f=n.alternate,n.memoizedState!==null?(r&&f!==null&&f.memoizedState===null&&Gu(f),u._visibility&2?wt(e,n,t,a):Gl(e,n)):(r&&f!==null&&f.memoizedState!==null&&Gu(n),u._visibility&2?wt(e,n,t,a):(u._visibility|=2,oi(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&Wh(f,n);break;case 24:wt(e,n,t,a),i&2048&&e0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(ta(i.child,!0),ta(n.child,!0))),wt(e,n,t,a);break;default:wt(e,n,t,a)}}function oi(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,u=n,f=t,m=a,g=u.flags;switch(u.tag){case 0:case 11:case 15:oi(i,u,f,m,r),Cs(8,u);break;case 23:break;case 22:var S=u.stateNode;u.memoizedState!==null?S._visibility&2?oi(i,u,f,m,r):Gl(i,u):(S._visibility|=2,oi(i,u,f,m,r)),r&&g&2048&&Wh(u.alternate,u);break;case 24:oi(i,u,f,m,r),r&&g&2048&&e0(u.alternate,u);break;default:oi(i,u,f,m,r)}n=n.sibling}}function Gl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Gl(t,a),r&2048&&Wh(a.alternate,a);break;case 24:Gl(t,a),r&2048&&e0(a.alternate,a);break;default:Gl(t,a)}n=n.sibling}}var Cr=8192;function Er(e,n,t){if(e.subtreeFlags&Cr)for(e=e.child;e!==null;)J1(e,n,t),e=e.sibling}function J1(e,n,t){switch(e.tag){case 26:Er(e,n,t),e.flags&Cr&&(e.memoizedState!==null?u3(t,Ht,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Gv(t,e)));break;case 5:Er(e,n,t),e.flags&Cr&&(e=e.stateNode,(n&335544128)===n&&Gv(t,e));break;case 3:case 4:var a=Ht;Ht=cs(e.stateNode.containerInfo),Er(e,n,t),Ht=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Cr,Cr=16777216,Er(e,n,t),Cr=a):Er(e,n,t));break;case 30:if(e.flags&Cr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,ft===null&&(ft=new Map),ft.set(a,r)}Er(e,n,t);break;default:Er(e,n,t)}}function W1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Sl(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];_n=a,ng(a,e)}W1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)eg(e),e=e.sibling}function eg(e){switch(e.tag){case 0:case 11:case 15:Sl(e),e.flags&2048&&lr(9,e,e.return);break;case 3:Sl(e);break;case 12:Sl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Iu(e)):Sl(e);break;default:Sl(e)}}function Iu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];_n=a,ng(a,e)}W1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:lr(8,n,n.return),Iu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Iu(n));break;default:Iu(n)}e=e.sibling}}function ng(e,n){for(;_n!==null;){var t=_n;switch(t.tag){case 0:case 11:case 15:lr(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ts(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,_n=a;else e:for(t=e;_n!==null;){a=_n;var r=a.sibling,i=a.return;if(V1(a),a===t){_n=null;break e}if(r!==null){r.return=i,_n=r;break e}_n=i}}}var aw={getCacheForType:function(e){var n=Rn(bn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Rn(bn).controller.signal}},rw=typeof WeakMap=="function"?WeakMap:Map,Ye=0,Fe=null,Re=null,Ue=0,Ve=0,st=null,Pa=!1,tl=!1,n0=!1,Sa=0,hn=0,sr=0,Br=0,_o=0,dt=0,Li=0,Il=null,et=null,Ud=!1,ic=0,tg=0,No=1/0,Oo=null,Wa=null,cn=0,qt=null,Gr=null,na=0,Hd=0,Ld=null,ag=null,Di=null,Ai=null,Ri=null,$l=0,$u=null;function pt(){return Ye&2&&Ue!==0?Ue&-Ue:Ee.T!==null?a0():sy()}function rg(){if(dt===0)if(!(Ue&536870912)||De){var e=cu;cu<<=1,!(cu&3932160)&&(cu=262144),dt=e}else dt=536870912;return e=Hn.current,e!==null&&(e.flags|=32),dt}function qi(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=Tg(ya(e.memoizedProps,t))),Ai===null&&(Ai=[]),Ai.push(n.bind(null,a))}}function at(e,n,t){(e===Fe&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)&&(Yi(e,0),Va(e,Ue,dt,!1)),Ss(e,t),(!(Ye&2)||e!==Fe)&&(e===Fe&&(!(Ye&2)&&(Br|=t),hn===4&&Va(e,Ue,dt,!1)),ia(e))}function ig(e,n,t){if(Ye&6)throw Error(P(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||xs(e,n),r=a?sw(e,n):zf(e,n,!0),i=a;do{if(r===0){tl&&!a&&Va(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!iw(t)){r=zf(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;e:{var f=e;r=Il;var m=f.current.memoizedState.isDehydrated;if(m&&(Yi(f,u).flags|=256),u=zf(f,u,!1),u!==2&&u!==6){if(n0&&!m){f.errorRecoveryDisabledLanes|=i,Br|=i,r=4;break e}i=et,et=r,i!==null&&(et===null?et=i:et.push.apply(et,i))}r=u}if(i=!1,r!==2)continue}}if(r===1){Yi(e,0),Va(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(P(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Va(a,n,dt,!Pa);break e;case 2:et=null;break;case 3:case 5:break;default:throw Error(P(329))}if((n&62914560)===n&&(r=ic+300-ht(),10<r)){if(Va(a,n,dt,!Pa),Go(a,0,!0)!==0)break e;na=n,a.timeoutHandle=i0(wv.bind(null,a,t,et,Oo,Ud,n,dt,Br,Li,Pa,i,"Throttled",-0,0),r);break e}wv(a,t,et,Oo,Ud,n,dt,Br,Li,Pa,i,null,-0,0)}}break}while(!0);ia(e)}function wv(e,n,t,a,r,i,u,f,m,g,S,E,p,T){e.timeoutHandle=-1;var j=n.subtreeFlags,M=(i&335544064)===i;if(E=null,(M||j&8192||(j&16785408)===16785408)&&(E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ft},ft=null,J1(n,i,E),M&&(j=E,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(j.count++,j.waitingForViewTransition=!0,j=fs.bind(j),M.finished.then(j,j))),j=(i&62914560)===i?ic-ht():(i&4194048)===i?tg-ht():0,j=o3(E,j),j!==null)){na=i,e.cancelPendingCommit=j(Tv.bind(null,e,n,i,t,a,r,u,f,m,g,S,E,null,p,T)),Va(e,i,u,!g);return}Tv(e,n,i,t,a,r,u,f,m,g,S,E)}function iw(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!yt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Va(e,n,t,a){n=ty(e,n),n&=~_o,n&=~Br,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-vt(r),u=1<<i;a[i]=-1,r&=~u}t!==0&&ry(e,t,n)}function lc(){return Ye&6?!0:(_s(0),!1)}function t0(){if(Re!==null){if(Ve===0)var e=Re.return;else e=Re,ha=Fr=null,qh(e),Ni=null,rs=0,e=Re;for(;e!==null;)R1(e.alternate,e),e=e.return;Re=null}}function Yi(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Ow(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),na=0,t0(),Fe=e,Re=t=ma(e.current,null),Ue=n,Ve=0,st=null,Pa=!1,tl=xs(e,n),n0=!1,Li=dt=_o=Br=sr=hn=0,et=Il=null,Ud=!1,Sa=ty(e,n),Xo(),t}function lg(e,n){Ne=null,Ee.H=So,n===el||n===Wo?(n=Zm(),Ve=3):n===Dh?(n=Zm(),Ve=4):Ve=n===$h?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,st=n,Re===null&&(hn=1,wo(e,_t(n,e.current)))}function sg(){var e=Hn.current;return e===null?!0:(Ue&4194048)===Ue?Kn===null:(Ue&62914560)===Ue||Ue&536870912?e===Kn:!1}function ug(){var e=Ee.H;return Ee.H=So,e===null?So:e}function og(){var e=Ee.A;return Ee.A=aw,e}function jo(){hn=4,Pa||(Ue&4194048)!==Ue&&Hn.current!==null||(tl=!0),!(sr&134217727)&&!(Br&134217727)||Fe===null||Va(Fe,Ue,dt,!1)}function zf(e,n,t){var a=Ye;Ye|=2;var r=ug(),i=og();(Fe!==e||Ue!==n)&&(Oo=null,Yi(e,n)),n=!1;var u=hn;e:do try{if(Ve!==0&&Re!==null){var f=Re,m=st;switch(Ve){case 8:t0(),u=6;break e;case 3:case 2:case 9:case 6:Hn.current===null&&(n=!0);var g=Ve;if(Ve=0,st=null,Ei(e,f,m,g),t&&tl){u=0;break e}break;default:g=Ve,Ve=0,st=null,Ei(e,f,m,g)}}lw(),u=hn;break}catch(S){lg(e,S)}while(!0);return n&&e.shellSuspendCounter++,ha=Fr=null,Ye=a,Ee.H=r,Ee.A=i,Re===null&&(Fe=null,Ue=0,Xo()),u}function lw(){for(;Re!==null;)cg(Re)}function sw(e,n){var t=Ye;Ye|=2;var a=ug(),r=og();Fe!==e||Ue!==n?(Oo=null,No=ht()+500,Yi(e,n)):tl=xs(e,n);e:do try{if(Ve!==0&&Re!==null){n=Re;var i=st;n:switch(Ve){case 1:Ve=0,st=null,Ei(e,n,i,1);break;case 2:case 9:if(Qm(i)){Ve=0,st=null,Ev(n);break}n=function(){Ve!==2&&Ve!==9||Fe!==e||(Ve=7),ia(e)},i.then(n,n);break e;case 3:Ve=7;break e;case 4:Ve=5;break e;case 7:Qm(i)?(Ve=0,st=null,Ev(n)):(Ve=0,st=null,Ei(e,n,i,7));break;case 5:var u=null;switch(Re.tag){case 26:u=Re.memoizedState;case 5:case 27:var f=Re;if(u?Mg(u):f.stateNode.complete){Ve=0,st=null;var m=f.sibling;if(m!==null)Re=m;else{var g=f.return;g!==null?(Re=g,sc(g)):Re=null}break n}}Ve=0,st=null,Ei(e,n,i,5);break;case 6:Ve=0,st=null,Ei(e,n,i,6);break;case 8:t0(),hn=6;break e;default:throw Error(P(462))}}uw();break}catch(S){lg(e,S)}while(!0);return ha=Fr=null,Ee.H=a,Ee.A=r,Ye=t,Re!==null?0:(Fe=null,Ue=0,Xo(),hn)}function uw(){for(;Re!==null&&!zx();)cg(Re)}function cg(e){var n=A1(e.alternate,e,Sa);e.memoizedProps=e.pendingProps,n===null?sc(e):Re=n}function Ev(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=fv(t,n,n.pendingProps,n.type,void 0,Ue);break;case 11:n=fv(t,n,n.pendingProps,n.type.render,n.ref,Ue);break;case 5:qh(n);var a=n;a===On&&(De?(mo(a),a.tag===5&&a.stateNode!=null&&(nn=a.stateNode)):(mo(a),De=!0));default:R1(t,n),n=Re=My(n,Sa),n=A1(t,n,Sa)}e.memoizedProps=e.pendingProps,n===null?sc(e):Re=n}function Ei(e,n,t,a){ha=Fr=null,qh(n),Ni=null,rs=0;var r=n.return;try{if(ZS(e,r,n,t,Ue)){hn=1,wo(e,_t(t,e.current)),Re=null;return}}catch(i){if(r!==null)throw Re=r,i;hn=1,wo(e,_t(t,e.current)),Re=null;return}n.flags&32768?(De||a===1?e=!0:tl||Ue&536870912?e=!1:(Pa=e=!0,(a===2||a===9||a===3||a===6)&&(a=Hn.current,a!==null&&a.tag===13&&(a.flags|=16384))),fg(n,e)):sc(n)}function sc(e){var n=e;do{if(n.flags&32768){fg(n,Pa);return}e=n.return;var t=WS(n.alternate,n,Sa);if(t!==null){Re=t;return}if(n=n.sibling,n!==null){Re=n;return}Re=n=e}while(n!==null);hn===0&&(hn=5)}function fg(e,n){do{var t=ew(e.alternate,e);if(t!==null){t.flags&=32767,Re=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Re=e;return}Re=e=t}while(e!==null);hn=6,Re=null}function Tv(e,n,t,a,r,i,u,f,m,g,S,E){e.cancelPendingCommit=null;do uc();while(cn!==0);if(Ye&6)throw Error(P(327));if(n!==null){if(n===e.current)throw Error(P(177));e===Fe&&(Re=Fe=null,Ue=0),Gr=n,qt=e,na=t,Ld=r,ag=a,ow(e,n,t,u,f,m,E)}}function ow(e,n,t,a,r,i,u){var f=n.lanes|n.childLanes;if(Hd=f,f|=zh,Bx(e,t,f,a,r,i),Ai=null,(t&335544064)===t?(Ri=HS(e),a=10262):(Ri=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,vw(uo,function(){return Kd(),null})):(e.callbackNode=null,e.callbackPriority=0),zo=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=Ee.T,Ee.T=null,r=ke.p,ke.p=2,i=Ye,Ye|=4;try{nw(e,n,t)}finally{Ye=i,ke.p=r,Ee.T=a}}cn=1,zo?Di=Bw(u,e.containerInfo,Ri,qd,Yd,fw,kd,Kd,cw):(qd(),Yd(),kd())}function cw(e){if(cn!==0){var n=qt.onRecoverableError;n(e,{componentStack:null})}}function fw(){cn===3&&(cn=0,X1(Gr,qt),cn=4)}function qd(){if(cn===1){cn=0;var e=qt,n=Gr,t=na,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=Ee.T,Ee.T=null;var r=ke.p;ke.p=2;var i=Ye;Ye|=4;try{Dl=Co=!1,Q1(n,e,t),t=Id;var u=Cy(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(u!==f&&f&&f.ownerDocument&&zy(f.ownerDocument.documentElement,f)){if(m!==null&&Th(f)){var g=m.start,S=m.end;if(S===void 0&&(S=g),"selectionStart"in f)f.selectionStart=g,f.selectionEnd=Math.min(S,f.value.length);else{var E=f.ownerDocument||document,p=E&&E.defaultView||window;if(p.getSelection){var T=p.getSelection(),j=f.textContent.length,M=Math.min(m.start,j),Z=m.end===void 0?M:Math.min(m.end,j);!T.extend&&M>Z&&(u=Z,Z=M,M=u);var C=Ym(f,M),_=Ym(f,Z);if(C&&_&&(T.rangeCount!==1||T.anchorNode!==C.node||T.anchorOffset!==C.offset||T.focusNode!==_.node||T.focusOffset!==_.offset)){var O=E.createRange();O.setStart(C.node,C.offset),T.removeAllRanges(),M>Z?(T.addRange(O),T.extend(_.node,_.offset)):(O.setEnd(_.node,_.offset),T.addRange(O))}}}}for(E=[],T=f;T=T.parentNode;)T.nodeType===1&&E.push({element:T,left:T.scrollLeft,top:T.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<E.length;f++){var D=E[f];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}Gi=!!Gd,Id=Gd=null}finally{Ye=i,ke.p=r,Ee.T=a}}e.current=n,cn=2}}function Yd(){if(cn===2){cn=0;var e=qt,n=Gr,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=Ee.T,Ee.T=null;var a=ke.p;ke.p=2;var r=Ye;Ye|=4;try{K1(e,n.alternate,n)}finally{Ye=r,ke.p=a,Ee.T=t}}cn=3}}function kd(){if(cn===4||cn===3){cn=0;var e=Di;Di=null,Cx();var n=qt,t=Gr,a=na,r=ag,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?cn=5:(cn=0,Gr=qt=null,dg(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(Wa=null),gh(a),t=t.stateNode,mt&&typeof mt.onCommitFiberRoot=="function")try{mt.onCommitFiberRoot(bs,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=Ee.T,i=ke.p,ke.p=2,Ee.T=null;try{for(var u=n.onRecoverableError,f=0;f<r.length;f++){var m=r[f];u(m.value,{componentStack:m.stack})}}finally{Ee.T=t,ke.p=i}}if(r=Ai,u=Ri,Ri=null,r!==null&&(Ai=null,u===null&&(u=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(u),t!==void 0&&e.finished.finally(t);na&3&&uc(),ia(n),i=n.pendingLanes,a&261930&&i&42?n===$u?$l++:($l=0,$u=n):($l=0,$u=null),_s(0)}}function dg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Ts(n)))}function uc(){return Di!==null&&(Di.skipTransition(),Di=null),qd(),Yd(),kd(),Kd()}function Kd(){if(cn!==5)return!1;var e=qt,n=Hd;Hd=0;var t=gh(na),a=Ee.T,r=ke.p;try{ke.p=32>t?32:t,Ee.T=null,t=Ld,Ld=null;var i=qt,u=na;if(cn=0,Gr=qt=null,na=0,Ye&6)throw Error(P(331));var f=Ye;if(Ye|=4,eg(i.current),F1(i,i.current,u,t),Ye=f,_s(0,!1),mt&&typeof mt.onPostCommitFiberRoot=="function")try{mt.onPostCommitFiberRoot(bs,i)}catch{}return!0}finally{ke.p=r,Ee.T=a,dg(e,n)}}function zv(e,n,t){n=_t(t,n),n=Sd(e.stateNode,n,2),e=Xa(e,n,2),e!==null&&(Ss(e,2),ia(e))}function Ie(e,n,t){if(e.tag===3)zv(e,e,t);else for(;n!==null;){if(n.tag===3){zv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Wa===null||!Wa.has(a))){e=_t(t,e),t=_1(2),a=Xa(n,t,2),a!==null&&(N1(t,a,n,e),Ss(a,2),ia(a));break}}n=n.return}}function Cf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new rw;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(n0=!0,r.add(t),e=dw.bind(null,e,n,t),n.then(e,e))}function dw(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,Fe===e&&(Ue&t)===t&&(hn===4||hn===3&&(Ue&62914560)===Ue&&300>ht()-ic?Ye&2?_o|=t:Yi(e,0):_o|=t,Li===Ue&&(Li=0)),ia(e)}function hg(e,n){n===0&&(n=ay()),e=Xr(e,n),e!==null&&(Ss(e,n),ia(e))}function hw(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),hg(e,t)}function mw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(P(314))}a!==null&&a.delete(n),hg(e,t)}function vw(e,n){return ph(e,n)}var ki=null,ci=null,Pd=!1,Do=!1,_f=!1,Ga=0;function ia(e){e!==ci&&e.next===null&&(ci===null?ki=ci=e:ci=ci.next=e),Do=!0,Pd||(Pd=!0,yw())}function _s(e,n){if(!_f&&Do){_f=!0;do for(var t=!1,a=ki;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var u=a.suspendedLanes,f=a.pingedLanes;i=(1<<31-vt(42|e)+1)-1,i&=r&~(u&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Cv(a,i))}else i=Ue,i=Go(a,a===Fe?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||xs(a,i)||(t=!0,Cv(a,i));a=a.next}while(t);_f=!1}}function pw(){mg()}function mg(){Do=Pd=!1;var e=0;Ga!==0&&Nw()&&(e=Ga);for(var n=ht(),t=null,a=ki;a!==null;){var r=a.next,i=vg(a,n);i===0?(a.next=null,t===null?ki=r:t.next=r,r===null&&(ci=t)):(t=a,(e!==0||i&3)&&(Do=!0)),a=r}cn!==0&&cn!==5||_s(e),Ga!==0&&(Ga=0)}function vg(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-vt(i),f=1<<u,m=r[u];m===-1?(!(f&t)||f&a)&&(r[u]=Mx(f,n)):m<=n&&(e.expiredLanes|=f),i&=~f}if(n=Fe,t=Ue,t=Go(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Ve===2||Ve===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&af(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||xs(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&af(a),gh(t)){case 2:case 8:t=ey;break;case 32:t=uo;break;case 268435456:t=ny;break;default:t=uo}return a=pg.bind(null,e),t=ph(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&af(a),e.callbackPriority=2,e.callbackNode=null,2}function pg(e,n){if(cn!==0&&cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(uc()&&e.callbackNode!==t)return null;var a=Ue;return a=Go(e,e===Fe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(ig(e,a,n),vg(e,ht()),e.callbackNode!=null&&e.callbackNode===t?pg.bind(null,e):null)}function Cv(e,n){if(uc())return null;ig(e,n,!0)}function yw(){jw(function(){Ye&6?ph(Wp,pw):mg()})}function a0(){if(Ga===0){var e=kr;e===0&&(e=ou,ou<<=1,!(ou&261888)&&(ou=256)),Ga=e}return Ga}function _v(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Bu(e)}function gw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=_v((r[it]||null).action),u=a.submitter;u&&(n=(n=u[it]||null)?_v(n.formAction):u.getAttribute("formAction"),n!==null&&(i=n,u=null));var f=new $o("action","action",null,a,r);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Ga!==0){var m=new FormData(r,u);bd(t,{pending:!0,data:m,method:r.method,action:i},null,m)}}else typeof i=="function"&&(f.preventDefault(),m=new FormData(r,u),bd(t,{pending:!0,data:m,method:r.method,action:i},i,m))},currentTarget:r}]})}}for(var Nf=0;Nf<ud.length;Nf++){var Of=ud[Nf],bw=Of.toLowerCase(),xw=Of[0].toUpperCase()+Of.slice(1);Yt(bw,"on"+xw)}Yt(Ny,"onAnimationEnd");Yt(Oy,"onAnimationIteration");Yt(jy,"onAnimationStart");Yt("dblclick","onDoubleClick");Yt("focusin","onFocus");Yt("focusout","onBlur");Yt(OS,"onTransitionRun");Yt(jS,"onTransitionStart");Yt(DS,"onTransitionCancel");Yt(Dy,"onTransitionEnd");Bi("onMouseEnter",["mouseout","mouseover"]);Bi("onMouseLeave",["mouseout","mouseover"]);Bi("onPointerEnter",["pointerout","pointerover"]);Bi("onPointerLeave",["pointerout","pointerover"]);Qr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ss="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Sw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ss));function yg(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var u=a.length-1;0<=u;u--){var f=a[u],m=f.instance,g=f.currentTarget;if(f=f.listener,m!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=g;try{i(r)}catch(S){co(S)}r.currentTarget=null,i=m}else for(u=0;u<a.length;u++){if(f=a[u],m=f.instance,g=f.currentTarget,f=f.listener,m!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=g;try{i(r)}catch(S){co(S)}r.currentTarget=null,i=m}}}}function Ae(e,n){var t=n[wm];t===void 0&&(t=n[wm]=new Set);var a=e+"__bubble";t.has(a)||(gg(n,e,2,!1),t.add(a))}function jf(e,n,t){var a=0;n&&(a|=4),gg(t,e,a,n)}var wu="_reactListening"+Math.random().toString(36).slice(2);function r0(e){if(!e[wu]){e[wu]=!0,oy.forEach(function(t){t!=="selectionchange"&&(Sw.has(t)||jf(t,!1,e),jf(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[wu]||(n[wu]=!0,jf("selectionchange",!1,n))}}function gg(e,n,t,a){switch(kg(n)){case 2:var r=h3;break;case 8:r=m3;break;default:r=f0}t=r.bind(null,n,t,e),r=void 0,!rd||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Df(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var f=a.stateNode.containerInfo;if(f===r)break;if(u===4)for(u=a.return;u!==null;){var m=u.tag;if((m===3||m===4)&&u.stateNode.containerInfo===r)return;u=u.return}for(;f!==null;){if(u=_r(f),u===null)return;if(m=u.tag,m===5||m===6||m===26||m===27){a=i=u;continue e}f=f.parentNode}}a=a.return}yy(function(){var g=i,S=xh(t),E=[];e:{var p=Ay.get(e);if(p!==void 0){var T=$o,j=e;switch(e){case"keypress":if(Hu(t)===0)break e;case"keydown":case"keyup":T=iS;break;case"focusin":j="focus",T=cf;break;case"focusout":j="blur",T=cf;break;case"beforeblur":case"afterblur":T=cf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=$x;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=cS;break;case Ny:case Oy:case jy:T=Xx;break;case Dy:T=dS;break;case"scroll":case"scrollend":T=Gx;break;case"wheel":T=mS;break;case"copy":case"cut":case"paste":T=Jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Am;break;case"submit":T=uS;break;case"toggle":case"beforetoggle":T=pS}var M=(n&4)!==0,Z=!M&&(e==="scroll"||e==="scrollend"),C=M?p!==null?p+"Capture":null:p;M=[];for(var _=g,O;_!==null;){var D=_;if(O=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||O===null||C===null||(D=Wl(_,C),D!=null&&M.push(us(_,D,O))),Z)break;_=_.return}0<M.length&&(p=new T(p,j,null,t,S),E.push({event:p,listeners:M}))}}if(!(n&7)){e:{if(T=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",T&&t!==ad&&(j=t.relatedTarget||t.fromElement)&&(_r(j)||j[Ji]))break e;(p||T)&&(j=S.window===S?S:(T=S.ownerDocument)?T.defaultView||T.parentWindow:window,p?(T=t.relatedTarget||t.toElement,p=g,T=T?_r(T):null,T!==null&&(Z=gs(T),M=T.tag,T!==Z||M!==5&&M!==27&&M!==6)&&(T=null)):(p=null,T=g),p!==T&&(M=jm,D="onMouseLeave",C="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(M=Am,D="onPointerLeave",C="onPointerEnter",_="pointer"),Z=p==null?j:Ol(p),O=T==null?j:Ol(T),j=new M(D,_+"leave",p,t,S),j.target=Z,j.relatedTarget=O,D=null,_r(S)===g&&(M=new M(C,_+"enter",T,t,S),M.target=O,M.relatedTarget=Z,D=M),Z=D,M=p&&T?Gf(p,T,ww):null,p!==null&&Nv(E,j,p,M,!1),T!==null&&Z!==null&&Nv(E,Z,T,M,!0)))}e:{if(p=g?Ol(g):window,T=p.nodeName&&p.nodeName.toLowerCase(),T==="select"||T==="input"&&p.type==="file")var J=Um;else if(Bm(p))if(Ey)J=CS;else{J=TS;var W=ES}else T=p.nodeName,!T||T.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?g&&bh(g.elementType)&&(J=Um):J=zS;if(J&&(J=J(e,g))){wy(E,J,t,S);break e}W&&W(e,p,g)}switch(W=g?Ol(g):window,e){case"focusin":(Bm(W)||W.contentEditable==="true")&&(yi=W,ld=g,Hl=null);break;case"focusout":Hl=ld=yi=null;break;case"mousedown":sd=!0;break;case"contextmenu":case"mouseup":case"dragend":sd=!1,km(E,t,S);break;case"selectionchange":if(NS)break;case"keydown":case"keyup":km(E,t,S)}var ee;if(Eh)e:{switch(e){case"compositionstart":var ne="onCompositionStart";break e;case"compositionend":ne="onCompositionEnd";break e;case"compositionupdate":ne="onCompositionUpdate";break e}ne=void 0}else pi?xy(e,t)&&(ne="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ne="onCompositionStart");ne&&(by&&t.locale!=="ko"&&(pi||ne!=="onCompositionStart"?ne==="onCompositionEnd"&&pi&&(ee=gy()):(ka=S,Sh="value"in ka?ka.value:ka.textContent,pi=!0)),W=Ao(g,ne),0<W.length&&(ne=new Dm(ne,e,null,t,S),E.push({event:ne,listeners:W}),ee?ne.data=ee:(ee=Sy(t),ee!==null&&(ne.data=ee)))),(ee=gS?bS(e,t):xS(e,t))&&(ne=Ao(g,"onBeforeInput"),0<ne.length&&(W=new Dm("onBeforeInput","beforeinput",null,t,S),E.push({event:W,listeners:ne}),W.data=ee)),gw(E,e,g,t,S)}yg(E,n)})}function us(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Ao(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Wl(e,t),r!=null&&a.unshift(us(e,r,i)),r=Wl(e,n),r!=null&&a.push(us(e,r,i))),e.tag===3)return a;e=e.return}return[]}function ww(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Nv(e,n,t,a,r){for(var i=n._reactName,u=[];t!==null&&t!==a;){var f=t,m=f.alternate,g=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||g===null||(m=g,r?(g=Wl(t,i),g!=null&&u.unshift(us(t,g,m))):r||(g=Wl(t,i),g!=null&&u.push(us(t,g,m)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var Ew=/\r\n?/g,Tw=/\u0000|\uFFFD/g;function Ov(e){return(typeof e=="string"?e:""+e).replace(Ew,`
`).replace(Tw,"")}function bg(e,n){return n=Ov(n),Ov(e)===n}function Ge(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Ui(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Ui(e,""+a);else return;break;case"className":du(e,"class",a);break;case"tabIndex":du(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":du(e,t,a);break;case"style":py(e,a,i);return;case"data":if(n!=="object"){du(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Bu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Ge(e,n,"name",r.name,r,null),Ge(e,n,"formEncType",r.formEncType,r,null),Ge(e,n,"formMethod",r.formMethod,r,null),Ge(e,n,"formTarget",r.formTarget,r,null)):(Ge(e,n,"encType",r.encType,r,null),Ge(e,n,"method",r.method,r,null),Ge(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Bu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Ft);return;case"onScroll":a!=null&&Ae("scroll",e);return;case"onScrollEnd":a!=null&&Ae("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(P(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(P(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Bu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Ae("beforetoggle",e),Ae("toggle",e),Mu(e,"popover",a);break;case"xlinkActuate":ca(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":ca(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":ca(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":ca(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":ca(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":ca(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":ca(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":ca(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":ca(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Mu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Px.get(t)||t,Mu(e,t,a);else return}qe=!0}function Vd(e,n,t,a,r,i){switch(t){case"style":py(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(P(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(P(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Ui(e,a);else if(typeof a=="number"||typeof a=="bigint")Ui(e,""+a);else return;break;case"onScroll":a!=null&&Ae("scroll",e);return;case"onScrollEnd":a!=null&&Ae("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Ft);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!cy.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[it]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}qe=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Mu(e,t,a)}return}qe=!0}function Un(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ae("error",e),Ae("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var u=t[i];if(u!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(P(137,n));default:Ge(e,n,i,u,t,null)}}r&&Ge(e,n,"srcSet",t.srcSet,t,null),a&&Ge(e,n,"src",t.src,t,null);return;case"input":Ae("invalid",e);var f=i=u=r=null,m=null,g=null;for(a in t)if(t.hasOwnProperty(a)){var S=t[a];if(S!=null)switch(a){case"name":r=S;break;case"type":u=S;break;case"checked":m=S;break;case"defaultChecked":g=S;break;case"value":i=S;break;case"defaultValue":f=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(P(137,n));break;default:Ge(e,n,a,S,t,null)}}hy(e,i,f,m,g,u,r,!1);return;case"select":Ae("invalid",e),a=u=i=null;for(r in t)if(t.hasOwnProperty(r)&&(f=t[r],f!=null))switch(r){case"value":i=f;break;case"defaultValue":u=f;break;case"multiple":a=f;default:Ge(e,n,r,f,t,null)}n=i,t=u,e.multiple=!!a,n!=null?zi(e,!!a,n,!1):t!=null&&zi(e,!!a,t,!0);return;case"textarea":Ae("invalid",e),i=r=a=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":a=f;break;case"defaultValue":r=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(P(91));break;default:Ge(e,n,u,f,t,null)}vy(e,a,r,i);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Ge(e,n,m,a,t,null)}return;case"dialog":Ae("beforetoggle",e),Ae("toggle",e),Ae("cancel",e),Ae("close",e);break;case"iframe":case"object":Ae("load",e);break;case"video":case"audio":for(a=0;a<ss.length;a++)Ae(ss[a],e);break;case"image":Ae("error",e),Ae("load",e);break;case"details":Ae("toggle",e);break;case"embed":case"source":case"link":Ae("error",e),Ae("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in t)if(t.hasOwnProperty(g)&&(a=t[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(P(137,n));default:Ge(e,n,g,a,t,null)}return;default:if(bh(n)){for(S in t)t.hasOwnProperty(S)&&(a=t[S],a!==void 0&&Vd(e,n,S,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Ge(e,n,f,a,t,null))}var zw={};function Cw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,u=null,f=null,m=null,g=null,S=null;for(T in t){var E=t[T];if(t.hasOwnProperty(T)&&E!=null)switch(T){case"checked":break;case"value":break;case"defaultValue":m=E;default:a.hasOwnProperty(T)||Ge(e,n,T,null,a,E)}}for(var p in a){var T=a[p];if(E=t[p],a.hasOwnProperty(p)&&(T!=null||E!=null))switch(p){case"type":T!==E&&(qe=!0),i=T;break;case"name":T!==E&&(qe=!0),r=T;break;case"checked":T!==E&&(qe=!0),g=T;break;case"defaultChecked":T!==E&&(qe=!0),S=T;break;case"value":T!==E&&(qe=!0),u=T;break;case"defaultValue":T!==E&&(qe=!0),f=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(P(137,n));break;default:T!==E&&Ge(e,n,p,T,a,E)}}td(e,u,f,m,g,S,i,r);return;case"select":T=u=f=p=null;for(i in t)if(m=t[i],t.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":T=m;default:a.hasOwnProperty(i)||Ge(e,n,i,null,a,m)}for(r in a)if(i=a[r],m=t[r],a.hasOwnProperty(r)&&(i!=null||m!=null))switch(r){case"value":i!==m&&(qe=!0),p=i;break;case"defaultValue":i!==m&&(qe=!0),f=i;break;case"multiple":i!==m&&(qe=!0),u=i;default:i!==m&&Ge(e,n,r,i,a,m)}n=f,t=u,a=T,p!=null?zi(e,!!t,p,!1):!!a!=!!t&&(n!=null?zi(e,!!t,n,!0):zi(e,!!t,t?[]:"",!1));return;case"textarea":T=p=null;for(f in t)if(r=t[f],t.hasOwnProperty(f)&&r!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Ge(e,n,f,null,a,r)}for(u in a)if(r=a[u],i=t[u],a.hasOwnProperty(u)&&(r!=null||i!=null))switch(u){case"value":r!==i&&(qe=!0),p=r;break;case"defaultValue":r!==i&&(qe=!0),T=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(P(91));break;default:r!==i&&Ge(e,n,u,r,a,i)}my(e,p,T);return;case"option":for(var j in t)if(p=t[j],t.hasOwnProperty(j)&&p!=null&&!a.hasOwnProperty(j))switch(j){case"selected":e.selected=!1;break;default:Ge(e,n,j,null,a,p)}for(m in a)if(p=a[m],T=t[m],a.hasOwnProperty(m)&&p!==T&&(p!=null||T!=null))switch(m){case"selected":p!==T&&(qe=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Ge(e,n,m,p,a,T)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in t)p=t[M],t.hasOwnProperty(M)&&p!=null&&!a.hasOwnProperty(M)&&Ge(e,n,M,null,a,p);for(g in a)if(p=a[g],T=t[g],a.hasOwnProperty(g)&&p!==T&&(p!=null||T!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(P(137,n));break;default:Ge(e,n,g,p,a,T)}return;default:if(bh(n)){for(var Z in t)p=t[Z],t.hasOwnProperty(Z)&&p!==void 0&&!a.hasOwnProperty(Z)&&Vd(e,n,Z,void 0,a,p);for(S in a)p=a[S],T=t[S],!a.hasOwnProperty(S)||p===T||p===void 0&&T===void 0||Vd(e,n,S,p,a,T);return}}for(var C in t)p=t[C],t.hasOwnProperty(C)&&p!=null&&!a.hasOwnProperty(C)&&Ge(e,n,C,null,a,p);for(E in a)p=a[E],T=t[E],!a.hasOwnProperty(E)||p===T||p==null&&T==null||Ge(e,n,E,p,a,T)}function jv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _w(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,u=r.initiatorType,f=r.duration;if(i&&f&&jv(u)){for(u=0,f=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],g=m.startTime;if(g>f)break;var S=m.transferSize,E=m.initiatorType;S&&jv(E)&&(m=m.responseEnd,u+=S*(m<f?1:(f-g)/(m-g)))}if(--a,n+=8*(i+u)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Gd=null,Id=null;function os(e){return e.nodeType===9?e:e.ownerDocument}function Dv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function xg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Sg(e,n,t,a){return t=os(t).createElement(e),t[An]=a,t[it]=n,Un(t,e,n),Nn(t),t}function $d(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Af=null;function Nw(){var e=window.event;return e&&e.type==="popstate"?e===Af?!1:(Af=e,!0):(Af=null,!1)}var i0=typeof setTimeout=="function"?setTimeout:void 0,Ow=typeof clearTimeout=="function"?clearTimeout:void 0,Av=typeof Promise=="function"?Promise:void 0,Rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:i0,jw=typeof queueMicrotask=="function"?queueMicrotask:typeof Av<"u"?function(e){return Av.resolve(null).then(e).catch(Dw)}:i0;function Dw(e){setTimeout(function(){throw e})}function cr(e){return e==="head"}function Mv(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Ii(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Mf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Mf(t);for(var i=t.firstChild;i;){var u=i.nextSibling,f=i.nodeName;i[ws]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=u}}else t==="body"&&Mf(e.ownerDocument.body);t=r}while(t);Ii(n)}function Bv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function wg(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Eg(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Aw(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Qd(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return Aw(n,t,e)}function Rw(e){return e.documentElement.clientHeight}function Mw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Bw(e,n,t,a,r,i,u,f,m){var g=n.nodeType===9?n:n.ownerDocument;try{var S=g.startViewTransition({update:function(){var p=g.defaultView,T=p.navigation&&p.navigation.transition,j=g.fonts.status;a();var M=[];if(j==="loaded"&&(Rw(g),g.fonts.status==="loading"&&M.push(g.fonts.ready)),j=M.length,e!==null)for(var Z=e.suspenseyImages,C=0,_=0;_<Z.length;_++){var O=Z[_];if(!O.complete){var D=O.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<p.innerHeight&&D.left<p.innerWidth){if(C+=Bg(O),C>Xu){M.length=j;break}O=new Promise(Mw.bind(O)),M.push(O)}}}if(0<M.length)return p=Promise.race([Promise.all(M),new Promise(function(J){return setTimeout(J,500)})]).then(r,r),(T?Promise.allSettled([T.finished,p]):p).then(i,i);if(r(),T)return T.finished.then(i,i);i()},types:t});g.__reactViewTransition=S;var E=[];return S.ready.then(function(){for(var p=g.documentElement.getAnimations({subtree:!0}),T=0;T<p.length;T++){var j=p[T],M=j.effect,Z=M.pseudoElement;if(Z!=null&&Z.startsWith("::view-transition")){E.push(j),j=M.getKeyframes();for(var C=Z=void 0,_=!0,O=0;O<j.length;O++){var D=j[O],J=D.width;if(Z===void 0)Z=J;else if(Z!==J){_=!1;break}if(J=D.height,C===void 0)C=J;else if(C!==J){_=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}_&&Z!==void 0&&C!==void 0&&(M.setKeyframes(j),_=getComputedStyle(M.target,M.pseudoElement),_.width!==Z||_.height!==C)&&(_=j[0],_.width=Z,_.height=C,_=j[j.length-1],_.width=Z,_.height=C,M.setKeyframes(j))}}u()},function(p){g.__reactViewTransition===S&&(g.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&m(p)}finally{a(),r(),u()}}),S.finished.finally(function(){for(var p=0;p<E.length;p++)E[p].cancel();g.__reactViewTransition===S&&(g.__reactViewTransition=null),f()}),S}catch{return a(),r(),u(),null}}function Nr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Nr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:Je({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Nr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};Nr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Tg(e){return{name:e,group:new Nr("group",e),imagePair:new Nr("image-pair",e),old:new Nr("old",e),new:new Nr("new",e)}}function gt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}gt.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(zg(i,e,n,t)===-1){var u=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){u.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=u.removeEventListener.bind(u,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Ki(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:r}),rt(this._fragmentFiber.child,!1,Uw,e,f,a)}this._eventListeners=i}};function Uw(e,n,t,a){return En(e).addEventListener(n,t,a),!1}gt.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=zg(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=Ki(r.optionsOrUseCapture),rt(this._fragmentFiber.child,!1,Hw,e,t,r),a.splice(n,1),i!==null&&i()}};function Hw(e,n,t,a){return En(e).removeEventListener(n,t,a),!1}function Ki(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Uv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function zg(e,n,t,a){if(e.length===0)return-1;a=Uv(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&Uv(i.optionsOrUseCapture)===a)return r}return-1}gt.prototype.dispatchEvent=function(e){var n=$r(this._fragmentFiber);if(n===null)return!0;n=En(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,Ki(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,Ki(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};gt.prototype.focus=function(e){rt(this._fragmentFiber.child,!0,Cg,e,void 0,void 0)};function Cg(e,n){return e.tag===6?!1:(e=En(e),Zw(e,n))}gt.prototype.focusLast=function(e){var n=[];rt(this._fragmentFiber.child,!0,l0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Cg(n[t],e);t--);};function l0(e,n){return n.push(e),!1}gt.prototype.blur=function(){var e=$r(this._fragmentFiber);e!==null&&(e=En(e),e=os(e).activeElement,e!==null&&rt(this._fragmentFiber.child,!1,Lw,e,void 0,void 0))};function Lw(e,n){return e.tag===6?!1:(e=En(e),e===n||e.contains(n)?(n.blur(),!0):!1)}gt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),rt(this._fragmentFiber.child,!1,qw,e,void 0,void 0)};function qw(e,n){return e.tag===6||(e=En(e),n.observe(e)),!1}gt.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),rt(this._fragmentFiber.child,!1,Yw,e,void 0,void 0);for(var t=n=0;t<Lt.length;t++){var a=Lt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Lt[n++]=a}Lt.length=n}};function Yw(e,n){return e.tag===6||(e=En(e),n.unobserve(e)),!1}var Lt=[],Rf=!1;function kw(e,n,t){Lt.push({fragmentInstance:e,observer:n,instance:t}),Rf||(Rf=!0,Xw(function(){Rf=!1;var a=Lt;Lt=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}gt.prototype.getClientRects=function(){var e=[];return rt(this._fragmentFiber.child,!1,Kw,e,void 0,void 0),e};function Kw(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=En(e),n.push.apply(n,e.getClientRects());return!1}gt.prototype.getRootNode=function(e){var n=$r(this._fragmentFiber);return n===null?this:En(n).getRootNode(e)};gt.prototype.compareDocumentPosition=function(e){var n=$r(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];rt(this._fragmentFiber.child,!1,l0,t,void 0,void 0);var a=En(n);if(t.length===0){if(t=a,pm(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Zp(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=En(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=En(t[0]),r=En(t[t.length-1]);var i=pm(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(e),f=r.compareDocumentPosition(e),m=u&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&i&&u&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Pw(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Pw(e,n,t,a,r){var i=_r(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=$r(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=Gf(t,i,ym),n===null?n=!1:(rt(n,!0,yx,i,t),i=di,di=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=Gf(a,i,ym),n===null?n=!1:(rt(n,!0,gx,i,a),i=di,Vf=di=null,n=i!==null)),n):!1}function Hv(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}gt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(P(566));var n=[];rt(this._fragmentFiber.child,!1,l0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Zp(this._fragmentFiber);if(a=t?a[1]||a[0]||$r(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=En(a),Hv(e,t);return}if(a=En(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=En(r),Hv(r,t)):En(r).scrollIntoView(e),a+=t?-1:1}};function Vw(e,n){return e=En(e),_g(e,n),!1}function _g(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Ng(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Ki(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var u=0,f=0;f<Lt.length;f++){var m=Lt[f];(m.fragmentInstance!==n||m.observer!==i||m.instance!==e)&&(Lt[u++]=m)}Lt.length=u,i.observe(e)}),_g(e,n))}function Gw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Ki(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?kw(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Zd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Zd(t),Io(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Iw(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ws])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Ot(e.nextSibling),e===null)break}return null}function $w(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ot(e.nextSibling),e===null))return null;return e}function Og(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ot(e.nextSibling),e===null))return null;return e}function Xd(e){return e.data==="$?"||e.data==="$~"}function s0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Qw(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Ot(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Fd=null;function Lv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Ot(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function qv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Zw(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function Xw(e){Rv(function(){Rv(function(n){return e(n)})})}function jg(e,n,t){switch(n=os(t),e){case"html":if(e=n.documentElement,!e)throw Error(P(452));return e;case"head":if(e=n.head,!e)throw Error(P(453));return e;case"body":if(e=n.body,!e)throw Error(P(454));return e;default:throw Error(P(451))}}function Dg(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Ge(e,n,a,null,zw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ft&&(e.onclick=null),Io(e)}function Mf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Io(e)}var jt=new Map,Yv=new Set;function cs(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ta=ke.d;ke.d={f:Fw,r:Jw,D:Ww,C:e3,L:n3,m:t3,X:r3,S:a3,M:i3};function Fw(){var e=Ta.f(),n=lc();return e||n}function Jw(e){var n=Wi(e);n!==null&&n.tag===5&&n.type==="form"?p1(n):Ta.r(e)}var al=typeof document>"u"?null:document;function Ag(e,n,t){var a=al;if(a&&typeof n=="string"&&n){var r=Ct(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Yv.has(r)||(Yv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Un(n,"link",e),Nn(n),a.head.appendChild(n)))}}function Ww(e){Ta.D(e),Ag("dns-prefetch",e,null)}function e3(e,n){Ta.C(e,n),Ag("preconnect",e,n)}function n3(e,n,t){Ta.L(e,n,t);var a=al;if(a&&e&&n){var r='link[rel="preload"][as="'+Ct(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Ct(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Ct(t.imageSizes)+'"]')):r+='[href="'+Ct(e)+'"]';var i=r;switch(n){case"style":i=Pi(e);break;case"script":i=rl(e)}if(!(jt.has(i)||(e=Je({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),jt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Ns(i))||n==="script"&&a.querySelector(Os(i))))){var u=a.createElement("link");Un(u,"link",e),n==="style"&&(u[oo]=!0,u.onload=u.onerror=function(){uy(u)}),Nn(u),a.head.appendChild(u)}}}function t3(e,n){Ta.m(e,n);var t=al;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Ct(a)+'"][href="'+Ct(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=rl(e)}if(!jt.has(i)&&(e=Je({rel:"modulepreload",href:e},n),jt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Os(i)))return}a=t.createElement("link"),Un(a,"link",e),Nn(a),t.head.appendChild(a)}}}function a3(e,n,t){Ta.S(e,n,t);var a=al;if(a&&e){var r=Ti(a).hoistableStyles,i=Pi(e);n=n||"default";var u=r.get(i);if(!u){var f={loading:0,preload:null};if(u=a.querySelector(Ns(i)))f.loading=5;else{e=Je({rel:"stylesheet",href:e,"data-precedence":n},t),(t=jt.get(i))&&u0(e,t);var m=u=a.createElement("link");Nn(m),Un(m,"link",e),m._p=new Promise(function(g,S){m.onload=g,m.onerror=S}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Qu(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:f},r.set(i,u)}}}function r3(e,n){Ta.X(e,n);var t=al;if(t&&e){var a=Ti(t).hoistableScripts,r=rl(e),i=a.get(r);i||(i=t.querySelector(Os(r)),i||(e=Je({src:e,async:!0},n),(n=jt.get(r))&&o0(e,n),i=t.createElement("script"),Nn(i),Un(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function i3(e,n){Ta.M(e,n);var t=al;if(t&&e){var a=Ti(t).hoistableScripts,r=rl(e),i=a.get(r);i||(i=t.querySelector(Os(r)),i||(e=Je({src:e,async:!0,type:"module"},n),(n=jt.get(r))&&o0(e,n),i=t.createElement("script"),Nn(i),Un(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function kv(e,n,t,a){var r=(r=$a.current)?cs(r):null;if(!r)throw Error(P(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Pi(t.href),n=Ti(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Pi(t.href);var i=Ti(r).hoistableStyles,u=i.get(e);if(u||(r=r.ownerDocument||r,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=r.querySelector(Ns(e)))?i._p||(u.instance=i,u.state.loading=5):(i=jt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},jt.set(e,i)),l3(r,e,i,u.state))),n&&a===null)throw Error(P(528,""));return u}if(n&&a!==null)throw Error(P(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=rl(t),n=Ti(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(P(444,e))}}function Pi(e){return'href="'+Ct(e)+'"'}function Ns(e){return'link[rel="stylesheet"]['+e+"]"}function Rg(e){return Je({},e,{"data-precedence":e.precedence,precedence:null})}function l3(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[oo]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[oo]=!0,n.onload=n.onerror=uy.bind(null,n),Un(n,"link",t),Nn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function rl(e){return'[src="'+Ct(e)+'"]'}function Os(e){return"script[async]"+e}function Kv(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Ct(t.href)+'"]');if(a)return n.instance=a,Nn(a),a;var r=Je({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Nn(a),Un(a,"style",r),Qu(a,t.precedence,e),n.instance=a;case"stylesheet":r=Pi(t.href);var i=e.querySelector(Ns(r));if(i)return n.state.loading|=4,n.instance=i,Nn(i),i;a=Rg(t),(r=jt.get(r))&&u0(a,r),i=(e.ownerDocument||e).createElement("link"),Nn(i);var u=i;return u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),Un(i,"link",a),n.state.loading|=4,Qu(i,t.precedence,e),n.instance=i;case"script":return i=rl(t.src),(r=e.querySelector(Os(i)))?(n.instance=r,Nn(r),r):(a=t,(r=jt.get(i))&&(a=Je({},t),o0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Nn(r),Un(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(P(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Qu(a,t.precedence,e));return n.instance}function Qu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,u=0;u<a.length;u++){var f=a[u];if(f.dataset.precedence===n)i=f;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function u0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function o0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Zu=null;function Pv(e,n,t){if(Zu===null){var a=new Map,r=Zu=new Map;r.set(t,a)}else r=Zu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[ws]||i[An]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(n)||"";u=e+u;var f=a.get(u);f?f.push(i):a.set(u,[i])}}return a}function Jd(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function s3(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Vv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Mg(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function Bg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Bg(n),e.suspenseyImages.push(n)),e=c3.bind(e),n.decode().then(e,e))}function u3(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Pi(a.href),i=n.querySelector(Ns(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=fs.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Nn(i);return}i=n.ownerDocument||n,a=Rg(a),(r=jt.get(r))&&u0(a,r),i=i.createElement("link"),Nn(i);var u=i;u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),Un(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=fs.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Xu=0;function o3(e,n){return e.stylesheets&&e.count===0&&Fu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Fu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Xu===0&&(Xu=62500*_w());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Fu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Xu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function Ug(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Fu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function fs(){this.count--,Ug(this)}function c3(){this.imgCount--,Ug(this)}var Ro=null;function Fu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ro=new Map,n.forEach(f3,e),Ro=null,fs.call(e))}function f3(e,n){if(!(n.state.loading&4)){var t=Ro.get(e);if(t)var a=t.get(null);else{t=new Map,Ro.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var u=r[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}r=n.instance,u=r.getAttribute("data-precedence"),i=t.get(u)||a,i===a&&t.set(null,r),t.set(u,r),this.count++,a=fs.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Vi={$$typeof:Xt,Provider:null,Consumer:null,_currentValue:Dr,_currentValue2:Dr,_threadCount:0};function d3(e,n,t,a,r,i,u,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rf(0),this.hiddenUpdates=rf(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function Hg(e,n,t,a,r,i,u,f,m,g,S,E){return e=new d3(e,n,t,u,m,g,S,E,f),n=1,i===!0&&(n|=24),i=tt(3,null,null,n),e.current=i,i.stateNode=e,n=Oh(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},Ah(i),e}function Lg(e){return e?(e=xi,e):xi}function qg(e,n,t,a,r,i){r=Lg(r),a.context===null?a.context=r:a.pendingContext=r,a=Za(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=Xa(e,a,n),t!==null&&(at(t,e,n),ql(t,e,n))}function Iv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function c0(e,n){Iv(e,n),(e=e.alternate)&&Iv(e,n)}function Yg(e){if(e.tag===13||e.tag===31){var n=Xr(e,67108864);n!==null&&at(n,e,67108864),c0(e,67108864)}}function $v(e){if(e.tag===13||e.tag===31){var n=pt();n=yh(n);var t=Xr(e,n);t!==null&&at(t,e,n),c0(e,n)}}var Gi=!0;function h3(e,n,t,a){var r=Ee.T;Ee.T=null;var i=ke.p;try{ke.p=2,f0(e,n,t,a)}finally{ke.p=i,Ee.T=r}}function m3(e,n,t,a){var r=Ee.T;Ee.T=null;var i=ke.p;try{ke.p=8,f0(e,n,t,a)}finally{ke.p=i,Ee.T=r}}function f0(e,n,t,a){if(Gi){var r=Wd(a);if(r===null)Df(e,n,a,Mo,t),Qv(e,a);else if(p3(r,e,n,t,a))a.stopPropagation();else if(Qv(e,a),n&4&&-1<v3.indexOf(e)){for(;r!==null;){var i=Wi(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=Tr(i.pendingLanes);if(u!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;u;){var m=1<<31-vt(u);f.entanglements[1]|=m,u&=~m}ia(i),!(Ye&6)&&(No=ht()+500,_s(0))}}break;case 31:case 13:f=Xr(i,2),f!==null&&at(f,i,2),lc(),c0(i,2)}if(i=Wd(a),i===null&&Df(e,n,a,Mo,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Df(e,n,a,null,t)}}function Wd(e){return e=xh(e),d0(e)}var Mo=null;function d0(e){if(Mo=null,e=_r(e),e!==null){var n=gs(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Ip(n),e!==null)return e;e=null}else if(t===31){if(e=$p(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Mo=e,null}function kg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_x()){case Wp:return 2;case ey:return 8;case uo:case Nx:return 32;case ny:return 268435456;default:return 32}default:return 32}}var eh=!1,er=null,nr=null,tr=null,ds=new Map,hs=new Map,La=[],v3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Qv(e,n){switch(e){case"focusin":case"focusout":er=null;break;case"dragenter":case"dragleave":nr=null;break;case"mouseover":case"mouseout":tr=null;break;case"pointerover":case"pointerout":ds.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":hs.delete(n.pointerId)}}function wl(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Wi(n),n!==null&&Yg(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function p3(e,n,t,a,r){switch(n){case"focusin":return er=wl(er,e,n,t,a,r),!0;case"dragenter":return nr=wl(nr,e,n,t,a,r),!0;case"mouseover":return tr=wl(tr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return ds.set(i,wl(ds.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,hs.set(i,wl(hs.get(i)||null,e,n,t,a,r)),!0}return!1}function Kg(e){var n=_r(e.target);if(n!==null){var t=gs(n);if(t!==null){if(n=t.tag,n===13){if(n=Ip(t),n!==null){e.blockedOn=n,Sm(e.priority,function(){$v(t)});return}}else if(n===31){if(n=$p(t),n!==null){e.blockedOn=n,Sm(e.priority,function(){$v(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ju(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Wd(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);ad=a,t.target.dispatchEvent(a),ad=null}else return n=Wi(t),n!==null&&Yg(n),e.blockedOn=t,!1;n.shift()}return!0}function Zv(e,n,t){Ju(e)&&t.delete(n)}function y3(){eh=!1,er!==null&&Ju(er)&&(er=null),nr!==null&&Ju(nr)&&(nr=null),tr!==null&&Ju(tr)&&(tr=null),ds.forEach(Zv),hs.forEach(Zv)}function Eu(e,n){e.blockedOn===n&&(e.blockedOn=null,eh||(eh=!0,Tn.unstable_scheduleCallback(Tn.unstable_NormalPriority,y3)))}var Tu=null;function Xv(e){Tu!==e&&(Tu=e,Tn.unstable_scheduleCallback(Tn.unstable_NormalPriority,function(){Tu===e&&(Tu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(d0(a||t)===null)continue;break}var i=Wi(t);i!==null&&(e.splice(n,3),n-=3,bd(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Ii(e){function n(m){return Eu(m,e)}er!==null&&Eu(er,e),nr!==null&&Eu(nr,e),tr!==null&&Eu(tr,e),ds.forEach(n),hs.forEach(n);for(var t=0;t<La.length;t++){var a=La[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<La.length&&(t=La[0],t.blockedOn===null);)Kg(t),t.blockedOn===null&&La.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],u=r[it]||null;if(typeof i=="function")u||Xv(t);else if(u){var f=null;if(i&&i.hasAttribute("formAction")){if(r=i,u=i[it]||null)f=u.formAction;else if(d0(r)!==null)continue}else f=u.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),Xv(t)}}}function Pg(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(u){return r=u})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function h0(e){this._internalRoot=e}oc.prototype.render=h0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(P(409));var t=n.current,a=pt();qg(t,a,e,n,null,null)};oc.prototype.unmount=h0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;qg(e.current,2,null,e,null,null),lc(),n[Ji]=null}};function oc(e){this._internalRoot=e}oc.prototype.unstable_scheduleHydration=function(e){if(e){var n=sy();e={blockedOn:null,target:e,priority:n};for(var t=0;t<La.length&&n!==0&&n<La[t].priority;t++);La.splice(t,0,e),t===0&&Kg(e)}};var Fv=Vp.version;if(Fv!=="19.3.1")throw Error(P(527,Fv,"19.3.1"));ke.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(P(188)):(e=Object.keys(e).join(","),Error(P(268,e)));return e=px(n),e=e!==null?Qp(e):null,e=e===null?null:e.stateNode,e};var g3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ee,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zu.isDisabled&&zu.supportsFiber)try{bs=zu.inject(g3),mt=zu}catch{}}Po.createRoot=function(e,n){if(!Gp(e))throw Error(P(299));var t=!1,a="",r=T1,i=z1,u=C1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=Hg(e,1,!1,null,null,t,a,null,r,i,u,Pg),e[Ji]=n.current,r0(e),new h0(n)};Po.hydrateRoot=function(e,n,t){if(!Gp(e))throw Error(P(299));var a=!1,r="",i=T1,u=z1,f=C1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=Hg(e,1,!0,n,t??null,a,r,m,i,u,f,Pg),n.context=Lg(null),t=n.current,a=pt(),a=yh(a),r=Za(a),r.callback=null,Xa(t,r,a),t=a,n.current.lanes=t,Ss(n,t),ia(n),e[Ji]=n.current,r0(e),new oc(n)};Po.version="19.3.1";function Vg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vg)}catch(e){console.error(e)}}Vg(),Lp.exports=Po;var b3=Lp.exports;const x3={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},S3="--accent",w3=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function E3(e){return typeof e=="string"&&w3.test(e.trim())}function T3(e,n){var a;const t="documentElement"in n?n.documentElement:n;E3(e.accentColor)&&t.style.setProperty(S3,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ae=(e,n)=>({zh:e,en:n}),z3=[1,2,3],C3=["mainProduct","service","thirdParty"],_3=[2,3,4,5],N3=[1,2,3,4,5],O3=[1,2,3,4,5],j3=["q1","q2","q3","q4","y2","y3","y4","y5"],Jv={mainProduct:ae("主產品","Main product"),service:ae("服務","Service"),thirdParty:ae("第三方產品","Third-party product")},D3=[-.5,.5],A3=[0,.6],ms=[0,1],R3=[0,1e6],Gg=[0,1e6],Wv=[0,1e8],M3=[0,1e5],B3=1,U3=10,H3=[1,50],L3=0,q3=.5,Y3=.1,Ig={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},$g={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},k3=["E","F","G","H"],K3=["I","J","K","L","M"],P3=["H","I","J","K","L"],V3=["H","I","J","K","L","M","N","O"],Cu={q1:ae("第 1 年 Q1","Y1 Q1"),q2:ae("第 1 年 Q2","Y1 Q2"),q3:ae("第 1 年 Q3","Y1 Q3"),q4:ae("第 1 年 Q4","Y1 Q4"),y2:ae("第 2 年","Year 2"),y3:ae("第 3 年","Year 3"),y4:ae("第 4 年","Year 4"),y5:ae("第 5 年","Year 5")},G3={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function I3(e){const n=G3[e.id];return n===void 0?e:{...e,anchor:n}}const Ur=()=>({id:"range01",level:"error",message:ae("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),$3=()=>({id:"priceChangeRange",level:"error",message:ae("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),Q3=()=>({id:"termInteger",level:"error",message:ae("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),Z3=e=>({id:"renewalVsPrice",level:"warning",message:ae("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${q3} && plan[${JSON.stringify(e)}] > ${Y3}`}),X3=e=>({id:"marginJump",level:"warning",message:ae("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Ql={source:"待補來源",asOf:"unverified"},F3=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Ql},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Ql},{segment:"消費硬體回購",range:[.15,.4],...Ql}],J3=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Ql}]},W3=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Ql}],$i=e=>ae(`收入流 ${e}`,`Stream ${e}`),eE=(e,n)=>ae(`收入流 ${e}：${Jv[n].zh}`,`Stream ${e}: ${Jv[n].en}`);function nE(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ae(`${$i(e).zh}名稱`,`${$i(e).en} name`),question:ae("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ae("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Ig[e].name}`,repeat:"stream"}}function tE(e,n,t){const a=`product.stream.${e}.element.${n}`,r=eE(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ae(`${r.zh}單價`,`${r.en} price`),question:ae("一份合約賣多少錢？","What does one contract sell for?"),why:ae("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:R3,leverage:"high",source:`T1!D${t}`,repeat:"element"},u=_3.map((E,p)=>({id:`${a}.priceChange.${E}`,session:1,unit:"percent",label:ae(`${r.zh} 第 ${E} 年調價`,`${r.en} price change, year ${E}`),question:ae(`第 ${E} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${E}, up or down?`),why:ae("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:D3,...E===2?{benchmarks:W3()}:{},sanityRules:[$3()],leverage:"low",source:`T1!${k3[p]}${t}`,repeat:"year"})),f=N3.map((E,p)=>{const T=`${a}.grossMargin.${E}`,j=E>1?`${a}.grossMargin.${E-1}`:void 0;return{id:T,session:1,unit:"percent",label:ae(`${r.zh} 第 ${E} 年毛利率`,`${r.en} gross margin, year ${E}`),question:ae(`第 ${E} 年，每賣 100 元能留下幾元毛利？`,`In year ${E}, of every 100 you sell, how much is gross profit?`),why:ae("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:ms,...E===1?{benchmarks:J3(n)}:{},sanityRules:j===void 0?[Ur()]:[Ur(),X3(j)],leverage:"high",source:`T1!${K3[p]}${t}`,repeat:"year"}}),m=(E,p,T,j,M,Z)=>({id:`${a}.${E}`,session:1,unit:"percent",label:ae(`${r.zh} ${T}`,`${r.en} ${j}`),question:M,why:Z,affects:["revenue","grossProfit"],default:0,validRange:ms,sanityRules:[Ur()],leverage:"medium",source:`T1!${p}${t}`,repeat:"element"}),g={id:`${a}.contractTerm`,session:1,unit:"months",label:ae(`${r.zh} 合約期`,`${r.en} contract term`),question:ae("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ae("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:B3,validRange:[1,60],sanityRules:[Q3()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function S(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",ae("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ae("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",ae("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ae("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",ae("門市賣你的產品，抽多少比例？","What share does a store take?"),ae("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...u,...f,g,...S()]}function aE(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ae(`${$i(e).zh} 回購率`,`${$i(e).en} renewal rate`),question:ae("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ae("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:L3,validRange:ms,benchmarks:F3(),sanityRules:[Ur(),Z3(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function rE(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ae(`${$i(e).zh} 流失率`,`${$i(e).en} churn rate`),question:ae("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ae("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:A3,sanityRules:[Ur()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function iE(e){const n=Ig[e];return[nE(e),...C3.flatMap(t=>tE(e,t,n.elements[t])),aE(e,n.elements.mainProduct),rE(e)]}function lE(){const e={id:"product.capex.method",session:1,unit:"enum",label:ae("資本支出算法","Capex method"),question:ae("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:ae("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ae("資本支出最低金額","Capex floor"),question:ae("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:ae("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Wv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ae("資本支出佔營收比例","Capex share of revenue"),question:ae("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ae("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:ms,sanityRules:[Ur()],leverage:"low",source:"T1!F36"},a=O3.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ae(`第 ${r} 年資本支出（自己填）`,`Capex you enter, year ${r}`),question:ae(`第 ${r} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${r}?`),why:ae("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Wv,leverage:"low",source:`T1!${P3[i]}37`,repeat:"year"}));return[e,n,t,...a]}function sE(e,n,t){const a=$g[e],r=`product.${e}.role.${n}`,i=ae(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),u={id:`${r}.name`,session:1,unit:"text",label:ae(`${i.zh}名稱`,`${i.en} name`),question:ae("這個職位叫什麼名字？","What is this role called?"),why:ae("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ae(`${i.zh}月薪`,`${i.en} monthly salary`),question:ae("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ae("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Gg,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ae(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ae("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ae("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:ms,sanityRules:[Ur()],leverage:"low",source:`T1!F${t}`,repeat:"role"},g={id:`${r}.manualFlag`,session:1,unit:"enum",label:ae(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ae("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ae("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},S=j3.map((E,p)=>({id:`${r}.headcount.${E}`,session:1,unit:"count",label:ae(`${i.zh}人數（${Cu[E].zh}）`,`${i.en} headcount (${Cu[E].en})`),question:ae(`${Cu[E].zh}這一期的起始人數是多少？`,`How many people do you start ${Cu[E].en} with?`),why:ae("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:M3,leverage:"low",source:`T1!${V3[p]}${t}`,repeat:"period"}));return[u,f,m,g,...S]}function ep(e){const n=$g[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ae(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ae("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ae("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Gg,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ae(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ae("一個主管最多帶多少人？","How many people can one manager lead?"),why:ae("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:U3,validRange:H3,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>sE(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}const uE=[...z3.flatMap(iE),...lE(),...ep("dev"),...ep("support")].map(I3),m0=["q1","q2","q3","q4","y2","y3","y4","y5"],oE={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},Qg={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},v0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},p0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},cE={1:0,2:25,3:50},$t={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},fE={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function dE(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const hE={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},y0=[0,1e4],mE=[0,1e3],Zg=[0,1e6],vE=[0,1e5],np=[0,1e8],pE=[1,100],yE=[0,1],gE=10,bE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],xE=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:bE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],SE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function wE(){const e=[];for(const n of[1,2,3])for(const t of xE)for(const a of m0){const r=t.id==="direct.local.unitsPerHC",i=[$t];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(fE),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(dE(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${v0[a]}）`,en:`${t.labelEn} (${p0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?y0:mE,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${oE[a]}${t.row+cE[n]}`,repeat:SE})}return e}const EE=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],Xg="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function TE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Xg}}function zE(){const e=[];for(const n of EE){const t=TE();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Zg,sanityRules:[$t],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:gE,validRange:pE,sanityRules:[$t],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of m0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${v0[a]}）`,en:`${n.roleEn} headcount (${p0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:y0,sanityRules:[$t],source:`T2!${Qg[a]}${n.row}`,repeat:Xg})}return e}const CE=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],_E={1:"K",2:"L",3:"M",4:"N",5:"O"};function NE(){const e=[];for(const n of CE){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Zg,sanityRules:[$t],source:`T2!D${n.row}`});for(const t of m0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${v0[t]}）`,en:`${n.roleEn} headcount (${p0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:y0,sanityRules:[$t],source:`T2!${Qg[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:np,sanityRules:[$t],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:yE,sanityRules:[$t,hE],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:np,sanityRules:[$t],source:`T2!${_E[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:vE,sanityRules:[$t],source:"T2!D117"}),e}const OE=[...wE(),...zE(),...NE()],Qi=[0,1],Ir=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),jE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",DE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:jE}),AE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Qi,sanityRules:[Ir()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Qi,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Ir(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],RE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],ME=RE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Qi,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Ir(),DE()],leverage:"high",source:`T3!${e.cell}`})),Fg=[1,2,3,4,5],Jg=["D","E","F","G","H"],BE=Fg.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Qi,sanityRules:[Ir()],leverage:"low",source:`T3!${Jg[n]}18`,repeat:"y=1..5"})),UE=Fg.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Qi,sanityRules:[Ir(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Jg[n]}19`,repeat:"y=1..5"})),HE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Qi,sanityRules:[Ir()],leverage:"high",source:"T3!D13"},...ME,...BE,...UE],g0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],LE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],cc=[];g0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;cc.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});g0.forEach(({row:e},n)=>{const t=n+1;cc.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});g0.forEach(({row:e},n)=>{const t=n+1;LE.forEach(a=>{cc.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const qE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Ir()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],YE=[...AE,...HE,...cc,...qE],fc=[...uE,...OE,...YE];function kE(e){return fc.filter(n=>n.session===e)}var Wg={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(om,function(){var t=function(l,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,d){o.__proto__=d}||function(o,d){for(var h in d)Object.prototype.hasOwnProperty.call(d,h)&&(o[h]=d[h])},t(l,s)};function a(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(l,s);function o(){this.constructor=l}l.prototype=s===null?Object.create(s):(o.prototype=s.prototype,new o)}var r=function(){return r=Object.assign||function(s){for(var o,d=1,h=arguments.length;d<h;d++){o=arguments[d];for(var v in o)Object.prototype.hasOwnProperty.call(o,v)&&(s[v]=o[v])}return s},r.apply(this,arguments)};function i(l,s,o){for(var d=0,h=s.length,v;d<h;d++)(v||!(d in s))&&(v||(v=Array.prototype.slice.call(s,0,d)),v[d]=s[d]);return l.concat(v||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var u=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:om,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!u.Promise&&(u.Promise=Promise);function g(l,s){return typeof s!="object"||f(s).forEach(function(o){l[o]=s[o]}),l}var S=Object.getPrototypeOf,E={}.hasOwnProperty;function p(l,s){return E.call(l,s)}function T(l,s){typeof s=="function"&&(s=s(S(l))),(typeof Reflect>"u"?f:Reflect.ownKeys)(s).forEach(function(o){M(l,o,s[o])})}var j=Object.defineProperty;function M(l,s,o,d){j(l,s,g(o&&p(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},d))}function Z(l){return{from:function(s){return l.prototype=Object.create(s.prototype),M(l.prototype,"constructor",l),{extend:T.bind(null,l.prototype)}}}}var C=Object.getOwnPropertyDescriptor;function _(l,s){var o=C(l,s),d;return o||(d=S(l))&&_(d,s)}var O=[].slice;function D(l,s,o){return O.call(l,s,o)}function J(l,s){return s(l)}function W(l){if(!l)throw new Error("Assertion Failed")}function ee(l){u.setImmediate?setImmediate(l):setTimeout(l,0)}function ne(l,s){return l.reduce(function(o,d,h){var v=s(d,h);return v&&(o[v[0]]=v[1]),o},{})}function fe(l,s){if(typeof s=="string"&&p(l,s))return l[s];if(!s)return l;if(typeof s!="string"){for(var o=[],d=0,h=s.length;d<h;++d){var v=fe(l,s[d]);o.push(v)}return o}var b=s.indexOf(".");if(b!==-1){var w=l[s.substr(0,b)];return w==null?void 0:fe(w,s.substr(b+1))}}function oe(l,s,o){if(!(!l||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof s!="string"&&"length"in s){W(typeof o!="string"&&"length"in o);for(var d=0,h=s.length;d<h;++d)oe(l,s[d],o[d])}else{var v=s.indexOf(".");if(v!==-1){var b=s.substr(0,v),w=s.substr(v+1);if(w==="")o===void 0?m(l)&&!isNaN(parseInt(b))?l.splice(b,1):delete l[b]:l[b]=o;else{var z=l[b];if(!z||!p(l,b)){if(o===void 0)return;z=l[b]={}}oe(z,w,o)}}else o===void 0?m(l)&&!isNaN(parseInt(s))?l.splice(s,1):delete l[s]:l[s]=o}}function Ce(l,s){typeof s=="string"?oe(l,s,void 0):"length"in s&&[].map.call(s,function(o){oe(l,o,void 0)})}function Qe(l){var s={};for(var o in l)p(l,o)&&(s[o]=l[o]);return s}var Me=[].concat;function $(l){return Me.apply([],l)}var ge="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat($([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(s){return s+l+"Array"})}))).filter(function(l){return u[l]}),X=new Set(ge.map(function(l){return u[l]}));function de(l){var s={};for(var o in l)if(p(l,o)){var d=l[o];s[o]=!d||typeof d!="object"||X.has(d.constructor)?d:de(d)}return s}var me=null;function je(l){me=new WeakMap;var s=F(l);return me=null,s}function F(l){if(!l||typeof l!="object")return l;var s=me.get(l);if(s)return s;if(m(l)){s=[],me.set(l,s);for(var o=0,d=l.length;o<d;++o)s.push(F(l[o]))}else if(X.has(l.constructor))s=l;else{var h=S(l);s=h===Object.prototype?{}:Object.create(h),me.set(l,s);for(var v in l)p(l,v)&&(s[v]=F(l[v]))}return s}var ce={}.toString;function se(l){return ce.call(l).slice(8,-1)}var Le=typeof Symbol<"u"?Symbol.iterator:"@@iterator",on=typeof Le=="symbol"?function(l){var s;return l!=null&&(s=l[Le])&&s.apply(l)}:function(){return null};function Ze(l,s){var o=l.indexOf(s);return o>=0&&l.splice(o,1),o>=0}var Vn={};function rn(l){var s,o,d,h;if(arguments.length===1){if(m(l))return l.slice();if(this===Vn&&typeof l=="string")return[l];if(h=on(l)){for(o=[];d=h.next(),!d.done;)o.push(d.value);return o}if(l==null)return[l];if(s=l.length,typeof s=="number"){for(o=new Array(s);s--;)o[s]=l[s];return o}return[l]}for(s=arguments.length,o=new Array(s);s--;)o[s]=arguments[s];return o}var Ln=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},Dt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],te=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],ln=Dt.concat(te),Jn={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function fn(l,s){this.name=l,this.message=s}Z(fn).from(Error).extend({toString:function(){return this.name+": "+this.message}});function fr(l,s){return l+". Errors: "+Object.keys(s).map(function(o){return s[o].toString()}).filter(function(o,d,h){return h.indexOf(o)===d}).join(`
`)}function he(l,s,o,d){this.failures=s,this.failedKeys=d,this.successCount=o,this.message=fr(l,s)}Z(he).from(fn);function _e(l,s){this.name="BulkError",this.failures=Object.keys(s).map(function(o){return s[o]}),this.failuresByPos=s,this.message=fr(l,this.failures)}Z(_e).from(fn);var Gn=ln.reduce(function(l,s){return l[s]=s+"Error",l},{}),qn=fn,B=ln.reduce(function(l,s){var o=s+"Error";function d(h,v){this.name=o,h?typeof h=="string"?(this.message="".concat(h).concat(v?`
 `+v:""),this.inner=v||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=Jn[s]||o,this.inner=null)}return Z(d).from(qn),l[s]=d,l},{});B.Syntax=SyntaxError,B.Type=TypeError,B.Range=RangeError;var be=te.reduce(function(l,s){return l[s+"Error"]=B[s],l},{});function Xe(l,s){if(!l||l instanceof fn||l instanceof TypeError||l instanceof SyntaxError||!l.name||!be[l.name])return l;var o=new be[l.name](s||l.message,l);return"stack"in l&&M(o,"stack",{get:function(){return this.inner.stack}}),o}var mn=ln.reduce(function(l,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(l[s+"Error"]=B[s]),l},{});mn.ModifyError=he,mn.DexieError=fn,mn.BulkError=_e;function Oe(){}function bt(l){return l}function mc(l,s){return l==null||l===bt?s:function(o){return s(l(o))}}function vn(l,s){return function(){l.apply(this,arguments),s.apply(this,arguments)}}function la(l,s){return l===Oe?s:function(){var o=l.apply(this,arguments);o!==void 0&&(arguments[0]=o);var d=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var v=s.apply(this,arguments);return d&&(this.onsuccess=this.onsuccess?vn(d,this.onsuccess):d),h&&(this.onerror=this.onerror?vn(h,this.onerror):h),v!==void 0?v:o}}function As(l,s){return l===Oe?s:function(){l.apply(this,arguments);var o=this.onsuccess,d=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?vn(o,this.onsuccess):o),d&&(this.onerror=this.onerror?vn(d,this.onerror):d)}}function Rs(l,s){return l===Oe?s:function(){var o=l.apply(this,arguments),d=arguments[0];g(d,o);var h=this.onsuccess,v=this.onerror;this.onsuccess=null,this.onerror=null;var b=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?vn(h,this.onsuccess):h),v&&(this.onerror=this.onerror?vn(v,this.onerror):v),o===void 0?b===void 0?void 0:b:g(o,b)}}function w2(l,s){return l===Oe?s:function(){return s.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function vc(l,s){return l===Oe?s:function(){var o=l.apply(this,arguments);if(o&&typeof o.then=="function"){for(var d=this,h=arguments.length,v=new Array(h);h--;)v[h]=arguments[h];return o.then(function(){return s.apply(d,v)})}return s.apply(this,arguments)}}var kt=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function T0(l,s){kt=l}var il={},z0=100,pc=typeof Promise>"u"?[]:function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,S(l),l];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,S(s),l]}(),C0=pc[0],_0=pc[1],E2=pc[2],T2=_0&&_0.then,dr=C0&&C0.constructor,yc=!!E2;function z2(){queueMicrotask(_2)}var ll=function(l,s){sl.push([l,s]),Ms&&(z2(),Ms=!1)},gc=!0,Ms=!0,hr=[],Bs=[],bc=bt,sa={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Oe,pgp:!1,env:{},finalize:Oe},ye=sa,sl=[],mr=0,Us=[];function ue(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=ye;if(typeof l!="function"){if(l!==il)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Sc(this,this._value);return}this._state=null,this._value=null,++s.ref,O0(this,l)}var xc={get:function(){var l=ye,s=Ys;function o(d,h){var v=this,b=!l.global&&(l!==ye||s!==Ys),w=b&&!Ca(),z=new ue(function(N,A){wc(v,new N0(A0(d,l,b,w),A0(h,l,b,w),N,A,l))});return this._consoleTask&&(z._consoleTask=this._consoleTask),z}return o.prototype=il,o},set:function(l){M(this,"then",l&&l.prototype===il?xc:{get:function(){return l},set:xc.set})}};T(ue.prototype,{then:xc,_then:function(l,s){wc(this,new N0(null,null,l,s,ye))},catch:function(l){if(arguments.length===1)return this.then(null,l);var s=arguments[0],o=arguments[1];return typeof s=="function"?this.then(null,function(d){return d instanceof s?o(d):Hs(d)}):this.then(null,function(d){return d&&d.name===s?o(d):Hs(d)})},finally:function(l){return this.then(function(s){return ue.resolve(l()).then(function(){return s})},function(s){return ue.resolve(l()).then(function(){return Hs(s)})})},timeout:function(l,s){var o=this;return l<1/0?new ue(function(d,h){var v=setTimeout(function(){return h(new B.Timeout(s))},l);o.then(d,h).finally(clearTimeout.bind(null,v))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&M(ue.prototype,Symbol.toStringTag,"Dexie.Promise"),sa.env=D0();function N0(l,s,o,d,h){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof s=="function"?s:null,this.resolve=o,this.reject=d,this.psd=h}T(ue,{all:function(){var l=rn.apply(null,arguments).map(ks);return new ue(function(s,o){l.length===0&&s([]);var d=l.length;l.forEach(function(h,v){return ue.resolve(h).then(function(b){l[v]=b,--d||s(l)},o)})})},resolve:function(l){if(l instanceof ue)return l;if(l&&typeof l.then=="function")return new ue(function(o,d){l.then(o,d)});var s=new ue(il,!0,l);return s},reject:Hs,race:function(){var l=rn.apply(null,arguments).map(ks);return new ue(function(s,o){l.map(function(d){return ue.resolve(d).then(s,o)})})},PSD:{get:function(){return ye},set:function(l){return ye=l}},totalEchoes:{get:function(){return Ys}},newPSD:za,usePSD:vr,scheduler:{get:function(){return ll},set:function(l){ll=l}},rejectionMapper:{get:function(){return bc},set:function(l){bc=l}},follow:function(l,s){return new ue(function(o,d){return za(function(h,v){var b=ye;b.unhandleds=[],b.onunhandled=v,b.finalize=vn(function(){var w=this;N2(function(){w.unhandleds.length===0?h():v(w.unhandleds[0])})},b.finalize),l()},s,o,d)})}}),dr&&(dr.allSettled&&M(ue,"allSettled",function(){var l=rn.apply(null,arguments).map(ks);return new ue(function(s){l.length===0&&s([]);var o=l.length,d=new Array(o);l.forEach(function(h,v){return ue.resolve(h).then(function(b){return d[v]={status:"fulfilled",value:b}},function(b){return d[v]={status:"rejected",reason:b}}).then(function(){return--o||s(d)})})})}),dr.any&&typeof AggregateError<"u"&&M(ue,"any",function(){var l=rn.apply(null,arguments).map(ks);return new ue(function(s,o){l.length===0&&o(new AggregateError([]));var d=l.length,h=new Array(d);l.forEach(function(v,b){return ue.resolve(v).then(function(w){return s(w)},function(w){h[b]=w,--d||o(new AggregateError(h))})})})}),dr.withResolvers&&(ue.withResolvers=dr.withResolvers));function O0(l,s){try{s(function(o){if(l._state===null){if(o===l)throw new TypeError("A promise cannot be resolved with itself.");var d=l._lib&&Jr();o&&typeof o.then=="function"?O0(l,function(h,v){o instanceof ue?o._then(h,v):o.then(h,v)}):(l._state=!0,l._value=o,j0(l)),d&&Wr()}},Sc.bind(null,l))}catch(o){Sc(l,o)}}function Sc(l,s){if(Bs.push(s),l._state===null){var o=l._lib&&Jr();s=bc(s),l._state=!1,l._value=s,O2(l),j0(l),o&&Wr()}}function j0(l){var s=l._listeners;l._listeners=[];for(var o=0,d=s.length;o<d;++o)wc(l,s[o]);var h=l._PSD;--h.ref||h.finalize(),mr===0&&(++mr,ll(function(){--mr===0&&Ec()},[]))}function wc(l,s){if(l._state===null){l._listeners.push(s);return}var o=l._state?s.onFulfilled:s.onRejected;if(o===null)return(l._state?s.resolve:s.reject)(l._value);++s.psd.ref,++mr,ll(C2,[o,l,s])}function C2(l,s,o){try{var d,h=s._value;!s._state&&Bs.length&&(Bs=[]),d=kt&&s._consoleTask?s._consoleTask.run(function(){return l(h)}):l(h),!s._state&&Bs.indexOf(h)===-1&&j2(s),o.resolve(d)}catch(v){o.reject(v)}finally{--mr===0&&Ec(),--o.psd.ref||o.psd.finalize()}}function _2(){vr(sa,function(){Jr()&&Wr()})}function Jr(){var l=gc;return gc=!1,Ms=!1,l}function Wr(){var l,s,o;do for(;sl.length>0;)for(l=sl,sl=[],o=l.length,s=0;s<o;++s){var d=l[s];d[0].apply(null,d[1])}while(sl.length>0);gc=!0,Ms=!0}function Ec(){var l=hr;hr=[],l.forEach(function(d){d._PSD.onunhandled.call(null,d._value,d)});for(var s=Us.slice(0),o=s.length;o;)s[--o]()}function N2(l){function s(){l(),Us.splice(Us.indexOf(s),1)}Us.push(s),++mr,ll(function(){--mr===0&&Ec()},[])}function O2(l){hr.some(function(s){return s._value===l._value})||hr.push(l)}function j2(l){for(var s=hr.length;s;)if(hr[--s]._value===l._value){hr.splice(s,1);return}}function Hs(l){return new ue(il,!1,l)}function sn(l,s){var o=ye;return function(){var d=Jr(),h=ye;try{return _a(o,!0),l.apply(this,arguments)}catch(v){s&&s(v)}finally{_a(h,!1),d&&Wr()}}}var zn={awaits:0,echoes:0,id:0},D2=0,Ls=[],qs=0,Ys=0,A2=0;function za(l,s,o,d){var h=ye,v=Object.create(h);v.parent=h,v.ref=0,v.global=!1,v.id=++A2,sa.env,v.env=yc?{Promise:ue,PromiseProp:{value:ue,configurable:!0,writable:!0},all:ue.all,race:ue.race,allSettled:ue.allSettled,any:ue.any,resolve:ue.resolve,reject:ue.reject}:{},s&&g(v,s),++h.ref,v.finalize=function(){--this.parent.ref||this.parent.finalize()};var b=vr(v,l,o,d);return v.ref===0&&v.finalize(),b}function ei(){return zn.id||(zn.id=++D2),++zn.awaits,zn.echoes+=z0,zn.id}function Ca(){return zn.awaits?(--zn.awaits===0&&(zn.id=0),zn.echoes=zn.awaits*z0,!0):!1}(""+T2).indexOf("[native code]")===-1&&(ei=Ca=Oe);function ks(l){return zn.echoes&&l&&l.constructor===dr?(ei(),l.then(function(s){return Ca(),s},function(s){return Ca(),pn(s)})):l}function R2(l){++Ys,(!zn.echoes||--zn.echoes===0)&&(zn.echoes=zn.awaits=zn.id=0),Ls.push(ye),_a(l,!0)}function M2(){var l=Ls[Ls.length-1];Ls.pop(),_a(l,!1)}function _a(l,s){var o=ye;if((s?zn.echoes&&(!qs++||l!==ye):qs&&(!--qs||l!==ye))&&queueMicrotask(s?R2.bind(null,l):M2),l!==ye&&(ye=l,o===sa&&(sa.env=D0()),yc)){var d=sa.env.Promise,h=l.env;(o.global||l.global)&&(Object.defineProperty(u,"Promise",h.PromiseProp),d.all=h.all,d.race=h.race,d.resolve=h.resolve,d.reject=h.reject,h.allSettled&&(d.allSettled=h.allSettled),h.any&&(d.any=h.any))}}function D0(){var l=u.Promise;return yc?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(u,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function vr(l,s,o,d,h){var v=ye;try{return _a(l,!0),s(o,d,h)}finally{_a(v,!1)}}function A0(l,s,o,d){return typeof l!="function"?l:function(){var h=ye;o&&ei(),_a(s,!0);try{return l.apply(this,arguments)}finally{_a(h,!1),d&&queueMicrotask(Ca)}}}function Tc(l){Promise===dr&&zn.echoes===0?qs===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var pn=ue.reject;function zc(l,s,o,d){if(!l.idbdb||!l._state.openComplete&&!ye.letThrough&&!l._vip){if(l._state.openComplete)return pn(new B.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return pn(new B.DatabaseClosed);l.open().catch(Oe)}return l._state.dbReadyPromise.then(function(){return zc(l,s,o,d)})}else{var h=l._createTransaction(s,o,l._dbSchema);try{h.create(),l._state.PR1398_maxLoop=3}catch(v){return v.name===Gn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return zc(l,s,o,d)})):pn(v)}return h._promise(s,function(v,b){return za(function(){return ye.trans=h,d(v,b,h)})}).then(function(v){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?v:h._completion.then(function(){return v})})}}var R0="4.4.7",pr="￿",Cc=-1/0,ua="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",M0="String expected.",B0=1e3,Ks="__dbnames",_c="readonly",Nc="readwrite";function yr(l,s){return l?s?function(){return l.apply(this,arguments)&&s.apply(this,arguments)}:l:s}var U0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Ps(l){return typeof l=="string"&&!/\./.test(l)?function(s){return s[l]===void 0&&l in s&&(s=je(s),delete s[l]),s}:function(s){return s}}function H0(){throw B.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function He(l,s){try{var o=L0(l),d=L0(s);if(o!==d)return o==="Array"?1:d==="Array"?-1:o==="binary"?1:d==="binary"?-1:o==="string"?1:d==="string"?-1:o==="Date"?1:d!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return l>s?1:l<s?-1:0;case"binary":return U2(q0(l),q0(s));case"Array":return B2(l,s)}}catch{}return NaN}function B2(l,s){for(var o=l.length,d=s.length,h=o<d?o:d,v=0;v<h;++v){var b=He(l[v],s[v]);if(b!==0)return b}return o===d?0:o<d?-1:1}function U2(l,s){for(var o=l.length,d=s.length,h=o<d?o:d,v=0;v<h;++v)if(l[v]!==s[v])return l[v]<s[v]?-1:1;return o===d?0:o<d?-1:1}function L0(l){var s=typeof l;if(s!=="object")return s;if(ArrayBuffer.isView(l))return"binary";var o=se(l);return o==="ArrayBuffer"?"binary":o}function q0(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function Vs(l,s,o){var d=l.schema.yProps;return d?(s&&o.numFailures>0&&(s=s.filter(function(h,v){return!o.failures[v]})),Promise.all(d.map(function(h){var v=h.updatesTable;return s?l.db.table(v).where("k").anyOf(s).delete():l.db.table(v).clear()})).then(function(){return o})):o}var ul=function(){function l(s){this["@@propmod"]=s}return l.prototype.execute=function(s){var o,d=this["@@propmod"];if(d.add!==void 0){var h=d.add;if(m(h))return i(i([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(d.remove!==void 0){var v=d.remove;if(m(v))return m(s)?s.filter(function(w){return!v.includes(w)}).sort():[];if(typeof v=="number")return Number(s)-v;if(typeof v=="bigint")try{return BigInt(s)-v}catch{return BigInt(0)-v}throw new TypeError("Invalid subtrahend ".concat(v))}var b=(o=d.replacePrefix)===null||o===void 0?void 0:o[0];return b&&typeof s=="string"&&s.startsWith(b)?d.replacePrefix[1]+s.substring(b.length):s},l}();function Y0(l,s){for(var o=f(s),d=o.length,h=!1,v=0;v<d;++v){var b=o[v],w=s[b],z=fe(l,b);w instanceof ul?(oe(l,b,w.execute(z)),h=!0):z!==w&&(oe(l,b,w),h=!0)}return h}var k0=function(){function l(){}return l.prototype._trans=function(s,o,d){var h=this._tx||ye.trans,v=this.name,b=kt&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function w(A,H,L){if(!L.schema[v])throw new B.NotFound("Table "+v+" not part of transaction");return o(L.idbtrans,L)}var z=Jr();try{var N=h&&h.db._novip===this.db._novip?h===ye.trans?h._promise(s,w,d):za(function(){return h._promise(s,w,d)},{trans:h,transless:ye.transless||ye}):zc(this.db,s,[this.name],w);return b&&(N._consoleTask=b,N=N.catch(function(A){return console.trace(A),pn(A)})),N}finally{z&&Wr()}},l.prototype.get=function(s,o){var d=this;return s&&s.constructor===Object?this.where(s).first(o):s==null?pn(new B.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return d.core.get({trans:h,key:s}).then(function(v){return d.hook.reading.fire(v)})}).then(o)},l.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var o=f(s);if(o.length===1)return this.where(o[0]).equals(s[o[0]]);var d=this.schema.indexes.concat(this.schema.primKey).filter(function(A){if(A.compound&&o.every(function(L){return A.keyPath.indexOf(L)>=0})){for(var H=0;H<o.length;++H)if(o.indexOf(A.keyPath[H])===-1)return!1;return!0}return!1}).sort(function(A,H){return A.keyPath.length-H.keyPath.length})[0];if(d&&this.db._maxKey!==pr){var h=d.keyPath.slice(0,o.length);return this.where(h).equals(h.map(function(A){return s[A]}))}!d&&kt&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var v=this.schema.idxByName;function b(A,H){return He(A,H)===0}var w=o.reduce(function(A,H){var L=A[0],G=A[1],R=v[H],U=s[H];return[L||R,L||!R?yr(G,R&&R.multi?function(Y){var q=fe(Y,H);return m(q)&&q.some(function(Q){return b(U,Q)})}:function(Y){return b(U,fe(Y,H))}):G]},[null,null]),z=w[0],N=w[1];return z?this.where(z.name).equals(s[z.keyPath]).filter(N):d?this.filter(N):this.where(o).equals("")},l.prototype.filter=function(s){return this.toCollection().and(s)},l.prototype.count=function(s){return this.toCollection().count(s)},l.prototype.offset=function(s){return this.toCollection().offset(s)},l.prototype.limit=function(s){return this.toCollection().limit(s)},l.prototype.each=function(s){return this.toCollection().each(s)},l.prototype.toArray=function(s){return this.toCollection().toArray(s)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(s){var o=this,d=o.db,h=o.name;this.schema.mappedClass=s,s.prototype instanceof H0&&(s=function(z){a(N,z);function N(){return z!==null&&z.apply(this,arguments)||this}return Object.defineProperty(N.prototype,"db",{get:function(){return d},enumerable:!1,configurable:!0}),N.prototype.table=function(){return h},N}(s));for(var v=new Set,b=s.prototype;b;b=S(b))Object.getOwnPropertyNames(b).forEach(function(z){return v.add(z)});var w=function(z){if(!z)return z;var N=Object.create(s.prototype);for(var A in z)if(!v.has(A))try{N[A]=z[A]}catch{}return N};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=w,this.hook("reading",w),s},l.prototype.defineClass=function(){function s(o){g(this,o)}return this.mapToClass(s)},l.prototype.add=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,b=h.keyPath,w=s;return b&&v&&(w=Ps(b)(s)),this._trans("readwrite",function(z){return d.core.mutate({trans:z,type:"add",keys:o!=null?[o]:null,values:[w]})}).then(function(z){return z.numFailures?ue.reject(z.failures[0]):z.lastResult}).then(function(z){if(b)try{oe(s,b,z)}catch{}return z})},l.prototype.upsert=function(s,o){var d=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(v){return d.core.get({trans:v,key:s}).then(function(b){var w=b??{};return Y0(w,o),h&&oe(w,h,s),d.core.mutate({trans:v,type:"put",values:[w],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[o]}}).then(function(z){return z.numFailures?ue.reject(z.failures[0]):!!b})})})},l.prototype.update=function(s,o){if(typeof s=="object"&&!m(s)){var d=fe(s,this.schema.primKey.keyPath);return d===void 0?pn(new B.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(d).modify(o)}else return this.where(":id").equals(s).modify(o)},l.prototype.put=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,b=h.keyPath,w=s;return b&&v&&(w=Ps(b)(s)),this._trans("readwrite",function(z){return d.core.mutate({trans:z,type:"put",values:[w],keys:o!=null?[o]:null})}).then(function(z){return z.numFailures?ue.reject(z.failures[0]):z.lastResult}).then(function(z){if(b)try{oe(s,b,z)}catch{}return z})},l.prototype.delete=function(s){var o=this;return this._trans("readwrite",function(d){return o.core.mutate({trans:d,type:"delete",keys:[s]}).then(function(h){return Vs(o,[s],h)}).then(function(h){return h.numFailures?ue.reject(h.failures[0]):void 0})})},l.prototype.clear=function(){var s=this;return this._trans("readwrite",function(o){return s.core.mutate({trans:o,type:"deleteRange",range:U0}).then(function(d){return Vs(s,null,d)})}).then(function(o){return o.numFailures?ue.reject(o.failures[0]):void 0})},l.prototype.bulkGet=function(s){var o=this;return this._trans("readonly",function(d){return o.core.getMany({keys:s,trans:d}).then(function(h){return h.map(function(v){return o.hook.reading.fire(v)})})})},l.prototype.bulkAdd=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var b=d?d.allKeys:void 0;return this._trans("readwrite",function(w){var z=h.schema.primKey,N=z.auto,A=z.keyPath;if(A&&v)throw new B.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new B.InvalidArgument("Arguments objects and keys must have the same length");var H=s.length,L=A&&N?s.map(Ps(A)):s;return h.core.mutate({trans:w,type:"add",keys:v,values:L,wantResults:b}).then(function(G){var R=G.numFailures,U=G.results,Y=G.lastResult,q=G.failures,Q=b?U:Y;if(R===0)return Q;throw new _e("".concat(h.name,".bulkAdd(): ").concat(R," of ").concat(H," operations failed"),q)})})},l.prototype.bulkPut=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var b=d?d.allKeys:void 0;return this._trans("readwrite",function(w){var z=h.schema.primKey,N=z.auto,A=z.keyPath;if(A&&v)throw new B.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new B.InvalidArgument("Arguments objects and keys must have the same length");var H=s.length,L=A&&N?s.map(Ps(A)):s;return h.core.mutate({trans:w,type:"put",keys:v,values:L,wantResults:b}).then(function(G){var R=G.numFailures,U=G.results,Y=G.lastResult,q=G.failures,Q=b?U:Y;if(R===0)return Q;throw new _e("".concat(h.name,".bulkPut(): ").concat(R," of ").concat(H," operations failed"),q)})})},l.prototype.bulkUpdate=function(s){var o=this,d=s.map(function(b){return b.key}),h=s.map(function(b){return b.changes}),v=[];return this._trans("readwrite",function(b){var w=o.core;return w.getMany({trans:b,keys:d,cache:"clone"}).then(function(z){var N=w.schema.primaryKey,A=N.outbound,H=N.extractKey,L=[],G=[];s.forEach(function(U,Y){var q=U.key,Q=U.changes,I=z[Y];if(I){for(var k=0,V=Object.keys(Q);k<V.length;k++){var le=V[k];oe(I,le,Q[le])}if(!A&&He(H(I),q)!==0)throw new B.Constraint("Cannot update primary key in bulkUpdate()");v.push(Y),L.push(q),G.push(I)}});var R=L.length;return w.mutate({trans:b,type:"put",keys:L,values:G,updates:{keys:d,changeSpecs:h}}).then(function(U){var Y=U.numFailures,q=U.failures;if(Y===0)return R;for(var Q=0,I=Object.keys(q);Q<I.length;Q++){var k=I[Q],V=v[Number(k)];if(V!=null){var le=q[k];delete q[k],q[V]=le}}throw new _e("".concat(o.name,".bulkUpdate(): ").concat(Y," of ").concat(R," operations failed"),q)})})})},l.prototype.bulkDelete=function(s){var o=this,d=s.length;return this._trans("readwrite",function(h){return o.core.mutate({trans:h,type:"delete",keys:s}).then(function(v){return Vs(o,s,v)})}).then(function(h){var v=h.numFailures,b=h.lastResult,w=h.failures;if(v===0)return b;throw new _e("".concat(o.name,".bulkDelete(): ").concat(v," of ").concat(d," operations failed"),w)})},l}();function ol(l){var s={},o=function(w,z){if(z){for(var N=arguments.length,A=new Array(N-1);--N;)A[N-1]=arguments[N];return s[w].subscribe.apply(null,A),l}else if(typeof w=="string")return s[w]};o.addEventType=v;for(var d=1,h=arguments.length;d<h;++d)v(arguments[d]);return o;function v(w,z,N){if(typeof w=="object")return b(w);z||(z=w2),N||(N=Oe);var A={subscribers:[],fire:N,subscribe:function(H){A.subscribers.indexOf(H)===-1&&(A.subscribers.push(H),A.fire=z(A.fire,H))},unsubscribe:function(H){A.subscribers=A.subscribers.filter(function(L){return L!==H}),A.fire=A.subscribers.reduce(z,N)}};return s[w]=o[w]=A,A}function b(w){f(w).forEach(function(z){var N=w[z];if(m(N))v(z,w[z][0],w[z][1]);else if(N==="asap")var A=v(z,bt,function(){for(var L=arguments.length,G=new Array(L);L--;)G[L]=arguments[L];A.subscribers.forEach(function(R){ee(function(){R.apply(null,G)})})});else throw new B.InvalidArgument("Invalid event config")})}}function cl(l,s){return Z(s).from({prototype:l}),s}function H2(l){return cl(k0.prototype,function(o,d,h){this.db=l,this._tx=h,this.name=o,this.schema=d,this.hook=l._allTables[o]?l._allTables[o].hook:ol(null,{creating:[la,Oe],reading:[mc,bt],updating:[Rs,Oe],deleting:[As,Oe]})})}function ni(l,s){return!(l.filter||l.algorithm||l.or)&&(s?l.justLimit:!l.replayFilter)}function Oc(l,s){l.filter=yr(l.filter,s)}function jc(l,s,o){var d=l.replayFilter;l.replayFilter=d?function(){return yr(d(),s())}:s,l.justLimit=o&&!d}function L2(l,s){l.isMatch=yr(l.isMatch,s)}function Gs(l,s){if(l.isPrimKey)return s.primaryKey;var o=s.getIndexByKeyPath(l.index);if(!o)throw new B.Schema("KeyPath "+l.index+" on object store "+s.name+" is not indexed");return o}function K0(l,s,o){var d=Gs(l,s.schema);return s.openCursor({trans:o,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:d,range:l.range}})}function Is(l,s,o,d){var h=l.replayFilter?yr(l.filter,l.replayFilter()):l.filter;if(l.or){var v={},b=function(w,z,N){if(!h||h(z,N,function(L){return z.stop(L)},function(L){return z.fail(L)})){var A=z.primaryKey,H=""+A;H==="[object ArrayBuffer]"&&(H=""+new Uint8Array(A)),p(v,H)||(v[H]=!0,s(w,z,N))}};return Promise.all([l.or._iterate(b,o),P0(K0(l,d,o),l.algorithm,b,!l.keysOnly&&l.valueMapper)])}else return P0(K0(l,d,o),yr(l.algorithm,h),s,!l.keysOnly&&l.valueMapper)}function P0(l,s,o,d){var h=d?function(b,w,z){return o(d(b),w,z)}:o,v=sn(h);return l.then(function(b){if(b)return b.start(function(){var w=function(){return b.continue()};(!s||s(b,function(z){return w=z},function(z){b.stop(z),w=Oe},function(z){b.fail(z),w=Oe}))&&v(b.value,b,function(z){return w=z}),w()})})}var q2=function(){function l(){}return l.prototype._read=function(s,o){var d=this._ctx;return d.error?d.table._trans(null,pn.bind(null,d.error)):d.table._trans("readonly",s).then(o)},l.prototype._write=function(s){var o=this._ctx;return o.error?o.table._trans(null,pn.bind(null,o.error)):o.table._trans("readwrite",s,"locked")},l.prototype._addAlgorithm=function(s){var o=this._ctx;o.algorithm=yr(o.algorithm,s)},l.prototype._iterate=function(s,o){return Is(this._ctx,s,o,this._ctx.table.core)},l.prototype.clone=function(s){var o=Object.create(this.constructor.prototype),d=Object.create(this._ctx);return s&&g(d,s),o._ctx=d,o},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(s){var o=this._ctx;return this._read(function(d){return Is(o,s,d,o.table.core)})},l.prototype.count=function(s){var o=this;return this._read(function(d){var h=o._ctx,v=h.table.core;if(ni(h,!0))return v.count({trans:d,query:{index:Gs(h,v.schema),range:h.range}}).then(function(w){return Math.min(w,h.limit)});var b=0;return Is(h,function(){return++b,!1},d,v).then(function(){return b})}).then(s)},l.prototype.sortBy=function(s,o){var d=s.split(".").reverse(),h=d[0],v=d.length-1;function b(N,A){return A?b(N[d[A]],A-1):N[h]}var w=this._ctx.dir==="next"?1:-1;function z(N,A){var H=b(N,v),L=b(A,v);return He(H,L)*w}return this.toArray(function(N){return N.slice().sort(z)}).then(o)},l.prototype.toArray=function(s){var o=this;return this._read(function(d){var h=o._ctx;if(ni(h,!0)&&h.limit>0){var v=h.valueMapper,b=Gs(h,h.table.core.schema);return h.table.core.query({trans:d,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:b,range:h.range}}).then(function(z){var N=z.result;return v?N.map(v):N})}else{var w=[];return Is(h,function(z){return w.push(z)},d,h.table.core).then(function(){return w})}},s)},l.prototype.offset=function(s){var o=this._ctx;return s<=0?this:(o.offset+=s,ni(o)?jc(o,function(){var d=s;return function(h,v){return d===0?!0:d===1?(--d,!1):(v(function(){h.advance(d),d=0}),!1)}}):jc(o,function(){var d=s;return function(){return--d<0}}),this)},l.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),jc(this._ctx,function(){var o=s;return function(d,h,v){return--o<=0&&h(v),o>=0}},!0),this},l.prototype.until=function(s,o){return Oc(this._ctx,function(d,h,v){return s(d.value)?(h(v),o):!0}),this},l.prototype.first=function(s){return this.limit(1).toArray(function(o){return o[0]}).then(s)},l.prototype.last=function(s){return this.reverse().first(s)},l.prototype.filter=function(s){return Oc(this._ctx,function(o){return s(o.value)}),L2(this._ctx,s),this},l.prototype.and=function(s){return this.filter(s)},l.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.key,h)})},l.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},l.prototype.eachPrimaryKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.primaryKey,h)})},l.prototype.keys=function(s){var o=this._ctx;o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.key)}).then(function(){return d}).then(s)},l.prototype.primaryKeys=function(s){var o=this._ctx;if(ni(o,!0)&&o.limit>0)return this._read(function(h){var v=Gs(o,o.table.core.schema);return o.table.core.query({trans:h,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:v,range:o.range}})}).then(function(h){var v=h.result;return v}).then(s);o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.primaryKey)}).then(function(){return d}).then(s)},l.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},l.prototype.firstKey=function(s){return this.limit(1).keys(function(o){return o[0]}).then(s)},l.prototype.lastKey=function(s){return this.reverse().firstKey(s)},l.prototype.distinct=function(){var s=this._ctx,o=s.index&&s.table.schema.idxByName[s.index];if(!o||!o.multi)return this;var d={};return Oc(this._ctx,function(h){var v=h.primaryKey.toString(),b=p(d,v);return d[v]=!0,!b}),this},l.prototype.modify=function(s){var o=this,d=this._ctx;return this._write(function(h){var v;typeof s=="function"?v=s:v=function(q){return Y0(q,s)};var b=d.table.core,w=b.schema.primaryKey,z=w.outbound,N=w.extractKey,A=200,H=o.db._options.modifyChunkSize;H&&(typeof H=="object"?A=H[b.name]||H["*"]||200:A=H);var L=[],G=0,R=[],U=function(q,Q){var I=Q.failures,k=Q.numFailures;G+=q-k;for(var V=0,le=f(I);V<le.length;V++){var re=le[V];L.push(I[re])}},Y=s===V0;return o.clone().primaryKeys().then(function(q){var Q=ni(d)&&d.limit===1/0&&(typeof s!="function"||Y)&&{index:d.index,range:d.range},I=function(k){var V=Math.min(A,q.length-k),le=q.slice(k,k+V);return(Y?Promise.resolve([]):b.getMany({trans:h,keys:le,cache:"immutable"})).then(function(re){var ie=[],ve=[],Be=z?[]:null,xe=Y?le:[];if(!Y)for(var pe=0;pe<V;++pe){var we=re[pe],Te={value:je(we),primKey:q[k+pe]};v.call(Te,Te.value,Te)!==!1&&(Te.value==null?xe.push(q[k+pe]):!z&&He(N(we),N(Te.value))!==0?(xe.push(q[k+pe]),ie.push(Te.value)):(ve.push(Te.value),z&&Be.push(q[k+pe])))}return Promise.resolve(ie.length>0&&b.mutate({trans:h,type:"add",values:ie}).then(function(We){for(var Se in We.failures)xe.splice(parseInt(Se),1);U(ie.length,We)})).then(function(){return(ve.length>0||Q&&typeof s=="object")&&b.mutate({trans:h,type:"put",keys:Be,values:ve,criteria:Q,changeSpec:typeof s!="function"&&s,isAdditionalChunk:k>0}).then(function(We){return U(ve.length,We)})}).then(function(){return(xe.length>0||Q&&Y)&&b.mutate({trans:h,type:"delete",keys:xe,criteria:Q,isAdditionalChunk:k>0}).then(function(We){return Vs(d.table,xe,We)}).then(function(We){return U(xe.length,We)})}).then(function(){return q.length>k+V&&I(k+A)})})};return I(0).then(function(){if(L.length>0)throw new he("Error modifying one or more objects",L,G,R);return q.length})})})},l.prototype.delete=function(){var s=this._ctx,o=s.range;return ni(s)&&!s.table.schema.yProps&&(s.isPrimKey||o.type===3)?this._write(function(d){var h=s.table.core.schema.primaryKey,v=o;return s.table.core.count({trans:d,query:{index:h,range:v}}).then(function(b){return s.table.core.mutate({trans:d,type:"deleteRange",range:v}).then(function(w){var z=w.failures,N=w.numFailures;if(N)throw new he("Could not delete some values",Object.keys(z).map(function(A){return z[A]}),b-N);return b-N})})}):this.modify(V0)},l}(),V0=function(l,s){return s.value=null};function Y2(l){return cl(q2.prototype,function(o,d){this.db=l;var h=U0,v=null;if(d)try{h=d()}catch(N){v=N}var b=o._ctx,w=b.table,z=w.hook.reading.fire;this._ctx={table:w,index:b.index,isPrimKey:!b.index||w.schema.primKey.keyPath&&b.index===w.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:v,or:b.or,valueMapper:z!==bt?z:null}})}function k2(l,s){return l<s?-1:l===s?0:1}function K2(l,s){return l>s?-1:l===s?0:1}function lt(l,s,o){var d=l instanceof I0?new l.Collection(l):l;return d._ctx.error=o?new o(s):new TypeError(s),d}function ti(l){var s=new l.Collection(l,function(){return G0("")});return s._addAlgorithm(function(){return!1}),s}function P2(l){return l==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function V2(l){return l==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function G2(l,s,o,d,h,v){for(var b=Math.min(l.length,d.length),w=-1,z=0;z<b;++z){var N=s[z];if(N!==d[z])return h(l[z],o[z])<0?l.substr(0,z)+o[z]+o.substr(z+1):h(l[z],d[z])<0?l.substr(0,z)+d[z]+o.substr(z+1):w>=0?l.substr(0,w)+s[w]+o.substr(w+1):null;h(l[z],N)<0&&(w=z)}return b<d.length&&v==="next"?l+o.substr(l.length):b<l.length&&v==="prev"?l.substr(0,o.length):w<0?null:l.substr(0,w)+d[w]+o.substr(w+1)}function $s(l,s,o,d){var h,v,b,w,z,N,A,H=o.length;if(!o.every(function(U){return typeof U=="string"}))return lt(l,M0);function L(U){h=P2(U),v=V2(U),b=U==="next"?k2:K2;var Y=o.map(function(q){return{lower:v(q),upper:h(q)}}).sort(function(q,Q){return b(q.lower,Q.lower)});w=Y.map(function(q){return q.upper}),z=Y.map(function(q){return q.lower}),N=U,A=U==="next"?"":d}L("next");var G=new l.Collection(l,function(){return Na(w[0],z[H-1]+d)});G._ondirectionchange=function(U){L(U)};var R=0;return G._addAlgorithm(function(U,Y,q){var Q=U.key;if(typeof Q!="string")return!1;var I=v(Q);if(s(I,z,R))return!0;for(var k=null,V=R;V<H;++V){var le=G2(Q,I,w[V],z[V],b,N);le===null&&k===null?R=V+1:(k===null||b(k,le)>0)&&(k=le)}return Y(k!==null?function(){U.continue(k+A)}:q),!1}),G}function Na(l,s,o,d){return{type:2,lower:l,upper:s,lowerOpen:o,upperOpen:d}}function G0(l){return{type:1,lower:l,upper:l}}var I0=function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(s,o,d,h){d=d!==!1,h=h===!0;try{return this._cmp(s,o)>0||this._cmp(s,o)===0&&(d||h)&&!(d&&h)?ti(this):new this.Collection(this,function(){return Na(s,o,!d,!h)})}catch{return lt(this,ua)}},l.prototype.equals=function(s){return s==null?lt(this,ua):new this.Collection(this,function(){return G0(s)})},l.prototype.above=function(s){return s==null?lt(this,ua):new this.Collection(this,function(){return Na(s,void 0,!0)})},l.prototype.aboveOrEqual=function(s){return s==null?lt(this,ua):new this.Collection(this,function(){return Na(s,void 0,!1)})},l.prototype.below=function(s){return s==null?lt(this,ua):new this.Collection(this,function(){return Na(void 0,s,!1,!0)})},l.prototype.belowOrEqual=function(s){return s==null?lt(this,ua):new this.Collection(this,function(){return Na(void 0,s)})},l.prototype.startsWith=function(s){return typeof s!="string"?lt(this,M0):this.between(s,s+pr,!0,!0)},l.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):$s(this,function(o,d){return o.indexOf(d[0])===0},[s],pr)},l.prototype.equalsIgnoreCase=function(s){return $s(this,function(o,d){return o===d[0]},[s],"")},l.prototype.anyOfIgnoreCase=function(){var s=rn.apply(Vn,arguments);return s.length===0?ti(this):$s(this,function(o,d){return d.indexOf(o)!==-1},s,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var s=rn.apply(Vn,arguments);return s.length===0?ti(this):$s(this,function(o,d){return d.some(function(h){return o.indexOf(h)===0})},s,pr)},l.prototype.anyOf=function(){var s=this,o=rn.apply(Vn,arguments),d=this._cmp;try{o.sort(d)}catch{return lt(this,ua)}if(o.length===0)return ti(this);var h=new this.Collection(this,function(){return Na(o[0],o[o.length-1])});h._ondirectionchange=function(b){d=b==="next"?s._ascending:s._descending,o.sort(d)};var v=0;return h._addAlgorithm(function(b,w,z){for(var N=b.key;d(N,o[v])>0;)if(++v,v===o.length)return w(z),!1;return d(N,o[v])===0?!0:(w(function(){b.continue(o[v])}),!1)}),h},l.prototype.notEqual=function(s){return this.inAnyRange([[Cc,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var s=rn.apply(Vn,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return lt(this,ua)}var o=s.reduce(function(d,h){return d?d.concat([[d[d.length-1][1],h]]):[[Cc,h]]},null);return o.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(s,o){var d=this,h=this._cmp,v=this._ascending,b=this._descending,w=this._min,z=this._max;if(s.length===0)return ti(this);if(!s.every(function(V){return V[0]!==void 0&&V[1]!==void 0&&v(V[0],V[1])<=0}))return lt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",B.InvalidArgument);var N=!o||o.includeLowers!==!1,A=o&&o.includeUppers===!0;function H(V,le){for(var re=0,ie=V.length;re<ie;++re){var ve=V[re];if(h(le[0],ve[1])<0&&h(le[1],ve[0])>0){ve[0]=w(ve[0],le[0]),ve[1]=z(ve[1],le[1]);break}}return re===ie&&V.push(le),V}var L=v;function G(V,le){return L(V[0],le[0])}var R;try{R=s.reduce(H,[]),R.sort(G)}catch{return lt(this,ua)}var U=0,Y=A?function(V){return v(V,R[U][1])>0}:function(V){return v(V,R[U][1])>=0},q=N?function(V){return b(V,R[U][0])>0}:function(V){return b(V,R[U][0])>=0};function Q(V){return!Y(V)&&!q(V)}var I=Y,k=new this.Collection(this,function(){return Na(R[0][0],R[R.length-1][1],!N,!A)});return k._ondirectionchange=function(V){V==="next"?(I=Y,L=v):(I=q,L=b),R.sort(G)},k._addAlgorithm(function(V,le,re){for(var ie=V.key;I(ie);)if(++U,U===R.length)return le(re),!1;return Q(ie)?!0:(d._cmp(ie,R[U][1])===0||d._cmp(ie,R[U][0])===0||le(function(){L===v?V.continue(R[U][0]):V.continue(R[U][1])}),!1)}),k},l.prototype.startsWithAnyOf=function(){var s=rn.apply(Vn,arguments);return s.every(function(o){return typeof o=="string"})?s.length===0?ti(this):this.inAnyRange(s.map(function(o){return[o,o+pr]})):lt(this,"startsWithAnyOf() only works with strings")},l}();function I2(l){return cl(I0.prototype,function(o,d,h){if(this.db=l,this._ctx={table:o,index:d===":id"?null:d,or:h},this._cmp=this._ascending=He,this._descending=function(v,b){return He(b,v)},this._max=function(v,b){return He(v,b)>0?v:b},this._min=function(v,b){return He(v,b)<0?v:b},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new B.MissingAPI})}function At(l){return sn(function(s){return fl(s),l(s.target.error),!1})}function fl(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var Qs="storagemutated",Dc="x-storagemutated-1",Oa=ol(null,Qs),$2=function(){function l(){}return l.prototype._lock=function(){return W(!ye.global),++this._reculock,this._reculock===1&&!ye.global&&(ye.lockOwnerFor=this),this},l.prototype._unlock=function(){if(W(!ye.global),--this._reculock===0)for(ye.global||(ye.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{vr(s[1],s[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&ye.lockOwnerFor!==this},l.prototype.create=function(s){var o=this;if(!this.mode)return this;var d=this.db.idbdb,h=this.db._state.dbOpenError;if(W(!this.idbtrans),!s&&!d)switch(h&&h.name){case"DatabaseClosedError":throw new B.DatabaseClosed(h);case"MissingAPIError":throw new B.MissingAPI(h.message,h);default:throw new B.OpenFailed(h)}if(!this.active)throw new B.TransactionInactive;return W(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):d.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=sn(function(v){fl(v),o._reject(s.error)}),s.onabort=sn(function(v){fl(v),o.active&&o._reject(new B.Abort(s.error)),o.active=!1,o.on("abort").fire(v)}),s.oncomplete=sn(function(){o.active=!1,o._resolve(),"mutatedParts"in s&&Oa.storagemutated.fire(s.mutatedParts)}),this},l.prototype._promise=function(s,o,d){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return pn(new B.ReadOnly("Transaction is readonly"));if(!this.active)return pn(new B.TransactionInactive);if(this._locked())return new ue(function(b,w){h._blockedFuncs.push([function(){h._promise(s,o,d).then(b,w)},ye])});if(d)return za(function(){var b=new ue(function(w,z){h._lock();var N=o(w,z,h);N&&N.then&&N.then(w,z)});return b.finally(function(){return h._unlock()}),b._lib=!0,b});var v=new ue(function(b,w){var z=o(b,w,h);z&&z.then&&z.then(b,w)});return v._lib=!0,v},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(s){var o=this._root(),d=ue.resolve(s);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return d});else{o._waitingFor=d,o._waitingQueue=[];var h=o.idbtrans.objectStore(o.storeNames[0]);(function b(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(h.get(-1/0).onsuccess=b)})()}var v=o._waitingFor;return new ue(function(b,w){d.then(function(z){return o._waitingQueue.push(sn(b.bind(null,z)))},function(z){return o._waitingQueue.push(sn(w.bind(null,z)))}).finally(function(){o._waitingFor===v&&(o._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new B.Abort))},l.prototype.table=function(s){var o=this._memoizedTables||(this._memoizedTables={});if(p(o,s))return o[s];var d=this.schema[s];if(!d)throw new B.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,d,this);return h.core=this.db.core.table(s),o[s]=h,h},l}();function Q2(l){return cl($2.prototype,function(o,d,h,v,b){var w=this;o!=="readonly"&&d.forEach(function(z){var N,A=(N=h[z])===null||N===void 0?void 0:N.yProps;A&&(d=d.concat(A.map(function(H){return H.updatesTable})))}),this.db=l,this.mode=o,this.storeNames=d,this.schema=h,this.chromeTransactionDurability=v,this.idbtrans=null,this.on=ol(this,"complete","error","abort"),this.parent=b||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new ue(function(z,N){w._resolve=z,w._reject=N}),this._completion.then(function(){w.active=!1,w.on.complete.fire()},function(z){var N=w.active;return w.active=!1,w.on.error.fire(z),w.parent?w.parent._reject(z):N&&w.idbtrans&&w.idbtrans.abort(),pn(z)})})}function Ac(l,s,o,d,h,v,b,w){return{name:l,keyPath:s,unique:o,multi:d,auto:h,compound:v,src:(o&&!b?"&":"")+(d?"*":"")+(h?"++":"")+$0(s),type:w}}function $0(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function Rc(l,s,o){return{name:l,primKey:s,indexes:o,mappedClass:null,idxByName:ne(o,function(d){return[d.name,d]})}}function Z2(l){return l.length===1?l[0]:l}var dl=function(l){try{return l.only([[]]),dl=function(){return[[]]},[[]]}catch{return dl=function(){return pr},pr}};function Mc(l){return l==null?function(){}:typeof l=="string"?X2(l):function(s){return fe(s,l)}}function X2(l){var s=l.split(".");return s.length===1?function(o){return o[l]}:function(o){return fe(o,l)}}function Q0(l){return[].slice.call(l)}var F2=0;function hl(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function J2(l,s,o){function d(L,G){var R=Q0(L.objectStoreNames),U=R.length>0?G.objectStore(R[0]):{};return{schema:{name:L.name,tables:R.map(function(Y){return G.objectStore(Y)}).map(function(Y){var q=Y.keyPath,Q=Y.autoIncrement,I=m(q),k=q==null,V={},le={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:k,compound:I,keyPath:q,autoIncrement:Q,unique:!0,extractKey:Mc(q)},indexes:Q0(Y.indexNames).map(function(re){return Y.index(re)}).map(function(re){var ie=re.name,ve=re.unique,Be=re.multiEntry,xe=re.keyPath,pe=m(xe),we={name:ie,compound:pe,keyPath:xe,unique:ve,multiEntry:Be,extractKey:Mc(xe)};return V[hl(xe)]=we,we}),getIndexByKeyPath:function(re){return V[hl(re)]}};return V[":id"]=le.primaryKey,q!=null&&(V[hl(q)]=le.primaryKey),le})},hasGetAll:R.length>0&&"getAll"in U&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in U}}function h(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var G=L.lower,R=L.upper,U=L.lowerOpen,Y=L.upperOpen,q=G===void 0?R===void 0?null:s.upperBound(R,!!Y):R===void 0?s.lowerBound(G,!!U):s.bound(G,R,!!U,!!Y);return q}function v(L){var G=L.name;function R(q){var Q=q.trans,I=q.type,k=q.keys,V=q.values,le=q.range;return new Promise(function(re,ie){re=sn(re);var ve=Q.objectStore(G),Be=ve.keyPath==null,xe=I==="put"||I==="add";if(!xe&&I!=="delete"&&I!=="deleteRange")throw new Error("Invalid operation type: "+I);var pe=(k||V||{length:1}).length;if(k&&V&&k.length!==V.length)throw new Error("Given keys array must have same length as given values array.");if(pe===0)return re({numFailures:0,failures:{},results:[],lastResult:void 0});var we,Te=[],We=[],Se=0,Sn=function(jn){++Se,fl(jn)};if(I==="deleteRange"){if(le.type===4)return re({numFailures:Se,failures:We,results:[],lastResult:void 0});le.type===3?Te.push(we=ve.clear()):Te.push(we=ve.delete(h(le)))}else{var xt=xe?Be?[V,k]:[V,null]:[k,null],In=xt[0],xr=xt[1];if(xe)for(var kn=0;kn<pe;++kn)Te.push(we=xr&&xr[kn]!==void 0?ve[I](In[kn],xr[kn]):ve[I](In[kn])),we.onerror=Sn;else for(var kn=0;kn<pe;++kn)Te.push(we=ve[I](In[kn])),we.onerror=Sn}var St=function(jn){var Sr=jn.target.result;Te.forEach(function(Rt,lu){return Rt.error!=null&&(We[lu]=Rt.error)}),re({numFailures:Se,failures:We,results:I==="delete"?k:Te.map(function(Rt){return Rt.result}),lastResult:Sr})};we.onerror=function(jn){Sn(jn),St(jn)},we.onsuccess=St})}function U(q){var Q=q.trans,I=q.values,k=q.query,V=q.reverse,le=q.unique;return new Promise(function(re,ie){re=sn(re);var ve=k.index,Be=k.range,xe=Q.objectStore(G),pe=ve.isPrimaryKey?xe:xe.index(ve.name),we=V?le?"prevunique":"prev":le?"nextunique":"next",Te=I||!("openKeyCursor"in pe)?pe.openCursor(h(Be),we):pe.openKeyCursor(h(Be),we);Te.onerror=At(ie),Te.onsuccess=sn(function(We){var Se=Te.result;if(!Se){re(null);return}Se.___id=++F2,Se.done=!1;var Sn=Se.continue.bind(Se),xt=Se.continuePrimaryKey;xt&&(xt=xt.bind(Se));var In=Se.advance.bind(Se),xr=function(){throw new Error("Cursor not started")},kn=function(){throw new Error("Cursor not stopped")};Se.trans=Q,Se.stop=Se.continue=Se.continuePrimaryKey=Se.advance=xr,Se.fail=sn(ie),Se.next=function(){var St=this,jn=1;return this.start(function(){return jn--?St.continue():St.stop()}).then(function(){return St})},Se.start=function(St){var jn=new Promise(function(Rt,lu){Rt=sn(Rt),Te.onerror=At(lu),Se.fail=lu,Se.stop=function(Yb){Se.stop=Se.continue=Se.continuePrimaryKey=Se.advance=kn,Rt(Yb)}}),Sr=function(){if(Te.result)try{St()}catch(Rt){Se.fail(Rt)}else Se.done=!0,Se.start=function(){throw new Error("Cursor behind last entry")},Se.stop()};return Te.onsuccess=sn(function(Rt){Te.onsuccess=Sr,Sr()}),Se.continue=Sn,Se.continuePrimaryKey=xt,Se.advance=In,Sr(),jn},re(Se)},ie)})}function Y(q,Q){return function(I){return new Promise(function(k,V){var le;k=sn(k);var re=I.trans,ie=I.values,ve=I.limit,Be=I.query,xe=(le=I.direction)!==null&&le!==void 0?le:"next",pe=ve===1/0?void 0:ve,we=Be.index,Te=Be.range,We=re.objectStore(G),Se=we.isPrimaryKey?We:We.index(we.name),Sn=h(Te);if(ve===0)return k({result:[]});if(Q){var xt={query:Sn,count:pe,direction:xe},In=ie?Se.getAll(xt):Se.getAllKeys(xt);In.onsuccess=function(jn){return k({result:jn.target.result})},In.onerror=At(V)}else if(q&&xe==="next"){var In=ie?Se.getAll(Sn,pe):Se.getAllKeys(Sn,pe);In.onsuccess=function(Sr){return k({result:Sr.target.result})},In.onerror=At(V)}else{var xr=0,kn=ie||!("openKeyCursor"in Se)?Se.openCursor(Sn,xe):Se.openKeyCursor(Sn,xe),St=[];kn.onsuccess=function(){var jn=kn.result;if(!jn)return k({result:St});if(St.push(ie?jn.value:jn.primaryKey),++xr===ve)return k({result:St});jn.continue()},kn.onerror=At(V)}})}}return{name:G,schema:L,mutate:R,getMany:function(q){var Q=q.trans,I=q.keys;return new Promise(function(k,V){k=sn(k);for(var le=Q.objectStore(G),re=I.length,ie=new Array(re),ve=0,Be=0,xe,pe=function(Se){var Sn=Se.target;(ie[Sn._pos]=Sn.result)!=null,++Be===ve&&k(ie)},we=At(V),Te=0;Te<re;++Te){var We=I[Te];We!=null&&(xe=le.get(I[Te]),xe._pos=Te,xe.onsuccess=pe,xe.onerror=we,++ve)}ve===0&&k(ie)})},get:function(q){var Q=q.trans,I=q.key;return new Promise(function(k,V){k=sn(k);var le=Q.objectStore(G),re=le.get(I);re.onsuccess=function(ie){return k(ie.target.result)},re.onerror=At(V)})},query:Y(z,N),openCursor:U,count:function(q){var Q=q.query,I=q.trans,k=Q.index,V=Q.range;return new Promise(function(le,re){var ie=I.objectStore(G),ve=k.isPrimaryKey?ie:ie.index(k.name),Be=h(V),xe=Be?ve.count(Be):ve.count();xe.onsuccess=sn(function(pe){return le(pe.target.result)}),xe.onerror=At(re)})}}}var b=d(l,o),w=b.schema,z=b.hasGetAll,N=b.hasIdb3Features,A=w.tables.map(function(L){return v(L)}),H={};return A.forEach(function(L){return H[L.name]=L}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(L){var G=H[L];if(!G)throw new Error("Table '".concat(L,"' not found"));return H[L]},MIN_KEY:-1/0,MAX_KEY:dl(s),schema:w}}function W2(l,s){return s.reduce(function(o,d){var h=d.create;return r(r({},o),h(o))},l)}function eb(l,s,o,d){var h=o.IDBKeyRange;o.indexedDB;var v=W2(J2(s,h,d),l.dbcore);return{dbcore:v}}function Zs(l,s){var o=s.db,d=eb(l._middlewares,o,l._deps,s);l.core=d.dbcore,l.tables.forEach(function(h){var v=h.name;l.core.schema.tables.some(function(b){return b.name===v})&&(h.core=l.core.table(v),l[v]instanceof l.Table&&(l[v].core=h.core))})}function Xs(l,s,o,d){o.forEach(function(h){var v=d[h];s.forEach(function(b){var w=_(b,h);(!w||"value"in w&&w.value===void 0)&&(b===l.Transaction.prototype||b instanceof l.Transaction?M(b,h,{get:function(){return this.table(h)},set:function(z){j(this,h,{value:z,writable:!0,configurable:!0,enumerable:!0})}}):b[h]=new l.Table(h,v))})})}function Bc(l,s){s.forEach(function(o){for(var d in o)o[d]instanceof l.Table&&delete o[d]})}function nb(l,s){return l._cfg.version-s._cfg.version}function tb(l,s,o,d){var h=l._dbSchema;o.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=Rc("$meta",X0("")[0],[]),l._storeNames.push("$meta"));var v=l._createTransaction("readwrite",l._storeNames,h);v.create(o),v._completion.catch(d);var b=v._reject.bind(v),w=ye.transless||ye;za(function(){if(ye.trans=v,ye.transless=w,s===0)f(h).forEach(function(z){Hc(o,z,h[z].primKey,h[z].indexes)}),Zs(l,o),ue.follow(function(){return l.on.populate.fire(v)}).catch(b);else return Zs(l,o),rb(l,v,s).then(function(z){return ib(l,z,v,o)}).catch(b)})}function ab(l,s){Z0(l._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var o=Js(l,l.idbdb,s);Ws(l,l._dbSchema,s);for(var d=Uc(o,l._dbSchema),h=function(N){if(N.change.length||N.recreate)return console.warn("Unable to patch indexes of table ".concat(N.name," because it has changes on the type of index or primary key.")),{value:void 0};var A=s.objectStore(N.name);N.add.forEach(function(H){kt&&console.debug("Dexie upgrade patch: Creating missing index ".concat(N.name,".").concat(H.src)),Fs(A,H)})},v=0,b=d.change;v<b.length;v++){var w=b[v],z=h(w);if(typeof z=="object")return z.value}}function rb(l,s,o){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(d){return d??o}):ue.resolve(o)}function ib(l,s,o,d){var h=[],v=l._versions,b=l._dbSchema=Js(l,l.idbdb,d),w=v.filter(function(N){return N._cfg.version>=s});if(w.length===0)return ue.resolve();w.forEach(function(N){h.push(function(){var A=b,H=N._cfg.dbschema;Ws(l,A,d),Ws(l,H,d),b=l._dbSchema=H;var L=Uc(A,H);L.add.forEach(function(Q){Hc(d,Q[0],Q[1].primKey,Q[1].indexes)}),L.change.forEach(function(Q){if(Q.recreate)throw new B.Upgrade("Not yet support for changing primary key");var I=d.objectStore(Q.name);Q.add.forEach(function(k){return Fs(I,k)}),Q.change.forEach(function(k){I.deleteIndex(k.name),Fs(I,k)}),Q.del.forEach(function(k){return I.deleteIndex(k)})});var G=N._cfg.contentUpgrade;if(G&&N._cfg.version>s){Zs(l,d),o._memoizedTables={};var R=Qe(H);L.del.forEach(function(Q){R[Q]=A[Q]}),Bc(l,[l.Transaction.prototype]),Xs(l,[l.Transaction.prototype],f(R),R),o.schema=R;var U=Ln(G);U&&ei();var Y,q=ue.follow(function(){if(Y=G(o),Y&&U){var Q=Ca.bind(null,null);Y.then(Q,Q)}});return Y&&typeof Y.then=="function"?ue.resolve(Y):q.then(function(){return Y})}}),h.push(function(A){var H=N._cfg.dbschema;lb(H,A),Bc(l,[l.Transaction.prototype]),Xs(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),o.schema=l._dbSchema}),h.push(function(A){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===N._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(H){return H!=="$meta"})):A.objectStore("$meta").put(N._cfg.version,"version"))})});function z(){return h.length?ue.resolve(h.shift()(o.idbtrans)).then(z):ue.resolve()}return z().then(function(){Z0(b,d)})}function Uc(l,s){var o={del:[],add:[],change:[]},d;for(d in l)s[d]||o.del.push(d);for(d in s){var h=l[d],v=s[d];if(!h)o.add.push([d,v]);else{var b={name:d,def:v,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(v.primKey.keyPath||"")||h.primKey.auto!==v.primKey.auto)b.recreate=!0,o.change.push(b);else{var w=h.idxByName,z=v.idxByName,N=void 0;for(N in w)z[N]||b.del.push(N);for(N in z){var A=w[N],H=z[N];A?A.src!==H.src&&b.change.push(H):b.add.push(H)}(b.del.length>0||b.add.length>0||b.change.length>0)&&o.change.push(b)}}}return o}function Hc(l,s,o,d){var h=l.db.createObjectStore(s,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return d.forEach(function(v){return Fs(h,v)}),h}function Z0(l,s){f(l).forEach(function(o){s.db.objectStoreNames.contains(o)||(kt&&console.debug("Dexie: Creating missing table",o),Hc(s,o,l[o].primKey,l[o].indexes))})}function lb(l,s){[].slice.call(s.db.objectStoreNames).forEach(function(o){return l[o]==null&&s.db.deleteObjectStore(o)})}function Fs(l,s){l.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function Js(l,s,o){var d={},h=D(s.objectStoreNames,0);return h.forEach(function(v){for(var b=o.objectStore(v),w=b.keyPath,z=Ac($0(w),w||"",!0,!1,!!b.autoIncrement,w&&typeof w!="string",!0),N=[],A=0;A<b.indexNames.length;++A){var H=b.index(b.indexNames[A]);w=H.keyPath;var L=Ac(H.name,w,!!H.unique,!!H.multiEntry,!1,w&&typeof w!="string",!1);N.push(L)}d[v]=Rc(v,z,N)}),d}function sb(l,s,o){l.verno=s.version/10;var d=l._dbSchema=Js(l,s,o);l._storeNames=D(s.objectStoreNames,0),Xs(l,[l._allTables],f(d),d)}function ub(l,s){var o=Js(l,l.idbdb,s),d=Uc(o,l._dbSchema);return!(d.add.length||d.change.some(function(h){return h.add.length||h.change.length}))}function Ws(l,s,o){for(var d=o.db.objectStoreNames,h=0;h<d.length;++h){var v=d[h],b=o.objectStore(v);l._hasGetAll="getAll"in b;for(var w=0;w<b.indexNames.length;++w){var z=b.indexNames[w],N=b.index(z).keyPath,A=typeof N=="string"?N:"["+D(N).join("+")+"]";if(s[v]){var H=s[v].idxByName[A];H&&(H.name=z,delete s[v].idxByName[A],s[v].idxByName[z]=H)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&u.WorkerGlobalScope&&u instanceof u.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function X0(l){return l.split(",").map(function(s,o){var d,h=s.split(":"),v=(d=h[1])===null||d===void 0?void 0:d.trim();s=h[0].trim();var b=s.replace(/([&*]|\+\+)/g,""),w=/^\[/.test(b)?b.match(/^\[(.*)\]$/)[1].split("+"):b;return Ac(b,w||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(w),o===0,v)})}var ob=function(){function l(){}return l.prototype._createTableSchema=function(s,o,d){return Rc(s,o,d)},l.prototype._parseIndexSyntax=function(s){return X0(s)},l.prototype._parseStoresSpec=function(s,o){var d=this;f(s).forEach(function(h){if(s[h]!==null){var v=d._parseIndexSyntax(s[h]),b=v.shift();if(!b)throw new B.Schema("Invalid schema for table "+h+": "+s[h]);if(b.unique=!0,b.multi)throw new B.Schema("Primary key cannot be multiEntry*");v.forEach(function(z){if(z.auto)throw new B.Schema("Only primary key can be marked as autoIncrement (++)");if(!z.keyPath)throw new B.Schema("Index must have a name and cannot be an empty string")});var w=d._createTableSchema(h,b,v);o[h]=w}})},l.prototype.stores=function(s){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?g(this._cfg.storesSource,s):s;var d=o._versions,h={},v={};return d.forEach(function(b){g(h,b._cfg.storesSource),v=b._cfg.dbschema={},b._parseStoresSpec(h,v)}),o._dbSchema=v,Bc(o,[o._allTables,o,o.Transaction.prototype]),Xs(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],f(v),v),o._storeNames=f(v),this},l.prototype.upgrade=function(s){return this._cfg.contentUpgrade=vc(this._cfg.contentUpgrade||Oe,s),this},l}();function cb(l){return cl(ob.prototype,function(o){this.db=l,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var ml=fb();function fb(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,s=new FinalizationRegistry(function(b){l.delete(b)}),o=function(){return Array.from(l).map(function(b){return b.deref()}).filter(function(b){return b!==void 0})},d=function(b){var w=new WeakRef(b._novip);if(l.add(w),s.register(b._novip,w,w),l.size>b._options.maxConnections){var z=l.values().next().value;l.delete(z),s.unregister(z)}},h=function(b){if(b)for(var w=l.values(),z=w.next();!z.done;){var N=z.value;if(N.deref()===b._novip){l.delete(N),s.unregister(N);return}z=w.next()}};return{toArray:o,add:d,remove:h}}else{var v=[],o=function(){return v},d=function(N){v.push(N._novip)},h=function(N){if(N){var A=v.indexOf(N._novip);A!==-1&&v.splice(A,1)}};return{toArray:o,add:d,remove:h}}}function Lc(l,s){var o=l._dbNamesDB;return o||(o=l._dbNamesDB=new oa(Ks,{addons:[],indexedDB:l,IDBKeyRange:s}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function qc(l){return l&&typeof l.databases=="function"}function db(l){var s=l.indexedDB,o=l.IDBKeyRange;return qc(s)?Promise.resolve(s.databases()).then(function(d){return d.map(function(h){return h.name}).filter(function(h){return h!==Ks})}):Lc(s,o).toCollection().primaryKeys()}function hb(l,s){var o=l.indexedDB,d=l.IDBKeyRange;!qc(o)&&s!==Ks&&Lc(o,d).put({name:s}).catch(Oe)}function mb(l,s){var o=l.indexedDB,d=l.IDBKeyRange;!qc(o)&&s!==Ks&&Lc(o,d).delete(s).catch(Oe)}function Yc(l){return za(function(){return ye.letThrough=!0,l()})}function vb(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(o){var d=function(){return indexedDB.databases().finally(o)};s=setInterval(d,100),d()}).finally(function(){return clearInterval(s)})}var kc;function Kc(l){return!("from"in l)}var Yn=function(l,s){if(this)g(this,arguments.length?{d:1,from:l,to:arguments.length>1?s:l}:{d:0});else{var o=new Yn;return l&&"d"in l&&g(o,l),o}};T(Yn.prototype,(kc={add:function(l){return pl(this,l),this},addKey:function(l){return vl(this,l,l),this},addKeys:function(l){var s=this;return l.forEach(function(o){return vl(s,o,o)}),this},hasKey:function(l){var s=eu(this).next(l).value;return s&&He(s.from,l)<=0&&He(s.to,l)>=0}},kc[Le]=function(){return eu(this)},kc));function vl(l,s,o){var d=He(s,o);if(!isNaN(d)){if(d>0)throw RangeError();if(Kc(l))return g(l,{from:s,to:o,d:1});var h=l.l,v=l.r;if(He(o,l.from)<0)return h?vl(h,s,o):l.l={from:s,to:o,d:1,l:null,r:null},J0(l);if(He(s,l.to)>0)return v?vl(v,s,o):l.r={from:s,to:o,d:1,l:null,r:null},J0(l);He(s,l.from)<0&&(l.from=s,l.l=null,l.d=v?v.d+1:1),He(o,l.to)>0&&(l.to=o,l.r=null,l.d=l.l?l.l.d+1:1);var b=!l.r;h&&!l.l&&pl(l,h),v&&b&&pl(l,v)}}function pl(l,s){function o(d,h){var v=h.from,b=h.to,w=h.l,z=h.r;vl(d,v,b),w&&o(d,w),z&&o(d,z)}Kc(s)||o(l,s)}function F0(l,s){var o=eu(s),d=o.next();if(d.done)return!1;for(var h=d.value,v=eu(l),b=v.next(h.from),w=b.value;!d.done&&!b.done;){if(He(w.from,h.to)<=0&&He(w.to,h.from)>=0)return!0;He(h.from,w.from)<0?h=(d=o.next(w.from)).value:w=(b=v.next(h.from)).value}return!1}function eu(l){var s=Kc(l)?null:{s:0,n:l};return{next:function(o){for(var d=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,d)for(;s.n.l&&He(o,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!d||He(o,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function J0(l){var s,o,d=(((s=l.r)===null||s===void 0?void 0:s.d)||0)-(((o=l.l)===null||o===void 0?void 0:o.d)||0),h=d>1?"r":d<-1?"l":"";if(h){var v=h==="r"?"l":"r",b=r({},l),w=l[h];l.from=w.from,l.to=w.to,l[h]=w[h],b[h]=w[v],l[v]=b,b.d=W0(b)}l.d=W0(l)}function W0(l){var s=l.r,o=l.l;return(s?o?Math.max(s.d,o.d):s.d:o?o.d:0)+1}function nu(l,s){return f(s).forEach(function(o){l[o]?pl(l[o],s[o]):l[o]=de(s[o])}),l}function Pc(l,s){return l.all||s.all||Object.keys(l).some(function(o){return s[o]&&F0(s[o],l[o])})}var gr={},Vc={},Gc=!1;function tu(l,s){nu(Vc,l),Gc||(Gc=!0,setTimeout(function(){Gc=!1;var o=Vc;Vc={},Ic(o,!1)},0))}function Ic(l,s){s===void 0&&(s=!1);var o=new Set;if(l.all)for(var d=0,h=Object.values(gr);d<h.length;d++){var v=h[d];em(v,l,o,s)}else for(var b in l){var w=/^idb\:\/\/(.*)\/(.*)\//.exec(b);if(w){var z=w[1],N=w[2],v=gr["idb://".concat(z,"/").concat(N)];v&&em(v,l,o,s)}}o.forEach(function(A){return A()})}function em(l,s,o,d){for(var h=[],v=0,b=Object.entries(l.queries.query);v<b.length;v++){for(var w=b[v],z=w[0],N=w[1],A=[],H=0,L=N;H<L.length;H++){var G=L[H];Pc(s,G.obsSet)?G.subscribers.forEach(function(q){return o.add(q)}):d&&A.push(G)}d&&h.push([z,A])}if(d)for(var R=0,U=h;R<U.length;R++){var Y=U[R],z=Y[0],A=Y[1];l.queries.query[z]=A}}function pb(l){var s=l._state,o=l._deps.indexedDB;if(s.isBeingOpened||l.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?pn(s.dbOpenError):l});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var d=s.openCanceller,h=Math.round(l.verno*10),v=!1;function b(){if(s.openCanceller!==d)throw new B.DatabaseClosed("db.open() was cancelled")}var w=s.dbReadyResolve,z=null,N=!1,A=function(){return new ue(function(L,G){if(b(),!o)throw new B.MissingAPI;var R=l.name,U=s.autoSchema||!h?o.open(R):o.open(R,h);if(!U)throw new B.MissingAPI;U.onerror=At(G),U.onblocked=sn(l._fireOnBlocked),U.onupgradeneeded=sn(function(Y){if(z=U.transaction,s.autoSchema&&!l._options.allowEmptyDB){U.onerror=fl,z.abort(),U.result.close();var q=o.deleteDatabase(R);q.onsuccess=q.onerror=sn(function(){G(new B.NoSuchDatabase("Database ".concat(R," doesnt exist")))})}else{z.onerror=At(G);var Q=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;N=Q<1,l.idbdb=U.result,v&&ab(l,z),tb(l,Q/10,z,G)}},G),U.onsuccess=sn(function(){z=null;var Y=l.idbdb=U.result,q=D(Y.objectStoreNames);if(q.length>0)try{var Q=Y.transaction(Z2(q),"readonly");if(s.autoSchema)sb(l,Y,Q);else if(Ws(l,l._dbSchema,Q),!ub(l,Q)&&!v)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),h=Y.version+1,v=!0,L(A());Zs(l,Q)}catch{}ml.add(l),Y.onversionchange=sn(function(I){s.vcFired=!0,l.on("versionchange").fire(I)}),Y.onclose=sn(function(){l.close({disableAutoOpen:!1})}),N&&hb(l._deps,R),L()},G)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),A();break;case"VersionError":if(h>0)return h=0,A();break}return ue.reject(L)})},H=typeof navigator<"u"&&!!o&&o===u.indexedDB;return ue.race([d,(H?vb():ue.resolve()).then(A)]).then(function(){return b(),s.onReadyBeingFired=[],ue.resolve(Yc(function(){return l.on.ready.fire(l.vip)})).then(function L(){if(s.onReadyBeingFired.length>0){var G=s.onReadyBeingFired.reduce(vc,Oe);return s.onReadyBeingFired=[],ue.resolve(Yc(function(){return G(l.vip)})).then(L)}})}).finally(function(){s.openCanceller===d&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(L){s.dbOpenError=L;try{z&&z.abort()}catch{}return d===s.openCanceller&&l._close(),pn(L)}).finally(function(){s.openComplete=!0,w()}).then(function(){if(N){var L={};l.tables.forEach(function(G){G.schema.indexes.forEach(function(R){R.name&&(L["idb://".concat(l.name,"/").concat(G.name,"/").concat(R.name)]=new Yn(-1/0,[[[]]]))}),L["idb://".concat(l.name,"/").concat(G.name,"/")]=L["idb://".concat(l.name,"/").concat(G.name,"/:dels")]=new Yn(-1/0,[[[]]])}),Oa(Qs).fire(L),Ic(L,!0)}return l})}function $c(l){var s=function(b){return l.next(b)},o=function(b){return l.throw(b)},d=v(s),h=v(o);function v(b){return function(w){var z=b(w),N=z.value;return z.done?N:!N||typeof N.then!="function"?m(N)?Promise.all(N).then(d,h):d(N):N.then(d,h)}}return v(s)()}function yb(l,s,o){var d=arguments.length;if(d<2)throw new B.InvalidArgument("Too few arguments");for(var h=new Array(d-1);--d;)h[d-1]=arguments[d];o=h.pop();var v=$(h);return[l,v,o]}function nm(l,s,o,d,h){return ue.resolve().then(function(){var v=ye.transless||ye,b=l._createTransaction(s,o,l._dbSchema,d);b.explicit=!0;var w={trans:b,transless:v};if(d)b.idbtrans=d.idbtrans;else try{b.create(),b.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(H){return H.name===Gn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return nm(l,s,o,null,h)})):pn(H)}var z=Ln(h);z&&ei();var N,A=ue.follow(function(){if(N=h.call(b,b),N)if(z){var H=Ca.bind(null,null);N.then(H,H)}else typeof N.next=="function"&&typeof N.throw=="function"&&(N=$c(N))},w);return(N&&typeof N.then=="function"?ue.resolve(N).then(function(H){return b.active?H:pn(new B.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):A.then(function(){return N})).then(function(H){return d&&b._resolve(),b._completion.then(function(){return H})}).catch(function(H){return b._reject(H),pn(H)})})}function au(l,s,o){for(var d=m(l)?l.slice():[l],h=0;h<o;++h)d.push(s);return d}function gb(l){return r(r({},l),{table:function(s){var o=l.table(s),d=o.schema,h=Object.create(null),v=[];function b(U,Y,q){var Q=hl(U),I=h[Q]=h[Q]||[],k=U==null?0:typeof U=="string"?1:U.length,V=Y>0,le=r(r({},q),{name:V?"".concat(Q,"(virtual-from:").concat(q.name,")"):q.name,lowLevelIndex:q,isVirtual:V,keyTail:Y,keyLength:k,extractKey:Mc(U),unique:!V&&q.unique});if(I.push(le),le.isPrimaryKey||v.push(le),k>1){var re=k===2?U[0]:U.slice(0,k-1);b(re,Y+1,q)}return I.sort(function(ie,ve){return ie.keyTail-ve.keyTail}),le}var w=b(d.primaryKey.keyPath,0,d.primaryKey);h[":id"]=[w];for(var z=0,N=d.indexes;z<N.length;z++){var A=N[z];b(A.keyPath,0,A)}function H(U){var Y=h[hl(U)];return Y&&Y[0]}function L(U,Y){return{type:U.type===1?2:U.type,lower:au(U.lower,U.lowerOpen?l.MAX_KEY:l.MIN_KEY,Y),lowerOpen:!0,upper:au(U.upper,U.upperOpen?l.MIN_KEY:l.MAX_KEY,Y),upperOpen:!0}}function G(U){var Y=U.query.index;return Y.isVirtual?r(r({},U),{query:{index:Y.lowLevelIndex,range:L(U.query.range,Y.keyTail)}}):U}var R=r(r({},o),{schema:r(r({},d),{primaryKey:w,indexes:v,getIndexByKeyPath:H}),count:function(U){return o.count(G(U))},query:function(U){return o.query(G(U))},openCursor:function(U){var Y=U.query.index,q=Y.keyTail,Q=Y.isVirtual,I=Y.keyLength;if(!Q)return o.openCursor(U);function k(V){function le(ie){ie!=null?V.continue(au(ie,U.reverse?l.MAX_KEY:l.MIN_KEY,q)):U.unique?V.continue(V.key.slice(0,I).concat(U.reverse?l.MIN_KEY:l.MAX_KEY,q)):V.continue()}var re=Object.create(V,{continue:{value:le},continuePrimaryKey:{value:function(ie,ve){V.continuePrimaryKey(au(ie,l.MAX_KEY,q),ve)}},primaryKey:{get:function(){return V.primaryKey}},key:{get:function(){var ie=V.key;return I===1?ie[0]:ie.slice(0,I)}},value:{get:function(){return V.value}}});return re}return o.openCursor(G(U)).then(function(V){return V&&k(V)})}});return R}})}var bb={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:gb};function Qc(l,s,o,d){return o=o||{},d=d||"",f(l).forEach(function(h){if(!p(s,h))o[d+h]=void 0;else{var v=l[h],b=s[h];if(typeof v=="object"&&typeof b=="object"&&v&&b){var w=se(v),z=se(b);w!==z?o[d+h]=s[h]:w==="Object"?Qc(v,b,o,d+h+"."):v!==b&&(o[d+h]=s[h])}else v!==b&&(o[d+h]=s[h])}}),f(s).forEach(function(h){p(l,h)||(o[d+h]=s[h])}),o}function Zc(l,s){return s.type==="delete"?s.keys:s.keys||s.values.map(l.extractKey)}var xb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return r(r({},l),{table:function(s){var o=l.table(s),d=o.schema.primaryKey,h=r(r({},o),{mutate:function(v){var b=ye.trans,w=b.table(s).hook,z=w.deleting,N=w.creating,A=w.updating;switch(v.type){case"add":if(N.fire===Oe)break;return b._promise("readwrite",function(){return H(v)},!0);case"put":if(N.fire===Oe&&A.fire===Oe)break;return b._promise("readwrite",function(){return H(v)},!0);case"delete":if(z.fire===Oe)break;return b._promise("readwrite",function(){return H(v)},!0);case"deleteRange":if(z.fire===Oe)break;return b._promise("readwrite",function(){return L(v)},!0)}return o.mutate(v);function H(R){var U=ye.trans,Y=R.keys||Zc(d,R);if(!Y)throw new Error("Keys missing");return R=R.type==="add"||R.type==="put"?r(r({},R),{keys:Y}):r({},R),R.type!=="delete"&&(R.values=i([],R.values)),R.keys&&(R.keys=i([],R.keys)),Sb(o,R,Y).then(function(q){var Q=Y.map(function(I,k){var V=q[k],le={onerror:null,onsuccess:null};if(R.type==="delete")z.fire.call(le,I,V,U);else if(R.type==="add"||V===void 0){var re=N.fire.call(le,I,R.values[k],U);I==null&&re!=null&&(I=re,R.keys[k]=I,d.outbound||oe(R.values[k],d.keyPath,I))}else{var ie=Qc(V,R.values[k]),ve=A.fire.call(le,ie,I,V,U);if(ve){var Be=R.values[k];Object.keys(ve).forEach(function(xe){p(Be,xe)?Be[xe]=ve[xe]:oe(Be,xe,ve[xe])})}}return le});return o.mutate(R).then(function(I){for(var k=I.failures,V=I.results,le=I.numFailures,re=I.lastResult,ie=0;ie<Y.length;++ie){var ve=V?V[ie]:Y[ie],Be=Q[ie];ve==null?Be.onerror&&Be.onerror(k[ie]):Be.onsuccess&&Be.onsuccess(R.type==="put"&&q[ie]?R.values[ie]:ve)}return{failures:k,results:V,numFailures:le,lastResult:re}}).catch(function(I){return Q.forEach(function(k){return k.onerror&&k.onerror(I)}),Promise.reject(I)})})}function L(R){return G(R.trans,R.range,1e4)}function G(R,U,Y){return o.query({trans:R,values:!1,query:{index:d,range:U},limit:Y}).then(function(q){var Q=q.result;return H({type:"delete",keys:Q,trans:R}).then(function(I){return I.numFailures>0?Promise.reject(I.failures[0]):Q.length<Y?{failures:[],numFailures:0,lastResult:void 0}:G(R,r(r({},U),{lower:Q[Q.length-1],lowerOpen:!0}),Y)})})}}});return h}})}};function Sb(l,s,o){return s.type==="add"?Promise.resolve([]):l.getMany({trans:s.trans,keys:o,cache:"immutable"})}function tm(l,s,o){try{if(!s||s.keys.length<l.length)return null;for(var d=[],h=0,v=0;h<s.keys.length&&v<l.length;++h)He(s.keys[h],l[v])===0&&(d.push(o?je(s.values[h]):s.values[h]),++v);return d.length===l.length?d:null}catch{return null}}var wb={stack:"dbcore",level:-1,create:function(l){return{table:function(s){var o=l.table(s);return r(r({},o),{getMany:function(d){if(!d.cache)return o.getMany(d);var h=tm(d.keys,d.trans._cache,d.cache==="clone");return h?ue.resolve(h):o.getMany(d).then(function(v){return d.trans._cache={keys:d.keys,values:d.cache==="clone"?je(v):v},v})},mutate:function(d){return d.type!=="add"&&(d.trans._cache=null),o.mutate(d)}})}}}};function am(l,s){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function rm(l,s){switch(l){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Eb={stack:"dbcore",level:0,name:"Observability",create:function(l){var s=l.schema.name,o=new Yn(l.MIN_KEY,l.MAX_KEY);return r(r({},l),{transaction:function(d,h,v){if(ye.subscr&&h!=="readonly")throw new B.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(ye.querier));return l.transaction(d,h,v)},table:function(d){var h=l.table(d),v=h.schema,b=v.primaryKey,w=v.indexes,z=b.extractKey,N=b.outbound,A=b.autoIncrement&&w.filter(function(R){return R.compound&&R.keyPath.includes(b.keyPath)}),H=r(r({},h),{mutate:function(R){var U,Y,q=R.trans,Q=R.mutatedParts||(R.mutatedParts={}),I=function(we){var Te="idb://".concat(s,"/").concat(d,"/").concat(we);return Q[Te]||(Q[Te]=new Yn)},k=I(""),V=I(":dels"),le=R.type,re=R.type==="deleteRange"?[R.range]:R.type==="delete"?[R.keys]:R.values.length<50?[Zc(b,R).filter(function(we){return we!=null}),R.values]:[],ie=re[0],ve=re[1],Be=R.trans._cache;if(m(ie)){k.addKeys(ie);var xe=le==="delete"||ie.length===ve.length?tm(ie,Be):null;xe||V.addKeys(ie),(xe||ve)&&Tb(I,v,xe,ve)}else if(ie){var pe={from:(U=ie.lower)!==null&&U!==void 0?U:l.MIN_KEY,to:(Y=ie.upper)!==null&&Y!==void 0?Y:l.MAX_KEY};V.add(pe),k.add(pe)}else k.add(o),V.add(o),v.indexes.forEach(function(we){return I(we.name).add(o)});return h.mutate(R).then(function(we){return ie&&(R.type==="add"||R.type==="put")&&(k.addKeys(we.results),A&&A.forEach(function(Te){for(var We=R.values.map(function(In){return Te.extractKey(In)}),Se=Te.keyPath.findIndex(function(In){return In===b.keyPath}),Sn=0,xt=we.results.length;Sn<xt;++Sn)We[Sn][Se]=we.results[Sn];I(Te.name).addKeys(We)})),q.mutatedParts=nu(q.mutatedParts||{},Q),we})}}),L=function(R){var U,Y,q=R.query,Q=q.index,I=q.range;return[Q,new Yn((U=I.lower)!==null&&U!==void 0?U:l.MIN_KEY,(Y=I.upper)!==null&&Y!==void 0?Y:l.MAX_KEY)]},G={get:function(R){return[b,new Yn(R.key)]},getMany:function(R){return[b,new Yn().addKeys(R.keys)]},count:L,query:L,openCursor:L};return f(G).forEach(function(R){H[R]=function(U){var Y=ye.subscr,q=!!Y,Q=am(ye,h)&&rm(R,U),I=Q?U.obsSet={}:Y;if(q){var k=function(xe){var pe="idb://".concat(s,"/").concat(d,"/").concat(xe);return I[pe]||(I[pe]=new Yn)},V=k(""),le=k(":dels"),re=G[R](U),ie=re[0],ve=re[1];if(R==="query"&&ie.isPrimaryKey&&!U.values?le.add(ve):k(ie.name||"").add(ve),!ie.isPrimaryKey)if(R==="count")le.add(o);else{var Be=R==="query"&&N&&U.values&&h.query(r(r({},U),{values:!1}));return h[R].apply(this,arguments).then(function(xe){if(R==="query"){if(N&&U.values)return Be.then(function(We){var Se=We.result;return V.addKeys(Se),xe});var pe=U.values?xe.result.map(z):xe.result;U.values?V.addKeys(pe):le.addKeys(pe)}else if(R==="openCursor"){var we=xe,Te=U.values;return we&&Object.create(we,{key:{get:function(){return le.addKey(we.primaryKey),we.key}},primaryKey:{get:function(){var We=we.primaryKey;return le.addKey(We),We}},value:{get:function(){return Te&&V.addKey(we.primaryKey),we.value}}})}return xe})}}return h[R].apply(this,arguments)}}),H}})}};function Tb(l,s,o,d){function h(v){var b=l(v.name||"");function w(N){return N!=null?v.extractKey(N):null}var z=function(N){return v.multiEntry&&m(N)?N.forEach(function(A){return b.addKey(A)}):b.addKey(N)};(o||d).forEach(function(N,A){var H=o&&w(o[A]),L=d&&w(d[A]);He(H,L)!==0&&(H!=null&&z(H),L!=null&&z(L))})}s.indexes.forEach(h)}function im(l,s,o){if(o.numFailures===0)return s;if(s.type==="deleteRange")return null;var d=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(o.numFailures===d)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(v,b){return!(b in o.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(v,b){return!(b in o.failures)})),h}function zb(l,s){return s.lower===void 0?!0:s.lowerOpen?He(l,s.lower)>0:He(l,s.lower)>=0}function Cb(l,s){return s.upper===void 0?!0:s.upperOpen?He(l,s.upper)<0:He(l,s.upper)<=0}function Xc(l,s){return zb(l,s)&&Cb(l,s)}function lm(l,s,o,d,h,v){if(!o||o.length===0)return l;var b=s.query.index,w=b.multiEntry,z=s.query.range,N=d.schema.primaryKey,A=N.extractKey,H=b.extractKey,L=(b.lowLevelIndex||b).extractKey,G=o.reduce(function(U,Y){var q=U,Q=[];if(Y.type==="add"||Y.type==="put")for(var I=new Yn,k=Y.values.length-1;k>=0;--k){var V=Y.values[k],le=A(V);if(!I.hasKey(le)){var re=H(V);(w&&m(re)?re.some(function(pe){return Xc(pe,z)}):Xc(re,z))&&(I.addKey(le),Q.push(V))}}switch(Y.type){case"add":{var ie=new Yn().addKeys(s.values?U.map(function(pe){return A(pe)}):U);q=U.concat(s.values?Q.filter(function(pe){var we=A(pe);return ie.hasKey(we)?!1:(ie.addKey(we),!0)}):Q.map(function(pe){return A(pe)}).filter(function(pe){return ie.hasKey(pe)?!1:(ie.addKey(pe),!0)}));break}case"put":{var ve=new Yn().addKeys(Y.values.map(function(pe){return A(pe)}));q=U.filter(function(pe){return!ve.hasKey(s.values?A(pe):pe)}).concat(s.values?Q:Q.map(function(pe){return A(pe)}));break}case"delete":var Be=new Yn().addKeys(Y.keys);q=U.filter(function(pe){return!Be.hasKey(s.values?A(pe):pe)});break;case"deleteRange":var xe=Y.range;q=U.filter(function(pe){return!Xc(A(pe),xe)});break}return q},l);if(G===l)return l;var R=function(U,Y){return He(L(U),L(Y))||He(A(U),A(Y))};return G.sort(s.direction==="prev"||s.direction==="prevunique"?function(U,Y){return R(Y,U)}:R),s.limit&&s.limit<1/0&&(G.length>s.limit?G.length=s.limit:l.length===s.limit&&G.length<s.limit&&(h.dirty=!0)),v?Object.freeze(G):G}function sm(l,s){return He(l.lower,s.lower)===0&&He(l.upper,s.upper)===0&&!!l.lowerOpen==!!s.lowerOpen&&!!l.upperOpen==!!s.upperOpen}function _b(l,s,o,d){if(l===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=He(l,s);if(h===0){if(o&&d)return 0;if(o)return 1;if(d)return-1}return h}function Nb(l,s,o,d){if(l===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=He(l,s);if(h===0){if(o&&d)return 0;if(o)return-1;if(d)return 1}return h}function Ob(l,s){return _b(l.lower,s.lower,l.lowerOpen,s.lowerOpen)<=0&&Nb(l.upper,s.upper,l.upperOpen,s.upperOpen)>=0}function jb(l,s,o,d){var h,v=gr["idb://".concat(l,"/").concat(s)];if(!v)return[];var b=v.queries[o];if(!b)return[null,!1,v,null];var w=d.query?d.query.index.name:null,z=b[w||""];if(!z)return[null,!1,v,null];switch(o){case"query":var N=(h=d.direction)!==null&&h!==void 0?h:"next",A=z.find(function(G){var R;return G.req.limit===d.limit&&G.req.values===d.values&&((R=G.req.direction)!==null&&R!==void 0?R:"next")===N&&sm(G.req.query.range,d.query.range)});if(A)return[A,!0,v,z];var H=z.find(function(G){var R,U="limit"in G.req?G.req.limit:1/0;return U>=d.limit&&((R=G.req.direction)!==null&&R!==void 0?R:"next")===N&&(d.values?G.req.values:!0)&&Ob(G.req.query.range,d.query.range)});return[H,!1,v,z];case"count":var L=z.find(function(G){return sm(G.req.query.range,d.query.range)});return[L,!!L,v,z]}}function Db(l,s,o,d){l.subscribers.add(o),d.addEventListener("abort",function(){l.subscribers.delete(o),l.subscribers.size===0&&Ab(l,s)})}function Ab(l,s){setTimeout(function(){l.subscribers.size===0&&Ze(s,l)},3e3)}var Rb={stack:"dbcore",level:0,name:"Cache",create:function(l){var s=l.schema.name,o=r(r({},l),{transaction:function(d,h,v){var b=l.transaction(d,h,v);if(h==="readwrite"){var w=new AbortController,z=w.signal,N=function(A){return function(){if(w.abort(),h==="readwrite"){for(var H=new Set,L=0,G=d;L<G.length;L++){var R=G[L],U=gr["idb://".concat(s,"/").concat(R)];if(U){var Y=l.table(R),q=U.optimisticOps.filter(function(Te){return Te.trans===b});if(b._explicit&&A&&b.mutatedParts)for(var Q=0,I=Object.values(U.queries.query);Q<I.length;Q++)for(var k=I[Q],V=0,le=k.slice();V<le.length;V++){var re=le[V];Pc(re.obsSet,b.mutatedParts)&&(Ze(k,re),re.subscribers.forEach(function(Te){return H.add(Te)}))}else if(q.length>0){U.optimisticOps=U.optimisticOps.filter(function(Te){return Te.trans!==b});for(var ie=0,ve=Object.values(U.queries.query);ie<ve.length;ie++)for(var k=ve[ie],Be=0,xe=k.slice();Be<xe.length;Be++){var re=xe[Be];if(re.res!=null&&b.mutatedParts)if(A&&!re.dirty){var pe=Object.isFrozen(re.res),we=lm(re.res,re.req,q,Y,re,pe);re.dirty?(Ze(k,re),re.subscribers.forEach(function(Se){return H.add(Se)})):we!==re.res&&(re.res=we,re.promise=ue.resolve({result:we}))}else re.dirty&&Ze(k,re),re.subscribers.forEach(function(Se){return H.add(Se)})}}}}H.forEach(function(Te){return Te()})}}};b.addEventListener("abort",N(!1),{signal:z}),b.addEventListener("error",N(!1),{signal:z}),b.addEventListener("complete",N(!0),{signal:z})}return b},table:function(d){var h=l.table(d),v=h.schema.primaryKey,b=r(r({},h),{mutate:function(w){var z=ye.trans;if(v.outbound||z.db._options.cache==="disabled"||z.explicit||z.idbtrans.mode!=="readwrite")return h.mutate(w);var N=gr["idb://".concat(s,"/").concat(d)];if(!N)return h.mutate(w);var A=h.mutate(w);return(w.type==="add"||w.type==="put")&&(w.values.length>=50||Zc(v,w).some(function(H){return H==null}))?A.then(function(H){var L=r(r({},w),{values:w.values.map(function(R,U){var Y;if(H.failures[U])return R;var q=!((Y=v.keyPath)===null||Y===void 0)&&Y.includes(".")?je(R):r({},R);return oe(q,v.keyPath,H.results[U]),q})}),G=im(N,L,H);N.optimisticOps.push(G),queueMicrotask(function(){return w.mutatedParts&&tu(w.mutatedParts)})}):(N.optimisticOps.push(w),w.mutatedParts&&tu(w.mutatedParts),A.then(function(H){if(H.numFailures>0){Ze(N.optimisticOps,w);var L=im(N,w,H);L&&N.optimisticOps.push(L),w.mutatedParts&&tu(w.mutatedParts)}}),A.catch(function(){Ze(N.optimisticOps,w),w.mutatedParts&&tu(w.mutatedParts)})),A},query:function(w){var z;if(!am(ye,h)||!rm("query",w))return h.query(w);var N=((z=ye.trans)===null||z===void 0?void 0:z.db._options.cache)==="immutable",A=ye,H=A.requery,L=A.signal,G=jb(s,d,"query",w),R=G[0],U=G[1],Y=G[2],q=G[3];if(R&&U)R.obsSet=w.obsSet;else{var Q=h.query(w).then(function(I){var k=I.result;if(R&&(R.res=k),N){for(var V=0,le=k.length;V<le;++V)Object.freeze(k[V]);Object.freeze(k)}return I}).catch(function(I){return q&&R&&Ze(q,R),Promise.reject(I)});R={obsSet:w.obsSet,promise:Q,subscribers:new Set,type:"query",req:w,dirty:!1},q?q.push(R):(q=[R],Y||(Y=gr["idb://".concat(s,"/").concat(d)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[w.query.index.name||""]=q)}return Db(R,q,H,L),R.promise.then(function(I){var k=lm(I.result,w,Y==null?void 0:Y.optimisticOps,h,R,N);return{result:N?k:je(k)}})}});return b}});return o}};function ru(l,s){return new Proxy(l,{get:function(o,d,h){return d==="db"?s:Reflect.get(o,d,h)}})}var oa=function(){function l(s,o){var d=this;this._middlewares={},this.verno=0;var h=l.dependencies;this._options=o=r({addons:l.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:B0},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var v=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var b={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Oe,dbReadyPromise:null,cancelOpen:Oe,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};b.dbReadyPromise=new ue(function(z){b.dbReadyResolve=z}),b.openCanceller=new ue(function(z,N){b.cancelOpen=N}),this._state=b,this.name=s,this.on=ol(this,"populate","blocked","versionchange","close",{ready:[vc,Oe]}),this.once=function(z,N){var A=function(){for(var H=[],L=0;L<arguments.length;L++)H[L]=arguments[L];d.on(z).unsubscribe(A),N.apply(d,H)};return d.on(z,A)},this.on.ready.subscribe=J(this.on.ready.subscribe,function(z){return function(N,A){l.vip(function(){var H=d._state;if(H.openComplete)H.dbOpenError||ue.resolve().then(N),A&&z(N);else if(H.onReadyBeingFired)H.onReadyBeingFired.push(N),A&&z(N);else{z(N);var L=d;A||z(function G(){L.on.ready.unsubscribe(N),L.on.ready.unsubscribe(G)})}})}}),this.Collection=Y2(this),this.Table=H2(this),this.Transaction=Q2(this),this.Version=cb(this),this.WhereClause=I2(this),this.on("versionchange",function(z){z.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(d.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(d.name,"'. Closing db now to resume the delete request.")),d.close({disableAutoOpen:!1})}),this.on("blocked",function(z){!z.newVersion||z.newVersion<z.oldVersion?console.warn("Dexie.delete('".concat(d.name,"') was blocked")):console.warn("Upgrade '".concat(d.name,"' blocked by other connection holding version ").concat(z.oldVersion/10))}),this._maxKey=dl(o.IDBKeyRange),this._createTransaction=function(z,N,A,H){return new d.Transaction(z,N,A,d._options.chromeTransactionDurability,H)},this._fireOnBlocked=function(z){d.on("blocked").fire(z),ml.toArray().filter(function(N){return N.name===d.name&&N!==d&&!N._state.vcFired}).map(function(N){return N.on("versionchange").fire(z)})},this.use(wb),this.use(Rb),this.use(Eb),this.use(bb),this.use(xb);var w=new Proxy(this,{get:function(z,N,A){if(N==="_vip")return!0;if(N==="table")return function(L){return ru(d.table(L),w)};var H=Reflect.get(z,N,A);return H instanceof k0?ru(H,w):N==="tables"?H.map(function(L){return ru(L,w)}):N==="_createTransaction"?function(){var L=H.apply(this,arguments);return ru(L,w)}:H}});this.vip=w,v.forEach(function(z){return z(d)})}return l.prototype.version=function(s){if(isNaN(s)||s<.1)throw new B.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new B.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var o=this._versions,d=o.filter(function(h){return h._cfg.version===s})[0];return d||(d=new this.Version(s),o.push(d),o.sort(nb),d.stores({}),this._state.autoSchema=!1,d)},l.prototype._whenReady=function(s){var o=this;return this.idbdb&&(this._state.openComplete||ye.letThrough||this._vip)?s():new ue(function(d,h){if(o._state.openComplete)return h(new B.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){h(new B.DatabaseClosed);return}o.open().catch(Oe)}o._state.dbReadyPromise.then(d,h)}).then(s)},l.prototype.use=function(s){var o=s.stack,d=s.create,h=s.level,v=s.name;v&&this.unuse({stack:o,name:v});var b=this._middlewares[o]||(this._middlewares[o]=[]);return b.push({stack:o,create:d,level:h??10,name:v}),b.sort(function(w,z){return w.level-z.level}),this},l.prototype.unuse=function(s){var o=s.stack,d=s.name,h=s.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(v){return h?v.create!==h:d?v.name!==d:!1})),this},l.prototype.open=function(){var s=this;return vr(sa,function(){return pb(s)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(ml.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new ue(function(o){s.dbReadyResolve=o}),s.openCanceller=new ue(function(o,d){s.cancelOpen=d}))},l.prototype.close=function(s){var o=s===void 0?{disableAutoOpen:!0}:s,d=o.disableAutoOpen,h=this._state;d?(h.isBeingOpened&&h.cancelOpen(new B.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new B.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},l.prototype.delete=function(s){var o=this;s===void 0&&(s={disableAutoOpen:!0});var d=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new ue(function(v,b){var w=function(){o.close(s);var z=o._deps.indexedDB.deleteDatabase(o.name);z.onsuccess=sn(function(){mb(o._deps,o.name),v()}),z.onerror=At(b),z.onblocked=o._fireOnBlocked};if(d)throw new B.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(w):w()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var s=this;return f(this._allTables).map(function(o){return s._allTables[o]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var s=yb.apply(this,arguments);return this._transaction.apply(this,s)},l.prototype._transaction=function(s,o,d){var h=this,v=ye.trans;(!v||v.db!==this||s.indexOf("!")!==-1)&&(v=null);var b=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var w,z;try{if(z=o.map(function(A){var H=A instanceof h.Table?A.name:A;if(typeof H!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return H}),s=="r"||s===_c)w=_c;else if(s=="rw"||s==Nc)w=Nc;else throw new B.InvalidArgument("Invalid transaction mode: "+s);if(v){if(v.mode===_c&&w===Nc)if(b)v=null;else throw new B.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");v&&z.forEach(function(A){if(v&&v.storeNames.indexOf(A)===-1)if(b)v=null;else throw new B.SubTransaction("Table "+A+" not included in parent transaction.")}),b&&v&&!v.active&&(v=null)}}catch(A){return v?v._promise(null,function(H,L){L(A)}):pn(A)}var N=nm.bind(null,this,w,z,v,d);return v?v._promise(w,N,"lock"):ye.trans?vr(ye.transless,function(){return h._whenReady(N)}):this._whenReady(N)},l.prototype.table=function(s){if(!p(this._allTables,s))throw new B.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},l}(),Mb=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Bb=function(){function l(s){this._subscribe=s}return l.prototype.subscribe=function(s,o,d){return this._subscribe(!s||typeof s=="function"?{next:s,error:o,complete:d}:s)},l.prototype[Mb]=function(){return this},l}(),iu;try{iu={indexedDB:u.indexedDB||u.mozIndexedDB||u.webkitIndexedDB||u.msIndexedDB,IDBKeyRange:u.IDBKeyRange||u.webkitIDBKeyRange}}catch{iu={indexedDB:null,IDBKeyRange:null}}function um(l){var s=!1,o,d=new Bb(function(h){var v=Ln(l);function b(q){var Q=Jr();try{v&&ei();var I=za(l,q);return v&&(I=I.finally(Ca)),I}finally{Q&&Wr()}}var w=!1,z,N={},A={},H={get closed(){return w},unsubscribe:function(){w||(w=!0,z&&z.abort(),L&&Oa.storagemutated.unsubscribe(U))}};h.start&&h.start(H);var L=!1,G=function(){return Tc(Y)};function R(){return Pc(A,N)}var U=function(q){nu(N,q),R()&&G()},Y=function(){if(!(w||!iu.indexedDB)){N={};var q={};z&&z.abort(),z=new AbortController;var Q={subscr:q,signal:z.signal,requery:G,querier:l,trans:null},I=b(Q);L||(Oa.storagemutated.subscribe(U),L=!0),Promise.resolve(I).then(function(k){s=!0,o=k,!(w||Q.signal.aborted)&&(R()?G():(A=q,R()?G():(N={},Tc(function(){return!w&&h.next&&h.next(k)}))))},function(k){w||Q.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(k==null?void 0:k.name)||w||Tc(function(){w||h.error&&h.error(k)}))})}};return setTimeout(G,0),H});return d.hasValue=function(){return s},d.getValue=function(){return o},d}var br=oa;T(br,r(r({},mn),{delete:function(l){var s=new br(l,{addons:[]});return s.delete()},exists:function(l){return new br(l,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return db(br.dependencies).then(l)}catch{return pn(new B.MissingAPI)}},defineClass:function(){function l(s){g(this,s)}return l},ignoreTransaction:function(l){return ye.trans?vr(ye.transless||sa,l):l()},vip:Yc,async:function(l){return function(){try{var s=$c(l.apply(this,arguments));return!s||typeof s.then!="function"?ue.resolve(s):s}catch(o){return pn(o)}}},spawn:function(l,s,o){try{var d=$c(l.apply(o,s||[]));return!d||typeof d.then!="function"?ue.resolve(d):d}catch(h){return pn(h)}},currentTransaction:{get:function(){return ye.trans||null}},waitFor:function(l,s){var o=ue.resolve(typeof l=="function"?br.ignoreTransaction(l):l).timeout(s||6e4);return ye.trans?ye.trans.waitFor(o):o},Promise:ue,debug:{get:function(){return kt},set:function(l){T0(l)}},derive:Z,extend:g,props:T,override:J,Events:ol,on:Oa,liveQuery:um,extendObservabilitySet:nu,getByKeyPath:fe,setByKeyPath:oe,delByKeyPath:Ce,shallowClone:Qe,deepClone:je,getObjectDiff:Qc,cmp:He,asap:ee,minKey:Cc,addons:[],connections:{get:ml.toArray},errnames:Gn,dependencies:iu,cache:gr,semVer:R0,version:R0.split(".").map(function(l){return parseInt(l)}).reduce(function(l,s,o){return l+s/Math.pow(10,o*2)})})),br.maxKey=dl(br.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Oa(Qs,function(l){if(!ja){var s;s=new CustomEvent(Dc,{detail:l}),ja=!0,dispatchEvent(s),ja=!1}}),addEventListener(Dc,function(l){var s=l.detail;ja||Fc(s)}));function Fc(l){var s=ja;try{ja=!0,Oa.storagemutated.fire(l),Ic(l,!0)}finally{ja=s}}var ja=!1,Da,Jc=function(){};typeof BroadcastChannel<"u"&&(Jc=function(){Da=new BroadcastChannel(Dc),Da.onmessage=function(l){return l.data&&Fc(l.data)}},Jc(),typeof Da.unref=="function"&&Da.unref(),Oa(Qs,function(l){ja||Da.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!oa.disableBfCache&&l.persisted){kt&&console.debug("Dexie: handling persisted pagehide"),Da==null||Da.close();for(var s=0,o=ml.toArray();s<o.length;s++){var d=o[s];d.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!oa.disableBfCache&&l.persisted&&(kt&&console.debug("Dexie: handling persisted pageshow"),Jc(),Fc({all:new Yn(-1/0,[[]])}))}));function Ub(l){return new ul({add:l})}function Hb(l){return new ul({remove:l})}function Lb(l,s){return new ul({replacePrefix:[l,s]})}ue.rejectionMapper=Xe,T0(kt);var qb=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:B0,Dexie:oa,Entity:H0,PropModification:ul,RangeSet:Yn,add:Ub,cmp:He,default:oa,liveQuery:um,mergeRanges:pl,rangesOverlap:F0,remove:Hb,replacePrefix:Lb});return r(oa,qb,{default:oa}),oa})})(Wg);var KE=Wg.exports;const nh=Pb(KE),tp=Symbol.for("Dexie"),Bo=globalThis[tp]||(globalThis[tp]=nh);if(nh.semVer!==Bo.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${nh.semVer} and ${Bo.semVer}`);const{liveQuery:B5,mergeRanges:U5,rangesOverlap:H5,RangeSet:L5,cmp:q5,Entity:Y5,PropModification:k5,replacePrefix:K5,add:P5,remove:V5,DexieYProvider:G5}=Bo;class PE extends Bo{constructor(){super("bpc");ai(this,"plans");ai(this,"videos");ai(this,"scriptOverrides");ai(this,"settings");ai(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const Ke=new PE;function Hr(){return new Date().toISOString()}function e2(e,n=""){const t=Hr();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const n2="course-intro",t2=e=>`module:${e}`,Zl=e=>`handout:${e}`,Wu="brand-logo",eo=e=>`topic:${e}:doc`,no=e=>`topic:${e}:video`,to=e=>`guide:${e}`,th=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function b0(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function ct(e){return Ke.videos.get(e)}async function Xl(e,n){await Ke.videos.put({unitId:e,url:n})}async function _u(e,n){await Ke.videos.put({unitId:e,blob:n})}async function Bf(e){await Ke.videos.delete(e)}async function a2(e){var n;return(n=await Ke.scriptOverrides.get(e))==null?void 0:n.markdown}async function VE(e,n){await Ke.scriptOverrides.put({unitId:e,markdown:n})}async function ap(e){await Ke.scriptOverrides.delete(e)}async function Zi(e){var n;return(n=await Ke.settings.get(e))==null?void 0:n.value}async function Uo(e,n){await Ke.settings.put({key:e,value:n})}async function rp(e){await Ke.settings.delete(e)}async function qa(){return(await Ke.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function ao(e){return Ke.plans.get(e)}async function Uf(e,n,t,a={}){const r=i2(),i={...e2(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Hr()}:{}};return await Ke.plans.put(i),i}function r2(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function GE(e,n){const t=i2(),a={...e,id:t,createdAt:Hr(),updatedAt:Hr(),name:n.name,version:r2(e.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:e.versionFamilyId??e.id,savedAt:Hr(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await Ke.plans.put(a),a}async function x0(e,n){const t=await Ke.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Hr()};return await Ke.plans.put(a),a}async function IE(e){await Ke.plans.delete(e)}const ip="savedat-migration-v1",lp="savedat-strict-v2",$E="2026-12-23T10:06:29Z";async function QE(){if(await Zi(ip)===void 0){const a=await qa();for(const r of a)r.savedAt===void 0&&await Ke.plans.update(r.id,{savedAt:r.updatedAt});await Uo(ip,"done")}if(await Zi(lp)===void 0){const a=Date.parse($E),r=await qa();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await Ke.plans.update(i.id,{savedAt:void 0});await Uo(lp,"done")}const t=await qa();for(const a of t)a.savedAt===void 0&&await Ke.plans.delete(a.id)}function ZE(){const e={};for(const n of fc){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function i2(){return crypto.randomUUID()}const XE="zh";function y(e,n){return e[n]}function l2(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))l2(n);return Object.freeze(e)}const x=l2({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},entryHint:{zh:"同類別的元件會共用該類別的定價數字。",en:"Same-category components share that category’s pricing numbers."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},sharedNote:{zh:"此收入流共用",en:"Shared across this revenue stream"},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Al(){return Ke.users.toArray()}async function Rl(e){return Ke.users.get(e)}async function sp(e,n,t,a){await Ke.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}})}async function FE(){(await Ke.users.toArray()).some(n=>n.role==="admin")||await Ke.users.put({username:"Admin",password:"123456",role:"admin"})}async function JE(e,n){await Ke.users.update(e,{lang:n})}async function s2(e,n){const t=await Rl(e);return t!==void 0&&t.password===n}async function WE(e,n){await Ke.users.update(e,{password:n})}async function eT(e,n){await Ke.users.update(e,{company:n})}function nT({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=K.useState(""),[i,u]=K.useState(""),[f,m]=K.useState(!1),[g,S]=K.useState(!1);K.useEffect(()=>{let p=!1;return(async()=>(await FE(),p||await Al()))(),()=>{p=!0}},[]);const E=()=>{(async()=>await s2(a.trim(),i)?n(a.trim()):m(!0))()};return c.jsxs("div",{className:"shell","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[c.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:c.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&c.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),c.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:y(x.brand,e)}),c.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:y(x.home.designedBy,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.startup.name,e),c.jsx("input",{"data-su-user":!0,value:a,onChange:p=>{r(p.currentTarget.value),m(!1)},autoComplete:"username",style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.startup.password,e),c.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:p=>{u(p.currentTarget.value),m(!1)},autoComplete:"current-password",onKeyDown:p=>{p.key==="Enter"&&E()},style:{marginTop:2}})]}),f&&c.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:y(x.startup.wrong,e)}),c.jsx("button",{type:"button","data-su-enter":!0,onClick:E,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:y(x.startup.signIn,e)}),c.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>S(p=>!p),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:y(x.startup.forgot,e)}),g&&c.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:y(x.startup.forgotHint,e)})]})}),c.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:c.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:y(x.home.copyright,e)})})]})}const u2="bpc.lang";function tT(e=o2()){const n=(e==null?void 0:e.getItem(u2))??"";return n==="zh"||n==="en"?n:XE}function up(e,n=o2()){try{n==null||n.setItem(u2,e)}catch{}}function o2(){return typeof localStorage>"u"?void 0:localStorage}const dc=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援／服務決策",en:"Support & Service Decision"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],El=x.handouts.titles,vs=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:El[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:El[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:El[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:El[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:El[4]}],aT=`---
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
`,rT=`---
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
`,iT=`---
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
`,lT=`---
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
`,sT=`---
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
`,uT=`---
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
`,oT=`---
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
`,cT=`---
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
`,fT=`---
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
`,dT=`---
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
`,hT=`---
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
`,mT=`---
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
`,vT=`---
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
`,pT=`---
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
`,yT=`---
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
`,gT=`---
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
`,bT=`---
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
`,xT=`---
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
`,ST=`---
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
`,wT=`---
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
`,ET=`---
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
`,TT=`---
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
`,zT=`---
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
`,CT=`---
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
`,_T=`---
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
`,NT=`---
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
`,OT=`---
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
`,jT=`---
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
`;function DT(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function ro(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const ah=/^([^:]+):\s*(.*)$/;function c2(e,n,t){return e[n].text.startsWith("- ")?RT(e,n,t):AT(e,n,t)}function AT(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=ah.exec(e[r].text);if(!i)break;const u=i[1].trim();if(i[2]!==""){a[u]=ro(i[2]),r+=1;continue}const f=e[r+1];if(f&&f.indent>t){const[m,g]=c2(e,r+1,f.indent);a[u]=m,r=g}else a[u]="",r+=1}return[a,r]}function RT(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),u=ah.exec(i);if(!u){a.push(ro(i)),r+=1;continue}const f={[u[1].trim()]:ro(u[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const g=ah.exec(e[r].text);if(!g)break;f[g[1].trim()]=ro(g[2]),r+=1}a.push(f)}return[a,r]}function MT(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=c2(DT(n[1]),0,0),a=f=>typeof f=="string"?f:"",r=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},i=f=>{const m=a(f),g=Number(m);return m!==""&&Number.isFinite(g)?g:0},u=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:u(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const BT=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":aT,"../../content/s1-product/s1.02-bundling.mdx":rT,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":iT,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":lT,"../../content/s1-product/s1.05-net-realization.mdx":sT,"../../content/s1-product/s1.06-renewal-math.mdx":uT,"../../content/s1-product/s1.07-renewal-leverage.mdx":oT,"../../content/s1-product/s1.08-rd-investment.mdx":cT,"../../content/s1-product/s1.09-team-and-span.mdx":fT,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":dT,"../../content/s1-product/s1.11-opportunity-analysis.mdx":hT,"../../content/s1-product/s1.12-pricing-model.mdx":mT,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":vT,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":pT,"../../content/s2-gtm/s2.03-sales-ramp.mdx":yT,"../../content/s2-gtm/s2.04-channel-discount.mdx":gT,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":bT,"../../content/s2-gtm/s2.06-marketing-floor.mdx":xT,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":ST,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":wT,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":ET,"../../content/s3-mgmt/s3.02-span-of-control.mdx":TT,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":zT,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":CT,"../../content/s3-mgmt/s3.05-depreciation.mdx":_T,"../../content/s3-mgmt/s3.06-discount-rate.mdx":NT,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":OT,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":jT}),js=Object.values(BT).map(MT).sort((e,n)=>e.session-n.session||e.order-n.order);function rh(e){return js.filter(n=>n.session===e)}const UT=new Map(js.map(e=>[e.id,e.session]));function HT(e,n){const t=e[n];return t==="read"||t==="done"}const Ho={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},LT={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function Lo(e,n){const t=LT[e];return t?y(t,n):e}const qT=(()=>{const e=new Map;for(const n of js)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function YT(e){return qT.get(e)??[]}function kT(e){const n=UT.get(e);if(n!==1&&n!==2&&n!==3)return;const a=rh(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function KT(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(m=>HT(n.progress,m));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function op(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function cp(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function S0(e,n){const t=e.map(m=>{const g=m.items.map(E=>({item:E,progress:KT(E,n),target:E.lessons.length>0?kT(E.lessons[0]):void 0})),S=g.filter(cp);return{section:m,rows:g,done:S.filter(E=>E.progress.status==="done").length,total:S.length}}),a=t.flatMap(m=>m.rows).filter(cp),r=a.filter(m=>m.progress.status==="done").length,i=a.length,u=i===0?0:Math.round(r/i*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:u,next:f}}const f2={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},PT=["kpi","projection","investment","customers","funding"],li={...f2,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},Tl={...f2,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},Nu={display:"flex",flexDirection:"column",gap:6,marginTop:6},VT={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function GT({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:u,plansList:f,planOpened:m=!1,onSwitchPlan:g,onDeletePlan:S,onNewPlan:E,onLogout:p,mediaHasVideo:T,mediaHasHandout:j,onPlayVideo:M,onOpenHandout:Z,onOpenAdmin:C,isAdmin:_=!1,logoUrl:O,onOpenReport:D,companyName:J,userName:W,disclaimer:ee}){const ne=S0(dc,{progress:e,values:n}),fe=y(x.brand,a),[oe,Ce]=K.useState({}),[Qe,Me]=K.useState(!1),[$,ge]=K.useState(""),[X,de]=K.useState(""),[me,je]=K.useState(""),[F,ce]=K.useState("0.0"),[se,Le]=K.useState(null),[on,Ze]=K.useState(""),[Vn,rn]=K.useState(!1),Ln=te=>oe[te]===!0,Dt=te=>{Ce(ln=>({...ln,[te]:!(ln[te]??!1)}))};return c.jsxs("div",{className:"shell menu-shell",children:[c.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[W!==void 0&&W!==""&&c.jsxs("span",{"data-welcome-back":!0,style:{fontSize:16,fontWeight:600,color:"#111827"},children:[y(x.home.welcomeBack,a),W]}),O!==void 0&&c.jsx("img",{"data-brand-logo":!0,src:O,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),c.jsx("span",{className:"header-spacer"}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[y(x.language,a),c.jsxs("select",{id:"menu-lang",value:a,onChange:te=>r==null?void 0:r(te.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]}),c.jsx("button",{type:"button","data-logout":!0,onClick:p,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:y(x.home.logout,a)})]}),c.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":fe,children:[ne.sections.map(te=>{const ln=`course:${te.section.id}`,Jn=Ln(ln);return c.jsxs("div",{"data-nav-id":ln,"data-nav-expanded":Jn?"true":"false",children:[c.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Dt(ln),style:li,children:[c.jsx("span",{style:{fontWeight:700},children:y(te.section.title,a)}),c.jsx("span",{"data-section-status":!0,style:{...VT,background:Ho[op(te.rows)]??"#cbd5e1",color:"#ffffff"},children:Lo(op(te.rows),a)}),c.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",te.done," / ",te.total,"）"]})]}),Jn&&c.jsx("div",{"data-nav-children":!0,style:Nu,children:te.rows.map(fn=>c.jsx(IT,{row:fn,lang:a,onOpenItem:t},fn.item.id))})]},ln)}),c.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:li,children:y(x.tools.simulation,a)}),c.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":Ln("reporting")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Dt("reporting"),style:li,children:c.jsx("span",{style:{fontWeight:700},children:y(x.tools.reporting,a)})}),Ln("reporting")&&c.jsx("div",{"data-nav-children":!0,style:Nu,children:PT.map(te=>c.jsx("button",{type:"button","data-nav-id":`report:${te}`,onClick:()=>D==null?void 0:D(te),style:Tl,children:y(x.reports[te],a)},te))})]}),c.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":Ln("videos")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Dt("videos"),style:li,children:c.jsx("span",{style:{fontWeight:700},children:y(x.downloads.videoHeading,a)})}),Ln("videos")&&c.jsxs("div",{"data-nav-children":!0,style:Nu,children:[c.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":T!=null&&T.intro?void 0:"true",disabled:!(T!=null&&T.intro),onClick:()=>M==null?void 0:M("course-intro"),style:{...Tl,opacity:T!=null&&T.intro?1:.55},children:y(x.teaching.videoTemplate,a)}),vs.map((te,ln)=>{var fn;const Jn=((fn=T==null?void 0:T.modules)==null?void 0:fn[te.id])??!1;return c.jsx("button",{type:"button","data-nav-id":`video:module:${te.id}`,"data-video-module-slot":te.id,"data-nav-dim":Jn?void 0:"true",disabled:!Jn,onClick:()=>M==null?void 0:M(`module:${te.id}`),style:{...Tl,opacity:Jn?1:.55},children:y(x.downloads.videoSlot,a).replace("{n}",String(ln+1))},te.id)})]})]}),c.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":Ln("scripts")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Dt("scripts"),style:li,children:c.jsx("span",{style:{fontWeight:700},children:y(x.downloads.scriptHeading,a)})}),Ln("scripts")&&c.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:Nu,children:vs.map((te,ln)=>j!=null&&j[te.id]?c.jsxs("button",{type:"button","data-handout-override":te.id,onClick:()=>Z==null?void 0:Z(te.id),style:{...Tl},children:[ln+1,". ",y(te.title,a)]},te.id):c.jsxs("a",{"data-handout-id":te.id,href:`./handouts/${te.file}`,download:!0,style:{...Tl,textDecoration:"none"},children:[ln+1,". ",y(te.title,a)]},te.id))})]}),_&&c.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>C==null?void 0:C(),style:li,children:y(x.admin.entry,a)})]}),c.jsxs("main",{className:"shell-main menu-main",children:[c.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:c.jsx("h1",{style:{margin:0},children:fe})}),c.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:y(x.home.designedBy,a)}),J!==void 0&&J!==""&&c.jsx("p",{"data-company-name":!0,style:{margin:"2px 0 0",fontSize:13,fontWeight:600},children:J}),m&&u!==void 0&&c.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[c.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:u.name!==""?u.name:y(x.reporting.notFilled,a)}),c.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[y(x.version.label,a)," ",u.version??"—"]}),c.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[y(x.home.totalProgress,a)," ",ne.overallPct,"%"]})]}),f!==void 0&&c.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":y(x.version.plansHeading,a),children:[c.jsx("h2",{style:{fontSize:16},children:y(x.version.plansHeading,a)}),c.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[c.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[c.jsx("span",{children:y(x.version.nameCol,a)}),c.jsx("span",{children:y(x.version.usage,a)}),c.jsx("span",{children:y(x.version.completedBy,a)}),c.jsx("span",{children:y(x.version.label,a)}),c.jsx("span",{children:y(x.version.lastUsed,a)}),c.jsx("span",{})]}),f.map(te=>c.jsxs("div",{"data-plan-row":!0,"data-plan-current":te.id===(u==null?void 0:u.id)?"true":void 0,"data-plan-highlight":m&&te.id===(u==null?void 0:u.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:m&&te.id===(u==null?void 0:u.id)?"#ecfdf5":"#ffffff",boxShadow:m&&te.id===(u==null?void 0:u.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[c.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:m&&te.id===(u==null?void 0:u.id)?700:void 0},children:[te.name!==""?te.name:y(x.reporting.notFilled,a),te.id===(u==null?void 0:u.id)&&c.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:y(x.version.current,a)})]}),c.jsx("span",{"data-plan-usage":!0,children:te.versionNote!==void 0&&te.versionNote!==""?te.versionNote:y(x.reporting.notFilled,a)}),c.jsx("span",{"data-plan-completedby":!0,children:te.preparedByName!==void 0&&te.preparedByName!==""?te.preparedByName:y(x.reporting.notFilled,a)}),c.jsx("span",{"data-plan-cell-version":!0,children:te.version??"—"}),c.jsx("span",{"data-plan-lastused":!0,children:te.updatedAt!==void 0?te.updatedAt.slice(0,10):"—"}),c.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[c.jsx("button",{type:"button","data-plan-open":te.id,"aria-label":y(x.version.open,a),title:y(x.version.open,a),onClick:()=>g==null?void 0:g(te.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:c.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:c.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),c.jsx("button",{type:"button","data-plan-delete":te.id,"aria-label":y(x.version.delete,a),title:y(x.version.delete,a),onClick:()=>{Le(te),Ze(""),rn(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:c.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[c.jsx("path",{d:"M3 6h18"}),c.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),c.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),c.jsx("path",{d:"M10 11v6"}),c.jsx("path",{d:"M14 11v6"})]})})]})]},te.id))]}),se!==null&&c.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":y(x.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[y(x.version.deleteHeading,a),se.name!==""?se.name:y(x.reporting.notFilled,a)]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.startup.password,a),c.jsx("input",{type:"password","data-delete-password":!0,value:on,onChange:te=>Ze(te.currentTarget.value),style:{marginTop:2}})]}),Vn&&c.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:y(x.version.deleteWrong,a)}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-delete-confirm":!0,disabled:on==="",onClick:()=>{(async()=>await(S==null?void 0:S(se.id,on))?(Le(null),Ze(""),rn(!1)):rn(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:y(x.version.delete,a)}),c.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Le(null),Ze(""),rn(!1)},style:{fontSize:12,padding:"4px 10px"},children:y(x.version.cancel,a)})]})]}),c.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{Me(!0),ge(""),de(""),je(""),ce("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:y(x.version.newPlan,a)}),Qe&&c.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":y(x.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.version.planName,a),c.jsx("input",{"data-newplan-name":!0,value:$,onChange:te=>ge(te.currentTarget.value),placeholder:y(x.version.planName,a),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.version.usage,a),c.jsx("input",{"data-newplan-usage":!0,value:X,onChange:te=>de(te.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.version.completedBy,a),c.jsx("input",{"data-newplan-completedby":!0,value:me,onChange:te=>je(te.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.version.label,a),c.jsx("input",{"data-newplan-version":!0,value:F,onChange:te=>ce(te.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:$.trim()==="",onClick:()=>{E==null||E({name:$.trim(),usage:X.trim(),completedBy:me.trim(),version:F.trim()!==""?F.trim():"0.0"}),Me(!1),ge(""),de(""),je(""),ce("0.0")},style:{fontSize:12,padding:"4px 10px"},children:y(x.version.create,a)}),c.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{Me(!1),ge(""),de(""),je(""),ce("0.0")},style:{fontSize:12,padding:"4px 10px"},children:y(x.version.cancel,a)})]})]})]}),c.jsxs("p",{style:{marginTop:16},children:[y(x.home.totalProgress,a)," ",c.jsxs("strong",{children:[ne.overallPct,"%"]}),y(x.home.doneOf,a).replace("{done}",String(ne.overallDone)).replace("{total}",String(ne.overallTotal))]}),c.jsx("div",{role:"progressbar","aria-label":y(x.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ne.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:c.jsx("div",{style:{width:`${ne.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),c.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[c.jsx("h2",{style:{fontSize:16},children:y(x.disclaimer.heading,a)}),c.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:ee??th})]})]}),c.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[c.jsx("span",{children:y(x.home.footer,a)}),c.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:y(x.home.copyright,a)})]})]})}function IT({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,u=r.planned||a.reserved===!0||i===void 0,f=r.planned?y(x.menu.planned,n):a.reserved===!0?y(x.menu.reserved,n):r.total>0?y(x.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return c.jsxs("button",{type:"button","data-item-row":!0,disabled:u,"aria-label":`${y(a.title,n)}：${Lo(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:u?.55:1},children:[c.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:Ho[r.status]??"#cbd5e1",flex:"none"}}),c.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:y(a.title,n)}),f!==""&&c.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:f})]})}const d2={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"}},$T={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."}},ih={"rs-create":"handouts/handout-1-opportunity-analysis.pdf"},Hf=["rs-create","rs-name","rs-value-prop","rs-component","tech-capex","tech-dev","support-service"],QT={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"]};function ZT(){return js.map(e=>({unitId:e.id,title:e.title}))}const fp=ZT(),dp=vs.map(e=>e.id);function XT({lang:e,onBack:n,onChanged:t,onLogout:a}){const[r,i]=K.useState(!1),[u,f]=K.useState(!1),[m,g]=K.useState({}),[S,E]=K.useState(null),[p,T]=K.useState({}),[j,M]=K.useState([]),[Z,C]=K.useState(""),[_,O]=K.useState(""),[D,J]=K.useState(""),[W,ee]=K.useState("user"),[ne,fe]=K.useState(()=>Object.fromEntries(Hf.map(B=>[B,ih[B]!==void 0?"default":"none"]))),[oe,Ce]=K.useState({}),[Qe,Me]=K.useState({});K.useEffect(()=>{let B=!1;return(async()=>{f(await ct(Wu)!==void 0),i(!0);const be={};for(const vn of fp){const la=await a2(vn.unitId);la!==void 0&&(be[vn.unitId]=la)}B||g(be);const Xe={};for(const vn of dp)Xe[vn]=await ct(Zl(vn))!==void 0;B||T(Xe);const mn={},Oe={},bt={};for(const vn of Hf){const la=await ct(eo(vn));mn[vn]=(la==null?void 0:la.url)===""?"cleared":la!==void 0?"uploaded":ih[vn]!==void 0?"default":"none",Oe[vn]=await ct(no(vn))!==void 0;const As=await Zi(to(vn));if(As!==void 0)try{const Rs=JSON.parse(As);bt[vn]={zh:Rs.zh??"",en:Rs.en??""}}catch{}}B||(fe(mn),Ce(Oe),Me(bt));const mc=await Zi("disclaimer");B||E(mc??th),B||M(await Al())})(),()=>{B=!0}},[]);const $=()=>{t==null||t()},ge=(B,be)=>{be!==""&&(async()=>(await Xl(B,be),$()))()},X=(B,be)=>{(async()=>(await _u(B,be),$()))()},de=(B,be)=>{(async()=>(be===""?await ap(B):await VE(B,be),g(Xe=>({...Xe,[B]:be})),$()))()},me=B=>{(async()=>(await ap(B),g(be=>{const Xe={...be};return delete Xe[B],Xe}),$()))()},je=()=>{S===null||S===""||(async()=>(await Uo("disclaimer",S),$()))()},F=()=>{(async()=>(await rp("disclaimer"),E(th),$()))()},ce=(B,be)=>{(async()=>(await _u(Zl(B),be),T(Xe=>({...Xe,[B]:!0})),$()))()},se=B=>{(async()=>(await Bf(Zl(B)),T(be=>({...be,[B]:!1})),$()))()},Le=(B,be)=>{(async()=>(await _u(eo(B),be),fe(Xe=>({...Xe,[B]:"uploaded"})),$()))()},on=B=>{(async()=>(await Xl(eo(B),""),fe(be=>({...be,[B]:"cleared"})),$()))()},Ze=(B,be)=>{(async()=>(await Xl(no(B),be),Ce(Xe=>({...Xe,[B]:!0})),$()))()},Vn=B=>{(async()=>(await Bf(no(B)),Ce(be=>({...be,[B]:!1})),$()))()},rn=B=>{const be=Qe[B]??{zh:"",en:""};(async()=>(await Uo(to(B),JSON.stringify({zh:be.zh,en:be.en})),$()))()},Ln=B=>{(async()=>(await rp(to(B)),Me(be=>({...be,[B]:{zh:"",en:""}})),$()))()},Dt=(B,be)=>{(async()=>(await WE(B,be),$()))()},te=()=>{Z===""||_===""||(async()=>(await sp(Z,_,D===""?void 0:D,W==="admin"?"admin":void 0),M(await Al()),C(""),O(""),J(""),ee("user")))()},[ln,Jn]=K.useState(""),[fn,fr]=K.useState(""),he=()=>{ln===""||fn===""||(async()=>(await sp(ln.trim(),fn,void 0,"admin"),M(await Al()),Jn(""),fr("")))()},_e=B=>{(async()=>(await _u(Wu,B),f(!0),$()))()},Gn=()=>{(async()=>(await Bf(Wu),f(!1),$()))()},qn=(B,be)=>{(async()=>(await eT(B,be),M(await Al())))()};return c.jsx("div",{className:"shell",children:c.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[c.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[c.jsx("h1",{style:{margin:0},children:y(x.admin.title,e)}),c.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:y(x.home.backToMenu,e)}),c.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:y(x.home.logout,e)})]}),r&&c.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{"data-admin-logo-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.logoHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(x.admin.logoHint,e)}),c.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[c.jsxs("label",{style:{fontSize:12},children:[y(x.admin.logoUpload,e),c.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:B=>{var Xe;const be=(Xe=B.currentTarget.files)==null?void 0:Xe[0];be!==void 0&&_e(be),B.currentTarget.value=""},style:{marginLeft:6}})]}),u&&c.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:Gn,style:{fontSize:12,padding:"4px 10px"},children:y(x.admin.logoClear,e)})]})]}),c.jsxs("section",{"data-admin-disclaimer-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.disclaimerHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(x.admin.disclaimerHint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[c.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:S??"",onChange:B=>E(B.currentTarget.value),style:{fontSize:12}}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:S===null||S==="",onClick:je,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:y(x.admin.saveDisclaimer,e)}),c.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:F,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:y(x.admin.resetDisclaimer,e)})]})]})]}),c.jsxs("section",{"data-admin-intro-row":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.courseIntro,e)}),c.jsx(JT,{lang:e,onSaved:$})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.moduleVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:dp.map((B,be)=>c.jsx(WT,{handoutId:B,index:be+1,lang:e,hasPdf:p[B]??!1,onPdf:Xe=>ce(B,Xe),onClearPdf:()=>se(B),onSaved:$},B))})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.lessonVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:fp.map(B=>c.jsx(nz,{lesson:B,lang:e,override:m[B.unitId]??"",onUrl:be=>ge(B.unitId,be),onUpload:be=>X(B.unitId,be),onSaveOverride:be=>de(B.unitId,be),onClearOverride:()=>me(B.unitId)},B.unitId))})]}),c.jsxs("section",{"data-admin-topics":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.topics.topicsHeading,e)}),c.jsx("p",{className:"hint",children:y(x.admin.topics.topicsHint,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Hf.map(B=>c.jsx(FT,{topicId:B,lang:e,docState:ne[B]??"none",hasVideo:oe[B]??!1,guide:Qe[B]??{zh:"",en:""},onGuide:be=>Me(Xe=>{var mn,Oe;return{...Xe,[B]:{zh:((mn=Xe[B])==null?void 0:mn.zh)??"",en:((Oe=Xe[B])==null?void 0:Oe.en)??"",...be}}}),onDoc:be=>Le(B,be),onClearDoc:()=>on(B),onVideo:be=>Ze(B,be),onClearVideo:()=>Vn(B),onSaveGuide:()=>rn(B),onResetGuide:()=>Ln(B)},B))})]}),c.jsxs("section",{"data-admin-users":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(x.admin.usersHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(x.admin.usersHint,e)}),c.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[c.jsx("input",{"data-admin-user-new-name":!0,value:Z,placeholder:y(x.admin.userNewName,e),onChange:B=>C(B.currentTarget.value),style:{flex:"1 1 120px",minWidth:120}}),c.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:_,placeholder:y(x.admin.userNewPassword,e),onChange:B=>O(B.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("input",{"data-admin-user-new-company":!0,value:D,placeholder:y(x.admin.userNewCompany,e),onChange:B=>J(B.currentTarget.value),style:{flex:"1 1 160px",minWidth:160}}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[c.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:W==="admin",onChange:B=>ee(B.currentTarget.checked?"admin":"user")}),y(x.admin.roleAdmin,e)]}),c.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:Z===""||_==="",onClick:te,style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.userNewCreate,e)})]}),c.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[c.jsx("span",{style:{fontWeight:700},children:y(x.admin.backupHeading,e)}),c.jsx("input",{"data-admin-backup-name":!0,value:ln,placeholder:y(x.admin.backupId,e),onChange:B=>Jn(B.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),c.jsx("input",{"data-admin-backup-password":!0,type:"password",value:fn,placeholder:y(x.admin.backupPassword,e),onChange:B=>fr(B.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:ln===""||fn==="",onClick:he,style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.backupCreate,e)})]}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:j.map(B=>c.jsx(ez,{username:B.username,company:B.company??"",role:B.role,lang:e,onReset:Dt,onCompany:qn},B.username))})]})]})]})})}function FT({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:u,onClearDoc:f,onVideo:m,onClearVideo:g,onSaveGuide:S,onResetGuide:E}){const[p,T]=K.useState(""),j=x.admin.topics;return c.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[c.jsx("strong",{children:y(d2[e],n)}),c.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsx("span",{children:y(j.docLabel,n)}),t==="default"&&c.jsx("span",{children:y(j.docDefault,n)}),t==="uploaded"&&c.jsx("span",{children:y(j.docUploaded,n)}),t==="cleared"&&c.jsx("span",{children:y(j.docCleared,n)}),c.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:M=>{var C;const Z=(C=M.target.files)==null?void 0:C[0];Z!==void 0&&u(Z),M.target.value=""}}),t!=="none"&&c.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:f,children:y(j.docClear,n)})]}),c.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsx("span",{children:y(j.videoLabel,n)}),c.jsx("input",{type:"text","data-topic-video-url":e,value:p,placeholder:y(x.admin.videoUrl,n),onChange:M=>T(M.currentTarget.value)}),c.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{p!==""&&(m(p),T(""))},children:y(x.admin.saveUrl,n)}),a&&c.jsx("button",{type:"button","data-topic-video-clear":e,onClick:g,children:y(x.admin.clear,n)})]}),c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[y(j.guideLabel,n),c.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:M=>i({zh:M.currentTarget.value})})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[y(j.guideLabelEn,n),c.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:M=>i({en:M.currentTarget.value})})]}),c.jsxs("div",{style:{display:"flex",gap:6},children:[c.jsx("button",{type:"button","data-topic-guide-save":e,onClick:S,children:y(j.guideSave,n)}),c.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:E,children:y(j.guideReset,n)})]})]})]})}function JT({lang:e,onSaved:n}){const[t,a]=K.useState("");return c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[y(x.admin.videoUrl,e),c.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),c.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await Xl(n2,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:y(x.admin.saveUrl,e)})]})}function WT({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:u}){const[f,m]=K.useState("");return c.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsxs("span",{style:{flex:"none"},children:[n,". ",y(x.downloads.videoSlot,t).replace("{n}",String(n))]}),c.jsx("input",{"data-admin-module-url":e,value:f,placeholder:y(x.admin.videoUrl,t),onChange:g=>m(g.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),c.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{f!==""&&(async()=>(await Xl(t2(e),f),m(""),u()))()},style:{fontSize:12,padding:"4px 10px"},children:y(x.admin.saveUrl,t)}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[y(x.admin.uploadPdf,t),c.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:g=>{var E;const S=(E=g.currentTarget.files)==null?void 0:E[0];S!==void 0&&r(S)}})]}),a&&c.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.clear,t)})]})}function ez({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[u,f]=K.useState(""),[m,g]=K.useState(n);return c.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&c.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:y(x.admin.roleAdmin,a)}),c.jsx("input",{"data-admin-user-company":e,value:m,placeholder:y(x.admin.userNewCompany,a),onChange:S=>g(S.currentTarget.value),onBlur:()=>i(e,m),style:{flex:"1 1 160px",minWidth:160}}),c.jsx("input",{type:"password","data-admin-user-password":e,value:u,placeholder:y(x.admin.newPassword,a),onChange:S=>f(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-user-reset":e,disabled:u==="",onClick:()=>{r(e,u),f("")},style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.resetPassword,a)})]})}function nz({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:u}){const[f,m]=K.useState(""),[g,S]=K.useState(null),E=g??t,p=g!==null&&g!==t;return c.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[c.jsx("strong",{style:{fontSize:12},children:y(e.title,n)}),c.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[c.jsx("span",{style:{flex:"none"},children:y(x.admin.videoUrl,n)}),c.jsx("input",{"data-admin-lesson-url":e.unitId,value:f,onChange:T=>m(T.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{f!==""&&(a(f),m(""))},style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.saveUrl,n)}),c.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[y(x.admin.upload,n),c.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:T=>{var M;const j=(M=T.currentTarget.files)==null?void 0:M[0];j!==void 0&&r(j)}})]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[y(x.admin.scriptOverride,n),c.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:y(x.admin.overrideHint,n)}),c.jsx("textarea",{"data-admin-override":e.unitId,value:E,rows:3,onChange:T=>S(T.currentTarget.value),style:{fontSize:12}})]}),c.jsxs("div",{style:{display:"flex",gap:6},children:[c.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!p,onClick:()=>{i(E),S(null)},style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.saveOverride,n)}),t!==""&&c.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{u(),S(null)},style:{fontSize:12,padding:"4px 8px"},children:y(x.admin.clear,n)})]})]})}const tz="modulepreload",az=function(e,n){return new URL(e,n).href},hp={},rz=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const u=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=Promise.allSettled(t.map(g=>{if(g=az(g,a),g in hp)return;hp[g]=!0;const S=g.endsWith(".css"),E=S?'[rel="stylesheet"]':"";if(!!a)for(let j=u.length-1;j>=0;j--){const M=u[j];if(M.href===g&&(!S||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${E}`))return;const T=document.createElement("link");if(T.rel=S?"stylesheet":tz,S||(T.as="script"),T.crossOrigin="",T.href=g,m&&T.setAttribute("nonce",m),document.head.appendChild(T),S)return new Promise((j,M)=>{T.addEventListener("load",j),T.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${g}`)))})}))}function i(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return r.then(u=>{for(const f of u||[])f.status==="rejected"&&i(f.reason);return n().catch(i)})},iz=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),lz=async e=>(await rz(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function sz(e=iz,n=lz){let t=null,a=!1,r=!1,i=0,u=0;const f=new Map,m=T=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${T}); falling back to main-thread computation. The UI may stall on large projections.`))},g=T=>{a=!0,m(T)},S=()=>{if(a)return null;if(t!==null)return t;try{const T=e();return T.onmessage=j=>{const M=j.data;if(typeof(M==null?void 0:M.id)!="number")return;const Z=f.get(M.id);Z&&(f.delete(M.id),M.ok&&M.result!==void 0?Z.resolve(M.result):Z.reject(new Error(M.error??"engine.worker: unknown failure")))},T.onerror=j=>{g(typeof j=="object"&&j!==null&&"message"in j?String(j.message):"onerror");const M=[...f.values()];f.clear(),t=null;for(const Z of M)Z.reject(new Error("engine.worker: worker terminated during computation"))},t=T,T}catch(T){return g(T instanceof Error?T.message:String(T)),null}};return{computeProjection:T=>{const j=++i,Z=(async()=>{const C=S();return C!==null?new Promise((_,O)=>{f.set(j,{resolve:_,reject:O}),C.postMessage({id:j,inputs:T})}):n(T)})();return Object.defineProperty(Z,"requestId",{value:j,enumerable:!1}),Z},terminateWorker(){const T=t;t=null;const j=[...f.values()];f.clear();for(const M of j)M.reject(new Error("engine.worker: client terminated"));try{T==null||T.terminate()}catch{}},get usingFallback(){return a},tryApply:T=>T<=u?!1:(u=T,!0)}}let Lf=null;function uz(){return Lf===null&&(Lf=sz()),Lf}const oz=250;function cz(e){const n=e.delayMs??oz;let t=null,a=0,r=0,i=!1;const u=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;r=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!i&&r===f&&e.publish(m,f)},m=>{!i&&r===f&&e.fail(m,f)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(u,n)},flush(){t!==null&&u()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const fz={result:null,loading:!1,error:null};function dz(e,n=uz()){let t=fz;const a=new Set;let r=null;const i=m=>{t=m;for(const g of a)g()},u=n,f=cz({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const g=u.computeProjection(m);try{const S=await g;return u.tryApply(g.requestId)?S:null}catch(S){throw i({...t,loading:!1,error:hz(S)}),S}},publish:m=>{i(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&i({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function hz(e){return e instanceof Error?e.message:String(e)}function w0(e){const n=K.useMemo(()=>dz(),[]);K.useEffect(()=>()=>n.dispose(),[n]);const t=K.useMemo(()=>JSON.stringify(e),[e]);K.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=K.useCallback(i=>n.subscribe(i),[n]),r=K.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function aa({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:u}){const f=[a?r:void 0,u!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return c.jsxs(c.Fragment,{children:[c.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),u!==void 0&&c.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:u})]})}const mz={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},vz={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},pz={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},yz={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function gz({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var u;const i=f=>c.jsx("span",{"data-status-dot":!0,"aria-label":Lo(f,a),style:{background:Ho[f]??Ho.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return c.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[c.jsx("div",{style:{display:"flex"},children:c.jsx("span",{style:yz,children:y(((u=dc.find(f=>f.id===e))==null?void 0:u.title)??{zh:"",en:""},a)})}),c.jsx("div",{"data-product-nav-row":!0,style:mz,children:n.map(f=>{const m=f.item.lessons.length>0&&f.item.reserved!==!0?f.target:void 0,g=f.progress.planned||f.item.reserved===!0||m===void 0,S=t!==void 0&&m!==void 0&&m.session===t.session&&m.unitIndex===t.unitIndex;return c.jsxs("button",{type:"button",disabled:g,"aria-current":S?"true":void 0,"aria-label":`${y(f.item.title,a)}：${Lo(f.progress.status,a)}`,onClick:()=>{m!==void 0&&r(m)},style:{...vz,...S?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:g?.55:1},children:[i(f.progress.status),c.jsxs("span",{style:pz,children:[y(f.item.title,a),f.item.reserved===!0?c.jsxs("span",{className:"menu-planned",children:[" ",y(x.menu.reserved,a)]}):null]})]},f.item.id)})})]})}function bz({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:u,onSaveAs:f}){const[m,g]=K.useState(!1),[S,E]=K.useState(!1),[p,T]=K.useState(""),[j,M]=K.useState("minor"),[Z,C]=K.useState(""),[_,O]=K.useState(!1),[D,J]=K.useState(""),[W,ee]=K.useState(""),ne=((i==null?void 0:i.preparedByName)??"")==="",fe=()=>{T(n),M("minor"),C(""),J((i==null?void 0:i.preparedByName)??""),ee((i==null?void 0:i.preparedByTitle)??""),E(!0)},oe=()=>{if(ne){J((i==null?void 0:i.preparedByName)??""),ee((i==null?void 0:i.preparedByTitle)??""),O(!0);return}u==null||u(),g(!0)},Ce=a?"2px 8px":"4px 10px",Qe=a?6:8;return c.jsxs(c.Fragment,{children:[c.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Qe,flexWrap:"wrap",marginTop:a?0:12},children:[c.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:y(x.reporting.notFilled,e)}),c.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[y(x.version.label,e)," ",t??"—"]}),r!==void 0&&c.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[y(x.home.totalProgress,e)," ",r,"%"]}),c.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Qe,flexWrap:"nowrap",flex:"none"},children:[c.jsx("button",{type:"button","data-save-button":!0,onClick:oe,style:{fontSize:12,padding:Ce},children:y(x.version.save,e)}),c.jsx("button",{type:"button","data-saveas-button":!0,onClick:fe,style:{fontSize:12,padding:Ce},children:y(x.version.saveAs,e)}),m&&c.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:y(x.version.saved,e)})]})]}),S&&c.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":y(x.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.version.planName,e),c.jsx("input",{"data-saveas-name":!0,value:p,onChange:Me=>T(Me.currentTarget.value),placeholder:y(x.version.planName,e),style:{marginTop:2}})]}),c.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[c.jsx("legend",{children:y(x.version.revisionKind,e)}),c.jsxs("label",{style:{marginRight:12},children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:j==="minor",onChange:()=>M("minor")})," ",y(x.version.minor,e)]}),c.jsxs("label",{children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:j==="major",onChange:()=>M("major")})," ",y(x.version.major,e)]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.version.note,e),c.jsx("input",{"data-saveas-note":!0,value:Z,onChange:Me=>C(Me.currentTarget.value),placeholder:y(x.version.notePlaceholder,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.reporting.preparedBy,e),c.jsx("input",{"data-saveas-person-name":!0,value:D,onChange:Me=>J(Me.currentTarget.value),placeholder:y(x.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.planInfo.personTitle,e),c.jsx("input",{"data-saveas-person-title":!0,value:W,onChange:Me=>ee(Me.currentTarget.value),placeholder:y(x.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("p",{style:{fontSize:12,margin:0},children:[y(x.version.nextVersion,e),":"," ",c.jsx("strong",{"data-saveas-preview":!0,children:r2(t,j)})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{f==null||f({name:p,kind:j,note:Z,preparedByName:D,preparedByTitle:W}),E(!1)},style:{fontSize:12,padding:Ce},children:y(x.version.confirm,e)}),c.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>E(!1),style:{fontSize:12,padding:Ce},children:y(x.version.cancel,e)})]})]}),_&&c.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":y(x.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsx("strong",{style:{fontSize:13},children:y(x.saveinfo.heading,e)}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:y(x.saveinfo.hint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.reporting.preparedBy,e),c.jsx("input",{"data-saveinfo-person-name":!0,value:D,onChange:Me=>J(Me.currentTarget.value),placeholder:y(x.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(x.planInfo.personTitle,e),c.jsx("input",{"data-saveinfo-person-title":!0,value:W,onChange:Me=>ee(Me.currentTarget.value),placeholder:y(x.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{u==null||u({preparedByName:D,preparedByTitle:W}),O(!1),g(!0)},style:{fontSize:12,padding:Ce},children:y(x.version.confirm,e)}),c.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>O(!1),style:{fontSize:12,padding:Ce},children:y(x.version.cancel,e)})]})]})]})}const Xi=1,Ia=3,Gt="s1.11-opportunity-analysis",mp="s1.12-pricing-model",vp={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},xz=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],h2=["renewalRate"],Ds=["mainProduct","service","thirdParty"],m2=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],Sz=[...new Set(m2.flatMap(e=>[...e.elementFields]))],wz=[...new Set(m2.flatMap(e=>[...e.streamFields??[]]))];function Ez(e){return e.startsWith("product.stream.")}function Fl(e){return e!==null&&typeof e=="object"?e:{}}function ps(e){return typeof e=="string"?e:void 0}function Tz(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function qo(){return[{category:"mainProduct"}]}function zz(e){const n=Fl(e),t=Tz(n.category)?n.category:"mainProduct",a=ps(n.name),r=ps(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function Cz(e){const n=[];for(const t of Ds){const a=Fl(e[t]);if(a.used===!1)continue;const r=ps(a.name),i=ps(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:qo()}function qf(e){const n=Fl(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(Ia,Math.max(Xi,n.streamCount)):Xi,a=Fl(n.streamWhy),r={1:"",2:"",3:""};for(const S of["1","2","3"]){const E=ps(a[S]);E!==void 0&&(r[S]=E)}const i=Fl(n.elements),u=["1","2","3"].some(S=>i[S]!==void 0),m=Ds.some(S=>i[S]!==void 0)&&!u?Cz(i):void 0,g={};for(const S of["1","2","3"]){const E=i[S];if(Array.isArray(E)){const p=E.slice(0,Ia).map(zz);g[S]=p.length>0?p:qo()}else m!==void 0?g[S]=m.map(p=>({...p})):g[S]=qo()}return{streamCount:t,streamWhy:r,elements:g}}function hc(e,n){return e.elements[String(n)]??qo()}function E0(e,n){const t=[];for(const a of hc(e,n))t.includes(a.category)||t.push(a.category);return t}function _z(e,n){const t=Math.min(Ia,Math.max(Xi,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(u=>u.category)),i=Ds.find(u=>!r.has(u))??"mainProduct";a.push({category:i})}return a}function Nz(e,n,t){var i;const a=e===void 0?void 0:hc(e,n).find(u=>u.category===t&&typeof u.name=="string"&&u.name.trim().length>0),r=(i=a==null?void 0:a.name)==null?void 0:i.trim();return r!==void 0&&r.length>0?r:void 0}function Oz(e,n,t){const a=hc(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=E0(n,e);if(r.length===0)return!1;for(const i of wz){const u=`product.stream.${String(e)}.${i}`;if(t[u]===void 0)return!1}for(const i of r)for(const u of Sz){const f=`product.stream.${String(e)}.element.${i}.${u}`;if(t[f]===void 0)return!1}return!0}function v2(e){const[n,t]=K.useState(()=>qf(void 0)),[a,r]=K.useState(!0),i=K.useRef(Promise.resolve());K.useEffect(()=>{let f=!0;return r(!0),ao(e).then(m=>{f&&(t(qf(m==null?void 0:m.bundling)),r(!1))}).catch(()=>{f&&r(!1)}),()=>{f=!1}},[e]);const u=K.useCallback(f=>{const m=qf(f);t(m),i.current=i.current.then(()=>x0(e,{bundling:m}))},[e]);return{bundling:n,loading:a,update:u}}const jz="@session";function Yo({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return c.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const pp=e=>{let n;const t=new Set,a=(g,S)=>{const E=typeof g=="function"?g(n):g;if(!Object.is(E,n)){const p=n;n=S??(typeof E!="object"||E===null)?E:Object.assign({},n,E),t.forEach(T=>T(n,p))}},r=()=>n,f={setState:a,getState:r,getInitialState:()=>m,subscribe:g=>(t.add(g),()=>t.delete(g))},m=n=e(a,r,f);return f},Dz=e=>e?pp(e):pp;function Az(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function Rz(e){return Az(e.values,e.saved)}function Mz(e){return Dz()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(r,i){const u={...a().values,[r]:i};t({values:u})},reset(r){const{values:i,saved:u}=a();if(!(r in i))return;const f={...i};r in u?f[r]=u[r]:delete f[r],t({values:f})},async load(){try{const r=await Ke.plans.get(e),i={...(r==null?void 0:r.values)??{}};t({values:i,saved:{...i},loading:!1,error:null})}catch(r){t({loading:!1,error:r instanceof Error?r.message:String(r)})}},async save(){const{planId:r,values:i}=a();try{const m={...await Ke.plans.get(r)??e2(r),values:{...i},updatedAt:Hr()};await Ke.plans.put(m),t({saved:{...i},error:null})}catch(u){throw t({error:u instanceof Error?u.message:String(u)}),u}}}))}function Bz(e){const n=K.useMemo(()=>Mz(e),[e]);K.useEffect(()=>{n.getState().load()},[n]);const t=K.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:Rz(t),loading:t.loading,error:t.error}}function Uz({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:u,maxLabel:f,disabled:m=!1}){return c.jsxs("div",{className:"slider-row",children:[c.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:g=>i(Number(g.currentTarget.value)),"aria-valuetext":String(r)}),c.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[u,c.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function Hz(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return Lz(a/100);default:return 1}}function Lz(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function p2({label:e,children:n,tone:t="neutral"}){return c.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[c.jsx("summary",{className:"tooltip-trigger",children:e}),c.jsx("div",{className:"tooltip-body",children:n})]})}const qz=[1,3,6,12,24];function y2(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function Yz(e,n){return y2(e)?`${n}-input-term1`:`${n}-input`}function kz({driver:e,value:n,lang:t,violations:a,onChange:r,onReset:i,dense:u=!1}){const f=K.useId(),m=Yz(e,f),g=`${f}-why`,S=`${f}-hint`,E=`${f}-error`,p=a.filter(C=>C.level==="error"),T=a.filter(C=>C.level==="warning"),[j,M]=e.validRange??[void 0,void 0],Z=j!==void 0&&M!==void 0&&typeof n=="number";return c.jsxs("div",{"data-driver-id":e.id,className:["field",u?"field-dense":"",e.leverage==="high"?"field-high-leverage":"",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[c.jsxs("div",{className:"field-head",children:[c.jsx("label",{className:"field-label",htmlFor:m,children:y(e.label,t)}),e.leverage==="high"&&c.jsx("span",{className:"leverage-tag",title:y(x.form.leverageHint,t),children:y(x.form.leverage,t)})]}),c.jsx("p",{className:"field-question",children:y(e.question,t)}),e.why!==void 0&&c.jsx(p2,{label:y(x.form.why,t),children:c.jsx("p",{id:g,children:y(e.why,t)})}),c.jsx(Kz,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[j!==void 0?S:"",p.length>0?E:""].filter(Boolean).join(" ")}),Z&&c.jsx(Uz,{id:`${f}-slider`,min:j,max:M,step:Hz(e.unit,j,M),value:typeof n=="number"?n:j,onChange:r,minLabel:Qt(j,e,t),maxLabel:Qt(M,e,t)}),j!==void 0&&M!==void 0&&c.jsxs("p",{id:S,className:"hint",children:[y(x.form.range,t),": ",Qt(j,e,t)," –"," ",Qt(M,e,t)]}),e.benchmarks!==void 0&&e.benchmarks.length>0&&c.jsx("ul",{className:"benchmarks",children:e.benchmarks.map((C,_)=>{const O=C.asOf==="unverified";return c.jsxs("li",{className:O?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:C.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Qt(C.range[0],e,t)," – ",Qt(C.range[1],e,t)]})," ",O&&c.jsx("span",{className:"unverified-tag",children:y(x.form.unverified,t)})]},`${C.segment}-${String(_)}`)})}),c.jsxs("div",{id:E,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(C=>c.jsx("p",{className:"msg-error",children:y(C.message,t)},C.ruleId)),T.map(C=>c.jsx("p",{className:"msg-warning",children:y(C.message,t)},C.ruleId))]}),c.jsx(aa,{onClick:i,className:"field-reset",children:y(x.form.reset,t)})]})}function Kz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:u}){var f,m;if(y2(e))return c.jsx(Pz,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:u});switch(e.unit){case"enum":return c.jsx("select",{id:n,value:String(a),"aria-describedby":u||void 0,onChange:g=>i(g.currentTarget.value),children:(e.enumValues??[]).map(g=>c.jsx("option",{value:g,children:g},g))});case"boolean":return c.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":u||void 0,onChange:g=>i(g.currentTarget.checked)});case"text":return c.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":u||void 0,onChange:g=>i(g.currentTarget.value)});default:return c.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":u||void 0,onChange:g=>i(g.currentTarget.valueAsNumber)})}}function Pz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:u}){const[f,m]=e.validRange??[1,60],g=typeof a=="number"?a:Number(a),S=Number.isFinite(g)?g:f,E=qz.filter(_=>_>=f&&_<=m),p=E.includes(S),T=`${t}-term`,j=`${t}-term-other`,[M,Z]=K.useState(!1),C=M||!p;return c.jsxs("div",{className:"term-control",children:[c.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":y(e.label,r),children:E.map((_,O)=>c.jsxs("label",{className:"term-choice",htmlFor:O===0?n:`${t}-term${_}`,children:[c.jsx("input",{id:O===0?n:`${t}-term${_}`,type:"radio",name:T,value:_,checked:!C&&S===_,onChange:()=>{Z(!1),i(_)}}),c.jsx("span",{className:"term-choice-text",children:_})]},_))}),c.jsxs("div",{className:"term-escape",children:[c.jsxs("label",{className:"term-escape-label",htmlFor:j,children:[c.jsx("input",{id:j,type:"radio",name:T,checked:C,onChange:()=>Z(!0)}),c.jsx("span",{children:y(x.form.other,r)})]}),c.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:C?S:"",disabled:!C,"aria-label":`${y(x.form.other,r)} — ${y(x.form.range,r)} ${f}–${m}`,"aria-describedby":u||void 0,onChange:_=>i(_.currentTarget.valueAsNumber)}),c.jsx("span",{className:"hint","aria-hidden":"true",children:y(x.form.monthsSuffix,r)})]})]})}function Qt(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function zl(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const u=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(c.jsx("code",{className:"md-code",children:r.slice(1,-1)},u));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(c.jsx("strong",{children:r.slice(2,-2)},u));return}r!==""&&t.push(r)}),t}function yp(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Vz(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function Gz({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const u=/^(#{1,6})\s+(.*)$/.exec(i);if(u!==null){const g=Math.min(u[1].length+1,6),S=`h-${String(a)}`,E=zl(u[2],S);t.push(g===2?c.jsx("h3",{children:E},S):g===3?c.jsx("h4",{children:E},S):c.jsx("h5",{children:E},S)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&Vz(n[a+1].trim())){const g=yp(i);a+=2;const S=[];for(;a<n.length&&n[a].trim().startsWith("|");)S.push(yp(n[a].trim())),a+=1;const E=`t-${String(a)}`;t.push(c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsx("tr",{children:g.map((p,T)=>c.jsx("th",{scope:"col",children:zl(p,`${E}-h${String(T)}`)},`${E}-h${String(T)}`))})}),c.jsx("tbody",{children:S.map((p,T)=>c.jsx("tr",{children:p.map((j,M)=>c.jsx("td",{children:zl(j,`${E}-r${String(T)}c${String(M)}`)},`${E}-r${String(T)}c${String(M)}`))},`${E}-r${String(T)}`))})]})},E));continue}if(/^[-*]\s+/.test(i)){const g=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)g.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const S=`l-${String(a)}`;t.push(c.jsx("ul",{children:g.map((E,p)=>c.jsx("li",{children:zl(E,`${S}-${String(p)}`)},`${S}-${String(p)}`))},S));continue}const f=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(c.jsx("p",{children:zl(f.join(" "),m)},m))}return c.jsx("div",{className:"prose",children:t})}function g2({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=K.useState(!1),[u,f]=K.useState({}),[m,g]=K.useState({});return K.useEffect(()=>{if(!r){f({}),g({});return}let S=!1;return(async()=>{const E={},p={};for(const T of e){const j=await a2(T.id);j!==void 0&&(E[T.id]=j);const M=await ct(T.id);M!==void 0&&(p[T.id]=M)}S||(f(E),g(p))})(),()=>{S=!0}},[r,e.map(S=>S.id).join("|")]),K.useEffect(()=>{if(!r)return;const S=E=>{E.key==="Escape"&&i(!1)};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[r]),e.length===0?null:c.jsxs("span",{className:"lesson-balloon",children:[c.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(S=>!S),children:y(x.teaching.button,t)}),r&&c.jsxs("div",{role:"dialog","aria-label":y(x.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[c.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":y(x.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:y(x.teaching.closeGlyph,t)}),e.map(S=>{const E=n[S.id]??"todo";return c.jsxs("section",{"data-lesson-id":S.id,children:[c.jsx("h3",{children:y(S.title,t)}),c.jsxs("p",{className:"hint",children:[S.runtimeMinutes," ",y(x.unit.runtime,t)," ·"," ",y(x.unit.outcome,t)]}),c.jsx("p",{children:y(S.learningOutcome,t)}),c.jsx(Gz,{source:u[S.id]??S.body}),c.jsxs("div",{className:"mark-row",children:[c.jsx(aa,{onClick:()=>a(S.id,"read"),children:y(x.unit.markRead,t)}),c.jsx(aa,{onClick:()=>a(S.id,"done"),children:y(x.unit.markDone,t)}),(E==="read"||E==="done")&&c.jsx("span",{className:"hint",children:y(E==="done"?x.unit.done:x.unit.read,t)})]})]},S.id)}),c.jsx("div",{className:"mark-row",children:(()=>{const S=e.map(E=>m[E.id]).find(E=>E!==void 0);return c.jsx("button",{type:"button","data-video-slot":!0,disabled:S===void 0,onClick:()=>{S!==void 0&&b0(S)},children:y(x.teaching.videoSlot,t)})})()})]})]})}function ur(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function lh(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function Iz(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=ur(r.id),u=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;u!==a&&(t.length>0&&n.push(t),t=[],a=u),t.push(r)}return t.length>0&&n.push(t),n}function $z(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function Qz(e,n){if(e.length===0)return"";const t=e.map(m=>y(m.label,n));let a=t.reduce((m,g)=>$z(m,g),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const u=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));u>0&&(a=a.slice(0,u));const f=a.lastIndexOf(" ");return f>0&&(a=a.slice(0,f)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function Zz({values:e,width:n=96,height:t=28}){const a=e.filter(E=>typeof E=="number"&&Number.isFinite(E));if(a.length===0)return null;const r=Math.min(...a),u=Math.max(...a)-r,f=E=>e.length<=1?n/2:2+E/(e.length-1)*(n-4),m=E=>u===0?t/2:t-3-(E-r)/u*(t-6),g=e.map((E,p)=>typeof E=="number"&&Number.isFinite(E)?`${f(p).toFixed(1)},${m(E).toFixed(1)}`:null).filter(E=>E!==null),S=e.findIndex(E=>typeof E=="number"&&Number.isFinite(E));return c.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:g.length>=2?c.jsx("polyline",{points:g.join(" "),fill:"none",stroke:"currentColor",strokeWidth:"1.5"}):c.jsx("circle",{cx:f(S),cy:m(a[0]),r:"2.5",fill:"currentColor"})})}function Xz({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,teaching:u}){var M,Z;const f=Qz(e.drivers,a),m=Iz(e),g=e.drivers[0].question,S=(M=e.drivers.find(C=>C.why!==void 0))==null?void 0:M.why,E=(Z=e.drivers.find(C=>{var _;return(((_=C.benchmarks)==null?void 0:_.length)??0)>0}))==null?void 0:Z.benchmarks,p=e.drivers.some(C=>C.leverage==="high"),T=e.drivers.map(C=>{const _=t==null?void 0:t[C.id];return typeof _=="number"&&Number.isFinite(_)?_:void 0}),j=(u==null?void 0:u.lessonsFor(e.drivers.map(C=>C.id)))??[];return c.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[c.jsxs("div",{className:"field-head",children:[c.jsx("span",{className:"field-label",children:f}),p&&c.jsx("span",{className:"leverage-tag",title:y(x.form.leverageHint,a),children:y(x.form.leverage,a)}),j.length>0&&u!==void 0&&c.jsx(g2,{lessons:j,progress:u.progress,lang:a,onMark:u.onMark})]}),c.jsx("p",{className:"field-question",children:y(g,a)}),S!==void 0&&c.jsx(p2,{label:y(x.form.why,a),children:c.jsx("p",{children:y(S,a)})}),c.jsx(Zz,{values:T}),E!==void 0&&E.length>0&&c.jsx("ul",{className:"benchmarks",children:E.map((C,_)=>{const O=C.asOf==="unverified";return c.jsxs("li",{className:O?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:C.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Qt(C.range[0],e.drivers[0],a)," –"," ",Qt(C.range[1],e.drivers[0],a)]})," ",O&&c.jsx("span",{className:"unverified-tag",children:y(x.form.unverified,a)})]},`${C.segment}-${String(_)}`)})}),c.jsx("div",{className:"series-cells",children:m.map((C,_)=>{const O=C[0],D=ur(O.id),J=(D==null?void 0:D.kind)==="quarter"?1:(D==null?void 0:D.n)??1;return c.jsxs("div",{className:"series-group",children:[c.jsx("span",{className:"series-year",children:y(x.summary.yearN,a).replace("{n}",String(J))}),c.jsx("div",{className:"series-cells-row",children:C.map(W=>c.jsx(Jz,{driver:W,value:n[W.id]??Fz(W),lang:a,violations:r.filter(ee=>ee.driverId===W.id),onChange:ee=>i(W.id,ee)},W.id))})]},`group-${String(_)}`)})})]})}function Fz(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function Jz({driver:e,value:n,lang:t,violations:a,onChange:r}){const u=`${K.useId()}-error`,[f,m]=e.validRange??[void 0,void 0],g=a.filter(j=>j.level==="error"),S=a.filter(j=>j.level==="warning"),E=ur(e.id),p=(E==null?void 0:E.kind)==="quarter"?y(x.form.quarterCol,t).replace("{n}",String(E.n)):void 0,T=f!==void 0&&m!==void 0?`${y(x.form.range,t)}: ${Qt(f,e,t)} – ${Qt(m,e,t)}`:void 0;return c.jsxs("div",{"data-driver-id":e.id,className:["series-cell",g.length>0?"field-error":""].filter(Boolean).join(" "),children:[p!==void 0&&c.jsx("span",{className:"series-sub","aria-hidden":"true",children:p}),c.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":y(e.label,t),"aria-describedby":g.length>0||S.length>0?u:void 0,title:T,min:f,max:m,step:e.unit==="percent"||e.unit==="ratio"?.01:1,onChange:j=>r(j.currentTarget.valueAsNumber)}),c.jsxs("div",{id:u,className:"field-messages",role:"status","aria-live":"polite",children:[g.map(j=>c.jsx("p",{className:"msg-error",children:y(j.message,t)},j.ruleId)),S.map(j=>c.jsx("p",{className:"msg-warning",children:y(j.message,t)},j.ruleId))]})]})}function Or({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,onReset:u,teaching:f,dense:m=!1}){return e.length===0?null:c.jsx(c.Fragment,{children:e.map(g=>g.kind==="series"?c.jsx(Xz,{series:g.series,values:n,filled:t,lang:a,violations:r,onChange:i,onReset:u,teaching:f},g.series.base):c.jsxs("div",{className:"field-row",children:[c.jsx(kz,{driver:g.driver,value:n[g.driver.id]??Wz(g.driver),lang:a,violations:r.filter(S=>S.driverId===g.driver.id),onChange:S=>i(g.driver.id,S),onReset:()=>u(g.driver.id),dense:m}),!m&&f!==void 0&&(()=>{const S=f.lessonsFor([g.driver.id]);return S.length>0?c.jsx(g2,{lessons:S,progress:f.progress,lang:a,onMark:f.onMark}):null})()]},g.driver.id))})}function Wz(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function sh(e,n){const t=new Map;for(const i of n){const u=lh(i.id),f=t.get(u);f!==void 0?f.push(i):t.set(u,[i])}const a=[],r=new Set;for(const i of e){const u=lh(i.id);if(r.has(u))continue;const f=t.get(u);f!==void 0&&f.length>=2&&ur(i.id)!==void 0?(r.add(u),a.push({kind:"series",series:{base:u,drivers:[...f].sort((m,g)=>{const S=E=>{const p=ur(E);return p===void 0?0:p.kind==="quarter"?p.n:1e3+p.n};return S(m.id)-S(g.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function e5(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function gp({drivers:e,values:n,lang:t,violations:a,onChange:r,onReset:i}){if(e.length===0)return null;const u="advanced-heading",f=e.map(m=>({kind:"single",driver:m}));return c.jsxs("details",{className:"advanced",children:[c.jsxs("summary",{id:u,className:"advanced-summary",children:[y(x.form.advanced,t),c.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),c.jsx("p",{className:"hint",children:y(x.form.advancedHint,t)}),c.jsx(Or,{rows:f,values:n,lang:t,violations:a,onChange:r,onReset:i,dense:!0})]})}function Cl(e){return`product.stream.${e}.name`}const bp=[{category:"mainProduct"}];function xp(e,n){var t;return e.length<=Xi?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function n5(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(y(x.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(y(x.revenue.validationWhy,n)),t}function Ou({lang:e,title:n,hint:t,children:a}){const[r,i]=K.useState(!1);return c.jsxs("div",{className:"question",children:[c.jsxs("div",{className:"question-head",children:[c.jsx("p",{className:"question-title",children:n}),c.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(u=>!u),children:y(x.teaching.button,e)})]}),c.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&c.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[c.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":y(x.teaching.close,e),onClick:()=>i(!1),children:y(x.teaching.closeGlyph,e)}),c.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:y(x.teaching.videoSlot,e)}),c.jsx("p",{className:"hint",children:y(x.revenue.tutorialPlaceholder,e)})]}),a]})}function t5({planId:e,lang:n,values:t,onChange:a,bundlingState:r}){const i=v2(e),{bundling:u,loading:f,update:m}=r??i,[g,S]=K.useState(1),[E,p]=K.useState(0),[T,j]=K.useState({}),M=u.streamCount,Z=Array.from({length:M},($,ge)=>ge+1),C=Math.min(g,M),_=hc(u,C),O=Math.min(E,_.length-1),D=_[O],J=$=>{m({...u,streamWhy:{...u.streamWhy,[String(C)]:$}})},W=$=>{m({...u,elements:{...u.elements,[String(C)]:$}})},ee=($,ge)=>{W(_.map((X,de)=>de===$?{...X,...ge}:X))},ne=()=>{if(M>=Ia)return;const $=M+1,ge=String($);m({...u,streamCount:$,streamWhy:{...u.streamWhy,[ge]:""},elements:{...u.elements,[ge]:bp.map(de=>({...de}))}});const X=Cl($);j(de=>({...de,[X]:""})),a(X,""),S($),p(0)},fe=$=>{if(M<=Xi)return;const ge=M-1,X=String($);m({...u,streamCount:ge,streamWhy:{...u.streamWhy,[X]:""},elements:{...u.elements,[X]:bp.map(me=>({...me}))}});const de=Cl($);j(me=>({...me,[de]:""})),a(de,""),S(me=>Math.min(me,ge)),p(0)},oe=()=>{_.length>=Ia||(W(_z(_,_.length+1)),p(_.length))},Ce=$=>{xp(_,$)||(W(_.filter((ge,X)=>X!==$)),p(ge=>Math.max(0,Math.min(ge,_.length-2))))},Qe=n5(_,n),Me=$=>{const ge=Cl($);if(ge in T)return T[ge]??"";const X=t[ge];return typeof X=="string"?X:""};return c.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":Gt,"data-ready":f?"false":"true",children:[c.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:c.jsx(Ou,{lang:n,title:y(x.revenue.createTitle,n),hint:y(x.revenue.createHint,n),children:c.jsxs("div",{className:"rs-actions",children:[c.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:M>=Ia,onClick:ne,children:y(x.revenue.addRS,n)}),c.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:Z.map($=>{const ge=y(x.bundling.streamTab,n).replace("{n}",String($)),X=Me($).trim();return c.jsxs("span",{className:"rs-tab-wrap",children:[c.jsx("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":$,"aria-selected":$===C,onClick:()=>{S($),p(0)},children:X.length>0?X:ge}),c.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":$,"aria-label":y(x.revenue.deleteRS,n),title:y(x.revenue.deleteRS,n),disabled:M<=Xi,onClick:()=>fe($),children:"×"})]},$)})})]})})}),c.jsxs("fieldset",{className:"bundling-stream","data-stream-section":C,children:[c.jsx("legend",{children:y(x.bundling.streamTab,n).replace("{n}",String(C))}),c.jsx("div",{"data-stream-name-question":!0,children:c.jsx(Ou,{lang:n,title:y(x.bundling.streamName,n),hint:y(x.revenue.nameHint,n),children:c.jsx("input",{type:"text","data-driver-id":Cl(C),"data-stream-field":"name",value:Me(C),placeholder:y(x.bundling.streamNamePlaceholder,n),onChange:$=>{const ge=Cl(C);j(X=>({...X,[ge]:$.target.value})),a(ge,$.target.value)}})})}),c.jsx("div",{"data-stream-why-question":!0,children:c.jsx(Ou,{lang:n,title:y(x.revenue.valueProp,n),hint:y(x.revenue.whyHint,n),children:c.jsx("textarea",{"data-stream-field":"why",value:u.streamWhy[String(C)]??"",placeholder:y(x.revenue.valuePropPlaceholder,n),onChange:$=>J($.target.value)})})}),c.jsx("div",{"data-component-question":!0,children:c.jsx(Ou,{lang:n,title:y(x.revenue.componentHeading,n),hint:y(x.revenue.componentHint,n),children:c.jsxs("div",{className:"rs-actions",children:[c.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:_.length>=Ia,onClick:oe,children:y(x.revenue.addComponent,n)}),c.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:_.map(($,ge)=>c.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${C}.${ge+1}`,"aria-selected":ge===O,onClick:()=>p(ge),children:[c.jsx("span",{className:"cat-dot","data-cat-dot":$.category,"aria-hidden":"true"}),y(x.revenue.componentTab,n).replace("{i}",String(ge+1))]},ge))})]})})}),D!==void 0&&c.jsxs("div",{className:"bundling-entry","data-component-entry":`${C}.${O+1}`,children:[c.jsxs("div",{className:"bundling-entry-head",children:[c.jsx("span",{className:"bundling-entry-no",children:O+1}),c.jsx("select",{"data-component-category":!0,value:D.category,onChange:$=>ee(O,{category:$.target.value}),children:Ds.map($=>c.jsx("option",{value:$,children:y(x.bundling.elements[$],n)},$))}),c.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":y(x.revenue.deleteComponent,n),title:y(x.revenue.deleteComponent,n),disabled:xp(_,O),onClick:()=>Ce(O),children:"×"})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:y(x.revenue.entryName,n)}),c.jsx("input",{type:"text","data-component-name":!0,value:D.name??"",placeholder:y(x.bundling.elementNamePlaceholder,n),onChange:$=>ee(O,{name:$.target.value})})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:y(x.revenue.entryWhy,n)}),c.jsx("textarea",{"data-component-why":!0,value:D.why??"",placeholder:y(x.revenue.entryWhyPlaceholder,n),onChange:$=>ee(O,{why:$.target.value})})]}),c.jsx("p",{className:"hint","data-hint":!0,children:y(x.revenue.entryHint,n)})]}),c.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:Qe.map($=>c.jsx("p",{className:"validation",children:$},$))})]})]})}function a5(e){return`product.stream.${e}.name`}function r5(e,n,t){const a=n[a5(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:y(x.bundling.streamTab,t).replace("{n}",String(e))}function i5(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:y(x.bundling.elements[e.category],n)}function l5({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return c.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":y(x.tree.ariaLabel,t),children:[c.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:y(x.tree.root,t)}),c.jsx("div",{className:"revenue-tree-card",children:c.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const u=(e==null?void 0:e.elements[String(i)])??[];return c.jsxs("li",{"data-tree-stream":i,children:[c.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:r5(i,n,t)}),c.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:u.map((f,m)=>c.jsx("li",{"data-tree-element":f.category,children:c.jsx("span",{className:"revenue-tree-node",children:i5(f,t)})},`${f.category}-${m}`))})]},i)})})}),c.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Ds.map(i=>c.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[c.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),y(x.bundling.elements[i],t)]},i))})]})}function s5({streams:e,active:n,lang:t,onSelect:a}){return c.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":y(x.bundling.streamTablistAria,t),children:e.map(r=>c.jsx("button",{type:"button",role:"tab","data-stream-tab":r.index,"aria-selected":r.index===n,disabled:r.locked===!0,title:r.locked===!0?y(x.bundling.streamLocked,t):void 0,onClick:()=>a(r.index),style:{opacity:r.locked===!0?.55:1},children:y(x.bundling.streamTab,t).replace("{n}",String(r.index))},r.index))})}const Sp=[1,2,3,4,5];function wp(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function u5(e,n){const t=ur(e.id),a=ur(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function o5(e){var a;const n=new Map;for(const r of e){if(((a=ur(r.id))==null?void 0:a.kind)!=="year")continue;const i=lh(r.id),u=n.get(i);u!==void 0?u.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(u5)});return t}function c5(e,n=fc){const t=Sp.map(()=>{});for(const a of o5(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=wp(e[r]);if(i===void 0)continue;let u=1;return Sp.map(f=>{if(f>=2){const m=wp(e[`${a.base}.${String(f)}`]);m!==void 0&&(u*=1+m)}return i*u})}return t}const Ep={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},uh=260,ko=88,ju=6;function Tp({kind:e,lines:n,lang:t}){const a=n.filter(r=>r.points.some(i=>i!==void 0));return c.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":y(x.bundling.chartAria,t),children:a.length===0?c.jsx("p",{className:"hint","data-chart-empty":!0,children:y(x.bundling.chartEmpty,t)}):c.jsxs(c.Fragment,{children:[c.jsx("svg",{viewBox:`0 0 ${uh} ${ko}`,width:uh,height:ko,role:"img",children:a.map(r=>c.jsx("polyline",{"data-chart-line":r.elementKey,fill:"none",stroke:Ep[r.elementKey],strokeWidth:2,points:f5(r.points)},r.elementKey))}),c.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:a.map(r=>c.jsxs("li",{"data-legend-item":r.elementKey,children:[c.jsx("span",{className:"chart-swatch",style:{background:Ep[r.elementKey]},"aria-hidden":"true"}),r.label]},r.elementKey))})]})})}function f5(e){const n=e.filter(u=>u!==void 0),t=Math.min(...n),r=Math.max(...n)-t||1,i=n.length>1?n.length-1:1;return n.map((u,f)=>{const m=ju+f*(uh-ju*2)/i,g=ko-ju-(u-t)/r*(ko-ju*2);return`${m.toFixed(1)},${g.toFixed(1)}`}).join(" ")}const d5=["price","priceChange.2"],h5=["grossMargin.1"],m5=["resellerDiscount","onlineCommission","storeCommission"],v5=["contractTerm"],p5=[1,2,3,4,5];function y5({lang:e,values:n,filled:t,violations:a,onChange:r,onReset:i,bundlingState:u,sessionDrivers:f}){const m=u.bundling,g=t??{},S=K.useMemo(()=>{const $=[];for(let ge=1;ge<=Ia;ge+=1){const X=ge;$.push({index:X,complete:Oz(X,m,g),locked:X>m.streamCount})}return $},[m,g]),[E,p]=K.useState(1),T=Math.min(E,m.streamCount),[j,M]=K.useState("mainProduct"),Z=E0(m,T),C=Z.includes(j)?j:Z[0]??"mainProduct",_=K.useMemo(()=>new Map(f.map($=>[$.id,$])),[f]),O=`product.stream.${String(T)}.element.${C}.`,D=`product.stream.${String(T)}.`,J=$=>Nz(m,T,$)??y(x.bundling.elements[$],e),W=$=>sh($.map(ge=>_.get(`${O}${ge}`)).filter(ge=>ge!==void 0),f),ee=W(d5),ne=W(h5),fe=W(m5),oe=sh([`${O}${v5[0]}`,`${D}${h2[0]}`].map($=>_.get($)).filter($=>$!==void 0),f),Ce=K.useMemo(()=>f.filter($=>$.id.startsWith(O)),[f,O]),Qe={elementKey:C,label:J(C),points:c5(g,Ce)},Me={elementKey:C,label:J(C),points:p5.map($=>{const ge=g[`${O}grossMargin.${String($)}`];return typeof ge=="number"&&Number.isFinite(ge)?ge:void 0})};return c.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[c.jsx(s5,{streams:S,active:T,lang:e,onSelect:p}),c.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":y(x.pricing.componentTablistAria,e),children:Z.map($=>c.jsx("button",{type:"button",role:"tab","data-component-tab":$,"aria-selected":$===C,onClick:()=>M($),children:J($)},$))}),c.jsxs("div",{"data-component-panel":!0,"data-component-key":C,role:"tabpanel",children:[c.jsxs("section",{"data-pricing-group":"price",children:[c.jsx("h4",{children:y(x.pricing.groupPrice,e)}),c.jsx(Or,{rows:ee,values:n,filled:g,lang:e,violations:a,onChange:r,onReset:i}),c.jsx(Tp,{kind:"price",lines:[Qe],lang:e})]}),c.jsxs("section",{"data-pricing-group":"margin",children:[c.jsx("h4",{children:y(x.pricing.groupMargin,e)}),c.jsx(Or,{rows:ne,values:n,filled:g,lang:e,violations:a,onChange:r,onReset:i}),c.jsx(Tp,{kind:"grossMargin",lines:[Me],lang:e})]}),c.jsxs("section",{"data-pricing-group":"channel",children:[c.jsx("h4",{children:y(x.pricing.groupChannel,e)}),c.jsx(Or,{rows:fe,values:n,filled:g,lang:e,violations:a,onChange:r,onReset:i})]}),c.jsxs("section",{"data-pricing-group":"model",children:[c.jsx("h4",{children:y(x.pricing.groupModel,e)}),c.jsx(Or,{rows:oe,values:n,filled:g,lang:e,violations:a,onChange:r,onReset:i}),c.jsx("p",{"data-shared-note":!0,className:"hint",children:y(x.pricing.sharedNote,e)})]})]})]})}function g5(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of E0(e,t))for(const r of xz)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of h2)n.push(`product.stream.${String(t)}.${a}`)}return n}function b5(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function x5({topicId:e,lang:n}){const[t,a]=K.useState(null);K.useEffect(()=>{let i=!1;const u=[];return(async()=>{const f=await Zi(to(e));let m=$T[e][n];if(f!==void 0)try{const p=JSON.parse(f),T=n==="zh"?p.zh:p.en;typeof T=="string"&&T.length>0&&(m=T)}catch{}const g={guide:m},S=await ct(eo(e));if((S==null?void 0:S.blob)!==void 0){const p=b5(S.blob);p!==""&&u.push(p),g.doc={href:p}}else if((S==null?void 0:S.url)!==void 0)S.url!==""&&(g.doc={href:S.url});else{const p=ih[e];p!==void 0&&(g.doc={href:p})}const E=await ct(no(e));if(E!==void 0&&(g.video=E),!i)a(g);else for(const p of u)URL.revokeObjectURL(p)})(),()=>{i=!0}},[e,n]);const r=d2[e];return c.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[c.jsx("h3",{children:y(r,n)}),c.jsxs("div",{"data-topic-guide":!0,children:[c.jsx("p",{className:"tutorial-label",children:y(x.tutorial.guideHeading,n)}),c.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&c.jsxs("div",{"data-topic-doc-slot":!0,children:[c.jsx("p",{className:"tutorial-label",children:y(x.tutorial.docHeading,n)}),c.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:y(x.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&c.jsxs("div",{"data-topic-video-slot":!0,children:[c.jsx("p",{className:"tutorial-label",children:y(x.tutorial.videoHeading,n)}),c.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>b0(t.video),children:y(x.tutorial.playVideo,n)})]})]})}const Ut=[1,2,3],S5={1:x.sessions.s1,2:x.sessions.s2,3:x.sessions.s3};function w5({current:e,lang:n,blocked:t,reached:a,onGo:r,onlyCurrent:i=!1}){const u=t.has(e);return c.jsxs("nav",{className:"session-nav","aria-label":y(x.a11y.mainNav,n),children:[c.jsx("ol",{className:"session-list",children:Ut.filter(f=>i?f===e:f<=a).map(f=>c.jsx("li",{children:c.jsxs("button",{type:"button",className:["session-pill",f===e?"session-pill-current":"",t.has(f)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>r(f),"aria-current":f===e?"step":void 0,children:[y(S5[f],n),t.has(f)&&c.jsxs("span",{className:"session-flag",children:[" · ",y(x.nav.blocked,n)]})]})},f))}),c.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:u?y(x.nav.blocked,n):""})]})}function zp({lang:e,isFirst:n,isLast:t,nextBlocked:a,nextBlockedReason:r,onPrevious:i,onNext:u}){const f="next-blocked-reason";return c.jsxs("div",{className:"session-step",children:[c.jsx(aa,{onClick:i,disabled:n,children:y(x.nav.previous,e)}),c.jsx(aa,{onClick:u,disabled:a,describedBy:a?f:void 0,children:y(t?x.nav.finish:x.nav.next,e)}),c.jsx("span",{id:f,className:"nav-status",role:"status","aria-live":"polite",children:a?r??"":""})]})}const Cp=new Map;function E5(e){const n=Cp.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Cp.set(e.test,t),t}function T5(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let u;try{u=E5(i)(n,t)}catch(f){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${i.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}u===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function z5(e,n,t){const a=[];for(const r of e)a.push(...T5(r,n[r],n,t.get(r)));return a}function Du(e){return e.some(n=>n.level==="error")}const Yf={1:"product",2:"gtm",3:"operation"},C5={zh:"回選單",en:"Back to menu"};function Au(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function kf(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function _5({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:u="zh",onLangChange:f=()=>{},onLogout:m,planInfo:g,onSave:S,onSaveAs:E}){const[p,T]=K.useState(t),[j,M]=K.useState(t),[Z,C]=K.useState(n),[_,O]=K.useState(!1),[D,J]=K.useState(()=>{const he=rh(t).length;return he===0?0:Math.min(Math.max(a,0),he-1)}),W=Bz(e),ee=v2(e),ne=K.useMemo(()=>{var he;return((he=S0(dc,{progress:Z,values:W.values}).sections.find(_e=>_e.section.id===Yf[p]))==null?void 0:he.rows)??[]},[Z,W.values,p]),fe=K.useMemo(()=>({...ZE(),...W.values}),[W.values]),oe=K.useMemo(()=>rh(p),[p]),Ce=K.useMemo(()=>kE(p),[p]),{rowsFor:Qe,memberIds:Me,advanced:$}=K.useMemo(()=>{const he=new Map;for(const qn of Ce)he.set(qn.id,qn);const _e=new Set,Gn=new Map;for(const qn of oe){const B=[];for(const mn of qn.drivers){const Oe=he.get(mn);Oe!==void 0&&(B.some(bt=>bt.id===mn)||B.push(Oe))}const be=vp[qn.id];if(be!==void 0)for(const mn of Ce)mn.id.startsWith(be)&&!B.some(Oe=>Oe.id===mn.id)&&B.push(mn);const Xe=sh(B,Ce);Gn.set(qn.id,Xe);for(const mn of Xe){const Oe=mn.kind==="series"?mn.series.drivers:[mn.driver];for(const bt of Oe)_e.add(bt.id)}}return{rowsFor:Gn,memberIds:[..._e],advanced:e5(p,Ce,new Set([..._e,...Ce.filter(qn=>Ez(qn.id)).map(qn=>qn.id)]))}},[oe,Ce,p]),ge=K.useMemo(()=>g5(ee.bundling),[ee.bundling]),X=K.useMemo(()=>{const he=new Map;for(const _e of Ce)he.set(_e.id,_e.sanityRules);return he},[Ce]),de=K.useMemo(()=>z5([...new Set([...Me,...$.map(he=>he.id),...ge])],fe,X),[Me,$,ge,fe,X]),me=K.useMemo(()=>Du(de)?new Set([p]):new Set,[de,p]),je=K.useMemo(()=>({values:fe}),[fe]),F=w0(je),ce=K.useRef(p);K.useEffect(()=>{ce.current!==p&&(ce.current=p,J(0))},[p]);const se=oe[D],Le=(se!==void 0?Qe.get(se.id):void 0)??[],on=(()=>{const he=se!==void 0?Z[se.id]??"todo":"todo";return he in Kf?he:"todo"})(),{dirty:Ze,save:Vn}=W;K.useEffect(()=>{Ze&&Vn()},[Ze,Vn]);const rn=K.useCallback(he=>{C(_e=>{const Gn={..._e,...he};return x0(e,{tutorialProgress:Gn}),Gn})},[e]),Ln=K.useCallback((he,_e)=>rn({[he]:_e}),[rn]),Dt=K.useMemo(()=>({lessonsFor(he){const _e=new Set;for(const Gn of he)for(const qn of YT(Gn))_e.add(qn);return js.filter(Gn=>_e.has(Gn.id))},progress:Z,onMark:Ln}),[Z,Ln]),te=K.useCallback(he=>{O(!1),T(he),M(_e=>he>_e?he:_e),rn({[jz]:String(he)})},[rn]),ln=K.useCallback(()=>{if(Du(de))return;if(D<oe.length-1){J(_e=>_e+1);return}const he=Ut[Ut.indexOf(p)+1];he===void 0?O(!0):te(he)},[de,D,oe.length,p,te]),Jn=K.useCallback(()=>{if(D>0){J(_e=>_e-1);return}const he=Ut[Ut.indexOf(p)-1];he!==void 0&&te(he)},[D,p,te]),fn=se!==void 0&&(se.id===Gt||se.id in vp),fr=fn&&se!==void 0?QT[se.id]??[]:[];return c.jsxs("div",{className:fn?"shell shell--full":"shell",children:[c.jsxs("header",{className:"shell-header",children:[c.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[c.jsx("span",{className:"shell-brand",children:y(x.brand,u)}),c.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:y(x.home.designedBy,u)})]}),c.jsx("span",{className:"header-spacer"}),r!==void 0&&c.jsx(aa,{onClick:r,children:y(C5,u)}),g!==void 0&&c.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:c.jsx(bz,{lang:u,name:g.name,version:g.version,compact:!0,completion:{preparedByName:g.preparedByName,preparedByTitle:g.preparedByTitle},onSave:S,onSaveAs:E})}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[y(x.language,u),c.jsxs("select",{id:"wizard-lang",value:u,onChange:he=>f(he.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]}),c.jsx("button",{type:"button","data-wizard-logout":!0,onClick:m,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:y(x.home.logout,u)})]}),g!==void 0&&c.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[g.name,g.version!==void 0?` · v${g.version}`:""]}),c.jsx(w5,{current:p,lang:u,blocked:me,reached:j,onGo:te,onlyCurrent:p===1}),Yf[p]==="product"&&c.jsx(gz,{sectionId:Yf[p],rows:ne,current:{session:p,unitIndex:D},lang:u,onJump:i??(()=>{})}),c.jsxs("main",{className:"shell-main wizard-main",children:[_?c.jsx(O5,{lang:u,projection:F,onRestart:()=>te(1)}):fn?c.jsxs("div",{className:(se==null?void 0:se.id)===Gt?"rs-layout rs-layout--tree":"rs-layout","data-rs-layout":!0,children:[c.jsxs("div",{className:"wizard-form",children:[se!==void 0&&c.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":se.id,children:[c.jsx("h2",{children:y(se.title,u)}),c.jsxs("p",{className:"hint",children:[se.runtimeMinutes," ",y(x.unit.runtime,u)," ·"," ",y(Kf[on],u)]})]}),c.jsxs(Yo,{className:"wizard-card",children:[(se==null?void 0:se.id)===Gt?c.jsx(t5,{planId:e,lang:u,values:fe,onChange:(he,_e)=>W.setValue(he,_e),bundlingState:ee}):c.jsx(Or,{rows:Le,values:fe,filled:W.values,lang:u,violations:de,teaching:Dt,onChange:(he,_e)=>W.setValue(he,_e),onReset:he=>W.reset(he)}),Le.length===0&&(se==null?void 0:se.id)!==Gt&&c.jsx("p",{className:"hint",children:y(x.form.noUnitDrivers,u)})]}),c.jsx(gp,{drivers:$,values:fe,lang:u,violations:de,onChange:(he,_e)=>W.setValue(he,_e),onReset:he=>W.reset(he)}),(se==null?void 0:se.id)!==Gt&&c.jsx(zp,{lang:u,isFirst:p===Ut[0]&&D===0,isLast:p===Ut[Ut.length-1]&&D===oe.length-1,nextBlocked:Du(de),nextBlockedReason:y(x.nav.blocked,u),onPrevious:Jn,onNext:ln})]}),(se==null?void 0:se.id)===Gt&&c.jsx(l5,{bundling:ee.bundling,values:fe,lang:u}),c.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[(se==null?void 0:se.id)===Gt&&c.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:y(x.tree.tutorialHeading,u)}),fr.map(he=>c.jsx(x5,{topicId:he,lang:u},he)),(se==null?void 0:se.id)!==Gt&&c.jsx(ys,{lang:u,projection:F})]})]}):c.jsxs("div",{className:"wizard-form",children:[se!==void 0&&c.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":se.id,children:[c.jsx("h2",{children:y(se.title,u)}),c.jsxs("p",{className:"hint",children:[se.runtimeMinutes," ",y(x.unit.runtime,u)," ·"," ",y(Kf[on],u)]})]}),c.jsxs(Yo,{className:"wizard-card",children:[(se==null?void 0:se.id)===mp?c.jsx(y5,{planId:e,lang:u,values:fe,filled:W.values,violations:de,onChange:(he,_e)=>W.setValue(he,_e),onReset:he=>W.reset(he),bundlingState:ee,sessionDrivers:Ce}):c.jsx(Or,{rows:Le,values:fe,filled:W.values,lang:u,violations:de,teaching:Dt,onChange:(he,_e)=>W.setValue(he,_e),onReset:he=>W.reset(he)}),Le.length===0&&(se==null?void 0:se.id)!==Gt&&(se==null?void 0:se.id)!==mp&&c.jsx("p",{className:"hint",children:y(x.form.noUnitDrivers,u)})]}),c.jsx(gp,{drivers:$,values:fe,lang:u,violations:de,onChange:(he,_e)=>W.setValue(he,_e),onReset:he=>W.reset(he)}),c.jsx(zp,{lang:u,isFirst:p===Ut[0]&&D===0,isLast:p===Ut[Ut.length-1]&&D===oe.length-1,nextBlocked:Du(de),nextBlockedReason:y(x.nav.blocked,u),onPrevious:Jn,onNext:ln})]}),c.jsx("aside",{className:"wizard-summary","aria-label":y(x.a11y.summaryRegion,u),children:!fn&&c.jsx(ys,{lang:u,projection:F})})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:y(x.localFirst,u)})})]})}const Kf={todo:x.unit.todo,read:x.unit.read,done:x.unit.done};function ys({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return c.jsxs(Yo,{className:"summary-card",children:[c.jsx("h2",{children:y(x.summary.title,e)}),r!==null&&c.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[y(x.summary.error,e),": ",r]}),r===null&&t===null&&a&&c.jsx("p",{role:"status","aria-live":"polite",children:y(x.summary.computing,e)}),r===null&&t===null&&!a&&c.jsx("p",{role:"status","aria-live":"polite",children:y(x.summary.waiting,e)}),t!==null&&c.jsx(N5,{lang:e,result:t})]})}function N5({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:y(x.summary.revenue,e),value:Au(n.annual.revenue[0]??0,e)},{label:y(x.summary.grossProfit,e),value:Au(n.annual.grossProfit[0]??0,e)},{label:y(x.summary.ebitda,e),value:Au(n.annual.ebitda[0]??0,e)},{label:y(x.summary.cashTrough,e),value:Au(t,e)},{label:y(x.summary.runway,e),value:a>0?y(x.summary.months,e).replace("{n}",String(a)):y(x.summary.never,e)}];return c.jsx("dl",{className:"summary-rows",children:r.map(i=>c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:i.label}),c.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function O5({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return c.jsxs(Yo,{labelledBy:a,className:"wizard-card finish-card",children:[c.jsx("h2",{id:a,children:y(x.finish.title,e)}),c.jsx("p",{children:y(x.finish.lede,e)}),r!==null&&c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:y(x.summary.year,e)}),c.jsx("th",{scope:"col",children:y(x.summary.revenue,e)}),c.jsx("th",{scope:"col",children:y(x.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:y(x.summary.ebitda,e)})]})}),c.jsx("tbody",{children:r.annual.revenue.map((i,u)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(x.summary.yearN,e).replace("{n}",String(u+1))}),c.jsx("td",{className:"tabular",children:kf(r.annual.revenue[u]??0,e)}),c.jsx("td",{className:"tabular",children:kf(r.annual.grossProfit[u]??0,e)}),c.jsx("td",{className:"tabular",children:kf(r.annual.ebitda[u]??0,e)})]},u))})]})}),c.jsx("h3",{children:y(x.finish.nextSteps,e)}),c.jsxs("ul",{children:[c.jsx("li",{children:y(x.finish.step1,e)}),c.jsx("li",{children:y(x.finish.step2,e)}),c.jsx("li",{children:y(x.finish.step3,e)})]}),c.jsx(aa,{disabled:!0,hint:y(x.finish.exportPlaceholder,e),children:y(x.finish.exportPlaceholder,e)}),c.jsx(aa,{onClick:t,children:y(x.finish.restart,e)})]})}function fi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function jr(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function j5({values:e,lang:n,onBack:t,onLogout:a}){const r=w0({values:e}),i=r.result;return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:y(x.tools.simulation,n)}),c.jsx("span",{className:"header-spacer"}),c.jsx(aa,{onClick:t,children:y(x.home.backToMenu,n)}),a&&c.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:y(x.home.logout,n)})]}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:y(x.simulation.hint,n)}),c.jsx(ys,{lang:n,projection:r}),r.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[y(x.summary.error,n),": ",r.error]}),c.jsx("h2",{style:{marginTop:20},children:y(x.simulation.tableHeading,n)}),i!==null&&c.jsx(b2,{lang:n,result:i}),i===null&&c.jsx("p",{role:"status","aria-live":"polite",children:r.loading?y(x.summary.computing,n):y(x.summary.waiting,n)}),c.jsx("h2",{style:{marginTop:20},children:y(x.simulation.curves,n)}),i!==null&&c.jsx(x2,{lang:n,result:i})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:y(x.home.footer,n)})})]})}function b2({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return c.jsxs("div",{className:"wide-scroll",children:[c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:y(x.summary.year,e)}),c.jsx("th",{scope:"col",children:y(x.summary.revenue,e)}),c.jsx("th",{scope:"col",children:y(x.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:y(x.summary.ebitda,e)}),c.jsx("th",{scope:"col",children:y(x.simulation.cumCash,e)})]})}),c.jsx("tbody",{children:n.annual.revenue.map((a,r)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(x.summary.yearN,e).replace("{n}",String(r+1))}),c.jsx("td",{className:"tabular",children:jr(n.annual.revenue[r]??0,e)}),c.jsx("td",{className:"tabular",children:jr(n.annual.grossProfit[r]??0,e)}),c.jsx("td",{className:"tabular",children:jr(n.annual.ebitda[r]??0,e)}),c.jsx("td",{className:"tabular",children:jr(t(r),e)})]},r))})]}),c.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[y(x.summary.cashTrough,e),"：",fi(Math.min(...n.annual.cumCashflow),e)]})]})}function x2({lang:e,result:n}){const t=[{label:y(x.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:y(x.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:y(x.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:y(x.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,u=t.flatMap(p=>p.points),f=Math.min(...u),g=Math.max(...u)-f||1,S=(p,T)=>i+p/Math.max(1,T-1)*(a-2*i),E=p=>r-i-(p-f)/g*(r-2*i);return c.jsxs("div",{"data-curve-chart":!0,children:[c.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(p=>c.jsx("polyline",{points:p.points.map((T,j)=>`${S(j,p.points.length)},${E(T)}`).join(" "),fill:"none",stroke:p.color,strokeWidth:2},p.label))}),c.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(p=>c.jsx("span",{style:{color:p.color},children:p.label},p.label))})]})}const Ru=["l1","l2","l3"];function D5({plan:e,lang:n,onBack:t,section:a,onLogout:r}){const i=S0(dc,{progress:e.tutorialProgress,values:e.values}),u=w0({values:e.values}),f=fc.filter(p=>e.values[p.id]!==void 0),m=u.result,g=a===void 0,S=y(a===void 0?x.tools.reporting:x.reports[a],n),E=c.jsx("p",{role:"status","aria-live":"polite",children:u.loading?y(x.summary.computing,n):y(x.summary.waiting,n)});return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:S}),c.jsx("span",{className:"header-spacer"}),c.jsx(aa,{onClick:t,children:y(x.home.backToMenu,n)}),r&&c.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:y(x.home.logout,n)})]}),g&&c.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[c.jsx("h2",{children:y(x.reporting.infoHeading,n)}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reporting.planName,n)}),c.jsx("dd",{children:e.name!==""?e.name:y(x.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reporting.company,n)}),c.jsx("dd",{children:e.company?e.company:y(x.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reporting.preparedBy,n)}),c.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:y(x.reporting.notFilled,n)})]}),e.version!==void 0&&c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.version.label,n)}),c.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[c.jsx(ys,{lang:n,projection:u}),u.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[y(x.summary.error,n),": ",u.error]})]}),(g||a==="kpi")&&c.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[c.jsx("h2",{children:y(x.reporting.progressHeading,n)}),c.jsxs("p",{children:[y(x.home.totalProgress,n)," ",c.jsxs("strong",{children:[i.overallDone," / ",i.overallTotal]}),"（",i.overallPct,"%）"]})]}),g&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[c.jsx("h2",{children:y(x.reporting.figuresHeading,n)}),c.jsx(ys,{lang:n,projection:u}),u.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[y(x.summary.error,n),": ",u.error]})]}),a==="projection"&&c.jsxs(c.Fragment,{children:[c.jsx("h2",{style:{marginTop:20},children:y(x.simulation.tableHeading,n)}),m!==null?c.jsx(b2,{lang:n,result:m}):E,c.jsx("h2",{style:{marginTop:20},children:y(x.simulation.curves,n)}),m!==null&&c.jsx(x2,{lang:n,result:m})]}),a==="investment"&&c.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:m===null?E:c.jsxs(c.Fragment,{children:[c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reportMetrics.irr,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.irr===null?"—":`${(m.metrics.irr*100).toFixed(1)}%`})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reportMetrics.payback,n)}),c.jsx("dd",{className:"tabular",children:y(x.summary.months,n).replace("{n}",jr(m.metrics.paybackMonths,n))})]})]}),c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),Ru.map(p=>c.jsx("th",{scope:"col",children:p.toUpperCase()},p))]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(x.reportMetrics.npv,n)}),Ru.map(p=>c.jsx("td",{className:"tabular",children:fi(m.metrics.npv[p],n)},p))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(x.reportMetrics.ev,n)}),Ru.map(p=>c.jsx("td",{className:"tabular",children:fi(m.metrics.enterpriseValue[p],n)},p))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(x.reportMetrics.tvs,n)}),Ru.map(p=>c.jsx("td",{className:"tabular",children:`${(m.metrics.terminalValueShare[p]*100).toFixed(1)}%`},p))]})]})]})}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:y(x.reportMetrics.tiersHint,n)})]})}),a==="customers"&&c.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:m===null?E:c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),m.metrics.cac.map((p,T)=>c.jsx("th",{scope:"col",children:y(x.summary.yearN,n).replace("{n}",String(T+1))},T))]})}),c.jsx("tbody",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(x.reportMetrics.cac,n)}),m.metrics.cac.map((p,T)=>c.jsx("td",{className:"tabular",children:Number.isNaN(p)?"—":fi(p,n)},T))]})})]})}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reportMetrics.ltv,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.ltv===null?"—":fi(m.metrics.ltv,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reportMetrics.ltvToCac,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.ltvToCac===null?"—":m.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&c.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:m===null?E:c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.summary.runway,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.runwayMonths>0?y(x.summary.months,n).replace("{n}",jr(m.metrics.runwayMonths,n)):y(x.summary.never,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:y(x.reportMetrics.peakFunding,n)}),c.jsx("dd",{className:"tabular",children:fi(m.metrics.peakFunding,n)})]})]})}),g&&c.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[c.jsx("h2",{children:y(x.reporting.driversHeading,n)}),f.length===0?c.jsx("p",{children:y(x.reporting.noDrivers,n)}):c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:y(x.form.driverLabel,n)}),c.jsx("th",{scope:"col",children:y(x.summary.year,n)})]})}),c.jsx("tbody",{children:f.map(p=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:y(p.label,n)}),c.jsx("td",{className:"tabular",children:A5(e.values[p.id],n)})]},p.id))})]})})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:y(x.home.footer,n)})})]})}function A5(e,n){return typeof e=="number"?jr(e,n):String(e)}function R5(){const[e,n]=K.useState(null),[t,a]=K.useState(null),[r,i]=K.useState(null),[u,f]=K.useState(null),[m,g]=K.useState(void 0),S=()=>{(async()=>{const F=await ct(Wu);(F==null?void 0:F.blob)!==void 0&&typeof URL.createObjectURL=="function"?g(URL.createObjectURL(F.blob)):g(void 0)})()},[E,p]=K.useState(void 0),[T,j]=K.useState([]),[M,Z]=K.useState(!1),[C,_]=K.useState(()=>tT()),O=F=>{_(F),up(F),r!==null&&JE(r,F)},D="bp-session-v1",J=F=>(async()=>{try{i(F),Z(!1);const ce=await Rl(F),se=(ce==null?void 0:ce.role)==="admin";f(se?"admin":"user"),p(ce==null?void 0:ce.company),(ce==null?void 0:ce.lang)!==void 0&&ce.lang!==C&&(_(ce.lang),up(ce.lang)),await QE();const on=(await qa()).filter(Ze=>Ze.savedAt!==void 0&&(!Ze.owner||Ze.owner===F))[0]??await Uf(y(x.brand,(ce==null?void 0:ce.lang)??C),F,(ce==null?void 0:ce.company)!==void 0?ce.company:void 0);n(on),j(await qa()),Me(),S(),fe(se?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(D,JSON.stringify({username:F}))}catch(ce){a(ce instanceof Error?ce.message:String(ce))}})(),W=K.useRef(!1);K.useEffect(()=>{W.current||(W.current=!0,(async()=>{const F=localStorage.getItem(D);if(F===null)return;let ce="";try{ce=JSON.parse(F).username??""}catch{localStorage.removeItem(D);return}if(ce===""){localStorage.removeItem(D);return}if(await Rl(ce)===void 0){localStorage.removeItem(D);return}await J(ce)})())},[]);const ee=()=>{localStorage.removeItem(D),i(null),f(null),fe({kind:"menu"})},[ne,fe]=K.useState({kind:"menu"}),[oe,Ce]=K.useState({intro:!1,modules:{},handouts:{}}),Qe=async()=>{const F=await ct(n2)!==void 0,ce={};for(const Le of vs)ce[Le.id]=await ct(t2(Le.id))!==void 0;const se={};for(const Le of vs)se[Le.id]=await ct(Zl(Le.id))!==void 0;return{intro:F,modules:ce,handouts:se}},Me=()=>{Qe().then(Ce)},[$,ge]=K.useState(void 0),X=()=>{Zi("disclaimer").then(ge)},de=F=>{(async()=>{const ce=await ct(F);ce!==void 0&&b0(ce)})()},me=F=>{(async()=>{const ce=await ct(Zl(F));if((ce==null?void 0:ce.blob)!==void 0&&typeof URL.createObjectURL=="function"){const se=URL.createObjectURL(ce.blob),Le=document.createElement("a");Le.href=se,Le.download=`${F}.pdf`,document.body.appendChild(Le),Le.click(),Le.remove(),URL.revokeObjectURL(se)}})()},je=()=>{Me(),X(),S(),(async()=>{if(r!==null){const F=await Rl(r);p(F==null?void 0:F.company)}})()};return K.useEffect(()=>{Me(),X(),S()},[]),ne.kind==="admin"?c.jsx(XT,{lang:C,onBack:()=>fe({kind:"menu"}),onChanged:je,onLogout:ee}):r===null?c.jsx(nT,{lang:C,logoUrl:m,onSignedIn:F=>{J(F)}}):t!==null?c.jsxs("div",{className:"shell",children:[c.jsx("main",{className:"shell-main",children:c.jsx("p",{className:"msg-error",role:"alert",children:t})}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:x.localFirst.zh})})]}):e===null?c.jsx("div",{className:"shell",children:c.jsx("main",{className:"shell-main",children:c.jsx("p",{role:"status","aria-live":"polite",children:x.summary.computing.zh})})}):ne.kind==="wizard"?c.jsx(_5,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ne.target.session,initialUnit:ne.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},onSave:F=>{(async()=>{const ce=await x0(e.id,F!==void 0?{preparedByName:F.preparedByName,preparedByTitle:F.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});ce!==void 0&&n(ce)})()},onSaveAs:F=>{(async()=>{const ce=await GE(e,F);j(await qa()),n(ce)})()},onExit:()=>{(async()=>{const F=await ao(e.id);F!==void 0&&n(F),fe({kind:"menu"})})()},onJump:F=>{(async()=>{const ce=await ao(e.id);ce!==void 0&&n(ce),fe({kind:"wizard",target:F})})()},lang:C,onLangChange:O,onLogout:ee},`${String(ne.target.session)}:${String(ne.target.unitIndex)}`):ne.kind==="simulation"||ne.kind==="reporting"?ne.kind==="simulation"?c.jsx(j5,{values:e.values,lang:C,onBack:()=>fe({kind:"menu"}),onLogout:ee}):c.jsx(D5,{plan:e,lang:C,section:ne.section,onBack:()=>fe({kind:"menu"}),onLogout:ee}):c.jsx(GT,{progress:e.tutorialProgress,values:e.values,lang:C,onLangChange:O,companyName:E,userName:r??"",planOpened:M,isAdmin:u==="admin",logoUrl:m,onOpenItem:F=>fe({kind:"wizard",target:F}),onOpenTool:F=>fe({kind:F}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:T.filter(F=>F.savedAt!==void 0&&(!F.owner||F.owner===r)).map(F=>({id:F.id,name:F.name,version:F.version,updatedAt:F.updatedAt,versionFamilyId:F.versionFamilyId,versionNote:F.versionNote,preparedByName:F.preparedByName})),onLogout:ee,onSwitchPlan:F=>{(async()=>{const ce=await ao(F);ce!==void 0&&(n(ce),Z(!0))})()},onNewPlan:F=>{(async()=>{const ce=r!==null?await Rl(r):void 0,se=await Uf(F.name,r??void 0,ce==null?void 0:ce.company,{version:F.version.trim()!==""?F.version.trim():"0.0",versionNote:F.usage,preparedByName:F.completedBy,saved:!0});j(await qa()),n(se),Z(!0)})()},onDeletePlan:(F,ce)=>(async()=>{if(!await s2(r??"",ce))return!1;const Le=(e==null?void 0:e.id)===F;await IE(F);const on=await qa();if(j(on),Le){const Vn=on.filter(rn=>rn.savedAt!==void 0&&(!rn.owner||rn.owner===r))[0]??await Uf(y(x.brand,C),r??void 0,E!==void 0&&E!==""?E:void 0);n(Vn)}return!0})(),mediaHasVideo:oe,onPlayVideo:de,mediaHasHandout:oe.handouts,onOpenHandout:me,onOpenAdmin:()=>fe({kind:"admin"}),onOpenReport:F=>fe({kind:"reporting",section:F}),disclaimer:$})}typeof document<"u"&&T3(x3,document);const S2=document.getElementById("root");if(S2===null)throw new Error("main: #root is missing from index.html");b3.createRoot(S2).render(c.jsx(K.StrictMode,{children:c.jsx(R5,{})}));
