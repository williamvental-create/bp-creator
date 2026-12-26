var mx=Object.defineProperty;var px=(e,n,t)=>n in e?mx(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Ti=(e,n,t)=>px(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var jm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function vx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Xv={exports:{}},gc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yx=Symbol.for("react.transitional.element"),gx=Symbol.for("react.fragment");function Fv(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:yx,type:e,key:a,ref:n!==void 0?n:null,props:t}}gc.Fragment=gx;gc.jsx=Fv;gc.jsxs=Fv;Xv.exports=gc;var u=Xv.exports,Wv={exports:{}},Oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mh=Symbol.for("react.transitional.element"),bx=Symbol.for("react.portal"),xx=Symbol.for("react.fragment"),Sx=Symbol.for("react.strict_mode"),wx=Symbol.for("react.profiler"),Tx=Symbol.for("react.consumer"),Ex=Symbol.for("react.context"),zx=Symbol.for("react.forward_ref"),Cx=Symbol.for("react.suspense"),Nx=Symbol.for("react.memo"),Jv=Symbol.for("react.lazy"),_x=Symbol.for("react.activity"),jx=Symbol.for("react.view_transition"),Om=Symbol.iterator;function Ox(e){return e===null||typeof e!="object"?null:(e=Om&&e[Om]||e["@@iterator"],typeof e=="function"?e:null)}var ey={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ny=Object.assign,ty={};function Sl(e,n,t){this.props=e,this.context=n,this.refs=ty,this.updater=t||ey}Sl.prototype.isReactComponent={};Sl.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Sl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ay(){}ay.prototype=Sl.prototype;function Bh(e,n,t){this.props=e,this.context=n,this.refs=ty,this.updater=t||ey}var Uh=Bh.prototype=new ay;Uh.constructor=Bh;ny(Uh,Sl.prototype);Uh.isPureReactComponent=!0;var Am=Array.isArray;function pf(){}var cn={H:null,A:null,T:null,S:null},ry=Object.prototype.hasOwnProperty;function Hh(e,n,t){var a=t.ref;return{$$typeof:Mh,type:e,key:n,ref:a!==void 0?a:null,props:t}}function Ax(e,n){return Hh(e.type,n,e.props)}function Lh(e){return typeof e=="object"&&e!==null&&e.$$typeof===Mh}function Dx(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Dm=/\/+/g;function zd(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Dx(""+e.key):n.toString(36)}function Rx(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(pf,pf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Oi(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Mh:case bx:o=!0;break;case Jv:return o=e._init,Oi(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+zd(e,0):a,Am(r)?(t="",o!=null&&(t=o.replace(Dm,"$&/")+"/"),Oi(r,n,t,"",function(p){return p})):r!=null&&(Lh(r)&&(r=Ax(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Dm,"$&/")+"/")+o)),n.push(r)),1;o=0;var d=a===""?".":a+":";if(Am(e))for(var m=0;m<e.length;m++)a=e[m],i=d+zd(a,m),o+=Oi(a,n,t,i,r);else if(m=Ox(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,i=d+zd(a,m++),o+=Oi(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Oi(Rx(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function Bo(e,n,t){if(e==null)return e;var a=[],r=0;return Oi(e,a,"","",function(i){return n.call(t,i,r++)}),a}function Mx(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Rm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function iy(e){var n=cn.T,t={};t.types=n!==null?n.types:null,cn.T=t;try{var a=e(),r=cn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(pf,Rm)}catch(i){Rm(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),cn.T=n}}function ly(e){var n=cn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else iy(ly.bind(null,e))}var Bx={map:Bo,forEach:function(e,n,t){Bo(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Bo(e,function(){n++}),n},toArray:function(e){return Bo(e,function(n){return n})||[]},only:function(e){if(!Lh(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Oe.Activity=_x;Oe.Children=Bx;Oe.Component=Sl;Oe.Fragment=xx;Oe.Profiler=wx;Oe.PureComponent=Bh;Oe.StrictMode=Sx;Oe.Suspense=Cx;Oe.ViewTransition=jx;Oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=cn;Oe.__COMPILER_RUNTIME={__proto__:null,c:function(e){return cn.H.useMemoCache(e)}};Oe.addTransitionType=ly;Oe.cache=function(e){return function(){return e.apply(null,arguments)}};Oe.cacheSignal=function(){return null};Oe.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=ny({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!ry.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var o=Array(i),d=0;d<i;d++)o[d]=arguments[d+2];a.children=o}return Hh(e.type,r,a)};Oe.createContext=function(e){return e={$$typeof:Ex,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Tx,_context:e},e};Oe.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)ry.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var d=Array(o),m=0;m<o;m++)d[m]=arguments[m+2];r.children=d}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return Hh(e,i,r)};Oe.createRef=function(){return{current:null}};Oe.forwardRef=function(e){return{$$typeof:zx,render:e}};Oe.isValidElement=Lh;Oe.lazy=function(e){return{$$typeof:Jv,_payload:{_status:-1,_result:e},_init:Mx}};Oe.memo=function(e,n){return{$$typeof:Nx,type:e,compare:n===void 0?null:n}};Oe.startTransition=iy;Oe.unstable_useCacheRefresh=function(){return cn.H.useCacheRefresh()};Oe.use=function(e){return cn.H.use(e)};Oe.useActionState=function(e,n,t){return cn.H.useActionState(e,n,t)};Oe.useCallback=function(e,n){return cn.H.useCallback(e,n)};Oe.useContext=function(e){return cn.H.useContext(e)};Oe.useDebugValue=function(){};Oe.useDeferredValue=function(e,n){return cn.H.useDeferredValue(e,n)};Oe.useEffect=function(e,n){return cn.H.useEffect(e,n)};Oe.useEffectEvent=function(e){return cn.H.useEffectEvent(e)};Oe.useId=function(){return cn.H.useId()};Oe.useImperativeHandle=function(e,n,t){return cn.H.useImperativeHandle(e,n,t)};Oe.useInsertionEffect=function(e,n){return cn.H.useInsertionEffect(e,n)};Oe.useLayoutEffect=function(e,n){return cn.H.useLayoutEffect(e,n)};Oe.useMemo=function(e,n){return cn.H.useMemo(e,n)};Oe.useOptimistic=function(e,n){return cn.H.useOptimistic(e,n)};Oe.useReducer=function(e,n,t){return cn.H.useReducer(e,n,t)};Oe.useRef=function(e){return cn.H.useRef(e)};Oe.useState=function(e){return cn.H.useState(e)};Oe.useSyncExternalStore=function(e,n,t){return cn.H.useSyncExternalStore(e,n,t)};Oe.useTransition=function(){return cn.H.useTransition()};Oe.version="19.3.1";Wv.exports=Oe;var q=Wv.exports,sy={exports:{}},bc={},oy={exports:{}},uy={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(ne,ve){var X=ne.length;ne.push(ve);e:for(;0<X;){var de=X-1>>>1,$=ne[de];if(0<r($,ve))ne[de]=ve,ne[X]=$,X=de;else break e}}function t(ne){return ne.length===0?null:ne[0]}function a(ne){if(ne.length===0)return null;var ve=ne[0],X=ne.pop();if(X!==ve){ne[0]=X;e:for(var de=0,$=ne.length,ae=$>>>1;de<ae;){var xe=2*(de+1)-1,$e=ne[xe],en=xe+1,Xe=ne[en];if(0>r($e,X))en<$&&0>r(Xe,$e)?(ne[de]=Xe,ne[en]=X,de=en):(ne[de]=$e,ne[xe]=X,de=xe);else if(en<$&&0>r(Xe,X))ne[de]=Xe,ne[en]=X,de=en;else break e}}return ve}function r(ne,ve){var X=ne.sortIndex-ve.sortIndex;return X!==0?X:ne.id-ve.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,d=o.now();e.unstable_now=function(){return o.now()-d}}var m=[],p=[],b=1,E=null,S=3,w=!1,T=!1,O=!1,H=!1,_=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;function D(ne){for(var ve=t(p);ve!==null;){if(ve.callback===null)a(p);else if(ve.startTime<=ne)a(p),ve.sortIndex=ve.expirationTime,n(m,ve);else break;ve=t(p)}}function V(ne){if(O=!1,D(ne),!T)if(t(m)!==null)T=!0,F||(F=!0,Re());else{var ve=t(p);ve!==null&&hn(V,ve.startTime-ne)}}var F=!1,J=-1,te=5,he=-1;function ce(){return H?!0:!(e.unstable_now()-he<te)}function Ie(){if(H=!1,F){var ne=e.unstable_now();he=ne;var ve=!0;try{e:{T=!1,O&&(O=!1,N(J),J=-1),w=!0;var X=S;try{n:{for(D(ne),E=t(m);E!==null&&!(E.expirationTime>ne&&ce());){var de=E.callback;if(typeof de=="function"){E.callback=null,S=E.priorityLevel;var $=de(E.expirationTime<=ne);if(ne=e.unstable_now(),typeof $=="function"){E.callback=$,D(ne),ve=!0;break n}E===t(m)&&a(m),D(ne)}else a(m);E=t(m)}if(E!==null)ve=!0;else{var ae=t(p);ae!==null&&hn(V,ae.startTime-ne),ve=!1}}break e}finally{E=null,S=X,w=!1}ve=void 0}}finally{ve?Re():F=!1}}}var Re;if(typeof A=="function")Re=function(){A(Ie)};else if(typeof MessageChannel<"u"){var fn=new MessageChannel,Ye=fn.port2;fn.port1.onmessage=Ie,Re=function(){Ye.postMessage(null)}}else Re=function(){_(Ie,0)};function hn(ne,ve){J=_(function(){ne(e.unstable_now())},ve)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ne){ne.callback=null},e.unstable_forceFrameRate=function(ne){0>ne||125<ne?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<ne?Math.floor(1e3/ne):5},e.unstable_getCurrentPriorityLevel=function(){return S},e.unstable_next=function(ne){switch(S){case 1:case 2:case 3:var ve=3;break;default:ve=S}var X=S;S=ve;try{return ne()}finally{S=X}},e.unstable_requestPaint=function(){H=!0},e.unstable_runWithPriority=function(ne,ve){switch(ne){case 1:case 2:case 3:case 4:case 5:break;default:ne=3}var X=S;S=ne;try{return ve()}finally{S=X}},e.unstable_scheduleCallback=function(ne,ve,X){var de=e.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?de+X:de):X=de,ne){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=X+$,ne={id:b++,callback:ve,priorityLevel:ne,startTime:X,expirationTime:$,sortIndex:-1},X>de?(ne.sortIndex=X,n(p,ne),t(m)===null&&ne===t(p)&&(O?(N(J),J=-1):O=!0,hn(V,X-de))):(ne.sortIndex=$,n(m,ne),T||w||(T=!0,F||(F=!0,Re()))),ne},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(ne){var ve=S;return function(){var X=S;S=ve;try{return ne.apply(this,arguments)}finally{S=X}}}})(uy);oy.exports=uy;var Ux=oy.exports,cy={exports:{}},Zn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hx=q;function dy(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ga(){}var rt={d:{f:Ga,r:function(){throw Error(dy(522))},D:Ga,C:Ga,L:Ga,m:Ga,X:Ga,S:Ga,M:Ga},p:0,findDOMNode:null},Lx=Symbol.for("react.portal"),kx=Symbol.for("react.recoverable"),Mm=Symbol.for("react.optimistic_key");function Yx(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Lx,key:a==null?null:a===Mm?Mm:""+a,children:e,containerInfo:n,implementation:t}}var os=Hx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function xc(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Zn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=rt;Zn.browser=function(e){return{$$typeof:kx,_reason:e}};Zn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(dy(299));return Yx(e,n,null,t)};Zn.flushSync=function(e){var n=os.T,t=rt.p;try{if(os.T=null,rt.p=2,e)return e()}finally{os.T=n,rt.p=t,rt.d.f()}};Zn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,rt.d.C(e,n))};Zn.prefetchDNS=function(e){typeof e=="string"&&rt.d.D(e)};Zn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=xc(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?rt.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&rt.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Zn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=xc(n.as,n.crossOrigin);rt.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&rt.d.M(e)};Zn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=xc(t,n.crossOrigin);rt.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Zn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=xc(n.as,n.crossOrigin);rt.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else rt.d.m(e)};Zn.requestFormReset=function(e){rt.d.r(e)};Zn.unstable_batchedUpdates=function(e,n){return e(n)};Zn.useFormState=function(e,n,t){return os.H.useFormState(e,n,t)};Zn.useFormStatus=function(){return os.H.useHostTransitionStatus()};Zn.version="19.3.1";function fy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fy)}catch(e){console.error(e)}}fy(),cy.exports=Zn;var qx=cy.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dn=Ux,hy=q,Px=qx;function I(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function my(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ks(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function py(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function vy(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Bm(e){if(Ks(e)!==e)throw Error(I(188))}function Kx(e){var n=e.alternate;if(!n){if(n=Ks(e),n===null)throw Error(I(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return Bm(r),e;if(i===a)return Bm(r),n;i=i.sibling}throw Error(I(188))}if(t.return!==a.return)t=r,a=i;else{for(var o=!1,d=r.child;d;){if(d===t){o=!0,t=r,a=i;break}if(d===a){o=!0,a=r,t=i;break}d=d.sibling}if(!o){for(d=i.child;d;){if(d===t){o=!0,t=i,a=r;break}if(d===a){o=!0,a=i,t=r;break}d=d.sibling}if(!o)throw Error(I(189))}}if(t.alternate!==a)throw Error(I(190))}if(t.tag!==3)throw Error(I(188));return t.stateNode.current===t?e:n}function yy(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=yy(e),n!==null)return n;e=e.sibling}return null}function mt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&mt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function ci(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Um(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function gy(e){var n=[null,null],t=ci(e);return t===null||by(n,e,t.child,{foundSelf:!1}),n}function by(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&by(e,n,t.child,a))return!0;t=t.sibling}return!1}function An(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(I(559))}}var Bi=null,vf=null;function $x(e,n,t){return e===t?!0:e===n?(Bi=e,!0):!1}function Vx(e,n,t){return e===t?(vf=e,!1):e===n?(vf!==null&&(Bi=e),!0):!1}function Hm(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function yf(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var an=Object.assign,Ix=Symbol.for("react.element"),Uo=Symbol.for("react.transitional.element"),es=Symbol.for("react.portal"),Ui=Symbol.for("react.fragment"),xy=Symbol.for("react.strict_mode"),gf=Symbol.for("react.profiler"),Sy=Symbol.for("react.consumer"),ca=Symbol.for("react.context"),kh=Symbol.for("react.forward_ref"),bf=Symbol.for("react.suspense"),xf=Symbol.for("react.suspense_list"),Yh=Symbol.for("react.memo"),Fa=Symbol.for("react.lazy"),Sf=Symbol.for("react.activity"),Gx=Symbol.for("react.legacy_hidden"),Qx=Symbol.for("react.memo_cache_sentinel"),wf=Symbol.for("react.view_transition"),Zx=Symbol.for("react.recoverable"),Lm=Symbol.iterator;function Pl(e){return e===null||typeof e!="object"?null:(e=Lm&&e[Lm]||e["@@iterator"],typeof e=="function"?e:null)}var Xx=Symbol.for("react.client.reference");function Tf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Xx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ui:return"Fragment";case gf:return"Profiler";case xy:return"StrictMode";case bf:return"Suspense";case xf:return"SuspenseList";case Sf:return"Activity";case wf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case es:return"Portal";case ca:return e.displayName||"Context";case Sy:return(e._context.displayName||"Context")+".Consumer";case kh:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Yh:return n=e.displayName||null,n!==null?n:Tf(e.type)||"Memo";case Fa:n=e._payload,e=e._init;try{return Tf(e(n))}catch{}}return null}var ns=Array.isArray,Ne=hy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe=Px.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ir={pending:!1,data:null,method:null,action:null},Ef=[],Hi=-1;function ya(e){return{current:e}}function Pn(e){0>Hi||(e.current=Ef[Hi],Ef[Hi]=null,Hi--)}function dn(e,n){Hi++,Ef[Hi]=e.current,e.current=n}var ma=ya(null),Es=ya(null),lr=ya(null),Mu=ya(null);function Bu(e,n){switch(dn(lr,n),dn(Es,e),dn(ma,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Fp(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Fp(n),e=Kg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Pn(ma),dn(ma,e)}function il(){Pn(ma),Pn(Es),Pn(lr)}function zf(e){var n=e.memoizedState;n!==null&&(pl._currentValue=n.memoizedState,dn(Mu,e)),n=ma.current;var t=Kg(n,e.type);n!==t&&(dn(Es,e),dn(ma,t))}function Uu(e){Es.current===e&&(Pn(ma),Pn(Es)),Mu.current===e&&(Pn(Mu),pl._currentValue=Ir)}var Cd,km;function Za(e){if(Cd===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Cd=n&&n[1]||"",km=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Cd+e+km}var Nd=!1;function _d(e,n){if(!e||Nd)return"";Nd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(T){var S=T}Reflect.construct(e,[],E)}else{try{E.call()}catch(T){S=T}E=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),E=!0,new e}finally{E&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(T){S=T}(E=e())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(T){if(T&&S&&typeof T.stack=="string")return[T.stack,S.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],d=i[1];if(o&&d){var m=o.split(`
`),p=d.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<p.length&&!p[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===p.length)for(a=m.length-1,r=p.length-1;1<=a&&0<=r&&m[a]!==p[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==p[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==p[r]){var b=`
`+m[a].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=a&&0<=r);break}}}finally{Nd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Za(t):""}function Fx(e,n){switch(e.tag){case 26:case 27:case 5:return Za(e.type);case 16:return Za("Lazy");case 13:return e.child!==n&&n!==null?Za("Suspense Fallback"):Za("Suspense");case 19:return Za("SuspenseList");case 0:case 15:return _d(e.type,!1);case 11:return _d(e.type.render,!1);case 1:return _d(e.type,!0);case 31:return Za("Activity");case 30:return Za("ViewTransition");default:return""}}function Ym(e){try{var n="",t=null;do n+=Fx(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Cf=Object.prototype.hasOwnProperty,qh=Dn.unstable_scheduleCallback,jd=Dn.unstable_cancelCallback,Wx=Dn.unstable_shouldYield,Jx=Dn.unstable_requestPaint,Ct=Dn.unstable_now,eS=Dn.unstable_getCurrentPriorityLevel,wy=Dn.unstable_ImmediatePriority,Ty=Dn.unstable_UserBlockingPriority,Hu=Dn.unstable_NormalPriority,nS=Dn.unstable_LowPriority,Ey=Dn.unstable_IdlePriority,tS=Dn.log,aS=Dn.unstable_setDisableYieldValue,$s=null,Nt=null;function er(e){if(typeof tS=="function"&&aS(e),Nt&&typeof Nt.setStrictMode=="function")try{Nt.setStrictMode($s,e)}catch{}}var _t=Math.clz32?Math.clz32:lS,rS=Math.log,iS=Math.LN2;function lS(e){return e>>>=0,e===0?32:31-(rS(e)/iS|0)|0}var Ho=256,Lo=262144,ko=4194304;function kr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Sc(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var d=a&134217727;return d!==0?(a=d&~i,a!==0?r=kr(a):(o&=d,o!==0?r=kr(o):t||(t=d&~e,t!==0&&(r=kr(t))))):(d=a&~i,d!==0?r=kr(d):o!==0?r=kr(o):t||(t=a&~e,t!==0&&(r=kr(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function Vs(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function zy(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-_t(t),r=1<<a;n|=e[a],t&=~r}return n}function sS(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cy(){var e=ko;return ko<<=1,!(ko&62914560)&&(ko=4194304),e}function Od(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Is(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function oS(e,n,t,a,r,i){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var d=e.entanglements,m=e.expirationTimes,p=e.hiddenUpdates;for(t=o&~t;0<t;){var b=31-_t(t),E=1<<b;d[b]=0,m[b]=-1;var S=p[b];if(S!==null)for(p[b]=null,b=0;b<S.length;b++){var w=S[b];w!==null&&(w.lane&=-536870913)}t&=~E}a!==0&&Ny(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~n))}function Ny(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-_t(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function _y(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-_t(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function jy(e,n){var t=n&-n;return t=t&42?1:Ph(t),t&(e.suspendedLanes|n)?0:t}function Ph(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Kh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Oy(){var e=Qe.p;return e!==0?e:(e=window.event,e===void 0?32:c2(e.type))}function qm(e,n){var t=Qe.p;try{return Qe.p=e,n()}finally{Qe.p=t}}var Ha=Math.random().toString(36).slice(2),Yn="__reactFiber$"+Ha,pt="__reactProps$"+Ha,wl="__reactContainer$"+Ha,Pm="__reactEvents$"+Ha,uS="__reactListeners$"+Ha,cS="__reactHandles$"+Ha,Km="__reactResources$"+Ha,Gs="__reactMarker$"+Ha,Lu="__reactLoad$"+Ha;function wc(e){delete e[Yn],delete e[pt],delete e[uS],delete e[cS]}function Pr(e){var n;if(n=e[Yn])return n;for(var t=e.parentNode;t;){if(n=t[wl]||t[Yn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=iv(e);e!==null;){if(t=e[Yn])return t;e=iv(e)}return n}e=t,t=e.parentNode}return null}function Tl(e){if(e=e[Yn]||e[wl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ts(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(I(33))}function Zi(e){var n=e[Km];return n||(n=e[Km]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Un(e){e[Gs]=!0}function Ay(e){e[Lu]=void 0}var Dy=new Set,Ry={};function di(e,n){ll(e,n),ll(e+"Capture",n)}function ll(e,n){for(Ry[e]=n,e=0;e<n.length;e++)Dy.add(n[e])}var dS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$m={},Vm={};function fS(e){return Cf.call(Vm,e)?!0:Cf.call($m,e)?!1:dS.test(e)?Vm[e]=!0:($m[e]=!0,!1)}var Ve=!1;function Im(){var e=Ve;return Ve=!1,e}function lu(e,n,t){if(fS(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Yo(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Ta(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function wt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function My(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function hS(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Nf(e){if(!e._valueTracker){var n=My(e)?"checked":"value";e._valueTracker=hS(e,n,""+e[n])}}function By(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=My(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var mS=/[\n"\\]/g;function Yt(e){return e.replace(mS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function _f(e,n,t,a,r,i,o,d){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wt(n)):e.value!==""+wt(n)&&(e.value=""+wt(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?Ad(e,wt(e.value)):Ad(e,wt(n)):t!=null?Ad(e,wt(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+wt(d):e.removeAttribute("name")}function Uy(e,n,t,a,r,i,o,d){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){Nf(e);return}t=t!=null?""+wt(t):"",n=n!=null?""+wt(n):t,d||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=d?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Nf(e)}function Ad(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Xi(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+wt(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Hy(e,n,t){if(n!=null&&(n=""+wt(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+wt(t):""}function Ly(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(I(92));if(ns(a)){if(1<a.length)throw Error(I(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=wt(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Nf(e)}function sl(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var pS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gm(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||pS.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function ky(e,n,t){if(n!=null&&typeof n!="object")throw Error(I(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ve=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(Gm(e,r,a),Ve=!0)}else for(var i in n)n.hasOwnProperty(i)&&Gm(e,i,n[i])}function $h(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function su(e){return yS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function da(){}var jf=null;function Vh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Li=null,Fi=null;function Qm(e){var n=Tl(e);if(n&&(e=n.stateNode)){var t=e[pt]||null;e:switch(e=n.stateNode,n.type){case"input":if(_f(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Yt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[pt]||null;if(!r)throw Error(I(90));_f(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&By(a)}break e;case"textarea":Hy(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Xi(e,!!t.multiple,n,!1)}}}var Dd=!1;function Yy(e,n,t){if(Dd)return e(n,t);Dd=!0;try{var a=e(n);return a}finally{if(Dd=!1,(Li!==null||Fi!==null)&&(Uc(),Li&&(n=Li,e=Fi,Fi=Li=null,Qm(n),e)))for(n=0;n<e.length;n++)Qm(e[n])}}function zs(e,n){var t=e.stateNode;if(t===null)return null;var a=t[pt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(I(231,n,typeof t));return t}var Aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Of=!1;if(Aa)try{var Kl={};Object.defineProperty(Kl,"passive",{get:function(){Of=!0}}),window.addEventListener("test",Kl,Kl),window.removeEventListener("test",Kl,Kl)}catch{Of=!1}var nr=null,Ih=null,ou=null;function qy(){if(ou)return ou;var e,n=Ih,t=n.length,a,r="value"in nr?nr.value:nr.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[i-a];a++);return ou=r.slice(e,1<a?1-a:void 0)}function uu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function qo(){return!0}function Zm(){return!1}function it(e){function n(t,a,r,i,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(t=e[d],this[d]=t?t(i):i[d]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?qo:Zm,this.isPropagationStopped=Zm,this}return an(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=qo)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=qo)},persist:function(){},isPersistent:qo}),n}var Tr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Tc=it(Tr),Qs=an({},Tr,{view:0,detail:0}),gS=it(Qs),Rd,Md,$l,Ec=an({},Qs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==$l&&($l&&e.type==="mousemove"?(Rd=e.screenX-$l.screenX,Md=e.screenY-$l.screenY):Md=Rd=0,$l=e),Rd)},movementY:function(e){return"movementY"in e?e.movementY:Md}}),Xm=it(Ec),bS=an({},Ec,{dataTransfer:0}),xS=it(bS),SS=an({},Qs,{relatedTarget:0}),Bd=it(SS),wS=an({},Tr,{animationName:0,elapsedTime:0,pseudoElement:0}),TS=it(wS),ES=an({},Tr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),zS=it(ES),CS=an({},Tr,{data:0}),Fm=it(CS),NS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_S={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function OS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=jS[e])?!!n[e]:!1}function Gh(){return OS}var AS=an({},Qs,{key:function(e){if(e.key){var n=NS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=uu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_S[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gh,charCode:function(e){return e.type==="keypress"?uu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?uu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),DS=it(AS),RS=an({},Ec,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wm=it(RS),MS=an({},Tr,{submitter:0}),BS=it(MS),US=an({},Qs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gh}),HS=it(US),LS=an({},Tr,{propertyName:0,elapsedTime:0,pseudoElement:0}),kS=it(LS),YS=an({},Ec,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),qS=it(YS),PS=an({},Tr,{newState:0,oldState:0,source:0}),KS=it(PS),$S=[9,13,27,32],Qh=Aa&&"CompositionEvent"in window,us=null;Aa&&"documentMode"in document&&(us=document.documentMode);var VS=Aa&&"TextEvent"in window&&!us,Py=Aa&&(!Qh||us&&8<us&&11>=us),Jm=" ",ep=!1;function Ky(e,n){switch(e){case"keyup":return $S.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $y(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ki=!1;function IS(e,n){switch(e){case"compositionend":return $y(n);case"keypress":return n.which!==32?null:(ep=!0,Jm);case"textInput":return e=n.data,e===Jm&&ep?null:e;default:return null}}function GS(e,n){if(ki)return e==="compositionend"||!Qh&&Ky(e,n)?(e=qy(),ou=Ih=nr=null,ki=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Py&&n.locale!=="ko"?null:n.data;default:return null}}var QS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function np(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!QS[e.type]:n==="textarea"}function Vy(e,n,t,a){Li?Fi?Fi.push(a):Fi=[a]:Li=a,n=lc(n,"onChange"),0<n.length&&(t=new Tc("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var cs=null,Cs=null;function ZS(e){Yg(e,0)}function zc(e){var n=ts(e);if(By(n))return e}function tp(e,n){if(e==="change")return n}var Iy=!1;if(Aa){var Ud;if(Aa){var Hd="oninput"in document;if(!Hd){var ap=document.createElement("div");ap.setAttribute("oninput","return;"),Hd=typeof ap.oninput=="function"}Ud=Hd}else Ud=!1;Iy=Ud&&(!document.documentMode||9<document.documentMode)}function rp(){cs&&(cs.detachEvent("onpropertychange",Gy),Cs=cs=null)}function Gy(e){if(e.propertyName==="value"&&zc(Cs)){var n=[];Vy(n,Cs,e,Vh(e)),Yy(ZS,n)}}function XS(e,n,t){e==="focusin"?(rp(),cs=n,Cs=t,cs.attachEvent("onpropertychange",Gy)):e==="focusout"&&rp()}function FS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zc(Cs)}function WS(e,n){if(e==="click")return zc(n)}function JS(e,n){if(e==="input"||e==="change")return zc(n)}function ew(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ot=typeof Object.is=="function"?Object.is:ew;function Ns(e,n){if(Ot(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!Cf.call(n,r)||!Ot(e[r],n[r]))return!1}return!0}function Af(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function ip(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lp(e,n){var t=ip(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=ip(t)}}function Qy(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Qy(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Zy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Af(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Af(e.document)}return n}function Zh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var nw=Aa&&"documentMode"in document&&11>=document.documentMode,Yi=null,Df=null,ds=null,Rf=!1;function sp(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Rf||Yi==null||Yi!==Af(a)||(a=Yi,"selectionStart"in a&&Zh(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ds&&Ns(ds,a)||(ds=a,a=lc(Df,"onSelect"),0<a.length&&(n=new Tc("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Yi)))}function Mr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var qi={animationend:Mr("Animation","AnimationEnd"),animationiteration:Mr("Animation","AnimationIteration"),animationstart:Mr("Animation","AnimationStart"),transitionrun:Mr("Transition","TransitionRun"),transitionstart:Mr("Transition","TransitionStart"),transitioncancel:Mr("Transition","TransitionCancel"),transitionend:Mr("Transition","TransitionEnd")},Ld={},Xy={};Aa&&(Xy=document.createElement("div").style,"AnimationEvent"in window||(delete qi.animationend.animation,delete qi.animationiteration.animation,delete qi.animationstart.animation),"TransitionEvent"in window||delete qi.transitionend.transition);function fi(e){if(Ld[e])return Ld[e];if(!qi[e])return e;var n=qi[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Xy)return Ld[e]=n[t];return e}var Fy=fi("animationend"),Wy=fi("animationiteration"),Jy=fi("animationstart"),tw=fi("transitionrun"),aw=fi("transitionstart"),rw=fi("transitioncancel"),e1=fi("transitionend"),n1=new Map,Mf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Mf.push("scrollEnd");function ea(e,n){n1.set(e,n),di(n,[e])}var iw=0;function Da(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Jt.identifierPrefix;var t=iw++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function op(e){if(e==null||typeof e=="string")return e;var n=null,t=rl;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function La(e,n){return e=op(e),n=op(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var ku=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ht=[],Pi=0,Xh=0;function Cc(){for(var e=Pi,n=Xh=Pi=0;n<e;){var t=Ht[n];Ht[n++]=null;var a=Ht[n];Ht[n++]=null;var r=Ht[n];Ht[n++]=null;var i=Ht[n];if(Ht[n++]=null,a!==null&&r!==null){var o=a.pending;o===null?r.next=r:(r.next=o.next,o.next=r),a.pending=r}i!==0&&t1(t,r,i)}}function Nc(e,n,t,a){Ht[Pi++]=e,Ht[Pi++]=n,Ht[Pi++]=t,Ht[Pi++]=a,Xh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Fh(e,n,t,a){return Nc(e,n,t,a),Yu(e)}function hi(e,n){return Nc(e,null,null,n),Yu(e)}function t1(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-_t(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function Yu(e){if(50<Ss)throw Ss=0,bu=null,Error(I(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Ki={};function lw(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ft(e,n,t,a){return new lw(e,n,t,a)}function Wh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ja(e,n){var t=e.alternate;return t===null?(t=ft(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function a1(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function cu(e,n,t,a,r,i){var o=0;if(a=e,typeof a=="function")Wh(a)&&(o=1);else if(typeof a=="string")o=M3(e,t,ma.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Sf:return e=ft(31,t,n,r),e.elementType=Sf,e.lanes=i,e;case Ui:return Gr(t.children,r,i,n);case xy:o=8,r|=24;break;case gf:return e=ft(12,t,n,r|2),e.elementType=gf,e.lanes=i,e;case bf:return e=ft(13,t,n,r),e.elementType=bf,e.lanes=i,e;case xf:return e=ft(19,t,n,r),e.elementType=xf,e.lanes=i,e;case Gx:case wf:return e=r|32,e=ft(30,t,n,e),e.elementType=wf,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ca:o=10;break e;case Sy:o=9;break e;case kh:o=11;break e;case Yh:o=14;break e;case Fa:o=16,a=null;break e}o=29,t=Error(I(130,e===null?"null":typeof e,"")),a=null}return n=ft(o,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Gr(e,n,t,a){return e=ft(7,e,a,n),e.lanes=t,e}function kd(e,n,t){return e=ft(6,e,null,n),e.lanes=t,e}function r1(e){var n=ft(18,null,null,0);return n.stateNode=e,n}function Yd(e,n,t){return n=ft(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var up=new WeakMap;function qt(e,n){if(typeof e=="object"&&e!==null){var t=up.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Ym(n)},up.set(e,n),n)}return{value:e,source:n,stack:Ym(n)}}var $i=[],Vi=0,qu=null,_s=0,Lt=[],kt=0,vr=null,fa=1,ha="";function Ca(e,n){$i[Vi++]=_s,$i[Vi++]=qu,qu=e,_s=n}function i1(e,n,t){Lt[kt++]=fa,Lt[kt++]=ha,Lt[kt++]=vr,vr=e;var a=fa;e=ha;var r=32-_t(a)-1;a&=~(1<<r),t+=1;var i=32-_t(n)+r;if(30<i){var o=r-r%5;i=(a&(1<<o)-1).toString(32),a>>=o,r-=o,fa=1<<32-_t(n)+r|t<<r|a,ha=i+e}else fa=1<<i|t<<r|a,ha=e}function _c(e){e.return!==null&&(Ca(e,1),i1(e,1,0))}function Jh(e){for(;e===qu;)qu=$i[--Vi],$i[Vi]=null,_s=$i[--Vi],$i[Vi]=null;for(;e===vr;)vr=Lt[--kt],Lt[kt]=null,ha=Lt[--kt],Lt[kt]=null,fa=Lt[--kt],Lt[kt]=null}function l1(e,n){Lt[kt++]=fa,Lt[kt++]=ha,Lt[kt++]=vr,fa=n.id,ha=n.overflow,vr=e}var Hn=null,un=null,He=!1,sr=null,Pt=!1,Bf=Error(I(519));function yr(e){var n=Error(I(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw js(qt(n,e)),Bf}function cp(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Yn]=e,n[pt]=a,t){case"dialog":Le("cancel",n),Le("close",n);break;case"iframe":case"object":case"embed":Le("load",n);break;case"video":case"audio":for(t=0;t<Rs.length;t++)Le(Rs[t],n);break;case"source":Le("error",n);break;case"img":case"image":case"link":Le("error",n),Le("load",n);break;case"details":Le("toggle",n);break;case"input":Le("invalid",n),Uy(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Le("invalid",n);break;case"textarea":Le("invalid",n),Ly(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||Pg(n.textContent,t)?(a.popover!=null&&(Le("beforetoggle",n),Le("toggle",n)),a.onScroll!=null&&Le("scroll",n),a.onScrollEnd!=null&&Le("scrollend",n),a.onClick!=null&&(n.onclick=da),n=!0):n=!1,n||yr(e,!0)}function Pu(e){for(Hn=e.return;Hn;)switch(Hn.tag){case 5:case 31:case 13:Pt=!1;return;case 27:case 3:Pt=!0;return;default:Hn=Hn.return}}function Ei(e){if(e!==Hn)return!1;if(!He)return Pu(e),He=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||bh(e.type,e.memoizedProps)),t=!t),t&&un&&yr(e),Pu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));un=rv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(317));un=rv(e)}else n===27?(n=un,Er(e.type)?(e=Th,Th=null,un=e):un=n):un=Hn?Kt(e.stateNode.nextSibling):null;return!0}function ei(){un=Hn=null,He=!1}function qd(){var e=sr;return e!==null&&(ct===null?ct=e:ct.push.apply(ct,e),sr=null),e}function js(e){sr===null?sr=[e]:sr.push(e)}var Uf=ya(null),mi=null,Na=null;function tr(e,n,t){dn(Uf,n._currentValue),n._currentValue=t}function Oa(e){e._currentValue=Uf.current,Pn(Uf)}function du(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Hf(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var d=i;i=r;for(var m=0;m<n.length;m++)if(d.context===n[m]){i.lanes|=t,d=i.alternate,d!==null&&(d.lanes|=t),du(i.return,t,e),a||(o=null);break e}i=d.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(I(341));o.lanes|=t,i=o.alternate,i!==null&&(i.lanes|=t),du(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),du(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function ni(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(I(387));if(o=o.memoizedProps,o!==null){var d=r.type;Ot(r.pendingProps.value,o.value)||(e!==null?e.push(d):e=[d])}}else if(r===Mu.current){if(o=r.alternate,o===null)throw Error(I(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(pl):e=[pl])}r=r.return}return e!==null&&Hf(n,e,t,a),n.flags|=262144,e!==null}function Ku(e){for(e=e.firstContext;e!==null;){if(!Ot(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ti(e){mi=e,Na=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function qn(e){return s1(mi,e)}function Po(e,n){return mi===null&&ti(e),s1(e,n)}function s1(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Na===null){if(e===null)throw Error(I(308));Na=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Na=Na.next=n;return t}var sw=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},ow=Dn.unstable_scheduleCallback,uw=Dn.unstable_NormalPriority,Cn={$$typeof:ca,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function e0(){return{controller:new sw,data:new Map,refCount:0}}function Zs(e){e.refCount--,e.refCount===0&&ow(uw,function(){e.controller.abort()})}function dp(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var as=null;function cw(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var fs=null,Lf=0,ai=0,Wi=null;function dw(e,n){if(fs===null){var t=fs=[];Lf=0,ai=_0(),Wi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Lf++,n.then(fp,fp),n}function fp(){if(--Lf===0&&(as=null,fs!==null)){Wi!==null&&(Wi.status="fulfilled");var e=fs;fs=null,ai=0,Wi=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function fw(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var hp=Ne.S;Ne.S=function(e,n){if(zg=Ct(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&dw(e,n),as!==null)for(var t=fl;t!==null;)dp(t,as),t=t.next;if(t=e.types,t!==null){for(var a=fl;a!==null;)dp(a,t),a=a.next;if(ai!==0){a=as,a===null&&(a=as=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}hp!==null&&hp(e,n)};var Qr=ya(null);function n0(){var e=Qr.current;return e!==null?e:tn.pooledCache}function fu(e,n){n===null?dn(Qr,Qr.current):dn(Qr,n.pool)}function o1(){var e=n0();return e===null?null:{parent:Cn._currentValue,pool:e}}var El=Error(I(460)),t0=Error(I(474)),jc=Error(I(542)),$u={then:function(){}};function mp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function u1(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(da,da),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,vp(e),e===void 0&&!("reason"in n)?Error(I(600)):e;default:if(typeof n.status=="string")n.then(da,da);else{if(e=tn,e!==null&&100<e.shellSuspendCounter)throw Error(I(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,vp(e),e}throw Zr=n,El}}function Yr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Zr=t,El):t}}var Zr=null;function pp(){if(Zr===null)throw Error(I(459));var e=Zr;return Zr=null,e}function vp(e){if(e===El||e===jc)throw Error(I(483))}var Ji=null,Os=0;function Ko(e){var n=Os;return Os+=1,Ji===null&&(Ji=[]),u1(Ji,e,n)}function Qa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function $o(e,n){throw n.$$typeof===Ix?Error(I(525)):(e=Object.prototype.toString.call(n),Error(I(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function c1(e){function n(_,N){if(e){var A=_.deletions;A===null?(_.deletions=[N],_.flags|=16):A.push(N)}}function t(_,N){if(!e)return null;for(;N!==null;)n(_,N),N=N.sibling;return null}function a(_){for(var N=new Map;_!==null;)_.key===null?N.set(_.index,_):N.set(_.key,_),_=_.sibling;return N}function r(_,N){return _=ja(_,N),_.index=0,_.sibling=null,_}function i(_,N,A){return _.index=A,e?(A=_.alternate,A!==null?(A=A.index,A<N?(_.flags|=2,N):A):(_.flags|=134217730,N)):(_.flags|=1048576,N)}function o(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function d(_,N,A,D){return N===null||N.tag!==6?(N=kd(A,_.mode,D),N.return=_,N):(N=r(N,A),N.return=_,N)}function m(_,N,A,D){var V=A.type;return V===Ui?(_=b(_,N,A.props.children,D,A.key),Qa(_,A),_):N!==null&&(N.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Fa&&Yr(V)===N.type)?(N=r(N,A.props),Qa(N,A),N.return=_,N):(N=cu(A.type,A.key,A.props,null,_.mode,D),Qa(N,A),N.return=_,N)}function p(_,N,A,D){return N===null||N.tag!==4||N.stateNode.containerInfo!==A.containerInfo||N.stateNode.implementation!==A.implementation?(N=Yd(A,_.mode,D),N.return=_,N):(N=r(N,A.children||[]),N.return=_,N)}function b(_,N,A,D,V){return N===null||N.tag!==7?(N=Gr(A,_.mode,D,V),N.return=_,N):(N=r(N,A),N.return=_,N)}function E(_,N,A){if(typeof N=="string"&&N!==""||typeof N=="number"||typeof N=="bigint")return N=kd(""+N,_.mode,A),N.return=_,N;if(typeof N=="object"&&N!==null){switch(N.$$typeof){case Uo:return A=cu(N.type,N.key,N.props,null,_.mode,A),Qa(A,N),A.return=_,A;case es:return N=Yd(N,_.mode,A),N.return=_,N;case Fa:return N=Yr(N),E(_,N,A)}if(ns(N)||Pl(N))return N=Gr(N,_.mode,A,null),N.return=_,N;if(typeof N.then=="function")return E(_,Ko(N),A);if(N.$$typeof===ca)return E(_,Po(_,N),A);$o(_,N)}return null}function S(_,N,A,D){var V=N!==null?N.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return V!==null?null:d(_,N,""+A,D);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Uo:return A.key===V?m(_,N,A,D):null;case es:return A.key===V?p(_,N,A,D):null;case Fa:return A=Yr(A),S(_,N,A,D)}if(ns(A)||Pl(A))return V!==null?null:b(_,N,A,D,null);if(typeof A.then=="function")return S(_,N,Ko(A),D);if(A.$$typeof===ca)return S(_,N,Po(_,A),D);$o(_,A)}return null}function w(_,N,A,D,V){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return _=_.get(A)||null,d(N,_,""+D,V);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Uo:return _=_.get(D.key===null?A:D.key)||null,m(N,_,D,V);case es:return _=_.get(D.key===null?A:D.key)||null,p(N,_,D,V);case Fa:return D=Yr(D),w(_,N,A,D,V)}if(ns(D)||Pl(D))return _=_.get(A)||null,b(N,_,D,V,null);if(typeof D.then=="function")return w(_,N,A,Ko(D),V);if(D.$$typeof===ca)return w(_,N,A,Po(N,D),V);$o(N,D)}return null}function T(_,N,A,D){for(var V=null,F=null,J=N,te=N=0,he=null;J!==null&&te<A.length;te++){J.index>te?(he=J,J=null):he=J.sibling;var ce=S(_,J,A[te],D);if(ce===null){J===null&&(J=he);break}e&&J&&ce.alternate===null&&n(_,J),N=i(ce,N,te),F===null?V=ce:F.sibling=ce,F=ce,J=he}if(te===A.length)return t(_,J),He&&Ca(_,te),V;if(J===null){for(;te<A.length;te++)J=E(_,A[te],D),J!==null&&(N=i(J,N,te),F===null?V=J:F.sibling=J,F=J);return He&&Ca(_,te),V}for(J=a(J);te<A.length;te++)he=w(J,_,te,A[te],D),he!==null&&(e&&(ce=he.alternate,ce!==null&&J.delete(ce.key===null?te:ce.key)),N=i(he,N,te),F===null?V=he:F.sibling=he,F=he);return e&&J.forEach(function(Ie){return n(_,Ie)}),He&&Ca(_,te),V}function O(_,N,A,D){if(A==null)throw Error(I(151));for(var V=null,F=null,J=N,te=N=0,he=null,ce=A.next();J!==null&&!ce.done;te++,ce=A.next()){J.index>te?(he=J,J=null):he=J.sibling;var Ie=S(_,J,ce.value,D);if(Ie===null){J===null&&(J=he);break}e&&J&&Ie.alternate===null&&n(_,J),N=i(Ie,N,te),F===null?V=Ie:F.sibling=Ie,F=Ie,J=he}if(ce.done)return t(_,J),He&&Ca(_,te),V;if(J===null){for(;!ce.done;te++,ce=A.next())ce=E(_,ce.value,D),ce!==null&&(N=i(ce,N,te),F===null?V=ce:F.sibling=ce,F=ce);return He&&Ca(_,te),V}for(J=a(J);!ce.done;te++,ce=A.next())ce=w(J,_,te,ce.value,D),ce!==null&&(e&&(he=ce.alternate,he!==null&&J.delete(he.key===null?te:he.key)),N=i(ce,N,te),F===null?V=ce:F.sibling=ce,F=ce);return e&&J.forEach(function(Re){return n(_,Re)}),He&&Ca(_,te),V}function H(_,N,A,D){if(typeof A=="object"&&A!==null&&A.type===Ui&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case Uo:e:{for(var V=A.key;N!==null;){if(N.key===V){if(V=A.type,V===Ui){if(N.tag===7){t(_,N.sibling),D=r(N,A.props.children),Qa(D,A),D.return=_,_=D;break e}}else if(N.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Fa&&Yr(V)===N.type){t(_,N.sibling),D=r(N,A.props),Qa(D,A),D.return=_,_=D;break e}t(_,N);break}else n(_,N);N=N.sibling}A.type===Ui?(D=Gr(A.props.children,_.mode,D,A.key),Qa(D,A),D.return=_,_=D):(D=cu(A.type,A.key,A.props,null,_.mode,D),Qa(D,A),D.return=_,_=D)}return o(_);case es:e:{for(V=A.key;N!==null;){if(N.key===V)if(N.tag===4&&N.stateNode.containerInfo===A.containerInfo&&N.stateNode.implementation===A.implementation){t(_,N.sibling),D=r(N,A.children||[]),D.return=_,_=D;break e}else{t(_,N);break}else n(_,N);N=N.sibling}D=Yd(A,_.mode,D),D.return=_,_=D}return o(_);case Fa:return A=Yr(A),H(_,N,A,D)}if(ns(A))return T(_,N,A,D);if(Pl(A)){if(V=Pl(A),typeof V!="function")throw Error(I(150));return A=V.call(A),O(_,N,A,D)}if(typeof A.then=="function")return H(_,N,Ko(A),D);if(A.$$typeof===ca)return H(_,N,Po(_,A),D);$o(_,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,N!==null&&N.tag===6?(t(_,N.sibling),D=r(N,A),D.return=_,_=D):(t(_,N),D=kd(A,_.mode,D),D.return=_,_=D),o(_)):t(_,N)}return function(_,N,A,D){try{Os=0;var V=H(_,N,A,D);return Ji=null,V}catch(J){if(J===El||J===jc)throw J;var F=ft(29,J,null,_.mode);return F.lanes=D,F.return=_,F}finally{}}}var ri=c1(!0),d1=c1(!1),Wa=!1;function a0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function kf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function or(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ur(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ge&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Yu(e),t1(e,null,t),n}return Nc(e,a,n,t),Yu(e)}function hs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,_y(e,t)}}function Pd(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Yf=!1;function ms(){if(Yf){var e=Wi;if(e!==null)throw e}}function ps(e,n,t,a){Yf=!1;var r=e.updateQueue;Wa=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,d=r.shared.pending;if(d!==null){r.shared.pending=null;var m=d,p=m.next;m.next=null,o===null?i=p:o.next=p,o=m;var b=e.alternate;b!==null&&(b=b.updateQueue,d=b.lastBaseUpdate,d!==o&&(d===null?b.firstBaseUpdate=p:d.next=p,b.lastBaseUpdate=m))}if(i!==null){var E=r.baseState;o=0,b=p=m=null,d=i;do{var S=d.lane&-536870913,w=S!==d.lane;if(w?(Pe&S)===S:(a&S)===S){S!==0&&S===ai&&(Yf=!0),b!==null&&(b=b.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var T=e,O=d;S=n;var H=t;switch(O.tag){case 1:if(T=O.payload,typeof T=="function"){E=T.call(H,E,S);break e}E=T;break e;case 3:T.flags=T.flags&-65537|128;case 0:if(T=O.payload,S=typeof T=="function"?T.call(H,E,S):T,S==null)break e;E=an({},E,S);break e;case 2:Wa=!0}}S=d.callback,S!==null&&(e.flags|=64,w&&(e.flags|=8192),w=r.callbacks,w===null?r.callbacks=[S]:w.push(S))}else w={lane:S,tag:d.tag,payload:d.payload,callback:d.callback,next:null},b===null?(p=b=w,m=E):b=b.next=w,o|=S;if(d=d.next,d===null){if(d=r.shared.pending,d===null)break;w=d,d=w.next,w.next=null,r.lastBaseUpdate=w,r.shared.pending=null}}while(!0);b===null&&(m=E),r.baseState=m,r.firstBaseUpdate=p,r.lastBaseUpdate=b,i===null&&(r.shared.lanes=0),xr|=o,e.lanes=o,e.memoizedState=E}}function f1(e,n){if(typeof e!="function")throw Error(I(191,e));e.call(n)}function h1(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)f1(t[e],n)}var gr=ya(null),Vu=ya(0);function yp(e,n){e=Ua,dn(Vu,e),dn(gr,n),Ua=e|n.baseLanes}function qf(){dn(Vu,Ua),dn(gr,gr.current)}function r0(){Ua=Vu.current,Pn(gr),Pn(Vu)}var Vn=ya(null),Qn=null;function cr(e){var n=e.alternate;dn(Kn,Kn.current&1),dn(Vn,e),Qn===null&&(n===null||gr.current!==null||n.memoizedState!==null)&&(Qn=e)}function Pf(e){dn(Kn,Kn.current),dn(Vn,e),Qn===null&&(Qn=e)}function m1(e){e.tag===22?(dn(Kn,Kn.current),dn(Vn,e),Qn===null&&(Qn=e)):dr()}function dr(){dn(Kn,Kn.current),dn(Vn,Vn.current)}function Tt(e){Pn(Vn),Qn===e&&(Qn=null),Pn(Kn)}var Kn=ya(0);function As(e,n){dn(Vn,Vn.current),dn(Kn,n)}function i0(e){Pn(Kn),Pn(Vn),Qn===e&&(Qn=null)}function Iu(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||wh(t)||D0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ra=0,De=null,nn=null,zn=null,Gu=!1,el=!1,ii=!1,Qu=0,Ds=0,nl=null,hw=0;function bn(){throw Error(I(321))}function l0(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ot(e[t],n[t]))return!1;return!0}function s0(e,n,t,a,r,i){return Ra=i,De=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ne.H=e===null||e.memoizedState===null?V1:I1,ii=!1,i=t(a,r),ii=!1,el&&(i=v1(n,t,a,r)),p1(e),i}function p1(e){Ne.H=Zu;var n=nn!==null&&nn.next!==null;if(Ra=0,zn=nn=De=null,Gu=!1,Ds=0,nl=null,n)throw Error(I(300));e===null||Nn||(e=e.dependencies,e!==null&&Ku(e)&&(Nn=!0))}function v1(e,n,t,a){De=e;var r=0;do{if(el&&(nl=null),Ds=0,el=!1,25<=r)throw Error(I(301));if(r+=1,zn=nn=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Ne.H=Sw,i=n(t,a)}while(el);return i}function mw(){var e=Ne.H,n=e.useState()[0];return n=typeof n.then=="function"?Xs(n):n,e=e.useState()[0],(nn!==null?nn.memoizedState:null)!==e&&(De.flags|=1024),n}function o0(){var e=Qu!==0;return Qu=0,e}function u0(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function c0(e){if(Gu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Gu=!1}Ra=0,zn=nn=De=null,el=!1,Ds=Qu=0,nl=null}function tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zn===null?De.memoizedState=zn=e:zn=zn.next=e,zn}function wn(){if(nn===null){var e=De.alternate;e=e!==null?e.memoizedState:null}else e=nn.next;var n=zn===null?De.memoizedState:zn.next;if(n!==null)zn=n,nn=e;else{if(e===null)throw De.alternate===null?Error(I(467)):Error(I(310));nn=e,e={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},zn===null?De.memoizedState=zn=e:zn=zn.next=e}return zn}function Oc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xs(e){var n=Ds;return Ds+=1,nl===null&&(nl=[]),e=u1(nl,e,n),n=De,(zn===null?n.memoizedState:zn.next)===null&&(n=n.alternate,Ne.H=n===null||n.memoizedState===null?V1:I1),e}function Ac(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Xs(e);if(e.$$typeof===Zx)return;if(e.$$typeof===ca)return qn(e)}throw Error(I(438,String(e)))}function d0(e){var n=null,t=De.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=De.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Oc(),De.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=Qx;return n.index++,t}function Ma(e,n){return typeof n=="function"?n(e):n}function hu(e){var n=wn();return f0(n,nn,e)}function f0(e,n,t){var a=e.queue;if(a===null)throw Error(I(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var d=o=null,m=null,p=n,b=!1;do{var E=p.lane&-536870913;if(E!==p.lane?(Pe&E)===E:(Ra&E)===E){var S=p.revertLane;if(S===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),E===ai&&(b=!0);else if((Ra&S)===S){p=p.next,S===ai&&(b=!0);continue}else E={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},m===null?(d=m=E,o=i):m=m.next=E,De.lanes|=S,xr|=S;E=p.action,ii&&t(i,E),i=p.hasEagerState?p.eagerState:t(i,E)}else S={lane:E,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},m===null?(d=m=S,o=i):m=m.next=S,De.lanes|=E,xr|=E;p=p.next}while(p!==null&&p!==n);if(m===null?o=i:m.next=d,!Ot(i,e.memoizedState)&&(Nn=!0,b&&(t=Wi,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=m,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Kd(e){var n=wn(),t=n.queue;if(t===null)throw Error(I(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);Ot(i,n.memoizedState)||(Nn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function y1(e,n,t){var a=De,r=wn(),i=He;if(i){if(t===void 0)throw Error(I(407));t=t()}else t=n();var o=!Ot((nn||r).memoizedState,t);if(o&&(r.memoizedState=t,Nn=!0),r=r.queue,h0(x1.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||o||zn!==null&&(zn.memoizedState.tag&1)!==0,ol(e?9:8,{destroy:void 0},b1.bind(null,a,r,t,n),null),e){if(a.flags|=2048,tn===null)throw Error(I(349));i||Ra&127||g1(a,n,t)}return t}function g1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=De.updateQueue,n===null?(n=Oc(),De.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function b1(e,n,t,a){n.value=t,n.getSnapshot=a,S1(n)&&w1(e)}function x1(e,n,t){return t(function(){S1(n)&&w1(e)})}function S1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ot(e,t)}catch{return!0}}function w1(e){var n=hi(e,2);n!==null&&ht(n,e,2)}function Kf(e){var n=tt();if(typeof e=="function"){var t=e;if(e=t(),ii){er(!0);try{t()}finally{er(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:e},n}function T1(e,n,t,a){return e.baseState=t,f0(e,nn,typeof a=="function"?a:Ma)}function pw(e,n,t,a,r){if(Rc(e))throw Error(I(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};Ne.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,E1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function E1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=Ne.T,o={};o.types=i!==null?i.types:null,Ne.T=o;try{var d=t(r,a),m=Ne.S;m!==null&&m(o,d),gp(e,n,d)}catch(p){$f(e,n,p)}finally{i!==null&&o.types!==null&&(i.types=o.types),Ne.T=i}}else try{i=t(r,a),gp(e,n,i)}catch(p){$f(e,n,p)}}function gp(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){bp(e,n,a)},function(a){return $f(e,n,a)}):bp(e,n,t)}function bp(e,n,t){n.status="fulfilled",n.value=t,z1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,E1(e,t)))}function $f(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,z1(n),n=n.next;while(n!==a)}e.action=null}function z1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function C1(e,n){return n}function xp(e,n){if(He){var t=tn.formState;if(t!==null){e:{var a=De;if(He){if(un){n:{for(var r=un,i=Pt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Kt(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){un=Kt(r.nextSibling),a=r.data==="F!";break e}}yr(a)}a=!1}a&&(n=t[0])}}return t=tt(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:C1,lastRenderedState:n},t.queue=a,t=P1.bind(null,De,a),a.dispatch=t,a=Kf(!1),i=y0.bind(null,De,!1,a.queue),a=tt(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=pw.bind(null,De,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Sp(e){var n=wn();return N1(n,nn,e)}function N1(e,n,t){if(n=f0(e,n,C1)[0],e=hu(Ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Xs(n)}catch(o){throw o===El?jc:o}else a=n;n=wn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(De.flags|=2048,ol(9,{destroy:void 0},vw.bind(null,r,t),null)),[a,i,e]}function vw(e,n){e.action=n}function wp(e){var n=wn(),t=nn;if(t!==null)return N1(n,t,e);wn(),n=n.memoizedState,t=wn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function ol(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=De.updateQueue,n===null&&(n=Oc(),De.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function _1(){return wn().memoizedState}function mu(e,n,t,a){var r=tt();De.flags|=e,r.memoizedState=ol(1|n,{destroy:void 0},t,a===void 0?null:a)}function Dc(e,n,t,a){var r=wn();a=a===void 0?null:a;var i=r.memoizedState.inst;nn!==null&&a!==null&&l0(a,nn.memoizedState.deps)?r.memoizedState=ol(n,i,t,a):(De.flags|=e,r.memoizedState=ol(1|n,i,t,a))}function Tp(e,n){mu(8390656,8,e,n)}function h0(e,n){Dc(2048,8,e,n)}function yw(e){De.flags|=4;var n=De.updateQueue;if(n===null)n=Oc(),De.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function j1(e){var n=wn().memoizedState;return yw({ref:n,nextImpl:e}),function(){if(Ge&2)throw Error(I(440));return n.impl.apply(void 0,arguments)}}function O1(e,n){return Dc(4,2,e,n)}function A1(e,n){return Dc(4,4,e,n)}function D1(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function R1(e,n,t){t=t!=null?t.concat([e]):null,Dc(4,4,D1.bind(null,n,e),t)}function m0(){}function M1(e,n){var t=wn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&l0(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function B1(e,n){var t=wn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&l0(n,a[1]))return a[0];if(a=e(),ii){er(!0);try{e()}finally{er(!1)}}return t.memoizedState=[a,n],a}function p0(e,n,t){return t===void 0||Ra&1073741824&&!(Pe&261930)?e.memoizedState=n:(e.memoizedState=t,e=Ng(),De.lanes|=e,xr|=e,t)}function U1(e,n,t,a){return Ot(t,n)?t:gr.current!==null?(e=p0(e,t,a),Ot(e,n)||(Nn=!0),e):!(Ra&106)||Ra&1073741824&&!(Pe&261930)?(Nn=!0,e.memoizedState=t):(e=Ng(),De.lanes|=e,xr|=e,n)}function H1(e,n,t,a,r){var i=Qe.p;Qe.p=i!==0&&8>i?i:8;var o=Ne.T,d={};d.types=o!==null?o.types:null,Ne.T=d,y0(e,!1,n,t);try{var m=r(),p=Ne.S;if(p!==null&&p(d,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var b=fw(m,a);vs(e,n,b,jt(e))}else vs(e,n,a,jt(e))}catch(E){vs(e,n,{then:function(){},status:"rejected",reason:E},jt())}finally{Qe.p=i,o!==null&&d.types!==null&&(o.types=d.types),Ne.T=o}}function gw(){}function Vf(e,n,t,a){if(e.tag!==5)throw Error(I(476));var r=L1(e).queue;H1(e,r,n,Ir,t===null?gw:function(){return k1(e),t(a)})}function L1(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Ir,baseState:Ir,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:Ir},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ma,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function k1(e){var n=L1(e);n.next===null&&(n=e.alternate.memoizedState),vs(e,n.next.queue,{},jt())}function v0(){return qn(pl)}function Y1(){return wn().memoizedState}function q1(){return wn().memoizedState}function bw(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=jt();e=or(t);var a=ur(n,e,t);a!==null&&(ht(a,n,t),hs(a,n,t)),n={cache:e0()},e.payload=n;return}n=n.return}}function xw(e,n,t){var a=jt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Rc(e)?K1(n,t):(t=Fh(e,n,t,a),t!==null&&(ht(t,e,a),$1(t,n,a)))}function P1(e,n,t){var a=jt();vs(e,n,t,a)}function vs(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Rc(e))K1(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,d=i(o,t);if(r.hasEagerState=!0,r.eagerState=d,Ot(d,o))return Nc(e,n,r,0),tn===null&&Cc(),!1}catch{}finally{}if(t=Fh(e,n,r,a),t!==null)return ht(t,e,a),$1(t,n,a),!0}return!1}function y0(e,n,t,a){if(a={lane:2,revertLane:_0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Rc(e)){if(n)throw Error(I(479))}else n=Fh(e,t,a,2),n!==null&&ht(n,e,2)}function Rc(e){var n=e.alternate;return e===De||n!==null&&n===De}function K1(e,n){el=Gu=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function $1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,_y(e,t)}}var Zu={readContext:qn,use:Ac,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useLayoutEffect:bn,useInsertionEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useSyncExternalStore:bn,useId:bn,useHostTransitionStatus:bn,useFormState:bn,useActionState:bn,useOptimistic:bn,useMemoCache:bn,useCacheRefresh:bn,useEffectEvent:bn},V1={readContext:qn,use:Ac,useCallback:function(e,n){return tt().memoizedState=[e,n===void 0?null:n],e},useContext:qn,useEffect:Tp,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,mu(4194308,4,D1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return mu(4194308,4,e,n)},useInsertionEffect:function(e,n){mu(4,2,e,n)},useMemo:function(e,n){var t=tt();n=n===void 0?null:n;var a=e();if(ii){er(!0);try{e()}finally{er(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=tt();if(t!==void 0){var r=t(n);if(ii){er(!0);try{t(n)}finally{er(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=xw.bind(null,De,e),[a.memoizedState,e]},useRef:function(e){var n=tt();return e={current:e},n.memoizedState=e},useState:function(e){e=Kf(e);var n=e.queue,t=P1.bind(null,De,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:m0,useDeferredValue:function(e,n){var t=tt();return p0(t,e,n)},useTransition:function(){var e=Kf(!1);return e=H1.bind(null,De,e.queue,!0,!1),tt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=De,r=tt();if(He){if(t===void 0)throw Error(I(407));t=t()}else{if(t=n(),tn===null)throw Error(I(349));Pe&127||g1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,Tp(x1.bind(null,a,i,e),[e]),a.flags|=2048,ol(9,{destroy:void 0},b1.bind(null,a,i,t,n),null),t},useId:function(){var e=tt(),n=tn.identifierPrefix;if(He){var t=ha,a=fa;t=(a&~(1<<32-_t(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Qu++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=hw++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:v0,useFormState:xp,useActionState:xp,useOptimistic:function(e){var n=tt();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=y0.bind(null,De,!0,t),t.dispatch=n,[e,n]},useMemoCache:d0,useCacheRefresh:function(){return tt().memoizedState=bw.bind(null,De)},useEffectEvent:function(e){var n=tt(),t={impl:e};return n.memoizedState=t,function(){if(Ge&2)throw Error(I(440));return t.impl.apply(void 0,arguments)}}},I1={readContext:qn,use:Ac,useCallback:M1,useContext:qn,useEffect:h0,useImperativeHandle:R1,useInsertionEffect:O1,useLayoutEffect:A1,useMemo:B1,useReducer:hu,useRef:_1,useState:function(){return hu(Ma)},useDebugValue:m0,useDeferredValue:function(e,n){var t=wn();return U1(t,nn.memoizedState,e,n)},useTransition:function(){var e=hu(Ma)[0],n=wn().memoizedState;return[typeof e=="boolean"?e:Xs(e),n]},useSyncExternalStore:y1,useId:Y1,useHostTransitionStatus:v0,useFormState:Sp,useActionState:Sp,useOptimistic:function(e,n){var t=wn();return T1(t,nn,e,n)},useMemoCache:d0,useCacheRefresh:q1,useEffectEvent:j1},Sw={readContext:qn,use:Ac,useCallback:M1,useContext:qn,useEffect:h0,useImperativeHandle:R1,useInsertionEffect:O1,useLayoutEffect:A1,useMemo:B1,useReducer:Kd,useRef:_1,useState:function(){return Kd(Ma)},useDebugValue:m0,useDeferredValue:function(e,n){var t=wn();return nn===null?p0(t,e,n):U1(t,nn.memoizedState,e,n)},useTransition:function(){var e=Kd(Ma)[0],n=wn().memoizedState;return[typeof e=="boolean"?e:Xs(e),n]},useSyncExternalStore:y1,useId:Y1,useHostTransitionStatus:v0,useFormState:wp,useActionState:wp,useOptimistic:function(e,n){var t=wn();return nn!==null?T1(t,nn,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:d0,useCacheRefresh:q1,useEffectEvent:j1};function $d(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:an({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var If={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=jt(),r=or(a);r.payload=n,t!=null&&(r.callback=t),n=ur(e,r,a),n!==null&&(ht(n,e,a),hs(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=jt(),r=or(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=ur(e,r,a),n!==null&&(ht(n,e,a),hs(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=jt(),a=or(t);a.tag=2,n!=null&&(a.callback=n),n=ur(e,a,t),n!==null&&(ht(n,e,t),hs(n,e,t))}};function Ep(e,n,t,a,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):n.prototype&&n.prototype.isPureReactComponent?!Ns(t,a)||!Ns(r,i):!0}function zp(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&If.enqueueReplaceState(n,n.state,null)}function li(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=an({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function G1(e){ku(e)}function Q1(e){console.error(e)}function Z1(e){ku(e)}function Xu(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Cp(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Gf(e,n,t){return t=or(t),t.tag=3,t.payload={element:null},t.callback=function(){Xu(e,n)},t}function X1(e){return e=or(e),e.tag=3,e}function F1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){Cp(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Cp(n,t,a),typeof r!="function"&&(fr===null?fr=new Set([this]):fr.add(this));var d=a.stack;this.componentDidCatch(a.value,{componentStack:d!==null?d:""})})}function ww(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&ni(n,t,r,!0),t=Vn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Qn===null?rc():t.alternate===null&&xn===0&&(xn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===$u?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Fd(e,a,r)),!1;case 22:return t.flags|=65536,a===$u?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Fd(e,a,r)),!1}throw Error(I(435,t.tag))}return Fd(e,a,r),rc(),!1}if(He)return n=Vn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Bf&&(e=Error(I(422),{cause:a}),js(qt(e,t)))):(a!==Bf&&(n=Error(I(423),{cause:a}),js(qt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=qt(a,t),r=Gf(e.stateNode,a,r),Pd(e,r),xn!==4&&(xn=2)),!1;var i=Error(I(520),{cause:a});if(i=qt(i,t),xs===null?xs=[i]:xs.push(i),xn!==4&&(xn=2),n===null)return!0;a=qt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Gf(t.stateNode,a,e),Pd(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(fr===null||!fr.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=X1(r),F1(r,e,t,a),Pd(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var g0=Error(I(461)),Nn=!1;function On(e,n,t,a){n.child=e===null?d1(n,null,t,a):ri(n,e.child,t,a)}function Np(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var o={};for(var d in a)d!=="ref"&&(o[d]=a[d])}else o=a;return ti(n),a=s0(e,n,t,o,i,r),d=o0(),e!==null&&!Nn?(u0(e,n,r),Ba(e,n,r)):(He&&d&&_c(n),n.flags|=1,On(e,n,a,r),n.child)}function _p(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!Wh(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,W1(e,n,i,a,r)):(e=cu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!x0(e,r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ns,t(o,a)&&e.ref===n.ref)return Ba(e,n,r)}return n.flags|=1,e=ja(i,a),e.ref=n.ref,e.return=n,n.child=e}function W1(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Ns(i,a)&&e.ref===n.ref)if(Nn=!1,n.pendingProps=a=i,x0(e,r))e.flags&131072&&(Nn=!0);else return n.lanes=e.lanes,Ba(e,n,r)}return Qf(e,n,t,a,r)}function J1(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return jp(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&fu(n,i!==null?i.cachePool:null),i!==null?yp(n,i):qf(),m1(n);else return a=n.lanes=536870912,jp(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(fu(n,i.cachePool),yp(n,i),dr(),n.memoizedState=null):(e!==null&&fu(n,null),qf(),dr());return On(e,n,r,t),n.child}function ys(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function jp(e,n,t,a,r){var i=n0();return i=i===null?null:{parent:Cn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&fu(n,null),qf(),m1(n),e!==null&&ni(e,n,a,!0),n.childLanes=r,null}function pu(e,n){return n=Mc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Op(e,n,t){return ri(n,e.child,null,t),e=pu(n,n.pendingProps),e.flags|=2,Tt(n),n.memoizedState=null,e}function Tw(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(He){if(a.mode==="hidden")return e=pu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ys(null,e);if(Pf(n),(e=un)?(e=Wg(e,Pt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:vr!==null?{id:fa,overflow:ha}:null,retryLane:536870912,hydrationErrors:null},t=r1(e),t.return=n,n.child=t,Hn=n,un=null)):e=null,e===null)throw yr(n);return n.lanes=536870912,null}return pu(n,a)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(Pf(n),r)if(n.flags&256)n.flags&=-257,n=Op(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(I(558));else if(Nn||ni(e,n,t,!1),r=(t&e.childLanes)!==0,Nn||r){if(gr.current===null){if(a=tn,a!==null&&(o=jy(a,t),o!==0&&o!==i.retryLane))throw i.retryLane=o,hi(e,o),ht(a,e,o),g0;rc()}n=Op(e,n,t)}else e=i.treeContext,un=Kt(o.nextSibling),Hn=n,He=!0,sr=null,Pt=!1,e!==null&&l1(n,e),n=pu(n,a),n.flags|=134221824;return n}return e=ja(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ai(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(I(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Qf(e,n,t,a,r){return ti(n),t=s0(e,n,t,a,void 0,r),a=o0(),e!==null&&!Nn?(u0(e,n,r),Ba(e,n,r)):(He&&a&&_c(n),n.flags|=1,On(e,n,t,r),n.child)}function Ap(e,n,t,a,r,i){return ti(n),n.updateQueue=null,t=v1(n,a,t,r),p1(e),a=o0(),e!==null&&!Nn?(u0(e,n,i),Ba(e,n,i)):(He&&a&&_c(n),n.flags|=1,On(e,n,t,i),n.child)}function Dp(e,n,t,a,r){if(ti(n),n.stateNode===null){var i=Ki,o=t.contextType;typeof o=="object"&&o!==null&&(i=qn(o)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=If,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},a0(n),o=t.contextType,i.context=typeof o=="object"&&o!==null?qn(o):Ki,i.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&($d(n,t,o,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&If.enqueueReplaceState(i,i.state,null),ps(n,a,i,r),ms(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var d=n.memoizedProps,m=li(t,d);i.props=m;var p=i.context,b=t.contextType;o=Ki,typeof b=="object"&&b!==null&&(o=qn(b));var E=t.getDerivedStateFromProps;b=typeof E=="function"||typeof i.getSnapshotBeforeUpdate=="function",d=n.pendingProps!==d,b||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(d||p!==o)&&zp(n,i,a,o),Wa=!1;var S=n.memoizedState;i.state=S,ps(n,a,i,r),ms(),p=n.memoizedState,d||S!==p||Wa?(typeof E=="function"&&($d(n,t,E,a),p=n.memoizedState),(m=Wa||Ep(n,t,m,a,S,p,o))?(b||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=p),i.props=a,i.state=p,i.context=o,a=m):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,kf(e,n),o=n.memoizedProps,b=li(t,o),i.props=b,E=n.pendingProps,S=i.context,p=t.contextType,m=Ki,typeof p=="object"&&p!==null&&(m=qn(p)),d=t.getDerivedStateFromProps,(p=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==E||S!==m)&&zp(n,i,a,m),Wa=!1,S=n.memoizedState,i.state=S,ps(n,a,i,r),ms();var w=n.memoizedState;o!==E||S!==w||Wa||e!==null&&e.dependencies!==null&&Ku(e.dependencies)?(typeof d=="function"&&($d(n,t,d,a),w=n.memoizedState),(b=Wa||Ep(n,t,b,a,S,w,m)||e!==null&&e.dependencies!==null&&Ku(e.dependencies))?(p||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,w,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,w,m)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=w),i.props=a,i.state=w,i.context=m,a=b):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,Ai(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=ri(n,e.child,null,r),n.child=ri(n,null,t,r)):On(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Ba(e,n,r),e}function Rp(e,n,t,a){return ei(),n.flags|=256,On(e,n,t,a),n.child}var Zf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xf(e){return{baseLanes:e,cachePool:o1()}}function Ff(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=zt),e}function eg(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(Kn.current&2)!==0),o&&(r=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(He){if(r?cr(n):dr(),(e=un)?(e=Wg(e,Pt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:vr!==null?{id:fa,overflow:ha}:null,retryLane:536870912,hydrationErrors:null},t=r1(e),t.return=n,n.child=t,Hn=n,un=null)):e=null,e===null)throw yr(n);return D0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(dr(),r=n.mode,i=Mc({mode:"hidden",children:i},r),a=Gr(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=Xf(t),a.childLanes=Ff(e,o,t),n.memoizedState=Zf,ys(null,a)):(cr(n),b0(n,i))}var d=e.memoizedState;if(d!==null){var m=d.dehydrated;if(m!==null)return Ew(e,n,i,o,a,m,d,t)}return r?(dr(),r=a.fallback,i=n.mode,d=e.child,m=d.sibling,a=ja(d,{mode:"hidden",children:a.children}),a.subtreeFlags=d.subtreeFlags&1206910976,m!==null?r=ja(m,r):(r=Gr(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,ys(null,a),a=n.child,r=e.child.memoizedState,r===null?r=Xf(t):(i=r.cachePool,i!==null?(d=Cn._currentValue,i=i.parent!==d?{parent:d,pool:d}:i):i=o1(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=Ff(e,o,t),n.memoizedState=Zf,ys(e.child,a)):(cr(n),t=e.child,e=t.sibling,t=ja(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function b0(e,n){return n=Mc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Mc(e,n){return e=ft(22,e,null,n),e.lanes=0,e}function Vo(e,n,t){return ri(n,e.child,null,t),e=b0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Ew(e,n,t,a,r,i,o,d){if(t)return n.flags&256?(cr(n),n.flags&=-257,Vo(e,n,d)):n.memoizedState!==null?(dr(),n.child=e.child,n.flags|=128,null):(dr(),i=r.fallback,o=n.mode,r=Mc({mode:"visible",children:r.children},o),i=Gr(i,o,d,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,ri(n,e.child,null,d),r=n.child,r.memoizedState=Xf(d),r.childLanes=Ff(e,a,d),n.memoizedState=Zf,ys(null,r));if(cr(n),D0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error(I(419)),r.stack="",r.digest=a,js({value:r,source:null,stack:null})),Vo(e,n,d)}if(Nn||ni(e,n,d,!1),a=(d&e.childLanes)!==0,Nn||a){if(gr.current!==null)return Vo(e,n,d);if(a=tn,a!==null&&(r=jy(a,d),r!==0&&r!==o.retryLane))throw o.retryLane=r,hi(e,r),ht(a,e,r),g0;return wh(i)||rc(),Vo(e,n,d)}return wh(i)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,un=Kt(i.nextSibling),Hn=n,He=!0,sr=null,Pt=!1,e!==null&&l1(n,e),n=b0(n,r.children),n.flags|=134221824,n)}function Mp(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),du(e.return,n,t)}function Bp(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Iu(t)===null&&(n=e),e=e.sibling}return n}function Io(e,n,t,a,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=r,o.treeForkCount=i)}function Vd(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Wf(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var o=Kn.current;if(n.flags&128)return As(n,o),null;var d=(o&2)!==0;if(d?(o=o&1|2,n.flags|=128):o&=1,As(n,o),r==="backwards"&&e!==null?(Vd(e),On(e,n,a,t),Vd(e)):On(e,n,a,t),a=He?_s:0,!d&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Mp(e,t,n);else if(e.tag===19)Mp(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=Bp(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Vd(n)),Io(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Iu(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Io(n,!0,t,null,i,a);break;case"together":Io(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=Bp(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),Io(n,!1,r,t,i,a)}return n.child}function Up(e,n,t){var a=n.pendingProps;return tr(n,n.type,a.value),On(e,n,a.children,t),n.child}function Ba(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),xr|=n.lanes,!(t&n.childLanes))if(e!==null){if(ni(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(I(153));if(n.child!==null){for(e=n.child,t=ja(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=ja(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function x0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&Ku(e)))}function zw(e,n,t){switch(n.tag){case 3:Bu(n,n.stateNode.containerInfo),tr(n,Cn,e.memoizedState.cache),ei();break;case 27:case 5:zf(n);break;case 4:Bu(n,n.stateNode.containerInfo);break;case 10:tr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Pf(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return cr(n),n.flags|=128,null;a=ni(e,n,t,!1);var r=n.child.childLanes;return a||t&r?eg(e,n,t):(cr(n),e=Ba(e,n,t),e!==null?e.sibling:null)}cr(n);break;case 19:if(n.flags&128)return Wf(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(ni(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Wf(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),As(n,Kn.current),a)break;return null;case 22:return n.lanes=0,J1(e,n,t,n.pendingProps);case 24:tr(n,Cn,e.memoizedState.cache)}return Ba(e,n,t)}function ng(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)Nn=!0;else{if(!x0(e,t)&&!(n.flags&128))return Nn=!1,zw(e,n,t);Nn=!!(e.flags&131072)}else Nn=!1,He&&n.flags&1048576&&i1(n,_s,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Yr(n.elementType),n.type=e,typeof e=="function")Wh(e)?(a=li(e,a),n.tag=1,n=Dp(null,n,e,a,t)):(n.tag=0,n=Qf(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===kh){n.tag=11,n=Np(null,n,e,a,t);break e}else if(r===Yh){n.tag=14,n=_p(null,n,e,a,t);break e}else if(r===ca){n.tag=10,n.type=e,n=Up(null,n,t);break e}}throw n=Tf(e)||e,Error(I(306,n,""))}}return n;case 0:return Qf(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=li(a,n.pendingProps),Dp(e,n,a,r,t);case 3:e:{if(Bu(n,n.stateNode.containerInfo),e===null)throw Error(I(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,kf(e,n),ps(n,a,null,t);var o=n.memoizedState;if(a=o.cache,tr(n,Cn,a),a!==i.cache&&Hf(n,[Cn],t,!0),ms(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=Rp(e,n,a,t);break e}else if(a!==r){r=qt(Error(I(424)),n),js(r),n=Rp(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(un=Kt(e.firstChild),Hn=n,He=!0,sr=null,Pt=!0,t=d1(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(ei(),a===r){n=Ba(e,n,t);break e}On(e,n,a,t)}n=n.child}return n;case 26:return Ai(e,n),e===null?(t=sv(n.type,null,n.pendingProps,null))?n.memoizedState=t:He||(n.stateNode=$g(n.type,n.pendingProps,lr.current,n)):n.memoizedState=sv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return zf(n),e===null&&He&&(a=n.stateNode=Jg(n.type,n.pendingProps,lr.current),Hn=n,Pt=!0,r=un,Er(n.type)?(Th=r,un=Kt(a.firstChild)):un=r),On(e,n,n.pendingProps.children,t),Ai(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&He&&((r=a=un)&&(a=b3(a,n.type,n.pendingProps,Pt),a!==null?(n.stateNode=a,Hn=n,un=Kt(a.firstChild),Pt=!1,r=!0):r=!1),r||yr(n)),zf(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,bh(r,i)?a=null:o!==null&&bh(r,o)&&(n.flags|=32),n.memoizedState!==null&&(r=s0(e,n,mw,null,null,t),pl._currentValue=r),Ai(e,n),On(e,n,a,t),n.child;case 6:return e===null&&He&&((e=t=un)&&(t=x3(t,n.pendingProps,Pt),t!==null?(n.stateNode=t,Hn=n,un=null,e=!0):e=!1),e||yr(n)),null;case 13:return eg(e,n,t);case 4:return Bu(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=ri(n,null,a,t):On(e,n,a,t),n.child;case 11:return Np(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Ai(e,n),On(e,n,a,t),n.child;case 8:return On(e,n,n.pendingProps.children,t),n.child;case 12:return On(e,n,n.pendingProps.children,t),n.child;case 10:return Up(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,ti(n),r=qn(r),a=a(r),n.flags|=1,On(e,n,a,t),n.child;case 14:return _p(e,n,n.type,n.pendingProps,t);case 15:return W1(e,n,n.type,n.pendingProps,t);case 19:return Wf(e,n,t);case 31:return Tw(e,n,t);case 22:return J1(e,n,t,n.pendingProps);case 24:return ti(n),a=qn(Cn),e===null?(r=n0(),r===null&&(r=tn,i=e0(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},a0(n),tr(n,Cn,r)):(e.lanes&t&&(kf(e,n),ps(n,null,null,t),ms()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),tr(n,Cn,a)):(a=i.cache,tr(n,Cn,a),a!==r.cache&&Hf(n,[Cn],t,!0))),On(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:He&&_c(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Ai(e,n),On(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(I(156,n.tag))}function Ea(e){e.flags|=4}function Id(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?cv(n,a):cv(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Og())e.flags|=8192;else throw Zr=$u,t0}else e.flags&=-16777217}function Hp(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!a2(n))if(Og())e.flags|=8192;else throw Zr=$u,t0}function Go(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Cy():536870912,e.lanes|=n,ul|=n)}function Vl(e,n){if(!He)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function on(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function Cw(e,n,t){var a=n.pendingProps;switch(Jh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return on(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Oa(Cn),il(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Ei(n)?Ea(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,qd())),on(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Ea(n),i!==null?(on(n),Hp(n,i)):(on(n),Id(n,r,null,a,t))):i?i!==e.memoizedState?(Ea(n),on(n),Hp(n,i)):(on(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Ea(n),on(n),Id(n,r,e,a,t)),null;case 27:if(Uu(n),t=lr.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ea(n);else{if(!a){if(n.stateNode===null)throw Error(I(166));return on(n),n.subtreeFlags&=-33554433,null}e=ma.current,Ei(n)?cp(n):(e=Jg(r,a,t),n.stateNode=e,Ea(n))}return on(n),n.subtreeFlags&=-33554433,null;case 5:if(Uu(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ea(n);else{if(!a){if(n.stateNode===null)throw Error(I(166));return on(n),n.subtreeFlags&=-33554433,null}if(i=ma.current,Ei(n))cp(n);else{var o=Bs(lr.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?o.createElement(r,{is:a.is}):o.createElement(r)}}i[Yn]=n,i[pt]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=i;e:switch($n(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Ea(n)}}return on(n),n.subtreeFlags&=-33554433,Id(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Ea(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(I(166));if(e=lr.current,Ei(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Hn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Yn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Pg(e.nodeValue,t)),e||yr(n,!0)}else e=Bs(e).createTextNode(a),e[Yn]=n,n.stateNode=e}return on(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Ei(n),t!==null){if(e===null){if(!a)throw Error(I(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(I(557));e[Yn]=n}else ei(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),e=!1}else t=qd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Tt(n),n):(Tt(n),null);if(n.flags&128)throw Error(I(558))}return on(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Ei(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(I(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(I(317));r[Yn]=n}else ei(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),r=!1}else r=qd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(Tt(n),n):(Tt(n),null)}return Tt(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),Go(n,n.updateQueue),on(n),null);case 4:return il(),e===null&&j0(n.stateNode.containerInfo),n.flags|=67108864,on(n),null;case 10:return Oa(n.type),on(n),null;case 19:if(i0(n),a=n.memoizedState,a===null)return on(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)Vl(a,!1);else{if(xn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=Iu(e),i!==null){for(n.flags|=128,Vl(a,!1),e=i.updateQueue,n.updateQueue=e,Go(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)a1(t,e),t=t.sibling;return As(n,Kn.current&1|2),He&&Ca(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Ct()>tc&&(n.flags|=128,r=!0,Vl(a,!1),n.lanes=4194304)}else{if(!r)if(e=Iu(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,Go(n,e),Vl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!He)return on(n),null}else 2*Ct()-a.renderingStartTime>tc&&t!==536870912&&(n.flags|=128,r=!0,Vl(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Ct(),e.sibling=null,i=Kn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||He?As(n,i):(t=i,dn(Vn,n),dn(Kn,t),Qn===null&&(Qn=n)),He&&Ca(n,a.treeForkCount),e}return on(n),null;case 22:case 23:return Tt(n),r0(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),t=n.updateQueue,t!==null&&Go(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Pn(Qr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Oa(Cn),on(n),null;case 25:return null;case 30:return n.flags|=33554432,on(n),null}throw Error(I(156,n.tag))}function Nw(e,n){switch(Jh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Oa(Cn),il(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Uu(n),null;case 31:if(n.memoizedState!==null){if(Tt(n),n.alternate===null)throw Error(I(340));ei()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Tt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(I(340));ei()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return i0(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return il(),null;case 10:return Oa(n.type),null;case 22:case 23:return Tt(n),r0(),e!==null&&Pn(Qr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Oa(Cn),null;case 25:return null;default:return null}}function tg(e,n){switch(Jh(n),n.tag){case 3:Oa(Cn),il();break;case 26:case 27:case 5:Uu(n);break;case 4:il();break;case 31:n.memoizedState!==null&&Tt(n);break;case 13:Tt(n);break;case 19:i0(n);break;case 10:Oa(n.type);break;case 22:case 23:Tt(n),r0(),e!==null&&Pn(Qr);break;case 24:Oa(Cn)}}function Fs(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,o=t.inst;a=i(),o.destroy=a}t=t.next}while(t!==r)}}catch(d){Je(n,n.return,d)}}function br(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var o=a.inst,d=o.destroy;if(d!==void 0){o.destroy=void 0,r=n;var m=t,p=d;try{p()}catch(b){Je(r,m,b)}}}a=a.next}while(a!==i)}}catch(b){Je(n,n.return,b)}}function ag(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{h1(n,t)}catch(a){Je(e,e.return,a)}}}function rg(e,n,t){t.props=li(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Je(e,n,a)}}function sa(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Da(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=Gg(i)),a=r.ref;break;case 7:if(e.stateNode===null){var o=new At(e);mt(e.child,!1,y3,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(d){Je(e,n,d)}}function kn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Je(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Je(e,n,r)}else t.current=null}function Fu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Fg(e.stateNode,n[t])}function Lp(e){for(var n=e.return;n!==null&&(w0(n)&&Fg(e.stateNode,n.stateNode),!S0(n));)n=n.return}function gs(e){for(var n=e.return;n!==null&&(w0(n)&&g3(e.stateNode,n.stateNode),!S0(n));)n=n.return}function S0(e){return e.tag===5||e.tag===3||e.tag===27}function w0(e){return e&&e.tag===7&&e.stateNode!==null}function Jf(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Je(e,e.return,r)}}function Gd(e,n,t){try{var a=e.stateNode;Jw(a,e.type,t,n),a[pt]=n}catch(r){Je(e,e.return,r)}}function ig(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Er(e.type)||e.tag===4}function Qd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ig(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Er(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function eh(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=da)),Fu(e,a),Ve=!0;else if(r!==4&&(r===27&&(Fu(e,a),a=null,Er(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(eh(e,n,t,a),e=e.sibling;e!==null;)eh(e,n,t,a),e=e.sibling}function Wu(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Fu(e,a),Ve=!0;else if(r!==4&&(r===27&&(Fu(e,a),a=null,Er(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Wu(e,n,t,a),e=e.sibling;e!==null;)Wu(e,n,t,a),e=e.sibling}function lg(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);$n(n,a,t),n[Yn]=e,n[pt]=t}catch(i){Je(e,e.return,i)}}var Ju=!1,Et=null;function kp(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ju=!0)}var ua=null;function Yp(){var e=ua;return ua=null,e}var dt=0;function zl(e,n,t,a,r){return dt=0,sg(e.child,n,t,a,r)}function sg(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var d=xh(o);a.push(d),d.view&&(i=!0)}else i||xh(o).view&&(i=!0);Ju=!0,Vg(o,dt===0?n:n+"_"+dt,t),dt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||sg(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function va(e,n){for(;e!==null;)e.tag===5?Ig(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||va(e.child,n)),e=e.sibling}function vu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(vu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(I(544));var t=n.name;n=La(n.default,n.share),n!=="none"&&(zl(e,t,n,null,!1)||va(e.child,!1))}e=e.sibling}}function nh(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=Da(a,t),i=La(a.default,t.paired?a.share:a.enter);i!=="none"?zl(e,r,i,null,!1)?(vu(e),t.paired||n||cl(e,a.onEnter)):va(e.child,!1):vu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nh(e,n),e=e.sibling;else vu(e)}function th(e){if(Et!==null&&Et.size!==0){var n=Et;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=La(t.default,t.share);if(i!=="none"&&(zl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,cl(e,t.onShare)):va(e.child,!1)),n.delete(a),n.size===0)break}}}th(e)}e=e.sibling}}}function ah(e){if(e.tag===30){var n=e.memoizedProps,t=Da(n,e.stateNode),a=Et!==null?Et.get(t):void 0,r=La(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(zl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Et.delete(t),cl(e,n.onShare)):cl(e,n.onExit):va(e.child,!1)),Et!==null&&th(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ah(e),e=e.sibling;else Et!==null&&th(e)}function og(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Da(n,e.stateNode);n=La(n.default,n.update),e.flags&=-5,n!=="none"&&zl(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&og(e);e=e.sibling}}function rh(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,va(e.child,!1))}rh(e)}e=e.sibling}}function yu(e){if(e.tag===30)e.stateNode.paired=null,va(e.child,!1),rh(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)yu(e),e=e.sibling;else rh(e)}function ug(e){for(e=e.child;e!==null;)e.tag===30?va(e.child,!1):e.subtreeFlags&33554432&&ug(e),e=e.sibling}function T0(e,n,t,a,r,i,o){for(var d=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(i!==null&&dt<i.length){var p=i[dt],b=xh(m);(p.view||b.view)&&(d=!0);var E;if(E=(e.flags&4)===0)if(b.clip)E=!0;else{E=p.rect;var S=b.rect;E=E.y!==S.y||E.x!==S.x||E.height!==S.height||E.width!==S.width}E&&(e.flags|=4),b.abs?b=!p.abs:(p=p.rect,b=b.rect,b=p.height!==b.height||p.width!==b.width),b&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Vg(m,dt===0?t:t+"_"+dt,r),d&&e.flags&4||(ua===null&&(ua=[]),ua.push(m,dt===0?a:a+"_"+dt,n.memoizedProps)),dt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:T0(e,n.child,t,a,r,i,o)&&(d=!0));n=n.sibling}return d}function cg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=Da(t,a),i=La(t.default,t.update),o;o=e.memoizedState,e.memoizedState=null,a=e;var d=e.child;dt=0,r=T0(a,d,r,r,i,o,!1),e.flags&4&&r&&cl(e,t.onUpdate)}else e.subtreeFlags&33554432&&cg(e);e=e.sibling}}var Mn=!1,Ze=!1,ta=!1,Zd=!1,qp=typeof WeakSet=="function"?WeakSet:Set,Bn=null,aa=!1,rs=!1,ec=!1,ih=!1;function _w(e,n,t){if(e=e.containerInfo,yh=vl,e=Zy(e),Zh(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var d=0,m=-1,p=-1,b=0,E=0,S=e,w=null;n:for(;;){for(var T;S!==a||i!==0&&S.nodeType!==3||(m=d+i),S!==o||r!==0&&S.nodeType!==3||(p=d+r),S.nodeType===3&&(d+=S.nodeValue.length),(T=S.firstChild)!==null;)w=S,S=T;for(;;){if(S===e)break n;if(w===a&&++b===i&&(m=d),w===o&&++E===r&&(p=d),(T=S.nextSibling)!==null)break;S=w,w=S.parentNode}S=T}a=m===-1||p===-1?null:{start:m,end:p}}else a=null}a=a||{start:0,end:0}}else a=null;for(gh={focusedElem:e,selectionRange:a},vl=!1,t=(t&335544064)===t,Bn=n,n=t?9270:1024;Bn!==null;){if(e=Bn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&ah(a[i]);if(e.alternate===null&&e.flags&2)t&&kp(e),Qo(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&ah(a),Qo(t);continue}else if(a!==null&&a.memoizedState!==null){t&&kp(e),Qo(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Bn=a):(t&&og(e),Qo(t))}}Et=null}function Qo(e){for(;Bn!==null;){var n=Bn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var o=li(n.type,r);t=i.getSnapshotBeforeUpdate(o,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(d){Je(n,n.return,d)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Sh(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Sh(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Da(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=La(r.default,r.update),r!=="none"&&zl(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(I(163))}if(a=n.sibling,a!==null){a.return=n.return,Bn=a;break}Bn=n.return}}function dg(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ra(e,t),a&4&&Fs(5,t);break;case 1:if(ra(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){Je(t,t.return,o)}else{var r=li(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Je(t,t.return,o)}}a&64&&ag(t),a&512&&sa(t,t.return);break;case 3:if(ra(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{h1(e,n)}catch(o){Je(t,t.return,o)}}break;case 27:n===null&&a&4&&lg(t);case 26:case 5:ra(e,t),n===null&&a&4&&Jf(t),a&512&&sa(t,t.return);break;case 12:ra(e,t);break;case 31:ra(e,t),a&4&&pg(e,t);break;case 13:ra(e,t),a&4&&vg(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=Yw.bind(null,t),S3(e,t))));break;case 22:if(a=t.memoizedState!==null||Mn,!a){var i=n!==null&&n.memoizedState!==null||Ze;n=Mn,r=Ze,Mn=a,(Ze=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),Xt(e,t,a)):ra(e,t),Mn=n,Ze=r}break;case 30:ra(e,t),a&512&&sa(t,t.return);break;case 7:a&512&&sa(t,t.return);default:ra(e,t)}}function lh(e,n){for(e=e.child;e!==null;)fg(e,n),e=e.sibling}function fg(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(m){Je(e,e.return,m)}sh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ve=!0}catch(m){Je(e,e.return,m)}break;case 18:try{var d=e.stateNode;n?nv(d,!0):nv(e.stateNode,!1)}catch(m){Je(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&lh(e,n);break;default:lh(e,n)}}function sh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:fg(t,a);break e;case 22:t.memoizedState===null&&sh(t,a);break e;default:sh(t,a)}}e=e.sibling}}function hg(e){var n=e.alternate;n!==null&&(e.alternate=null,hg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&wc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var vn=null,ot=!1;function Zt(e,n,t){for(t=t.child;t!==null;)mg(e,n,t),t=t.sibling}function mg(e,n,t){if(Nt&&typeof Nt.onCommitFiberUnmount=="function")try{Nt.onCommitFiberUnmount($s,t)}catch{}switch(t.tag){case 26:Ze||kn(t,n),Zt(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Ze&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ze||kn(t,n),gs(t);var a=vn,r=ot;Er(t.type)&&(vn=t.stateNode,ot=!1),Zt(e,n,t),e2(t.stateNode,t.type,t.memoizedProps),vn=a,ot=r;break;case 5:Ze||kn(t,n),gs(t);case 6:if(t.tag===6&&gs(t),a=vn,r=ot,vn=null,Zt(e,n,t),vn=a,ot=r,vn!==null)if(ot)try{(vn.nodeType===9?vn.body:vn.nodeName==="HTML"?vn.ownerDocument.body:vn).removeChild(t.stateNode),Ve=!0}catch(i){Je(t,n,i)}else try{vn.removeChild(t.stateNode),Ve=!0}catch(i){Je(t,n,i)}break;case 18:vn!==null&&(ot?(e=vn,ev(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),yl(e)):ev(vn,t.stateNode));break;case 4:a=vn,r=ot,vn=t.stateNode.containerInfo,ot=!0,Zt(e,n,t),vn=a,ot=r;break;case 0:case 11:case 14:case 15:br(2,t,n),Ze||br(4,t,n),Zt(e,n,t);break;case 1:Ze||(kn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&rg(t,n,a)),Zt(e,n,t);break;case 21:Zt(e,n,t);break;case 22:Ze=(a=Ze)||t.memoizedState!==null,Zt(e,n,t),Ze=a;break;case 30:kn(t,n),Zt(e,n,t);break;case 7:Ze||kn(t,n),Zt(e,n,t);break;default:Zt(e,n,t)}}function pg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{yl(e)}catch(t){Je(n,n.return,t)}}}function vg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yl(e)}catch(t){Je(n,n.return,t)}}function jw(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new qp),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new qp),n;default:throw Error(I(435,e.tag))}}function Zo(e,n){var t=jw(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=qw.bind(null,e,a);a.then(r,r)}})}function et(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],o=e,d=n,m=d;e:for(;m!==null;){switch(m.tag){case 27:if(Er(m.type)){vn=m.stateNode,ot=!1;break e}break;case 5:vn=m.stateNode,ot=!1;break e;case 3:case 4:vn=m.stateNode.containerInfo,ot=!0;break e}m=m.return}if(vn===null)throw Error(I(160));mg(o,d,i),vn=null,ot=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)yg(n,e,t),n=n.sibling}var Ft=null;function yg(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var o=a[i];o.ref.impl=o.nextImpl}et(n,e,t),nt(e),r&4&&(br(3,e,e.return),Fs(3,e),br(5,e,e.return));break;case 1:et(n,e,t),nt(e),r&512&&(Ze||a===null||kn(a,a.return)),r&64&&Mn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=Ft,et(n,e,t),nt(e),r&512&&(Ze||a===null||kn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Mn)e.stateNode=$g(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Gs]||a[Yn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),$n(a,n,t),a[Yn]=e,Un(a),n=a;break e;case"link":if(i=uv("link","href",r).get(n+(t.href||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(o,1);break n}}a=r.createElement(n),$n(a,n,t),r.head.appendChild(a);break;case"meta":if(i=uv("meta","content",r).get(n+(t.content||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(o,1);break n}}a=r.createElement(n),$n(a,n,t),r.head.appendChild(a);break;default:throw Error(I(468,n))}a[Yn]=e,Un(a),n=a}e.stateNode=n}else Mn||Eh(i,e.type,e.stateNode);else e.stateNode=ov(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Ze||n.parentNode.removeChild(n)):r.count--,t===null?Mn||Eh(i,e.type,e.stateNode):ov(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Gd(e,e.memoizedProps,a.memoizedProps);break;case 27:et(n,e,t),nt(e),r&512&&(Ze||a===null||kn(a,a.return)),a!==null&&r&4&&Gd(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ta,ta=!1,et(n,e,t),ta=i,nt(e),r&512&&(Ze||a===null||kn(a,a.return)),e.flags&32){n=e.stateNode;try{sl(n,""),Ve=!0}catch(b){Je(e,e.return,b)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Gd(e,n,a!==null?a.memoizedProps:n)),r&1024&&(Zd=!0);break;case 6:if(et(n,e,t),nt(e),r&4){if(e.stateNode===null)throw Error(I(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ve=!0}catch(b){Je(e,e.return,b)}}break;case 3:if(Ve=!1,Su=null,i=Ft,Ft=Us(n.containerInfo),et(n,e,t),Ft=i,nt(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{yl(n.containerInfo)}catch(b){Je(e,e.return,b)}Zd&&(Zd=!1,gg(e)),Ve=!1;break;case 4:r=ta,ta=Mn,a=Im(),i=Ft,Ft=Us(e.stateNode.containerInfo),et(n,e,t),nt(e),Ft=i,Ve&&rs&&(ec=!0),Ve=a,ta=r;break;case 12:et(n,e,t),nt(e);break;case 31:et(n,e,t),nt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zo(e,n)));break;case 13:et(n,e,t),nt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Bc=Ct()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zo(e,n)));break;case 22:i=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var d=Mn,m=Ze,p=ta;Mn=d||i,ta=p||i,Ze=m||o,et(n,e,t),Ze=m,ta=p,Mn=d,nt(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||o||Mn||Ze||(n=o||Ze,t=Mn,a=Ze,Mn=i||Mn,Ze=n,Xa(e,2),Mn=t,Ze=a),!i&&ta||lh(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Zo(e,t))));break;case 19:et(n,e,t),nt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Zo(e,n)));break;case 30:r&512&&(Ze||a===null||kn(a,a.return)),r=Im(),i=rs,o=(t&335544064)===t,d=e.memoizedProps,rs=o&&La(d.default,d.update)!=="none",et(n,e,t),nt(e),o&&a!==null&&Ve&&(e.flags|=4),rs=i,Ve=r;break;case 21:break;case 7:r&512&&(Ze||a===null||kn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:et(n,e,t),nt(e)}}function nt(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(ig(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(w0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(S0(r))break;r=r.return}var o=a;if(t==null)throw Error(I(160));switch(t.tag){case 27:var d=t.stateNode,m=Qd(e);Wu(e,m,d,o);break;case 5:var p=t.stateNode;t.flags&32&&(sl(p,""),t.flags&=-33);var b=Qd(e);Wu(e,b,p,o);break;case 3:case 4:var E=t.stateNode.containerInfo,S=Qd(e);eh(e,S,E,o);break;default:throw Error(I(161))}}catch(w){Je(e,e.return,w)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function gg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;gg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,vl=!0,n.reset(),vl=!1),e=e.sibling}}function zi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)bg(n,e),n=n.sibling;else cg(n)}function bg(e,n){var t=e.alternate;if(t===null)nh(e,!1);else switch(e.tag){case 3:if(ih=aa=!1,Yp(),zi(n,e),!aa&&!ec){if(e=ua,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Ig(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ih=!0}ua=null;break;case 5:zi(n,e);break;case 4:a=aa,aa=!1,zi(n,e),aa&&(ec=!0),aa=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?nh(e,!1):zi(n,e));break;case 30:a=aa,r=Yp(),aa=!1,zi(n,e),aa&&(e.flags|=4);var i=e.memoizedProps,o=e.stateNode;n=Da(i,o),o=Da(t.memoizedProps,o);var d=La(i.default,i.update);d==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,dt=0,n=T0(e,t,n,o,d,i,!0),dt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(cl(e,e.memoizedProps.onUpdate),ua=r):r!==null&&(r.push.apply(r,ua),ua=r),aa=e.flags&32?!0:a;break;default:zi(n,e)}}function ra(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)dg(e,n.alternate,n),n=n.sibling}function Xa(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:br(4,t,t.return),Xa(t,a);break;case 1:kn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&rg(t,t.return,r),Xa(t,a);break;case 27:a&2&&e2(t.stateNode,t.type,t.memoizedProps);case 5:kn(t,t.return),t.tag!==5&&t.tag!==27||gs(t),Xa(t,a);break;case 6:gs(t);break;case 26:kn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Ze||r.parentNode.removeChild(r),Xa(t,a);break;case 22:t.memoizedState===null&&Xa(t,a);break;case 30:kn(t,t.return),Xa(t,a);break;case 7:kn(t,t.return);default:Xa(t,a)}e=e.sibling}}function Xt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,o=i.flags,d=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:Xt(r,i,t),Fs(4,i);break;case 1:if(Xt(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(b){Je(a,a.return,b)}if(a=i,r=a.updateQueue,r!==null){var m=a.stateNode;try{var p=r.shared.hiddenCallbacks;if(p!==null)for(r.shared.hiddenCallbacks=null,r=0;r<p.length;r++)f1(p[r],m)}catch(b){Je(a,a.return,b)}}d&&o&64&&ag(i),sa(i,i.return);break;case 27:t&2&&lg(i);case 5:i.tag!==5&&i.tag!==27||Lp(i),Xt(r,i,t),d&&a===null&&o&4&&Jf(i),sa(i,i.return);break;case 6:Lp(i);break;case 26:m=i.stateNode,i.memoizedState!==null||m===null||Mn||Eh(Us(m.ownerDocument),i.type,m),Xt(r,i,t),d&&a===null&&o&4&&Jf(i),sa(i,i.return);break;case 12:Xt(r,i,t);break;case 31:Xt(r,i,t),d&&o&4&&pg(r,i);break;case 13:Xt(r,i,t),d&&o&4&&vg(r,i);break;case 22:i.memoizedState===null&&Xt(r,i,t),sa(i,i.return);break;case 30:Xt(r,i,t),sa(i,i.return);break;case 7:sa(i,i.return);default:Xt(r,i,t)}n=n.sibling}}function E0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&Zs(t))}function z0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Zs(e))}function Bt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)xg(e,n,t,a),n=n.sibling;else r&&ug(n)}function xg(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&yu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Bt(e,n,t,a),i&2048&&Fs(9,n);break;case 1:Bt(e,n,t,a);break;case 3:Bt(e,n,t,a),r&&ih&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&Zs(i)));break;case 12:if(i&2048){Bt(e,n,t,a),i=n.stateNode;try{var o=n.memoizedProps,d=o.id,m=o.onPostCommit;typeof m=="function"&&m(d,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(p){Je(n,n.return,p)}}else Bt(e,n,t,a);break;case 31:Bt(e,n,t,a);break;case 13:Bt(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,d=n.alternate,n.memoizedState!==null?(r&&d!==null&&d.memoizedState===null&&yu(d),o._visibility&2?Bt(e,n,t,a):bs(e,n)):(r&&d!==null&&d.memoizedState!==null&&yu(n),o._visibility&2?Bt(e,n,t,a):(o._visibility|=2,Di(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&E0(d,n);break;case 24:Bt(e,n,t,a),i&2048&&z0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(va(i.child,!0),va(n.child,!0))),Bt(e,n,t,a);break;default:Bt(e,n,t,a)}}function Di(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,o=n,d=t,m=a,p=o.flags;switch(o.tag){case 0:case 11:case 15:Di(i,o,d,m,r),Fs(8,o);break;case 23:break;case 22:var b=o.stateNode;o.memoizedState!==null?b._visibility&2?Di(i,o,d,m,r):bs(i,o):(b._visibility|=2,Di(i,o,d,m,r)),r&&p&2048&&E0(o.alternate,o);break;case 24:Di(i,o,d,m,r),r&&p&2048&&z0(o.alternate,o);break;default:Di(i,o,d,m,r)}n=n.sibling}}function bs(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:bs(t,a),r&2048&&E0(a.alternate,a);break;case 24:bs(t,a),r&2048&&z0(a.alternate,a);break;default:bs(t,a)}n=n.sibling}}var qr=8192;function Br(e,n,t){if(e.subtreeFlags&qr)for(e=e.child;e!==null;)Sg(e,n,t),e=e.sibling}function Sg(e,n,t){switch(e.tag){case 26:Br(e,n,t),e.flags&qr&&(e.memoizedState!==null?B3(t,Ft,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&dv(t,e)));break;case 5:Br(e,n,t),e.flags&qr&&(e=e.stateNode,(n&335544128)===n&&dv(t,e));break;case 3:case 4:var a=Ft;Ft=Us(e.stateNode.containerInfo),Br(e,n,t),Ft=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=qr,qr=16777216,Br(e,n,t),qr=a):Br(e,n,t));break;case 30:if(e.flags&qr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Et===null&&(Et=new Map),Et.set(a,r)}Br(e,n,t);break;default:Br(e,n,t)}}function wg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Il(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Bn=a,Eg(a,e)}wg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Tg(e),e=e.sibling}function Tg(e){switch(e.tag){case 0:case 11:case 15:Il(e),e.flags&2048&&br(9,e,e.return);break;case 3:Il(e);break;case 12:Il(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,gu(e)):Il(e);break;default:Il(e)}}function gu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Bn=a,Eg(a,e)}wg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:br(8,n,n.return),gu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,gu(n));break;default:gu(n)}e=e.sibling}}function Eg(e,n){for(;Bn!==null;){var t=Bn;switch(t.tag){case 0:case 11:case 15:br(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Zs(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Bn=a;else e:for(t=e;Bn!==null;){a=Bn;var r=a.sibling,i=a.return;if(hg(a),a===t){Bn=null;break e}if(r!==null){r.return=i,Bn=r;break e}Bn=i}}}var Ow={getCacheForType:function(e){var n=qn(Cn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return qn(Cn).controller.signal}},Aw=typeof WeakMap=="function"?WeakMap:Map,Ge=0,tn=null,ke=null,Pe=0,Fe=0,St=null,ar=!1,Cl=!1,C0=!1,Ua=0,xn=0,xr=0,Xr=0,nc=0,zt=0,ul=0,xs=null,ct=null,oh=!1,Bc=0,zg=0,tc=1/0,ac=null,fr=null,yn=0,Jt=null,si=null,pa=0,uh=0,ch=null,Cg=null,tl=null,al=null,rl=null,Ss=0,bu=null;function jt(){return Ge&2&&Pe!==0?Pe&-Pe:Ne.T!==null?_0():Oy()}function Ng(){if(zt===0)if(!(Pe&536870912)||He){var e=Lo;Lo<<=1,!(Lo&3932160)&&(Lo=262144),zt=e}else zt=536870912;return e=Vn.current,e!==null&&(e.flags|=32),zt}function cl(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=Gg(Da(e.memoizedProps,t))),al===null&&(al=[]),al.push(n.bind(null,a))}}function ht(e,n,t){(e===tn&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(dl(e,0),rr(e,Pe,zt,!1)),Is(e,t),(!(Ge&2)||e!==tn)&&(e===tn&&(!(Ge&2)&&(Xr|=t),xn===4&&rr(e,Pe,zt,!1)),ga(e))}function _g(e,n,t){if(Ge&6)throw Error(I(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||Vs(e,n),r=a?Mw(e,n):Xd(e,n,!0),i=a;do{if(r===0){Cl&&!a&&rr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!Dw(t)){r=Xd(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var d=e;r=xs;var m=d.current.memoizedState.isDehydrated;if(m&&(dl(d,o).flags|=256),o=Xd(d,o,!1),o!==2&&o!==6){if(C0&&!m){d.errorRecoveryDisabledLanes|=i,Xr|=i,r=4;break e}i=ct,ct=r,i!==null&&(ct===null?ct=i:ct.push.apply(ct,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){dl(e,0),rr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(I(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:rr(a,n,zt,!ar);break e;case 2:ct=null;break;case 3:case 5:break;default:throw Error(I(329))}if((n&62914560)===n&&(r=Bc+300-Ct(),10<r)){if(rr(a,n,zt,!ar),Sc(a,0,!0)!==0)break e;pa=n,a.timeoutHandle=O0(Pp.bind(null,a,t,ct,ac,oh,n,zt,Xr,ul,ar,i,"Throttled",-0,0),r);break e}Pp(a,t,ct,ac,oh,n,zt,Xr,ul,ar,i,null,-0,0)}}break}while(!0);ga(e)}function Pp(e,n,t,a,r,i,o,d,m,p,b,E,S,w){e.timeoutHandle=-1;var T=n.subtreeFlags,O=(i&335544064)===i;if(E=null,(O||T&8192||(T&16785408)===16785408)&&(E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:da},Et=null,Sg(n,i,E),O&&(T=E,O=e.containerInfo,O=(O.nodeType===9?O:O.ownerDocument).__reactViewTransition,O!=null&&(T.count++,T.waitingForViewTransition=!0,T=Hs.bind(T),O.finished.then(T,T))),T=(i&62914560)===i?Bc-Ct():(i&4194048)===i?zg-Ct():0,T=U3(E,T),T!==null)){pa=i,e.cancelPendingCommit=T($p.bind(null,e,n,i,t,a,r,o,d,m,p,b,E,null,S,w)),rr(e,i,o,!p);return}$p(e,n,i,t,a,r,o,d,m,p,b,E)}function Dw(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Ot(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function rr(e,n,t,a){n=zy(e,n),n&=~nc,n&=~Xr,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-_t(r),o=1<<i;a[i]=-1,r&=~o}t!==0&&Ny(e,t,n)}function Uc(){return Ge&6?!0:(Ws(0),!1)}function N0(){if(ke!==null){if(Fe===0)var e=ke.return;else e=ke,Na=mi=null,c0(e),Ji=null,Os=0,e=ke;for(;e!==null;)tg(e.alternate,e),e=e.return;ke=null}}function dl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,t3(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),pa=0,N0(),tn=e,ke=t=ja(e.current,null),Pe=n,Fe=0,St=null,ar=!1,Cl=Vs(e,n),C0=!1,ul=zt=nc=Xr=xr=xn=0,ct=xs=null,oh=!1,Ua=zy(e,n),Cc(),t}function jg(e,n){De=null,Ne.H=Zu,n===El||n===jc?(n=pp(),Fe=3):n===t0?(n=pp(),Fe=4):Fe=n===g0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,St=n,ke===null&&(xn=1,Xu(e,qt(n,e.current)))}function Og(){var e=Vn.current;return e===null?!0:(Pe&4194048)===Pe?Qn===null:(Pe&62914560)===Pe||Pe&536870912?e===Qn:!1}function Ag(){var e=Ne.H;return Ne.H=Zu,e===null?Zu:e}function Dg(){var e=Ne.A;return Ne.A=Ow,e}function rc(){xn=4,ar||(Pe&4194048)!==Pe&&Vn.current!==null||(Cl=!0),!(xr&134217727)&&!(Xr&134217727)||tn===null||rr(tn,Pe,zt,!1)}function Xd(e,n,t){var a=Ge;Ge|=2;var r=Ag(),i=Dg();(tn!==e||Pe!==n)&&(ac=null,dl(e,n)),n=!1;var o=xn;e:do try{if(Fe!==0&&ke!==null){var d=ke,m=St;switch(Fe){case 8:N0(),o=6;break e;case 3:case 2:case 9:case 6:Vn.current===null&&(n=!0);var p=Fe;if(Fe=0,St=null,Ii(e,d,m,p),t&&Cl){o=0;break e}break;default:p=Fe,Fe=0,St=null,Ii(e,d,m,p)}}Rw(),o=xn;break}catch(b){jg(e,b)}while(!0);return n&&e.shellSuspendCounter++,Na=mi=null,Ge=a,Ne.H=r,Ne.A=i,ke===null&&(tn=null,Pe=0,Cc()),o}function Rw(){for(;ke!==null;)Rg(ke)}function Mw(e,n){var t=Ge;Ge|=2;var a=Ag(),r=Dg();tn!==e||Pe!==n?(ac=null,tc=Ct()+500,dl(e,n)):Cl=Vs(e,n);e:do try{if(Fe!==0&&ke!==null){n=ke;var i=St;n:switch(Fe){case 1:Fe=0,St=null,Ii(e,n,i,1);break;case 2:case 9:if(mp(i)){Fe=0,St=null,Kp(n);break}n=function(){Fe!==2&&Fe!==9||tn!==e||(Fe=7),ga(e)},i.then(n,n);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:mp(i)?(Fe=0,St=null,Kp(n)):(Fe=0,St=null,Ii(e,n,i,7));break;case 5:var o=null;switch(ke.tag){case 26:o=ke.memoizedState;case 5:case 27:var d=ke;if(o?a2(o):d.stateNode.complete){Fe=0,St=null;var m=d.sibling;if(m!==null)ke=m;else{var p=d.return;p!==null?(ke=p,Hc(p)):ke=null}break n}}Fe=0,St=null,Ii(e,n,i,5);break;case 6:Fe=0,St=null,Ii(e,n,i,6);break;case 8:N0(),xn=6;break e;default:throw Error(I(462))}}Bw();break}catch(b){jg(e,b)}while(!0);return Na=mi=null,Ne.H=a,Ne.A=r,Ge=t,ke!==null?0:(tn=null,Pe=0,Cc(),xn)}function Bw(){for(;ke!==null&&!Wx();)Rg(ke)}function Rg(e){var n=ng(e.alternate,e,Ua);e.memoizedProps=e.pendingProps,n===null?Hc(e):ke=n}function Kp(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Ap(t,n,n.pendingProps,n.type,void 0,Pe);break;case 11:n=Ap(t,n,n.pendingProps,n.type.render,n.ref,Pe);break;case 5:c0(n);var a=n;a===Hn&&(He?(Pu(a),a.tag===5&&a.stateNode!=null&&(un=a.stateNode)):(Pu(a),He=!0));default:tg(t,n),n=ke=a1(n,Ua),n=ng(t,n,Ua)}e.memoizedProps=e.pendingProps,n===null?Hc(e):ke=n}function Ii(e,n,t,a){Na=mi=null,c0(n),Ji=null,Os=0;var r=n.return;try{if(ww(e,r,n,t,Pe)){xn=1,Xu(e,qt(t,e.current)),ke=null;return}}catch(i){if(r!==null)throw ke=r,i;xn=1,Xu(e,qt(t,e.current)),ke=null;return}n.flags&32768?(He||a===1?e=!0:Cl||Pe&536870912?e=!1:(ar=e=!0,(a===2||a===9||a===3||a===6)&&(a=Vn.current,a!==null&&a.tag===13&&(a.flags|=16384))),Mg(n,e)):Hc(n)}function Hc(e){var n=e;do{if(n.flags&32768){Mg(n,ar);return}e=n.return;var t=Cw(n.alternate,n,Ua);if(t!==null){ke=t;return}if(n=n.sibling,n!==null){ke=n;return}ke=n=e}while(n!==null);xn===0&&(xn=5)}function Mg(e,n){do{var t=Nw(e.alternate,e);if(t!==null){t.flags&=32767,ke=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){ke=e;return}ke=e=t}while(e!==null);xn=6,ke=null}function $p(e,n,t,a,r,i,o,d,m,p,b,E){e.cancelPendingCommit=null;do Lc();while(yn!==0);if(Ge&6)throw Error(I(327));if(n!==null){if(n===e.current)throw Error(I(177));e===tn&&(ke=tn=null,Pe=0),si=n,Jt=e,pa=t,ch=r,Cg=a,Uw(e,n,t,o,d,m,E)}}function Uw(e,n,t,a,r,i,o){var d=n.lanes|n.childLanes;if(uh=d,d|=Xh,oS(e,t,d,a,r,i),al=null,(t&335544064)===t?(rl=cw(e),a=10262):(rl=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,Pw(Hu,function(){return mh(),null})):(e.callbackNode=null,e.callbackPriority=0),Ju=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=Ne.T,Ne.T=null,r=Qe.p,Qe.p=2,i=Ge,Ge|=4;try{_w(e,n,t)}finally{Ge=i,Qe.p=r,Ne.T=a}}yn=1,Ju?tl=o3(o,e.containerInfo,rl,dh,fh,Lw,hh,mh,Hw):(dh(),fh(),hh())}function Hw(e){if(yn!==0){var n=Jt.onRecoverableError;n(e,{componentStack:null})}}function Lw(){yn===3&&(yn=0,bg(si,Jt),yn=4)}function dh(){if(yn===1){yn=0;var e=Jt,n=si,t=pa,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=Ne.T,Ne.T=null;var r=Qe.p;Qe.p=2;var i=Ge;Ge|=4;try{rs=ec=!1,yg(n,e,t),t=gh;var o=Zy(e.containerInfo),d=t.focusedElem,m=t.selectionRange;if(o!==d&&d&&d.ownerDocument&&Qy(d.ownerDocument.documentElement,d)){if(m!==null&&Zh(d)){var p=m.start,b=m.end;if(b===void 0&&(b=p),"selectionStart"in d)d.selectionStart=p,d.selectionEnd=Math.min(b,d.value.length);else{var E=d.ownerDocument||document,S=E&&E.defaultView||window;if(S.getSelection){var w=S.getSelection(),T=d.textContent.length,O=Math.min(m.start,T),H=m.end===void 0?O:Math.min(m.end,T);!w.extend&&O>H&&(o=H,H=O,O=o);var _=lp(d,O),N=lp(d,H);if(_&&N&&(w.rangeCount!==1||w.anchorNode!==_.node||w.anchorOffset!==_.offset||w.focusNode!==N.node||w.focusOffset!==N.offset)){var A=E.createRange();A.setStart(_.node,_.offset),w.removeAllRanges(),O>H?(w.addRange(A),w.extend(N.node,N.offset)):(A.setEnd(N.node,N.offset),w.addRange(A))}}}}for(E=[],w=d;w=w.parentNode;)w.nodeType===1&&E.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<E.length;d++){var D=E[d];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}vl=!!yh,gh=yh=null}finally{Ge=i,Qe.p=r,Ne.T=a}}e.current=n,yn=2}}function fh(){if(yn===2){yn=0;var e=Jt,n=si,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=Ne.T,Ne.T=null;var a=Qe.p;Qe.p=2;var r=Ge;Ge|=4;try{dg(e,n.alternate,n)}finally{Ge=r,Qe.p=a,Ne.T=t}}yn=3}}function hh(){if(yn===4||yn===3){yn=0;var e=tl;tl=null,Jx();var n=Jt,t=si,a=pa,r=Cg,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?yn=5:(yn=0,si=Jt=null,Bg(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(fr=null),Kh(a),t=t.stateNode,Nt&&typeof Nt.onCommitFiberRoot=="function")try{Nt.onCommitFiberRoot($s,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=Ne.T,i=Qe.p,Qe.p=2,Ne.T=null;try{for(var o=n.onRecoverableError,d=0;d<r.length;d++){var m=r[d];o(m.value,{componentStack:m.stack})}}finally{Ne.T=t,Qe.p=i}}if(r=al,o=rl,rl=null,r!==null&&(al=null,o===null&&(o=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(o),t!==void 0&&e.finished.finally(t);pa&3&&Lc(),ga(n),i=n.pendingLanes,a&261930&&i&42?n===bu?Ss++:(Ss=0,bu=n):(Ss=0,bu=null),Ws(0)}}function Bg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Zs(n)))}function Lc(){return tl!==null&&(tl.skipTransition(),tl=null),dh(),fh(),hh(),mh()}function mh(){if(yn!==5)return!1;var e=Jt,n=uh;uh=0;var t=Kh(pa),a=Ne.T,r=Qe.p;try{Qe.p=32>t?32:t,Ne.T=null,t=ch,ch=null;var i=Jt,o=pa;if(yn=0,si=Jt=null,pa=0,Ge&6)throw Error(I(331));var d=Ge;if(Ge|=4,Tg(i.current),xg(i,i.current,o,t),Ge=d,Ws(0,!1),Nt&&typeof Nt.onPostCommitFiberRoot=="function")try{Nt.onPostCommitFiberRoot($s,i)}catch{}return!0}finally{Qe.p=r,Ne.T=a,Bg(e,n)}}function Vp(e,n,t){n=qt(t,n),n=Gf(e.stateNode,n,2),e=ur(e,n,2),e!==null&&(Is(e,2),ga(e))}function Je(e,n,t){if(e.tag===3)Vp(e,e,t);else for(;n!==null;){if(n.tag===3){Vp(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(fr===null||!fr.has(a))){e=qt(t,e),t=X1(2),a=ur(n,t,2),a!==null&&(F1(t,a,n,e),Is(a,2),ga(a));break}}n=n.return}}function Fd(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new Aw;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(C0=!0,r.add(t),e=kw.bind(null,e,n,t),n.then(e,e))}function kw(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,tn===e&&(Pe&t)===t&&(xn===4||xn===3&&(Pe&62914560)===Pe&&300>Ct()-Bc?Ge&2?nc|=t:dl(e,0):nc|=t,ul===Pe&&(ul=0)),ga(e)}function Ug(e,n){n===0&&(n=Cy()),e=hi(e,n),e!==null&&(Is(e,n),ga(e))}function Yw(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Ug(e,t)}function qw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(I(314))}a!==null&&a.delete(n),Ug(e,t)}function Pw(e,n){return qh(e,n)}var fl=null,Ri=null,ph=!1,ic=!1,Wd=!1,ir=0;function ga(e){e!==Ri&&e.next===null&&(Ri===null?fl=Ri=e:Ri=Ri.next=e),ic=!0,ph||(ph=!0,$w())}function Ws(e,n){if(!Wd&&ic){Wd=!0;do for(var t=!1,a=fl;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var o=a.suspendedLanes,d=a.pingedLanes;i=(1<<31-_t(42|e)+1)-1,i&=r&~(o&~d),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Ip(a,i))}else i=Pe,i=Sc(a,a===tn?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||Vs(a,i)||(t=!0,Ip(a,i));a=a.next}while(t);Wd=!1}}function Kw(){Hg()}function Hg(){ic=ph=!1;var e=0;ir!==0&&n3()&&(e=ir);for(var n=Ct(),t=null,a=fl;a!==null;){var r=a.next,i=Lg(a,n);i===0?(a.next=null,t===null?fl=r:t.next=r,r===null&&(Ri=t)):(t=a,(e!==0||i&3)&&(ic=!0)),a=r}yn!==0&&yn!==5||Ws(e),ir!==0&&(ir=0)}function Lg(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-_t(i),d=1<<o,m=r[o];m===-1?(!(d&t)||d&a)&&(r[o]=sS(d,n)):m<=n&&(e.expiredLanes|=d),i&=~d}if(n=tn,t=Pe,t=Sc(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&jd(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||Vs(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&jd(a),Kh(t)){case 2:case 8:t=Ty;break;case 32:t=Hu;break;case 268435456:t=Ey;break;default:t=Hu}return a=kg.bind(null,e),t=qh(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&jd(a),e.callbackPriority=2,e.callbackNode=null,2}function kg(e,n){if(yn!==0&&yn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Lc()&&e.callbackNode!==t)return null;var a=Pe;return a=Sc(e,e===tn?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(_g(e,a,n),Lg(e,Ct()),e.callbackNode!=null&&e.callbackNode===t?kg.bind(null,e):null)}function Ip(e,n){if(Lc())return null;_g(e,n,!0)}function $w(){a3(function(){Ge&6?qh(wy,Kw):Hg()})}function _0(){if(ir===0){var e=ai;e===0&&(e=Ho,Ho<<=1,!(Ho&261888)&&(Ho=256)),ir=e}return ir}function Gp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:su(e)}function Vw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=Gp((r[pt]||null).action),o=a.submitter;o&&(n=(n=o[pt]||null)?Gp(n.formAction):o.getAttribute("formAction"),n!==null&&(i=n,o=null));var d=new Tc("action","action",null,a,r);e.push({event:d,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ir!==0){var m=new FormData(r,o);Vf(t,{pending:!0,data:m,method:r.method,action:i},null,m)}}else typeof i=="function"&&(d.preventDefault(),m=new FormData(r,o),Vf(t,{pending:!0,data:m,method:r.method,action:i},i,m))},currentTarget:r}]})}}for(var Jd=0;Jd<Mf.length;Jd++){var ef=Mf[Jd],Iw=ef.toLowerCase(),Gw=ef[0].toUpperCase()+ef.slice(1);ea(Iw,"on"+Gw)}ea(Fy,"onAnimationEnd");ea(Wy,"onAnimationIteration");ea(Jy,"onAnimationStart");ea("dblclick","onDoubleClick");ea("focusin","onFocus");ea("focusout","onBlur");ea(tw,"onTransitionRun");ea(aw,"onTransitionStart");ea(rw,"onTransitionCancel");ea(e1,"onTransitionEnd");ll("onMouseEnter",["mouseout","mouseover"]);ll("onMouseLeave",["mouseout","mouseover"]);ll("onPointerEnter",["pointerout","pointerover"]);ll("onPointerLeave",["pointerout","pointerover"]);di("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));di("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));di("onBeforeInput",["compositionend","keypress","textInput","paste"]);di("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));di("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));di("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Rs));function Yg(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var o=a.length-1;0<=o;o--){var d=a[o],m=d.instance,p=d.currentTarget;if(d=d.listener,m!==i&&r.isPropagationStopped())break e;i=d,r.currentTarget=p;try{i(r)}catch(b){ku(b)}r.currentTarget=null,i=m}else for(o=0;o<a.length;o++){if(d=a[o],m=d.instance,p=d.currentTarget,d=d.listener,m!==i&&r.isPropagationStopped())break e;i=d,r.currentTarget=p;try{i(r)}catch(b){ku(b)}r.currentTarget=null,i=m}}}}function Le(e,n){var t=n[Pm];t===void 0&&(t=n[Pm]=new Set);var a=e+"__bubble";t.has(a)||(qg(n,e,2,!1),t.add(a))}function nf(e,n,t){var a=0;n&&(a|=4),qg(t,e,a,n)}var Xo="_reactListening"+Math.random().toString(36).slice(2);function j0(e){if(!e[Xo]){e[Xo]=!0,Dy.forEach(function(t){t!=="selectionchange"&&(Qw.has(t)||nf(t,!1,e),nf(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Xo]||(n[Xo]=!0,nf("selectionchange",!1,n))}}function qg(e,n,t,a){switch(c2(n)){case 2:var r=Y3;break;case 8:r=q3;break;default:r=U0}t=r.bind(null,n,t,e),r=void 0,!Of||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function tf(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var d=a.stateNode.containerInfo;if(d===r)break;if(o===4)for(o=a.return;o!==null;){var m=o.tag;if((m===3||m===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;d!==null;){if(o=Pr(d),o===null)return;if(m=o.tag,m===5||m===6||m===26||m===27){a=i=o;continue e}d=d.parentNode}}a=a.return}Yy(function(){var p=i,b=Vh(t),E=[];e:{var S=n1.get(e);if(S!==void 0){var w=Tc,T=e;switch(e){case"keypress":if(uu(t)===0)break e;case"keydown":case"keyup":w=DS;break;case"focusin":T="focus",w=Bd;break;case"focusout":T="blur",w=Bd;break;case"beforeblur":case"afterblur":w=Bd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=xS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=HS;break;case Fy:case Wy:case Jy:w=TS;break;case e1:w=kS;break;case"scroll":case"scrollend":w=gS;break;case"wheel":w=qS;break;case"copy":case"cut":case"paste":w=zS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Wm;break;case"submit":w=BS;break;case"toggle":case"beforetoggle":w=KS}var O=(n&4)!==0,H=!O&&(e==="scroll"||e==="scrollend"),_=O?S!==null?S+"Capture":null:S;O=[];for(var N=p,A;N!==null;){var D=N;if(A=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||A===null||_===null||(D=zs(N,_),D!=null&&O.push(Ms(N,D,A))),H)break;N=N.return}0<O.length&&(S=new w(S,T,null,t,b),E.push({event:S,listeners:O}))}}if(!(n&7)){e:{if(w=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",w&&t!==jf&&(T=t.relatedTarget||t.fromElement)&&(Pr(T)||T[wl]))break e;(S||w)&&(T=b.window===b?b:(w=b.ownerDocument)?w.defaultView||w.parentWindow:window,S?(w=t.relatedTarget||t.toElement,S=p,w=w?Pr(w):null,w!==null&&(H=Ks(w),O=w.tag,w!==H||O!==5&&O!==27&&O!==6)&&(w=null)):(S=null,w=p),S!==w&&(O=Xm,D="onMouseLeave",_="onMouseEnter",N="mouse",(e==="pointerout"||e==="pointerover")&&(O=Wm,D="onPointerLeave",_="onPointerEnter",N="pointer"),H=S==null?T:ts(S),A=w==null?T:ts(w),T=new O(D,N+"leave",S,t,b),T.target=H,T.relatedTarget=A,D=null,Pr(b)===p&&(O=new O(_,N+"enter",w,t,b),O.target=A,O.relatedTarget=H,D=O),H=D,O=S&&w?yf(S,w,Zw):null,S!==null&&Qp(E,T,S,O,!1),w!==null&&H!==null&&Qp(E,H,w,O,!0)))}e:{if(S=p?ts(p):window,w=S.nodeName&&S.nodeName.toLowerCase(),w==="select"||w==="input"&&S.type==="file")var V=tp;else if(np(S))if(Iy)V=JS;else{V=FS;var F=XS}else w=S.nodeName,!w||w.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?p&&$h(p.elementType)&&(V=tp):V=WS;if(V&&(V=V(e,p))){Vy(E,V,t,b);break e}F&&F(e,S,p)}switch(F=p?ts(p):window,e){case"focusin":(np(F)||F.contentEditable==="true")&&(Yi=F,Df=p,ds=null);break;case"focusout":ds=Df=Yi=null;break;case"mousedown":Rf=!0;break;case"contextmenu":case"mouseup":case"dragend":Rf=!1,sp(E,t,b);break;case"selectionchange":if(nw)break;case"keydown":case"keyup":sp(E,t,b)}var J;if(Qh)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else ki?Ky(e,t)&&(te="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(te="onCompositionStart");te&&(Py&&t.locale!=="ko"&&(ki||te!=="onCompositionStart"?te==="onCompositionEnd"&&ki&&(J=qy()):(nr=b,Ih="value"in nr?nr.value:nr.textContent,ki=!0)),F=lc(p,te),0<F.length&&(te=new Fm(te,e,null,t,b),E.push({event:te,listeners:F}),J?te.data=J:(J=$y(t),J!==null&&(te.data=J)))),(J=VS?IS(e,t):GS(e,t))&&(te=lc(p,"onBeforeInput"),0<te.length&&(F=new Fm("onBeforeInput","beforeinput",null,t,b),E.push({event:F,listeners:te}),F.data=J)),Vw(E,e,p,t,b)}Yg(E,n)})}function Ms(e,n,t){return{instance:e,listener:n,currentTarget:t}}function lc(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=zs(e,t),r!=null&&a.unshift(Ms(e,r,i)),r=zs(e,n),r!=null&&a.push(Ms(e,r,i))),e.tag===3)return a;e=e.return}return[]}function Zw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Qp(e,n,t,a,r){for(var i=n._reactName,o=[];t!==null&&t!==a;){var d=t,m=d.alternate,p=d.stateNode;if(d=d.tag,m!==null&&m===a)break;d!==5&&d!==26&&d!==27||p===null||(m=p,r?(p=zs(t,i),p!=null&&o.unshift(Ms(t,p,m))):r||(p=zs(t,i),p!=null&&o.push(Ms(t,p,m)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Xw=/\r\n?/g,Fw=/\u0000|\uFFFD/g;function Zp(e){return(typeof e=="string"?e:""+e).replace(Xw,`
`).replace(Fw,"")}function Pg(e,n){return n=Zp(n),Zp(e)===n}function We(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||sl(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&sl(e,""+a);else return;break;case"className":Yo(e,"class",a);break;case"tabIndex":Yo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Yo(e,t,a);break;case"style":ky(e,a,i);return;case"data":if(n!=="object"){Yo(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=su(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&We(e,n,"name",r.name,r,null),We(e,n,"formEncType",r.formEncType,r,null),We(e,n,"formMethod",r.formMethod,r,null),We(e,n,"formTarget",r.formTarget,r,null)):(We(e,n,"encType",r.encType,r,null),We(e,n,"method",r.method,r,null),We(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=su(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=da);return;case"onScroll":a!=null&&Le("scroll",e);return;case"onScrollEnd":a!=null&&Le("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(I(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(I(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=su(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Le("beforetoggle",e),Le("toggle",e),lu(e,"popover",a);break;case"xlinkActuate":Ta(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ta(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ta(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ta(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ta(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ta(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ta(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ta(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ta(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":lu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=vS.get(t)||t,lu(e,t,a);else return}Ve=!0}function vh(e,n,t,a,r,i){switch(t){case"style":ky(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(I(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(I(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")sl(e,a);else if(typeof a=="number"||typeof a=="bigint")sl(e,""+a);else return;break;case"onScroll":a!=null&&Le("scroll",e);return;case"onScrollEnd":a!=null&&Le("scrollend",e);return;case"onClick":a!=null&&(e.onclick=da);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ry.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[pt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ve=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):lu(e,t,a)}return}Ve=!0}function $n(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Le("error",e),Le("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var o=t[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(I(137,n));default:We(e,n,i,o,t,null)}}r&&We(e,n,"srcSet",t.srcSet,t,null),a&&We(e,n,"src",t.src,t,null);return;case"input":Le("invalid",e);var d=i=o=r=null,m=null,p=null;for(a in t)if(t.hasOwnProperty(a)){var b=t[a];if(b!=null)switch(a){case"name":r=b;break;case"type":o=b;break;case"checked":m=b;break;case"defaultChecked":p=b;break;case"value":i=b;break;case"defaultValue":d=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(I(137,n));break;default:We(e,n,a,b,t,null)}}Uy(e,i,d,m,p,o,r,!1);return;case"select":Le("invalid",e),a=o=i=null;for(r in t)if(t.hasOwnProperty(r)&&(d=t[r],d!=null))switch(r){case"value":i=d;break;case"defaultValue":o=d;break;case"multiple":a=d;default:We(e,n,r,d,t,null)}n=i,t=o,e.multiple=!!a,n!=null?Xi(e,!!a,n,!1):t!=null&&Xi(e,!!a,t,!0);return;case"textarea":Le("invalid",e),i=r=a=null;for(o in t)if(t.hasOwnProperty(o)&&(d=t[o],d!=null))switch(o){case"value":a=d;break;case"defaultValue":r=d;break;case"children":i=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(I(91));break;default:We(e,n,o,d,t,null)}Ly(e,a,r,i);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:We(e,n,m,a,t,null)}return;case"dialog":Le("beforetoggle",e),Le("toggle",e),Le("cancel",e),Le("close",e);break;case"iframe":case"object":Le("load",e);break;case"video":case"audio":for(a=0;a<Rs.length;a++)Le(Rs[a],e);break;case"image":Le("error",e),Le("load",e);break;case"details":Le("toggle",e);break;case"embed":case"source":case"link":Le("error",e),Le("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in t)if(t.hasOwnProperty(p)&&(a=t[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(I(137,n));default:We(e,n,p,a,t,null)}return;default:if($h(n)){for(b in t)t.hasOwnProperty(b)&&(a=t[b],a!==void 0&&vh(e,n,b,a,t,void 0));return}}for(d in t)t.hasOwnProperty(d)&&(a=t[d],a!=null&&We(e,n,d,a,t,null))}var Ww={};function Jw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,d=null,m=null,p=null,b=null;for(w in t){var E=t[w];if(t.hasOwnProperty(w)&&E!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":m=E;default:a.hasOwnProperty(w)||We(e,n,w,null,a,E)}}for(var S in a){var w=a[S];if(E=t[S],a.hasOwnProperty(S)&&(w!=null||E!=null))switch(S){case"type":w!==E&&(Ve=!0),i=w;break;case"name":w!==E&&(Ve=!0),r=w;break;case"checked":w!==E&&(Ve=!0),p=w;break;case"defaultChecked":w!==E&&(Ve=!0),b=w;break;case"value":w!==E&&(Ve=!0),o=w;break;case"defaultValue":w!==E&&(Ve=!0),d=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(I(137,n));break;default:w!==E&&We(e,n,S,w,a,E)}}_f(e,o,d,m,p,b,i,r);return;case"select":w=o=d=S=null;for(i in t)if(m=t[i],t.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":w=m;default:a.hasOwnProperty(i)||We(e,n,i,null,a,m)}for(r in a)if(i=a[r],m=t[r],a.hasOwnProperty(r)&&(i!=null||m!=null))switch(r){case"value":i!==m&&(Ve=!0),S=i;break;case"defaultValue":i!==m&&(Ve=!0),d=i;break;case"multiple":i!==m&&(Ve=!0),o=i;default:i!==m&&We(e,n,r,i,a,m)}n=d,t=o,a=w,S!=null?Xi(e,!!t,S,!1):!!a!=!!t&&(n!=null?Xi(e,!!t,n,!0):Xi(e,!!t,t?[]:"",!1));return;case"textarea":w=S=null;for(d in t)if(r=t[d],t.hasOwnProperty(d)&&r!=null&&!a.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:We(e,n,d,null,a,r)}for(o in a)if(r=a[o],i=t[o],a.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":r!==i&&(Ve=!0),S=r;break;case"defaultValue":r!==i&&(Ve=!0),w=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(I(91));break;default:r!==i&&We(e,n,o,r,a,i)}Hy(e,S,w);return;case"option":for(var T in t)if(S=t[T],t.hasOwnProperty(T)&&S!=null&&!a.hasOwnProperty(T))switch(T){case"selected":e.selected=!1;break;default:We(e,n,T,null,a,S)}for(m in a)if(S=a[m],w=t[m],a.hasOwnProperty(m)&&S!==w&&(S!=null||w!=null))switch(m){case"selected":S!==w&&(Ve=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:We(e,n,m,S,a,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var O in t)S=t[O],t.hasOwnProperty(O)&&S!=null&&!a.hasOwnProperty(O)&&We(e,n,O,null,a,S);for(p in a)if(S=a[p],w=t[p],a.hasOwnProperty(p)&&S!==w&&(S!=null||w!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(I(137,n));break;default:We(e,n,p,S,a,w)}return;default:if($h(n)){for(var H in t)S=t[H],t.hasOwnProperty(H)&&S!==void 0&&!a.hasOwnProperty(H)&&vh(e,n,H,void 0,a,S);for(b in a)S=a[b],w=t[b],!a.hasOwnProperty(b)||S===w||S===void 0&&w===void 0||vh(e,n,b,S,a,w);return}}for(var _ in t)S=t[_],t.hasOwnProperty(_)&&S!=null&&!a.hasOwnProperty(_)&&We(e,n,_,null,a,S);for(E in a)S=a[E],w=t[E],!a.hasOwnProperty(E)||S===w||S==null&&w==null||We(e,n,E,S,a,w)}function Xp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function e3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,o=r.initiatorType,d=r.duration;if(i&&d&&Xp(o)){for(o=0,d=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],p=m.startTime;if(p>d)break;var b=m.transferSize,E=m.initiatorType;b&&Xp(E)&&(m=m.responseEnd,o+=b*(m<d?1:(d-p)/(m-p)))}if(--a,n+=8*(i+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var yh=null,gh=null;function Bs(e){return e.nodeType===9?e:e.ownerDocument}function Fp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Kg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function $g(e,n,t,a){return t=Bs(t).createElement(e),t[Yn]=a,t[pt]=n,$n(t,e,n),Un(t),t}function bh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var af=null;function n3(){var e=window.event;return e&&e.type==="popstate"?e===af?!1:(af=e,!0):(af=null,!1)}var O0=typeof setTimeout=="function"?setTimeout:void 0,t3=typeof clearTimeout=="function"?clearTimeout:void 0,Wp=typeof Promise=="function"?Promise:void 0,Jp=typeof requestAnimationFrame=="function"?requestAnimationFrame:O0,a3=typeof queueMicrotask=="function"?queueMicrotask:typeof Wp<"u"?function(e){return Wp.resolve(null).then(e).catch(r3)}:O0;function r3(e){setTimeout(function(){throw e})}function Er(e){return e==="head"}function ev(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),yl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")lf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,lf(t);for(var i=t.firstChild;i;){var o=i.nextSibling,d=i.nodeName;i[Gs]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=o}}else t==="body"&&lf(e.ownerDocument.body);t=r}while(t);yl(n)}function nv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function Vg(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Ig(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function i3(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function xh(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return i3(n,t,e)}function l3(e){return e.documentElement.clientHeight}function s3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function o3(e,n,t,a,r,i,o,d,m){var p=n.nodeType===9?n:n.ownerDocument;try{var b=p.startViewTransition({update:function(){var S=p.defaultView,w=S.navigation&&S.navigation.transition,T=p.fonts.status;a();var O=[];if(T==="loaded"&&(l3(p),p.fonts.status==="loading"&&O.push(p.fonts.ready)),T=O.length,e!==null)for(var H=e.suspenseyImages,_=0,N=0;N<H.length;N++){var A=H[N];if(!A.complete){var D=A.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<S.innerHeight&&D.left<S.innerWidth){if(_+=r2(A),_>wu){O.length=T;break}A=new Promise(s3.bind(A)),O.push(A)}}}if(0<O.length)return S=Promise.race([Promise.all(O),new Promise(function(V){return setTimeout(V,500)})]).then(r,r),(w?Promise.allSettled([w.finished,S]):S).then(i,i);if(r(),w)return w.finished.then(i,i);i()},types:t});p.__reactViewTransition=b;var E=[];return b.ready.then(function(){for(var S=p.documentElement.getAnimations({subtree:!0}),w=0;w<S.length;w++){var T=S[w],O=T.effect,H=O.pseudoElement;if(H!=null&&H.startsWith("::view-transition")){E.push(T),T=O.getKeyframes();for(var _=H=void 0,N=!0,A=0;A<T.length;A++){var D=T[A],V=D.width;if(H===void 0)H=V;else if(H!==V){N=!1;break}if(V=D.height,_===void 0)_=V;else if(_!==V){N=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}N&&H!==void 0&&_!==void 0&&(O.setKeyframes(T),N=getComputedStyle(O.target,O.pseudoElement),N.width!==H||N.height!==_)&&(N=T[0],N.width=H,N.height=_,N=T[T.length-1],N.width=H,N.height=_,O.setKeyframes(T))}}o()},function(S){p.__reactViewTransition===b&&(p.__reactViewTransition=null);try{if(typeof S=="object"&&S!==null)switch(S.name){case"InvalidStateError":(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null)}S!==null&&m(S)}finally{a(),r(),o()}}),b.finished.finally(function(){for(var S=0;S<E.length;S++)E[S].cancel();p.__reactViewTransition===b&&(p.__reactViewTransition=null),d()}),b}catch{return a(),r(),o(),null}}function Kr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Kr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:an({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Kr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};Kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Gg(e){return{name:e,group:new Kr("group",e),imagePair:new Kr("image-pair",e),old:new Kr("old",e),new:new Kr("new",e)}}function At(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}At.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Qg(i,e,n,t)===-1){var o=this,d=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(d=function(m){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=hl(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:d,cleanup:r}),mt(this._fragmentFiber.child,!1,u3,e,d,a)}this._eventListeners=i}};function u3(e,n,t,a){return An(e).addEventListener(n,t,a),!1}At.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=Qg(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=hl(r.optionsOrUseCapture),mt(this._fragmentFiber.child,!1,c3,e,t,r),a.splice(n,1),i!==null&&i()}};function c3(e,n,t,a){return An(e).removeEventListener(n,t,a),!1}function hl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function tv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Qg(e,n,t,a){if(e.length===0)return-1;a=tv(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&tv(i.optionsOrUseCapture)===a)return r}return-1}At.prototype.dispatchEvent=function(e){var n=ci(this._fragmentFiber);if(n===null)return!0;n=An(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,hl(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,hl(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};At.prototype.focus=function(e){mt(this._fragmentFiber.child,!0,Zg,e,void 0,void 0)};function Zg(e,n){return e.tag===6?!1:(e=An(e),w3(e,n))}At.prototype.focusLast=function(e){var n=[];mt(this._fragmentFiber.child,!0,A0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Zg(n[t],e);t--);};function A0(e,n){return n.push(e),!1}At.prototype.blur=function(){var e=ci(this._fragmentFiber);e!==null&&(e=An(e),e=Bs(e).activeElement,e!==null&&mt(this._fragmentFiber.child,!1,d3,e,void 0,void 0))};function d3(e,n){return e.tag===6?!1:(e=An(e),e===n||e.contains(n)?(n.blur(),!0):!1)}At.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),mt(this._fragmentFiber.child,!1,f3,e,void 0,void 0)};function f3(e,n){return e.tag===6||(e=An(e),n.observe(e)),!1}At.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),mt(this._fragmentFiber.child,!1,h3,e,void 0,void 0);for(var t=n=0;t<Wt.length;t++){var a=Wt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Wt[n++]=a}Wt.length=n}};function h3(e,n){return e.tag===6||(e=An(e),n.unobserve(e)),!1}var Wt=[],rf=!1;function m3(e,n,t){Wt.push({fragmentInstance:e,observer:n,instance:t}),rf||(rf=!0,T3(function(){rf=!1;var a=Wt;Wt=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}At.prototype.getClientRects=function(){var e=[];return mt(this._fragmentFiber.child,!1,p3,e,void 0,void 0),e};function p3(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=An(e),n.push.apply(n,e.getClientRects());return!1}At.prototype.getRootNode=function(e){var n=ci(this._fragmentFiber);return n===null?this:An(n).getRootNode(e)};At.prototype.compareDocumentPosition=function(e){var n=ci(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];mt(this._fragmentFiber.child,!1,A0,t,void 0,void 0);var a=An(n);if(t.length===0){if(t=a,Um(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=gy(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=An(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=An(t[0]),r=An(t[t.length-1]);var i=Um(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),d=r.compareDocumentPosition(e),m=o&Node.DOCUMENT_POSITION_CONTAINED_BY||d&Node.DOCUMENT_POSITION_CONTAINED_BY;return d=a&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&d&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||m||d?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||v3(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function v3(e,n,t,a,r){var i=Pr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=ci(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=yf(t,i,Hm),n===null?n=!1:(mt(n,!0,$x,i,t),i=Bi,Bi=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=yf(a,i,Hm),n===null?n=!1:(mt(n,!0,Vx,i,a),i=Bi,vf=Bi=null,n=i!==null)),n):!1}function av(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}At.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(I(566));var n=[];mt(this._fragmentFiber.child,!1,A0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=gy(this._fragmentFiber);if(a=t?a[1]||a[0]||ci(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=An(a),av(e,t);return}if(a=An(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=An(r),av(r,t)):An(r).scrollIntoView(e),a+=t?-1:1}};function y3(e,n){return e=An(e),Xg(e,n),!1}function Xg(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Fg(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,hl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var o=0,d=0;d<Wt.length;d++){var m=Wt[d];(m.fragmentInstance!==n||m.observer!==i||m.instance!==e)&&(Wt[o++]=m)}Wt.length=o,i.observe(e)}),Xg(e,n))}function g3(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,hl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?m3(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Sh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Sh(t),wc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function b3(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Gs])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function x3(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Kt(e.nextSibling),e===null))return null;return e}function Wg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Kt(e.nextSibling),e===null))return null;return e}function wh(e){return e.data==="$?"||e.data==="$~"}function D0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function S3(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Kt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Th=null;function rv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Kt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function iv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function w3(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function T3(e){Jp(function(){Jp(function(n){return e(n)})})}function Jg(e,n,t){switch(n=Bs(t),e){case"html":if(e=n.documentElement,!e)throw Error(I(452));return e;case"head":if(e=n.head,!e)throw Error(I(453));return e;case"body":if(e=n.body,!e)throw Error(I(454));return e;default:throw Error(I(451))}}function e2(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&We(e,n,a,null,Ww,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===da&&(e.onclick=null),wc(e)}function lf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);wc(e)}var $t=new Map,lv=new Set;function Us(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var ka=Qe.d;Qe.d={f:E3,r:z3,D:C3,C:N3,L:_3,m:j3,X:A3,S:O3,M:D3};function E3(){var e=ka.f(),n=Uc();return e||n}function z3(e){var n=Tl(e);n!==null&&n.tag===5&&n.type==="form"?k1(n):ka.r(e)}var Nl=typeof document>"u"?null:document;function n2(e,n,t){var a=Nl;if(a&&typeof n=="string"&&n){var r=Yt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),lv.has(r)||(lv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),$n(n,"link",e),Un(n),a.head.appendChild(n)))}}function C3(e){ka.D(e),n2("dns-prefetch",e,null)}function N3(e,n){ka.C(e,n),n2("preconnect",e,n)}function _3(e,n,t){ka.L(e,n,t);var a=Nl;if(a&&e&&n){var r='link[rel="preload"][as="'+Yt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Yt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Yt(t.imageSizes)+'"]')):r+='[href="'+Yt(e)+'"]';var i=r;switch(n){case"style":i=ml(e);break;case"script":i=_l(e)}if(!($t.has(i)||(e=an({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),$t.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Js(i))||n==="script"&&a.querySelector(eo(i))))){var o=a.createElement("link");$n(o,"link",e),n==="style"&&(o[Lu]=!0,o.onload=o.onerror=function(){Ay(o)}),Un(o),a.head.appendChild(o)}}}function j3(e,n){ka.m(e,n);var t=Nl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Yt(a)+'"][href="'+Yt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=_l(e)}if(!$t.has(i)&&(e=an({rel:"modulepreload",href:e},n),$t.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(eo(i)))return}a=t.createElement("link"),$n(a,"link",e),Un(a),t.head.appendChild(a)}}}function O3(e,n,t){ka.S(e,n,t);var a=Nl;if(a&&e){var r=Zi(a).hoistableStyles,i=ml(e);n=n||"default";var o=r.get(i);if(!o){var d={loading:0,preload:null};if(o=a.querySelector(Js(i)))d.loading=5;else{e=an({rel:"stylesheet",href:e,"data-precedence":n},t),(t=$t.get(i))&&R0(e,t);var m=o=a.createElement("link");Un(m),$n(m,"link",e),m._p=new Promise(function(p,b){m.onload=p,m.onerror=b}),m.addEventListener("load",function(){d.loading|=1}),m.addEventListener("error",function(){d.loading|=2}),d.loading|=4,xu(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:d},r.set(i,o)}}}function A3(e,n){ka.X(e,n);var t=Nl;if(t&&e){var a=Zi(t).hoistableScripts,r=_l(e),i=a.get(r);i||(i=t.querySelector(eo(r)),i||(e=an({src:e,async:!0},n),(n=$t.get(r))&&M0(e,n),i=t.createElement("script"),Un(i),$n(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function D3(e,n){ka.M(e,n);var t=Nl;if(t&&e){var a=Zi(t).hoistableScripts,r=_l(e),i=a.get(r);i||(i=t.querySelector(eo(r)),i||(e=an({src:e,async:!0,type:"module"},n),(n=$t.get(r))&&M0(e,n),i=t.createElement("script"),Un(i),$n(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function sv(e,n,t,a){var r=(r=lr.current)?Us(r):null;if(!r)throw Error(I(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=ml(t.href),n=Zi(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=ml(t.href);var i=Zi(r).hoistableStyles,o=i.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=r.querySelector(Js(e)))?i._p||(o.instance=i,o.state.loading=5):(i=$t.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},$t.set(e,i)),R3(r,e,i,o.state))),n&&a===null)throw Error(I(528,""));return o}if(n&&a!==null)throw Error(I(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=_l(t),n=Zi(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(I(444,e))}}function ml(e){return'href="'+Yt(e)+'"'}function Js(e){return'link[rel="stylesheet"]['+e+"]"}function t2(e){return an({},e,{"data-precedence":e.precedence,precedence:null})}function R3(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Lu]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Lu]=!0,n.onload=n.onerror=Ay.bind(null,n),$n(n,"link",t),Un(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function _l(e){return'[src="'+Yt(e)+'"]'}function eo(e){return"script[async]"+e}function ov(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Yt(t.href)+'"]');if(a)return n.instance=a,Un(a),a;var r=an({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Un(a),$n(a,"style",r),xu(a,t.precedence,e),n.instance=a;case"stylesheet":r=ml(t.href);var i=e.querySelector(Js(r));if(i)return n.state.loading|=4,n.instance=i,Un(i),i;a=t2(t),(r=$t.get(r))&&R0(a,r),i=(e.ownerDocument||e).createElement("link"),Un(i);var o=i;return o._p=new Promise(function(d,m){o.onload=d,o.onerror=m}),$n(i,"link",a),n.state.loading|=4,xu(i,t.precedence,e),n.instance=i;case"script":return i=_l(t.src),(r=e.querySelector(eo(i)))?(n.instance=r,Un(r),r):(a=t,(r=$t.get(i))&&(a=an({},t),M0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Un(r),$n(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(I(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,xu(a,t.precedence,e));return n.instance}function xu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,o=0;o<a.length;o++){var d=a[o];if(d.dataset.precedence===n)i=d;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function R0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function M0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Su=null;function uv(e,n,t){if(Su===null){var a=new Map,r=Su=new Map;r.set(t,a)}else r=Su,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[Gs]||i[Yn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(n)||"";o=e+o;var d=a.get(o);d?d.push(i):a.set(o,[i])}}return a}function Eh(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function M3(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function cv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function a2(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function r2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function dv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=r2(n),e.suspenseyImages.push(n)),e=H3.bind(e),n.decode().then(e,e))}function B3(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=ml(a.href),i=n.querySelector(Js(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Hs.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Un(i);return}i=n.ownerDocument||n,a=t2(a),(r=$t.get(r))&&R0(a,r),i=i.createElement("link"),Un(i);var o=i;o._p=new Promise(function(d,m){o.onload=d,o.onerror=m}),$n(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=Hs.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var wu=0;function U3(e,n){return e.stylesheets&&e.count===0&&Tu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Tu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&wu===0&&(wu=62500*e3());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Tu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>wu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function i2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Tu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Hs(){this.count--,i2(this)}function H3(){this.imgCount--,i2(this)}var sc=null;function Tu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,sc=new Map,n.forEach(L3,e),sc=null,Hs.call(e))}function L3(e,n){if(!(n.state.loading&4)){var t=sc.get(e);if(t)var a=t.get(null);else{t=new Map,sc.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}r=n.instance,o=r.getAttribute("data-precedence"),i=t.get(o)||a,i===a&&t.set(null,r),t.set(o,r),this.count++,a=Hs.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var pl={$$typeof:ca,Provider:null,Consumer:null,_currentValue:Ir,_currentValue2:Ir,_threadCount:0};function k3(e,n,t,a,r,i,o,d,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Od(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Od(0),this.hiddenUpdates=Od(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function l2(e,n,t,a,r,i,o,d,m,p,b,E){return e=new k3(e,n,t,o,m,p,b,E,d),n=1,i===!0&&(n|=24),i=ft(3,null,null,n),e.current=i,i.stateNode=e,n=e0(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},a0(i),e}function s2(e){return e?(e=Ki,e):Ki}function o2(e,n,t,a,r,i){r=s2(r),a.context===null?a.context=r:a.pendingContext=r,a=or(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=ur(e,a,n),t!==null&&(ht(t,e,n),hs(t,e,n))}function fv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function B0(e,n){fv(e,n),(e=e.alternate)&&fv(e,n)}function u2(e){if(e.tag===13||e.tag===31){var n=hi(e,67108864);n!==null&&ht(n,e,67108864),B0(e,67108864)}}function hv(e){if(e.tag===13||e.tag===31){var n=jt();n=Ph(n);var t=hi(e,n);t!==null&&ht(t,e,n),B0(e,n)}}var vl=!0;function Y3(e,n,t,a){var r=Ne.T;Ne.T=null;var i=Qe.p;try{Qe.p=2,U0(e,n,t,a)}finally{Qe.p=i,Ne.T=r}}function q3(e,n,t,a){var r=Ne.T;Ne.T=null;var i=Qe.p;try{Qe.p=8,U0(e,n,t,a)}finally{Qe.p=i,Ne.T=r}}function U0(e,n,t,a){if(vl){var r=zh(a);if(r===null)tf(e,n,a,oc,t),mv(e,a);else if(K3(r,e,n,t,a))a.stopPropagation();else if(mv(e,a),n&4&&-1<P3.indexOf(e)){for(;r!==null;){var i=Tl(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=kr(i.pendingLanes);if(o!==0){var d=i;for(d.pendingLanes|=2,d.entangledLanes|=2;o;){var m=1<<31-_t(o);d.entanglements[1]|=m,o&=~m}ga(i),!(Ge&6)&&(tc=Ct()+500,Ws(0))}}break;case 31:case 13:d=hi(i,2),d!==null&&ht(d,i,2),Uc(),B0(i,2)}if(i=zh(a),i===null&&tf(e,n,a,oc,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else tf(e,n,a,null,t)}}function zh(e){return e=Vh(e),H0(e)}var oc=null;function H0(e){if(oc=null,e=Pr(e),e!==null){var n=Ks(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=py(n),e!==null)return e;e=null}else if(t===31){if(e=vy(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return oc=e,null}function c2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(eS()){case wy:return 2;case Ty:return 8;case Hu:case nS:return 32;case Ey:return 268435456;default:return 32}default:return 32}}var Ch=!1,hr=null,mr=null,pr=null,Ls=new Map,ks=new Map,Ja=[],P3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function mv(e,n){switch(e){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":pr=null;break;case"pointerover":case"pointerout":Ls.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ks.delete(n.pointerId)}}function Gl(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Tl(n),n!==null&&u2(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function K3(e,n,t,a,r){switch(n){case"focusin":return hr=Gl(hr,e,n,t,a,r),!0;case"dragenter":return mr=Gl(mr,e,n,t,a,r),!0;case"mouseover":return pr=Gl(pr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return Ls.set(i,Gl(Ls.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,ks.set(i,Gl(ks.get(i)||null,e,n,t,a,r)),!0}return!1}function d2(e){var n=Pr(e.target);if(n!==null){var t=Ks(n);if(t!==null){if(n=t.tag,n===13){if(n=py(t),n!==null){e.blockedOn=n,qm(e.priority,function(){hv(t)});return}}else if(n===31){if(n=vy(t),n!==null){e.blockedOn=n,qm(e.priority,function(){hv(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Eu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=zh(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);jf=a,t.target.dispatchEvent(a),jf=null}else return n=Tl(t),n!==null&&u2(n),e.blockedOn=t,!1;n.shift()}return!0}function pv(e,n,t){Eu(e)&&t.delete(n)}function $3(){Ch=!1,hr!==null&&Eu(hr)&&(hr=null),mr!==null&&Eu(mr)&&(mr=null),pr!==null&&Eu(pr)&&(pr=null),Ls.forEach(pv),ks.forEach(pv)}function Fo(e,n){e.blockedOn===n&&(e.blockedOn=null,Ch||(Ch=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,$3)))}var Wo=null;function vv(e){Wo!==e&&(Wo=e,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,function(){Wo===e&&(Wo=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(H0(a||t)===null)continue;break}var i=Tl(t);i!==null&&(e.splice(n,3),n-=3,Vf(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function yl(e){function n(m){return Fo(m,e)}hr!==null&&Fo(hr,e),mr!==null&&Fo(mr,e),pr!==null&&Fo(pr,e),Ls.forEach(n),ks.forEach(n);for(var t=0;t<Ja.length;t++){var a=Ja[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Ja.length&&(t=Ja[0],t.blockedOn===null);)d2(t),t.blockedOn===null&&Ja.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],o=r[pt]||null;if(typeof i=="function")o||vv(t);else if(o){var d=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[pt]||null)d=o.formAction;else if(H0(r)!==null)continue}else d=o.action;typeof d=="function"?t[a+1]=d:(t.splice(a,3),a-=3),vv(t)}}}function f2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function L0(e){this._internalRoot=e}kc.prototype.render=L0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(I(409));var t=n.current,a=jt();o2(t,a,e,n,null,null)};kc.prototype.unmount=L0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;o2(e.current,2,null,e,null,null),Uc(),n[wl]=null}};function kc(e){this._internalRoot=e}kc.prototype.unstable_scheduleHydration=function(e){if(e){var n=Oy();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Ja.length&&n!==0&&n<Ja[t].priority;t++);Ja.splice(t,0,e),t===0&&d2(e)}};var yv=hy.version;if(yv!=="19.3.1")throw Error(I(527,yv,"19.3.1"));Qe.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(I(188)):(e=Object.keys(e).join(","),Error(I(268,e)));return e=Kx(n),e=e!==null?yy(e):null,e=e===null?null:e.stateNode,e};var V3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ne,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jo.isDisabled&&Jo.supportsFiber)try{$s=Jo.inject(V3),Nt=Jo}catch{}}bc.createRoot=function(e,n){if(!my(e))throw Error(I(299));var t=!1,a="",r=G1,i=Q1,o=Z1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=l2(e,1,!1,null,null,t,a,null,r,i,o,f2),e[wl]=n.current,j0(e),new L0(n)};bc.hydrateRoot=function(e,n,t){if(!my(e))throw Error(I(299));var a=!1,r="",i=G1,o=Q1,d=Z1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=l2(e,1,!0,n,t??null,a,r,m,i,o,d,f2),n.context=s2(null),t=n.current,a=jt(),a=Ph(a),r=or(a),r.callback=null,ur(t,r,a),t=a,n.current.lanes=t,Is(n,t),ga(n),e[wl]=n.current,j0(e),new kc(n)};bc.version="19.3.1";function h2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(h2)}catch(e){console.error(e)}}h2(),sy.exports=bc;var I3=sy.exports;const G3={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},Q3="--accent",Z3=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function X3(e){return typeof e=="string"&&Z3.test(e.trim())}function F3(e,n){var a;const t="documentElement"in n?n.documentElement:n;X3(e.accentColor)&&t.style.setProperty(Q3,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,n)=>({zh:e,en:n}),W3=[1,2,3],J3=["mainProduct","service","thirdParty"],eT=[2,3,4,5],nT=[1,2,3,4,5],tT=[1,2,3,4,5],aT=["q1","q2","q3","q4","y2","y3","y4","y5"],gv={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},rT=[-.5,.5],iT=[0,.6],uc=[0,1],m2=[0,1e6],bv=[0,1e8],lT=[0,1e5],sT=1,oT=10,uT=[1,50],cT=0,dT=.5,fT=.1,p2={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},v2={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},hT=["E","F","G","H"],mT=["I","J","K","L","M"],pT=["H","I","J","K","L"],vT=["H","I","J","K","L","M","N","O"],eu={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},yT={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function gT(e){const n=yT[e.id];return n===void 0?e:{...e,anchor:n}}const Fr=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),bT=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),xT=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),ST=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${dT} && plan[${JSON.stringify(e)}] > ${fT}`}),wT=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),ws={source:"待補來源",asOf:"unverified"},TT=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...ws},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...ws},{segment:"消費硬體回購",range:[.15,.4],...ws}],ET=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...ws}]},zT=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...ws}],gl=e=>ie(`收入流 ${e}`,`Stream ${e}`),CT=(e,n)=>ie(`收入流 ${e}：${gv[n].zh}`,`Stream ${e}: ${gv[n].en}`);function NT(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${gl(e).zh}名稱`,`${gl(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${p2[e].name}`,repeat:"stream"}}function _T(e,n,t){const a=`product.stream.${e}.element.${n}`,r=CT(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},o=eT.map((E,S)=>({id:`${a}.priceChange.${E}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${E} 年調價`,`${r.en} price change, year ${E}`),question:ie(`第 ${E} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${E}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:rT,...E===2?{benchmarks:zT()}:{},sanityRules:[bT()],leverage:"low",source:`T1!${hT[S]}${t}`,repeat:"year"})),d=nT.map((E,S)=>{const w=`${a}.grossMargin.${E}`,T=E>1?`${a}.grossMargin.${E-1}`:void 0;return{id:w,session:1,unit:"percent",label:ie(`${r.zh} 第 ${E} 年毛利率`,`${r.en} gross margin, year ${E}`),question:ie(`第 ${E} 年，每賣 100 元能留下幾元毛利？`,`In year ${E}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:uc,...E===1?{benchmarks:ET(n)}:{},sanityRules:T===void 0?[Fr()]:[Fr(),wT(T)],leverage:"high",source:`T1!${mT[S]}${t}`,repeat:"year"}}),m=(E,S,w,T,O,H)=>({id:`${a}.${E}`,session:1,unit:"percent",label:ie(`${r.zh} ${w}`,`${r.en} ${T}`),question:O,why:H,affects:["revenue","grossProfit"],default:0,validRange:uc,sanityRules:[Fr()],leverage:"medium",source:`T1!${S}${t}`,repeat:"element"}),p={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:sT,sanityRules:[xT()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function b(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...o,...d,p,...b()]}function jT(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${gl(e).zh} 回購率`,`${gl(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:cT,benchmarks:TT(),sanityRules:[Fr(),ST(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function OT(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${gl(e).zh} 流失率`,`${gl(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:iT,sanityRules:[Fr()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function AT(e){const n=p2[e];return[NT(e),...J3.flatMap(t=>_T(e,t,n.elements[t])),jT(e,n.elements.mainProduct),OT(e)]}function DT(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:ie("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:bv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:uc,sanityRules:[Fr()],leverage:"low",source:"T1!F36"},a=tT.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:ie("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:ie("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:bv,leverage:"low",source:`T1!${pT[i]}37`,repeat:"year"}));return[e,n,t,...a]}function RT(e,n,t){const a=v2[e],r=`product.${e}.role.${n}`,i=ie(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),o={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},d={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:m2,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:uc,sanityRules:[Fr()],leverage:"low",source:`T1!F${t}`,repeat:"role"},p={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},b=aT.map((E,S)=>({id:`${r}.headcount.${E}`,session:1,unit:"count",label:ie(`${i.zh}人數（${eu[E].zh}）`,`${i.en} headcount (${eu[E].en})`),question:ie(`${eu[E].zh}這一期的起始人數是多少？`,`How many people do you start ${eu[E].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:lT,leverage:"low",source:`T1!${vT[S]}${t}`,repeat:"period"}));return[o,d,m,p,...b]}function xv(e){const n=v2[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:m2,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:oT,validRange:uT,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>RT(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}const MT=[...W3.flatMap(AT),...DT(),...xv("dev"),...xv("support")].map(gT),k0=["q1","q2","q3","q4","y2","y3","y4","y5"],BT={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},y2={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},Y0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},q0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},UT={1:0,2:25,3:50},oa={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},HT={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function LT(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const kT={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},P0=[0,1e4],YT=[0,1e3],g2=[0,1e6],qT=[0,1e5],Sv=[0,1e8],PT=[1,100],KT=[0,1],$T=10,VT=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],IT=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:VT},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],GT="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function QT(){const e=[];for(const n of[1,2,3])for(const t of IT)for(const a of k0){const r=t.id==="direct.local.unitsPerHC",i=[oa];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(HT),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(LT(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${Y0[a]}）`,en:`${t.labelEn} (${q0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?P0:YT,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${BT[a]}${t.row+UT[n]}`,repeat:GT})}return e}const ZT=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],b2="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function XT(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:b2}}function FT(){const e=[];for(const n of ZT){const t=XT();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:g2,sanityRules:[oa],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:$T,validRange:PT,sanityRules:[oa],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of k0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${Y0[a]}）`,en:`${n.roleEn} headcount (${q0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:P0,sanityRules:[oa],source:`T2!${y2[a]}${n.row}`,repeat:b2})}return e}const WT=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],JT={1:"K",2:"L",3:"M",4:"N",5:"O"};function eE(){const e=[];for(const n of WT){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:g2,sanityRules:[oa],source:`T2!D${n.row}`});for(const t of k0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${Y0[t]}）`,en:`${n.roleEn} headcount (${q0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:P0,sanityRules:[oa],source:`T2!${y2[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Sv,sanityRules:[oa],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:KT,sanityRules:[oa,kT],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Sv,sanityRules:[oa],source:`T2!${JT[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:qT,sanityRules:[oa],source:"T2!D117"}),e}const nE=[...QT(),...FT(),...eE()],bl=[0,1],oi=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),tE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",aE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:tE}),rE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:bl,sanityRules:[oi()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:bl,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[oi(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],iE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],lE=iE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:bl,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[oi(),aE()],leverage:"high",source:`T3!${e.cell}`})),x2=[1,2,3,4,5],S2=["D","E","F","G","H"],sE=x2.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:bl,sanityRules:[oi()],leverage:"low",source:`T3!${S2[n]}18`,repeat:"y=1..5"})),oE=x2.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:bl,sanityRules:[oi(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${S2[n]}19`,repeat:"y=1..5"})),uE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:bl,sanityRules:[oi()],leverage:"high",source:"T3!D13"},...lE,...sE,...oE],K0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],cE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Yc=[];K0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;Yc.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});K0.forEach(({row:e},n)=>{const t=n+1;Yc.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});K0.forEach(({row:e},n)=>{const t=n+1;cE.forEach(a=>{Yc.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const dE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[oi()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],fE=[...rE,...uE,...Yc,...dE],qc=[...MT,...nE,...fE];function wv(e){return qc.filter(n=>n.session===e)}var w2={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(jm,function(){var t=function(l,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(c,f){c.__proto__=f}||function(c,f){for(var h in f)Object.prototype.hasOwnProperty.call(f,h)&&(c[h]=f[h])},t(l,s)};function a(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(l,s);function c(){this.constructor=l}l.prototype=s===null?Object.create(s):(c.prototype=s.prototype,new c)}var r=function(){return r=Object.assign||function(s){for(var c,f=1,h=arguments.length;f<h;f++){c=arguments[f];for(var y in c)Object.prototype.hasOwnProperty.call(c,y)&&(s[y]=c[y])}return s},r.apply(this,arguments)};function i(l,s,c){for(var f=0,h=s.length,y;f<h;f++)(y||!(f in s))&&(y||(y=Array.prototype.slice.call(s,0,f)),y[f]=s[f]);return l.concat(y||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var o=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:jm,d=Object.keys,m=Array.isArray;typeof Promise<"u"&&!o.Promise&&(o.Promise=Promise);function p(l,s){return typeof s!="object"||d(s).forEach(function(c){l[c]=s[c]}),l}var b=Object.getPrototypeOf,E={}.hasOwnProperty;function S(l,s){return E.call(l,s)}function w(l,s){typeof s=="function"&&(s=s(b(l))),(typeof Reflect>"u"?d:Reflect.ownKeys)(s).forEach(function(c){O(l,c,s[c])})}var T=Object.defineProperty;function O(l,s,c,f){T(l,s,p(c&&S(c,"get")&&typeof c.get=="function"?{get:c.get,set:c.set,configurable:!0}:{value:c,configurable:!0,writable:!0},f))}function H(l){return{from:function(s){return l.prototype=Object.create(s.prototype),O(l.prototype,"constructor",l),{extend:w.bind(null,l.prototype)}}}}var _=Object.getOwnPropertyDescriptor;function N(l,s){var c=_(l,s),f;return c||(f=b(l))&&N(f,s)}var A=[].slice;function D(l,s,c){return A.call(l,s,c)}function V(l,s){return s(l)}function F(l){if(!l)throw new Error("Assertion Failed")}function J(l){o.setImmediate?setImmediate(l):setTimeout(l,0)}function te(l,s){return l.reduce(function(c,f,h){var y=s(f,h);return y&&(c[y[0]]=y[1]),c},{})}function he(l,s){if(typeof s=="string"&&S(l,s))return l[s];if(!s)return l;if(typeof s!="string"){for(var c=[],f=0,h=s.length;f<h;++f){var y=he(l,s[f]);c.push(y)}return c}var x=s.indexOf(".");if(x!==-1){var z=l[s.substr(0,x)];return z==null?void 0:he(z,s.substr(x+1))}}function ce(l,s,c){if(!(!l||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof s!="string"&&"length"in s){F(typeof c!="string"&&"length"in c);for(var f=0,h=s.length;f<h;++f)ce(l,s[f],c[f])}else{var y=s.indexOf(".");if(y!==-1){var x=s.substr(0,y),z=s.substr(y+1);if(z==="")c===void 0?m(l)&&!isNaN(parseInt(x))?l.splice(x,1):delete l[x]:l[x]=c;else{var C=l[x];if(!C||!S(l,x)){if(c===void 0)return;C=l[x]={}}ce(C,z,c)}}else c===void 0?m(l)&&!isNaN(parseInt(s))?l.splice(s,1):delete l[s]:l[s]=c}}function Ie(l,s){typeof s=="string"?ce(l,s,void 0):"length"in s&&[].map.call(s,function(c){ce(l,c,void 0)})}function Re(l){var s={};for(var c in l)S(l,c)&&(s[c]=l[c]);return s}var fn=[].concat;function Ye(l){return fn.apply([],l)}var hn="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Ye([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(s){return s+l+"Array"})}))).filter(function(l){return o[l]}),ne=new Set(hn.map(function(l){return o[l]}));function ve(l){var s={};for(var c in l)if(S(l,c)){var f=l[c];s[c]=!f||typeof f!="object"||ne.has(f.constructor)?f:ve(f)}return s}var X=null;function de(l){X=new WeakMap;var s=$(l);return X=null,s}function $(l){if(!l||typeof l!="object")return l;var s=X.get(l);if(s)return s;if(m(l)){s=[],X.set(l,s);for(var c=0,f=l.length;c<f;++c)s.push($(l[c]))}else if(ne.has(l.constructor))s=l;else{var h=b(l);s=h===Object.prototype?{}:Object.create(h),X.set(l,s);for(var y in l)S(l,y)&&(s[y]=$(l[y]))}return s}var ae={}.toString;function xe(l){return ae.call(l).slice(8,-1)}var $e=typeof Symbol<"u"?Symbol.iterator:"@@iterator",en=typeof $e=="symbol"?function(l){var s;return l!=null&&(s=l[$e])&&s.apply(l)}:function(){return null};function Xe(l,s){var c=l.indexOf(s);return c>=0&&l.splice(c,1),c>=0}var re={};function rn(l){var s,c,f,h;if(arguments.length===1){if(m(l))return l.slice();if(this===re&&typeof l=="string")return[l];if(h=en(l)){for(c=[];f=h.next(),!f.done;)c.push(f.value);return c}if(l==null)return[l];if(s=l.length,typeof s=="number"){for(c=new Array(s);s--;)c[s]=l[s];return c}return[l]}for(s=arguments.length,c=new Array(s);s--;)c[s]=arguments[s];return c}var Xn=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},vt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Fn=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],yt=vt.concat(Fn),me={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function pe(l,s){this.name=l,this.message=s}H(pe).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Me(l,s){return l+". Errors: "+Object.keys(s).map(function(c){return s[c].toString()}).filter(function(c,f,h){return h.indexOf(c)===f}).join(`
`)}function ee(l,s,c,f){this.failures=s,this.failedKeys=f,this.successCount=c,this.message=Me(l,s)}H(ee).from(pe);function Be(l,s){this.name="BulkError",this.failures=Object.keys(s).map(function(c){return s[c]}),this.failuresByPos=s,this.message=Me(l,this.failures)}H(Be).from(pe);var mn=yt.reduce(function(l,s){return l[s]=s+"Error",l},{}),Tn=pe,ye=yt.reduce(function(l,s){var c=s+"Error";function f(h,y){this.name=c,h?typeof h=="string"?(this.message="".concat(h).concat(y?`
 `+y:""),this.inner=y||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=me[s]||c,this.inner=null)}return H(f).from(Tn),l[s]=f,l},{});ye.Syntax=SyntaxError,ye.Type=TypeError,ye.Range=RangeError;var vi=Fn.reduce(function(l,s){return l[s+"Error"]=ye[s],l},{});function Se(l,s){if(!l||l instanceof pe||l instanceof TypeError||l instanceof SyntaxError||!l.name||!vi[l.name])return l;var c=new vi[l.name](s||l.message,l);return"stack"in l&&O(c,"stack",{get:function(){return this.inner.stack}}),c}var Ae=yt.reduce(function(l,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(l[s+"Error"]=ye[s]),l},{});Ae.ModifyError=ee,Ae.DexieError=pe,Ae.BulkError=Be;function je(){}function ln(l){return l}function Dt(l,s){return l==null||l===ln?s:function(c){return s(l(c))}}function Wn(l,s){return function(){l.apply(this,arguments),s.apply(this,arguments)}}function En(l,s){return l===je?s:function(){var c=l.apply(this,arguments);c!==void 0&&(arguments[0]=c);var f=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var y=s.apply(this,arguments);return f&&(this.onsuccess=this.onsuccess?Wn(f,this.onsuccess):f),h&&(this.onerror=this.onerror?Wn(h,this.onerror):h),y!==void 0?y:c}}function gn(l,s){return l===je?s:function(){l.apply(this,arguments);var c=this.onsuccess,f=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),c&&(this.onsuccess=this.onsuccess?Wn(c,this.onsuccess):c),f&&(this.onerror=this.onerror?Wn(f,this.onerror):f)}}function gt(l,s){return l===je?s:function(){var c=l.apply(this,arguments),f=arguments[0];p(f,c);var h=this.onsuccess,y=this.onerror;this.onsuccess=null,this.onerror=null;var x=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Wn(h,this.onsuccess):h),y&&(this.onerror=this.onerror?Wn(y,this.onerror):y),c===void 0?x===void 0?void 0:x:p(c,x)}}function P(l,s){return l===je?s:function(){return s.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function oe(l,s){return l===je?s:function(){var c=l.apply(this,arguments);if(c&&typeof c.then=="function"){for(var f=this,h=arguments.length,y=new Array(h);h--;)y[h]=arguments[h];return c.then(function(){return s.apply(f,y)})}return s.apply(this,arguments)}}var Ue=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Vt(l,s){Ue=l}var It={},Ol=100,yi=typeof Promise>"u"?[]:function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,b(l),l];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,b(s),l]}(),io=yi[0],_n=yi[1],ba=yi[2],lo=_n&&_n.then,na=io&&io.constructor,Kc=!!ba;function W2(){queueMicrotask(eb)}var Al=function(l,s){Dl.push([l,s]),so&&(W2(),so=!1)},$c=!0,so=!0,zr=[],oo=[],Vc=ln,xa={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:je,pgp:!1,env:{},finalize:je},we=xa,Dl=[],Cr=0,uo=[];function fe(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=we;if(typeof l!="function"){if(l!==It)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Gc(this,this._value);return}this._state=null,this._value=null,++s.ref,Z0(this,l)}var Ic={get:function(){var l=we,s=mo;function c(f,h){var y=this,x=!l.global&&(l!==we||s!==mo),z=x&&!qa(),C=new fe(function(j,R){Qc(y,new Q0(W0(f,l,x,z),W0(h,l,x,z),j,R,l))});return this._consoleTask&&(C._consoleTask=this._consoleTask),C}return c.prototype=It,c},set:function(l){O(this,"then",l&&l.prototype===It?Ic:{get:function(){return l},set:Ic.set})}};w(fe.prototype,{then:Ic,_then:function(l,s){Qc(this,new Q0(null,null,l,s,we))},catch:function(l){if(arguments.length===1)return this.then(null,l);var s=arguments[0],c=arguments[1];return typeof s=="function"?this.then(null,function(f){return f instanceof s?c(f):co(f)}):this.then(null,function(f){return f&&f.name===s?c(f):co(f)})},finally:function(l){return this.then(function(s){return fe.resolve(l()).then(function(){return s})},function(s){return fe.resolve(l()).then(function(){return co(s)})})},timeout:function(l,s){var c=this;return l<1/0?new fe(function(f,h){var y=setTimeout(function(){return h(new ye.Timeout(s))},l);c.then(f,h).finally(clearTimeout.bind(null,y))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&O(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),xa.env=F0();function Q0(l,s,c,f,h){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof s=="function"?s:null,this.resolve=c,this.reject=f,this.psd=h}w(fe,{all:function(){var l=rn.apply(null,arguments).map(po);return new fe(function(s,c){l.length===0&&s([]);var f=l.length;l.forEach(function(h,y){return fe.resolve(h).then(function(x){l[y]=x,--f||s(l)},c)})})},resolve:function(l){if(l instanceof fe)return l;if(l&&typeof l.then=="function")return new fe(function(c,f){l.then(c,f)});var s=new fe(It,!0,l);return s},reject:co,race:function(){var l=rn.apply(null,arguments).map(po);return new fe(function(s,c){l.map(function(f){return fe.resolve(f).then(s,c)})})},PSD:{get:function(){return we},set:function(l){return we=l}},totalEchoes:{get:function(){return mo}},newPSD:Ya,usePSD:Nr,scheduler:{get:function(){return Al},set:function(l){Al=l}},rejectionMapper:{get:function(){return Vc},set:function(l){Vc=l}},follow:function(l,s){return new fe(function(c,f){return Ya(function(h,y){var x=we;x.unhandleds=[],x.onunhandled=y,x.finalize=Wn(function(){var z=this;nb(function(){z.unhandleds.length===0?h():y(z.unhandleds[0])})},x.finalize),l()},s,c,f)})}}),na&&(na.allSettled&&O(fe,"allSettled",function(){var l=rn.apply(null,arguments).map(po);return new fe(function(s){l.length===0&&s([]);var c=l.length,f=new Array(c);l.forEach(function(h,y){return fe.resolve(h).then(function(x){return f[y]={status:"fulfilled",value:x}},function(x){return f[y]={status:"rejected",reason:x}}).then(function(){return--c||s(f)})})})}),na.any&&typeof AggregateError<"u"&&O(fe,"any",function(){var l=rn.apply(null,arguments).map(po);return new fe(function(s,c){l.length===0&&c(new AggregateError([]));var f=l.length,h=new Array(f);l.forEach(function(y,x){return fe.resolve(y).then(function(z){return s(z)},function(z){h[x]=z,--f||c(new AggregateError(h))})})})}),na.withResolvers&&(fe.withResolvers=na.withResolvers));function Z0(l,s){try{s(function(c){if(l._state===null){if(c===l)throw new TypeError("A promise cannot be resolved with itself.");var f=l._lib&&gi();c&&typeof c.then=="function"?Z0(l,function(h,y){c instanceof fe?c._then(h,y):c.then(h,y)}):(l._state=!0,l._value=c,X0(l)),f&&bi()}},Gc.bind(null,l))}catch(c){Gc(l,c)}}function Gc(l,s){if(oo.push(s),l._state===null){var c=l._lib&&gi();s=Vc(s),l._state=!1,l._value=s,tb(l),X0(l),c&&bi()}}function X0(l){var s=l._listeners;l._listeners=[];for(var c=0,f=s.length;c<f;++c)Qc(l,s[c]);var h=l._PSD;--h.ref||h.finalize(),Cr===0&&(++Cr,Al(function(){--Cr===0&&Zc()},[]))}function Qc(l,s){if(l._state===null){l._listeners.push(s);return}var c=l._state?s.onFulfilled:s.onRejected;if(c===null)return(l._state?s.resolve:s.reject)(l._value);++s.psd.ref,++Cr,Al(J2,[c,l,s])}function J2(l,s,c){try{var f,h=s._value;!s._state&&oo.length&&(oo=[]),f=Ue&&s._consoleTask?s._consoleTask.run(function(){return l(h)}):l(h),!s._state&&oo.indexOf(h)===-1&&ab(s),c.resolve(f)}catch(y){c.reject(y)}finally{--Cr===0&&Zc(),--c.psd.ref||c.psd.finalize()}}function eb(){Nr(xa,function(){gi()&&bi()})}function gi(){var l=$c;return $c=!1,so=!1,l}function bi(){var l,s,c;do for(;Dl.length>0;)for(l=Dl,Dl=[],c=l.length,s=0;s<c;++s){var f=l[s];f[0].apply(null,f[1])}while(Dl.length>0);$c=!0,so=!0}function Zc(){var l=zr;zr=[],l.forEach(function(f){f._PSD.onunhandled.call(null,f._value,f)});for(var s=uo.slice(0),c=s.length;c;)s[--c]()}function nb(l){function s(){l(),uo.splice(uo.indexOf(s),1)}uo.push(s),++Cr,Al(function(){--Cr===0&&Zc()},[])}function tb(l){zr.some(function(s){return s._value===l._value})||zr.push(l)}function ab(l){for(var s=zr.length;s;)if(zr[--s]._value===l._value){zr.splice(s,1);return}}function co(l){return new fe(It,!1,l)}function pn(l,s){var c=we;return function(){var f=gi(),h=we;try{return Pa(c,!0),l.apply(this,arguments)}catch(y){s&&s(y)}finally{Pa(h,!1),f&&bi()}}}var Rn={awaits:0,echoes:0,id:0},rb=0,fo=[],ho=0,mo=0,ib=0;function Ya(l,s,c,f){var h=we,y=Object.create(h);y.parent=h,y.ref=0,y.global=!1,y.id=++ib,xa.env,y.env=Kc?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},s&&p(y,s),++h.ref,y.finalize=function(){--this.parent.ref||this.parent.finalize()};var x=Nr(y,l,c,f);return y.ref===0&&y.finalize(),x}function xi(){return Rn.id||(Rn.id=++rb),++Rn.awaits,Rn.echoes+=Ol,Rn.id}function qa(){return Rn.awaits?(--Rn.awaits===0&&(Rn.id=0),Rn.echoes=Rn.awaits*Ol,!0):!1}(""+lo).indexOf("[native code]")===-1&&(xi=qa=je);function po(l){return Rn.echoes&&l&&l.constructor===na?(xi(),l.then(function(s){return qa(),s},function(s){return qa(),Sn(s)})):l}function lb(l){++mo,(!Rn.echoes||--Rn.echoes===0)&&(Rn.echoes=Rn.awaits=Rn.id=0),fo.push(we),Pa(l,!0)}function sb(){var l=fo[fo.length-1];fo.pop(),Pa(l,!1)}function Pa(l,s){var c=we;if((s?Rn.echoes&&(!ho++||l!==we):ho&&(!--ho||l!==we))&&queueMicrotask(s?lb.bind(null,l):sb),l!==we&&(we=l,c===xa&&(xa.env=F0()),Kc)){var f=xa.env.Promise,h=l.env;(c.global||l.global)&&(Object.defineProperty(o,"Promise",h.PromiseProp),f.all=h.all,f.race=h.race,f.resolve=h.resolve,f.reject=h.reject,h.allSettled&&(f.allSettled=h.allSettled),h.any&&(f.any=h.any))}}function F0(){var l=o.Promise;return Kc?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(o,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function Nr(l,s,c,f,h){var y=we;try{return Pa(l,!0),s(c,f,h)}finally{Pa(y,!1)}}function W0(l,s,c,f){return typeof l!="function"?l:function(){var h=we;c&&xi(),Pa(s,!0);try{return l.apply(this,arguments)}finally{Pa(h,!1),f&&queueMicrotask(qa)}}}function Xc(l){Promise===na&&Rn.echoes===0?ho===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var Sn=fe.reject;function Fc(l,s,c,f){if(!l.idbdb||!l._state.openComplete&&!we.letThrough&&!l._vip){if(l._state.openComplete)return Sn(new ye.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return Sn(new ye.DatabaseClosed);l.open().catch(je)}return l._state.dbReadyPromise.then(function(){return Fc(l,s,c,f)})}else{var h=l._createTransaction(s,c,l._dbSchema);try{h.create(),l._state.PR1398_maxLoop=3}catch(y){return y.name===mn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Fc(l,s,c,f)})):Sn(y)}return h._promise(s,function(y,x){return Ya(function(){return we.trans=h,f(y,x,h)})}).then(function(y){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?y:h._completion.then(function(){return y})})}}var J0="4.4.7",_r="￿",Wc=-1/0,Sa="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",em="String expected.",nm=1e3,vo="__dbnames",Jc="readonly",ed="readwrite";function jr(l,s){return l?s?function(){return l.apply(this,arguments)&&s.apply(this,arguments)}:l:s}var tm={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function yo(l){return typeof l=="string"&&!/\./.test(l)?function(s){return s[l]===void 0&&l in s&&(s=de(s),delete s[l]),s}:function(s){return s}}function am(){throw ye.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Ke(l,s){try{var c=rm(l),f=rm(s);if(c!==f)return c==="Array"?1:f==="Array"?-1:c==="binary"?1:f==="binary"?-1:c==="string"?1:f==="string"?-1:c==="Date"?1:f!=="Date"?NaN:-1;switch(c){case"number":case"Date":case"string":return l>s?1:l<s?-1:0;case"binary":return ub(im(l),im(s));case"Array":return ob(l,s)}}catch{}return NaN}function ob(l,s){for(var c=l.length,f=s.length,h=c<f?c:f,y=0;y<h;++y){var x=Ke(l[y],s[y]);if(x!==0)return x}return c===f?0:c<f?-1:1}function ub(l,s){for(var c=l.length,f=s.length,h=c<f?c:f,y=0;y<h;++y)if(l[y]!==s[y])return l[y]<s[y]?-1:1;return c===f?0:c<f?-1:1}function rm(l){var s=typeof l;if(s!=="object")return s;if(ArrayBuffer.isView(l))return"binary";var c=xe(l);return c==="ArrayBuffer"?"binary":c}function im(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function go(l,s,c){var f=l.schema.yProps;return f?(s&&c.numFailures>0&&(s=s.filter(function(h,y){return!c.failures[y]})),Promise.all(f.map(function(h){var y=h.updatesTable;return s?l.db.table(y).where("k").anyOf(s).delete():l.db.table(y).clear()})).then(function(){return c})):c}var Rl=function(){function l(s){this["@@propmod"]=s}return l.prototype.execute=function(s){var c,f=this["@@propmod"];if(f.add!==void 0){var h=f.add;if(m(h))return i(i([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(f.remove!==void 0){var y=f.remove;if(m(y))return m(s)?s.filter(function(z){return!y.includes(z)}).sort():[];if(typeof y=="number")return Number(s)-y;if(typeof y=="bigint")try{return BigInt(s)-y}catch{return BigInt(0)-y}throw new TypeError("Invalid subtrahend ".concat(y))}var x=(c=f.replacePrefix)===null||c===void 0?void 0:c[0];return x&&typeof s=="string"&&s.startsWith(x)?f.replacePrefix[1]+s.substring(x.length):s},l}();function lm(l,s){for(var c=d(s),f=c.length,h=!1,y=0;y<f;++y){var x=c[y],z=s[x],C=he(l,x);z instanceof Rl?(ce(l,x,z.execute(C)),h=!0):C!==z&&(ce(l,x,z),h=!0)}return h}var sm=function(){function l(){}return l.prototype._trans=function(s,c,f){var h=this._tx||we.trans,y=this.name,x=Ue&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function z(R,U,L){if(!L.schema[y])throw new ye.NotFound("Table "+y+" not part of transaction");return c(L.idbtrans,L)}var C=gi();try{var j=h&&h.db._novip===this.db._novip?h===we.trans?h._promise(s,z,f):Ya(function(){return h._promise(s,z,f)},{trans:h,transless:we.transless||we}):Fc(this.db,s,[this.name],z);return x&&(j._consoleTask=x,j=j.catch(function(R){return console.trace(R),Sn(R)})),j}finally{C&&bi()}},l.prototype.get=function(s,c){var f=this;return s&&s.constructor===Object?this.where(s).first(c):s==null?Sn(new ye.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return f.core.get({trans:h,key:s}).then(function(y){return f.hook.reading.fire(y)})}).then(c)},l.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var c=d(s);if(c.length===1)return this.where(c[0]).equals(s[c[0]]);var f=this.schema.indexes.concat(this.schema.primKey).filter(function(R){if(R.compound&&c.every(function(L){return R.keyPath.indexOf(L)>=0})){for(var U=0;U<c.length;++U)if(c.indexOf(R.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(R,U){return R.keyPath.length-U.keyPath.length})[0];if(f&&this.db._maxKey!==_r){var h=f.keyPath.slice(0,c.length);return this.where(h).equals(h.map(function(R){return s[R]}))}!f&&Ue&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(c.join("+"),"]"));var y=this.schema.idxByName;function x(R,U){return Ke(R,U)===0}var z=c.reduce(function(R,U){var L=R[0],Q=R[1],M=y[U],B=s[U];return[L||M,L||!M?jr(Q,M&&M.multi?function(Y){var k=he(Y,U);return m(k)&&k.some(function(W){return x(B,W)})}:function(Y){return x(B,he(Y,U))}):Q]},[null,null]),C=z[0],j=z[1];return C?this.where(C.name).equals(s[C.keyPath]).filter(j):f?this.filter(j):this.where(c).equals("")},l.prototype.filter=function(s){return this.toCollection().and(s)},l.prototype.count=function(s){return this.toCollection().count(s)},l.prototype.offset=function(s){return this.toCollection().offset(s)},l.prototype.limit=function(s){return this.toCollection().limit(s)},l.prototype.each=function(s){return this.toCollection().each(s)},l.prototype.toArray=function(s){return this.toCollection().toArray(s)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(s){var c=this,f=c.db,h=c.name;this.schema.mappedClass=s,s.prototype instanceof am&&(s=function(C){a(j,C);function j(){return C!==null&&C.apply(this,arguments)||this}return Object.defineProperty(j.prototype,"db",{get:function(){return f},enumerable:!1,configurable:!0}),j.prototype.table=function(){return h},j}(s));for(var y=new Set,x=s.prototype;x;x=b(x))Object.getOwnPropertyNames(x).forEach(function(C){return y.add(C)});var z=function(C){if(!C)return C;var j=Object.create(s.prototype);for(var R in C)if(!y.has(R))try{j[R]=C[R]}catch{}return j};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=z,this.hook("reading",z),s},l.prototype.defineClass=function(){function s(c){p(this,c)}return this.mapToClass(s)},l.prototype.add=function(s,c){var f=this,h=this.schema.primKey,y=h.auto,x=h.keyPath,z=s;return x&&y&&(z=yo(x)(s)),this._trans("readwrite",function(C){return f.core.mutate({trans:C,type:"add",keys:c!=null?[c]:null,values:[z]})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(x)try{ce(s,x,C)}catch{}return C})},l.prototype.upsert=function(s,c){var f=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(y){return f.core.get({trans:y,key:s}).then(function(x){var z=x??{};return lm(z,c),h&&ce(z,h,s),f.core.mutate({trans:y,type:"put",values:[z],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[c]}}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):!!x})})})},l.prototype.update=function(s,c){if(typeof s=="object"&&!m(s)){var f=he(s,this.schema.primKey.keyPath);return f===void 0?Sn(new ye.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(f).modify(c)}else return this.where(":id").equals(s).modify(c)},l.prototype.put=function(s,c){var f=this,h=this.schema.primKey,y=h.auto,x=h.keyPath,z=s;return x&&y&&(z=yo(x)(s)),this._trans("readwrite",function(C){return f.core.mutate({trans:C,type:"put",values:[z],keys:c!=null?[c]:null})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(x)try{ce(s,x,C)}catch{}return C})},l.prototype.delete=function(s){var c=this;return this._trans("readwrite",function(f){return c.core.mutate({trans:f,type:"delete",keys:[s]}).then(function(h){return go(c,[s],h)}).then(function(h){return h.numFailures?fe.reject(h.failures[0]):void 0})})},l.prototype.clear=function(){var s=this;return this._trans("readwrite",function(c){return s.core.mutate({trans:c,type:"deleteRange",range:tm}).then(function(f){return go(s,null,f)})}).then(function(c){return c.numFailures?fe.reject(c.failures[0]):void 0})},l.prototype.bulkGet=function(s){var c=this;return this._trans("readonly",function(f){return c.core.getMany({keys:s,trans:f}).then(function(h){return h.map(function(y){return c.hook.reading.fire(y)})})})},l.prototype.bulkAdd=function(s,c,f){var h=this,y=Array.isArray(c)?c:void 0;f=f||(y?void 0:c);var x=f?f.allKeys:void 0;return this._trans("readwrite",function(z){var C=h.schema.primKey,j=C.auto,R=C.keyPath;if(R&&y)throw new ye.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(y&&y.length!==s.length)throw new ye.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,L=R&&j?s.map(yo(R)):s;return h.core.mutate({trans:z,type:"add",keys:y,values:L,wantResults:x}).then(function(Q){var M=Q.numFailures,B=Q.results,Y=Q.lastResult,k=Q.failures,W=x?B:Y;if(M===0)return W;throw new Be("".concat(h.name,".bulkAdd(): ").concat(M," of ").concat(U," operations failed"),k)})})},l.prototype.bulkPut=function(s,c,f){var h=this,y=Array.isArray(c)?c:void 0;f=f||(y?void 0:c);var x=f?f.allKeys:void 0;return this._trans("readwrite",function(z){var C=h.schema.primKey,j=C.auto,R=C.keyPath;if(R&&y)throw new ye.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(y&&y.length!==s.length)throw new ye.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,L=R&&j?s.map(yo(R)):s;return h.core.mutate({trans:z,type:"put",keys:y,values:L,wantResults:x}).then(function(Q){var M=Q.numFailures,B=Q.results,Y=Q.lastResult,k=Q.failures,W=x?B:Y;if(M===0)return W;throw new Be("".concat(h.name,".bulkPut(): ").concat(M," of ").concat(U," operations failed"),k)})})},l.prototype.bulkUpdate=function(s){var c=this,f=s.map(function(x){return x.key}),h=s.map(function(x){return x.changes}),y=[];return this._trans("readwrite",function(x){var z=c.core;return z.getMany({trans:x,keys:f,cache:"clone"}).then(function(C){var j=z.schema.primaryKey,R=j.outbound,U=j.extractKey,L=[],Q=[];s.forEach(function(B,Y){var k=B.key,W=B.changes,Z=C[Y];if(Z){for(var K=0,G=Object.keys(W);K<G.length;K++){var ue=G[K];ce(Z,ue,W[ue])}if(!R&&Ke(U(Z),k)!==0)throw new ye.Constraint("Cannot update primary key in bulkUpdate()");y.push(Y),L.push(k),Q.push(Z)}});var M=L.length;return z.mutate({trans:x,type:"put",keys:L,values:Q,updates:{keys:f,changeSpecs:h}}).then(function(B){var Y=B.numFailures,k=B.failures;if(Y===0)return M;for(var W=0,Z=Object.keys(k);W<Z.length;W++){var K=Z[W],G=y[Number(K)];if(G!=null){var ue=k[K];delete k[K],k[G]=ue}}throw new Be("".concat(c.name,".bulkUpdate(): ").concat(Y," of ").concat(M," operations failed"),k)})})})},l.prototype.bulkDelete=function(s){var c=this,f=s.length;return this._trans("readwrite",function(h){return c.core.mutate({trans:h,type:"delete",keys:s}).then(function(y){return go(c,s,y)})}).then(function(h){var y=h.numFailures,x=h.lastResult,z=h.failures;if(y===0)return x;throw new Be("".concat(c.name,".bulkDelete(): ").concat(y," of ").concat(f," operations failed"),z)})},l}();function Ml(l){var s={},c=function(z,C){if(C){for(var j=arguments.length,R=new Array(j-1);--j;)R[j-1]=arguments[j];return s[z].subscribe.apply(null,R),l}else if(typeof z=="string")return s[z]};c.addEventType=y;for(var f=1,h=arguments.length;f<h;++f)y(arguments[f]);return c;function y(z,C,j){if(typeof z=="object")return x(z);C||(C=P),j||(j=je);var R={subscribers:[],fire:j,subscribe:function(U){R.subscribers.indexOf(U)===-1&&(R.subscribers.push(U),R.fire=C(R.fire,U))},unsubscribe:function(U){R.subscribers=R.subscribers.filter(function(L){return L!==U}),R.fire=R.subscribers.reduce(C,j)}};return s[z]=c[z]=R,R}function x(z){d(z).forEach(function(C){var j=z[C];if(m(j))y(C,z[C][0],z[C][1]);else if(j==="asap")var R=y(C,ln,function(){for(var L=arguments.length,Q=new Array(L);L--;)Q[L]=arguments[L];R.subscribers.forEach(function(M){J(function(){M.apply(null,Q)})})});else throw new ye.InvalidArgument("Invalid event config")})}}function Bl(l,s){return H(s).from({prototype:l}),s}function cb(l){return Bl(sm.prototype,function(c,f,h){this.db=l,this._tx=h,this.name=c,this.schema=f,this.hook=l._allTables[c]?l._allTables[c].hook:Ml(null,{creating:[En,je],reading:[Dt,ln],updating:[gt,je],deleting:[gn,je]})})}function Si(l,s){return!(l.filter||l.algorithm||l.or)&&(s?l.justLimit:!l.replayFilter)}function nd(l,s){l.filter=jr(l.filter,s)}function td(l,s,c){var f=l.replayFilter;l.replayFilter=f?function(){return jr(f(),s())}:s,l.justLimit=c&&!f}function db(l,s){l.isMatch=jr(l.isMatch,s)}function bo(l,s){if(l.isPrimKey)return s.primaryKey;var c=s.getIndexByKeyPath(l.index);if(!c)throw new ye.Schema("KeyPath "+l.index+" on object store "+s.name+" is not indexed");return c}function om(l,s,c){var f=bo(l,s.schema);return s.openCursor({trans:c,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:f,range:l.range}})}function xo(l,s,c,f){var h=l.replayFilter?jr(l.filter,l.replayFilter()):l.filter;if(l.or){var y={},x=function(z,C,j){if(!h||h(C,j,function(L){return C.stop(L)},function(L){return C.fail(L)})){var R=C.primaryKey,U=""+R;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(R)),S(y,U)||(y[U]=!0,s(z,C,j))}};return Promise.all([l.or._iterate(x,c),um(om(l,f,c),l.algorithm,x,!l.keysOnly&&l.valueMapper)])}else return um(om(l,f,c),jr(l.algorithm,h),s,!l.keysOnly&&l.valueMapper)}function um(l,s,c,f){var h=f?function(x,z,C){return c(f(x),z,C)}:c,y=pn(h);return l.then(function(x){if(x)return x.start(function(){var z=function(){return x.continue()};(!s||s(x,function(C){return z=C},function(C){x.stop(C),z=je},function(C){x.fail(C),z=je}))&&y(x.value,x,function(C){return z=C}),z()})})}var fb=function(){function l(){}return l.prototype._read=function(s,c){var f=this._ctx;return f.error?f.table._trans(null,Sn.bind(null,f.error)):f.table._trans("readonly",s).then(c)},l.prototype._write=function(s){var c=this._ctx;return c.error?c.table._trans(null,Sn.bind(null,c.error)):c.table._trans("readwrite",s,"locked")},l.prototype._addAlgorithm=function(s){var c=this._ctx;c.algorithm=jr(c.algorithm,s)},l.prototype._iterate=function(s,c){return xo(this._ctx,s,c,this._ctx.table.core)},l.prototype.clone=function(s){var c=Object.create(this.constructor.prototype),f=Object.create(this._ctx);return s&&p(f,s),c._ctx=f,c},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(s){var c=this._ctx;return this._read(function(f){return xo(c,s,f,c.table.core)})},l.prototype.count=function(s){var c=this;return this._read(function(f){var h=c._ctx,y=h.table.core;if(Si(h,!0))return y.count({trans:f,query:{index:bo(h,y.schema),range:h.range}}).then(function(z){return Math.min(z,h.limit)});var x=0;return xo(h,function(){return++x,!1},f,y).then(function(){return x})}).then(s)},l.prototype.sortBy=function(s,c){var f=s.split(".").reverse(),h=f[0],y=f.length-1;function x(j,R){return R?x(j[f[R]],R-1):j[h]}var z=this._ctx.dir==="next"?1:-1;function C(j,R){var U=x(j,y),L=x(R,y);return Ke(U,L)*z}return this.toArray(function(j){return j.slice().sort(C)}).then(c)},l.prototype.toArray=function(s){var c=this;return this._read(function(f){var h=c._ctx;if(Si(h,!0)&&h.limit>0){var y=h.valueMapper,x=bo(h,h.table.core.schema);return h.table.core.query({trans:f,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:x,range:h.range}}).then(function(C){var j=C.result;return y?j.map(y):j})}else{var z=[];return xo(h,function(C){return z.push(C)},f,h.table.core).then(function(){return z})}},s)},l.prototype.offset=function(s){var c=this._ctx;return s<=0?this:(c.offset+=s,Si(c)?td(c,function(){var f=s;return function(h,y){return f===0?!0:f===1?(--f,!1):(y(function(){h.advance(f),f=0}),!1)}}):td(c,function(){var f=s;return function(){return--f<0}}),this)},l.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),td(this._ctx,function(){var c=s;return function(f,h,y){return--c<=0&&h(y),c>=0}},!0),this},l.prototype.until=function(s,c){return nd(this._ctx,function(f,h,y){return s(f.value)?(h(y),c):!0}),this},l.prototype.first=function(s){return this.limit(1).toArray(function(c){return c[0]}).then(s)},l.prototype.last=function(s){return this.reverse().first(s)},l.prototype.filter=function(s){return nd(this._ctx,function(c){return s(c.value)}),db(this._ctx,s),this},l.prototype.and=function(s){return this.filter(s)},l.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(s){var c=this._ctx;return c.keysOnly=!c.isMatch,this.each(function(f,h){s(h.key,h)})},l.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},l.prototype.eachPrimaryKey=function(s){var c=this._ctx;return c.keysOnly=!c.isMatch,this.each(function(f,h){s(h.primaryKey,h)})},l.prototype.keys=function(s){var c=this._ctx;c.keysOnly=!c.isMatch;var f=[];return this.each(function(h,y){f.push(y.key)}).then(function(){return f}).then(s)},l.prototype.primaryKeys=function(s){var c=this._ctx;if(Si(c,!0)&&c.limit>0)return this._read(function(h){var y=bo(c,c.table.core.schema);return c.table.core.query({trans:h,values:!1,limit:c.limit,direction:c.dir==="prev"?"prev":void 0,query:{index:y,range:c.range}})}).then(function(h){var y=h.result;return y}).then(s);c.keysOnly=!c.isMatch;var f=[];return this.each(function(h,y){f.push(y.primaryKey)}).then(function(){return f}).then(s)},l.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},l.prototype.firstKey=function(s){return this.limit(1).keys(function(c){return c[0]}).then(s)},l.prototype.lastKey=function(s){return this.reverse().firstKey(s)},l.prototype.distinct=function(){var s=this._ctx,c=s.index&&s.table.schema.idxByName[s.index];if(!c||!c.multi)return this;var f={};return nd(this._ctx,function(h){var y=h.primaryKey.toString(),x=S(f,y);return f[y]=!0,!x}),this},l.prototype.modify=function(s){var c=this,f=this._ctx;return this._write(function(h){var y;typeof s=="function"?y=s:y=function(k){return lm(k,s)};var x=f.table.core,z=x.schema.primaryKey,C=z.outbound,j=z.extractKey,R=200,U=c.db._options.modifyChunkSize;U&&(typeof U=="object"?R=U[x.name]||U["*"]||200:R=U);var L=[],Q=0,M=[],B=function(k,W){var Z=W.failures,K=W.numFailures;Q+=k-K;for(var G=0,ue=d(Z);G<ue.length;G++){var le=ue[G];L.push(Z[le])}},Y=s===cm;return c.clone().primaryKeys().then(function(k){var W=Si(f)&&f.limit===1/0&&(typeof s!="function"||Y)&&{index:f.index,range:f.range},Z=function(K){var G=Math.min(R,k.length-K),ue=k.slice(K,K+G);return(Y?Promise.resolve([]):x.getMany({trans:h,keys:ue,cache:"immutable"})).then(function(le){var se=[],ge=[],qe=C?[]:null,Te=Y?ue:[];if(!Y)for(var be=0;be<G;++be){var Ce=le[be],_e={value:de(Ce),primKey:k[K+be]};y.call(_e,_e.value,_e)!==!1&&(_e.value==null?Te.push(k[K+be]):!C&&Ke(j(Ce),j(_e.value))!==0?(Te.push(k[K+be]),se.push(_e.value)):(ge.push(_e.value),C&&qe.push(k[K+be])))}return Promise.resolve(se.length>0&&x.mutate({trans:h,type:"add",values:se}).then(function(sn){for(var Ee in sn.failures)Te.splice(parseInt(Ee),1);B(se.length,sn)})).then(function(){return(ge.length>0||W&&typeof s=="object")&&x.mutate({trans:h,type:"put",keys:qe,values:ge,criteria:W,changeSpec:typeof s!="function"&&s,isAdditionalChunk:K>0}).then(function(sn){return B(ge.length,sn)})}).then(function(){return(Te.length>0||W&&Y)&&x.mutate({trans:h,type:"delete",keys:Te,criteria:W,isAdditionalChunk:K>0}).then(function(sn){return go(f.table,Te,sn)}).then(function(sn){return B(Te.length,sn)})}).then(function(){return k.length>K+G&&Z(K+R)})})};return Z(0).then(function(){if(L.length>0)throw new ee("Error modifying one or more objects",L,Q,M);return k.length})})})},l.prototype.delete=function(){var s=this._ctx,c=s.range;return Si(s)&&!s.table.schema.yProps&&(s.isPrimKey||c.type===3)?this._write(function(f){var h=s.table.core.schema.primaryKey,y=c;return s.table.core.count({trans:f,query:{index:h,range:y}}).then(function(x){return s.table.core.mutate({trans:f,type:"deleteRange",range:y}).then(function(z){var C=z.failures,j=z.numFailures;if(j)throw new ee("Could not delete some values",Object.keys(C).map(function(R){return C[R]}),x-j);return x-j})})}):this.modify(cm)},l}(),cm=function(l,s){return s.value=null};function hb(l){return Bl(fb.prototype,function(c,f){this.db=l;var h=tm,y=null;if(f)try{h=f()}catch(j){y=j}var x=c._ctx,z=x.table,C=z.hook.reading.fire;this._ctx={table:z,index:x.index,isPrimKey:!x.index||z.schema.primKey.keyPath&&x.index===z.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:y,or:x.or,valueMapper:C!==ln?C:null}})}function mb(l,s){return l<s?-1:l===s?0:1}function pb(l,s){return l>s?-1:l===s?0:1}function bt(l,s,c){var f=l instanceof fm?new l.Collection(l):l;return f._ctx.error=c?new c(s):new TypeError(s),f}function wi(l){var s=new l.Collection(l,function(){return dm("")});return s._addAlgorithm(function(){return!1}),s}function vb(l){return l==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function yb(l){return l==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function gb(l,s,c,f,h,y){for(var x=Math.min(l.length,f.length),z=-1,C=0;C<x;++C){var j=s[C];if(j!==f[C])return h(l[C],c[C])<0?l.substr(0,C)+c[C]+c.substr(C+1):h(l[C],f[C])<0?l.substr(0,C)+f[C]+c.substr(C+1):z>=0?l.substr(0,z)+s[z]+c.substr(z+1):null;h(l[C],j)<0&&(z=C)}return x<f.length&&y==="next"?l+c.substr(l.length):x<l.length&&y==="prev"?l.substr(0,c.length):z<0?null:l.substr(0,z)+f[z]+c.substr(z+1)}function So(l,s,c,f){var h,y,x,z,C,j,R,U=c.length;if(!c.every(function(B){return typeof B=="string"}))return bt(l,em);function L(B){h=vb(B),y=yb(B),x=B==="next"?mb:pb;var Y=c.map(function(k){return{lower:y(k),upper:h(k)}}).sort(function(k,W){return x(k.lower,W.lower)});z=Y.map(function(k){return k.upper}),C=Y.map(function(k){return k.lower}),j=B,R=B==="next"?"":f}L("next");var Q=new l.Collection(l,function(){return Ka(z[0],C[U-1]+f)});Q._ondirectionchange=function(B){L(B)};var M=0;return Q._addAlgorithm(function(B,Y,k){var W=B.key;if(typeof W!="string")return!1;var Z=y(W);if(s(Z,C,M))return!0;for(var K=null,G=M;G<U;++G){var ue=gb(W,Z,z[G],C[G],x,j);ue===null&&K===null?M=G+1:(K===null||x(K,ue)>0)&&(K=ue)}return Y(K!==null?function(){B.continue(K+R)}:k),!1}),Q}function Ka(l,s,c,f){return{type:2,lower:l,upper:s,lowerOpen:c,upperOpen:f}}function dm(l){return{type:1,lower:l,upper:l}}var fm=function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(s,c,f,h){f=f!==!1,h=h===!0;try{return this._cmp(s,c)>0||this._cmp(s,c)===0&&(f||h)&&!(f&&h)?wi(this):new this.Collection(this,function(){return Ka(s,c,!f,!h)})}catch{return bt(this,Sa)}},l.prototype.equals=function(s){return s==null?bt(this,Sa):new this.Collection(this,function(){return dm(s)})},l.prototype.above=function(s){return s==null?bt(this,Sa):new this.Collection(this,function(){return Ka(s,void 0,!0)})},l.prototype.aboveOrEqual=function(s){return s==null?bt(this,Sa):new this.Collection(this,function(){return Ka(s,void 0,!1)})},l.prototype.below=function(s){return s==null?bt(this,Sa):new this.Collection(this,function(){return Ka(void 0,s,!1,!0)})},l.prototype.belowOrEqual=function(s){return s==null?bt(this,Sa):new this.Collection(this,function(){return Ka(void 0,s)})},l.prototype.startsWith=function(s){return typeof s!="string"?bt(this,em):this.between(s,s+_r,!0,!0)},l.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):So(this,function(c,f){return c.indexOf(f[0])===0},[s],_r)},l.prototype.equalsIgnoreCase=function(s){return So(this,function(c,f){return c===f[0]},[s],"")},l.prototype.anyOfIgnoreCase=function(){var s=rn.apply(re,arguments);return s.length===0?wi(this):So(this,function(c,f){return f.indexOf(c)!==-1},s,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var s=rn.apply(re,arguments);return s.length===0?wi(this):So(this,function(c,f){return f.some(function(h){return c.indexOf(h)===0})},s,_r)},l.prototype.anyOf=function(){var s=this,c=rn.apply(re,arguments),f=this._cmp;try{c.sort(f)}catch{return bt(this,Sa)}if(c.length===0)return wi(this);var h=new this.Collection(this,function(){return Ka(c[0],c[c.length-1])});h._ondirectionchange=function(x){f=x==="next"?s._ascending:s._descending,c.sort(f)};var y=0;return h._addAlgorithm(function(x,z,C){for(var j=x.key;f(j,c[y])>0;)if(++y,y===c.length)return z(C),!1;return f(j,c[y])===0?!0:(z(function(){x.continue(c[y])}),!1)}),h},l.prototype.notEqual=function(s){return this.inAnyRange([[Wc,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var s=rn.apply(re,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return bt(this,Sa)}var c=s.reduce(function(f,h){return f?f.concat([[f[f.length-1][1],h]]):[[Wc,h]]},null);return c.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(c,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(s,c){var f=this,h=this._cmp,y=this._ascending,x=this._descending,z=this._min,C=this._max;if(s.length===0)return wi(this);if(!s.every(function(G){return G[0]!==void 0&&G[1]!==void 0&&y(G[0],G[1])<=0}))return bt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",ye.InvalidArgument);var j=!c||c.includeLowers!==!1,R=c&&c.includeUppers===!0;function U(G,ue){for(var le=0,se=G.length;le<se;++le){var ge=G[le];if(h(ue[0],ge[1])<0&&h(ue[1],ge[0])>0){ge[0]=z(ge[0],ue[0]),ge[1]=C(ge[1],ue[1]);break}}return le===se&&G.push(ue),G}var L=y;function Q(G,ue){return L(G[0],ue[0])}var M;try{M=s.reduce(U,[]),M.sort(Q)}catch{return bt(this,Sa)}var B=0,Y=R?function(G){return y(G,M[B][1])>0}:function(G){return y(G,M[B][1])>=0},k=j?function(G){return x(G,M[B][0])>0}:function(G){return x(G,M[B][0])>=0};function W(G){return!Y(G)&&!k(G)}var Z=Y,K=new this.Collection(this,function(){return Ka(M[0][0],M[M.length-1][1],!j,!R)});return K._ondirectionchange=function(G){G==="next"?(Z=Y,L=y):(Z=k,L=x),M.sort(Q)},K._addAlgorithm(function(G,ue,le){for(var se=G.key;Z(se);)if(++B,B===M.length)return ue(le),!1;return W(se)?!0:(f._cmp(se,M[B][1])===0||f._cmp(se,M[B][0])===0||ue(function(){L===y?G.continue(M[B][0]):G.continue(M[B][1])}),!1)}),K},l.prototype.startsWithAnyOf=function(){var s=rn.apply(re,arguments);return s.every(function(c){return typeof c=="string"})?s.length===0?wi(this):this.inAnyRange(s.map(function(c){return[c,c+_r]})):bt(this,"startsWithAnyOf() only works with strings")},l}();function bb(l){return Bl(fm.prototype,function(c,f,h){if(this.db=l,this._ctx={table:c,index:f===":id"?null:f,or:h},this._cmp=this._ascending=Ke,this._descending=function(y,x){return Ke(x,y)},this._max=function(y,x){return Ke(y,x)>0?y:x},this._min=function(y,x){return Ke(y,x)<0?y:x},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new ye.MissingAPI})}function Gt(l){return pn(function(s){return Ul(s),l(s.target.error),!1})}function Ul(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var wo="storagemutated",ad="x-storagemutated-1",$a=Ml(null,wo),xb=function(){function l(){}return l.prototype._lock=function(){return F(!we.global),++this._reculock,this._reculock===1&&!we.global&&(we.lockOwnerFor=this),this},l.prototype._unlock=function(){if(F(!we.global),--this._reculock===0)for(we.global||(we.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{Nr(s[1],s[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&we.lockOwnerFor!==this},l.prototype.create=function(s){var c=this;if(!this.mode)return this;var f=this.db.idbdb,h=this.db._state.dbOpenError;if(F(!this.idbtrans),!s&&!f)switch(h&&h.name){case"DatabaseClosedError":throw new ye.DatabaseClosed(h);case"MissingAPIError":throw new ye.MissingAPI(h.message,h);default:throw new ye.OpenFailed(h)}if(!this.active)throw new ye.TransactionInactive;return F(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):f.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=pn(function(y){Ul(y),c._reject(s.error)}),s.onabort=pn(function(y){Ul(y),c.active&&c._reject(new ye.Abort(s.error)),c.active=!1,c.on("abort").fire(y)}),s.oncomplete=pn(function(){c.active=!1,c._resolve(),"mutatedParts"in s&&$a.storagemutated.fire(s.mutatedParts)}),this},l.prototype._promise=function(s,c,f){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return Sn(new ye.ReadOnly("Transaction is readonly"));if(!this.active)return Sn(new ye.TransactionInactive);if(this._locked())return new fe(function(x,z){h._blockedFuncs.push([function(){h._promise(s,c,f).then(x,z)},we])});if(f)return Ya(function(){var x=new fe(function(z,C){h._lock();var j=c(z,C,h);j&&j.then&&j.then(z,C)});return x.finally(function(){return h._unlock()}),x._lib=!0,x});var y=new fe(function(x,z){var C=c(x,z,h);C&&C.then&&C.then(x,z)});return y._lib=!0,y},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(s){var c=this._root(),f=fe.resolve(s);if(c._waitingFor)c._waitingFor=c._waitingFor.then(function(){return f});else{c._waitingFor=f,c._waitingQueue=[];var h=c.idbtrans.objectStore(c.storeNames[0]);(function x(){for(++c._spinCount;c._waitingQueue.length;)c._waitingQueue.shift()();c._waitingFor&&(h.get(-1/0).onsuccess=x)})()}var y=c._waitingFor;return new fe(function(x,z){f.then(function(C){return c._waitingQueue.push(pn(x.bind(null,C)))},function(C){return c._waitingQueue.push(pn(z.bind(null,C)))}).finally(function(){c._waitingFor===y&&(c._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new ye.Abort))},l.prototype.table=function(s){var c=this._memoizedTables||(this._memoizedTables={});if(S(c,s))return c[s];var f=this.schema[s];if(!f)throw new ye.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,f,this);return h.core=this.db.core.table(s),c[s]=h,h},l}();function Sb(l){return Bl(xb.prototype,function(c,f,h,y,x){var z=this;c!=="readonly"&&f.forEach(function(C){var j,R=(j=h[C])===null||j===void 0?void 0:j.yProps;R&&(f=f.concat(R.map(function(U){return U.updatesTable})))}),this.db=l,this.mode=c,this.storeNames=f,this.schema=h,this.chromeTransactionDurability=y,this.idbtrans=null,this.on=Ml(this,"complete","error","abort"),this.parent=x||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(C,j){z._resolve=C,z._reject=j}),this._completion.then(function(){z.active=!1,z.on.complete.fire()},function(C){var j=z.active;return z.active=!1,z.on.error.fire(C),z.parent?z.parent._reject(C):j&&z.idbtrans&&z.idbtrans.abort(),Sn(C)})})}function rd(l,s,c,f,h,y,x,z){return{name:l,keyPath:s,unique:c,multi:f,auto:h,compound:y,src:(c&&!x?"&":"")+(f?"*":"")+(h?"++":"")+hm(s),type:z}}function hm(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function id(l,s,c){return{name:l,primKey:s,indexes:c,mappedClass:null,idxByName:te(c,function(f){return[f.name,f]})}}function wb(l){return l.length===1?l[0]:l}var Hl=function(l){try{return l.only([[]]),Hl=function(){return[[]]},[[]]}catch{return Hl=function(){return _r},_r}};function ld(l){return l==null?function(){}:typeof l=="string"?Tb(l):function(s){return he(s,l)}}function Tb(l){var s=l.split(".");return s.length===1?function(c){return c[l]}:function(c){return he(c,l)}}function mm(l){return[].slice.call(l)}var Eb=0;function Ll(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function zb(l,s,c){function f(L,Q){var M=mm(L.objectStoreNames),B=M.length>0?Q.objectStore(M[0]):{};return{schema:{name:L.name,tables:M.map(function(Y){return Q.objectStore(Y)}).map(function(Y){var k=Y.keyPath,W=Y.autoIncrement,Z=m(k),K=k==null,G={},ue={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:K,compound:Z,keyPath:k,autoIncrement:W,unique:!0,extractKey:ld(k)},indexes:mm(Y.indexNames).map(function(le){return Y.index(le)}).map(function(le){var se=le.name,ge=le.unique,qe=le.multiEntry,Te=le.keyPath,be=m(Te),Ce={name:se,compound:be,keyPath:Te,unique:ge,multiEntry:qe,extractKey:ld(Te)};return G[Ll(Te)]=Ce,Ce}),getIndexByKeyPath:function(le){return G[Ll(le)]}};return G[":id"]=ue.primaryKey,k!=null&&(G[Ll(k)]=ue.primaryKey),ue})},hasGetAll:M.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function h(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Q=L.lower,M=L.upper,B=L.lowerOpen,Y=L.upperOpen,k=Q===void 0?M===void 0?null:s.upperBound(M,!!Y):M===void 0?s.lowerBound(Q,!!B):s.bound(Q,M,!!B,!!Y);return k}function y(L){var Q=L.name;function M(k){var W=k.trans,Z=k.type,K=k.keys,G=k.values,ue=k.range;return new Promise(function(le,se){le=pn(le);var ge=W.objectStore(Q),qe=ge.keyPath==null,Te=Z==="put"||Z==="add";if(!Te&&Z!=="delete"&&Z!=="deleteRange")throw new Error("Invalid operation type: "+Z);var be=(K||G||{length:1}).length;if(K&&G&&K.length!==G.length)throw new Error("Given keys array must have same length as given values array.");if(be===0)return le({numFailures:0,failures:{},results:[],lastResult:void 0});var Ce,_e=[],sn=[],Ee=0,jn=function(Ln){++Ee,Ul(Ln)};if(Z==="deleteRange"){if(ue.type===4)return le({numFailures:Ee,failures:sn,results:[],lastResult:void 0});ue.type===3?_e.push(Ce=ge.clear()):_e.push(Ce=ge.delete(h(ue)))}else{var Rt=Te?qe?[G,K]:[G,null]:[K,null],Jn=Rt[0],Dr=Rt[1];if(Te)for(var Gn=0;Gn<be;++Gn)_e.push(Ce=Dr&&Dr[Gn]!==void 0?ge[Z](Jn[Gn],Dr[Gn]):ge[Z](Jn[Gn])),Ce.onerror=jn;else for(var Gn=0;Gn<be;++Gn)_e.push(Ce=ge[Z](Jn[Gn])),Ce.onerror=jn}var Mt=function(Ln){var Rr=Ln.target.result;_e.forEach(function(Qt,Mo){return Qt.error!=null&&(sn[Mo]=Qt.error)}),le({numFailures:Ee,failures:sn,results:Z==="delete"?K:_e.map(function(Qt){return Qt.result}),lastResult:Rr})};Ce.onerror=function(Ln){jn(Ln),Mt(Ln)},Ce.onsuccess=Mt})}function B(k){var W=k.trans,Z=k.values,K=k.query,G=k.reverse,ue=k.unique;return new Promise(function(le,se){le=pn(le);var ge=K.index,qe=K.range,Te=W.objectStore(Q),be=ge.isPrimaryKey?Te:Te.index(ge.name),Ce=G?ue?"prevunique":"prev":ue?"nextunique":"next",_e=Z||!("openKeyCursor"in be)?be.openCursor(h(qe),Ce):be.openKeyCursor(h(qe),Ce);_e.onerror=Gt(se),_e.onsuccess=pn(function(sn){var Ee=_e.result;if(!Ee){le(null);return}Ee.___id=++Eb,Ee.done=!1;var jn=Ee.continue.bind(Ee),Rt=Ee.continuePrimaryKey;Rt&&(Rt=Rt.bind(Ee));var Jn=Ee.advance.bind(Ee),Dr=function(){throw new Error("Cursor not started")},Gn=function(){throw new Error("Cursor not stopped")};Ee.trans=W,Ee.stop=Ee.continue=Ee.continuePrimaryKey=Ee.advance=Dr,Ee.fail=pn(se),Ee.next=function(){var Mt=this,Ln=1;return this.start(function(){return Ln--?Mt.continue():Mt.stop()}).then(function(){return Mt})},Ee.start=function(Mt){var Ln=new Promise(function(Qt,Mo){Qt=pn(Qt),_e.onerror=Gt(Mo),Ee.fail=Mo,Ee.stop=function(hx){Ee.stop=Ee.continue=Ee.continuePrimaryKey=Ee.advance=Gn,Qt(hx)}}),Rr=function(){if(_e.result)try{Mt()}catch(Qt){Ee.fail(Qt)}else Ee.done=!0,Ee.start=function(){throw new Error("Cursor behind last entry")},Ee.stop()};return _e.onsuccess=pn(function(Qt){_e.onsuccess=Rr,Rr()}),Ee.continue=jn,Ee.continuePrimaryKey=Rt,Ee.advance=Jn,Rr(),Ln},le(Ee)},se)})}function Y(k,W){return function(Z){return new Promise(function(K,G){var ue;K=pn(K);var le=Z.trans,se=Z.values,ge=Z.limit,qe=Z.query,Te=(ue=Z.direction)!==null&&ue!==void 0?ue:"next",be=ge===1/0?void 0:ge,Ce=qe.index,_e=qe.range,sn=le.objectStore(Q),Ee=Ce.isPrimaryKey?sn:sn.index(Ce.name),jn=h(_e);if(ge===0)return K({result:[]});if(W){var Rt={query:jn,count:be,direction:Te},Jn=se?Ee.getAll(Rt):Ee.getAllKeys(Rt);Jn.onsuccess=function(Ln){return K({result:Ln.target.result})},Jn.onerror=Gt(G)}else if(k&&Te==="next"){var Jn=se?Ee.getAll(jn,be):Ee.getAllKeys(jn,be);Jn.onsuccess=function(Rr){return K({result:Rr.target.result})},Jn.onerror=Gt(G)}else{var Dr=0,Gn=se||!("openKeyCursor"in Ee)?Ee.openCursor(jn,Te):Ee.openKeyCursor(jn,Te),Mt=[];Gn.onsuccess=function(){var Ln=Gn.result;if(!Ln)return K({result:Mt});if(Mt.push(se?Ln.value:Ln.primaryKey),++Dr===ge)return K({result:Mt});Ln.continue()},Gn.onerror=Gt(G)}})}}return{name:Q,schema:L,mutate:M,getMany:function(k){var W=k.trans,Z=k.keys;return new Promise(function(K,G){K=pn(K);for(var ue=W.objectStore(Q),le=Z.length,se=new Array(le),ge=0,qe=0,Te,be=function(Ee){var jn=Ee.target;(se[jn._pos]=jn.result)!=null,++qe===ge&&K(se)},Ce=Gt(G),_e=0;_e<le;++_e){var sn=Z[_e];sn!=null&&(Te=ue.get(Z[_e]),Te._pos=_e,Te.onsuccess=be,Te.onerror=Ce,++ge)}ge===0&&K(se)})},get:function(k){var W=k.trans,Z=k.key;return new Promise(function(K,G){K=pn(K);var ue=W.objectStore(Q),le=ue.get(Z);le.onsuccess=function(se){return K(se.target.result)},le.onerror=Gt(G)})},query:Y(C,j),openCursor:B,count:function(k){var W=k.query,Z=k.trans,K=W.index,G=W.range;return new Promise(function(ue,le){var se=Z.objectStore(Q),ge=K.isPrimaryKey?se:se.index(K.name),qe=h(G),Te=qe?ge.count(qe):ge.count();Te.onsuccess=pn(function(be){return ue(be.target.result)}),Te.onerror=Gt(le)})}}}var x=f(l,c),z=x.schema,C=x.hasGetAll,j=x.hasIdb3Features,R=z.tables.map(function(L){return y(L)}),U={};return R.forEach(function(L){return U[L.name]=L}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(L){var Q=U[L];if(!Q)throw new Error("Table '".concat(L,"' not found"));return U[L]},MIN_KEY:-1/0,MAX_KEY:Hl(s),schema:z}}function Cb(l,s){return s.reduce(function(c,f){var h=f.create;return r(r({},c),h(c))},l)}function Nb(l,s,c,f){var h=c.IDBKeyRange;c.indexedDB;var y=Cb(zb(s,h,f),l.dbcore);return{dbcore:y}}function To(l,s){var c=s.db,f=Nb(l._middlewares,c,l._deps,s);l.core=f.dbcore,l.tables.forEach(function(h){var y=h.name;l.core.schema.tables.some(function(x){return x.name===y})&&(h.core=l.core.table(y),l[y]instanceof l.Table&&(l[y].core=h.core))})}function Eo(l,s,c,f){c.forEach(function(h){var y=f[h];s.forEach(function(x){var z=N(x,h);(!z||"value"in z&&z.value===void 0)&&(x===l.Transaction.prototype||x instanceof l.Transaction?O(x,h,{get:function(){return this.table(h)},set:function(C){T(this,h,{value:C,writable:!0,configurable:!0,enumerable:!0})}}):x[h]=new l.Table(h,y))})})}function sd(l,s){s.forEach(function(c){for(var f in c)c[f]instanceof l.Table&&delete c[f]})}function _b(l,s){return l._cfg.version-s._cfg.version}function jb(l,s,c,f){var h=l._dbSchema;c.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=id("$meta",vm("")[0],[]),l._storeNames.push("$meta"));var y=l._createTransaction("readwrite",l._storeNames,h);y.create(c),y._completion.catch(f);var x=y._reject.bind(y),z=we.transless||we;Ya(function(){if(we.trans=y,we.transless=z,s===0)d(h).forEach(function(C){ud(c,C,h[C].primKey,h[C].indexes)}),To(l,c),fe.follow(function(){return l.on.populate.fire(y)}).catch(x);else return To(l,c),Ab(l,y,s).then(function(C){return Db(l,C,y,c)}).catch(x)})}function Ob(l,s){pm(l._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var c=Co(l,l.idbdb,s);No(l,l._dbSchema,s);for(var f=od(c,l._dbSchema),h=function(j){if(j.change.length||j.recreate)return console.warn("Unable to patch indexes of table ".concat(j.name," because it has changes on the type of index or primary key.")),{value:void 0};var R=s.objectStore(j.name);j.add.forEach(function(U){Ue&&console.debug("Dexie upgrade patch: Creating missing index ".concat(j.name,".").concat(U.src)),zo(R,U)})},y=0,x=f.change;y<x.length;y++){var z=x[y],C=h(z);if(typeof C=="object")return C.value}}function Ab(l,s,c){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(f){return f??c}):fe.resolve(c)}function Db(l,s,c,f){var h=[],y=l._versions,x=l._dbSchema=Co(l,l.idbdb,f),z=y.filter(function(j){return j._cfg.version>=s});if(z.length===0)return fe.resolve();z.forEach(function(j){h.push(function(){var R=x,U=j._cfg.dbschema;No(l,R,f),No(l,U,f),x=l._dbSchema=U;var L=od(R,U);L.add.forEach(function(W){ud(f,W[0],W[1].primKey,W[1].indexes)}),L.change.forEach(function(W){if(W.recreate)throw new ye.Upgrade("Not yet support for changing primary key");var Z=f.objectStore(W.name);W.add.forEach(function(K){return zo(Z,K)}),W.change.forEach(function(K){Z.deleteIndex(K.name),zo(Z,K)}),W.del.forEach(function(K){return Z.deleteIndex(K)})});var Q=j._cfg.contentUpgrade;if(Q&&j._cfg.version>s){To(l,f),c._memoizedTables={};var M=Re(U);L.del.forEach(function(W){M[W]=R[W]}),sd(l,[l.Transaction.prototype]),Eo(l,[l.Transaction.prototype],d(M),M),c.schema=M;var B=Xn(Q);B&&xi();var Y,k=fe.follow(function(){if(Y=Q(c),Y&&B){var W=qa.bind(null,null);Y.then(W,W)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):k.then(function(){return Y})}}),h.push(function(R){var U=j._cfg.dbschema;Rb(U,R),sd(l,[l.Transaction.prototype]),Eo(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),c.schema=l._dbSchema}),h.push(function(R){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===j._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(U){return U!=="$meta"})):R.objectStore("$meta").put(j._cfg.version,"version"))})});function C(){return h.length?fe.resolve(h.shift()(c.idbtrans)).then(C):fe.resolve()}return C().then(function(){pm(x,f)})}function od(l,s){var c={del:[],add:[],change:[]},f;for(f in l)s[f]||c.del.push(f);for(f in s){var h=l[f],y=s[f];if(!h)c.add.push([f,y]);else{var x={name:f,def:y,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(y.primKey.keyPath||"")||h.primKey.auto!==y.primKey.auto)x.recreate=!0,c.change.push(x);else{var z=h.idxByName,C=y.idxByName,j=void 0;for(j in z)C[j]||x.del.push(j);for(j in C){var R=z[j],U=C[j];R?R.src!==U.src&&x.change.push(U):x.add.push(U)}(x.del.length>0||x.add.length>0||x.change.length>0)&&c.change.push(x)}}}return c}function ud(l,s,c,f){var h=l.db.createObjectStore(s,c.keyPath?{keyPath:c.keyPath,autoIncrement:c.auto}:{autoIncrement:c.auto});return f.forEach(function(y){return zo(h,y)}),h}function pm(l,s){d(l).forEach(function(c){s.db.objectStoreNames.contains(c)||(Ue&&console.debug("Dexie: Creating missing table",c),ud(s,c,l[c].primKey,l[c].indexes))})}function Rb(l,s){[].slice.call(s.db.objectStoreNames).forEach(function(c){return l[c]==null&&s.db.deleteObjectStore(c)})}function zo(l,s){l.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function Co(l,s,c){var f={},h=D(s.objectStoreNames,0);return h.forEach(function(y){for(var x=c.objectStore(y),z=x.keyPath,C=rd(hm(z),z||"",!0,!1,!!x.autoIncrement,z&&typeof z!="string",!0),j=[],R=0;R<x.indexNames.length;++R){var U=x.index(x.indexNames[R]);z=U.keyPath;var L=rd(U.name,z,!!U.unique,!!U.multiEntry,!1,z&&typeof z!="string",!1);j.push(L)}f[y]=id(y,C,j)}),f}function Mb(l,s,c){l.verno=s.version/10;var f=l._dbSchema=Co(l,s,c);l._storeNames=D(s.objectStoreNames,0),Eo(l,[l._allTables],d(f),f)}function Bb(l,s){var c=Co(l,l.idbdb,s),f=od(c,l._dbSchema);return!(f.add.length||f.change.some(function(h){return h.add.length||h.change.length}))}function No(l,s,c){for(var f=c.db.objectStoreNames,h=0;h<f.length;++h){var y=f[h],x=c.objectStore(y);l._hasGetAll="getAll"in x;for(var z=0;z<x.indexNames.length;++z){var C=x.indexNames[z],j=x.index(C).keyPath,R=typeof j=="string"?j:"["+D(j).join("+")+"]";if(s[y]){var U=s[y].idxByName[R];U&&(U.name=C,delete s[y].idxByName[R],s[y].idxByName[C]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&o.WorkerGlobalScope&&o instanceof o.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function vm(l){return l.split(",").map(function(s,c){var f,h=s.split(":"),y=(f=h[1])===null||f===void 0?void 0:f.trim();s=h[0].trim();var x=s.replace(/([&*]|\+\+)/g,""),z=/^\[/.test(x)?x.match(/^\[(.*)\]$/)[1].split("+"):x;return rd(x,z||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(z),c===0,y)})}var Ub=function(){function l(){}return l.prototype._createTableSchema=function(s,c,f){return id(s,c,f)},l.prototype._parseIndexSyntax=function(s){return vm(s)},l.prototype._parseStoresSpec=function(s,c){var f=this;d(s).forEach(function(h){if(s[h]!==null){var y=f._parseIndexSyntax(s[h]),x=y.shift();if(!x)throw new ye.Schema("Invalid schema for table "+h+": "+s[h]);if(x.unique=!0,x.multi)throw new ye.Schema("Primary key cannot be multiEntry*");y.forEach(function(C){if(C.auto)throw new ye.Schema("Only primary key can be marked as autoIncrement (++)");if(!C.keyPath)throw new ye.Schema("Index must have a name and cannot be an empty string")});var z=f._createTableSchema(h,x,y);c[h]=z}})},l.prototype.stores=function(s){var c=this.db;this._cfg.storesSource=this._cfg.storesSource?p(this._cfg.storesSource,s):s;var f=c._versions,h={},y={};return f.forEach(function(x){p(h,x._cfg.storesSource),y=x._cfg.dbschema={},x._parseStoresSpec(h,y)}),c._dbSchema=y,sd(c,[c._allTables,c,c.Transaction.prototype]),Eo(c,[c._allTables,c,c.Transaction.prototype,this._cfg.tables],d(y),y),c._storeNames=d(y),this},l.prototype.upgrade=function(s){return this._cfg.contentUpgrade=oe(this._cfg.contentUpgrade||je,s),this},l}();function Hb(l){return Bl(Ub.prototype,function(c){this.db=l,this._cfg={version:c,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var kl=Lb();function Lb(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,s=new FinalizationRegistry(function(x){l.delete(x)}),c=function(){return Array.from(l).map(function(x){return x.deref()}).filter(function(x){return x!==void 0})},f=function(x){var z=new WeakRef(x._novip);if(l.add(z),s.register(x._novip,z,z),l.size>x._options.maxConnections){var C=l.values().next().value;l.delete(C),s.unregister(C)}},h=function(x){if(x)for(var z=l.values(),C=z.next();!C.done;){var j=C.value;if(j.deref()===x._novip){l.delete(j),s.unregister(j);return}C=z.next()}};return{toArray:c,add:f,remove:h}}else{var y=[],c=function(){return y},f=function(j){y.push(j._novip)},h=function(j){if(j){var R=y.indexOf(j._novip);R!==-1&&y.splice(R,1)}};return{toArray:c,add:f,remove:h}}}function cd(l,s){var c=l._dbNamesDB;return c||(c=l._dbNamesDB=new wa(vo,{addons:[],indexedDB:l,IDBKeyRange:s}),c.version(1).stores({dbnames:"name"})),c.table("dbnames")}function dd(l){return l&&typeof l.databases=="function"}function kb(l){var s=l.indexedDB,c=l.IDBKeyRange;return dd(s)?Promise.resolve(s.databases()).then(function(f){return f.map(function(h){return h.name}).filter(function(h){return h!==vo})}):cd(s,c).toCollection().primaryKeys()}function Yb(l,s){var c=l.indexedDB,f=l.IDBKeyRange;!dd(c)&&s!==vo&&cd(c,f).put({name:s}).catch(je)}function qb(l,s){var c=l.indexedDB,f=l.IDBKeyRange;!dd(c)&&s!==vo&&cd(c,f).delete(s).catch(je)}function fd(l){return Ya(function(){return we.letThrough=!0,l()})}function Pb(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(c){var f=function(){return indexedDB.databases().finally(c)};s=setInterval(f,100),f()}).finally(function(){return clearInterval(s)})}var hd;function md(l){return!("from"in l)}var In=function(l,s){if(this)p(this,arguments.length?{d:1,from:l,to:arguments.length>1?s:l}:{d:0});else{var c=new In;return l&&"d"in l&&p(c,l),c}};w(In.prototype,(hd={add:function(l){return ql(this,l),this},addKey:function(l){return Yl(this,l,l),this},addKeys:function(l){var s=this;return l.forEach(function(c){return Yl(s,c,c)}),this},hasKey:function(l){var s=_o(this).next(l).value;return s&&Ke(s.from,l)<=0&&Ke(s.to,l)>=0}},hd[$e]=function(){return _o(this)},hd));function Yl(l,s,c){var f=Ke(s,c);if(!isNaN(f)){if(f>0)throw RangeError();if(md(l))return p(l,{from:s,to:c,d:1});var h=l.l,y=l.r;if(Ke(c,l.from)<0)return h?Yl(h,s,c):l.l={from:s,to:c,d:1,l:null,r:null},gm(l);if(Ke(s,l.to)>0)return y?Yl(y,s,c):l.r={from:s,to:c,d:1,l:null,r:null},gm(l);Ke(s,l.from)<0&&(l.from=s,l.l=null,l.d=y?y.d+1:1),Ke(c,l.to)>0&&(l.to=c,l.r=null,l.d=l.l?l.l.d+1:1);var x=!l.r;h&&!l.l&&ql(l,h),y&&x&&ql(l,y)}}function ql(l,s){function c(f,h){var y=h.from,x=h.to,z=h.l,C=h.r;Yl(f,y,x),z&&c(f,z),C&&c(f,C)}md(s)||c(l,s)}function ym(l,s){var c=_o(s),f=c.next();if(f.done)return!1;for(var h=f.value,y=_o(l),x=y.next(h.from),z=x.value;!f.done&&!x.done;){if(Ke(z.from,h.to)<=0&&Ke(z.to,h.from)>=0)return!0;Ke(h.from,z.from)<0?h=(f=c.next(z.from)).value:z=(x=y.next(h.from)).value}return!1}function _o(l){var s=md(l)?null:{s:0,n:l};return{next:function(c){for(var f=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,f)for(;s.n.l&&Ke(c,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!f||Ke(c,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function gm(l){var s,c,f=(((s=l.r)===null||s===void 0?void 0:s.d)||0)-(((c=l.l)===null||c===void 0?void 0:c.d)||0),h=f>1?"r":f<-1?"l":"";if(h){var y=h==="r"?"l":"r",x=r({},l),z=l[h];l.from=z.from,l.to=z.to,l[h]=z[h],x[h]=z[y],l[y]=x,x.d=bm(x)}l.d=bm(l)}function bm(l){var s=l.r,c=l.l;return(s?c?Math.max(s.d,c.d):s.d:c?c.d:0)+1}function jo(l,s){return d(s).forEach(function(c){l[c]?ql(l[c],s[c]):l[c]=ve(s[c])}),l}function pd(l,s){return l.all||s.all||Object.keys(l).some(function(c){return s[c]&&ym(s[c],l[c])})}var Or={},vd={},yd=!1;function Oo(l,s){jo(vd,l),yd||(yd=!0,setTimeout(function(){yd=!1;var c=vd;vd={},gd(c,!1)},0))}function gd(l,s){s===void 0&&(s=!1);var c=new Set;if(l.all)for(var f=0,h=Object.values(Or);f<h.length;f++){var y=h[f];xm(y,l,c,s)}else for(var x in l){var z=/^idb\:\/\/(.*)\/(.*)\//.exec(x);if(z){var C=z[1],j=z[2],y=Or["idb://".concat(C,"/").concat(j)];y&&xm(y,l,c,s)}}c.forEach(function(R){return R()})}function xm(l,s,c,f){for(var h=[],y=0,x=Object.entries(l.queries.query);y<x.length;y++){for(var z=x[y],C=z[0],j=z[1],R=[],U=0,L=j;U<L.length;U++){var Q=L[U];pd(s,Q.obsSet)?Q.subscribers.forEach(function(k){return c.add(k)}):f&&R.push(Q)}f&&h.push([C,R])}if(f)for(var M=0,B=h;M<B.length;M++){var Y=B[M],C=Y[0],R=Y[1];l.queries.query[C]=R}}function Kb(l){var s=l._state,c=l._deps.indexedDB;if(s.isBeingOpened||l.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?Sn(s.dbOpenError):l});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var f=s.openCanceller,h=Math.round(l.verno*10),y=!1;function x(){if(s.openCanceller!==f)throw new ye.DatabaseClosed("db.open() was cancelled")}var z=s.dbReadyResolve,C=null,j=!1,R=function(){return new fe(function(L,Q){if(x(),!c)throw new ye.MissingAPI;var M=l.name,B=s.autoSchema||!h?c.open(M):c.open(M,h);if(!B)throw new ye.MissingAPI;B.onerror=Gt(Q),B.onblocked=pn(l._fireOnBlocked),B.onupgradeneeded=pn(function(Y){if(C=B.transaction,s.autoSchema&&!l._options.allowEmptyDB){B.onerror=Ul,C.abort(),B.result.close();var k=c.deleteDatabase(M);k.onsuccess=k.onerror=pn(function(){Q(new ye.NoSuchDatabase("Database ".concat(M," doesnt exist")))})}else{C.onerror=Gt(Q);var W=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;j=W<1,l.idbdb=B.result,y&&Ob(l,C),jb(l,W/10,C,Q)}},Q),B.onsuccess=pn(function(){C=null;var Y=l.idbdb=B.result,k=D(Y.objectStoreNames);if(k.length>0)try{var W=Y.transaction(wb(k),"readonly");if(s.autoSchema)Mb(l,Y,W);else if(No(l,l._dbSchema,W),!Bb(l,W)&&!y)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),h=Y.version+1,y=!0,L(R());To(l,W)}catch{}kl.add(l),Y.onversionchange=pn(function(Z){s.vcFired=!0,l.on("versionchange").fire(Z)}),Y.onclose=pn(function(){l.close({disableAutoOpen:!1})}),j&&Yb(l._deps,M),L()},Q)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),R();break;case"VersionError":if(h>0)return h=0,R();break}return fe.reject(L)})},U=typeof navigator<"u"&&!!c&&c===o.indexedDB;return fe.race([f,(U?Pb():fe.resolve()).then(R)]).then(function(){return x(),s.onReadyBeingFired=[],fe.resolve(fd(function(){return l.on.ready.fire(l.vip)})).then(function L(){if(s.onReadyBeingFired.length>0){var Q=s.onReadyBeingFired.reduce(oe,je);return s.onReadyBeingFired=[],fe.resolve(fd(function(){return Q(l.vip)})).then(L)}})}).finally(function(){s.openCanceller===f&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(L){s.dbOpenError=L;try{C&&C.abort()}catch{}return f===s.openCanceller&&l._close(),Sn(L)}).finally(function(){s.openComplete=!0,z()}).then(function(){if(j){var L={};l.tables.forEach(function(Q){Q.schema.indexes.forEach(function(M){M.name&&(L["idb://".concat(l.name,"/").concat(Q.name,"/").concat(M.name)]=new In(-1/0,[[[]]]))}),L["idb://".concat(l.name,"/").concat(Q.name,"/")]=L["idb://".concat(l.name,"/").concat(Q.name,"/:dels")]=new In(-1/0,[[[]]])}),$a(wo).fire(L),gd(L,!0)}return l})}function bd(l){var s=function(x){return l.next(x)},c=function(x){return l.throw(x)},f=y(s),h=y(c);function y(x){return function(z){var C=x(z),j=C.value;return C.done?j:!j||typeof j.then!="function"?m(j)?Promise.all(j).then(f,h):f(j):j.then(f,h)}}return y(s)()}function $b(l,s,c){var f=arguments.length;if(f<2)throw new ye.InvalidArgument("Too few arguments");for(var h=new Array(f-1);--f;)h[f-1]=arguments[f];c=h.pop();var y=Ye(h);return[l,y,c]}function Sm(l,s,c,f,h){return fe.resolve().then(function(){var y=we.transless||we,x=l._createTransaction(s,c,l._dbSchema,f);x.explicit=!0;var z={trans:x,transless:y};if(f)x.idbtrans=f.idbtrans;else try{x.create(),x.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(U){return U.name===mn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Sm(l,s,c,null,h)})):Sn(U)}var C=Xn(h);C&&xi();var j,R=fe.follow(function(){if(j=h.call(x,x),j)if(C){var U=qa.bind(null,null);j.then(U,U)}else typeof j.next=="function"&&typeof j.throw=="function"&&(j=bd(j))},z);return(j&&typeof j.then=="function"?fe.resolve(j).then(function(U){return x.active?U:Sn(new ye.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):R.then(function(){return j})).then(function(U){return f&&x._resolve(),x._completion.then(function(){return U})}).catch(function(U){return x._reject(U),Sn(U)})})}function Ao(l,s,c){for(var f=m(l)?l.slice():[l],h=0;h<c;++h)f.push(s);return f}function Vb(l){return r(r({},l),{table:function(s){var c=l.table(s),f=c.schema,h=Object.create(null),y=[];function x(B,Y,k){var W=Ll(B),Z=h[W]=h[W]||[],K=B==null?0:typeof B=="string"?1:B.length,G=Y>0,ue=r(r({},k),{name:G?"".concat(W,"(virtual-from:").concat(k.name,")"):k.name,lowLevelIndex:k,isVirtual:G,keyTail:Y,keyLength:K,extractKey:ld(B),unique:!G&&k.unique});if(Z.push(ue),ue.isPrimaryKey||y.push(ue),K>1){var le=K===2?B[0]:B.slice(0,K-1);x(le,Y+1,k)}return Z.sort(function(se,ge){return se.keyTail-ge.keyTail}),ue}var z=x(f.primaryKey.keyPath,0,f.primaryKey);h[":id"]=[z];for(var C=0,j=f.indexes;C<j.length;C++){var R=j[C];x(R.keyPath,0,R)}function U(B){var Y=h[Ll(B)];return Y&&Y[0]}function L(B,Y){return{type:B.type===1?2:B.type,lower:Ao(B.lower,B.lowerOpen?l.MAX_KEY:l.MIN_KEY,Y),lowerOpen:!0,upper:Ao(B.upper,B.upperOpen?l.MIN_KEY:l.MAX_KEY,Y),upperOpen:!0}}function Q(B){var Y=B.query.index;return Y.isVirtual?r(r({},B),{query:{index:Y.lowLevelIndex,range:L(B.query.range,Y.keyTail)}}):B}var M=r(r({},c),{schema:r(r({},f),{primaryKey:z,indexes:y,getIndexByKeyPath:U}),count:function(B){return c.count(Q(B))},query:function(B){return c.query(Q(B))},openCursor:function(B){var Y=B.query.index,k=Y.keyTail,W=Y.isVirtual,Z=Y.keyLength;if(!W)return c.openCursor(B);function K(G){function ue(se){se!=null?G.continue(Ao(se,B.reverse?l.MAX_KEY:l.MIN_KEY,k)):B.unique?G.continue(G.key.slice(0,Z).concat(B.reverse?l.MIN_KEY:l.MAX_KEY,k)):G.continue()}var le=Object.create(G,{continue:{value:ue},continuePrimaryKey:{value:function(se,ge){G.continuePrimaryKey(Ao(se,l.MAX_KEY,k),ge)}},primaryKey:{get:function(){return G.primaryKey}},key:{get:function(){var se=G.key;return Z===1?se[0]:se.slice(0,Z)}},value:{get:function(){return G.value}}});return le}return c.openCursor(Q(B)).then(function(G){return G&&K(G)})}});return M}})}var Ib={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Vb};function xd(l,s,c,f){return c=c||{},f=f||"",d(l).forEach(function(h){if(!S(s,h))c[f+h]=void 0;else{var y=l[h],x=s[h];if(typeof y=="object"&&typeof x=="object"&&y&&x){var z=xe(y),C=xe(x);z!==C?c[f+h]=s[h]:z==="Object"?xd(y,x,c,f+h+"."):y!==x&&(c[f+h]=s[h])}else y!==x&&(c[f+h]=s[h])}}),d(s).forEach(function(h){S(l,h)||(c[f+h]=s[h])}),c}function Sd(l,s){return s.type==="delete"?s.keys:s.keys||s.values.map(l.extractKey)}var Gb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return r(r({},l),{table:function(s){var c=l.table(s),f=c.schema.primaryKey,h=r(r({},c),{mutate:function(y){var x=we.trans,z=x.table(s).hook,C=z.deleting,j=z.creating,R=z.updating;switch(y.type){case"add":if(j.fire===je)break;return x._promise("readwrite",function(){return U(y)},!0);case"put":if(j.fire===je&&R.fire===je)break;return x._promise("readwrite",function(){return U(y)},!0);case"delete":if(C.fire===je)break;return x._promise("readwrite",function(){return U(y)},!0);case"deleteRange":if(C.fire===je)break;return x._promise("readwrite",function(){return L(y)},!0)}return c.mutate(y);function U(M){var B=we.trans,Y=M.keys||Sd(f,M);if(!Y)throw new Error("Keys missing");return M=M.type==="add"||M.type==="put"?r(r({},M),{keys:Y}):r({},M),M.type!=="delete"&&(M.values=i([],M.values)),M.keys&&(M.keys=i([],M.keys)),Qb(c,M,Y).then(function(k){var W=Y.map(function(Z,K){var G=k[K],ue={onerror:null,onsuccess:null};if(M.type==="delete")C.fire.call(ue,Z,G,B);else if(M.type==="add"||G===void 0){var le=j.fire.call(ue,Z,M.values[K],B);Z==null&&le!=null&&(Z=le,M.keys[K]=Z,f.outbound||ce(M.values[K],f.keyPath,Z))}else{var se=xd(G,M.values[K]),ge=R.fire.call(ue,se,Z,G,B);if(ge){var qe=M.values[K];Object.keys(ge).forEach(function(Te){S(qe,Te)?qe[Te]=ge[Te]:ce(qe,Te,ge[Te])})}}return ue});return c.mutate(M).then(function(Z){for(var K=Z.failures,G=Z.results,ue=Z.numFailures,le=Z.lastResult,se=0;se<Y.length;++se){var ge=G?G[se]:Y[se],qe=W[se];ge==null?qe.onerror&&qe.onerror(K[se]):qe.onsuccess&&qe.onsuccess(M.type==="put"&&k[se]?M.values[se]:ge)}return{failures:K,results:G,numFailures:ue,lastResult:le}}).catch(function(Z){return W.forEach(function(K){return K.onerror&&K.onerror(Z)}),Promise.reject(Z)})})}function L(M){return Q(M.trans,M.range,1e4)}function Q(M,B,Y){return c.query({trans:M,values:!1,query:{index:f,range:B},limit:Y}).then(function(k){var W=k.result;return U({type:"delete",keys:W,trans:M}).then(function(Z){return Z.numFailures>0?Promise.reject(Z.failures[0]):W.length<Y?{failures:[],numFailures:0,lastResult:void 0}:Q(M,r(r({},B),{lower:W[W.length-1],lowerOpen:!0}),Y)})})}}});return h}})}};function Qb(l,s,c){return s.type==="add"?Promise.resolve([]):l.getMany({trans:s.trans,keys:c,cache:"immutable"})}function wm(l,s,c){try{if(!s||s.keys.length<l.length)return null;for(var f=[],h=0,y=0;h<s.keys.length&&y<l.length;++h)Ke(s.keys[h],l[y])===0&&(f.push(c?de(s.values[h]):s.values[h]),++y);return f.length===l.length?f:null}catch{return null}}var Zb={stack:"dbcore",level:-1,create:function(l){return{table:function(s){var c=l.table(s);return r(r({},c),{getMany:function(f){if(!f.cache)return c.getMany(f);var h=wm(f.keys,f.trans._cache,f.cache==="clone");return h?fe.resolve(h):c.getMany(f).then(function(y){return f.trans._cache={keys:f.keys,values:f.cache==="clone"?de(y):y},y})},mutate:function(f){return f.type!=="add"&&(f.trans._cache=null),c.mutate(f)}})}}}};function Tm(l,s){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function Em(l,s){switch(l){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Xb={stack:"dbcore",level:0,name:"Observability",create:function(l){var s=l.schema.name,c=new In(l.MIN_KEY,l.MAX_KEY);return r(r({},l),{transaction:function(f,h,y){if(we.subscr&&h!=="readonly")throw new ye.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(we.querier));return l.transaction(f,h,y)},table:function(f){var h=l.table(f),y=h.schema,x=y.primaryKey,z=y.indexes,C=x.extractKey,j=x.outbound,R=x.autoIncrement&&z.filter(function(M){return M.compound&&M.keyPath.includes(x.keyPath)}),U=r(r({},h),{mutate:function(M){var B,Y,k=M.trans,W=M.mutatedParts||(M.mutatedParts={}),Z=function(Ce){var _e="idb://".concat(s,"/").concat(f,"/").concat(Ce);return W[_e]||(W[_e]=new In)},K=Z(""),G=Z(":dels"),ue=M.type,le=M.type==="deleteRange"?[M.range]:M.type==="delete"?[M.keys]:M.values.length<50?[Sd(x,M).filter(function(Ce){return Ce!=null}),M.values]:[],se=le[0],ge=le[1],qe=M.trans._cache;if(m(se)){K.addKeys(se);var Te=ue==="delete"||se.length===ge.length?wm(se,qe):null;Te||G.addKeys(se),(Te||ge)&&Fb(Z,y,Te,ge)}else if(se){var be={from:(B=se.lower)!==null&&B!==void 0?B:l.MIN_KEY,to:(Y=se.upper)!==null&&Y!==void 0?Y:l.MAX_KEY};G.add(be),K.add(be)}else K.add(c),G.add(c),y.indexes.forEach(function(Ce){return Z(Ce.name).add(c)});return h.mutate(M).then(function(Ce){return se&&(M.type==="add"||M.type==="put")&&(K.addKeys(Ce.results),R&&R.forEach(function(_e){for(var sn=M.values.map(function(Jn){return _e.extractKey(Jn)}),Ee=_e.keyPath.findIndex(function(Jn){return Jn===x.keyPath}),jn=0,Rt=Ce.results.length;jn<Rt;++jn)sn[jn][Ee]=Ce.results[jn];Z(_e.name).addKeys(sn)})),k.mutatedParts=jo(k.mutatedParts||{},W),Ce})}}),L=function(M){var B,Y,k=M.query,W=k.index,Z=k.range;return[W,new In((B=Z.lower)!==null&&B!==void 0?B:l.MIN_KEY,(Y=Z.upper)!==null&&Y!==void 0?Y:l.MAX_KEY)]},Q={get:function(M){return[x,new In(M.key)]},getMany:function(M){return[x,new In().addKeys(M.keys)]},count:L,query:L,openCursor:L};return d(Q).forEach(function(M){U[M]=function(B){var Y=we.subscr,k=!!Y,W=Tm(we,h)&&Em(M,B),Z=W?B.obsSet={}:Y;if(k){var K=function(Te){var be="idb://".concat(s,"/").concat(f,"/").concat(Te);return Z[be]||(Z[be]=new In)},G=K(""),ue=K(":dels"),le=Q[M](B),se=le[0],ge=le[1];if(M==="query"&&se.isPrimaryKey&&!B.values?ue.add(ge):K(se.name||"").add(ge),!se.isPrimaryKey)if(M==="count")ue.add(c);else{var qe=M==="query"&&j&&B.values&&h.query(r(r({},B),{values:!1}));return h[M].apply(this,arguments).then(function(Te){if(M==="query"){if(j&&B.values)return qe.then(function(sn){var Ee=sn.result;return G.addKeys(Ee),Te});var be=B.values?Te.result.map(C):Te.result;B.values?G.addKeys(be):ue.addKeys(be)}else if(M==="openCursor"){var Ce=Te,_e=B.values;return Ce&&Object.create(Ce,{key:{get:function(){return ue.addKey(Ce.primaryKey),Ce.key}},primaryKey:{get:function(){var sn=Ce.primaryKey;return ue.addKey(sn),sn}},value:{get:function(){return _e&&G.addKey(Ce.primaryKey),Ce.value}}})}return Te})}}return h[M].apply(this,arguments)}}),U}})}};function Fb(l,s,c,f){function h(y){var x=l(y.name||"");function z(j){return j!=null?y.extractKey(j):null}var C=function(j){return y.multiEntry&&m(j)?j.forEach(function(R){return x.addKey(R)}):x.addKey(j)};(c||f).forEach(function(j,R){var U=c&&z(c[R]),L=f&&z(f[R]);Ke(U,L)!==0&&(U!=null&&C(U),L!=null&&C(L))})}s.indexes.forEach(h)}function zm(l,s,c){if(c.numFailures===0)return s;if(s.type==="deleteRange")return null;var f=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(c.numFailures===f)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(y,x){return!(x in c.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(y,x){return!(x in c.failures)})),h}function Wb(l,s){return s.lower===void 0?!0:s.lowerOpen?Ke(l,s.lower)>0:Ke(l,s.lower)>=0}function Jb(l,s){return s.upper===void 0?!0:s.upperOpen?Ke(l,s.upper)<0:Ke(l,s.upper)<=0}function wd(l,s){return Wb(l,s)&&Jb(l,s)}function Cm(l,s,c,f,h,y){if(!c||c.length===0)return l;var x=s.query.index,z=x.multiEntry,C=s.query.range,j=f.schema.primaryKey,R=j.extractKey,U=x.extractKey,L=(x.lowLevelIndex||x).extractKey,Q=c.reduce(function(B,Y){var k=B,W=[];if(Y.type==="add"||Y.type==="put")for(var Z=new In,K=Y.values.length-1;K>=0;--K){var G=Y.values[K],ue=R(G);if(!Z.hasKey(ue)){var le=U(G);(z&&m(le)?le.some(function(be){return wd(be,C)}):wd(le,C))&&(Z.addKey(ue),W.push(G))}}switch(Y.type){case"add":{var se=new In().addKeys(s.values?B.map(function(be){return R(be)}):B);k=B.concat(s.values?W.filter(function(be){var Ce=R(be);return se.hasKey(Ce)?!1:(se.addKey(Ce),!0)}):W.map(function(be){return R(be)}).filter(function(be){return se.hasKey(be)?!1:(se.addKey(be),!0)}));break}case"put":{var ge=new In().addKeys(Y.values.map(function(be){return R(be)}));k=B.filter(function(be){return!ge.hasKey(s.values?R(be):be)}).concat(s.values?W:W.map(function(be){return R(be)}));break}case"delete":var qe=new In().addKeys(Y.keys);k=B.filter(function(be){return!qe.hasKey(s.values?R(be):be)});break;case"deleteRange":var Te=Y.range;k=B.filter(function(be){return!wd(R(be),Te)});break}return k},l);if(Q===l)return l;var M=function(B,Y){return Ke(L(B),L(Y))||Ke(R(B),R(Y))};return Q.sort(s.direction==="prev"||s.direction==="prevunique"?function(B,Y){return M(Y,B)}:M),s.limit&&s.limit<1/0&&(Q.length>s.limit?Q.length=s.limit:l.length===s.limit&&Q.length<s.limit&&(h.dirty=!0)),y?Object.freeze(Q):Q}function Nm(l,s){return Ke(l.lower,s.lower)===0&&Ke(l.upper,s.upper)===0&&!!l.lowerOpen==!!s.lowerOpen&&!!l.upperOpen==!!s.upperOpen}function ex(l,s,c,f){if(l===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=Ke(l,s);if(h===0){if(c&&f)return 0;if(c)return 1;if(f)return-1}return h}function nx(l,s,c,f){if(l===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=Ke(l,s);if(h===0){if(c&&f)return 0;if(c)return-1;if(f)return 1}return h}function tx(l,s){return ex(l.lower,s.lower,l.lowerOpen,s.lowerOpen)<=0&&nx(l.upper,s.upper,l.upperOpen,s.upperOpen)>=0}function ax(l,s,c,f){var h,y=Or["idb://".concat(l,"/").concat(s)];if(!y)return[];var x=y.queries[c];if(!x)return[null,!1,y,null];var z=f.query?f.query.index.name:null,C=x[z||""];if(!C)return[null,!1,y,null];switch(c){case"query":var j=(h=f.direction)!==null&&h!==void 0?h:"next",R=C.find(function(Q){var M;return Q.req.limit===f.limit&&Q.req.values===f.values&&((M=Q.req.direction)!==null&&M!==void 0?M:"next")===j&&Nm(Q.req.query.range,f.query.range)});if(R)return[R,!0,y,C];var U=C.find(function(Q){var M,B="limit"in Q.req?Q.req.limit:1/0;return B>=f.limit&&((M=Q.req.direction)!==null&&M!==void 0?M:"next")===j&&(f.values?Q.req.values:!0)&&tx(Q.req.query.range,f.query.range)});return[U,!1,y,C];case"count":var L=C.find(function(Q){return Nm(Q.req.query.range,f.query.range)});return[L,!!L,y,C]}}function rx(l,s,c,f){l.subscribers.add(c),f.addEventListener("abort",function(){l.subscribers.delete(c),l.subscribers.size===0&&ix(l,s)})}function ix(l,s){setTimeout(function(){l.subscribers.size===0&&Xe(s,l)},3e3)}var lx={stack:"dbcore",level:0,name:"Cache",create:function(l){var s=l.schema.name,c=r(r({},l),{transaction:function(f,h,y){var x=l.transaction(f,h,y);if(h==="readwrite"){var z=new AbortController,C=z.signal,j=function(R){return function(){if(z.abort(),h==="readwrite"){for(var U=new Set,L=0,Q=f;L<Q.length;L++){var M=Q[L],B=Or["idb://".concat(s,"/").concat(M)];if(B){var Y=l.table(M),k=B.optimisticOps.filter(function(_e){return _e.trans===x});if(x._explicit&&R&&x.mutatedParts)for(var W=0,Z=Object.values(B.queries.query);W<Z.length;W++)for(var K=Z[W],G=0,ue=K.slice();G<ue.length;G++){var le=ue[G];pd(le.obsSet,x.mutatedParts)&&(Xe(K,le),le.subscribers.forEach(function(_e){return U.add(_e)}))}else if(k.length>0){B.optimisticOps=B.optimisticOps.filter(function(_e){return _e.trans!==x});for(var se=0,ge=Object.values(B.queries.query);se<ge.length;se++)for(var K=ge[se],qe=0,Te=K.slice();qe<Te.length;qe++){var le=Te[qe];if(le.res!=null&&x.mutatedParts)if(R&&!le.dirty){var be=Object.isFrozen(le.res),Ce=Cm(le.res,le.req,k,Y,le,be);le.dirty?(Xe(K,le),le.subscribers.forEach(function(Ee){return U.add(Ee)})):Ce!==le.res&&(le.res=Ce,le.promise=fe.resolve({result:Ce}))}else le.dirty&&Xe(K,le),le.subscribers.forEach(function(Ee){return U.add(Ee)})}}}}U.forEach(function(_e){return _e()})}}};x.addEventListener("abort",j(!1),{signal:C}),x.addEventListener("error",j(!1),{signal:C}),x.addEventListener("complete",j(!0),{signal:C})}return x},table:function(f){var h=l.table(f),y=h.schema.primaryKey,x=r(r({},h),{mutate:function(z){var C=we.trans;if(y.outbound||C.db._options.cache==="disabled"||C.explicit||C.idbtrans.mode!=="readwrite")return h.mutate(z);var j=Or["idb://".concat(s,"/").concat(f)];if(!j)return h.mutate(z);var R=h.mutate(z);return(z.type==="add"||z.type==="put")&&(z.values.length>=50||Sd(y,z).some(function(U){return U==null}))?R.then(function(U){var L=r(r({},z),{values:z.values.map(function(M,B){var Y;if(U.failures[B])return M;var k=!((Y=y.keyPath)===null||Y===void 0)&&Y.includes(".")?de(M):r({},M);return ce(k,y.keyPath,U.results[B]),k})}),Q=zm(j,L,U);j.optimisticOps.push(Q),queueMicrotask(function(){return z.mutatedParts&&Oo(z.mutatedParts)})}):(j.optimisticOps.push(z),z.mutatedParts&&Oo(z.mutatedParts),R.then(function(U){if(U.numFailures>0){Xe(j.optimisticOps,z);var L=zm(j,z,U);L&&j.optimisticOps.push(L),z.mutatedParts&&Oo(z.mutatedParts)}}),R.catch(function(){Xe(j.optimisticOps,z),z.mutatedParts&&Oo(z.mutatedParts)})),R},query:function(z){var C;if(!Tm(we,h)||!Em("query",z))return h.query(z);var j=((C=we.trans)===null||C===void 0?void 0:C.db._options.cache)==="immutable",R=we,U=R.requery,L=R.signal,Q=ax(s,f,"query",z),M=Q[0],B=Q[1],Y=Q[2],k=Q[3];if(M&&B)M.obsSet=z.obsSet;else{var W=h.query(z).then(function(Z){var K=Z.result;if(M&&(M.res=K),j){for(var G=0,ue=K.length;G<ue;++G)Object.freeze(K[G]);Object.freeze(K)}return Z}).catch(function(Z){return k&&M&&Xe(k,M),Promise.reject(Z)});M={obsSet:z.obsSet,promise:W,subscribers:new Set,type:"query",req:z,dirty:!1},k?k.push(M):(k=[M],Y||(Y=Or["idb://".concat(s,"/").concat(f)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[z.query.index.name||""]=k)}return rx(M,k,U,L),M.promise.then(function(Z){var K=Cm(Z.result,z,Y==null?void 0:Y.optimisticOps,h,M,j);return{result:j?K:de(K)}})}});return x}});return c}};function Do(l,s){return new Proxy(l,{get:function(c,f,h){return f==="db"?s:Reflect.get(c,f,h)}})}var wa=function(){function l(s,c){var f=this;this._middlewares={},this.verno=0;var h=l.dependencies;this._options=c=r({addons:l.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:nm},c),this._deps={indexedDB:c.indexedDB,IDBKeyRange:c.IDBKeyRange};var y=c.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var x={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:je,dbReadyPromise:null,cancelOpen:je,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:c.autoOpen};x.dbReadyPromise=new fe(function(C){x.dbReadyResolve=C}),x.openCanceller=new fe(function(C,j){x.cancelOpen=j}),this._state=x,this.name=s,this.on=Ml(this,"populate","blocked","versionchange","close",{ready:[oe,je]}),this.once=function(C,j){var R=function(){for(var U=[],L=0;L<arguments.length;L++)U[L]=arguments[L];f.on(C).unsubscribe(R),j.apply(f,U)};return f.on(C,R)},this.on.ready.subscribe=V(this.on.ready.subscribe,function(C){return function(j,R){l.vip(function(){var U=f._state;if(U.openComplete)U.dbOpenError||fe.resolve().then(j),R&&C(j);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(j),R&&C(j);else{C(j);var L=f;R||C(function Q(){L.on.ready.unsubscribe(j),L.on.ready.unsubscribe(Q)})}})}}),this.Collection=hb(this),this.Table=cb(this),this.Transaction=Sb(this),this.Version=Hb(this),this.WhereClause=bb(this),this.on("versionchange",function(C){C.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(f.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(f.name,"'. Closing db now to resume the delete request.")),f.close({disableAutoOpen:!1})}),this.on("blocked",function(C){!C.newVersion||C.newVersion<C.oldVersion?console.warn("Dexie.delete('".concat(f.name,"') was blocked")):console.warn("Upgrade '".concat(f.name,"' blocked by other connection holding version ").concat(C.oldVersion/10))}),this._maxKey=Hl(c.IDBKeyRange),this._createTransaction=function(C,j,R,U){return new f.Transaction(C,j,R,f._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(C){f.on("blocked").fire(C),kl.toArray().filter(function(j){return j.name===f.name&&j!==f&&!j._state.vcFired}).map(function(j){return j.on("versionchange").fire(C)})},this.use(Zb),this.use(lx),this.use(Xb),this.use(Ib),this.use(Gb);var z=new Proxy(this,{get:function(C,j,R){if(j==="_vip")return!0;if(j==="table")return function(L){return Do(f.table(L),z)};var U=Reflect.get(C,j,R);return U instanceof sm?Do(U,z):j==="tables"?U.map(function(L){return Do(L,z)}):j==="_createTransaction"?function(){var L=U.apply(this,arguments);return Do(L,z)}:U}});this.vip=z,y.forEach(function(C){return C(f)})}return l.prototype.version=function(s){if(isNaN(s)||s<.1)throw new ye.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new ye.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var c=this._versions,f=c.filter(function(h){return h._cfg.version===s})[0];return f||(f=new this.Version(s),c.push(f),c.sort(_b),f.stores({}),this._state.autoSchema=!1,f)},l.prototype._whenReady=function(s){var c=this;return this.idbdb&&(this._state.openComplete||we.letThrough||this._vip)?s():new fe(function(f,h){if(c._state.openComplete)return h(new ye.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen){h(new ye.DatabaseClosed);return}c.open().catch(je)}c._state.dbReadyPromise.then(f,h)}).then(s)},l.prototype.use=function(s){var c=s.stack,f=s.create,h=s.level,y=s.name;y&&this.unuse({stack:c,name:y});var x=this._middlewares[c]||(this._middlewares[c]=[]);return x.push({stack:c,create:f,level:h??10,name:y}),x.sort(function(z,C){return z.level-C.level}),this},l.prototype.unuse=function(s){var c=s.stack,f=s.name,h=s.create;return c&&this._middlewares[c]&&(this._middlewares[c]=this._middlewares[c].filter(function(y){return h?y.create!==h:f?y.name!==f:!1})),this},l.prototype.open=function(){var s=this;return Nr(xa,function(){return Kb(s)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(kl.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new fe(function(c){s.dbReadyResolve=c}),s.openCanceller=new fe(function(c,f){s.cancelOpen=f}))},l.prototype.close=function(s){var c=s===void 0?{disableAutoOpen:!0}:s,f=c.disableAutoOpen,h=this._state;f?(h.isBeingOpened&&h.cancelOpen(new ye.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new ye.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},l.prototype.delete=function(s){var c=this;s===void 0&&(s={disableAutoOpen:!0});var f=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new fe(function(y,x){var z=function(){c.close(s);var C=c._deps.indexedDB.deleteDatabase(c.name);C.onsuccess=pn(function(){qb(c._deps,c.name),y()}),C.onerror=Gt(x),C.onblocked=c._fireOnBlocked};if(f)throw new ye.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(z):z()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var s=this;return d(this._allTables).map(function(c){return s._allTables[c]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var s=$b.apply(this,arguments);return this._transaction.apply(this,s)},l.prototype._transaction=function(s,c,f){var h=this,y=we.trans;(!y||y.db!==this||s.indexOf("!")!==-1)&&(y=null);var x=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var z,C;try{if(C=c.map(function(R){var U=R instanceof h.Table?R.name:R;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),s=="r"||s===Jc)z=Jc;else if(s=="rw"||s==ed)z=ed;else throw new ye.InvalidArgument("Invalid transaction mode: "+s);if(y){if(y.mode===Jc&&z===ed)if(x)y=null;else throw new ye.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");y&&C.forEach(function(R){if(y&&y.storeNames.indexOf(R)===-1)if(x)y=null;else throw new ye.SubTransaction("Table "+R+" not included in parent transaction.")}),x&&y&&!y.active&&(y=null)}}catch(R){return y?y._promise(null,function(U,L){L(R)}):Sn(R)}var j=Sm.bind(null,this,z,C,y,f);return y?y._promise(z,j,"lock"):we.trans?Nr(we.transless,function(){return h._whenReady(j)}):this._whenReady(j)},l.prototype.table=function(s){if(!S(this._allTables,s))throw new ye.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},l}(),sx=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",ox=function(){function l(s){this._subscribe=s}return l.prototype.subscribe=function(s,c,f){return this._subscribe(!s||typeof s=="function"?{next:s,error:c,complete:f}:s)},l.prototype[sx]=function(){return this},l}(),Ro;try{Ro={indexedDB:o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB,IDBKeyRange:o.IDBKeyRange||o.webkitIDBKeyRange}}catch{Ro={indexedDB:null,IDBKeyRange:null}}function _m(l){var s=!1,c,f=new ox(function(h){var y=Xn(l);function x(k){var W=gi();try{y&&xi();var Z=Ya(l,k);return y&&(Z=Z.finally(qa)),Z}finally{W&&bi()}}var z=!1,C,j={},R={},U={get closed(){return z},unsubscribe:function(){z||(z=!0,C&&C.abort(),L&&$a.storagemutated.unsubscribe(B))}};h.start&&h.start(U);var L=!1,Q=function(){return Xc(Y)};function M(){return pd(R,j)}var B=function(k){jo(j,k),M()&&Q()},Y=function(){if(!(z||!Ro.indexedDB)){j={};var k={};C&&C.abort(),C=new AbortController;var W={subscr:k,signal:C.signal,requery:Q,querier:l,trans:null},Z=x(W);L||($a.storagemutated.subscribe(B),L=!0),Promise.resolve(Z).then(function(K){s=!0,c=K,!(z||W.signal.aborted)&&(M()?Q():(R=k,M()?Q():(j={},Xc(function(){return!z&&h.next&&h.next(K)}))))},function(K){z||W.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(K==null?void 0:K.name)||z||Xc(function(){z||h.error&&h.error(K)}))})}};return setTimeout(Q,0),U});return f.hasValue=function(){return s},f.getValue=function(){return c},f}var Ar=wa;w(Ar,r(r({},Ae),{delete:function(l){var s=new Ar(l,{addons:[]});return s.delete()},exists:function(l){return new Ar(l,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return kb(Ar.dependencies).then(l)}catch{return Sn(new ye.MissingAPI)}},defineClass:function(){function l(s){p(this,s)}return l},ignoreTransaction:function(l){return we.trans?Nr(we.transless||xa,l):l()},vip:fd,async:function(l){return function(){try{var s=bd(l.apply(this,arguments));return!s||typeof s.then!="function"?fe.resolve(s):s}catch(c){return Sn(c)}}},spawn:function(l,s,c){try{var f=bd(l.apply(c,s||[]));return!f||typeof f.then!="function"?fe.resolve(f):f}catch(h){return Sn(h)}},currentTransaction:{get:function(){return we.trans||null}},waitFor:function(l,s){var c=fe.resolve(typeof l=="function"?Ar.ignoreTransaction(l):l).timeout(s||6e4);return we.trans?we.trans.waitFor(c):c},Promise:fe,debug:{get:function(){return Ue},set:function(l){Vt(l)}},derive:H,extend:p,props:w,override:V,Events:Ml,on:$a,liveQuery:_m,extendObservabilitySet:jo,getByKeyPath:he,setByKeyPath:ce,delByKeyPath:Ie,shallowClone:Re,deepClone:de,getObjectDiff:xd,cmp:Ke,asap:J,minKey:Wc,addons:[],connections:{get:kl.toArray},errnames:mn,dependencies:Ro,cache:Or,semVer:J0,version:J0.split(".").map(function(l){return parseInt(l)}).reduce(function(l,s,c){return l+s/Math.pow(10,c*2)})})),Ar.maxKey=Hl(Ar.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&($a(wo,function(l){if(!Va){var s;s=new CustomEvent(ad,{detail:l}),Va=!0,dispatchEvent(s),Va=!1}}),addEventListener(ad,function(l){var s=l.detail;Va||Td(s)}));function Td(l){var s=Va;try{Va=!0,$a.storagemutated.fire(l),gd(l,!0)}finally{Va=s}}var Va=!1,Ia,Ed=function(){};typeof BroadcastChannel<"u"&&(Ed=function(){Ia=new BroadcastChannel(ad),Ia.onmessage=function(l){return l.data&&Td(l.data)}},Ed(),typeof Ia.unref=="function"&&Ia.unref(),$a(wo,function(l){Va||Ia.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!wa.disableBfCache&&l.persisted){Ue&&console.debug("Dexie: handling persisted pagehide"),Ia==null||Ia.close();for(var s=0,c=kl.toArray();s<c.length;s++){var f=c[s];f.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!wa.disableBfCache&&l.persisted&&(Ue&&console.debug("Dexie: handling persisted pageshow"),Ed(),Td({all:new In(-1/0,[[]])}))}));function ux(l){return new Rl({add:l})}function cx(l){return new Rl({remove:l})}function dx(l,s){return new Rl({replacePrefix:[l,s]})}fe.rejectionMapper=Se,Vt(Ue);var fx=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:nm,Dexie:wa,Entity:am,PropModification:Rl,RangeSet:In,add:ux,cmp:Ke,default:wa,liveQuery:_m,mergeRanges:ql,rangesOverlap:ym,remove:cx,replacePrefix:dx});return r(wa,fx,{default:wa}),wa})})(w2);var hE=w2.exports;const Nh=vx(hE),Tv=Symbol.for("Dexie"),cc=globalThis[Tv]||(globalThis[Tv]=Nh);if(Nh.semVer!==cc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Nh.semVer} and ${cc.semVer}`);const{liveQuery:_5,mergeRanges:j5,rangesOverlap:O5,RangeSet:A5,cmp:D5,Entity:R5,PropModification:M5,replacePrefix:B5,add:U5,remove:H5,DexieYProvider:L5}=cc;class mE extends cc{constructor(){super("bpc");Ti(this,"plans");Ti(this,"videos");Ti(this,"scriptOverrides");Ti(this,"settings");Ti(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const ze=new mE;function Wr(){return new Date().toISOString()}function T2(e,n=""){const t=Wr();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const E2="course-intro",z2=e=>`module:${e}`,Ts=e=>`handout:${e}`,zu="brand-logo",Cu=e=>`topic:${e}:doc`,Nu=e=>`topic:${e}:video`,_u=e=>`guide:${e}`,is=e=>`lesson:${e}:video`,_h=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function Pc(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function at(e){return ze.videos.get(e)}async function Gi(e,n){await ze.videos.put({unitId:e,url:n})}async function Ql(e,n){await ze.videos.put({unitId:e,blob:n})}async function nu(e){await ze.videos.delete(e)}async function C2(e){var n;return(n=await ze.scriptOverrides.get(e))==null?void 0:n.markdown}async function pE(e,n){await ze.scriptOverrides.put({unitId:e,markdown:n})}async function Ev(e){await ze.scriptOverrides.delete(e)}async function xl(e){var n;return(n=await ze.settings.get(e))==null?void 0:n.value}async function dc(e,n){await ze.settings.put({key:e,value:n})}async function zv(e){await ze.settings.delete(e)}let jh=Promise.resolve();function no(e){const n=jh.then(e,e);return jh=n.then(()=>{},()=>{}),n}function fc(){return jh.then(()=>{})}async function vE(e,n){await no(async()=>{const a={...await ze.plans.get(e)??T2(e),values:{...n},updatedAt:Wr()};await ze.plans.put(a)})}async function la(){return(await ze.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function ju(e){return ze.plans.get(e)}async function sf(e,n,t,a={}){const r=_2(),i={...T2(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Wr()}:{}};return await no(()=>ze.plans.put(i)),i}function N2(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function yE(e,n){return no(async()=>{const t=await ze.plans.get(e.id)??e,a=_2(),r={...t,id:a,createdAt:Wr(),updatedAt:Wr(),name:n.name,version:N2(t.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:t.versionFamilyId??t.id,savedAt:Wr(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await ze.plans.put(r),r})}async function $0(e,n){return no(async()=>{const t=await ze.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Wr()};return await ze.plans.put(a),a})}async function gE(e){await no(()=>ze.plans.delete(e))}const Cv="savedat-migration-v1",Nv="savedat-strict-v2",bE="2026-12-23T10:06:29Z";async function xE(){if(await xl(Cv)===void 0){const a=await la();for(const r of a)r.savedAt===void 0&&await ze.plans.update(r.id,{savedAt:r.updatedAt});await dc(Cv,"done")}if(await xl(Nv)===void 0){const a=Date.parse(bE),r=await la();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await ze.plans.update(i.id,{savedAt:void 0});await dc(Nv,"done")}const t=await la();for(const a of t)a.savedAt===void 0&&await ze.plans.delete(a.id)}function SE(){const e={};for(const n of qc){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function _2(){return crypto.randomUUID()}const wE="zh",j2="v39";function v(e,n){return e[n]}function O2(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))O2(n);return Object.freeze(e)}const g=O2({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"},devChartTitle:{zh:"團隊人數（示意）",en:"Team size (sample)"},sampleNote:{zh:"示意圖：之後會換成你的資料",en:"Sample chart — your data comes later"}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function ls(){return ze.users.toArray()}async function ss(e){return ze.users.get(e)}async function _v(e,n,t,a){return await ze.users.get(e)!==void 0?"exists":(await ze.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}}),"ok")}async function TE(){(await ze.users.toArray()).some(n=>n.role==="admin")||await ze.users.put({username:"Admin",password:"123456",role:"admin"})}async function EE(e,n){await ze.users.update(e,{lang:n})}async function A2(e,n){const t=await ss(e);return t!==void 0&&t.password===n}async function zE(e,n){await ze.users.update(e,{password:n})}async function CE(e,n){await ze.users.update(e,{company:n})}function NE({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=q.useState(""),[i,o]=q.useState(""),[d,m]=q.useState(!1),[p,b]=q.useState(!1);q.useEffect(()=>{let S=!1;return(async()=>(await TE(),S||await ls()))(),()=>{S=!0}},[]);const E=()=>{(async()=>await A2(a.trim(),i)?n(a.trim()):m(!0))()};return u.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[u.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:u.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),u.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:v(g.brand,e)}),u.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:v(g.home.designedBy,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.startup.name,e),u.jsx("input",{"data-su-user":!0,value:a,onChange:S=>{r(S.currentTarget.value),m(!1)},autoComplete:"username",style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.startup.password,e),u.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:S=>{o(S.currentTarget.value),m(!1)},autoComplete:"current-password",onKeyDown:S=>{S.key==="Enter"&&E()},style:{marginTop:2}})]}),d&&u.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:v(g.startup.wrong,e)}),u.jsx("button",{type:"button","data-su-enter":!0,onClick:E,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:v(g.startup.signIn,e)}),u.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>b(S=>!S),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:v(g.startup.forgot,e)}),p&&u.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:v(g.startup.forgotHint,e)})]})}),u.jsxs("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:[u.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:v(g.home.copyright,e)}),u.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280",marginLeft:12},children:j2})]})]})}const D2="bpc.lang";function _E(e=R2()){const n=(e==null?void 0:e.getItem(D2))??"";return n==="zh"||n==="en"?n:wE}function jv(e,n=R2()){try{n==null||n.setItem(D2,e)}catch{}}function R2(){return typeof localStorage>"u"?void 0:localStorage}const to=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援／服務決策",en:"Support & Service Decision"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],M2="bpc-backup",B2=1;function jE(e){let n="";for(let a=0;a<e.length;a+=32768)n+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(n)}function OE(e){const n=atob(e),t=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)t[a]=n.charCodeAt(a);return t}function AE(e){const n=t=>String(t).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}.json`}async function DE(){const[e,n,t,a,r]=await Promise.all([ze.users.toArray(),ze.plans.toArray(),ze.settings.toArray(),ze.scriptOverrides.toArray(),ze.videos.toArray()]),i={users:e,plans:n,settings:t,scriptOverrides:a,videos:[]};for(const d of r)if(d.blob!==void 0){const m=new Uint8Array(await d.blob.arrayBuffer());i.videos.push({unitId:d.unitId,blobBase64:jE(m),blobType:d.blob.type})}else i.videos.push({unitId:d.unitId,...d.url!==void 0?{url:d.url}:{}});const o={kind:M2,backupVersion:B2,exportedAt:new Date().toISOString(),data:i};return{filename:AE(new Date),json:JSON.stringify(o)}}async function RE(e){var r,i,o,d;const n=JSON.parse(e);if((n==null?void 0:n.kind)!==M2||typeof n.backupVersion!="number"||n.backupVersion>B2)throw new Error("unsupported-backup");const t=n.data,a=(t.videos??[]).map(m=>{if(m.blobBase64!==void 0){const p=OE(m.blobBase64),b=new Blob([p.buffer],{type:m.blobType??"application/octet-stream"});return{unitId:m.unitId,blob:b}}return{unitId:m.unitId,...m.url!==void 0?{url:m.url}:{}}});return await ze.transaction("rw",ze.users,ze.plans,ze.settings,ze.scriptOverrides,ze.videos,async()=>{await Promise.all([ze.users.clear(),ze.plans.clear(),ze.settings.clear(),ze.scriptOverrides.clear(),ze.videos.clear()]),await Promise.all([ze.users.bulkAdd(t.users),ze.plans.bulkAdd(t.plans),ze.settings.bulkAdd(t.settings),ze.scriptOverrides.bulkAdd(t.scriptOverrides),ze.videos.bulkAdd(a)])}),{users:((r=t.users)==null?void 0:r.length)??0,plans:((i=t.plans)==null?void 0:i.length)??0,settings:((o=t.settings)==null?void 0:o.length)??0,scriptOverrides:((d=t.scriptOverrides)==null?void 0:d.length)??0,videos:a.length}}const ME="@session",U2="bp-session-v1",Zl=g.handouts.titles,Ys=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:Zl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:Zl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:Zl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:Zl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:Zl[4]}];function ao({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),o=(n??"").trim();return o===""?null:u.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&u.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",u.jsx("span",{"data-identity-user":!0,children:o})]})}const BE=`---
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
`,UE=`---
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
`,HE=`---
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
`,LE=`---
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
`,kE=`---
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
`,YE=`---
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
`,qE=`---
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
`,PE=`---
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
`,KE=`---
id: s1.09-team-and-span
session: 1
order: 9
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
`,$E=`---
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
`,VE=`---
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
`,IE=`---
id: s1.12-pricing-model
session: 1
order: 12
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
`,GE=`---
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
`,QE=`---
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
`,ZE=`---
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
`,XE=`---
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
`,FE=`---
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
`,WE=`---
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
`,JE=`---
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
`,ez=`---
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
`,nz=`---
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
`,tz=`---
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
`,az=`---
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
`,rz=`---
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
`,iz=`---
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
`,lz=`---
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
`,sz=`---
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
`,oz=`---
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
`;function uz(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function Ou(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Oh=/^([^:]+):\s*(.*)$/;function H2(e,n,t){return e[n].text.startsWith("- ")?dz(e,n,t):cz(e,n,t)}function cz(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=Oh.exec(e[r].text);if(!i)break;const o=i[1].trim();if(i[2]!==""){a[o]=Ou(i[2]),r+=1;continue}const d=e[r+1];if(d&&d.indent>t){const[m,p]=H2(e,r+1,d.indent);a[o]=m,r=p}else a[o]="",r+=1}return[a,r]}function dz(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),o=Oh.exec(i);if(!o){a.push(Ou(i)),r+=1;continue}const d={[o[1].trim()]:Ou(o[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const p=Oh.exec(e[r].text);if(!p)break;d[p[1].trim()]=Ou(p[2]),r+=1}a.push(d)}return[a,r]}function fz(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=H2(uz(n[1]),0,0),a=d=>typeof d=="string"?d:"",r=d=>{const m=d??{};return{zh:a(m.zh),en:a(m.en)}},i=d=>{const m=a(d),p=Number(m);return m!==""&&Number.isFinite(p)?p:0},o=d=>Array.isArray(d)?d.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:o(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const hz=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":BE,"../../content/s1-product/s1.02-bundling.mdx":UE,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":HE,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":LE,"../../content/s1-product/s1.05-net-realization.mdx":kE,"../../content/s1-product/s1.06-renewal-math.mdx":YE,"../../content/s1-product/s1.07-renewal-leverage.mdx":qE,"../../content/s1-product/s1.08-rd-investment.mdx":PE,"../../content/s1-product/s1.09-team-and-span.mdx":KE,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":$E,"../../content/s1-product/s1.11-opportunity-analysis.mdx":VE,"../../content/s1-product/s1.12-pricing-model.mdx":IE,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":GE,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":QE,"../../content/s2-gtm/s2.03-sales-ramp.mdx":ZE,"../../content/s2-gtm/s2.04-channel-discount.mdx":XE,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":FE,"../../content/s2-gtm/s2.06-marketing-floor.mdx":WE,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":JE,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":ez,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":nz,"../../content/s3-mgmt/s3.02-span-of-control.mdx":tz,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":az,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":rz,"../../content/s3-mgmt/s3.05-depreciation.mdx":iz,"../../content/s3-mgmt/s3.06-discount-rate.mdx":lz,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":sz,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":oz}),pi=Object.values(hz).map(fz).sort((e,n)=>e.session-n.session||e.order-n.order);function Au(e){return pi.filter(n=>n.session===e)}const mz=new Map(pi.map(e=>[e.id,e.session]));function pz(e,n){const t=e[n];return t==="read"||t==="done"}const hc={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},vz={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function mc(e,n){const t=vz[e];return t?v(t,n):e}const yz=(()=>{const e=new Map;for(const n of pi)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function gz(e){return yz.get(e)??[]}function L2(e){const n=mz.get(e);if(n!==1&&n!==2&&n!==3)return;const a=Au(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function bz(e,n){var d;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((d=e.plannedLessons)==null?void 0:d.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(m=>pz(n.progress,m));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function Ov(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function Av(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function V0(e,n){const t=e.map(m=>{const p=m.items.map(E=>({item:E,progress:bz(E,n),target:E.lessons.length>0?L2(E.lessons[0]):void 0})),b=p.filter(Av);return{section:m,rows:p,done:b.filter(E=>E.progress.status==="done").length,total:b.length}}),a=t.flatMap(m=>m.rows).filter(Av),r=a.filter(m=>m.progress.status==="done").length,i=a.length,o=i===0?0:Math.round(r/i*100),d=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:o,next:d}}function Dv(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}const k2={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},xz=["kpi","projection","investment","customers","funding"],Ci={...k2,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},Xl={...k2,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},tu={display:"flex",flexDirection:"column",gap:6,marginTop:6},Sz={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function wz({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:o,plansList:d,planOpened:m=!1,onSwitchPlan:p,onDeletePlan:b,onNewPlan:E,onLogout:S,mediaHasVideo:w,mediaHasHandout:T,onPlayVideo:O,onOpenHandout:H,onOpenAdmin:_,isAdmin:N=!1,logoUrl:A,onOpenReport:D,companyName:V,userName:F,disclaimer:J}){const te=V0(to,{progress:e,values:n}),he=v(g.brand,a),[ce,Ie]=q.useState({}),[Re,fn]=q.useState(!1),[Ye,hn]=q.useState(""),[ne,ve]=q.useState(""),[X,de]=q.useState(""),[$,ae]=q.useState("0.0"),[xe,$e]=q.useState(null),[en,Xe]=q.useState(null),re=q.useRef(null),rn=()=>{(async()=>{try{const{filename:ee,json:Be}=await DE(),mn=URL.createObjectURL(new Blob([Be],{type:"application/json"})),Tn=document.createElement("a");Tn.href=mn,Tn.download=ee,document.body.appendChild(Tn),Tn.click(),Tn.remove(),URL.revokeObjectURL(mn),Xe(`${v(g.menu.backup.done,a)}：${ee}`)}catch(ee){Xe(`${v(g.menu.backup.failed,a)}：${String(ee)}`)}})()},Xn=ee=>{(async()=>{try{const Be=await ee.text();if(!window.confirm(v(g.menu.backup.confirm,a)))return;const mn=await RE(Be);Xe(`${v(g.menu.backup.restored,a)}：${mn.users} ${v(g.menu.backup.accounts,a)} · ${mn.plans} ${v(g.menu.backup.plans,a)}`),window.sessionStorage.removeItem(U2),window.location.reload()}catch(Be){Xe(`${v(g.menu.backup.failed,a)}：${String(Be)}`)}})()},[vt,Fn]=q.useState(""),[yt,me]=q.useState(!1),pe=ee=>ce[ee]===!0,Me=ee=>{Ie(Be=>({...Be,[ee]:!(Be[ee]??!1)}))};return u.jsxs("div",{className:"shell menu-shell",children:[u.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[u.jsx(ao,{companyName:V,userName:F,size:16,weight:600,color:"#111827"}),A!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:A,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),u.jsx("span",{className:"header-spacer"}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[v(g.language,a),u.jsxs("select",{id:"menu-lang",value:a,onChange:ee=>r==null?void 0:r(ee.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-logout":!0,onClick:S,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(g.home.logout,a)})]}),u.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":he,children:[te.sections.map(ee=>{const Be=`course:${ee.section.id}`,mn=pe(Be);return u.jsxs("div",{"data-nav-id":Be,"data-nav-expanded":mn?"true":"false",children:[u.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Me(Be),style:Ci,children:[u.jsx("span",{style:{fontWeight:700},children:v(ee.section.title,a)}),u.jsx("span",{"data-section-status":!0,style:{...Sz,background:hc[Ov(ee.rows)]??"#cbd5e1",color:"#ffffff"},children:mc(Ov(ee.rows),a)}),u.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ee.done," / ",ee.total,"）"]})]}),mn&&u.jsx("div",{"data-nav-children":!0,style:tu,children:ee.rows.map(Tn=>u.jsx(Tz,{row:Tn,lang:a,onOpenItem:t},Tn.item.id))})]},Be)}),u.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Ci,children:v(g.tools.simulation,a)}),u.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":pe("reporting")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Me("reporting"),style:Ci,children:u.jsx("span",{style:{fontWeight:700},children:v(g.tools.reporting,a)})}),pe("reporting")&&u.jsx("div",{"data-nav-children":!0,style:tu,children:xz.map(ee=>u.jsx("button",{type:"button","data-nav-id":`report:${ee}`,onClick:()=>D==null?void 0:D(ee),style:Xl,children:v(g.reports[ee],a)},ee))})]}),u.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":pe("videos")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Me("videos"),style:Ci,children:u.jsx("span",{style:{fontWeight:700},children:v(g.downloads.videoHeading,a)})}),pe("videos")&&u.jsxs("div",{"data-nav-children":!0,style:tu,children:[u.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":w!=null&&w.intro?void 0:"true",disabled:!(w!=null&&w.intro),onClick:()=>O==null?void 0:O("course-intro"),style:{...Xl,opacity:w!=null&&w.intro?1:.55},children:v(g.teaching.videoTemplate,a)}),Ys.map((ee,Be)=>{var Tn;const mn=((Tn=w==null?void 0:w.modules)==null?void 0:Tn[ee.id])??!1;return u.jsx("button",{type:"button","data-nav-id":`video:module:${ee.id}`,"data-video-module-slot":ee.id,"data-nav-dim":mn?void 0:"true",disabled:!mn,onClick:()=>O==null?void 0:O(`module:${ee.id}`),style:{...Xl,opacity:mn?1:.55},children:v(g.downloads.videoSlot,a).replace("{n}",String(Be+1))},ee.id)})]})]}),u.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":pe("scripts")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Me("scripts"),style:Ci,children:u.jsx("span",{style:{fontWeight:700},children:v(g.downloads.scriptHeading,a)})}),pe("scripts")&&u.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:tu,children:Ys.map((ee,Be)=>T!=null&&T[ee.id]?u.jsxs("button",{type:"button","data-handout-override":ee.id,onClick:()=>H==null?void 0:H(ee.id),style:{...Xl},children:[Be+1,". ",v(ee.title,a)]},ee.id):u.jsxs("a",{"data-handout-id":ee.id,href:`./handouts/${ee.file}`,download:!0,style:{...Xl,textDecoration:"none"},children:[Be+1,". ",v(ee.title,a)]},ee.id))})]}),N&&u.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>_==null?void 0:_(),style:Ci,children:v(g.admin.entry,a)})]}),u.jsxs("main",{className:"shell-main menu-main",children:[u.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:u.jsx("h1",{style:{margin:0},children:he})}),u.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:v(g.home.designedBy,a)}),o!==void 0&&u.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[u.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:o.name!==""?o.name:v(g.reporting.notFilled,a)}),u.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[v(g.version.label,a)," ",o.version??"—"]}),o.updatedAt!==void 0&&u.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[v(g.version.loaded,a)," ",Dv(o.updatedAt)]}),u.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[v(g.home.totalProgress,a)," ",te.overallPct,"%"]})]}),d!==void 0&&u.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":v(g.version.plansHeading,a),children:[u.jsx("h2",{style:{fontSize:16},children:v(g.version.plansHeading,a)}),u.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[u.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[u.jsx("span",{children:v(g.version.nameCol,a)}),u.jsx("span",{children:v(g.version.usage,a)}),u.jsx("span",{children:v(g.version.completedBy,a)}),u.jsx("span",{children:v(g.version.label,a)}),u.jsx("span",{children:v(g.version.lastUsed,a)}),u.jsx("span",{})]}),d.map(ee=>u.jsxs("div",{"data-plan-row":!0,"data-plan-current":ee.id===(o==null?void 0:o.id)?"true":void 0,"data-plan-highlight":m&&ee.id===(o==null?void 0:o.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:m&&ee.id===(o==null?void 0:o.id)?"#ecfdf5":"#ffffff",boxShadow:m&&ee.id===(o==null?void 0:o.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[u.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:m&&ee.id===(o==null?void 0:o.id)?700:void 0},children:[ee.name!==""?ee.name:v(g.reporting.notFilled,a),ee.id===(o==null?void 0:o.id)&&u.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:v(g.version.current,a)})]}),u.jsx("span",{"data-plan-usage":!0,children:ee.versionNote!==void 0&&ee.versionNote!==""?ee.versionNote:v(g.reporting.notFilled,a)}),u.jsx("span",{"data-plan-completedby":!0,children:ee.preparedByName!==void 0&&ee.preparedByName!==""?ee.preparedByName:v(g.reporting.notFilled,a)}),u.jsx("span",{"data-plan-cell-version":!0,children:ee.version??"—"}),u.jsx("span",{"data-plan-lastused":!0,children:ee.updatedAt!==void 0?Dv(ee.updatedAt):"—"}),u.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[u.jsx("button",{type:"button","data-plan-open":ee.id,"aria-label":v(g.version.open,a),title:v(g.version.open,a),onClick:()=>p==null?void 0:p(ee.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:u.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),u.jsx("button",{type:"button","data-plan-delete":ee.id,"aria-label":v(g.version.delete,a),title:v(g.version.delete,a),onClick:()=>{$e(ee),Fn(""),me(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:u.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("path",{d:"M3 6h18"}),u.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),u.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),u.jsx("path",{d:"M10 11v6"}),u.jsx("path",{d:"M14 11v6"})]})})]})]},ee.id))]}),xe!==null&&u.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":v(g.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[v(g.version.deleteHeading,a),xe.name!==""?xe.name:v(g.reporting.notFilled,a)]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.startup.password,a),u.jsx("input",{type:"password","data-delete-password":!0,value:vt,onChange:ee=>Fn(ee.currentTarget.value),style:{marginTop:2}})]}),yt&&u.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:v(g.version.deleteWrong,a)}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-delete-confirm":!0,disabled:vt==="",onClick:()=>{(async()=>await(b==null?void 0:b(xe.id,vt))?($e(null),Fn(""),me(!1)):me(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:v(g.version.delete,a)}),u.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{$e(null),Fn(""),me(!1)},style:{fontSize:12,padding:"4px 10px"},children:v(g.version.cancel,a)})]})]}),u.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{fn(!0),hn(""),ve(""),de(""),ae("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:v(g.version.newPlan,a)}),Re&&u.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":v(g.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.planName,a),u.jsx("input",{"data-newplan-name":!0,value:Ye,onChange:ee=>hn(ee.currentTarget.value),placeholder:v(g.version.planName,a),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.usage,a),u.jsx("input",{"data-newplan-usage":!0,value:ne,onChange:ee=>ve(ee.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.completedBy,a),u.jsx("input",{"data-newplan-completedby":!0,value:X,onChange:ee=>de(ee.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.label,a),u.jsx("input",{"data-newplan-version":!0,value:$,onChange:ee=>ae(ee.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:Ye.trim()==="",onClick:()=>{E==null||E({name:Ye.trim(),usage:ne.trim(),completedBy:X.trim(),version:$.trim()!==""?$.trim():"0.0"}),fn(!1),hn(""),ve(""),de(""),ae("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(g.version.create,a)}),u.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{fn(!1),hn(""),ve(""),de(""),ae("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(g.version.cancel,a)})]})]})]}),u.jsxs("p",{style:{marginTop:16},children:[v(g.home.totalProgress,a)," ",u.jsxs("strong",{children:[te.overallPct,"%"]}),v(g.home.doneOf,a).replace("{done}",String(te.overallDone)).replace("{total}",String(te.overallTotal))]}),u.jsx("div",{role:"progressbar","aria-label":v(g.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":te.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:u.jsx("div",{style:{width:`${te.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),u.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[u.jsx("h2",{style:{fontSize:16},children:v(g.disclaimer.heading,a)}),u.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:J??_h})]})]}),u.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[u.jsx("span",{children:v(g.home.footer,a)}),u.jsx("button",{type:"button","data-backup-export":!0,onClick:rn,style:{fontSize:12,padding:"2px 8px"},children:v(g.menu.backup.export,a)}),u.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var ee;return(ee=re.current)==null?void 0:ee.click()},style:{fontSize:12,padding:"2px 8px"},children:v(g.menu.backup.import,a)}),u.jsx("input",{ref:re,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:ee=>{var mn;const Be=(mn=ee.currentTarget.files)==null?void 0:mn[0];ee.currentTarget.value="",Be!==void 0&&Xn(Be)}}),en!==null&&u.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:en}),u.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:v(g.home.copyright,a)}),u.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280"},children:j2})]})]})}function Tz({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,o=r.planned||a.reserved===!0||i===void 0,d=r.planned?v(g.menu.planned,n):a.reserved===!0?v(g.menu.reserved,n):r.total>0?v(g.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return u.jsxs("button",{type:"button","data-item-row":!0,disabled:o,"aria-label":`${v(a.title,n)}：${mc(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:o?.55:1},children:[u.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:hc[r.status]??"#cbd5e1",flex:"none"}}),u.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:v(a.title,n)}),d!==""&&u.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:d})]})}const Y2={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},Ez={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},Ah={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},of=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],zz={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function Cz(){return pi.map(e=>({unitId:e.id,title:e.title}))}const Rv=Cz(),Mv=["s1.11-opportunity-analysis","s1.12-pricing-model"],Bv=Ys.map(e=>e.id);function Nz({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[o,d]=q.useState(!1),[m,p]=q.useState(!1),[b,E]=q.useState({}),[S,w]=q.useState(null),[T,O]=q.useState({}),[H,_]=q.useState([]),[N,A]=q.useState(""),[D,V]=q.useState(""),[F,J]=q.useState(""),[te,he]=q.useState("user"),[ce,Ie]=q.useState(null),[Re,fn]=q.useState(null),[Ye,hn]=q.useState(()=>Object.fromEntries(of.map(P=>[P,Ah[P]!==void 0?"default":"none"]))),[ne,ve]=q.useState({}),[X,de]=q.useState({}),[$,ae]=q.useState({});q.useEffect(()=>{let P=!1;return(async()=>{p(await at(zu)!==void 0),d(!0);const oe={};for(const _n of Rv){const ba=await C2(_n.unitId);ba!==void 0&&(oe[_n.unitId]=ba)}P||E(oe);const Ue={};for(const _n of Bv)Ue[_n]=await at(Ts(_n))!==void 0;P||O(Ue);const Vt={},It={},Ol={};for(const _n of of){const ba=await at(Cu(_n));Vt[_n]=(ba==null?void 0:ba.url)===""?"cleared":ba!==void 0?"uploaded":Ah[_n]!==void 0?"default":"none",It[_n]=await at(Nu(_n))!==void 0;const lo=await xl(_u(_n));if(lo!==void 0)try{const na=JSON.parse(lo);Ol[_n]={zh:na.zh??"",en:na.en??""}}catch{}}P||(hn(Vt),ve(It),de(Ol));const yi={};for(const _n of Mv)yi[_n]=await at(is(_n))!==void 0;P||ae(yi);const io=await xl("disclaimer");P||w(io??_h),P||_(await ls())})(),()=>{P=!0}},[]);const xe=()=>{t==null||t()},$e=(P,oe)=>{oe!==""&&(async()=>(await Gi(P,oe),xe()))()},en=(P,oe)=>{(async()=>(await Ql(P,oe),xe()))()},Xe=(P,oe)=>{(async()=>(oe===""?await Ev(P):await pE(P,oe),E(Ue=>({...Ue,[P]:oe})),xe()))()},re=P=>{(async()=>(await Ev(P),E(oe=>{const Ue={...oe};return delete Ue[P],Ue}),xe()))()},rn=()=>{S===null||S===""||(async()=>(await dc("disclaimer",S),xe()))()},Xn=()=>{(async()=>(await zv("disclaimer"),w(_h),xe()))()},vt=(P,oe)=>{(async()=>(await Ql(Ts(P),oe),O(Ue=>({...Ue,[P]:!0})),xe()))()},Fn=P=>{(async()=>(await nu(Ts(P)),O(oe=>({...oe,[P]:!1})),xe()))()},yt=(P,oe)=>{(async()=>(await Ql(Cu(P),oe),hn(Ue=>({...Ue,[P]:"uploaded"})),xe()))()},me=P=>{(async()=>(await Gi(Cu(P),""),hn(oe=>({...oe,[P]:"cleared"})),xe()))()},pe=(P,oe)=>{(async()=>(await Gi(Nu(P),oe),ve(Ue=>({...Ue,[P]:!0})),xe()))()},Me=P=>{(async()=>(await nu(Nu(P)),ve(oe=>({...oe,[P]:!1})),xe()))()},ee=(P,oe)=>{oe!==""&&(async()=>(await Gi(is(P),oe),ae(Ue=>({...Ue,[P]:!0})),xe()))()},Be=P=>{(async()=>(await nu(is(P)),ae(oe=>({...oe,[P]:!1})),xe()))()},mn=(P,oe)=>{(async()=>(await Ql(is(P),oe),ae(Ue=>({...Ue,[P]:!0})),xe()))()},Tn=P=>{const oe=X[P]??{zh:"",en:""};(async()=>(await dc(_u(P),JSON.stringify({zh:oe.zh,en:oe.en})),xe()))()},ye=P=>{(async()=>(await zv(_u(P)),de(oe=>({...oe,[P]:{zh:"",en:""}})),xe()))()},vi=(P,oe)=>{(async()=>(await zE(P,oe),xe()))()},Se=()=>{N===""||D===""||(Ie(null),(async()=>{if(await _v(N,D,F===""?void 0:F,te==="admin"?"admin":void 0)==="exists"){Ie(v(g.admin.userExists,e));return}_(await ls()),A(""),V(""),J(""),he("user")})())},[Ae,je]=q.useState(""),[ln,Dt]=q.useState(""),Wn=()=>{Ae===""||ln===""||(fn(null),(async()=>{if(await _v(Ae.trim(),ln,void 0,"admin")==="exists"){fn(v(g.admin.userExists,e));return}_(await ls()),je(""),Dt("")})())},En=P=>{(async()=>(await Ql(zu,P),p(!0),xe()))()},gn=()=>{(async()=>(await nu(zu),p(!1),xe()))()},gt=(P,oe)=>{(async()=>(await CE(P,oe),_(await ls())))()};return u.jsx("div",{className:"shell",children:u.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[u.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:v(g.admin.title,e)}),u.jsx(ao,{companyName:i,userName:r})]}),u.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.backToMenu,e)}),u.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.logout,e)})]}),o&&u.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[u.jsxs("section",{"data-admin-logo-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.logoHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.logoHint,e)}),u.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[u.jsxs("label",{style:{fontSize:12},children:[v(g.admin.logoUpload,e),u.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:P=>{var Ue;const oe=(Ue=P.currentTarget.files)==null?void 0:Ue[0];oe!==void 0&&En(oe),P.currentTarget.value=""},style:{marginLeft:6}})]}),m&&u.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:gn,style:{fontSize:12,padding:"4px 10px"},children:v(g.admin.logoClear,e)})]})]}),u.jsxs("section",{"data-admin-disclaimer-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.disclaimerHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.disclaimerHint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[u.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:S??"",onChange:P=>w(P.currentTarget.value),style:{fontSize:12}}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:S===null||S==="",onClick:rn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(g.admin.saveDisclaimer,e)}),u.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:Xn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(g.admin.resetDisclaimer,e)})]})]})]}),u.jsxs("section",{"data-admin-intro-row":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.courseIntro,e)}),u.jsx(Oz,{lang:e,onSaved:xe})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.moduleVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Bv.map((P,oe)=>u.jsx(Az,{handoutId:P,index:oe+1,lang:e,hasPdf:T[P]??!1,onPdf:Ue=>vt(P,Ue),onClearPdf:()=>Fn(P),onSaved:xe},P))})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.lessonVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Rv.map(P=>u.jsx(Rz,{lesson:P,lang:e,override:b[P.unitId]??"",onUrl:oe=>$e(P.unitId,oe),onUpload:oe=>en(P.unitId,oe),onSaveOverride:oe=>Xe(P.unitId,oe),onClearOverride:()=>re(P.unitId)},P.unitId))})]}),u.jsxs("section",{"data-admin-topics":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.topics.topicsHeading,e)}),u.jsx("p",{className:"hint",children:v(g.admin.topics.topicsHint,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:of.map(P=>u.jsx(_z,{topicId:P,lang:e,docState:Ye[P]??"none",hasVideo:ne[P]??!1,guide:X[P]??{zh:"",en:""},onGuide:oe=>de(Ue=>{var Vt,It;return{...Ue,[P]:{zh:((Vt=Ue[P])==null?void 0:Vt.zh)??"",en:((It=Ue[P])==null?void 0:It.en)??"",...oe}}}),onDoc:oe=>yt(P,oe),onClearDoc:()=>me(P),onVideo:oe=>pe(P,oe),onClearVideo:()=>Me(P),onSaveGuide:()=>Tn(P),onResetGuide:()=>ye(P)},P))})]}),u.jsxs("section",{"data-admin-lessons":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.lessonsHeading,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Mv.map(P=>u.jsx(jz,{unitId:P,lang:e,hasVideo:$[P]??!1,onUrl:oe=>ee(P,oe),onClear:()=>Be(P),onUpload:oe=>mn(P,oe)},P))})]}),u.jsxs("section",{"data-admin-users":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.usersHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.usersHint,e)}),u.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.userResetHint,e)}),u.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[u.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[v(g.admin.userNewName,e),u.jsx("input",{"data-admin-user-new-name":!0,value:N,placeholder:v(g.admin.userNewName,e),onChange:P=>A(P.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[v(g.admin.userNewPassword,e),u.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:D,placeholder:v(g.admin.userNewPassword,e),onChange:P=>V(P.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[v(g.admin.userNewCompany,e),u.jsx("input",{"data-admin-user-new-company":!0,value:F,placeholder:v(g.admin.userNewCompany,e),onChange:P=>J(P.currentTarget.value)})]}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[u.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:te==="admin",onChange:P=>he(P.currentTarget.checked?"admin":"user")}),v(g.admin.roleAdmin,e)]}),u.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:N===""||D==="",onClick:Se,style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.userNewCreate,e)})]}),ce!==null&&u.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),u.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[u.jsx("span",{style:{fontWeight:700},children:v(g.admin.backupHeading,e)}),u.jsx("input",{"data-admin-backup-name":!0,value:Ae,placeholder:v(g.admin.backupId,e),onChange:P=>je(P.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),u.jsx("input",{"data-admin-backup-password":!0,type:"password",value:ln,placeholder:v(g.admin.backupPassword,e),onChange:P=>Dt(P.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:Ae===""||ln==="",onClick:Wn,style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.backupCreate,e)})]}),Re!==null&&u.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:Re}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:H.map(P=>u.jsx(Dz,{username:P.username,company:P.company??"",role:P.role,lang:e,onReset:vi,onCompany:gt},P.username))})]})]})]})})}function _z({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:o,onClearDoc:d,onVideo:m,onClearVideo:p,onSaveGuide:b,onResetGuide:E}){const[S,w]=q.useState(""),T=g.admin.topics;return u.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:v(Y2[e],n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:v(T.docLabel,n)}),t==="default"&&u.jsx("span",{children:v(T.docDefault,n)}),t==="uploaded"&&u.jsx("span",{children:v(T.docUploaded,n)}),t==="cleared"&&u.jsx("span",{children:v(T.docCleared,n)}),u.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:O=>{var _;const H=(_=O.target.files)==null?void 0:_[0];H!==void 0&&o(H),O.target.value=""}}),t!=="none"&&u.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:d,children:v(T.docClear,n)})]}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:v(T.videoLabel,n)}),u.jsx("input",{type:"text","data-topic-video-url":e,value:S,placeholder:v(g.admin.videoUrl,n),onChange:O=>w(O.currentTarget.value)}),u.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{S!==""&&(m(S),w(""))},children:v(g.admin.saveUrl,n)}),a&&u.jsx("button",{type:"button","data-topic-video-clear":e,onClick:p,children:v(g.admin.clear,n)})]}),u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(T.guideLabel,n),u.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:O=>i({zh:O.currentTarget.value})})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(T.guideLabelEn,n),u.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:O=>i({en:O.currentTarget.value})})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-topic-guide-save":e,onClick:b,children:v(T.guideSave,n)}),u.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:E,children:v(T.guideReset,n)})]})]})]})}function jz({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var p;const[o,d]=q.useState(""),m=(p=pi.find(b=>b.id===e))==null?void 0:p.title;return u.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:m!==void 0?v(m,n):e}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:o,placeholder:v(g.admin.videoUrl,n),onChange:b=>d(b.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{o!==""&&(a(o),d(""))},children:v(g.admin.saveUrl,n)}),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:b=>{var S;const E=(S=b.target.files)==null?void 0:S[0];E!==void 0&&i(E),b.target.value=""}}),t&&u.jsxs(u.Fragment,{children:[u.jsx("span",{children:v(g.admin.topics.docUploaded,n)}),u.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:v(g.admin.clear,n)})]})]})]})}function Oz({lang:e,onSaved:n}){const[t,a]=q.useState("");return u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[v(g.admin.videoUrl,e),u.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await Gi(E2,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:v(g.admin.saveUrl,e)})]})}function Az({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:o}){const[d,m]=q.useState("");return u.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsxs("span",{style:{flex:"none"},children:[n,". ",v(g.downloads.videoSlot,t).replace("{n}",String(n))]}),u.jsx("input",{"data-admin-module-url":e,value:d,placeholder:v(g.admin.videoUrl,t),onChange:p=>m(p.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),u.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{d!==""&&(async()=>(await Gi(z2(e),d),m(""),o()))()},style:{fontSize:12,padding:"4px 10px"},children:v(g.admin.saveUrl,t)}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[v(g.admin.uploadPdf,t),u.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:p=>{var E;const b=(E=p.currentTarget.files)==null?void 0:E[0];b!==void 0&&r(b)}})]}),a&&u.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.clear,t)})]})}function Dz({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[o,d]=q.useState(""),[m,p]=q.useState(n);return u.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&u.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:v(g.admin.roleAdmin,a)}),u.jsx("input",{"data-admin-user-company":e,value:m,placeholder:v(g.admin.userNewCompany,a),onChange:b=>p(b.currentTarget.value),onBlur:()=>i(e,m),style:{flex:"1 1 160px",minWidth:160}}),u.jsx("input",{type:"password","data-admin-user-password":e,value:o,placeholder:v(g.admin.newPassword,a),onChange:b=>d(b.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-user-reset":e,disabled:o==="",onClick:()=>{r(e,o),d("")},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.resetPassword,a)})]})}function Rz({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:o}){const[d,m]=q.useState(""),[p,b]=q.useState(null),E=p??t,S=p!==null&&p!==t;return u.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[u.jsx("strong",{style:{fontSize:12},children:v(e.title,n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[u.jsx("span",{style:{flex:"none"},children:v(g.admin.videoUrl,n)}),u.jsx("input",{"data-admin-lesson-url":e.unitId,value:d,onChange:w=>m(w.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{d!==""&&(a(d),m(""))},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.saveUrl,n)}),u.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[v(g.admin.upload,n),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:w=>{var O;const T=(O=w.currentTarget.files)==null?void 0:O[0];T!==void 0&&r(T)}})]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[v(g.admin.scriptOverride,n),u.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:v(g.admin.overrideHint,n)}),u.jsx("textarea",{"data-admin-override":e.unitId,value:E,rows:3,onChange:w=>b(w.currentTarget.value),style:{fontSize:12}})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!S,onClick:()=>{i(E),b(null)},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.saveOverride,n)}),t!==""&&u.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{o(),b(null)},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.clear,n)})]})]})}const Mz="modulepreload",Bz=function(e,n){return new URL(e,n).href},Uv={},Uz=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const o=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),m=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));r=Promise.allSettled(t.map(p=>{if(p=Bz(p,a),p in Uv)return;Uv[p]=!0;const b=p.endsWith(".css"),E=b?'[rel="stylesheet"]':"";if(!!a)for(let T=o.length-1;T>=0;T--){const O=o[T];if(O.href===p&&(!b||O.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${E}`))return;const w=document.createElement("link");if(w.rel=b?"stylesheet":Mz,b||(w.as="script"),w.crossOrigin="",w.href=p,m&&w.setAttribute("nonce",m),document.head.appendChild(w),b)return new Promise((T,O)=>{w.addEventListener("load",T),w.addEventListener("error",()=>O(new Error(`Unable to preload CSS for ${p}`)))})}))}function i(o){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=o,window.dispatchEvent(d),!d.defaultPrevented)throw o}return r.then(o=>{for(const d of o||[])d.status==="rejected"&&i(d.reason);return n().catch(i)})},Hz=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),Lz=async e=>(await Uz(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function kz(e=Hz,n=Lz){let t=null,a=!1,r=!1,i=0,o=0;const d=new Map,m=w=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${w}); falling back to main-thread computation. The UI may stall on large projections.`))},p=w=>{a=!0,m(w)},b=()=>{if(a)return null;if(t!==null)return t;try{const w=e();return w.onmessage=T=>{const O=T.data;if(typeof(O==null?void 0:O.id)!="number")return;const H=d.get(O.id);H&&(d.delete(O.id),O.ok&&O.result!==void 0?H.resolve(O.result):H.reject(new Error(O.error??"engine.worker: unknown failure")))},w.onerror=T=>{p(typeof T=="object"&&T!==null&&"message"in T?String(T.message):"onerror");const O=[...d.values()];d.clear(),t=null;for(const H of O)H.reject(new Error("engine.worker: worker terminated during computation"))},t=w,w}catch(w){return p(w instanceof Error?w.message:String(w)),null}};return{computeProjection:w=>{const T=++i,H=(async()=>{const _=b();return _!==null?new Promise((N,A)=>{d.set(T,{resolve:N,reject:A}),_.postMessage({id:T,inputs:w})}):n(w)})();return Object.defineProperty(H,"requestId",{value:T,enumerable:!1}),H},terminateWorker(){const w=t;t=null;const T=[...d.values()];d.clear();for(const O of T)O.reject(new Error("engine.worker: client terminated"));try{w==null||w.terminate()}catch{}},get usingFallback(){return a},tryApply:w=>w<=o?!1:(o=w,!0)}}let uf=null;function Yz(){return uf===null&&(uf=kz()),uf}const qz=250;function Pz(e){const n=e.delayMs??qz;let t=null,a=0,r=0,i=!1;const o=()=>{t!==null&&(clearTimeout(t),t=null);const d=++a;r=d,Promise.resolve().then(()=>e.run(d)).then(m=>{!i&&r===d&&e.publish(m,d)},m=>{!i&&r===d&&e.fail(m,d)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(o,n)},flush(){t!==null&&o()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const Kz={result:null,loading:!1,error:null};function $z(e,n=Yz()){let t=Kz;const a=new Set;let r=null;const i=m=>{t=m;for(const p of a)p()},o=n,d=Pz({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const p=o.computeProjection(m);try{const b=await p;return o.tryApply(p.requestId)?b:null}catch(b){throw i({...t,loading:!1,error:Vz(b)}),b}},publish:m=>{i(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&i({...t,loading:!0}),d.schedule()},flush(){d.flush()},dispose(){d.cancel(),a.clear()}}}function Vz(e){return e instanceof Error?e.message:String(e)}function I0(e){const n=q.useMemo(()=>$z(),[]);q.useEffect(()=>()=>n.dispose(),[n]);const t=q.useMemo(()=>JSON.stringify(e),[e]);q.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=q.useCallback(i=>n.subscribe(i),[n]),r=q.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function ui({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:o}){const d=[a?r:void 0,o!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return u.jsxs(u.Fragment,{children:[u.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":d===""?void 0:d,children:e}),o!==void 0&&u.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:o})]})}const Iz={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},Gz={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},Qz={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},Zz={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function Xz({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var o;const i=d=>u.jsx("span",{"data-status-dot":!0,"aria-label":mc(d,a),style:{background:hc[d]??hc.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return u.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[u.jsx("div",{style:{display:"flex"},children:u.jsx("span",{style:Zz,children:v(((o=to.find(d=>d.id===e))==null?void 0:o.title)??{zh:"",en:""},a)})}),u.jsx("div",{"data-product-nav-row":!0,style:Iz,children:n.map(d=>{const m=d.item.lessons.length>0&&d.item.reserved!==!0?d.target:void 0,p=d.progress.planned||d.item.reserved===!0||m===void 0,b=t!==void 0&&m!==void 0&&m.session===t.session&&m.unitIndex===t.unitIndex;return u.jsxs("button",{type:"button",disabled:p,"aria-current":b?"true":void 0,"aria-label":`${v(d.item.title,a)}：${mc(d.progress.status,a)}`,onClick:()=>{m!==void 0&&r(m)},style:{...Gz,...b?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:p?.55:1},children:[i(d.progress.status),u.jsxs("span",{style:Qz,children:[v(d.item.title,a),d.item.reserved===!0?u.jsxs("span",{className:"menu-planned",children:[" ",v(g.menu.reserved,a)]}):null]})]},d.item.id)})})]})}function Fz(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function Wz({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:o,onSaveAs:d,saveError:m,lastSavedAt:p,filledCount:b}){const[E,S]=q.useState(!1),[w,T]=q.useState(!1),[O,H]=q.useState(""),[_,N]=q.useState("minor"),[A,D]=q.useState(""),[V,F]=q.useState(!1),[J,te]=q.useState(""),[he,ce]=q.useState(""),Ie=((i==null?void 0:i.preparedByName)??"")==="",Re=()=>{H(n),N("minor"),D(""),te((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),T(!0)},fn=()=>{if(Ie){te((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),F(!0);return}o==null||o(),S(!0)},Ye=a?"2px 8px":"4px 10px",hn=a?6:8;return u.jsxs(u.Fragment,{children:[u.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:hn,flexWrap:"wrap",marginTop:a?0:12},children:[u.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:v(g.reporting.notFilled,e)}),u.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[v(g.version.label,e)," ",t??"—"]}),r!==void 0&&u.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[v(g.home.totalProgress,e)," ",r,"%"]}),u.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:hn,flexWrap:"nowrap",flex:"none"},children:[u.jsx("button",{type:"button","data-save-button":!0,onClick:fn,style:{fontSize:12,padding:Ye},children:v(g.version.save,e)}),u.jsx("button",{type:"button","data-saveas-button":!0,onClick:Re,style:{fontSize:12,padding:Ye},children:v(g.version.saveAs,e)}),p!=null&&p!==""&&u.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[v(g.version.lastSaved,e)," ",Fz(p),b!=null?` · ${String(b)} ${v(g.version.filledUnit,e)}`:""]}),E&&!m&&u.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:v(g.version.saved,e)})]}),m!=null&&m!==""&&u.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[v(g.version.saveFailed,e),"：",m]})]}),w&&u.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":v(g.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.planName,e),u.jsx("input",{"data-saveas-name":!0,value:O,onChange:ne=>H(ne.currentTarget.value),placeholder:v(g.version.planName,e),style:{marginTop:2}})]}),u.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[u.jsx("legend",{children:v(g.version.revisionKind,e)}),u.jsxs("label",{style:{marginRight:12},children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:_==="minor",onChange:()=>N("minor")})," ",v(g.version.minor,e)]}),u.jsxs("label",{children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:_==="major",onChange:()=>N("major")})," ",v(g.version.major,e)]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.note,e),u.jsx("input",{"data-saveas-note":!0,value:A,onChange:ne=>D(ne.currentTarget.value),placeholder:v(g.version.notePlaceholder,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.reporting.preparedBy,e),u.jsx("input",{"data-saveas-person-name":!0,value:J,onChange:ne=>te(ne.currentTarget.value),placeholder:v(g.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.planInfo.personTitle,e),u.jsx("input",{"data-saveas-person-title":!0,value:he,onChange:ne=>ce(ne.currentTarget.value),placeholder:v(g.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("p",{style:{fontSize:12,margin:0},children:[v(g.version.nextVersion,e),":"," ",u.jsx("strong",{"data-saveas-preview":!0,children:N2(t,_)})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{d==null||d({name:O,kind:_,note:A,preparedByName:J,preparedByTitle:he}),T(!1)},style:{fontSize:12,padding:Ye},children:v(g.version.confirm,e)}),u.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>T(!1),style:{fontSize:12,padding:Ye},children:v(g.version.cancel,e)})]})]}),V&&u.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":v(g.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsx("strong",{style:{fontSize:13},children:v(g.saveinfo.heading,e)}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:v(g.saveinfo.hint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.reporting.preparedBy,e),u.jsx("input",{"data-saveinfo-person-name":!0,value:J,onChange:ne=>te(ne.currentTarget.value),placeholder:v(g.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.planInfo.personTitle,e),u.jsx("input",{"data-saveinfo-person-title":!0,value:he,onChange:ne=>ce(ne.currentTarget.value),placeholder:v(g.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{o==null||o({preparedByName:J,preparedByTitle:he}),F(!1),S(!0)},style:{fontSize:12,padding:Ye},children:v(g.version.confirm,e)}),u.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>F(!1),style:{fontSize:12,padding:Ye},children:v(g.version.cancel,e)})]})]})]})}const Jr=1,_a=3,ia="s1.11-opportunity-analysis",za="s1.12-pricing-model",Hv={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},Jz=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],q2=["renewalRate"],Sr=["mainProduct","service","thirdParty"],P2=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],eC=[...new Set(P2.flatMap(e=>[...e.elementFields]))],nC=[...new Set(P2.flatMap(e=>[...e.streamFields??[]]))];function tC(e){return e.startsWith("product.stream.")}function Ut(e){return e!==null&&typeof e=="object"?e:{}}function ut(e){return typeof e=="string"?e:void 0}function aC(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function pc(){return[{category:"mainProduct"}]}function rC(e){const n=Ut(e),t=aC(n.category)?n.category:"mainProduct",a=ut(n.name),r=ut(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function iC(e){const n=[];for(const t of Sr){const a=Ut(e[t]);if(a.used===!1)continue;const r=ut(a.name),i=ut(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:pc()}function cf(e){const n=Ut(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(_a,Math.max(Jr,n.streamCount)):Jr,a=Ut(n.streamWhy),r={1:"",2:"",3:""};for(const T of["1","2","3"]){const O=ut(a[T]);O!==void 0&&(r[T]=O)}const i=Ut(n.elements),o=["1","2","3"].some(T=>i[T]!==void 0),m=Sr.some(T=>i[T]!==void 0)&&!o?iC(i):void 0,p={};for(const T of["1","2","3"]){const O=i[T];if(Array.isArray(O)){const H=O.slice(0,_a).map(rC);p[T]=H.length>0?H:pc()}else m!==void 0?p[T]=m.map(H=>({...H})):p[T]=pc()}const b=Ut(n.pricingWhy);let E;for(const T of["1","2","3"]){const O=Ut(b[T]),H={};for(const _ of Sr){const N=Ut(O[_]),A=ut(N.positioning),D=ut(N.priceWhy)??A,V=ut(N.changeStrategy),F=ut(N.marginWhy),J=ut(N.channelWhy),te=ut(N.modelWhy);D===void 0&&V===void 0&&F===void 0&&J===void 0&&te===void 0||(H[_]={...D!==void 0?{priceWhy:D}:{},...V!==void 0?{changeStrategy:V}:{},...F!==void 0?{marginWhy:F}:{},...J!==void 0?{channelWhy:J}:{},...te!==void 0?{modelWhy:te}:{}})}Object.keys(H).length>0&&(E={...E??{},[T]:H})}const S=Ut(n.pricingWhyRs);let w;for(const T of["1","2","3"]){const O=Number(T),H=lC({elements:p},O),_=Ut(b[T]),N=F=>{for(const J of H){const te=ut(Ut(_[J])[F]);if(te!==void 0&&te.trim()!=="")return te}},A=Ut(S[T]),D=ut(A.priceWhy)??N("priceWhy"),V=ut(A.changeStrategy)??N("changeStrategy");(D!==void 0||V!==void 0)&&(w={...w??{},[T]:{...D!==void 0?{priceWhy:D}:{},...V!==void 0?{changeStrategy:V}:{}}})}return{streamCount:t,streamWhy:r,elements:p,...E!==void 0?{pricingWhy:E}:{},...w!==void 0?{pricingWhyRs:w}:{}}}function jl(e,n){return e.elements[String(n)]??pc()}function lC(e,n){const t=[];for(const a of jl(e,n))t.includes(a.category)||t.push(a.category);return t}function ro(e,n){return jl(e,n).map((t,a)=>Sr[Math.min(a,Sr.length-1)])}function sC(e,n){const t=Math.min(_a,Math.max(Jr,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(o=>o.category)),i=Sr.find(o=>!r.has(o))??"mainProduct";a.push({category:i})}return a}function oC(e,n,t){const a=jl(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=ro(n,e);if(r.length===0)return!1;for(const i of nC){const o=`product.stream.${String(e)}.${i}`;if(t[o]===void 0)return!1}for(const i of r)for(const o of eC){const d=`product.stream.${String(e)}.element.${i}.${o}`;if(t[d]===void 0)return!1}return!0}function K2(e){const[n,t]=q.useState(()=>cf(void 0)),[a,r]=q.useState(!0),[i,o]=q.useState(null);q.useEffect(()=>{let m=!0;return r(!0),fc().then(()=>ju(e)).then(p=>{m&&(t(cf(p==null?void 0:p.bundling)),r(!1),o(null))}).catch(p=>{m&&(r(!1),o(p instanceof Error?p.message:String(p)))}),()=>{m=!1}},[e]);const d=q.useCallback(m=>{const p=cf(m);t(p),$0(e,{bundling:p}).then(()=>o(null)).catch(b=>o(b instanceof Error?b.message:String(b)))},[e]);return{bundling:n,loading:a,error:i,update:d}}function vc({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return u.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Lv=e=>{let n;const t=new Set,a=(p,b)=>{const E=typeof p=="function"?p(n):p;if(!Object.is(E,n)){const S=n;n=b??(typeof E!="object"||E===null)?E:Object.assign({},n,E),t.forEach(w=>w(n,S))}},r=()=>n,d={setState:a,getState:r,getInitialState:()=>m,subscribe:p=>(t.add(p),()=>t.delete(p))},m=n=e(a,r,d);return d},uC=e=>e?Lv(e):Lv;function cC(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function Du(e){return cC(e.values,e.saved)}function dC(e){return uC()((t,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},o=()=>{i(),r=setTimeout(()=>{r=null;const d=a();!d.loading&&Du(d)&&d.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(d,m){const p={...a().values,[d]:m};t({values:p}),o()},reset(d){const{values:m,saved:p}=a();if(!(d in m))return;const b={...m};d in p?b[d]=p[d]:delete b[d],t({values:b})},async load(){try{await fc();const d=await ze.plans.get(e),m={...(d==null?void 0:d.values)??{}},p={...m,...a().values};t({values:p,saved:m,loading:!1,error:null,lastSavedAt:(d==null?void 0:d.updatedAt)??null})}catch(d){t({loading:!1,error:d instanceof Error?d.message:String(d)})}},async save(){const{planId:d,loading:m}=a();if(!m){i();try{let p=0;for(;Du(a())&&p<50;){const b=a().values;await vE(d,b),t({saved:{...b},error:null,lastSavedAt:new Date().toISOString()}),p+=1}}catch(p){throw t({error:p instanceof Error?p.message:String(p)}),p}}},flushPending(){i();const d=a();!d.loading&&Du(d)&&d.save().catch(()=>{})}}})}function fC(e){const n=q.useMemo(()=>dC(e),[e]);q.useEffect(()=>{n.getState().load()},[n]);const t=q.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,flushPending:n.getState().flushPending,dirty:Du(t),loading:t.loading,error:t.error,lastSavedAt:t.lastSavedAt}}function hC({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:o,maxLabel:d,disabled:m=!1}){return u.jsxs("div",{className:"slider-row",children:[u.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:p=>i(Number(p.currentTarget.value)),"aria-valuetext":String(r)}),u.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[o,u.jsx("span",{className:"slider-bounds-sep",children:" → "}),d]})]})}function mC(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return pC(a/100);default:return 1}}function pC(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function qs(e){e.currentTarget.select()}const vC=[1,3,6,12,24];function $2(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function yC(e,n){return $2(e)?`${n}-input-term1`:`${n}-input`}function Dh({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,noSlider:o=!1,dense:d=!1}){const m=q.useId(),p=yC(e,m),b=`${m}-hint`,E=`${m}-error`,S=a.filter(_=>_.level==="error"),w=a.filter(_=>_.level==="warning"),[T,O]=e.validRange??[void 0,void 0],H=T!==void 0&&O!==void 0&&typeof n=="number";return u.jsxs("div",{"data-driver-id":e.id,className:["field",d?"field-dense":"",S.length>0?"field-error":""].filter(Boolean).join(" "),children:[u.jsx("div",{className:"field-head",children:u.jsx("label",{className:"field-label",htmlFor:p,children:i??v(e.label,t)})}),u.jsx("p",{className:"field-question",children:v(e.question,t)}),u.jsx(gC,{driver:e,inputId:p,uid:m,value:n,lang:t,onChange:r,describedBy:[T!==void 0?b:"",S.length>0?E:""].filter(Boolean).join(" ")}),H&&!o&&u.jsx(hC,{id:`${m}-slider`,min:T,max:O,step:mC(e.unit,T,O),value:typeof n=="number"?n:T,onChange:r,minLabel:Qi(T,e,t),maxLabel:Qi(O,e,t)}),T!==void 0&&O!==void 0&&u.jsxs("p",{id:b,className:"hint",children:[v(g.form.range,t),": ",Qi(T,e,t)," –"," ",Qi(O,e,t)]}),u.jsxs("div",{id:E,className:"field-messages",role:"status","aria-live":"polite",children:[S.map(_=>u.jsx("p",{className:"msg-error",children:v(_.message,t)},_.ruleId)),w.map(_=>u.jsx("p",{className:"msg-warning",children:v(_.message,t)},_.ruleId))]})]})}function gC({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){var d,m,p,b;if($2(e))return u.jsx(bC,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o});switch(e.unit){case"enum":return u.jsx("select",{id:n,value:String(a),"aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.value),children:(e.enumValues??[]).map(E=>u.jsx("option",{value:E,children:E},E))});case"boolean":return u.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.checked)});case"text":return u.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.value)});default:{if(e.unit==="percent"){const E=typeof a=="number"?a:Number.NaN,S=Number.isFinite(E)?String(Math.round(E*1e8)/1e6):"",w=T=>T===void 0?void 0:Math.round(T*1e8)/1e6;return u.jsxs("span",{className:"pct-input",children:[u.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:qs,value:S,min:w((d=e.validRange)==null?void 0:d[0]),max:w((m=e.validRange)==null?void 0:m[1]),step:1,"aria-describedby":o||void 0,onChange:T=>{const O=T.currentTarget.valueAsNumber;i(Number.isNaN(O)?O:O/100)}}),u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return u.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:qs,value:typeof a=="number"?a:"",min:(p=e.validRange)==null?void 0:p[0],max:(b=e.validRange)==null?void 0:b[1],step:e.unit==="ratio"?.01:1,"aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.valueAsNumber)})}}}function bC({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){const[d,m]=e.validRange??[1,60],p=typeof a=="number"?a:Number(a),b=Number.isFinite(p)?p:d,E=vC.filter(N=>N>=d&&N<=m),S=E.includes(b),w=`${t}-term`,T=`${t}-term-other`,[O,H]=q.useState(!1),_=O||!S;return u.jsxs("div",{className:"term-control",children:[u.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":v(e.label,r),children:E.map((N,A)=>u.jsxs("label",{className:"term-choice",htmlFor:A===0?n:`${t}-term${N}`,children:[u.jsx("input",{id:A===0?n:`${t}-term${N}`,type:"radio",name:w,value:N,checked:!_&&b===N,onChange:()=>{H(!1),i(N)}}),u.jsx("span",{className:"term-choice-text",children:N})]},N))}),u.jsxs("div",{className:"term-escape",children:[u.jsxs("label",{className:"term-escape-label",htmlFor:T,children:[u.jsx("input",{id:T,type:"radio",name:w,checked:_,onChange:()=>H(!0)}),u.jsx("span",{children:v(g.form.other,r)})]}),u.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:qs,min:d,max:m,step:1,value:_?b:"",disabled:!_,"aria-label":`${v(g.form.other,r)} — ${v(g.form.range,r)} ${d}–${m}`,"aria-describedby":o||void 0,onChange:N=>i(N.currentTarget.valueAsNumber)}),u.jsx("span",{className:"hint","aria-hidden":"true",children:v(g.form.monthsSuffix,r)})]})]})}function Qi(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function Fl(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const o=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(u.jsx("code",{className:"md-code",children:r.slice(1,-1)},o));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(u.jsx("strong",{children:r.slice(2,-2)},o));return}r!==""&&t.push(r)}),t}function kv(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function xC(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function SC({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const o=/^(#{1,6})\s+(.*)$/.exec(i);if(o!==null){const p=Math.min(o[1].length+1,6),b=`h-${String(a)}`,E=Fl(o[2],b);t.push(p===2?u.jsx("h3",{children:E},b):p===3?u.jsx("h4",{children:E},b):u.jsx("h5",{children:E},b)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&xC(n[a+1].trim())){const p=kv(i);a+=2;const b=[];for(;a<n.length&&n[a].trim().startsWith("|");)b.push(kv(n[a].trim())),a+=1;const E=`t-${String(a)}`;t.push(u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsx("tr",{children:p.map((S,w)=>u.jsx("th",{scope:"col",children:Fl(S,`${E}-h${String(w)}`)},`${E}-h${String(w)}`))})}),u.jsx("tbody",{children:b.map((S,w)=>u.jsx("tr",{children:S.map((T,O)=>u.jsx("td",{children:Fl(T,`${E}-r${String(w)}c${String(O)}`)},`${E}-r${String(w)}c${String(O)}`))},`${E}-r${String(w)}`))})]})},E));continue}if(/^[-*]\s+/.test(i)){const p=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)p.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const b=`l-${String(a)}`;t.push(u.jsx("ul",{children:p.map((E,S)=>u.jsx("li",{children:Fl(E,`${b}-${String(S)}`)},`${b}-${String(S)}`))},b));continue}const d=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)d.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(u.jsx("p",{children:Fl(d.join(" "),m)},m))}return u.jsx("div",{className:"prose",children:t})}function V2({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=q.useState(!1),[o,d]=q.useState({}),[m,p]=q.useState({});return q.useEffect(()=>{if(!r){d({}),p({});return}let b=!1;return(async()=>{const E={},S={};for(const w of e){const T=await C2(w.id);T!==void 0&&(E[w.id]=T);const O=await at(w.id);O!==void 0&&(S[w.id]=O)}b||(d(E),p(S))})(),()=>{b=!0}},[r,e.map(b=>b.id).join("|")]),q.useEffect(()=>{if(!r)return;const b=E=>{E.key==="Escape"&&i(!1)};return document.addEventListener("keydown",b),()=>document.removeEventListener("keydown",b)},[r]),e.length===0?null:u.jsxs("span",{className:"lesson-balloon",children:[u.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(b=>!b),children:v(g.teaching.button,t)}),r&&u.jsxs("div",{role:"dialog","aria-label":v(g.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[u.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":v(g.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:v(g.teaching.closeGlyph,t)}),e.map(b=>{const E=n[b.id]??"todo";return u.jsxs("section",{"data-lesson-id":b.id,children:[u.jsx("h3",{children:v(b.title,t)}),u.jsxs("p",{className:"hint",children:[b.runtimeMinutes," ",v(g.unit.runtime,t)," ·"," ",v(g.unit.outcome,t)]}),u.jsx("p",{children:v(b.learningOutcome,t)}),u.jsx(SC,{source:o[b.id]??b.body}),u.jsxs("div",{className:"mark-row",children:[u.jsx(ui,{onClick:()=>a(b.id,"read"),children:v(g.unit.markRead,t)}),u.jsx(ui,{onClick:()=>a(b.id,"done"),children:v(g.unit.markDone,t)}),(E==="read"||E==="done")&&u.jsx("span",{className:"hint",children:v(E==="done"?g.unit.done:g.unit.read,t)})]})]},b.id)}),u.jsx("div",{className:"mark-row",children:(()=>{const b=e.map(E=>m[E.id]).find(E=>E!==void 0);return u.jsx("button",{type:"button","data-video-slot":!0,disabled:b===void 0,onClick:()=>{b!==void 0&&Pc(b)},children:v(g.teaching.videoSlot,t)})})()})]})]})}function wr(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function Rh(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function wC(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=wr(r.id),o=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;o!==a&&(t.length>0&&n.push(t),t=[],a=o),t.push(r)}return t.length>0&&n.push(t),n}function TC(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function EC(e,n){if(e.length===0)return"";const t=e.map(m=>v(m.label,n));let a=t.reduce((m,p)=>TC(m,p),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const o=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));o>0&&(a=a.slice(0,o));const d=a.lastIndexOf(" ");return d>0&&(a=a.slice(0,d)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function zC({values:e,width:n=96,height:t=28}){const a=e.filter(w=>typeof w=="number"&&Number.isFinite(w));if(a.length===0)return null;const r=Math.min(0,...a),o=Math.max(0,...a)-r||1,d=2,m=t-3,p=m-d,b=m-(0-r)/o*p,E=n/e.length,S=E*.6;return u.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:e.map((w,T)=>{if(typeof w!="number"||!Number.isFinite(w))return null;const O=m-(w-r)/o*p,H=Math.min(O,b),_=Math.abs(b-O);return u.jsx("rect",{x:Number((T*E+(E-S)/2).toFixed(1)),y:Number(H.toFixed(1)),width:Number(S.toFixed(1)),height:Number(_.toFixed(1)),fill:"currentColor"},T)})})}function I2({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o,teaching:d}){const m=o??EC(e.drivers,a),p=wC(e),b=e.drivers[0].question,E=e.drivers.map(w=>{const T=t==null?void 0:t[w.id];return typeof T=="number"&&Number.isFinite(T)?T:void 0}),S=(d==null?void 0:d.lessonsFor(e.drivers.map(w=>w.id)))??[];return u.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[u.jsxs("div",{className:"field-head",children:[u.jsx("span",{className:"field-label",children:m}),S.length>0&&d!==void 0&&u.jsx(V2,{lessons:S,progress:d.progress,lang:a,onMark:d.onMark})]}),u.jsx("p",{className:"field-question",children:v(b,a)}),u.jsx(zC,{values:E}),u.jsx("div",{className:"series-cells",children:p.map((w,T)=>{const O=w[0],H=wr(O.id),_=(H==null?void 0:H.kind)==="quarter"?1:(H==null?void 0:H.n)??1;return u.jsxs("div",{className:"series-group",children:[u.jsx("span",{className:"series-year",children:v(g.summary.yearN,a).replace("{n}",String(_))}),u.jsx("div",{className:"series-cells-row",children:w.map(N=>u.jsx(NC,{driver:N,value:n[N.id]??CC(N),lang:a,violations:r.filter(A=>A.driverId===N.id),onChange:A=>i(N.id,A)},N.id))})]},`group-${String(T)}`)})})]})}function CC(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function NC({driver:e,value:n,lang:t,violations:a,onChange:r}){const o=`${q.useId()}-error`,[d,m]=e.validRange??[void 0,void 0],p=a.filter(T=>T.level==="error"),b=a.filter(T=>T.level==="warning"),E=wr(e.id),S=(E==null?void 0:E.kind)==="quarter"?v(g.form.quarterCol,t).replace("{n}",String(E.n)):void 0,w=d!==void 0&&m!==void 0?`${v(g.form.range,t)}: ${Qi(d,e,t)} – ${Qi(m,e,t)}`:void 0;return u.jsxs("div",{"data-driver-id":e.id,className:["series-cell",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[S!==void 0&&u.jsx("span",{className:"series-sub","aria-hidden":"true",children:S}),e.unit==="percent"?u.jsxs("span",{className:"pct-input",children:[u.jsx("input",{type:"number",inputMode:"decimal",onFocus:qs,value:typeof n=="number"?String(Math.round(n*1e8)/1e6):"","aria-label":v(e.label,t),"aria-describedby":p.length>0||b.length>0?o:void 0,title:w,min:d===void 0?void 0:Math.round(d*1e8)/1e6,max:m===void 0?void 0:Math.round(m*1e8)/1e6,step:1,onChange:T=>{const O=T.currentTarget.valueAsNumber;r(Number.isNaN(O)?O:O/100)}}),u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):u.jsx("input",{type:"number",inputMode:"decimal",onFocus:qs,value:typeof n=="number"?n:"","aria-label":v(e.label,t),"aria-describedby":p.length>0||b.length>0?o:void 0,title:w,min:d,max:m,step:e.unit==="ratio"?.01:1,onChange:T=>r(T.currentTarget.valueAsNumber)}),u.jsxs("div",{id:o,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(T=>u.jsx("p",{className:"msg-error",children:v(T.message,t)},T.ruleId)),b.map(T=>u.jsx("p",{className:"msg-warning",children:v(T.message,t)},T.ruleId))]})]})}function $r({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:o,teaching:d,dense:m=!1}){return e.length===0?null:u.jsx(u.Fragment,{children:e.map(p=>p.kind==="series"?u.jsx(I2,{series:p.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o==null?void 0:o(p.series.drivers[0].id),teaching:d},p.series.base):u.jsxs("div",{className:"field-row",children:[u.jsx(Dh,{driver:p.driver,value:n[p.driver.id]??_C(p.driver),lang:a,violations:r.filter(b=>b.driverId===p.driver.id),onChange:b=>i(p.driver.id,b),displayLabel:o==null?void 0:o(p.driver.id),dense:m}),!m&&d!==void 0&&(()=>{const b=d.lessonsFor([p.driver.id]);return b.length>0?u.jsx(V2,{lessons:b,progress:d.progress,lang:a,onMark:d.onMark}):null})()]},p.driver.id))})}function _C(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function yc(e,n){const t=new Map;for(const i of n){const o=Rh(i.id),d=t.get(o);d!==void 0?d.push(i):t.set(o,[i])}const a=[],r=new Set;for(const i of e){const o=Rh(i.id);if(r.has(o))continue;const d=t.get(o);d!==void 0&&d.length>=2&&wr(i.id)!==void 0?(r.add(o),a.push({kind:"series",series:{base:o,drivers:[...d].sort((m,p)=>{const b=E=>{const S=wr(E);return S===void 0?0:S.kind==="quarter"?S.n:1e3+S.n};return b(m.id)-b(p.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function jC(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function Yv({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const o="advanced-heading",d=e.map(m=>({kind:"single",driver:m}));return u.jsxs("details",{className:"advanced",children:[u.jsxs("summary",{id:o,className:"advanced-summary",children:[v(g.form.advanced,t),u.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),u.jsx("p",{className:"hint",children:v(g.form.advancedHint,t)}),u.jsx($r,{rows:d,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function Wl(e){return`product.stream.${e}.name`}const qv=[{category:"mainProduct"}];function df(e,n){var t;return e.length<=Jr?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function OC(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(v(g.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(v(g.revenue.validationWhy,n)),t}function au({lang:e,title:n,hint:t,children:a}){const[r,i]=q.useState(!1);return u.jsxs("div",{className:"question",children:[u.jsxs("div",{className:"question-head",children:[u.jsx("p",{className:"question-title",children:n}),u.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(o=>!o),children:v(g.teaching.button,e)})]}),u.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&u.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[u.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":v(g.teaching.close,e),onClick:()=>i(!1),children:v(g.teaching.closeGlyph,e)}),u.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:v(g.teaching.videoSlot,e)}),u.jsx("p",{className:"hint",children:v(g.revenue.tutorialPlaceholder,e)})]}),a]})}function AC({planId:e,lang:n,values:t,onChange:a,bundlingState:r,unfilledStreams:i}){const o=K2(e),{bundling:d,loading:m,update:p}=r??o,[b,E]=q.useState(1),[S,w]=q.useState(0),[T,O]=q.useState(null),[H,_]=q.useState({}),N=d.streamCount,A=Array.from({length:N},(X,de)=>de+1),D=Math.min(b,N),V=jl(d,D),F=Math.min(S,V.length-1),J=V[F],te=X=>{p({...d,streamWhy:{...d.streamWhy,[String(D)]:X}})},he=X=>{p({...d,elements:{...d.elements,[String(D)]:X}})},ce=(X,de)=>{he(V.map(($,ae)=>ae===X?{...$,...de}:$))},Ie=()=>{if(N>=_a)return;O(null);const X=N+1,de=String(X);p({...d,streamCount:X,streamWhy:{...d.streamWhy,[de]:""},elements:{...d.elements,[de]:qv.map(ae=>({...ae}))}});const $=Wl(X);_(ae=>({...ae,[$]:""})),a($,""),E(X),w(0)},Re=X=>{if(N<=Jr)return;const de=N-1,$=String(X);p({...d,streamCount:de,streamWhy:{...d.streamWhy,[$]:""},elements:{...d.elements,[$]:qv.map(xe=>({...xe}))}});const ae=Wl(X);_(xe=>({...xe,[ae]:""})),a(ae,""),E(xe=>Math.min(xe,de)),w(0),O(null)},fn=()=>{V.length>=_a||(O(null),he(sC(V,V.length+1)),w(V.length))},Ye=X=>{df(V,X)||(he(V.filter((de,$)=>$!==X)),w(de=>Math.max(0,Math.min(de,V.length-2))),O(null))},hn=OC(V,n),ne=X=>{const de=Wl(X);if(de in H)return H[de]??"";const $=t[de];return typeof $=="string"?$:""},ve=ne(D).trim();return u.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":ia,"data-ready":m?"false":"true",children:[u.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:u.jsx(au,{lang:n,title:v(g.revenue.createTitle,n),hint:v(g.revenue.createHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:N>=_a,onClick:Ie,children:v(g.revenue.addRS,n)}),u.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:A.map(X=>{const de=v(g.bundling.streamTab,n).replace("{n}",String(X)),$=ne(X).trim(),ae=(T==null?void 0:T.kind)==="stream"&&T.slot===X;return u.jsxs("span",{className:"rs-tab-wrap",children:[u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":X,"aria-selected":X===D,onClick:()=>{E(X),w(0),O(null)},children:[(i==null?void 0:i[X])===!0&&u.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),$.length>0?$:de]}),u.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":X,"aria-label":v(g.revenue.deleteRS,n),title:v(g.revenue.deleteRS,n),disabled:N<=Jr,onClick:()=>{N>Jr&&O({kind:"stream",slot:X})},children:"×"}),ae&&u.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":X,children:[u.jsx("span",{className:"rs-bubble-msg",children:v(g.revenue.deleteRS,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>Re(X),children:v(g.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>O(null),children:v(g.version.cancel,n)})]})]},X)})})]})})}),u.jsxs("fieldset",{className:"bundling-stream","data-stream-section":D,children:[u.jsx("legend",{children:ve.length>0?ve:v(g.bundling.streamTab,n).replace("{n}",String(D))}),u.jsx("div",{"data-stream-name-question":!0,children:u.jsx(au,{lang:n,title:v(g.bundling.streamName,n),hint:v(g.revenue.nameHint,n),children:u.jsx("input",{type:"text","data-driver-id":Wl(D),"data-stream-field":"name",value:ne(D),placeholder:v(g.bundling.streamNamePlaceholder,n),onChange:X=>{const de=Wl(D);_($=>({...$,[de]:X.target.value})),a(de,X.target.value)}})})}),u.jsx("div",{"data-stream-why-question":!0,children:u.jsx(au,{lang:n,title:v(g.revenue.valueProp,n),hint:v(g.revenue.whyHint,n),children:u.jsx("textarea",{"data-stream-field":"why",value:d.streamWhy[String(D)]??"",placeholder:v(g.revenue.valuePropPlaceholder,n),onChange:X=>te(X.target.value)})})}),u.jsx("div",{"data-component-question":!0,children:u.jsx(au,{lang:n,title:v(g.revenue.componentHeading,n),hint:v(g.revenue.componentHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:V.length>=_a,onClick:fn,children:v(g.revenue.addComponent,n)}),u.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:V.map((X,de)=>u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${D}.${de+1}`,"aria-selected":de===F,onClick:()=>{w(de),O(null)},children:[u.jsx("span",{className:"cat-dot","data-cat-dot":X.category,"aria-hidden":"true"}),v(g.revenue.componentTab,n).replace("{i}",String(de+1))]},de))})]})})}),J!==void 0&&u.jsxs("div",{className:"bundling-entry","data-component-entry":`${D}.${F+1}`,children:[u.jsxs("div",{className:"bundling-entry-head",children:[u.jsx("span",{className:"bundling-entry-no",children:F+1}),u.jsx("select",{"data-component-category":!0,value:J.category,onChange:X=>ce(F,{category:X.target.value}),children:Sr.map(X=>u.jsx("option",{value:X,children:v(g.bundling.elements[X],n)},X))}),u.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":v(g.revenue.deleteComponent,n),title:v(g.revenue.deleteComponent,n),disabled:df(V,F),onClick:()=>{df(V,F)||O({kind:"component",slot:F})},children:"×"}),(T==null?void 0:T.kind)==="component"&&T.slot===F&&u.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[u.jsx("span",{className:"rs-bubble-msg",children:v(g.revenue.deleteComponent,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>Ye(F),children:v(g.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>O(null),children:v(g.version.cancel,n)})]})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:v(g.revenue.entryName,n)}),u.jsx("input",{type:"text","data-component-name":!0,value:J.name??"",placeholder:v(g.bundling.elementNamePlaceholder,n),onChange:X=>ce(F,{name:X.target.value})})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:v(g.revenue.entryWhy,n)}),u.jsx("textarea",{"data-component-why":!0,value:J.why??"",placeholder:v(g.revenue.entryWhyPlaceholder,n),onChange:X=>ce(F,{why:X.target.value})})]})]}),u.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:hn.map(X=>u.jsx("p",{className:"validation",children:X},X))})]})]})}const Ur="product.capex.method",DC="product.capex.pctOfRevenue",RC="product.capex.floor",MC="product.capex.manual";function BC({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const o=new Map;let d;for(const T of e)T.kind==="single"?o.set(T.driver.id,T.driver):T.series.base===MC&&(d=T.series);const m=o.get(Ur),p=o.get(DC),b=o.get(RC),E=String(n[Ur]??"N")!=="Y",S=r.filter(T=>T.driverId===Ur&&T.level==="error"),w=r.filter(T=>T.driverId===Ur&&T.level==="warning");return u.jsxs("div",{"data-capex-form":!0,children:[m!==void 0&&u.jsxs("div",{className:"field","data-driver-id":Ur,"data-capex-method":!0,children:[u.jsx("div",{className:"field-head",children:u.jsx("span",{className:"field-label",children:v(m.label,a)})}),u.jsx("p",{className:"field-question",children:v(m.question,a)}),u.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":v(m.label,a),children:[u.jsxs("label",{className:"capex-choice",children:[u.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:E,onChange:()=>i(Ur,"N")}),u.jsx("span",{children:v(g.capex.yes,a)})]}),u.jsxs("label",{className:"capex-choice",children:[u.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!E,onChange:()=>i(Ur,"Y")}),u.jsx("span",{children:v(g.capex.no,a)})]})]}),u.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[S.map(T=>u.jsx("p",{className:"msg-error",children:v(T.message,a)},T.ruleId)),w.map(T=>u.jsx("p",{className:"msg-warning",children:v(T.message,a)},T.ruleId))]})]}),E?u.jsxs(u.Fragment,{children:[p!==void 0&&u.jsx(Dh,{driver:p,value:n[p.id]??p.default,lang:a,violations:r.filter(T=>T.driverId===p.id),onChange:T=>i(p.id,T),noSlider:!0}),b!==void 0&&u.jsx(Dh,{driver:b,value:n[b.id]??b.default,lang:a,violations:r.filter(T=>T.driverId===b.id),onChange:T=>i(b.id,T),noSlider:!0})]}):d!==void 0&&u.jsx(I2,{series:d,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:v(g.capex.budgetHeading,a)})]})}function UC(e){return`product.stream.${e}.name`}function HC(e,n,t){const a=n[UC(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:v(g.bundling.streamTab,t).replace("{n}",String(e))}function LC(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:v(g.bundling.elements[e.category],n)}function kC({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return u.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":v(g.tree.ariaLabel,t),children:[u.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:v(g.tree.root,t)}),u.jsx("div",{className:"revenue-tree-card",children:u.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const o=(e==null?void 0:e.elements[String(i)])??[];return u.jsxs("li",{"data-tree-stream":i,children:[u.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:HC(i,n,t)}),u.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:o.map((d,m)=>u.jsx("li",{"data-tree-element":d.category,children:u.jsx("span",{className:"revenue-tree-node",children:LC(d,t)})},`${d.category}-${m}`))})]},i)})})}),u.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Sr.map(i=>u.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[u.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),v(g.bundling.elements[i],t)]},i))})]})}function YC({streams:e,active:n,names:t,lang:a,onSelect:r,unfilled:i}){return u.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":v(g.bundling.streamTablistAria,a),children:e.map(o=>{var d;return u.jsxs("button",{type:"button",role:"tab","data-stream-tab":o.index,"aria-selected":o.index===n,disabled:o.locked===!0,title:o.locked===!0?v(g.bundling.streamLocked,a):void 0,onClick:()=>r(o.index),style:{opacity:o.locked===!0?.55:1},children:[(i==null?void 0:i[o.index])===!0&&u.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((d=t==null?void 0:t[o.index])==null?void 0:d.trim())||v(g.bundling.streamTab,a).replace("{n}",String(o.index))]},o.index)})})}const Pv=[1,2,3,4,5];function Kv(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function qC(e,n){const t=wr(e.id),a=wr(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function PC(e){var a;const n=new Map;for(const r of e){if(((a=wr(r.id))==null?void 0:a.kind)!=="year")continue;const i=Rh(r.id),o=n.get(i);o!==void 0?o.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(qC)});return t}function KC(e,n=qc){const t=Pv.map(()=>{});for(const a of PC(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Kv(e[r]);if(i===void 0)continue;let o=1;return Pv.map(d=>{if(d>=2){const m=Kv(e[`${a.base}.${String(d)}`]);m!==void 0&&(o*=1+m)}return i*o})}return t}const $v={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Ni=300,Hr=150,lt={left:42,right:12,top:10,bottom:36},Vv=[1,2,3,4,5];function G0(e){const n=e>0?e:1;return[0,.25,.5,.75,1].map(t=>t*n)}const $C=e=>`${Math.round(e*100)}%`;function G2(e,n,t){return e.map((a,r)=>a===void 0?null:`${n(r).toFixed(1)},${t(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function VC({kind:e,lines:n,lang:t,yTitle:a,yTick:r}){const i=n.filter(T=>T.points.some(O=>O!==void 0)),o=Math.max(...i.flatMap(T=>T.points.filter(O=>O!==void 0)),0),d=o>0?o:1,m=r??(T=>String(Math.round(T))),p=Ni-lt.left-lt.right,b=Hr-lt.top-lt.bottom,E=lt.top+b,S=T=>lt.left+T*p/(Vv.length-1),w=T=>E-T/d*b;return u.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":v(g.bundling.chartAria,t),children:i.length===0?u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(g.bundling.chartEmpty,t)}):u.jsxs(u.Fragment,{children:[u.jsxs("svg",{viewBox:`0 0 ${Ni} ${Hr}`,width:Ni,height:Hr,role:"img",children:[G0(o).map((T,O)=>u.jsxs("g",{children:[u.jsx("line",{x1:lt.left,x2:Ni-lt.right,y1:w(T),y2:w(T),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:lt.left-6,y:w(T)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:m(T)})]},O)),u.jsx("line",{x1:lt.left,x2:Ni-lt.right,y1:E,y2:E,stroke:"#d1d5db",strokeWidth:1}),i.map(T=>u.jsx("polyline",{"data-chart-line":T.elementKey,...e==="grossMargin"?{"data-gm-line":T.elementKey}:{},fill:"none",stroke:$v[T.elementKey]??"#64748b",strokeWidth:2,points:G2(T.points,S,w)},T.elementKey)),Vv.map((T,O)=>u.jsx("text",{x:S(O),y:Hr-lt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${T}`},T)),u.jsx("text",{x:Ni/2,y:Hr-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(g.pricing.axisYear,t)}),a!==void 0&&u.jsx("text",{transform:`rotate(-90 ${lt.left-32} ${Hr/2})`,x:lt.left-32,y:Hr/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),u.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(T=>u.jsxs("li",{"data-legend-item":T.elementKey,children:[u.jsx("span",{className:"chart-swatch","data-gm-swatch":T.elementKey,...T.elementKey.startsWith("stream-")?{}:{style:{background:$v[T.elementKey]??"#64748b"}},"aria-hidden":"true"}),T.label]},T.elementKey))})]})})}const IC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],GC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],QC=["resellerDiscount","onlineCommission","storeCommission"],ZC=["contractTerm"],XC=["price","margin","channel","model"],FC={price:g.pricing.groupPrice,margin:g.pricing.groupMargin,channel:g.pricing.groupChannel,model:g.pricing.groupModel};function WC({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:o,onSelectStream:d,sessionDrivers:m,unfilledStreams:p}){var vt,Fn,yt;const b=i.bundling,E=t??{},S=q.useMemo(()=>{const me=[];for(let pe=1;pe<=_a;pe+=1){const Me=pe;me.push({index:Me,complete:oC(Me,b,E),locked:Me>b.streamCount})}return me},[b,E]),w=Math.min(o,b.streamCount),T=q.useMemo(()=>{const me={};for(let pe=1;pe<=_a;pe+=1){const Me=n[`product.stream.${String(pe)}.name`];typeof Me=="string"&&Me.trim().length>0&&(me[pe]=Me)}return me},[n]),O=jl(b,w),H=ro(b,w),[_,N]=q.useState(0),A=Math.min(_,Math.max(0,O.length-1)),D=H[A]??"mainProduct",[V,F]=q.useState("price"),J=q.useMemo(()=>new Map(m.map(me=>[me.id,me])),[m]),te=`product.stream.${String(w)}.element.${D}.`,he=`product.stream.${String(w)}.`,ce=me=>{var pe;return((pe=me.name)==null?void 0:pe.trim())||v(g.bundling.elements[me.category],e)},Ie=me=>{const pe=n[`product.stream.${String(me)}.name`];return typeof pe=="string"&&pe.trim().length>0?pe.trim():v(g.bundling.streamTab,e).replace("{n}",String(me))},Re=me=>{const pe=H.indexOf(me),Me=pe>=0?O[pe]:void 0;return Me!==void 0?ce(Me):v(g.bundling.elements[me],e)},fn=me=>{if(me===`${he}renewalRate`)return Ie(w);const pe=".element.",Me=me.indexOf(pe);if(Me<0)return;const ee=me.slice(Me+pe.length),Be=ee.slice(0,ee.indexOf("."));if(Be!=="")return`${Ie(w)}-${Re(Be)}`},Ye=me=>yc(me.map(pe=>J.get(`${te}${pe}`)).filter(pe=>pe!==void 0),m),hn=Ye(IC),ne=Ye(GC),ve=Ye(QC),X=H[0]??"mainProduct",de=`product.stream.${String(w)}.element.${X}.`,$=yc([`${de}${ZC[0]}`,`${he}${q2[0]}`].map(me=>J.get(me)).filter(me=>me!==void 0),m),ae=(me,pe)=>{if(r(me,pe),me===`${de}contractTerm`)for(const Me of H)Me!==X&&r(`product.stream.${String(w)}.element.${Me}.contractTerm`,pe)},xe=((Fn=(vt=b.pricingWhy)==null?void 0:vt[String(w)])==null?void 0:Fn[D])??{},$e=(me,pe)=>{const Me=String(w),ee=b.pricingWhy??{},Be=ee[Me]??{};i.update({...b,pricingWhy:{...ee,[Me]:{...Be,[D]:{...Be[D],[me]:pe}}}})},en=(me,pe)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:v(pe,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":me,"data-pricing-why-for":`${String(w)}.${D}`,value:xe[me]??"",onChange:Me=>$e(me,Me.currentTarget.value)})]}),Xe=((yt=b.pricingWhyRs)==null?void 0:yt[String(w)])??{},re=(me,pe)=>{const Me=String(w),ee=b.pricingWhyRs??{};i.update({...b,pricingWhyRs:{...ee,[Me]:{...ee[Me],[me]:pe}}})},rn=(me,pe)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:v(pe,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":me,"data-pricing-why-for":String(w),value:Xe[me]??"",onChange:Me=>re(me,Me.currentTarget.value)})]}),Xn={values:n,filled:E,lang:e,violations:a,labelFor:fn};return u.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:v(g.pricing.levelStreams,e)}),u.jsx(YC,{streams:S,active:w,names:T,lang:e,onSelect:d,unfilled:p}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:v(g.pricing.levelComponents,e)}),u.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":v(g.pricing.componentTablistAria,e),children:O.map((me,pe)=>u.jsxs("button",{type:"button",role:"tab","data-component-tab":String(pe),"data-component-tab-category":me.category,"aria-selected":pe===A,disabled:V==="model",title:V==="model"?v(g.pricing.sharedNote,e):void 0,onClick:()=>N(pe),children:[u.jsx("span",{className:"cat-dot","data-cat-dot":me.category,"aria-hidden":"true"}),ce(me)]},`${me.category}-${String(pe)}`))}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:v(g.pricing.levelPricing,e)}),u.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":v(g.pricing.groupTablistAria,e),children:XC.map(me=>u.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":me,"aria-selected":me===V,onClick:()=>F(me),children:v(FC[me],e)},me))}),u.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":D,"data-pricing-group":V,role:"tabpanel",children:[V==="price"&&u.jsxs(u.Fragment,{children:[u.jsx($r,{rows:hn,onChange:r,...Xn}),rn("priceWhy",g.pricing.whyPrice),rn("changeStrategy",g.pricing.whyChange)]}),V==="margin"&&u.jsxs(u.Fragment,{children:[u.jsx($r,{rows:ne,onChange:r,...Xn}),en("marginWhy",g.pricing.whyMargin)]}),V==="channel"&&u.jsxs(u.Fragment,{children:[u.jsx($r,{rows:ve,onChange:r,...Xn}),en("channelWhy",g.pricing.whyChannel)]}),V==="model"&&u.jsxs(u.Fragment,{children:[u.jsx($r,{rows:$,onChange:ae,...Xn}),u.jsx("p",{"data-shared-note":!0,className:"hint",children:v(g.pricing.sharedNote,e)}),en("modelWhy",g.pricing.whyModel)]})]})]})}const Ru=[1,2,3,4,5];function JC(e,n,t){const a=ro(n,t);return Ru.map(r=>{const i=[];for(const o of a){const d=e[`product.stream.${String(t)}.element.${o}.grossMargin.${String(r)}`];typeof d=="number"&&Number.isFinite(d)&&i.push(d)}return i.length>0?i.reduce((o,d)=>o+d,0)/i.length:void 0})}const _i=340,Lr=190,st={left:44,right:12,top:12,bottom:40},e5=e=>Math.round(e).toLocaleString("en-US");function n5({series:e,lang:n}){const t=Math.max(...Ru.flatMap((p,b)=>e.map(E=>E.points[b]??0)),0),a=t>0?t:1,r=_i-st.left-st.right,i=Lr-st.top-st.bottom,o=st.top+i,d=p=>st.left+p*r/(Ru.length-1),m=p=>o-p/a*i;return u.jsxs("svg",{viewBox:`0 0 ${_i} ${Lr}`,width:_i,height:Lr,"data-price-lines-chart":!0,role:"img","aria-label":v(g.pricing.priceChartTitle,n),children:[G0(t).map((p,b)=>u.jsxs("g",{children:[u.jsx("line",{x1:st.left,x2:_i-st.right,y1:m(p),y2:m(p),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:st.left-6,y:m(p)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:e5(p)})]},b)),u.jsx("line",{x1:st.left,x2:_i-st.right,y1:o,y2:o,stroke:"#d1d5db",strokeWidth:1}),e.filter(p=>p.points.some(b=>b!==void 0)).map(p=>u.jsx("polyline",{"data-price-line":p.key,fill:"none",points:G2(p.points,d,m)},p.key)),Ru.map((p,b)=>u.jsx("text",{x:d(b),y:Lr-st.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${p}`},p)),u.jsx("text",{x:_i/2,y:Lr-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(g.pricing.axisYear,n)}),u.jsx("text",{transform:`rotate(-90 ${st.left-34} ${Lr/2})`,x:st.left-34,y:Lr/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(g.pricing.axisPrice,n)})]})}function t5({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const o=t??{},d=Math.min(i,a.streamCount),m=O=>{const H=n[`product.stream.${String(O)}.name`];return typeof H=="string"&&H.trim().length>0?H.trim():v(g.bundling.streamTab,e).replace("{n}",String(O))},p=jl(a,d),b=ro(a,d),E=O=>{var H;return((H=O.name)==null?void 0:H.trim())||v(g.bundling.elements[O.category],e)},S=b.map(O=>({key:O,points:KC(o,r.filter(H=>H.id.startsWith(`product.stream.${String(d)}.element.${O}.`)))})),w=S.some(O=>O.points.some(H=>H!==void 0)),T=[];for(let O=1;O<=a.streamCount;O+=1){const H=O;T.push({elementKey:`stream-${String(H)}`,label:m(H),points:JC(o,a,H)})}return u.jsxs("div",{className:"pricing-charts",children:[u.jsxs("section",{"data-price-chart-card":!0,children:[u.jsxs("h4",{children:[u.jsx("span",{"data-price-chart-stream":!0,children:m(d)})," ·"," ",v(g.pricing.priceChartTitle,e)]}),u.jsx(n5,{series:S,lang:e}),!w&&u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(g.bundling.chartEmpty,e)}),u.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:p.map((O,H)=>u.jsxs("li",{"data-price-legend-item":String(H),"data-price-legend-category":O.category,children:[u.jsx("span",{className:"chart-swatch","data-legend-swatch":b[H],"aria-hidden":"true"}),E(O)]},`${O.category}-${String(H)}`))})]}),u.jsxs("section",{"data-gm-average-card":!0,children:[u.jsx("h4",{children:v(g.pricing.gmChartTitle,e)}),u.jsx(VC,{kind:"grossMargin",lines:T,lang:e,yTitle:v(g.pricing.axisGrossMargin,e),yTick:$C})]})]})}function a5(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of ro(e,t))for(const r of Jz)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of q2)n.push(`product.stream.${String(t)}.${a}`)}return n}const Jl=360,ji=210,xt={left:60,right:16,top:16,bottom:56};function Q2({lang:e,series:n,labels:t,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const o=n.filter(_=>_!==void 0),d=Math.max(...o,0),m=d>0?d:1,p=_=>String(Math.round(_)),b=Jl-xt.left-xt.right,E=ji-xt.top-xt.bottom,S=xt.top+E,w=_=>S-_/m*E,T=b/n.length,O=T*.55,H=_=>xt.left+_*T+(T-O)/2;return u.jsx("div",{className:"tir-chart","aria-label":v(g.bundling.chartAria,e),children:u.jsxs("svg",{viewBox:`0 0 ${Jl} ${ji}`,role:"img",children:[G0(m).map((_,N)=>u.jsxs("g",{children:[u.jsx("line",{x1:xt.left,x2:Jl-xt.right,y1:w(_),y2:w(_),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:xt.left-8,y:w(_)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:p(_)})]},N)),u.jsx("line",{x1:xt.left,x2:Jl-xt.right,y1:S,y2:S,stroke:"#d1d5db",strokeWidth:1}),n.map((_,N)=>_===void 0?null:u.jsx("rect",{...a(N),x:H(N),y:w(_),width:O,height:Math.max(S-w(_),0),fill:"#4f46e5"},N)),n.map((_,N)=>u.jsx("text",{x:xt.left+N*T+T/2,y:ji-xt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:t[N]},N)),r!==void 0&&u.jsx("text",{x:Jl/2,y:ji-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&u.jsx("text",{x:16,y:ji/2,transform:`rotate(-90 16 ${ji/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function r5({lang:e,values:n,filled:t,projection:a}){var E,S;const r=String(n["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(w=>{const T=t==null?void 0:t[`product.capex.manual.${String(w)}`];return typeof T=="number"&&Number.isFinite(T)?T:void 0}),o=(((E=a==null?void 0:a.result)==null?void 0:E.annual.revenue)??[]).some(w=>w>0),d=((S=a==null?void 0:a.result)==null?void 0:S.annual.capex.slice(0,5))??[],m=(a==null?void 0:a.result)!=null&&o&&d.length>0,p=r?i:d,b=p.some(w=>w!==void 0);return u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:v(g.tir.capexChartTitle,e)}),!r&&!m?u.jsx("p",{className:"hint","data-chart-pending":!0,children:v(g.tir.capexPending,e)}):b?u.jsx(Q2,{lang:e,series:p,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:w=>({"data-capex-bar":String(w+1)}),axisTitle:v(g.pricing.axisYear,e),yAxisTitle:v(g.tir.capexYAxis,e)}):u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(g.bundling.chartEmpty,e)})]})}const i5=[12,14,15,17];function l5({lang:e}){return u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:v(g.tir.devChartTitle,e)}),u.jsx(Q2,{lang:e,series:i5,labels:["Q1","Q2","Q3","Q4"],barDataAttr:n=>({"data-sample-bar":String(n+1)})}),u.jsx("p",{className:"hint","data-tir-sample-note":!0,children:v(g.tir.sampleNote,e)})]})}function s5(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function o5({topicId:e,lang:n}){const[t,a]=q.useState(null);q.useEffect(()=>{let i=!1;const o=[];return(async()=>{const d=await xl(_u(e));let m=Ez[e][n];if(d!==void 0)try{const S=JSON.parse(d),w=n==="zh"?S.zh:S.en;typeof w=="string"&&w.length>0&&(m=w)}catch{}const p={guide:m},b=await at(Cu(e));if((b==null?void 0:b.blob)!==void 0){const S=s5(b.blob);S!==""&&o.push(S),p.doc={href:S}}else if((b==null?void 0:b.url)!==void 0)b.url!==""&&(p.doc={href:b.url});else{const S=Ah[e];S!==void 0&&(p.doc={href:S})}const E=await at(Nu(e));if(E!==void 0&&(p.video=E),!i)a(p);else for(const S of o)URL.revokeObjectURL(S)})(),()=>{i=!0}},[e,n]);const r=Y2[e];return u.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[u.jsx("h3",{children:v(r,n)}),u.jsxs("div",{"data-topic-guide":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(g.tutorial.guideHeading,n)}),u.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&u.jsxs("div",{"data-topic-doc-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(g.tutorial.docHeading,n)}),u.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:v(g.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&u.jsxs("div",{"data-topic-video-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(g.tutorial.videoHeading,n)}),u.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>Pc(t.video),children:v(g.tutorial.playVideo,n)})]})]})}const u5=[1,2,3],c5={1:g.sessions.s1,2:g.sessions.s2,3:g.sessions.s3};function d5({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return u.jsxs("nav",{className:"session-nav","aria-label":v(g.a11y.mainNav,n),children:[u.jsx("ol",{className:"session-list",children:u5.map(i=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[v(c5[i],n),t.has(i)&&u.jsxs("span",{className:"session-flag",children:[" · ",v(g.nav.blocked,n)]})]})},i))}),u.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?v(g.nav.blocked,n):""})]})}const Iv=new Map;function f5(e){const n=Iv.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Iv.set(e.test,t),t}function h5(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let o;try{o=f5(i)(n,t)}catch(d){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${d instanceof Error?d.message:String(d)}`,en:`Validation rule ${i.id} could not run: ${d instanceof Error?d.message:String(d)}`}});continue}o===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function m5(e,n,t){const a=[];for(const r of e)a.push(...h5(r,n[r],n,t.get(r)));return a}function p5(e){return e.some(n=>n.level==="error")}const Gv={1:"product",2:"gtm",3:"operation"},v5=new Set(["s1.08-rd-investment","s1.09-team-and-span"]),ff="s1.08-rd-investment",y5={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"}};function Qv(e){const n=new Set;for(const t of to)for(const a of t.items)if(a.lessons.includes(e))for(const r of a.lessons)n.add(r);return[...n]}function Zv({tabs:e,activeUnitId:n,lang:t,onPick:a}){return e.length<2?null:u.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var o;const i=y5[r]??((o=pi.find(d=>d.id===r))==null?void 0:o.title)??{zh:r,en:r};return u.jsx("button",{type:"button",className:"unit-tab","data-unit-tab":r,"aria-current":r===n?"true":void 0,onClick:()=>a(r),children:v(i,t)},r)})})}const g5={zh:"回選單",en:"Back to menu"};function ru(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function hf(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function b5({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:o="zh",onLangChange:d=()=>{},onLogout:m,planInfo:p,companyName:b,userName:E,onSave:S,onSaveAs:w}){const[T,O]=q.useState(t),[H,_]=q.useState(n),[N,A]=q.useState(!1),[D,V]=q.useState(()=>{const Se=Au(t).length;return Se===0?0:Math.min(Math.max(a,0),Se-1)}),F=fC(e),J=K2(e),[te,he]=q.useState(1),ce=Math.min(te,J.bundling.streamCount),Ie=q.useMemo(()=>{var Se;return((Se=V0(to,{progress:H,values:F.values}).sections.find(Ae=>Ae.section.id===Gv[T]))==null?void 0:Se.rows)??[]},[H,F.values,T]),Re=q.useMemo(()=>({...SE(),...F.values}),[F.values]),fn=q.useMemo(()=>Au(T),[T]),Ye=q.useMemo(()=>wv(T),[T]),{rowsFor:hn,memberIds:ne,advanced:ve}=q.useMemo(()=>{const Se=new Map;for(const ln of Ye)Se.set(ln.id,ln);const Ae=new Set,je=new Map;for(const ln of fn){const Dt=[];for(const gn of ln.drivers){const gt=Se.get(gn);gt!==void 0&&(Dt.some(P=>P.id===gn)||Dt.push(gt))}const Wn=Hv[ln.id];if(Wn!==void 0)for(const gn of Ye)gn.id.startsWith(Wn)&&!Dt.some(gt=>gt.id===gn.id)&&Dt.push(gn);const En=yc(Dt,Ye);je.set(ln.id,En);for(const gn of En){const gt=gn.kind==="series"?gn.series.drivers:[gn.driver];for(const P of gt)Ae.add(P.id)}}return{rowsFor:je,memberIds:[...Ae],advanced:jC(T,Ye,new Set([...Ae,...Ye.filter(ln=>tC(ln.id)).map(ln=>ln.id)]))}},[fn,Ye,T]),X=q.useMemo(()=>a5(J.bundling),[J.bundling]),de=q.useMemo(()=>{const Se=F.values,Ae=En=>{const gn=Se[En];return gn===void 0||gn===""},je=new Set,ln=wv(1),Dt=new Map(ln.map(En=>[En.id,En]));for(const En of Au(1)){const gn=new Set(En.drivers),gt=new Set(En.drivers),P=En.drivers.map(oe=>Dt.get(oe)).filter(oe=>oe!==void 0);for(const oe of yc(P,ln)){const Ue=oe.kind==="series"?oe.series.drivers:[oe.driver];for(const Vt of Ue)gn.has(Vt.id)||gt.add(Vt.id)}for(const oe of gt)je.add(oe)}for(const En of X)je.add(En);const Wn={};for(const En of je){const gn=/^product\.stream\.([123])\./.exec(En);gn!==null&&Ae(En)&&(Wn[Number(gn[1])]=!0)}return Wn},[F.values,X]),$=q.useMemo(()=>{const Se=new Map;for(const Ae of Ye)Se.set(Ae.id,Ae.sanityRules);return Se},[Ye]),ae=q.useMemo(()=>m5([...new Set([...ne,...ve.map(Se=>Se.id),...X])],Re,$),[ne,ve,X,Re,$]),xe=q.useMemo(()=>p5(ae)?new Set([T]):new Set,[ae,T]),$e=q.useMemo(()=>({values:Re}),[Re]),en=I0($e),Xe=q.useRef(T);q.useEffect(()=>{Xe.current!==T&&(Xe.current=T,V(0))},[T]);const re=fn[D],rn=(re!==void 0?hn.get(re.id):void 0)??[],Xn=(()=>{const Se=re!==void 0?H[re.id]??"todo":"todo";return Se in mf?Se:"todo"})(),{dirty:vt,save:Fn}=F;q.useEffect(()=>{vt&&Fn().catch(()=>{})},[vt,Fn]);const yt=F.flushPending;q.useEffect(()=>()=>{yt()},[yt]);const me=q.useCallback(Se=>{(async()=>{try{await F.save()}catch{}Se()})()},[F]),pe=q.useCallback(Se=>{_(Ae=>{const je={...Ae,...Se};return $0(e,{tutorialProgress:je}),je})},[e]),Me=q.useCallback((Se,Ae)=>pe({[Se]:Ae}),[pe]),ee=q.useMemo(()=>({lessonsFor(Se){const Ae=new Set;for(const je of Se)for(const ln of gz(je))Ae.add(ln);return pi.filter(je=>Ae.has(je.id))},progress:H,onMark:Me}),[H,Me]),Be=q.useCallback(Se=>{A(!1),O(Se),pe({[ME]:String(Se)})},[pe]),mn=q.useCallback(Se=>{const Ae=L2(Se);Ae!==void 0&&(i??(()=>{}))(Ae)},[i]),Tn=re!==void 0&&(re.id===ia||re.id===za||re.id in Hv),ye=re!==void 0&&v5.has(re.id),vi=Tn&&re!==void 0?zz[re.id]??[]:[];return u.jsxs("div",{className:Tn?"shell shell--full":"shell",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("span",{className:"shell-brand",children:v(g.brand,o)}),u.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:v(g.home.designedBy,o)}),u.jsx(ao,{companyName:b,userName:E})]}),u.jsx("span",{className:"header-spacer"}),r!==void 0&&u.jsx(ui,{onClick:r,children:v(g5,o)}),p!==void 0&&u.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:u.jsx(Wz,{lang:o,name:p.name,version:p.version,compact:!0,completion:{preparedByName:p.preparedByName,preparedByTitle:p.preparedByTitle},onSave:S!==void 0?Se=>me(()=>S(Se)):void 0,onSaveAs:w!==void 0?Se=>me(()=>w(Se)):void 0,saveError:F.error??J.error??null,lastSavedAt:F.lastSavedAt,filledCount:Object.keys(F.values).length})}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[v(g.language,o),u.jsxs("select",{id:"wizard-lang",value:o,onChange:Se=>d(Se.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-wizard-logout":!0,onClick:m,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(g.home.logout,o)})]}),p!==void 0&&u.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[p.name,p.version!==void 0?` · v${p.version}`:""]}),u.jsx(d5,{current:T,lang:o,blocked:xe,onGo:Be}),Ie.length>0&&u.jsx(Xz,{sectionId:Gv[T],rows:Ie,current:{session:T,unitIndex:D},lang:o,onJump:i??(()=>{})}),u.jsxs("main",{className:"shell-main wizard-main",children:[N?u.jsx(w5,{lang:o,projection:en,onRestart:()=>Be(1)}):Tn?u.jsxs(u.Fragment,{children:[re!==void 0&&u.jsx(Zv,{tabs:Qv(re.id),activeUnitId:re.id,lang:o,onPick:mn}),u.jsxs("div",{className:(re==null?void 0:re.id)===ia?"rs-layout rs-layout--tree":(re==null?void 0:re.id)===za||ye?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[u.jsxs("div",{className:"wizard-form",children:[re!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":re.id,children:[u.jsx("h2",{children:v(re.title,o)}),re.id===ia||re.id===za||re.id===ff?u.jsx(x5,{unitId:re.id,lang:o,...re.id===ff?{label:g.tir.lessonRnD}:{}}):u.jsxs("p",{className:"hint",children:[re.runtimeMinutes," ",v(g.unit.runtime,o)," ·"," ",v(mf[Xn],o)]})]}),u.jsxs(vc,{className:"wizard-card",children:[(re==null?void 0:re.id)===ff?u.jsx(BC,{rows:rn,values:Re,filled:F.values,lang:o,violations:ae,onChange:(Se,Ae)=>F.setValue(Se,Ae)}):(re==null?void 0:re.id)===za?u.jsx(WC,{planId:e,lang:o,values:Re,filled:F.values,violations:ae,onChange:(Se,Ae)=>F.setValue(Se,Ae),bundlingState:J,activeStream:ce,onSelectStream:he,sessionDrivers:Ye,unfilledStreams:de}):(re==null?void 0:re.id)===ia?u.jsx(AC,{planId:e,lang:o,values:Re,onChange:(Se,Ae)=>F.setValue(Se,Ae),bundlingState:J,unfilledStreams:de}):u.jsx($r,{rows:rn,values:Re,filled:F.values,lang:o,violations:ae,teaching:ee,onChange:(Se,Ae)=>F.setValue(Se,Ae)}),rn.length===0&&(re==null?void 0:re.id)!==ia&&(re==null?void 0:re.id)!==za&&u.jsx("p",{className:"hint",children:v(g.form.noUnitDrivers,o)})]}),u.jsx(Yv,{drivers:ve,values:Re,lang:o,violations:ae,onChange:(Se,Ae)=>F.setValue(Se,Ae)})]}),(re==null?void 0:re.id)===ia&&u.jsx(kC,{bundling:J.bundling,values:Re,lang:o}),(re==null?void 0:re.id)===za&&u.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[u.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:v(g.pricing.chartsHeading,o)}),u.jsx(t5,{lang:o,values:Re,filled:F.values,bundling:J.bundling,sessionDrivers:Ye,activeStream:ce})]}),ye&&u.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[u.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:v(g.tir.chartsHeading,o)}),(re==null?void 0:re.id)==="s1.08-rd-investment"?u.jsx(r5,{lang:o,values:Re,filled:F.values,projection:en}):u.jsx(l5,{lang:o})]}),u.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((re==null?void 0:re.id)===ia||(re==null?void 0:re.id)===za||ye)&&u.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(g.tree.tutorialHeading,o)}),vi.map(Se=>u.jsx(o5,{topicId:Se,lang:o},Se)),re!==void 0&&!ye&&re.id!==ia&&re.id!==za&&u.jsx(Ps,{lang:o,projection:en})]})]})]}):u.jsxs("div",{className:"wizard-form",children:[re!==void 0&&u.jsx(Zv,{tabs:Qv(re.id),activeUnitId:re.id,lang:o,onPick:mn}),re!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":re.id,children:[u.jsx("h2",{children:v(re.title,o)}),u.jsxs("p",{className:"hint",children:[re.runtimeMinutes," ",v(g.unit.runtime,o)," ·"," ",v(mf[Xn],o)]})]}),u.jsxs(vc,{className:"wizard-card",children:[u.jsx($r,{rows:rn,values:Re,filled:F.values,lang:o,violations:ae,teaching:ee,onChange:(Se,Ae)=>F.setValue(Se,Ae)}),rn.length===0&&(re==null?void 0:re.id)!==ia&&(re==null?void 0:re.id)!==za&&u.jsx("p",{className:"hint",children:v(g.form.noUnitDrivers,o)})]}),u.jsx(Yv,{drivers:ve,values:Re,lang:o,violations:ae,onChange:(Se,Ae)=>F.setValue(Se,Ae)})]}),u.jsx("aside",{className:"wizard-summary","aria-label":v(g.a11y.summaryRegion,o),children:!Tn&&u.jsx(Ps,{lang:o,projection:en})})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(g.localFirst,o)})})]})}const mf={todo:g.unit.todo,read:g.unit.read,done:g.unit.done};function x5({unitId:e,lang:n,label:t}){const[a,r]=q.useState(void 0);return q.useEffect(()=>{let i=!1;return(async()=>{const o=await at(is(e));i||r(d=>(d==null?void 0:d.url)===(o==null?void 0:o.url)&&(d==null?void 0:d.blob)===(o==null?void 0:o.blob)?d:o)})(),()=>{i=!0}}),u.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&Pc(a)},style:{fontSize:12,padding:"2px 10px"},children:v(t??g.unit.lessonVideo,n)})}function Ps({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return u.jsxs(vc,{className:"summary-card",children:[u.jsx("h2",{children:v(g.summary.title,e)}),r!==null&&u.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[v(g.summary.error,e),": ",r]}),r===null&&t===null&&a&&u.jsx("p",{role:"status","aria-live":"polite",children:v(g.summary.computing,e)}),r===null&&t===null&&!a&&u.jsx("p",{role:"status","aria-live":"polite",children:v(g.summary.waiting,e)}),t!==null&&u.jsx(S5,{lang:e,result:t})]})}function S5({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:v(g.summary.revenue,e),value:ru(n.annual.revenue[0]??0,e)},{label:v(g.summary.grossProfit,e),value:ru(n.annual.grossProfit[0]??0,e)},{label:v(g.summary.ebitda,e),value:ru(n.annual.ebitda[0]??0,e)},{label:v(g.summary.cashTrough,e),value:ru(t,e)},{label:v(g.summary.runway,e),value:a>0?v(g.summary.months,e).replace("{n}",String(a)):v(g.summary.never,e)}];return u.jsx("dl",{className:"summary-rows",children:r.map(i=>u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:i.label}),u.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function w5({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return u.jsxs(vc,{labelledBy:a,className:"wizard-card finish-card",children:[u.jsx("h2",{id:a,children:v(g.finish.title,e)}),u.jsx("p",{children:v(g.finish.lede,e)}),r!==null&&u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(g.summary.year,e)}),u.jsx("th",{scope:"col",children:v(g.summary.revenue,e)}),u.jsx("th",{scope:"col",children:v(g.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:v(g.summary.ebitda,e)})]})}),u.jsx("tbody",{children:r.annual.revenue.map((i,o)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.summary.yearN,e).replace("{n}",String(o+1))}),u.jsx("td",{className:"tabular",children:hf(r.annual.revenue[o]??0,e)}),u.jsx("td",{className:"tabular",children:hf(r.annual.grossProfit[o]??0,e)}),u.jsx("td",{className:"tabular",children:hf(r.annual.ebitda[o]??0,e)})]},o))})]})}),u.jsx("h3",{children:v(g.finish.nextSteps,e)}),u.jsxs("ul",{children:[u.jsx("li",{children:v(g.finish.step1,e)}),u.jsx("li",{children:v(g.finish.step2,e)}),u.jsx("li",{children:v(g.finish.step3,e)})]}),u.jsx(ui,{disabled:!0,hint:v(g.finish.exportPlaceholder,e),children:v(g.finish.exportPlaceholder,e)}),u.jsx(ui,{onClick:t,children:v(g.finish.restart,e)})]})}function Mi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Vr(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function T5({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const o=I0({values:e}),d=o.result;return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:v(g.tools.simulation,n)}),u.jsx(ao,{companyName:r,userName:i})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(ui,{onClick:t,children:v(g.home.backToMenu,n)}),a&&u.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.logout,n)})]}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(g.simulation.hint,n)}),u.jsx(Ps,{lang:n,projection:o}),o.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(g.summary.error,n),": ",o.error]}),u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.tableHeading,n)}),d!==null&&u.jsx(Z2,{lang:n,result:d}),d===null&&u.jsx("p",{role:"status","aria-live":"polite",children:o.loading?v(g.summary.computing,n):v(g.summary.waiting,n)}),u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.curves,n)}),d!==null&&u.jsx(X2,{lang:n,result:d})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(g.home.footer,n)})})]})}function Z2({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return u.jsxs("div",{className:"wide-scroll",children:[u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(g.summary.year,e)}),u.jsx("th",{scope:"col",children:v(g.summary.revenue,e)}),u.jsx("th",{scope:"col",children:v(g.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:v(g.summary.ebitda,e)}),u.jsx("th",{scope:"col",children:v(g.simulation.cumCash,e)})]})}),u.jsx("tbody",{children:n.annual.revenue.map((a,r)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.summary.yearN,e).replace("{n}",String(r+1))}),u.jsx("td",{className:"tabular",children:Vr(n.annual.revenue[r]??0,e)}),u.jsx("td",{className:"tabular",children:Vr(n.annual.grossProfit[r]??0,e)}),u.jsx("td",{className:"tabular",children:Vr(n.annual.ebitda[r]??0,e)}),u.jsx("td",{className:"tabular",children:Vr(t(r),e)})]},r))})]}),u.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[v(g.summary.cashTrough,e),"：",Mi(Math.min(...n.annual.cumCashflow),e)]})]})}function X2({lang:e,result:n}){const t=[{label:v(g.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:v(g.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:v(g.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:v(g.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,o=t.flatMap(S=>S.points),d=Math.min(...o),p=Math.max(...o)-d||1,b=(S,w)=>i+S/Math.max(1,w-1)*(a-2*i),E=S=>r-i-(S-d)/p*(r-2*i);return u.jsxs("div",{"data-curve-chart":!0,children:[u.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(S=>u.jsx("polyline",{points:S.points.map((w,T)=>`${b(T,S.points.length)},${E(w)}`).join(" "),fill:"none",stroke:S.color,strokeWidth:2},S.label))}),u.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(S=>u.jsx("span",{style:{color:S.color},children:S.label},S.label))})]})}const iu=["l1","l2","l3"];function E5({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:o}){const d=V0(to,{progress:e.tutorialProgress,values:e.values}),m=I0({values:e.values}),p=qc.filter(T=>e.values[T.id]!==void 0),b=m.result,E=a===void 0,S=v(a===void 0?g.tools.reporting:g.reports[a],n),w=u.jsx("p",{role:"status","aria-live":"polite",children:m.loading?v(g.summary.computing,n):v(g.summary.waiting,n)});return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:S}),u.jsx(ao,{companyName:i,userName:o})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(ui,{onClick:t,children:v(g.home.backToMenu,n)}),r&&u.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.logout,n)})]}),E&&u.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[u.jsx("h2",{children:v(g.reporting.infoHeading,n)}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reporting.planName,n)}),u.jsx("dd",{children:e.name!==""?e.name:v(g.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reporting.company,n)}),u.jsx("dd",{children:e.company?e.company:v(g.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reporting.preparedBy,n)}),u.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:v(g.reporting.notFilled,n)})]}),e.version!==void 0&&u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.version.label,n)}),u.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[u.jsx(Ps,{lang:n,projection:m}),m.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(g.summary.error,n),": ",m.error]})]}),(E||a==="kpi")&&u.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(g.reporting.progressHeading,n)}),u.jsxs("p",{children:[v(g.home.totalProgress,n)," ",u.jsxs("strong",{children:[d.overallDone," / ",d.overallTotal]}),"（",d.overallPct,"%）"]})]}),E&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(g.reporting.figuresHeading,n)}),u.jsx(Ps,{lang:n,projection:m}),m.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(g.summary.error,n),": ",m.error]})]}),a==="projection"&&u.jsxs(u.Fragment,{children:[u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.tableHeading,n)}),b!==null?u.jsx(Z2,{lang:n,result:b}):w,u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.curves,n)}),b!==null&&u.jsx(X2,{lang:n,result:b})]}),a==="investment"&&u.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:b===null?w:u.jsxs(u.Fragment,{children:[u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.irr,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.irr===null?"—":`${(b.metrics.irr*100).toFixed(1)}%`})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.payback,n)}),u.jsx("dd",{className:"tabular",children:v(g.summary.months,n).replace("{n}",Vr(b.metrics.paybackMonths,n))})]})]}),u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),iu.map(T=>u.jsx("th",{scope:"col",children:T.toUpperCase()},T))]})}),u.jsxs("tbody",{children:[u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.npv,n)}),iu.map(T=>u.jsx("td",{className:"tabular",children:Mi(b.metrics.npv[T],n)},T))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.ev,n)}),iu.map(T=>u.jsx("td",{className:"tabular",children:Mi(b.metrics.enterpriseValue[T],n)},T))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.tvs,n)}),iu.map(T=>u.jsx("td",{className:"tabular",children:`${(b.metrics.terminalValueShare[T]*100).toFixed(1)}%`},T))]})]})]})}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(g.reportMetrics.tiersHint,n)})]})}),a==="customers"&&u.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:b===null?w:u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),b.metrics.cac.map((T,O)=>u.jsx("th",{scope:"col",children:v(g.summary.yearN,n).replace("{n}",String(O+1))},O))]})}),u.jsx("tbody",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.cac,n)}),b.metrics.cac.map((T,O)=>u.jsx("td",{className:"tabular",children:Number.isNaN(T)?"—":Mi(T,n)},O))]})})]})}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.ltv,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.ltv===null?"—":Mi(b.metrics.ltv,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.ltvToCac,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.ltvToCac===null?"—":b.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&u.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:b===null?w:u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.summary.runway,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.runwayMonths>0?v(g.summary.months,n).replace("{n}",Vr(b.metrics.runwayMonths,n)):v(g.summary.never,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.peakFunding,n)}),u.jsx("dd",{className:"tabular",children:Mi(b.metrics.peakFunding,n)})]})]})}),E&&u.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(g.reporting.driversHeading,n)}),p.length===0?u.jsx("p",{children:v(g.reporting.noDrivers,n)}):u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(g.form.driverLabel,n)}),u.jsx("th",{scope:"col",children:v(g.summary.year,n)})]})}),u.jsx("tbody",{children:p.map(T=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(T.label,n)}),u.jsx("td",{className:"tabular",children:z5(e.values[T.id],n)})]},T.id))})]})})]})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(g.home.footer,n)})})]})}function z5(e,n){return typeof e=="number"?Vr(e,n):String(e)}function C5(){const[e,n]=q.useState(null),[t,a]=q.useState(null),[r,i]=q.useState(null),[o,d]=q.useState(null),[m,p]=q.useState(void 0),b=()=>{(async()=>{const $=await at(zu);($==null?void 0:$.blob)!==void 0&&typeof URL.createObjectURL=="function"?p(URL.createObjectURL($.blob)):p(void 0)})()},[E,S]=q.useState(void 0),[w,T]=q.useState([]),[O,H]=q.useState(!1),[_,N]=q.useState(()=>_E()),A=$=>{N($),jv($),r!==null&&EE(r,$)},D=U2,V=$=>(async()=>{try{i($),H(!1);const ae=await ss($),xe=(ae==null?void 0:ae.role)==="admin";d(xe?"admin":"user"),S(ae==null?void 0:ae.company),(ae==null?void 0:ae.lang)!==void 0&&ae.lang!==_&&(N(ae.lang),jv(ae.lang)),await xE();const en=(await la()).filter(Xe=>Xe.savedAt!==void 0&&(!Xe.owner||Xe.owner===$))[0]??await sf(v(g.brand,(ae==null?void 0:ae.lang)??_),$,(ae==null?void 0:ae.company)!==void 0?ae.company:void 0);n(en),T(await la()),fn(),b(),he(xe?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(D,JSON.stringify({username:$}))}catch(ae){a(ae instanceof Error?ae.message:String(ae))}})(),F=q.useRef(!1);q.useEffect(()=>{F.current||(F.current=!0,(async()=>{const $=localStorage.getItem(D);if($===null)return;let ae="";try{ae=JSON.parse($).username??""}catch{localStorage.removeItem(D);return}if(ae===""){localStorage.removeItem(D);return}if(await ss(ae)===void 0){localStorage.removeItem(D);return}await V(ae)})())},[]);const J=()=>{localStorage.removeItem(D),i(null),d(null),he({kind:"menu"})},[te,he]=q.useState({kind:"menu"}),[ce,Ie]=q.useState({intro:!1,modules:{},handouts:{}}),Re=async()=>{const $=await at(E2)!==void 0,ae={};for(const $e of Ys)ae[$e.id]=await at(z2($e.id))!==void 0;const xe={};for(const $e of Ys)xe[$e.id]=await at(Ts($e.id))!==void 0;return{intro:$,modules:ae,handouts:xe}},fn=()=>{Re().then(Ie)},[Ye,hn]=q.useState(void 0),ne=()=>{xl("disclaimer").then(hn)},ve=$=>{(async()=>{const ae=await at($);ae!==void 0&&Pc(ae)})()},X=$=>{(async()=>{const ae=await at(Ts($));if((ae==null?void 0:ae.blob)!==void 0&&typeof URL.createObjectURL=="function"){const xe=URL.createObjectURL(ae.blob),$e=document.createElement("a");$e.href=xe,$e.download=`${$}.pdf`,document.body.appendChild($e),$e.click(),$e.remove(),URL.revokeObjectURL(xe)}})()},de=()=>{fn(),ne(),b(),(async()=>{if(r!==null){const $=await ss(r);S($==null?void 0:$.company)}})()};return q.useEffect(()=>{fn(),ne(),b()},[]),te.kind==="admin"?u.jsx(Nz,{lang:_,onBack:()=>he({kind:"menu"}),onChanged:de,onLogout:J,userName:r??"",companyName:E}):r===null?u.jsx(NE,{lang:_,logoUrl:m,onSignedIn:$=>{V($)}}):t!==null?u.jsxs("div",{className:"shell",children:[u.jsx("main",{className:"shell-main",children:u.jsx("p",{className:"msg-error",role:"alert",children:t})}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:g.localFirst.zh})})]}):e===null?u.jsx("div",{className:"shell",children:u.jsx("main",{className:"shell-main",children:u.jsx("p",{role:"status","aria-live":"polite",children:g.summary.computing.zh})})}):te.kind==="wizard"?u.jsx(b5,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:te.target.session,initialUnit:te.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:E,userName:r??"",onSave:$=>{(async()=>{const ae=await $0(e.id,$!==void 0?{preparedByName:$.preparedByName,preparedByTitle:$.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});ae!==void 0&&n(ae),T(await la())})()},onSaveAs:$=>{(async()=>{const ae=await yE(e,$);T(await la()),n(ae)})()},onExit:()=>{(async()=>{await fc();const $=await ju(e.id);$!==void 0&&n($),T(await la()),he({kind:"menu"})})()},onJump:$=>{(async()=>{await fc();const ae=await ju(e.id);ae!==void 0&&n(ae),he({kind:"wizard",target:$})})()},lang:_,onLangChange:A,onLogout:J},`${String(e.id)}:${String(te.target.session)}:${String(te.target.unitIndex)}`):te.kind==="simulation"||te.kind==="reporting"?te.kind==="simulation"?u.jsx(T5,{values:e.values,lang:_,onBack:()=>he({kind:"menu"}),onLogout:J,companyName:E,userName:r??""}):u.jsx(E5,{plan:e,lang:_,section:te.section,onBack:()=>he({kind:"menu"}),onLogout:J,companyName:E,userName:r??""}):u.jsx(wz,{progress:e.tutorialProgress,values:e.values,lang:_,onLangChange:A,companyName:E,userName:r??"",planOpened:O,isAdmin:o==="admin",logoUrl:m,onOpenItem:$=>he({kind:"wizard",target:$}),onOpenTool:$=>he({kind:$}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:w.filter($=>$.savedAt!==void 0&&(!$.owner||$.owner===r)).map($=>({id:$.id,name:$.name,version:$.version,updatedAt:$.updatedAt,versionFamilyId:$.versionFamilyId,versionNote:$.versionNote,preparedByName:$.preparedByName})),onLogout:J,onSwitchPlan:$=>{(async()=>{const ae=await ju($);ae!==void 0&&(n(ae),H(!0))})()},onNewPlan:$=>{(async()=>{const ae=r!==null?await ss(r):void 0,xe=await sf($.name,r??void 0,ae==null?void 0:ae.company,{version:$.version.trim()!==""?$.version.trim():"0.0",versionNote:$.usage,preparedByName:$.completedBy,saved:!0});T(await la()),n(xe),H(!0)})()},onDeletePlan:($,ae)=>(async()=>{if(!await A2(r??"",ae))return!1;const $e=(e==null?void 0:e.id)===$;await gE($);const en=await la();if(T(en),$e){const re=en.filter(rn=>rn.savedAt!==void 0&&(!rn.owner||rn.owner===r))[0]??await sf(v(g.brand,_),r??void 0,E!==void 0&&E!==""?E:void 0);n(re)}return!0})(),mediaHasVideo:ce,onPlayVideo:ve,mediaHasHandout:ce.handouts,onOpenHandout:X,onOpenAdmin:()=>he({kind:"admin"}),onOpenReport:$=>he({kind:"reporting",section:$}),disclaimer:Ye})}typeof document<"u"&&F3(G3,document);const F2=document.getElementById("root");if(F2===null)throw new Error("main: #root is missing from index.html");I3.createRoot(F2).render(u.jsx(q.StrictMode,{children:u.jsx(C5,{})}));
