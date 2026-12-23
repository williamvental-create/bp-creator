var Ob=Object.defineProperty;var Nb=(e,n,t)=>n in e?Ob(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Jr=(e,n,t)=>Nb(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function t(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(r){if(r.ep)return;r.ep=!0;const l=t(r);fetch(r.href,l)}})();var J0=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Db(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var up={exports:{}},Co={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ab=Symbol.for("react.transitional.element"),jb=Symbol.for("react.fragment");function op(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:Ab,type:e,key:a,ref:n!==void 0?n:null,props:t}}Co.Fragment=jb;Co.jsx=op;Co.jsxs=op;up.exports=Co;var c=up.exports,cp={exports:{}},Se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zd=Symbol.for("react.transitional.element"),Rb=Symbol.for("react.portal"),Mb=Symbol.for("react.fragment"),Bb=Symbol.for("react.strict_mode"),Ub=Symbol.for("react.profiler"),Hb=Symbol.for("react.consumer"),Lb=Symbol.for("react.context"),Yb=Symbol.for("react.forward_ref"),qb=Symbol.for("react.suspense"),kb=Symbol.for("react.memo"),fp=Symbol.for("react.lazy"),Kb=Symbol.for("react.activity"),Pb=Symbol.for("react.view_transition"),W0=Symbol.iterator;function Ib(e){return e===null||typeof e!="object"?null:(e=W0&&e[W0]||e["@@iterator"],typeof e=="function"?e:null)}var dp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},hp=Object.assign,mp={};function Il(e,n,t){this.props=e,this.context=n,this.refs=mp,this.updater=t||dp}Il.prototype.isReactComponent={};Il.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Il.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function vp(){}vp.prototype=Il.prototype;function Xd(e,n,t){this.props=e,this.context=n,this.refs=mp,this.updater=t||dp}var Fd=Xd.prototype=new vp;Fd.constructor=Xd;hp(Fd,Il.prototype);Fd.isPureReactComponent=!0;var em=Array.isArray;function Tf(){}var Je={H:null,A:null,T:null,S:null},pp=Object.prototype.hasOwnProperty;function Jd(e,n,t){var a=t.ref;return{$$typeof:Zd,type:e,key:n,ref:a!==void 0?a:null,props:t}}function Gb(e,n){return Jd(e.type,n,e.props)}function Wd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Zd}function Vb(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var nm=/\/+/g;function Mc(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Vb(""+e.key):n.toString(36)}function $b(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Tf,Tf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function tl(e,n,t,a,r){var l=typeof e;(l==="undefined"||l==="boolean")&&(e=null);var u=!1;if(e===null)u=!0;else switch(l){case"bigint":case"string":case"number":u=!0;break;case"object":switch(e.$$typeof){case Zd:case Rb:u=!0;break;case fp:return u=e._init,tl(u(e._payload),n,t,a,r)}}if(u)return r=r(e),u=a===""?"."+Mc(e,0):a,em(r)?(t="",u!=null&&(t=u.replace(nm,"$&/")+"/"),tl(r,n,t,"",function(g){return g})):r!=null&&(Wd(r)&&(r=Gb(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(nm,"$&/")+"/")+u)),n.push(r)),1;u=0;var f=a===""?".":a+":";if(em(e))for(var m=0;m<e.length;m++)a=e[m],l=f+Mc(a,m),u+=tl(a,n,t,l,r);else if(m=Ib(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,l=f+Mc(a,m++),u+=tl(a,n,t,l,r);else if(l==="object"){if(typeof e.then=="function")return tl($b(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return u}function Fs(e,n,t){if(e==null)return e;var a=[],r=0;return tl(e,a,"","",function(l){return n.call(t,l,r++)}),a}function Qb(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var tm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function yp(e){var n=Je.T,t={};t.types=n!==null?n.types:null,Je.T=t;try{var a=e(),r=Je.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Tf,tm)}catch(l){tm(l)}finally{n!==null&&t.types!==null&&(n.types=t.types),Je.T=n}}function gp(e){var n=Je.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else yp(gp.bind(null,e))}var Zb={map:Fs,forEach:function(e,n,t){Fs(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Fs(e,function(){n++}),n},toArray:function(e){return Fs(e,function(n){return n})||[]},only:function(e){if(!Wd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Se.Activity=Kb;Se.Children=Zb;Se.Component=Il;Se.Fragment=Mb;Se.Profiler=Ub;Se.PureComponent=Xd;Se.StrictMode=Bb;Se.Suspense=qb;Se.ViewTransition=Pb;Se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Je;Se.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Je.H.useMemoCache(e)}};Se.addTransitionType=gp;Se.cache=function(e){return function(){return e.apply(null,arguments)}};Se.cacheSignal=function(){return null};Se.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=hp({},e.props),r=e.key;if(n!=null)for(l in n.key!==void 0&&(r=""+n.key),n)!pp.call(n,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&n.ref===void 0||(a[l]=n[l]);var l=arguments.length-2;if(l===1)a.children=t;else if(1<l){for(var u=Array(l),f=0;f<l;f++)u[f]=arguments[f+2];a.children=u}return Jd(e.type,r,a)};Se.createContext=function(e){return e={$$typeof:Lb,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Hb,_context:e},e};Se.createElement=function(e,n,t){var a,r={},l=null;if(n!=null)for(a in n.key!==void 0&&(l=""+n.key),n)pp.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){for(var f=Array(u),m=0;m<u;m++)f[m]=arguments[m+2];r.children=f}if(e&&e.defaultProps)for(a in u=e.defaultProps,u)r[a]===void 0&&(r[a]=u[a]);return Jd(e,l,r)};Se.createRef=function(){return{current:null}};Se.forwardRef=function(e){return{$$typeof:Yb,render:e}};Se.isValidElement=Wd;Se.lazy=function(e){return{$$typeof:fp,_payload:{_status:-1,_result:e},_init:Qb}};Se.memo=function(e,n){return{$$typeof:kb,type:e,compare:n===void 0?null:n}};Se.startTransition=yp;Se.unstable_useCacheRefresh=function(){return Je.H.useCacheRefresh()};Se.use=function(e){return Je.H.use(e)};Se.useActionState=function(e,n,t){return Je.H.useActionState(e,n,t)};Se.useCallback=function(e,n){return Je.H.useCallback(e,n)};Se.useContext=function(e){return Je.H.useContext(e)};Se.useDebugValue=function(){};Se.useDeferredValue=function(e,n){return Je.H.useDeferredValue(e,n)};Se.useEffect=function(e,n){return Je.H.useEffect(e,n)};Se.useEffectEvent=function(e){return Je.H.useEffectEvent(e)};Se.useId=function(){return Je.H.useId()};Se.useImperativeHandle=function(e,n,t){return Je.H.useImperativeHandle(e,n,t)};Se.useInsertionEffect=function(e,n){return Je.H.useInsertionEffect(e,n)};Se.useLayoutEffect=function(e,n){return Je.H.useLayoutEffect(e,n)};Se.useMemo=function(e,n){return Je.H.useMemo(e,n)};Se.useOptimistic=function(e,n){return Je.H.useOptimistic(e,n)};Se.useReducer=function(e,n,t){return Je.H.useReducer(e,n,t)};Se.useRef=function(e){return Je.H.useRef(e)};Se.useState=function(e){return Je.H.useState(e)};Se.useSyncExternalStore=function(e,n,t){return Je.H.useSyncExternalStore(e,n,t)};Se.useTransition=function(){return Je.H.useTransition()};Se.version="19.3.1";cp.exports=Se;var $=cp.exports,bp={exports:{}},_o={},xp={exports:{}},Sp={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(ne,pe){var k=ne.length;ne.push(pe);e:for(;0<k;){var F=k-1>>>1,xe=ne[F];if(0<r(xe,pe))ne[F]=pe,ne[k]=xe,k=F;else break e}}function t(ne){return ne.length===0?null:ne[0]}function a(ne){if(ne.length===0)return null;var pe=ne[0],k=ne.pop();if(k!==pe){ne[0]=k;e:for(var F=0,xe=ne.length,ze=xe>>>1;F<ze;){var ln=2*(F+1)-1,hn=ne[ln],on=ln+1,an=ne[on];if(0>r(hn,k))on<xe&&0>r(an,hn)?(ne[F]=an,ne[on]=k,F=on):(ne[F]=hn,ne[ln]=k,F=ln);else if(on<xe&&0>r(an,k))ne[F]=an,ne[on]=k,F=on;else break e}}return pe}function r(ne,pe){var k=ne.sortIndex-pe.sortIndex;return k!==0?k:ne.id-pe.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var l=performance;e.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();e.unstable_now=function(){return u.now()-f}}var m=[],g=[],S=1,w=null,p=3,z=!1,A=!1,D=!1,Q=!1,_=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function M(ne){for(var pe=t(g);pe!==null;){if(pe.callback===null)a(g);else if(pe.startTime<=ne)a(g),pe.sortIndex=pe.expirationTime,n(m,pe);else break;pe=t(g)}}function X(ne){if(D=!1,M(ne),!A)if(t(m)!==null)A=!0,J||(J=!0,Ue());else{var pe=t(g);pe!==null&&Gn(X,pe.startTime-ne)}}var J=!1,Z=-1,te=5,we=-1;function oe(){return Q?!0:!(e.unstable_now()-we<te)}function Me(){if(Q=!1,J){var ne=e.unstable_now();we=ne;var pe=!0;try{e:{A=!1,D&&(D=!1,C(Z),Z=-1),z=!0;var k=p;try{n:{for(M(ne),w=t(m);w!==null&&!(w.expirationTime>ne&&oe());){var F=w.callback;if(typeof F=="function"){w.callback=null,p=w.priorityLevel;var xe=F(w.expirationTime<=ne);if(ne=e.unstable_now(),typeof xe=="function"){w.callback=xe,M(ne),pe=!0;break n}w===t(m)&&a(m),M(ne)}else a(m);w=t(m)}if(w!==null)pe=!0;else{var ze=t(g);ze!==null&&Gn(X,ze.startTime-ne),pe=!1}}break e}finally{w=null,p=k,z=!1}pe=void 0}}finally{pe?Ue():J=!1}}}var Ue;if(typeof N=="function")Ue=function(){N(Me)};else if(typeof MessageChannel<"u"){var He=new MessageChannel,en=He.port2;He.port1.onmessage=Me,Ue=function(){en.postMessage(null)}}else Ue=function(){_(Me,0)};function Gn(ne,pe){Z=_(function(){ne(e.unstable_now())},pe)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ne){ne.callback=null},e.unstable_forceFrameRate=function(ne){0>ne||125<ne?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<ne?Math.floor(1e3/ne):5},e.unstable_getCurrentPriorityLevel=function(){return p},e.unstable_next=function(ne){switch(p){case 1:case 2:case 3:var pe=3;break;default:pe=p}var k=p;p=pe;try{return ne()}finally{p=k}},e.unstable_requestPaint=function(){Q=!0},e.unstable_runWithPriority=function(ne,pe){switch(ne){case 1:case 2:case 3:case 4:case 5:break;default:ne=3}var k=p;p=ne;try{return pe()}finally{p=k}},e.unstable_scheduleCallback=function(ne,pe,k){var F=e.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?F+k:F):k=F,ne){case 1:var xe=-1;break;case 2:xe=250;break;case 5:xe=1073741823;break;case 4:xe=1e4;break;default:xe=5e3}return xe=k+xe,ne={id:S++,callback:pe,priorityLevel:ne,startTime:k,expirationTime:xe,sortIndex:-1},k>F?(ne.sortIndex=k,n(g,ne),t(m)===null&&ne===t(g)&&(D?(C(Z),Z=-1):D=!0,Gn(X,k-F))):(ne.sortIndex=xe,n(m,ne),A||z||(A=!0,J||(J=!0,Ue()))),ne},e.unstable_shouldYield=oe,e.unstable_wrapCallback=function(ne){var pe=p;return function(){var k=p;p=pe;try{return ne.apply(this,arguments)}finally{p=k}}}})(Sp);xp.exports=Sp;var Xb=xp.exports,wp={exports:{}},Ln={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fb=$;function Ep(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ca(){}var Pn={d:{f:Ca,r:function(){throw Error(Ep(522))},D:Ca,C:Ca,L:Ca,m:Ca,X:Ca,S:Ca,M:Ca},p:0,findDOMNode:null},Jb=Symbol.for("react.portal"),Wb=Symbol.for("react.recoverable"),am=Symbol.for("react.optimistic_key");function ex(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jb,key:a==null?null:a===am?am:""+a,children:e,containerInfo:n,implementation:t}}var Oi=Fb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Oo(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Pn;Ln.browser=function(e){return{$$typeof:Wb,_reason:e}};Ln.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Ep(299));return ex(e,n,null,t)};Ln.flushSync=function(e){var n=Oi.T,t=Pn.p;try{if(Oi.T=null,Pn.p=2,e)return e()}finally{Oi.T=n,Pn.p=t,Pn.d.f()}};Ln.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,Pn.d.C(e,n))};Ln.prefetchDNS=function(e){typeof e=="string"&&Pn.d.D(e)};Ln.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Oo(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,l=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?Pn.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:l}):t==="script"&&Pn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:l,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Ln.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Oo(n.as,n.crossOrigin);Pn.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&Pn.d.M(e)};Ln.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Oo(t,n.crossOrigin);Pn.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Ln.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Oo(n.as,n.crossOrigin);Pn.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else Pn.d.m(e)};Ln.requestFormReset=function(e){Pn.d.r(e)};Ln.unstable_batchedUpdates=function(e,n){return e(n)};Ln.useFormState=function(e,n,t){return Oi.H.useFormState(e,n,t)};Ln.useFormStatus=function(){return Oi.H.useHostTransitionStatus()};Ln.version="19.3.1";function Tp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Tp)}catch(e){console.error(e)}}Tp(),wp.exports=Ln;var nx=wp.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sn=Xb,zp=$,tx=nx;function K(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Cp(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function cs(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function _p(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Op(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function rm(e){if(cs(e)!==e)throw Error(K(188))}function ax(e){var n=e.alternate;if(!n){if(n=cs(e),n===null)throw Error(K(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var l=r.alternate;if(l===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===l.child){for(l=r.child;l;){if(l===t)return rm(r),e;if(l===a)return rm(r),n;l=l.sibling}throw Error(K(188))}if(t.return!==a.return)t=r,a=l;else{for(var u=!1,f=r.child;f;){if(f===t){u=!0,t=r,a=l;break}if(f===a){u=!0,a=r,t=l;break}f=f.sibling}if(!u){for(f=l.child;f;){if(f===t){u=!0,t=l,a=r;break}if(f===a){u=!0,a=l,t=r;break}f=f.sibling}if(!u)throw Error(K(189))}}if(t.alternate!==a)throw Error(K(190))}if(t.tag!==3)throw Error(K(188));return t.stateNode.current===t?e:n}function Np(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Np(e),n!==null)return n;e=e.sibling}return null}function Jn(e,n,t,a,r,l){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,l)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&Jn(e.child,n,t,a,r,l))return!0;e=e.sibling}return!1}function kr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function lm(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Dp(e){var n=[null,null],t=kr(e);return t===null||Ap(n,e,t.child,{foundSelf:!1}),n}function Ap(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Ap(e,n,t.child,a))return!0;t=t.sibling}return!1}function xn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(K(559))}}var sl=null,zf=null;function rx(e,n,t){return e===t?!0:e===n?(sl=e,!0):!1}function lx(e,n,t){return e===t?(zf=e,!1):e===n?(zf!==null&&(sl=e),!0):!1}function im(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Cf(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var l=n;l;l=t(l))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var Qe=Object.assign,ix=Symbol.for("react.element"),Js=Symbol.for("react.transitional.element"),Si=Symbol.for("react.portal"),ul=Symbol.for("react.fragment"),jp=Symbol.for("react.strict_mode"),_f=Symbol.for("react.profiler"),Rp=Symbol.for("react.consumer"),kt=Symbol.for("react.context"),eh=Symbol.for("react.forward_ref"),Of=Symbol.for("react.suspense"),Nf=Symbol.for("react.suspense_list"),nh=Symbol.for("react.memo"),Aa=Symbol.for("react.lazy"),Df=Symbol.for("react.activity"),sx=Symbol.for("react.legacy_hidden"),ux=Symbol.for("react.memo_cache_sentinel"),Af=Symbol.for("react.view_transition"),ox=Symbol.for("react.recoverable"),sm=Symbol.iterator;function di(e){return e===null||typeof e!="object"?null:(e=sm&&e[sm]||e["@@iterator"],typeof e=="function"?e:null)}var cx=Symbol.for("react.client.reference");function jf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===cx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ul:return"Fragment";case _f:return"Profiler";case jp:return"StrictMode";case Of:return"Suspense";case Nf:return"SuspenseList";case Df:return"Activity";case Af:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Si:return"Portal";case kt:return e.displayName||"Context";case Rp:return(e._context.displayName||"Context")+".Consumer";case eh:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case nh:return n=e.displayName||null,n!==null?n:jf(e.type)||"Memo";case Aa:n=e._payload,e=e._init;try{return jf(e(n))}catch{}}return null}var wi=Array.isArray,ge=zp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ye=tx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,zr={pending:!1,data:null,method:null,action:null},Rf=[],ol=-1;function Zt(e){return{current:e}}function An(e){0>ol||(e.current=Rf[ol],Rf[ol]=null,ol--)}function We(e,n){ol++,Rf[ol]=e.current,e.current=n}var Gt=Zt(null),Vi=Zt(null),ka=Zt(null),Iu=Zt(null);function Gu(e,n){switch(We(ka,n),We(Vi,e),We(Gt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?xv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=xv(n),e=ng(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}An(Gt),We(Gt,e)}function Nl(){An(Gt),An(Vi),An(ka)}function Mf(e){var n=e.memoizedState;n!==null&&(Yl._currentValue=n.memoizedState,We(Iu,e)),n=Gt.current;var t=ng(n,e.type);n!==t&&(We(Vi,e),We(Gt,t))}function Vu(e){Vi.current===e&&(An(Gt),An(Vi)),Iu.current===e&&(An(Iu),Yl._currentValue=zr)}var Bc,um;function Oa(e){if(Bc===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Bc=n&&n[1]||"",um=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Bc+e+um}var Uc=!1;function Hc(e,n){if(!e||Uc)return"";Uc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var w=function(){throw Error()};if(Object.defineProperty(w.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(w,[])}catch(A){var p=A}Reflect.construct(e,[],w)}else{try{w.call()}catch(A){p=A}w=!1;try{var z=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),w=!0,new e}finally{w&&(z!==void 0?Object.defineProperty(e.prototype,"props",z):delete e.prototype.props)}}}else{try{throw Error()}catch(A){p=A}(w=e())&&typeof w.catch=="function"&&w.catch(function(){})}}catch(A){if(A&&p&&typeof A.stack=="string")return[A.stack,p.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var l=a.DetermineComponentFrameRoot(),u=l[0],f=l[1];if(u&&f){var m=u.split(`
`),g=f.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<g.length&&!g[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===g.length)for(a=m.length-1,r=g.length-1;1<=a&&0<=r&&m[a]!==g[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==g[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==g[r]){var S=`
`+m[a].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=a&&0<=r);break}}}finally{Uc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Oa(t):""}function fx(e,n){switch(e.tag){case 26:case 27:case 5:return Oa(e.type);case 16:return Oa("Lazy");case 13:return e.child!==n&&n!==null?Oa("Suspense Fallback"):Oa("Suspense");case 19:return Oa("SuspenseList");case 0:case 15:return Hc(e.type,!1);case 11:return Hc(e.type.render,!1);case 1:return Hc(e.type,!0);case 31:return Oa("Activity");case 30:return Oa("ViewTransition");default:return""}}function om(e){try{var n="",t=null;do n+=fx(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Bf=Object.prototype.hasOwnProperty,th=Sn.unstable_scheduleCallback,Lc=Sn.unstable_cancelCallback,dx=Sn.unstable_shouldYield,hx=Sn.unstable_requestPaint,st=Sn.unstable_now,mx=Sn.unstable_getCurrentPriorityLevel,Mp=Sn.unstable_ImmediatePriority,Bp=Sn.unstable_UserBlockingPriority,$u=Sn.unstable_NormalPriority,vx=Sn.unstable_LowPriority,Up=Sn.unstable_IdlePriority,px=Sn.log,yx=Sn.unstable_setDisableYieldValue,fs=null,ut=null;function Ba(e){if(typeof px=="function"&&yx(e),ut&&typeof ut.setStrictMode=="function")try{ut.setStrictMode(fs,e)}catch{}}var ot=Math.clz32?Math.clz32:xx,gx=Math.log,bx=Math.LN2;function xx(e){return e>>>=0,e===0?32:31-(gx(e)/bx|0)|0}var Ws=256,eu=262144,nu=4194304;function br(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function No(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,l=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~l,a!==0?r=br(a):(u&=f,u!==0?r=br(u):t||(t=f&~e,t!==0&&(r=br(t))))):(f=a&~l,f!==0?r=br(f):u!==0?r=br(u):t||(t=a&~e,t!==0&&(r=br(t)))),r===0?0:n!==0&&n!==r&&!(n&l)&&(l=r&-r,t=n&-n,l>=t||l===32&&(t&4194048)!==0)?n:r}function ds(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Hp(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-ot(t),r=1<<a;n|=e[a],t&=~r}return n}function Sx(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Lp(){var e=nu;return nu<<=1,!(nu&62914560)&&(nu=4194304),e}function Yc(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function hs(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wx(e,n,t,a,r,l){var u=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,g=e.hiddenUpdates;for(t=u&~t;0<t;){var S=31-ot(t),w=1<<S;f[S]=0,m[S]=-1;var p=g[S];if(p!==null)for(g[S]=null,S=0;S<p.length;S++){var z=p[S];z!==null&&(z.lane&=-536870913)}t&=~w}a!==0&&Yp(e,a,0),l!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=l&~(u&~n))}function Yp(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-ot(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function qp(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-ot(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function kp(e,n){var t=n&-n;return t=t&42?1:ah(t),t&(e.suspendedLanes|n)?0:t}function ah(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function rh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Kp(){var e=Ye.p;return e!==0?e:(e=window.event,e===void 0?32:wg(e.type))}function cm(e,n){var t=Ye.p;try{return Ye.p=e,n()}finally{Ye.p=t}}var ma=Math.random().toString(36).slice(2),Nn="__reactFiber$"+ma,Wn="__reactProps$"+ma,Gl="__reactContainer$"+ma,fm="__reactEvents$"+ma,Ex="__reactListeners$"+ma,Tx="__reactHandles$"+ma,dm="__reactResources$"+ma,ms="__reactMarker$"+ma,Qu="__reactLoad$"+ma;function Do(e){delete e[Nn],delete e[Wn],delete e[Ex],delete e[Tx]}function wr(e){var n;if(n=e[Nn])return n;for(var t=e.parentNode;t;){if(n=t[Gl]||t[Nn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Ov(e);e!==null;){if(t=e[Nn])return t;e=Ov(e)}return n}e=t,t=e.parentNode}return null}function Vl(e){if(e=e[Nn]||e[Gl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Ei(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(K(33))}function bl(e){var n=e[dm];return n||(n=e[dm]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function zn(e){e[ms]=!0}function Pp(e){e[Qu]=void 0}var Ip=new Set,Gp={};function Kr(e,n){Dl(e,n),Dl(e+"Capture",n)}function Dl(e,n){for(Gp[e]=n,e=0;e<n.length;e++)Ip.add(n[e])}var zx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),hm={},mm={};function Cx(e){return Bf.call(mm,e)?!0:Bf.call(hm,e)?!1:zx.test(e)?mm[e]=!0:(hm[e]=!0,!1)}var Be=!1;function vm(){var e=Be;return Be=!1,e}function wu(e,n,t){if(Cx(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function tu(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function na(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function at(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Vp(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function _x(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,l=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(u){t=""+u,l.call(this,u)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Uf(e){if(!e._valueTracker){var n=Vp(e)?"checked":"value";e._valueTracker=_x(e,n,""+e[n])}}function $p(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Vp(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Ox=/[\n"\\]/g;function bt(e){return e.replace(Ox,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Hf(e,n,t,a,r,l,u,f){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),n!=null?u==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+at(n)):e.value!==""+at(n)&&(e.value=""+at(n)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),n!=null?u==="number"&&e.value==n?qc(e,at(e.value)):qc(e,at(n)):t!=null?qc(e,at(t)):a!=null&&e.removeAttribute("value"),r==null&&l!=null&&(e.defaultChecked=!!l),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+at(f):e.removeAttribute("name")}function Qp(e,n,t,a,r,l,u,f){if(l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.type=l),n!=null||t!=null){if(!(l!=="submit"&&l!=="reset"||n!=null)){Uf(e);return}t=t!=null?""+at(t):"",n=n!=null?""+at(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u),Uf(e)}function qc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function xl(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+at(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Zp(e,n,t){if(n!=null&&(n=""+at(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+at(t):""}function Xp(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(K(92));if(wi(a)){if(1<a.length)throw Error(K(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=at(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Uf(e)}function Al(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Nx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Nx.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Fp(e,n,t){if(n!=null&&typeof n!="object")throw Error(K(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Be=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(pm(e,r,a),Be=!0)}else for(var l in n)n.hasOwnProperty(l)&&pm(e,l,n[l])}function lh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ax=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Eu(e){return Ax.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Kt(){}var Lf=null;function ih(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var cl=null,Sl=null;function ym(e){var n=Vl(e);if(n&&(e=n.stateNode)){var t=e[Wn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Hf(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+bt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[Wn]||null;if(!r)throw Error(K(90));Hf(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&$p(a)}break e;case"textarea":Zp(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&xl(e,!!t.multiple,n,!1)}}}var kc=!1;function Jp(e,n,t){if(kc)return e(n,t);kc=!0;try{var a=e(n);return a}finally{if(kc=!1,(cl!==null||Sl!==null)&&(Io(),cl&&(n=cl,e=Sl,Sl=cl=null,ym(n),e)))for(n=0;n<e.length;n++)ym(e[n])}}function $i(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Wn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(K(231,n,typeof t));return t}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yf=!1;if(ua)try{var hi={};Object.defineProperty(hi,"passive",{get:function(){Yf=!0}}),window.addEventListener("test",hi,hi),window.removeEventListener("test",hi,hi)}catch{Yf=!1}var Ua=null,sh=null,Tu=null;function Wp(){if(Tu)return Tu;var e,n=sh,t=n.length,a,r="value"in Ua?Ua.value:Ua.textContent,l=r.length;for(e=0;e<t&&n[e]===r[e];e++);var u=t-e;for(a=1;a<=u&&n[t-a]===r[l-a];a++);return Tu=r.slice(e,1<a?1-a:void 0)}function zu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function au(){return!0}function gm(){return!1}function In(e){function n(t,a,r,l,u){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=l,this.target=u,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(l):l[f]);return this.isDefaultPrevented=(l.defaultPrevented!=null?l.defaultPrevented:l.returnValue===!1)?au:gm,this.isPropagationStopped=gm,this}return Qe(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=au)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=au)},persist:function(){},isPersistent:au}),n}var ar={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ao=In(ar),vs=Qe({},ar,{view:0,detail:0}),jx=In(vs),Kc,Pc,mi,jo=Qe({},vs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:uh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==mi&&(mi&&e.type==="mousemove"?(Kc=e.screenX-mi.screenX,Pc=e.screenY-mi.screenY):Pc=Kc=0,mi=e),Kc)},movementY:function(e){return"movementY"in e?e.movementY:Pc}}),bm=In(jo),Rx=Qe({},jo,{dataTransfer:0}),Mx=In(Rx),Bx=Qe({},vs,{relatedTarget:0}),Ic=In(Bx),Ux=Qe({},ar,{animationName:0,elapsedTime:0,pseudoElement:0}),Hx=In(Ux),Lx=Qe({},ar,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Yx=In(Lx),qx=Qe({},ar,{data:0}),xm=In(qx),kx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Kx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Px={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ix(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Px[e])?!!n[e]:!1}function uh(){return Ix}var Gx=Qe({},vs,{key:function(e){if(e.key){var n=kx[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=zu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Kx[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:uh,charCode:function(e){return e.type==="keypress"?zu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?zu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vx=In(Gx),$x=Qe({},jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sm=In($x),Qx=Qe({},ar,{submitter:0}),Zx=In(Qx),Xx=Qe({},vs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:uh}),Fx=In(Xx),Jx=Qe({},ar,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wx=In(Jx),eS=Qe({},jo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),nS=In(eS),tS=Qe({},ar,{newState:0,oldState:0,source:0}),aS=In(tS),rS=[9,13,27,32],oh=ua&&"CompositionEvent"in window,Ni=null;ua&&"documentMode"in document&&(Ni=document.documentMode);var lS=ua&&"TextEvent"in window&&!Ni,ey=ua&&(!oh||Ni&&8<Ni&&11>=Ni),wm=" ",Em=!1;function ny(e,n){switch(e){case"keyup":return rS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ty(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var fl=!1;function iS(e,n){switch(e){case"compositionend":return ty(n);case"keypress":return n.which!==32?null:(Em=!0,wm);case"textInput":return e=n.data,e===wm&&Em?null:e;default:return null}}function sS(e,n){if(fl)return e==="compositionend"||!oh&&ny(e,n)?(e=Wp(),Tu=sh=Ua=null,fl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ey&&n.locale!=="ko"?null:n.data;default:return null}}var uS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!uS[e.type]:n==="textarea"}function ay(e,n,t,a){cl?Sl?Sl.push(a):Sl=[a]:cl=a,n=yo(n,"onChange"),0<n.length&&(t=new Ao("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Di=null,Qi=null;function oS(e){J1(e,0)}function Ro(e){var n=Ei(e);if($p(n))return e}function zm(e,n){if(e==="change")return n}var ry=!1;if(ua){var Gc;if(ua){var Vc="oninput"in document;if(!Vc){var Cm=document.createElement("div");Cm.setAttribute("oninput","return;"),Vc=typeof Cm.oninput=="function"}Gc=Vc}else Gc=!1;ry=Gc&&(!document.documentMode||9<document.documentMode)}function _m(){Di&&(Di.detachEvent("onpropertychange",ly),Qi=Di=null)}function ly(e){if(e.propertyName==="value"&&Ro(Qi)){var n=[];ay(n,Qi,e,ih(e)),Jp(oS,n)}}function cS(e,n,t){e==="focusin"?(_m(),Di=n,Qi=t,Di.attachEvent("onpropertychange",ly)):e==="focusout"&&_m()}function fS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ro(Qi)}function dS(e,n){if(e==="click")return Ro(n)}function hS(e,n){if(e==="input"||e==="change")return Ro(n)}function mS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var ft=typeof Object.is=="function"?Object.is:mS;function Zi(e,n){if(ft(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!Bf.call(n,r)||!ft(e[r],n[r]))return!1}return!0}function qf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Om(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Nm(e,n){var t=Om(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Om(t)}}function iy(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?iy(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function sy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=qf(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=qf(e.document)}return n}function ch(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var vS=ua&&"documentMode"in document&&11>=document.documentMode,dl=null,kf=null,Ai=null,Kf=!1;function Dm(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Kf||dl==null||dl!==qf(a)||(a=dl,"selectionStart"in a&&ch(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ai&&Zi(Ai,a)||(Ai=a,a=yo(kf,"onSelect"),0<a.length&&(n=new Ao("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=dl)))}function yr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var hl={animationend:yr("Animation","AnimationEnd"),animationiteration:yr("Animation","AnimationIteration"),animationstart:yr("Animation","AnimationStart"),transitionrun:yr("Transition","TransitionRun"),transitionstart:yr("Transition","TransitionStart"),transitioncancel:yr("Transition","TransitionCancel"),transitionend:yr("Transition","TransitionEnd")},$c={},uy={};ua&&(uy=document.createElement("div").style,"AnimationEvent"in window||(delete hl.animationend.animation,delete hl.animationiteration.animation,delete hl.animationstart.animation),"TransitionEvent"in window||delete hl.transitionend.transition);function Pr(e){if($c[e])return $c[e];if(!hl[e])return e;var n=hl[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in uy)return $c[e]=n[t];return e}var oy=Pr("animationend"),cy=Pr("animationiteration"),fy=Pr("animationstart"),pS=Pr("transitionrun"),yS=Pr("transitionstart"),gS=Pr("transitioncancel"),dy=Pr("transitionend"),hy=new Map,Pf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Pf.push("scrollEnd");function At(e,n){hy.set(e,n),Kr(n,[e])}var bS=0;function oa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Dt.identifierPrefix;var t=bS++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Am(e){if(e==null||typeof e=="string")return e;var n=null,t=Ol;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function va(e,n){return e=Am(e),n=Am(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Zu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},pt=[],ml=0,fh=0;function Mo(){for(var e=ml,n=fh=ml=0;n<e;){var t=pt[n];pt[n++]=null;var a=pt[n];pt[n++]=null;var r=pt[n];pt[n++]=null;var l=pt[n];if(pt[n++]=null,a!==null&&r!==null){var u=a.pending;u===null?r.next=r:(r.next=u.next,u.next=r),a.pending=r}l!==0&&my(t,r,l)}}function Bo(e,n,t,a){pt[ml++]=e,pt[ml++]=n,pt[ml++]=t,pt[ml++]=a,fh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function dh(e,n,t,a){return Bo(e,n,t,a),Xu(e)}function Ir(e,n){return Bo(e,null,null,n),Xu(e)}function my(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,l=e.return;l!==null;)l.childLanes|=t,a=l.alternate,a!==null&&(a.childLanes|=t),l.tag===22&&(e=l.stateNode,e===null||e._visibility&1||(r=!0)),e=l,l=l.return;return e.tag===3?(l=e.stateNode,r&&n!==null&&(r=31-ot(t),e=l.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),l):null}function Xu(e){if(50<ki)throw ki=0,Bu=null,Error(K(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var vl={};function xS(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(e,n,t,a){return new xS(e,n,t,a)}function hh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ia(e,n){var t=e.alternate;return t===null?(t=Xn(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function vy(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Cu(e,n,t,a,r,l){var u=0;if(a=e,typeof a=="function")hh(a)&&(u=1);else if(typeof a=="string")u=Qw(e,t,Gt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Df:return e=Xn(31,t,n,r),e.elementType=Df,e.lanes=l,e;case ul:return Cr(t.children,r,l,n);case jp:u=8,r|=24;break;case _f:return e=Xn(12,t,n,r|2),e.elementType=_f,e.lanes=l,e;case Of:return e=Xn(13,t,n,r),e.elementType=Of,e.lanes=l,e;case Nf:return e=Xn(19,t,n,r),e.elementType=Nf,e.lanes=l,e;case sx:case Af:return e=r|32,e=Xn(30,t,n,e),e.elementType=Af,e.lanes=l,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case kt:u=10;break e;case Rp:u=9;break e;case eh:u=11;break e;case nh:u=14;break e;case Aa:u=16,a=null;break e}u=29,t=Error(K(130,e===null?"null":typeof e,"")),a=null}return n=Xn(u,t,n,r),n.elementType=e,n.type=a,n.lanes=l,n}function Cr(e,n,t,a){return e=Xn(7,e,a,n),e.lanes=t,e}function Qc(e,n,t){return e=Xn(6,e,null,n),e.lanes=t,e}function py(e){var n=Xn(18,null,null,0);return n.stateNode=e,n}function Zc(e,n,t){return n=Xn(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var jm=new WeakMap;function xt(e,n){if(typeof e=="object"&&e!==null){var t=jm.get(e);return t!==void 0?t:(n={value:e,source:n,stack:om(n)},jm.set(e,n),n)}return{value:e,source:n,stack:om(n)}}var pl=[],yl=0,Fu=null,Xi=0,yt=[],gt=0,Fa=null,Pt=1,It="";function aa(e,n){pl[yl++]=Xi,pl[yl++]=Fu,Fu=e,Xi=n}function yy(e,n,t){yt[gt++]=Pt,yt[gt++]=It,yt[gt++]=Fa,Fa=e;var a=Pt;e=It;var r=32-ot(a)-1;a&=~(1<<r),t+=1;var l=32-ot(n)+r;if(30<l){var u=r-r%5;l=(a&(1<<u)-1).toString(32),a>>=u,r-=u,Pt=1<<32-ot(n)+r|t<<r|a,It=l+e}else Pt=1<<l|t<<r|a,It=e}function Uo(e){e.return!==null&&(aa(e,1),yy(e,1,0))}function mh(e){for(;e===Fu;)Fu=pl[--yl],pl[yl]=null,Xi=pl[--yl],pl[yl]=null;for(;e===Fa;)Fa=yt[--gt],yt[gt]=null,It=yt[--gt],yt[gt]=null,Pt=yt[--gt],yt[gt]=null}function gy(e,n){yt[gt++]=Pt,yt[gt++]=It,yt[gt++]=Fa,Pt=n.id,It=n.overflow,Fa=e}var Cn=null,Fe=null,_e=!1,Ka=null,St=!1,If=Error(K(519));function Ja(e){var n=Error(K(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fi(xt(n,e)),If}function Rm(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Nn]=e,n[Wn]=a,t){case"dialog":Oe("cancel",n),Oe("close",n);break;case"iframe":case"object":case"embed":Oe("load",n);break;case"video":case"audio":for(t=0;t<ns.length;t++)Oe(ns[t],n);break;case"source":Oe("error",n);break;case"img":case"image":case"link":Oe("error",n),Oe("load",n);break;case"details":Oe("toggle",n);break;case"input":Oe("invalid",n),Qp(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Oe("invalid",n);break;case"textarea":Oe("invalid",n),Xp(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||eg(n.textContent,t)?(a.popover!=null&&(Oe("beforetoggle",n),Oe("toggle",n)),a.onScroll!=null&&Oe("scroll",n),a.onScrollEnd!=null&&Oe("scrollend",n),a.onClick!=null&&(n.onclick=Kt),n=!0):n=!1,n||Ja(e,!0)}function Ju(e){for(Cn=e.return;Cn;)switch(Cn.tag){case 5:case 31:case 13:St=!1;return;case 27:case 3:St=!0;return;default:Cn=Cn.return}}function Wr(e){if(e!==Cn)return!1;if(!_e)return Ju(e),_e=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Od(e.type,e.memoizedProps)),t=!t),t&&Fe&&Ja(e),Ju(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Fe=_v(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Fe=_v(e)}else n===27?(n=Fe,rr(e.type)?(e=jd,jd=null,Fe=e):Fe=n):Fe=Cn?wt(e.stateNode.nextSibling):null;return!0}function jr(){Fe=Cn=null,_e=!1}function Xc(){var e=Ka;return e!==null&&(Qn===null?Qn=e:Qn.push.apply(Qn,e),Ka=null),e}function Fi(e){Ka===null?Ka=[e]:Ka.push(e)}var Gf=Zt(null),Gr=null,la=null;function Ha(e,n,t){We(Gf,n._currentValue),n._currentValue=t}function sa(e){e._currentValue=Gf.current,An(Gf)}function _u(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Vf(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var l=r.dependencies;if(l!==null){var u=r.child;l=l.firstContext;e:for(;l!==null;){var f=l;l=r;for(var m=0;m<n.length;m++)if(f.context===n[m]){l.lanes|=t,f=l.alternate,f!==null&&(f.lanes|=t),_u(l.return,t,e),a||(u=null);break e}l=f.next}}else if(r.tag===18){if(u=r.return,u===null)throw Error(K(341));u.lanes|=t,l=u.alternate,l!==null&&(l.lanes|=t),_u(u,t,e),u=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,u=r.alternate,u!==null&&(u.lanes|=t),_u(r.return,t,e),u=r.child,u=u!==null?u.sibling:null):u=r.child;if(u!==null)u.return=r;else for(u=r;u!==null;){if(u===e){u=null;break}if(r=u.sibling,r!==null){r.return=u.return,u=r;break}u=u.return}r=u}}function Rr(e,n,t,a){e=null;for(var r=n,l=!1;r!==null;){if(!l){if(r.flags&524288)l=!0;else if(r.flags&262144)break}if(r.tag===10){var u=r.alternate;if(u===null)throw Error(K(387));if(u=u.memoizedProps,u!==null){var f=r.type;ft(r.pendingProps.value,u.value)||(e!==null?e.push(f):e=[f])}}else if(r===Iu.current){if(u=r.alternate,u===null)throw Error(K(387));u.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Yl):e=[Yl])}r=r.return}return e!==null&&Vf(n,e,t,a),n.flags|=262144,e!==null}function Wu(e){for(e=e.firstContext;e!==null;){if(!ft(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Mr(e){Gr=e,la=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Dn(e){return by(Gr,e)}function ru(e,n){return Gr===null&&Mr(e),by(e,n)}function by(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},la===null){if(e===null)throw Error(K(308));la=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else la=la.next=n;return t}var SS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},wS=Sn.unstable_scheduleCallback,ES=Sn.unstable_NormalPriority,pn={$$typeof:kt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function vh(){return{controller:new SS,data:new Map,refCount:0}}function ps(e){e.refCount--,e.refCount===0&&wS(ES,function(){e.controller.abort()})}function Mm(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Ti=null;function TS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var ji=null,$f=0,Br=0,wl=null;function zS(e,n){if(ji===null){var t=ji=[];$f=0,Br=Ph(),wl={status:"pending",value:void 0,then:function(a){t.push(a)}}}return $f++,n.then(Bm,Bm),n}function Bm(){if(--$f===0&&(Ti=null,ji!==null)){wl!==null&&(wl.status="fulfilled");var e=ji;ji=null,Br=0,wl=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function CS(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var Um=ge.S;ge.S=function(e,n){if(H1=st(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&zS(e,n),Ti!==null)for(var t=Ul;t!==null;)Mm(t,Ti),t=t.next;if(t=e.types,t!==null){for(var a=Ul;a!==null;)Mm(a,t),a=a.next;if(Br!==0){a=Ti,a===null&&(a=Ti=[]);for(var r=0;r<t.length;r++){var l=t[r];a.indexOf(l)===-1&&a.push(l)}}}Um!==null&&Um(e,n)};var _r=Zt(null);function ph(){var e=_r.current;return e!==null?e:$e.pooledCache}function Ou(e,n){n===null?We(_r,_r.current):We(_r,n.pool)}function xy(){var e=ph();return e===null?null:{parent:pn._currentValue,pool:e}}var $l=Error(K(460)),yh=Error(K(474)),Ho=Error(K(542)),eo={then:function(){}};function Hm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Sy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Kt,Kt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Ym(e),e===void 0&&!("reason"in n)?Error(K(600)):e;default:if(typeof n.status=="string")n.then(Kt,Kt);else{if(e=$e,e!==null&&100<e.shellSuspendCounter)throw Error(K(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Ym(e),e}throw Or=n,$l}}function xr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Or=t,$l):t}}var Or=null;function Lm(){if(Or===null)throw Error(K(459));var e=Or;return Or=null,e}function Ym(e){if(e===$l||e===Ho)throw Error(K(483))}var El=null,Ji=0;function lu(e){var n=Ji;return Ji+=1,El===null&&(El=[]),Sy(El,e,n)}function _a(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function iu(e,n){throw n.$$typeof===ix?Error(K(525)):(e=Object.prototype.toString.call(n),Error(K(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function wy(e){function n(_,C){if(e){var N=_.deletions;N===null?(_.deletions=[C],_.flags|=16):N.push(C)}}function t(_,C){if(!e)return null;for(;C!==null;)n(_,C),C=C.sibling;return null}function a(_){for(var C=new Map;_!==null;)_.key===null?C.set(_.index,_):C.set(_.key,_),_=_.sibling;return C}function r(_,C){return _=ia(_,C),_.index=0,_.sibling=null,_}function l(_,C,N){return _.index=N,e?(N=_.alternate,N!==null?(N=N.index,N<C?(_.flags|=2,C):N):(_.flags|=134217730,C)):(_.flags|=1048576,C)}function u(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function f(_,C,N,M){return C===null||C.tag!==6?(C=Qc(N,_.mode,M),C.return=_,C):(C=r(C,N),C.return=_,C)}function m(_,C,N,M){var X=N.type;return X===ul?(_=S(_,C,N.props.children,M,N.key),_a(_,N),_):C!==null&&(C.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===Aa&&xr(X)===C.type)?(C=r(C,N.props),_a(C,N),C.return=_,C):(C=Cu(N.type,N.key,N.props,null,_.mode,M),_a(C,N),C.return=_,C)}function g(_,C,N,M){return C===null||C.tag!==4||C.stateNode.containerInfo!==N.containerInfo||C.stateNode.implementation!==N.implementation?(C=Zc(N,_.mode,M),C.return=_,C):(C=r(C,N.children||[]),C.return=_,C)}function S(_,C,N,M,X){return C===null||C.tag!==7?(C=Cr(N,_.mode,M,X),C.return=_,C):(C=r(C,N),C.return=_,C)}function w(_,C,N){if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return C=Qc(""+C,_.mode,N),C.return=_,C;if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Js:return N=Cu(C.type,C.key,C.props,null,_.mode,N),_a(N,C),N.return=_,N;case Si:return C=Zc(C,_.mode,N),C.return=_,C;case Aa:return C=xr(C),w(_,C,N)}if(wi(C)||di(C))return C=Cr(C,_.mode,N,null),C.return=_,C;if(typeof C.then=="function")return w(_,lu(C),N);if(C.$$typeof===kt)return w(_,ru(_,C),N);iu(_,C)}return null}function p(_,C,N,M){var X=C!==null?C.key:null;if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return X!==null?null:f(_,C,""+N,M);if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Js:return N.key===X?m(_,C,N,M):null;case Si:return N.key===X?g(_,C,N,M):null;case Aa:return N=xr(N),p(_,C,N,M)}if(wi(N)||di(N))return X!==null?null:S(_,C,N,M,null);if(typeof N.then=="function")return p(_,C,lu(N),M);if(N.$$typeof===kt)return p(_,C,ru(_,N),M);iu(_,N)}return null}function z(_,C,N,M,X){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return _=_.get(N)||null,f(C,_,""+M,X);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Js:return _=_.get(M.key===null?N:M.key)||null,m(C,_,M,X);case Si:return _=_.get(M.key===null?N:M.key)||null,g(C,_,M,X);case Aa:return M=xr(M),z(_,C,N,M,X)}if(wi(M)||di(M))return _=_.get(N)||null,S(C,_,M,X,null);if(typeof M.then=="function")return z(_,C,N,lu(M),X);if(M.$$typeof===kt)return z(_,C,N,ru(C,M),X);iu(C,M)}return null}function A(_,C,N,M){for(var X=null,J=null,Z=C,te=C=0,we=null;Z!==null&&te<N.length;te++){Z.index>te?(we=Z,Z=null):we=Z.sibling;var oe=p(_,Z,N[te],M);if(oe===null){Z===null&&(Z=we);break}e&&Z&&oe.alternate===null&&n(_,Z),C=l(oe,C,te),J===null?X=oe:J.sibling=oe,J=oe,Z=we}if(te===N.length)return t(_,Z),_e&&aa(_,te),X;if(Z===null){for(;te<N.length;te++)Z=w(_,N[te],M),Z!==null&&(C=l(Z,C,te),J===null?X=Z:J.sibling=Z,J=Z);return _e&&aa(_,te),X}for(Z=a(Z);te<N.length;te++)we=z(Z,_,te,N[te],M),we!==null&&(e&&(oe=we.alternate,oe!==null&&Z.delete(oe.key===null?te:oe.key)),C=l(we,C,te),J===null?X=we:J.sibling=we,J=we);return e&&Z.forEach(function(Me){return n(_,Me)}),_e&&aa(_,te),X}function D(_,C,N,M){if(N==null)throw Error(K(151));for(var X=null,J=null,Z=C,te=C=0,we=null,oe=N.next();Z!==null&&!oe.done;te++,oe=N.next()){Z.index>te?(we=Z,Z=null):we=Z.sibling;var Me=p(_,Z,oe.value,M);if(Me===null){Z===null&&(Z=we);break}e&&Z&&Me.alternate===null&&n(_,Z),C=l(Me,C,te),J===null?X=Me:J.sibling=Me,J=Me,Z=we}if(oe.done)return t(_,Z),_e&&aa(_,te),X;if(Z===null){for(;!oe.done;te++,oe=N.next())oe=w(_,oe.value,M),oe!==null&&(C=l(oe,C,te),J===null?X=oe:J.sibling=oe,J=oe);return _e&&aa(_,te),X}for(Z=a(Z);!oe.done;te++,oe=N.next())oe=z(Z,_,te,oe.value,M),oe!==null&&(e&&(we=oe.alternate,we!==null&&Z.delete(we.key===null?te:we.key)),C=l(oe,C,te),J===null?X=oe:J.sibling=oe,J=oe);return e&&Z.forEach(function(Ue){return n(_,Ue)}),_e&&aa(_,te),X}function Q(_,C,N,M){if(typeof N=="object"&&N!==null&&N.type===ul&&N.key===null&&N.props.ref===void 0&&(N=N.props.children),typeof N=="object"&&N!==null){switch(N.$$typeof){case Js:e:{for(var X=N.key;C!==null;){if(C.key===X){if(X=N.type,X===ul){if(C.tag===7){t(_,C.sibling),M=r(C,N.props.children),_a(M,N),M.return=_,_=M;break e}}else if(C.elementType===X||typeof X=="object"&&X!==null&&X.$$typeof===Aa&&xr(X)===C.type){t(_,C.sibling),M=r(C,N.props),_a(M,N),M.return=_,_=M;break e}t(_,C);break}else n(_,C);C=C.sibling}N.type===ul?(M=Cr(N.props.children,_.mode,M,N.key),_a(M,N),M.return=_,_=M):(M=Cu(N.type,N.key,N.props,null,_.mode,M),_a(M,N),M.return=_,_=M)}return u(_);case Si:e:{for(X=N.key;C!==null;){if(C.key===X)if(C.tag===4&&C.stateNode.containerInfo===N.containerInfo&&C.stateNode.implementation===N.implementation){t(_,C.sibling),M=r(C,N.children||[]),M.return=_,_=M;break e}else{t(_,C);break}else n(_,C);C=C.sibling}M=Zc(N,_.mode,M),M.return=_,_=M}return u(_);case Aa:return N=xr(N),Q(_,C,N,M)}if(wi(N))return A(_,C,N,M);if(di(N)){if(X=di(N),typeof X!="function")throw Error(K(150));return N=X.call(N),D(_,C,N,M)}if(typeof N.then=="function")return Q(_,C,lu(N),M);if(N.$$typeof===kt)return Q(_,C,ru(_,N),M);iu(_,N)}return typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint"?(N=""+N,C!==null&&C.tag===6?(t(_,C.sibling),M=r(C,N),M.return=_,_=M):(t(_,C),M=Qc(N,_.mode,M),M.return=_,_=M),u(_)):t(_,C)}return function(_,C,N,M){try{Ji=0;var X=Q(_,C,N,M);return El=null,X}catch(Z){if(Z===$l||Z===Ho)throw Z;var J=Xn(29,Z,null,_.mode);return J.lanes=M,J.return=_,J}finally{}}}var Ur=wy(!0),Ey=wy(!1),ja=!1;function gh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Qf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ia(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Le&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Xu(e),my(e,null,t),n}return Bo(e,a,n,t),Xu(e)}function Ri(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,qp(e,t)}}function Fc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,l=null;if(t=t.firstBaseUpdate,t!==null){do{var u={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};l===null?r=l=u:l=l.next=u,t=t.next}while(t!==null);l===null?r=l=n:l=l.next=n}else r=l=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:l,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Zf=!1;function Mi(){if(Zf){var e=wl;if(e!==null)throw e}}function Bi(e,n,t,a){Zf=!1;var r=e.updateQueue;ja=!1;var l=r.firstBaseUpdate,u=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var m=f,g=m.next;m.next=null,u===null?l=g:u.next=g,u=m;var S=e.alternate;S!==null&&(S=S.updateQueue,f=S.lastBaseUpdate,f!==u&&(f===null?S.firstBaseUpdate=g:f.next=g,S.lastBaseUpdate=m))}if(l!==null){var w=r.baseState;u=0,S=g=m=null,f=l;do{var p=f.lane&-536870913,z=p!==f.lane;if(z?(Ae&p)===p:(a&p)===p){p!==0&&p===Br&&(Zf=!0),S!==null&&(S=S.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var A=e,D=f;p=n;var Q=t;switch(D.tag){case 1:if(A=D.payload,typeof A=="function"){w=A.call(Q,w,p);break e}w=A;break e;case 3:A.flags=A.flags&-65537|128;case 0:if(A=D.payload,p=typeof A=="function"?A.call(Q,w,p):A,p==null)break e;w=Qe({},w,p);break e;case 2:ja=!0}}p=f.callback,p!==null&&(e.flags|=64,z&&(e.flags|=8192),z=r.callbacks,z===null?r.callbacks=[p]:z.push(p))}else z={lane:p,tag:f.tag,payload:f.payload,callback:f.callback,next:null},S===null?(g=S=z,m=w):S=S.next=z,u|=p;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;z=f,f=z.next,z.next=null,r.lastBaseUpdate=z,r.shared.pending=null}}while(!0);S===null&&(m=w),r.baseState=m,r.firstBaseUpdate=g,r.lastBaseUpdate=S,l===null&&(r.shared.lanes=0),nr|=u,e.lanes=u,e.memoizedState=w}}function Ty(e,n){if(typeof e!="function")throw Error(K(191,e));e.call(n)}function zy(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Ty(t[e],n)}var Wa=Zt(null),no=Zt(0);function qm(e,n){e=ha,We(no,e),We(Wa,n),ha=e|n.baseLanes}function Xf(){We(no,ha),We(Wa,Wa.current)}function bh(){ha=no.current,An(Wa),An(no)}var Mn=Zt(null),Hn=null;function Ga(e){var n=e.alternate;We(jn,jn.current&1),We(Mn,e),Hn===null&&(n===null||Wa.current!==null||n.memoizedState!==null)&&(Hn=e)}function Ff(e){We(jn,jn.current),We(Mn,e),Hn===null&&(Hn=e)}function Cy(e){e.tag===22?(We(jn,jn.current),We(Mn,e),Hn===null&&(Hn=e)):Va()}function Va(){We(jn,jn.current),We(Mn,Mn.current)}function rt(e){An(Mn),Hn===e&&(Hn=null),An(jn)}var jn=Zt(0);function Wi(e,n){We(Mn,Mn.current),We(jn,n)}function xh(e){An(jn),An(Mn),Hn===e&&(Hn=null)}function to(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Ad(t)||$h(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ca=0,Te=null,Ve=null,vn=null,ao=!1,Tl=!1,Hr=!1,ro=0,es=0,zl=null,_S=0;function sn(){throw Error(K(321))}function Sh(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!ft(e[t],n[t]))return!1;return!0}function wh(e,n,t,a,r,l){return ca=l,Te=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,ge.H=e===null||e.memoizedState===null?a1:r1,Hr=!1,l=t(a,r),Hr=!1,Tl&&(l=Oy(n,t,a,r)),_y(e),l}function _y(e){ge.H=lo;var n=Ve!==null&&Ve.next!==null;if(ca=0,vn=Ve=Te=null,ao=!1,es=0,zl=null,n)throw Error(K(300));e===null||yn||(e=e.dependencies,e!==null&&Wu(e)&&(yn=!0))}function Oy(e,n,t,a){Te=e;var r=0;do{if(Tl&&(zl=null),es=0,Tl=!1,25<=r)throw Error(K(301));if(r+=1,vn=Ve=null,e.updateQueue!=null){var l=e.updateQueue;l.lastEffect=null,l.events=null,l.stores=null,l.memoCache!=null&&(l.memoCache.index=0)}ge.H=BS,l=n(t,a)}while(Tl);return l}function OS(){var e=ge.H,n=e.useState()[0];return n=typeof n.then=="function"?ys(n):n,e=e.useState()[0],(Ve!==null?Ve.memoizedState:null)!==e&&(Te.flags|=1024),n}function Eh(){var e=ro!==0;return ro=0,e}function Th(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function zh(e){if(ao){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}ao=!1}ca=0,vn=Ve=Te=null,Tl=!1,es=ro=0,zl=null}function Kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Te.memoizedState=vn=e:vn=vn.next=e,vn}function dn(){if(Ve===null){var e=Te.alternate;e=e!==null?e.memoizedState:null}else e=Ve.next;var n=vn===null?Te.memoizedState:vn.next;if(n!==null)vn=n,Ve=e;else{if(e===null)throw Te.alternate===null?Error(K(467)):Error(K(310));Ve=e,e={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},vn===null?Te.memoizedState=vn=e:vn=vn.next=e}return vn}function Lo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ys(e){var n=es;return es+=1,zl===null&&(zl=[]),e=Sy(zl,e,n),n=Te,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,ge.H=n===null||n.memoizedState===null?a1:r1),e}function Yo(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ys(e);if(e.$$typeof===ox)return;if(e.$$typeof===kt)return Dn(e)}throw Error(K(438,String(e)))}function Ch(e){var n=null,t=Te.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Te.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Lo(),Te.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=ux;return n.index++,t}function fa(e,n){return typeof n=="function"?n(e):n}function Nu(e){var n=dn();return _h(n,Ve,e)}function _h(e,n,t){var a=e.queue;if(a===null)throw Error(K(311));a.lastRenderedReducer=t;var r=e.baseQueue,l=a.pending;if(l!==null){if(r!==null){var u=r.next;r.next=l.next,l.next=u}n.baseQueue=r=l,a.pending=null}if(l=e.baseState,r===null)e.memoizedState=l;else{n=r.next;var f=u=null,m=null,g=n,S=!1;do{var w=g.lane&-536870913;if(w!==g.lane?(Ae&w)===w:(ca&w)===w){var p=g.revertLane;if(p===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null}),w===Br&&(S=!0);else if((ca&p)===p){g=g.next,p===Br&&(S=!0);continue}else w={lane:0,revertLane:g.revertLane,gesture:null,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(f=m=w,u=l):m=m.next=w,Te.lanes|=p,nr|=p;w=g.action,Hr&&t(l,w),l=g.hasEagerState?g.eagerState:t(l,w)}else p={lane:w,revertLane:g.revertLane,gesture:g.gesture,action:g.action,hasEagerState:g.hasEagerState,eagerState:g.eagerState,next:null},m===null?(f=m=p,u=l):m=m.next=p,Te.lanes|=w,nr|=w;g=g.next}while(g!==null&&g!==n);if(m===null?u=l:m.next=f,!ft(l,e.memoizedState)&&(yn=!0,S&&(t=wl,t!==null)))throw t;e.memoizedState=l,e.baseState=u,e.baseQueue=m,a.lastRenderedState=l}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Jc(e){var n=dn(),t=n.queue;if(t===null)throw Error(K(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,l=n.memoizedState;if(r!==null){t.pending=null;var u=r=r.next;do l=e(l,u.action),u=u.next;while(u!==r);ft(l,n.memoizedState)||(yn=!0),n.memoizedState=l,n.baseQueue===null&&(n.baseState=l),t.lastRenderedState=l}return[l,a]}function Ny(e,n,t){var a=Te,r=dn(),l=_e;if(l){if(t===void 0)throw Error(K(407));t=t()}else t=n();var u=!ft((Ve||r).memoizedState,t);if(u&&(r.memoizedState=t,yn=!0),r=r.queue,Oh(jy.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||u||vn!==null&&(vn.memoizedState.tag&1)!==0,jl(e?9:8,{destroy:void 0},Ay.bind(null,a,r,t,n),null),e){if(a.flags|=2048,$e===null)throw Error(K(349));l||ca&127||Dy(a,n,t)}return t}function Dy(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Te.updateQueue,n===null?(n=Lo(),Te.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ay(e,n,t,a){n.value=t,n.getSnapshot=a,Ry(n)&&My(e)}function jy(e,n,t){return t(function(){Ry(n)&&My(e)})}function Ry(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!ft(e,t)}catch{return!0}}function My(e){var n=Ir(e,2);n!==null&&Fn(n,e,2)}function Jf(e){var n=Kn();if(typeof e=="function"){var t=e;if(e=t(),Hr){Ba(!0);try{t()}finally{Ba(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:e},n}function By(e,n,t,a){return e.baseState=t,_h(e,Ve,typeof a=="function"?a:fa)}function NS(e,n,t,a,r){if(ko(e))throw Error(K(485));if(e=n.action,e!==null){var l={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){l.listeners.push(u)}};ge.T!==null?t(!0):l.isTransition=!1,a(l),t=n.pending,t===null?(l.next=n.pending=l,Uy(n,l)):(l.next=t.next,n.pending=t.next=l)}}function Uy(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var l=ge.T,u={};u.types=l!==null?l.types:null,ge.T=u;try{var f=t(r,a),m=ge.S;m!==null&&m(u,f),km(e,n,f)}catch(g){Wf(e,n,g)}finally{l!==null&&u.types!==null&&(l.types=u.types),ge.T=l}}else try{l=t(r,a),km(e,n,l)}catch(g){Wf(e,n,g)}}function km(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Km(e,n,a)},function(a){return Wf(e,n,a)}):Km(e,n,t)}function Km(e,n,t){n.status="fulfilled",n.value=t,Hy(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Uy(e,t)))}function Wf(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Hy(n),n=n.next;while(n!==a)}e.action=null}function Hy(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Ly(e,n){return n}function Pm(e,n){if(_e){var t=$e.formState;if(t!==null){e:{var a=Te;if(_e){if(Fe){n:{for(var r=Fe,l=St;r.nodeType!==8;){if(!l){r=null;break n}if(r=wt(r.nextSibling),r===null){r=null;break n}}l=r.data,r=l==="F!"||l==="F"?r:null}if(r){Fe=wt(r.nextSibling),a=r.data==="F!";break e}}Ja(a)}a=!1}a&&(n=t[0])}}return t=Kn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ly,lastRenderedState:n},t.queue=a,t=e1.bind(null,Te,a),a.dispatch=t,a=Jf(!1),l=jh.bind(null,Te,!1,a.queue),a=Kn(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=NS.bind(null,Te,r,l,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Im(e){var n=dn();return Yy(n,Ve,e)}function Yy(e,n,t){if(n=_h(e,n,Ly)[0],e=Nu(fa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=ys(n)}catch(u){throw u===$l?Ho:u}else a=n;n=dn();var r=n.queue,l=r.dispatch;return t!==n.memoizedState&&(Te.flags|=2048,jl(9,{destroy:void 0},DS.bind(null,r,t),null)),[a,l,e]}function DS(e,n){e.action=n}function Gm(e){var n=dn(),t=Ve;if(t!==null)return Yy(n,t,e);dn(),n=n.memoizedState,t=dn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function jl(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Te.updateQueue,n===null&&(n=Lo(),Te.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function qy(){return dn().memoizedState}function Du(e,n,t,a){var r=Kn();Te.flags|=e,r.memoizedState=jl(1|n,{destroy:void 0},t,a===void 0?null:a)}function qo(e,n,t,a){var r=dn();a=a===void 0?null:a;var l=r.memoizedState.inst;Ve!==null&&a!==null&&Sh(a,Ve.memoizedState.deps)?r.memoizedState=jl(n,l,t,a):(Te.flags|=e,r.memoizedState=jl(1|n,l,t,a))}function Vm(e,n){Du(8390656,8,e,n)}function Oh(e,n){qo(2048,8,e,n)}function AS(e){Te.flags|=4;var n=Te.updateQueue;if(n===null)n=Lo(),Te.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function ky(e){var n=dn().memoizedState;return AS({ref:n,nextImpl:e}),function(){if(Le&2)throw Error(K(440));return n.impl.apply(void 0,arguments)}}function Ky(e,n){return qo(4,2,e,n)}function Py(e,n){return qo(4,4,e,n)}function Iy(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Gy(e,n,t){t=t!=null?t.concat([e]):null,qo(4,4,Iy.bind(null,n,e),t)}function Nh(){}function Vy(e,n){var t=dn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Sh(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function $y(e,n){var t=dn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Sh(n,a[1]))return a[0];if(a=e(),Hr){Ba(!0);try{e()}finally{Ba(!1)}}return t.memoizedState=[a,n],a}function Dh(e,n,t){return t===void 0||ca&1073741824&&!(Ae&261930)?e.memoizedState=n:(e.memoizedState=t,e=Y1(),Te.lanes|=e,nr|=e,t)}function Qy(e,n,t,a){return ft(t,n)?t:Wa.current!==null?(e=Dh(e,t,a),ft(e,n)||(yn=!0),e):!(ca&106)||ca&1073741824&&!(Ae&261930)?(yn=!0,e.memoizedState=t):(e=Y1(),Te.lanes|=e,nr|=e,n)}function Zy(e,n,t,a,r){var l=Ye.p;Ye.p=l!==0&&8>l?l:8;var u=ge.T,f={};f.types=u!==null?u.types:null,ge.T=f,jh(e,!1,n,t);try{var m=r(),g=ge.S;if(g!==null&&g(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var S=CS(m,a);Ui(e,n,S,ct(e))}else Ui(e,n,a,ct(e))}catch(w){Ui(e,n,{then:function(){},status:"rejected",reason:w},ct())}finally{Ye.p=l,u!==null&&f.types!==null&&(u.types=f.types),ge.T=u}}function jS(){}function ed(e,n,t,a){if(e.tag!==5)throw Error(K(476));var r=Xy(e).queue;Zy(e,r,n,zr,t===null?jS:function(){return Fy(e),t(a)})}function Xy(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:zr,baseState:zr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:zr},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fa,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Fy(e){var n=Xy(e);n.next===null&&(n=e.alternate.memoizedState),Ui(e,n.next.queue,{},ct())}function Ah(){return Dn(Yl)}function Jy(){return dn().memoizedState}function Wy(){return dn().memoizedState}function RS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=ct();e=Pa(t);var a=Ia(n,e,t);a!==null&&(Fn(a,n,t),Ri(a,n,t)),n={cache:vh()},e.payload=n;return}n=n.return}}function MS(e,n,t){var a=ct();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},ko(e)?n1(n,t):(t=dh(e,n,t,a),t!==null&&(Fn(t,e,a),t1(t,n,a)))}function e1(e,n,t){var a=ct();Ui(e,n,t,a)}function Ui(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(ko(e))n1(n,r);else{var l=e.alternate;if(e.lanes===0&&(l===null||l.lanes===0)&&(l=n.lastRenderedReducer,l!==null))try{var u=n.lastRenderedState,f=l(u,t);if(r.hasEagerState=!0,r.eagerState=f,ft(f,u))return Bo(e,n,r,0),$e===null&&Mo(),!1}catch{}finally{}if(t=dh(e,n,r,a),t!==null)return Fn(t,e,a),t1(t,n,a),!0}return!1}function jh(e,n,t,a){if(a={lane:2,revertLane:Ph(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ko(e)){if(n)throw Error(K(479))}else n=dh(e,t,a,2),n!==null&&Fn(n,e,2)}function ko(e){var n=e.alternate;return e===Te||n!==null&&n===Te}function n1(e,n){Tl=ao=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function t1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,qp(e,t)}}var lo={readContext:Dn,use:Yo,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},a1={readContext:Dn,use:Yo,useCallback:function(e,n){return Kn().memoizedState=[e,n===void 0?null:n],e},useContext:Dn,useEffect:Vm,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,Du(4194308,4,Iy.bind(null,n,e),t)},useLayoutEffect:function(e,n){return Du(4194308,4,e,n)},useInsertionEffect:function(e,n){Du(4,2,e,n)},useMemo:function(e,n){var t=Kn();n=n===void 0?null:n;var a=e();if(Hr){Ba(!0);try{e()}finally{Ba(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=Kn();if(t!==void 0){var r=t(n);if(Hr){Ba(!0);try{t(n)}finally{Ba(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=MS.bind(null,Te,e),[a.memoizedState,e]},useRef:function(e){var n=Kn();return e={current:e},n.memoizedState=e},useState:function(e){e=Jf(e);var n=e.queue,t=e1.bind(null,Te,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Nh,useDeferredValue:function(e,n){var t=Kn();return Dh(t,e,n)},useTransition:function(){var e=Jf(!1);return e=Zy.bind(null,Te,e.queue,!0,!1),Kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Te,r=Kn();if(_e){if(t===void 0)throw Error(K(407));t=t()}else{if(t=n(),$e===null)throw Error(K(349));Ae&127||Dy(a,n,t)}r.memoizedState=t;var l={value:t,getSnapshot:n};return r.queue=l,Vm(jy.bind(null,a,l,e),[e]),a.flags|=2048,jl(9,{destroy:void 0},Ay.bind(null,a,l,t,n),null),t},useId:function(){var e=Kn(),n=$e.identifierPrefix;if(_e){var t=It,a=Pt;t=(a&~(1<<32-ot(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=ro++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=_S++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Ah,useFormState:Pm,useActionState:Pm,useOptimistic:function(e){var n=Kn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=jh.bind(null,Te,!0,t),t.dispatch=n,[e,n]},useMemoCache:Ch,useCacheRefresh:function(){return Kn().memoizedState=RS.bind(null,Te)},useEffectEvent:function(e){var n=Kn(),t={impl:e};return n.memoizedState=t,function(){if(Le&2)throw Error(K(440));return t.impl.apply(void 0,arguments)}}},r1={readContext:Dn,use:Yo,useCallback:Vy,useContext:Dn,useEffect:Oh,useImperativeHandle:Gy,useInsertionEffect:Ky,useLayoutEffect:Py,useMemo:$y,useReducer:Nu,useRef:qy,useState:function(){return Nu(fa)},useDebugValue:Nh,useDeferredValue:function(e,n){var t=dn();return Qy(t,Ve.memoizedState,e,n)},useTransition:function(){var e=Nu(fa)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:ys(e),n]},useSyncExternalStore:Ny,useId:Jy,useHostTransitionStatus:Ah,useFormState:Im,useActionState:Im,useOptimistic:function(e,n){var t=dn();return By(t,Ve,e,n)},useMemoCache:Ch,useCacheRefresh:Wy,useEffectEvent:ky},BS={readContext:Dn,use:Yo,useCallback:Vy,useContext:Dn,useEffect:Oh,useImperativeHandle:Gy,useInsertionEffect:Ky,useLayoutEffect:Py,useMemo:$y,useReducer:Jc,useRef:qy,useState:function(){return Jc(fa)},useDebugValue:Nh,useDeferredValue:function(e,n){var t=dn();return Ve===null?Dh(t,e,n):Qy(t,Ve.memoizedState,e,n)},useTransition:function(){var e=Jc(fa)[0],n=dn().memoizedState;return[typeof e=="boolean"?e:ys(e),n]},useSyncExternalStore:Ny,useId:Jy,useHostTransitionStatus:Ah,useFormState:Gm,useActionState:Gm,useOptimistic:function(e,n){var t=dn();return Ve!==null?By(t,Ve,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Ch,useCacheRefresh:Wy,useEffectEvent:ky};function Wc(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:Qe({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var nd={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=ct(),r=Pa(a);r.payload=n,t!=null&&(r.callback=t),n=Ia(e,r,a),n!==null&&(Fn(n,e,a),Ri(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=ct(),r=Pa(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=Ia(e,r,a),n!==null&&(Fn(n,e,a),Ri(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=ct(),a=Pa(t);a.tag=2,n!=null&&(a.callback=n),n=Ia(e,a,t),n!==null&&(Fn(n,e,t),Ri(n,e,t))}};function $m(e,n,t,a,r,l,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,l,u):n.prototype&&n.prototype.isPureReactComponent?!Zi(t,a)||!Zi(r,l):!0}function Qm(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&nd.enqueueReplaceState(n,n.state,null)}function Lr(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=Qe({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function l1(e){Zu(e)}function i1(e){console.error(e)}function s1(e){Zu(e)}function io(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Zm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function td(e,n,t){return t=Pa(t),t.tag=3,t.payload={element:null},t.callback=function(){io(e,n)},t}function u1(e){return e=Pa(e),e.tag=3,e}function o1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var l=a.value;e.payload=function(){return r(l)},e.callback=function(){Zm(n,t,a)}}var u=t.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Zm(n,t,a),typeof r!="function"&&($a===null?$a=new Set([this]):$a.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function US(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&Rr(n,t,r,!0),t=Mn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Hn===null?vo():t.alternate===null&&un===0&&(un=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===eo?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),sf(e,a,r)),!1;case 22:return t.flags|=65536,a===eo?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),sf(e,a,r)),!1}throw Error(K(435,t.tag))}return sf(e,a,r),vo(),!1}if(_e)return n=Mn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==If&&(e=Error(K(422),{cause:a}),Fi(xt(e,t)))):(a!==If&&(n=Error(K(423),{cause:a}),Fi(xt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=xt(a,t),r=td(e.stateNode,a,r),Fc(e,r),un!==4&&(un=2)),!1;var l=Error(K(520),{cause:a});if(l=xt(l,t),qi===null?qi=[l]:qi.push(l),un!==4&&(un=2),n===null)return!0;a=xt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=td(t.stateNode,a,e),Fc(t,e),!1;case 1:if(n=t.type,l=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||l!==null&&typeof l.componentDidCatch=="function"&&($a===null||!$a.has(l))))return t.flags|=65536,r&=-r,t.lanes|=r,r=u1(r),o1(r,e,t,a),Fc(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Rh=Error(K(461)),yn=!1;function bn(e,n,t,a){n.child=e===null?Ey(n,null,t,a):Ur(n,e.child,t,a)}function Xm(e,n,t,a,r){t=t.render;var l=n.ref;if("ref"in a){var u={};for(var f in a)f!=="ref"&&(u[f]=a[f])}else u=a;return Mr(n),a=wh(e,n,t,u,l,r),f=Eh(),e!==null&&!yn?(Th(e,n,r),da(e,n,r)):(_e&&f&&Uo(n),n.flags|=1,bn(e,n,a,r),n.child)}function Fm(e,n,t,a,r){if(e===null){var l=t.type;return typeof l=="function"&&!hh(l)&&l.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=l,c1(e,n,l,a,r)):(e=Cu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(l=e.child,!Bh(e,r)){var u=l.memoizedProps;if(t=t.compare,t=t!==null?t:Zi,t(u,a)&&e.ref===n.ref)return da(e,n,r)}return n.flags|=1,e=ia(l,a),e.ref=n.ref,e.return=n,n.child=e}function c1(e,n,t,a,r){if(e!==null){var l=e.memoizedProps;if(Zi(l,a)&&e.ref===n.ref)if(yn=!1,n.pendingProps=a=l,Bh(e,r))e.flags&131072&&(yn=!0);else return n.lanes=e.lanes,da(e,n,r)}return ad(e,n,t,a,r)}function f1(e,n,t,a){var r=a.children,l=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(l=l!==null?l.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~l}else a=0,n.child=null;return Jm(e,n,l,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ou(n,l!==null?l.cachePool:null),l!==null?qm(n,l):Xf(),Cy(n);else return a=n.lanes=536870912,Jm(e,n,l!==null?l.baseLanes|t:t,t,a)}else l!==null?(Ou(n,l.cachePool),qm(n,l),Va(),n.memoizedState=null):(e!==null&&Ou(n,null),Xf(),Va());return bn(e,n,r,t),n.child}function Hi(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Jm(e,n,t,a,r){var l=ph();return l=l===null?null:{parent:pn._currentValue,pool:l},n.memoizedState={baseLanes:t,cachePool:l},e!==null&&Ou(n,null),Xf(),Cy(n),e!==null&&Rr(e,n,a,!0),n.childLanes=r,null}function Au(e,n){return n=Ko({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Wm(e,n,t){return Ur(n,e.child,null,t),e=Au(n,n.pendingProps),e.flags|=2,rt(n),n.memoizedState=null,e}function HS(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(_e){if(a.mode==="hidden")return e=Au(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hi(null,e);if(Ff(n),(e=Fe)?(e=cg(e,St),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:Pt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},t=py(e),t.return=n,n.child=t,Cn=n,Fe=null)):e=null,e===null)throw Ja(n);return n.lanes=536870912,null}return Au(n,a)}var l=e.memoizedState;if(l!==null){var u=l.dehydrated;if(Ff(n),r)if(n.flags&256)n.flags&=-257,n=Wm(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(K(558));else if(yn||Rr(e,n,t,!1),r=(t&e.childLanes)!==0,yn||r){if(Wa.current===null){if(a=$e,a!==null&&(u=kp(a,t),u!==0&&u!==l.retryLane))throw l.retryLane=u,Ir(e,u),Fn(a,e,u),Rh;vo()}n=Wm(e,n,t)}else e=l.treeContext,Fe=wt(u.nextSibling),Cn=n,_e=!0,Ka=null,St=!1,e!==null&&gy(n,e),n=Au(n,a),n.flags|=134221824;return n}return e=ia(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function al(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(K(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function ad(e,n,t,a,r){return Mr(n),t=wh(e,n,t,a,void 0,r),a=Eh(),e!==null&&!yn?(Th(e,n,r),da(e,n,r)):(_e&&a&&Uo(n),n.flags|=1,bn(e,n,t,r),n.child)}function ev(e,n,t,a,r,l){return Mr(n),n.updateQueue=null,t=Oy(n,a,t,r),_y(e),a=Eh(),e!==null&&!yn?(Th(e,n,l),da(e,n,l)):(_e&&a&&Uo(n),n.flags|=1,bn(e,n,t,l),n.child)}function nv(e,n,t,a,r){if(Mr(n),n.stateNode===null){var l=vl,u=t.contextType;typeof u=="object"&&u!==null&&(l=Dn(u)),l=new t(a,l),n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,l.updater=nd,n.stateNode=l,l._reactInternals=n,l=n.stateNode,l.props=a,l.state=n.memoizedState,l.refs={},gh(n),u=t.contextType,l.context=typeof u=="object"&&u!==null?Dn(u):vl,l.state=n.memoizedState,u=t.getDerivedStateFromProps,typeof u=="function"&&(Wc(n,t,u,a),l.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(u=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),u!==l.state&&nd.enqueueReplaceState(l,l.state,null),Bi(n,a,l,r),Mi(),l.state=n.memoizedState),typeof l.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){l=n.stateNode;var f=n.memoizedProps,m=Lr(t,f);l.props=m;var g=l.context,S=t.contextType;u=vl,typeof S=="object"&&S!==null&&(u=Dn(S));var w=t.getDerivedStateFromProps;S=typeof w=="function"||typeof l.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,S||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(f||g!==u)&&Qm(n,l,a,u),ja=!1;var p=n.memoizedState;l.state=p,Bi(n,a,l,r),Mi(),g=n.memoizedState,f||p!==g||ja?(typeof w=="function"&&(Wc(n,t,w,a),g=n.memoizedState),(m=ja||$m(n,t,m,a,p,g,u))?(S||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(n.flags|=4194308)):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=g),l.props=a,l.state=g,l.context=u,a=m):(typeof l.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{l=n.stateNode,Qf(e,n),u=n.memoizedProps,S=Lr(t,u),l.props=S,w=n.pendingProps,p=l.context,g=t.contextType,m=vl,typeof g=="object"&&g!==null&&(m=Dn(g)),f=t.getDerivedStateFromProps,(g=typeof f=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(u!==w||p!==m)&&Qm(n,l,a,m),ja=!1,p=n.memoizedState,l.state=p,Bi(n,a,l,r),Mi();var z=n.memoizedState;u!==w||p!==z||ja||e!==null&&e.dependencies!==null&&Wu(e.dependencies)?(typeof f=="function"&&(Wc(n,t,f,a),z=n.memoizedState),(S=ja||$m(n,t,S,a,p,z,m)||e!==null&&e.dependencies!==null&&Wu(e.dependencies))?(g||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(a,z,m),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(a,z,m)),typeof l.componentDidUpdate=="function"&&(n.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=z),l.props=a,l.state=z,l.context=m,a=S):(typeof l.componentDidUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&p===e.memoizedState||(n.flags|=1024),a=!1)}return l=a,al(e,n),a=(n.flags&128)!==0,l||a?(l=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:l.render(),n.flags|=1,e!==null&&a?(n.child=Ur(n,e.child,null,r),n.child=Ur(n,null,t,r)):bn(e,n,t,r),n.memoizedState=l.state,e=n.child):e=da(e,n,r),e}function tv(e,n,t,a){return jr(),n.flags|=256,bn(e,n,t,a),n.child}var rd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ld(e){return{baseLanes:e,cachePool:xy()}}function id(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=it),e}function d1(e,n,t){var a=n.pendingProps,r=!1,l=(n.flags&128)!==0,u;if((u=l)||(u=e!==null&&e.memoizedState===null?!1:(jn.current&2)!==0),u&&(r=!0,n.flags&=-129),u=(n.flags&32)!==0,n.flags&=-33,e===null){if(_e){if(r?Ga(n):Va(),(e=Fe)?(e=cg(e,St),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Fa!==null?{id:Pt,overflow:It}:null,retryLane:536870912,hydrationErrors:null},t=py(e),t.return=n,n.child=t,Cn=n,Fe=null)):e=null,e===null)throw Ja(n);return $h(e)?n.lanes=32:n.lanes=536870912,null}return l=a.children,a=a.fallback,r?(Va(),r=n.mode,l=Ko({mode:"hidden",children:l},r),a=Cr(a,r,t,null),l.return=n,a.return=n,l.sibling=a,n.child=l,a=n.child,a.memoizedState=ld(t),a.childLanes=id(e,u,t),n.memoizedState=rd,Hi(null,a)):(Ga(n),Mh(n,l))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return LS(e,n,l,u,a,m,f,t)}return r?(Va(),r=a.fallback,l=n.mode,f=e.child,m=f.sibling,a=ia(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?r=ia(m,r):(r=Cr(r,l,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Hi(null,a),a=n.child,r=e.child.memoizedState,r===null?r=ld(t):(l=r.cachePool,l!==null?(f=pn._currentValue,l=l.parent!==f?{parent:f,pool:f}:l):l=xy(),r={baseLanes:r.baseLanes|t,cachePool:l}),a.memoizedState=r,a.childLanes=id(e,u,t),n.memoizedState=rd,Hi(e.child,a)):(Ga(n),t=e.child,e=t.sibling,t=ia(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(u=n.deletions,u===null?(n.deletions=[e],n.flags|=16):u.push(e)),n.child=t,n.memoizedState=null,t)}function Mh(e,n){return n=Ko({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ko(e,n){return e=Xn(22,e,null,n),e.lanes=0,e}function su(e,n,t){return Ur(n,e.child,null,t),e=Mh(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function LS(e,n,t,a,r,l,u,f){if(t)return n.flags&256?(Ga(n),n.flags&=-257,su(e,n,f)):n.memoizedState!==null?(Va(),n.child=e.child,n.flags|=128,null):(Va(),l=r.fallback,u=n.mode,r=Ko({mode:"visible",children:r.children},u),l=Cr(l,u,f,null),l.flags|=2,r.return=n,l.return=n,r.sibling=l,n.child=r,Ur(n,e.child,null,f),r=n.child,r.memoizedState=ld(f),r.childLanes=id(e,a,f),n.memoizedState=rd,Hi(null,r));if(Ga(n),$h(l)){if(a=l.nextSibling&&l.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error(K(419)),r.stack="",r.digest=a,Fi({value:r,source:null,stack:null})),su(e,n,f)}if(yn||Rr(e,n,f,!1),a=(f&e.childLanes)!==0,yn||a){if(Wa.current!==null)return su(e,n,f);if(a=$e,a!==null&&(r=kp(a,f),r!==0&&r!==u.retryLane))throw u.retryLane=r,Ir(e,r),Fn(a,e,r),Rh;return Ad(l)||vo(),su(e,n,f)}return Ad(l)?(n.flags|=192,n.child=e.child,null):(e=u.treeContext,Fe=wt(l.nextSibling),Cn=n,_e=!0,Ka=null,St=!1,e!==null&&gy(n,e),n=Mh(n,r.children),n.flags|=134221824,n)}function av(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),_u(e.return,n,t)}function rv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&to(t)===null&&(n=e),e=e.sibling}return n}function uu(e,n,t,a,r,l){var u=e.memoizedState;u===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:l}:(u.isBackwards=n,u.rendering=null,u.renderingStartTime=0,u.last=a,u.tail=t,u.tailMode=r,u.treeForkCount=l)}function ef(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function sd(e,n,t){var a=n.pendingProps,r=a.revealOrder,l=a.tail;a=a.children;var u=jn.current;if(n.flags&128)return Wi(n,u),null;var f=(u&2)!==0;if(f?(u=u&1|2,n.flags|=128):u&=1,Wi(n,u),r==="backwards"&&e!==null?(ef(e),bn(e,n,a,t),ef(e)):bn(e,n,a,t),a=_e?Xi:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&av(e,t,n);else if(e.tag===19)av(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=rv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,ef(n)),uu(n,!0,r,null,l,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&to(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}uu(n,!0,t,null,l,a);break;case"together":uu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=rv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),uu(n,!1,r,t,l,a)}return n.child}function lv(e,n,t){var a=n.pendingProps;return Ha(n,n.type,a.value),bn(e,n,a.children,t),n.child}function da(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),nr|=n.lanes,!(t&n.childLanes))if(e!==null){if(Rr(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(K(153));if(n.child!==null){for(e=n.child,t=ia(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ia(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Bh(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&Wu(e)))}function YS(e,n,t){switch(n.tag){case 3:Gu(n,n.stateNode.containerInfo),Ha(n,pn,e.memoizedState.cache),jr();break;case 27:case 5:Mf(n);break;case 4:Gu(n,n.stateNode.containerInfo);break;case 10:Ha(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ff(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ga(n),n.flags|=128,null;a=Rr(e,n,t,!1);var r=n.child.childLanes;return a||t&r?d1(e,n,t):(Ga(n),e=da(e,n,t),e!==null?e.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return sd(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(Rr(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return sd(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Wi(n,jn.current),a)break;return null;case 22:return n.lanes=0,f1(e,n,t,n.pendingProps);case 24:Ha(n,pn,e.memoizedState.cache)}return da(e,n,t)}function h1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)yn=!0;else{if(!Bh(e,t)&&!(n.flags&128))return yn=!1,YS(e,n,t);yn=!!(e.flags&131072)}else yn=!1,_e&&n.flags&1048576&&yy(n,Xi,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=xr(n.elementType),n.type=e,typeof e=="function")hh(e)?(a=Lr(e,a),n.tag=1,n=nv(null,n,e,a,t)):(n.tag=0,n=ad(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===eh){n.tag=11,n=Xm(null,n,e,a,t);break e}else if(r===nh){n.tag=14,n=Fm(null,n,e,a,t);break e}else if(r===kt){n.tag=10,n.type=e,n=lv(null,n,t);break e}}throw n=jf(e)||e,Error(K(306,n,""))}}return n;case 0:return ad(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=Lr(a,n.pendingProps),nv(e,n,a,r,t);case 3:e:{if(Gu(n,n.stateNode.containerInfo),e===null)throw Error(K(387));a=n.pendingProps;var l=n.memoizedState;r=l.element,Qf(e,n),Bi(n,a,null,t);var u=n.memoizedState;if(a=u.cache,Ha(n,pn,a),a!==l.cache&&Vf(n,[pn],t,!0),Mi(),a=u.element,l.isDehydrated)if(l={element:a,isDehydrated:!1,cache:u.cache},n.updateQueue.baseState=l,n.memoizedState=l,n.flags&256){n=tv(e,n,a,t);break e}else if(a!==r){r=xt(Error(K(424)),n),Fi(r),n=tv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Fe=wt(e.firstChild),Cn=n,_e=!0,Ka=null,St=!0,t=Ey(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(jr(),a===r){n=da(e,n,t);break e}bn(e,n,a,t)}n=n.child}return n;case 26:return al(e,n),e===null?(t=Dv(n.type,null,n.pendingProps,null))?n.memoizedState=t:_e||(n.stateNode=tg(n.type,n.pendingProps,ka.current,n)):n.memoizedState=Dv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Mf(n),e===null&&_e&&(a=n.stateNode=fg(n.type,n.pendingProps,ka.current),Cn=n,St=!0,r=Fe,rr(n.type)?(jd=r,Fe=wt(a.firstChild)):Fe=r),bn(e,n,n.pendingProps.children,t),al(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&_e&&((r=a=Fe)&&(a=Rw(a,n.type,n.pendingProps,St),a!==null?(n.stateNode=a,Cn=n,Fe=wt(a.firstChild),St=!1,r=!0):r=!1),r||Ja(n)),Mf(n),r=n.type,l=n.pendingProps,u=e!==null?e.memoizedProps:null,a=l.children,Od(r,l)?a=null:u!==null&&Od(r,u)&&(n.flags|=32),n.memoizedState!==null&&(r=wh(e,n,OS,null,null,t),Yl._currentValue=r),al(e,n),bn(e,n,a,t),n.child;case 6:return e===null&&_e&&((e=t=Fe)&&(t=Mw(t,n.pendingProps,St),t!==null?(n.stateNode=t,Cn=n,Fe=null,e=!0):e=!1),e||Ja(n)),null;case 13:return d1(e,n,t);case 4:return Gu(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Ur(n,null,a,t):bn(e,n,a,t),n.child;case 11:return Xm(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,al(e,n),bn(e,n,a,t),n.child;case 8:return bn(e,n,n.pendingProps.children,t),n.child;case 12:return bn(e,n,n.pendingProps.children,t),n.child;case 10:return lv(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Mr(n),r=Dn(r),a=a(r),n.flags|=1,bn(e,n,a,t),n.child;case 14:return Fm(e,n,n.type,n.pendingProps,t);case 15:return c1(e,n,n.type,n.pendingProps,t);case 19:return sd(e,n,t);case 31:return HS(e,n,t);case 22:return f1(e,n,t,n.pendingProps);case 24:return Mr(n),a=Dn(pn),e===null?(r=ph(),r===null&&(r=$e,l=vh(),r.pooledCache=l,l.refCount++,l!==null&&(r.pooledCacheLanes|=t),r=l),n.memoizedState={parent:a,cache:r},gh(n),Ha(n,pn,r)):(e.lanes&t&&(Qf(e,n),Bi(n,null,null,t),Mi()),r=e.memoizedState,l=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),Ha(n,pn,a)):(a=l.cache,Ha(n,pn,a),a!==r.cache&&Vf(n,[pn],t,!0))),bn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:_e&&Uo(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:al(e,n),bn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(K(156,n.tag))}function ta(e){e.flags|=4}function nf(e,n,t,a,r){var l;if((l=(e.mode&32)!==0)&&(l=t===null?Rv(n,a):Rv(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),l){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(K1())e.flags|=8192;else throw Or=eo,yh}else e.flags&=-16777217}function iv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!vg(n))if(K1())e.flags|=8192;else throw Or=eo,yh}function ou(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Lp():536870912,e.lanes|=n,Rl|=n)}function vi(e,n){if(!_e)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function Xe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function qS(e,n,t){var a=n.pendingProps;switch(mh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xe(n),null;case 1:return Xe(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),sa(pn),Nl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Wr(n)?ta(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Xc())),Xe(n),null;case 26:var r=n.type,l=n.memoizedState;return e===null?(ta(n),l!==null?(Xe(n),iv(n,l)):(Xe(n),nf(n,r,null,a,t))):l?l!==e.memoizedState?(ta(n),Xe(n),iv(n,l)):(Xe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&ta(n),Xe(n),nf(n,r,e,a,t)),null;case 27:if(Vu(n),t=ka.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ta(n);else{if(!a){if(n.stateNode===null)throw Error(K(166));return Xe(n),n.subtreeFlags&=-33554433,null}e=Gt.current,Wr(n)?Rm(n):(e=fg(r,a,t),n.stateNode=e,ta(n))}return Xe(n),n.subtreeFlags&=-33554433,null;case 5:if(Vu(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ta(n);else{if(!a){if(n.stateNode===null)throw Error(K(166));return Xe(n),n.subtreeFlags&=-33554433,null}if(l=Gt.current,Wr(n))Rm(n);else{var u=as(ka.current);switch(l){case 1:l=u.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:l=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":l=u.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":l=u.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":l=u.createElement("div"),l.innerHTML="<script><\/script>",l=l.removeChild(l.firstChild);break;case"select":l=typeof a.is=="string"?u.createElement("select",{is:a.is}):u.createElement("select"),a.multiple?l.multiple=!0:a.size&&(l.size=a.size);break;default:l=typeof a.is=="string"?u.createElement(r,{is:a.is}):u.createElement(r)}}l[Nn]=n,l[Wn]=a;e:for(u=n.child;u!==null;){if(u.tag===5||u.tag===6)l.appendChild(u.stateNode);else if(u.tag!==4&&u.tag!==27&&u.child!==null){u.child.return=u,u=u.child;continue}if(u===n)break e;for(;u.sibling===null;){if(u.return===null||u.return===n)break e;u=u.return}u.sibling.return=u.return,u=u.sibling}n.stateNode=l;e:switch(Rn(l,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ta(n)}}return Xe(n),n.subtreeFlags&=-33554433,nf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&ta(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(K(166));if(e=ka.current,Wr(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Cn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Nn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||eg(e.nodeValue,t)),e||Ja(n,!0)}else e=as(e).createTextNode(a),e[Nn]=n,n.stateNode=e}return Xe(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Wr(n),t!==null){if(e===null){if(!a)throw Error(K(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(557));e[Nn]=n}else jr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Xe(n),e=!1}else t=Xc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(rt(n),n):(rt(n),null);if(n.flags&128)throw Error(K(558))}return Xe(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Wr(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(K(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(K(317));r[Nn]=n}else jr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Xe(n),r=!1}else r=Xc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(rt(n),n):(rt(n),null)}return rt(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),ou(n,n.updateQueue),Xe(n),null);case 4:return Nl(),e===null&&Ih(n.stateNode.containerInfo),n.flags|=67108864,Xe(n),null;case 10:return sa(n.type),Xe(n),null;case 19:if(xh(n),a=n.memoizedState,a===null)return Xe(n),null;if(r=(n.flags&128)!==0,l=a.rendering,l===null)if(r)vi(a,!1);else{if(un!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(l=to(e),l!==null){for(n.flags|=128,vi(a,!1),e=l.updateQueue,n.updateQueue=e,ou(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)vy(t,e),t=t.sibling;return Wi(n,jn.current&1|2),_e&&aa(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&st()>ho&&(n.flags|=128,r=!0,vi(a,!1),n.lanes=4194304)}else{if(!r)if(e=to(l),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,ou(n,e),vi(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!l.alternate&&!_e)return Xe(n),null}else 2*st()-a.renderingStartTime>ho&&t!==536870912&&(n.flags|=128,r=!0,vi(a,!1),n.lanes=4194304);a.isBackwards?(l.sibling=n.child,n.child=l):(e=a.last,e!==null?e.sibling=l:n.child=l,a.last=l)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=st(),e.sibling=null,l=jn.current,l=r?l&1|2:l&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||_e?Wi(n,l):(t=l,We(Mn,n),We(jn,t),Hn===null&&(Hn=n)),_e&&aa(n,a.treeForkCount),e}return Xe(n),null;case 22:case 23:return rt(n),bh(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(Xe(n),n.subtreeFlags&6&&(n.flags|=8192)):Xe(n),t=n.updateQueue,t!==null&&ou(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&An(_r),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),sa(pn),Xe(n),null;case 25:return null;case 30:return n.flags|=33554432,Xe(n),null}throw Error(K(156,n.tag))}function kS(e,n){switch(mh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return sa(pn),Nl(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Vu(n),null;case 31:if(n.memoizedState!==null){if(rt(n),n.alternate===null)throw Error(K(340));jr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(rt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(K(340));jr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return xh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Nl(),null;case 10:return sa(n.type),null;case 22:case 23:return rt(n),bh(),e!==null&&An(_r),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return sa(pn),null;case 25:return null;default:return null}}function m1(e,n){switch(mh(n),n.tag){case 3:sa(pn),Nl();break;case 26:case 27:case 5:Vu(n);break;case 4:Nl();break;case 31:n.memoizedState!==null&&rt(n);break;case 13:rt(n);break;case 19:xh(n);break;case 10:sa(n.type);break;case 22:case 23:rt(n),bh(),e!==null&&An(_r);break;case 24:sa(pn)}}function gs(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var l=t.create,u=t.inst;a=l(),u.destroy=a}t=t.next}while(t!==r)}}catch(f){Ie(n,n.return,f)}}function er(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var l=r.next;a=l;do{if((a.tag&e)===e){var u=a.inst,f=u.destroy;if(f!==void 0){u.destroy=void 0,r=n;var m=t,g=f;try{g()}catch(S){Ie(r,m,S)}}}a=a.next}while(a!==l)}}catch(S){Ie(n,n.return,S)}}function v1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{zy(n,t)}catch(a){Ie(e,e.return,a)}}}function p1(e,n,t){t.props=Lr(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Ie(e,n,a)}}function Ht(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,l=oa(e.memoizedProps,r);(r.ref===null||r.ref.name!==l)&&(r.ref=lg(l)),a=r.ref;break;case 7:if(e.stateNode===null){var u=new dt(e);Jn(e.child,!1,Aw,u,void 0,void 0),e.stateNode=u}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Ie(e,n,f)}}function On(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Ie(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Ie(e,n,r)}else t.current=null}function so(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)og(e.stateNode,n[t])}function sv(e){for(var n=e.return;n!==null&&(Hh(n)&&og(e.stateNode,n.stateNode),!Uh(n));)n=n.return}function Li(e){for(var n=e.return;n!==null&&(Hh(n)&&jw(e.stateNode,n.stateNode),!Uh(n));)n=n.return}function Uh(e){return e.tag===5||e.tag===3||e.tag===27}function Hh(e){return e&&e.tag===7&&e.stateNode!==null}function ud(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Ie(e,e.return,r)}}function tf(e,n,t){try{var a=e.stateNode;hw(a,e.type,t,n),a[Wn]=n}catch(r){Ie(e,e.return,r)}}function y1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&rr(e.type)||e.tag===4}function af(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||y1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&rr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function od(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Kt)),so(e,a),Be=!0;else if(r!==4&&(r===27&&(so(e,a),a=null,rr(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(od(e,n,t,a),e=e.sibling;e!==null;)od(e,n,t,a),e=e.sibling}function uo(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),so(e,a),Be=!0;else if(r!==4&&(r===27&&(so(e,a),a=null,rr(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(uo(e,n,t,a),e=e.sibling;e!==null;)uo(e,n,t,a),e=e.sibling}function g1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Rn(n,a,t),n[Nn]=e,n[Wn]=t}catch(l){Ie(e,e.return,l)}}var oo=!1,lt=null;function uv(e){(e.tag===30||e.subtreeFlags&33554432)&&(oo=!0)}var qt=null;function ov(){var e=qt;return qt=null,e}var Zn=0;function Ql(e,n,t,a,r){return Zn=0,b1(e.child,n,t,a,r)}function b1(e,n,t,a,r){for(var l=!1;e!==null;){if(e.tag===5){var u=e.stateNode;if(a!==null){var f=Nd(u);a.push(f),f.view&&(l=!0)}else l||Nd(u).view&&(l=!0);oo=!0,ag(u,Zn===0?n:n+"_"+Zn,t),Zn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||b1(e.child,n,t,a,r)&&(l=!0));e=e.sibling}return l}function $t(e,n){for(;e!==null;)e.tag===5?rg(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||$t(e.child,n)),e=e.sibling}function ju(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ju(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(K(544));var t=n.name;n=va(n.default,n.share),n!=="none"&&(Ql(e,t,n,null,!1)||$t(e.child,!1))}e=e.sibling}}function cd(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=oa(a,t),l=va(a.default,t.paired?a.share:a.enter);l!=="none"?Ql(e,r,l,null,!1)?(ju(e),t.paired||n||Ml(e,a.onEnter)):$t(e.child,!1):ju(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)cd(e,n),e=e.sibling;else ju(e)}function fd(e){if(lt!==null&&lt.size!==0){var n=lt;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var l=va(t.default,t.share);if(l!=="none"&&(Ql(e,a,l,null,!1)?(l=e.stateNode,r.paired=l,l.paired=r,Ml(e,t.onShare)):$t(e.child,!1)),n.delete(a),n.size===0)break}}}fd(e)}e=e.sibling}}}function dd(e){if(e.tag===30){var n=e.memoizedProps,t=oa(n,e.stateNode),a=lt!==null?lt.get(t):void 0,r=va(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Ql(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,lt.delete(t),Ml(e,n.onShare)):Ml(e,n.onExit):$t(e.child,!1)),lt!==null&&fd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)dd(e),e=e.sibling;else lt!==null&&fd(e)}function x1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=oa(n,e.stateNode);n=va(n.default,n.update),e.flags&=-5,n!=="none"&&Ql(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&x1(e);e=e.sibling}}function hd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,$t(e.child,!1))}hd(e)}e=e.sibling}}function Ru(e){if(e.tag===30)e.stateNode.paired=null,$t(e.child,!1),hd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ru(e),e=e.sibling;else hd(e)}function S1(e){for(e=e.child;e!==null;)e.tag===30?$t(e.child,!1):e.subtreeFlags&33554432&&S1(e),e=e.sibling}function Lh(e,n,t,a,r,l,u){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(l!==null&&Zn<l.length){var g=l[Zn],S=Nd(m);(g.view||S.view)&&(f=!0);var w;if(w=(e.flags&4)===0)if(S.clip)w=!0;else{w=g.rect;var p=S.rect;w=w.y!==p.y||w.x!==p.x||w.height!==p.height||w.width!==p.width}w&&(e.flags|=4),S.abs?S=!g.abs:(g=g.rect,S=S.rect,S=g.height!==S.height||g.width!==S.width),S&&(e.flags|=32)}else e.flags|=32;e.flags&4&&ag(m,Zn===0?t:t+"_"+Zn,r),f&&e.flags&4||(qt===null&&(qt=[]),qt.push(m,Zn===0?a:a+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&u?e.flags|=n.flags&32:Lh(e,n.child,t,a,r,l,u)&&(f=!0));n=n.sibling}return f}function w1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=oa(t,a),l=va(t.default,t.update),u;u=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;Zn=0,r=Lh(a,f,r,r,l,u,!1),e.flags&4&&r&&Ml(e,t.onUpdate)}else e.subtreeFlags&33554432&&w1(e);e=e.sibling}}var En=!1,ke=!1,Mt=!1,rf=!1,cv=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Bt=!1,zi=!1,co=!1,md=!1;function KS(e,n,t){if(e=e.containerInfo,Cd=ql,e=sy(e),ch(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var l=r.anchorOffset,u=r.focusNode;r=r.focusOffset;try{a.nodeType,u.nodeType}catch{a=null;break e}var f=0,m=-1,g=-1,S=0,w=0,p=e,z=null;n:for(;;){for(var A;p!==a||l!==0&&p.nodeType!==3||(m=f+l),p!==u||r!==0&&p.nodeType!==3||(g=f+r),p.nodeType===3&&(f+=p.nodeValue.length),(A=p.firstChild)!==null;)z=p,p=A;for(;;){if(p===e)break n;if(z===a&&++S===l&&(m=f),z===u&&++w===r&&(g=f),(A=p.nextSibling)!==null)break;p=z,z=p.parentNode}p=A}a=m===-1||g===-1?null:{start:m,end:g}}else a=null}a=a||{start:0,end:0}}else a=null;for(_d={focusedElem:e,selectionRange:a},ql=!1,t=(t&335544064)===t,Tn=n,n=t?9270:1024;Tn!==null;){if(e=Tn,t&&(a=e.deletions,a!==null))for(l=0;l<a.length;l++)t&&dd(a[l]);if(e.alternate===null&&e.flags&2)t&&uv(e),cu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&dd(a),cu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&uv(e),cu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Tn=a):(t&&x1(e),cu(t))}}lt=null}function cu(e){for(;Tn!==null;){var n=Tn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var l=n.stateNode;try{var u=Lr(n.type,r);t=l.getSnapshotBeforeUpdate(u,a),l.__reactInternalSnapshotBeforeUpdate=t}catch(f){Ie(n,n.return,f)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Dd(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Dd(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=oa(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=va(r.default,r.update),r!=="none"&&Ql(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(K(163))}if(a=n.sibling,a!==null){a.return=n.return,Tn=a;break}Tn=n.return}}function E1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:Ut(e,t),a&4&&gs(5,t);break;case 1:if(Ut(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(u){Ie(t,t.return,u)}else{var r=Lr(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Ie(t,t.return,u)}}a&64&&v1(t),a&512&&Ht(t,t.return);break;case 3:if(Ut(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{zy(e,n)}catch(u){Ie(t,t.return,u)}}break;case 27:n===null&&a&4&&g1(t);case 26:case 5:Ut(e,t),n===null&&a&4&&ud(t),a&512&&Ht(t,t.return);break;case 12:Ut(e,t);break;case 31:Ut(e,t),a&4&&_1(e,t);break;case 13:Ut(e,t),a&4&&O1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=ew.bind(null,t),Bw(e,t))));break;case 22:if(a=t.memoizedState!==null||En,!a){var l=n!==null&&n.memoizedState!==null||ke;n=En,r=ke,En=a,(ke=l)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),_t(e,t,a)):Ut(e,t),En=n,ke=r}break;case 30:Ut(e,t),a&512&&Ht(t,t.return);break;case 7:a&512&&Ht(t,t.return);default:Ut(e,t)}}function vd(e,n){for(e=e.child;e!==null;)T1(e,n),e=e.sibling}function T1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,l=e.memoizedProps.style,u=l!=null&&l.hasOwnProperty("display")?l.display:null;r.style.display=u==null||typeof u=="boolean"?"":(""+u).trim()}}catch(m){Ie(e,e.return,m)}pd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Be=!0}catch(m){Ie(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?Tv(f,!0):Tv(e.stateNode,!1)}catch(m){Ie(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&vd(e,n);break;default:vd(e,n)}}function pd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:T1(t,a);break e;case 22:t.memoizedState===null&&pd(t,a);break e;default:pd(t,a)}}e=e.sibling}}function z1(e){var n=e.alternate;n!==null&&(e.alternate=null,z1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Do(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var tn=null,$n=!1;function Ct(e,n,t){for(t=t.child;t!==null;)C1(e,n,t),t=t.sibling}function C1(e,n,t){if(ut&&typeof ut.onCommitFiberUnmount=="function")try{ut.onCommitFiberUnmount(fs,t)}catch{}switch(t.tag){case 26:ke||On(t,n),Ct(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!ke&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:ke||On(t,n),Li(t);var a=tn,r=$n;rr(t.type)&&(tn=t.stateNode,$n=!1),Ct(e,n,t),dg(t.stateNode,t.type,t.memoizedProps),tn=a,$n=r;break;case 5:ke||On(t,n),Li(t);case 6:if(t.tag===6&&Li(t),a=tn,r=$n,tn=null,Ct(e,n,t),tn=a,$n=r,tn!==null)if($n)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(t.stateNode),Be=!0}catch(l){Ie(t,n,l)}else try{tn.removeChild(t.stateNode),Be=!0}catch(l){Ie(t,n,l)}break;case 18:tn!==null&&($n?(e=tn,Ev(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),kl(e)):Ev(tn,t.stateNode));break;case 4:a=tn,r=$n,tn=t.stateNode.containerInfo,$n=!0,Ct(e,n,t),tn=a,$n=r;break;case 0:case 11:case 14:case 15:er(2,t,n),ke||er(4,t,n),Ct(e,n,t);break;case 1:ke||(On(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&p1(t,n,a)),Ct(e,n,t);break;case 21:Ct(e,n,t);break;case 22:ke=(a=ke)||t.memoizedState!==null,Ct(e,n,t),ke=a;break;case 30:On(t,n),Ct(e,n,t);break;case 7:ke||On(t,n),Ct(e,n,t);break;default:Ct(e,n,t)}}function _1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{kl(e)}catch(t){Ie(n,n.return,t)}}}function O1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{kl(e)}catch(t){Ie(n,n.return,t)}}function PS(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new cv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new cv),n;default:throw Error(K(435,e.tag))}}function fu(e,n){var t=PS(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=nw.bind(null,e,a);a.then(r,r)}})}function qn(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var l=a[r],u=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(rr(m.type)){tn=m.stateNode,$n=!1;break e}break;case 5:tn=m.stateNode,$n=!1;break e;case 3:case 4:tn=m.stateNode.containerInfo,$n=!0;break e}m=m.return}if(tn===null)throw Error(K(160));C1(u,f,l),tn=null,$n=!1,u=l.alternate,u!==null&&(u.return=null),l.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)N1(n,e,t),n=n.sibling}var Ot=null;function N1(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var l=0;l<a.length;l++){var u=a[l];u.ref.impl=u.nextImpl}qn(n,e,t),kn(e),r&4&&(er(3,e,e.return),gs(3,e),er(5,e,e.return));break;case 1:qn(n,e,t),kn(e),r&512&&(ke||a===null||On(a,a.return)),r&64&&En&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(l=Ot,qn(n,e,t),kn(e),r&512&&(ke||a===null||On(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(En)e.stateNode=tg(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=l.ownerDocument||l;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[ms]||a[Nn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Rn(a,n,t),a[Nn]=e,zn(a),n=a;break e;case"link":if(l=jv("link","href",r).get(n+(t.href||""))){for(u=0;u<l.length;u++)if(a=l[u],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){l.splice(u,1);break n}}a=r.createElement(n),Rn(a,n,t),r.head.appendChild(a);break;case"meta":if(l=jv("meta","content",r).get(n+(t.content||""))){for(u=0;u<l.length;u++)if(a=l[u],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){l.splice(u,1);break n}}a=r.createElement(n),Rn(a,n,t),r.head.appendChild(a);break;default:throw Error(K(468,n))}a[Nn]=e,zn(a),n=a}e.stateNode=n}else En||Rd(l,e.type,e.stateNode);else e.stateNode=Av(l,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||ke||n.parentNode.removeChild(n)):r.count--,t===null?En||Rd(l,e.type,e.stateNode):Av(l,t,e.memoizedProps)):t===null&&e.stateNode!==null&&tf(e,e.memoizedProps,a.memoizedProps);break;case 27:qn(n,e,t),kn(e),r&512&&(ke||a===null||On(a,a.return)),a!==null&&r&4&&tf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(l=Mt,Mt=!1,qn(n,e,t),Mt=l,kn(e),r&512&&(ke||a===null||On(a,a.return)),e.flags&32){n=e.stateNode;try{Al(n,""),Be=!0}catch(S){Ie(e,e.return,S)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,tf(e,n,a!==null?a.memoizedProps:n)),r&1024&&(rf=!0);break;case 6:if(qn(n,e,t),kn(e),r&4){if(e.stateNode===null)throw Error(K(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Be=!0}catch(S){Ie(e,e.return,S)}}break;case 3:if(Be=!1,Hu=null,l=Ot,Ot=rs(n.containerInfo),qn(n,e,t),Ot=l,kn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{kl(n.containerInfo)}catch(S){Ie(e,e.return,S)}rf&&(rf=!1,D1(e)),Be=!1;break;case 4:r=Mt,Mt=En,a=vm(),l=Ot,Ot=rs(e.stateNode.containerInfo),qn(n,e,t),kn(e),Ot=l,Be&&zi&&(co=!0),Be=a,Mt=r;break;case 12:qn(n,e,t),kn(e);break;case 31:qn(n,e,t),kn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,fu(e,n)));break;case 13:qn(n,e,t),kn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Po=st()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,fu(e,n)));break;case 22:l=e.memoizedState!==null,u=a!==null&&a.memoizedState!==null;var f=En,m=ke,g=Mt;En=f||l,Mt=g||l,ke=m||u,qn(n,e,t),ke=m,Mt=g,En=f,kn(e),r&8192&&(n=e.stateNode,n._visibility=l?n._visibility&-2:n._visibility|1,!l||a===null||u||En||ke||(n=u||ke,t=En,a=ke,En=l||En,ke=n,Na(e,2),En=t,ke=a),!l&&Mt||vd(e,l)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,fu(e,t))));break;case 19:qn(n,e,t),kn(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,fu(e,n)));break;case 30:r&512&&(ke||a===null||On(a,a.return)),r=vm(),l=zi,u=(t&335544064)===t,f=e.memoizedProps,zi=u&&va(f.default,f.update)!=="none",qn(n,e,t),kn(e),u&&a!==null&&Be&&(e.flags|=4),zi=l,Be=r;break;case 21:break;case 7:r&512&&(ke||a===null||On(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:qn(n,e,t),kn(e)}}function kn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(y1(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(Hh(r)){var l=r.stateNode;a===null?a=[l]:a.push(l)}if(Uh(r))break;r=r.return}var u=a;if(t==null)throw Error(K(160));switch(t.tag){case 27:var f=t.stateNode,m=af(e);uo(e,m,f,u);break;case 5:var g=t.stateNode;t.flags&32&&(Al(g,""),t.flags&=-33);var S=af(e);uo(e,S,g,u);break;case 3:case 4:var w=t.stateNode.containerInfo,p=af(e);od(e,p,w,u);break;default:throw Error(K(161))}}catch(z){Ie(e,e.return,z)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function D1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;D1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ql=!0,n.reset(),ql=!1),e=e.sibling}}function el(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)A1(n,e),n=n.sibling;else w1(n)}function A1(e,n){var t=e.alternate;if(t===null)cd(e,!1);else switch(e.tag){case 3:if(md=Bt=!1,ov(),el(n,e),!Bt&&!co){if(e=qt,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];rg(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),md=!0}qt=null;break;case 5:el(n,e);break;case 4:a=Bt,Bt=!1,el(n,e),Bt&&(co=!0),Bt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?cd(e,!1):el(n,e));break;case 30:a=Bt,r=ov(),Bt=!1,el(n,e),Bt&&(e.flags|=4);var l=e.memoizedProps,u=e.stateNode;n=oa(l,u),u=oa(t.memoizedProps,u);var f=va(l.default,l.update);f==="none"?n=!1:(l=t.memoizedState,t.memoizedState=null,t=e.child,Zn=0,n=Lh(e,t,n,u,f,l,!0),Zn!==(l===null?0:l.length)&&(e.flags|=32)),e.flags&4&&n?(Ml(e,e.memoizedProps.onUpdate),qt=r):r!==null&&(r.push.apply(r,qt),qt=r),Bt=e.flags&32?!0:a;break;default:el(n,e)}}function Ut(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)E1(e,n.alternate,n),n=n.sibling}function Na(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:er(4,t,t.return),Na(t,a);break;case 1:On(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&p1(t,t.return,r),Na(t,a);break;case 27:a&2&&dg(t.stateNode,t.type,t.memoizedProps);case 5:On(t,t.return),t.tag!==5&&t.tag!==27||Li(t),Na(t,a);break;case 6:Li(t);break;case 26:On(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||ke||r.parentNode.removeChild(r),Na(t,a);break;case 22:t.memoizedState===null&&Na(t,a);break;case 30:On(t,t.return),Na(t,a);break;case 7:On(t,t.return);default:Na(t,a)}e=e.sibling}}function _t(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,l=n,u=l.flags,f=(t&1)!==0;switch(l.tag){case 0:case 11:case 15:_t(r,l,t),gs(4,l);break;case 1:if(_t(r,l,t),a=l,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(S){Ie(a,a.return,S)}if(a=l,r=a.updateQueue,r!==null){var m=a.stateNode;try{var g=r.shared.hiddenCallbacks;if(g!==null)for(r.shared.hiddenCallbacks=null,r=0;r<g.length;r++)Ty(g[r],m)}catch(S){Ie(a,a.return,S)}}f&&u&64&&v1(l),Ht(l,l.return);break;case 27:t&2&&g1(l);case 5:l.tag!==5&&l.tag!==27||sv(l),_t(r,l,t),f&&a===null&&u&4&&ud(l),Ht(l,l.return);break;case 6:sv(l);break;case 26:m=l.stateNode,l.memoizedState!==null||m===null||En||Rd(rs(m.ownerDocument),l.type,m),_t(r,l,t),f&&a===null&&u&4&&ud(l),Ht(l,l.return);break;case 12:_t(r,l,t);break;case 31:_t(r,l,t),f&&u&4&&_1(r,l);break;case 13:_t(r,l,t),f&&u&4&&O1(r,l);break;case 22:l.memoizedState===null&&_t(r,l,t),Ht(l,l.return);break;case 30:_t(r,l,t),Ht(l,l.return);break;case 7:Ht(l,l.return);default:_t(r,l,t)}n=n.sibling}}function Yh(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&ps(t))}function qh(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&ps(e))}function vt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)j1(e,n,t,a),n=n.sibling;else r&&S1(n)}function j1(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Ru(n);var l=n.flags;switch(n.tag){case 0:case 11:case 15:vt(e,n,t,a),l&2048&&gs(9,n);break;case 1:vt(e,n,t,a);break;case 3:vt(e,n,t,a),r&&md&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),l&2048&&(l=null,n.alternate!==null&&(l=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==l&&(n.refCount++,l!=null&&ps(l)));break;case 12:if(l&2048){vt(e,n,t,a),l=n.stateNode;try{var u=n.memoizedProps,f=u.id,m=u.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",l.passiveEffectDuration,-0)}catch(g){Ie(n,n.return,g)}}else vt(e,n,t,a);break;case 31:vt(e,n,t,a);break;case 13:vt(e,n,t,a);break;case 23:break;case 22:u=n.stateNode,f=n.alternate,n.memoizedState!==null?(r&&f!==null&&f.memoizedState===null&&Ru(f),u._visibility&2?vt(e,n,t,a):Yi(e,n)):(r&&f!==null&&f.memoizedState!==null&&Ru(n),u._visibility&2?vt(e,n,t,a):(u._visibility|=2,rl(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),l&2048&&Yh(f,n);break;case 24:vt(e,n,t,a),l&2048&&qh(n.alternate,n);break;case 30:r&&(l=n.alternate,l!==null&&($t(l.child,!0),$t(n.child,!0))),vt(e,n,t,a);break;default:vt(e,n,t,a)}}function rl(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var l=e,u=n,f=t,m=a,g=u.flags;switch(u.tag){case 0:case 11:case 15:rl(l,u,f,m,r),gs(8,u);break;case 23:break;case 22:var S=u.stateNode;u.memoizedState!==null?S._visibility&2?rl(l,u,f,m,r):Yi(l,u):(S._visibility|=2,rl(l,u,f,m,r)),r&&g&2048&&Yh(u.alternate,u);break;case 24:rl(l,u,f,m,r),r&&g&2048&&qh(u.alternate,u);break;default:rl(l,u,f,m,r)}n=n.sibling}}function Yi(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Yi(t,a),r&2048&&Yh(a.alternate,a);break;case 24:Yi(t,a),r&2048&&qh(a.alternate,a);break;default:Yi(t,a)}n=n.sibling}}var Sr=8192;function gr(e,n,t){if(e.subtreeFlags&Sr)for(e=e.child;e!==null;)R1(e,n,t),e=e.sibling}function R1(e,n,t){switch(e.tag){case 26:gr(e,n,t),e.flags&Sr&&(e.memoizedState!==null?Zw(t,Ot,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Mv(t,e)));break;case 5:gr(e,n,t),e.flags&Sr&&(e=e.stateNode,(n&335544128)===n&&Mv(t,e));break;case 3:case 4:var a=Ot;Ot=rs(e.stateNode.containerInfo),gr(e,n,t),Ot=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Sr,Sr=16777216,gr(e,n,t),Sr=a):gr(e,n,t));break;case 30:if(e.flags&Sr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,lt===null&&(lt=new Map),lt.set(a,r)}gr(e,n,t);break;default:gr(e,n,t)}}function M1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function pi(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Tn=a,U1(a,e)}M1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)B1(e),e=e.sibling}function B1(e){switch(e.tag){case 0:case 11:case 15:pi(e),e.flags&2048&&er(9,e,e.return);break;case 3:pi(e);break;case 12:pi(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Mu(e)):pi(e);break;default:pi(e)}}function Mu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Tn=a,U1(a,e)}M1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:er(8,n,n.return),Mu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Mu(n));break;default:Mu(n)}e=e.sibling}}function U1(e,n){for(;Tn!==null;){var t=Tn;switch(t.tag){case 0:case 11:case 15:er(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:ps(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Tn=a;else e:for(t=e;Tn!==null;){a=Tn;var r=a.sibling,l=a.return;if(z1(a),a===t){Tn=null;break e}if(r!==null){r.return=l,Tn=r;break e}Tn=l}}}var IS={getCacheForType:function(e){var n=Dn(pn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Dn(pn).controller.signal}},GS=typeof WeakMap=="function"?WeakMap:Map,Le=0,$e=null,Ne=null,Ae=0,Ke=0,tt=null,La=!1,Zl=!1,kh=!1,ha=0,un=0,nr=0,Nr=0,fo=0,it=0,Rl=0,qi=null,Qn=null,yd=!1,Po=0,H1=0,ho=1/0,mo=null,$a=null,rn=0,Dt=null,Yr=null,Vt=0,gd=0,bd=null,L1=null,Cl=null,_l=null,Ol=null,ki=0,Bu=null;function ct(){return Le&2&&Ae!==0?Ae&-Ae:ge.T!==null?Ph():Kp()}function Y1(){if(it===0)if(!(Ae&536870912)||_e){var e=eu;eu<<=1,!(eu&3932160)&&(eu=262144),it=e}else it=536870912;return e=Mn.current,e!==null&&(e.flags|=32),it}function Ml(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=lg(oa(e.memoizedProps,t))),_l===null&&(_l=[]),_l.push(n.bind(null,a))}}function Fn(e,n,t){(e===$e&&(Ke===2||Ke===9)||e.cancelPendingCommit!==null)&&(Bl(e,0),Ya(e,Ae,it,!1)),hs(e,t),(!(Le&2)||e!==$e)&&(e===$e&&(!(Le&2)&&(Nr|=t),un===4&&Ya(e,Ae,it,!1)),Xt(e))}function q1(e,n,t){if(Le&6)throw Error(K(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||ds(e,n),r=a?QS(e,n):lf(e,n,!0),l=a;do{if(r===0){Zl&&!a&&Ya(e,n,0,!1);break}else{if(t=e.current.alternate,l&&!VS(t)){r=lf(e,n,!1),l=!1;continue}if(r===2){if(l=n,e.errorRecoveryDisabledLanes&l)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){n=u;e:{var f=e;r=qi;var m=f.current.memoizedState.isDehydrated;if(m&&(Bl(f,u).flags|=256),u=lf(f,u,!1),u!==2&&u!==6){if(kh&&!m){f.errorRecoveryDisabledLanes|=l,Nr|=l,r=4;break e}l=Qn,Qn=r,l!==null&&(Qn===null?Qn=l:Qn.push.apply(Qn,l))}r=u}if(l=!1,r!==2)continue}}if(r===1){Bl(e,0),Ya(e,n,0,!0);break}e:{switch(a=e,l=r,l){case 0:case 1:throw Error(K(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ya(a,n,it,!La);break e;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(K(329))}if((n&62914560)===n&&(r=Po+300-st(),10<r)){if(Ya(a,n,it,!La),No(a,0,!0)!==0)break e;Vt=n,a.timeoutHandle=Gh(fv.bind(null,a,t,Qn,mo,yd,n,it,Nr,Rl,La,l,"Throttled",-0,0),r);break e}fv(a,t,Qn,mo,yd,n,it,Nr,Rl,La,l,null,-0,0)}}break}while(!0);Xt(e)}function fv(e,n,t,a,r,l,u,f,m,g,S,w,p,z){e.timeoutHandle=-1;var A=n.subtreeFlags,D=(l&335544064)===l;if(w=null,(D||A&8192||(A&16785408)===16785408)&&(w={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Kt},lt=null,R1(n,l,w),D&&(A=w,D=e.containerInfo,D=(D.nodeType===9?D:D.ownerDocument).__reactViewTransition,D!=null&&(A.count++,A.waitingForViewTransition=!0,A=ls.bind(A),D.finished.then(A,A))),A=(l&62914560)===l?Po-st():(l&4194048)===l?H1-st():0,A=Xw(w,A),A!==null)){Vt=l,e.cancelPendingCommit=A(hv.bind(null,e,n,l,t,a,r,u,f,m,g,S,w,null,p,z)),Ya(e,l,u,!g);return}hv(e,n,l,t,a,r,u,f,m,g,S,w)}function VS(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],l=r.getSnapshot;r=r.value;try{if(!ft(l(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ya(e,n,t,a){n=Hp(e,n),n&=~fo,n&=~Nr,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var l=31-ot(r),u=1<<l;a[l]=-1,r&=~u}t!==0&&Yp(e,t,n)}function Io(){return Le&6?!0:(bs(0),!1)}function Kh(){if(Ne!==null){if(Ke===0)var e=Ne.return;else e=Ne,la=Gr=null,zh(e),El=null,Ji=0,e=Ne;for(;e!==null;)m1(e.alternate,e),e=e.return;Ne=null}}function Bl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,pw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Vt=0,Kh(),$e=e,Ne=t=ia(e.current,null),Ae=n,Ke=0,tt=null,La=!1,Zl=ds(e,n),kh=!1,Rl=it=fo=Nr=nr=un=0,Qn=qi=null,yd=!1,ha=Hp(e,n),Mo(),t}function k1(e,n){Te=null,ge.H=lo,n===$l||n===Ho?(n=Lm(),Ke=3):n===yh?(n=Lm(),Ke=4):Ke=n===Rh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,tt=n,Ne===null&&(un=1,io(e,xt(n,e.current)))}function K1(){var e=Mn.current;return e===null?!0:(Ae&4194048)===Ae?Hn===null:(Ae&62914560)===Ae||Ae&536870912?e===Hn:!1}function P1(){var e=ge.H;return ge.H=lo,e===null?lo:e}function I1(){var e=ge.A;return ge.A=IS,e}function vo(){un=4,La||(Ae&4194048)!==Ae&&Mn.current!==null||(Zl=!0),!(nr&134217727)&&!(Nr&134217727)||$e===null||Ya($e,Ae,it,!1)}function lf(e,n,t){var a=Le;Le|=2;var r=P1(),l=I1();($e!==e||Ae!==n)&&(mo=null,Bl(e,n)),n=!1;var u=un;e:do try{if(Ke!==0&&Ne!==null){var f=Ne,m=tt;switch(Ke){case 8:Kh(),u=6;break e;case 3:case 2:case 9:case 6:Mn.current===null&&(n=!0);var g=Ke;if(Ke=0,tt=null,gl(e,f,m,g),t&&Zl){u=0;break e}break;default:g=Ke,Ke=0,tt=null,gl(e,f,m,g)}}$S(),u=un;break}catch(S){k1(e,S)}while(!0);return n&&e.shellSuspendCounter++,la=Gr=null,Le=a,ge.H=r,ge.A=l,Ne===null&&($e=null,Ae=0,Mo()),u}function $S(){for(;Ne!==null;)G1(Ne)}function QS(e,n){var t=Le;Le|=2;var a=P1(),r=I1();$e!==e||Ae!==n?(mo=null,ho=st()+500,Bl(e,n)):Zl=ds(e,n);e:do try{if(Ke!==0&&Ne!==null){n=Ne;var l=tt;n:switch(Ke){case 1:Ke=0,tt=null,gl(e,n,l,1);break;case 2:case 9:if(Hm(l)){Ke=0,tt=null,dv(n);break}n=function(){Ke!==2&&Ke!==9||$e!==e||(Ke=7),Xt(e)},l.then(n,n);break e;case 3:Ke=7;break e;case 4:Ke=5;break e;case 7:Hm(l)?(Ke=0,tt=null,dv(n)):(Ke=0,tt=null,gl(e,n,l,7));break;case 5:var u=null;switch(Ne.tag){case 26:u=Ne.memoizedState;case 5:case 27:var f=Ne;if(u?vg(u):f.stateNode.complete){Ke=0,tt=null;var m=f.sibling;if(m!==null)Ne=m;else{var g=f.return;g!==null?(Ne=g,Go(g)):Ne=null}break n}}Ke=0,tt=null,gl(e,n,l,5);break;case 6:Ke=0,tt=null,gl(e,n,l,6);break;case 8:Kh(),un=6;break e;default:throw Error(K(462))}}ZS();break}catch(S){k1(e,S)}while(!0);return la=Gr=null,ge.H=a,ge.A=r,Le=t,Ne!==null?0:($e=null,Ae=0,Mo(),un)}function ZS(){for(;Ne!==null&&!dx();)G1(Ne)}function G1(e){var n=h1(e.alternate,e,ha);e.memoizedProps=e.pendingProps,n===null?Go(e):Ne=n}function dv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=ev(t,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=ev(t,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:zh(n);var a=n;a===Cn&&(_e?(Ju(a),a.tag===5&&a.stateNode!=null&&(Fe=a.stateNode)):(Ju(a),_e=!0));default:m1(t,n),n=Ne=vy(n,ha),n=h1(t,n,ha)}e.memoizedProps=e.pendingProps,n===null?Go(e):Ne=n}function gl(e,n,t,a){la=Gr=null,zh(n),El=null,Ji=0;var r=n.return;try{if(US(e,r,n,t,Ae)){un=1,io(e,xt(t,e.current)),Ne=null;return}}catch(l){if(r!==null)throw Ne=r,l;un=1,io(e,xt(t,e.current)),Ne=null;return}n.flags&32768?(_e||a===1?e=!0:Zl||Ae&536870912?e=!1:(La=e=!0,(a===2||a===9||a===3||a===6)&&(a=Mn.current,a!==null&&a.tag===13&&(a.flags|=16384))),V1(n,e)):Go(n)}function Go(e){var n=e;do{if(n.flags&32768){V1(n,La);return}e=n.return;var t=qS(n.alternate,n,ha);if(t!==null){Ne=t;return}if(n=n.sibling,n!==null){Ne=n;return}Ne=n=e}while(n!==null);un===0&&(un=5)}function V1(e,n){do{var t=kS(e.alternate,e);if(t!==null){t.flags&=32767,Ne=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Ne=e;return}Ne=e=t}while(e!==null);un=6,Ne=null}function hv(e,n,t,a,r,l,u,f,m,g,S,w){e.cancelPendingCommit=null;do Vo();while(rn!==0);if(Le&6)throw Error(K(327));if(n!==null){if(n===e.current)throw Error(K(177));e===$e&&(Ne=$e=null,Ae=0),Yr=n,Dt=e,Vt=t,bd=r,L1=a,XS(e,n,t,u,f,m,w)}}function XS(e,n,t,a,r,l,u){var f=n.lanes|n.childLanes;if(gd=f,f|=fh,wx(e,t,f,a,r,l),_l=null,(t&335544064)===t?(Ol=TS(e),a=10262):(Ol=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,tw($u,function(){return Ed(),null})):(e.callbackNode=null,e.callbackPriority=0),oo=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=ge.T,ge.T=null,r=Ye.p,Ye.p=2,l=Le,Le|=4;try{KS(e,n,t)}finally{Le=l,Ye.p=r,ge.T=a}}rn=1,oo?Cl=ww(u,e.containerInfo,Ol,xd,Sd,JS,wd,Ed,FS):(xd(),Sd(),wd())}function FS(e){if(rn!==0){var n=Dt.onRecoverableError;n(e,{componentStack:null})}}function JS(){rn===3&&(rn=0,A1(Yr,Dt),rn=4)}function xd(){if(rn===1){rn=0;var e=Dt,n=Yr,t=Vt,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=ge.T,ge.T=null;var r=Ye.p;Ye.p=2;var l=Le;Le|=4;try{zi=co=!1,N1(n,e,t),t=_d;var u=sy(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(u!==f&&f&&f.ownerDocument&&iy(f.ownerDocument.documentElement,f)){if(m!==null&&ch(f)){var g=m.start,S=m.end;if(S===void 0&&(S=g),"selectionStart"in f)f.selectionStart=g,f.selectionEnd=Math.min(S,f.value.length);else{var w=f.ownerDocument||document,p=w&&w.defaultView||window;if(p.getSelection){var z=p.getSelection(),A=f.textContent.length,D=Math.min(m.start,A),Q=m.end===void 0?D:Math.min(m.end,A);!z.extend&&D>Q&&(u=Q,Q=D,D=u);var _=Nm(f,D),C=Nm(f,Q);if(_&&C&&(z.rangeCount!==1||z.anchorNode!==_.node||z.anchorOffset!==_.offset||z.focusNode!==C.node||z.focusOffset!==C.offset)){var N=w.createRange();N.setStart(_.node,_.offset),z.removeAllRanges(),D>Q?(z.addRange(N),z.extend(C.node,C.offset)):(N.setEnd(C.node,C.offset),z.addRange(N))}}}}for(w=[],z=f;z=z.parentNode;)z.nodeType===1&&w.push({element:z,left:z.scrollLeft,top:z.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<w.length;f++){var M=w[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}ql=!!Cd,_d=Cd=null}finally{Le=l,Ye.p=r,ge.T=a}}e.current=n,rn=2}}function Sd(){if(rn===2){rn=0;var e=Dt,n=Yr,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=ge.T,ge.T=null;var a=Ye.p;Ye.p=2;var r=Le;Le|=4;try{E1(e,n.alternate,n)}finally{Le=r,Ye.p=a,ge.T=t}}rn=3}}function wd(){if(rn===4||rn===3){rn=0;var e=Cl;Cl=null,hx();var n=Dt,t=Yr,a=Vt,r=L1,l=(a&335544064)===a?10262:10256;if(t.subtreeFlags&l||t.flags&l?rn=5:(rn=0,Yr=Dt=null,$1(n,n.pendingLanes)),l=n.pendingLanes,l===0&&($a=null),rh(a),t=t.stateNode,ut&&typeof ut.onCommitFiberRoot=="function")try{ut.onCommitFiberRoot(fs,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=ge.T,l=Ye.p,Ye.p=2,ge.T=null;try{for(var u=n.onRecoverableError,f=0;f<r.length;f++){var m=r[f];u(m.value,{componentStack:m.stack})}}finally{ge.T=t,Ye.p=l}}if(r=_l,u=Ol,Ol=null,r!==null&&(_l=null,u===null&&(u=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(u),t!==void 0&&e.finished.finally(t);Vt&3&&Vo(),Xt(n),l=n.pendingLanes,a&261930&&l&42?n===Bu?ki++:(ki=0,Bu=n):(ki=0,Bu=null),bs(0)}}function $1(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,ps(n)))}function Vo(){return Cl!==null&&(Cl.skipTransition(),Cl=null),xd(),Sd(),wd(),Ed()}function Ed(){if(rn!==5)return!1;var e=Dt,n=gd;gd=0;var t=rh(Vt),a=ge.T,r=Ye.p;try{Ye.p=32>t?32:t,ge.T=null,t=bd,bd=null;var l=Dt,u=Vt;if(rn=0,Yr=Dt=null,Vt=0,Le&6)throw Error(K(331));var f=Le;if(Le|=4,B1(l.current),j1(l,l.current,u,t),Le=f,bs(0,!1),ut&&typeof ut.onPostCommitFiberRoot=="function")try{ut.onPostCommitFiberRoot(fs,l)}catch{}return!0}finally{Ye.p=r,ge.T=a,$1(e,n)}}function mv(e,n,t){n=xt(t,n),n=td(e.stateNode,n,2),e=Ia(e,n,2),e!==null&&(hs(e,2),Xt(e))}function Ie(e,n,t){if(e.tag===3)mv(e,e,t);else for(;n!==null;){if(n.tag===3){mv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&($a===null||!$a.has(a))){e=xt(t,e),t=u1(2),a=Ia(n,t,2),a!==null&&(o1(t,a,n,e),hs(a,2),Xt(a));break}}n=n.return}}function sf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new GS;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(kh=!0,r.add(t),e=WS.bind(null,e,n,t),n.then(e,e))}function WS(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,$e===e&&(Ae&t)===t&&(un===4||un===3&&(Ae&62914560)===Ae&&300>st()-Po?Le&2?fo|=t:Bl(e,0):fo|=t,Rl===Ae&&(Rl=0)),Xt(e)}function Q1(e,n){n===0&&(n=Lp()),e=Ir(e,n),e!==null&&(hs(e,n),Xt(e))}function ew(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Q1(e,t)}function nw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(K(314))}a!==null&&a.delete(n),Q1(e,t)}function tw(e,n){return th(e,n)}var Ul=null,ll=null,Td=!1,po=!1,uf=!1,qa=0;function Xt(e){e!==ll&&e.next===null&&(ll===null?Ul=ll=e:ll=ll.next=e),po=!0,Td||(Td=!0,rw())}function bs(e,n){if(!uf&&po){uf=!0;do for(var t=!1,a=Ul;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var l=0;else{var u=a.suspendedLanes,f=a.pingedLanes;l=(1<<31-ot(42|e)+1)-1,l&=r&~(u&~f),l=l&201326741?l&201326741|1:l?l|2:0}l!==0&&(t=!0,vv(a,l))}else l=Ae,l=No(a,a===$e?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(l&3)||ds(a,l)||(t=!0,vv(a,l));a=a.next}while(t);uf=!1}}function aw(){Z1()}function Z1(){po=Td=!1;var e=0;qa!==0&&vw()&&(e=qa);for(var n=st(),t=null,a=Ul;a!==null;){var r=a.next,l=X1(a,n);l===0?(a.next=null,t===null?Ul=r:t.next=r,r===null&&(ll=t)):(t=a,(e!==0||l&3)&&(po=!0)),a=r}rn!==0&&rn!==5||bs(e),qa!==0&&(qa=0)}function X1(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,l=e.pendingLanes&-62914561;0<l;){var u=31-ot(l),f=1<<u,m=r[u];m===-1?(!(f&t)||f&a)&&(r[u]=Sx(f,n)):m<=n&&(e.expiredLanes|=f),l&=~f}if(n=$e,t=Ae,t=No(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Ke===2||Ke===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Lc(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||ds(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Lc(a),rh(t)){case 2:case 8:t=Bp;break;case 32:t=$u;break;case 268435456:t=Up;break;default:t=$u}return a=F1.bind(null,e),t=th(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Lc(a),e.callbackPriority=2,e.callbackNode=null,2}function F1(e,n){if(rn!==0&&rn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Vo()&&e.callbackNode!==t)return null;var a=Ae;return a=No(e,e===$e?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(q1(e,a,n),X1(e,st()),e.callbackNode!=null&&e.callbackNode===t?F1.bind(null,e):null)}function vv(e,n){if(Vo())return null;q1(e,n,!0)}function rw(){yw(function(){Le&6?th(Mp,aw):Z1()})}function Ph(){if(qa===0){var e=Br;e===0&&(e=Ws,Ws<<=1,!(Ws&261888)&&(Ws=256)),qa=e}return qa}function pv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Eu(e)}function lw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var l=pv((r[Wn]||null).action),u=a.submitter;u&&(n=(n=u[Wn]||null)?pv(n.formAction):u.getAttribute("formAction"),n!==null&&(l=n,u=null));var f=new Ao("action","action",null,a,r);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(qa!==0){var m=new FormData(r,u);ed(t,{pending:!0,data:m,method:r.method,action:l},null,m)}}else typeof l=="function"&&(f.preventDefault(),m=new FormData(r,u),ed(t,{pending:!0,data:m,method:r.method,action:l},l,m))},currentTarget:r}]})}}for(var of=0;of<Pf.length;of++){var cf=Pf[of],iw=cf.toLowerCase(),sw=cf[0].toUpperCase()+cf.slice(1);At(iw,"on"+sw)}At(oy,"onAnimationEnd");At(cy,"onAnimationIteration");At(fy,"onAnimationStart");At("dblclick","onDoubleClick");At("focusin","onFocus");At("focusout","onBlur");At(pS,"onTransitionRun");At(yS,"onTransitionStart");At(gS,"onTransitionCancel");At(dy,"onTransitionEnd");Dl("onMouseEnter",["mouseout","mouseover"]);Dl("onMouseLeave",["mouseout","mouseover"]);Dl("onPointerEnter",["pointerout","pointerover"]);Dl("onPointerLeave",["pointerout","pointerover"]);Kr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Kr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Kr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Kr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Kr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Kr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ns="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ns));function J1(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var l=void 0;if(n)for(var u=a.length-1;0<=u;u--){var f=a[u],m=f.instance,g=f.currentTarget;if(f=f.listener,m!==l&&r.isPropagationStopped())break e;l=f,r.currentTarget=g;try{l(r)}catch(S){Zu(S)}r.currentTarget=null,l=m}else for(u=0;u<a.length;u++){if(f=a[u],m=f.instance,g=f.currentTarget,f=f.listener,m!==l&&r.isPropagationStopped())break e;l=f,r.currentTarget=g;try{l(r)}catch(S){Zu(S)}r.currentTarget=null,l=m}}}}function Oe(e,n){var t=n[fm];t===void 0&&(t=n[fm]=new Set);var a=e+"__bubble";t.has(a)||(W1(n,e,2,!1),t.add(a))}function ff(e,n,t){var a=0;n&&(a|=4),W1(t,e,a,n)}var du="_reactListening"+Math.random().toString(36).slice(2);function Ih(e){if(!e[du]){e[du]=!0,Ip.forEach(function(t){t!=="selectionchange"&&(uw.has(t)||ff(t,!1,e),ff(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[du]||(n[du]=!0,ff("selectionchange",!1,n))}}function W1(e,n,t,a){switch(wg(n)){case 2:var r=e3;break;case 8:r=n3;break;default:r=Fh}t=r.bind(null,n,t,e),r=void 0,!Yf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function df(e,n,t,a,r){var l=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var u=a.tag;if(u===3||u===4){var f=a.stateNode.containerInfo;if(f===r)break;if(u===4)for(u=a.return;u!==null;){var m=u.tag;if((m===3||m===4)&&u.stateNode.containerInfo===r)return;u=u.return}for(;f!==null;){if(u=wr(f),u===null)return;if(m=u.tag,m===5||m===6||m===26||m===27){a=l=u;continue e}f=f.parentNode}}a=a.return}Jp(function(){var g=l,S=ih(t),w=[];e:{var p=hy.get(e);if(p!==void 0){var z=Ao,A=e;switch(e){case"keypress":if(zu(t)===0)break e;case"keydown":case"keyup":z=Vx;break;case"focusin":A="focus",z=Ic;break;case"focusout":A="blur",z=Ic;break;case"beforeblur":case"afterblur":z=Ic;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":z=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":z=Mx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":z=Fx;break;case oy:case cy:case fy:z=Hx;break;case dy:z=Wx;break;case"scroll":case"scrollend":z=jx;break;case"wheel":z=nS;break;case"copy":case"cut":case"paste":z=Yx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":z=Sm;break;case"submit":z=Zx;break;case"toggle":case"beforetoggle":z=aS}var D=(n&4)!==0,Q=!D&&(e==="scroll"||e==="scrollend"),_=D?p!==null?p+"Capture":null:p;D=[];for(var C=g,N;C!==null;){var M=C;if(N=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||N===null||_===null||(M=$i(C,_),M!=null&&D.push(ts(C,M,N))),Q)break;C=C.return}0<D.length&&(p=new z(p,A,null,t,S),w.push({event:p,listeners:D}))}}if(!(n&7)){e:{if(z=e==="mouseover"||e==="pointerover",p=e==="mouseout"||e==="pointerout",z&&t!==Lf&&(A=t.relatedTarget||t.fromElement)&&(wr(A)||A[Gl]))break e;(p||z)&&(A=S.window===S?S:(z=S.ownerDocument)?z.defaultView||z.parentWindow:window,p?(z=t.relatedTarget||t.toElement,p=g,z=z?wr(z):null,z!==null&&(Q=cs(z),D=z.tag,z!==Q||D!==5&&D!==27&&D!==6)&&(z=null)):(p=null,z=g),p!==z&&(D=bm,M="onMouseLeave",_="onMouseEnter",C="mouse",(e==="pointerout"||e==="pointerover")&&(D=Sm,M="onPointerLeave",_="onPointerEnter",C="pointer"),Q=p==null?A:Ei(p),N=z==null?A:Ei(z),A=new D(M,C+"leave",p,t,S),A.target=Q,A.relatedTarget=N,M=null,wr(S)===g&&(D=new D(_,C+"enter",z,t,S),D.target=N,D.relatedTarget=Q,M=D),Q=M,D=p&&z?Cf(p,z,ow):null,p!==null&&yv(w,A,p,D,!1),z!==null&&Q!==null&&yv(w,Q,z,D,!0)))}e:{if(p=g?Ei(g):window,z=p.nodeName&&p.nodeName.toLowerCase(),z==="select"||z==="input"&&p.type==="file")var X=zm;else if(Tm(p))if(ry)X=hS;else{X=fS;var J=cS}else z=p.nodeName,!z||z.toLowerCase()!=="input"||p.type!=="checkbox"&&p.type!=="radio"?g&&lh(g.elementType)&&(X=zm):X=dS;if(X&&(X=X(e,g))){ay(w,X,t,S);break e}J&&J(e,p,g)}switch(J=g?Ei(g):window,e){case"focusin":(Tm(J)||J.contentEditable==="true")&&(dl=J,kf=g,Ai=null);break;case"focusout":Ai=kf=dl=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,Dm(w,t,S);break;case"selectionchange":if(vS)break;case"keydown":case"keyup":Dm(w,t,S)}var Z;if(oh)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else fl?ny(e,t)&&(te="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(te="onCompositionStart");te&&(ey&&t.locale!=="ko"&&(fl||te!=="onCompositionStart"?te==="onCompositionEnd"&&fl&&(Z=Wp()):(Ua=S,sh="value"in Ua?Ua.value:Ua.textContent,fl=!0)),J=yo(g,te),0<J.length&&(te=new xm(te,e,null,t,S),w.push({event:te,listeners:J}),Z?te.data=Z:(Z=ty(t),Z!==null&&(te.data=Z)))),(Z=lS?iS(e,t):sS(e,t))&&(te=yo(g,"onBeforeInput"),0<te.length&&(J=new xm("onBeforeInput","beforeinput",null,t,S),w.push({event:J,listeners:te}),J.data=Z)),lw(w,e,g,t,S)}J1(w,n)})}function ts(e,n,t){return{instance:e,listener:n,currentTarget:t}}function yo(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,l=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||l===null||(r=$i(e,t),r!=null&&a.unshift(ts(e,r,l)),r=$i(e,n),r!=null&&a.push(ts(e,r,l))),e.tag===3)return a;e=e.return}return[]}function ow(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function yv(e,n,t,a,r){for(var l=n._reactName,u=[];t!==null&&t!==a;){var f=t,m=f.alternate,g=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||g===null||(m=g,r?(g=$i(t,l),g!=null&&u.unshift(ts(t,g,m))):r||(g=$i(t,l),g!=null&&u.push(ts(t,g,m)))),t=t.return}u.length!==0&&e.push({event:n,listeners:u})}var cw=/\r\n?/g,fw=/\u0000|\uFFFD/g;function gv(e){return(typeof e=="string"?e:""+e).replace(cw,`
`).replace(fw,"")}function eg(e,n){return n=gv(n),gv(e)===n}function Pe(e,n,t,a,r,l){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Al(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Al(e,""+a);else return;break;case"className":tu(e,"class",a);break;case"tabIndex":tu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":tu(e,t,a);break;case"style":Fp(e,a,l);return;case"data":if(n!=="object"){tu(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Eu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof l=="function"&&(t==="formAction"?(n!=="input"&&Pe(e,n,"name",r.name,r,null),Pe(e,n,"formEncType",r.formEncType,r,null),Pe(e,n,"formMethod",r.formMethod,r,null),Pe(e,n,"formTarget",r.formTarget,r,null)):(Pe(e,n,"encType",r.encType,r,null),Pe(e,n,"method",r.method,r,null),Pe(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Eu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Kt);return;case"onScroll":a!=null&&Oe("scroll",e);return;case"onScrollEnd":a!=null&&Oe("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(K(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(K(60));(l!=null?l.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Eu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Oe("beforetoggle",e),Oe("toggle",e),wu(e,"popover",a);break;case"xlinkActuate":na(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":na(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":na(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":na(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":na(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":na(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":na(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":na(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":na(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":wu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Dx.get(t)||t,wu(e,t,a);else return}Be=!0}function zd(e,n,t,a,r,l){switch(t){case"style":Fp(e,a,l);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(K(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(K(60));(l!=null?l.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Al(e,a);else if(typeof a=="number"||typeof a=="bigint")Al(e,""+a);else return;break;case"onScroll":a!=null&&Oe("scroll",e);return;case"onScrollEnd":a!=null&&Oe("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Kt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Gp.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),l=t.slice(2,r?t.length-7:void 0),n=e[Wn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(l,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(l,a,r);break e}Be=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):wu(e,t,a)}return}Be=!0}function Rn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Oe("error",e),Oe("load",e);var a=!1,r=!1,l;for(l in t)if(t.hasOwnProperty(l)){var u=t[l];if(u!=null)switch(l){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(K(137,n));default:Pe(e,n,l,u,t,null)}}r&&Pe(e,n,"srcSet",t.srcSet,t,null),a&&Pe(e,n,"src",t.src,t,null);return;case"input":Oe("invalid",e);var f=l=u=r=null,m=null,g=null;for(a in t)if(t.hasOwnProperty(a)){var S=t[a];if(S!=null)switch(a){case"name":r=S;break;case"type":u=S;break;case"checked":m=S;break;case"defaultChecked":g=S;break;case"value":l=S;break;case"defaultValue":f=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(K(137,n));break;default:Pe(e,n,a,S,t,null)}}Qp(e,l,f,m,g,u,r,!1);return;case"select":Oe("invalid",e),a=u=l=null;for(r in t)if(t.hasOwnProperty(r)&&(f=t[r],f!=null))switch(r){case"value":l=f;break;case"defaultValue":u=f;break;case"multiple":a=f;default:Pe(e,n,r,f,t,null)}n=l,t=u,e.multiple=!!a,n!=null?xl(e,!!a,n,!1):t!=null&&xl(e,!!a,t,!0);return;case"textarea":Oe("invalid",e),l=r=a=null;for(u in t)if(t.hasOwnProperty(u)&&(f=t[u],f!=null))switch(u){case"value":a=f;break;case"defaultValue":r=f;break;case"children":l=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(K(91));break;default:Pe(e,n,u,f,t,null)}Xp(e,a,r,l);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Pe(e,n,m,a,t,null)}return;case"dialog":Oe("beforetoggle",e),Oe("toggle",e),Oe("cancel",e),Oe("close",e);break;case"iframe":case"object":Oe("load",e);break;case"video":case"audio":for(a=0;a<ns.length;a++)Oe(ns[a],e);break;case"image":Oe("error",e),Oe("load",e);break;case"details":Oe("toggle",e);break;case"embed":case"source":case"link":Oe("error",e),Oe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(g in t)if(t.hasOwnProperty(g)&&(a=t[g],a!=null))switch(g){case"children":case"dangerouslySetInnerHTML":throw Error(K(137,n));default:Pe(e,n,g,a,t,null)}return;default:if(lh(n)){for(S in t)t.hasOwnProperty(S)&&(a=t[S],a!==void 0&&zd(e,n,S,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Pe(e,n,f,a,t,null))}var dw={};function hw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,l=null,u=null,f=null,m=null,g=null,S=null;for(z in t){var w=t[z];if(t.hasOwnProperty(z)&&w!=null)switch(z){case"checked":break;case"value":break;case"defaultValue":m=w;default:a.hasOwnProperty(z)||Pe(e,n,z,null,a,w)}}for(var p in a){var z=a[p];if(w=t[p],a.hasOwnProperty(p)&&(z!=null||w!=null))switch(p){case"type":z!==w&&(Be=!0),l=z;break;case"name":z!==w&&(Be=!0),r=z;break;case"checked":z!==w&&(Be=!0),g=z;break;case"defaultChecked":z!==w&&(Be=!0),S=z;break;case"value":z!==w&&(Be=!0),u=z;break;case"defaultValue":z!==w&&(Be=!0),f=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(K(137,n));break;default:z!==w&&Pe(e,n,p,z,a,w)}}Hf(e,u,f,m,g,S,l,r);return;case"select":z=u=f=p=null;for(l in t)if(m=t[l],t.hasOwnProperty(l)&&m!=null)switch(l){case"value":break;case"multiple":z=m;default:a.hasOwnProperty(l)||Pe(e,n,l,null,a,m)}for(r in a)if(l=a[r],m=t[r],a.hasOwnProperty(r)&&(l!=null||m!=null))switch(r){case"value":l!==m&&(Be=!0),p=l;break;case"defaultValue":l!==m&&(Be=!0),f=l;break;case"multiple":l!==m&&(Be=!0),u=l;default:l!==m&&Pe(e,n,r,l,a,m)}n=f,t=u,a=z,p!=null?xl(e,!!t,p,!1):!!a!=!!t&&(n!=null?xl(e,!!t,n,!0):xl(e,!!t,t?[]:"",!1));return;case"textarea":z=p=null;for(f in t)if(r=t[f],t.hasOwnProperty(f)&&r!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Pe(e,n,f,null,a,r)}for(u in a)if(r=a[u],l=t[u],a.hasOwnProperty(u)&&(r!=null||l!=null))switch(u){case"value":r!==l&&(Be=!0),p=r;break;case"defaultValue":r!==l&&(Be=!0),z=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(K(91));break;default:r!==l&&Pe(e,n,u,r,a,l)}Zp(e,p,z);return;case"option":for(var A in t)if(p=t[A],t.hasOwnProperty(A)&&p!=null&&!a.hasOwnProperty(A))switch(A){case"selected":e.selected=!1;break;default:Pe(e,n,A,null,a,p)}for(m in a)if(p=a[m],z=t[m],a.hasOwnProperty(m)&&p!==z&&(p!=null||z!=null))switch(m){case"selected":p!==z&&(Be=!0),e.selected=p&&typeof p!="function"&&typeof p!="symbol";break;default:Pe(e,n,m,p,a,z)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var D in t)p=t[D],t.hasOwnProperty(D)&&p!=null&&!a.hasOwnProperty(D)&&Pe(e,n,D,null,a,p);for(g in a)if(p=a[g],z=t[g],a.hasOwnProperty(g)&&p!==z&&(p!=null||z!=null))switch(g){case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(K(137,n));break;default:Pe(e,n,g,p,a,z)}return;default:if(lh(n)){for(var Q in t)p=t[Q],t.hasOwnProperty(Q)&&p!==void 0&&!a.hasOwnProperty(Q)&&zd(e,n,Q,void 0,a,p);for(S in a)p=a[S],z=t[S],!a.hasOwnProperty(S)||p===z||p===void 0&&z===void 0||zd(e,n,S,p,a,z);return}}for(var _ in t)p=t[_],t.hasOwnProperty(_)&&p!=null&&!a.hasOwnProperty(_)&&Pe(e,n,_,null,a,p);for(w in a)p=a[w],z=t[w],!a.hasOwnProperty(w)||p===z||p==null&&z==null||Pe(e,n,w,p,a,z)}function bv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],l=r.transferSize,u=r.initiatorType,f=r.duration;if(l&&f&&bv(u)){for(u=0,f=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],g=m.startTime;if(g>f)break;var S=m.transferSize,w=m.initiatorType;S&&bv(w)&&(m=m.responseEnd,u+=S*(m<f?1:(f-g)/(m-g)))}if(--a,n+=8*(l+u)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Cd=null,_d=null;function as(e){return e.nodeType===9?e:e.ownerDocument}function xv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ng(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function tg(e,n,t,a){return t=as(t).createElement(e),t[Nn]=a,t[Wn]=n,Rn(t,e,n),zn(t),t}function Od(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var hf=null;function vw(){var e=window.event;return e&&e.type==="popstate"?e===hf?!1:(hf=e,!0):(hf=null,!1)}var Gh=typeof setTimeout=="function"?setTimeout:void 0,pw=typeof clearTimeout=="function"?clearTimeout:void 0,Sv=typeof Promise=="function"?Promise:void 0,wv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gh,yw=typeof queueMicrotask=="function"?queueMicrotask:typeof Sv<"u"?function(e){return Sv.resolve(null).then(e).catch(gw)}:Gh;function gw(e){setTimeout(function(){throw e})}function rr(e){return e==="head"}function Ev(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),kl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")vf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,vf(t);for(var l=t.firstChild;l;){var u=l.nextSibling,f=l.nodeName;l[ms]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&l.rel.toLowerCase()==="stylesheet"||t.removeChild(l),l=u}}else t==="body"&&vf(e.ownerDocument.body);t=r}while(t);kl(n)}function Tv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function ag(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var l=n[r];0<l.width&&0<l.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function rg(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function bw(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Nd(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return bw(n,t,e)}function xw(e){return e.documentElement.clientHeight}function Sw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ww(e,n,t,a,r,l,u,f,m){var g=n.nodeType===9?n:n.ownerDocument;try{var S=g.startViewTransition({update:function(){var p=g.defaultView,z=p.navigation&&p.navigation.transition,A=g.fonts.status;a();var D=[];if(A==="loaded"&&(xw(g),g.fonts.status==="loading"&&D.push(g.fonts.ready)),A=D.length,e!==null)for(var Q=e.suspenseyImages,_=0,C=0;C<Q.length;C++){var N=Q[C];if(!N.complete){var M=N.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<p.innerHeight&&M.left<p.innerWidth){if(_+=pg(N),_>Lu){D.length=A;break}N=new Promise(Sw.bind(N)),D.push(N)}}}if(0<D.length)return p=Promise.race([Promise.all(D),new Promise(function(X){return setTimeout(X,500)})]).then(r,r),(z?Promise.allSettled([z.finished,p]):p).then(l,l);if(r(),z)return z.finished.then(l,l);l()},types:t});g.__reactViewTransition=S;var w=[];return S.ready.then(function(){for(var p=g.documentElement.getAnimations({subtree:!0}),z=0;z<p.length;z++){var A=p[z],D=A.effect,Q=D.pseudoElement;if(Q!=null&&Q.startsWith("::view-transition")){w.push(A),A=D.getKeyframes();for(var _=Q=void 0,C=!0,N=0;N<A.length;N++){var M=A[N],X=M.width;if(Q===void 0)Q=X;else if(Q!==X){C=!1;break}if(X=M.height,_===void 0)_=X;else if(_!==X){C=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}C&&Q!==void 0&&_!==void 0&&(D.setKeyframes(A),C=getComputedStyle(D.target,D.pseudoElement),C.width!==Q||C.height!==_)&&(C=A[0],C.width=Q,C.height=_,C=A[A.length-1],C.width=Q,C.height=_,D.setKeyframes(A))}}u()},function(p){g.__reactViewTransition===S&&(g.__reactViewTransition=null);try{if(typeof p=="object"&&p!==null)switch(p.name){case"InvalidStateError":(p.message==="View transition was skipped because document visibility state is hidden."||p.message==="Skipping view transition because document visibility state has become hidden."||p.message==="Skipping view transition because viewport size changed."||p.message==="Transition was aborted because of invalid state")&&(p=null)}p!==null&&m(p)}finally{a(),r(),u()}}),S.finished.finally(function(){for(var p=0;p<w.length;p++)w[p].cancel();g.__reactViewTransition===S&&(g.__reactViewTransition=null),f()}),S}catch{return a(),r(),u(),null}}function Er(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Er.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:Qe({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Er.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var l=t[r].effect;l!==null&&l.target===e&&l.pseudoElement===n&&a.push(t[r])}return a};Er.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function lg(e){return{name:e,group:new Er("group",e),imagePair:new Er("image-pair",e),old:new Er("old",e),new:new Er("new",e)}}function dt(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}dt.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var l=this._eventListeners;if(ig(l,e,n,t)===-1){var u=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){u.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=u.removeEventListener.bind(u,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Hl(t),l.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:r}),Jn(this._fragmentFiber.child,!1,Ew,e,f,a)}this._eventListeners=l}};function Ew(e,n,t,a){return xn(e).addEventListener(n,t,a),!1}dt.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=ig(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var l=r.cleanup;r=Hl(r.optionsOrUseCapture),Jn(this._fragmentFiber.child,!1,Tw,e,t,r),a.splice(n,1),l!==null&&l()}};function Tw(e,n,t,a){return xn(e).removeEventListener(n,t,a),!1}function Hl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ig(e,n,t,a){if(e.length===0)return-1;a=zv(a);for(var r=0;r<e.length;r++){var l=e[r];if(l.type===n&&l.listener===t&&zv(l.optionsOrUseCapture)===a)return r}return-1}dt.prototype.dispatchEvent=function(e){var n=kr(this._fragmentFiber);if(n===null)return!0;n=xn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var l=t[r];a.addEventListener(l.type,l.attachedListener,Hl(l.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)l=t[r],a.removeEventListener(l.type,l.attachedListener,Hl(l.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};dt.prototype.focus=function(e){Jn(this._fragmentFiber.child,!0,sg,e,void 0,void 0)};function sg(e,n){return e.tag===6?!1:(e=xn(e),Uw(e,n))}dt.prototype.focusLast=function(e){var n=[];Jn(this._fragmentFiber.child,!0,Vh,n,void 0,void 0);for(var t=n.length-1;0<=t&&!sg(n[t],e);t--);};function Vh(e,n){return n.push(e),!1}dt.prototype.blur=function(){var e=kr(this._fragmentFiber);e!==null&&(e=xn(e),e=as(e).activeElement,e!==null&&Jn(this._fragmentFiber.child,!1,zw,e,void 0,void 0))};function zw(e,n){return e.tag===6?!1:(e=xn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}dt.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Jn(this._fragmentFiber.child,!1,Cw,e,void 0,void 0)};function Cw(e,n){return e.tag===6||(e=xn(e),n.observe(e)),!1}dt.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),Jn(this._fragmentFiber.child,!1,_w,e,void 0,void 0);for(var t=n=0;t<Nt.length;t++){var a=Nt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Nt[n++]=a}Nt.length=n}};function _w(e,n){return e.tag===6||(e=xn(e),n.unobserve(e)),!1}var Nt=[],mf=!1;function Ow(e,n,t){Nt.push({fragmentInstance:e,observer:n,instance:t}),mf||(mf=!0,Hw(function(){mf=!1;var a=Nt;Nt=[];for(var r=0;r<a.length;r++){var l=a[r];l.observer.unobserve(l.instance)}}))}dt.prototype.getClientRects=function(){var e=[];return Jn(this._fragmentFiber.child,!1,Nw,e,void 0,void 0),e};function Nw(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=xn(e),n.push.apply(n,e.getClientRects());return!1}dt.prototype.getRootNode=function(e){var n=kr(this._fragmentFiber);return n===null?this:xn(n).getRootNode(e)};dt.prototype.compareDocumentPosition=function(e){var n=kr(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];Jn(this._fragmentFiber.child,!1,Vh,t,void 0,void 0);var a=xn(n);if(t.length===0){if(t=a,lm(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Dp(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=xn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=xn(t[0]),r=xn(t[t.length-1]);var l=lm(this._fragmentFiber)?n.parentElement:a;if(l==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=l.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,l=l.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var u=n.compareDocumentPosition(e),f=r.compareDocumentPosition(e),m=u&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&l&&u&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||l&&r===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!l&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:u,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Dw(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Dw(e,n,t,a,r){var l=wr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!l)e:{for(;l!==null;){if(l.tag===7&&(l===n||l.alternate===n)){t=!0;break e}l=l.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(l===null)return l=r.ownerDocument,r===l||r===l.documentElement||r===l.body;e:{for(l=n,n=kr(n);l!==null;){if(!(l.tag!==5&&l.tag!==3&&l.tag!==27||l!==n&&l.alternate!==n)){l=!0;break e}l=l.return}l=!1}return l}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!l)&&!(n=l===t)&&(n=Cf(t,l,im),n===null?n=!1:(Jn(n,!0,rx,l,t),l=sl,sl=null,n=l!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!l)&&!(n=l===a)&&(n=Cf(a,l,im),n===null?n=!1:(Jn(n,!0,lx,l,a),l=sl,zf=sl=null,n=l!==null)),n):!1}function Cv(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}dt.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(K(566));var n=[];Jn(this._fragmentFiber.child,!1,Vh,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Dp(this._fragmentFiber);if(a=t?a[1]||a[0]||kr(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=xn(a),Cv(e,t);return}if(a=xn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=xn(r),Cv(r,t)):xn(r).scrollIntoView(e),a+=t?-1:1}};function Aw(e,n){return e=xn(e),ug(e,n),!1}function ug(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function og(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,Hl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(l){for(var u=0,f=0;f<Nt.length;f++){var m=Nt[f];(m.fragmentInstance!==n||m.observer!==l||m.instance!==e)&&(Nt[u++]=m)}Nt.length=u,l.observe(e)}),ug(e,n))}function jw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,Hl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(l){typeof l.rootMargin=="string"?Ow(n,l,e):l.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Dd(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Dd(t),Do(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Rw(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ms])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(l=e.getAttribute("rel"),l==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(l!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(l=e.getAttribute("src"),(l!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&l&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var l=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===l)return e}else return e;if(e=wt(e.nextSibling),e===null)break}return null}function Mw(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wt(e.nextSibling),e===null))return null;return e}function cg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wt(e.nextSibling),e===null))return null;return e}function Ad(e){return e.data==="$?"||e.data==="$~"}function $h(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Bw(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function wt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var jd=null;function _v(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return wt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Ov(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Uw(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function Hw(e){wv(function(){wv(function(n){return e(n)})})}function fg(e,n,t){switch(n=as(t),e){case"html":if(e=n.documentElement,!e)throw Error(K(452));return e;case"head":if(e=n.head,!e)throw Error(K(453));return e;case"body":if(e=n.body,!e)throw Error(K(454));return e;default:throw Error(K(451))}}function dg(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Pe(e,n,a,null,dw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Kt&&(e.onclick=null),Do(e)}function vf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Do(e)}var Et=new Map,Nv=new Set;function rs(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var pa=Ye.d;Ye.d={f:Lw,r:Yw,D:qw,C:kw,L:Kw,m:Pw,X:Gw,S:Iw,M:Vw};function Lw(){var e=pa.f(),n=Io();return e||n}function Yw(e){var n=Vl(e);n!==null&&n.tag===5&&n.type==="form"?Fy(n):pa.r(e)}var Xl=typeof document>"u"?null:document;function hg(e,n,t){var a=Xl;if(a&&typeof n=="string"&&n){var r=bt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Nv.has(r)||(Nv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Rn(n,"link",e),zn(n),a.head.appendChild(n)))}}function qw(e){pa.D(e),hg("dns-prefetch",e,null)}function kw(e,n){pa.C(e,n),hg("preconnect",e,n)}function Kw(e,n,t){pa.L(e,n,t);var a=Xl;if(a&&e&&n){var r='link[rel="preload"][as="'+bt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+bt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+bt(t.imageSizes)+'"]')):r+='[href="'+bt(e)+'"]';var l=r;switch(n){case"style":l=Ll(e);break;case"script":l=Fl(e)}if(!(Et.has(l)||(e=Qe({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Et.set(l,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(xs(l))||n==="script"&&a.querySelector(Ss(l))))){var u=a.createElement("link");Rn(u,"link",e),n==="style"&&(u[Qu]=!0,u.onload=u.onerror=function(){Pp(u)}),zn(u),a.head.appendChild(u)}}}function Pw(e,n){pa.m(e,n);var t=Xl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+bt(a)+'"][href="'+bt(e)+'"]',l=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":l=Fl(e)}if(!Et.has(l)&&(e=Qe({rel:"modulepreload",href:e},n),Et.set(l,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Ss(l)))return}a=t.createElement("link"),Rn(a,"link",e),zn(a),t.head.appendChild(a)}}}function Iw(e,n,t){pa.S(e,n,t);var a=Xl;if(a&&e){var r=bl(a).hoistableStyles,l=Ll(e);n=n||"default";var u=r.get(l);if(!u){var f={loading:0,preload:null};if(u=a.querySelector(xs(l)))f.loading=5;else{e=Qe({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Et.get(l))&&Qh(e,t);var m=u=a.createElement("link");zn(m),Rn(m,"link",e),m._p=new Promise(function(g,S){m.onload=g,m.onerror=S}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Uu(u,n,a)}u={type:"stylesheet",instance:u,count:1,state:f},r.set(l,u)}}}function Gw(e,n){pa.X(e,n);var t=Xl;if(t&&e){var a=bl(t).hoistableScripts,r=Fl(e),l=a.get(r);l||(l=t.querySelector(Ss(r)),l||(e=Qe({src:e,async:!0},n),(n=Et.get(r))&&Zh(e,n),l=t.createElement("script"),zn(l),Rn(l,"link",e),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(r,l))}}function Vw(e,n){pa.M(e,n);var t=Xl;if(t&&e){var a=bl(t).hoistableScripts,r=Fl(e),l=a.get(r);l||(l=t.querySelector(Ss(r)),l||(e=Qe({src:e,async:!0,type:"module"},n),(n=Et.get(r))&&Zh(e,n),l=t.createElement("script"),zn(l),Rn(l,"link",e),t.head.appendChild(l)),l={type:"script",instance:l,count:1,state:null},a.set(r,l))}}function Dv(e,n,t,a){var r=(r=ka.current)?rs(r):null;if(!r)throw Error(K(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Ll(t.href),n=bl(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Ll(t.href);var l=bl(r).hoistableStyles,u=l.get(e);if(u||(r=r.ownerDocument||r,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},l.set(e,u),(l=r.querySelector(xs(e)))?l._p||(u.instance=l,u.state.loading=5):(l=Et.get(e),l||(l={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Et.set(e,l)),$w(r,e,l,u.state))),n&&a===null)throw Error(K(528,""));return u}if(n&&a!==null)throw Error(K(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Fl(t),n=bl(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(K(444,e))}}function Ll(e){return'href="'+bt(e)+'"'}function xs(e){return'link[rel="stylesheet"]['+e+"]"}function mg(e){return Qe({},e,{"data-precedence":e.precedence,precedence:null})}function $w(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Qu]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Qu]=!0,n.onload=n.onerror=Pp.bind(null,n),Rn(n,"link",t),zn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Fl(e){return'[src="'+bt(e)+'"]'}function Ss(e){return"script[async]"+e}function Av(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+bt(t.href)+'"]');if(a)return n.instance=a,zn(a),a;var r=Qe({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),zn(a),Rn(a,"style",r),Uu(a,t.precedence,e),n.instance=a;case"stylesheet":r=Ll(t.href);var l=e.querySelector(xs(r));if(l)return n.state.loading|=4,n.instance=l,zn(l),l;a=mg(t),(r=Et.get(r))&&Qh(a,r),l=(e.ownerDocument||e).createElement("link"),zn(l);var u=l;return u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),Rn(l,"link",a),n.state.loading|=4,Uu(l,t.precedence,e),n.instance=l;case"script":return l=Fl(t.src),(r=e.querySelector(Ss(l)))?(n.instance=r,zn(r),r):(a=t,(r=Et.get(l))&&(a=Qe({},t),Zh(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),zn(r),Rn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(K(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Uu(a,t.precedence,e));return n.instance}function Uu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,l=r,u=0;u<a.length;u++){var f=a[u];if(f.dataset.precedence===n)l=f;else if(l!==r)break}l?l.parentNode.insertBefore(e,l.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Qh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Zh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Hu=null;function jv(e,n,t){if(Hu===null){var a=new Map,r=Hu=new Map;r.set(t,a)}else r=Hu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var l=t[r];if(!(l[ms]||l[Nn]||e==="link"&&l.getAttribute("rel")==="stylesheet")&&l.namespaceURI!=="http://www.w3.org/2000/svg"){var u=l.getAttribute(n)||"";u=e+u;var f=a.get(u);f?f.push(l):a.set(u,[l])}}return a}function Rd(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function Qw(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Rv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function vg(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function pg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Mv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=pg(n),e.suspenseyImages.push(n)),e=Fw.bind(e),n.decode().then(e,e))}function Zw(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Ll(a.href),l=n.querySelector(xs(r));if(l){n=l._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ls.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=l,zn(l);return}l=n.ownerDocument||n,a=mg(a),(r=Et.get(r))&&Qh(a,r),l=l.createElement("link"),zn(l);var u=l;u._p=new Promise(function(f,m){u.onload=f,u.onerror=m}),Rn(l,"link",a),t.instance=l}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=ls.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Lu=0;function Xw(e,n){return e.stylesheets&&e.count===0&&Yu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Yu(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4+n);0<e.imgBytes&&Lu===0&&(Lu=62500*mw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Yu(e,e.stylesheets),e.unsuspend)){var l=e.unsuspend;e.unsuspend=null,l()}},(e.imgBytes>Lu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function yg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Yu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function ls(){this.count--,yg(this)}function Fw(){this.imgCount--,yg(this)}var go=null;function Yu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,go=new Map,n.forEach(Jw,e),go=null,ls.call(e))}function Jw(e,n){if(!(n.state.loading&4)){var t=go.get(e);if(t)var a=t.get(null);else{t=new Map,go.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),l=0;l<r.length;l++){var u=r[l];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(t.set(u.dataset.precedence,u),a=u)}a&&t.set(null,a)}r=n.instance,u=r.getAttribute("data-precedence"),l=t.get(u)||a,l===a&&t.set(null,r),t.set(u,r),this.count++,a=ls.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),l?l.parentNode.insertBefore(r,l.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Yl={$$typeof:kt,Provider:null,Consumer:null,_currentValue:zr,_currentValue2:zr,_threadCount:0};function Ww(e,n,t,a,r,l,u,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Yc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yc(0),this.hiddenUpdates=Yc(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=l,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function gg(e,n,t,a,r,l,u,f,m,g,S,w){return e=new Ww(e,n,t,u,m,g,S,w,f),n=1,l===!0&&(n|=24),l=Xn(3,null,null,n),e.current=l,l.stateNode=e,n=vh(),n.refCount++,e.pooledCache=n,n.refCount++,l.memoizedState={element:a,isDehydrated:t,cache:n},gh(l),e}function bg(e){return e?(e=vl,e):vl}function xg(e,n,t,a,r,l){r=bg(r),a.context===null?a.context=r:a.pendingContext=r,a=Pa(n),a.payload={element:t},l=l===void 0?null:l,l!==null&&(a.callback=l),t=Ia(e,a,n),t!==null&&(Fn(t,e,n),Ri(t,e,n))}function Bv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function Xh(e,n){Bv(e,n),(e=e.alternate)&&Bv(e,n)}function Sg(e){if(e.tag===13||e.tag===31){var n=Ir(e,67108864);n!==null&&Fn(n,e,67108864),Xh(e,67108864)}}function Uv(e){if(e.tag===13||e.tag===31){var n=ct();n=ah(n);var t=Ir(e,n);t!==null&&Fn(t,e,n),Xh(e,n)}}var ql=!0;function e3(e,n,t,a){var r=ge.T;ge.T=null;var l=Ye.p;try{Ye.p=2,Fh(e,n,t,a)}finally{Ye.p=l,ge.T=r}}function n3(e,n,t,a){var r=ge.T;ge.T=null;var l=Ye.p;try{Ye.p=8,Fh(e,n,t,a)}finally{Ye.p=l,ge.T=r}}function Fh(e,n,t,a){if(ql){var r=Md(a);if(r===null)df(e,n,a,bo,t),Hv(e,a);else if(a3(r,e,n,t,a))a.stopPropagation();else if(Hv(e,a),n&4&&-1<t3.indexOf(e)){for(;r!==null;){var l=Vl(r);if(l!==null)switch(l.tag){case 3:if(l=l.stateNode,l.current.memoizedState.isDehydrated){var u=br(l.pendingLanes);if(u!==0){var f=l;for(f.pendingLanes|=2,f.entangledLanes|=2;u;){var m=1<<31-ot(u);f.entanglements[1]|=m,u&=~m}Xt(l),!(Le&6)&&(ho=st()+500,bs(0))}}break;case 31:case 13:f=Ir(l,2),f!==null&&Fn(f,l,2),Io(),Xh(l,2)}if(l=Md(a),l===null&&df(e,n,a,bo,t),l===r)break;r=l}r!==null&&a.stopPropagation()}else df(e,n,a,null,t)}}function Md(e){return e=ih(e),Jh(e)}var bo=null;function Jh(e){if(bo=null,e=wr(e),e!==null){var n=cs(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=_p(n),e!==null)return e;e=null}else if(t===31){if(e=Op(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return bo=e,null}function wg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mx()){case Mp:return 2;case Bp:return 8;case $u:case vx:return 32;case Up:return 268435456;default:return 32}default:return 32}}var Bd=!1,Qa=null,Za=null,Xa=null,is=new Map,ss=new Map,Ra=[],t3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hv(e,n){switch(e){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Xa=null;break;case"pointerover":case"pointerout":is.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ss.delete(n.pointerId)}}function yi(e,n,t,a,r,l){return e===null||e.nativeEvent!==l?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:l,targetContainers:[r]},n!==null&&(n=Vl(n),n!==null&&Sg(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function a3(e,n,t,a,r){switch(n){case"focusin":return Qa=yi(Qa,e,n,t,a,r),!0;case"dragenter":return Za=yi(Za,e,n,t,a,r),!0;case"mouseover":return Xa=yi(Xa,e,n,t,a,r),!0;case"pointerover":var l=r.pointerId;return is.set(l,yi(is.get(l)||null,e,n,t,a,r)),!0;case"gotpointercapture":return l=r.pointerId,ss.set(l,yi(ss.get(l)||null,e,n,t,a,r)),!0}return!1}function Eg(e){var n=wr(e.target);if(n!==null){var t=cs(n);if(t!==null){if(n=t.tag,n===13){if(n=_p(t),n!==null){e.blockedOn=n,cm(e.priority,function(){Uv(t)});return}}else if(n===31){if(n=Op(t),n!==null){e.blockedOn=n,cm(e.priority,function(){Uv(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Md(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Lf=a,t.target.dispatchEvent(a),Lf=null}else return n=Vl(t),n!==null&&Sg(n),e.blockedOn=t,!1;n.shift()}return!0}function Lv(e,n,t){qu(e)&&t.delete(n)}function r3(){Bd=!1,Qa!==null&&qu(Qa)&&(Qa=null),Za!==null&&qu(Za)&&(Za=null),Xa!==null&&qu(Xa)&&(Xa=null),is.forEach(Lv),ss.forEach(Lv)}function hu(e,n){e.blockedOn===n&&(e.blockedOn=null,Bd||(Bd=!0,Sn.unstable_scheduleCallback(Sn.unstable_NormalPriority,r3)))}var mu=null;function Yv(e){mu!==e&&(mu=e,Sn.unstable_scheduleCallback(Sn.unstable_NormalPriority,function(){mu===e&&(mu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(Jh(a||t)===null)continue;break}var l=Vl(t);l!==null&&(e.splice(n,3),n-=3,ed(l,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function kl(e){function n(m){return hu(m,e)}Qa!==null&&hu(Qa,e),Za!==null&&hu(Za,e),Xa!==null&&hu(Xa,e),is.forEach(n),ss.forEach(n);for(var t=0;t<Ra.length;t++){var a=Ra[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Ra.length&&(t=Ra[0],t.blockedOn===null);)Eg(t),t.blockedOn===null&&Ra.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],l=t[a+1],u=r[Wn]||null;if(typeof l=="function")u||Yv(t);else if(u){var f=null;if(l&&l.hasAttribute("formAction")){if(r=l,u=l[Wn]||null)f=u.formAction;else if(Jh(r)!==null)continue}else f=u.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),Yv(t)}}}function Tg(){function e(l){l.canIntercept&&l.info==="react-transition"&&l.intercept({handler:function(){return new Promise(function(u){return r=u})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var l=navigation.currentEntry;l&&l.url!=null&&navigation.navigate(l.url,{state:l.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function Wh(e){this._internalRoot=e}$o.prototype.render=Wh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(K(409));var t=n.current,a=ct();xg(t,a,e,n,null,null)};$o.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;xg(e.current,2,null,e,null,null),Io(),n[Gl]=null}};function $o(e){this._internalRoot=e}$o.prototype.unstable_scheduleHydration=function(e){if(e){var n=Kp();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Ra.length&&n!==0&&n<Ra[t].priority;t++);Ra.splice(t,0,e),t===0&&Eg(e)}};var qv=zp.version;if(qv!=="19.3.1")throw Error(K(527,qv,"19.3.1"));Ye.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(K(188)):(e=Object.keys(e).join(","),Error(K(268,e)));return e=ax(n),e=e!==null?Np(e):null,e=e===null?null:e.stateNode,e};var l3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:ge,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vu.isDisabled&&vu.supportsFiber)try{fs=vu.inject(l3),ut=vu}catch{}}_o.createRoot=function(e,n){if(!Cp(e))throw Error(K(299));var t=!1,a="",r=l1,l=i1,u=s1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError)),n=gg(e,1,!1,null,null,t,a,null,r,l,u,Tg),e[Gl]=n.current,Ih(e),new Wh(n)};_o.hydrateRoot=function(e,n,t){if(!Cp(e))throw Error(K(299));var a=!1,r="",l=l1,u=i1,f=s1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=gg(e,1,!0,n,t??null,a,r,m,l,u,f,Tg),n.context=bg(null),t=n.current,a=ct(),a=ah(a),r=Pa(a),r.callback=null,Ia(t,r,a),t=a,n.current.lanes=t,hs(n,t),Xt(n),e[Gl]=n.current,Ih(e),new $o(n)};_o.version="19.3.1";function zg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zg)}catch(e){console.error(e)}}zg(),bp.exports=_o;var i3=bp.exports;const s3={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},u3="--accent",o3=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function c3(e){return typeof e=="string"&&o3.test(e.trim())}function f3(e,n){var a;const t="documentElement"in n?n.documentElement:n;c3(e.accentColor)&&t.style.setProperty(u3,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ae=(e,n)=>({zh:e,en:n}),d3=[1,2,3],h3=["mainProduct","service","thirdParty"],m3=[2,3,4,5],v3=[1,2,3,4,5],p3=[1,2,3,4,5],y3=["q1","q2","q3","q4","y2","y3","y4","y5"],kv={mainProduct:ae("主產品","Main product"),service:ae("服務","Service"),thirdParty:ae("第三方產品","Third-party product")},g3=[-.5,.5],b3=[0,.6],us=[0,1],x3=[0,1e6],Cg=[0,1e6],Kv=[0,1e8],S3=[0,1e5],w3=1,E3=10,T3=[1,50],z3=0,C3=.5,_3=.1,_g={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},Og={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},O3=["E","F","G","H"],N3=["I","J","K","L","M"],D3=["H","I","J","K","L"],A3=["H","I","J","K","L","M","N","O"],pu={q1:ae("第 1 年 Q1","Y1 Q1"),q2:ae("第 1 年 Q2","Y1 Q2"),q3:ae("第 1 年 Q3","Y1 Q3"),q4:ae("第 1 年 Q4","Y1 Q4"),y2:ae("第 2 年","Year 2"),y3:ae("第 3 年","Year 3"),y4:ae("第 4 年","Year 4"),y5:ae("第 5 年","Year 5")},j3={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function R3(e){const n=j3[e.id];return n===void 0?e:{...e,anchor:n}}const Dr=()=>({id:"range01",level:"error",message:ae("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),M3=()=>({id:"priceChangeRange",level:"error",message:ae("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),B3=()=>({id:"termInteger",level:"error",message:ae("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),U3=e=>({id:"renewalVsPrice",level:"warning",message:ae("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${C3} && plan[${JSON.stringify(e)}] > ${_3}`}),H3=e=>({id:"marginJump",level:"warning",message:ae("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Ki={source:"待補來源",asOf:"unverified"},L3=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Ki},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Ki},{segment:"消費硬體回購",range:[.15,.4],...Ki}],Y3=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Ki}]},q3=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Ki}],Kl=e=>ae(`收入流 ${e}`,`Stream ${e}`),k3=(e,n)=>ae(`收入流 ${e}：${kv[n].zh}`,`Stream ${e}: ${kv[n].en}`);function K3(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ae(`${Kl(e).zh}名稱`,`${Kl(e).en} name`),question:ae("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ae("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${_g[e].name}`,repeat:"stream"}}function P3(e,n,t){const a=`product.stream.${e}.element.${n}`,r=k3(e,n),l={id:`${a}.price`,session:1,unit:"currency",label:ae(`${r.zh}單價`,`${r.en} price`),question:ae("一份合約賣多少錢？","What does one contract sell for?"),why:ae("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:x3,leverage:"high",source:`T1!D${t}`,repeat:"element"},u=m3.map((w,p)=>({id:`${a}.priceChange.${w}`,session:1,unit:"percent",label:ae(`${r.zh} 第 ${w} 年調價`,`${r.en} price change, year ${w}`),question:ae(`第 ${w} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${w}, up or down?`),why:ae("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:g3,...w===2?{benchmarks:q3()}:{},sanityRules:[M3()],leverage:"low",source:`T1!${O3[p]}${t}`,repeat:"year"})),f=v3.map((w,p)=>{const z=`${a}.grossMargin.${w}`,A=w>1?`${a}.grossMargin.${w-1}`:void 0;return{id:z,session:1,unit:"percent",label:ae(`${r.zh} 第 ${w} 年毛利率`,`${r.en} gross margin, year ${w}`),question:ae(`第 ${w} 年，每賣 100 元能留下幾元毛利？`,`In year ${w}, of every 100 you sell, how much is gross profit?`),why:ae("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:us,...w===1?{benchmarks:Y3(n)}:{},sanityRules:A===void 0?[Dr()]:[Dr(),H3(A)],leverage:"high",source:`T1!${N3[p]}${t}`,repeat:"year"}}),m=(w,p,z,A,D,Q)=>({id:`${a}.${w}`,session:1,unit:"percent",label:ae(`${r.zh} ${z}`,`${r.en} ${A}`),question:D,why:Q,affects:["revenue","grossProfit"],default:0,validRange:us,sanityRules:[Dr()],leverage:"medium",source:`T1!${p}${t}`,repeat:"element"}),g={id:`${a}.contractTerm`,session:1,unit:"months",label:ae(`${r.zh} 合約期`,`${r.en} contract term`),question:ae("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ae("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:w3,validRange:[1,60],sanityRules:[B3()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function S(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",ae("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ae("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",ae("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ae("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",ae("門市賣你的產品，抽多少比例？","What share does a store take?"),ae("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[l,...u,...f,g,...S()]}function I3(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ae(`${Kl(e).zh} 回購率`,`${Kl(e).en} renewal rate`),question:ae("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ae("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:z3,validRange:us,benchmarks:L3(),sanityRules:[Dr(),U3(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function G3(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ae(`${Kl(e).zh} 流失率`,`${Kl(e).en} churn rate`),question:ae("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ae("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:b3,sanityRules:[Dr()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function V3(e){const n=_g[e];return[K3(e),...h3.flatMap(t=>P3(e,t,n.elements[t])),I3(e,n.elements.mainProduct),G3(e)]}function $3(){const e={id:"product.capex.method",session:1,unit:"enum",label:ae("資本支出算法","Capex method"),question:ae("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:ae("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ae("資本支出最低金額","Capex floor"),question:ae("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:ae("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Kv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ae("資本支出佔營收比例","Capex share of revenue"),question:ae("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ae("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:us,sanityRules:[Dr()],leverage:"low",source:"T1!F36"},a=p3.map((r,l)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ae(`第 ${r} 年資本支出（自己填）`,`Capex you enter, year ${r}`),question:ae(`第 ${r} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${r}?`),why:ae("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Kv,leverage:"low",source:`T1!${D3[l]}37`,repeat:"year"}));return[e,n,t,...a]}function Q3(e,n,t){const a=Og[e],r=`product.${e}.role.${n}`,l=ae(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),u={id:`${r}.name`,session:1,unit:"text",label:ae(`${l.zh}名稱`,`${l.en} name`),question:ae("這個職位叫什麼名字？","What is this role called?"),why:ae("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ae(`${l.zh}月薪`,`${l.en} monthly salary`),question:ae("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ae("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Cg,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ae(`${l.zh}薪資佔營收比例`,`${l.en} salary share of revenue`),question:ae("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ae("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:us,sanityRules:[Dr()],leverage:"low",source:`T1!F${t}`,repeat:"role"},g={id:`${r}.manualFlag`,session:1,unit:"enum",label:ae(`${l.zh}人數自己填`,`${l.en} manual headcount`),question:ae("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ae("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},S=y3.map((w,p)=>({id:`${r}.headcount.${w}`,session:1,unit:"count",label:ae(`${l.zh}人數（${pu[w].zh}）`,`${l.en} headcount (${pu[w].en})`),question:ae(`${pu[w].zh}這一期的起始人數是多少？`,`How many people do you start ${pu[w].en} with?`),why:ae("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:S3,leverage:"low",source:`T1!${A3[p]}${t}`,repeat:"period"}));return[u,f,m,g,...S]}function Pv(e){const n=Og[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ae(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ae("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ae("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Cg,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ae(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ae("一個主管最多帶多少人？","How many people can one manager lead?"),why:ae("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:E3,validRange:T3,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,l)=>Q3(e,l+1,n.roleFirstRow+l)).flat();return[...t,...a]}const Z3=[...d3.flatMap(V3),...$3(),...Pv("dev"),...Pv("support")].map(R3),e0=["q1","q2","q3","q4","y2","y3","y4","y5"],X3={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},Ng={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},n0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},t0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},F3={1:0,2:25,3:50},Lt={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},J3={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function W3(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,l=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${l} === value`}}const eE={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},a0=[0,1e4],nE=[0,1e3],Dg=[0,1e6],tE=[0,1e5],Iv=[0,1e8],aE=[1,100],rE=[0,1],lE=10,iE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],sE=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:iE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],uE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function oE(){const e=[];for(const n of[1,2,3])for(const t of sE)for(const a of e0){const r=t.id==="direct.local.unitsPerHC",l=[Lt];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&l.push(J3),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&l.push(W3(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${n0[a]}）`,en:`${t.labelEn} (${t0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?a0:nE,benchmarks:t.benchmarks,sanityRules:l,leverage:t.leverage,source:`T2!${X3[a]}${t.row+F3[n]}`,repeat:uE})}return e}const cE=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],Ag="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function fE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Ag}}function dE(){const e=[];for(const n of cE){const t=fE();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Dg,sanityRules:[Lt],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:lE,validRange:aE,sanityRules:[Lt],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of e0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${n0[a]}）`,en:`${n.roleEn} headcount (${t0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:a0,sanityRules:[Lt],source:`T2!${Ng[a]}${n.row}`,repeat:Ag})}return e}const hE=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],mE={1:"K",2:"L",3:"M",4:"N",5:"O"};function vE(){const e=[];for(const n of hE){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Dg,sanityRules:[Lt],source:`T2!D${n.row}`});for(const t of e0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${n0[t]}）`,en:`${n.roleEn} headcount (${t0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:a0,sanityRules:[Lt],source:`T2!${Ng[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Iv,sanityRules:[Lt],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:rE,sanityRules:[Lt,eE],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Iv,sanityRules:[Lt],source:`T2!${mE[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:tE,sanityRules:[Lt],source:"T2!D117"}),e}const pE=[...oE(),...dE(),...vE()],Pl=[0,1],qr=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),yE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",gE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:yE}),bE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Pl,sanityRules:[qr()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Pl,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[qr(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],xE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],SE=xE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Pl,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[qr(),gE()],leverage:"high",source:`T3!${e.cell}`})),jg=[1,2,3,4,5],Rg=["D","E","F","G","H"],wE=jg.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Pl,sanityRules:[qr()],leverage:"low",source:`T3!${Rg[n]}18`,repeat:"y=1..5"})),EE=jg.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Pl,sanityRules:[qr(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Rg[n]}19`,repeat:"y=1..5"})),TE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Pl,sanityRules:[qr()],leverage:"high",source:"T3!D13"},...SE,...wE,...EE],r0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],zE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Qo=[];r0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;Qo.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});r0.forEach(({row:e},n)=>{const t=n+1;Qo.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});r0.forEach(({row:e},n)=>{const t=n+1;zE.forEach(a=>{Qo.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const CE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[qr()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],_E=[...bE,...TE,...Qo,...CE],ws=[...Z3,...pE,..._E];function OE(e){return ws.filter(n=>n.session===e)}var Mg={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(J0,function(){var t=function(i,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,d){o.__proto__=d}||function(o,d){for(var h in d)Object.prototype.hasOwnProperty.call(d,h)&&(o[h]=d[h])},t(i,s)};function a(i,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(i,s);function o(){this.constructor=i}i.prototype=s===null?Object.create(s):(o.prototype=s.prototype,new o)}var r=function(){return r=Object.assign||function(s){for(var o,d=1,h=arguments.length;d<h;d++){o=arguments[d];for(var v in o)Object.prototype.hasOwnProperty.call(o,v)&&(s[v]=o[v])}return s},r.apply(this,arguments)};function l(i,s,o){for(var d=0,h=s.length,v;d<h;d++)(v||!(d in s))&&(v||(v=Array.prototype.slice.call(s,0,d)),v[d]=s[d]);return i.concat(v||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var u=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:J0,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!u.Promise&&(u.Promise=Promise);function g(i,s){return typeof s!="object"||f(s).forEach(function(o){i[o]=s[o]}),i}var S=Object.getPrototypeOf,w={}.hasOwnProperty;function p(i,s){return w.call(i,s)}function z(i,s){typeof s=="function"&&(s=s(S(i))),(typeof Reflect>"u"?f:Reflect.ownKeys)(s).forEach(function(o){D(i,o,s[o])})}var A=Object.defineProperty;function D(i,s,o,d){A(i,s,g(o&&p(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},d))}function Q(i){return{from:function(s){return i.prototype=Object.create(s.prototype),D(i.prototype,"constructor",i),{extend:z.bind(null,i.prototype)}}}}var _=Object.getOwnPropertyDescriptor;function C(i,s){var o=_(i,s),d;return o||(d=S(i))&&C(d,s)}var N=[].slice;function M(i,s,o){return N.call(i,s,o)}function X(i,s){return s(i)}function J(i){if(!i)throw new Error("Assertion Failed")}function Z(i){u.setImmediate?setImmediate(i):setTimeout(i,0)}function te(i,s){return i.reduce(function(o,d,h){var v=s(d,h);return v&&(o[v[0]]=v[1]),o},{})}function we(i,s){if(typeof s=="string"&&p(i,s))return i[s];if(!s)return i;if(typeof s!="string"){for(var o=[],d=0,h=s.length;d<h;++d){var v=we(i,s[d]);o.push(v)}return o}var y=s.indexOf(".");if(y!==-1){var E=i[s.substr(0,y)];return E==null?void 0:we(E,s.substr(y+1))}}function oe(i,s,o){if(!(!i||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(i)))if(typeof s!="string"&&"length"in s){J(typeof o!="string"&&"length"in o);for(var d=0,h=s.length;d<h;++d)oe(i,s[d],o[d])}else{var v=s.indexOf(".");if(v!==-1){var y=s.substr(0,v),E=s.substr(v+1);if(E==="")o===void 0?m(i)&&!isNaN(parseInt(y))?i.splice(y,1):delete i[y]:i[y]=o;else{var T=i[y];if(!T||!p(i,y)){if(o===void 0)return;T=i[y]={}}oe(T,E,o)}}else o===void 0?m(i)&&!isNaN(parseInt(s))?i.splice(s,1):delete i[s]:i[s]=o}}function Me(i,s){typeof s=="string"?oe(i,s,void 0):"length"in s&&[].map.call(s,function(o){oe(i,o,void 0)})}function Ue(i){var s={};for(var o in i)p(i,o)&&(s[o]=i[o]);return s}var He=[].concat;function en(i){return He.apply([],i)}var Gn="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(en([8,16,32,64].map(function(i){return["Int","Uint","Float"].map(function(s){return s+i+"Array"})}))).filter(function(i){return u[i]}),ne=new Set(Gn.map(function(i){return u[i]}));function pe(i){var s={};for(var o in i)if(p(i,o)){var d=i[o];s[o]=!d||typeof d!="object"||ne.has(d.constructor)?d:pe(d)}return s}var k=null;function F(i){k=new WeakMap;var s=xe(i);return k=null,s}function xe(i){if(!i||typeof i!="object")return i;var s=k.get(i);if(s)return s;if(m(i)){s=[],k.set(i,s);for(var o=0,d=i.length;o<d;++o)s.push(xe(i[o]))}else if(ne.has(i.constructor))s=i;else{var h=S(i);s=h===Object.prototype?{}:Object.create(h),k.set(i,s);for(var v in i)p(i,v)&&(s[v]=xe(i[v]))}return s}var ze={}.toString;function ln(i){return ze.call(i).slice(8,-1)}var hn=typeof Symbol<"u"?Symbol.iterator:"@@iterator",on=typeof hn=="symbol"?function(i){var s;return i!=null&&(s=i[hn])&&s.apply(i)}:function(){return null};function an(i,s){var o=i.indexOf(s);return o>=0&&i.splice(o,1),o>=0}var Ge={};function ee(i){var s,o,d,h;if(arguments.length===1){if(m(i))return i.slice();if(this===Ge&&typeof i=="string")return[i];if(h=on(i)){for(o=[];d=h.next(),!d.done;)o.push(d.value);return o}if(i==null)return[i];if(s=i.length,typeof s=="number"){for(o=new Array(s);s--;)o[s]=i[s];return o}return[i]}for(s=arguments.length,o=new Array(s);s--;)o[s]=arguments[s];return o}var Ee=typeof Symbol<"u"?function(i){return i[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},W=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],mn=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],cn=W.concat(mn),et={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ya(i,s){this.name=i,this.message=s}Q(ya).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Ft(i,s){return i+". Errors: "+Object.keys(s).map(function(o){return s[o].toString()}).filter(function(o,d,h){return h.indexOf(o)===d}).join(`
`)}function Vr(i,s,o,d){this.failures=s,this.failedKeys=d,this.successCount=o,this.message=Ft(i,s)}Q(Vr).from(ya);function ga(i,s){this.name="BulkError",this.failures=Object.keys(s).map(function(o){return s[o]}),this.failuresByPos=s,this.message=Ft(i,this.failures)}Q(ga).from(ya);var he=cn.reduce(function(i,s){return i[s]=s+"Error",i},{}),Ce=ya,ue=cn.reduce(function(i,s){var o=s+"Error";function d(h,v){this.name=o,h?typeof h=="string"?(this.message="".concat(h).concat(v?`
 `+v:""),this.inner=v||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=et[s]||o,this.inner=null)}return Q(d).from(Ce),i[s]=d,i},{});ue.Syntax=SyntaxError,ue.Type=TypeError,ue.Range=RangeError;var Vn=mn.reduce(function(i,s){return i[s+"Error"]=ue[s],i},{});function Jl(i,s){if(!i||i instanceof ya||i instanceof TypeError||i instanceof SyntaxError||!i.name||!Vn[i.name])return i;var o=new Vn[i.name](s||i.message,i);return"stack"in i&&D(o,"stack",{get:function(){return this.inner.stack}}),o}var lr=cn.reduce(function(i,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(i[s+"Error"]=ue[s]),i},{});lr.ModifyError=Vr,lr.DexieError=ya,lr.BulkError=ga;function je(){}function jt(i){return i}function Wl(i,s){return i==null||i===jt?s:function(o){return s(i(o))}}function ir(i,s){return function(){i.apply(this,arguments),s.apply(this,arguments)}}function i2(i,s){return i===je?s:function(){var o=i.apply(this,arguments);o!==void 0&&(arguments[0]=o);var d=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var v=s.apply(this,arguments);return d&&(this.onsuccess=this.onsuccess?ir(d,this.onsuccess):d),h&&(this.onerror=this.onerror?ir(h,this.onerror):h),v!==void 0?v:o}}function s2(i,s){return i===je?s:function(){i.apply(this,arguments);var o=this.onsuccess,d=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?ir(o,this.onsuccess):o),d&&(this.onerror=this.onerror?ir(d,this.onerror):d)}}function u2(i,s){return i===je?s:function(){var o=i.apply(this,arguments),d=arguments[0];g(d,o);var h=this.onsuccess,v=this.onerror;this.onsuccess=null,this.onerror=null;var y=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?ir(h,this.onsuccess):h),v&&(this.onerror=this.onerror?ir(v,this.onerror):v),o===void 0?y===void 0?void 0:y:g(o,y)}}function o2(i,s){return i===je?s:function(){return s.apply(this,arguments)===!1?!1:i.apply(this,arguments)}}function Xo(i,s){return i===je?s:function(){var o=i.apply(this,arguments);if(o&&typeof o.then=="function"){for(var d=this,h=arguments.length,v=new Array(h);h--;)v[h]=arguments[h];return o.then(function(){return s.apply(d,v)})}return s.apply(this,arguments)}}var Rt=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function h0(i,s){Rt=i}var ei={},m0=100,Fo=typeof Promise>"u"?[]:function(){var i=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[i,S(i),i];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,S(s),i]}(),v0=Fo[0],p0=Fo[1],c2=Fo[2],f2=p0&&p0.then,sr=v0&&v0.constructor,Jo=!!c2;function d2(){queueMicrotask(m2)}var ni=function(i,s){ti.push([i,s]),Ts&&(d2(),Ts=!1)},Wo=!0,Ts=!0,ur=[],zs=[],ec=jt,Jt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:je,pgp:!1,env:{},finalize:je},de=Jt,ti=[],or=0,Cs=[];function se(i){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=de;if(typeof i!="function"){if(i!==ei)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&tc(this,this._value);return}this._state=null,this._value=null,++s.ref,g0(this,i)}var nc={get:function(){var i=de,s=Ds;function o(d,h){var v=this,y=!i.global&&(i!==de||s!==Ds),E=y&&!xa(),T=new se(function(O,j){ac(v,new y0(S0(d,i,y,E),S0(h,i,y,E),O,j,i))});return this._consoleTask&&(T._consoleTask=this._consoleTask),T}return o.prototype=ei,o},set:function(i){D(this,"then",i&&i.prototype===ei?nc:{get:function(){return i},set:nc.set})}};z(se.prototype,{then:nc,_then:function(i,s){ac(this,new y0(null,null,i,s,de))},catch:function(i){if(arguments.length===1)return this.then(null,i);var s=arguments[0],o=arguments[1];return typeof s=="function"?this.then(null,function(d){return d instanceof s?o(d):_s(d)}):this.then(null,function(d){return d&&d.name===s?o(d):_s(d)})},finally:function(i){return this.then(function(s){return se.resolve(i()).then(function(){return s})},function(s){return se.resolve(i()).then(function(){return _s(s)})})},timeout:function(i,s){var o=this;return i<1/0?new se(function(d,h){var v=setTimeout(function(){return h(new ue.Timeout(s))},i);o.then(d,h).finally(clearTimeout.bind(null,v))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&D(se.prototype,Symbol.toStringTag,"Dexie.Promise"),Jt.env=x0();function y0(i,s,o,d,h){this.onFulfilled=typeof i=="function"?i:null,this.onRejected=typeof s=="function"?s:null,this.resolve=o,this.reject=d,this.psd=h}z(se,{all:function(){var i=ee.apply(null,arguments).map(As);return new se(function(s,o){i.length===0&&s([]);var d=i.length;i.forEach(function(h,v){return se.resolve(h).then(function(y){i[v]=y,--d||s(i)},o)})})},resolve:function(i){if(i instanceof se)return i;if(i&&typeof i.then=="function")return new se(function(o,d){i.then(o,d)});var s=new se(ei,!0,i);return s},reject:_s,race:function(){var i=ee.apply(null,arguments).map(As);return new se(function(s,o){i.map(function(d){return se.resolve(d).then(s,o)})})},PSD:{get:function(){return de},set:function(i){return de=i}},totalEchoes:{get:function(){return Ds}},newPSD:ba,usePSD:cr,scheduler:{get:function(){return ni},set:function(i){ni=i}},rejectionMapper:{get:function(){return ec},set:function(i){ec=i}},follow:function(i,s){return new se(function(o,d){return ba(function(h,v){var y=de;y.unhandleds=[],y.onunhandled=v,y.finalize=ir(function(){var E=this;v2(function(){E.unhandleds.length===0?h():v(E.unhandleds[0])})},y.finalize),i()},s,o,d)})}}),sr&&(sr.allSettled&&D(se,"allSettled",function(){var i=ee.apply(null,arguments).map(As);return new se(function(s){i.length===0&&s([]);var o=i.length,d=new Array(o);i.forEach(function(h,v){return se.resolve(h).then(function(y){return d[v]={status:"fulfilled",value:y}},function(y){return d[v]={status:"rejected",reason:y}}).then(function(){return--o||s(d)})})})}),sr.any&&typeof AggregateError<"u"&&D(se,"any",function(){var i=ee.apply(null,arguments).map(As);return new se(function(s,o){i.length===0&&o(new AggregateError([]));var d=i.length,h=new Array(d);i.forEach(function(v,y){return se.resolve(v).then(function(E){return s(E)},function(E){h[y]=E,--d||o(new AggregateError(h))})})})}),sr.withResolvers&&(se.withResolvers=sr.withResolvers));function g0(i,s){try{s(function(o){if(i._state===null){if(o===i)throw new TypeError("A promise cannot be resolved with itself.");var d=i._lib&&$r();o&&typeof o.then=="function"?g0(i,function(h,v){o instanceof se?o._then(h,v):o.then(h,v)}):(i._state=!0,i._value=o,b0(i)),d&&Qr()}},tc.bind(null,i))}catch(o){tc(i,o)}}function tc(i,s){if(zs.push(s),i._state===null){var o=i._lib&&$r();s=ec(s),i._state=!1,i._value=s,p2(i),b0(i),o&&Qr()}}function b0(i){var s=i._listeners;i._listeners=[];for(var o=0,d=s.length;o<d;++o)ac(i,s[o]);var h=i._PSD;--h.ref||h.finalize(),or===0&&(++or,ni(function(){--or===0&&rc()},[]))}function ac(i,s){if(i._state===null){i._listeners.push(s);return}var o=i._state?s.onFulfilled:s.onRejected;if(o===null)return(i._state?s.resolve:s.reject)(i._value);++s.psd.ref,++or,ni(h2,[o,i,s])}function h2(i,s,o){try{var d,h=s._value;!s._state&&zs.length&&(zs=[]),d=Rt&&s._consoleTask?s._consoleTask.run(function(){return i(h)}):i(h),!s._state&&zs.indexOf(h)===-1&&y2(s),o.resolve(d)}catch(v){o.reject(v)}finally{--or===0&&rc(),--o.psd.ref||o.psd.finalize()}}function m2(){cr(Jt,function(){$r()&&Qr()})}function $r(){var i=Wo;return Wo=!1,Ts=!1,i}function Qr(){var i,s,o;do for(;ti.length>0;)for(i=ti,ti=[],o=i.length,s=0;s<o;++s){var d=i[s];d[0].apply(null,d[1])}while(ti.length>0);Wo=!0,Ts=!0}function rc(){var i=ur;ur=[],i.forEach(function(d){d._PSD.onunhandled.call(null,d._value,d)});for(var s=Cs.slice(0),o=s.length;o;)s[--o]()}function v2(i){function s(){i(),Cs.splice(Cs.indexOf(s),1)}Cs.push(s),++or,ni(function(){--or===0&&rc()},[])}function p2(i){ur.some(function(s){return s._value===i._value})||ur.push(i)}function y2(i){for(var s=ur.length;s;)if(ur[--s]._value===i._value){ur.splice(s,1);return}}function _s(i){return new se(ei,!1,i)}function nn(i,s){var o=de;return function(){var d=$r(),h=de;try{return Sa(o,!0),i.apply(this,arguments)}catch(v){s&&s(v)}finally{Sa(h,!1),d&&Qr()}}}var wn={awaits:0,echoes:0,id:0},g2=0,Os=[],Ns=0,Ds=0,b2=0;function ba(i,s,o,d){var h=de,v=Object.create(h);v.parent=h,v.ref=0,v.global=!1,v.id=++b2,Jt.env,v.env=Jo?{Promise:se,PromiseProp:{value:se,configurable:!0,writable:!0},all:se.all,race:se.race,allSettled:se.allSettled,any:se.any,resolve:se.resolve,reject:se.reject}:{},s&&g(v,s),++h.ref,v.finalize=function(){--this.parent.ref||this.parent.finalize()};var y=cr(v,i,o,d);return v.ref===0&&v.finalize(),y}function Zr(){return wn.id||(wn.id=++g2),++wn.awaits,wn.echoes+=m0,wn.id}function xa(){return wn.awaits?(--wn.awaits===0&&(wn.id=0),wn.echoes=wn.awaits*m0,!0):!1}(""+f2).indexOf("[native code]")===-1&&(Zr=xa=je);function As(i){return wn.echoes&&i&&i.constructor===sr?(Zr(),i.then(function(s){return xa(),s},function(s){return xa(),fn(s)})):i}function x2(i){++Ds,(!wn.echoes||--wn.echoes===0)&&(wn.echoes=wn.awaits=wn.id=0),Os.push(de),Sa(i,!0)}function S2(){var i=Os[Os.length-1];Os.pop(),Sa(i,!1)}function Sa(i,s){var o=de;if((s?wn.echoes&&(!Ns++||i!==de):Ns&&(!--Ns||i!==de))&&queueMicrotask(s?x2.bind(null,i):S2),i!==de&&(de=i,o===Jt&&(Jt.env=x0()),Jo)){var d=Jt.env.Promise,h=i.env;(o.global||i.global)&&(Object.defineProperty(u,"Promise",h.PromiseProp),d.all=h.all,d.race=h.race,d.resolve=h.resolve,d.reject=h.reject,h.allSettled&&(d.allSettled=h.allSettled),h.any&&(d.any=h.any))}}function x0(){var i=u.Promise;return Jo?{Promise:i,PromiseProp:Object.getOwnPropertyDescriptor(u,"Promise"),all:i.all,race:i.race,allSettled:i.allSettled,any:i.any,resolve:i.resolve,reject:i.reject}:{}}function cr(i,s,o,d,h){var v=de;try{return Sa(i,!0),s(o,d,h)}finally{Sa(v,!1)}}function S0(i,s,o,d){return typeof i!="function"?i:function(){var h=de;o&&Zr(),Sa(s,!0);try{return i.apply(this,arguments)}finally{Sa(h,!1),d&&queueMicrotask(xa)}}}function lc(i){Promise===sr&&wn.echoes===0?Ns===0?i():enqueueNativeMicroTask(i):setTimeout(i,0)}var fn=se.reject;function ic(i,s,o,d){if(!i.idbdb||!i._state.openComplete&&!de.letThrough&&!i._vip){if(i._state.openComplete)return fn(new ue.DatabaseClosed(i._state.dbOpenError));if(!i._state.isBeingOpened){if(!i._state.autoOpen)return fn(new ue.DatabaseClosed);i.open().catch(je)}return i._state.dbReadyPromise.then(function(){return ic(i,s,o,d)})}else{var h=i._createTransaction(s,o,i._dbSchema);try{h.create(),i._state.PR1398_maxLoop=3}catch(v){return v.name===he.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return ic(i,s,o,d)})):fn(v)}return h._promise(s,function(v,y){return ba(function(){return de.trans=h,d(v,y,h)})}).then(function(v){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?v:h._completion.then(function(){return v})})}}var w0="4.4.7",fr="￿",sc=-1/0,Wt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",E0="String expected.",T0=1e3,js="__dbnames",uc="readonly",oc="readwrite";function dr(i,s){return i?s?function(){return i.apply(this,arguments)&&s.apply(this,arguments)}:i:s}var z0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Rs(i){return typeof i=="string"&&!/\./.test(i)?function(s){return s[i]===void 0&&i in s&&(s=F(s),delete s[i]),s}:function(s){return s}}function C0(){throw ue.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Re(i,s){try{var o=_0(i),d=_0(s);if(o!==d)return o==="Array"?1:d==="Array"?-1:o==="binary"?1:d==="binary"?-1:o==="string"?1:d==="string"?-1:o==="Date"?1:d!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return i>s?1:i<s?-1:0;case"binary":return E2(O0(i),O0(s));case"Array":return w2(i,s)}}catch{}return NaN}function w2(i,s){for(var o=i.length,d=s.length,h=o<d?o:d,v=0;v<h;++v){var y=Re(i[v],s[v]);if(y!==0)return y}return o===d?0:o<d?-1:1}function E2(i,s){for(var o=i.length,d=s.length,h=o<d?o:d,v=0;v<h;++v)if(i[v]!==s[v])return i[v]<s[v]?-1:1;return o===d?0:o<d?-1:1}function _0(i){var s=typeof i;if(s!=="object")return s;if(ArrayBuffer.isView(i))return"binary";var o=ln(i);return o==="ArrayBuffer"?"binary":o}function O0(i){return i instanceof Uint8Array?i:ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength):new Uint8Array(i)}function Ms(i,s,o){var d=i.schema.yProps;return d?(s&&o.numFailures>0&&(s=s.filter(function(h,v){return!o.failures[v]})),Promise.all(d.map(function(h){var v=h.updatesTable;return s?i.db.table(v).where("k").anyOf(s).delete():i.db.table(v).clear()})).then(function(){return o})):o}var ai=function(){function i(s){this["@@propmod"]=s}return i.prototype.execute=function(s){var o,d=this["@@propmod"];if(d.add!==void 0){var h=d.add;if(m(h))return l(l([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(d.remove!==void 0){var v=d.remove;if(m(v))return m(s)?s.filter(function(E){return!v.includes(E)}).sort():[];if(typeof v=="number")return Number(s)-v;if(typeof v=="bigint")try{return BigInt(s)-v}catch{return BigInt(0)-v}throw new TypeError("Invalid subtrahend ".concat(v))}var y=(o=d.replacePrefix)===null||o===void 0?void 0:o[0];return y&&typeof s=="string"&&s.startsWith(y)?d.replacePrefix[1]+s.substring(y.length):s},i}();function N0(i,s){for(var o=f(s),d=o.length,h=!1,v=0;v<d;++v){var y=o[v],E=s[y],T=we(i,y);E instanceof ai?(oe(i,y,E.execute(T)),h=!0):T!==E&&(oe(i,y,E),h=!0)}return h}var D0=function(){function i(){}return i.prototype._trans=function(s,o,d){var h=this._tx||de.trans,v=this.name,y=Rt&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function E(j,U,H){if(!H.schema[v])throw new ue.NotFound("Table "+v+" not part of transaction");return o(H.idbtrans,H)}var T=$r();try{var O=h&&h.db._novip===this.db._novip?h===de.trans?h._promise(s,E,d):ba(function(){return h._promise(s,E,d)},{trans:h,transless:de.transless||de}):ic(this.db,s,[this.name],E);return y&&(O._consoleTask=y,O=O.catch(function(j){return console.trace(j),fn(j)})),O}finally{T&&Qr()}},i.prototype.get=function(s,o){var d=this;return s&&s.constructor===Object?this.where(s).first(o):s==null?fn(new ue.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return d.core.get({trans:h,key:s}).then(function(v){return d.hook.reading.fire(v)})}).then(o)},i.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var o=f(s);if(o.length===1)return this.where(o[0]).equals(s[o[0]]);var d=this.schema.indexes.concat(this.schema.primKey).filter(function(j){if(j.compound&&o.every(function(H){return j.keyPath.indexOf(H)>=0})){for(var U=0;U<o.length;++U)if(o.indexOf(j.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(j,U){return j.keyPath.length-U.keyPath.length})[0];if(d&&this.db._maxKey!==fr){var h=d.keyPath.slice(0,o.length);return this.where(h).equals(h.map(function(j){return s[j]}))}!d&&Rt&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var v=this.schema.idxByName;function y(j,U){return Re(j,U)===0}var E=o.reduce(function(j,U){var H=j[0],I=j[1],R=v[U],B=s[U];return[H||R,H||!R?dr(I,R&&R.multi?function(Y){var L=we(Y,U);return m(L)&&L.some(function(V){return y(B,V)})}:function(Y){return y(B,we(Y,U))}):I]},[null,null]),T=E[0],O=E[1];return T?this.where(T.name).equals(s[T.keyPath]).filter(O):d?this.filter(O):this.where(o).equals("")},i.prototype.filter=function(s){return this.toCollection().and(s)},i.prototype.count=function(s){return this.toCollection().count(s)},i.prototype.offset=function(s){return this.toCollection().offset(s)},i.prototype.limit=function(s){return this.toCollection().limit(s)},i.prototype.each=function(s){return this.toCollection().each(s)},i.prototype.toArray=function(s){return this.toCollection().toArray(s)},i.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},i.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},i.prototype.reverse=function(){return this.toCollection().reverse()},i.prototype.mapToClass=function(s){var o=this,d=o.db,h=o.name;this.schema.mappedClass=s,s.prototype instanceof C0&&(s=function(T){a(O,T);function O(){return T!==null&&T.apply(this,arguments)||this}return Object.defineProperty(O.prototype,"db",{get:function(){return d},enumerable:!1,configurable:!0}),O.prototype.table=function(){return h},O}(s));for(var v=new Set,y=s.prototype;y;y=S(y))Object.getOwnPropertyNames(y).forEach(function(T){return v.add(T)});var E=function(T){if(!T)return T;var O=Object.create(s.prototype);for(var j in T)if(!v.has(j))try{O[j]=T[j]}catch{}return O};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=E,this.hook("reading",E),s},i.prototype.defineClass=function(){function s(o){g(this,o)}return this.mapToClass(s)},i.prototype.add=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,y=h.keyPath,E=s;return y&&v&&(E=Rs(y)(s)),this._trans("readwrite",function(T){return d.core.mutate({trans:T,type:"add",keys:o!=null?[o]:null,values:[E]})}).then(function(T){return T.numFailures?se.reject(T.failures[0]):T.lastResult}).then(function(T){if(y)try{oe(s,y,T)}catch{}return T})},i.prototype.upsert=function(s,o){var d=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(v){return d.core.get({trans:v,key:s}).then(function(y){var E=y??{};return N0(E,o),h&&oe(E,h,s),d.core.mutate({trans:v,type:"put",values:[E],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[o]}}).then(function(T){return T.numFailures?se.reject(T.failures[0]):!!y})})})},i.prototype.update=function(s,o){if(typeof s=="object"&&!m(s)){var d=we(s,this.schema.primKey.keyPath);return d===void 0?fn(new ue.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(d).modify(o)}else return this.where(":id").equals(s).modify(o)},i.prototype.put=function(s,o){var d=this,h=this.schema.primKey,v=h.auto,y=h.keyPath,E=s;return y&&v&&(E=Rs(y)(s)),this._trans("readwrite",function(T){return d.core.mutate({trans:T,type:"put",values:[E],keys:o!=null?[o]:null})}).then(function(T){return T.numFailures?se.reject(T.failures[0]):T.lastResult}).then(function(T){if(y)try{oe(s,y,T)}catch{}return T})},i.prototype.delete=function(s){var o=this;return this._trans("readwrite",function(d){return o.core.mutate({trans:d,type:"delete",keys:[s]}).then(function(h){return Ms(o,[s],h)}).then(function(h){return h.numFailures?se.reject(h.failures[0]):void 0})})},i.prototype.clear=function(){var s=this;return this._trans("readwrite",function(o){return s.core.mutate({trans:o,type:"deleteRange",range:z0}).then(function(d){return Ms(s,null,d)})}).then(function(o){return o.numFailures?se.reject(o.failures[0]):void 0})},i.prototype.bulkGet=function(s){var o=this;return this._trans("readonly",function(d){return o.core.getMany({keys:s,trans:d}).then(function(h){return h.map(function(v){return o.hook.reading.fire(v)})})})},i.prototype.bulkAdd=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var y=d?d.allKeys:void 0;return this._trans("readwrite",function(E){var T=h.schema.primKey,O=T.auto,j=T.keyPath;if(j&&v)throw new ue.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new ue.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,H=j&&O?s.map(Rs(j)):s;return h.core.mutate({trans:E,type:"add",keys:v,values:H,wantResults:y}).then(function(I){var R=I.numFailures,B=I.results,Y=I.lastResult,L=I.failures,V=y?B:Y;if(R===0)return V;throw new ga("".concat(h.name,".bulkAdd(): ").concat(R," of ").concat(U," operations failed"),L)})})},i.prototype.bulkPut=function(s,o,d){var h=this,v=Array.isArray(o)?o:void 0;d=d||(v?void 0:o);var y=d?d.allKeys:void 0;return this._trans("readwrite",function(E){var T=h.schema.primKey,O=T.auto,j=T.keyPath;if(j&&v)throw new ue.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(v&&v.length!==s.length)throw new ue.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,H=j&&O?s.map(Rs(j)):s;return h.core.mutate({trans:E,type:"put",keys:v,values:H,wantResults:y}).then(function(I){var R=I.numFailures,B=I.results,Y=I.lastResult,L=I.failures,V=y?B:Y;if(R===0)return V;throw new ga("".concat(h.name,".bulkPut(): ").concat(R," of ").concat(U," operations failed"),L)})})},i.prototype.bulkUpdate=function(s){var o=this,d=s.map(function(y){return y.key}),h=s.map(function(y){return y.changes}),v=[];return this._trans("readwrite",function(y){var E=o.core;return E.getMany({trans:y,keys:d,cache:"clone"}).then(function(T){var O=E.schema.primaryKey,j=O.outbound,U=O.extractKey,H=[],I=[];s.forEach(function(B,Y){var L=B.key,V=B.changes,G=T[Y];if(G){for(var q=0,P=Object.keys(V);q<P.length;q++){var ie=P[q];oe(G,ie,V[ie])}if(!j&&Re(U(G),L)!==0)throw new ue.Constraint("Cannot update primary key in bulkUpdate()");v.push(Y),H.push(L),I.push(G)}});var R=H.length;return E.mutate({trans:y,type:"put",keys:H,values:I,updates:{keys:d,changeSpecs:h}}).then(function(B){var Y=B.numFailures,L=B.failures;if(Y===0)return R;for(var V=0,G=Object.keys(L);V<G.length;V++){var q=G[V],P=v[Number(q)];if(P!=null){var ie=L[q];delete L[q],L[P]=ie}}throw new ga("".concat(o.name,".bulkUpdate(): ").concat(Y," of ").concat(R," operations failed"),L)})})})},i.prototype.bulkDelete=function(s){var o=this,d=s.length;return this._trans("readwrite",function(h){return o.core.mutate({trans:h,type:"delete",keys:s}).then(function(v){return Ms(o,s,v)})}).then(function(h){var v=h.numFailures,y=h.lastResult,E=h.failures;if(v===0)return y;throw new ga("".concat(o.name,".bulkDelete(): ").concat(v," of ").concat(d," operations failed"),E)})},i}();function ri(i){var s={},o=function(E,T){if(T){for(var O=arguments.length,j=new Array(O-1);--O;)j[O-1]=arguments[O];return s[E].subscribe.apply(null,j),i}else if(typeof E=="string")return s[E]};o.addEventType=v;for(var d=1,h=arguments.length;d<h;++d)v(arguments[d]);return o;function v(E,T,O){if(typeof E=="object")return y(E);T||(T=o2),O||(O=je);var j={subscribers:[],fire:O,subscribe:function(U){j.subscribers.indexOf(U)===-1&&(j.subscribers.push(U),j.fire=T(j.fire,U))},unsubscribe:function(U){j.subscribers=j.subscribers.filter(function(H){return H!==U}),j.fire=j.subscribers.reduce(T,O)}};return s[E]=o[E]=j,j}function y(E){f(E).forEach(function(T){var O=E[T];if(m(O))v(T,E[T][0],E[T][1]);else if(O==="asap")var j=v(T,jt,function(){for(var H=arguments.length,I=new Array(H);H--;)I[H]=arguments[H];j.subscribers.forEach(function(R){Z(function(){R.apply(null,I)})})});else throw new ue.InvalidArgument("Invalid event config")})}}function li(i,s){return Q(s).from({prototype:i}),s}function T2(i){return li(D0.prototype,function(o,d,h){this.db=i,this._tx=h,this.name=o,this.schema=d,this.hook=i._allTables[o]?i._allTables[o].hook:ri(null,{creating:[i2,je],reading:[Wl,jt],updating:[u2,je],deleting:[s2,je]})})}function Xr(i,s){return!(i.filter||i.algorithm||i.or)&&(s?i.justLimit:!i.replayFilter)}function cc(i,s){i.filter=dr(i.filter,s)}function fc(i,s,o){var d=i.replayFilter;i.replayFilter=d?function(){return dr(d(),s())}:s,i.justLimit=o&&!d}function z2(i,s){i.isMatch=dr(i.isMatch,s)}function Bs(i,s){if(i.isPrimKey)return s.primaryKey;var o=s.getIndexByKeyPath(i.index);if(!o)throw new ue.Schema("KeyPath "+i.index+" on object store "+s.name+" is not indexed");return o}function A0(i,s,o){var d=Bs(i,s.schema);return s.openCursor({trans:o,values:!i.keysOnly,reverse:i.dir==="prev",unique:!!i.unique,query:{index:d,range:i.range}})}function Us(i,s,o,d){var h=i.replayFilter?dr(i.filter,i.replayFilter()):i.filter;if(i.or){var v={},y=function(E,T,O){if(!h||h(T,O,function(H){return T.stop(H)},function(H){return T.fail(H)})){var j=T.primaryKey,U=""+j;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(j)),p(v,U)||(v[U]=!0,s(E,T,O))}};return Promise.all([i.or._iterate(y,o),j0(A0(i,d,o),i.algorithm,y,!i.keysOnly&&i.valueMapper)])}else return j0(A0(i,d,o),dr(i.algorithm,h),s,!i.keysOnly&&i.valueMapper)}function j0(i,s,o,d){var h=d?function(y,E,T){return o(d(y),E,T)}:o,v=nn(h);return i.then(function(y){if(y)return y.start(function(){var E=function(){return y.continue()};(!s||s(y,function(T){return E=T},function(T){y.stop(T),E=je},function(T){y.fail(T),E=je}))&&v(y.value,y,function(T){return E=T}),E()})})}var C2=function(){function i(){}return i.prototype._read=function(s,o){var d=this._ctx;return d.error?d.table._trans(null,fn.bind(null,d.error)):d.table._trans("readonly",s).then(o)},i.prototype._write=function(s){var o=this._ctx;return o.error?o.table._trans(null,fn.bind(null,o.error)):o.table._trans("readwrite",s,"locked")},i.prototype._addAlgorithm=function(s){var o=this._ctx;o.algorithm=dr(o.algorithm,s)},i.prototype._iterate=function(s,o){return Us(this._ctx,s,o,this._ctx.table.core)},i.prototype.clone=function(s){var o=Object.create(this.constructor.prototype),d=Object.create(this._ctx);return s&&g(d,s),o._ctx=d,o},i.prototype.raw=function(){return this._ctx.valueMapper=null,this},i.prototype.each=function(s){var o=this._ctx;return this._read(function(d){return Us(o,s,d,o.table.core)})},i.prototype.count=function(s){var o=this;return this._read(function(d){var h=o._ctx,v=h.table.core;if(Xr(h,!0))return v.count({trans:d,query:{index:Bs(h,v.schema),range:h.range}}).then(function(E){return Math.min(E,h.limit)});var y=0;return Us(h,function(){return++y,!1},d,v).then(function(){return y})}).then(s)},i.prototype.sortBy=function(s,o){var d=s.split(".").reverse(),h=d[0],v=d.length-1;function y(O,j){return j?y(O[d[j]],j-1):O[h]}var E=this._ctx.dir==="next"?1:-1;function T(O,j){var U=y(O,v),H=y(j,v);return Re(U,H)*E}return this.toArray(function(O){return O.slice().sort(T)}).then(o)},i.prototype.toArray=function(s){var o=this;return this._read(function(d){var h=o._ctx;if(Xr(h,!0)&&h.limit>0){var v=h.valueMapper,y=Bs(h,h.table.core.schema);return h.table.core.query({trans:d,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:y,range:h.range}}).then(function(T){var O=T.result;return v?O.map(v):O})}else{var E=[];return Us(h,function(T){return E.push(T)},d,h.table.core).then(function(){return E})}},s)},i.prototype.offset=function(s){var o=this._ctx;return s<=0?this:(o.offset+=s,Xr(o)?fc(o,function(){var d=s;return function(h,v){return d===0?!0:d===1?(--d,!1):(v(function(){h.advance(d),d=0}),!1)}}):fc(o,function(){var d=s;return function(){return--d<0}}),this)},i.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),fc(this._ctx,function(){var o=s;return function(d,h,v){return--o<=0&&h(v),o>=0}},!0),this},i.prototype.until=function(s,o){return cc(this._ctx,function(d,h,v){return s(d.value)?(h(v),o):!0}),this},i.prototype.first=function(s){return this.limit(1).toArray(function(o){return o[0]}).then(s)},i.prototype.last=function(s){return this.reverse().first(s)},i.prototype.filter=function(s){return cc(this._ctx,function(o){return s(o.value)}),z2(this._ctx,s),this},i.prototype.and=function(s){return this.filter(s)},i.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},i.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},i.prototype.desc=function(){return this.reverse()},i.prototype.eachKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.key,h)})},i.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},i.prototype.eachPrimaryKey=function(s){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(d,h){s(h.primaryKey,h)})},i.prototype.keys=function(s){var o=this._ctx;o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.key)}).then(function(){return d}).then(s)},i.prototype.primaryKeys=function(s){var o=this._ctx;if(Xr(o,!0)&&o.limit>0)return this._read(function(h){var v=Bs(o,o.table.core.schema);return o.table.core.query({trans:h,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:v,range:o.range}})}).then(function(h){var v=h.result;return v}).then(s);o.keysOnly=!o.isMatch;var d=[];return this.each(function(h,v){d.push(v.primaryKey)}).then(function(){return d}).then(s)},i.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},i.prototype.firstKey=function(s){return this.limit(1).keys(function(o){return o[0]}).then(s)},i.prototype.lastKey=function(s){return this.reverse().firstKey(s)},i.prototype.distinct=function(){var s=this._ctx,o=s.index&&s.table.schema.idxByName[s.index];if(!o||!o.multi)return this;var d={};return cc(this._ctx,function(h){var v=h.primaryKey.toString(),y=p(d,v);return d[v]=!0,!y}),this},i.prototype.modify=function(s){var o=this,d=this._ctx;return this._write(function(h){var v;typeof s=="function"?v=s:v=function(L){return N0(L,s)};var y=d.table.core,E=y.schema.primaryKey,T=E.outbound,O=E.extractKey,j=200,U=o.db._options.modifyChunkSize;U&&(typeof U=="object"?j=U[y.name]||U["*"]||200:j=U);var H=[],I=0,R=[],B=function(L,V){var G=V.failures,q=V.numFailures;I+=L-q;for(var P=0,ie=f(G);P<ie.length;P++){var re=ie[P];H.push(G[re])}},Y=s===R0;return o.clone().primaryKeys().then(function(L){var V=Xr(d)&&d.limit===1/0&&(typeof s!="function"||Y)&&{index:d.index,range:d.range},G=function(q){var P=Math.min(j,L.length-q),ie=L.slice(q,q+P);return(Y?Promise.resolve([]):y.getMany({trans:h,keys:ie,cache:"immutable"})).then(function(re){var le=[],ce=[],De=T?[]:null,me=Y?ie:[];if(!Y)for(var fe=0;fe<P;++fe){var ye=re[fe],be={value:F(ye),primKey:L[q+fe]};v.call(be,be.value,be)!==!1&&(be.value==null?me.push(L[q+fe]):!T&&Re(O(ye),O(be.value))!==0?(me.push(L[q+fe]),le.push(be.value)):(ce.push(be.value),T&&De.push(L[q+fe])))}return Promise.resolve(le.length>0&&y.mutate({trans:h,type:"add",values:le}).then(function(Ze){for(var ve in Ze.failures)me.splice(parseInt(ve),1);B(le.length,Ze)})).then(function(){return(ce.length>0||V&&typeof s=="object")&&y.mutate({trans:h,type:"put",keys:De,values:ce,criteria:V,changeSpec:typeof s!="function"&&s,isAdditionalChunk:q>0}).then(function(Ze){return B(ce.length,Ze)})}).then(function(){return(me.length>0||V&&Y)&&y.mutate({trans:h,type:"delete",keys:me,criteria:V,isAdditionalChunk:q>0}).then(function(Ze){return Ms(d.table,me,Ze)}).then(function(Ze){return B(me.length,Ze)})}).then(function(){return L.length>q+P&&G(q+j)})})};return G(0).then(function(){if(H.length>0)throw new Vr("Error modifying one or more objects",H,I,R);return L.length})})})},i.prototype.delete=function(){var s=this._ctx,o=s.range;return Xr(s)&&!s.table.schema.yProps&&(s.isPrimKey||o.type===3)?this._write(function(d){var h=s.table.core.schema.primaryKey,v=o;return s.table.core.count({trans:d,query:{index:h,range:v}}).then(function(y){return s.table.core.mutate({trans:d,type:"deleteRange",range:v}).then(function(E){var T=E.failures,O=E.numFailures;if(O)throw new Vr("Could not delete some values",Object.keys(T).map(function(j){return T[j]}),y-O);return y-O})})}):this.modify(R0)},i}(),R0=function(i,s){return s.value=null};function _2(i){return li(C2.prototype,function(o,d){this.db=i;var h=z0,v=null;if(d)try{h=d()}catch(O){v=O}var y=o._ctx,E=y.table,T=E.hook.reading.fire;this._ctx={table:E,index:y.index,isPrimKey:!y.index||E.schema.primKey.keyPath&&y.index===E.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:v,or:y.or,valueMapper:T!==jt?T:null}})}function O2(i,s){return i<s?-1:i===s?0:1}function N2(i,s){return i>s?-1:i===s?0:1}function nt(i,s,o){var d=i instanceof B0?new i.Collection(i):i;return d._ctx.error=o?new o(s):new TypeError(s),d}function Fr(i){var s=new i.Collection(i,function(){return M0("")});return s._addAlgorithm(function(){return!1}),s}function D2(i){return i==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function A2(i){return i==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function j2(i,s,o,d,h,v){for(var y=Math.min(i.length,d.length),E=-1,T=0;T<y;++T){var O=s[T];if(O!==d[T])return h(i[T],o[T])<0?i.substr(0,T)+o[T]+o.substr(T+1):h(i[T],d[T])<0?i.substr(0,T)+d[T]+o.substr(T+1):E>=0?i.substr(0,E)+s[E]+o.substr(E+1):null;h(i[T],O)<0&&(E=T)}return y<d.length&&v==="next"?i+o.substr(i.length):y<i.length&&v==="prev"?i.substr(0,o.length):E<0?null:i.substr(0,E)+d[E]+o.substr(E+1)}function Hs(i,s,o,d){var h,v,y,E,T,O,j,U=o.length;if(!o.every(function(B){return typeof B=="string"}))return nt(i,E0);function H(B){h=D2(B),v=A2(B),y=B==="next"?O2:N2;var Y=o.map(function(L){return{lower:v(L),upper:h(L)}}).sort(function(L,V){return y(L.lower,V.lower)});E=Y.map(function(L){return L.upper}),T=Y.map(function(L){return L.lower}),O=B,j=B==="next"?"":d}H("next");var I=new i.Collection(i,function(){return wa(E[0],T[U-1]+d)});I._ondirectionchange=function(B){H(B)};var R=0;return I._addAlgorithm(function(B,Y,L){var V=B.key;if(typeof V!="string")return!1;var G=v(V);if(s(G,T,R))return!0;for(var q=null,P=R;P<U;++P){var ie=j2(V,G,E[P],T[P],y,O);ie===null&&q===null?R=P+1:(q===null||y(q,ie)>0)&&(q=ie)}return Y(q!==null?function(){B.continue(q+j)}:L),!1}),I}function wa(i,s,o,d){return{type:2,lower:i,upper:s,lowerOpen:o,upperOpen:d}}function M0(i){return{type:1,lower:i,upper:i}}var B0=function(){function i(){}return Object.defineProperty(i.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),i.prototype.between=function(s,o,d,h){d=d!==!1,h=h===!0;try{return this._cmp(s,o)>0||this._cmp(s,o)===0&&(d||h)&&!(d&&h)?Fr(this):new this.Collection(this,function(){return wa(s,o,!d,!h)})}catch{return nt(this,Wt)}},i.prototype.equals=function(s){return s==null?nt(this,Wt):new this.Collection(this,function(){return M0(s)})},i.prototype.above=function(s){return s==null?nt(this,Wt):new this.Collection(this,function(){return wa(s,void 0,!0)})},i.prototype.aboveOrEqual=function(s){return s==null?nt(this,Wt):new this.Collection(this,function(){return wa(s,void 0,!1)})},i.prototype.below=function(s){return s==null?nt(this,Wt):new this.Collection(this,function(){return wa(void 0,s,!1,!0)})},i.prototype.belowOrEqual=function(s){return s==null?nt(this,Wt):new this.Collection(this,function(){return wa(void 0,s)})},i.prototype.startsWith=function(s){return typeof s!="string"?nt(this,E0):this.between(s,s+fr,!0,!0)},i.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):Hs(this,function(o,d){return o.indexOf(d[0])===0},[s],fr)},i.prototype.equalsIgnoreCase=function(s){return Hs(this,function(o,d){return o===d[0]},[s],"")},i.prototype.anyOfIgnoreCase=function(){var s=ee.apply(Ge,arguments);return s.length===0?Fr(this):Hs(this,function(o,d){return d.indexOf(o)!==-1},s,"")},i.prototype.startsWithAnyOfIgnoreCase=function(){var s=ee.apply(Ge,arguments);return s.length===0?Fr(this):Hs(this,function(o,d){return d.some(function(h){return o.indexOf(h)===0})},s,fr)},i.prototype.anyOf=function(){var s=this,o=ee.apply(Ge,arguments),d=this._cmp;try{o.sort(d)}catch{return nt(this,Wt)}if(o.length===0)return Fr(this);var h=new this.Collection(this,function(){return wa(o[0],o[o.length-1])});h._ondirectionchange=function(y){d=y==="next"?s._ascending:s._descending,o.sort(d)};var v=0;return h._addAlgorithm(function(y,E,T){for(var O=y.key;d(O,o[v])>0;)if(++v,v===o.length)return E(T),!1;return d(O,o[v])===0?!0:(E(function(){y.continue(o[v])}),!1)}),h},i.prototype.notEqual=function(s){return this.inAnyRange([[sc,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},i.prototype.noneOf=function(){var s=ee.apply(Ge,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return nt(this,Wt)}var o=s.reduce(function(d,h){return d?d.concat([[d[d.length-1][1],h]]):[[sc,h]]},null);return o.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},i.prototype.inAnyRange=function(s,o){var d=this,h=this._cmp,v=this._ascending,y=this._descending,E=this._min,T=this._max;if(s.length===0)return Fr(this);if(!s.every(function(P){return P[0]!==void 0&&P[1]!==void 0&&v(P[0],P[1])<=0}))return nt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",ue.InvalidArgument);var O=!o||o.includeLowers!==!1,j=o&&o.includeUppers===!0;function U(P,ie){for(var re=0,le=P.length;re<le;++re){var ce=P[re];if(h(ie[0],ce[1])<0&&h(ie[1],ce[0])>0){ce[0]=E(ce[0],ie[0]),ce[1]=T(ce[1],ie[1]);break}}return re===le&&P.push(ie),P}var H=v;function I(P,ie){return H(P[0],ie[0])}var R;try{R=s.reduce(U,[]),R.sort(I)}catch{return nt(this,Wt)}var B=0,Y=j?function(P){return v(P,R[B][1])>0}:function(P){return v(P,R[B][1])>=0},L=O?function(P){return y(P,R[B][0])>0}:function(P){return y(P,R[B][0])>=0};function V(P){return!Y(P)&&!L(P)}var G=Y,q=new this.Collection(this,function(){return wa(R[0][0],R[R.length-1][1],!O,!j)});return q._ondirectionchange=function(P){P==="next"?(G=Y,H=v):(G=L,H=y),R.sort(I)},q._addAlgorithm(function(P,ie,re){for(var le=P.key;G(le);)if(++B,B===R.length)return ie(re),!1;return V(le)?!0:(d._cmp(le,R[B][1])===0||d._cmp(le,R[B][0])===0||ie(function(){H===v?P.continue(R[B][0]):P.continue(R[B][1])}),!1)}),q},i.prototype.startsWithAnyOf=function(){var s=ee.apply(Ge,arguments);return s.every(function(o){return typeof o=="string"})?s.length===0?Fr(this):this.inAnyRange(s.map(function(o){return[o,o+fr]})):nt(this,"startsWithAnyOf() only works with strings")},i}();function R2(i){return li(B0.prototype,function(o,d,h){if(this.db=i,this._ctx={table:o,index:d===":id"?null:d,or:h},this._cmp=this._ascending=Re,this._descending=function(v,y){return Re(y,v)},this._max=function(v,y){return Re(v,y)>0?v:y},this._min=function(v,y){return Re(v,y)<0?v:y},this._IDBKeyRange=i._deps.IDBKeyRange,!this._IDBKeyRange)throw new ue.MissingAPI})}function Tt(i){return nn(function(s){return ii(s),i(s.target.error),!1})}function ii(i){i.stopPropagation&&i.stopPropagation(),i.preventDefault&&i.preventDefault()}var Ls="storagemutated",dc="x-storagemutated-1",Ea=ri(null,Ls),M2=function(){function i(){}return i.prototype._lock=function(){return J(!de.global),++this._reculock,this._reculock===1&&!de.global&&(de.lockOwnerFor=this),this},i.prototype._unlock=function(){if(J(!de.global),--this._reculock===0)for(de.global||(de.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{cr(s[1],s[0])}catch{}}return this},i.prototype._locked=function(){return this._reculock&&de.lockOwnerFor!==this},i.prototype.create=function(s){var o=this;if(!this.mode)return this;var d=this.db.idbdb,h=this.db._state.dbOpenError;if(J(!this.idbtrans),!s&&!d)switch(h&&h.name){case"DatabaseClosedError":throw new ue.DatabaseClosed(h);case"MissingAPIError":throw new ue.MissingAPI(h.message,h);default:throw new ue.OpenFailed(h)}if(!this.active)throw new ue.TransactionInactive;return J(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):d.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=nn(function(v){ii(v),o._reject(s.error)}),s.onabort=nn(function(v){ii(v),o.active&&o._reject(new ue.Abort(s.error)),o.active=!1,o.on("abort").fire(v)}),s.oncomplete=nn(function(){o.active=!1,o._resolve(),"mutatedParts"in s&&Ea.storagemutated.fire(s.mutatedParts)}),this},i.prototype._promise=function(s,o,d){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return fn(new ue.ReadOnly("Transaction is readonly"));if(!this.active)return fn(new ue.TransactionInactive);if(this._locked())return new se(function(y,E){h._blockedFuncs.push([function(){h._promise(s,o,d).then(y,E)},de])});if(d)return ba(function(){var y=new se(function(E,T){h._lock();var O=o(E,T,h);O&&O.then&&O.then(E,T)});return y.finally(function(){return h._unlock()}),y._lib=!0,y});var v=new se(function(y,E){var T=o(y,E,h);T&&T.then&&T.then(y,E)});return v._lib=!0,v},i.prototype._root=function(){return this.parent?this.parent._root():this},i.prototype.waitFor=function(s){var o=this._root(),d=se.resolve(s);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return d});else{o._waitingFor=d,o._waitingQueue=[];var h=o.idbtrans.objectStore(o.storeNames[0]);(function y(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(h.get(-1/0).onsuccess=y)})()}var v=o._waitingFor;return new se(function(y,E){d.then(function(T){return o._waitingQueue.push(nn(y.bind(null,T)))},function(T){return o._waitingQueue.push(nn(E.bind(null,T)))}).finally(function(){o._waitingFor===v&&(o._waitingFor=null)})})},i.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new ue.Abort))},i.prototype.table=function(s){var o=this._memoizedTables||(this._memoizedTables={});if(p(o,s))return o[s];var d=this.schema[s];if(!d)throw new ue.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,d,this);return h.core=this.db.core.table(s),o[s]=h,h},i}();function B2(i){return li(M2.prototype,function(o,d,h,v,y){var E=this;o!=="readonly"&&d.forEach(function(T){var O,j=(O=h[T])===null||O===void 0?void 0:O.yProps;j&&(d=d.concat(j.map(function(U){return U.updatesTable})))}),this.db=i,this.mode=o,this.storeNames=d,this.schema=h,this.chromeTransactionDurability=v,this.idbtrans=null,this.on=ri(this,"complete","error","abort"),this.parent=y||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new se(function(T,O){E._resolve=T,E._reject=O}),this._completion.then(function(){E.active=!1,E.on.complete.fire()},function(T){var O=E.active;return E.active=!1,E.on.error.fire(T),E.parent?E.parent._reject(T):O&&E.idbtrans&&E.idbtrans.abort(),fn(T)})})}function hc(i,s,o,d,h,v,y,E){return{name:i,keyPath:s,unique:o,multi:d,auto:h,compound:v,src:(o&&!y?"&":"")+(d?"*":"")+(h?"++":"")+U0(s),type:E}}function U0(i){return typeof i=="string"?i:i?"["+[].join.call(i,"+")+"]":""}function mc(i,s,o){return{name:i,primKey:s,indexes:o,mappedClass:null,idxByName:te(o,function(d){return[d.name,d]})}}function U2(i){return i.length===1?i[0]:i}var si=function(i){try{return i.only([[]]),si=function(){return[[]]},[[]]}catch{return si=function(){return fr},fr}};function vc(i){return i==null?function(){}:typeof i=="string"?H2(i):function(s){return we(s,i)}}function H2(i){var s=i.split(".");return s.length===1?function(o){return o[i]}:function(o){return we(o,i)}}function H0(i){return[].slice.call(i)}var L2=0;function ui(i){return i==null?":id":typeof i=="string"?i:"[".concat(i.join("+"),"]")}function Y2(i,s,o){function d(H,I){var R=H0(H.objectStoreNames),B=R.length>0?I.objectStore(R[0]):{};return{schema:{name:H.name,tables:R.map(function(Y){return I.objectStore(Y)}).map(function(Y){var L=Y.keyPath,V=Y.autoIncrement,G=m(L),q=L==null,P={},ie={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:q,compound:G,keyPath:L,autoIncrement:V,unique:!0,extractKey:vc(L)},indexes:H0(Y.indexNames).map(function(re){return Y.index(re)}).map(function(re){var le=re.name,ce=re.unique,De=re.multiEntry,me=re.keyPath,fe=m(me),ye={name:le,compound:fe,keyPath:me,unique:ce,multiEntry:De,extractKey:vc(me)};return P[ui(me)]=ye,ye}),getIndexByKeyPath:function(re){return P[ui(re)]}};return P[":id"]=ie.primaryKey,L!=null&&(P[ui(L)]=ie.primaryKey),ie})},hasGetAll:R.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function h(H){if(H.type===3)return null;if(H.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var I=H.lower,R=H.upper,B=H.lowerOpen,Y=H.upperOpen,L=I===void 0?R===void 0?null:s.upperBound(R,!!Y):R===void 0?s.lowerBound(I,!!B):s.bound(I,R,!!B,!!Y);return L}function v(H){var I=H.name;function R(L){var V=L.trans,G=L.type,q=L.keys,P=L.values,ie=L.range;return new Promise(function(re,le){re=nn(re);var ce=V.objectStore(I),De=ce.keyPath==null,me=G==="put"||G==="add";if(!me&&G!=="delete"&&G!=="deleteRange")throw new Error("Invalid operation type: "+G);var fe=(q||P||{length:1}).length;if(q&&P&&q.length!==P.length)throw new Error("Given keys array must have same length as given values array.");if(fe===0)return re({numFailures:0,failures:{},results:[],lastResult:void 0});var ye,be=[],Ze=[],ve=0,gn=function(_n){++ve,ii(_n)};if(G==="deleteRange"){if(ie.type===4)return re({numFailures:ve,failures:Ze,results:[],lastResult:void 0});ie.type===3?be.push(ye=ce.clear()):be.push(ye=ce.delete(h(ie)))}else{var ht=me?De?[P,q]:[P,null]:[q,null],Yn=ht[0],vr=ht[1];if(me)for(var Un=0;Un<fe;++Un)be.push(ye=vr&&vr[Un]!==void 0?ce[G](Yn[Un],vr[Un]):ce[G](Yn[Un])),ye.onerror=gn;else for(var Un=0;Un<fe;++Un)be.push(ye=ce[G](Yn[Un])),ye.onerror=gn}var mt=function(_n){var pr=_n.target.result;be.forEach(function(zt,Xs){return zt.error!=null&&(Ze[Xs]=zt.error)}),re({numFailures:ve,failures:Ze,results:G==="delete"?q:be.map(function(zt){return zt.result}),lastResult:pr})};ye.onerror=function(_n){gn(_n),mt(_n)},ye.onsuccess=mt})}function B(L){var V=L.trans,G=L.values,q=L.query,P=L.reverse,ie=L.unique;return new Promise(function(re,le){re=nn(re);var ce=q.index,De=q.range,me=V.objectStore(I),fe=ce.isPrimaryKey?me:me.index(ce.name),ye=P?ie?"prevunique":"prev":ie?"nextunique":"next",be=G||!("openKeyCursor"in fe)?fe.openCursor(h(De),ye):fe.openKeyCursor(h(De),ye);be.onerror=Tt(le),be.onsuccess=nn(function(Ze){var ve=be.result;if(!ve){re(null);return}ve.___id=++L2,ve.done=!1;var gn=ve.continue.bind(ve),ht=ve.continuePrimaryKey;ht&&(ht=ht.bind(ve));var Yn=ve.advance.bind(ve),vr=function(){throw new Error("Cursor not started")},Un=function(){throw new Error("Cursor not stopped")};ve.trans=V,ve.stop=ve.continue=ve.continuePrimaryKey=ve.advance=vr,ve.fail=nn(le),ve.next=function(){var mt=this,_n=1;return this.start(function(){return _n--?mt.continue():mt.stop()}).then(function(){return mt})},ve.start=function(mt){var _n=new Promise(function(zt,Xs){zt=nn(zt),be.onerror=Tt(Xs),ve.fail=Xs,ve.stop=function(_b){ve.stop=ve.continue=ve.continuePrimaryKey=ve.advance=Un,zt(_b)}}),pr=function(){if(be.result)try{mt()}catch(zt){ve.fail(zt)}else ve.done=!0,ve.start=function(){throw new Error("Cursor behind last entry")},ve.stop()};return be.onsuccess=nn(function(zt){be.onsuccess=pr,pr()}),ve.continue=gn,ve.continuePrimaryKey=ht,ve.advance=Yn,pr(),_n},re(ve)},le)})}function Y(L,V){return function(G){return new Promise(function(q,P){var ie;q=nn(q);var re=G.trans,le=G.values,ce=G.limit,De=G.query,me=(ie=G.direction)!==null&&ie!==void 0?ie:"next",fe=ce===1/0?void 0:ce,ye=De.index,be=De.range,Ze=re.objectStore(I),ve=ye.isPrimaryKey?Ze:Ze.index(ye.name),gn=h(be);if(ce===0)return q({result:[]});if(V){var ht={query:gn,count:fe,direction:me},Yn=le?ve.getAll(ht):ve.getAllKeys(ht);Yn.onsuccess=function(_n){return q({result:_n.target.result})},Yn.onerror=Tt(P)}else if(L&&me==="next"){var Yn=le?ve.getAll(gn,fe):ve.getAllKeys(gn,fe);Yn.onsuccess=function(pr){return q({result:pr.target.result})},Yn.onerror=Tt(P)}else{var vr=0,Un=le||!("openKeyCursor"in ve)?ve.openCursor(gn,me):ve.openKeyCursor(gn,me),mt=[];Un.onsuccess=function(){var _n=Un.result;if(!_n)return q({result:mt});if(mt.push(le?_n.value:_n.primaryKey),++vr===ce)return q({result:mt});_n.continue()},Un.onerror=Tt(P)}})}}return{name:I,schema:H,mutate:R,getMany:function(L){var V=L.trans,G=L.keys;return new Promise(function(q,P){q=nn(q);for(var ie=V.objectStore(I),re=G.length,le=new Array(re),ce=0,De=0,me,fe=function(ve){var gn=ve.target;(le[gn._pos]=gn.result)!=null,++De===ce&&q(le)},ye=Tt(P),be=0;be<re;++be){var Ze=G[be];Ze!=null&&(me=ie.get(G[be]),me._pos=be,me.onsuccess=fe,me.onerror=ye,++ce)}ce===0&&q(le)})},get:function(L){var V=L.trans,G=L.key;return new Promise(function(q,P){q=nn(q);var ie=V.objectStore(I),re=ie.get(G);re.onsuccess=function(le){return q(le.target.result)},re.onerror=Tt(P)})},query:Y(T,O),openCursor:B,count:function(L){var V=L.query,G=L.trans,q=V.index,P=V.range;return new Promise(function(ie,re){var le=G.objectStore(I),ce=q.isPrimaryKey?le:le.index(q.name),De=h(P),me=De?ce.count(De):ce.count();me.onsuccess=nn(function(fe){return ie(fe.target.result)}),me.onerror=Tt(re)})}}}var y=d(i,o),E=y.schema,T=y.hasGetAll,O=y.hasIdb3Features,j=E.tables.map(function(H){return v(H)}),U={};return j.forEach(function(H){return U[H.name]=H}),{stack:"dbcore",transaction:i.transaction.bind(i),table:function(H){var I=U[H];if(!I)throw new Error("Table '".concat(H,"' not found"));return U[H]},MIN_KEY:-1/0,MAX_KEY:si(s),schema:E}}function q2(i,s){return s.reduce(function(o,d){var h=d.create;return r(r({},o),h(o))},i)}function k2(i,s,o,d){var h=o.IDBKeyRange;o.indexedDB;var v=q2(Y2(s,h,d),i.dbcore);return{dbcore:v}}function Ys(i,s){var o=s.db,d=k2(i._middlewares,o,i._deps,s);i.core=d.dbcore,i.tables.forEach(function(h){var v=h.name;i.core.schema.tables.some(function(y){return y.name===v})&&(h.core=i.core.table(v),i[v]instanceof i.Table&&(i[v].core=h.core))})}function qs(i,s,o,d){o.forEach(function(h){var v=d[h];s.forEach(function(y){var E=C(y,h);(!E||"value"in E&&E.value===void 0)&&(y===i.Transaction.prototype||y instanceof i.Transaction?D(y,h,{get:function(){return this.table(h)},set:function(T){A(this,h,{value:T,writable:!0,configurable:!0,enumerable:!0})}}):y[h]=new i.Table(h,v))})})}function pc(i,s){s.forEach(function(o){for(var d in o)o[d]instanceof i.Table&&delete o[d]})}function K2(i,s){return i._cfg.version-s._cfg.version}function P2(i,s,o,d){var h=i._dbSchema;o.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=mc("$meta",Y0("")[0],[]),i._storeNames.push("$meta"));var v=i._createTransaction("readwrite",i._storeNames,h);v.create(o),v._completion.catch(d);var y=v._reject.bind(v),E=de.transless||de;ba(function(){if(de.trans=v,de.transless=E,s===0)f(h).forEach(function(T){gc(o,T,h[T].primKey,h[T].indexes)}),Ys(i,o),se.follow(function(){return i.on.populate.fire(v)}).catch(y);else return Ys(i,o),G2(i,v,s).then(function(T){return V2(i,T,v,o)}).catch(y)})}function I2(i,s){L0(i._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var o=Ks(i,i.idbdb,s);Ps(i,i._dbSchema,s);for(var d=yc(o,i._dbSchema),h=function(O){if(O.change.length||O.recreate)return console.warn("Unable to patch indexes of table ".concat(O.name," because it has changes on the type of index or primary key.")),{value:void 0};var j=s.objectStore(O.name);O.add.forEach(function(U){Rt&&console.debug("Dexie upgrade patch: Creating missing index ".concat(O.name,".").concat(U.src)),ks(j,U)})},v=0,y=d.change;v<y.length;v++){var E=y[v],T=h(E);if(typeof T=="object")return T.value}}function G2(i,s,o){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(d){return d??o}):se.resolve(o)}function V2(i,s,o,d){var h=[],v=i._versions,y=i._dbSchema=Ks(i,i.idbdb,d),E=v.filter(function(O){return O._cfg.version>=s});if(E.length===0)return se.resolve();E.forEach(function(O){h.push(function(){var j=y,U=O._cfg.dbschema;Ps(i,j,d),Ps(i,U,d),y=i._dbSchema=U;var H=yc(j,U);H.add.forEach(function(V){gc(d,V[0],V[1].primKey,V[1].indexes)}),H.change.forEach(function(V){if(V.recreate)throw new ue.Upgrade("Not yet support for changing primary key");var G=d.objectStore(V.name);V.add.forEach(function(q){return ks(G,q)}),V.change.forEach(function(q){G.deleteIndex(q.name),ks(G,q)}),V.del.forEach(function(q){return G.deleteIndex(q)})});var I=O._cfg.contentUpgrade;if(I&&O._cfg.version>s){Ys(i,d),o._memoizedTables={};var R=Ue(U);H.del.forEach(function(V){R[V]=j[V]}),pc(i,[i.Transaction.prototype]),qs(i,[i.Transaction.prototype],f(R),R),o.schema=R;var B=Ee(I);B&&Zr();var Y,L=se.follow(function(){if(Y=I(o),Y&&B){var V=xa.bind(null,null);Y.then(V,V)}});return Y&&typeof Y.then=="function"?se.resolve(Y):L.then(function(){return Y})}}),h.push(function(j){var U=O._cfg.dbschema;$2(U,j),pc(i,[i.Transaction.prototype]),qs(i,[i.Transaction.prototype],i._storeNames,i._dbSchema),o.schema=i._dbSchema}),h.push(function(j){i.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(i.idbdb.version/10)===O._cfg.version?(i.idbdb.deleteObjectStore("$meta"),delete i._dbSchema.$meta,i._storeNames=i._storeNames.filter(function(U){return U!=="$meta"})):j.objectStore("$meta").put(O._cfg.version,"version"))})});function T(){return h.length?se.resolve(h.shift()(o.idbtrans)).then(T):se.resolve()}return T().then(function(){L0(y,d)})}function yc(i,s){var o={del:[],add:[],change:[]},d;for(d in i)s[d]||o.del.push(d);for(d in s){var h=i[d],v=s[d];if(!h)o.add.push([d,v]);else{var y={name:d,def:v,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(v.primKey.keyPath||"")||h.primKey.auto!==v.primKey.auto)y.recreate=!0,o.change.push(y);else{var E=h.idxByName,T=v.idxByName,O=void 0;for(O in E)T[O]||y.del.push(O);for(O in T){var j=E[O],U=T[O];j?j.src!==U.src&&y.change.push(U):y.add.push(U)}(y.del.length>0||y.add.length>0||y.change.length>0)&&o.change.push(y)}}}return o}function gc(i,s,o,d){var h=i.db.createObjectStore(s,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return d.forEach(function(v){return ks(h,v)}),h}function L0(i,s){f(i).forEach(function(o){s.db.objectStoreNames.contains(o)||(Rt&&console.debug("Dexie: Creating missing table",o),gc(s,o,i[o].primKey,i[o].indexes))})}function $2(i,s){[].slice.call(s.db.objectStoreNames).forEach(function(o){return i[o]==null&&s.db.deleteObjectStore(o)})}function ks(i,s){i.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function Ks(i,s,o){var d={},h=M(s.objectStoreNames,0);return h.forEach(function(v){for(var y=o.objectStore(v),E=y.keyPath,T=hc(U0(E),E||"",!0,!1,!!y.autoIncrement,E&&typeof E!="string",!0),O=[],j=0;j<y.indexNames.length;++j){var U=y.index(y.indexNames[j]);E=U.keyPath;var H=hc(U.name,E,!!U.unique,!!U.multiEntry,!1,E&&typeof E!="string",!1);O.push(H)}d[v]=mc(v,T,O)}),d}function Q2(i,s,o){i.verno=s.version/10;var d=i._dbSchema=Ks(i,s,o);i._storeNames=M(s.objectStoreNames,0),qs(i,[i._allTables],f(d),d)}function Z2(i,s){var o=Ks(i,i.idbdb,s),d=yc(o,i._dbSchema);return!(d.add.length||d.change.some(function(h){return h.add.length||h.change.length}))}function Ps(i,s,o){for(var d=o.db.objectStoreNames,h=0;h<d.length;++h){var v=d[h],y=o.objectStore(v);i._hasGetAll="getAll"in y;for(var E=0;E<y.indexNames.length;++E){var T=y.indexNames[E],O=y.index(T).keyPath,j=typeof O=="string"?O:"["+M(O).join("+")+"]";if(s[v]){var U=s[v].idxByName[j];U&&(U.name=T,delete s[v].idxByName[j],s[v].idxByName[T]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&u.WorkerGlobalScope&&u instanceof u.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(i._hasGetAll=!1)}function Y0(i){return i.split(",").map(function(s,o){var d,h=s.split(":"),v=(d=h[1])===null||d===void 0?void 0:d.trim();s=h[0].trim();var y=s.replace(/([&*]|\+\+)/g,""),E=/^\[/.test(y)?y.match(/^\[(.*)\]$/)[1].split("+"):y;return hc(y,E||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(E),o===0,v)})}var X2=function(){function i(){}return i.prototype._createTableSchema=function(s,o,d){return mc(s,o,d)},i.prototype._parseIndexSyntax=function(s){return Y0(s)},i.prototype._parseStoresSpec=function(s,o){var d=this;f(s).forEach(function(h){if(s[h]!==null){var v=d._parseIndexSyntax(s[h]),y=v.shift();if(!y)throw new ue.Schema("Invalid schema for table "+h+": "+s[h]);if(y.unique=!0,y.multi)throw new ue.Schema("Primary key cannot be multiEntry*");v.forEach(function(T){if(T.auto)throw new ue.Schema("Only primary key can be marked as autoIncrement (++)");if(!T.keyPath)throw new ue.Schema("Index must have a name and cannot be an empty string")});var E=d._createTableSchema(h,y,v);o[h]=E}})},i.prototype.stores=function(s){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?g(this._cfg.storesSource,s):s;var d=o._versions,h={},v={};return d.forEach(function(y){g(h,y._cfg.storesSource),v=y._cfg.dbschema={},y._parseStoresSpec(h,v)}),o._dbSchema=v,pc(o,[o._allTables,o,o.Transaction.prototype]),qs(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],f(v),v),o._storeNames=f(v),this},i.prototype.upgrade=function(s){return this._cfg.contentUpgrade=Xo(this._cfg.contentUpgrade||je,s),this},i}();function F2(i){return li(X2.prototype,function(o){this.db=i,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var oi=J2();function J2(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var i=new Set,s=new FinalizationRegistry(function(y){i.delete(y)}),o=function(){return Array.from(i).map(function(y){return y.deref()}).filter(function(y){return y!==void 0})},d=function(y){var E=new WeakRef(y._novip);if(i.add(E),s.register(y._novip,E,E),i.size>y._options.maxConnections){var T=i.values().next().value;i.delete(T),s.unregister(T)}},h=function(y){if(y)for(var E=i.values(),T=E.next();!T.done;){var O=T.value;if(O.deref()===y._novip){i.delete(O),s.unregister(O);return}T=E.next()}};return{toArray:o,add:d,remove:h}}else{var v=[],o=function(){return v},d=function(O){v.push(O._novip)},h=function(O){if(O){var j=v.indexOf(O._novip);j!==-1&&v.splice(j,1)}};return{toArray:o,add:d,remove:h}}}function bc(i,s){var o=i._dbNamesDB;return o||(o=i._dbNamesDB=new ea(js,{addons:[],indexedDB:i,IDBKeyRange:s}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function xc(i){return i&&typeof i.databases=="function"}function W2(i){var s=i.indexedDB,o=i.IDBKeyRange;return xc(s)?Promise.resolve(s.databases()).then(function(d){return d.map(function(h){return h.name}).filter(function(h){return h!==js})}):bc(s,o).toCollection().primaryKeys()}function eb(i,s){var o=i.indexedDB,d=i.IDBKeyRange;!xc(o)&&s!==js&&bc(o,d).put({name:s}).catch(je)}function nb(i,s){var o=i.indexedDB,d=i.IDBKeyRange;!xc(o)&&s!==js&&bc(o,d).delete(s).catch(je)}function Sc(i){return ba(function(){return de.letThrough=!0,i()})}function tb(){var i=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!i||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(o){var d=function(){return indexedDB.databases().finally(o)};s=setInterval(d,100),d()}).finally(function(){return clearInterval(s)})}var wc;function Ec(i){return!("from"in i)}var Bn=function(i,s){if(this)g(this,arguments.length?{d:1,from:i,to:arguments.length>1?s:i}:{d:0});else{var o=new Bn;return i&&"d"in i&&g(o,i),o}};z(Bn.prototype,(wc={add:function(i){return fi(this,i),this},addKey:function(i){return ci(this,i,i),this},addKeys:function(i){var s=this;return i.forEach(function(o){return ci(s,o,o)}),this},hasKey:function(i){var s=Is(this).next(i).value;return s&&Re(s.from,i)<=0&&Re(s.to,i)>=0}},wc[hn]=function(){return Is(this)},wc));function ci(i,s,o){var d=Re(s,o);if(!isNaN(d)){if(d>0)throw RangeError();if(Ec(i))return g(i,{from:s,to:o,d:1});var h=i.l,v=i.r;if(Re(o,i.from)<0)return h?ci(h,s,o):i.l={from:s,to:o,d:1,l:null,r:null},k0(i);if(Re(s,i.to)>0)return v?ci(v,s,o):i.r={from:s,to:o,d:1,l:null,r:null},k0(i);Re(s,i.from)<0&&(i.from=s,i.l=null,i.d=v?v.d+1:1),Re(o,i.to)>0&&(i.to=o,i.r=null,i.d=i.l?i.l.d+1:1);var y=!i.r;h&&!i.l&&fi(i,h),v&&y&&fi(i,v)}}function fi(i,s){function o(d,h){var v=h.from,y=h.to,E=h.l,T=h.r;ci(d,v,y),E&&o(d,E),T&&o(d,T)}Ec(s)||o(i,s)}function q0(i,s){var o=Is(s),d=o.next();if(d.done)return!1;for(var h=d.value,v=Is(i),y=v.next(h.from),E=y.value;!d.done&&!y.done;){if(Re(E.from,h.to)<=0&&Re(E.to,h.from)>=0)return!0;Re(h.from,E.from)<0?h=(d=o.next(E.from)).value:E=(y=v.next(h.from)).value}return!1}function Is(i){var s=Ec(i)?null:{s:0,n:i};return{next:function(o){for(var d=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,d)for(;s.n.l&&Re(o,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!d||Re(o,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function k0(i){var s,o,d=(((s=i.r)===null||s===void 0?void 0:s.d)||0)-(((o=i.l)===null||o===void 0?void 0:o.d)||0),h=d>1?"r":d<-1?"l":"";if(h){var v=h==="r"?"l":"r",y=r({},i),E=i[h];i.from=E.from,i.to=E.to,i[h]=E[h],y[h]=E[v],i[v]=y,y.d=K0(y)}i.d=K0(i)}function K0(i){var s=i.r,o=i.l;return(s?o?Math.max(s.d,o.d):s.d:o?o.d:0)+1}function Gs(i,s){return f(s).forEach(function(o){i[o]?fi(i[o],s[o]):i[o]=pe(s[o])}),i}function Tc(i,s){return i.all||s.all||Object.keys(i).some(function(o){return s[o]&&q0(s[o],i[o])})}var hr={},zc={},Cc=!1;function Vs(i,s){Gs(zc,i),Cc||(Cc=!0,setTimeout(function(){Cc=!1;var o=zc;zc={},_c(o,!1)},0))}function _c(i,s){s===void 0&&(s=!1);var o=new Set;if(i.all)for(var d=0,h=Object.values(hr);d<h.length;d++){var v=h[d];P0(v,i,o,s)}else for(var y in i){var E=/^idb\:\/\/(.*)\/(.*)\//.exec(y);if(E){var T=E[1],O=E[2],v=hr["idb://".concat(T,"/").concat(O)];v&&P0(v,i,o,s)}}o.forEach(function(j){return j()})}function P0(i,s,o,d){for(var h=[],v=0,y=Object.entries(i.queries.query);v<y.length;v++){for(var E=y[v],T=E[0],O=E[1],j=[],U=0,H=O;U<H.length;U++){var I=H[U];Tc(s,I.obsSet)?I.subscribers.forEach(function(L){return o.add(L)}):d&&j.push(I)}d&&h.push([T,j])}if(d)for(var R=0,B=h;R<B.length;R++){var Y=B[R],T=Y[0],j=Y[1];i.queries.query[T]=j}}function ab(i){var s=i._state,o=i._deps.indexedDB;if(s.isBeingOpened||i.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?fn(s.dbOpenError):i});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var d=s.openCanceller,h=Math.round(i.verno*10),v=!1;function y(){if(s.openCanceller!==d)throw new ue.DatabaseClosed("db.open() was cancelled")}var E=s.dbReadyResolve,T=null,O=!1,j=function(){return new se(function(H,I){if(y(),!o)throw new ue.MissingAPI;var R=i.name,B=s.autoSchema||!h?o.open(R):o.open(R,h);if(!B)throw new ue.MissingAPI;B.onerror=Tt(I),B.onblocked=nn(i._fireOnBlocked),B.onupgradeneeded=nn(function(Y){if(T=B.transaction,s.autoSchema&&!i._options.allowEmptyDB){B.onerror=ii,T.abort(),B.result.close();var L=o.deleteDatabase(R);L.onsuccess=L.onerror=nn(function(){I(new ue.NoSuchDatabase("Database ".concat(R," doesnt exist")))})}else{T.onerror=Tt(I);var V=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;O=V<1,i.idbdb=B.result,v&&I2(i,T),P2(i,V/10,T,I)}},I),B.onsuccess=nn(function(){T=null;var Y=i.idbdb=B.result,L=M(Y.objectStoreNames);if(L.length>0)try{var V=Y.transaction(U2(L),"readonly");if(s.autoSchema)Q2(i,Y,V);else if(Ps(i,i._dbSchema,V),!Z2(i,V)&&!v)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),h=Y.version+1,v=!0,H(j());Ys(i,V)}catch{}oi.add(i),Y.onversionchange=nn(function(G){s.vcFired=!0,i.on("versionchange").fire(G)}),Y.onclose=nn(function(){i.close({disableAutoOpen:!1})}),O&&eb(i._deps,R),H()},I)}).catch(function(H){switch(H==null?void 0:H.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),j();break;case"VersionError":if(h>0)return h=0,j();break}return se.reject(H)})},U=typeof navigator<"u"&&!!o&&o===u.indexedDB;return se.race([d,(U?tb():se.resolve()).then(j)]).then(function(){return y(),s.onReadyBeingFired=[],se.resolve(Sc(function(){return i.on.ready.fire(i.vip)})).then(function H(){if(s.onReadyBeingFired.length>0){var I=s.onReadyBeingFired.reduce(Xo,je);return s.onReadyBeingFired=[],se.resolve(Sc(function(){return I(i.vip)})).then(H)}})}).finally(function(){s.openCanceller===d&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(H){s.dbOpenError=H;try{T&&T.abort()}catch{}return d===s.openCanceller&&i._close(),fn(H)}).finally(function(){s.openComplete=!0,E()}).then(function(){if(O){var H={};i.tables.forEach(function(I){I.schema.indexes.forEach(function(R){R.name&&(H["idb://".concat(i.name,"/").concat(I.name,"/").concat(R.name)]=new Bn(-1/0,[[[]]]))}),H["idb://".concat(i.name,"/").concat(I.name,"/")]=H["idb://".concat(i.name,"/").concat(I.name,"/:dels")]=new Bn(-1/0,[[[]]])}),Ea(Ls).fire(H),_c(H,!0)}return i})}function Oc(i){var s=function(y){return i.next(y)},o=function(y){return i.throw(y)},d=v(s),h=v(o);function v(y){return function(E){var T=y(E),O=T.value;return T.done?O:!O||typeof O.then!="function"?m(O)?Promise.all(O).then(d,h):d(O):O.then(d,h)}}return v(s)()}function rb(i,s,o){var d=arguments.length;if(d<2)throw new ue.InvalidArgument("Too few arguments");for(var h=new Array(d-1);--d;)h[d-1]=arguments[d];o=h.pop();var v=en(h);return[i,v,o]}function I0(i,s,o,d,h){return se.resolve().then(function(){var v=de.transless||de,y=i._createTransaction(s,o,i._dbSchema,d);y.explicit=!0;var E={trans:y,transless:v};if(d)y.idbtrans=d.idbtrans;else try{y.create(),y.idbtrans._explicit=!0,i._state.PR1398_maxLoop=3}catch(U){return U.name===he.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return I0(i,s,o,null,h)})):fn(U)}var T=Ee(h);T&&Zr();var O,j=se.follow(function(){if(O=h.call(y,y),O)if(T){var U=xa.bind(null,null);O.then(U,U)}else typeof O.next=="function"&&typeof O.throw=="function"&&(O=Oc(O))},E);return(O&&typeof O.then=="function"?se.resolve(O).then(function(U){return y.active?U:fn(new ue.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):j.then(function(){return O})).then(function(U){return d&&y._resolve(),y._completion.then(function(){return U})}).catch(function(U){return y._reject(U),fn(U)})})}function $s(i,s,o){for(var d=m(i)?i.slice():[i],h=0;h<o;++h)d.push(s);return d}function lb(i){return r(r({},i),{table:function(s){var o=i.table(s),d=o.schema,h=Object.create(null),v=[];function y(B,Y,L){var V=ui(B),G=h[V]=h[V]||[],q=B==null?0:typeof B=="string"?1:B.length,P=Y>0,ie=r(r({},L),{name:P?"".concat(V,"(virtual-from:").concat(L.name,")"):L.name,lowLevelIndex:L,isVirtual:P,keyTail:Y,keyLength:q,extractKey:vc(B),unique:!P&&L.unique});if(G.push(ie),ie.isPrimaryKey||v.push(ie),q>1){var re=q===2?B[0]:B.slice(0,q-1);y(re,Y+1,L)}return G.sort(function(le,ce){return le.keyTail-ce.keyTail}),ie}var E=y(d.primaryKey.keyPath,0,d.primaryKey);h[":id"]=[E];for(var T=0,O=d.indexes;T<O.length;T++){var j=O[T];y(j.keyPath,0,j)}function U(B){var Y=h[ui(B)];return Y&&Y[0]}function H(B,Y){return{type:B.type===1?2:B.type,lower:$s(B.lower,B.lowerOpen?i.MAX_KEY:i.MIN_KEY,Y),lowerOpen:!0,upper:$s(B.upper,B.upperOpen?i.MIN_KEY:i.MAX_KEY,Y),upperOpen:!0}}function I(B){var Y=B.query.index;return Y.isVirtual?r(r({},B),{query:{index:Y.lowLevelIndex,range:H(B.query.range,Y.keyTail)}}):B}var R=r(r({},o),{schema:r(r({},d),{primaryKey:E,indexes:v,getIndexByKeyPath:U}),count:function(B){return o.count(I(B))},query:function(B){return o.query(I(B))},openCursor:function(B){var Y=B.query.index,L=Y.keyTail,V=Y.isVirtual,G=Y.keyLength;if(!V)return o.openCursor(B);function q(P){function ie(le){le!=null?P.continue($s(le,B.reverse?i.MAX_KEY:i.MIN_KEY,L)):B.unique?P.continue(P.key.slice(0,G).concat(B.reverse?i.MIN_KEY:i.MAX_KEY,L)):P.continue()}var re=Object.create(P,{continue:{value:ie},continuePrimaryKey:{value:function(le,ce){P.continuePrimaryKey($s(le,i.MAX_KEY,L),ce)}},primaryKey:{get:function(){return P.primaryKey}},key:{get:function(){var le=P.key;return G===1?le[0]:le.slice(0,G)}},value:{get:function(){return P.value}}});return re}return o.openCursor(I(B)).then(function(P){return P&&q(P)})}});return R}})}var ib={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:lb};function Nc(i,s,o,d){return o=o||{},d=d||"",f(i).forEach(function(h){if(!p(s,h))o[d+h]=void 0;else{var v=i[h],y=s[h];if(typeof v=="object"&&typeof y=="object"&&v&&y){var E=ln(v),T=ln(y);E!==T?o[d+h]=s[h]:E==="Object"?Nc(v,y,o,d+h+"."):v!==y&&(o[d+h]=s[h])}else v!==y&&(o[d+h]=s[h])}}),f(s).forEach(function(h){p(i,h)||(o[d+h]=s[h])}),o}function Dc(i,s){return s.type==="delete"?s.keys:s.keys||s.values.map(i.extractKey)}var sb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(i){return r(r({},i),{table:function(s){var o=i.table(s),d=o.schema.primaryKey,h=r(r({},o),{mutate:function(v){var y=de.trans,E=y.table(s).hook,T=E.deleting,O=E.creating,j=E.updating;switch(v.type){case"add":if(O.fire===je)break;return y._promise("readwrite",function(){return U(v)},!0);case"put":if(O.fire===je&&j.fire===je)break;return y._promise("readwrite",function(){return U(v)},!0);case"delete":if(T.fire===je)break;return y._promise("readwrite",function(){return U(v)},!0);case"deleteRange":if(T.fire===je)break;return y._promise("readwrite",function(){return H(v)},!0)}return o.mutate(v);function U(R){var B=de.trans,Y=R.keys||Dc(d,R);if(!Y)throw new Error("Keys missing");return R=R.type==="add"||R.type==="put"?r(r({},R),{keys:Y}):r({},R),R.type!=="delete"&&(R.values=l([],R.values)),R.keys&&(R.keys=l([],R.keys)),ub(o,R,Y).then(function(L){var V=Y.map(function(G,q){var P=L[q],ie={onerror:null,onsuccess:null};if(R.type==="delete")T.fire.call(ie,G,P,B);else if(R.type==="add"||P===void 0){var re=O.fire.call(ie,G,R.values[q],B);G==null&&re!=null&&(G=re,R.keys[q]=G,d.outbound||oe(R.values[q],d.keyPath,G))}else{var le=Nc(P,R.values[q]),ce=j.fire.call(ie,le,G,P,B);if(ce){var De=R.values[q];Object.keys(ce).forEach(function(me){p(De,me)?De[me]=ce[me]:oe(De,me,ce[me])})}}return ie});return o.mutate(R).then(function(G){for(var q=G.failures,P=G.results,ie=G.numFailures,re=G.lastResult,le=0;le<Y.length;++le){var ce=P?P[le]:Y[le],De=V[le];ce==null?De.onerror&&De.onerror(q[le]):De.onsuccess&&De.onsuccess(R.type==="put"&&L[le]?R.values[le]:ce)}return{failures:q,results:P,numFailures:ie,lastResult:re}}).catch(function(G){return V.forEach(function(q){return q.onerror&&q.onerror(G)}),Promise.reject(G)})})}function H(R){return I(R.trans,R.range,1e4)}function I(R,B,Y){return o.query({trans:R,values:!1,query:{index:d,range:B},limit:Y}).then(function(L){var V=L.result;return U({type:"delete",keys:V,trans:R}).then(function(G){return G.numFailures>0?Promise.reject(G.failures[0]):V.length<Y?{failures:[],numFailures:0,lastResult:void 0}:I(R,r(r({},B),{lower:V[V.length-1],lowerOpen:!0}),Y)})})}}});return h}})}};function ub(i,s,o){return s.type==="add"?Promise.resolve([]):i.getMany({trans:s.trans,keys:o,cache:"immutable"})}function G0(i,s,o){try{if(!s||s.keys.length<i.length)return null;for(var d=[],h=0,v=0;h<s.keys.length&&v<i.length;++h)Re(s.keys[h],i[v])===0&&(d.push(o?F(s.values[h]):s.values[h]),++v);return d.length===i.length?d:null}catch{return null}}var ob={stack:"dbcore",level:-1,create:function(i){return{table:function(s){var o=i.table(s);return r(r({},o),{getMany:function(d){if(!d.cache)return o.getMany(d);var h=G0(d.keys,d.trans._cache,d.cache==="clone");return h?se.resolve(h):o.getMany(d).then(function(v){return d.trans._cache={keys:d.keys,values:d.cache==="clone"?F(v):v},v})},mutate:function(d){return d.type!=="add"&&(d.trans._cache=null),o.mutate(d)}})}}}};function V0(i,s){return i.trans.mode==="readonly"&&!!i.subscr&&!i.trans.explicit&&i.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function $0(i,s){switch(i){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var cb={stack:"dbcore",level:0,name:"Observability",create:function(i){var s=i.schema.name,o=new Bn(i.MIN_KEY,i.MAX_KEY);return r(r({},i),{transaction:function(d,h,v){if(de.subscr&&h!=="readonly")throw new ue.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(de.querier));return i.transaction(d,h,v)},table:function(d){var h=i.table(d),v=h.schema,y=v.primaryKey,E=v.indexes,T=y.extractKey,O=y.outbound,j=y.autoIncrement&&E.filter(function(R){return R.compound&&R.keyPath.includes(y.keyPath)}),U=r(r({},h),{mutate:function(R){var B,Y,L=R.trans,V=R.mutatedParts||(R.mutatedParts={}),G=function(ye){var be="idb://".concat(s,"/").concat(d,"/").concat(ye);return V[be]||(V[be]=new Bn)},q=G(""),P=G(":dels"),ie=R.type,re=R.type==="deleteRange"?[R.range]:R.type==="delete"?[R.keys]:R.values.length<50?[Dc(y,R).filter(function(ye){return ye!=null}),R.values]:[],le=re[0],ce=re[1],De=R.trans._cache;if(m(le)){q.addKeys(le);var me=ie==="delete"||le.length===ce.length?G0(le,De):null;me||P.addKeys(le),(me||ce)&&fb(G,v,me,ce)}else if(le){var fe={from:(B=le.lower)!==null&&B!==void 0?B:i.MIN_KEY,to:(Y=le.upper)!==null&&Y!==void 0?Y:i.MAX_KEY};P.add(fe),q.add(fe)}else q.add(o),P.add(o),v.indexes.forEach(function(ye){return G(ye.name).add(o)});return h.mutate(R).then(function(ye){return le&&(R.type==="add"||R.type==="put")&&(q.addKeys(ye.results),j&&j.forEach(function(be){for(var Ze=R.values.map(function(Yn){return be.extractKey(Yn)}),ve=be.keyPath.findIndex(function(Yn){return Yn===y.keyPath}),gn=0,ht=ye.results.length;gn<ht;++gn)Ze[gn][ve]=ye.results[gn];G(be.name).addKeys(Ze)})),L.mutatedParts=Gs(L.mutatedParts||{},V),ye})}}),H=function(R){var B,Y,L=R.query,V=L.index,G=L.range;return[V,new Bn((B=G.lower)!==null&&B!==void 0?B:i.MIN_KEY,(Y=G.upper)!==null&&Y!==void 0?Y:i.MAX_KEY)]},I={get:function(R){return[y,new Bn(R.key)]},getMany:function(R){return[y,new Bn().addKeys(R.keys)]},count:H,query:H,openCursor:H};return f(I).forEach(function(R){U[R]=function(B){var Y=de.subscr,L=!!Y,V=V0(de,h)&&$0(R,B),G=V?B.obsSet={}:Y;if(L){var q=function(me){var fe="idb://".concat(s,"/").concat(d,"/").concat(me);return G[fe]||(G[fe]=new Bn)},P=q(""),ie=q(":dels"),re=I[R](B),le=re[0],ce=re[1];if(R==="query"&&le.isPrimaryKey&&!B.values?ie.add(ce):q(le.name||"").add(ce),!le.isPrimaryKey)if(R==="count")ie.add(o);else{var De=R==="query"&&O&&B.values&&h.query(r(r({},B),{values:!1}));return h[R].apply(this,arguments).then(function(me){if(R==="query"){if(O&&B.values)return De.then(function(Ze){var ve=Ze.result;return P.addKeys(ve),me});var fe=B.values?me.result.map(T):me.result;B.values?P.addKeys(fe):ie.addKeys(fe)}else if(R==="openCursor"){var ye=me,be=B.values;return ye&&Object.create(ye,{key:{get:function(){return ie.addKey(ye.primaryKey),ye.key}},primaryKey:{get:function(){var Ze=ye.primaryKey;return ie.addKey(Ze),Ze}},value:{get:function(){return be&&P.addKey(ye.primaryKey),ye.value}}})}return me})}}return h[R].apply(this,arguments)}}),U}})}};function fb(i,s,o,d){function h(v){var y=i(v.name||"");function E(O){return O!=null?v.extractKey(O):null}var T=function(O){return v.multiEntry&&m(O)?O.forEach(function(j){return y.addKey(j)}):y.addKey(O)};(o||d).forEach(function(O,j){var U=o&&E(o[j]),H=d&&E(d[j]);Re(U,H)!==0&&(U!=null&&T(U),H!=null&&T(H))})}s.indexes.forEach(h)}function Q0(i,s,o){if(o.numFailures===0)return s;if(s.type==="deleteRange")return null;var d=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(o.numFailures===d)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(v,y){return!(y in o.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(v,y){return!(y in o.failures)})),h}function db(i,s){return s.lower===void 0?!0:s.lowerOpen?Re(i,s.lower)>0:Re(i,s.lower)>=0}function hb(i,s){return s.upper===void 0?!0:s.upperOpen?Re(i,s.upper)<0:Re(i,s.upper)<=0}function Ac(i,s){return db(i,s)&&hb(i,s)}function Z0(i,s,o,d,h,v){if(!o||o.length===0)return i;var y=s.query.index,E=y.multiEntry,T=s.query.range,O=d.schema.primaryKey,j=O.extractKey,U=y.extractKey,H=(y.lowLevelIndex||y).extractKey,I=o.reduce(function(B,Y){var L=B,V=[];if(Y.type==="add"||Y.type==="put")for(var G=new Bn,q=Y.values.length-1;q>=0;--q){var P=Y.values[q],ie=j(P);if(!G.hasKey(ie)){var re=U(P);(E&&m(re)?re.some(function(fe){return Ac(fe,T)}):Ac(re,T))&&(G.addKey(ie),V.push(P))}}switch(Y.type){case"add":{var le=new Bn().addKeys(s.values?B.map(function(fe){return j(fe)}):B);L=B.concat(s.values?V.filter(function(fe){var ye=j(fe);return le.hasKey(ye)?!1:(le.addKey(ye),!0)}):V.map(function(fe){return j(fe)}).filter(function(fe){return le.hasKey(fe)?!1:(le.addKey(fe),!0)}));break}case"put":{var ce=new Bn().addKeys(Y.values.map(function(fe){return j(fe)}));L=B.filter(function(fe){return!ce.hasKey(s.values?j(fe):fe)}).concat(s.values?V:V.map(function(fe){return j(fe)}));break}case"delete":var De=new Bn().addKeys(Y.keys);L=B.filter(function(fe){return!De.hasKey(s.values?j(fe):fe)});break;case"deleteRange":var me=Y.range;L=B.filter(function(fe){return!Ac(j(fe),me)});break}return L},i);if(I===i)return i;var R=function(B,Y){return Re(H(B),H(Y))||Re(j(B),j(Y))};return I.sort(s.direction==="prev"||s.direction==="prevunique"?function(B,Y){return R(Y,B)}:R),s.limit&&s.limit<1/0&&(I.length>s.limit?I.length=s.limit:i.length===s.limit&&I.length<s.limit&&(h.dirty=!0)),v?Object.freeze(I):I}function X0(i,s){return Re(i.lower,s.lower)===0&&Re(i.upper,s.upper)===0&&!!i.lowerOpen==!!s.lowerOpen&&!!i.upperOpen==!!s.upperOpen}function mb(i,s,o,d){if(i===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=Re(i,s);if(h===0){if(o&&d)return 0;if(o)return 1;if(d)return-1}return h}function vb(i,s,o,d){if(i===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=Re(i,s);if(h===0){if(o&&d)return 0;if(o)return-1;if(d)return 1}return h}function pb(i,s){return mb(i.lower,s.lower,i.lowerOpen,s.lowerOpen)<=0&&vb(i.upper,s.upper,i.upperOpen,s.upperOpen)>=0}function yb(i,s,o,d){var h,v=hr["idb://".concat(i,"/").concat(s)];if(!v)return[];var y=v.queries[o];if(!y)return[null,!1,v,null];var E=d.query?d.query.index.name:null,T=y[E||""];if(!T)return[null,!1,v,null];switch(o){case"query":var O=(h=d.direction)!==null&&h!==void 0?h:"next",j=T.find(function(I){var R;return I.req.limit===d.limit&&I.req.values===d.values&&((R=I.req.direction)!==null&&R!==void 0?R:"next")===O&&X0(I.req.query.range,d.query.range)});if(j)return[j,!0,v,T];var U=T.find(function(I){var R,B="limit"in I.req?I.req.limit:1/0;return B>=d.limit&&((R=I.req.direction)!==null&&R!==void 0?R:"next")===O&&(d.values?I.req.values:!0)&&pb(I.req.query.range,d.query.range)});return[U,!1,v,T];case"count":var H=T.find(function(I){return X0(I.req.query.range,d.query.range)});return[H,!!H,v,T]}}function gb(i,s,o,d){i.subscribers.add(o),d.addEventListener("abort",function(){i.subscribers.delete(o),i.subscribers.size===0&&bb(i,s)})}function bb(i,s){setTimeout(function(){i.subscribers.size===0&&an(s,i)},3e3)}var xb={stack:"dbcore",level:0,name:"Cache",create:function(i){var s=i.schema.name,o=r(r({},i),{transaction:function(d,h,v){var y=i.transaction(d,h,v);if(h==="readwrite"){var E=new AbortController,T=E.signal,O=function(j){return function(){if(E.abort(),h==="readwrite"){for(var U=new Set,H=0,I=d;H<I.length;H++){var R=I[H],B=hr["idb://".concat(s,"/").concat(R)];if(B){var Y=i.table(R),L=B.optimisticOps.filter(function(be){return be.trans===y});if(y._explicit&&j&&y.mutatedParts)for(var V=0,G=Object.values(B.queries.query);V<G.length;V++)for(var q=G[V],P=0,ie=q.slice();P<ie.length;P++){var re=ie[P];Tc(re.obsSet,y.mutatedParts)&&(an(q,re),re.subscribers.forEach(function(be){return U.add(be)}))}else if(L.length>0){B.optimisticOps=B.optimisticOps.filter(function(be){return be.trans!==y});for(var le=0,ce=Object.values(B.queries.query);le<ce.length;le++)for(var q=ce[le],De=0,me=q.slice();De<me.length;De++){var re=me[De];if(re.res!=null&&y.mutatedParts)if(j&&!re.dirty){var fe=Object.isFrozen(re.res),ye=Z0(re.res,re.req,L,Y,re,fe);re.dirty?(an(q,re),re.subscribers.forEach(function(ve){return U.add(ve)})):ye!==re.res&&(re.res=ye,re.promise=se.resolve({result:ye}))}else re.dirty&&an(q,re),re.subscribers.forEach(function(ve){return U.add(ve)})}}}}U.forEach(function(be){return be()})}}};y.addEventListener("abort",O(!1),{signal:T}),y.addEventListener("error",O(!1),{signal:T}),y.addEventListener("complete",O(!0),{signal:T})}return y},table:function(d){var h=i.table(d),v=h.schema.primaryKey,y=r(r({},h),{mutate:function(E){var T=de.trans;if(v.outbound||T.db._options.cache==="disabled"||T.explicit||T.idbtrans.mode!=="readwrite")return h.mutate(E);var O=hr["idb://".concat(s,"/").concat(d)];if(!O)return h.mutate(E);var j=h.mutate(E);return(E.type==="add"||E.type==="put")&&(E.values.length>=50||Dc(v,E).some(function(U){return U==null}))?j.then(function(U){var H=r(r({},E),{values:E.values.map(function(R,B){var Y;if(U.failures[B])return R;var L=!((Y=v.keyPath)===null||Y===void 0)&&Y.includes(".")?F(R):r({},R);return oe(L,v.keyPath,U.results[B]),L})}),I=Q0(O,H,U);O.optimisticOps.push(I),queueMicrotask(function(){return E.mutatedParts&&Vs(E.mutatedParts)})}):(O.optimisticOps.push(E),E.mutatedParts&&Vs(E.mutatedParts),j.then(function(U){if(U.numFailures>0){an(O.optimisticOps,E);var H=Q0(O,E,U);H&&O.optimisticOps.push(H),E.mutatedParts&&Vs(E.mutatedParts)}}),j.catch(function(){an(O.optimisticOps,E),E.mutatedParts&&Vs(E.mutatedParts)})),j},query:function(E){var T;if(!V0(de,h)||!$0("query",E))return h.query(E);var O=((T=de.trans)===null||T===void 0?void 0:T.db._options.cache)==="immutable",j=de,U=j.requery,H=j.signal,I=yb(s,d,"query",E),R=I[0],B=I[1],Y=I[2],L=I[3];if(R&&B)R.obsSet=E.obsSet;else{var V=h.query(E).then(function(G){var q=G.result;if(R&&(R.res=q),O){for(var P=0,ie=q.length;P<ie;++P)Object.freeze(q[P]);Object.freeze(q)}return G}).catch(function(G){return L&&R&&an(L,R),Promise.reject(G)});R={obsSet:E.obsSet,promise:V,subscribers:new Set,type:"query",req:E,dirty:!1},L?L.push(R):(L=[R],Y||(Y=hr["idb://".concat(s,"/").concat(d)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[E.query.index.name||""]=L)}return gb(R,L,U,H),R.promise.then(function(G){var q=Z0(G.result,E,Y==null?void 0:Y.optimisticOps,h,R,O);return{result:O?q:F(q)}})}});return y}});return o}};function Qs(i,s){return new Proxy(i,{get:function(o,d,h){return d==="db"?s:Reflect.get(o,d,h)}})}var ea=function(){function i(s,o){var d=this;this._middlewares={},this.verno=0;var h=i.dependencies;this._options=o=r({addons:i.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:T0},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var v=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var y={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:je,dbReadyPromise:null,cancelOpen:je,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};y.dbReadyPromise=new se(function(T){y.dbReadyResolve=T}),y.openCanceller=new se(function(T,O){y.cancelOpen=O}),this._state=y,this.name=s,this.on=ri(this,"populate","blocked","versionchange","close",{ready:[Xo,je]}),this.once=function(T,O){var j=function(){for(var U=[],H=0;H<arguments.length;H++)U[H]=arguments[H];d.on(T).unsubscribe(j),O.apply(d,U)};return d.on(T,j)},this.on.ready.subscribe=X(this.on.ready.subscribe,function(T){return function(O,j){i.vip(function(){var U=d._state;if(U.openComplete)U.dbOpenError||se.resolve().then(O),j&&T(O);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(O),j&&T(O);else{T(O);var H=d;j||T(function I(){H.on.ready.unsubscribe(O),H.on.ready.unsubscribe(I)})}})}}),this.Collection=_2(this),this.Table=T2(this),this.Transaction=B2(this),this.Version=F2(this),this.WhereClause=R2(this),this.on("versionchange",function(T){T.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(d.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(d.name,"'. Closing db now to resume the delete request.")),d.close({disableAutoOpen:!1})}),this.on("blocked",function(T){!T.newVersion||T.newVersion<T.oldVersion?console.warn("Dexie.delete('".concat(d.name,"') was blocked")):console.warn("Upgrade '".concat(d.name,"' blocked by other connection holding version ").concat(T.oldVersion/10))}),this._maxKey=si(o.IDBKeyRange),this._createTransaction=function(T,O,j,U){return new d.Transaction(T,O,j,d._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(T){d.on("blocked").fire(T),oi.toArray().filter(function(O){return O.name===d.name&&O!==d&&!O._state.vcFired}).map(function(O){return O.on("versionchange").fire(T)})},this.use(ob),this.use(xb),this.use(cb),this.use(ib),this.use(sb);var E=new Proxy(this,{get:function(T,O,j){if(O==="_vip")return!0;if(O==="table")return function(H){return Qs(d.table(H),E)};var U=Reflect.get(T,O,j);return U instanceof D0?Qs(U,E):O==="tables"?U.map(function(H){return Qs(H,E)}):O==="_createTransaction"?function(){var H=U.apply(this,arguments);return Qs(H,E)}:U}});this.vip=E,v.forEach(function(T){return T(d)})}return i.prototype.version=function(s){if(isNaN(s)||s<.1)throw new ue.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new ue.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var o=this._versions,d=o.filter(function(h){return h._cfg.version===s})[0];return d||(d=new this.Version(s),o.push(d),o.sort(K2),d.stores({}),this._state.autoSchema=!1,d)},i.prototype._whenReady=function(s){var o=this;return this.idbdb&&(this._state.openComplete||de.letThrough||this._vip)?s():new se(function(d,h){if(o._state.openComplete)return h(new ue.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){h(new ue.DatabaseClosed);return}o.open().catch(je)}o._state.dbReadyPromise.then(d,h)}).then(s)},i.prototype.use=function(s){var o=s.stack,d=s.create,h=s.level,v=s.name;v&&this.unuse({stack:o,name:v});var y=this._middlewares[o]||(this._middlewares[o]=[]);return y.push({stack:o,create:d,level:h??10,name:v}),y.sort(function(E,T){return E.level-T.level}),this},i.prototype.unuse=function(s){var o=s.stack,d=s.name,h=s.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(v){return h?v.create!==h:d?v.name!==d:!1})),this},i.prototype.open=function(){var s=this;return cr(Jt,function(){return ab(s)})},i.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(oi.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new se(function(o){s.dbReadyResolve=o}),s.openCanceller=new se(function(o,d){s.cancelOpen=d}))},i.prototype.close=function(s){var o=s===void 0?{disableAutoOpen:!0}:s,d=o.disableAutoOpen,h=this._state;d?(h.isBeingOpened&&h.cancelOpen(new ue.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new ue.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},i.prototype.delete=function(s){var o=this;s===void 0&&(s={disableAutoOpen:!0});var d=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new se(function(v,y){var E=function(){o.close(s);var T=o._deps.indexedDB.deleteDatabase(o.name);T.onsuccess=nn(function(){nb(o._deps,o.name),v()}),T.onerror=Tt(y),T.onblocked=o._fireOnBlocked};if(d)throw new ue.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(E):E()})},i.prototype.backendDB=function(){return this.idbdb},i.prototype.isOpen=function(){return this.idbdb!==null},i.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},i.prototype.hasFailed=function(){return this._state.dbOpenError!==null},i.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(i.prototype,"tables",{get:function(){var s=this;return f(this._allTables).map(function(o){return s._allTables[o]})},enumerable:!1,configurable:!0}),i.prototype.transaction=function(){var s=rb.apply(this,arguments);return this._transaction.apply(this,s)},i.prototype._transaction=function(s,o,d){var h=this,v=de.trans;(!v||v.db!==this||s.indexOf("!")!==-1)&&(v=null);var y=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var E,T;try{if(T=o.map(function(j){var U=j instanceof h.Table?j.name:j;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),s=="r"||s===uc)E=uc;else if(s=="rw"||s==oc)E=oc;else throw new ue.InvalidArgument("Invalid transaction mode: "+s);if(v){if(v.mode===uc&&E===oc)if(y)v=null;else throw new ue.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");v&&T.forEach(function(j){if(v&&v.storeNames.indexOf(j)===-1)if(y)v=null;else throw new ue.SubTransaction("Table "+j+" not included in parent transaction.")}),y&&v&&!v.active&&(v=null)}}catch(j){return v?v._promise(null,function(U,H){H(j)}):fn(j)}var O=I0.bind(null,this,E,T,v,d);return v?v._promise(E,O,"lock"):de.trans?cr(de.transless,function(){return h._whenReady(O)}):this._whenReady(O)},i.prototype.table=function(s){if(!p(this._allTables,s))throw new ue.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},i}(),Sb=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",wb=function(){function i(s){this._subscribe=s}return i.prototype.subscribe=function(s,o,d){return this._subscribe(!s||typeof s=="function"?{next:s,error:o,complete:d}:s)},i.prototype[Sb]=function(){return this},i}(),Zs;try{Zs={indexedDB:u.indexedDB||u.mozIndexedDB||u.webkitIndexedDB||u.msIndexedDB,IDBKeyRange:u.IDBKeyRange||u.webkitIDBKeyRange}}catch{Zs={indexedDB:null,IDBKeyRange:null}}function F0(i){var s=!1,o,d=new wb(function(h){var v=Ee(i);function y(L){var V=$r();try{v&&Zr();var G=ba(i,L);return v&&(G=G.finally(xa)),G}finally{V&&Qr()}}var E=!1,T,O={},j={},U={get closed(){return E},unsubscribe:function(){E||(E=!0,T&&T.abort(),H&&Ea.storagemutated.unsubscribe(B))}};h.start&&h.start(U);var H=!1,I=function(){return lc(Y)};function R(){return Tc(j,O)}var B=function(L){Gs(O,L),R()&&I()},Y=function(){if(!(E||!Zs.indexedDB)){O={};var L={};T&&T.abort(),T=new AbortController;var V={subscr:L,signal:T.signal,requery:I,querier:i,trans:null},G=y(V);H||(Ea.storagemutated.subscribe(B),H=!0),Promise.resolve(G).then(function(q){s=!0,o=q,!(E||V.signal.aborted)&&(R()?I():(j=L,R()?I():(O={},lc(function(){return!E&&h.next&&h.next(q)}))))},function(q){E||V.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(q==null?void 0:q.name)||E||lc(function(){E||h.error&&h.error(q)}))})}};return setTimeout(I,0),U});return d.hasValue=function(){return s},d.getValue=function(){return o},d}var mr=ea;z(mr,r(r({},lr),{delete:function(i){var s=new mr(i,{addons:[]});return s.delete()},exists:function(i){return new mr(i,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(i){try{return W2(mr.dependencies).then(i)}catch{return fn(new ue.MissingAPI)}},defineClass:function(){function i(s){g(this,s)}return i},ignoreTransaction:function(i){return de.trans?cr(de.transless||Jt,i):i()},vip:Sc,async:function(i){return function(){try{var s=Oc(i.apply(this,arguments));return!s||typeof s.then!="function"?se.resolve(s):s}catch(o){return fn(o)}}},spawn:function(i,s,o){try{var d=Oc(i.apply(o,s||[]));return!d||typeof d.then!="function"?se.resolve(d):d}catch(h){return fn(h)}},currentTransaction:{get:function(){return de.trans||null}},waitFor:function(i,s){var o=se.resolve(typeof i=="function"?mr.ignoreTransaction(i):i).timeout(s||6e4);return de.trans?de.trans.waitFor(o):o},Promise:se,debug:{get:function(){return Rt},set:function(i){h0(i)}},derive:Q,extend:g,props:z,override:X,Events:ri,on:Ea,liveQuery:F0,extendObservabilitySet:Gs,getByKeyPath:we,setByKeyPath:oe,delByKeyPath:Me,shallowClone:Ue,deepClone:F,getObjectDiff:Nc,cmp:Re,asap:Z,minKey:sc,addons:[],connections:{get:oi.toArray},errnames:he,dependencies:Zs,cache:hr,semVer:w0,version:w0.split(".").map(function(i){return parseInt(i)}).reduce(function(i,s,o){return i+s/Math.pow(10,o*2)})})),mr.maxKey=si(mr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Ea(Ls,function(i){if(!Ta){var s;s=new CustomEvent(dc,{detail:i}),Ta=!0,dispatchEvent(s),Ta=!1}}),addEventListener(dc,function(i){var s=i.detail;Ta||jc(s)}));function jc(i){var s=Ta;try{Ta=!0,Ea.storagemutated.fire(i),_c(i,!0)}finally{Ta=s}}var Ta=!1,za,Rc=function(){};typeof BroadcastChannel<"u"&&(Rc=function(){za=new BroadcastChannel(dc),za.onmessage=function(i){return i.data&&jc(i.data)}},Rc(),typeof za.unref=="function"&&za.unref(),Ea(Ls,function(i){Ta||za.postMessage(i)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(i){if(!ea.disableBfCache&&i.persisted){Rt&&console.debug("Dexie: handling persisted pagehide"),za==null||za.close();for(var s=0,o=oi.toArray();s<o.length;s++){var d=o[s];d.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(i){!ea.disableBfCache&&i.persisted&&(Rt&&console.debug("Dexie: handling persisted pageshow"),Rc(),jc({all:new Bn(-1/0,[[]])}))}));function Eb(i){return new ai({add:i})}function Tb(i){return new ai({remove:i})}function zb(i,s){return new ai({replacePrefix:[i,s]})}se.rejectionMapper=Jl,h0(Rt);var Cb=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:T0,Dexie:ea,Entity:C0,PropModification:ai,RangeSet:Bn,add:Eb,cmp:Re,default:ea,liveQuery:F0,mergeRanges:fi,rangesOverlap:q0,remove:Tb,replacePrefix:zb});return r(ea,Cb,{default:ea}),ea})})(Mg);var NE=Mg.exports;const Ud=Db(NE),Gv=Symbol.for("Dexie"),xo=globalThis[Gv]||(globalThis[Gv]=Ud);if(Ud.semVer!==xo.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Ud.semVer} and ${xo.semVer}`);const{liveQuery:r5,mergeRanges:l5,rangesOverlap:i5,RangeSet:s5,cmp:u5,Entity:o5,PropModification:c5,replacePrefix:f5,add:d5,remove:h5,DexieYProvider:m5}=xo;class DE extends xo{constructor(){super("bpc");Jr(this,"plans");Jr(this,"videos");Jr(this,"scriptOverrides");Jr(this,"settings");Jr(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const qe=new DE;function Ar(){return new Date().toISOString()}function Bg(e,n=""){const t=Ar();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const Ug="course-intro",Hg=e=>`module:${e}`,Pi=e=>`handout:${e}`,ku="brand-logo",Hd=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function Lg(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function ra(e){return qe.videos.get(e)}async function l0(e,n){await qe.videos.put({unitId:e,url:n})}async function pf(e,n){await qe.videos.put({unitId:e,blob:n})}async function Vv(e){await qe.videos.delete(e)}async function Yg(e){var n;return(n=await qe.scriptOverrides.get(e))==null?void 0:n.markdown}async function AE(e,n){await qe.scriptOverrides.put({unitId:e,markdown:n})}async function $v(e){await qe.scriptOverrides.delete(e)}async function So(e){var n;return(n=await qe.settings.get(e))==null?void 0:n.value}async function Ld(e,n){await qe.settings.put({key:e,value:n})}async function jE(e){await qe.settings.delete(e)}async function Ma(){return(await qe.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function Ku(e){return qe.plans.get(e)}async function yf(e,n,t,a={}){const r=kg(),l={...Bg(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Ar()}:{}};return await qe.plans.put(l),l}function qg(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),l=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${l+1}`}async function RE(e,n){const t=kg(),a={...e,id:t,createdAt:Ar(),updatedAt:Ar(),name:n.name,version:qg(e.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:e.versionFamilyId??e.id,savedAt:Ar(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await qe.plans.put(a),a}async function i0(e,n){const t=await qe.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Ar()};return await qe.plans.put(a),a}async function ME(e){await qe.plans.delete(e)}const Qv="savedat-migration-v1",Zv="savedat-strict-v2",BE="2026-12-23T10:06:29Z";async function UE(){if(await So(Qv)===void 0){const a=await Ma();for(const r of a)r.savedAt===void 0&&await qe.plans.update(r.id,{savedAt:r.updatedAt});await Ld(Qv,"done")}if(await So(Zv)===void 0){const a=Date.parse(BE),r=await Ma();for(const l of r)l.savedAt!==void 0&&l.savedAt===l.updatedAt&&Date.parse(l.updatedAt)<a&&await qe.plans.update(l.id,{savedAt:void 0});await Ld(Zv,"done")}const t=await Ma();for(const a of t)a.savedAt===void 0&&await qe.plans.delete(a.id)}function HE(){const e={};for(const n of ws){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function kg(){return crypto.randomUUID()}const LE="zh";function b(e,n){return e[n]}function Kg(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))Kg(n);return Object.freeze(e)}const x=Kg({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},planned:{zh:"施工中",en:"In the works"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"opportunity-analysis":{zh:"機會組合",en:"Combo"},"revenue-stream":{zh:"收入流",en:"Revenue"},bundling:{zh:"綑綁",en:"Bundle"},"component-price":{zh:"單價",en:"Price"},"gross-margin":{zh:"毛利",en:"Margin"},"price-change":{zh:"調價",en:"Chg"},"pricing-model":{zh:"收費模式",en:"Pricing"},"net-realization":{zh:"淨實現",en:"Realize"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Ci(){return qe.users.toArray()}async function _i(e){return qe.users.get(e)}async function Xv(e,n,t,a){await qe.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}})}async function YE(){(await qe.users.toArray()).some(n=>n.role==="admin")||await qe.users.put({username:"Admin",password:"123456",role:"admin"})}async function qE(e,n){await qe.users.update(e,{lang:n})}async function Pg(e,n){const t=await _i(e);return t!==void 0&&t.password===n}async function kE(e,n){await qe.users.update(e,{password:n})}async function KE(e,n){await qe.users.update(e,{company:n})}function PE({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=$.useState(""),[l,u]=$.useState(""),[f,m]=$.useState(!1),[g,S]=$.useState(!1);$.useEffect(()=>{let p=!1;return(async()=>(await YE(),p||await Ci()))(),()=>{p=!0}},[]);const w=()=>{(async()=>await Pg(a.trim(),l)?n(a.trim()):m(!0))()};return c.jsxs("div",{className:"shell","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[c.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:c.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&c.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),c.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:b(x.brand,e)}),c.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:b(x.home.designedBy,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.startup.name,e),c.jsx("input",{"data-su-user":!0,value:a,onChange:p=>{r(p.currentTarget.value),m(!1)},autoComplete:"username",style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.startup.password,e),c.jsx("input",{"data-su-password":!0,type:"password",value:l,onChange:p=>{u(p.currentTarget.value),m(!1)},autoComplete:"current-password",onKeyDown:p=>{p.key==="Enter"&&w()},style:{marginTop:2}})]}),f&&c.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:b(x.startup.wrong,e)}),c.jsx("button",{type:"button","data-su-enter":!0,onClick:w,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:b(x.startup.signIn,e)}),c.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>S(p=>!p),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:b(x.startup.forgot,e)}),g&&c.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:b(x.startup.forgotHint,e)})]})}),c.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:c.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:b(x.home.copyright,e)})})]})}const Ig="bpc.lang";function IE(e=Gg()){const n=(e==null?void 0:e.getItem(Ig))??"";return n==="zh"||n==="en"?n:LE}function Fv(e,n=Gg()){try{n==null||n.setItem(Ig,e)}catch{}}function Gg(){return typeof localStorage>"u"?void 0:localStorage}const Es=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"opportunity-analysis",title:{zh:"市場機會與產品組合",en:"Market Opportunity and Bundling"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"revenue-stream",title:{zh:"收入流：誰付錢、付什麼",en:"Revenue Stream: Who Pays, and For What"},lessons:["s1.01-who-pays"],fields:["product.stream.1.name"]},{id:"bundling",title:{zh:"價值綑綁",en:"Bundling"},lessons:["s1.02-bundling"],fields:[]},{id:"component-price",title:{zh:"元件單價",en:"Price per Component"},lessons:["s1.02-bundling"],fields:["product.stream.1.element.mainProduct.price"]},{id:"gross-margin",title:{zh:"毛利率",en:"Gross Profit Margin"},lessons:["s1.03-margin-is-a-choice"],fields:["product.stream.1.element.mainProduct.grossMargin.1"]},{id:"price-change",title:{zh:"價格變動",en:"Price Change"},lessons:["s1.04-price-level-vs-trajectory"],fields:["product.stream.1.element.mainProduct.priceChange.2"]},{id:"pricing-model",title:{zh:"收費模式",en:"Pricing Model"},lessons:["s1.06-renewal-math","s1.07-renewal-leverage","s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"net-realization",title:{zh:"淨實現",en:"Net Realization"},lessons:["s1.05-net-realization","s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"],crossListedWith:"net-realization"}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],gi=x.handouts.titles,os=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:gi[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:gi[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:gi[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:gi[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:gi[4]}],GE=`---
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
`,VE=`---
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
`,$E=`---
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
`,QE=`---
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
`,ZE=`---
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
`,XE=`---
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
`,FE=`---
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
`,JE=`---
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
`,WE=`---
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
`,eT=`---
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
`,nT=`---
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
`,tT=`---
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
`,aT=`---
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
`,rT=`---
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
`,lT=`---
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
`,iT=`---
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
`,sT=`---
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
`,uT=`---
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
`,oT=`---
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
`,cT=`---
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
`,fT=`---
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
`,dT=`---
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
`,hT=`---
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
`,mT=`---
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
`,vT=`---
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
`,pT=`---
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
`,yT=`---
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
`,gT=`---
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
`;function bT(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function Pu(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Yd=/^([^:]+):\s*(.*)$/;function Vg(e,n,t){return e[n].text.startsWith("- ")?ST(e,n,t):xT(e,n,t)}function xT(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const l=Yd.exec(e[r].text);if(!l)break;const u=l[1].trim();if(l[2]!==""){a[u]=Pu(l[2]),r+=1;continue}const f=e[r+1];if(f&&f.indent>t){const[m,g]=Vg(e,r+1,f.indent);a[u]=m,r=g}else a[u]="",r+=1}return[a,r]}function ST(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const l=e[r].text.slice(2).trim(),u=Yd.exec(l);if(!u){a.push(Pu(l)),r+=1;continue}const f={[u[1].trim()]:Pu(u[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const g=Yd.exec(e[r].text);if(!g)break;f[g[1].trim()]=Pu(g[2]),r+=1}a.push(f)}return[a,r]}function wT(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=Vg(bT(n[1]),0,0),a=f=>typeof f=="string"?f:"",r=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},l=f=>{const m=a(f),g=Number(m);return m!==""&&Number.isFinite(g)?g:0},u=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:l(t.session),order:l(t.order),title:r(t.title),drivers:u(t.drivers),runtimeMinutes:l(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const ET=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":GE,"../../content/s1-product/s1.02-bundling.mdx":VE,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":$E,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":QE,"../../content/s1-product/s1.05-net-realization.mdx":ZE,"../../content/s1-product/s1.06-renewal-math.mdx":XE,"../../content/s1-product/s1.07-renewal-leverage.mdx":FE,"../../content/s1-product/s1.08-rd-investment.mdx":JE,"../../content/s1-product/s1.09-team-and-span.mdx":WE,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":eT,"../../content/s1-product/s1.11-opportunity-analysis.mdx":nT,"../../content/s1-product/s1.12-pricing-model.mdx":tT,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":aT,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":rT,"../../content/s2-gtm/s2.03-sales-ramp.mdx":lT,"../../content/s2-gtm/s2.04-channel-discount.mdx":iT,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":sT,"../../content/s2-gtm/s2.06-marketing-floor.mdx":uT,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":oT,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":cT,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":fT,"../../content/s3-mgmt/s3.02-span-of-control.mdx":dT,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":hT,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":mT,"../../content/s3-mgmt/s3.05-depreciation.mdx":vT,"../../content/s3-mgmt/s3.06-discount-rate.mdx":pT,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":yT,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":gT}),s0=Object.values(ET).map(wT).sort((e,n)=>e.session-n.session||e.order-n.order);function qd(e){return s0.filter(n=>n.session===e)}const TT=new Map(s0.map(e=>[e.id,e.session]));function zT(e,n){const t=e[n];return t==="read"||t==="done"}const wo={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},CT={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function Ii(e,n){const t=CT[e];return t?b(t,n):e}const _T=(()=>{const e=new Map;for(const n of Es)for(const t of n.items)for(const a of t.fields){const r=e.get(a)??[];for(const l of t.lessons)r.includes(l)||r.push(l);e.set(a,r)}return e})();function OT(e){return _T.get(e)??[]}function kd(e){const n=TT.get(e);if(n!==1&&n!==2&&n!==3)return;const a=qd(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function NT(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const l=e.lessons.every(m=>zT(n.progress,m));return{status:l&&a===t?"done":a>0||l?"partial":"todo",filled:a,total:t,planned:r}}function Kd(e){const n=e.filter(t=>!t.progress.planned).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function Jv(e){return!e.progress.planned&&e.item.crossListedWith===void 0}function u0(e,n){const t=e.map(m=>{const g=m.items.map(w=>({item:w,progress:NT(w,n),target:w.lessons.length>0?kd(w.lessons[0]):void 0})),S=g.filter(Jv);return{section:m,rows:g,done:S.filter(w=>w.progress.status==="done").length,total:S.length}}),a=t.flatMap(m=>m.rows).filter(Jv),r=a.filter(m=>m.progress.status==="done").length,l=a.length,u=l===0?0:Math.round(r/l*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:l,overallPct:u,next:f}}const DT={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},Gi={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},gf={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},AT=x.menu.abbr;function jT(e,n){const t=AT[e.id];return b(t??e.title,n)}const RT={flex:"0 0 auto",alignSelf:"stretch",display:"inline-flex",alignItems:"center",padding:"0 10px",borderRadius:8,color:"#ffffff",fontSize:12,whiteSpace:"nowrap"},MT={template:"#4f46e5",course:"#0f766e",stream:"#b45309"},BT={product:1,gtm:2,operation:3};function UT({activeSectionId:e,currentSession:n,progress:t,values:a,streams:r,lang:l,onJump:u,onSelectSection:f}){const[m,g]=$.useState(e);$.useEffect(()=>{g(e)},[e]);const S=u0(Es,{progress:t,values:a}),w=S.sections.find(D=>D.section.id===m)??S.sections[0],p=D=>{f!==void 0?f(D):g(D)},z=D=>c.jsx("span",{"data-status-dot":!0,"aria-label":Ii(D,l),style:{background:wo[D]??wo.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}}),A=(D,Q)=>c.jsx("div",{"data-layer":D,children:c.jsxs("div",{"data-layer-row":!0,style:DT,children:[c.jsx("span",{style:{...RT,background:MT[D]},children:b(x.menu.layers[D],l)}),Q]})});return c.jsxs("nav",{className:"menu-layers","data-menu-layers":!0,"aria-label":b(x.menu.navAria,l),children:[A("template",S.sections.map(D=>{const Q=Kd(D.rows),_=BT[D.section.id]===n;return c.jsxs("button",{type:"button","aria-current":_?"true":void 0,onClick:()=>p(D.section.id),style:Gi,children:[z(Q),c.jsx("span",{style:gf,children:b(D.section.title,l)})]},D.section.id)})),A("course",w.rows.map(D=>{const Q=D.item.lessons.length>0?kd(D.item.lessons[0]):void 0,_=D.progress.planned||Q===void 0;return c.jsxs("button",{type:"button",disabled:_,"aria-label":`${b(D.item.title,l)}：${Ii(D.progress.status,l)}`,onClick:()=>{Q!==void 0&&u(Q)},style:{...Gi,opacity:_?.55:1},children:[z(D.progress.status),c.jsxs("span",{style:gf,children:[jT(D.item,l),D.progress.planned&&c.jsxs("span",{className:"menu-planned",children:[" ",b(x.menu.planned,l)]})]})]},D.item.id)})),A("stream",r.map(D=>c.jsxs("button",{type:"button",disabled:D.locked===!0,"aria-label":`${b(x.bundling.streamTab,l).replace("{n}",String(D.index))}：${Ii(D.complete?"done":"todo",l)}`,onClick:()=>{const Q=kd("s1.11-opportunity-analysis");Q!==void 0&&u(Q)},style:{...Gi,opacity:D.locked?.55:1},children:[z(D.complete?"done":"todo"),c.jsx("span",{style:gf,children:b(x.bundling.streamTab,l).replace("{n}",String(D.index))})]},D.index)))]})}const HT=["kpi","projection","investment","customers","funding"],nl={...Gi,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},bi={...Gi,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},yu={display:"flex",flexDirection:"column",gap:6,marginTop:6},LT={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function YT({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:l,planInfo:u,plansList:f,onSwitchPlan:m,onDeletePlan:g,onNewPlan:S,onLogout:w,mediaHasVideo:p,mediaHasHandout:z,onPlayVideo:A,onOpenHandout:D,onOpenAdmin:Q,isAdmin:_=!1,logoUrl:C,onOpenReport:N,companyName:M,userName:X,disclaimer:J}){const Z=u0(Es,{progress:e,values:n}),te=b(x.brand,a),[we,oe]=$.useState({}),[Me,Ue]=$.useState(!1),[He,en]=$.useState(""),[Gn,ne]=$.useState(""),[pe,k]=$.useState(""),[F,xe]=$.useState("0.0"),[ze,ln]=$.useState(null),[hn,on]=$.useState(""),[an,Ge]=$.useState(!1),ee=W=>we[W]===!0,Ee=W=>{oe(mn=>({...mn,[W]:!(mn[W]??!1)}))};return c.jsxs("div",{className:"shell menu-shell",children:[c.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[C!==void 0&&c.jsx("img",{"data-brand-logo":!0,src:C,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),c.jsx("span",{className:"header-spacer"}),X!==void 0&&X!==""&&c.jsxs("span",{"data-welcome-back":!0,style:{fontSize:12,color:"#6b7280"},children:[b(x.home.welcomeBack,a),X]}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[b(x.language,a),c.jsxs("select",{id:"menu-lang",value:a,onChange:W=>r==null?void 0:r(W.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]}),c.jsx("button",{type:"button","data-logout":!0,onClick:w,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:b(x.home.logout,a)})]}),c.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":te,children:[Z.sections.map(W=>{const mn=`course:${W.section.id}`,cn=ee(mn);return c.jsxs("div",{"data-nav-id":mn,"data-nav-expanded":cn?"true":"false",children:[c.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Ee(mn),style:nl,children:[c.jsx("span",{style:{fontWeight:700},children:b(W.section.title,a)}),c.jsx("span",{"data-section-status":!0,style:{...LT,background:wo[Kd(W.rows)]??"#cbd5e1",color:"#ffffff"},children:Ii(Kd(W.rows),a)}),c.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",W.done," / ",W.total,"）"]})]}),cn&&c.jsx("div",{"data-nav-children":!0,style:yu,children:W.rows.map(et=>c.jsx(qT,{row:et,lang:a,onOpenItem:t},et.item.id))})]},mn)}),c.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>l==null?void 0:l("simulation"),style:nl,children:b(x.tools.simulation,a)}),c.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ee("reporting")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Ee("reporting"),style:nl,children:c.jsx("span",{style:{fontWeight:700},children:b(x.tools.reporting,a)})}),ee("reporting")&&c.jsx("div",{"data-nav-children":!0,style:yu,children:HT.map(W=>c.jsx("button",{type:"button","data-nav-id":`report:${W}`,onClick:()=>N==null?void 0:N(W),style:bi,children:b(x.reports[W],a)},W))})]}),c.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ee("videos")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Ee("videos"),style:nl,children:c.jsx("span",{style:{fontWeight:700},children:b(x.downloads.videoHeading,a)})}),ee("videos")&&c.jsxs("div",{"data-nav-children":!0,style:yu,children:[c.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":p!=null&&p.intro?void 0:"true",disabled:!(p!=null&&p.intro),onClick:()=>A==null?void 0:A("course-intro"),style:{...bi,opacity:p!=null&&p.intro?1:.55},children:b(x.teaching.videoTemplate,a)}),os.map((W,mn)=>{var et;const cn=((et=p==null?void 0:p.modules)==null?void 0:et[W.id])??!1;return c.jsx("button",{type:"button","data-nav-id":`video:module:${W.id}`,"data-video-module-slot":W.id,"data-nav-dim":cn?void 0:"true",disabled:!cn,onClick:()=>A==null?void 0:A(`module:${W.id}`),style:{...bi,opacity:cn?1:.55},children:b(x.downloads.videoSlot,a).replace("{n}",String(mn+1))},W.id)})]})]}),c.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ee("scripts")?"true":"false",children:[c.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Ee("scripts"),style:nl,children:c.jsx("span",{style:{fontWeight:700},children:b(x.downloads.scriptHeading,a)})}),ee("scripts")&&c.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:yu,children:os.map((W,mn)=>z!=null&&z[W.id]?c.jsxs("button",{type:"button","data-handout-override":W.id,onClick:()=>D==null?void 0:D(W.id),style:{...bi},children:[mn+1,". ",b(W.title,a)]},W.id):c.jsxs("a",{"data-handout-id":W.id,href:`./handouts/${W.file}`,download:!0,style:{...bi,textDecoration:"none"},children:[mn+1,". ",b(W.title,a)]},W.id))})]}),_&&c.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>Q==null?void 0:Q(),style:nl,children:b(x.admin.entry,a)})]}),c.jsxs("main",{className:"shell-main menu-main",children:[c.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:c.jsx("h1",{style:{margin:0},children:te})}),c.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:b(x.home.designedBy,a)}),M!==void 0&&M!==""&&c.jsx("p",{"data-company-name":!0,style:{margin:"2px 0 0",fontSize:13,fontWeight:600},children:M}),u!==void 0&&c.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[c.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:u.name!==""?u.name:b(x.reporting.notFilled,a)}),c.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[b(x.version.label,a)," ",u.version??"—"]}),c.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[b(x.home.totalProgress,a)," ",Z.overallPct,"%"]})]}),f!==void 0&&c.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":b(x.version.plansHeading,a),children:[c.jsx("h2",{style:{fontSize:16},children:b(x.version.plansHeading,a)}),c.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[c.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[c.jsx("span",{children:b(x.version.nameCol,a)}),c.jsx("span",{children:b(x.version.usage,a)}),c.jsx("span",{children:b(x.version.completedBy,a)}),c.jsx("span",{children:b(x.version.label,a)}),c.jsx("span",{children:b(x.version.lastUsed,a)}),c.jsx("span",{})]}),f.map(W=>c.jsxs("div",{"data-plan-row":!0,"data-plan-current":W.id===(u==null?void 0:u.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 110px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:W.id===(u==null?void 0:u.id)?"#f8fafc":"#ffffff",fontSize:12},children:[c.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal"},children:[W.name!==""?W.name:b(x.reporting.notFilled,a),W.id===(u==null?void 0:u.id)&&c.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:b(x.version.current,a)})]}),c.jsx("span",{"data-plan-usage":!0,children:W.versionNote!==void 0&&W.versionNote!==""?W.versionNote:b(x.reporting.notFilled,a)}),c.jsx("span",{"data-plan-completedby":!0,children:W.preparedByName!==void 0&&W.preparedByName!==""?W.preparedByName:b(x.reporting.notFilled,a)}),c.jsx("span",{"data-plan-cell-version":!0,children:W.version??"—"}),c.jsx("span",{"data-plan-lastused":!0,children:W.updatedAt!==void 0?W.updatedAt.slice(0,10):"—"}),c.jsxs("span",{style:{display:"flex",gap:4},children:[c.jsx("button",{type:"button","data-plan-open":W.id,onClick:()=>m==null?void 0:m(W.id),style:{fontSize:12,padding:"2px 8px",flex:1},children:b(x.version.open,a)}),c.jsx("button",{type:"button","data-plan-delete":W.id,onClick:()=>{ln(W),on(""),Ge(!1)},style:{fontSize:12,padding:"2px 8px",flex:1,color:"#dc2626"},children:b(x.version.delete,a)})]})]},W.id))]}),ze!==null&&c.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":b(x.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[b(x.version.deleteHeading,a),ze.name!==""?ze.name:b(x.reporting.notFilled,a)]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.startup.password,a),c.jsx("input",{type:"password","data-delete-password":!0,value:hn,onChange:W=>on(W.currentTarget.value),style:{marginTop:2}})]}),an&&c.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:b(x.version.deleteWrong,a)}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-delete-confirm":!0,disabled:hn==="",onClick:()=>{(async()=>await(g==null?void 0:g(ze.id,hn))?(ln(null),on(""),Ge(!1)):Ge(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:b(x.version.delete,a)}),c.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{ln(null),on(""),Ge(!1)},style:{fontSize:12,padding:"4px 10px"},children:b(x.version.cancel,a)})]})]}),c.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{Ue(!0),en(""),ne(""),k(""),xe("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:b(x.version.newPlan,a)}),Me&&c.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":b(x.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.planName,a),c.jsx("input",{"data-newplan-name":!0,value:He,onChange:W=>en(W.currentTarget.value),placeholder:b(x.version.planName,a),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.usage,a),c.jsx("input",{"data-newplan-usage":!0,value:Gn,onChange:W=>ne(W.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.completedBy,a),c.jsx("input",{"data-newplan-completedby":!0,value:pe,onChange:W=>k(W.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.label,a),c.jsx("input",{"data-newplan-version":!0,value:F,onChange:W=>xe(W.currentTarget.value),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:He.trim()==="",onClick:()=>{S==null||S({name:He.trim(),usage:Gn.trim(),completedBy:pe.trim(),version:F.trim()!==""?F.trim():"0.0"}),Ue(!1),en(""),ne(""),k(""),xe("0.0")},style:{fontSize:12,padding:"4px 10px"},children:b(x.version.create,a)}),c.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{Ue(!1),en(""),ne(""),k(""),xe("0.0")},style:{fontSize:12,padding:"4px 10px"},children:b(x.version.cancel,a)})]})]})]}),c.jsxs("p",{style:{marginTop:16},children:[b(x.home.totalProgress,a)," ",c.jsxs("strong",{children:[Z.overallPct,"%"]}),b(x.home.doneOf,a).replace("{done}",String(Z.overallDone)).replace("{total}",String(Z.overallTotal))]}),c.jsx("div",{role:"progressbar","aria-label":b(x.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Z.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:c.jsx("div",{style:{width:`${Z.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),c.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[c.jsx("h2",{style:{fontSize:16},children:b(x.disclaimer.heading,a)}),c.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:J??Hd})]})]}),c.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[c.jsx("span",{children:b(x.home.footer,a)}),c.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:b(x.home.copyright,a)})]})]})}function qT({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:l}=e,u=r.planned||l===void 0,f=r.planned?b(x.menu.planned,n):r.total>0?b(x.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return c.jsxs("button",{type:"button","data-item-row":!0,disabled:u,"aria-label":`${b(a.title,n)}：${Ii(r.status,n)}`,onClick:()=>{l!==void 0&&t(l)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:u?.55:1},children:[c.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:wo[r.status]??"#cbd5e1",flex:"none"}}),c.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:b(a.title,n)}),f!==""&&c.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:f})]})}function kT(){const e=new Set,n=[];for(const t of Es)for(const a of t.items)for(const r of a.lessons)e.has(r)||(e.add(r),n.push({unitId:r,title:a.title}));return n}const Wv=kT(),ep=os.map(e=>e.id);function KT({lang:e,onBack:n,onChanged:t,onLogout:a}){const[r,l]=$.useState(!1),[u,f]=$.useState(!1),[m,g]=$.useState({}),[S,w]=$.useState(null),[p,z]=$.useState({}),[A,D]=$.useState([]),[Q,_]=$.useState(""),[C,N]=$.useState(""),[M,X]=$.useState(""),[J,Z]=$.useState("user");$.useEffect(()=>{let ee=!1;return(async()=>{f(await ra(ku)!==void 0),l(!0);const Ee={};for(const cn of Wv){const et=await Yg(cn.unitId);et!==void 0&&(Ee[cn.unitId]=et)}ee||g(Ee);const W={};for(const cn of ep)W[cn]=await ra(Pi(cn))!==void 0;ee||z(W);const mn=await So("disclaimer");ee||w(mn??Hd),ee||D(await Ci())})(),()=>{ee=!0}},[]);const te=()=>{t==null||t()},we=(ee,Ee)=>{Ee!==""&&(async()=>(await l0(ee,Ee),te()))()},oe=(ee,Ee)=>{(async()=>(await pf(ee,Ee),te()))()},Me=(ee,Ee)=>{(async()=>(Ee===""?await $v(ee):await AE(ee,Ee),g(W=>({...W,[ee]:Ee})),te()))()},Ue=ee=>{(async()=>(await $v(ee),g(Ee=>{const W={...Ee};return delete W[ee],W}),te()))()},He=()=>{S===null||S===""||(async()=>(await Ld("disclaimer",S),te()))()},en=()=>{(async()=>(await jE("disclaimer"),w(Hd),te()))()},Gn=(ee,Ee)=>{(async()=>(await pf(Pi(ee),Ee),z(W=>({...W,[ee]:!0})),te()))()},ne=ee=>{(async()=>(await Vv(Pi(ee)),z(Ee=>({...Ee,[ee]:!1})),te()))()},pe=(ee,Ee)=>{(async()=>(await kE(ee,Ee),te()))()},k=()=>{Q===""||C===""||(async()=>(await Xv(Q,C,M===""?void 0:M,J==="admin"?"admin":void 0),D(await Ci()),_(""),N(""),X(""),Z("user")))()},[F,xe]=$.useState(""),[ze,ln]=$.useState(""),hn=()=>{F===""||ze===""||(async()=>(await Xv(F.trim(),ze,void 0,"admin"),D(await Ci()),xe(""),ln("")))()},on=ee=>{(async()=>(await pf(ku,ee),f(!0),te()))()},an=()=>{(async()=>(await Vv(ku),f(!1),te()))()},Ge=(ee,Ee)=>{(async()=>(await KE(ee,Ee),D(await Ci())))()};return c.jsx("div",{className:"shell",children:c.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[c.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[c.jsx("h1",{style:{margin:0},children:b(x.admin.title,e)}),c.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.backToMenu,e)}),c.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.logout,e)})]}),r&&c.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{"data-admin-logo-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.logoHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:b(x.admin.logoHint,e)}),c.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[c.jsxs("label",{style:{fontSize:12},children:[b(x.admin.logoUpload,e),c.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:ee=>{var W;const Ee=(W=ee.currentTarget.files)==null?void 0:W[0];Ee!==void 0&&on(Ee),ee.currentTarget.value=""},style:{marginLeft:6}})]}),u&&c.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:an,style:{fontSize:12,padding:"4px 10px"},children:b(x.admin.logoClear,e)})]})]}),c.jsxs("section",{"data-admin-disclaimer-section":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.disclaimerHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:b(x.admin.disclaimerHint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[c.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:S??"",onChange:ee=>w(ee.currentTarget.value),style:{fontSize:12}}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:S===null||S==="",onClick:He,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:b(x.admin.saveDisclaimer,e)}),c.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:en,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:b(x.admin.resetDisclaimer,e)})]})]})]}),c.jsxs("section",{"data-admin-intro-row":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.courseIntro,e)}),c.jsx(PT,{lang:e,onSaved:te})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.moduleVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:ep.map((ee,Ee)=>c.jsx(IT,{handoutId:ee,index:Ee+1,lang:e,hasPdf:p[ee]??!1,onPdf:W=>Gn(ee,W),onClearPdf:()=>ne(ee),onSaved:te},ee))})]}),c.jsxs("section",{children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.lessonVideos,e)}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Wv.map(ee=>c.jsx(VT,{lesson:ee,lang:e,override:m[ee.unitId]??"",onUrl:Ee=>we(ee.unitId,Ee),onUpload:Ee=>oe(ee.unitId,Ee),onSaveOverride:Ee=>Me(ee.unitId,Ee),onClearOverride:()=>Ue(ee.unitId)},ee.unitId))})]}),c.jsxs("section",{"data-admin-users":!0,children:[c.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:b(x.admin.usersHeading,e)}),c.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:b(x.admin.usersHint,e)}),c.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[c.jsx("input",{"data-admin-user-new-name":!0,value:Q,placeholder:b(x.admin.userNewName,e),onChange:ee=>_(ee.currentTarget.value),style:{flex:"1 1 120px",minWidth:120}}),c.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:C,placeholder:b(x.admin.userNewPassword,e),onChange:ee=>N(ee.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("input",{"data-admin-user-new-company":!0,value:M,placeholder:b(x.admin.userNewCompany,e),onChange:ee=>X(ee.currentTarget.value),style:{flex:"1 1 160px",minWidth:160}}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[c.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:J==="admin",onChange:ee=>Z(ee.currentTarget.checked?"admin":"user")}),b(x.admin.roleAdmin,e)]}),c.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:Q===""||C==="",onClick:k,style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.userNewCreate,e)})]}),c.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[c.jsx("span",{style:{fontWeight:700},children:b(x.admin.backupHeading,e)}),c.jsx("input",{"data-admin-backup-name":!0,value:F,placeholder:b(x.admin.backupId,e),onChange:ee=>xe(ee.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),c.jsx("input",{"data-admin-backup-password":!0,type:"password",value:ze,placeholder:b(x.admin.backupPassword,e),onChange:ee=>ln(ee.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:F===""||ze==="",onClick:hn,style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.backupCreate,e)})]}),c.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:A.map(ee=>c.jsx(GT,{username:ee.username,company:ee.company??"",role:ee.role,lang:e,onReset:pe,onCompany:Ge},ee.username))})]})]})]})})}function PT({lang:e,onSaved:n}){const[t,a]=$.useState("");return c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[b(x.admin.videoUrl,e),c.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),c.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await l0(Ug,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:b(x.admin.saveUrl,e)})]})}function IT({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:l,onSaved:u}){const[f,m]=$.useState("");return c.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsxs("span",{style:{flex:"none"},children:[n,". ",b(x.downloads.videoSlot,t).replace("{n}",String(n))]}),c.jsx("input",{"data-admin-module-url":e,value:f,placeholder:b(x.admin.videoUrl,t),onChange:g=>m(g.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),c.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{f!==""&&(async()=>(await l0(Hg(e),f),m(""),u()))()},style:{fontSize:12,padding:"4px 10px"},children:b(x.admin.saveUrl,t)}),c.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[b(x.admin.uploadPdf,t),c.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:g=>{var w;const S=(w=g.currentTarget.files)==null?void 0:w[0];S!==void 0&&r(S)}})]}),a&&c.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:l,style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.clear,t)})]})}function GT({username:e,company:n,role:t,lang:a,onReset:r,onCompany:l}){const[u,f]=$.useState(""),[m,g]=$.useState(n);return c.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[c.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&c.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:b(x.admin.roleAdmin,a)}),c.jsx("input",{"data-admin-user-company":e,value:m,placeholder:b(x.admin.userNewCompany,a),onChange:S=>g(S.currentTarget.value),onBlur:()=>l(e,m),style:{flex:"1 1 160px",minWidth:160}}),c.jsx("input",{type:"password","data-admin-user-password":e,value:u,placeholder:b(x.admin.newPassword,a),onChange:S=>f(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-user-reset":e,disabled:u==="",onClick:()=>{r(e,u),f("")},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.resetPassword,a)})]})}function VT({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:l,onClearOverride:u}){const[f,m]=$.useState(""),[g,S]=$.useState(null),w=g??t,p=g!==null&&g!==t;return c.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[c.jsx("strong",{style:{fontSize:12},children:b(e.title,n)}),c.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[c.jsx("span",{style:{flex:"none"},children:b(x.admin.videoUrl,n)}),c.jsx("input",{"data-admin-lesson-url":e.unitId,value:f,onChange:z=>m(z.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),c.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{f!==""&&(a(f),m(""))},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.saveUrl,n)}),c.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[b(x.admin.upload,n),c.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:z=>{var D;const A=(D=z.currentTarget.files)==null?void 0:D[0];A!==void 0&&r(A)}})]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[b(x.admin.scriptOverride,n),c.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:b(x.admin.overrideHint,n)}),c.jsx("textarea",{"data-admin-override":e.unitId,value:w,rows:3,onChange:z=>S(z.currentTarget.value),style:{fontSize:12}})]}),c.jsxs("div",{style:{display:"flex",gap:6},children:[c.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!p,onClick:()=>{l(w),S(null)},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.saveOverride,n)}),t!==""&&c.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{u(),S(null)},style:{fontSize:12,padding:"4px 8px"},children:b(x.admin.clear,n)})]})]})}const $T="modulepreload",QT=function(e,n){return new URL(e,n).href},np={},ZT=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const u=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=Promise.allSettled(t.map(g=>{if(g=QT(g,a),g in np)return;np[g]=!0;const S=g.endsWith(".css"),w=S?'[rel="stylesheet"]':"";if(!!a)for(let A=u.length-1;A>=0;A--){const D=u[A];if(D.href===g&&(!S||D.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${g}"]${w}`))return;const z=document.createElement("link");if(z.rel=S?"stylesheet":$T,S||(z.as="script"),z.crossOrigin="",z.href=g,m&&z.setAttribute("nonce",m),document.head.appendChild(z),S)return new Promise((A,D)=>{z.addEventListener("load",A),z.addEventListener("error",()=>D(new Error(`Unable to preload CSS for ${g}`)))})}))}function l(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return r.then(u=>{for(const f of u||[])f.status==="rejected"&&l(f.reason);return n().catch(l)})},XT=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),FT=async e=>(await ZT(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function JT(e=XT,n=FT){let t=null,a=!1,r=!1,l=0,u=0;const f=new Map,m=z=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${z}); falling back to main-thread computation. The UI may stall on large projections.`))},g=z=>{a=!0,m(z)},S=()=>{if(a)return null;if(t!==null)return t;try{const z=e();return z.onmessage=A=>{const D=A.data;if(typeof(D==null?void 0:D.id)!="number")return;const Q=f.get(D.id);Q&&(f.delete(D.id),D.ok&&D.result!==void 0?Q.resolve(D.result):Q.reject(new Error(D.error??"engine.worker: unknown failure")))},z.onerror=A=>{g(typeof A=="object"&&A!==null&&"message"in A?String(A.message):"onerror");const D=[...f.values()];f.clear(),t=null;for(const Q of D)Q.reject(new Error("engine.worker: worker terminated during computation"))},t=z,z}catch(z){return g(z instanceof Error?z.message:String(z)),null}};return{computeProjection:z=>{const A=++l,Q=(async()=>{const _=S();return _!==null?new Promise((C,N)=>{f.set(A,{resolve:C,reject:N}),_.postMessage({id:A,inputs:z})}):n(z)})();return Object.defineProperty(Q,"requestId",{value:A,enumerable:!1}),Q},terminateWorker(){const z=t;t=null;const A=[...f.values()];f.clear();for(const D of A)D.reject(new Error("engine.worker: client terminated"));try{z==null||z.terminate()}catch{}},get usingFallback(){return a},tryApply:z=>z<=u?!1:(u=z,!0)}}let bf=null;function WT(){return bf===null&&(bf=JT()),bf}const ez=250;function nz(e){const n=e.delayMs??ez;let t=null,a=0,r=0,l=!1;const u=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;r=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!l&&r===f&&e.publish(m,f)},m=>{!l&&r===f&&e.fail(m,f)})};return{schedule(){l=!1,t!==null&&clearTimeout(t),t=setTimeout(u,n)},flush(){t!==null&&u()},cancel(){l=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const tz={result:null,loading:!1,error:null};function az(e,n=WT()){let t=tz;const a=new Set;let r=null;const l=m=>{t=m;for(const g of a)g()},u=n,f=nz({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const g=u.computeProjection(m);try{const S=await g;return u.tryApply(g.requestId)?S:null}catch(S){throw l({...t,loading:!1,error:rz(S)}),S}},publish:m=>{l(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{l({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&l({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function rz(e){return e instanceof Error?e.message:String(e)}function o0(e){const n=$.useMemo(()=>az(),[]);$.useEffect(()=>()=>n.dispose(),[n]);const t=$.useMemo(()=>JSON.stringify(e),[e]);$.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=$.useCallback(l=>n.subscribe(l),[n]),r=$.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Qt({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:l,hint:u}){const f=[a?r:void 0,u!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return c.jsxs(c.Fragment,{children:[c.jsx("button",{type:t,className:["touch-target",l].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),u!==void 0&&c.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:u})]})}function lz({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:l,onSave:u,onSaveAs:f}){const[m,g]=$.useState(!1),[S,w]=$.useState(!1),[p,z]=$.useState(""),[A,D]=$.useState("minor"),[Q,_]=$.useState(""),[C,N]=$.useState(!1),[M,X]=$.useState(""),[J,Z]=$.useState(""),te=((l==null?void 0:l.preparedByName)??"")==="",we=()=>{z(n),D("minor"),_(""),X((l==null?void 0:l.preparedByName)??""),Z((l==null?void 0:l.preparedByTitle)??""),w(!0)},oe=()=>{if(te){X((l==null?void 0:l.preparedByName)??""),Z((l==null?void 0:l.preparedByTitle)??""),N(!0);return}u==null||u(),g(!0)},Me=a?"2px 8px":"4px 10px",Ue=a?6:8;return c.jsxs(c.Fragment,{children:[c.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Ue,flexWrap:"wrap",marginTop:a?0:12},children:[c.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:b(x.reporting.notFilled,e)}),c.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[b(x.version.label,e)," ",t??"—"]}),r!==void 0&&c.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[b(x.home.totalProgress,e)," ",r,"%"]}),c.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Ue,flexWrap:"nowrap",flex:"none"},children:[c.jsx("button",{type:"button","data-save-button":!0,onClick:oe,style:{fontSize:12,padding:Me},children:b(x.version.save,e)}),c.jsx("button",{type:"button","data-saveas-button":!0,onClick:we,style:{fontSize:12,padding:Me},children:b(x.version.saveAs,e)}),m&&c.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:b(x.version.saved,e)})]})]}),S&&c.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":b(x.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.planName,e),c.jsx("input",{"data-saveas-name":!0,value:p,onChange:He=>z(He.currentTarget.value),placeholder:b(x.version.planName,e),style:{marginTop:2}})]}),c.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[c.jsx("legend",{children:b(x.version.revisionKind,e)}),c.jsxs("label",{style:{marginRight:12},children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:A==="minor",onChange:()=>D("minor")})," ",b(x.version.minor,e)]}),c.jsxs("label",{children:[c.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:A==="major",onChange:()=>D("major")})," ",b(x.version.major,e)]})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.version.note,e),c.jsx("input",{"data-saveas-note":!0,value:Q,onChange:He=>_(He.currentTarget.value),placeholder:b(x.version.notePlaceholder,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.reporting.preparedBy,e),c.jsx("input",{"data-saveas-person-name":!0,value:M,onChange:He=>X(He.currentTarget.value),placeholder:b(x.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.planInfo.personTitle,e),c.jsx("input",{"data-saveas-person-title":!0,value:J,onChange:He=>Z(He.currentTarget.value),placeholder:b(x.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("p",{style:{fontSize:12,margin:0},children:[b(x.version.nextVersion,e),":"," ",c.jsx("strong",{"data-saveas-preview":!0,children:qg(t,A)})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{f==null||f({name:p,kind:A,note:Q,preparedByName:M,preparedByTitle:J}),w(!1)},style:{fontSize:12,padding:Me},children:b(x.version.confirm,e)}),c.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>w(!1),style:{fontSize:12,padding:Me},children:b(x.version.cancel,e)})]})]}),C&&c.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":b(x.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[c.jsx("strong",{style:{fontSize:13},children:b(x.saveinfo.heading,e)}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:b(x.saveinfo.hint,e)}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.reporting.preparedBy,e),c.jsx("input",{"data-saveinfo-person-name":!0,value:M,onChange:He=>X(He.currentTarget.value),placeholder:b(x.reporting.preparedBy,e),style:{marginTop:2}})]}),c.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[b(x.planInfo.personTitle,e),c.jsx("input",{"data-saveinfo-person-title":!0,value:J,onChange:He=>Z(He.currentTarget.value),placeholder:b(x.planInfo.personTitle,e),style:{marginTop:2}})]}),c.jsxs("div",{style:{display:"flex",gap:8},children:[c.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{u==null||u({preparedByName:M,preparedByTitle:J}),N(!1),g(!0)},style:{fontSize:12,padding:Me},children:b(x.version.confirm,e)}),c.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>N(!1),style:{fontSize:12,padding:Me},children:b(x.version.cancel,e)})]})]})]})}const Eo=1,Pd=3,Id="s1.11-opportunity-analysis",Zo=["mainProduct","service","thirdParty"],c0=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],iz=[...new Set(c0.flatMap(e=>[...e.elementFields]))],sz=[...new Set(c0.flatMap(e=>[...e.streamFields??[]]))];function uz(e){return e.startsWith("product.stream.")}function gu(e){return e!==null&&typeof e=="object"?e:{}}function xf(e){return typeof e=="string"?e:void 0}function Sf(e){const n=gu(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(Pd,Math.max(Eo,n.streamCount)):Eo,a=gu(n.streamWhy),r={1:"",2:"",3:""};for(const f of["1","2","3"]){const m=xf(a[f]);m!==void 0&&(r[f]=m)}const l=gu(n.elements),u={};for(const f of Zo){const m=gu(l[f]);u[f]={used:m.used!==!1,name:xf(m.name),why:xf(m.why)}}return{streamCount:t,streamWhy:r,elements:u}}function $g(e,n){var a,r;const t=(r=(a=e==null?void 0:e.elements[n])==null?void 0:a.name)==null?void 0:r.trim();return t!==void 0&&t.length>0?t:void 0}function tp(e,n,t){const a=Zo.filter(r=>n.elements[r].used);if(a.length===0)return!1;for(const r of sz){const l=`product.stream.${String(e)}.${r}`;if(t[l]===void 0)return!1}for(const r of a)for(const l of iz){const u=`product.stream.${String(e)}.element.${r}.${l}`;if(t[u]===void 0)return!1}return!0}function Qg(e){const[n,t]=$.useState(()=>Sf(void 0)),[a,r]=$.useState(!0),l=$.useRef(Promise.resolve());$.useEffect(()=>{let f=!0;return r(!0),Ku(e).then(m=>{f&&(t(Sf(m==null?void 0:m.bundling)),r(!1))}).catch(()=>{f&&r(!1)}),()=>{f=!1}},[e]);const u=$.useCallback(f=>{const m=Sf(f);t(m),l.current=l.current.then(()=>i0(e,{bundling:m}))},[e]);return{bundling:n,loading:a,update:u}}const oz="@session";function f0({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return c.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const ap=e=>{let n;const t=new Set,a=(g,S)=>{const w=typeof g=="function"?g(n):g;if(!Object.is(w,n)){const p=n;n=S??(typeof w!="object"||w===null)?w:Object.assign({},n,w),t.forEach(z=>z(n,p))}},r=()=>n,f={setState:a,getState:r,getInitialState:()=>m,subscribe:g=>(t.add(g),()=>t.delete(g))},m=n=e(a,r,f);return f},cz=e=>e?ap(e):ap;function fz(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function dz(e){return fz(e.values,e.saved)}function hz(e){return cz()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(r,l){const u={...a().values,[r]:l};t({values:u})},reset(r){const{values:l,saved:u}=a();if(!(r in l))return;const f={...l};r in u?f[r]=u[r]:delete f[r],t({values:f})},async load(){try{const r=await qe.plans.get(e),l={...(r==null?void 0:r.values)??{}};t({values:l,saved:{...l},loading:!1,error:null})}catch(r){t({loading:!1,error:r instanceof Error?r.message:String(r)})}},async save(){const{planId:r,values:l}=a();try{const m={...await qe.plans.get(r)??Bg(r),values:{...l},updatedAt:Ar()};await qe.plans.put(m),t({saved:{...l},error:null})}catch(u){throw t({error:u instanceof Error?u.message:String(u)}),u}}}))}function mz(e){const n=$.useMemo(()=>hz(e),[e]);$.useEffect(()=>{n.getState().load()},[n]);const t=$.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:dz(t),loading:t.loading,error:t.error}}function vz({id:e,min:n,max:t,step:a,value:r,onChange:l,minLabel:u,maxLabel:f,disabled:m=!1}){return c.jsxs("div",{className:"slider-row",children:[c.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:g=>l(Number(g.currentTarget.value)),"aria-valuetext":String(r)}),c.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[u,c.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function pz(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return yz(a/100);default:return 1}}function yz(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Zg({label:e,children:n,tone:t="neutral"}){return c.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[c.jsx("summary",{className:"tooltip-trigger",children:e}),c.jsx("div",{className:"tooltip-body",children:n})]})}const gz=[1,3,6,12,24];function Xg(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function bz(e,n){return Xg(e)?`${n}-input-term1`:`${n}-input`}function xz({driver:e,value:n,lang:t,violations:a,onChange:r,onReset:l,dense:u=!1}){const f=$.useId(),m=bz(e,f),g=`${f}-why`,S=`${f}-hint`,w=`${f}-error`,p=a.filter(_=>_.level==="error"),z=a.filter(_=>_.level==="warning"),[A,D]=e.validRange??[void 0,void 0],Q=A!==void 0&&D!==void 0&&typeof n=="number";return c.jsxs("div",{"data-driver-id":e.id,className:["field",u?"field-dense":"",e.leverage==="high"?"field-high-leverage":"",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[c.jsxs("div",{className:"field-head",children:[c.jsx("label",{className:"field-label",htmlFor:m,children:b(e.label,t)}),e.leverage==="high"&&c.jsx("span",{className:"leverage-tag",title:b(x.form.leverageHint,t),children:b(x.form.leverage,t)})]}),c.jsx("p",{className:"field-question",children:b(e.question,t)}),e.why!==void 0&&c.jsx(Zg,{label:b(x.form.why,t),children:c.jsx("p",{id:g,children:b(e.why,t)})}),c.jsx(Sz,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[A!==void 0?S:"",p.length>0?w:""].filter(Boolean).join(" ")}),Q&&c.jsx(vz,{id:`${f}-slider`,min:A,max:D,step:pz(e.unit,A,D),value:typeof n=="number"?n:A,onChange:r,minLabel:Yt(A,e,t),maxLabel:Yt(D,e,t)}),A!==void 0&&D!==void 0&&c.jsxs("p",{id:S,className:"hint",children:[b(x.form.range,t),": ",Yt(A,e,t)," –"," ",Yt(D,e,t)]}),e.benchmarks!==void 0&&e.benchmarks.length>0&&c.jsx("ul",{className:"benchmarks",children:e.benchmarks.map((_,C)=>{const N=_.asOf==="unverified";return c.jsxs("li",{className:N?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:_.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Yt(_.range[0],e,t)," – ",Yt(_.range[1],e,t)]})," ",N&&c.jsx("span",{className:"unverified-tag",children:b(x.form.unverified,t)})]},`${_.segment}-${String(C)}`)})}),c.jsxs("div",{id:w,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(_=>c.jsx("p",{className:"msg-error",children:b(_.message,t)},_.ruleId)),z.map(_=>c.jsx("p",{className:"msg-warning",children:b(_.message,t)},_.ruleId))]}),c.jsx(Qt,{onClick:l,className:"field-reset",children:b(x.form.reset,t)})]})}function Sz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:l,describedBy:u}){var f,m;if(Xg(e))return c.jsx(wz,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:l,describedBy:u});switch(e.unit){case"enum":return c.jsx("select",{id:n,value:String(a),"aria-describedby":u||void 0,onChange:g=>l(g.currentTarget.value),children:(e.enumValues??[]).map(g=>c.jsx("option",{value:g,children:g},g))});case"boolean":return c.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":u||void 0,onChange:g=>l(g.currentTarget.checked)});case"text":return c.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":u||void 0,onChange:g=>l(g.currentTarget.value)});default:return c.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":u||void 0,onChange:g=>l(g.currentTarget.valueAsNumber)})}}function wz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:l,describedBy:u}){const[f,m]=e.validRange??[1,60],g=typeof a=="number"?a:Number(a),S=Number.isFinite(g)?g:f,w=gz.filter(C=>C>=f&&C<=m),p=w.includes(S),z=`${t}-term`,A=`${t}-term-other`,[D,Q]=$.useState(!1),_=D||!p;return c.jsxs("div",{className:"term-control",children:[c.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":b(e.label,r),children:w.map((C,N)=>c.jsxs("label",{className:"term-choice",htmlFor:N===0?n:`${t}-term${C}`,children:[c.jsx("input",{id:N===0?n:`${t}-term${C}`,type:"radio",name:z,value:C,checked:!_&&S===C,onChange:()=>{Q(!1),l(C)}}),c.jsx("span",{className:"term-choice-text",children:C})]},C))}),c.jsxs("div",{className:"term-escape",children:[c.jsxs("label",{className:"term-escape-label",htmlFor:A,children:[c.jsx("input",{id:A,type:"radio",name:z,checked:_,onChange:()=>Q(!0)}),c.jsx("span",{children:b(x.form.other,r)})]}),c.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:_?S:"",disabled:!_,"aria-label":`${b(x.form.other,r)} — ${b(x.form.range,r)} ${f}–${m}`,"aria-describedby":u||void 0,onChange:C=>l(C.currentTarget.valueAsNumber)}),c.jsx("span",{className:"hint","aria-hidden":"true",children:b(x.form.monthsSuffix,r)})]})]})}function Yt(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function xi(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,l)=>{const u=`${n}-${String(l)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(c.jsx("code",{className:"md-code",children:r.slice(1,-1)},u));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(c.jsx("strong",{children:r.slice(2,-2)},u));return}r!==""&&t.push(r)}),t}function rp(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Ez(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function Tz({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const l=n[a].trim();if(l===""){a+=1;continue}const u=/^(#{1,6})\s+(.*)$/.exec(l);if(u!==null){const g=Math.min(u[1].length+1,6),S=`h-${String(a)}`,w=xi(u[2],S);t.push(g===2?c.jsx("h3",{children:w},S):g===3?c.jsx("h4",{children:w},S):c.jsx("h5",{children:w},S)),a+=1;continue}if(l.startsWith("|")&&a+1<n.length&&Ez(n[a+1].trim())){const g=rp(l);a+=2;const S=[];for(;a<n.length&&n[a].trim().startsWith("|");)S.push(rp(n[a].trim())),a+=1;const w=`t-${String(a)}`;t.push(c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsx("tr",{children:g.map((p,z)=>c.jsx("th",{scope:"col",children:xi(p,`${w}-h${String(z)}`)},`${w}-h${String(z)}`))})}),c.jsx("tbody",{children:S.map((p,z)=>c.jsx("tr",{children:p.map((A,D)=>c.jsx("td",{children:xi(A,`${w}-r${String(z)}c${String(D)}`)},`${w}-r${String(z)}c${String(D)}`))},`${w}-r${String(z)}`))})]})},w));continue}if(/^[-*]\s+/.test(l)){const g=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)g.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const S=`l-${String(a)}`;t.push(c.jsx("ul",{children:g.map((w,p)=>c.jsx("li",{children:xi(w,`${S}-${String(p)}`)},`${S}-${String(p)}`))},S));continue}const f=[l];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(c.jsx("p",{children:xi(f.join(" "),m)},m))}return c.jsx("div",{className:"prose",children:t})}function Fg({lessons:e,progress:n,lang:t,onMark:a}){const[r,l]=$.useState(!1),[u,f]=$.useState({}),[m,g]=$.useState({});return $.useEffect(()=>{if(!r){f({}),g({});return}let S=!1;return(async()=>{const w={},p={};for(const z of e){const A=await Yg(z.id);A!==void 0&&(w[z.id]=A);const D=await ra(z.id);D!==void 0&&(p[z.id]=D)}S||(f(w),g(p))})(),()=>{S=!0}},[r,e.map(S=>S.id).join("|")]),$.useEffect(()=>{if(!r)return;const S=w=>{w.key==="Escape"&&l(!1)};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[r]),e.length===0?null:c.jsxs("span",{className:"lesson-balloon",children:[c.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>l(S=>!S),children:b(x.teaching.button,t)}),r&&c.jsxs("div",{role:"dialog","aria-label":b(x.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[c.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":b(x.teaching.close,t),onClick:()=>l(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:b(x.teaching.closeGlyph,t)}),e.map(S=>{const w=n[S.id]??"todo";return c.jsxs("section",{"data-lesson-id":S.id,children:[c.jsx("h3",{children:b(S.title,t)}),c.jsxs("p",{className:"hint",children:[S.runtimeMinutes," ",b(x.unit.runtime,t)," ·"," ",b(x.unit.outcome,t)]}),c.jsx("p",{children:b(S.learningOutcome,t)}),c.jsx(Tz,{source:u[S.id]??S.body}),c.jsxs("div",{className:"mark-row",children:[c.jsx(Qt,{onClick:()=>a(S.id,"read"),children:b(x.unit.markRead,t)}),c.jsx(Qt,{onClick:()=>a(S.id,"done"),children:b(x.unit.markDone,t)}),(w==="read"||w==="done")&&c.jsx("span",{className:"hint",children:b(w==="done"?x.unit.done:x.unit.read,t)})]})]},S.id)}),c.jsx("div",{className:"mark-row",children:(()=>{const S=e.map(w=>m[w.id]).find(w=>w!==void 0);return c.jsx("button",{type:"button","data-video-slot":!0,disabled:S===void 0,onClick:()=>{S!==void 0&&Lg(S)},children:b(x.teaching.videoSlot,t)})})()})]})]})}function tr(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function Gd(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function zz(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const l=tr(r.id),u=(l==null?void 0:l.kind)==="quarter"?1:(l==null?void 0:l.n)??1;u!==a&&(t.length>0&&n.push(t),t=[],a=u),t.push(r)}return t.length>0&&n.push(t),n}function Cz(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function Jg(e,n){if(e.length===0)return"";const t=e.map(m=>b(m.label,n));let a=t.reduce((m,g)=>Cz(m,g),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),l=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>l&&(a=a.slice(0,r));const u=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));u>0&&(a=a.slice(0,u));const f=a.lastIndexOf(" ");return f>0&&(a=a.slice(0,f)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function Wg({values:e,width:n=96,height:t=28}){const a=e.filter(w=>typeof w=="number"&&Number.isFinite(w));if(a.length===0)return null;const r=Math.min(...a),u=Math.max(...a)-r,f=w=>e.length<=1?n/2:2+w/(e.length-1)*(n-4),m=w=>u===0?t/2:t-3-(w-r)/u*(t-6),g=e.map((w,p)=>typeof w=="number"&&Number.isFinite(w)?`${f(p).toFixed(1)},${m(w).toFixed(1)}`:null).filter(w=>w!==null),S=e.findIndex(w=>typeof w=="number"&&Number.isFinite(w));return c.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:g.length>=2?c.jsx("polyline",{points:g.join(" "),fill:"none",stroke:"currentColor",strokeWidth:"1.5"}):c.jsx("circle",{cx:f(S),cy:m(a[0]),r:"2.5",fill:"currentColor"})})}function _z({series:e,values:n,filled:t,lang:a,violations:r,onChange:l,teaching:u}){var D,Q;const f=Jg(e.drivers,a),m=zz(e),g=e.drivers[0].question,S=(D=e.drivers.find(_=>_.why!==void 0))==null?void 0:D.why,w=(Q=e.drivers.find(_=>{var C;return(((C=_.benchmarks)==null?void 0:C.length)??0)>0}))==null?void 0:Q.benchmarks,p=e.drivers.some(_=>_.leverage==="high"),z=e.drivers.map(_=>{const C=t==null?void 0:t[_.id];return typeof C=="number"&&Number.isFinite(C)?C:void 0}),A=(u==null?void 0:u.lessonsFor(e.drivers.map(_=>_.id)))??[];return c.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[c.jsxs("div",{className:"field-head",children:[c.jsx("span",{className:"field-label",children:f}),p&&c.jsx("span",{className:"leverage-tag",title:b(x.form.leverageHint,a),children:b(x.form.leverage,a)}),A.length>0&&u!==void 0&&c.jsx(Fg,{lessons:A,progress:u.progress,lang:a,onMark:u.onMark})]}),c.jsx("p",{className:"field-question",children:b(g,a)}),S!==void 0&&c.jsx(Zg,{label:b(x.form.why,a),children:c.jsx("p",{children:b(S,a)})}),c.jsx(Wg,{values:z}),w!==void 0&&w.length>0&&c.jsx("ul",{className:"benchmarks",children:w.map((_,C)=>{const N=_.asOf==="unverified";return c.jsxs("li",{className:N?"benchmark-unverified":"",children:[c.jsx("span",{className:"benchmark-segment",children:_.segment})," ",c.jsxs("span",{className:"benchmark-range",children:[Yt(_.range[0],e.drivers[0],a)," –"," ",Yt(_.range[1],e.drivers[0],a)]})," ",N&&c.jsx("span",{className:"unverified-tag",children:b(x.form.unverified,a)})]},`${_.segment}-${String(C)}`)})}),c.jsx("div",{className:"series-cells",children:m.map((_,C)=>{const N=_[0],M=tr(N.id),X=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return c.jsxs("div",{className:"series-group",children:[c.jsx("span",{className:"series-year",children:b(x.summary.yearN,a).replace("{n}",String(X))}),c.jsx("div",{className:"series-cells-row",children:_.map(J=>c.jsx(Nz,{driver:J,value:n[J.id]??Oz(J),lang:a,violations:r.filter(Z=>Z.driverId===J.id),onChange:Z=>l(J.id,Z)},J.id))})]},`group-${String(C)}`)})})]})}function Oz(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function Nz({driver:e,value:n,lang:t,violations:a,onChange:r}){const u=`${$.useId()}-error`,[f,m]=e.validRange??[void 0,void 0],g=a.filter(A=>A.level==="error"),S=a.filter(A=>A.level==="warning"),w=tr(e.id),p=(w==null?void 0:w.kind)==="quarter"?b(x.form.quarterCol,t).replace("{n}",String(w.n)):void 0,z=f!==void 0&&m!==void 0?`${b(x.form.range,t)}: ${Yt(f,e,t)} – ${Yt(m,e,t)}`:void 0;return c.jsxs("div",{"data-driver-id":e.id,className:["series-cell",g.length>0?"field-error":""].filter(Boolean).join(" "),children:[p!==void 0&&c.jsx("span",{className:"series-sub","aria-hidden":"true",children:p}),c.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":b(e.label,t),"aria-describedby":g.length>0||S.length>0?u:void 0,title:z,min:f,max:m,step:e.unit==="percent"||e.unit==="ratio"?.01:1,onChange:A=>r(A.currentTarget.valueAsNumber)}),c.jsxs("div",{id:u,className:"field-messages",role:"status","aria-live":"polite",children:[g.map(A=>c.jsx("p",{className:"msg-error",children:b(A.message,t)},A.ruleId)),S.map(A=>c.jsx("p",{className:"msg-warning",children:b(A.message,t)},A.ruleId))]})]})}function d0({rows:e,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u,teaching:f,dense:m=!1}){return e.length===0?null:c.jsx(c.Fragment,{children:e.map(g=>g.kind==="series"?c.jsx(_z,{series:g.series,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u,teaching:f},g.series.base):c.jsxs("div",{className:"field-row",children:[c.jsx(xz,{driver:g.driver,value:n[g.driver.id]??Dz(g.driver),lang:a,violations:r.filter(S=>S.driverId===g.driver.id),onChange:S=>l(g.driver.id,S),onReset:()=>u(g.driver.id),dense:m}),!m&&f!==void 0&&(()=>{const S=f.lessonsFor([g.driver.id]);return S.length>0?c.jsx(Fg,{lessons:S,progress:f.progress,lang:a,onMark:f.onMark}):null})()]},g.driver.id))})}function Dz(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function e2(e,n){const t=new Map;for(const l of n){const u=Gd(l.id),f=t.get(u);f!==void 0?f.push(l):t.set(u,[l])}const a=[],r=new Set;for(const l of e){const u=Gd(l.id);if(r.has(u))continue;const f=t.get(u);f!==void 0&&f.length>=2&&tr(l.id)!==void 0?(r.add(u),a.push({kind:"series",series:{base:u,drivers:[...f].sort((m,g)=>{const S=w=>{const p=tr(w);return p===void 0?0:p.kind==="quarter"?p.n:1e3+p.n};return S(m.id)-S(g.id)})}})):(r.add(l.id),a.push({kind:"single",driver:l}))}return a}function Az(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function jz({drivers:e,values:n,lang:t,violations:a,onChange:r,onReset:l}){if(e.length===0)return null;const u="advanced-heading",f=e.map(m=>({kind:"single",driver:m}));return c.jsxs("details",{className:"advanced",children:[c.jsxs("summary",{id:u,className:"advanced-summary",children:[b(x.form.advanced,t),c.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),c.jsx("p",{className:"hint",children:b(x.form.advancedHint,t)}),c.jsx(d0,{rows:f,values:n,lang:t,violations:a,onChange:r,onReset:l,dense:!0})]})}function Rz(e){return`product.stream.${e}.name`}function Mz({planId:e,lang:n,values:t,onChange:a,bundlingState:r}){const l=Qg(e),{bundling:u,loading:f,update:m}=r??l,g=p=>{const z=Math.min(Pd,Math.max(Eo,p));m({...u,streamCount:z})},S=(p,z)=>{const A=String(p);m({...u,streamWhy:{...u.streamWhy,[A]:z}})},w=(p,z)=>{m({...u,elements:{...u.elements,[p]:{...u.elements[p],...z}}})};return c.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":Id,"data-ready":f?"false":"true",children:[c.jsxs("section",{className:"bundling-streams",children:[c.jsx("h3",{children:b(x.bundling.streamCountLabel,n).replace("{n}",String(u.streamCount))}),c.jsxs("div",{className:"bundling-stepper",children:[c.jsx("button",{type:"button","data-stream-action":"add",disabled:u.streamCount>=Pd,onClick:()=>g(u.streamCount+1),children:b(x.bundling.addStream,n)}),c.jsx("button",{type:"button","data-stream-action":"remove",disabled:u.streamCount<=Eo,onClick:()=>g(u.streamCount-1),children:b(x.bundling.removeStream,n)})]}),Array.from({length:u.streamCount},(p,z)=>z+1).map(p=>{const z=String(p),A=Rz(p),D=t[A];return c.jsxs("fieldset",{className:"bundling-stream","data-stream-slot":p,children:[c.jsx("legend",{children:b(x.bundling.streamTab,n).replace("{n}",String(p))}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.streamName,n)}),c.jsx("input",{type:"text","data-driver-id":A,"data-stream-field":"name",value:typeof D=="string"?D:"",placeholder:b(x.bundling.streamNamePlaceholder,n),onChange:Q=>a(A,Q.target.value)})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.streamWhy,n)}),c.jsx("textarea",{"data-stream-field":"why",value:u.streamWhy[z]??"",placeholder:b(x.bundling.streamWhyPlaceholder,n),onChange:Q=>S(p,Q.target.value)})]})]},p)})]}),c.jsxs("section",{className:"bundling-elements",children:[c.jsx("h3",{children:b(x.bundling.elementsTitle,n)}),c.jsx("p",{className:"hint",children:b(x.bundling.elementsHint,n)}),Zo.map(p=>{const z=u.elements[p],A=$g(u,p)??b(x.bundling.elements[p],n);return c.jsxs("div",{className:"bundling-element","data-element-row":p,children:[c.jsxs("label",{className:"bundling-element-head",children:[c.jsx("input",{type:"checkbox","data-element-field":"used",checked:z.used,onChange:D=>w(p,{used:D.target.checked})}),c.jsx("span",{"data-element-label":!0,children:A})]}),z.used?c.jsxs(c.Fragment,{children:[c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.elementName,n)}),c.jsx("input",{type:"text","data-element-field":"name",value:z.name??"",placeholder:b(x.bundling.elementNamePlaceholder,n),onChange:D=>w(p,{name:D.target.value})})]}),c.jsxs("label",{className:"bundling-field",children:[c.jsx("span",{children:b(x.bundling.elementWhy,n)}),c.jsx("textarea",{"data-element-field":"why",value:z.why??"",placeholder:b(x.bundling.elementWhyPlaceholder,n),onChange:D=>w(p,{why:D.target.value})})]})]}):c.jsx("p",{className:"hint",children:b(x.bundling.elementSkipped,n)})]},p)})]})]})}function Bz({streams:e,active:n,lang:t,onSelect:a}){return c.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":b(x.bundling.streamTablistAria,t),children:e.map(r=>c.jsx("button",{type:"button",role:"tab","data-stream-tab":r.index,"aria-selected":r.index===n,disabled:r.locked===!0,title:r.locked===!0?b(x.bundling.streamLocked,t):void 0,onClick:()=>a(r.index),style:{opacity:r.locked===!0?.55:1},children:b(x.bundling.streamTab,t).replace("{n}",String(r.index))},r.index))})}const Vd=[1,2,3,4,5];function $d(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function Uz(e,n){const t=tr(e.id),a=tr(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function n2(e){var a;const n=new Map;for(const r of e){if(((a=tr(r.id))==null?void 0:a.kind)!=="year")continue;const l=Gd(r.id),u=n.get(l);u!==void 0?u.push(r):n.set(l,[r])}const t=[];for(const[r,l]of n)l.length>=2&&t.push({base:r,drivers:[...l].sort(Uz)});return t}function t2(e,n=ws){const t=Vd.map(()=>{});for(const a of n2(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const l=$d(e[r]);if(l===void 0)continue;let u=1;return Vd.map(f=>{if(f>=2){const m=$d(e[`${a.base}.${String(f)}`]);m!==void 0&&(u*=1+m)}return l*u})}return t}function Hz({values:e,lang:n,drivers:t=ws}){const a=[],r=t2(e,t);r.some(l=>l!==void 0)&&a.push({label:b(x.trajectory.priceLine,n),points:r});for(const l of n2(t)){const u=Vd.map(f=>$d(e[`${l.base}.${String(f)}`]));u.some(f=>f!==void 0)&&a.push({label:Jg(l.drivers,n),points:u})}return c.jsxs("section",{className:"summary-card trajectory-card","aria-label":b(x.trajectory.title,n),children:[c.jsx("h2",{children:b(x.trajectory.title,n)}),a.length===0?c.jsx("p",{className:"hint",children:b(x.trajectory.empty,n)}):c.jsxs(c.Fragment,{children:[c.jsx("p",{className:"hint",children:b(x.trajectory.hint,n)}),c.jsx("ul",{className:"trajectory-lines",children:a.map((l,u)=>c.jsxs("li",{children:[c.jsx("span",{className:"trajectory-label",children:l.label}),c.jsx(Wg,{values:l.points,width:140,height:32})]},`${l.label}-${String(u)}`))})]})]})}const lp={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Qd=260,To=88,bu=6;function Lz({kind:e,lines:n,lang:t}){const a=n.filter(r=>r.points.some(l=>l!==void 0));return c.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":b(x.bundling.chartAria,t),children:a.length===0?c.jsx("p",{className:"hint","data-chart-empty":!0,children:b(x.bundling.chartEmpty,t)}):c.jsxs(c.Fragment,{children:[c.jsx("svg",{viewBox:`0 0 ${Qd} ${To}`,width:Qd,height:To,role:"img",children:a.map(r=>c.jsx("polyline",{"data-chart-line":r.elementKey,fill:"none",stroke:lp[r.elementKey],strokeWidth:2,points:Yz(r.points)},r.elementKey))}),c.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:a.map(r=>c.jsxs("li",{"data-legend-item":r.elementKey,children:[c.jsx("span",{className:"chart-swatch",style:{background:lp[r.elementKey]},"aria-hidden":"true"}),r.label]},r.elementKey))})]})})}function Yz(e){const n=e.filter(u=>u!==void 0),t=Math.min(...n),r=Math.max(...n)-t||1,l=n.length>1?n.length-1:1;return n.map((u,f)=>{const m=bu+f*(Qd-bu*2)/l,g=To-bu-(u-t)/r*(To-bu*2);return`${m.toFixed(1)},${g.toFixed(1)}`}).join(" ")}function qz(e,n,t,a={},r="zh"){const l=new Map(t.map(w=>[w.id,w])),u=Zo.filter(w=>n.elements[w].used),f=w=>$g(n,w)??b(x.bundling.elements[w],r),m=[],g=[],S=[1,2,3,4,5];for(const w of u){const p=`product.stream.${e}.element.${w}.`,z=t.filter(A=>A.id.startsWith(p));m.push({elementKey:w,label:f(w),points:t2(a,z)}),g.push({elementKey:w,label:f(w),points:S.map(A=>{const D=a[`${p}grossMargin.${String(A)}`];return typeof D=="number"&&Number.isFinite(D)?D:void 0})})}return c0.map(w=>{const p=[];for(const A of u)for(const D of w.elementFields)p.push(`product.stream.${e}.element.${A}.${D}`);for(const A of w.streamFields??[])p.push(`product.stream.${e}.${A}`);const z=p.map(A=>l.get(A)).filter(A=>A!==void 0);return{id:w.id,rows:e2(z,t),chart:w.id==="a"?{kind:"price",lines:m}:w.id==="b"?{kind:"grossMargin",lines:g}:void 0}})}function kz({groups:e,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u}){return e.length===0?null:c.jsx("div",{className:"step-groups",children:e.map((f,m)=>{const g=e[m+1];return c.jsxs("section",{className:"step-group","data-step-group":f.id,children:[c.jsx("h4",{children:b(x.bundling.steps[f.id],a)}),c.jsx(d0,{rows:f.rows,values:n,filled:t,lang:a,violations:r,onChange:l,onReset:u}),f.chart!==void 0&&c.jsx(Lz,{kind:f.chart.kind,lines:f.chart.lines,lang:a}),g!==void 0&&c.jsx("button",{type:"button",className:"step-next","data-step-next":f.id,onClick:()=>{const S=document.querySelector(`[data-step-group="${g.id}"]`);if(S!==null&&typeof S.scrollIntoView=="function")try{S.scrollIntoView({behavior:"smooth",block:"start"})}catch{}},children:b(x.bundling.nextStep,a)})]},f.id)})})}const Da=[1,2,3],Kz={1:x.sessions.s1,2:x.sessions.s2,3:x.sessions.s3};function Pz({current:e,lang:n,blocked:t,reached:a,onGo:r}){const l=t.has(e);return c.jsxs("nav",{className:"session-nav","aria-label":b(x.a11y.mainNav,n),children:[c.jsx("ol",{className:"session-list",children:Da.filter(u=>u<=a).map(u=>c.jsx("li",{children:c.jsxs("button",{type:"button",className:["session-pill",u===e?"session-pill-current":"",t.has(u)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>r(u),"aria-current":u===e?"step":void 0,children:[b(Kz[u],n),t.has(u)&&c.jsxs("span",{className:"session-flag",children:[" · ",b(x.nav.blocked,n)]})]})},u))}),c.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:l?b(x.nav.blocked,n):""})]})}function Iz({lang:e,isFirst:n,isLast:t,nextBlocked:a,nextBlockedReason:r,onPrevious:l,onNext:u}){const f="next-blocked-reason";return c.jsxs("div",{className:"session-step",children:[c.jsx(Qt,{onClick:l,disabled:n,children:b(x.nav.previous,e)}),c.jsx(Qt,{onClick:u,disabled:a,describedBy:a?f:void 0,children:b(t?x.nav.finish:x.nav.next,e)}),c.jsx("span",{id:f,className:"nav-status",role:"status","aria-live":"polite",children:a?r??"":""})]})}const ip=new Map;function Gz(e){const n=ip.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return ip.set(e.test,t),t}function Vz(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const l of a){let u;try{u=Gz(l)(n,t)}catch(f){r.push({ruleId:l.id,level:"error",driverId:e,message:{zh:`驗證規則 ${l.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${l.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}u===!0&&r.push({ruleId:l.id,level:l.level,driverId:e,message:l.message})}return r}function $z(e,n,t){const a=[];for(const r of e)a.push(...Vz(r,n[r],n,t.get(r)));return a}function wf(e){return e.some(n=>n.level==="error")}const Qz={1:"product",2:"gtm",3:"operation"},Zz={zh:"回選單",en:"Back to menu"};function xu(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Ef(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function Xz({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:l,lang:u="zh",onLangChange:f=()=>{},onLogout:m,planInfo:g,onSave:S,onSaveAs:w}){const[p,z]=$.useState(t),[A,D]=$.useState(t),[Q,_]=$.useState(n),[C,N]=$.useState(!1),[M,X]=$.useState(()=>{const he=qd(t).length;return he===0?0:Math.min(Math.max(a,0),he-1)}),J=mz(e),Z=Qg(e),te=$.useMemo(()=>{const he=[];for(let Ce=1;Ce<=Z.bundling.streamCount;Ce+=1){const ue=Ce;he.push({index:ue,complete:tp(ue,Z.bundling,J.values),locked:ue>1&&!tp(ue-1,Z.bundling,J.values)})}return he},[Z.bundling,J.values]),[we,oe]=$.useState(1),Me=Math.min(we,Z.bundling.streamCount),Ue=$.useMemo(()=>({...HE(),...J.values}),[J.values]),He=$.useMemo(()=>qd(p),[p]),en=$.useMemo(()=>OE(p),[p]),{rowsFor:Gn,memberIds:ne,advanced:pe}=$.useMemo(()=>{const he=new Map;for(const Vn of en)he.set(Vn.id,Vn);const Ce=new Set,ue=new Map;for(const Vn of He){const Jl=[];for(const je of Vn.drivers){const jt=he.get(je);jt!==void 0&&(Jl.some(Wl=>Wl.id===je)||Jl.push(jt))}const lr=e2(Jl,en);ue.set(Vn.id,lr);for(const je of lr){const jt=je.kind==="series"?je.series.drivers:[je.driver];for(const Wl of jt)Ce.add(Wl.id)}}return{rowsFor:ue,memberIds:[...Ce],advanced:Az(p,en,new Set([...Ce,...en.filter(Vn=>uz(Vn.id)).map(Vn=>Vn.id)]))}},[He,en,p]),k=$.useMemo(()=>qz(Me,Z.bundling,en,J.values,u),[Me,Z.bundling,en,J.values,u]),F=$.useMemo(()=>k.flatMap(he=>he.rows.flatMap(Ce=>Ce.kind==="series"?Ce.series.drivers:[Ce.driver]).map(Ce=>Ce.id)),[k]),xe=$.useMemo(()=>{const he=new Map;for(const Ce of en)he.set(Ce.id,Ce.sanityRules);return he},[en]),ze=$.useMemo(()=>$z([...new Set([...ne,...pe.map(he=>he.id),...F])],Ue,xe),[ne,pe,F,Ue,xe]),ln=$.useMemo(()=>wf(ze)?new Set([p]):new Set,[ze,p]),hn=$.useMemo(()=>({values:Ue}),[Ue]),on=o0(hn),an=$.useRef(p);$.useEffect(()=>{an.current!==p&&(an.current=p,X(0))},[p]);const Ge=He[M],ee=(Ge!==void 0?Gn.get(Ge.id):void 0)??[],Ee=(()=>{const he=Ge!==void 0?Q[Ge.id]??"todo":"todo";return he in sp?he:"todo"})(),{dirty:W,save:mn}=J;$.useEffect(()=>{W&&mn()},[W,mn]);const cn=$.useCallback(he=>{_(Ce=>{const ue={...Ce,...he};return i0(e,{tutorialProgress:ue}),ue})},[e]),et=$.useCallback((he,Ce)=>cn({[he]:Ce}),[cn]),ya=$.useMemo(()=>({lessonsFor(he){const Ce=new Set;for(const ue of he)for(const Vn of OT(ue))Ce.add(Vn);return s0.filter(ue=>Ce.has(ue.id))},progress:Q,onMark:et}),[Q,et]),Ft=$.useCallback(he=>{N(!1),z(he),D(Ce=>he>Ce?he:Ce),cn({[oz]:String(he)})},[cn]),Vr=$.useCallback(()=>{if(wf(ze))return;if(M<He.length-1){X(Ce=>Ce+1);return}const he=Da[Da.indexOf(p)+1];he===void 0?N(!0):Ft(he)},[ze,M,He.length,p,Ft]),ga=$.useCallback(()=>{if(M>0){X(Ce=>Ce-1);return}const he=Da[Da.indexOf(p)-1];he!==void 0&&Ft(he)},[M,p,Ft]);return c.jsxs("div",{className:"shell",children:[c.jsxs("header",{className:"shell-header",children:[c.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[c.jsx("span",{className:"shell-brand",children:b(x.brand,u)}),c.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:b(x.home.designedBy,u)})]}),c.jsx("span",{className:"header-spacer"}),r!==void 0&&c.jsx(Qt,{onClick:r,children:b(Zz,u)}),g!==void 0&&c.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:c.jsx(lz,{lang:u,name:g.name,version:g.version,compact:!0,completion:{preparedByName:g.preparedByName,preparedByTitle:g.preparedByTitle},onSave:S,onSaveAs:w})}),c.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[b(x.language,u),c.jsxs("select",{id:"wizard-lang",value:u,onChange:he=>f(he.currentTarget.value),children:[c.jsx("option",{value:"zh",children:"中文"}),c.jsx("option",{value:"en",children:"English"})]})]}),c.jsx("button",{type:"button","data-wizard-logout":!0,onClick:m,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:b(x.home.logout,u)})]}),c.jsx(Pz,{current:p,lang:u,blocked:ln,reached:A,onGo:Ft}),c.jsx(UT,{activeSectionId:Qz[p],currentSession:p,progress:Q,values:J.values,streams:te,lang:u,onJump:l??(()=>{})}),c.jsxs("main",{className:"shell-main wizard-main",children:[C?c.jsx(Jz,{lang:u,projection:on,onRestart:()=>Ft(1)}):c.jsxs("div",{className:"wizard-form",children:[Ge!==void 0&&c.jsxs("div",{className:"unit-slim","data-unit-id":Ge.id,children:[c.jsx("h2",{children:b(Ge.title,u)}),c.jsxs("p",{className:"hint",children:[Ge.runtimeMinutes," ",b(x.unit.runtime,u)," ·"," ",b(sp[Ee],u)]})]}),c.jsxs(f0,{className:"wizard-card",children:[(Ge==null?void 0:Ge.id)===Id?c.jsxs(c.Fragment,{children:[c.jsx(Mz,{planId:e,lang:u,values:Ue,onChange:(he,Ce)=>J.setValue(he,Ce),bundlingState:Z}),c.jsxs("div",{"data-stream-tabs":!0,className:"stream-tabs-region",children:[c.jsx(Bz,{streams:te,active:Me,lang:u,onSelect:oe}),c.jsx(kz,{groups:k,values:Ue,filled:J.values,lang:u,violations:ze,onChange:(he,Ce)=>J.setValue(he,Ce),onReset:he=>J.reset(he)})]})]}):c.jsx(d0,{rows:ee,values:Ue,filled:J.values,lang:u,violations:ze,teaching:ya,onChange:(he,Ce)=>J.setValue(he,Ce),onReset:he=>J.reset(he)}),ee.length===0&&(Ge==null?void 0:Ge.id)!==Id&&c.jsx("p",{className:"hint",children:b(x.form.noUnitDrivers,u)})]}),c.jsx(jz,{drivers:pe,values:Ue,lang:u,violations:ze,onChange:(he,Ce)=>J.setValue(he,Ce),onReset:he=>J.reset(he)}),c.jsx(Iz,{lang:u,isFirst:p===Da[0]&&M===0,isLast:p===Da[Da.length-1]&&M===He.length-1,nextBlocked:wf(ze),nextBlockedReason:b(x.nav.blocked,u),onPrevious:ga,onNext:Vr})]}),c.jsxs("aside",{className:"wizard-summary","aria-label":b(x.a11y.summaryRegion,u),children:[c.jsx(zo,{lang:u,projection:on}),c.jsx(Hz,{values:J.values,lang:u})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:b(x.localFirst,u)})})]})}const sp={todo:x.unit.todo,read:x.unit.read,done:x.unit.done};function zo({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return c.jsxs(f0,{className:"summary-card",children:[c.jsx("h2",{children:b(x.summary.title,e)}),r!==null&&c.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[b(x.summary.error,e),": ",r]}),r===null&&t===null&&a&&c.jsx("p",{role:"status","aria-live":"polite",children:b(x.summary.computing,e)}),r===null&&t===null&&!a&&c.jsx("p",{role:"status","aria-live":"polite",children:b(x.summary.waiting,e)}),t!==null&&c.jsx(Fz,{lang:e,result:t})]})}function Fz({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:b(x.summary.revenue,e),value:xu(n.annual.revenue[0]??0,e)},{label:b(x.summary.grossProfit,e),value:xu(n.annual.grossProfit[0]??0,e)},{label:b(x.summary.ebitda,e),value:xu(n.annual.ebitda[0]??0,e)},{label:b(x.summary.cashTrough,e),value:xu(t,e)},{label:b(x.summary.runway,e),value:a>0?b(x.summary.months,e).replace("{n}",String(a)):b(x.summary.never,e)}];return c.jsx("dl",{className:"summary-rows",children:r.map(l=>c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:l.label}),c.jsx("dd",{className:"tabular",children:l.value})]},l.label))})}function Jz({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return c.jsxs(f0,{labelledBy:a,className:"wizard-card finish-card",children:[c.jsx("h2",{id:a,children:b(x.finish.title,e)}),c.jsx("p",{children:b(x.finish.lede,e)}),r!==null&&c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:b(x.summary.year,e)}),c.jsx("th",{scope:"col",children:b(x.summary.revenue,e)}),c.jsx("th",{scope:"col",children:b(x.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:b(x.summary.ebitda,e)})]})}),c.jsx("tbody",{children:r.annual.revenue.map((l,u)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.summary.yearN,e).replace("{n}",String(u+1))}),c.jsx("td",{className:"tabular",children:Ef(r.annual.revenue[u]??0,e)}),c.jsx("td",{className:"tabular",children:Ef(r.annual.grossProfit[u]??0,e)}),c.jsx("td",{className:"tabular",children:Ef(r.annual.ebitda[u]??0,e)})]},u))})]})}),c.jsx("h3",{children:b(x.finish.nextSteps,e)}),c.jsxs("ul",{children:[c.jsx("li",{children:b(x.finish.step1,e)}),c.jsx("li",{children:b(x.finish.step2,e)}),c.jsx("li",{children:b(x.finish.step3,e)})]}),c.jsx(Qt,{disabled:!0,hint:b(x.finish.exportPlaceholder,e),children:b(x.finish.exportPlaceholder,e)}),c.jsx(Qt,{onClick:t,children:b(x.finish.restart,e)})]})}function il(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Tr(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function Wz({values:e,lang:n,onBack:t,onLogout:a}){const r=o0({values:e}),l=r.result;return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:b(x.tools.simulation,n)}),c.jsx("span",{className:"header-spacer"}),c.jsx(Qt,{onClick:t,children:b(x.home.backToMenu,n)}),a&&c.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.logout,n)})]}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:b(x.simulation.hint,n)}),c.jsx(zo,{lang:n,projection:r}),r.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[b(x.summary.error,n),": ",r.error]}),c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.tableHeading,n)}),l!==null&&c.jsx(a2,{lang:n,result:l}),l===null&&c.jsx("p",{role:"status","aria-live":"polite",children:r.loading?b(x.summary.computing,n):b(x.summary.waiting,n)}),c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.curves,n)}),l!==null&&c.jsx(r2,{lang:n,result:l})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:b(x.home.footer,n)})})]})}function a2({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return c.jsxs("div",{className:"wide-scroll",children:[c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:b(x.summary.year,e)}),c.jsx("th",{scope:"col",children:b(x.summary.revenue,e)}),c.jsx("th",{scope:"col",children:b(x.summary.grossProfit,e)}),c.jsx("th",{scope:"col",children:b(x.summary.ebitda,e)}),c.jsx("th",{scope:"col",children:b(x.simulation.cumCash,e)})]})}),c.jsx("tbody",{children:n.annual.revenue.map((a,r)=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.summary.yearN,e).replace("{n}",String(r+1))}),c.jsx("td",{className:"tabular",children:Tr(n.annual.revenue[r]??0,e)}),c.jsx("td",{className:"tabular",children:Tr(n.annual.grossProfit[r]??0,e)}),c.jsx("td",{className:"tabular",children:Tr(n.annual.ebitda[r]??0,e)}),c.jsx("td",{className:"tabular",children:Tr(t(r),e)})]},r))})]}),c.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[b(x.summary.cashTrough,e),"：",il(Math.min(...n.annual.cumCashflow),e)]})]})}function r2({lang:e,result:n}){const t=[{label:b(x.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:b(x.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:b(x.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:b(x.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,l=8,u=t.flatMap(p=>p.points),f=Math.min(...u),g=Math.max(...u)-f||1,S=(p,z)=>l+p/Math.max(1,z-1)*(a-2*l),w=p=>r-l-(p-f)/g*(r-2*l);return c.jsxs("div",{"data-curve-chart":!0,children:[c.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(p=>c.jsx("polyline",{points:p.points.map((z,A)=>`${S(A,p.points.length)},${w(z)}`).join(" "),fill:"none",stroke:p.color,strokeWidth:2},p.label))}),c.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(p=>c.jsx("span",{style:{color:p.color},children:p.label},p.label))})]})}const Su=["l1","l2","l3"];function e5({plan:e,lang:n,onBack:t,section:a,onLogout:r}){const l=u0(Es,{progress:e.tutorialProgress,values:e.values}),u=o0({values:e.values}),f=ws.filter(p=>e.values[p.id]!==void 0),m=u.result,g=a===void 0,S=b(a===void 0?x.tools.reporting:x.reports[a],n),w=c.jsx("p",{role:"status","aria-live":"polite",children:u.loading?b(x.summary.computing,n):b(x.summary.waiting,n)});return c.jsxs("div",{className:"shell",children:[c.jsxs("main",{className:"shell-main",children:[c.jsxs("header",{className:"shell-header",children:[c.jsx("h1",{style:{margin:0},children:S}),c.jsx("span",{className:"header-spacer"}),c.jsx(Qt,{onClick:t,children:b(x.home.backToMenu,n)}),r&&c.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:b(x.home.logout,n)})]}),g&&c.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[c.jsx("h2",{children:b(x.reporting.infoHeading,n)}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reporting.planName,n)}),c.jsx("dd",{children:e.name!==""?e.name:b(x.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reporting.company,n)}),c.jsx("dd",{children:e.company?e.company:b(x.reporting.notFilled,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reporting.preparedBy,n)}),c.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:b(x.reporting.notFilled,n)})]}),e.version!==void 0&&c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.version.label,n)}),c.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[c.jsx(zo,{lang:n,projection:u}),u.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[b(x.summary.error,n),": ",u.error]})]}),(g||a==="kpi")&&c.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[c.jsx("h2",{children:b(x.reporting.progressHeading,n)}),c.jsxs("p",{children:[b(x.home.totalProgress,n)," ",c.jsxs("strong",{children:[l.overallDone," / ",l.overallTotal]}),"（",l.overallPct,"%）"]})]}),g&&c.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[c.jsx("h2",{children:b(x.reporting.figuresHeading,n)}),c.jsx(zo,{lang:n,projection:u}),u.error!==null&&c.jsxs("p",{className:"msg-error",role:"alert",children:[b(x.summary.error,n),": ",u.error]})]}),a==="projection"&&c.jsxs(c.Fragment,{children:[c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.tableHeading,n)}),m!==null?c.jsx(a2,{lang:n,result:m}):w,c.jsx("h2",{style:{marginTop:20},children:b(x.simulation.curves,n)}),m!==null&&c.jsx(r2,{lang:n,result:m})]}),a==="investment"&&c.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:m===null?w:c.jsxs(c.Fragment,{children:[c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.irr,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.irr===null?"—":`${(m.metrics.irr*100).toFixed(1)}%`})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.payback,n)}),c.jsx("dd",{className:"tabular",children:b(x.summary.months,n).replace("{n}",Tr(m.metrics.paybackMonths,n))})]})]}),c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),Su.map(p=>c.jsx("th",{scope:"col",children:p.toUpperCase()},p))]})}),c.jsxs("tbody",{children:[c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.npv,n)}),Su.map(p=>c.jsx("td",{className:"tabular",children:il(m.metrics.npv[p],n)},p))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.ev,n)}),Su.map(p=>c.jsx("td",{className:"tabular",children:il(m.metrics.enterpriseValue[p],n)},p))]}),c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.tvs,n)}),Su.map(p=>c.jsx("td",{className:"tabular",children:`${(m.metrics.terminalValueShare[p]*100).toFixed(1)}%`},p))]})]})]})}),c.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:b(x.reportMetrics.tiersHint,n)})]})}),a==="customers"&&c.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:m===null?w:c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col","aria-hidden":"true"}),m.metrics.cac.map((p,z)=>c.jsx("th",{scope:"col",children:b(x.summary.yearN,n).replace("{n}",String(z+1))},z))]})}),c.jsx("tbody",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(x.reportMetrics.cac,n)}),m.metrics.cac.map((p,z)=>c.jsx("td",{className:"tabular",children:Number.isNaN(p)?"—":il(p,n)},z))]})})]})}),c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.ltv,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.ltv===null?"—":il(m.metrics.ltv,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.ltvToCac,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.ltvToCac===null?"—":m.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&c.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:m===null?w:c.jsxs("dl",{className:"summary-rows",children:[c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.summary.runway,n)}),c.jsx("dd",{className:"tabular",children:m.metrics.runwayMonths>0?b(x.summary.months,n).replace("{n}",Tr(m.metrics.runwayMonths,n)):b(x.summary.never,n)})]}),c.jsxs("div",{className:"summary-row",children:[c.jsx("dt",{children:b(x.reportMetrics.peakFunding,n)}),c.jsx("dd",{className:"tabular",children:il(m.metrics.peakFunding,n)})]})]})}),g&&c.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[c.jsx("h2",{children:b(x.reporting.driversHeading,n)}),f.length===0?c.jsx("p",{children:b(x.reporting.noDrivers,n)}):c.jsx("div",{className:"wide-scroll",children:c.jsxs("table",{className:"md-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{scope:"col",children:b(x.form.driverLabel,n)}),c.jsx("th",{scope:"col",children:b(x.summary.year,n)})]})}),c.jsx("tbody",{children:f.map(p=>c.jsxs("tr",{children:[c.jsx("th",{scope:"row",children:b(p.label,n)}),c.jsx("td",{className:"tabular",children:n5(e.values[p.id],n)})]},p.id))})]})})]})]}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:b(x.home.footer,n)})})]})}function n5(e,n){return typeof e=="number"?Tr(e,n):String(e)}function t5(){const[e,n]=$.useState(null),[t,a]=$.useState(null),[r,l]=$.useState(null),[u,f]=$.useState(null),[m,g]=$.useState(void 0),S=()=>{(async()=>{const k=await ra(ku);(k==null?void 0:k.blob)!==void 0&&typeof URL.createObjectURL=="function"?g(URL.createObjectURL(k.blob)):g(void 0)})()},[w,p]=$.useState(void 0),[z,A]=$.useState([]),[D,Q]=$.useState(()=>IE()),_=k=>{Q(k),Fv(k),r!==null&&qE(r,k)},C="bp-session-v1",N=k=>(async()=>{try{l(k);const F=await _i(k),xe=(F==null?void 0:F.role)==="admin";f(xe?"admin":"user"),p(F==null?void 0:F.company),(F==null?void 0:F.lang)!==void 0&&F.lang!==D&&(Q(F.lang),Fv(F.lang)),await UE();const ln=(await Ma()).filter(hn=>hn.savedAt!==void 0&&(!hn.owner||hn.owner===k))[0]??await yf(b(x.brand,(F==null?void 0:F.lang)??D),k,(F==null?void 0:F.company)!==void 0?F.company:void 0);n(ln),A(await Ma()),Me(),S(),Z(xe?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(C,JSON.stringify({username:k}))}catch(F){a(F instanceof Error?F.message:String(F))}})(),M=$.useRef(!1);$.useEffect(()=>{M.current||(M.current=!0,(async()=>{const k=localStorage.getItem(C);if(k===null)return;let F="";try{F=JSON.parse(k).username??""}catch{localStorage.removeItem(C);return}if(F===""){localStorage.removeItem(C);return}if(await _i(F)===void 0){localStorage.removeItem(C);return}await N(F)})())},[]);const X=()=>{localStorage.removeItem(C),l(null),f(null),Z({kind:"menu"})},[J,Z]=$.useState({kind:"menu"}),[te,we]=$.useState({intro:!1,modules:{},handouts:{}}),oe=async()=>{const k=await ra(Ug)!==void 0,F={};for(const ze of os)F[ze.id]=await ra(Hg(ze.id))!==void 0;const xe={};for(const ze of os)xe[ze.id]=await ra(Pi(ze.id))!==void 0;return{intro:k,modules:F,handouts:xe}},Me=()=>{oe().then(we)},[Ue,He]=$.useState(void 0),en=()=>{So("disclaimer").then(He)},Gn=k=>{(async()=>{const F=await ra(k);F!==void 0&&Lg(F)})()},ne=k=>{(async()=>{const F=await ra(Pi(k));if((F==null?void 0:F.blob)!==void 0&&typeof URL.createObjectURL=="function"){const xe=URL.createObjectURL(F.blob),ze=document.createElement("a");ze.href=xe,ze.download=`${k}.pdf`,document.body.appendChild(ze),ze.click(),ze.remove(),URL.revokeObjectURL(xe)}})()},pe=()=>{Me(),en(),S(),(async()=>{if(r!==null){const k=await _i(r);p(k==null?void 0:k.company)}})()};return $.useEffect(()=>{Me(),en(),S()},[]),J.kind==="admin"?c.jsx(KT,{lang:D,onBack:()=>Z({kind:"menu"}),onChanged:pe,onLogout:X}):r===null?c.jsx(PE,{lang:D,logoUrl:m,onSignedIn:k=>{N(k)}}):t!==null?c.jsxs("div",{className:"shell",children:[c.jsx("main",{className:"shell-main",children:c.jsx("p",{className:"msg-error",role:"alert",children:t})}),c.jsx("footer",{className:"shell-footer",children:c.jsx("span",{children:x.localFirst.zh})})]}):e===null?c.jsx("div",{className:"shell",children:c.jsx("main",{className:"shell-main",children:c.jsx("p",{role:"status","aria-live":"polite",children:x.summary.computing.zh})})}):J.kind==="wizard"?c.jsx(Xz,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:J.target.session,initialUnit:J.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},onSave:k=>{(async()=>{const F=await i0(e.id,k!==void 0?{preparedByName:k.preparedByName,preparedByTitle:k.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});F!==void 0&&n(F)})()},onSaveAs:k=>{(async()=>{const F=await RE(e,k);A(await Ma()),n(F)})()},onExit:()=>{(async()=>{const k=await Ku(e.id);k!==void 0&&n(k),Z({kind:"menu"})})()},onJump:k=>{(async()=>{const F=await Ku(e.id);F!==void 0&&n(F),Z({kind:"wizard",target:k})})()},lang:D,onLangChange:_,onLogout:X},`${String(J.target.session)}:${String(J.target.unitIndex)}`):J.kind==="simulation"||J.kind==="reporting"?J.kind==="simulation"?c.jsx(Wz,{values:e.values,lang:D,onBack:()=>Z({kind:"menu"}),onLogout:X}):c.jsx(e5,{plan:e,lang:D,section:J.section,onBack:()=>Z({kind:"menu"}),onLogout:X}):c.jsx(YT,{progress:e.tutorialProgress,values:e.values,lang:D,onLangChange:_,companyName:w,userName:r??"",isAdmin:u==="admin",logoUrl:m,onOpenItem:k=>Z({kind:"wizard",target:k}),onOpenTool:k=>Z({kind:k}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:z.filter(k=>k.savedAt!==void 0&&(!k.owner||k.owner===r)).map(k=>({id:k.id,name:k.name,version:k.version,updatedAt:k.updatedAt,versionFamilyId:k.versionFamilyId,versionNote:k.versionNote,preparedByName:k.preparedByName})),onLogout:X,onSwitchPlan:k=>{(async()=>{const F=await Ku(k);F!==void 0&&n(F)})()},onNewPlan:k=>{(async()=>{const F=r!==null?await _i(r):void 0,xe=await yf(k.name,r??void 0,F==null?void 0:F.company,{version:k.version.trim()!==""?k.version.trim():"0.0",versionNote:k.usage,preparedByName:k.completedBy,saved:!0});A(await Ma()),n(xe)})()},onDeletePlan:(k,F)=>(async()=>{if(!await Pg(r??"",F))return!1;const ze=(e==null?void 0:e.id)===k;await ME(k);const ln=await Ma();if(A(ln),ze){const on=ln.filter(an=>an.savedAt!==void 0&&(!an.owner||an.owner===r))[0]??await yf(b(x.brand,D),r??void 0,w!==void 0&&w!==""?w:void 0);n(on)}return!0})(),mediaHasVideo:te,onPlayVideo:Gn,mediaHasHandout:te.handouts,onOpenHandout:ne,onOpenAdmin:()=>Z({kind:"admin"}),onOpenReport:k=>Z({kind:"reporting",section:k}),disclaimer:Ue})}typeof document<"u"&&f3(s3,document);const l2=document.getElementById("root");if(l2===null)throw new Error("main: #root is missing from index.html");i3.createRoot(l2).render(c.jsx($.StrictMode,{children:c.jsx(t5,{})}));
