var tx=Object.defineProperty;var ax=(e,n,t)=>n in e?tx(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var xi=(e,n,t)=>ax(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var Sm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function rx(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Yv={exports:{}},fc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ix=Symbol.for("react.transitional.element"),lx=Symbol.for("react.fragment");function qv(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:ix,type:e,key:a,ref:n!==void 0?n:null,props:t}}fc.Fragment=lx;fc.jsx=qv;fc.jsxs=qv;Yv.exports=fc;var u=Yv.exports,Pv={exports:{}},Ne={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _h=Symbol.for("react.transitional.element"),sx=Symbol.for("react.portal"),ox=Symbol.for("react.fragment"),ux=Symbol.for("react.strict_mode"),cx=Symbol.for("react.profiler"),dx=Symbol.for("react.consumer"),fx=Symbol.for("react.context"),hx=Symbol.for("react.forward_ref"),mx=Symbol.for("react.suspense"),px=Symbol.for("react.memo"),Kv=Symbol.for("react.lazy"),vx=Symbol.for("react.activity"),yx=Symbol.for("react.view_transition"),wm=Symbol.iterator;function gx(e){return e===null||typeof e!="object"?null:(e=wm&&e[wm]||e["@@iterator"],typeof e=="function"?e:null)}var $v={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Vv=Object.assign,Gv={};function yl(e,n,t){this.props=e,this.context=n,this.refs=Gv,this.updater=t||$v}yl.prototype.isReactComponent={};yl.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};yl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Iv(){}Iv.prototype=yl.prototype;function Nh(e,n,t){this.props=e,this.context=n,this.refs=Gv,this.updater=t||$v}var jh=Nh.prototype=new Iv;jh.constructor=Nh;Vv(jh,yl.prototype);jh.isPureReactComponent=!0;var Tm=Array.isArray;function uf(){}var un={H:null,A:null,T:null,S:null},Qv=Object.prototype.hasOwnProperty;function Oh(e,n,t){var a=t.ref;return{$$typeof:_h,type:e,key:n,ref:a!==void 0?a:null,props:t}}function bx(e,n){return Oh(e.type,n,e.props)}function Ah(e){return typeof e=="object"&&e!==null&&e.$$typeof===_h}function xx(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Em=/\/+/g;function xd(e,n){return typeof e=="object"&&e!==null&&e.key!=null?xx(""+e.key):n.toString(36)}function Sx(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(uf,uf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Ci(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case _h:case sx:o=!0;break;case Kv:return o=e._init,Ci(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+xd(e,0):a,Tm(r)?(t="",o!=null&&(t=o.replace(Em,"$&/")+"/"),Ci(r,n,t,"",function(v){return v})):r!=null&&(Ah(r)&&(r=bx(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Em,"$&/")+"/")+o)),n.push(r)),1;o=0;var d=a===""?".":a+":";if(Tm(e))for(var m=0;m<e.length;m++)a=e[m],i=d+xd(a,m),o+=Ci(a,n,t,i,r);else if(m=gx(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,i=d+xd(a,m++),o+=Ci(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Ci(Sx(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function jo(e,n,t){if(e==null)return e;var a=[],r=0;return Ci(e,a,"","",function(i){return n.call(t,i,r++)}),a}function wx(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var zm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Zv(e){var n=un.T,t={};t.types=n!==null?n.types:null,un.T=t;try{var a=e(),r=un.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(uf,zm)}catch(i){zm(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),un.T=n}}function Xv(e){var n=un.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Zv(Xv.bind(null,e))}var Tx={map:jo,forEach:function(e,n,t){jo(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return jo(e,function(){n++}),n},toArray:function(e){return jo(e,function(n){return n})||[]},only:function(e){if(!Ah(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ne.Activity=vx;Ne.Children=Tx;Ne.Component=yl;Ne.Fragment=ox;Ne.Profiler=cx;Ne.PureComponent=Nh;Ne.StrictMode=ux;Ne.Suspense=mx;Ne.ViewTransition=yx;Ne.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=un;Ne.__COMPILER_RUNTIME={__proto__:null,c:function(e){return un.H.useMemoCache(e)}};Ne.addTransitionType=Xv;Ne.cache=function(e){return function(){return e.apply(null,arguments)}};Ne.cacheSignal=function(){return null};Ne.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Vv({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!Qv.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var o=Array(i),d=0;d<i;d++)o[d]=arguments[d+2];a.children=o}return Oh(e.type,r,a)};Ne.createContext=function(e){return e={$$typeof:fx,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:dx,_context:e},e};Ne.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Qv.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var d=Array(o),m=0;m<o;m++)d[m]=arguments[m+2];r.children=d}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return Oh(e,i,r)};Ne.createRef=function(){return{current:null}};Ne.forwardRef=function(e){return{$$typeof:hx,render:e}};Ne.isValidElement=Ah;Ne.lazy=function(e){return{$$typeof:Kv,_payload:{_status:-1,_result:e},_init:wx}};Ne.memo=function(e,n){return{$$typeof:px,type:e,compare:n===void 0?null:n}};Ne.startTransition=Zv;Ne.unstable_useCacheRefresh=function(){return un.H.useCacheRefresh()};Ne.use=function(e){return un.H.use(e)};Ne.useActionState=function(e,n,t){return un.H.useActionState(e,n,t)};Ne.useCallback=function(e,n){return un.H.useCallback(e,n)};Ne.useContext=function(e){return un.H.useContext(e)};Ne.useDebugValue=function(){};Ne.useDeferredValue=function(e,n){return un.H.useDeferredValue(e,n)};Ne.useEffect=function(e,n){return un.H.useEffect(e,n)};Ne.useEffectEvent=function(e){return un.H.useEffectEvent(e)};Ne.useId=function(){return un.H.useId()};Ne.useImperativeHandle=function(e,n,t){return un.H.useImperativeHandle(e,n,t)};Ne.useInsertionEffect=function(e,n){return un.H.useInsertionEffect(e,n)};Ne.useLayoutEffect=function(e,n){return un.H.useLayoutEffect(e,n)};Ne.useMemo=function(e,n){return un.H.useMemo(e,n)};Ne.useOptimistic=function(e,n){return un.H.useOptimistic(e,n)};Ne.useReducer=function(e,n,t){return un.H.useReducer(e,n,t)};Ne.useRef=function(e){return un.H.useRef(e)};Ne.useState=function(e){return un.H.useState(e)};Ne.useSyncExternalStore=function(e,n,t){return un.H.useSyncExternalStore(e,n,t)};Ne.useTransition=function(){return un.H.useTransition()};Ne.version="19.3.1";Pv.exports=Ne;var q=Pv.exports,Fv={exports:{}},hc={},Wv={exports:{}},Jv={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(te,ye){var X=te.length;te.push(ye);e:for(;0<X;){var de=X-1>>>1,$=te[de];if(0<r($,ye))te[de]=ye,te[X]=$,X=de;else break e}}function t(te){return te.length===0?null:te[0]}function a(te){if(te.length===0)return null;var ye=te[0],X=te.pop();if(X!==ye){te[0]=X;e:for(var de=0,$=te.length,re=$>>>1;de<re;){var xe=2*(de+1)-1,Ke=te[xe],nn=xe+1,Ze=te[nn];if(0>r(Ke,X))nn<$&&0>r(Ze,Ke)?(te[de]=Ze,te[nn]=X,de=nn):(te[de]=Ke,te[xe]=X,de=xe);else if(nn<$&&0>r(Ze,X))te[de]=Ze,te[nn]=X,de=nn;else break e}}return ye}function r(te,ye){var X=te.sortIndex-ye.sortIndex;return X!==0?X:te.id-ye.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,d=o.now();e.unstable_now=function(){return o.now()-d}}var m=[],v=[],b=1,T=null,S=3,w=!1,E=!1,O=!1,H=!1,N=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;function D(te){for(var ye=t(v);ye!==null;){if(ye.callback===null)a(v);else if(ye.startTime<=te)a(v),ye.sortIndex=ye.expirationTime,n(m,ye);else break;ye=t(v)}}function V(te){if(O=!1,D(te),!E)if(t(m)!==null)E=!0,W||(W=!0,Me());else{var ye=t(v);ye!==null&&fn(V,ye.startTime-te)}}var W=!1,ee=-1,ae=5,me=-1;function ce(){return H?!0:!(e.unstable_now()-me<ae)}function Ve(){if(H=!1,W){var te=e.unstable_now();me=te;var ye=!0;try{e:{E=!1,O&&(O=!1,_(ee),ee=-1),w=!0;var X=S;try{n:{for(D(te),T=t(m);T!==null&&!(T.expirationTime>te&&ce());){var de=T.callback;if(typeof de=="function"){T.callback=null,S=T.priorityLevel;var $=de(T.expirationTime<=te);if(te=e.unstable_now(),typeof $=="function"){T.callback=$,D(te),ye=!0;break n}T===t(m)&&a(m),D(te)}else a(m);T=t(m)}if(T!==null)ye=!0;else{var re=t(v);re!==null&&fn(V,re.startTime-te),ye=!1}}break e}finally{T=null,S=X,w=!1}ye=void 0}}finally{ye?Me():W=!1}}}var Me;if(typeof A=="function")Me=function(){A(Ve)};else if(typeof MessageChannel<"u"){var dn=new MessageChannel,Le=dn.port2;dn.port1.onmessage=Ve,Me=function(){Le.postMessage(null)}}else Me=function(){N(Ve,0)};function fn(te,ye){ee=N(function(){te(e.unstable_now())},ye)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(te){te.callback=null},e.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ae=0<te?Math.floor(1e3/te):5},e.unstable_getCurrentPriorityLevel=function(){return S},e.unstable_next=function(te){switch(S){case 1:case 2:case 3:var ye=3;break;default:ye=S}var X=S;S=ye;try{return te()}finally{S=X}},e.unstable_requestPaint=function(){H=!0},e.unstable_runWithPriority=function(te,ye){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var X=S;S=te;try{return ye()}finally{S=X}},e.unstable_scheduleCallback=function(te,ye,X){var de=e.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?de+X:de):X=de,te){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=X+$,te={id:b++,callback:ye,priorityLevel:te,startTime:X,expirationTime:$,sortIndex:-1},X>de?(te.sortIndex=X,n(v,te),t(m)===null&&te===t(v)&&(O?(_(ee),ee=-1):O=!0,fn(V,X-de))):(te.sortIndex=$,n(m,te),E||w||(E=!0,W||(W=!0,Me()))),te},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(te){var ye=S;return function(){var X=S;S=ye;try{return te.apply(this,arguments)}finally{S=X}}}})(Jv);Wv.exports=Jv;var Ex=Wv.exports,ey={exports:{}},Xn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zx=q;function ny(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ia(){}var rt={d:{f:Ia,r:function(){throw Error(ny(522))},D:Ia,C:Ia,L:Ia,m:Ia,X:Ia,S:Ia,M:Ia},p:0,findDOMNode:null},Cx=Symbol.for("react.portal"),_x=Symbol.for("react.recoverable"),Cm=Symbol.for("react.optimistic_key");function Nx(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Cx,key:a==null?null:a===Cm?Cm:""+a,children:e,containerInfo:n,implementation:t}}var rs=zx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function mc(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Xn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=rt;Xn.browser=function(e){return{$$typeof:_x,_reason:e}};Xn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(ny(299));return Nx(e,n,null,t)};Xn.flushSync=function(e){var n=rs.T,t=rt.p;try{if(rs.T=null,rt.p=2,e)return e()}finally{rs.T=n,rt.p=t,rt.d.f()}};Xn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,rt.d.C(e,n))};Xn.prefetchDNS=function(e){typeof e=="string"&&rt.d.D(e)};Xn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=mc(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?rt.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&rt.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Xn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=mc(n.as,n.crossOrigin);rt.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&rt.d.M(e)};Xn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=mc(t,n.crossOrigin);rt.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Xn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=mc(n.as,n.crossOrigin);rt.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else rt.d.m(e)};Xn.requestFormReset=function(e){rt.d.r(e)};Xn.unstable_batchedUpdates=function(e,n){return e(n)};Xn.useFormState=function(e,n,t){return rs.H.useFormState(e,n,t)};Xn.useFormStatus=function(){return rs.H.useHostTransitionStatus()};Xn.version="19.3.1";function ty(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ty)}catch(e){console.error(e)}}ty(),ey.exports=Xn;var jx=ey.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var On=Ex,ay=q,Ox=jx;function G(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ry(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ls(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function iy(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function ly(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function _m(e){if(Ls(e)!==e)throw Error(G(188))}function Ax(e){var n=e.alternate;if(!n){if(n=Ls(e),n===null)throw Error(G(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return _m(r),e;if(i===a)return _m(r),n;i=i.sibling}throw Error(G(188))}if(t.return!==a.return)t=r,a=i;else{for(var o=!1,d=r.child;d;){if(d===t){o=!0,t=r,a=i;break}if(d===a){o=!0,a=r,t=i;break}d=d.sibling}if(!o){for(d=i.child;d;){if(d===t){o=!0,t=i,a=r;break}if(d===a){o=!0,a=i,t=r;break}d=d.sibling}if(!o)throw Error(G(189))}}if(t.alternate!==a)throw Error(G(190))}if(t.tag!==3)throw Error(G(188));return t.stateNode.current===t?e:n}function sy(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=sy(e),n!==null)return n;e=e.sibling}return null}function mt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&mt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function ui(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Nm(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function oy(e){var n=[null,null],t=ui(e);return t===null||uy(n,e,t.child,{foundSelf:!1}),n}function uy(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&uy(e,n,t.child,a))return!0;t=t.sibling}return!1}function jn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(G(559))}}var Ai=null,cf=null;function Dx(e,n,t){return e===t?!0:e===n?(Ai=e,!0):!1}function Rx(e,n,t){return e===t?(cf=e,!1):e===n?(cf!==null&&(Ai=e),!0):!1}function jm(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function df(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var an=Object.assign,Mx=Symbol.for("react.element"),Oo=Symbol.for("react.transitional.element"),Xl=Symbol.for("react.portal"),Di=Symbol.for("react.fragment"),cy=Symbol.for("react.strict_mode"),ff=Symbol.for("react.profiler"),dy=Symbol.for("react.consumer"),oa=Symbol.for("react.context"),Dh=Symbol.for("react.forward_ref"),hf=Symbol.for("react.suspense"),mf=Symbol.for("react.suspense_list"),Rh=Symbol.for("react.memo"),Fa=Symbol.for("react.lazy"),pf=Symbol.for("react.activity"),Bx=Symbol.for("react.legacy_hidden"),Ux=Symbol.for("react.memo_cache_sentinel"),vf=Symbol.for("react.view_transition"),Hx=Symbol.for("react.recoverable"),Om=Symbol.iterator;function kl(e){return e===null||typeof e!="object"?null:(e=Om&&e[Om]||e["@@iterator"],typeof e=="function"?e:null)}var Lx=Symbol.for("react.client.reference");function yf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Lx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Di:return"Fragment";case ff:return"Profiler";case cy:return"StrictMode";case hf:return"Suspense";case mf:return"SuspenseList";case pf:return"Activity";case vf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Xl:return"Portal";case oa:return e.displayName||"Context";case dy:return(e._context.displayName||"Context")+".Consumer";case Dh:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Rh:return n=e.displayName||null,n!==null?n:yf(e.type)||"Memo";case Fa:n=e._payload,e=e._init;try{return yf(e(n))}catch{}}return null}var Fl=Array.isArray,Ce=ay.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ie=Ox.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Vr={pending:!1,data:null,method:null,action:null},gf=[],Ri=-1;function pa(e){return{current:e}}function Pn(e){0>Ri||(e.current=gf[Ri],gf[Ri]=null,Ri--)}function cn(e,n){Ri++,gf[Ri]=e.current,e.current=n}var fa=pa(null),xs=pa(null),lr=pa(null),Nu=pa(null);function ju(e,n){switch(cn(lr,n),cn(xs,e),cn(fa,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Kp(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Kp(n),e=Rg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Pn(fa),cn(fa,e)}function nl(){Pn(fa),Pn(xs),Pn(lr)}function bf(e){var n=e.memoizedState;n!==null&&(dl._currentValue=n.memoizedState,cn(Nu,e)),n=fa.current;var t=Rg(n,e.type);n!==t&&(cn(xs,e),cn(fa,t))}function Ou(e){xs.current===e&&(Pn(fa),Pn(xs)),Nu.current===e&&(Pn(Nu),dl._currentValue=Vr)}var Sd,Am;function Za(e){if(Sd===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Sd=n&&n[1]||"",Am=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Sd+e+Am}var wd=!1;function Td(e,n){if(!e||wd)return"";wd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var T=function(){throw Error()};if(Object.defineProperty(T.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(T,[])}catch(E){var S=E}Reflect.construct(e,[],T)}else{try{T.call()}catch(E){S=E}T=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),T=!0,new e}finally{T&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(E){S=E}(T=e())&&typeof T.catch=="function"&&T.catch(function(){})}}catch(E){if(E&&S&&typeof E.stack=="string")return[E.stack,S.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],d=i[1];if(o&&d){var m=o.split(`
`),v=d.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<v.length&&!v[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===v.length)for(a=m.length-1,r=v.length-1;1<=a&&0<=r&&m[a]!==v[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==v[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==v[r]){var b=`
`+m[a].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=a&&0<=r);break}}}finally{wd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Za(t):""}function kx(e,n){switch(e.tag){case 26:case 27:case 5:return Za(e.type);case 16:return Za("Lazy");case 13:return e.child!==n&&n!==null?Za("Suspense Fallback"):Za("Suspense");case 19:return Za("SuspenseList");case 0:case 15:return Td(e.type,!1);case 11:return Td(e.type.render,!1);case 1:return Td(e.type,!0);case 31:return Za("Activity");case 30:return Za("ViewTransition");default:return""}}function Dm(e){try{var n="",t=null;do n+=kx(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var xf=Object.prototype.hasOwnProperty,Mh=On.unstable_scheduleCallback,Ed=On.unstable_cancelCallback,Yx=On.unstable_shouldYield,qx=On.unstable_requestPaint,Ct=On.unstable_now,Px=On.unstable_getCurrentPriorityLevel,fy=On.unstable_ImmediatePriority,hy=On.unstable_UserBlockingPriority,Au=On.unstable_NormalPriority,Kx=On.unstable_LowPriority,my=On.unstable_IdlePriority,$x=On.log,Vx=On.unstable_setDisableYieldValue,ks=null,_t=null;function er(e){if(typeof $x=="function"&&Vx(e),_t&&typeof _t.setStrictMode=="function")try{_t.setStrictMode(ks,e)}catch{}}var Nt=Math.clz32?Math.clz32:Qx,Gx=Math.log,Ix=Math.LN2;function Qx(e){return e>>>=0,e===0?32:31-(Gx(e)/Ix|0)|0}var Ao=256,Do=262144,Ro=4194304;function Lr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pc(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var d=a&134217727;return d!==0?(a=d&~i,a!==0?r=Lr(a):(o&=d,o!==0?r=Lr(o):t||(t=d&~e,t!==0&&(r=Lr(t))))):(d=a&~i,d!==0?r=Lr(d):o!==0?r=Lr(o):t||(t=a&~e,t!==0&&(r=Lr(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function Ys(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function py(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Nt(t),r=1<<a;n|=e[a],t&=~r}return n}function Zx(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vy(){var e=Ro;return Ro<<=1,!(Ro&62914560)&&(Ro=4194304),e}function zd(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function qs(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Xx(e,n,t,a,r,i){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var d=e.entanglements,m=e.expirationTimes,v=e.hiddenUpdates;for(t=o&~t;0<t;){var b=31-Nt(t),T=1<<b;d[b]=0,m[b]=-1;var S=v[b];if(S!==null)for(v[b]=null,b=0;b<S.length;b++){var w=S[b];w!==null&&(w.lane&=-536870913)}t&=~T}a!==0&&yy(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~n))}function yy(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Nt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function gy(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Nt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function by(e,n){var t=n&-n;return t=t&42?1:Bh(t),t&(e.suspendedLanes|n)?0:t}function Bh(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Uh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function xy(){var e=Ie.p;return e!==0?e:(e=window.event,e===void 0?32:e2(e.type))}function Rm(e,n){var t=Ie.p;try{return Ie.p=e,n()}finally{Ie.p=t}}var Ua=Math.random().toString(36).slice(2),Yn="__reactFiber$"+Ua,pt="__reactProps$"+Ua,gl="__reactContainer$"+Ua,Mm="__reactEvents$"+Ua,Fx="__reactListeners$"+Ua,Wx="__reactHandles$"+Ua,Bm="__reactResources$"+Ua,Ps="__reactMarker$"+Ua,Du="__reactLoad$"+Ua;function vc(e){delete e[Yn],delete e[pt],delete e[Fx],delete e[Wx]}function qr(e){var n;if(n=e[Yn])return n;for(var t=e.parentNode;t;){if(n=t[gl]||t[Yn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Fp(e);e!==null;){if(t=e[Yn])return t;e=Fp(e)}return n}e=t,t=e.parentNode}return null}function bl(e){if(e=e[Yn]||e[gl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Wl(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(G(33))}function Vi(e){var n=e[Bm];return n||(n=e[Bm]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Mn(e){e[Ps]=!0}function Sy(e){e[Du]=void 0}var wy=new Set,Ty={};function ci(e,n){tl(e,n),tl(e+"Capture",n)}function tl(e,n){for(Ty[e]=n,e=0;e<n.length;e++)wy.add(n[e])}var Jx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Um={},Hm={};function eS(e){return xf.call(Hm,e)?!0:xf.call(Um,e)?!1:Jx.test(e)?Hm[e]=!0:(Um[e]=!0,!1)}var $e=!1;function Lm(){var e=$e;return $e=!1,e}function eu(e,n,t){if(eS(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Mo(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function wa(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function wt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ey(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function nS(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Sf(e){if(!e._valueTracker){var n=Ey(e)?"checked":"value";e._valueTracker=nS(e,n,""+e[n])}}function zy(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=Ey(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var tS=/[\n"\\]/g;function kt(e){return e.replace(tS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function wf(e,n,t,a,r,i,o,d){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+wt(n)):e.value!==""+wt(n)&&(e.value=""+wt(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?Cd(e,wt(e.value)):Cd(e,wt(n)):t!=null?Cd(e,wt(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?e.name=""+wt(d):e.removeAttribute("name")}function Cy(e,n,t,a,r,i,o,d){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){Sf(e);return}t=t!=null?""+wt(t):"",n=n!=null?""+wt(n):t,d||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=d?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),Sf(e)}function Cd(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function Gi(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+wt(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function _y(e,n,t){if(n!=null&&(n=""+wt(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+wt(t):""}function Ny(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(G(92));if(Fl(a)){if(1<a.length)throw Error(G(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=wt(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Sf(e)}function al(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var aS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function km(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||aS.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function jy(e,n,t){if(n!=null&&typeof n!="object")throw Error(G(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",$e=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(km(e,r,a),$e=!0)}else for(var i in n)n.hasOwnProperty(i)&&km(e,i,n[i])}function Hh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var rS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nu(e){return iS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ua(){}var Tf=null;function Lh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mi=null,Ii=null;function Ym(e){var n=bl(e);if(n&&(e=n.stateNode)){var t=e[pt]||null;e:switch(e=n.stateNode,n.type){case"input":if(wf(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+kt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[pt]||null;if(!r)throw Error(G(90));wf(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&zy(a)}break e;case"textarea":_y(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&Gi(e,!!t.multiple,n,!1)}}}var _d=!1;function Oy(e,n,t){if(_d)return e(n,t);_d=!0;try{var a=e(n);return a}finally{if(_d=!1,(Mi!==null||Ii!==null)&&(Oc(),Mi&&(n=Mi,e=Ii,Ii=Mi=null,Ym(n),e)))for(n=0;n<e.length;n++)Ym(e[n])}}function Ss(e,n){var t=e.stateNode;if(t===null)return null;var a=t[pt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(G(231,n,typeof t));return t}var Oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ef=!1;if(Oa)try{var Yl={};Object.defineProperty(Yl,"passive",{get:function(){Ef=!0}}),window.addEventListener("test",Yl,Yl),window.removeEventListener("test",Yl,Yl)}catch{Ef=!1}var nr=null,kh=null,tu=null;function Ay(){if(tu)return tu;var e,n=kh,t=n.length,a,r="value"in nr?nr.value:nr.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[i-a];a++);return tu=r.slice(e,1<a?1-a:void 0)}function au(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Bo(){return!0}function qm(){return!1}function it(e){function n(t,a,r,i,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var d in e)e.hasOwnProperty(d)&&(t=e[d],this[d]=t?t(i):i[d]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Bo:qm,this.isPropagationStopped=qm,this}return an(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Bo)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Bo)},persist:function(){},isPersistent:Bo}),n}var Tr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yc=it(Tr),Ks=an({},Tr,{view:0,detail:0}),lS=it(Ks),Nd,jd,ql,gc=an({},Ks,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ql&&(ql&&e.type==="mousemove"?(Nd=e.screenX-ql.screenX,jd=e.screenY-ql.screenY):jd=Nd=0,ql=e),Nd)},movementY:function(e){return"movementY"in e?e.movementY:jd}}),Pm=it(gc),sS=an({},gc,{dataTransfer:0}),oS=it(sS),uS=an({},Ks,{relatedTarget:0}),Od=it(uS),cS=an({},Tr,{animationName:0,elapsedTime:0,pseudoElement:0}),dS=it(cS),fS=an({},Tr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),hS=it(fS),mS=an({},Tr,{data:0}),Km=it(mS),pS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},yS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=yS[e])?!!n[e]:!1}function Yh(){return gS}var bS=an({},Ks,{key:function(e){if(e.key){var n=pS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=au(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?vS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yh,charCode:function(e){return e.type==="keypress"?au(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?au(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),xS=it(bS),SS=an({},gc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$m=it(SS),wS=an({},Tr,{submitter:0}),TS=it(wS),ES=an({},Ks,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yh}),zS=it(ES),CS=an({},Tr,{propertyName:0,elapsedTime:0,pseudoElement:0}),_S=it(CS),NS=an({},gc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),jS=it(NS),OS=an({},Tr,{newState:0,oldState:0,source:0}),AS=it(OS),DS=[9,13,27,32],qh=Oa&&"CompositionEvent"in window,is=null;Oa&&"documentMode"in document&&(is=document.documentMode);var RS=Oa&&"TextEvent"in window&&!is,Dy=Oa&&(!qh||is&&8<is&&11>=is),Vm=" ",Gm=!1;function Ry(e,n){switch(e){case"keyup":return DS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function My(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Bi=!1;function MS(e,n){switch(e){case"compositionend":return My(n);case"keypress":return n.which!==32?null:(Gm=!0,Vm);case"textInput":return e=n.data,e===Vm&&Gm?null:e;default:return null}}function BS(e,n){if(Bi)return e==="compositionend"||!qh&&Ry(e,n)?(e=Ay(),tu=kh=nr=null,Bi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Dy&&n.locale!=="ko"?null:n.data;default:return null}}var US={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!US[e.type]:n==="textarea"}function By(e,n,t,a){Mi?Ii?Ii.push(a):Ii=[a]:Mi=a,n=ec(n,"onChange"),0<n.length&&(t=new yc("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var ls=null,ws=null;function HS(e){Og(e,0)}function bc(e){var n=Wl(e);if(zy(n))return e}function Qm(e,n){if(e==="change")return n}var Uy=!1;if(Oa){var Ad;if(Oa){var Dd="oninput"in document;if(!Dd){var Zm=document.createElement("div");Zm.setAttribute("oninput","return;"),Dd=typeof Zm.oninput=="function"}Ad=Dd}else Ad=!1;Uy=Ad&&(!document.documentMode||9<document.documentMode)}function Xm(){ls&&(ls.detachEvent("onpropertychange",Hy),ws=ls=null)}function Hy(e){if(e.propertyName==="value"&&bc(ws)){var n=[];By(n,ws,e,Lh(e)),Oy(HS,n)}}function LS(e,n,t){e==="focusin"?(Xm(),ls=n,ws=t,ls.attachEvent("onpropertychange",Hy)):e==="focusout"&&Xm()}function kS(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return bc(ws)}function YS(e,n){if(e==="click")return bc(n)}function qS(e,n){if(e==="input"||e==="change")return bc(n)}function PS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Ot=typeof Object.is=="function"?Object.is:PS;function Ts(e,n){if(Ot(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!xf.call(n,r)||!Ot(e[r],n[r]))return!1}return!0}function zf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fm(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wm(e,n){var t=Fm(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Fm(t)}}function Ly(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Ly(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function ky(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=zf(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=zf(e.document)}return n}function Ph(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var KS=Oa&&"documentMode"in document&&11>=document.documentMode,Ui=null,Cf=null,ss=null,_f=!1;function Jm(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_f||Ui==null||Ui!==zf(a)||(a=Ui,"selectionStart"in a&&Ph(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ss&&Ts(ss,a)||(ss=a,a=ec(Cf,"onSelect"),0<a.length&&(n=new yc("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Ui)))}function Mr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Hi={animationend:Mr("Animation","AnimationEnd"),animationiteration:Mr("Animation","AnimationIteration"),animationstart:Mr("Animation","AnimationStart"),transitionrun:Mr("Transition","TransitionRun"),transitionstart:Mr("Transition","TransitionStart"),transitioncancel:Mr("Transition","TransitionCancel"),transitionend:Mr("Transition","TransitionEnd")},Rd={},Yy={};Oa&&(Yy=document.createElement("div").style,"AnimationEvent"in window||(delete Hi.animationend.animation,delete Hi.animationiteration.animation,delete Hi.animationstart.animation),"TransitionEvent"in window||delete Hi.transitionend.transition);function di(e){if(Rd[e])return Rd[e];if(!Hi[e])return e;var n=Hi[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Yy)return Rd[e]=n[t];return e}var qy=di("animationend"),Py=di("animationiteration"),Ky=di("animationstart"),$S=di("transitionrun"),VS=di("transitionstart"),GS=di("transitioncancel"),$y=di("transitionend"),Vy=new Map,Nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nf.push("scrollEnd");function Wt(e,n){Vy.set(e,n),ci(n,[e])}var IS=0;function Aa(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Ft.identifierPrefix;var t=IS++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function ep(e){if(e==null||typeof e=="string")return e;var n=null,t=el;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Ha(e,n){return e=ep(e),n=ep(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Ru=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ut=[],Li=0,Kh=0;function xc(){for(var e=Li,n=Kh=Li=0;n<e;){var t=Ut[n];Ut[n++]=null;var a=Ut[n];Ut[n++]=null;var r=Ut[n];Ut[n++]=null;var i=Ut[n];if(Ut[n++]=null,a!==null&&r!==null){var o=a.pending;o===null?r.next=r:(r.next=o.next,o.next=r),a.pending=r}i!==0&&Gy(t,r,i)}}function Sc(e,n,t,a){Ut[Li++]=e,Ut[Li++]=n,Ut[Li++]=t,Ut[Li++]=a,Kh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function $h(e,n,t,a){return Sc(e,n,t,a),Mu(e)}function fi(e,n){return Sc(e,null,null,n),Mu(e)}function Gy(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-Nt(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function Mu(e){if(50<ys)throw ys=0,hu=null,Error(G(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ki={};function QS(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ft(e,n,t,a){return new QS(e,n,t,a)}function Vh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Na(e,n){var t=e.alternate;return t===null?(t=ft(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Iy(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function ru(e,n,t,a,r,i){var o=0;if(a=e,typeof a=="function")Vh(a)&&(o=1);else if(typeof a=="string")o=w3(e,t,fa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case pf:return e=ft(31,t,n,r),e.elementType=pf,e.lanes=i,e;case Di:return Gr(t.children,r,i,n);case cy:o=8,r|=24;break;case ff:return e=ft(12,t,n,r|2),e.elementType=ff,e.lanes=i,e;case hf:return e=ft(13,t,n,r),e.elementType=hf,e.lanes=i,e;case mf:return e=ft(19,t,n,r),e.elementType=mf,e.lanes=i,e;case Bx:case vf:return e=r|32,e=ft(30,t,n,e),e.elementType=vf,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case oa:o=10;break e;case dy:o=9;break e;case Dh:o=11;break e;case Rh:o=14;break e;case Fa:o=16,a=null;break e}o=29,t=Error(G(130,e===null?"null":typeof e,"")),a=null}return n=ft(o,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Gr(e,n,t,a){return e=ft(7,e,a,n),e.lanes=t,e}function Md(e,n,t){return e=ft(6,e,null,n),e.lanes=t,e}function Qy(e){var n=ft(18,null,null,0);return n.stateNode=e,n}function Bd(e,n,t){return n=ft(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var np=new WeakMap;function Yt(e,n){if(typeof e=="object"&&e!==null){var t=np.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Dm(n)},np.set(e,n),n)}return{value:e,source:n,stack:Dm(n)}}var Yi=[],qi=0,Bu=null,Es=0,Ht=[],Lt=0,vr=null,ca=1,da="";function za(e,n){Yi[qi++]=Es,Yi[qi++]=Bu,Bu=e,Es=n}function Zy(e,n,t){Ht[Lt++]=ca,Ht[Lt++]=da,Ht[Lt++]=vr,vr=e;var a=ca;e=da;var r=32-Nt(a)-1;a&=~(1<<r),t+=1;var i=32-Nt(n)+r;if(30<i){var o=r-r%5;i=(a&(1<<o)-1).toString(32),a>>=o,r-=o,ca=1<<32-Nt(n)+r|t<<r|a,da=i+e}else ca=1<<i|t<<r|a,da=e}function wc(e){e.return!==null&&(za(e,1),Zy(e,1,0))}function Gh(e){for(;e===Bu;)Bu=Yi[--qi],Yi[qi]=null,Es=Yi[--qi],Yi[qi]=null;for(;e===vr;)vr=Ht[--Lt],Ht[Lt]=null,da=Ht[--Lt],Ht[Lt]=null,ca=Ht[--Lt],Ht[Lt]=null}function Xy(e,n){Ht[Lt++]=ca,Ht[Lt++]=da,Ht[Lt++]=vr,ca=n.id,da=n.overflow,vr=e}var Bn=null,on=null,Re=!1,sr=null,qt=!1,jf=Error(G(519));function yr(e){var n=Error(G(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw zs(Yt(n,e)),jf}function tp(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Yn]=e,n[pt]=a,t){case"dialog":Ue("cancel",n),Ue("close",n);break;case"iframe":case"object":case"embed":Ue("load",n);break;case"video":case"audio":for(t=0;t<js.length;t++)Ue(js[t],n);break;case"source":Ue("error",n);break;case"img":case"image":case"link":Ue("error",n),Ue("load",n);break;case"details":Ue("toggle",n);break;case"input":Ue("invalid",n),Cy(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ue("invalid",n);break;case"textarea":Ue("invalid",n),Ny(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||Dg(n.textContent,t)?(a.popover!=null&&(Ue("beforetoggle",n),Ue("toggle",n)),a.onScroll!=null&&Ue("scroll",n),a.onScrollEnd!=null&&Ue("scrollend",n),a.onClick!=null&&(n.onclick=ua),n=!0):n=!1,n||yr(e,!0)}function Uu(e){for(Bn=e.return;Bn;)switch(Bn.tag){case 5:case 31:case 13:qt=!1;return;case 27:case 3:qt=!0;return;default:Bn=Bn.return}}function Si(e){if(e!==Bn)return!1;if(!Re)return Uu(e),Re=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||hh(e.type,e.memoizedProps)),t=!t),t&&on&&yr(e),Uu(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(317));on=Xp(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(317));on=Xp(e)}else n===27?(n=on,Er(e.type)?(e=yh,yh=null,on=e):on=n):on=Bn?Pt(e.stateNode.nextSibling):null;return!0}function Jr(){on=Bn=null,Re=!1}function Ud(){var e=sr;return e!==null&&(ct===null?ct=e:ct.push.apply(ct,e),sr=null),e}function zs(e){sr===null?sr=[e]:sr.push(e)}var Of=pa(null),hi=null,Ca=null;function tr(e,n,t){cn(Of,n._currentValue),n._currentValue=t}function ja(e){e._currentValue=Of.current,Pn(Of)}function iu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function Af(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var d=i;i=r;for(var m=0;m<n.length;m++)if(d.context===n[m]){i.lanes|=t,d=i.alternate,d!==null&&(d.lanes|=t),iu(i.return,t,e),a||(o=null);break e}i=d.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(G(341));o.lanes|=t,i=o.alternate,i!==null&&(i.lanes|=t),iu(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),iu(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function ei(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(G(387));if(o=o.memoizedProps,o!==null){var d=r.type;Ot(r.pendingProps.value,o.value)||(e!==null?e.push(d):e=[d])}}else if(r===Nu.current){if(o=r.alternate,o===null)throw Error(G(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(dl):e=[dl])}r=r.return}return e!==null&&Af(n,e,t,a),n.flags|=262144,e!==null}function Hu(e){for(e=e.firstContext;e!==null;){if(!Ot(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ni(e){hi=e,Ca=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function qn(e){return Fy(hi,e)}function Uo(e,n){return hi===null&&ni(e),Fy(e,n)}function Fy(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Ca===null){if(e===null)throw Error(G(308));Ca=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ca=Ca.next=n;return t}var ZS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},XS=On.unstable_scheduleCallback,FS=On.unstable_NormalPriority,En={$$typeof:oa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ih(){return{controller:new ZS,data:new Map,refCount:0}}function $s(e){e.refCount--,e.refCount===0&&XS(FS,function(){e.controller.abort()})}function ap(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Jl=null;function WS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var os=null,Df=0,ti=0,Qi=null;function JS(e,n){if(os===null){var t=os=[];Df=0,ti=S0(),Qi={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Df++,n.then(rp,rp),n}function rp(){if(--Df===0&&(Jl=null,os!==null)){Qi!==null&&(Qi.status="fulfilled");var e=os;os=null,ti=0,Qi=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function ew(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var ip=Ce.S;Ce.S=function(e,n){if(pg=Ct(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&JS(e,n),Jl!==null)for(var t=ol;t!==null;)ap(t,Jl),t=t.next;if(t=e.types,t!==null){for(var a=ol;a!==null;)ap(a,t),a=a.next;if(ti!==0){a=Jl,a===null&&(a=Jl=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}ip!==null&&ip(e,n)};var Ir=pa(null);function Qh(){var e=Ir.current;return e!==null?e:tn.pooledCache}function lu(e,n){n===null?cn(Ir,Ir.current):cn(Ir,n.pool)}function Wy(){var e=Qh();return e===null?null:{parent:En._currentValue,pool:e}}var xl=Error(G(460)),Zh=Error(G(474)),Tc=Error(G(542)),Lu={then:function(){}};function lp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Jy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(ua,ua),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,op(e),e===void 0&&!("reason"in n)?Error(G(600)):e;default:if(typeof n.status=="string")n.then(ua,ua);else{if(e=tn,e!==null&&100<e.shellSuspendCounter)throw Error(G(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,op(e),e}throw Qr=n,xl}}function kr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Qr=t,xl):t}}var Qr=null;function sp(){if(Qr===null)throw Error(G(459));var e=Qr;return Qr=null,e}function op(e){if(e===xl||e===Tc)throw Error(G(483))}var Zi=null,Cs=0;function Ho(e){var n=Cs;return Cs+=1,Zi===null&&(Zi=[]),Jy(Zi,e,n)}function Qa(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Lo(e,n){throw n.$$typeof===Mx?Error(G(525)):(e=Object.prototype.toString.call(n),Error(G(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function e1(e){function n(N,_){if(e){var A=N.deletions;A===null?(N.deletions=[_],N.flags|=16):A.push(_)}}function t(N,_){if(!e)return null;for(;_!==null;)n(N,_),_=_.sibling;return null}function a(N){for(var _=new Map;N!==null;)N.key===null?_.set(N.index,N):_.set(N.key,N),N=N.sibling;return _}function r(N,_){return N=Na(N,_),N.index=0,N.sibling=null,N}function i(N,_,A){return N.index=A,e?(A=N.alternate,A!==null?(A=A.index,A<_?(N.flags|=2,_):A):(N.flags|=134217730,_)):(N.flags|=1048576,_)}function o(N){return e&&N.alternate===null&&(N.flags|=134217730),N}function d(N,_,A,D){return _===null||_.tag!==6?(_=Md(A,N.mode,D),_.return=N,_):(_=r(_,A),_.return=N,_)}function m(N,_,A,D){var V=A.type;return V===Di?(N=b(N,_,A.props.children,D,A.key),Qa(N,A),N):_!==null&&(_.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Fa&&kr(V)===_.type)?(_=r(_,A.props),Qa(_,A),_.return=N,_):(_=ru(A.type,A.key,A.props,null,N.mode,D),Qa(_,A),_.return=N,_)}function v(N,_,A,D){return _===null||_.tag!==4||_.stateNode.containerInfo!==A.containerInfo||_.stateNode.implementation!==A.implementation?(_=Bd(A,N.mode,D),_.return=N,_):(_=r(_,A.children||[]),_.return=N,_)}function b(N,_,A,D,V){return _===null||_.tag!==7?(_=Gr(A,N.mode,D,V),_.return=N,_):(_=r(_,A),_.return=N,_)}function T(N,_,A){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return _=Md(""+_,N.mode,A),_.return=N,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Oo:return A=ru(_.type,_.key,_.props,null,N.mode,A),Qa(A,_),A.return=N,A;case Xl:return _=Bd(_,N.mode,A),_.return=N,_;case Fa:return _=kr(_),T(N,_,A)}if(Fl(_)||kl(_))return _=Gr(_,N.mode,A,null),_.return=N,_;if(typeof _.then=="function")return T(N,Ho(_),A);if(_.$$typeof===oa)return T(N,Uo(N,_),A);Lo(N,_)}return null}function S(N,_,A,D){var V=_!==null?_.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return V!==null?null:d(N,_,""+A,D);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Oo:return A.key===V?m(N,_,A,D):null;case Xl:return A.key===V?v(N,_,A,D):null;case Fa:return A=kr(A),S(N,_,A,D)}if(Fl(A)||kl(A))return V!==null?null:b(N,_,A,D,null);if(typeof A.then=="function")return S(N,_,Ho(A),D);if(A.$$typeof===oa)return S(N,_,Uo(N,A),D);Lo(N,A)}return null}function w(N,_,A,D,V){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return N=N.get(A)||null,d(_,N,""+D,V);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Oo:return N=N.get(D.key===null?A:D.key)||null,m(_,N,D,V);case Xl:return N=N.get(D.key===null?A:D.key)||null,v(_,N,D,V);case Fa:return D=kr(D),w(N,_,A,D,V)}if(Fl(D)||kl(D))return N=N.get(A)||null,b(_,N,D,V,null);if(typeof D.then=="function")return w(N,_,A,Ho(D),V);if(D.$$typeof===oa)return w(N,_,A,Uo(_,D),V);Lo(_,D)}return null}function E(N,_,A,D){for(var V=null,W=null,ee=_,ae=_=0,me=null;ee!==null&&ae<A.length;ae++){ee.index>ae?(me=ee,ee=null):me=ee.sibling;var ce=S(N,ee,A[ae],D);if(ce===null){ee===null&&(ee=me);break}e&&ee&&ce.alternate===null&&n(N,ee),_=i(ce,_,ae),W===null?V=ce:W.sibling=ce,W=ce,ee=me}if(ae===A.length)return t(N,ee),Re&&za(N,ae),V;if(ee===null){for(;ae<A.length;ae++)ee=T(N,A[ae],D),ee!==null&&(_=i(ee,_,ae),W===null?V=ee:W.sibling=ee,W=ee);return Re&&za(N,ae),V}for(ee=a(ee);ae<A.length;ae++)me=w(ee,N,ae,A[ae],D),me!==null&&(e&&(ce=me.alternate,ce!==null&&ee.delete(ce.key===null?ae:ce.key)),_=i(me,_,ae),W===null?V=me:W.sibling=me,W=me);return e&&ee.forEach(function(Ve){return n(N,Ve)}),Re&&za(N,ae),V}function O(N,_,A,D){if(A==null)throw Error(G(151));for(var V=null,W=null,ee=_,ae=_=0,me=null,ce=A.next();ee!==null&&!ce.done;ae++,ce=A.next()){ee.index>ae?(me=ee,ee=null):me=ee.sibling;var Ve=S(N,ee,ce.value,D);if(Ve===null){ee===null&&(ee=me);break}e&&ee&&Ve.alternate===null&&n(N,ee),_=i(Ve,_,ae),W===null?V=Ve:W.sibling=Ve,W=Ve,ee=me}if(ce.done)return t(N,ee),Re&&za(N,ae),V;if(ee===null){for(;!ce.done;ae++,ce=A.next())ce=T(N,ce.value,D),ce!==null&&(_=i(ce,_,ae),W===null?V=ce:W.sibling=ce,W=ce);return Re&&za(N,ae),V}for(ee=a(ee);!ce.done;ae++,ce=A.next())ce=w(ee,N,ae,ce.value,D),ce!==null&&(e&&(me=ce.alternate,me!==null&&ee.delete(me.key===null?ae:me.key)),_=i(ce,_,ae),W===null?V=ce:W.sibling=ce,W=ce);return e&&ee.forEach(function(Me){return n(N,Me)}),Re&&za(N,ae),V}function H(N,_,A,D){if(typeof A=="object"&&A!==null&&A.type===Di&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case Oo:e:{for(var V=A.key;_!==null;){if(_.key===V){if(V=A.type,V===Di){if(_.tag===7){t(N,_.sibling),D=r(_,A.props.children),Qa(D,A),D.return=N,N=D;break e}}else if(_.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Fa&&kr(V)===_.type){t(N,_.sibling),D=r(_,A.props),Qa(D,A),D.return=N,N=D;break e}t(N,_);break}else n(N,_);_=_.sibling}A.type===Di?(D=Gr(A.props.children,N.mode,D,A.key),Qa(D,A),D.return=N,N=D):(D=ru(A.type,A.key,A.props,null,N.mode,D),Qa(D,A),D.return=N,N=D)}return o(N);case Xl:e:{for(V=A.key;_!==null;){if(_.key===V)if(_.tag===4&&_.stateNode.containerInfo===A.containerInfo&&_.stateNode.implementation===A.implementation){t(N,_.sibling),D=r(_,A.children||[]),D.return=N,N=D;break e}else{t(N,_);break}else n(N,_);_=_.sibling}D=Bd(A,N.mode,D),D.return=N,N=D}return o(N);case Fa:return A=kr(A),H(N,_,A,D)}if(Fl(A))return E(N,_,A,D);if(kl(A)){if(V=kl(A),typeof V!="function")throw Error(G(150));return A=V.call(A),O(N,_,A,D)}if(typeof A.then=="function")return H(N,_,Ho(A),D);if(A.$$typeof===oa)return H(N,_,Uo(N,A),D);Lo(N,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,_!==null&&_.tag===6?(t(N,_.sibling),D=r(_,A),D.return=N,N=D):(t(N,_),D=Md(A,N.mode,D),D.return=N,N=D),o(N)):t(N,_)}return function(N,_,A,D){try{Cs=0;var V=H(N,_,A,D);return Zi=null,V}catch(ee){if(ee===xl||ee===Tc)throw ee;var W=ft(29,ee,null,N.mode);return W.lanes=D,W.return=N,W}finally{}}}var ai=e1(!0),n1=e1(!1),Wa=!1;function Xh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function or(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ur(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ge&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=Mu(e),Gy(e,null,t),n}return Sc(e,a,n,t),Mu(e)}function us(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,gy(e,t)}}function Hd(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Mf=!1;function cs(){if(Mf){var e=Qi;if(e!==null)throw e}}function ds(e,n,t,a){Mf=!1;var r=e.updateQueue;Wa=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,d=r.shared.pending;if(d!==null){r.shared.pending=null;var m=d,v=m.next;m.next=null,o===null?i=v:o.next=v,o=m;var b=e.alternate;b!==null&&(b=b.updateQueue,d=b.lastBaseUpdate,d!==o&&(d===null?b.firstBaseUpdate=v:d.next=v,b.lastBaseUpdate=m))}if(i!==null){var T=r.baseState;o=0,b=v=m=null,d=i;do{var S=d.lane&-536870913,w=S!==d.lane;if(w?(Ye&S)===S:(a&S)===S){S!==0&&S===ti&&(Mf=!0),b!==null&&(b=b.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});e:{var E=e,O=d;S=n;var H=t;switch(O.tag){case 1:if(E=O.payload,typeof E=="function"){T=E.call(H,T,S);break e}T=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=O.payload,S=typeof E=="function"?E.call(H,T,S):E,S==null)break e;T=an({},T,S);break e;case 2:Wa=!0}}S=d.callback,S!==null&&(e.flags|=64,w&&(e.flags|=8192),w=r.callbacks,w===null?r.callbacks=[S]:w.push(S))}else w={lane:S,tag:d.tag,payload:d.payload,callback:d.callback,next:null},b===null?(v=b=w,m=T):b=b.next=w,o|=S;if(d=d.next,d===null){if(d=r.shared.pending,d===null)break;w=d,d=w.next,w.next=null,r.lastBaseUpdate=w,r.shared.pending=null}}while(!0);b===null&&(m=T),r.baseState=m,r.firstBaseUpdate=v,r.lastBaseUpdate=b,i===null&&(r.shared.lanes=0),xr|=o,e.lanes=o,e.memoizedState=T}}function t1(e,n){if(typeof e!="function")throw Error(G(191,e));e.call(n)}function a1(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)t1(t[e],n)}var gr=pa(null),ku=pa(0);function up(e,n){e=Ba,cn(ku,e),cn(gr,n),Ba=e|n.baseLanes}function Bf(){cn(ku,Ba),cn(gr,gr.current)}function Fh(){Ba=ku.current,Pn(gr),Pn(ku)}var Vn=pa(null),Zn=null;function cr(e){var n=e.alternate;cn(Kn,Kn.current&1),cn(Vn,e),Zn===null&&(n===null||gr.current!==null||n.memoizedState!==null)&&(Zn=e)}function Uf(e){cn(Kn,Kn.current),cn(Vn,e),Zn===null&&(Zn=e)}function r1(e){e.tag===22?(cn(Kn,Kn.current),cn(Vn,e),Zn===null&&(Zn=e)):dr()}function dr(){cn(Kn,Kn.current),cn(Vn,Vn.current)}function Tt(e){Pn(Vn),Zn===e&&(Zn=null),Pn(Kn)}var Kn=pa(0);function _s(e,n){cn(Vn,Vn.current),cn(Kn,n)}function Wh(e){Pn(Kn),Pn(Vn),Zn===e&&(Zn=null)}function Yu(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||vh(t)||z0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Da=0,je=null,en=null,Tn=null,qu=!1,Xi=!1,ri=!1,Pu=0,Ns=0,Fi=null,nw=0;function gn(){throw Error(G(321))}function Jh(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Ot(e[t],n[t]))return!1;return!0}function e0(e,n,t,a,r,i){return Da=i,je=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ce.H=e===null||e.memoizedState===null?B1:U1,ri=!1,i=t(a,r),ri=!1,Xi&&(i=l1(n,t,a,r)),i1(e),i}function i1(e){Ce.H=Ku;var n=en!==null&&en.next!==null;if(Da=0,Tn=en=je=null,qu=!1,Ns=0,Fi=null,n)throw Error(G(300));e===null||zn||(e=e.dependencies,e!==null&&Hu(e)&&(zn=!0))}function l1(e,n,t,a){je=e;var r=0;do{if(Xi&&(Fi=null),Ns=0,Xi=!1,25<=r)throw Error(G(301));if(r+=1,Tn=en=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Ce.H=uw,i=n(t,a)}while(Xi);return i}function tw(){var e=Ce.H,n=e.useState()[0];return n=typeof n.then=="function"?Vs(n):n,e=e.useState()[0],(en!==null?en.memoizedState:null)!==e&&(je.flags|=1024),n}function n0(){var e=Pu!==0;return Pu=0,e}function t0(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function a0(e){if(qu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}qu=!1}Da=0,Tn=en=je=null,Xi=!1,Ns=Pu=0,Fi=null}function tt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Tn===null?je.memoizedState=Tn=e:Tn=Tn.next=e,Tn}function wn(){if(en===null){var e=je.alternate;e=e!==null?e.memoizedState:null}else e=en.next;var n=Tn===null?je.memoizedState:Tn.next;if(n!==null)Tn=n,en=e;else{if(e===null)throw je.alternate===null?Error(G(467)):Error(G(310));en=e,e={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},Tn===null?je.memoizedState=Tn=e:Tn=Tn.next=e}return Tn}function Ec(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vs(e){var n=Ns;return Ns+=1,Fi===null&&(Fi=[]),e=Jy(Fi,e,n),n=je,(Tn===null?n.memoizedState:Tn.next)===null&&(n=n.alternate,Ce.H=n===null||n.memoizedState===null?B1:U1),e}function zc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Vs(e);if(e.$$typeof===Hx)return;if(e.$$typeof===oa)return qn(e)}throw Error(G(438,String(e)))}function r0(e){var n=null,t=je.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=je.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Ec(),je.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=Ux;return n.index++,t}function Ra(e,n){return typeof n=="function"?n(e):n}function su(e){var n=wn();return i0(n,en,e)}function i0(e,n,t){var a=e.queue;if(a===null)throw Error(G(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var d=o=null,m=null,v=n,b=!1;do{var T=v.lane&-536870913;if(T!==v.lane?(Ye&T)===T:(Da&T)===T){var S=v.revertLane;if(S===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null}),T===ti&&(b=!0);else if((Da&S)===S){v=v.next,S===ti&&(b=!0);continue}else T={lane:0,revertLane:v.revertLane,gesture:null,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},m===null?(d=m=T,o=i):m=m.next=T,je.lanes|=S,xr|=S;T=v.action,ri&&t(i,T),i=v.hasEagerState?v.eagerState:t(i,T)}else S={lane:T,revertLane:v.revertLane,gesture:v.gesture,action:v.action,hasEagerState:v.hasEagerState,eagerState:v.eagerState,next:null},m===null?(d=m=S,o=i):m=m.next=S,je.lanes|=T,xr|=T;v=v.next}while(v!==null&&v!==n);if(m===null?o=i:m.next=d,!Ot(i,e.memoizedState)&&(zn=!0,b&&(t=Qi,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=m,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ld(e){var n=wn(),t=n.queue;if(t===null)throw Error(G(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);Ot(i,n.memoizedState)||(zn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function s1(e,n,t){var a=je,r=wn(),i=Re;if(i){if(t===void 0)throw Error(G(407));t=t()}else t=n();var o=!Ot((en||r).memoizedState,t);if(o&&(r.memoizedState=t,zn=!0),r=r.queue,l0(c1.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||o||Tn!==null&&(Tn.memoizedState.tag&1)!==0,rl(e?9:8,{destroy:void 0},u1.bind(null,a,r,t,n),null),e){if(a.flags|=2048,tn===null)throw Error(G(349));i||Da&127||o1(a,n,t)}return t}function o1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=je.updateQueue,n===null?(n=Ec(),je.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function u1(e,n,t,a){n.value=t,n.getSnapshot=a,d1(n)&&f1(e)}function c1(e,n,t){return t(function(){d1(n)&&f1(e)})}function d1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Ot(e,t)}catch{return!0}}function f1(e){var n=fi(e,2);n!==null&&ht(n,e,2)}function Hf(e){var n=tt();if(typeof e=="function"){var t=e;if(e=t(),ri){er(!0);try{t()}finally{er(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:e},n}function h1(e,n,t,a){return e.baseState=t,i0(e,en,typeof a=="function"?a:Ra)}function aw(e,n,t,a,r){if(_c(e))throw Error(G(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};Ce.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,m1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function m1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=Ce.T,o={};o.types=i!==null?i.types:null,Ce.T=o;try{var d=t(r,a),m=Ce.S;m!==null&&m(o,d),cp(e,n,d)}catch(v){Lf(e,n,v)}finally{i!==null&&o.types!==null&&(i.types=o.types),Ce.T=i}}else try{i=t(r,a),cp(e,n,i)}catch(v){Lf(e,n,v)}}function cp(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){dp(e,n,a)},function(a){return Lf(e,n,a)}):dp(e,n,t)}function dp(e,n,t){n.status="fulfilled",n.value=t,p1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,m1(e,t)))}function Lf(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,p1(n),n=n.next;while(n!==a)}e.action=null}function p1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function v1(e,n){return n}function fp(e,n){if(Re){var t=tn.formState;if(t!==null){e:{var a=je;if(Re){if(on){n:{for(var r=on,i=qt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Pt(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){on=Pt(r.nextSibling),a=r.data==="F!";break e}}yr(a)}a=!1}a&&(n=t[0])}}return t=tt(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:v1,lastRenderedState:n},t.queue=a,t=D1.bind(null,je,a),a.dispatch=t,a=Hf(!1),i=c0.bind(null,je,!1,a.queue),a=tt(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=aw.bind(null,je,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function hp(e){var n=wn();return y1(n,en,e)}function y1(e,n,t){if(n=i0(e,n,v1)[0],e=su(Ra)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Vs(n)}catch(o){throw o===xl?Tc:o}else a=n;n=wn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(je.flags|=2048,rl(9,{destroy:void 0},rw.bind(null,r,t),null)),[a,i,e]}function rw(e,n){e.action=n}function mp(e){var n=wn(),t=en;if(t!==null)return y1(n,t,e);wn(),n=n.memoizedState,t=wn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function rl(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=je.updateQueue,n===null&&(n=Ec(),je.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function g1(){return wn().memoizedState}function ou(e,n,t,a){var r=tt();je.flags|=e,r.memoizedState=rl(1|n,{destroy:void 0},t,a===void 0?null:a)}function Cc(e,n,t,a){var r=wn();a=a===void 0?null:a;var i=r.memoizedState.inst;en!==null&&a!==null&&Jh(a,en.memoizedState.deps)?r.memoizedState=rl(n,i,t,a):(je.flags|=e,r.memoizedState=rl(1|n,i,t,a))}function pp(e,n){ou(8390656,8,e,n)}function l0(e,n){Cc(2048,8,e,n)}function iw(e){je.flags|=4;var n=je.updateQueue;if(n===null)n=Ec(),je.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function b1(e){var n=wn().memoizedState;return iw({ref:n,nextImpl:e}),function(){if(Ge&2)throw Error(G(440));return n.impl.apply(void 0,arguments)}}function x1(e,n){return Cc(4,2,e,n)}function S1(e,n){return Cc(4,4,e,n)}function w1(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function T1(e,n,t){t=t!=null?t.concat([e]):null,Cc(4,4,w1.bind(null,n,e),t)}function s0(){}function E1(e,n){var t=wn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Jh(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function z1(e,n){var t=wn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Jh(n,a[1]))return a[0];if(a=e(),ri){er(!0);try{e()}finally{er(!1)}}return t.memoizedState=[a,n],a}function o0(e,n,t){return t===void 0||Da&1073741824&&!(Ye&261930)?e.memoizedState=n:(e.memoizedState=t,e=yg(),je.lanes|=e,xr|=e,t)}function C1(e,n,t,a){return Ot(t,n)?t:gr.current!==null?(e=o0(e,t,a),Ot(e,n)||(zn=!0),e):!(Da&106)||Da&1073741824&&!(Ye&261930)?(zn=!0,e.memoizedState=t):(e=yg(),je.lanes|=e,xr|=e,n)}function _1(e,n,t,a,r){var i=Ie.p;Ie.p=i!==0&&8>i?i:8;var o=Ce.T,d={};d.types=o!==null?o.types:null,Ce.T=d,c0(e,!1,n,t);try{var m=r(),v=Ce.S;if(v!==null&&v(d,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var b=ew(m,a);fs(e,n,b,jt(e))}else fs(e,n,a,jt(e))}catch(T){fs(e,n,{then:function(){},status:"rejected",reason:T},jt())}finally{Ie.p=i,o!==null&&d.types!==null&&(o.types=d.types),Ce.T=o}}function lw(){}function kf(e,n,t,a){if(e.tag!==5)throw Error(G(476));var r=N1(e).queue;_1(e,r,n,Vr,t===null?lw:function(){return j1(e),t(a)})}function N1(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Vr,baseState:Vr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:Vr},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ra,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function j1(e){var n=N1(e);n.next===null&&(n=e.alternate.memoizedState),fs(e,n.next.queue,{},jt())}function u0(){return qn(dl)}function O1(){return wn().memoizedState}function A1(){return wn().memoizedState}function sw(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=jt();e=or(t);var a=ur(n,e,t);a!==null&&(ht(a,n,t),us(a,n,t)),n={cache:Ih()},e.payload=n;return}n=n.return}}function ow(e,n,t){var a=jt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},_c(e)?R1(n,t):(t=$h(e,n,t,a),t!==null&&(ht(t,e,a),M1(t,n,a)))}function D1(e,n,t){var a=jt();fs(e,n,t,a)}function fs(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(_c(e))R1(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,d=i(o,t);if(r.hasEagerState=!0,r.eagerState=d,Ot(d,o))return Sc(e,n,r,0),tn===null&&xc(),!1}catch{}finally{}if(t=$h(e,n,r,a),t!==null)return ht(t,e,a),M1(t,n,a),!0}return!1}function c0(e,n,t,a){if(a={lane:2,revertLane:S0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},_c(e)){if(n)throw Error(G(479))}else n=$h(e,t,a,2),n!==null&&ht(n,e,2)}function _c(e){var n=e.alternate;return e===je||n!==null&&n===je}function R1(e,n){Xi=qu=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function M1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,gy(e,t)}}var Ku={readContext:qn,use:zc,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn,useEffectEvent:gn},B1={readContext:qn,use:zc,useCallback:function(e,n){return tt().memoizedState=[e,n===void 0?null:n],e},useContext:qn,useEffect:pp,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,ou(4194308,4,w1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return ou(4194308,4,e,n)},useInsertionEffect:function(e,n){ou(4,2,e,n)},useMemo:function(e,n){var t=tt();n=n===void 0?null:n;var a=e();if(ri){er(!0);try{e()}finally{er(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=tt();if(t!==void 0){var r=t(n);if(ri){er(!0);try{t(n)}finally{er(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=ow.bind(null,je,e),[a.memoizedState,e]},useRef:function(e){var n=tt();return e={current:e},n.memoizedState=e},useState:function(e){e=Hf(e);var n=e.queue,t=D1.bind(null,je,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:s0,useDeferredValue:function(e,n){var t=tt();return o0(t,e,n)},useTransition:function(){var e=Hf(!1);return e=_1.bind(null,je,e.queue,!0,!1),tt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=je,r=tt();if(Re){if(t===void 0)throw Error(G(407));t=t()}else{if(t=n(),tn===null)throw Error(G(349));Ye&127||o1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,pp(c1.bind(null,a,i,e),[e]),a.flags|=2048,rl(9,{destroy:void 0},u1.bind(null,a,i,t,n),null),t},useId:function(){var e=tt(),n=tn.identifierPrefix;if(Re){var t=da,a=ca;t=(a&~(1<<32-Nt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Pu++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=nw++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:u0,useFormState:fp,useActionState:fp,useOptimistic:function(e){var n=tt();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=c0.bind(null,je,!0,t),t.dispatch=n,[e,n]},useMemoCache:r0,useCacheRefresh:function(){return tt().memoizedState=sw.bind(null,je)},useEffectEvent:function(e){var n=tt(),t={impl:e};return n.memoizedState=t,function(){if(Ge&2)throw Error(G(440));return t.impl.apply(void 0,arguments)}}},U1={readContext:qn,use:zc,useCallback:E1,useContext:qn,useEffect:l0,useImperativeHandle:T1,useInsertionEffect:x1,useLayoutEffect:S1,useMemo:z1,useReducer:su,useRef:g1,useState:function(){return su(Ra)},useDebugValue:s0,useDeferredValue:function(e,n){var t=wn();return C1(t,en.memoizedState,e,n)},useTransition:function(){var e=su(Ra)[0],n=wn().memoizedState;return[typeof e=="boolean"?e:Vs(e),n]},useSyncExternalStore:s1,useId:O1,useHostTransitionStatus:u0,useFormState:hp,useActionState:hp,useOptimistic:function(e,n){var t=wn();return h1(t,en,e,n)},useMemoCache:r0,useCacheRefresh:A1,useEffectEvent:b1},uw={readContext:qn,use:zc,useCallback:E1,useContext:qn,useEffect:l0,useImperativeHandle:T1,useInsertionEffect:x1,useLayoutEffect:S1,useMemo:z1,useReducer:Ld,useRef:g1,useState:function(){return Ld(Ra)},useDebugValue:s0,useDeferredValue:function(e,n){var t=wn();return en===null?o0(t,e,n):C1(t,en.memoizedState,e,n)},useTransition:function(){var e=Ld(Ra)[0],n=wn().memoizedState;return[typeof e=="boolean"?e:Vs(e),n]},useSyncExternalStore:s1,useId:O1,useHostTransitionStatus:u0,useFormState:mp,useActionState:mp,useOptimistic:function(e,n){var t=wn();return en!==null?h1(t,en,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:r0,useCacheRefresh:A1,useEffectEvent:b1};function kd(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:an({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Yf={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=jt(),r=or(a);r.payload=n,t!=null&&(r.callback=t),n=ur(e,r,a),n!==null&&(ht(n,e,a),us(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=jt(),r=or(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=ur(e,r,a),n!==null&&(ht(n,e,a),us(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=jt(),a=or(t);a.tag=2,n!=null&&(a.callback=n),n=ur(e,a,t),n!==null&&(ht(n,e,t),us(n,e,t))}};function vp(e,n,t,a,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):n.prototype&&n.prototype.isPureReactComponent?!Ts(t,a)||!Ts(r,i):!0}function yp(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Yf.enqueueReplaceState(n,n.state,null)}function ii(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=an({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function H1(e){Ru(e)}function L1(e){console.error(e)}function k1(e){Ru(e)}function $u(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function gp(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function qf(e,n,t){return t=or(t),t.tag=3,t.payload={element:null},t.callback=function(){$u(e,n)},t}function Y1(e){return e=or(e),e.tag=3,e}function q1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){gp(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){gp(n,t,a),typeof r!="function"&&(fr===null?fr=new Set([this]):fr.add(this));var d=a.stack;this.componentDidCatch(a.value,{componentStack:d!==null?d:""})})}function cw(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&ei(n,t,r,!0),t=Vn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Zn===null?Wu():t.alternate===null&&bn===0&&(bn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===Lu?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Gd(e,a,r)),!1;case 22:return t.flags|=65536,a===Lu?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Gd(e,a,r)),!1}throw Error(G(435,t.tag))}return Gd(e,a,r),Wu(),!1}if(Re)return n=Vn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==jf&&(e=Error(G(422),{cause:a}),zs(Yt(e,t)))):(a!==jf&&(n=Error(G(423),{cause:a}),zs(Yt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Yt(a,t),r=qf(e.stateNode,a,r),Hd(e,r),bn!==4&&(bn=2)),!1;var i=Error(G(520),{cause:a});if(i=Yt(i,t),vs===null?vs=[i]:vs.push(i),bn!==4&&(bn=2),n===null)return!0;a=Yt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=qf(t.stateNode,a,e),Hd(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(fr===null||!fr.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Y1(r),q1(r,e,t,a),Hd(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var d0=Error(G(461)),zn=!1;function Nn(e,n,t,a){n.child=e===null?n1(n,null,t,a):ai(n,e.child,t,a)}function bp(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var o={};for(var d in a)d!=="ref"&&(o[d]=a[d])}else o=a;return ni(n),a=e0(e,n,t,o,i,r),d=n0(),e!==null&&!zn?(t0(e,n,r),Ma(e,n,r)):(Re&&d&&wc(n),n.flags|=1,Nn(e,n,a,r),n.child)}function xp(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!Vh(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,P1(e,n,i,a,r)):(e=ru(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!h0(e,r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ts,t(o,a)&&e.ref===n.ref)return Ma(e,n,r)}return n.flags|=1,e=Na(i,a),e.ref=n.ref,e.return=n,n.child=e}function P1(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Ts(i,a)&&e.ref===n.ref)if(zn=!1,n.pendingProps=a=i,h0(e,r))e.flags&131072&&(zn=!0);else return n.lanes=e.lanes,Ma(e,n,r)}return Pf(e,n,t,a,r)}function K1(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return Sp(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&lu(n,i!==null?i.cachePool:null),i!==null?up(n,i):Bf(),r1(n);else return a=n.lanes=536870912,Sp(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(lu(n,i.cachePool),up(n,i),dr(),n.memoizedState=null):(e!==null&&lu(n,null),Bf(),dr());return Nn(e,n,r,t),n.child}function hs(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Sp(e,n,t,a,r){var i=Qh();return i=i===null?null:{parent:En._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&lu(n,null),Bf(),r1(n),e!==null&&ei(e,n,a,!0),n.childLanes=r,null}function uu(e,n){return n=Nc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function wp(e,n,t){return ai(n,e.child,null,t),e=uu(n,n.pendingProps),e.flags|=2,Tt(n),n.memoizedState=null,e}function dw(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Re){if(a.mode==="hidden")return e=uu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},hs(null,e);if(Uf(n),(e=on)?(e=Pg(e,qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:vr!==null?{id:ca,overflow:da}:null,retryLane:536870912,hydrationErrors:null},t=Qy(e),t.return=n,n.child=t,Bn=n,on=null)):e=null,e===null)throw yr(n);return n.lanes=536870912,null}return uu(n,a)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(Uf(n),r)if(n.flags&256)n.flags&=-257,n=wp(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(G(558));else if(zn||ei(e,n,t,!1),r=(t&e.childLanes)!==0,zn||r){if(gr.current===null){if(a=tn,a!==null&&(o=by(a,t),o!==0&&o!==i.retryLane))throw i.retryLane=o,fi(e,o),ht(a,e,o),d0;Wu()}n=wp(e,n,t)}else e=i.treeContext,on=Pt(o.nextSibling),Bn=n,Re=!0,sr=null,qt=!1,e!==null&&Xy(n,e),n=uu(n,a),n.flags|=134221824;return n}return e=Na(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function _i(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(G(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Pf(e,n,t,a,r){return ni(n),t=e0(e,n,t,a,void 0,r),a=n0(),e!==null&&!zn?(t0(e,n,r),Ma(e,n,r)):(Re&&a&&wc(n),n.flags|=1,Nn(e,n,t,r),n.child)}function Tp(e,n,t,a,r,i){return ni(n),n.updateQueue=null,t=l1(n,a,t,r),i1(e),a=n0(),e!==null&&!zn?(t0(e,n,i),Ma(e,n,i)):(Re&&a&&wc(n),n.flags|=1,Nn(e,n,t,i),n.child)}function Ep(e,n,t,a,r){if(ni(n),n.stateNode===null){var i=ki,o=t.contextType;typeof o=="object"&&o!==null&&(i=qn(o)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Yf,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Xh(n),o=t.contextType,i.context=typeof o=="object"&&o!==null?qn(o):ki,i.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(kd(n,t,o,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&Yf.enqueueReplaceState(i,i.state,null),ds(n,a,i,r),cs(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var d=n.memoizedProps,m=ii(t,d);i.props=m;var v=i.context,b=t.contextType;o=ki,typeof b=="object"&&b!==null&&(o=qn(b));var T=t.getDerivedStateFromProps;b=typeof T=="function"||typeof i.getSnapshotBeforeUpdate=="function",d=n.pendingProps!==d,b||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(d||v!==o)&&yp(n,i,a,o),Wa=!1;var S=n.memoizedState;i.state=S,ds(n,a,i,r),cs(),v=n.memoizedState,d||S!==v||Wa?(typeof T=="function"&&(kd(n,t,T,a),v=n.memoizedState),(m=Wa||vp(n,t,m,a,S,v,o))?(b||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=v),i.props=a,i.state=v,i.context=o,a=m):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,Rf(e,n),o=n.memoizedProps,b=ii(t,o),i.props=b,T=n.pendingProps,S=i.context,v=t.contextType,m=ki,typeof v=="object"&&v!==null&&(m=qn(v)),d=t.getDerivedStateFromProps,(v=typeof d=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==T||S!==m)&&yp(n,i,a,m),Wa=!1,S=n.memoizedState,i.state=S,ds(n,a,i,r),cs();var w=n.memoizedState;o!==T||S!==w||Wa||e!==null&&e.dependencies!==null&&Hu(e.dependencies)?(typeof d=="function"&&(kd(n,t,d,a),w=n.memoizedState),(b=Wa||vp(n,t,b,a,S,w,m)||e!==null&&e.dependencies!==null&&Hu(e.dependencies))?(v||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,w,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,w,m)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=w),i.props=a,i.state=w,i.context=m,a=b):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&S===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,_i(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=ai(n,e.child,null,r),n.child=ai(n,null,t,r)):Nn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Ma(e,n,r),e}function zp(e,n,t,a){return Jr(),n.flags|=256,Nn(e,n,t,a),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(e){return{baseLanes:e,cachePool:Wy()}}function Vf(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=zt),e}function $1(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(Kn.current&2)!==0),o&&(r=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(Re){if(r?cr(n):dr(),(e=on)?(e=Pg(e,qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:vr!==null?{id:ca,overflow:da}:null,retryLane:536870912,hydrationErrors:null},t=Qy(e),t.return=n,n.child=t,Bn=n,on=null)):e=null,e===null)throw yr(n);return z0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(dr(),r=n.mode,i=Nc({mode:"hidden",children:i},r),a=Gr(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=$f(t),a.childLanes=Vf(e,o,t),n.memoizedState=Kf,hs(null,a)):(cr(n),f0(n,i))}var d=e.memoizedState;if(d!==null){var m=d.dehydrated;if(m!==null)return fw(e,n,i,o,a,m,d,t)}return r?(dr(),r=a.fallback,i=n.mode,d=e.child,m=d.sibling,a=Na(d,{mode:"hidden",children:a.children}),a.subtreeFlags=d.subtreeFlags&1206910976,m!==null?r=Na(m,r):(r=Gr(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,hs(null,a),a=n.child,r=e.child.memoizedState,r===null?r=$f(t):(i=r.cachePool,i!==null?(d=En._currentValue,i=i.parent!==d?{parent:d,pool:d}:i):i=Wy(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=Vf(e,o,t),n.memoizedState=Kf,hs(e.child,a)):(cr(n),t=e.child,e=t.sibling,t=Na(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function f0(e,n){return n=Nc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Nc(e,n){return e=ft(22,e,null,n),e.lanes=0,e}function ko(e,n,t){return ai(n,e.child,null,t),e=f0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function fw(e,n,t,a,r,i,o,d){if(t)return n.flags&256?(cr(n),n.flags&=-257,ko(e,n,d)):n.memoizedState!==null?(dr(),n.child=e.child,n.flags|=128,null):(dr(),i=r.fallback,o=n.mode,r=Nc({mode:"visible",children:r.children},o),i=Gr(i,o,d,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,ai(n,e.child,null,d),r=n.child,r.memoizedState=$f(d),r.childLanes=Vf(e,a,d),n.memoizedState=Kf,hs(null,r));if(cr(n),z0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error(G(419)),r.stack="",r.digest=a,zs({value:r,source:null,stack:null})),ko(e,n,d)}if(zn||ei(e,n,d,!1),a=(d&e.childLanes)!==0,zn||a){if(gr.current!==null)return ko(e,n,d);if(a=tn,a!==null&&(r=by(a,d),r!==0&&r!==o.retryLane))throw o.retryLane=r,fi(e,r),ht(a,e,r),d0;return vh(i)||Wu(),ko(e,n,d)}return vh(i)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,on=Pt(i.nextSibling),Bn=n,Re=!0,sr=null,qt=!1,e!==null&&Xy(n,e),n=f0(n,r.children),n.flags|=134221824,n)}function Cp(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),iu(e.return,n,t)}function _p(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Yu(t)===null&&(n=e),e=e.sibling}return n}function Yo(e,n,t,a,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=r,o.treeForkCount=i)}function Yd(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Gf(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var o=Kn.current;if(n.flags&128)return _s(n,o),null;var d=(o&2)!==0;if(d?(o=o&1|2,n.flags|=128):o&=1,_s(n,o),r==="backwards"&&e!==null?(Yd(e),Nn(e,n,a,t),Yd(e)):Nn(e,n,a,t),a=Re?Es:0,!d&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cp(e,t,n);else if(e.tag===19)Cp(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=_p(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Yd(n)),Yo(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Yu(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Yo(n,!0,t,null,i,a);break;case"together":Yo(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=_p(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),Yo(n,!1,r,t,i,a)}return n.child}function Np(e,n,t){var a=n.pendingProps;return tr(n,n.type,a.value),Nn(e,n,a.children,t),n.child}function Ma(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),xr|=n.lanes,!(t&n.childLanes))if(e!==null){if(ei(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(G(153));if(n.child!==null){for(e=n.child,t=Na(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Na(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function h0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&Hu(e)))}function hw(e,n,t){switch(n.tag){case 3:ju(n,n.stateNode.containerInfo),tr(n,En,e.memoizedState.cache),Jr();break;case 27:case 5:bf(n);break;case 4:ju(n,n.stateNode.containerInfo);break;case 10:tr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return cr(n),n.flags|=128,null;a=ei(e,n,t,!1);var r=n.child.childLanes;return a||t&r?$1(e,n,t):(cr(n),e=Ma(e,n,t),e!==null?e.sibling:null)}cr(n);break;case 19:if(n.flags&128)return Gf(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(ei(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Gf(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),_s(n,Kn.current),a)break;return null;case 22:return n.lanes=0,K1(e,n,t,n.pendingProps);case 24:tr(n,En,e.memoizedState.cache)}return Ma(e,n,t)}function V1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)zn=!0;else{if(!h0(e,t)&&!(n.flags&128))return zn=!1,hw(e,n,t);zn=!!(e.flags&131072)}else zn=!1,Re&&n.flags&1048576&&Zy(n,Es,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=kr(n.elementType),n.type=e,typeof e=="function")Vh(e)?(a=ii(e,a),n.tag=1,n=Ep(null,n,e,a,t)):(n.tag=0,n=Pf(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===Dh){n.tag=11,n=bp(null,n,e,a,t);break e}else if(r===Rh){n.tag=14,n=xp(null,n,e,a,t);break e}else if(r===oa){n.tag=10,n.type=e,n=Np(null,n,t);break e}}throw n=yf(e)||e,Error(G(306,n,""))}}return n;case 0:return Pf(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=ii(a,n.pendingProps),Ep(e,n,a,r,t);case 3:e:{if(ju(n,n.stateNode.containerInfo),e===null)throw Error(G(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,Rf(e,n),ds(n,a,null,t);var o=n.memoizedState;if(a=o.cache,tr(n,En,a),a!==i.cache&&Af(n,[En],t,!0),cs(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=zp(e,n,a,t);break e}else if(a!==r){r=Yt(Error(G(424)),n),zs(r),n=zp(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(on=Pt(e.firstChild),Bn=n,Re=!0,sr=null,qt=!0,t=n1(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Jr(),a===r){n=Ma(e,n,t);break e}Nn(e,n,a,t)}n=n.child}return n;case 26:return _i(e,n),e===null?(t=Jp(n.type,null,n.pendingProps,null))?n.memoizedState=t:Re||(n.stateNode=Mg(n.type,n.pendingProps,lr.current,n)):n.memoizedState=Jp(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return bf(n),e===null&&Re&&(a=n.stateNode=Kg(n.type,n.pendingProps,lr.current),Bn=n,qt=!0,r=on,Er(n.type)?(yh=r,on=Pt(a.firstChild)):on=r),Nn(e,n,n.pendingProps.children,t),_i(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Re&&((r=a=on)&&(a=s3(a,n.type,n.pendingProps,qt),a!==null?(n.stateNode=a,Bn=n,on=Pt(a.firstChild),qt=!1,r=!0):r=!1),r||yr(n)),bf(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,hh(r,i)?a=null:o!==null&&hh(r,o)&&(n.flags|=32),n.memoizedState!==null&&(r=e0(e,n,tw,null,null,t),dl._currentValue=r),_i(e,n),Nn(e,n,a,t),n.child;case 6:return e===null&&Re&&((e=t=on)&&(t=o3(t,n.pendingProps,qt),t!==null?(n.stateNode=t,Bn=n,on=null,e=!0):e=!1),e||yr(n)),null;case 13:return $1(e,n,t);case 4:return ju(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=ai(n,null,a,t):Nn(e,n,a,t),n.child;case 11:return bp(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,_i(e,n),Nn(e,n,a,t),n.child;case 8:return Nn(e,n,n.pendingProps.children,t),n.child;case 12:return Nn(e,n,n.pendingProps.children,t),n.child;case 10:return Np(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,ni(n),r=qn(r),a=a(r),n.flags|=1,Nn(e,n,a,t),n.child;case 14:return xp(e,n,n.type,n.pendingProps,t);case 15:return P1(e,n,n.type,n.pendingProps,t);case 19:return Gf(e,n,t);case 31:return dw(e,n,t);case 22:return K1(e,n,t,n.pendingProps);case 24:return ni(n),a=qn(En),e===null?(r=Qh(),r===null&&(r=tn,i=Ih(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},Xh(n),tr(n,En,r)):(e.lanes&t&&(Rf(e,n),ds(n,null,null,t),cs()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),tr(n,En,a)):(a=i.cache,tr(n,En,a),a!==r.cache&&Af(n,[En],t,!0))),Nn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Re&&wc(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:_i(e,n),Nn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(G(156,n.tag))}function Ta(e){e.flags|=4}function qd(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?tv(n,a):tv(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(xg())e.flags|=8192;else throw Qr=Lu,Zh}else e.flags&=-16777217}function jp(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ig(n))if(xg())e.flags|=8192;else throw Qr=Lu,Zh}function qo(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?vy():536870912,e.lanes|=n,il|=n)}function Pl(e,n){if(!Re)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function sn(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function mw(e,n,t){var a=n.pendingProps;switch(Gh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ja(En),nl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Si(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Ud())),sn(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Ta(n),i!==null?(sn(n),jp(n,i)):(sn(n),qd(n,r,null,a,t))):i?i!==e.memoizedState?(Ta(n),sn(n),jp(n,i)):(sn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Ta(n),sn(n),qd(n,r,e,a,t)),null;case 27:if(Ou(n),t=lr.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ta(n);else{if(!a){if(n.stateNode===null)throw Error(G(166));return sn(n),n.subtreeFlags&=-33554433,null}e=fa.current,Si(n)?tp(n):(e=Kg(r,a,t),n.stateNode=e,Ta(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(Ou(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Ta(n);else{if(!a){if(n.stateNode===null)throw Error(G(166));return sn(n),n.subtreeFlags&=-33554433,null}if(i=fa.current,Si(n))tp(n);else{var o=As(lr.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?o.createElement(r,{is:a.is}):o.createElement(r)}}i[Yn]=n,i[pt]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=i;e:switch($n(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Ta(n)}}return sn(n),n.subtreeFlags&=-33554433,qd(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Ta(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(G(166));if(e=lr.current,Si(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Bn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Yn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Dg(e.nodeValue,t)),e||yr(n,!0)}else e=As(e).createTextNode(a),e[Yn]=n,n.stateNode=e}return sn(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Si(n),t!==null){if(e===null){if(!a)throw Error(G(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(G(557));e[Yn]=n}else Jr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;sn(n),e=!1}else t=Ud(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Tt(n),n):(Tt(n),null);if(n.flags&128)throw Error(G(558))}return sn(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Si(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(G(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(G(317));r[Yn]=n}else Jr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;sn(n),r=!1}else r=Ud(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(Tt(n),n):(Tt(n),null)}return Tt(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),qo(n,n.updateQueue),sn(n),null);case 4:return nl(),e===null&&w0(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return ja(n.type),sn(n),null;case 19:if(Wh(n),a=n.memoizedState,a===null)return sn(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)Pl(a,!1);else{if(bn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=Yu(e),i!==null){for(n.flags|=128,Pl(a,!1),e=i.updateQueue,n.updateQueue=e,qo(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)Iy(t,e),t=t.sibling;return _s(n,Kn.current&1|2),Re&&za(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Ct()>Xu&&(n.flags|=128,r=!0,Pl(a,!1),n.lanes=4194304)}else{if(!r)if(e=Yu(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,qo(n,e),Pl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Re)return sn(n),null}else 2*Ct()-a.renderingStartTime>Xu&&t!==536870912&&(n.flags|=128,r=!0,Pl(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Ct(),e.sibling=null,i=Kn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Re?_s(n,i):(t=i,cn(Vn,n),cn(Kn,t),Zn===null&&(Zn=n)),Re&&za(n,a.treeForkCount),e}return sn(n),null;case 22:case 23:return Tt(n),Fh(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),t=n.updateQueue,t!==null&&qo(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Pn(Ir),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),ja(En),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error(G(156,n.tag))}function pw(e,n){switch(Gh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ja(En),nl(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Ou(n),null;case 31:if(n.memoizedState!==null){if(Tt(n),n.alternate===null)throw Error(G(340));Jr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Tt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(G(340));Jr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Wh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return nl(),null;case 10:return ja(n.type),null;case 22:case 23:return Tt(n),Fh(),e!==null&&Pn(Ir),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ja(En),null;case 25:return null;default:return null}}function G1(e,n){switch(Gh(n),n.tag){case 3:ja(En),nl();break;case 26:case 27:case 5:Ou(n);break;case 4:nl();break;case 31:n.memoizedState!==null&&Tt(n);break;case 13:Tt(n);break;case 19:Wh(n);break;case 10:ja(n.type);break;case 22:case 23:Tt(n),Fh(),e!==null&&Pn(Ir);break;case 24:ja(En)}}function Gs(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,o=t.inst;a=i(),o.destroy=a}t=t.next}while(t!==r)}}catch(d){We(n,n.return,d)}}function br(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var o=a.inst,d=o.destroy;if(d!==void 0){o.destroy=void 0,r=n;var m=t,v=d;try{v()}catch(b){We(r,m,b)}}}a=a.next}while(a!==i)}}catch(b){We(n,n.return,b)}}function I1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{a1(n,t)}catch(a){We(e,e.return,a)}}}function Q1(e,n,t){t.props=ii(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){We(e,n,a)}}function ia(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Aa(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=Hg(i)),a=r.ref;break;case 7:if(e.stateNode===null){var o=new At(e);mt(e.child,!1,i3,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(d){We(e,n,d)}}function kn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){We(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){We(e,n,r)}else t.current=null}function Vu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)qg(e.stateNode,n[t])}function Op(e){for(var n=e.return;n!==null&&(p0(n)&&qg(e.stateNode,n.stateNode),!m0(n));)n=n.return}function ms(e){for(var n=e.return;n!==null&&(p0(n)&&l3(e.stateNode,n.stateNode),!m0(n));)n=n.return}function m0(e){return e.tag===5||e.tag===3||e.tag===27}function p0(e){return e&&e.tag===7&&e.stateNode!==null}function If(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){We(e,e.return,r)}}function Pd(e,n,t){try{var a=e.stateNode;qw(a,e.type,t,n),a[pt]=n}catch(r){We(e,e.return,r)}}function Z1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Er(e.type)||e.tag===4}function Kd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Z1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Er(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qf(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ua)),Vu(e,a),$e=!0;else if(r!==4&&(r===27&&(Vu(e,a),a=null,Er(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Qf(e,n,t,a),e=e.sibling;e!==null;)Qf(e,n,t,a),e=e.sibling}function Gu(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Vu(e,a),$e=!0;else if(r!==4&&(r===27&&(Vu(e,a),a=null,Er(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Gu(e,n,t,a),e=e.sibling;e!==null;)Gu(e,n,t,a),e=e.sibling}function X1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);$n(n,a,t),n[Yn]=e,n[pt]=t}catch(i){We(e,e.return,i)}}var Iu=!1,Et=null;function Ap(e){(e.tag===30||e.subtreeFlags&33554432)&&(Iu=!0)}var sa=null;function Dp(){var e=sa;return sa=null,e}var dt=0;function Sl(e,n,t,a,r){return dt=0,F1(e.child,n,t,a,r)}function F1(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var d=mh(o);a.push(d),d.view&&(i=!0)}else i||mh(o).view&&(i=!0);Iu=!0,Bg(o,dt===0?n:n+"_"+dt,t),dt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||F1(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function ma(e,n){for(;e!==null;)e.tag===5?Ug(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||ma(e.child,n)),e=e.sibling}function cu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(cu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(G(544));var t=n.name;n=Ha(n.default,n.share),n!=="none"&&(Sl(e,t,n,null,!1)||ma(e.child,!1))}e=e.sibling}}function Zf(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=Aa(a,t),i=Ha(a.default,t.paired?a.share:a.enter);i!=="none"?Sl(e,r,i,null,!1)?(cu(e),t.paired||n||ll(e,a.onEnter)):ma(e.child,!1):cu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zf(e,n),e=e.sibling;else cu(e)}function Xf(e){if(Et!==null&&Et.size!==0){var n=Et;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Ha(t.default,t.share);if(i!=="none"&&(Sl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,ll(e,t.onShare)):ma(e.child,!1)),n.delete(a),n.size===0)break}}}Xf(e)}e=e.sibling}}}function Ff(e){if(e.tag===30){var n=e.memoizedProps,t=Aa(n,e.stateNode),a=Et!==null?Et.get(t):void 0,r=Ha(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Sl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Et.delete(t),ll(e,n.onShare)):ll(e,n.onExit):ma(e.child,!1)),Et!==null&&Xf(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ff(e),e=e.sibling;else Et!==null&&Xf(e)}function W1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Aa(n,e.stateNode);n=Ha(n.default,n.update),e.flags&=-5,n!=="none"&&Sl(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&W1(e);e=e.sibling}}function Wf(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,ma(e.child,!1))}Wf(e)}e=e.sibling}}function du(e){if(e.tag===30)e.stateNode.paired=null,ma(e.child,!1),Wf(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)du(e),e=e.sibling;else Wf(e)}function J1(e){for(e=e.child;e!==null;)e.tag===30?ma(e.child,!1):e.subtreeFlags&33554432&&J1(e),e=e.sibling}function v0(e,n,t,a,r,i,o){for(var d=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(i!==null&&dt<i.length){var v=i[dt],b=mh(m);(v.view||b.view)&&(d=!0);var T;if(T=(e.flags&4)===0)if(b.clip)T=!0;else{T=v.rect;var S=b.rect;T=T.y!==S.y||T.x!==S.x||T.height!==S.height||T.width!==S.width}T&&(e.flags|=4),b.abs?b=!v.abs:(v=v.rect,b=b.rect,b=v.height!==b.height||v.width!==b.width),b&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Bg(m,dt===0?t:t+"_"+dt,r),d&&e.flags&4||(sa===null&&(sa=[]),sa.push(m,dt===0?a:a+"_"+dt,n.memoizedProps)),dt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:v0(e,n.child,t,a,r,i,o)&&(d=!0));n=n.sibling}return d}function eg(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=Aa(t,a),i=Ha(t.default,t.update),o;o=e.memoizedState,e.memoizedState=null,a=e;var d=e.child;dt=0,r=v0(a,d,r,r,i,o,!1),e.flags&4&&r&&ll(e,t.onUpdate)}else e.subtreeFlags&33554432&&eg(e);e=e.sibling}}var Dn=!1,Qe=!1,ea=!1,$d=!1,Rp=typeof WeakSet=="function"?WeakSet:Set,Rn=null,na=!1,es=!1,Qu=!1,Jf=!1;function vw(e,n,t){if(e=e.containerInfo,dh=fl,e=ky(e),Ph(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var d=0,m=-1,v=-1,b=0,T=0,S=e,w=null;n:for(;;){for(var E;S!==a||i!==0&&S.nodeType!==3||(m=d+i),S!==o||r!==0&&S.nodeType!==3||(v=d+r),S.nodeType===3&&(d+=S.nodeValue.length),(E=S.firstChild)!==null;)w=S,S=E;for(;;){if(S===e)break n;if(w===a&&++b===i&&(m=d),w===o&&++T===r&&(v=d),(E=S.nextSibling)!==null)break;S=w,w=S.parentNode}S=E}a=m===-1||v===-1?null:{start:m,end:v}}else a=null}a=a||{start:0,end:0}}else a=null;for(fh={focusedElem:e,selectionRange:a},fl=!1,t=(t&335544064)===t,Rn=n,n=t?9270:1024;Rn!==null;){if(e=Rn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Ff(a[i]);if(e.alternate===null&&e.flags&2)t&&Ap(e),Po(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Ff(a),Po(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Ap(e),Po(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Rn=a):(t&&W1(e),Po(t))}}Et=null}function Po(e){for(;Rn!==null;){var n=Rn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var o=ii(n.type,r);t=i.getSnapshotBeforeUpdate(o,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(d){We(n,n.return,d)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)ph(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":ph(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Aa(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Ha(r.default,r.update),r!=="none"&&Sl(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(G(163))}if(a=n.sibling,a!==null){a.return=n.return,Rn=a;break}Rn=n.return}}function ng(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ta(e,t),a&4&&Gs(5,t);break;case 1:if(ta(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){We(t,t.return,o)}else{var r=ii(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){We(t,t.return,o)}}a&64&&I1(t),a&512&&ia(t,t.return);break;case 3:if(ta(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{a1(e,n)}catch(o){We(t,t.return,o)}}break;case 27:n===null&&a&4&&X1(t);case 26:case 5:ta(e,t),n===null&&a&4&&If(t),a&512&&ia(t,t.return);break;case 12:ta(e,t);break;case 31:ta(e,t),a&4&&ig(e,t);break;case 13:ta(e,t),a&4&&lg(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=Nw.bind(null,t),u3(e,t))));break;case 22:if(a=t.memoizedState!==null||Dn,!a){var i=n!==null&&n.memoizedState!==null||Qe;n=Dn,r=Qe,Dn=a,(Qe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),Qt(e,t,a)):ta(e,t),Dn=n,Qe=r}break;case 30:ta(e,t),a&512&&ia(t,t.return);break;case 7:a&512&&ia(t,t.return);default:ta(e,t)}}function eh(e,n){for(e=e.child;e!==null;)tg(e,n),e=e.sibling}function tg(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(m){We(e,e.return,m)}nh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,$e=!0}catch(m){We(e,e.return,m)}break;case 18:try{var d=e.stateNode;n?Ip(d,!0):Ip(e.stateNode,!1)}catch(m){We(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&eh(e,n);break;default:eh(e,n)}}function nh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:tg(t,a);break e;case 22:t.memoizedState===null&&nh(t,a);break e;default:nh(t,a)}}e=e.sibling}}function ag(e){var n=e.alternate;n!==null&&(e.alternate=null,ag(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&vc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var vn=null,ot=!1;function It(e,n,t){for(t=t.child;t!==null;)rg(e,n,t),t=t.sibling}function rg(e,n,t){if(_t&&typeof _t.onCommitFiberUnmount=="function")try{_t.onCommitFiberUnmount(ks,t)}catch{}switch(t.tag){case 26:Qe||kn(t,n),It(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Qe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Qe||kn(t,n),ms(t);var a=vn,r=ot;Er(t.type)&&(vn=t.stateNode,ot=!1),It(e,n,t),$g(t.stateNode,t.type,t.memoizedProps),vn=a,ot=r;break;case 5:Qe||kn(t,n),ms(t);case 6:if(t.tag===6&&ms(t),a=vn,r=ot,vn=null,It(e,n,t),vn=a,ot=r,vn!==null)if(ot)try{(vn.nodeType===9?vn.body:vn.nodeName==="HTML"?vn.ownerDocument.body:vn).removeChild(t.stateNode),$e=!0}catch(i){We(t,n,i)}else try{vn.removeChild(t.stateNode),$e=!0}catch(i){We(t,n,i)}break;case 18:vn!==null&&(ot?(e=vn,Gp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),hl(e)):Gp(vn,t.stateNode));break;case 4:a=vn,r=ot,vn=t.stateNode.containerInfo,ot=!0,It(e,n,t),vn=a,ot=r;break;case 0:case 11:case 14:case 15:br(2,t,n),Qe||br(4,t,n),It(e,n,t);break;case 1:Qe||(kn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Q1(t,n,a)),It(e,n,t);break;case 21:It(e,n,t);break;case 22:Qe=(a=Qe)||t.memoizedState!==null,It(e,n,t),Qe=a;break;case 30:kn(t,n),It(e,n,t);break;case 7:Qe||kn(t,n),It(e,n,t);break;default:It(e,n,t)}}function ig(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{hl(e)}catch(t){We(n,n.return,t)}}}function lg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{hl(e)}catch(t){We(n,n.return,t)}}function yw(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Rp),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Rp),n;default:throw Error(G(435,e.tag))}}function Ko(e,n){var t=yw(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=jw.bind(null,e,a);a.then(r,r)}})}function et(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],o=e,d=n,m=d;e:for(;m!==null;){switch(m.tag){case 27:if(Er(m.type)){vn=m.stateNode,ot=!1;break e}break;case 5:vn=m.stateNode,ot=!1;break e;case 3:case 4:vn=m.stateNode.containerInfo,ot=!0;break e}m=m.return}if(vn===null)throw Error(G(160));rg(o,d,i),vn=null,ot=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)sg(n,e,t),n=n.sibling}var Zt=null;function sg(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var o=a[i];o.ref.impl=o.nextImpl}et(n,e,t),nt(e),r&4&&(br(3,e,e.return),Gs(3,e),br(5,e,e.return));break;case 1:et(n,e,t),nt(e),r&512&&(Qe||a===null||kn(a,a.return)),r&64&&Dn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=Zt,et(n,e,t),nt(e),r&512&&(Qe||a===null||kn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Dn)e.stateNode=Mg(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Ps]||a[Yn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),$n(a,n,t),a[Yn]=e,Mn(a),n=a;break e;case"link":if(i=nv("link","href",r).get(n+(t.href||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(o,1);break n}}a=r.createElement(n),$n(a,n,t),r.head.appendChild(a);break;case"meta":if(i=nv("meta","content",r).get(n+(t.content||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(o,1);break n}}a=r.createElement(n),$n(a,n,t),r.head.appendChild(a);break;default:throw Error(G(468,n))}a[Yn]=e,Mn(a),n=a}e.stateNode=n}else Dn||gh(i,e.type,e.stateNode);else e.stateNode=ev(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Qe||n.parentNode.removeChild(n)):r.count--,t===null?Dn||gh(i,e.type,e.stateNode):ev(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Pd(e,e.memoizedProps,a.memoizedProps);break;case 27:et(n,e,t),nt(e),r&512&&(Qe||a===null||kn(a,a.return)),a!==null&&r&4&&Pd(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ea,ea=!1,et(n,e,t),ea=i,nt(e),r&512&&(Qe||a===null||kn(a,a.return)),e.flags&32){n=e.stateNode;try{al(n,""),$e=!0}catch(b){We(e,e.return,b)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Pd(e,n,a!==null?a.memoizedProps:n)),r&1024&&($d=!0);break;case 6:if(et(n,e,t),nt(e),r&4){if(e.stateNode===null)throw Error(G(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,$e=!0}catch(b){We(e,e.return,b)}}break;case 3:if($e=!1,pu=null,i=Zt,Zt=Ds(n.containerInfo),et(n,e,t),Zt=i,nt(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{hl(n.containerInfo)}catch(b){We(e,e.return,b)}$d&&($d=!1,og(e)),$e=!1;break;case 4:r=ea,ea=Dn,a=Lm(),i=Zt,Zt=Ds(e.stateNode.containerInfo),et(n,e,t),nt(e),Zt=i,$e&&es&&(Qu=!0),$e=a,ea=r;break;case 12:et(n,e,t),nt(e);break;case 31:et(n,e,t),nt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ko(e,n)));break;case 13:et(n,e,t),nt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(jc=Ct()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ko(e,n)));break;case 22:i=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var d=Dn,m=Qe,v=ea;Dn=d||i,ea=v||i,Qe=m||o,et(n,e,t),Qe=m,ea=v,Dn=d,nt(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||o||Dn||Qe||(n=o||Qe,t=Dn,a=Qe,Dn=i||Dn,Qe=n,Xa(e,2),Dn=t,Qe=a),!i&&ea||eh(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Ko(e,t))));break;case 19:et(n,e,t),nt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Ko(e,n)));break;case 30:r&512&&(Qe||a===null||kn(a,a.return)),r=Lm(),i=es,o=(t&335544064)===t,d=e.memoizedProps,es=o&&Ha(d.default,d.update)!=="none",et(n,e,t),nt(e),o&&a!==null&&$e&&(e.flags|=4),es=i,$e=r;break;case 21:break;case 7:r&512&&(Qe||a===null||kn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:et(n,e,t),nt(e)}}function nt(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Z1(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(p0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(m0(r))break;r=r.return}var o=a;if(t==null)throw Error(G(160));switch(t.tag){case 27:var d=t.stateNode,m=Kd(e);Gu(e,m,d,o);break;case 5:var v=t.stateNode;t.flags&32&&(al(v,""),t.flags&=-33);var b=Kd(e);Gu(e,b,v,o);break;case 3:case 4:var T=t.stateNode.containerInfo,S=Kd(e);Qf(e,S,T,o);break;default:throw Error(G(161))}}catch(w){We(e,e.return,w)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function og(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;og(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,fl=!0,n.reset(),fl=!1),e=e.sibling}}function wi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)ug(n,e),n=n.sibling;else eg(n)}function ug(e,n){var t=e.alternate;if(t===null)Zf(e,!1);else switch(e.tag){case 3:if(Jf=na=!1,Dp(),wi(n,e),!na&&!Qu){if(e=sa,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Ug(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jf=!0}sa=null;break;case 5:wi(n,e);break;case 4:a=na,na=!1,wi(n,e),na&&(Qu=!0),na=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Zf(e,!1):wi(n,e));break;case 30:a=na,r=Dp(),na=!1,wi(n,e),na&&(e.flags|=4);var i=e.memoizedProps,o=e.stateNode;n=Aa(i,o),o=Aa(t.memoizedProps,o);var d=Ha(i.default,i.update);d==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,dt=0,n=v0(e,t,n,o,d,i,!0),dt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(ll(e,e.memoizedProps.onUpdate),sa=r):r!==null&&(r.push.apply(r,sa),sa=r),na=e.flags&32?!0:a;break;default:wi(n,e)}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)ng(e,n.alternate,n),n=n.sibling}function Xa(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:br(4,t,t.return),Xa(t,a);break;case 1:kn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&Q1(t,t.return,r),Xa(t,a);break;case 27:a&2&&$g(t.stateNode,t.type,t.memoizedProps);case 5:kn(t,t.return),t.tag!==5&&t.tag!==27||ms(t),Xa(t,a);break;case 6:ms(t);break;case 26:kn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Qe||r.parentNode.removeChild(r),Xa(t,a);break;case 22:t.memoizedState===null&&Xa(t,a);break;case 30:kn(t,t.return),Xa(t,a);break;case 7:kn(t,t.return);default:Xa(t,a)}e=e.sibling}}function Qt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,o=i.flags,d=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:Qt(r,i,t),Gs(4,i);break;case 1:if(Qt(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(b){We(a,a.return,b)}if(a=i,r=a.updateQueue,r!==null){var m=a.stateNode;try{var v=r.shared.hiddenCallbacks;if(v!==null)for(r.shared.hiddenCallbacks=null,r=0;r<v.length;r++)t1(v[r],m)}catch(b){We(a,a.return,b)}}d&&o&64&&I1(i),ia(i,i.return);break;case 27:t&2&&X1(i);case 5:i.tag!==5&&i.tag!==27||Op(i),Qt(r,i,t),d&&a===null&&o&4&&If(i),ia(i,i.return);break;case 6:Op(i);break;case 26:m=i.stateNode,i.memoizedState!==null||m===null||Dn||gh(Ds(m.ownerDocument),i.type,m),Qt(r,i,t),d&&a===null&&o&4&&If(i),ia(i,i.return);break;case 12:Qt(r,i,t);break;case 31:Qt(r,i,t),d&&o&4&&ig(r,i);break;case 13:Qt(r,i,t),d&&o&4&&lg(r,i);break;case 22:i.memoizedState===null&&Qt(r,i,t),ia(i,i.return);break;case 30:Qt(r,i,t),ia(i,i.return);break;case 7:ia(i,i.return);default:Qt(r,i,t)}n=n.sibling}}function y0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&$s(t))}function g0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&$s(e))}function Mt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)cg(e,n,t,a),n=n.sibling;else r&&J1(n)}function cg(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&du(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Mt(e,n,t,a),i&2048&&Gs(9,n);break;case 1:Mt(e,n,t,a);break;case 3:Mt(e,n,t,a),r&&Jf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&$s(i)));break;case 12:if(i&2048){Mt(e,n,t,a),i=n.stateNode;try{var o=n.memoizedProps,d=o.id,m=o.onPostCommit;typeof m=="function"&&m(d,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(v){We(n,n.return,v)}}else Mt(e,n,t,a);break;case 31:Mt(e,n,t,a);break;case 13:Mt(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,d=n.alternate,n.memoizedState!==null?(r&&d!==null&&d.memoizedState===null&&du(d),o._visibility&2?Mt(e,n,t,a):ps(e,n)):(r&&d!==null&&d.memoizedState!==null&&du(n),o._visibility&2?Mt(e,n,t,a):(o._visibility|=2,Ni(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&y0(d,n);break;case 24:Mt(e,n,t,a),i&2048&&g0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(ma(i.child,!0),ma(n.child,!0))),Mt(e,n,t,a);break;default:Mt(e,n,t,a)}}function Ni(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,o=n,d=t,m=a,v=o.flags;switch(o.tag){case 0:case 11:case 15:Ni(i,o,d,m,r),Gs(8,o);break;case 23:break;case 22:var b=o.stateNode;o.memoizedState!==null?b._visibility&2?Ni(i,o,d,m,r):ps(i,o):(b._visibility|=2,Ni(i,o,d,m,r)),r&&v&2048&&y0(o.alternate,o);break;case 24:Ni(i,o,d,m,r),r&&v&2048&&g0(o.alternate,o);break;default:Ni(i,o,d,m,r)}n=n.sibling}}function ps(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:ps(t,a),r&2048&&y0(a.alternate,a);break;case 24:ps(t,a),r&2048&&g0(a.alternate,a);break;default:ps(t,a)}n=n.sibling}}var Yr=8192;function Br(e,n,t){if(e.subtreeFlags&Yr)for(e=e.child;e!==null;)dg(e,n,t),e=e.sibling}function dg(e,n,t){switch(e.tag){case 26:Br(e,n,t),e.flags&Yr&&(e.memoizedState!==null?T3(t,Zt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&av(t,e)));break;case 5:Br(e,n,t),e.flags&Yr&&(e=e.stateNode,(n&335544128)===n&&av(t,e));break;case 3:case 4:var a=Zt;Zt=Ds(e.stateNode.containerInfo),Br(e,n,t),Zt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Yr,Yr=16777216,Br(e,n,t),Yr=a):Br(e,n,t));break;case 30:if(e.flags&Yr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Et===null&&(Et=new Map),Et.set(a,r)}Br(e,n,t);break;default:Br(e,n,t)}}function fg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Kl(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Rn=a,mg(a,e)}fg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)hg(e),e=e.sibling}function hg(e){switch(e.tag){case 0:case 11:case 15:Kl(e),e.flags&2048&&br(9,e,e.return);break;case 3:Kl(e);break;case 12:Kl(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,fu(e)):Kl(e);break;default:Kl(e)}}function fu(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Rn=a,mg(a,e)}fg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:br(8,n,n.return),fu(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,fu(n));break;default:fu(n)}e=e.sibling}}function mg(e,n){for(;Rn!==null;){var t=Rn;switch(t.tag){case 0:case 11:case 15:br(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:$s(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Rn=a;else e:for(t=e;Rn!==null;){a=Rn;var r=a.sibling,i=a.return;if(ag(a),a===t){Rn=null;break e}if(r!==null){r.return=i,Rn=r;break e}Rn=i}}}var gw={getCacheForType:function(e){var n=qn(En),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return qn(En).controller.signal}},bw=typeof WeakMap=="function"?WeakMap:Map,Ge=0,tn=null,He=null,Ye=0,Xe=0,St=null,ar=!1,wl=!1,b0=!1,Ba=0,bn=0,xr=0,Zr=0,Zu=0,zt=0,il=0,vs=null,ct=null,th=!1,jc=0,pg=0,Xu=1/0,Fu=null,fr=null,yn=0,Ft=null,li=null,ha=0,ah=0,rh=null,vg=null,Wi=null,Ji=null,el=null,ys=0,hu=null;function jt(){return Ge&2&&Ye!==0?Ye&-Ye:Ce.T!==null?S0():xy()}function yg(){if(zt===0)if(!(Ye&536870912)||Re){var e=Do;Do<<=1,!(Do&3932160)&&(Do=262144),zt=e}else zt=536870912;return e=Vn.current,e!==null&&(e.flags|=32),zt}function ll(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=Hg(Aa(e.memoizedProps,t))),Ji===null&&(Ji=[]),Ji.push(n.bind(null,a))}}function ht(e,n,t){(e===tn&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)&&(sl(e,0),rr(e,Ye,zt,!1)),qs(e,t),(!(Ge&2)||e!==tn)&&(e===tn&&(!(Ge&2)&&(Zr|=t),bn===4&&rr(e,Ye,zt,!1)),va(e))}function gg(e,n,t){if(Ge&6)throw Error(G(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||Ys(e,n),r=a?ww(e,n):Vd(e,n,!0),i=a;do{if(r===0){wl&&!a&&rr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!xw(t)){r=Vd(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var d=e;r=vs;var m=d.current.memoizedState.isDehydrated;if(m&&(sl(d,o).flags|=256),o=Vd(d,o,!1),o!==2&&o!==6){if(b0&&!m){d.errorRecoveryDisabledLanes|=i,Zr|=i,r=4;break e}i=ct,ct=r,i!==null&&(ct===null?ct=i:ct.push.apply(ct,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){sl(e,0),rr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(G(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:rr(a,n,zt,!ar);break e;case 2:ct=null;break;case 3:case 5:break;default:throw Error(G(329))}if((n&62914560)===n&&(r=jc+300-Ct(),10<r)){if(rr(a,n,zt,!ar),pc(a,0,!0)!==0)break e;ha=n,a.timeoutHandle=T0(Mp.bind(null,a,t,ct,Fu,th,n,zt,Zr,il,ar,i,"Throttled",-0,0),r);break e}Mp(a,t,ct,Fu,th,n,zt,Zr,il,ar,i,null,-0,0)}}break}while(!0);va(e)}function Mp(e,n,t,a,r,i,o,d,m,v,b,T,S,w){e.timeoutHandle=-1;var E=n.subtreeFlags,O=(i&335544064)===i;if(T=null,(O||E&8192||(E&16785408)===16785408)&&(T={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ua},Et=null,dg(n,i,T),O&&(E=T,O=e.containerInfo,O=(O.nodeType===9?O:O.ownerDocument).__reactViewTransition,O!=null&&(E.count++,E.waitingForViewTransition=!0,E=Rs.bind(E),O.finished.then(E,E))),E=(i&62914560)===i?jc-Ct():(i&4194048)===i?pg-Ct():0,E=E3(T,E),E!==null)){ha=i,e.cancelPendingCommit=E(Up.bind(null,e,n,i,t,a,r,o,d,m,v,b,T,null,S,w)),rr(e,i,o,!v);return}Up(e,n,i,t,a,r,o,d,m,v,b,T)}function xw(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Ot(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function rr(e,n,t,a){n=py(e,n),n&=~Zu,n&=~Zr,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-Nt(r),o=1<<i;a[i]=-1,r&=~o}t!==0&&yy(e,t,n)}function Oc(){return Ge&6?!0:(Is(0),!1)}function x0(){if(He!==null){if(Xe===0)var e=He.return;else e=He,Ca=hi=null,a0(e),Zi=null,Cs=0,e=He;for(;e!==null;)G1(e.alternate,e),e=e.return;He=null}}function sl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,$w(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),ha=0,x0(),tn=e,He=t=Na(e.current,null),Ye=n,Xe=0,St=null,ar=!1,wl=Ys(e,n),b0=!1,il=zt=Zu=Zr=xr=bn=0,ct=vs=null,th=!1,Ba=py(e,n),xc(),t}function bg(e,n){je=null,Ce.H=Ku,n===xl||n===Tc?(n=sp(),Xe=3):n===Zh?(n=sp(),Xe=4):Xe=n===d0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,St=n,He===null&&(bn=1,$u(e,Yt(n,e.current)))}function xg(){var e=Vn.current;return e===null?!0:(Ye&4194048)===Ye?Zn===null:(Ye&62914560)===Ye||Ye&536870912?e===Zn:!1}function Sg(){var e=Ce.H;return Ce.H=Ku,e===null?Ku:e}function wg(){var e=Ce.A;return Ce.A=gw,e}function Wu(){bn=4,ar||(Ye&4194048)!==Ye&&Vn.current!==null||(wl=!0),!(xr&134217727)&&!(Zr&134217727)||tn===null||rr(tn,Ye,zt,!1)}function Vd(e,n,t){var a=Ge;Ge|=2;var r=Sg(),i=wg();(tn!==e||Ye!==n)&&(Fu=null,sl(e,n)),n=!1;var o=bn;e:do try{if(Xe!==0&&He!==null){var d=He,m=St;switch(Xe){case 8:x0(),o=6;break e;case 3:case 2:case 9:case 6:Vn.current===null&&(n=!0);var v=Xe;if(Xe=0,St=null,Pi(e,d,m,v),t&&wl){o=0;break e}break;default:v=Xe,Xe=0,St=null,Pi(e,d,m,v)}}Sw(),o=bn;break}catch(b){bg(e,b)}while(!0);return n&&e.shellSuspendCounter++,Ca=hi=null,Ge=a,Ce.H=r,Ce.A=i,He===null&&(tn=null,Ye=0,xc()),o}function Sw(){for(;He!==null;)Tg(He)}function ww(e,n){var t=Ge;Ge|=2;var a=Sg(),r=wg();tn!==e||Ye!==n?(Fu=null,Xu=Ct()+500,sl(e,n)):wl=Ys(e,n);e:do try{if(Xe!==0&&He!==null){n=He;var i=St;n:switch(Xe){case 1:Xe=0,St=null,Pi(e,n,i,1);break;case 2:case 9:if(lp(i)){Xe=0,St=null,Bp(n);break}n=function(){Xe!==2&&Xe!==9||tn!==e||(Xe=7),va(e)},i.then(n,n);break e;case 3:Xe=7;break e;case 4:Xe=5;break e;case 7:lp(i)?(Xe=0,St=null,Bp(n)):(Xe=0,St=null,Pi(e,n,i,7));break;case 5:var o=null;switch(He.tag){case 26:o=He.memoizedState;case 5:case 27:var d=He;if(o?Ig(o):d.stateNode.complete){Xe=0,St=null;var m=d.sibling;if(m!==null)He=m;else{var v=d.return;v!==null?(He=v,Ac(v)):He=null}break n}}Xe=0,St=null,Pi(e,n,i,5);break;case 6:Xe=0,St=null,Pi(e,n,i,6);break;case 8:x0(),bn=6;break e;default:throw Error(G(462))}}Tw();break}catch(b){bg(e,b)}while(!0);return Ca=hi=null,Ce.H=a,Ce.A=r,Ge=t,He!==null?0:(tn=null,Ye=0,xc(),bn)}function Tw(){for(;He!==null&&!Yx();)Tg(He)}function Tg(e){var n=V1(e.alternate,e,Ba);e.memoizedProps=e.pendingProps,n===null?Ac(e):He=n}function Bp(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Tp(t,n,n.pendingProps,n.type,void 0,Ye);break;case 11:n=Tp(t,n,n.pendingProps,n.type.render,n.ref,Ye);break;case 5:a0(n);var a=n;a===Bn&&(Re?(Uu(a),a.tag===5&&a.stateNode!=null&&(on=a.stateNode)):(Uu(a),Re=!0));default:G1(t,n),n=He=Iy(n,Ba),n=V1(t,n,Ba)}e.memoizedProps=e.pendingProps,n===null?Ac(e):He=n}function Pi(e,n,t,a){Ca=hi=null,a0(n),Zi=null,Cs=0;var r=n.return;try{if(cw(e,r,n,t,Ye)){bn=1,$u(e,Yt(t,e.current)),He=null;return}}catch(i){if(r!==null)throw He=r,i;bn=1,$u(e,Yt(t,e.current)),He=null;return}n.flags&32768?(Re||a===1?e=!0:wl||Ye&536870912?e=!1:(ar=e=!0,(a===2||a===9||a===3||a===6)&&(a=Vn.current,a!==null&&a.tag===13&&(a.flags|=16384))),Eg(n,e)):Ac(n)}function Ac(e){var n=e;do{if(n.flags&32768){Eg(n,ar);return}e=n.return;var t=mw(n.alternate,n,Ba);if(t!==null){He=t;return}if(n=n.sibling,n!==null){He=n;return}He=n=e}while(n!==null);bn===0&&(bn=5)}function Eg(e,n){do{var t=pw(e.alternate,e);if(t!==null){t.flags&=32767,He=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){He=e;return}He=e=t}while(e!==null);bn=6,He=null}function Up(e,n,t,a,r,i,o,d,m,v,b,T){e.cancelPendingCommit=null;do Dc();while(yn!==0);if(Ge&6)throw Error(G(327));if(n!==null){if(n===e.current)throw Error(G(177));e===tn&&(He=tn=null,Ye=0),li=n,Ft=e,ha=t,rh=r,vg=a,Ew(e,n,t,o,d,m,T)}}function Ew(e,n,t,a,r,i,o){var d=n.lanes|n.childLanes;if(ah=d,d|=Kh,Xx(e,t,d,a,r,i),Ji=null,(t&335544064)===t?(el=WS(e),a=10262):(el=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,Ow(Au,function(){return oh(),null})):(e.callbackNode=null,e.callbackPriority=0),Iu=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=Ce.T,Ce.T=null,r=Ie.p,Ie.p=2,i=Ge,Ge|=4;try{vw(e,n,t)}finally{Ge=i,Ie.p=r,Ce.T=a}}yn=1,Iu?Wi=Xw(o,e.containerInfo,el,ih,lh,Cw,sh,oh,zw):(ih(),lh(),sh())}function zw(e){if(yn!==0){var n=Ft.onRecoverableError;n(e,{componentStack:null})}}function Cw(){yn===3&&(yn=0,ug(li,Ft),yn=4)}function ih(){if(yn===1){yn=0;var e=Ft,n=li,t=ha,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=Ce.T,Ce.T=null;var r=Ie.p;Ie.p=2;var i=Ge;Ge|=4;try{es=Qu=!1,sg(n,e,t),t=fh;var o=ky(e.containerInfo),d=t.focusedElem,m=t.selectionRange;if(o!==d&&d&&d.ownerDocument&&Ly(d.ownerDocument.documentElement,d)){if(m!==null&&Ph(d)){var v=m.start,b=m.end;if(b===void 0&&(b=v),"selectionStart"in d)d.selectionStart=v,d.selectionEnd=Math.min(b,d.value.length);else{var T=d.ownerDocument||document,S=T&&T.defaultView||window;if(S.getSelection){var w=S.getSelection(),E=d.textContent.length,O=Math.min(m.start,E),H=m.end===void 0?O:Math.min(m.end,E);!w.extend&&O>H&&(o=H,H=O,O=o);var N=Wm(d,O),_=Wm(d,H);if(N&&_&&(w.rangeCount!==1||w.anchorNode!==N.node||w.anchorOffset!==N.offset||w.focusNode!==_.node||w.focusOffset!==_.offset)){var A=T.createRange();A.setStart(N.node,N.offset),w.removeAllRanges(),O>H?(w.addRange(A),w.extend(_.node,_.offset)):(A.setEnd(_.node,_.offset),w.addRange(A))}}}}for(T=[],w=d;w=w.parentNode;)w.nodeType===1&&T.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<T.length;d++){var D=T[d];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}fl=!!dh,fh=dh=null}finally{Ge=i,Ie.p=r,Ce.T=a}}e.current=n,yn=2}}function lh(){if(yn===2){yn=0;var e=Ft,n=li,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=Ce.T,Ce.T=null;var a=Ie.p;Ie.p=2;var r=Ge;Ge|=4;try{ng(e,n.alternate,n)}finally{Ge=r,Ie.p=a,Ce.T=t}}yn=3}}function sh(){if(yn===4||yn===3){yn=0;var e=Wi;Wi=null,qx();var n=Ft,t=li,a=ha,r=vg,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?yn=5:(yn=0,li=Ft=null,zg(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(fr=null),Uh(a),t=t.stateNode,_t&&typeof _t.onCommitFiberRoot=="function")try{_t.onCommitFiberRoot(ks,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=Ce.T,i=Ie.p,Ie.p=2,Ce.T=null;try{for(var o=n.onRecoverableError,d=0;d<r.length;d++){var m=r[d];o(m.value,{componentStack:m.stack})}}finally{Ce.T=t,Ie.p=i}}if(r=Ji,o=el,el=null,r!==null&&(Ji=null,o===null&&(o=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(o),t!==void 0&&e.finished.finally(t);ha&3&&Dc(),va(n),i=n.pendingLanes,a&261930&&i&42?n===hu?ys++:(ys=0,hu=n):(ys=0,hu=null),Is(0)}}function zg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,$s(n)))}function Dc(){return Wi!==null&&(Wi.skipTransition(),Wi=null),ih(),lh(),sh(),oh()}function oh(){if(yn!==5)return!1;var e=Ft,n=ah;ah=0;var t=Uh(ha),a=Ce.T,r=Ie.p;try{Ie.p=32>t?32:t,Ce.T=null,t=rh,rh=null;var i=Ft,o=ha;if(yn=0,li=Ft=null,ha=0,Ge&6)throw Error(G(331));var d=Ge;if(Ge|=4,hg(i.current),cg(i,i.current,o,t),Ge=d,Is(0,!1),_t&&typeof _t.onPostCommitFiberRoot=="function")try{_t.onPostCommitFiberRoot(ks,i)}catch{}return!0}finally{Ie.p=r,Ce.T=a,zg(e,n)}}function Hp(e,n,t){n=Yt(t,n),n=qf(e.stateNode,n,2),e=ur(e,n,2),e!==null&&(qs(e,2),va(e))}function We(e,n,t){if(e.tag===3)Hp(e,e,t);else for(;n!==null;){if(n.tag===3){Hp(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(fr===null||!fr.has(a))){e=Yt(t,e),t=Y1(2),a=ur(n,t,2),a!==null&&(q1(t,a,n,e),qs(a,2),va(a));break}}n=n.return}}function Gd(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new bw;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(b0=!0,r.add(t),e=_w.bind(null,e,n,t),n.then(e,e))}function _w(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,tn===e&&(Ye&t)===t&&(bn===4||bn===3&&(Ye&62914560)===Ye&&300>Ct()-jc?Ge&2?Zu|=t:sl(e,0):Zu|=t,il===Ye&&(il=0)),va(e)}function Cg(e,n){n===0&&(n=vy()),e=fi(e,n),e!==null&&(qs(e,n),va(e))}function Nw(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Cg(e,t)}function jw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(G(314))}a!==null&&a.delete(n),Cg(e,t)}function Ow(e,n){return Mh(e,n)}var ol=null,ji=null,uh=!1,Ju=!1,Id=!1,ir=0;function va(e){e!==ji&&e.next===null&&(ji===null?ol=ji=e:ji=ji.next=e),Ju=!0,uh||(uh=!0,Dw())}function Is(e,n){if(!Id&&Ju){Id=!0;do for(var t=!1,a=ol;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var o=a.suspendedLanes,d=a.pingedLanes;i=(1<<31-Nt(42|e)+1)-1,i&=r&~(o&~d),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Lp(a,i))}else i=Ye,i=pc(a,a===tn?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||Ys(a,i)||(t=!0,Lp(a,i));a=a.next}while(t);Id=!1}}function Aw(){_g()}function _g(){Ju=uh=!1;var e=0;ir!==0&&Kw()&&(e=ir);for(var n=Ct(),t=null,a=ol;a!==null;){var r=a.next,i=Ng(a,n);i===0?(a.next=null,t===null?ol=r:t.next=r,r===null&&(ji=t)):(t=a,(e!==0||i&3)&&(Ju=!0)),a=r}yn!==0&&yn!==5||Is(e),ir!==0&&(ir=0)}function Ng(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-Nt(i),d=1<<o,m=r[o];m===-1?(!(d&t)||d&a)&&(r[o]=Zx(d,n)):m<=n&&(e.expiredLanes|=d),i&=~d}if(n=tn,t=Ye,t=pc(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Xe===2||Xe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Ed(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||Ys(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Ed(a),Uh(t)){case 2:case 8:t=hy;break;case 32:t=Au;break;case 268435456:t=my;break;default:t=Au}return a=jg.bind(null,e),t=Mh(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Ed(a),e.callbackPriority=2,e.callbackNode=null,2}function jg(e,n){if(yn!==0&&yn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Dc()&&e.callbackNode!==t)return null;var a=Ye;return a=pc(e,e===tn?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(gg(e,a,n),Ng(e,Ct()),e.callbackNode!=null&&e.callbackNode===t?jg.bind(null,e):null)}function Lp(e,n){if(Dc())return null;gg(e,n,!0)}function Dw(){Vw(function(){Ge&6?Mh(fy,Aw):_g()})}function S0(){if(ir===0){var e=ti;e===0&&(e=Ao,Ao<<=1,!(Ao&261888)&&(Ao=256)),ir=e}return ir}function kp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:nu(e)}function Rw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=kp((r[pt]||null).action),o=a.submitter;o&&(n=(n=o[pt]||null)?kp(n.formAction):o.getAttribute("formAction"),n!==null&&(i=n,o=null));var d=new yc("action","action",null,a,r);e.push({event:d,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(ir!==0){var m=new FormData(r,o);kf(t,{pending:!0,data:m,method:r.method,action:i},null,m)}}else typeof i=="function"&&(d.preventDefault(),m=new FormData(r,o),kf(t,{pending:!0,data:m,method:r.method,action:i},i,m))},currentTarget:r}]})}}for(var Qd=0;Qd<Nf.length;Qd++){var Zd=Nf[Qd],Mw=Zd.toLowerCase(),Bw=Zd[0].toUpperCase()+Zd.slice(1);Wt(Mw,"on"+Bw)}Wt(qy,"onAnimationEnd");Wt(Py,"onAnimationIteration");Wt(Ky,"onAnimationStart");Wt("dblclick","onDoubleClick");Wt("focusin","onFocus");Wt("focusout","onBlur");Wt($S,"onTransitionRun");Wt(VS,"onTransitionStart");Wt(GS,"onTransitionCancel");Wt($y,"onTransitionEnd");tl("onMouseEnter",["mouseout","mouseover"]);tl("onMouseLeave",["mouseout","mouseover"]);tl("onPointerEnter",["pointerout","pointerover"]);tl("onPointerLeave",["pointerout","pointerover"]);ci("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ci("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ci("onBeforeInput",["compositionend","keypress","textInput","paste"]);ci("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ci("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var js="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Uw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(js));function Og(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var o=a.length-1;0<=o;o--){var d=a[o],m=d.instance,v=d.currentTarget;if(d=d.listener,m!==i&&r.isPropagationStopped())break e;i=d,r.currentTarget=v;try{i(r)}catch(b){Ru(b)}r.currentTarget=null,i=m}else for(o=0;o<a.length;o++){if(d=a[o],m=d.instance,v=d.currentTarget,d=d.listener,m!==i&&r.isPropagationStopped())break e;i=d,r.currentTarget=v;try{i(r)}catch(b){Ru(b)}r.currentTarget=null,i=m}}}}function Ue(e,n){var t=n[Mm];t===void 0&&(t=n[Mm]=new Set);var a=e+"__bubble";t.has(a)||(Ag(n,e,2,!1),t.add(a))}function Xd(e,n,t){var a=0;n&&(a|=4),Ag(t,e,a,n)}var $o="_reactListening"+Math.random().toString(36).slice(2);function w0(e){if(!e[$o]){e[$o]=!0,wy.forEach(function(t){t!=="selectionchange"&&(Uw.has(t)||Xd(t,!1,e),Xd(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[$o]||(n[$o]=!0,Xd("selectionchange",!1,n))}}function Ag(e,n,t,a){switch(e2(n)){case 2:var r=N3;break;case 8:r=j3;break;default:r=j0}t=r.bind(null,n,t,e),r=void 0,!Ef||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Fd(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var d=a.stateNode.containerInfo;if(d===r)break;if(o===4)for(o=a.return;o!==null;){var m=o.tag;if((m===3||m===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;d!==null;){if(o=qr(d),o===null)return;if(m=o.tag,m===5||m===6||m===26||m===27){a=i=o;continue e}d=d.parentNode}}a=a.return}Oy(function(){var v=i,b=Lh(t),T=[];e:{var S=Vy.get(e);if(S!==void 0){var w=yc,E=e;switch(e){case"keypress":if(au(t)===0)break e;case"keydown":case"keyup":w=xS;break;case"focusin":E="focus",w=Od;break;case"focusout":E="blur",w=Od;break;case"beforeblur":case"afterblur":w=Od;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=oS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=zS;break;case qy:case Py:case Ky:w=dS;break;case $y:w=_S;break;case"scroll":case"scrollend":w=lS;break;case"wheel":w=jS;break;case"copy":case"cut":case"paste":w=hS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=$m;break;case"submit":w=TS;break;case"toggle":case"beforetoggle":w=AS}var O=(n&4)!==0,H=!O&&(e==="scroll"||e==="scrollend"),N=O?S!==null?S+"Capture":null:S;O=[];for(var _=v,A;_!==null;){var D=_;if(A=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||A===null||N===null||(D=Ss(_,N),D!=null&&O.push(Os(_,D,A))),H)break;_=_.return}0<O.length&&(S=new w(S,E,null,t,b),T.push({event:S,listeners:O}))}}if(!(n&7)){e:{if(w=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",w&&t!==Tf&&(E=t.relatedTarget||t.fromElement)&&(qr(E)||E[gl]))break e;(S||w)&&(E=b.window===b?b:(w=b.ownerDocument)?w.defaultView||w.parentWindow:window,S?(w=t.relatedTarget||t.toElement,S=v,w=w?qr(w):null,w!==null&&(H=Ls(w),O=w.tag,w!==H||O!==5&&O!==27&&O!==6)&&(w=null)):(S=null,w=v),S!==w&&(O=Pm,D="onMouseLeave",N="onMouseEnter",_="mouse",(e==="pointerout"||e==="pointerover")&&(O=$m,D="onPointerLeave",N="onPointerEnter",_="pointer"),H=S==null?E:Wl(S),A=w==null?E:Wl(w),E=new O(D,_+"leave",S,t,b),E.target=H,E.relatedTarget=A,D=null,qr(b)===v&&(O=new O(N,_+"enter",w,t,b),O.target=A,O.relatedTarget=H,D=O),H=D,O=S&&w?df(S,w,Hw):null,S!==null&&Yp(T,E,S,O,!1),w!==null&&H!==null&&Yp(T,H,w,O,!0)))}e:{if(S=v?Wl(v):window,w=S.nodeName&&S.nodeName.toLowerCase(),w==="select"||w==="input"&&S.type==="file")var V=Qm;else if(Im(S))if(Uy)V=qS;else{V=kS;var W=LS}else w=S.nodeName,!w||w.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?v&&Hh(v.elementType)&&(V=Qm):V=YS;if(V&&(V=V(e,v))){By(T,V,t,b);break e}W&&W(e,S,v)}switch(W=v?Wl(v):window,e){case"focusin":(Im(W)||W.contentEditable==="true")&&(Ui=W,Cf=v,ss=null);break;case"focusout":ss=Cf=Ui=null;break;case"mousedown":_f=!0;break;case"contextmenu":case"mouseup":case"dragend":_f=!1,Jm(T,t,b);break;case"selectionchange":if(KS)break;case"keydown":case"keyup":Jm(T,t,b)}var ee;if(qh)e:{switch(e){case"compositionstart":var ae="onCompositionStart";break e;case"compositionend":ae="onCompositionEnd";break e;case"compositionupdate":ae="onCompositionUpdate";break e}ae=void 0}else Bi?Ry(e,t)&&(ae="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ae="onCompositionStart");ae&&(Dy&&t.locale!=="ko"&&(Bi||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&Bi&&(ee=Ay()):(nr=b,kh="value"in nr?nr.value:nr.textContent,Bi=!0)),W=ec(v,ae),0<W.length&&(ae=new Km(ae,e,null,t,b),T.push({event:ae,listeners:W}),ee?ae.data=ee:(ee=My(t),ee!==null&&(ae.data=ee)))),(ee=RS?MS(e,t):BS(e,t))&&(ae=ec(v,"onBeforeInput"),0<ae.length&&(W=new Km("onBeforeInput","beforeinput",null,t,b),T.push({event:W,listeners:ae}),W.data=ee)),Rw(T,e,v,t,b)}Og(T,n)})}function Os(e,n,t){return{instance:e,listener:n,currentTarget:t}}function ec(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Ss(e,t),r!=null&&a.unshift(Os(e,r,i)),r=Ss(e,n),r!=null&&a.push(Os(e,r,i))),e.tag===3)return a;e=e.return}return[]}function Hw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yp(e,n,t,a,r){for(var i=n._reactName,o=[];t!==null&&t!==a;){var d=t,m=d.alternate,v=d.stateNode;if(d=d.tag,m!==null&&m===a)break;d!==5&&d!==26&&d!==27||v===null||(m=v,r?(v=Ss(t,i),v!=null&&o.unshift(Os(t,v,m))):r||(v=Ss(t,i),v!=null&&o.push(Os(t,v,m)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Lw=/\r\n?/g,kw=/\u0000|\uFFFD/g;function qp(e){return(typeof e=="string"?e:""+e).replace(Lw,`
`).replace(kw,"")}function Dg(e,n){return n=qp(n),qp(e)===n}function Fe(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||al(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&al(e,""+a);else return;break;case"className":Mo(e,"class",a);break;case"tabIndex":Mo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Mo(e,t,a);break;case"style":jy(e,a,i);return;case"data":if(n!=="object"){Mo(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=nu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Fe(e,n,"name",r.name,r,null),Fe(e,n,"formEncType",r.formEncType,r,null),Fe(e,n,"formMethod",r.formMethod,r,null),Fe(e,n,"formTarget",r.formTarget,r,null)):(Fe(e,n,"encType",r.encType,r,null),Fe(e,n,"method",r.method,r,null),Fe(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=nu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=ua);return;case"onScroll":a!=null&&Ue("scroll",e);return;case"onScrollEnd":a!=null&&Ue("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(G(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(G(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=nu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Ue("beforetoggle",e),Ue("toggle",e),eu(e,"popover",a);break;case"xlinkActuate":wa(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":wa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":wa(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":wa(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":wa(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":wa(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":wa(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":wa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":wa(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":eu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=rS.get(t)||t,eu(e,t,a);else return}$e=!0}function ch(e,n,t,a,r,i){switch(t){case"style":jy(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(G(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(G(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")al(e,a);else if(typeof a=="number"||typeof a=="bigint")al(e,""+a);else return;break;case"onScroll":a!=null&&Ue("scroll",e);return;case"onScrollEnd":a!=null&&Ue("scrollend",e);return;case"onClick":a!=null&&(e.onclick=ua);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ty.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[pt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}$e=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):eu(e,t,a)}return}$e=!0}function $n(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ue("error",e),Ue("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var o=t[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(G(137,n));default:Fe(e,n,i,o,t,null)}}r&&Fe(e,n,"srcSet",t.srcSet,t,null),a&&Fe(e,n,"src",t.src,t,null);return;case"input":Ue("invalid",e);var d=i=o=r=null,m=null,v=null;for(a in t)if(t.hasOwnProperty(a)){var b=t[a];if(b!=null)switch(a){case"name":r=b;break;case"type":o=b;break;case"checked":m=b;break;case"defaultChecked":v=b;break;case"value":i=b;break;case"defaultValue":d=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(G(137,n));break;default:Fe(e,n,a,b,t,null)}}Cy(e,i,d,m,v,o,r,!1);return;case"select":Ue("invalid",e),a=o=i=null;for(r in t)if(t.hasOwnProperty(r)&&(d=t[r],d!=null))switch(r){case"value":i=d;break;case"defaultValue":o=d;break;case"multiple":a=d;default:Fe(e,n,r,d,t,null)}n=i,t=o,e.multiple=!!a,n!=null?Gi(e,!!a,n,!1):t!=null&&Gi(e,!!a,t,!0);return;case"textarea":Ue("invalid",e),i=r=a=null;for(o in t)if(t.hasOwnProperty(o)&&(d=t[o],d!=null))switch(o){case"value":a=d;break;case"defaultValue":r=d;break;case"children":i=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(G(91));break;default:Fe(e,n,o,d,t,null)}Ny(e,a,r,i);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Fe(e,n,m,a,t,null)}return;case"dialog":Ue("beforetoggle",e),Ue("toggle",e),Ue("cancel",e),Ue("close",e);break;case"iframe":case"object":Ue("load",e);break;case"video":case"audio":for(a=0;a<js.length;a++)Ue(js[a],e);break;case"image":Ue("error",e),Ue("load",e);break;case"details":Ue("toggle",e);break;case"embed":case"source":case"link":Ue("error",e),Ue("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(v in t)if(t.hasOwnProperty(v)&&(a=t[v],a!=null))switch(v){case"children":case"dangerouslySetInnerHTML":throw Error(G(137,n));default:Fe(e,n,v,a,t,null)}return;default:if(Hh(n)){for(b in t)t.hasOwnProperty(b)&&(a=t[b],a!==void 0&&ch(e,n,b,a,t,void 0));return}}for(d in t)t.hasOwnProperty(d)&&(a=t[d],a!=null&&Fe(e,n,d,a,t,null))}var Yw={};function qw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,d=null,m=null,v=null,b=null;for(w in t){var T=t[w];if(t.hasOwnProperty(w)&&T!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":m=T;default:a.hasOwnProperty(w)||Fe(e,n,w,null,a,T)}}for(var S in a){var w=a[S];if(T=t[S],a.hasOwnProperty(S)&&(w!=null||T!=null))switch(S){case"type":w!==T&&($e=!0),i=w;break;case"name":w!==T&&($e=!0),r=w;break;case"checked":w!==T&&($e=!0),v=w;break;case"defaultChecked":w!==T&&($e=!0),b=w;break;case"value":w!==T&&($e=!0),o=w;break;case"defaultValue":w!==T&&($e=!0),d=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(G(137,n));break;default:w!==T&&Fe(e,n,S,w,a,T)}}wf(e,o,d,m,v,b,i,r);return;case"select":w=o=d=S=null;for(i in t)if(m=t[i],t.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":w=m;default:a.hasOwnProperty(i)||Fe(e,n,i,null,a,m)}for(r in a)if(i=a[r],m=t[r],a.hasOwnProperty(r)&&(i!=null||m!=null))switch(r){case"value":i!==m&&($e=!0),S=i;break;case"defaultValue":i!==m&&($e=!0),d=i;break;case"multiple":i!==m&&($e=!0),o=i;default:i!==m&&Fe(e,n,r,i,a,m)}n=d,t=o,a=w,S!=null?Gi(e,!!t,S,!1):!!a!=!!t&&(n!=null?Gi(e,!!t,n,!0):Gi(e,!!t,t?[]:"",!1));return;case"textarea":w=S=null;for(d in t)if(r=t[d],t.hasOwnProperty(d)&&r!=null&&!a.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:Fe(e,n,d,null,a,r)}for(o in a)if(r=a[o],i=t[o],a.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":r!==i&&($e=!0),S=r;break;case"defaultValue":r!==i&&($e=!0),w=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(G(91));break;default:r!==i&&Fe(e,n,o,r,a,i)}_y(e,S,w);return;case"option":for(var E in t)if(S=t[E],t.hasOwnProperty(E)&&S!=null&&!a.hasOwnProperty(E))switch(E){case"selected":e.selected=!1;break;default:Fe(e,n,E,null,a,S)}for(m in a)if(S=a[m],w=t[m],a.hasOwnProperty(m)&&S!==w&&(S!=null||w!=null))switch(m){case"selected":S!==w&&($e=!0),e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:Fe(e,n,m,S,a,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var O in t)S=t[O],t.hasOwnProperty(O)&&S!=null&&!a.hasOwnProperty(O)&&Fe(e,n,O,null,a,S);for(v in a)if(S=a[v],w=t[v],a.hasOwnProperty(v)&&S!==w&&(S!=null||w!=null))switch(v){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(G(137,n));break;default:Fe(e,n,v,S,a,w)}return;default:if(Hh(n)){for(var H in t)S=t[H],t.hasOwnProperty(H)&&S!==void 0&&!a.hasOwnProperty(H)&&ch(e,n,H,void 0,a,S);for(b in a)S=a[b],w=t[b],!a.hasOwnProperty(b)||S===w||S===void 0&&w===void 0||ch(e,n,b,S,a,w);return}}for(var N in t)S=t[N],t.hasOwnProperty(N)&&S!=null&&!a.hasOwnProperty(N)&&Fe(e,n,N,null,a,S);for(T in a)S=a[T],w=t[T],!a.hasOwnProperty(T)||S===w||S==null&&w==null||Fe(e,n,T,S,a,w)}function Pp(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Pw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,o=r.initiatorType,d=r.duration;if(i&&d&&Pp(o)){for(o=0,d=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],v=m.startTime;if(v>d)break;var b=m.transferSize,T=m.initiatorType;b&&Pp(T)&&(m=m.responseEnd,o+=b*(m<d?1:(d-v)/(m-v)))}if(--a,n+=8*(i+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var dh=null,fh=null;function As(e){return e.nodeType===9?e:e.ownerDocument}function Kp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Rg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Mg(e,n,t,a){return t=As(t).createElement(e),t[Yn]=a,t[pt]=n,$n(t,e,n),Mn(t),t}function hh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Kw(){var e=window.event;return e&&e.type==="popstate"?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var T0=typeof setTimeout=="function"?setTimeout:void 0,$w=typeof clearTimeout=="function"?clearTimeout:void 0,$p=typeof Promise=="function"?Promise:void 0,Vp=typeof requestAnimationFrame=="function"?requestAnimationFrame:T0,Vw=typeof queueMicrotask=="function"?queueMicrotask:typeof $p<"u"?function(e){return $p.resolve(null).then(e).catch(Gw)}:T0;function Gw(e){setTimeout(function(){throw e})}function Er(e){return e==="head"}function Gp(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),hl(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")ef(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,ef(t);for(var i=t.firstChild;i;){var o=i.nextSibling,d=i.nodeName;i[Ps]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=o}}else t==="body"&&ef(e.ownerDocument.body);t=r}while(t);hl(n)}function Ip(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function Bg(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Ug(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Iw(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function mh(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return Iw(n,t,e)}function Qw(e){return e.documentElement.clientHeight}function Zw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Xw(e,n,t,a,r,i,o,d,m){var v=n.nodeType===9?n:n.ownerDocument;try{var b=v.startViewTransition({update:function(){var S=v.defaultView,w=S.navigation&&S.navigation.transition,E=v.fonts.status;a();var O=[];if(E==="loaded"&&(Qw(v),v.fonts.status==="loading"&&O.push(v.fonts.ready)),E=O.length,e!==null)for(var H=e.suspenseyImages,N=0,_=0;_<H.length;_++){var A=H[_];if(!A.complete){var D=A.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<S.innerHeight&&D.left<S.innerWidth){if(N+=Qg(A),N>vu){O.length=E;break}A=new Promise(Zw.bind(A)),O.push(A)}}}if(0<O.length)return S=Promise.race([Promise.all(O),new Promise(function(V){return setTimeout(V,500)})]).then(r,r),(w?Promise.allSettled([w.finished,S]):S).then(i,i);if(r(),w)return w.finished.then(i,i);i()},types:t});v.__reactViewTransition=b;var T=[];return b.ready.then(function(){for(var S=v.documentElement.getAnimations({subtree:!0}),w=0;w<S.length;w++){var E=S[w],O=E.effect,H=O.pseudoElement;if(H!=null&&H.startsWith("::view-transition")){T.push(E),E=O.getKeyframes();for(var N=H=void 0,_=!0,A=0;A<E.length;A++){var D=E[A],V=D.width;if(H===void 0)H=V;else if(H!==V){_=!1;break}if(V=D.height,N===void 0)N=V;else if(N!==V){_=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}_&&H!==void 0&&N!==void 0&&(O.setKeyframes(E),_=getComputedStyle(O.target,O.pseudoElement),_.width!==H||_.height!==N)&&(_=E[0],_.width=H,_.height=N,_=E[E.length-1],_.width=H,_.height=N,O.setKeyframes(E))}}o()},function(S){v.__reactViewTransition===b&&(v.__reactViewTransition=null);try{if(typeof S=="object"&&S!==null)switch(S.name){case"InvalidStateError":(S.message==="View transition was skipped because document visibility state is hidden."||S.message==="Skipping view transition because document visibility state has become hidden."||S.message==="Skipping view transition because viewport size changed."||S.message==="Transition was aborted because of invalid state")&&(S=null)}S!==null&&m(S)}finally{a(),r(),o()}}),b.finished.finally(function(){for(var S=0;S<T.length;S++)T[S].cancel();v.__reactViewTransition===b&&(v.__reactViewTransition=null),d()}),b}catch{return a(),r(),o(),null}}function Pr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Pr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:an({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Pr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};Pr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Hg(e){return{name:e,group:new Pr("group",e),imagePair:new Pr("image-pair",e),old:new Pr("old",e),new:new Pr("new",e)}}function At(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}At.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Lg(i,e,n,t)===-1){var o=this,d=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(d=function(m){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=ul(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:d,cleanup:r}),mt(this._fragmentFiber.child,!1,Fw,e,d,a)}this._eventListeners=i}};function Fw(e,n,t,a){return jn(e).addEventListener(n,t,a),!1}At.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=Lg(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=ul(r.optionsOrUseCapture),mt(this._fragmentFiber.child,!1,Ww,e,t,r),a.splice(n,1),i!==null&&i()}};function Ww(e,n,t,a){return jn(e).removeEventListener(n,t,a),!1}function ul(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Qp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Lg(e,n,t,a){if(e.length===0)return-1;a=Qp(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&Qp(i.optionsOrUseCapture)===a)return r}return-1}At.prototype.dispatchEvent=function(e){var n=ui(this._fragmentFiber);if(n===null)return!0;n=jn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,ul(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,ul(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};At.prototype.focus=function(e){mt(this._fragmentFiber.child,!0,kg,e,void 0,void 0)};function kg(e,n){return e.tag===6?!1:(e=jn(e),c3(e,n))}At.prototype.focusLast=function(e){var n=[];mt(this._fragmentFiber.child,!0,E0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!kg(n[t],e);t--);};function E0(e,n){return n.push(e),!1}At.prototype.blur=function(){var e=ui(this._fragmentFiber);e!==null&&(e=jn(e),e=As(e).activeElement,e!==null&&mt(this._fragmentFiber.child,!1,Jw,e,void 0,void 0))};function Jw(e,n){return e.tag===6?!1:(e=jn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}At.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),mt(this._fragmentFiber.child,!1,e3,e,void 0,void 0)};function e3(e,n){return e.tag===6||(e=jn(e),n.observe(e)),!1}At.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),mt(this._fragmentFiber.child,!1,n3,e,void 0,void 0);for(var t=n=0;t<Xt.length;t++){var a=Xt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Xt[n++]=a}Xt.length=n}};function n3(e,n){return e.tag===6||(e=jn(e),n.unobserve(e)),!1}var Xt=[],Jd=!1;function t3(e,n,t){Xt.push({fragmentInstance:e,observer:n,instance:t}),Jd||(Jd=!0,d3(function(){Jd=!1;var a=Xt;Xt=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}At.prototype.getClientRects=function(){var e=[];return mt(this._fragmentFiber.child,!1,a3,e,void 0,void 0),e};function a3(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=jn(e),n.push.apply(n,e.getClientRects());return!1}At.prototype.getRootNode=function(e){var n=ui(this._fragmentFiber);return n===null?this:jn(n).getRootNode(e)};At.prototype.compareDocumentPosition=function(e){var n=ui(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];mt(this._fragmentFiber.child,!1,E0,t,void 0,void 0);var a=jn(n);if(t.length===0){if(t=a,Nm(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=oy(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=jn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=jn(t[0]),r=jn(t[t.length-1]);var i=Nm(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),d=r.compareDocumentPosition(e),m=o&Node.DOCUMENT_POSITION_CONTAINED_BY||d&Node.DOCUMENT_POSITION_CONTAINED_BY;return d=a&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&d&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||m||d?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||r3(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function r3(e,n,t,a,r){var i=qr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=ui(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=df(t,i,jm),n===null?n=!1:(mt(n,!0,Dx,i,t),i=Ai,Ai=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=df(a,i,jm),n===null?n=!1:(mt(n,!0,Rx,i,a),i=Ai,cf=Ai=null,n=i!==null)),n):!1}function Zp(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}At.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(G(566));var n=[];mt(this._fragmentFiber.child,!1,E0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=oy(this._fragmentFiber);if(a=t?a[1]||a[0]||ui(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=jn(a),Zp(e,t);return}if(a=jn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=jn(r),Zp(r,t)):jn(r).scrollIntoView(e),a+=t?-1:1}};function i3(e,n){return e=jn(e),Yg(e,n),!1}function Yg(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function qg(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,ul(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var o=0,d=0;d<Xt.length;d++){var m=Xt[d];(m.fragmentInstance!==n||m.observer!==i||m.instance!==e)&&(Xt[o++]=m)}Xt.length=o,i.observe(e)}),Yg(e,n))}function l3(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,ul(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?t3(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function ph(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":ph(t),vc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function s3(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Ps])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Pt(e.nextSibling),e===null)break}return null}function o3(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Pt(e.nextSibling),e===null))return null;return e}function Pg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Pt(e.nextSibling),e===null))return null;return e}function vh(e){return e.data==="$?"||e.data==="$~"}function z0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function u3(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Pt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var yh=null;function Xp(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Pt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Fp(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function c3(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function d3(e){Vp(function(){Vp(function(n){return e(n)})})}function Kg(e,n,t){switch(n=As(t),e){case"html":if(e=n.documentElement,!e)throw Error(G(452));return e;case"head":if(e=n.head,!e)throw Error(G(453));return e;case"body":if(e=n.body,!e)throw Error(G(454));return e;default:throw Error(G(451))}}function $g(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Fe(e,n,a,null,Yw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ua&&(e.onclick=null),vc(e)}function ef(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);vc(e)}var Kt=new Map,Wp=new Set;function Ds(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var La=Ie.d;Ie.d={f:f3,r:h3,D:m3,C:p3,L:v3,m:y3,X:b3,S:g3,M:x3};function f3(){var e=La.f(),n=Oc();return e||n}function h3(e){var n=bl(e);n!==null&&n.tag===5&&n.type==="form"?j1(n):La.r(e)}var Tl=typeof document>"u"?null:document;function Vg(e,n,t){var a=Tl;if(a&&typeof n=="string"&&n){var r=kt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Wp.has(r)||(Wp.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),$n(n,"link",e),Mn(n),a.head.appendChild(n)))}}function m3(e){La.D(e),Vg("dns-prefetch",e,null)}function p3(e,n){La.C(e,n),Vg("preconnect",e,n)}function v3(e,n,t){La.L(e,n,t);var a=Tl;if(a&&e&&n){var r='link[rel="preload"][as="'+kt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+kt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+kt(t.imageSizes)+'"]')):r+='[href="'+kt(e)+'"]';var i=r;switch(n){case"style":i=cl(e);break;case"script":i=El(e)}if(!(Kt.has(i)||(e=an({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Kt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Qs(i))||n==="script"&&a.querySelector(Zs(i))))){var o=a.createElement("link");$n(o,"link",e),n==="style"&&(o[Du]=!0,o.onload=o.onerror=function(){Sy(o)}),Mn(o),a.head.appendChild(o)}}}function y3(e,n){La.m(e,n);var t=Tl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+kt(a)+'"][href="'+kt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=El(e)}if(!Kt.has(i)&&(e=an({rel:"modulepreload",href:e},n),Kt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Zs(i)))return}a=t.createElement("link"),$n(a,"link",e),Mn(a),t.head.appendChild(a)}}}function g3(e,n,t){La.S(e,n,t);var a=Tl;if(a&&e){var r=Vi(a).hoistableStyles,i=cl(e);n=n||"default";var o=r.get(i);if(!o){var d={loading:0,preload:null};if(o=a.querySelector(Qs(i)))d.loading=5;else{e=an({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Kt.get(i))&&C0(e,t);var m=o=a.createElement("link");Mn(m),$n(m,"link",e),m._p=new Promise(function(v,b){m.onload=v,m.onerror=b}),m.addEventListener("load",function(){d.loading|=1}),m.addEventListener("error",function(){d.loading|=2}),d.loading|=4,mu(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:d},r.set(i,o)}}}function b3(e,n){La.X(e,n);var t=Tl;if(t&&e){var a=Vi(t).hoistableScripts,r=El(e),i=a.get(r);i||(i=t.querySelector(Zs(r)),i||(e=an({src:e,async:!0},n),(n=Kt.get(r))&&_0(e,n),i=t.createElement("script"),Mn(i),$n(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function x3(e,n){La.M(e,n);var t=Tl;if(t&&e){var a=Vi(t).hoistableScripts,r=El(e),i=a.get(r);i||(i=t.querySelector(Zs(r)),i||(e=an({src:e,async:!0,type:"module"},n),(n=Kt.get(r))&&_0(e,n),i=t.createElement("script"),Mn(i),$n(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Jp(e,n,t,a){var r=(r=lr.current)?Ds(r):null;if(!r)throw Error(G(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=cl(t.href),n=Vi(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=cl(t.href);var i=Vi(r).hoistableStyles,o=i.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=r.querySelector(Qs(e)))?i._p||(o.instance=i,o.state.loading=5):(i=Kt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Kt.set(e,i)),S3(r,e,i,o.state))),n&&a===null)throw Error(G(528,""));return o}if(n&&a!==null)throw Error(G(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=El(t),n=Vi(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(G(444,e))}}function cl(e){return'href="'+kt(e)+'"'}function Qs(e){return'link[rel="stylesheet"]['+e+"]"}function Gg(e){return an({},e,{"data-precedence":e.precedence,precedence:null})}function S3(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Du]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Du]=!0,n.onload=n.onerror=Sy.bind(null,n),$n(n,"link",t),Mn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function El(e){return'[src="'+kt(e)+'"]'}function Zs(e){return"script[async]"+e}function ev(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+kt(t.href)+'"]');if(a)return n.instance=a,Mn(a),a;var r=an({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Mn(a),$n(a,"style",r),mu(a,t.precedence,e),n.instance=a;case"stylesheet":r=cl(t.href);var i=e.querySelector(Qs(r));if(i)return n.state.loading|=4,n.instance=i,Mn(i),i;a=Gg(t),(r=Kt.get(r))&&C0(a,r),i=(e.ownerDocument||e).createElement("link"),Mn(i);var o=i;return o._p=new Promise(function(d,m){o.onload=d,o.onerror=m}),$n(i,"link",a),n.state.loading|=4,mu(i,t.precedence,e),n.instance=i;case"script":return i=El(t.src),(r=e.querySelector(Zs(i)))?(n.instance=r,Mn(r),r):(a=t,(r=Kt.get(i))&&(a=an({},t),_0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Mn(r),$n(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(G(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,mu(a,t.precedence,e));return n.instance}function mu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,o=0;o<a.length;o++){var d=a[o];if(d.dataset.precedence===n)i=d;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function C0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function _0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var pu=null;function nv(e,n,t){if(pu===null){var a=new Map,r=pu=new Map;r.set(t,a)}else r=pu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[Ps]||i[Yn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(n)||"";o=e+o;var d=a.get(o);d?d.push(i):a.set(o,[i])}}return a}function gh(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function w3(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function tv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Ig(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function Qg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function av(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Qg(n),e.suspenseyImages.push(n)),e=z3.bind(e),n.decode().then(e,e))}function T3(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=cl(a.href),i=n.querySelector(Qs(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Rs.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Mn(i);return}i=n.ownerDocument||n,a=Gg(a),(r=Kt.get(r))&&C0(a,r),i=i.createElement("link"),Mn(i);var o=i;o._p=new Promise(function(d,m){o.onload=d,o.onerror=m}),$n(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=Rs.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var vu=0;function E3(e,n){return e.stylesheets&&e.count===0&&yu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&yu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&vu===0&&(vu=62500*Pw());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&yu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>vu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function Zg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)yu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Rs(){this.count--,Zg(this)}function z3(){this.imgCount--,Zg(this)}var nc=null;function yu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,nc=new Map,n.forEach(C3,e),nc=null,Rs.call(e))}function C3(e,n){if(!(n.state.loading&4)){var t=nc.get(e);if(t)var a=t.get(null);else{t=new Map,nc.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}r=n.instance,o=r.getAttribute("data-precedence"),i=t.get(o)||a,i===a&&t.set(null,r),t.set(o,r),this.count++,a=Rs.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var dl={$$typeof:oa,Provider:null,Consumer:null,_currentValue:Vr,_currentValue2:Vr,_threadCount:0};function _3(e,n,t,a,r,i,o,d,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=zd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=zd(0),this.hiddenUpdates=zd(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function Xg(e,n,t,a,r,i,o,d,m,v,b,T){return e=new _3(e,n,t,o,m,v,b,T,d),n=1,i===!0&&(n|=24),i=ft(3,null,null,n),e.current=i,i.stateNode=e,n=Ih(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},Xh(i),e}function Fg(e){return e?(e=ki,e):ki}function Wg(e,n,t,a,r,i){r=Fg(r),a.context===null?a.context=r:a.pendingContext=r,a=or(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=ur(e,a,n),t!==null&&(ht(t,e,n),us(t,e,n))}function rv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function N0(e,n){rv(e,n),(e=e.alternate)&&rv(e,n)}function Jg(e){if(e.tag===13||e.tag===31){var n=fi(e,67108864);n!==null&&ht(n,e,67108864),N0(e,67108864)}}function iv(e){if(e.tag===13||e.tag===31){var n=jt();n=Bh(n);var t=fi(e,n);t!==null&&ht(t,e,n),N0(e,n)}}var fl=!0;function N3(e,n,t,a){var r=Ce.T;Ce.T=null;var i=Ie.p;try{Ie.p=2,j0(e,n,t,a)}finally{Ie.p=i,Ce.T=r}}function j3(e,n,t,a){var r=Ce.T;Ce.T=null;var i=Ie.p;try{Ie.p=8,j0(e,n,t,a)}finally{Ie.p=i,Ce.T=r}}function j0(e,n,t,a){if(fl){var r=bh(a);if(r===null)Fd(e,n,a,tc,t),lv(e,a);else if(A3(r,e,n,t,a))a.stopPropagation();else if(lv(e,a),n&4&&-1<O3.indexOf(e)){for(;r!==null;){var i=bl(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Lr(i.pendingLanes);if(o!==0){var d=i;for(d.pendingLanes|=2,d.entangledLanes|=2;o;){var m=1<<31-Nt(o);d.entanglements[1]|=m,o&=~m}va(i),!(Ge&6)&&(Xu=Ct()+500,Is(0))}}break;case 31:case 13:d=fi(i,2),d!==null&&ht(d,i,2),Oc(),N0(i,2)}if(i=bh(a),i===null&&Fd(e,n,a,tc,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Fd(e,n,a,null,t)}}function bh(e){return e=Lh(e),O0(e)}var tc=null;function O0(e){if(tc=null,e=qr(e),e!==null){var n=Ls(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=iy(n),e!==null)return e;e=null}else if(t===31){if(e=ly(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return tc=e,null}function e2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Px()){case fy:return 2;case hy:return 8;case Au:case Kx:return 32;case my:return 268435456;default:return 32}default:return 32}}var xh=!1,hr=null,mr=null,pr=null,Ms=new Map,Bs=new Map,Ja=[],O3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function lv(e,n){switch(e){case"focusin":case"focusout":hr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":pr=null;break;case"pointerover":case"pointerout":Ms.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bs.delete(n.pointerId)}}function $l(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=bl(n),n!==null&&Jg(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function A3(e,n,t,a,r){switch(n){case"focusin":return hr=$l(hr,e,n,t,a,r),!0;case"dragenter":return mr=$l(mr,e,n,t,a,r),!0;case"mouseover":return pr=$l(pr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return Ms.set(i,$l(Ms.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,Bs.set(i,$l(Bs.get(i)||null,e,n,t,a,r)),!0}return!1}function n2(e){var n=qr(e.target);if(n!==null){var t=Ls(n);if(t!==null){if(n=t.tag,n===13){if(n=iy(t),n!==null){e.blockedOn=n,Rm(e.priority,function(){iv(t)});return}}else if(n===31){if(n=ly(t),n!==null){e.blockedOn=n,Rm(e.priority,function(){iv(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function gu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=bh(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Tf=a,t.target.dispatchEvent(a),Tf=null}else return n=bl(t),n!==null&&Jg(n),e.blockedOn=t,!1;n.shift()}return!0}function sv(e,n,t){gu(e)&&t.delete(n)}function D3(){xh=!1,hr!==null&&gu(hr)&&(hr=null),mr!==null&&gu(mr)&&(mr=null),pr!==null&&gu(pr)&&(pr=null),Ms.forEach(sv),Bs.forEach(sv)}function Vo(e,n){e.blockedOn===n&&(e.blockedOn=null,xh||(xh=!0,On.unstable_scheduleCallback(On.unstable_NormalPriority,D3)))}var Go=null;function ov(e){Go!==e&&(Go=e,On.unstable_scheduleCallback(On.unstable_NormalPriority,function(){Go===e&&(Go=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(O0(a||t)===null)continue;break}var i=bl(t);i!==null&&(e.splice(n,3),n-=3,kf(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function hl(e){function n(m){return Vo(m,e)}hr!==null&&Vo(hr,e),mr!==null&&Vo(mr,e),pr!==null&&Vo(pr,e),Ms.forEach(n),Bs.forEach(n);for(var t=0;t<Ja.length;t++){var a=Ja[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Ja.length&&(t=Ja[0],t.blockedOn===null);)n2(t),t.blockedOn===null&&Ja.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],o=r[pt]||null;if(typeof i=="function")o||ov(t);else if(o){var d=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[pt]||null)d=o.formAction;else if(O0(r)!==null)continue}else d=o.action;typeof d=="function"?t[a+1]=d:(t.splice(a,3),a-=3),ov(t)}}}function t2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function A0(e){this._internalRoot=e}Rc.prototype.render=A0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(G(409));var t=n.current,a=jt();Wg(t,a,e,n,null,null)};Rc.prototype.unmount=A0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Wg(e.current,2,null,e,null,null),Oc(),n[gl]=null}};function Rc(e){this._internalRoot=e}Rc.prototype.unstable_scheduleHydration=function(e){if(e){var n=xy();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Ja.length&&n!==0&&n<Ja[t].priority;t++);Ja.splice(t,0,e),t===0&&n2(e)}};var uv=ay.version;if(uv!=="19.3.1")throw Error(G(527,uv,"19.3.1"));Ie.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(G(188)):(e=Object.keys(e).join(","),Error(G(268,e)));return e=Ax(n),e=e!==null?sy(e):null,e=e===null?null:e.stateNode,e};var R3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ce,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Io=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Io.isDisabled&&Io.supportsFiber)try{ks=Io.inject(R3),_t=Io}catch{}}hc.createRoot=function(e,n){if(!ry(e))throw Error(G(299));var t=!1,a="",r=H1,i=L1,o=k1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=Xg(e,1,!1,null,null,t,a,null,r,i,o,t2),e[gl]=n.current,w0(e),new A0(n)};hc.hydrateRoot=function(e,n,t){if(!ry(e))throw Error(G(299));var a=!1,r="",i=H1,o=L1,d=k1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=Xg(e,1,!0,n,t??null,a,r,m,i,o,d,t2),n.context=Fg(null),t=n.current,a=jt(),a=Bh(a),r=or(a),r.callback=null,ur(t,r,a),t=a,n.current.lanes=t,qs(n,t),va(n),e[gl]=n.current,w0(e),new Rc(n)};hc.version="19.3.1";function a2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a2)}catch(e){console.error(e)}}a2(),Fv.exports=hc;var M3=Fv.exports;const B3={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},U3="--accent",H3=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function L3(e){return typeof e=="string"&&H3.test(e.trim())}function k3(e,n){var a;const t="documentElement"in n?n.documentElement:n;L3(e.accentColor)&&t.style.setProperty(U3,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,n)=>({zh:e,en:n}),Y3=[1,2,3],q3=["mainProduct","service","thirdParty"],P3=[2,3,4,5],K3=[1,2,3,4,5],$3=[1,2,3,4,5],V3=["q1","q2","q3","q4","y2","y3","y4","y5"],cv={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},G3=[-.5,.5],I3=[0,.6],ac=[0,1],r2=[0,1e6],dv=[0,1e8],Q3=[0,1e5],Z3=1,X3=10,F3=[1,50],W3=0,J3=.5,eT=.1,i2={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},l2={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},nT=["E","F","G","H"],tT=["I","J","K","L","M"],aT=["H","I","J","K","L"],rT=["H","I","J","K","L","M","N","O"],Qo={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},iT={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function lT(e){const n=iT[e.id];return n===void 0?e:{...e,anchor:n}}const Xr=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),sT=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),oT=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),uT=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${J3} && plan[${JSON.stringify(e)}] > ${eT}`}),cT=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),gs={source:"待補來源",asOf:"unverified"},dT=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...gs},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...gs},{segment:"消費硬體回購",range:[.15,.4],...gs}],fT=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...gs}]},hT=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...gs}],ml=e=>ie(`收入流 ${e}`,`Stream ${e}`),mT=(e,n)=>ie(`收入流 ${e}：${cv[n].zh}`,`Stream ${e}: ${cv[n].en}`);function pT(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${ml(e).zh}名稱`,`${ml(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${i2[e].name}`,repeat:"stream"}}function vT(e,n,t){const a=`product.stream.${e}.element.${n}`,r=mT(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},o=P3.map((T,S)=>({id:`${a}.priceChange.${T}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${T} 年調價`,`${r.en} price change, year ${T}`),question:ie(`第 ${T} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${T}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:G3,...T===2?{benchmarks:hT()}:{},sanityRules:[sT()],leverage:"low",source:`T1!${nT[S]}${t}`,repeat:"year"})),d=K3.map((T,S)=>{const w=`${a}.grossMargin.${T}`,E=T>1?`${a}.grossMargin.${T-1}`:void 0;return{id:w,session:1,unit:"percent",label:ie(`${r.zh} 第 ${T} 年毛利率`,`${r.en} gross margin, year ${T}`),question:ie(`第 ${T} 年，每賣 100 元能留下幾元毛利？`,`In year ${T}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:ac,...T===1?{benchmarks:fT(n)}:{},sanityRules:E===void 0?[Xr()]:[Xr(),cT(E)],leverage:"high",source:`T1!${tT[S]}${t}`,repeat:"year"}}),m=(T,S,w,E,O,H)=>({id:`${a}.${T}`,session:1,unit:"percent",label:ie(`${r.zh} ${w}`,`${r.en} ${E}`),question:O,why:H,affects:["revenue","grossProfit"],default:0,validRange:ac,sanityRules:[Xr()],leverage:"medium",source:`T1!${S}${t}`,repeat:"element"}),v={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:Z3,sanityRules:[oT()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function b(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...o,...d,v,...b()]}function yT(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${ml(e).zh} 回購率`,`${ml(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:W3,benchmarks:dT(),sanityRules:[Xr(),uT(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function gT(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${ml(e).zh} 流失率`,`${ml(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:I3,sanityRules:[Xr()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function bT(e){const n=i2[e];return[pT(e),...q3.flatMap(t=>vT(e,t,n.elements[t])),yT(e,n.elements.mainProduct),gT(e)]}function xT(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:ie("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:dv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:ac,sanityRules:[Xr()],leverage:"low",source:"T1!F36"},a=$3.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出（自己填）`,`Capex you enter, year ${r}`),question:ie(`第 ${r} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${r}?`),why:ie("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:dv,leverage:"low",source:`T1!${aT[i]}37`,repeat:"year"}));return[e,n,t,...a]}function ST(e,n,t){const a=l2[e],r=`product.${e}.role.${n}`,i=ie(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),o={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},d={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:r2,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:ac,sanityRules:[Xr()],leverage:"low",source:`T1!F${t}`,repeat:"role"},v={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},b=V3.map((T,S)=>({id:`${r}.headcount.${T}`,session:1,unit:"count",label:ie(`${i.zh}人數（${Qo[T].zh}）`,`${i.en} headcount (${Qo[T].en})`),question:ie(`${Qo[T].zh}這一期的起始人數是多少？`,`How many people do you start ${Qo[T].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Q3,leverage:"low",source:`T1!${rT[S]}${t}`,repeat:"period"}));return[o,d,m,v,...b]}function fv(e){const n=l2[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:r2,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:X3,validRange:F3,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>ST(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}const wT=[...Y3.flatMap(bT),...xT(),...fv("dev"),...fv("support")].map(lT),D0=["q1","q2","q3","q4","y2","y3","y4","y5"],TT={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},s2={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},R0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},M0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},ET={1:0,2:25,3:50},la={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},zT={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function CT(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const _T={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},B0=[0,1e4],NT=[0,1e3],o2=[0,1e6],jT=[0,1e5],hv=[0,1e8],OT=[1,100],AT=[0,1],DT=10,RT=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],MT=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:RT},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],BT="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function UT(){const e=[];for(const n of[1,2,3])for(const t of MT)for(const a of D0){const r=t.id==="direct.local.unitsPerHC",i=[la];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(zT),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(CT(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${R0[a]}）`,en:`${t.labelEn} (${M0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?B0:NT,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${TT[a]}${t.row+ET[n]}`,repeat:BT})}return e}const HT=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],u2="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function LT(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:u2}}function kT(){const e=[];for(const n of HT){const t=LT();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:o2,sanityRules:[la],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:DT,validRange:OT,sanityRules:[la],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of D0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${R0[a]}）`,en:`${n.roleEn} headcount (${M0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:B0,sanityRules:[la],source:`T2!${s2[a]}${n.row}`,repeat:u2})}return e}const YT=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],qT={1:"K",2:"L",3:"M",4:"N",5:"O"};function PT(){const e=[];for(const n of YT){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:o2,sanityRules:[la],source:`T2!D${n.row}`});for(const t of D0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${R0[t]}）`,en:`${n.roleEn} headcount (${M0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:B0,sanityRules:[la],source:`T2!${s2[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:hv,sanityRules:[la],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:AT,sanityRules:[la,_T],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:hv,sanityRules:[la],source:`T2!${qT[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:jT,sanityRules:[la],source:"T2!D117"}),e}const KT=[...UT(),...kT(),...PT()],pl=[0,1],si=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),$T="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",VT=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:$T}),GT=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:pl,sanityRules:[si()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:pl,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[si(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],IT=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],QT=IT.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:pl,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[si(),VT()],leverage:"high",source:`T3!${e.cell}`})),c2=[1,2,3,4,5],d2=["D","E","F","G","H"],ZT=c2.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:pl,sanityRules:[si()],leverage:"low",source:`T3!${d2[n]}18`,repeat:"y=1..5"})),XT=c2.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:pl,sanityRules:[si(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${d2[n]}19`,repeat:"y=1..5"})),FT=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:pl,sanityRules:[si()],leverage:"high",source:"T3!D13"},...QT,...ZT,...XT],U0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],WT=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Mc=[];U0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;Mc.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});U0.forEach(({row:e},n)=>{const t=n+1;Mc.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});U0.forEach(({row:e},n)=>{const t=n+1;WT.forEach(a=>{Mc.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const JT=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[si()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],eE=[...GT,...FT,...Mc,...JT],Bc=[...wT,...KT,...eE];function mv(e){return Bc.filter(n=>n.session===e)}var f2={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(Sm,function(){var t=function(l,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(c,f){c.__proto__=f}||function(c,f){for(var h in f)Object.prototype.hasOwnProperty.call(f,h)&&(c[h]=f[h])},t(l,s)};function a(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(l,s);function c(){this.constructor=l}l.prototype=s===null?Object.create(s):(c.prototype=s.prototype,new c)}var r=function(){return r=Object.assign||function(s){for(var c,f=1,h=arguments.length;f<h;f++){c=arguments[f];for(var p in c)Object.prototype.hasOwnProperty.call(c,p)&&(s[p]=c[p])}return s},r.apply(this,arguments)};function i(l,s,c){for(var f=0,h=s.length,p;f<h;f++)(p||!(f in s))&&(p||(p=Array.prototype.slice.call(s,0,f)),p[f]=s[f]);return l.concat(p||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var o=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Sm,d=Object.keys,m=Array.isArray;typeof Promise<"u"&&!o.Promise&&(o.Promise=Promise);function v(l,s){return typeof s!="object"||d(s).forEach(function(c){l[c]=s[c]}),l}var b=Object.getPrototypeOf,T={}.hasOwnProperty;function S(l,s){return T.call(l,s)}function w(l,s){typeof s=="function"&&(s=s(b(l))),(typeof Reflect>"u"?d:Reflect.ownKeys)(s).forEach(function(c){O(l,c,s[c])})}var E=Object.defineProperty;function O(l,s,c,f){E(l,s,v(c&&S(c,"get")&&typeof c.get=="function"?{get:c.get,set:c.set,configurable:!0}:{value:c,configurable:!0,writable:!0},f))}function H(l){return{from:function(s){return l.prototype=Object.create(s.prototype),O(l.prototype,"constructor",l),{extend:w.bind(null,l.prototype)}}}}var N=Object.getOwnPropertyDescriptor;function _(l,s){var c=N(l,s),f;return c||(f=b(l))&&_(f,s)}var A=[].slice;function D(l,s,c){return A.call(l,s,c)}function V(l,s){return s(l)}function W(l){if(!l)throw new Error("Assertion Failed")}function ee(l){o.setImmediate?setImmediate(l):setTimeout(l,0)}function ae(l,s){return l.reduce(function(c,f,h){var p=s(f,h);return p&&(c[p[0]]=p[1]),c},{})}function me(l,s){if(typeof s=="string"&&S(l,s))return l[s];if(!s)return l;if(typeof s!="string"){for(var c=[],f=0,h=s.length;f<h;++f){var p=me(l,s[f]);c.push(p)}return c}var x=s.indexOf(".");if(x!==-1){var z=l[s.substr(0,x)];return z==null?void 0:me(z,s.substr(x+1))}}function ce(l,s,c){if(!(!l||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof s!="string"&&"length"in s){W(typeof c!="string"&&"length"in c);for(var f=0,h=s.length;f<h;++f)ce(l,s[f],c[f])}else{var p=s.indexOf(".");if(p!==-1){var x=s.substr(0,p),z=s.substr(p+1);if(z==="")c===void 0?m(l)&&!isNaN(parseInt(x))?l.splice(x,1):delete l[x]:l[x]=c;else{var C=l[x];if(!C||!S(l,x)){if(c===void 0)return;C=l[x]={}}ce(C,z,c)}}else c===void 0?m(l)&&!isNaN(parseInt(s))?l.splice(s,1):delete l[s]:l[s]=c}}function Ve(l,s){typeof s=="string"?ce(l,s,void 0):"length"in s&&[].map.call(s,function(c){ce(l,c,void 0)})}function Me(l){var s={};for(var c in l)S(l,c)&&(s[c]=l[c]);return s}var dn=[].concat;function Le(l){return dn.apply([],l)}var fn="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Le([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(s){return s+l+"Array"})}))).filter(function(l){return o[l]}),te=new Set(fn.map(function(l){return o[l]}));function ye(l){var s={};for(var c in l)if(S(l,c)){var f=l[c];s[c]=!f||typeof f!="object"||te.has(f.constructor)?f:ye(f)}return s}var X=null;function de(l){X=new WeakMap;var s=$(l);return X=null,s}function $(l){if(!l||typeof l!="object")return l;var s=X.get(l);if(s)return s;if(m(l)){s=[],X.set(l,s);for(var c=0,f=l.length;c<f;++c)s.push($(l[c]))}else if(te.has(l.constructor))s=l;else{var h=b(l);s=h===Object.prototype?{}:Object.create(h),X.set(l,s);for(var p in l)S(l,p)&&(s[p]=$(l[p]))}return s}var re={}.toString;function xe(l){return re.call(l).slice(8,-1)}var Ke=typeof Symbol<"u"?Symbol.iterator:"@@iterator",nn=typeof Ke=="symbol"?function(l){var s;return l!=null&&(s=l[Ke])&&s.apply(l)}:function(){return null};function Ze(l,s){var c=l.indexOf(s);return c>=0&&l.splice(c,1),c>=0}var le={};function hn(l){var s,c,f,h;if(arguments.length===1){if(m(l))return l.slice();if(this===le&&typeof l=="string")return[l];if(h=nn(l)){for(c=[];f=h.next(),!f.done;)c.push(f.value);return c}if(l==null)return[l];if(s=l.length,typeof s=="number"){for(c=new Array(s);s--;)c[s]=l[s];return c}return[l]}for(s=arguments.length,c=new Array(s);s--;)c[s]=arguments[s];return c}var Fn=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},vt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Wn=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],yt=vt.concat(Wn),pe={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ve(l,s){this.name=l,this.message=s}H(ve).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Oe(l,s){return l+". Errors: "+Object.keys(s).map(function(c){return s[c].toString()}).filter(function(c,f,h){return h.indexOf(c)===f}).join(`
`)}function ne(l,s,c,f){this.failures=s,this.failedKeys=f,this.successCount=c,this.message=Oe(l,s)}H(ne).from(ve);function Ae(l,s){this.name="BulkError",this.failures=Object.keys(s).map(function(c){return s[c]}),this.failuresByPos=s,this.message=Oe(l,this.failures)}H(Ae).from(ve);var rn=yt.reduce(function(l,s){return l[s]=s+"Error",l},{}),Un=ve,J=yt.reduce(function(l,s){var c=s+"Error";function f(h,p){this.name=c,h?typeof h=="string"?(this.message="".concat(h).concat(p?`
 `+p:""),this.inner=p||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=pe[s]||c,this.inner=null)}return H(f).from(Un),l[s]=f,l},{});J.Syntax=SyntaxError,J.Type=TypeError,J.Range=RangeError;var Pe=Wn.reduce(function(l,s){return l[s+"Error"]=J[s],l},{});function Hn(l,s){if(!l||l instanceof ve||l instanceof TypeError||l instanceof SyntaxError||!l.name||!Pe[l.name])return l;var c=new Pe[l.name](s||l.message,l);return"stack"in l&&O(c,"stack",{get:function(){return this.inner.stack}}),c}var mn=yt.reduce(function(l,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(l[s+"Error"]=J[s]),l},{});mn.ModifyError=ne,mn.DexieError=ve,mn.BulkError=Ae;function De(){}function Gn(l){return l}function xn(l,s){return l==null||l===Gn?s:function(c){return s(l(c))}}function Je(l,s){return function(){l.apply(this,arguments),s.apply(this,arguments)}}function gt(l,s){return l===De?s:function(){var c=l.apply(this,arguments);c!==void 0&&(arguments[0]=c);var f=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var p=s.apply(this,arguments);return f&&(this.onsuccess=this.onsuccess?Je(f,this.onsuccess):f),h&&(this.onerror=this.onerror?Je(h,this.onerror):h),p!==void 0?p:c}}function ya(l,s){return l===De?s:function(){l.apply(this,arguments);var c=this.onsuccess,f=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),c&&(this.onsuccess=this.onsuccess?Je(c,this.onsuccess):c),f&&(this.onerror=this.onerror?Je(f,this.onerror):f)}}function bt(l,s){return l===De?s:function(){var c=l.apply(this,arguments),f=arguments[0];v(f,c);var h=this.onsuccess,p=this.onerror;this.onsuccess=null,this.onerror=null;var x=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Je(h,this.onsuccess):h),p&&(this.onerror=this.onerror?Je(p,this.onerror):p),c===void 0?x===void 0?void 0:x:v(c,x)}}function K(l,s){return l===De?s:function(){return s.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function he(l,s){return l===De?s:function(){var c=l.apply(this,arguments);if(c&&typeof c.then=="function"){for(var f=this,h=arguments.length,p=new Array(h);h--;)p[h]=arguments[h];return c.then(function(){return s.apply(f,p)})}return s.apply(this,arguments)}}var Be=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function ka(l,s){Be=l}var $t={},_l=100,mi=typeof Promise>"u"?[]:function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,b(l),l];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,b(s),l]}(),Js=mi[0],Cn=mi[1],ga=mi[2],eo=Cn&&Cn.then,Jt=Js&&Js.constructor,Lc=!!ga;function Y2(){queueMicrotask(P2)}var Nl=function(l,s){jl.push([l,s]),no&&(Y2(),no=!1)},kc=!0,no=!0,zr=[],to=[],Yc=Gn,ba={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:De,pgp:!1,env:{},finalize:De},Se=ba,jl=[],Cr=0,ao=[];function fe(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=Se;if(typeof l!="function"){if(l!==$t)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Pc(this,this._value);return}this._state=null,this._value=null,++s.ref,q0(this,l)}var qc={get:function(){var l=Se,s=so;function c(f,h){var p=this,x=!l.global&&(l!==Se||s!==so),z=x&&!qa(),C=new fe(function(j,R){Kc(p,new Y0($0(f,l,x,z),$0(h,l,x,z),j,R,l))});return this._consoleTask&&(C._consoleTask=this._consoleTask),C}return c.prototype=$t,c},set:function(l){O(this,"then",l&&l.prototype===$t?qc:{get:function(){return l},set:qc.set})}};w(fe.prototype,{then:qc,_then:function(l,s){Kc(this,new Y0(null,null,l,s,Se))},catch:function(l){if(arguments.length===1)return this.then(null,l);var s=arguments[0],c=arguments[1];return typeof s=="function"?this.then(null,function(f){return f instanceof s?c(f):ro(f)}):this.then(null,function(f){return f&&f.name===s?c(f):ro(f)})},finally:function(l){return this.then(function(s){return fe.resolve(l()).then(function(){return s})},function(s){return fe.resolve(l()).then(function(){return ro(s)})})},timeout:function(l,s){var c=this;return l<1/0?new fe(function(f,h){var p=setTimeout(function(){return h(new J.Timeout(s))},l);c.then(f,h).finally(clearTimeout.bind(null,p))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&O(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),ba.env=K0();function Y0(l,s,c,f,h){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof s=="function"?s:null,this.resolve=c,this.reject=f,this.psd=h}w(fe,{all:function(){var l=hn.apply(null,arguments).map(oo);return new fe(function(s,c){l.length===0&&s([]);var f=l.length;l.forEach(function(h,p){return fe.resolve(h).then(function(x){l[p]=x,--f||s(l)},c)})})},resolve:function(l){if(l instanceof fe)return l;if(l&&typeof l.then=="function")return new fe(function(c,f){l.then(c,f)});var s=new fe($t,!0,l);return s},reject:ro,race:function(){var l=hn.apply(null,arguments).map(oo);return new fe(function(s,c){l.map(function(f){return fe.resolve(f).then(s,c)})})},PSD:{get:function(){return Se},set:function(l){return Se=l}},totalEchoes:{get:function(){return so}},newPSD:Ya,usePSD:_r,scheduler:{get:function(){return Nl},set:function(l){Nl=l}},rejectionMapper:{get:function(){return Yc},set:function(l){Yc=l}},follow:function(l,s){return new fe(function(c,f){return Ya(function(h,p){var x=Se;x.unhandleds=[],x.onunhandled=p,x.finalize=Je(function(){var z=this;K2(function(){z.unhandleds.length===0?h():p(z.unhandleds[0])})},x.finalize),l()},s,c,f)})}}),Jt&&(Jt.allSettled&&O(fe,"allSettled",function(){var l=hn.apply(null,arguments).map(oo);return new fe(function(s){l.length===0&&s([]);var c=l.length,f=new Array(c);l.forEach(function(h,p){return fe.resolve(h).then(function(x){return f[p]={status:"fulfilled",value:x}},function(x){return f[p]={status:"rejected",reason:x}}).then(function(){return--c||s(f)})})})}),Jt.any&&typeof AggregateError<"u"&&O(fe,"any",function(){var l=hn.apply(null,arguments).map(oo);return new fe(function(s,c){l.length===0&&c(new AggregateError([]));var f=l.length,h=new Array(f);l.forEach(function(p,x){return fe.resolve(p).then(function(z){return s(z)},function(z){h[x]=z,--f||c(new AggregateError(h))})})})}),Jt.withResolvers&&(fe.withResolvers=Jt.withResolvers));function q0(l,s){try{s(function(c){if(l._state===null){if(c===l)throw new TypeError("A promise cannot be resolved with itself.");var f=l._lib&&pi();c&&typeof c.then=="function"?q0(l,function(h,p){c instanceof fe?c._then(h,p):c.then(h,p)}):(l._state=!0,l._value=c,P0(l)),f&&vi()}},Pc.bind(null,l))}catch(c){Pc(l,c)}}function Pc(l,s){if(to.push(s),l._state===null){var c=l._lib&&pi();s=Yc(s),l._state=!1,l._value=s,$2(l),P0(l),c&&vi()}}function P0(l){var s=l._listeners;l._listeners=[];for(var c=0,f=s.length;c<f;++c)Kc(l,s[c]);var h=l._PSD;--h.ref||h.finalize(),Cr===0&&(++Cr,Nl(function(){--Cr===0&&$c()},[]))}function Kc(l,s){if(l._state===null){l._listeners.push(s);return}var c=l._state?s.onFulfilled:s.onRejected;if(c===null)return(l._state?s.resolve:s.reject)(l._value);++s.psd.ref,++Cr,Nl(q2,[c,l,s])}function q2(l,s,c){try{var f,h=s._value;!s._state&&to.length&&(to=[]),f=Be&&s._consoleTask?s._consoleTask.run(function(){return l(h)}):l(h),!s._state&&to.indexOf(h)===-1&&V2(s),c.resolve(f)}catch(p){c.reject(p)}finally{--Cr===0&&$c(),--c.psd.ref||c.psd.finalize()}}function P2(){_r(ba,function(){pi()&&vi()})}function pi(){var l=kc;return kc=!1,no=!1,l}function vi(){var l,s,c;do for(;jl.length>0;)for(l=jl,jl=[],c=l.length,s=0;s<c;++s){var f=l[s];f[0].apply(null,f[1])}while(jl.length>0);kc=!0,no=!0}function $c(){var l=zr;zr=[],l.forEach(function(f){f._PSD.onunhandled.call(null,f._value,f)});for(var s=ao.slice(0),c=s.length;c;)s[--c]()}function K2(l){function s(){l(),ao.splice(ao.indexOf(s),1)}ao.push(s),++Cr,Nl(function(){--Cr===0&&$c()},[])}function $2(l){zr.some(function(s){return s._value===l._value})||zr.push(l)}function V2(l){for(var s=zr.length;s;)if(zr[--s]._value===l._value){zr.splice(s,1);return}}function ro(l){return new fe($t,!1,l)}function pn(l,s){var c=Se;return function(){var f=pi(),h=Se;try{return Pa(c,!0),l.apply(this,arguments)}catch(p){s&&s(p)}finally{Pa(h,!1),f&&vi()}}}var An={awaits:0,echoes:0,id:0},G2=0,io=[],lo=0,so=0,I2=0;function Ya(l,s,c,f){var h=Se,p=Object.create(h);p.parent=h,p.ref=0,p.global=!1,p.id=++I2,ba.env,p.env=Lc?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},s&&v(p,s),++h.ref,p.finalize=function(){--this.parent.ref||this.parent.finalize()};var x=_r(p,l,c,f);return p.ref===0&&p.finalize(),x}function yi(){return An.id||(An.id=++G2),++An.awaits,An.echoes+=_l,An.id}function qa(){return An.awaits?(--An.awaits===0&&(An.id=0),An.echoes=An.awaits*_l,!0):!1}(""+eo).indexOf("[native code]")===-1&&(yi=qa=De);function oo(l){return An.echoes&&l&&l.constructor===Jt?(yi(),l.then(function(s){return qa(),s},function(s){return qa(),Sn(s)})):l}function Q2(l){++so,(!An.echoes||--An.echoes===0)&&(An.echoes=An.awaits=An.id=0),io.push(Se),Pa(l,!0)}function Z2(){var l=io[io.length-1];io.pop(),Pa(l,!1)}function Pa(l,s){var c=Se;if((s?An.echoes&&(!lo++||l!==Se):lo&&(!--lo||l!==Se))&&queueMicrotask(s?Q2.bind(null,l):Z2),l!==Se&&(Se=l,c===ba&&(ba.env=K0()),Lc)){var f=ba.env.Promise,h=l.env;(c.global||l.global)&&(Object.defineProperty(o,"Promise",h.PromiseProp),f.all=h.all,f.race=h.race,f.resolve=h.resolve,f.reject=h.reject,h.allSettled&&(f.allSettled=h.allSettled),h.any&&(f.any=h.any))}}function K0(){var l=o.Promise;return Lc?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(o,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function _r(l,s,c,f,h){var p=Se;try{return Pa(l,!0),s(c,f,h)}finally{Pa(p,!1)}}function $0(l,s,c,f){return typeof l!="function"?l:function(){var h=Se;c&&yi(),Pa(s,!0);try{return l.apply(this,arguments)}finally{Pa(h,!1),f&&queueMicrotask(qa)}}}function Vc(l){Promise===Jt&&An.echoes===0?lo===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var Sn=fe.reject;function Gc(l,s,c,f){if(!l.idbdb||!l._state.openComplete&&!Se.letThrough&&!l._vip){if(l._state.openComplete)return Sn(new J.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return Sn(new J.DatabaseClosed);l.open().catch(De)}return l._state.dbReadyPromise.then(function(){return Gc(l,s,c,f)})}else{var h=l._createTransaction(s,c,l._dbSchema);try{h.create(),l._state.PR1398_maxLoop=3}catch(p){return p.name===rn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Gc(l,s,c,f)})):Sn(p)}return h._promise(s,function(p,x){return Ya(function(){return Se.trans=h,f(p,x,h)})}).then(function(p){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?p:h._completion.then(function(){return p})})}}var V0="4.4.7",Nr="￿",Ic=-1/0,xa="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",G0="String expected.",I0=1e3,uo="__dbnames",Qc="readonly",Zc="readwrite";function jr(l,s){return l?s?function(){return l.apply(this,arguments)&&s.apply(this,arguments)}:l:s}var Q0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function co(l){return typeof l=="string"&&!/\./.test(l)?function(s){return s[l]===void 0&&l in s&&(s=de(s),delete s[l]),s}:function(s){return s}}function Z0(){throw J.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function qe(l,s){try{var c=X0(l),f=X0(s);if(c!==f)return c==="Array"?1:f==="Array"?-1:c==="binary"?1:f==="binary"?-1:c==="string"?1:f==="string"?-1:c==="Date"?1:f!=="Date"?NaN:-1;switch(c){case"number":case"Date":case"string":return l>s?1:l<s?-1:0;case"binary":return F2(F0(l),F0(s));case"Array":return X2(l,s)}}catch{}return NaN}function X2(l,s){for(var c=l.length,f=s.length,h=c<f?c:f,p=0;p<h;++p){var x=qe(l[p],s[p]);if(x!==0)return x}return c===f?0:c<f?-1:1}function F2(l,s){for(var c=l.length,f=s.length,h=c<f?c:f,p=0;p<h;++p)if(l[p]!==s[p])return l[p]<s[p]?-1:1;return c===f?0:c<f?-1:1}function X0(l){var s=typeof l;if(s!=="object")return s;if(ArrayBuffer.isView(l))return"binary";var c=xe(l);return c==="ArrayBuffer"?"binary":c}function F0(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function fo(l,s,c){var f=l.schema.yProps;return f?(s&&c.numFailures>0&&(s=s.filter(function(h,p){return!c.failures[p]})),Promise.all(f.map(function(h){var p=h.updatesTable;return s?l.db.table(p).where("k").anyOf(s).delete():l.db.table(p).clear()})).then(function(){return c})):c}var Ol=function(){function l(s){this["@@propmod"]=s}return l.prototype.execute=function(s){var c,f=this["@@propmod"];if(f.add!==void 0){var h=f.add;if(m(h))return i(i([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(f.remove!==void 0){var p=f.remove;if(m(p))return m(s)?s.filter(function(z){return!p.includes(z)}).sort():[];if(typeof p=="number")return Number(s)-p;if(typeof p=="bigint")try{return BigInt(s)-p}catch{return BigInt(0)-p}throw new TypeError("Invalid subtrahend ".concat(p))}var x=(c=f.replacePrefix)===null||c===void 0?void 0:c[0];return x&&typeof s=="string"&&s.startsWith(x)?f.replacePrefix[1]+s.substring(x.length):s},l}();function W0(l,s){for(var c=d(s),f=c.length,h=!1,p=0;p<f;++p){var x=c[p],z=s[x],C=me(l,x);z instanceof Ol?(ce(l,x,z.execute(C)),h=!0):C!==z&&(ce(l,x,z),h=!0)}return h}var J0=function(){function l(){}return l.prototype._trans=function(s,c,f){var h=this._tx||Se.trans,p=this.name,x=Be&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function z(R,U,L){if(!L.schema[p])throw new J.NotFound("Table "+p+" not part of transaction");return c(L.idbtrans,L)}var C=pi();try{var j=h&&h.db._novip===this.db._novip?h===Se.trans?h._promise(s,z,f):Ya(function(){return h._promise(s,z,f)},{trans:h,transless:Se.transless||Se}):Gc(this.db,s,[this.name],z);return x&&(j._consoleTask=x,j=j.catch(function(R){return console.trace(R),Sn(R)})),j}finally{C&&vi()}},l.prototype.get=function(s,c){var f=this;return s&&s.constructor===Object?this.where(s).first(c):s==null?Sn(new J.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return f.core.get({trans:h,key:s}).then(function(p){return f.hook.reading.fire(p)})}).then(c)},l.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var c=d(s);if(c.length===1)return this.where(c[0]).equals(s[c[0]]);var f=this.schema.indexes.concat(this.schema.primKey).filter(function(R){if(R.compound&&c.every(function(L){return R.keyPath.indexOf(L)>=0})){for(var U=0;U<c.length;++U)if(c.indexOf(R.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(R,U){return R.keyPath.length-U.keyPath.length})[0];if(f&&this.db._maxKey!==Nr){var h=f.keyPath.slice(0,c.length);return this.where(h).equals(h.map(function(R){return s[R]}))}!f&&Be&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(c.join("+"),"]"));var p=this.schema.idxByName;function x(R,U){return qe(R,U)===0}var z=c.reduce(function(R,U){var L=R[0],Q=R[1],M=p[U],B=s[U];return[L||M,L||!M?jr(Q,M&&M.multi?function(Y){var k=me(Y,U);return m(k)&&k.some(function(F){return x(B,F)})}:function(Y){return x(B,me(Y,U))}):Q]},[null,null]),C=z[0],j=z[1];return C?this.where(C.name).equals(s[C.keyPath]).filter(j):f?this.filter(j):this.where(c).equals("")},l.prototype.filter=function(s){return this.toCollection().and(s)},l.prototype.count=function(s){return this.toCollection().count(s)},l.prototype.offset=function(s){return this.toCollection().offset(s)},l.prototype.limit=function(s){return this.toCollection().limit(s)},l.prototype.each=function(s){return this.toCollection().each(s)},l.prototype.toArray=function(s){return this.toCollection().toArray(s)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(s){var c=this,f=c.db,h=c.name;this.schema.mappedClass=s,s.prototype instanceof Z0&&(s=function(C){a(j,C);function j(){return C!==null&&C.apply(this,arguments)||this}return Object.defineProperty(j.prototype,"db",{get:function(){return f},enumerable:!1,configurable:!0}),j.prototype.table=function(){return h},j}(s));for(var p=new Set,x=s.prototype;x;x=b(x))Object.getOwnPropertyNames(x).forEach(function(C){return p.add(C)});var z=function(C){if(!C)return C;var j=Object.create(s.prototype);for(var R in C)if(!p.has(R))try{j[R]=C[R]}catch{}return j};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=z,this.hook("reading",z),s},l.prototype.defineClass=function(){function s(c){v(this,c)}return this.mapToClass(s)},l.prototype.add=function(s,c){var f=this,h=this.schema.primKey,p=h.auto,x=h.keyPath,z=s;return x&&p&&(z=co(x)(s)),this._trans("readwrite",function(C){return f.core.mutate({trans:C,type:"add",keys:c!=null?[c]:null,values:[z]})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(x)try{ce(s,x,C)}catch{}return C})},l.prototype.upsert=function(s,c){var f=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(p){return f.core.get({trans:p,key:s}).then(function(x){var z=x??{};return W0(z,c),h&&ce(z,h,s),f.core.mutate({trans:p,type:"put",values:[z],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[c]}}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):!!x})})})},l.prototype.update=function(s,c){if(typeof s=="object"&&!m(s)){var f=me(s,this.schema.primKey.keyPath);return f===void 0?Sn(new J.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(f).modify(c)}else return this.where(":id").equals(s).modify(c)},l.prototype.put=function(s,c){var f=this,h=this.schema.primKey,p=h.auto,x=h.keyPath,z=s;return x&&p&&(z=co(x)(s)),this._trans("readwrite",function(C){return f.core.mutate({trans:C,type:"put",values:[z],keys:c!=null?[c]:null})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(x)try{ce(s,x,C)}catch{}return C})},l.prototype.delete=function(s){var c=this;return this._trans("readwrite",function(f){return c.core.mutate({trans:f,type:"delete",keys:[s]}).then(function(h){return fo(c,[s],h)}).then(function(h){return h.numFailures?fe.reject(h.failures[0]):void 0})})},l.prototype.clear=function(){var s=this;return this._trans("readwrite",function(c){return s.core.mutate({trans:c,type:"deleteRange",range:Q0}).then(function(f){return fo(s,null,f)})}).then(function(c){return c.numFailures?fe.reject(c.failures[0]):void 0})},l.prototype.bulkGet=function(s){var c=this;return this._trans("readonly",function(f){return c.core.getMany({keys:s,trans:f}).then(function(h){return h.map(function(p){return c.hook.reading.fire(p)})})})},l.prototype.bulkAdd=function(s,c,f){var h=this,p=Array.isArray(c)?c:void 0;f=f||(p?void 0:c);var x=f?f.allKeys:void 0;return this._trans("readwrite",function(z){var C=h.schema.primKey,j=C.auto,R=C.keyPath;if(R&&p)throw new J.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(p&&p.length!==s.length)throw new J.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,L=R&&j?s.map(co(R)):s;return h.core.mutate({trans:z,type:"add",keys:p,values:L,wantResults:x}).then(function(Q){var M=Q.numFailures,B=Q.results,Y=Q.lastResult,k=Q.failures,F=x?B:Y;if(M===0)return F;throw new Ae("".concat(h.name,".bulkAdd(): ").concat(M," of ").concat(U," operations failed"),k)})})},l.prototype.bulkPut=function(s,c,f){var h=this,p=Array.isArray(c)?c:void 0;f=f||(p?void 0:c);var x=f?f.allKeys:void 0;return this._trans("readwrite",function(z){var C=h.schema.primKey,j=C.auto,R=C.keyPath;if(R&&p)throw new J.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(p&&p.length!==s.length)throw new J.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,L=R&&j?s.map(co(R)):s;return h.core.mutate({trans:z,type:"put",keys:p,values:L,wantResults:x}).then(function(Q){var M=Q.numFailures,B=Q.results,Y=Q.lastResult,k=Q.failures,F=x?B:Y;if(M===0)return F;throw new Ae("".concat(h.name,".bulkPut(): ").concat(M," of ").concat(U," operations failed"),k)})})},l.prototype.bulkUpdate=function(s){var c=this,f=s.map(function(x){return x.key}),h=s.map(function(x){return x.changes}),p=[];return this._trans("readwrite",function(x){var z=c.core;return z.getMany({trans:x,keys:f,cache:"clone"}).then(function(C){var j=z.schema.primaryKey,R=j.outbound,U=j.extractKey,L=[],Q=[];s.forEach(function(B,Y){var k=B.key,F=B.changes,Z=C[Y];if(Z){for(var P=0,I=Object.keys(F);P<I.length;P++){var ue=I[P];ce(Z,ue,F[ue])}if(!R&&qe(U(Z),k)!==0)throw new J.Constraint("Cannot update primary key in bulkUpdate()");p.push(Y),L.push(k),Q.push(Z)}});var M=L.length;return z.mutate({trans:x,type:"put",keys:L,values:Q,updates:{keys:f,changeSpecs:h}}).then(function(B){var Y=B.numFailures,k=B.failures;if(Y===0)return M;for(var F=0,Z=Object.keys(k);F<Z.length;F++){var P=Z[F],I=p[Number(P)];if(I!=null){var ue=k[P];delete k[P],k[I]=ue}}throw new Ae("".concat(c.name,".bulkUpdate(): ").concat(Y," of ").concat(M," operations failed"),k)})})})},l.prototype.bulkDelete=function(s){var c=this,f=s.length;return this._trans("readwrite",function(h){return c.core.mutate({trans:h,type:"delete",keys:s}).then(function(p){return fo(c,s,p)})}).then(function(h){var p=h.numFailures,x=h.lastResult,z=h.failures;if(p===0)return x;throw new Ae("".concat(c.name,".bulkDelete(): ").concat(p," of ").concat(f," operations failed"),z)})},l}();function Al(l){var s={},c=function(z,C){if(C){for(var j=arguments.length,R=new Array(j-1);--j;)R[j-1]=arguments[j];return s[z].subscribe.apply(null,R),l}else if(typeof z=="string")return s[z]};c.addEventType=p;for(var f=1,h=arguments.length;f<h;++f)p(arguments[f]);return c;function p(z,C,j){if(typeof z=="object")return x(z);C||(C=K),j||(j=De);var R={subscribers:[],fire:j,subscribe:function(U){R.subscribers.indexOf(U)===-1&&(R.subscribers.push(U),R.fire=C(R.fire,U))},unsubscribe:function(U){R.subscribers=R.subscribers.filter(function(L){return L!==U}),R.fire=R.subscribers.reduce(C,j)}};return s[z]=c[z]=R,R}function x(z){d(z).forEach(function(C){var j=z[C];if(m(j))p(C,z[C][0],z[C][1]);else if(j==="asap")var R=p(C,Gn,function(){for(var L=arguments.length,Q=new Array(L);L--;)Q[L]=arguments[L];R.subscribers.forEach(function(M){ee(function(){M.apply(null,Q)})})});else throw new J.InvalidArgument("Invalid event config")})}}function Dl(l,s){return H(s).from({prototype:l}),s}function W2(l){return Dl(J0.prototype,function(c,f,h){this.db=l,this._tx=h,this.name=c,this.schema=f,this.hook=l._allTables[c]?l._allTables[c].hook:Al(null,{creating:[gt,De],reading:[xn,Gn],updating:[bt,De],deleting:[ya,De]})})}function gi(l,s){return!(l.filter||l.algorithm||l.or)&&(s?l.justLimit:!l.replayFilter)}function Xc(l,s){l.filter=jr(l.filter,s)}function Fc(l,s,c){var f=l.replayFilter;l.replayFilter=f?function(){return jr(f(),s())}:s,l.justLimit=c&&!f}function J2(l,s){l.isMatch=jr(l.isMatch,s)}function ho(l,s){if(l.isPrimKey)return s.primaryKey;var c=s.getIndexByKeyPath(l.index);if(!c)throw new J.Schema("KeyPath "+l.index+" on object store "+s.name+" is not indexed");return c}function em(l,s,c){var f=ho(l,s.schema);return s.openCursor({trans:c,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:f,range:l.range}})}function mo(l,s,c,f){var h=l.replayFilter?jr(l.filter,l.replayFilter()):l.filter;if(l.or){var p={},x=function(z,C,j){if(!h||h(C,j,function(L){return C.stop(L)},function(L){return C.fail(L)})){var R=C.primaryKey,U=""+R;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(R)),S(p,U)||(p[U]=!0,s(z,C,j))}};return Promise.all([l.or._iterate(x,c),nm(em(l,f,c),l.algorithm,x,!l.keysOnly&&l.valueMapper)])}else return nm(em(l,f,c),jr(l.algorithm,h),s,!l.keysOnly&&l.valueMapper)}function nm(l,s,c,f){var h=f?function(x,z,C){return c(f(x),z,C)}:c,p=pn(h);return l.then(function(x){if(x)return x.start(function(){var z=function(){return x.continue()};(!s||s(x,function(C){return z=C},function(C){x.stop(C),z=De},function(C){x.fail(C),z=De}))&&p(x.value,x,function(C){return z=C}),z()})})}var eb=function(){function l(){}return l.prototype._read=function(s,c){var f=this._ctx;return f.error?f.table._trans(null,Sn.bind(null,f.error)):f.table._trans("readonly",s).then(c)},l.prototype._write=function(s){var c=this._ctx;return c.error?c.table._trans(null,Sn.bind(null,c.error)):c.table._trans("readwrite",s,"locked")},l.prototype._addAlgorithm=function(s){var c=this._ctx;c.algorithm=jr(c.algorithm,s)},l.prototype._iterate=function(s,c){return mo(this._ctx,s,c,this._ctx.table.core)},l.prototype.clone=function(s){var c=Object.create(this.constructor.prototype),f=Object.create(this._ctx);return s&&v(f,s),c._ctx=f,c},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(s){var c=this._ctx;return this._read(function(f){return mo(c,s,f,c.table.core)})},l.prototype.count=function(s){var c=this;return this._read(function(f){var h=c._ctx,p=h.table.core;if(gi(h,!0))return p.count({trans:f,query:{index:ho(h,p.schema),range:h.range}}).then(function(z){return Math.min(z,h.limit)});var x=0;return mo(h,function(){return++x,!1},f,p).then(function(){return x})}).then(s)},l.prototype.sortBy=function(s,c){var f=s.split(".").reverse(),h=f[0],p=f.length-1;function x(j,R){return R?x(j[f[R]],R-1):j[h]}var z=this._ctx.dir==="next"?1:-1;function C(j,R){var U=x(j,p),L=x(R,p);return qe(U,L)*z}return this.toArray(function(j){return j.slice().sort(C)}).then(c)},l.prototype.toArray=function(s){var c=this;return this._read(function(f){var h=c._ctx;if(gi(h,!0)&&h.limit>0){var p=h.valueMapper,x=ho(h,h.table.core.schema);return h.table.core.query({trans:f,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:x,range:h.range}}).then(function(C){var j=C.result;return p?j.map(p):j})}else{var z=[];return mo(h,function(C){return z.push(C)},f,h.table.core).then(function(){return z})}},s)},l.prototype.offset=function(s){var c=this._ctx;return s<=0?this:(c.offset+=s,gi(c)?Fc(c,function(){var f=s;return function(h,p){return f===0?!0:f===1?(--f,!1):(p(function(){h.advance(f),f=0}),!1)}}):Fc(c,function(){var f=s;return function(){return--f<0}}),this)},l.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),Fc(this._ctx,function(){var c=s;return function(f,h,p){return--c<=0&&h(p),c>=0}},!0),this},l.prototype.until=function(s,c){return Xc(this._ctx,function(f,h,p){return s(f.value)?(h(p),c):!0}),this},l.prototype.first=function(s){return this.limit(1).toArray(function(c){return c[0]}).then(s)},l.prototype.last=function(s){return this.reverse().first(s)},l.prototype.filter=function(s){return Xc(this._ctx,function(c){return s(c.value)}),J2(this._ctx,s),this},l.prototype.and=function(s){return this.filter(s)},l.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(s){var c=this._ctx;return c.keysOnly=!c.isMatch,this.each(function(f,h){s(h.key,h)})},l.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},l.prototype.eachPrimaryKey=function(s){var c=this._ctx;return c.keysOnly=!c.isMatch,this.each(function(f,h){s(h.primaryKey,h)})},l.prototype.keys=function(s){var c=this._ctx;c.keysOnly=!c.isMatch;var f=[];return this.each(function(h,p){f.push(p.key)}).then(function(){return f}).then(s)},l.prototype.primaryKeys=function(s){var c=this._ctx;if(gi(c,!0)&&c.limit>0)return this._read(function(h){var p=ho(c,c.table.core.schema);return c.table.core.query({trans:h,values:!1,limit:c.limit,direction:c.dir==="prev"?"prev":void 0,query:{index:p,range:c.range}})}).then(function(h){var p=h.result;return p}).then(s);c.keysOnly=!c.isMatch;var f=[];return this.each(function(h,p){f.push(p.primaryKey)}).then(function(){return f}).then(s)},l.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},l.prototype.firstKey=function(s){return this.limit(1).keys(function(c){return c[0]}).then(s)},l.prototype.lastKey=function(s){return this.reverse().firstKey(s)},l.prototype.distinct=function(){var s=this._ctx,c=s.index&&s.table.schema.idxByName[s.index];if(!c||!c.multi)return this;var f={};return Xc(this._ctx,function(h){var p=h.primaryKey.toString(),x=S(f,p);return f[p]=!0,!x}),this},l.prototype.modify=function(s){var c=this,f=this._ctx;return this._write(function(h){var p;typeof s=="function"?p=s:p=function(k){return W0(k,s)};var x=f.table.core,z=x.schema.primaryKey,C=z.outbound,j=z.extractKey,R=200,U=c.db._options.modifyChunkSize;U&&(typeof U=="object"?R=U[x.name]||U["*"]||200:R=U);var L=[],Q=0,M=[],B=function(k,F){var Z=F.failures,P=F.numFailures;Q+=k-P;for(var I=0,ue=d(Z);I<ue.length;I++){var se=ue[I];L.push(Z[se])}},Y=s===tm;return c.clone().primaryKeys().then(function(k){var F=gi(f)&&f.limit===1/0&&(typeof s!="function"||Y)&&{index:f.index,range:f.range},Z=function(P){var I=Math.min(R,k.length-P),ue=k.slice(P,P+I);return(Y?Promise.resolve([]):x.getMany({trans:h,keys:ue,cache:"immutable"})).then(function(se){var oe=[],ge=[],ke=C?[]:null,we=Y?ue:[];if(!Y)for(var be=0;be<I;++be){var ze=se[be],_e={value:de(ze),primKey:k[P+be]};p.call(_e,_e.value,_e)!==!1&&(_e.value==null?we.push(k[P+be]):!C&&qe(j(ze),j(_e.value))!==0?(we.push(k[P+be]),oe.push(_e.value)):(ge.push(_e.value),C&&ke.push(k[P+be])))}return Promise.resolve(oe.length>0&&x.mutate({trans:h,type:"add",values:oe}).then(function(ln){for(var Te in ln.failures)we.splice(parseInt(Te),1);B(oe.length,ln)})).then(function(){return(ge.length>0||F&&typeof s=="object")&&x.mutate({trans:h,type:"put",keys:ke,values:ge,criteria:F,changeSpec:typeof s!="function"&&s,isAdditionalChunk:P>0}).then(function(ln){return B(ge.length,ln)})}).then(function(){return(we.length>0||F&&Y)&&x.mutate({trans:h,type:"delete",keys:we,criteria:F,isAdditionalChunk:P>0}).then(function(ln){return fo(f.table,we,ln)}).then(function(ln){return B(we.length,ln)})}).then(function(){return k.length>P+I&&Z(P+R)})})};return Z(0).then(function(){if(L.length>0)throw new ne("Error modifying one or more objects",L,Q,M);return k.length})})})},l.prototype.delete=function(){var s=this._ctx,c=s.range;return gi(s)&&!s.table.schema.yProps&&(s.isPrimKey||c.type===3)?this._write(function(f){var h=s.table.core.schema.primaryKey,p=c;return s.table.core.count({trans:f,query:{index:h,range:p}}).then(function(x){return s.table.core.mutate({trans:f,type:"deleteRange",range:p}).then(function(z){var C=z.failures,j=z.numFailures;if(j)throw new ne("Could not delete some values",Object.keys(C).map(function(R){return C[R]}),x-j);return x-j})})}):this.modify(tm)},l}(),tm=function(l,s){return s.value=null};function nb(l){return Dl(eb.prototype,function(c,f){this.db=l;var h=Q0,p=null;if(f)try{h=f()}catch(j){p=j}var x=c._ctx,z=x.table,C=z.hook.reading.fire;this._ctx={table:z,index:x.index,isPrimKey:!x.index||z.schema.primKey.keyPath&&x.index===z.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:p,or:x.or,valueMapper:C!==Gn?C:null}})}function tb(l,s){return l<s?-1:l===s?0:1}function ab(l,s){return l>s?-1:l===s?0:1}function xt(l,s,c){var f=l instanceof rm?new l.Collection(l):l;return f._ctx.error=c?new c(s):new TypeError(s),f}function bi(l){var s=new l.Collection(l,function(){return am("")});return s._addAlgorithm(function(){return!1}),s}function rb(l){return l==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function ib(l){return l==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function lb(l,s,c,f,h,p){for(var x=Math.min(l.length,f.length),z=-1,C=0;C<x;++C){var j=s[C];if(j!==f[C])return h(l[C],c[C])<0?l.substr(0,C)+c[C]+c.substr(C+1):h(l[C],f[C])<0?l.substr(0,C)+f[C]+c.substr(C+1):z>=0?l.substr(0,z)+s[z]+c.substr(z+1):null;h(l[C],j)<0&&(z=C)}return x<f.length&&p==="next"?l+c.substr(l.length):x<l.length&&p==="prev"?l.substr(0,c.length):z<0?null:l.substr(0,z)+f[z]+c.substr(z+1)}function po(l,s,c,f){var h,p,x,z,C,j,R,U=c.length;if(!c.every(function(B){return typeof B=="string"}))return xt(l,G0);function L(B){h=rb(B),p=ib(B),x=B==="next"?tb:ab;var Y=c.map(function(k){return{lower:p(k),upper:h(k)}}).sort(function(k,F){return x(k.lower,F.lower)});z=Y.map(function(k){return k.upper}),C=Y.map(function(k){return k.lower}),j=B,R=B==="next"?"":f}L("next");var Q=new l.Collection(l,function(){return Ka(z[0],C[U-1]+f)});Q._ondirectionchange=function(B){L(B)};var M=0;return Q._addAlgorithm(function(B,Y,k){var F=B.key;if(typeof F!="string")return!1;var Z=p(F);if(s(Z,C,M))return!0;for(var P=null,I=M;I<U;++I){var ue=lb(F,Z,z[I],C[I],x,j);ue===null&&P===null?M=I+1:(P===null||x(P,ue)>0)&&(P=ue)}return Y(P!==null?function(){B.continue(P+R)}:k),!1}),Q}function Ka(l,s,c,f){return{type:2,lower:l,upper:s,lowerOpen:c,upperOpen:f}}function am(l){return{type:1,lower:l,upper:l}}var rm=function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(s,c,f,h){f=f!==!1,h=h===!0;try{return this._cmp(s,c)>0||this._cmp(s,c)===0&&(f||h)&&!(f&&h)?bi(this):new this.Collection(this,function(){return Ka(s,c,!f,!h)})}catch{return xt(this,xa)}},l.prototype.equals=function(s){return s==null?xt(this,xa):new this.Collection(this,function(){return am(s)})},l.prototype.above=function(s){return s==null?xt(this,xa):new this.Collection(this,function(){return Ka(s,void 0,!0)})},l.prototype.aboveOrEqual=function(s){return s==null?xt(this,xa):new this.Collection(this,function(){return Ka(s,void 0,!1)})},l.prototype.below=function(s){return s==null?xt(this,xa):new this.Collection(this,function(){return Ka(void 0,s,!1,!0)})},l.prototype.belowOrEqual=function(s){return s==null?xt(this,xa):new this.Collection(this,function(){return Ka(void 0,s)})},l.prototype.startsWith=function(s){return typeof s!="string"?xt(this,G0):this.between(s,s+Nr,!0,!0)},l.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):po(this,function(c,f){return c.indexOf(f[0])===0},[s],Nr)},l.prototype.equalsIgnoreCase=function(s){return po(this,function(c,f){return c===f[0]},[s],"")},l.prototype.anyOfIgnoreCase=function(){var s=hn.apply(le,arguments);return s.length===0?bi(this):po(this,function(c,f){return f.indexOf(c)!==-1},s,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var s=hn.apply(le,arguments);return s.length===0?bi(this):po(this,function(c,f){return f.some(function(h){return c.indexOf(h)===0})},s,Nr)},l.prototype.anyOf=function(){var s=this,c=hn.apply(le,arguments),f=this._cmp;try{c.sort(f)}catch{return xt(this,xa)}if(c.length===0)return bi(this);var h=new this.Collection(this,function(){return Ka(c[0],c[c.length-1])});h._ondirectionchange=function(x){f=x==="next"?s._ascending:s._descending,c.sort(f)};var p=0;return h._addAlgorithm(function(x,z,C){for(var j=x.key;f(j,c[p])>0;)if(++p,p===c.length)return z(C),!1;return f(j,c[p])===0?!0:(z(function(){x.continue(c[p])}),!1)}),h},l.prototype.notEqual=function(s){return this.inAnyRange([[Ic,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var s=hn.apply(le,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return xt(this,xa)}var c=s.reduce(function(f,h){return f?f.concat([[f[f.length-1][1],h]]):[[Ic,h]]},null);return c.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(c,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(s,c){var f=this,h=this._cmp,p=this._ascending,x=this._descending,z=this._min,C=this._max;if(s.length===0)return bi(this);if(!s.every(function(I){return I[0]!==void 0&&I[1]!==void 0&&p(I[0],I[1])<=0}))return xt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",J.InvalidArgument);var j=!c||c.includeLowers!==!1,R=c&&c.includeUppers===!0;function U(I,ue){for(var se=0,oe=I.length;se<oe;++se){var ge=I[se];if(h(ue[0],ge[1])<0&&h(ue[1],ge[0])>0){ge[0]=z(ge[0],ue[0]),ge[1]=C(ge[1],ue[1]);break}}return se===oe&&I.push(ue),I}var L=p;function Q(I,ue){return L(I[0],ue[0])}var M;try{M=s.reduce(U,[]),M.sort(Q)}catch{return xt(this,xa)}var B=0,Y=R?function(I){return p(I,M[B][1])>0}:function(I){return p(I,M[B][1])>=0},k=j?function(I){return x(I,M[B][0])>0}:function(I){return x(I,M[B][0])>=0};function F(I){return!Y(I)&&!k(I)}var Z=Y,P=new this.Collection(this,function(){return Ka(M[0][0],M[M.length-1][1],!j,!R)});return P._ondirectionchange=function(I){I==="next"?(Z=Y,L=p):(Z=k,L=x),M.sort(Q)},P._addAlgorithm(function(I,ue,se){for(var oe=I.key;Z(oe);)if(++B,B===M.length)return ue(se),!1;return F(oe)?!0:(f._cmp(oe,M[B][1])===0||f._cmp(oe,M[B][0])===0||ue(function(){L===p?I.continue(M[B][0]):I.continue(M[B][1])}),!1)}),P},l.prototype.startsWithAnyOf=function(){var s=hn.apply(le,arguments);return s.every(function(c){return typeof c=="string"})?s.length===0?bi(this):this.inAnyRange(s.map(function(c){return[c,c+Nr]})):xt(this,"startsWithAnyOf() only works with strings")},l}();function sb(l){return Dl(rm.prototype,function(c,f,h){if(this.db=l,this._ctx={table:c,index:f===":id"?null:f,or:h},this._cmp=this._ascending=qe,this._descending=function(p,x){return qe(x,p)},this._max=function(p,x){return qe(p,x)>0?p:x},this._min=function(p,x){return qe(p,x)<0?p:x},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new J.MissingAPI})}function Vt(l){return pn(function(s){return Rl(s),l(s.target.error),!1})}function Rl(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var vo="storagemutated",Wc="x-storagemutated-1",$a=Al(null,vo),ob=function(){function l(){}return l.prototype._lock=function(){return W(!Se.global),++this._reculock,this._reculock===1&&!Se.global&&(Se.lockOwnerFor=this),this},l.prototype._unlock=function(){if(W(!Se.global),--this._reculock===0)for(Se.global||(Se.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{_r(s[1],s[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&Se.lockOwnerFor!==this},l.prototype.create=function(s){var c=this;if(!this.mode)return this;var f=this.db.idbdb,h=this.db._state.dbOpenError;if(W(!this.idbtrans),!s&&!f)switch(h&&h.name){case"DatabaseClosedError":throw new J.DatabaseClosed(h);case"MissingAPIError":throw new J.MissingAPI(h.message,h);default:throw new J.OpenFailed(h)}if(!this.active)throw new J.TransactionInactive;return W(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):f.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=pn(function(p){Rl(p),c._reject(s.error)}),s.onabort=pn(function(p){Rl(p),c.active&&c._reject(new J.Abort(s.error)),c.active=!1,c.on("abort").fire(p)}),s.oncomplete=pn(function(){c.active=!1,c._resolve(),"mutatedParts"in s&&$a.storagemutated.fire(s.mutatedParts)}),this},l.prototype._promise=function(s,c,f){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return Sn(new J.ReadOnly("Transaction is readonly"));if(!this.active)return Sn(new J.TransactionInactive);if(this._locked())return new fe(function(x,z){h._blockedFuncs.push([function(){h._promise(s,c,f).then(x,z)},Se])});if(f)return Ya(function(){var x=new fe(function(z,C){h._lock();var j=c(z,C,h);j&&j.then&&j.then(z,C)});return x.finally(function(){return h._unlock()}),x._lib=!0,x});var p=new fe(function(x,z){var C=c(x,z,h);C&&C.then&&C.then(x,z)});return p._lib=!0,p},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(s){var c=this._root(),f=fe.resolve(s);if(c._waitingFor)c._waitingFor=c._waitingFor.then(function(){return f});else{c._waitingFor=f,c._waitingQueue=[];var h=c.idbtrans.objectStore(c.storeNames[0]);(function x(){for(++c._spinCount;c._waitingQueue.length;)c._waitingQueue.shift()();c._waitingFor&&(h.get(-1/0).onsuccess=x)})()}var p=c._waitingFor;return new fe(function(x,z){f.then(function(C){return c._waitingQueue.push(pn(x.bind(null,C)))},function(C){return c._waitingQueue.push(pn(z.bind(null,C)))}).finally(function(){c._waitingFor===p&&(c._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new J.Abort))},l.prototype.table=function(s){var c=this._memoizedTables||(this._memoizedTables={});if(S(c,s))return c[s];var f=this.schema[s];if(!f)throw new J.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,f,this);return h.core=this.db.core.table(s),c[s]=h,h},l}();function ub(l){return Dl(ob.prototype,function(c,f,h,p,x){var z=this;c!=="readonly"&&f.forEach(function(C){var j,R=(j=h[C])===null||j===void 0?void 0:j.yProps;R&&(f=f.concat(R.map(function(U){return U.updatesTable})))}),this.db=l,this.mode=c,this.storeNames=f,this.schema=h,this.chromeTransactionDurability=p,this.idbtrans=null,this.on=Al(this,"complete","error","abort"),this.parent=x||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(C,j){z._resolve=C,z._reject=j}),this._completion.then(function(){z.active=!1,z.on.complete.fire()},function(C){var j=z.active;return z.active=!1,z.on.error.fire(C),z.parent?z.parent._reject(C):j&&z.idbtrans&&z.idbtrans.abort(),Sn(C)})})}function Jc(l,s,c,f,h,p,x,z){return{name:l,keyPath:s,unique:c,multi:f,auto:h,compound:p,src:(c&&!x?"&":"")+(f?"*":"")+(h?"++":"")+im(s),type:z}}function im(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function ed(l,s,c){return{name:l,primKey:s,indexes:c,mappedClass:null,idxByName:ae(c,function(f){return[f.name,f]})}}function cb(l){return l.length===1?l[0]:l}var Ml=function(l){try{return l.only([[]]),Ml=function(){return[[]]},[[]]}catch{return Ml=function(){return Nr},Nr}};function nd(l){return l==null?function(){}:typeof l=="string"?db(l):function(s){return me(s,l)}}function db(l){var s=l.split(".");return s.length===1?function(c){return c[l]}:function(c){return me(c,l)}}function lm(l){return[].slice.call(l)}var fb=0;function Bl(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function hb(l,s,c){function f(L,Q){var M=lm(L.objectStoreNames),B=M.length>0?Q.objectStore(M[0]):{};return{schema:{name:L.name,tables:M.map(function(Y){return Q.objectStore(Y)}).map(function(Y){var k=Y.keyPath,F=Y.autoIncrement,Z=m(k),P=k==null,I={},ue={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:P,compound:Z,keyPath:k,autoIncrement:F,unique:!0,extractKey:nd(k)},indexes:lm(Y.indexNames).map(function(se){return Y.index(se)}).map(function(se){var oe=se.name,ge=se.unique,ke=se.multiEntry,we=se.keyPath,be=m(we),ze={name:oe,compound:be,keyPath:we,unique:ge,multiEntry:ke,extractKey:nd(we)};return I[Bl(we)]=ze,ze}),getIndexByKeyPath:function(se){return I[Bl(se)]}};return I[":id"]=ue.primaryKey,k!=null&&(I[Bl(k)]=ue.primaryKey),ue})},hasGetAll:M.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function h(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Q=L.lower,M=L.upper,B=L.lowerOpen,Y=L.upperOpen,k=Q===void 0?M===void 0?null:s.upperBound(M,!!Y):M===void 0?s.lowerBound(Q,!!B):s.bound(Q,M,!!B,!!Y);return k}function p(L){var Q=L.name;function M(k){var F=k.trans,Z=k.type,P=k.keys,I=k.values,ue=k.range;return new Promise(function(se,oe){se=pn(se);var ge=F.objectStore(Q),ke=ge.keyPath==null,we=Z==="put"||Z==="add";if(!we&&Z!=="delete"&&Z!=="deleteRange")throw new Error("Invalid operation type: "+Z);var be=(P||I||{length:1}).length;if(P&&I&&P.length!==I.length)throw new Error("Given keys array must have same length as given values array.");if(be===0)return se({numFailures:0,failures:{},results:[],lastResult:void 0});var ze,_e=[],ln=[],Te=0,_n=function(Ln){++Te,Rl(Ln)};if(Z==="deleteRange"){if(ue.type===4)return se({numFailures:Te,failures:ln,results:[],lastResult:void 0});ue.type===3?_e.push(ze=ge.clear()):_e.push(ze=ge.delete(h(ue)))}else{var Dt=we?ke?[I,P]:[I,null]:[P,null],Jn=Dt[0],Dr=Dt[1];if(we)for(var Qn=0;Qn<be;++Qn)_e.push(ze=Dr&&Dr[Qn]!==void 0?ge[Z](Jn[Qn],Dr[Qn]):ge[Z](Jn[Qn])),ze.onerror=_n;else for(var Qn=0;Qn<be;++Qn)_e.push(ze=ge[Z](Jn[Qn])),ze.onerror=_n}var Rt=function(Ln){var Rr=Ln.target.result;_e.forEach(function(Gt,No){return Gt.error!=null&&(ln[No]=Gt.error)}),se({numFailures:Te,failures:ln,results:Z==="delete"?P:_e.map(function(Gt){return Gt.result}),lastResult:Rr})};ze.onerror=function(Ln){_n(Ln),Rt(Ln)},ze.onsuccess=Rt})}function B(k){var F=k.trans,Z=k.values,P=k.query,I=k.reverse,ue=k.unique;return new Promise(function(se,oe){se=pn(se);var ge=P.index,ke=P.range,we=F.objectStore(Q),be=ge.isPrimaryKey?we:we.index(ge.name),ze=I?ue?"prevunique":"prev":ue?"nextunique":"next",_e=Z||!("openKeyCursor"in be)?be.openCursor(h(ke),ze):be.openKeyCursor(h(ke),ze);_e.onerror=Vt(oe),_e.onsuccess=pn(function(ln){var Te=_e.result;if(!Te){se(null);return}Te.___id=++fb,Te.done=!1;var _n=Te.continue.bind(Te),Dt=Te.continuePrimaryKey;Dt&&(Dt=Dt.bind(Te));var Jn=Te.advance.bind(Te),Dr=function(){throw new Error("Cursor not started")},Qn=function(){throw new Error("Cursor not stopped")};Te.trans=F,Te.stop=Te.continue=Te.continuePrimaryKey=Te.advance=Dr,Te.fail=pn(oe),Te.next=function(){var Rt=this,Ln=1;return this.start(function(){return Ln--?Rt.continue():Rt.stop()}).then(function(){return Rt})},Te.start=function(Rt){var Ln=new Promise(function(Gt,No){Gt=pn(Gt),_e.onerror=Vt(No),Te.fail=No,Te.stop=function(nx){Te.stop=Te.continue=Te.continuePrimaryKey=Te.advance=Qn,Gt(nx)}}),Rr=function(){if(_e.result)try{Rt()}catch(Gt){Te.fail(Gt)}else Te.done=!0,Te.start=function(){throw new Error("Cursor behind last entry")},Te.stop()};return _e.onsuccess=pn(function(Gt){_e.onsuccess=Rr,Rr()}),Te.continue=_n,Te.continuePrimaryKey=Dt,Te.advance=Jn,Rr(),Ln},se(Te)},oe)})}function Y(k,F){return function(Z){return new Promise(function(P,I){var ue;P=pn(P);var se=Z.trans,oe=Z.values,ge=Z.limit,ke=Z.query,we=(ue=Z.direction)!==null&&ue!==void 0?ue:"next",be=ge===1/0?void 0:ge,ze=ke.index,_e=ke.range,ln=se.objectStore(Q),Te=ze.isPrimaryKey?ln:ln.index(ze.name),_n=h(_e);if(ge===0)return P({result:[]});if(F){var Dt={query:_n,count:be,direction:we},Jn=oe?Te.getAll(Dt):Te.getAllKeys(Dt);Jn.onsuccess=function(Ln){return P({result:Ln.target.result})},Jn.onerror=Vt(I)}else if(k&&we==="next"){var Jn=oe?Te.getAll(_n,be):Te.getAllKeys(_n,be);Jn.onsuccess=function(Rr){return P({result:Rr.target.result})},Jn.onerror=Vt(I)}else{var Dr=0,Qn=oe||!("openKeyCursor"in Te)?Te.openCursor(_n,we):Te.openKeyCursor(_n,we),Rt=[];Qn.onsuccess=function(){var Ln=Qn.result;if(!Ln)return P({result:Rt});if(Rt.push(oe?Ln.value:Ln.primaryKey),++Dr===ge)return P({result:Rt});Ln.continue()},Qn.onerror=Vt(I)}})}}return{name:Q,schema:L,mutate:M,getMany:function(k){var F=k.trans,Z=k.keys;return new Promise(function(P,I){P=pn(P);for(var ue=F.objectStore(Q),se=Z.length,oe=new Array(se),ge=0,ke=0,we,be=function(Te){var _n=Te.target;(oe[_n._pos]=_n.result)!=null,++ke===ge&&P(oe)},ze=Vt(I),_e=0;_e<se;++_e){var ln=Z[_e];ln!=null&&(we=ue.get(Z[_e]),we._pos=_e,we.onsuccess=be,we.onerror=ze,++ge)}ge===0&&P(oe)})},get:function(k){var F=k.trans,Z=k.key;return new Promise(function(P,I){P=pn(P);var ue=F.objectStore(Q),se=ue.get(Z);se.onsuccess=function(oe){return P(oe.target.result)},se.onerror=Vt(I)})},query:Y(C,j),openCursor:B,count:function(k){var F=k.query,Z=k.trans,P=F.index,I=F.range;return new Promise(function(ue,se){var oe=Z.objectStore(Q),ge=P.isPrimaryKey?oe:oe.index(P.name),ke=h(I),we=ke?ge.count(ke):ge.count();we.onsuccess=pn(function(be){return ue(be.target.result)}),we.onerror=Vt(se)})}}}var x=f(l,c),z=x.schema,C=x.hasGetAll,j=x.hasIdb3Features,R=z.tables.map(function(L){return p(L)}),U={};return R.forEach(function(L){return U[L.name]=L}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(L){var Q=U[L];if(!Q)throw new Error("Table '".concat(L,"' not found"));return U[L]},MIN_KEY:-1/0,MAX_KEY:Ml(s),schema:z}}function mb(l,s){return s.reduce(function(c,f){var h=f.create;return r(r({},c),h(c))},l)}function pb(l,s,c,f){var h=c.IDBKeyRange;c.indexedDB;var p=mb(hb(s,h,f),l.dbcore);return{dbcore:p}}function yo(l,s){var c=s.db,f=pb(l._middlewares,c,l._deps,s);l.core=f.dbcore,l.tables.forEach(function(h){var p=h.name;l.core.schema.tables.some(function(x){return x.name===p})&&(h.core=l.core.table(p),l[p]instanceof l.Table&&(l[p].core=h.core))})}function go(l,s,c,f){c.forEach(function(h){var p=f[h];s.forEach(function(x){var z=_(x,h);(!z||"value"in z&&z.value===void 0)&&(x===l.Transaction.prototype||x instanceof l.Transaction?O(x,h,{get:function(){return this.table(h)},set:function(C){E(this,h,{value:C,writable:!0,configurable:!0,enumerable:!0})}}):x[h]=new l.Table(h,p))})})}function td(l,s){s.forEach(function(c){for(var f in c)c[f]instanceof l.Table&&delete c[f]})}function vb(l,s){return l._cfg.version-s._cfg.version}function yb(l,s,c,f){var h=l._dbSchema;c.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=ed("$meta",om("")[0],[]),l._storeNames.push("$meta"));var p=l._createTransaction("readwrite",l._storeNames,h);p.create(c),p._completion.catch(f);var x=p._reject.bind(p),z=Se.transless||Se;Ya(function(){if(Se.trans=p,Se.transless=z,s===0)d(h).forEach(function(C){rd(c,C,h[C].primKey,h[C].indexes)}),yo(l,c),fe.follow(function(){return l.on.populate.fire(p)}).catch(x);else return yo(l,c),bb(l,p,s).then(function(C){return xb(l,C,p,c)}).catch(x)})}function gb(l,s){sm(l._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var c=xo(l,l.idbdb,s);So(l,l._dbSchema,s);for(var f=ad(c,l._dbSchema),h=function(j){if(j.change.length||j.recreate)return console.warn("Unable to patch indexes of table ".concat(j.name," because it has changes on the type of index or primary key.")),{value:void 0};var R=s.objectStore(j.name);j.add.forEach(function(U){Be&&console.debug("Dexie upgrade patch: Creating missing index ".concat(j.name,".").concat(U.src)),bo(R,U)})},p=0,x=f.change;p<x.length;p++){var z=x[p],C=h(z);if(typeof C=="object")return C.value}}function bb(l,s,c){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(f){return f??c}):fe.resolve(c)}function xb(l,s,c,f){var h=[],p=l._versions,x=l._dbSchema=xo(l,l.idbdb,f),z=p.filter(function(j){return j._cfg.version>=s});if(z.length===0)return fe.resolve();z.forEach(function(j){h.push(function(){var R=x,U=j._cfg.dbschema;So(l,R,f),So(l,U,f),x=l._dbSchema=U;var L=ad(R,U);L.add.forEach(function(F){rd(f,F[0],F[1].primKey,F[1].indexes)}),L.change.forEach(function(F){if(F.recreate)throw new J.Upgrade("Not yet support for changing primary key");var Z=f.objectStore(F.name);F.add.forEach(function(P){return bo(Z,P)}),F.change.forEach(function(P){Z.deleteIndex(P.name),bo(Z,P)}),F.del.forEach(function(P){return Z.deleteIndex(P)})});var Q=j._cfg.contentUpgrade;if(Q&&j._cfg.version>s){yo(l,f),c._memoizedTables={};var M=Me(U);L.del.forEach(function(F){M[F]=R[F]}),td(l,[l.Transaction.prototype]),go(l,[l.Transaction.prototype],d(M),M),c.schema=M;var B=Fn(Q);B&&yi();var Y,k=fe.follow(function(){if(Y=Q(c),Y&&B){var F=qa.bind(null,null);Y.then(F,F)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):k.then(function(){return Y})}}),h.push(function(R){var U=j._cfg.dbschema;Sb(U,R),td(l,[l.Transaction.prototype]),go(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),c.schema=l._dbSchema}),h.push(function(R){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===j._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(U){return U!=="$meta"})):R.objectStore("$meta").put(j._cfg.version,"version"))})});function C(){return h.length?fe.resolve(h.shift()(c.idbtrans)).then(C):fe.resolve()}return C().then(function(){sm(x,f)})}function ad(l,s){var c={del:[],add:[],change:[]},f;for(f in l)s[f]||c.del.push(f);for(f in s){var h=l[f],p=s[f];if(!h)c.add.push([f,p]);else{var x={name:f,def:p,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(p.primKey.keyPath||"")||h.primKey.auto!==p.primKey.auto)x.recreate=!0,c.change.push(x);else{var z=h.idxByName,C=p.idxByName,j=void 0;for(j in z)C[j]||x.del.push(j);for(j in C){var R=z[j],U=C[j];R?R.src!==U.src&&x.change.push(U):x.add.push(U)}(x.del.length>0||x.add.length>0||x.change.length>0)&&c.change.push(x)}}}return c}function rd(l,s,c,f){var h=l.db.createObjectStore(s,c.keyPath?{keyPath:c.keyPath,autoIncrement:c.auto}:{autoIncrement:c.auto});return f.forEach(function(p){return bo(h,p)}),h}function sm(l,s){d(l).forEach(function(c){s.db.objectStoreNames.contains(c)||(Be&&console.debug("Dexie: Creating missing table",c),rd(s,c,l[c].primKey,l[c].indexes))})}function Sb(l,s){[].slice.call(s.db.objectStoreNames).forEach(function(c){return l[c]==null&&s.db.deleteObjectStore(c)})}function bo(l,s){l.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function xo(l,s,c){var f={},h=D(s.objectStoreNames,0);return h.forEach(function(p){for(var x=c.objectStore(p),z=x.keyPath,C=Jc(im(z),z||"",!0,!1,!!x.autoIncrement,z&&typeof z!="string",!0),j=[],R=0;R<x.indexNames.length;++R){var U=x.index(x.indexNames[R]);z=U.keyPath;var L=Jc(U.name,z,!!U.unique,!!U.multiEntry,!1,z&&typeof z!="string",!1);j.push(L)}f[p]=ed(p,C,j)}),f}function wb(l,s,c){l.verno=s.version/10;var f=l._dbSchema=xo(l,s,c);l._storeNames=D(s.objectStoreNames,0),go(l,[l._allTables],d(f),f)}function Tb(l,s){var c=xo(l,l.idbdb,s),f=ad(c,l._dbSchema);return!(f.add.length||f.change.some(function(h){return h.add.length||h.change.length}))}function So(l,s,c){for(var f=c.db.objectStoreNames,h=0;h<f.length;++h){var p=f[h],x=c.objectStore(p);l._hasGetAll="getAll"in x;for(var z=0;z<x.indexNames.length;++z){var C=x.indexNames[z],j=x.index(C).keyPath,R=typeof j=="string"?j:"["+D(j).join("+")+"]";if(s[p]){var U=s[p].idxByName[R];U&&(U.name=C,delete s[p].idxByName[R],s[p].idxByName[C]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&o.WorkerGlobalScope&&o instanceof o.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function om(l){return l.split(",").map(function(s,c){var f,h=s.split(":"),p=(f=h[1])===null||f===void 0?void 0:f.trim();s=h[0].trim();var x=s.replace(/([&*]|\+\+)/g,""),z=/^\[/.test(x)?x.match(/^\[(.*)\]$/)[1].split("+"):x;return Jc(x,z||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(z),c===0,p)})}var Eb=function(){function l(){}return l.prototype._createTableSchema=function(s,c,f){return ed(s,c,f)},l.prototype._parseIndexSyntax=function(s){return om(s)},l.prototype._parseStoresSpec=function(s,c){var f=this;d(s).forEach(function(h){if(s[h]!==null){var p=f._parseIndexSyntax(s[h]),x=p.shift();if(!x)throw new J.Schema("Invalid schema for table "+h+": "+s[h]);if(x.unique=!0,x.multi)throw new J.Schema("Primary key cannot be multiEntry*");p.forEach(function(C){if(C.auto)throw new J.Schema("Only primary key can be marked as autoIncrement (++)");if(!C.keyPath)throw new J.Schema("Index must have a name and cannot be an empty string")});var z=f._createTableSchema(h,x,p);c[h]=z}})},l.prototype.stores=function(s){var c=this.db;this._cfg.storesSource=this._cfg.storesSource?v(this._cfg.storesSource,s):s;var f=c._versions,h={},p={};return f.forEach(function(x){v(h,x._cfg.storesSource),p=x._cfg.dbschema={},x._parseStoresSpec(h,p)}),c._dbSchema=p,td(c,[c._allTables,c,c.Transaction.prototype]),go(c,[c._allTables,c,c.Transaction.prototype,this._cfg.tables],d(p),p),c._storeNames=d(p),this},l.prototype.upgrade=function(s){return this._cfg.contentUpgrade=he(this._cfg.contentUpgrade||De,s),this},l}();function zb(l){return Dl(Eb.prototype,function(c){this.db=l,this._cfg={version:c,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Ul=Cb();function Cb(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,s=new FinalizationRegistry(function(x){l.delete(x)}),c=function(){return Array.from(l).map(function(x){return x.deref()}).filter(function(x){return x!==void 0})},f=function(x){var z=new WeakRef(x._novip);if(l.add(z),s.register(x._novip,z,z),l.size>x._options.maxConnections){var C=l.values().next().value;l.delete(C),s.unregister(C)}},h=function(x){if(x)for(var z=l.values(),C=z.next();!C.done;){var j=C.value;if(j.deref()===x._novip){l.delete(j),s.unregister(j);return}C=z.next()}};return{toArray:c,add:f,remove:h}}else{var p=[],c=function(){return p},f=function(j){p.push(j._novip)},h=function(j){if(j){var R=p.indexOf(j._novip);R!==-1&&p.splice(R,1)}};return{toArray:c,add:f,remove:h}}}function id(l,s){var c=l._dbNamesDB;return c||(c=l._dbNamesDB=new Sa(uo,{addons:[],indexedDB:l,IDBKeyRange:s}),c.version(1).stores({dbnames:"name"})),c.table("dbnames")}function ld(l){return l&&typeof l.databases=="function"}function _b(l){var s=l.indexedDB,c=l.IDBKeyRange;return ld(s)?Promise.resolve(s.databases()).then(function(f){return f.map(function(h){return h.name}).filter(function(h){return h!==uo})}):id(s,c).toCollection().primaryKeys()}function Nb(l,s){var c=l.indexedDB,f=l.IDBKeyRange;!ld(c)&&s!==uo&&id(c,f).put({name:s}).catch(De)}function jb(l,s){var c=l.indexedDB,f=l.IDBKeyRange;!ld(c)&&s!==uo&&id(c,f).delete(s).catch(De)}function sd(l){return Ya(function(){return Se.letThrough=!0,l()})}function Ob(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(c){var f=function(){return indexedDB.databases().finally(c)};s=setInterval(f,100),f()}).finally(function(){return clearInterval(s)})}var od;function ud(l){return!("from"in l)}var In=function(l,s){if(this)v(this,arguments.length?{d:1,from:l,to:arguments.length>1?s:l}:{d:0});else{var c=new In;return l&&"d"in l&&v(c,l),c}};w(In.prototype,(od={add:function(l){return Ll(this,l),this},addKey:function(l){return Hl(this,l,l),this},addKeys:function(l){var s=this;return l.forEach(function(c){return Hl(s,c,c)}),this},hasKey:function(l){var s=wo(this).next(l).value;return s&&qe(s.from,l)<=0&&qe(s.to,l)>=0}},od[Ke]=function(){return wo(this)},od));function Hl(l,s,c){var f=qe(s,c);if(!isNaN(f)){if(f>0)throw RangeError();if(ud(l))return v(l,{from:s,to:c,d:1});var h=l.l,p=l.r;if(qe(c,l.from)<0)return h?Hl(h,s,c):l.l={from:s,to:c,d:1,l:null,r:null},cm(l);if(qe(s,l.to)>0)return p?Hl(p,s,c):l.r={from:s,to:c,d:1,l:null,r:null},cm(l);qe(s,l.from)<0&&(l.from=s,l.l=null,l.d=p?p.d+1:1),qe(c,l.to)>0&&(l.to=c,l.r=null,l.d=l.l?l.l.d+1:1);var x=!l.r;h&&!l.l&&Ll(l,h),p&&x&&Ll(l,p)}}function Ll(l,s){function c(f,h){var p=h.from,x=h.to,z=h.l,C=h.r;Hl(f,p,x),z&&c(f,z),C&&c(f,C)}ud(s)||c(l,s)}function um(l,s){var c=wo(s),f=c.next();if(f.done)return!1;for(var h=f.value,p=wo(l),x=p.next(h.from),z=x.value;!f.done&&!x.done;){if(qe(z.from,h.to)<=0&&qe(z.to,h.from)>=0)return!0;qe(h.from,z.from)<0?h=(f=c.next(z.from)).value:z=(x=p.next(h.from)).value}return!1}function wo(l){var s=ud(l)?null:{s:0,n:l};return{next:function(c){for(var f=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,f)for(;s.n.l&&qe(c,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!f||qe(c,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function cm(l){var s,c,f=(((s=l.r)===null||s===void 0?void 0:s.d)||0)-(((c=l.l)===null||c===void 0?void 0:c.d)||0),h=f>1?"r":f<-1?"l":"";if(h){var p=h==="r"?"l":"r",x=r({},l),z=l[h];l.from=z.from,l.to=z.to,l[h]=z[h],x[h]=z[p],l[p]=x,x.d=dm(x)}l.d=dm(l)}function dm(l){var s=l.r,c=l.l;return(s?c?Math.max(s.d,c.d):s.d:c?c.d:0)+1}function To(l,s){return d(s).forEach(function(c){l[c]?Ll(l[c],s[c]):l[c]=ye(s[c])}),l}function cd(l,s){return l.all||s.all||Object.keys(l).some(function(c){return s[c]&&um(s[c],l[c])})}var Or={},dd={},fd=!1;function Eo(l,s){To(dd,l),fd||(fd=!0,setTimeout(function(){fd=!1;var c=dd;dd={},hd(c,!1)},0))}function hd(l,s){s===void 0&&(s=!1);var c=new Set;if(l.all)for(var f=0,h=Object.values(Or);f<h.length;f++){var p=h[f];fm(p,l,c,s)}else for(var x in l){var z=/^idb\:\/\/(.*)\/(.*)\//.exec(x);if(z){var C=z[1],j=z[2],p=Or["idb://".concat(C,"/").concat(j)];p&&fm(p,l,c,s)}}c.forEach(function(R){return R()})}function fm(l,s,c,f){for(var h=[],p=0,x=Object.entries(l.queries.query);p<x.length;p++){for(var z=x[p],C=z[0],j=z[1],R=[],U=0,L=j;U<L.length;U++){var Q=L[U];cd(s,Q.obsSet)?Q.subscribers.forEach(function(k){return c.add(k)}):f&&R.push(Q)}f&&h.push([C,R])}if(f)for(var M=0,B=h;M<B.length;M++){var Y=B[M],C=Y[0],R=Y[1];l.queries.query[C]=R}}function Ab(l){var s=l._state,c=l._deps.indexedDB;if(s.isBeingOpened||l.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?Sn(s.dbOpenError):l});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var f=s.openCanceller,h=Math.round(l.verno*10),p=!1;function x(){if(s.openCanceller!==f)throw new J.DatabaseClosed("db.open() was cancelled")}var z=s.dbReadyResolve,C=null,j=!1,R=function(){return new fe(function(L,Q){if(x(),!c)throw new J.MissingAPI;var M=l.name,B=s.autoSchema||!h?c.open(M):c.open(M,h);if(!B)throw new J.MissingAPI;B.onerror=Vt(Q),B.onblocked=pn(l._fireOnBlocked),B.onupgradeneeded=pn(function(Y){if(C=B.transaction,s.autoSchema&&!l._options.allowEmptyDB){B.onerror=Rl,C.abort(),B.result.close();var k=c.deleteDatabase(M);k.onsuccess=k.onerror=pn(function(){Q(new J.NoSuchDatabase("Database ".concat(M," doesnt exist")))})}else{C.onerror=Vt(Q);var F=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;j=F<1,l.idbdb=B.result,p&&gb(l,C),yb(l,F/10,C,Q)}},Q),B.onsuccess=pn(function(){C=null;var Y=l.idbdb=B.result,k=D(Y.objectStoreNames);if(k.length>0)try{var F=Y.transaction(cb(k),"readonly");if(s.autoSchema)wb(l,Y,F);else if(So(l,l._dbSchema,F),!Tb(l,F)&&!p)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),h=Y.version+1,p=!0,L(R());yo(l,F)}catch{}Ul.add(l),Y.onversionchange=pn(function(Z){s.vcFired=!0,l.on("versionchange").fire(Z)}),Y.onclose=pn(function(){l.close({disableAutoOpen:!1})}),j&&Nb(l._deps,M),L()},Q)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),R();break;case"VersionError":if(h>0)return h=0,R();break}return fe.reject(L)})},U=typeof navigator<"u"&&!!c&&c===o.indexedDB;return fe.race([f,(U?Ob():fe.resolve()).then(R)]).then(function(){return x(),s.onReadyBeingFired=[],fe.resolve(sd(function(){return l.on.ready.fire(l.vip)})).then(function L(){if(s.onReadyBeingFired.length>0){var Q=s.onReadyBeingFired.reduce(he,De);return s.onReadyBeingFired=[],fe.resolve(sd(function(){return Q(l.vip)})).then(L)}})}).finally(function(){s.openCanceller===f&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(L){s.dbOpenError=L;try{C&&C.abort()}catch{}return f===s.openCanceller&&l._close(),Sn(L)}).finally(function(){s.openComplete=!0,z()}).then(function(){if(j){var L={};l.tables.forEach(function(Q){Q.schema.indexes.forEach(function(M){M.name&&(L["idb://".concat(l.name,"/").concat(Q.name,"/").concat(M.name)]=new In(-1/0,[[[]]]))}),L["idb://".concat(l.name,"/").concat(Q.name,"/")]=L["idb://".concat(l.name,"/").concat(Q.name,"/:dels")]=new In(-1/0,[[[]]])}),$a(vo).fire(L),hd(L,!0)}return l})}function md(l){var s=function(x){return l.next(x)},c=function(x){return l.throw(x)},f=p(s),h=p(c);function p(x){return function(z){var C=x(z),j=C.value;return C.done?j:!j||typeof j.then!="function"?m(j)?Promise.all(j).then(f,h):f(j):j.then(f,h)}}return p(s)()}function Db(l,s,c){var f=arguments.length;if(f<2)throw new J.InvalidArgument("Too few arguments");for(var h=new Array(f-1);--f;)h[f-1]=arguments[f];c=h.pop();var p=Le(h);return[l,p,c]}function hm(l,s,c,f,h){return fe.resolve().then(function(){var p=Se.transless||Se,x=l._createTransaction(s,c,l._dbSchema,f);x.explicit=!0;var z={trans:x,transless:p};if(f)x.idbtrans=f.idbtrans;else try{x.create(),x.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(U){return U.name===rn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return hm(l,s,c,null,h)})):Sn(U)}var C=Fn(h);C&&yi();var j,R=fe.follow(function(){if(j=h.call(x,x),j)if(C){var U=qa.bind(null,null);j.then(U,U)}else typeof j.next=="function"&&typeof j.throw=="function"&&(j=md(j))},z);return(j&&typeof j.then=="function"?fe.resolve(j).then(function(U){return x.active?U:Sn(new J.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):R.then(function(){return j})).then(function(U){return f&&x._resolve(),x._completion.then(function(){return U})}).catch(function(U){return x._reject(U),Sn(U)})})}function zo(l,s,c){for(var f=m(l)?l.slice():[l],h=0;h<c;++h)f.push(s);return f}function Rb(l){return r(r({},l),{table:function(s){var c=l.table(s),f=c.schema,h=Object.create(null),p=[];function x(B,Y,k){var F=Bl(B),Z=h[F]=h[F]||[],P=B==null?0:typeof B=="string"?1:B.length,I=Y>0,ue=r(r({},k),{name:I?"".concat(F,"(virtual-from:").concat(k.name,")"):k.name,lowLevelIndex:k,isVirtual:I,keyTail:Y,keyLength:P,extractKey:nd(B),unique:!I&&k.unique});if(Z.push(ue),ue.isPrimaryKey||p.push(ue),P>1){var se=P===2?B[0]:B.slice(0,P-1);x(se,Y+1,k)}return Z.sort(function(oe,ge){return oe.keyTail-ge.keyTail}),ue}var z=x(f.primaryKey.keyPath,0,f.primaryKey);h[":id"]=[z];for(var C=0,j=f.indexes;C<j.length;C++){var R=j[C];x(R.keyPath,0,R)}function U(B){var Y=h[Bl(B)];return Y&&Y[0]}function L(B,Y){return{type:B.type===1?2:B.type,lower:zo(B.lower,B.lowerOpen?l.MAX_KEY:l.MIN_KEY,Y),lowerOpen:!0,upper:zo(B.upper,B.upperOpen?l.MIN_KEY:l.MAX_KEY,Y),upperOpen:!0}}function Q(B){var Y=B.query.index;return Y.isVirtual?r(r({},B),{query:{index:Y.lowLevelIndex,range:L(B.query.range,Y.keyTail)}}):B}var M=r(r({},c),{schema:r(r({},f),{primaryKey:z,indexes:p,getIndexByKeyPath:U}),count:function(B){return c.count(Q(B))},query:function(B){return c.query(Q(B))},openCursor:function(B){var Y=B.query.index,k=Y.keyTail,F=Y.isVirtual,Z=Y.keyLength;if(!F)return c.openCursor(B);function P(I){function ue(oe){oe!=null?I.continue(zo(oe,B.reverse?l.MAX_KEY:l.MIN_KEY,k)):B.unique?I.continue(I.key.slice(0,Z).concat(B.reverse?l.MIN_KEY:l.MAX_KEY,k)):I.continue()}var se=Object.create(I,{continue:{value:ue},continuePrimaryKey:{value:function(oe,ge){I.continuePrimaryKey(zo(oe,l.MAX_KEY,k),ge)}},primaryKey:{get:function(){return I.primaryKey}},key:{get:function(){var oe=I.key;return Z===1?oe[0]:oe.slice(0,Z)}},value:{get:function(){return I.value}}});return se}return c.openCursor(Q(B)).then(function(I){return I&&P(I)})}});return M}})}var Mb={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Rb};function pd(l,s,c,f){return c=c||{},f=f||"",d(l).forEach(function(h){if(!S(s,h))c[f+h]=void 0;else{var p=l[h],x=s[h];if(typeof p=="object"&&typeof x=="object"&&p&&x){var z=xe(p),C=xe(x);z!==C?c[f+h]=s[h]:z==="Object"?pd(p,x,c,f+h+"."):p!==x&&(c[f+h]=s[h])}else p!==x&&(c[f+h]=s[h])}}),d(s).forEach(function(h){S(l,h)||(c[f+h]=s[h])}),c}function vd(l,s){return s.type==="delete"?s.keys:s.keys||s.values.map(l.extractKey)}var Bb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return r(r({},l),{table:function(s){var c=l.table(s),f=c.schema.primaryKey,h=r(r({},c),{mutate:function(p){var x=Se.trans,z=x.table(s).hook,C=z.deleting,j=z.creating,R=z.updating;switch(p.type){case"add":if(j.fire===De)break;return x._promise("readwrite",function(){return U(p)},!0);case"put":if(j.fire===De&&R.fire===De)break;return x._promise("readwrite",function(){return U(p)},!0);case"delete":if(C.fire===De)break;return x._promise("readwrite",function(){return U(p)},!0);case"deleteRange":if(C.fire===De)break;return x._promise("readwrite",function(){return L(p)},!0)}return c.mutate(p);function U(M){var B=Se.trans,Y=M.keys||vd(f,M);if(!Y)throw new Error("Keys missing");return M=M.type==="add"||M.type==="put"?r(r({},M),{keys:Y}):r({},M),M.type!=="delete"&&(M.values=i([],M.values)),M.keys&&(M.keys=i([],M.keys)),Ub(c,M,Y).then(function(k){var F=Y.map(function(Z,P){var I=k[P],ue={onerror:null,onsuccess:null};if(M.type==="delete")C.fire.call(ue,Z,I,B);else if(M.type==="add"||I===void 0){var se=j.fire.call(ue,Z,M.values[P],B);Z==null&&se!=null&&(Z=se,M.keys[P]=Z,f.outbound||ce(M.values[P],f.keyPath,Z))}else{var oe=pd(I,M.values[P]),ge=R.fire.call(ue,oe,Z,I,B);if(ge){var ke=M.values[P];Object.keys(ge).forEach(function(we){S(ke,we)?ke[we]=ge[we]:ce(ke,we,ge[we])})}}return ue});return c.mutate(M).then(function(Z){for(var P=Z.failures,I=Z.results,ue=Z.numFailures,se=Z.lastResult,oe=0;oe<Y.length;++oe){var ge=I?I[oe]:Y[oe],ke=F[oe];ge==null?ke.onerror&&ke.onerror(P[oe]):ke.onsuccess&&ke.onsuccess(M.type==="put"&&k[oe]?M.values[oe]:ge)}return{failures:P,results:I,numFailures:ue,lastResult:se}}).catch(function(Z){return F.forEach(function(P){return P.onerror&&P.onerror(Z)}),Promise.reject(Z)})})}function L(M){return Q(M.trans,M.range,1e4)}function Q(M,B,Y){return c.query({trans:M,values:!1,query:{index:f,range:B},limit:Y}).then(function(k){var F=k.result;return U({type:"delete",keys:F,trans:M}).then(function(Z){return Z.numFailures>0?Promise.reject(Z.failures[0]):F.length<Y?{failures:[],numFailures:0,lastResult:void 0}:Q(M,r(r({},B),{lower:F[F.length-1],lowerOpen:!0}),Y)})})}}});return h}})}};function Ub(l,s,c){return s.type==="add"?Promise.resolve([]):l.getMany({trans:s.trans,keys:c,cache:"immutable"})}function mm(l,s,c){try{if(!s||s.keys.length<l.length)return null;for(var f=[],h=0,p=0;h<s.keys.length&&p<l.length;++h)qe(s.keys[h],l[p])===0&&(f.push(c?de(s.values[h]):s.values[h]),++p);return f.length===l.length?f:null}catch{return null}}var Hb={stack:"dbcore",level:-1,create:function(l){return{table:function(s){var c=l.table(s);return r(r({},c),{getMany:function(f){if(!f.cache)return c.getMany(f);var h=mm(f.keys,f.trans._cache,f.cache==="clone");return h?fe.resolve(h):c.getMany(f).then(function(p){return f.trans._cache={keys:f.keys,values:f.cache==="clone"?de(p):p},p})},mutate:function(f){return f.type!=="add"&&(f.trans._cache=null),c.mutate(f)}})}}}};function pm(l,s){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function vm(l,s){switch(l){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Lb={stack:"dbcore",level:0,name:"Observability",create:function(l){var s=l.schema.name,c=new In(l.MIN_KEY,l.MAX_KEY);return r(r({},l),{transaction:function(f,h,p){if(Se.subscr&&h!=="readonly")throw new J.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Se.querier));return l.transaction(f,h,p)},table:function(f){var h=l.table(f),p=h.schema,x=p.primaryKey,z=p.indexes,C=x.extractKey,j=x.outbound,R=x.autoIncrement&&z.filter(function(M){return M.compound&&M.keyPath.includes(x.keyPath)}),U=r(r({},h),{mutate:function(M){var B,Y,k=M.trans,F=M.mutatedParts||(M.mutatedParts={}),Z=function(ze){var _e="idb://".concat(s,"/").concat(f,"/").concat(ze);return F[_e]||(F[_e]=new In)},P=Z(""),I=Z(":dels"),ue=M.type,se=M.type==="deleteRange"?[M.range]:M.type==="delete"?[M.keys]:M.values.length<50?[vd(x,M).filter(function(ze){return ze!=null}),M.values]:[],oe=se[0],ge=se[1],ke=M.trans._cache;if(m(oe)){P.addKeys(oe);var we=ue==="delete"||oe.length===ge.length?mm(oe,ke):null;we||I.addKeys(oe),(we||ge)&&kb(Z,p,we,ge)}else if(oe){var be={from:(B=oe.lower)!==null&&B!==void 0?B:l.MIN_KEY,to:(Y=oe.upper)!==null&&Y!==void 0?Y:l.MAX_KEY};I.add(be),P.add(be)}else P.add(c),I.add(c),p.indexes.forEach(function(ze){return Z(ze.name).add(c)});return h.mutate(M).then(function(ze){return oe&&(M.type==="add"||M.type==="put")&&(P.addKeys(ze.results),R&&R.forEach(function(_e){for(var ln=M.values.map(function(Jn){return _e.extractKey(Jn)}),Te=_e.keyPath.findIndex(function(Jn){return Jn===x.keyPath}),_n=0,Dt=ze.results.length;_n<Dt;++_n)ln[_n][Te]=ze.results[_n];Z(_e.name).addKeys(ln)})),k.mutatedParts=To(k.mutatedParts||{},F),ze})}}),L=function(M){var B,Y,k=M.query,F=k.index,Z=k.range;return[F,new In((B=Z.lower)!==null&&B!==void 0?B:l.MIN_KEY,(Y=Z.upper)!==null&&Y!==void 0?Y:l.MAX_KEY)]},Q={get:function(M){return[x,new In(M.key)]},getMany:function(M){return[x,new In().addKeys(M.keys)]},count:L,query:L,openCursor:L};return d(Q).forEach(function(M){U[M]=function(B){var Y=Se.subscr,k=!!Y,F=pm(Se,h)&&vm(M,B),Z=F?B.obsSet={}:Y;if(k){var P=function(we){var be="idb://".concat(s,"/").concat(f,"/").concat(we);return Z[be]||(Z[be]=new In)},I=P(""),ue=P(":dels"),se=Q[M](B),oe=se[0],ge=se[1];if(M==="query"&&oe.isPrimaryKey&&!B.values?ue.add(ge):P(oe.name||"").add(ge),!oe.isPrimaryKey)if(M==="count")ue.add(c);else{var ke=M==="query"&&j&&B.values&&h.query(r(r({},B),{values:!1}));return h[M].apply(this,arguments).then(function(we){if(M==="query"){if(j&&B.values)return ke.then(function(ln){var Te=ln.result;return I.addKeys(Te),we});var be=B.values?we.result.map(C):we.result;B.values?I.addKeys(be):ue.addKeys(be)}else if(M==="openCursor"){var ze=we,_e=B.values;return ze&&Object.create(ze,{key:{get:function(){return ue.addKey(ze.primaryKey),ze.key}},primaryKey:{get:function(){var ln=ze.primaryKey;return ue.addKey(ln),ln}},value:{get:function(){return _e&&I.addKey(ze.primaryKey),ze.value}}})}return we})}}return h[M].apply(this,arguments)}}),U}})}};function kb(l,s,c,f){function h(p){var x=l(p.name||"");function z(j){return j!=null?p.extractKey(j):null}var C=function(j){return p.multiEntry&&m(j)?j.forEach(function(R){return x.addKey(R)}):x.addKey(j)};(c||f).forEach(function(j,R){var U=c&&z(c[R]),L=f&&z(f[R]);qe(U,L)!==0&&(U!=null&&C(U),L!=null&&C(L))})}s.indexes.forEach(h)}function ym(l,s,c){if(c.numFailures===0)return s;if(s.type==="deleteRange")return null;var f=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(c.numFailures===f)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(p,x){return!(x in c.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(p,x){return!(x in c.failures)})),h}function Yb(l,s){return s.lower===void 0?!0:s.lowerOpen?qe(l,s.lower)>0:qe(l,s.lower)>=0}function qb(l,s){return s.upper===void 0?!0:s.upperOpen?qe(l,s.upper)<0:qe(l,s.upper)<=0}function yd(l,s){return Yb(l,s)&&qb(l,s)}function gm(l,s,c,f,h,p){if(!c||c.length===0)return l;var x=s.query.index,z=x.multiEntry,C=s.query.range,j=f.schema.primaryKey,R=j.extractKey,U=x.extractKey,L=(x.lowLevelIndex||x).extractKey,Q=c.reduce(function(B,Y){var k=B,F=[];if(Y.type==="add"||Y.type==="put")for(var Z=new In,P=Y.values.length-1;P>=0;--P){var I=Y.values[P],ue=R(I);if(!Z.hasKey(ue)){var se=U(I);(z&&m(se)?se.some(function(be){return yd(be,C)}):yd(se,C))&&(Z.addKey(ue),F.push(I))}}switch(Y.type){case"add":{var oe=new In().addKeys(s.values?B.map(function(be){return R(be)}):B);k=B.concat(s.values?F.filter(function(be){var ze=R(be);return oe.hasKey(ze)?!1:(oe.addKey(ze),!0)}):F.map(function(be){return R(be)}).filter(function(be){return oe.hasKey(be)?!1:(oe.addKey(be),!0)}));break}case"put":{var ge=new In().addKeys(Y.values.map(function(be){return R(be)}));k=B.filter(function(be){return!ge.hasKey(s.values?R(be):be)}).concat(s.values?F:F.map(function(be){return R(be)}));break}case"delete":var ke=new In().addKeys(Y.keys);k=B.filter(function(be){return!ke.hasKey(s.values?R(be):be)});break;case"deleteRange":var we=Y.range;k=B.filter(function(be){return!yd(R(be),we)});break}return k},l);if(Q===l)return l;var M=function(B,Y){return qe(L(B),L(Y))||qe(R(B),R(Y))};return Q.sort(s.direction==="prev"||s.direction==="prevunique"?function(B,Y){return M(Y,B)}:M),s.limit&&s.limit<1/0&&(Q.length>s.limit?Q.length=s.limit:l.length===s.limit&&Q.length<s.limit&&(h.dirty=!0)),p?Object.freeze(Q):Q}function bm(l,s){return qe(l.lower,s.lower)===0&&qe(l.upper,s.upper)===0&&!!l.lowerOpen==!!s.lowerOpen&&!!l.upperOpen==!!s.upperOpen}function Pb(l,s,c,f){if(l===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=qe(l,s);if(h===0){if(c&&f)return 0;if(c)return 1;if(f)return-1}return h}function Kb(l,s,c,f){if(l===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=qe(l,s);if(h===0){if(c&&f)return 0;if(c)return-1;if(f)return 1}return h}function $b(l,s){return Pb(l.lower,s.lower,l.lowerOpen,s.lowerOpen)<=0&&Kb(l.upper,s.upper,l.upperOpen,s.upperOpen)>=0}function Vb(l,s,c,f){var h,p=Or["idb://".concat(l,"/").concat(s)];if(!p)return[];var x=p.queries[c];if(!x)return[null,!1,p,null];var z=f.query?f.query.index.name:null,C=x[z||""];if(!C)return[null,!1,p,null];switch(c){case"query":var j=(h=f.direction)!==null&&h!==void 0?h:"next",R=C.find(function(Q){var M;return Q.req.limit===f.limit&&Q.req.values===f.values&&((M=Q.req.direction)!==null&&M!==void 0?M:"next")===j&&bm(Q.req.query.range,f.query.range)});if(R)return[R,!0,p,C];var U=C.find(function(Q){var M,B="limit"in Q.req?Q.req.limit:1/0;return B>=f.limit&&((M=Q.req.direction)!==null&&M!==void 0?M:"next")===j&&(f.values?Q.req.values:!0)&&$b(Q.req.query.range,f.query.range)});return[U,!1,p,C];case"count":var L=C.find(function(Q){return bm(Q.req.query.range,f.query.range)});return[L,!!L,p,C]}}function Gb(l,s,c,f){l.subscribers.add(c),f.addEventListener("abort",function(){l.subscribers.delete(c),l.subscribers.size===0&&Ib(l,s)})}function Ib(l,s){setTimeout(function(){l.subscribers.size===0&&Ze(s,l)},3e3)}var Qb={stack:"dbcore",level:0,name:"Cache",create:function(l){var s=l.schema.name,c=r(r({},l),{transaction:function(f,h,p){var x=l.transaction(f,h,p);if(h==="readwrite"){var z=new AbortController,C=z.signal,j=function(R){return function(){if(z.abort(),h==="readwrite"){for(var U=new Set,L=0,Q=f;L<Q.length;L++){var M=Q[L],B=Or["idb://".concat(s,"/").concat(M)];if(B){var Y=l.table(M),k=B.optimisticOps.filter(function(_e){return _e.trans===x});if(x._explicit&&R&&x.mutatedParts)for(var F=0,Z=Object.values(B.queries.query);F<Z.length;F++)for(var P=Z[F],I=0,ue=P.slice();I<ue.length;I++){var se=ue[I];cd(se.obsSet,x.mutatedParts)&&(Ze(P,se),se.subscribers.forEach(function(_e){return U.add(_e)}))}else if(k.length>0){B.optimisticOps=B.optimisticOps.filter(function(_e){return _e.trans!==x});for(var oe=0,ge=Object.values(B.queries.query);oe<ge.length;oe++)for(var P=ge[oe],ke=0,we=P.slice();ke<we.length;ke++){var se=we[ke];if(se.res!=null&&x.mutatedParts)if(R&&!se.dirty){var be=Object.isFrozen(se.res),ze=gm(se.res,se.req,k,Y,se,be);se.dirty?(Ze(P,se),se.subscribers.forEach(function(Te){return U.add(Te)})):ze!==se.res&&(se.res=ze,se.promise=fe.resolve({result:ze}))}else se.dirty&&Ze(P,se),se.subscribers.forEach(function(Te){return U.add(Te)})}}}}U.forEach(function(_e){return _e()})}}};x.addEventListener("abort",j(!1),{signal:C}),x.addEventListener("error",j(!1),{signal:C}),x.addEventListener("complete",j(!0),{signal:C})}return x},table:function(f){var h=l.table(f),p=h.schema.primaryKey,x=r(r({},h),{mutate:function(z){var C=Se.trans;if(p.outbound||C.db._options.cache==="disabled"||C.explicit||C.idbtrans.mode!=="readwrite")return h.mutate(z);var j=Or["idb://".concat(s,"/").concat(f)];if(!j)return h.mutate(z);var R=h.mutate(z);return(z.type==="add"||z.type==="put")&&(z.values.length>=50||vd(p,z).some(function(U){return U==null}))?R.then(function(U){var L=r(r({},z),{values:z.values.map(function(M,B){var Y;if(U.failures[B])return M;var k=!((Y=p.keyPath)===null||Y===void 0)&&Y.includes(".")?de(M):r({},M);return ce(k,p.keyPath,U.results[B]),k})}),Q=ym(j,L,U);j.optimisticOps.push(Q),queueMicrotask(function(){return z.mutatedParts&&Eo(z.mutatedParts)})}):(j.optimisticOps.push(z),z.mutatedParts&&Eo(z.mutatedParts),R.then(function(U){if(U.numFailures>0){Ze(j.optimisticOps,z);var L=ym(j,z,U);L&&j.optimisticOps.push(L),z.mutatedParts&&Eo(z.mutatedParts)}}),R.catch(function(){Ze(j.optimisticOps,z),z.mutatedParts&&Eo(z.mutatedParts)})),R},query:function(z){var C;if(!pm(Se,h)||!vm("query",z))return h.query(z);var j=((C=Se.trans)===null||C===void 0?void 0:C.db._options.cache)==="immutable",R=Se,U=R.requery,L=R.signal,Q=Vb(s,f,"query",z),M=Q[0],B=Q[1],Y=Q[2],k=Q[3];if(M&&B)M.obsSet=z.obsSet;else{var F=h.query(z).then(function(Z){var P=Z.result;if(M&&(M.res=P),j){for(var I=0,ue=P.length;I<ue;++I)Object.freeze(P[I]);Object.freeze(P)}return Z}).catch(function(Z){return k&&M&&Ze(k,M),Promise.reject(Z)});M={obsSet:z.obsSet,promise:F,subscribers:new Set,type:"query",req:z,dirty:!1},k?k.push(M):(k=[M],Y||(Y=Or["idb://".concat(s,"/").concat(f)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[z.query.index.name||""]=k)}return Gb(M,k,U,L),M.promise.then(function(Z){var P=gm(Z.result,z,Y==null?void 0:Y.optimisticOps,h,M,j);return{result:j?P:de(P)}})}});return x}});return c}};function Co(l,s){return new Proxy(l,{get:function(c,f,h){return f==="db"?s:Reflect.get(c,f,h)}})}var Sa=function(){function l(s,c){var f=this;this._middlewares={},this.verno=0;var h=l.dependencies;this._options=c=r({addons:l.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:I0},c),this._deps={indexedDB:c.indexedDB,IDBKeyRange:c.IDBKeyRange};var p=c.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var x={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:De,dbReadyPromise:null,cancelOpen:De,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:c.autoOpen};x.dbReadyPromise=new fe(function(C){x.dbReadyResolve=C}),x.openCanceller=new fe(function(C,j){x.cancelOpen=j}),this._state=x,this.name=s,this.on=Al(this,"populate","blocked","versionchange","close",{ready:[he,De]}),this.once=function(C,j){var R=function(){for(var U=[],L=0;L<arguments.length;L++)U[L]=arguments[L];f.on(C).unsubscribe(R),j.apply(f,U)};return f.on(C,R)},this.on.ready.subscribe=V(this.on.ready.subscribe,function(C){return function(j,R){l.vip(function(){var U=f._state;if(U.openComplete)U.dbOpenError||fe.resolve().then(j),R&&C(j);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(j),R&&C(j);else{C(j);var L=f;R||C(function Q(){L.on.ready.unsubscribe(j),L.on.ready.unsubscribe(Q)})}})}}),this.Collection=nb(this),this.Table=W2(this),this.Transaction=ub(this),this.Version=zb(this),this.WhereClause=sb(this),this.on("versionchange",function(C){C.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(f.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(f.name,"'. Closing db now to resume the delete request.")),f.close({disableAutoOpen:!1})}),this.on("blocked",function(C){!C.newVersion||C.newVersion<C.oldVersion?console.warn("Dexie.delete('".concat(f.name,"') was blocked")):console.warn("Upgrade '".concat(f.name,"' blocked by other connection holding version ").concat(C.oldVersion/10))}),this._maxKey=Ml(c.IDBKeyRange),this._createTransaction=function(C,j,R,U){return new f.Transaction(C,j,R,f._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(C){f.on("blocked").fire(C),Ul.toArray().filter(function(j){return j.name===f.name&&j!==f&&!j._state.vcFired}).map(function(j){return j.on("versionchange").fire(C)})},this.use(Hb),this.use(Qb),this.use(Lb),this.use(Mb),this.use(Bb);var z=new Proxy(this,{get:function(C,j,R){if(j==="_vip")return!0;if(j==="table")return function(L){return Co(f.table(L),z)};var U=Reflect.get(C,j,R);return U instanceof J0?Co(U,z):j==="tables"?U.map(function(L){return Co(L,z)}):j==="_createTransaction"?function(){var L=U.apply(this,arguments);return Co(L,z)}:U}});this.vip=z,p.forEach(function(C){return C(f)})}return l.prototype.version=function(s){if(isNaN(s)||s<.1)throw new J.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new J.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var c=this._versions,f=c.filter(function(h){return h._cfg.version===s})[0];return f||(f=new this.Version(s),c.push(f),c.sort(vb),f.stores({}),this._state.autoSchema=!1,f)},l.prototype._whenReady=function(s){var c=this;return this.idbdb&&(this._state.openComplete||Se.letThrough||this._vip)?s():new fe(function(f,h){if(c._state.openComplete)return h(new J.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen){h(new J.DatabaseClosed);return}c.open().catch(De)}c._state.dbReadyPromise.then(f,h)}).then(s)},l.prototype.use=function(s){var c=s.stack,f=s.create,h=s.level,p=s.name;p&&this.unuse({stack:c,name:p});var x=this._middlewares[c]||(this._middlewares[c]=[]);return x.push({stack:c,create:f,level:h??10,name:p}),x.sort(function(z,C){return z.level-C.level}),this},l.prototype.unuse=function(s){var c=s.stack,f=s.name,h=s.create;return c&&this._middlewares[c]&&(this._middlewares[c]=this._middlewares[c].filter(function(p){return h?p.create!==h:f?p.name!==f:!1})),this},l.prototype.open=function(){var s=this;return _r(ba,function(){return Ab(s)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(Ul.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new fe(function(c){s.dbReadyResolve=c}),s.openCanceller=new fe(function(c,f){s.cancelOpen=f}))},l.prototype.close=function(s){var c=s===void 0?{disableAutoOpen:!0}:s,f=c.disableAutoOpen,h=this._state;f?(h.isBeingOpened&&h.cancelOpen(new J.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new J.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},l.prototype.delete=function(s){var c=this;s===void 0&&(s={disableAutoOpen:!0});var f=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new fe(function(p,x){var z=function(){c.close(s);var C=c._deps.indexedDB.deleteDatabase(c.name);C.onsuccess=pn(function(){jb(c._deps,c.name),p()}),C.onerror=Vt(x),C.onblocked=c._fireOnBlocked};if(f)throw new J.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(z):z()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var s=this;return d(this._allTables).map(function(c){return s._allTables[c]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var s=Db.apply(this,arguments);return this._transaction.apply(this,s)},l.prototype._transaction=function(s,c,f){var h=this,p=Se.trans;(!p||p.db!==this||s.indexOf("!")!==-1)&&(p=null);var x=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var z,C;try{if(C=c.map(function(R){var U=R instanceof h.Table?R.name:R;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),s=="r"||s===Qc)z=Qc;else if(s=="rw"||s==Zc)z=Zc;else throw new J.InvalidArgument("Invalid transaction mode: "+s);if(p){if(p.mode===Qc&&z===Zc)if(x)p=null;else throw new J.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");p&&C.forEach(function(R){if(p&&p.storeNames.indexOf(R)===-1)if(x)p=null;else throw new J.SubTransaction("Table "+R+" not included in parent transaction.")}),x&&p&&!p.active&&(p=null)}}catch(R){return p?p._promise(null,function(U,L){L(R)}):Sn(R)}var j=hm.bind(null,this,z,C,p,f);return p?p._promise(z,j,"lock"):Se.trans?_r(Se.transless,function(){return h._whenReady(j)}):this._whenReady(j)},l.prototype.table=function(s){if(!S(this._allTables,s))throw new J.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},l}(),Zb=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Xb=function(){function l(s){this._subscribe=s}return l.prototype.subscribe=function(s,c,f){return this._subscribe(!s||typeof s=="function"?{next:s,error:c,complete:f}:s)},l.prototype[Zb]=function(){return this},l}(),_o;try{_o={indexedDB:o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB,IDBKeyRange:o.IDBKeyRange||o.webkitIDBKeyRange}}catch{_o={indexedDB:null,IDBKeyRange:null}}function xm(l){var s=!1,c,f=new Xb(function(h){var p=Fn(l);function x(k){var F=pi();try{p&&yi();var Z=Ya(l,k);return p&&(Z=Z.finally(qa)),Z}finally{F&&vi()}}var z=!1,C,j={},R={},U={get closed(){return z},unsubscribe:function(){z||(z=!0,C&&C.abort(),L&&$a.storagemutated.unsubscribe(B))}};h.start&&h.start(U);var L=!1,Q=function(){return Vc(Y)};function M(){return cd(R,j)}var B=function(k){To(j,k),M()&&Q()},Y=function(){if(!(z||!_o.indexedDB)){j={};var k={};C&&C.abort(),C=new AbortController;var F={subscr:k,signal:C.signal,requery:Q,querier:l,trans:null},Z=x(F);L||($a.storagemutated.subscribe(B),L=!0),Promise.resolve(Z).then(function(P){s=!0,c=P,!(z||F.signal.aborted)&&(M()?Q():(R=k,M()?Q():(j={},Vc(function(){return!z&&h.next&&h.next(P)}))))},function(P){z||F.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(P==null?void 0:P.name)||z||Vc(function(){z||h.error&&h.error(P)}))})}};return setTimeout(Q,0),U});return f.hasValue=function(){return s},f.getValue=function(){return c},f}var Ar=Sa;w(Ar,r(r({},mn),{delete:function(l){var s=new Ar(l,{addons:[]});return s.delete()},exists:function(l){return new Ar(l,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return _b(Ar.dependencies).then(l)}catch{return Sn(new J.MissingAPI)}},defineClass:function(){function l(s){v(this,s)}return l},ignoreTransaction:function(l){return Se.trans?_r(Se.transless||ba,l):l()},vip:sd,async:function(l){return function(){try{var s=md(l.apply(this,arguments));return!s||typeof s.then!="function"?fe.resolve(s):s}catch(c){return Sn(c)}}},spawn:function(l,s,c){try{var f=md(l.apply(c,s||[]));return!f||typeof f.then!="function"?fe.resolve(f):f}catch(h){return Sn(h)}},currentTransaction:{get:function(){return Se.trans||null}},waitFor:function(l,s){var c=fe.resolve(typeof l=="function"?Ar.ignoreTransaction(l):l).timeout(s||6e4);return Se.trans?Se.trans.waitFor(c):c},Promise:fe,debug:{get:function(){return Be},set:function(l){ka(l)}},derive:H,extend:v,props:w,override:V,Events:Al,on:$a,liveQuery:xm,extendObservabilitySet:To,getByKeyPath:me,setByKeyPath:ce,delByKeyPath:Ve,shallowClone:Me,deepClone:de,getObjectDiff:pd,cmp:qe,asap:ee,minKey:Ic,addons:[],connections:{get:Ul.toArray},errnames:rn,dependencies:_o,cache:Or,semVer:V0,version:V0.split(".").map(function(l){return parseInt(l)}).reduce(function(l,s,c){return l+s/Math.pow(10,c*2)})})),Ar.maxKey=Ml(Ar.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&($a(vo,function(l){if(!Va){var s;s=new CustomEvent(Wc,{detail:l}),Va=!0,dispatchEvent(s),Va=!1}}),addEventListener(Wc,function(l){var s=l.detail;Va||gd(s)}));function gd(l){var s=Va;try{Va=!0,$a.storagemutated.fire(l),hd(l,!0)}finally{Va=s}}var Va=!1,Ga,bd=function(){};typeof BroadcastChannel<"u"&&(bd=function(){Ga=new BroadcastChannel(Wc),Ga.onmessage=function(l){return l.data&&gd(l.data)}},bd(),typeof Ga.unref=="function"&&Ga.unref(),$a(vo,function(l){Va||Ga.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!Sa.disableBfCache&&l.persisted){Be&&console.debug("Dexie: handling persisted pagehide"),Ga==null||Ga.close();for(var s=0,c=Ul.toArray();s<c.length;s++){var f=c[s];f.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!Sa.disableBfCache&&l.persisted&&(Be&&console.debug("Dexie: handling persisted pageshow"),bd(),gd({all:new In(-1/0,[[]])}))}));function Fb(l){return new Ol({add:l})}function Wb(l){return new Ol({remove:l})}function Jb(l,s){return new Ol({replacePrefix:[l,s]})}fe.rejectionMapper=Hn,ka(Be);var ex=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:I0,Dexie:Sa,Entity:Z0,PropModification:Ol,RangeSet:In,add:Fb,cmp:qe,default:Sa,liveQuery:xm,mergeRanges:Ll,rangesOverlap:um,remove:Wb,replacePrefix:Jb});return r(Sa,ex,{default:Sa}),Sa})})(f2);var nE=f2.exports;const Sh=rx(nE),pv=Symbol.for("Dexie"),rc=globalThis[pv]||(globalThis[pv]=Sh);if(Sh.semVer!==rc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Sh.semVer} and ${rc.semVer}`);const{liveQuery:c5,mergeRanges:d5,rangesOverlap:f5,RangeSet:h5,cmp:m5,Entity:p5,PropModification:v5,replacePrefix:y5,add:g5,remove:b5,DexieYProvider:x5}=rc;class tE extends rc{constructor(){super("bpc");xi(this,"plans");xi(this,"videos");xi(this,"scriptOverrides");xi(this,"settings");xi(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const Ee=new tE;function Fr(){return new Date().toISOString()}function h2(e,n=""){const t=Fr();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const m2="course-intro",p2=e=>`module:${e}`,bs=e=>`handout:${e}`,bu="brand-logo",xu=e=>`topic:${e}:doc`,Su=e=>`topic:${e}:video`,wu=e=>`guide:${e}`,ns=e=>`lesson:${e}:video`,wh=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function Uc(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function at(e){return Ee.videos.get(e)}async function Ki(e,n){await Ee.videos.put({unitId:e,url:n})}async function Vl(e,n){await Ee.videos.put({unitId:e,blob:n})}async function Zo(e){await Ee.videos.delete(e)}async function v2(e){var n;return(n=await Ee.scriptOverrides.get(e))==null?void 0:n.markdown}async function aE(e,n){await Ee.scriptOverrides.put({unitId:e,markdown:n})}async function vv(e){await Ee.scriptOverrides.delete(e)}async function vl(e){var n;return(n=await Ee.settings.get(e))==null?void 0:n.value}async function ic(e,n){await Ee.settings.put({key:e,value:n})}async function yv(e){await Ee.settings.delete(e)}let Th=Promise.resolve();function Xs(e){const n=Th.then(e,e);return Th=n.then(()=>{},()=>{}),n}function lc(){return Th.then(()=>{})}async function rE(e,n){await Xs(async()=>{const a={...await Ee.plans.get(e)??h2(e),values:{...n},updatedAt:Fr()};await Ee.plans.put(a)})}async function ra(){return(await Ee.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function Tu(e){return Ee.plans.get(e)}async function nf(e,n,t,a={}){const r=g2(),i={...h2(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Fr()}:{}};return await Xs(()=>Ee.plans.put(i)),i}function y2(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function iE(e,n){return Xs(async()=>{const t=await Ee.plans.get(e.id)??e,a=g2(),r={...t,id:a,createdAt:Fr(),updatedAt:Fr(),name:n.name,version:y2(t.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:t.versionFamilyId??t.id,savedAt:Fr(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await Ee.plans.put(r),r})}async function H0(e,n){return Xs(async()=>{const t=await Ee.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Fr()};return await Ee.plans.put(a),a})}async function lE(e){await Xs(()=>Ee.plans.delete(e))}const gv="savedat-migration-v1",bv="savedat-strict-v2",sE="2026-12-23T10:06:29Z";async function oE(){if(await vl(gv)===void 0){const a=await ra();for(const r of a)r.savedAt===void 0&&await Ee.plans.update(r.id,{savedAt:r.updatedAt});await ic(gv,"done")}if(await vl(bv)===void 0){const a=Date.parse(sE),r=await ra();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await Ee.plans.update(i.id,{savedAt:void 0});await ic(bv,"done")}const t=await ra();for(const a of t)a.savedAt===void 0&&await Ee.plans.delete(a.id)}function uE(){const e={};for(const n of Bc){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function g2(){return crypto.randomUUID()}const cE="zh",b2="v36";function y(e,n){return e[n]}function x2(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))x2(n);return Object.freeze(e)}const g=x2({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"dev-team-resource":{zh:"團隊",en:"Team"},"support-service":{zh:"支援",en:"Support"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function ts(){return Ee.users.toArray()}async function as(e){return Ee.users.get(e)}async function xv(e,n,t,a){return await Ee.users.get(e)!==void 0?"exists":(await Ee.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}}),"ok")}async function dE(){(await Ee.users.toArray()).some(n=>n.role==="admin")||await Ee.users.put({username:"Admin",password:"123456",role:"admin"})}async function fE(e,n){await Ee.users.update(e,{lang:n})}async function S2(e,n){const t=await as(e);return t!==void 0&&t.password===n}async function hE(e,n){await Ee.users.update(e,{password:n})}async function mE(e,n){await Ee.users.update(e,{company:n})}function pE({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=q.useState(""),[i,o]=q.useState(""),[d,m]=q.useState(!1),[v,b]=q.useState(!1);q.useEffect(()=>{let S=!1;return(async()=>(await dE(),S||await ts()))(),()=>{S=!0}},[]);const T=()=>{(async()=>await S2(a.trim(),i)?n(a.trim()):m(!0))()};return u.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[u.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:u.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),u.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:y(g.brand,e)}),u.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:y(g.home.designedBy,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.startup.name,e),u.jsx("input",{"data-su-user":!0,value:a,onChange:S=>{r(S.currentTarget.value),m(!1)},autoComplete:"username",style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.startup.password,e),u.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:S=>{o(S.currentTarget.value),m(!1)},autoComplete:"current-password",onKeyDown:S=>{S.key==="Enter"&&T()},style:{marginTop:2}})]}),d&&u.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:y(g.startup.wrong,e)}),u.jsx("button",{type:"button","data-su-enter":!0,onClick:T,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:y(g.startup.signIn,e)}),u.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>b(S=>!S),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:y(g.startup.forgot,e)}),v&&u.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:y(g.startup.forgotHint,e)})]})}),u.jsxs("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:[u.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:y(g.home.copyright,e)}),u.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280",marginLeft:12},children:b2})]})]})}const w2="bpc.lang";function vE(e=T2()){const n=(e==null?void 0:e.getItem(w2))??"";return n==="zh"||n==="en"?n:cE}function Sv(e,n=T2()){try{n==null||n.setItem(w2,e)}catch{}}function T2(){return typeof localStorage>"u"?void 0:localStorage}const Hc=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"dev-team-resource",title:{zh:"發展團隊資源",en:"Development Team Resource"},lessons:["s1.09-team-and-span"],fields:["product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援／服務決策",en:"Support & Service Decision"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],E2="bpc-backup",z2=1;function yE(e){let n="";for(let a=0;a<e.length;a+=32768)n+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(n)}function gE(e){const n=atob(e),t=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)t[a]=n.charCodeAt(a);return t}function bE(e){const n=t=>String(t).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}.json`}async function xE(){const[e,n,t,a,r]=await Promise.all([Ee.users.toArray(),Ee.plans.toArray(),Ee.settings.toArray(),Ee.scriptOverrides.toArray(),Ee.videos.toArray()]),i={users:e,plans:n,settings:t,scriptOverrides:a,videos:[]};for(const d of r)if(d.blob!==void 0){const m=new Uint8Array(await d.blob.arrayBuffer());i.videos.push({unitId:d.unitId,blobBase64:yE(m),blobType:d.blob.type})}else i.videos.push({unitId:d.unitId,...d.url!==void 0?{url:d.url}:{}});const o={kind:E2,backupVersion:z2,exportedAt:new Date().toISOString(),data:i};return{filename:bE(new Date),json:JSON.stringify(o)}}async function SE(e){var r,i,o,d;const n=JSON.parse(e);if((n==null?void 0:n.kind)!==E2||typeof n.backupVersion!="number"||n.backupVersion>z2)throw new Error("unsupported-backup");const t=n.data,a=(t.videos??[]).map(m=>{if(m.blobBase64!==void 0){const v=gE(m.blobBase64),b=new Blob([v.buffer],{type:m.blobType??"application/octet-stream"});return{unitId:m.unitId,blob:b}}return{unitId:m.unitId,...m.url!==void 0?{url:m.url}:{}}});return await Ee.transaction("rw",Ee.users,Ee.plans,Ee.settings,Ee.scriptOverrides,Ee.videos,async()=>{await Promise.all([Ee.users.clear(),Ee.plans.clear(),Ee.settings.clear(),Ee.scriptOverrides.clear(),Ee.videos.clear()]),await Promise.all([Ee.users.bulkAdd(t.users),Ee.plans.bulkAdd(t.plans),Ee.settings.bulkAdd(t.settings),Ee.scriptOverrides.bulkAdd(t.scriptOverrides),Ee.videos.bulkAdd(a)])}),{users:((r=t.users)==null?void 0:r.length)??0,plans:((i=t.plans)==null?void 0:i.length)??0,settings:((o=t.settings)==null?void 0:o.length)??0,scriptOverrides:((d=t.scriptOverrides)==null?void 0:d.length)??0,videos:a.length}}const wE="@session",C2="bp-session-v1",Gl=g.handouts.titles,Us=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:Gl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:Gl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:Gl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:Gl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:Gl[4]}];function Fs({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),o=(n??"").trim();return o===""?null:u.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&u.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",u.jsx("span",{"data-identity-user":!0,children:o})]})}const TE=`---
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
`,EE=`---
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
`,zE=`---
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
`,CE=`---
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
`,_E=`---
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
`,NE=`---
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
`,jE=`---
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
`,OE=`---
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
`,AE=`---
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
`,DE=`---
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
`,RE=`---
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
`,ME=`---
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
`,BE=`---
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
`,UE=`---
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
`,HE=`---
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
`,LE=`---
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
`,kE=`---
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
`,YE=`---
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
`,qE=`---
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
`,PE=`---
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
`,KE=`---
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
`,$E=`---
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
`,VE=`---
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
`,GE=`---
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
`,IE=`---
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
`,QE=`---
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
`,ZE=`---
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
`,XE=`---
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
`;function FE(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function Eu(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Eh=/^([^:]+):\s*(.*)$/;function _2(e,n,t){return e[n].text.startsWith("- ")?JE(e,n,t):WE(e,n,t)}function WE(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=Eh.exec(e[r].text);if(!i)break;const o=i[1].trim();if(i[2]!==""){a[o]=Eu(i[2]),r+=1;continue}const d=e[r+1];if(d&&d.indent>t){const[m,v]=_2(e,r+1,d.indent);a[o]=m,r=v}else a[o]="",r+=1}return[a,r]}function JE(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),o=Eh.exec(i);if(!o){a.push(Eu(i)),r+=1;continue}const d={[o[1].trim()]:Eu(o[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const v=Eh.exec(e[r].text);if(!v)break;d[v[1].trim()]=Eu(v[2]),r+=1}a.push(d)}return[a,r]}function ez(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=_2(FE(n[1]),0,0),a=d=>typeof d=="string"?d:"",r=d=>{const m=d??{};return{zh:a(m.zh),en:a(m.en)}},i=d=>{const m=a(d),v=Number(m);return m!==""&&Number.isFinite(v)?v:0},o=d=>Array.isArray(d)?d.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:o(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const nz=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":TE,"../../content/s1-product/s1.02-bundling.mdx":EE,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":zE,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":CE,"../../content/s1-product/s1.05-net-realization.mdx":_E,"../../content/s1-product/s1.06-renewal-math.mdx":NE,"../../content/s1-product/s1.07-renewal-leverage.mdx":jE,"../../content/s1-product/s1.08-rd-investment.mdx":OE,"../../content/s1-product/s1.09-team-and-span.mdx":AE,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":DE,"../../content/s1-product/s1.11-opportunity-analysis.mdx":RE,"../../content/s1-product/s1.12-pricing-model.mdx":ME,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":BE,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":UE,"../../content/s2-gtm/s2.03-sales-ramp.mdx":HE,"../../content/s2-gtm/s2.04-channel-discount.mdx":LE,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":kE,"../../content/s2-gtm/s2.06-marketing-floor.mdx":YE,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":qE,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":PE,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":KE,"../../content/s3-mgmt/s3.02-span-of-control.mdx":$E,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":VE,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":GE,"../../content/s3-mgmt/s3.05-depreciation.mdx":IE,"../../content/s3-mgmt/s3.06-discount-rate.mdx":QE,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":ZE,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":XE}),zl=Object.values(nz).map(ez).sort((e,n)=>e.session-n.session||e.order-n.order);function zu(e){return zl.filter(n=>n.session===e)}const tz=new Map(zl.map(e=>[e.id,e.session]));function az(e,n){const t=e[n];return t==="read"||t==="done"}const sc={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},rz={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function oc(e,n){const t=rz[e];return t?y(t,n):e}const iz=(()=>{const e=new Map;for(const n of zl)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function lz(e){return iz.get(e)??[]}function sz(e){const n=tz.get(e);if(n!==1&&n!==2&&n!==3)return;const a=zu(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function oz(e,n){var d;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((d=e.plannedLessons)==null?void 0:d.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(m=>az(n.progress,m));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function wv(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function Tv(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function L0(e,n){const t=e.map(m=>{const v=m.items.map(T=>({item:T,progress:oz(T,n),target:T.lessons.length>0?sz(T.lessons[0]):void 0})),b=v.filter(Tv);return{section:m,rows:v,done:b.filter(T=>T.progress.status==="done").length,total:b.length}}),a=t.flatMap(m=>m.rows).filter(Tv),r=a.filter(m=>m.progress.status==="done").length,i=a.length,o=i===0?0:Math.round(r/i*100),d=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:o,next:d}}function Ev(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}const N2={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},uz=["kpi","projection","investment","customers","funding"],Ti={...N2,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},Il={...N2,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},Xo={display:"flex",flexDirection:"column",gap:6,marginTop:6},cz={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function dz({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:o,plansList:d,planOpened:m=!1,onSwitchPlan:v,onDeletePlan:b,onNewPlan:T,onLogout:S,mediaHasVideo:w,mediaHasHandout:E,onPlayVideo:O,onOpenHandout:H,onOpenAdmin:N,isAdmin:_=!1,logoUrl:A,onOpenReport:D,companyName:V,userName:W,disclaimer:ee}){const ae=L0(Hc,{progress:e,values:n}),me=y(g.brand,a),[ce,Ve]=q.useState({}),[Me,dn]=q.useState(!1),[Le,fn]=q.useState(""),[te,ye]=q.useState(""),[X,de]=q.useState(""),[$,re]=q.useState("0.0"),[xe,Ke]=q.useState(null),[nn,Ze]=q.useState(null),le=q.useRef(null),hn=()=>{(async()=>{try{const{filename:ne,json:Ae}=await xE(),rn=URL.createObjectURL(new Blob([Ae],{type:"application/json"})),Un=document.createElement("a");Un.href=rn,Un.download=ne,document.body.appendChild(Un),Un.click(),Un.remove(),URL.revokeObjectURL(rn),Ze(`${y(g.menu.backup.done,a)}：${ne}`)}catch(ne){Ze(`${y(g.menu.backup.failed,a)}：${String(ne)}`)}})()},Fn=ne=>{(async()=>{try{const Ae=await ne.text();if(!window.confirm(y(g.menu.backup.confirm,a)))return;const rn=await SE(Ae);Ze(`${y(g.menu.backup.restored,a)}：${rn.users} ${y(g.menu.backup.accounts,a)} · ${rn.plans} ${y(g.menu.backup.plans,a)}`),window.sessionStorage.removeItem(C2),window.location.reload()}catch(Ae){Ze(`${y(g.menu.backup.failed,a)}：${String(Ae)}`)}})()},[vt,Wn]=q.useState(""),[yt,pe]=q.useState(!1),ve=ne=>ce[ne]===!0,Oe=ne=>{Ve(Ae=>({...Ae,[ne]:!(Ae[ne]??!1)}))};return u.jsxs("div",{className:"shell menu-shell",children:[u.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[u.jsx(Fs,{companyName:V,userName:W,size:16,weight:600,color:"#111827"}),A!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:A,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),u.jsx("span",{className:"header-spacer"}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[y(g.language,a),u.jsxs("select",{id:"menu-lang",value:a,onChange:ne=>r==null?void 0:r(ne.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-logout":!0,onClick:S,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:y(g.home.logout,a)})]}),u.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":me,children:[ae.sections.map(ne=>{const Ae=`course:${ne.section.id}`,rn=ve(Ae);return u.jsxs("div",{"data-nav-id":Ae,"data-nav-expanded":rn?"true":"false",children:[u.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Oe(Ae),style:Ti,children:[u.jsx("span",{style:{fontWeight:700},children:y(ne.section.title,a)}),u.jsx("span",{"data-section-status":!0,style:{...cz,background:sc[wv(ne.rows)]??"#cbd5e1",color:"#ffffff"},children:oc(wv(ne.rows),a)}),u.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ne.done," / ",ne.total,"）"]})]}),rn&&u.jsx("div",{"data-nav-children":!0,style:Xo,children:ne.rows.map(Un=>u.jsx(fz,{row:Un,lang:a,onOpenItem:t},Un.item.id))})]},Ae)}),u.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Ti,children:y(g.tools.simulation,a)}),u.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ve("reporting")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Oe("reporting"),style:Ti,children:u.jsx("span",{style:{fontWeight:700},children:y(g.tools.reporting,a)})}),ve("reporting")&&u.jsx("div",{"data-nav-children":!0,style:Xo,children:uz.map(ne=>u.jsx("button",{type:"button","data-nav-id":`report:${ne}`,onClick:()=>D==null?void 0:D(ne),style:Il,children:y(g.reports[ne],a)},ne))})]}),u.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ve("videos")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Oe("videos"),style:Ti,children:u.jsx("span",{style:{fontWeight:700},children:y(g.downloads.videoHeading,a)})}),ve("videos")&&u.jsxs("div",{"data-nav-children":!0,style:Xo,children:[u.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":w!=null&&w.intro?void 0:"true",disabled:!(w!=null&&w.intro),onClick:()=>O==null?void 0:O("course-intro"),style:{...Il,opacity:w!=null&&w.intro?1:.55},children:y(g.teaching.videoTemplate,a)}),Us.map((ne,Ae)=>{var Un;const rn=((Un=w==null?void 0:w.modules)==null?void 0:Un[ne.id])??!1;return u.jsx("button",{type:"button","data-nav-id":`video:module:${ne.id}`,"data-video-module-slot":ne.id,"data-nav-dim":rn?void 0:"true",disabled:!rn,onClick:()=>O==null?void 0:O(`module:${ne.id}`),style:{...Il,opacity:rn?1:.55},children:y(g.downloads.videoSlot,a).replace("{n}",String(Ae+1))},ne.id)})]})]}),u.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ve("scripts")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Oe("scripts"),style:Ti,children:u.jsx("span",{style:{fontWeight:700},children:y(g.downloads.scriptHeading,a)})}),ve("scripts")&&u.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:Xo,children:Us.map((ne,Ae)=>E!=null&&E[ne.id]?u.jsxs("button",{type:"button","data-handout-override":ne.id,onClick:()=>H==null?void 0:H(ne.id),style:{...Il},children:[Ae+1,". ",y(ne.title,a)]},ne.id):u.jsxs("a",{"data-handout-id":ne.id,href:`./handouts/${ne.file}`,download:!0,style:{...Il,textDecoration:"none"},children:[Ae+1,". ",y(ne.title,a)]},ne.id))})]}),_&&u.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>N==null?void 0:N(),style:Ti,children:y(g.admin.entry,a)})]}),u.jsxs("main",{className:"shell-main menu-main",children:[u.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:u.jsx("h1",{style:{margin:0},children:me})}),u.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:y(g.home.designedBy,a)}),o!==void 0&&u.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[u.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:o.name!==""?o.name:y(g.reporting.notFilled,a)}),u.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[y(g.version.label,a)," ",o.version??"—"]}),o.updatedAt!==void 0&&u.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[y(g.version.loaded,a)," ",Ev(o.updatedAt)]}),u.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[y(g.home.totalProgress,a)," ",ae.overallPct,"%"]})]}),d!==void 0&&u.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":y(g.version.plansHeading,a),children:[u.jsx("h2",{style:{fontSize:16},children:y(g.version.plansHeading,a)}),u.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[u.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[u.jsx("span",{children:y(g.version.nameCol,a)}),u.jsx("span",{children:y(g.version.usage,a)}),u.jsx("span",{children:y(g.version.completedBy,a)}),u.jsx("span",{children:y(g.version.label,a)}),u.jsx("span",{children:y(g.version.lastUsed,a)}),u.jsx("span",{})]}),d.map(ne=>u.jsxs("div",{"data-plan-row":!0,"data-plan-current":ne.id===(o==null?void 0:o.id)?"true":void 0,"data-plan-highlight":m&&ne.id===(o==null?void 0:o.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:m&&ne.id===(o==null?void 0:o.id)?"#ecfdf5":"#ffffff",boxShadow:m&&ne.id===(o==null?void 0:o.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[u.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:m&&ne.id===(o==null?void 0:o.id)?700:void 0},children:[ne.name!==""?ne.name:y(g.reporting.notFilled,a),ne.id===(o==null?void 0:o.id)&&u.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:y(g.version.current,a)})]}),u.jsx("span",{"data-plan-usage":!0,children:ne.versionNote!==void 0&&ne.versionNote!==""?ne.versionNote:y(g.reporting.notFilled,a)}),u.jsx("span",{"data-plan-completedby":!0,children:ne.preparedByName!==void 0&&ne.preparedByName!==""?ne.preparedByName:y(g.reporting.notFilled,a)}),u.jsx("span",{"data-plan-cell-version":!0,children:ne.version??"—"}),u.jsx("span",{"data-plan-lastused":!0,children:ne.updatedAt!==void 0?Ev(ne.updatedAt):"—"}),u.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[u.jsx("button",{type:"button","data-plan-open":ne.id,"aria-label":y(g.version.open,a),title:y(g.version.open,a),onClick:()=>v==null?void 0:v(ne.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:u.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),u.jsx("button",{type:"button","data-plan-delete":ne.id,"aria-label":y(g.version.delete,a),title:y(g.version.delete,a),onClick:()=>{Ke(ne),Wn(""),pe(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:u.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("path",{d:"M3 6h18"}),u.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),u.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),u.jsx("path",{d:"M10 11v6"}),u.jsx("path",{d:"M14 11v6"})]})})]})]},ne.id))]}),xe!==null&&u.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":y(g.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[y(g.version.deleteHeading,a),xe.name!==""?xe.name:y(g.reporting.notFilled,a)]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.startup.password,a),u.jsx("input",{type:"password","data-delete-password":!0,value:vt,onChange:ne=>Wn(ne.currentTarget.value),style:{marginTop:2}})]}),yt&&u.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:y(g.version.deleteWrong,a)}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-delete-confirm":!0,disabled:vt==="",onClick:()=>{(async()=>await(b==null?void 0:b(xe.id,vt))?(Ke(null),Wn(""),pe(!1)):pe(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:y(g.version.delete,a)}),u.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ke(null),Wn(""),pe(!1)},style:{fontSize:12,padding:"4px 10px"},children:y(g.version.cancel,a)})]})]}),u.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{dn(!0),fn(""),ye(""),de(""),re("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:y(g.version.newPlan,a)}),Me&&u.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":y(g.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.version.planName,a),u.jsx("input",{"data-newplan-name":!0,value:Le,onChange:ne=>fn(ne.currentTarget.value),placeholder:y(g.version.planName,a),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.version.usage,a),u.jsx("input",{"data-newplan-usage":!0,value:te,onChange:ne=>ye(ne.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.version.completedBy,a),u.jsx("input",{"data-newplan-completedby":!0,value:X,onChange:ne=>de(ne.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.version.label,a),u.jsx("input",{"data-newplan-version":!0,value:$,onChange:ne=>re(ne.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:Le.trim()==="",onClick:()=>{T==null||T({name:Le.trim(),usage:te.trim(),completedBy:X.trim(),version:$.trim()!==""?$.trim():"0.0"}),dn(!1),fn(""),ye(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:y(g.version.create,a)}),u.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{dn(!1),fn(""),ye(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:y(g.version.cancel,a)})]})]})]}),u.jsxs("p",{style:{marginTop:16},children:[y(g.home.totalProgress,a)," ",u.jsxs("strong",{children:[ae.overallPct,"%"]}),y(g.home.doneOf,a).replace("{done}",String(ae.overallDone)).replace("{total}",String(ae.overallTotal))]}),u.jsx("div",{role:"progressbar","aria-label":y(g.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ae.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:u.jsx("div",{style:{width:`${ae.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),u.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[u.jsx("h2",{style:{fontSize:16},children:y(g.disclaimer.heading,a)}),u.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:ee??wh})]})]}),u.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[u.jsx("span",{children:y(g.home.footer,a)}),u.jsx("button",{type:"button","data-backup-export":!0,onClick:hn,style:{fontSize:12,padding:"2px 8px"},children:y(g.menu.backup.export,a)}),u.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var ne;return(ne=le.current)==null?void 0:ne.click()},style:{fontSize:12,padding:"2px 8px"},children:y(g.menu.backup.import,a)}),u.jsx("input",{ref:le,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:ne=>{var rn;const Ae=(rn=ne.currentTarget.files)==null?void 0:rn[0];ne.currentTarget.value="",Ae!==void 0&&Fn(Ae)}}),nn!==null&&u.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:nn}),u.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:y(g.home.copyright,a)}),u.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280"},children:b2})]})]})}function fz({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,o=r.planned||a.reserved===!0||i===void 0,d=r.planned?y(g.menu.planned,n):a.reserved===!0?y(g.menu.reserved,n):r.total>0?y(g.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return u.jsxs("button",{type:"button","data-item-row":!0,disabled:o,"aria-label":`${y(a.title,n)}：${oc(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:o?.55:1},children:[u.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:sc[r.status]??"#cbd5e1",flex:"none"}}),u.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:y(a.title,n)}),d!==""&&u.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:d})]})}const j2={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},hz={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},zh={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},tf=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],mz={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function pz(){return zl.map(e=>({unitId:e.id,title:e.title}))}const zv=pz(),Cv=["s1.11-opportunity-analysis","s1.12-pricing-model"],_v=Us.map(e=>e.id);function vz({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[o,d]=q.useState(!1),[m,v]=q.useState(!1),[b,T]=q.useState({}),[S,w]=q.useState(null),[E,O]=q.useState({}),[H,N]=q.useState([]),[_,A]=q.useState(""),[D,V]=q.useState(""),[W,ee]=q.useState(""),[ae,me]=q.useState("user"),[ce,Ve]=q.useState(null),[Me,dn]=q.useState(null),[Le,fn]=q.useState(()=>Object.fromEntries(tf.map(K=>[K,zh[K]!==void 0?"default":"none"]))),[te,ye]=q.useState({}),[X,de]=q.useState({}),[$,re]=q.useState({});q.useEffect(()=>{let K=!1;return(async()=>{v(await at(bu)!==void 0),d(!0);const he={};for(const Cn of zv){const ga=await v2(Cn.unitId);ga!==void 0&&(he[Cn.unitId]=ga)}K||T(he);const Be={};for(const Cn of _v)Be[Cn]=await at(bs(Cn))!==void 0;K||O(Be);const ka={},$t={},_l={};for(const Cn of tf){const ga=await at(xu(Cn));ka[Cn]=(ga==null?void 0:ga.url)===""?"cleared":ga!==void 0?"uploaded":zh[Cn]!==void 0?"default":"none",$t[Cn]=await at(Su(Cn))!==void 0;const eo=await vl(wu(Cn));if(eo!==void 0)try{const Jt=JSON.parse(eo);_l[Cn]={zh:Jt.zh??"",en:Jt.en??""}}catch{}}K||(fn(ka),ye($t),de(_l));const mi={};for(const Cn of Cv)mi[Cn]=await at(ns(Cn))!==void 0;K||re(mi);const Js=await vl("disclaimer");K||w(Js??wh),K||N(await ts())})(),()=>{K=!0}},[]);const xe=()=>{t==null||t()},Ke=(K,he)=>{he!==""&&(async()=>(await Ki(K,he),xe()))()},nn=(K,he)=>{(async()=>(await Vl(K,he),xe()))()},Ze=(K,he)=>{(async()=>(he===""?await vv(K):await aE(K,he),T(Be=>({...Be,[K]:he})),xe()))()},le=K=>{(async()=>(await vv(K),T(he=>{const Be={...he};return delete Be[K],Be}),xe()))()},hn=()=>{S===null||S===""||(async()=>(await ic("disclaimer",S),xe()))()},Fn=()=>{(async()=>(await yv("disclaimer"),w(wh),xe()))()},vt=(K,he)=>{(async()=>(await Vl(bs(K),he),O(Be=>({...Be,[K]:!0})),xe()))()},Wn=K=>{(async()=>(await Zo(bs(K)),O(he=>({...he,[K]:!1})),xe()))()},yt=(K,he)=>{(async()=>(await Vl(xu(K),he),fn(Be=>({...Be,[K]:"uploaded"})),xe()))()},pe=K=>{(async()=>(await Ki(xu(K),""),fn(he=>({...he,[K]:"cleared"})),xe()))()},ve=(K,he)=>{(async()=>(await Ki(Su(K),he),ye(Be=>({...Be,[K]:!0})),xe()))()},Oe=K=>{(async()=>(await Zo(Su(K)),ye(he=>({...he,[K]:!1})),xe()))()},ne=(K,he)=>{he!==""&&(async()=>(await Ki(ns(K),he),re(Be=>({...Be,[K]:!0})),xe()))()},Ae=K=>{(async()=>(await Zo(ns(K)),re(he=>({...he,[K]:!1})),xe()))()},rn=(K,he)=>{(async()=>(await Vl(ns(K),he),re(Be=>({...Be,[K]:!0})),xe()))()},Un=K=>{const he=X[K]??{zh:"",en:""};(async()=>(await ic(wu(K),JSON.stringify({zh:he.zh,en:he.en})),xe()))()},J=K=>{(async()=>(await yv(wu(K)),de(he=>({...he,[K]:{zh:"",en:""}})),xe()))()},Pe=(K,he)=>{(async()=>(await hE(K,he),xe()))()},Hn=()=>{_===""||D===""||(Ve(null),(async()=>{if(await xv(_,D,W===""?void 0:W,ae==="admin"?"admin":void 0)==="exists"){Ve(y(g.admin.userExists,e));return}N(await ts()),A(""),V(""),ee(""),me("user")})())},[mn,De]=q.useState(""),[Gn,xn]=q.useState(""),Je=()=>{mn===""||Gn===""||(dn(null),(async()=>{if(await xv(mn.trim(),Gn,void 0,"admin")==="exists"){dn(y(g.admin.userExists,e));return}N(await ts()),De(""),xn("")})())},gt=K=>{(async()=>(await Vl(bu,K),v(!0),xe()))()},ya=()=>{(async()=>(await Zo(bu),v(!1),xe()))()},bt=(K,he)=>{(async()=>(await mE(K,he),N(await ts())))()};return u.jsx("div",{className:"shell",children:u.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[u.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:y(g.admin.title,e)}),u.jsx(Fs,{companyName:i,userName:r})]}),u.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:y(g.home.backToMenu,e)}),u.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:y(g.home.logout,e)})]}),o&&u.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[u.jsxs("section",{"data-admin-logo-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.logoHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(g.admin.logoHint,e)}),u.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[u.jsxs("label",{style:{fontSize:12},children:[y(g.admin.logoUpload,e),u.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:K=>{var Be;const he=(Be=K.currentTarget.files)==null?void 0:Be[0];he!==void 0&&gt(he),K.currentTarget.value=""},style:{marginLeft:6}})]}),m&&u.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:ya,style:{fontSize:12,padding:"4px 10px"},children:y(g.admin.logoClear,e)})]})]}),u.jsxs("section",{"data-admin-disclaimer-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.disclaimerHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(g.admin.disclaimerHint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[u.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:S??"",onChange:K=>w(K.currentTarget.value),style:{fontSize:12}}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:S===null||S==="",onClick:hn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:y(g.admin.saveDisclaimer,e)}),u.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:Fn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:y(g.admin.resetDisclaimer,e)})]})]})]}),u.jsxs("section",{"data-admin-intro-row":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.courseIntro,e)}),u.jsx(bz,{lang:e,onSaved:xe})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.moduleVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:_v.map((K,he)=>u.jsx(xz,{handoutId:K,index:he+1,lang:e,hasPdf:E[K]??!1,onPdf:Be=>vt(K,Be),onClearPdf:()=>Wn(K),onSaved:xe},K))})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.lessonVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:zv.map(K=>u.jsx(wz,{lesson:K,lang:e,override:b[K.unitId]??"",onUrl:he=>Ke(K.unitId,he),onUpload:he=>nn(K.unitId,he),onSaveOverride:he=>Ze(K.unitId,he),onClearOverride:()=>le(K.unitId)},K.unitId))})]}),u.jsxs("section",{"data-admin-topics":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.topics.topicsHeading,e)}),u.jsx("p",{className:"hint",children:y(g.admin.topics.topicsHint,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:tf.map(K=>u.jsx(yz,{topicId:K,lang:e,docState:Le[K]??"none",hasVideo:te[K]??!1,guide:X[K]??{zh:"",en:""},onGuide:he=>de(Be=>{var ka,$t;return{...Be,[K]:{zh:((ka=Be[K])==null?void 0:ka.zh)??"",en:(($t=Be[K])==null?void 0:$t.en)??"",...he}}}),onDoc:he=>yt(K,he),onClearDoc:()=>pe(K),onVideo:he=>ve(K,he),onClearVideo:()=>Oe(K),onSaveGuide:()=>Un(K),onResetGuide:()=>J(K)},K))})]}),u.jsxs("section",{"data-admin-lessons":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.lessonsHeading,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Cv.map(K=>u.jsx(gz,{unitId:K,lang:e,hasVideo:$[K]??!1,onUrl:he=>ne(K,he),onClear:()=>Ae(K),onUpload:he=>rn(K,he)},K))})]}),u.jsxs("section",{"data-admin-users":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:y(g.admin.usersHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(g.admin.usersHint,e)}),u.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:y(g.admin.userResetHint,e)}),u.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[u.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[y(g.admin.userNewName,e),u.jsx("input",{"data-admin-user-new-name":!0,value:_,placeholder:y(g.admin.userNewName,e),onChange:K=>A(K.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[y(g.admin.userNewPassword,e),u.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:D,placeholder:y(g.admin.userNewPassword,e),onChange:K=>V(K.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[y(g.admin.userNewCompany,e),u.jsx("input",{"data-admin-user-new-company":!0,value:W,placeholder:y(g.admin.userNewCompany,e),onChange:K=>ee(K.currentTarget.value)})]}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[u.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ae==="admin",onChange:K=>me(K.currentTarget.checked?"admin":"user")}),y(g.admin.roleAdmin,e)]}),u.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:_===""||D==="",onClick:Hn,style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.userNewCreate,e)})]}),ce!==null&&u.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),u.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[u.jsx("span",{style:{fontWeight:700},children:y(g.admin.backupHeading,e)}),u.jsx("input",{"data-admin-backup-name":!0,value:mn,placeholder:y(g.admin.backupId,e),onChange:K=>De(K.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),u.jsx("input",{"data-admin-backup-password":!0,type:"password",value:Gn,placeholder:y(g.admin.backupPassword,e),onChange:K=>xn(K.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:mn===""||Gn==="",onClick:Je,style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.backupCreate,e)})]}),Me!==null&&u.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:Me}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:H.map(K=>u.jsx(Sz,{username:K.username,company:K.company??"",role:K.role,lang:e,onReset:Pe,onCompany:bt},K.username))})]})]})]})})}function yz({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:o,onClearDoc:d,onVideo:m,onClearVideo:v,onSaveGuide:b,onResetGuide:T}){const[S,w]=q.useState(""),E=g.admin.topics;return u.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:y(j2[e],n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:y(E.docLabel,n)}),t==="default"&&u.jsx("span",{children:y(E.docDefault,n)}),t==="uploaded"&&u.jsx("span",{children:y(E.docUploaded,n)}),t==="cleared"&&u.jsx("span",{children:y(E.docCleared,n)}),u.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:O=>{var N;const H=(N=O.target.files)==null?void 0:N[0];H!==void 0&&o(H),O.target.value=""}}),t!=="none"&&u.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:d,children:y(E.docClear,n)})]}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:y(E.videoLabel,n)}),u.jsx("input",{type:"text","data-topic-video-url":e,value:S,placeholder:y(g.admin.videoUrl,n),onChange:O=>w(O.currentTarget.value)}),u.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{S!==""&&(m(S),w(""))},children:y(g.admin.saveUrl,n)}),a&&u.jsx("button",{type:"button","data-topic-video-clear":e,onClick:v,children:y(g.admin.clear,n)})]}),u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[y(E.guideLabel,n),u.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:O=>i({zh:O.currentTarget.value})})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[y(E.guideLabelEn,n),u.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:O=>i({en:O.currentTarget.value})})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-topic-guide-save":e,onClick:b,children:y(E.guideSave,n)}),u.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:T,children:y(E.guideReset,n)})]})]})]})}function gz({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var v;const[o,d]=q.useState(""),m=(v=zl.find(b=>b.id===e))==null?void 0:v.title;return u.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:m!==void 0?y(m,n):e}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:o,placeholder:y(g.admin.videoUrl,n),onChange:b=>d(b.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{o!==""&&(a(o),d(""))},children:y(g.admin.saveUrl,n)}),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:b=>{var S;const T=(S=b.target.files)==null?void 0:S[0];T!==void 0&&i(T),b.target.value=""}}),t&&u.jsxs(u.Fragment,{children:[u.jsx("span",{children:y(g.admin.topics.docUploaded,n)}),u.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:y(g.admin.clear,n)})]})]})]})}function bz({lang:e,onSaved:n}){const[t,a]=q.useState("");return u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[y(g.admin.videoUrl,e),u.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await Ki(m2,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:y(g.admin.saveUrl,e)})]})}function xz({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:o}){const[d,m]=q.useState("");return u.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsxs("span",{style:{flex:"none"},children:[n,". ",y(g.downloads.videoSlot,t).replace("{n}",String(n))]}),u.jsx("input",{"data-admin-module-url":e,value:d,placeholder:y(g.admin.videoUrl,t),onChange:v=>m(v.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),u.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{d!==""&&(async()=>(await Ki(p2(e),d),m(""),o()))()},style:{fontSize:12,padding:"4px 10px"},children:y(g.admin.saveUrl,t)}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[y(g.admin.uploadPdf,t),u.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:v=>{var T;const b=(T=v.currentTarget.files)==null?void 0:T[0];b!==void 0&&r(b)}})]}),a&&u.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.clear,t)})]})}function Sz({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[o,d]=q.useState(""),[m,v]=q.useState(n);return u.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&u.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:y(g.admin.roleAdmin,a)}),u.jsx("input",{"data-admin-user-company":e,value:m,placeholder:y(g.admin.userNewCompany,a),onChange:b=>v(b.currentTarget.value),onBlur:()=>i(e,m),style:{flex:"1 1 160px",minWidth:160}}),u.jsx("input",{type:"password","data-admin-user-password":e,value:o,placeholder:y(g.admin.newPassword,a),onChange:b=>d(b.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-user-reset":e,disabled:o==="",onClick:()=>{r(e,o),d("")},style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.resetPassword,a)})]})}function wz({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:o}){const[d,m]=q.useState(""),[v,b]=q.useState(null),T=v??t,S=v!==null&&v!==t;return u.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[u.jsx("strong",{style:{fontSize:12},children:y(e.title,n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[u.jsx("span",{style:{flex:"none"},children:y(g.admin.videoUrl,n)}),u.jsx("input",{"data-admin-lesson-url":e.unitId,value:d,onChange:w=>m(w.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{d!==""&&(a(d),m(""))},style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.saveUrl,n)}),u.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[y(g.admin.upload,n),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:w=>{var O;const E=(O=w.currentTarget.files)==null?void 0:O[0];E!==void 0&&r(E)}})]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[y(g.admin.scriptOverride,n),u.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:y(g.admin.overrideHint,n)}),u.jsx("textarea",{"data-admin-override":e.unitId,value:T,rows:3,onChange:w=>b(w.currentTarget.value),style:{fontSize:12}})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!S,onClick:()=>{i(T),b(null)},style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.saveOverride,n)}),t!==""&&u.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{o(),b(null)},style:{fontSize:12,padding:"4px 8px"},children:y(g.admin.clear,n)})]})]})}const Tz="modulepreload",Ez=function(e,n){return new URL(e,n).href},Nv={},zz=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const o=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),m=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));r=Promise.allSettled(t.map(v=>{if(v=Ez(v,a),v in Nv)return;Nv[v]=!0;const b=v.endsWith(".css"),T=b?'[rel="stylesheet"]':"";if(!!a)for(let E=o.length-1;E>=0;E--){const O=o[E];if(O.href===v&&(!b||O.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${v}"]${T}`))return;const w=document.createElement("link");if(w.rel=b?"stylesheet":Tz,b||(w.as="script"),w.crossOrigin="",w.href=v,m&&w.setAttribute("nonce",m),document.head.appendChild(w),b)return new Promise((E,O)=>{w.addEventListener("load",E),w.addEventListener("error",()=>O(new Error(`Unable to preload CSS for ${v}`)))})}))}function i(o){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=o,window.dispatchEvent(d),!d.defaultPrevented)throw o}return r.then(o=>{for(const d of o||[])d.status==="rejected"&&i(d.reason);return n().catch(i)})},Cz=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),_z=async e=>(await zz(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function Nz(e=Cz,n=_z){let t=null,a=!1,r=!1,i=0,o=0;const d=new Map,m=w=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${w}); falling back to main-thread computation. The UI may stall on large projections.`))},v=w=>{a=!0,m(w)},b=()=>{if(a)return null;if(t!==null)return t;try{const w=e();return w.onmessage=E=>{const O=E.data;if(typeof(O==null?void 0:O.id)!="number")return;const H=d.get(O.id);H&&(d.delete(O.id),O.ok&&O.result!==void 0?H.resolve(O.result):H.reject(new Error(O.error??"engine.worker: unknown failure")))},w.onerror=E=>{v(typeof E=="object"&&E!==null&&"message"in E?String(E.message):"onerror");const O=[...d.values()];d.clear(),t=null;for(const H of O)H.reject(new Error("engine.worker: worker terminated during computation"))},t=w,w}catch(w){return v(w instanceof Error?w.message:String(w)),null}};return{computeProjection:w=>{const E=++i,H=(async()=>{const N=b();return N!==null?new Promise((_,A)=>{d.set(E,{resolve:_,reject:A}),N.postMessage({id:E,inputs:w})}):n(w)})();return Object.defineProperty(H,"requestId",{value:E,enumerable:!1}),H},terminateWorker(){const w=t;t=null;const E=[...d.values()];d.clear();for(const O of E)O.reject(new Error("engine.worker: client terminated"));try{w==null||w.terminate()}catch{}},get usingFallback(){return a},tryApply:w=>w<=o?!1:(o=w,!0)}}let af=null;function jz(){return af===null&&(af=Nz()),af}const Oz=250;function Az(e){const n=e.delayMs??Oz;let t=null,a=0,r=0,i=!1;const o=()=>{t!==null&&(clearTimeout(t),t=null);const d=++a;r=d,Promise.resolve().then(()=>e.run(d)).then(m=>{!i&&r===d&&e.publish(m,d)},m=>{!i&&r===d&&e.fail(m,d)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(o,n)},flush(){t!==null&&o()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const Dz={result:null,loading:!1,error:null};function Rz(e,n=jz()){let t=Dz;const a=new Set;let r=null;const i=m=>{t=m;for(const v of a)v()},o=n,d=Az({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const v=o.computeProjection(m);try{const b=await v;return o.tryApply(v.requestId)?b:null}catch(b){throw i({...t,loading:!1,error:Mz(b)}),b}},publish:m=>{i(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&i({...t,loading:!0}),d.schedule()},flush(){d.flush()},dispose(){d.cancel(),a.clear()}}}function Mz(e){return e instanceof Error?e.message:String(e)}function k0(e){const n=q.useMemo(()=>Rz(),[]);q.useEffect(()=>()=>n.dispose(),[n]);const t=q.useMemo(()=>JSON.stringify(e),[e]);q.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=q.useCallback(i=>n.subscribe(i),[n]),r=q.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function oi({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:o}){const d=[a?r:void 0,o!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return u.jsxs(u.Fragment,{children:[u.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":d===""?void 0:d,children:e}),o!==void 0&&u.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:o})]})}const Bz={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},Uz={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},Hz={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},Lz={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function kz({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var o;const i=d=>u.jsx("span",{"data-status-dot":!0,"aria-label":oc(d,a),style:{background:sc[d]??sc.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return u.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[u.jsx("div",{style:{display:"flex"},children:u.jsx("span",{style:Lz,children:y(((o=Hc.find(d=>d.id===e))==null?void 0:o.title)??{zh:"",en:""},a)})}),u.jsx("div",{"data-product-nav-row":!0,style:Bz,children:n.map(d=>{const m=d.item.lessons.length>0&&d.item.reserved!==!0?d.target:void 0,v=d.progress.planned||d.item.reserved===!0||m===void 0,b=t!==void 0&&m!==void 0&&m.session===t.session&&m.unitIndex===t.unitIndex;return u.jsxs("button",{type:"button",disabled:v,"aria-current":b?"true":void 0,"aria-label":`${y(d.item.title,a)}：${oc(d.progress.status,a)}`,onClick:()=>{m!==void 0&&r(m)},style:{...Uz,...b?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:v?.55:1},children:[i(d.progress.status),u.jsxs("span",{style:Hz,children:[y(d.item.title,a),d.item.reserved===!0?u.jsxs("span",{className:"menu-planned",children:[" ",y(g.menu.reserved,a)]}):null]})]},d.item.id)})})]})}function Yz(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function qz({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:o,onSaveAs:d,saveError:m,lastSavedAt:v,filledCount:b}){const[T,S]=q.useState(!1),[w,E]=q.useState(!1),[O,H]=q.useState(""),[N,_]=q.useState("minor"),[A,D]=q.useState(""),[V,W]=q.useState(!1),[ee,ae]=q.useState(""),[me,ce]=q.useState(""),Ve=((i==null?void 0:i.preparedByName)??"")==="",Me=()=>{H(n),_("minor"),D(""),ae((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),E(!0)},dn=()=>{if(Ve){ae((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),W(!0);return}o==null||o(),S(!0)},Le=a?"2px 8px":"4px 10px",fn=a?6:8;return u.jsxs(u.Fragment,{children:[u.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:fn,flexWrap:"wrap",marginTop:a?0:12},children:[u.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:y(g.reporting.notFilled,e)}),u.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[y(g.version.label,e)," ",t??"—"]}),r!==void 0&&u.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[y(g.home.totalProgress,e)," ",r,"%"]}),u.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:fn,flexWrap:"nowrap",flex:"none"},children:[u.jsx("button",{type:"button","data-save-button":!0,onClick:dn,style:{fontSize:12,padding:Le},children:y(g.version.save,e)}),u.jsx("button",{type:"button","data-saveas-button":!0,onClick:Me,style:{fontSize:12,padding:Le},children:y(g.version.saveAs,e)}),v!=null&&v!==""&&u.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[y(g.version.lastSaved,e)," ",Yz(v),b!=null?` · ${String(b)} ${y(g.version.filledUnit,e)}`:""]}),T&&!m&&u.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:y(g.version.saved,e)})]}),m!=null&&m!==""&&u.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[y(g.version.saveFailed,e),"：",m]})]}),w&&u.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":y(g.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.version.planName,e),u.jsx("input",{"data-saveas-name":!0,value:O,onChange:te=>H(te.currentTarget.value),placeholder:y(g.version.planName,e),style:{marginTop:2}})]}),u.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[u.jsx("legend",{children:y(g.version.revisionKind,e)}),u.jsxs("label",{style:{marginRight:12},children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:N==="minor",onChange:()=>_("minor")})," ",y(g.version.minor,e)]}),u.jsxs("label",{children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:N==="major",onChange:()=>_("major")})," ",y(g.version.major,e)]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.version.note,e),u.jsx("input",{"data-saveas-note":!0,value:A,onChange:te=>D(te.currentTarget.value),placeholder:y(g.version.notePlaceholder,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.reporting.preparedBy,e),u.jsx("input",{"data-saveas-person-name":!0,value:ee,onChange:te=>ae(te.currentTarget.value),placeholder:y(g.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.planInfo.personTitle,e),u.jsx("input",{"data-saveas-person-title":!0,value:me,onChange:te=>ce(te.currentTarget.value),placeholder:y(g.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("p",{style:{fontSize:12,margin:0},children:[y(g.version.nextVersion,e),":"," ",u.jsx("strong",{"data-saveas-preview":!0,children:y2(t,N)})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{d==null||d({name:O,kind:N,note:A,preparedByName:ee,preparedByTitle:me}),E(!1)},style:{fontSize:12,padding:Le},children:y(g.version.confirm,e)}),u.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>E(!1),style:{fontSize:12,padding:Le},children:y(g.version.cancel,e)})]})]}),V&&u.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":y(g.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsx("strong",{style:{fontSize:13},children:y(g.saveinfo.heading,e)}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:y(g.saveinfo.hint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.reporting.preparedBy,e),u.jsx("input",{"data-saveinfo-person-name":!0,value:ee,onChange:te=>ae(te.currentTarget.value),placeholder:y(g.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[y(g.planInfo.personTitle,e),u.jsx("input",{"data-saveinfo-person-title":!0,value:me,onChange:te=>ce(te.currentTarget.value),placeholder:y(g.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{o==null||o({preparedByName:ee,preparedByTitle:me}),W(!1),S(!0)},style:{fontSize:12,padding:Le},children:y(g.version.confirm,e)}),u.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>W(!1),style:{fontSize:12,padding:Le},children:y(g.version.cancel,e)})]})]})]})}const Wr=1,_a=3,aa="s1.11-opportunity-analysis",Ea="s1.12-pricing-model",jv={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},Pz=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],O2=["renewalRate"],Sr=["mainProduct","service","thirdParty"],A2=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],Kz=[...new Set(A2.flatMap(e=>[...e.elementFields]))],$z=[...new Set(A2.flatMap(e=>[...e.streamFields??[]]))];function Vz(e){return e.startsWith("product.stream.")}function Bt(e){return e!==null&&typeof e=="object"?e:{}}function ut(e){return typeof e=="string"?e:void 0}function Gz(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function uc(){return[{category:"mainProduct"}]}function Iz(e){const n=Bt(e),t=Gz(n.category)?n.category:"mainProduct",a=ut(n.name),r=ut(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function Qz(e){const n=[];for(const t of Sr){const a=Bt(e[t]);if(a.used===!1)continue;const r=ut(a.name),i=ut(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:uc()}function rf(e){const n=Bt(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(_a,Math.max(Wr,n.streamCount)):Wr,a=Bt(n.streamWhy),r={1:"",2:"",3:""};for(const E of["1","2","3"]){const O=ut(a[E]);O!==void 0&&(r[E]=O)}const i=Bt(n.elements),o=["1","2","3"].some(E=>i[E]!==void 0),m=Sr.some(E=>i[E]!==void 0)&&!o?Qz(i):void 0,v={};for(const E of["1","2","3"]){const O=i[E];if(Array.isArray(O)){const H=O.slice(0,_a).map(Iz);v[E]=H.length>0?H:uc()}else m!==void 0?v[E]=m.map(H=>({...H})):v[E]=uc()}const b=Bt(n.pricingWhy);let T;for(const E of["1","2","3"]){const O=Bt(b[E]),H={};for(const N of Sr){const _=Bt(O[N]),A=ut(_.positioning),D=ut(_.priceWhy)??A,V=ut(_.changeStrategy),W=ut(_.marginWhy),ee=ut(_.channelWhy),ae=ut(_.modelWhy);D===void 0&&V===void 0&&W===void 0&&ee===void 0&&ae===void 0||(H[N]={...D!==void 0?{priceWhy:D}:{},...V!==void 0?{changeStrategy:V}:{},...W!==void 0?{marginWhy:W}:{},...ee!==void 0?{channelWhy:ee}:{},...ae!==void 0?{modelWhy:ae}:{}})}Object.keys(H).length>0&&(T={...T??{},[E]:H})}const S=Bt(n.pricingWhyRs);let w;for(const E of["1","2","3"]){const O=Number(E),H=Zz({elements:v},O),N=Bt(b[E]),_=W=>{for(const ee of H){const ae=ut(Bt(N[ee])[W]);if(ae!==void 0&&ae.trim()!=="")return ae}},A=Bt(S[E]),D=ut(A.priceWhy)??_("priceWhy"),V=ut(A.changeStrategy)??_("changeStrategy");(D!==void 0||V!==void 0)&&(w={...w??{},[E]:{...D!==void 0?{priceWhy:D}:{},...V!==void 0?{changeStrategy:V}:{}}})}return{streamCount:t,streamWhy:r,elements:v,...T!==void 0?{pricingWhy:T}:{},...w!==void 0?{pricingWhyRs:w}:{}}}function Cl(e,n){return e.elements[String(n)]??uc()}function Zz(e,n){const t=[];for(const a of Cl(e,n))t.includes(a.category)||t.push(a.category);return t}function Ws(e,n){return Cl(e,n).map((t,a)=>Sr[Math.min(a,Sr.length-1)])}function Xz(e,n){const t=Math.min(_a,Math.max(Wr,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(o=>o.category)),i=Sr.find(o=>!r.has(o))??"mainProduct";a.push({category:i})}return a}function Fz(e,n,t){const a=Cl(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Ws(n,e);if(r.length===0)return!1;for(const i of $z){const o=`product.stream.${String(e)}.${i}`;if(t[o]===void 0)return!1}for(const i of r)for(const o of Kz){const d=`product.stream.${String(e)}.element.${i}.${o}`;if(t[d]===void 0)return!1}return!0}function D2(e){const[n,t]=q.useState(()=>rf(void 0)),[a,r]=q.useState(!0),[i,o]=q.useState(null);q.useEffect(()=>{let m=!0;return r(!0),lc().then(()=>Tu(e)).then(v=>{m&&(t(rf(v==null?void 0:v.bundling)),r(!1),o(null))}).catch(v=>{m&&(r(!1),o(v instanceof Error?v.message:String(v)))}),()=>{m=!1}},[e]);const d=q.useCallback(m=>{const v=rf(m);t(v),H0(e,{bundling:v}).then(()=>o(null)).catch(b=>o(b instanceof Error?b.message:String(b)))},[e]);return{bundling:n,loading:a,error:i,update:d}}function cc({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return u.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Ov=e=>{let n;const t=new Set,a=(v,b)=>{const T=typeof v=="function"?v(n):v;if(!Object.is(T,n)){const S=n;n=b??(typeof T!="object"||T===null)?T:Object.assign({},n,T),t.forEach(w=>w(n,S))}},r=()=>n,d={setState:a,getState:r,getInitialState:()=>m,subscribe:v=>(t.add(v),()=>t.delete(v))},m=n=e(a,r,d);return d},Wz=e=>e?Ov(e):Ov;function Jz(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function Cu(e){return Jz(e.values,e.saved)}function eC(e){return Wz()((t,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},o=()=>{i(),r=setTimeout(()=>{r=null;const d=a();!d.loading&&Cu(d)&&d.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(d,m){const v={...a().values,[d]:m};t({values:v}),o()},reset(d){const{values:m,saved:v}=a();if(!(d in m))return;const b={...m};d in v?b[d]=v[d]:delete b[d],t({values:b})},async load(){try{await lc();const d=await Ee.plans.get(e),m={...(d==null?void 0:d.values)??{}},v={...m,...a().values};t({values:v,saved:m,loading:!1,error:null,lastSavedAt:(d==null?void 0:d.updatedAt)??null})}catch(d){t({loading:!1,error:d instanceof Error?d.message:String(d)})}},async save(){const{planId:d,loading:m}=a();if(!m){i();try{let v=0;for(;Cu(a())&&v<50;){const b=a().values;await rE(d,b),t({saved:{...b},error:null,lastSavedAt:new Date().toISOString()}),v+=1}}catch(v){throw t({error:v instanceof Error?v.message:String(v)}),v}}},flushPending(){i();const d=a();!d.loading&&Cu(d)&&d.save().catch(()=>{})}}})}function nC(e){const n=q.useMemo(()=>eC(e),[e]);q.useEffect(()=>{n.getState().load()},[n]);const t=q.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,flushPending:n.getState().flushPending,dirty:Cu(t),loading:t.loading,error:t.error,lastSavedAt:t.lastSavedAt}}function tC({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:o,maxLabel:d,disabled:m=!1}){return u.jsxs("div",{className:"slider-row",children:[u.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:v=>i(Number(v.currentTarget.value)),"aria-valuetext":String(r)}),u.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[o,u.jsx("span",{className:"slider-bounds-sep",children:" → "}),d]})]})}function aC(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return rC(a/100);default:return 1}}function rC(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}const iC=[1,3,6,12,24];function R2(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function lC(e,n){return R2(e)?`${n}-input-term1`:`${n}-input`}function sC({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,dense:o=!1}){const d=q.useId(),m=lC(e,d),v=`${d}-hint`,b=`${d}-error`,T=a.filter(H=>H.level==="error"),S=a.filter(H=>H.level==="warning"),[w,E]=e.validRange??[void 0,void 0],O=w!==void 0&&E!==void 0&&typeof n=="number";return u.jsxs("div",{"data-driver-id":e.id,className:["field",o?"field-dense":"",T.length>0?"field-error":""].filter(Boolean).join(" "),children:[u.jsx("div",{className:"field-head",children:u.jsx("label",{className:"field-label",htmlFor:m,children:i??y(e.label,t)})}),u.jsx("p",{className:"field-question",children:y(e.question,t)}),u.jsx(oC,{driver:e,inputId:m,uid:d,value:n,lang:t,onChange:r,describedBy:[w!==void 0?v:"",T.length>0?b:""].filter(Boolean).join(" ")}),O&&u.jsx(tC,{id:`${d}-slider`,min:w,max:E,step:aC(e.unit,w,E),value:typeof n=="number"?n:w,onChange:r,minLabel:$i(w,e,t),maxLabel:$i(E,e,t)}),w!==void 0&&E!==void 0&&u.jsxs("p",{id:v,className:"hint",children:[y(g.form.range,t),": ",$i(w,e,t)," –"," ",$i(E,e,t)]}),u.jsxs("div",{id:b,className:"field-messages",role:"status","aria-live":"polite",children:[T.map(H=>u.jsx("p",{className:"msg-error",children:y(H.message,t)},H.ruleId)),S.map(H=>u.jsx("p",{className:"msg-warning",children:y(H.message,t)},H.ruleId))]})]})}function oC({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){var d,m,v,b;if(R2(e))return u.jsx(uC,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o});switch(e.unit){case"enum":return u.jsx("select",{id:n,value:String(a),"aria-describedby":o||void 0,onChange:T=>i(T.currentTarget.value),children:(e.enumValues??[]).map(T=>u.jsx("option",{value:T,children:T},T))});case"boolean":return u.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":o||void 0,onChange:T=>i(T.currentTarget.checked)});case"text":return u.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":o||void 0,onChange:T=>i(T.currentTarget.value)});default:{if(e.unit==="percent"){const T=typeof a=="number"?a:Number.NaN,S=Number.isFinite(T)?String(Math.round(T*1e8)/1e6):"",w=E=>E===void 0?void 0:Math.round(E*1e8)/1e6;return u.jsxs("span",{className:"pct-input",children:[u.jsx("input",{id:n,type:"number",inputMode:"decimal",value:S,min:w((d=e.validRange)==null?void 0:d[0]),max:w((m=e.validRange)==null?void 0:m[1]),step:1,"aria-describedby":o||void 0,onChange:E=>{const O=E.currentTarget.valueAsNumber;i(Number.isNaN(O)?O:O/100)}}),u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return u.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(v=e.validRange)==null?void 0:v[0],max:(b=e.validRange)==null?void 0:b[1],step:e.unit==="ratio"?.01:1,"aria-describedby":o||void 0,onChange:T=>i(T.currentTarget.valueAsNumber)})}}}function uC({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){const[d,m]=e.validRange??[1,60],v=typeof a=="number"?a:Number(a),b=Number.isFinite(v)?v:d,T=iC.filter(_=>_>=d&&_<=m),S=T.includes(b),w=`${t}-term`,E=`${t}-term-other`,[O,H]=q.useState(!1),N=O||!S;return u.jsxs("div",{className:"term-control",children:[u.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":y(e.label,r),children:T.map((_,A)=>u.jsxs("label",{className:"term-choice",htmlFor:A===0?n:`${t}-term${_}`,children:[u.jsx("input",{id:A===0?n:`${t}-term${_}`,type:"radio",name:w,value:_,checked:!N&&b===_,onChange:()=>{H(!1),i(_)}}),u.jsx("span",{className:"term-choice-text",children:_})]},_))}),u.jsxs("div",{className:"term-escape",children:[u.jsxs("label",{className:"term-escape-label",htmlFor:E,children:[u.jsx("input",{id:E,type:"radio",name:w,checked:N,onChange:()=>H(!0)}),u.jsx("span",{children:y(g.form.other,r)})]}),u.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:d,max:m,step:1,value:N?b:"",disabled:!N,"aria-label":`${y(g.form.other,r)} — ${y(g.form.range,r)} ${d}–${m}`,"aria-describedby":o||void 0,onChange:_=>i(_.currentTarget.valueAsNumber)}),u.jsx("span",{className:"hint","aria-hidden":"true",children:y(g.form.monthsSuffix,r)})]})]})}function $i(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function Ql(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const o=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(u.jsx("code",{className:"md-code",children:r.slice(1,-1)},o));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(u.jsx("strong",{children:r.slice(2,-2)},o));return}r!==""&&t.push(r)}),t}function Av(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function cC(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function dC({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const o=/^(#{1,6})\s+(.*)$/.exec(i);if(o!==null){const v=Math.min(o[1].length+1,6),b=`h-${String(a)}`,T=Ql(o[2],b);t.push(v===2?u.jsx("h3",{children:T},b):v===3?u.jsx("h4",{children:T},b):u.jsx("h5",{children:T},b)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&cC(n[a+1].trim())){const v=Av(i);a+=2;const b=[];for(;a<n.length&&n[a].trim().startsWith("|");)b.push(Av(n[a].trim())),a+=1;const T=`t-${String(a)}`;t.push(u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsx("tr",{children:v.map((S,w)=>u.jsx("th",{scope:"col",children:Ql(S,`${T}-h${String(w)}`)},`${T}-h${String(w)}`))})}),u.jsx("tbody",{children:b.map((S,w)=>u.jsx("tr",{children:S.map((E,O)=>u.jsx("td",{children:Ql(E,`${T}-r${String(w)}c${String(O)}`)},`${T}-r${String(w)}c${String(O)}`))},`${T}-r${String(w)}`))})]})},T));continue}if(/^[-*]\s+/.test(i)){const v=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)v.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const b=`l-${String(a)}`;t.push(u.jsx("ul",{children:v.map((T,S)=>u.jsx("li",{children:Ql(T,`${b}-${String(S)}`)},`${b}-${String(S)}`))},b));continue}const d=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)d.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(u.jsx("p",{children:Ql(d.join(" "),m)},m))}return u.jsx("div",{className:"prose",children:t})}function M2({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=q.useState(!1),[o,d]=q.useState({}),[m,v]=q.useState({});return q.useEffect(()=>{if(!r){d({}),v({});return}let b=!1;return(async()=>{const T={},S={};for(const w of e){const E=await v2(w.id);E!==void 0&&(T[w.id]=E);const O=await at(w.id);O!==void 0&&(S[w.id]=O)}b||(d(T),v(S))})(),()=>{b=!0}},[r,e.map(b=>b.id).join("|")]),q.useEffect(()=>{if(!r)return;const b=T=>{T.key==="Escape"&&i(!1)};return document.addEventListener("keydown",b),()=>document.removeEventListener("keydown",b)},[r]),e.length===0?null:u.jsxs("span",{className:"lesson-balloon",children:[u.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(b=>!b),children:y(g.teaching.button,t)}),r&&u.jsxs("div",{role:"dialog","aria-label":y(g.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[u.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":y(g.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:y(g.teaching.closeGlyph,t)}),e.map(b=>{const T=n[b.id]??"todo";return u.jsxs("section",{"data-lesson-id":b.id,children:[u.jsx("h3",{children:y(b.title,t)}),u.jsxs("p",{className:"hint",children:[b.runtimeMinutes," ",y(g.unit.runtime,t)," ·"," ",y(g.unit.outcome,t)]}),u.jsx("p",{children:y(b.learningOutcome,t)}),u.jsx(dC,{source:o[b.id]??b.body}),u.jsxs("div",{className:"mark-row",children:[u.jsx(oi,{onClick:()=>a(b.id,"read"),children:y(g.unit.markRead,t)}),u.jsx(oi,{onClick:()=>a(b.id,"done"),children:y(g.unit.markDone,t)}),(T==="read"||T==="done")&&u.jsx("span",{className:"hint",children:y(T==="done"?g.unit.done:g.unit.read,t)})]})]},b.id)}),u.jsx("div",{className:"mark-row",children:(()=>{const b=e.map(T=>m[T.id]).find(T=>T!==void 0);return u.jsx("button",{type:"button","data-video-slot":!0,disabled:b===void 0,onClick:()=>{b!==void 0&&Uc(b)},children:y(g.teaching.videoSlot,t)})})()})]})]})}function wr(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function Ch(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function fC(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=wr(r.id),o=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;o!==a&&(t.length>0&&n.push(t),t=[],a=o),t.push(r)}return t.length>0&&n.push(t),n}function hC(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function mC(e,n){if(e.length===0)return"";const t=e.map(m=>y(m.label,n));let a=t.reduce((m,v)=>hC(m,v),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const o=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));o>0&&(a=a.slice(0,o));const d=a.lastIndexOf(" ");return d>0&&(a=a.slice(0,d)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function pC({values:e,width:n=96,height:t=28}){const a=e.filter(w=>typeof w=="number"&&Number.isFinite(w));if(a.length===0)return null;const r=Math.min(0,...a),o=Math.max(0,...a)-r||1,d=2,m=t-3,v=m-d,b=m-(0-r)/o*v,T=n/e.length,S=T*.6;return u.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:e.map((w,E)=>{if(typeof w!="number"||!Number.isFinite(w))return null;const O=m-(w-r)/o*v,H=Math.min(O,b),N=Math.abs(b-O);return u.jsx("rect",{x:Number((E*T+(T-S)/2).toFixed(1)),y:Number(H.toFixed(1)),width:Number(S.toFixed(1)),height:Number(N.toFixed(1)),fill:"currentColor"},E)})})}function vC({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o,teaching:d}){const m=o??mC(e.drivers,a),v=fC(e),b=e.drivers[0].question,T=e.drivers.map(w=>{const E=t==null?void 0:t[w.id];return typeof E=="number"&&Number.isFinite(E)?E:void 0}),S=(d==null?void 0:d.lessonsFor(e.drivers.map(w=>w.id)))??[];return u.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[u.jsxs("div",{className:"field-head",children:[u.jsx("span",{className:"field-label",children:m}),S.length>0&&d!==void 0&&u.jsx(M2,{lessons:S,progress:d.progress,lang:a,onMark:d.onMark})]}),u.jsx("p",{className:"field-question",children:y(b,a)}),u.jsx(pC,{values:T}),u.jsx("div",{className:"series-cells",children:v.map((w,E)=>{const O=w[0],H=wr(O.id),N=(H==null?void 0:H.kind)==="quarter"?1:(H==null?void 0:H.n)??1;return u.jsxs("div",{className:"series-group",children:[u.jsx("span",{className:"series-year",children:y(g.summary.yearN,a).replace("{n}",String(N))}),u.jsx("div",{className:"series-cells-row",children:w.map(_=>u.jsx(gC,{driver:_,value:n[_.id]??yC(_),lang:a,violations:r.filter(A=>A.driverId===_.id),onChange:A=>i(_.id,A)},_.id))})]},`group-${String(E)}`)})})]})}function yC(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function gC({driver:e,value:n,lang:t,violations:a,onChange:r}){const o=`${q.useId()}-error`,[d,m]=e.validRange??[void 0,void 0],v=a.filter(E=>E.level==="error"),b=a.filter(E=>E.level==="warning"),T=wr(e.id),S=(T==null?void 0:T.kind)==="quarter"?y(g.form.quarterCol,t).replace("{n}",String(T.n)):void 0,w=d!==void 0&&m!==void 0?`${y(g.form.range,t)}: ${$i(d,e,t)} – ${$i(m,e,t)}`:void 0;return u.jsxs("div",{"data-driver-id":e.id,className:["series-cell",v.length>0?"field-error":""].filter(Boolean).join(" "),children:[S!==void 0&&u.jsx("span",{className:"series-sub","aria-hidden":"true",children:S}),e.unit==="percent"?u.jsxs("span",{className:"pct-input",children:[u.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?String(Math.round(n*1e8)/1e6):"","aria-label":y(e.label,t),"aria-describedby":v.length>0||b.length>0?o:void 0,title:w,min:d===void 0?void 0:Math.round(d*1e8)/1e6,max:m===void 0?void 0:Math.round(m*1e8)/1e6,step:1,onChange:E=>{const O=E.currentTarget.valueAsNumber;r(Number.isNaN(O)?O:O/100)}}),u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):u.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":y(e.label,t),"aria-describedby":v.length>0||b.length>0?o:void 0,title:w,min:d,max:m,step:e.unit==="ratio"?.01:1,onChange:E=>r(E.currentTarget.valueAsNumber)}),u.jsxs("div",{id:o,className:"field-messages",role:"status","aria-live":"polite",children:[v.map(E=>u.jsx("p",{className:"msg-error",children:y(E.message,t)},E.ruleId)),b.map(E=>u.jsx("p",{className:"msg-warning",children:y(E.message,t)},E.ruleId))]})]})}function Kr({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:o,teaching:d,dense:m=!1}){return e.length===0?null:u.jsx(u.Fragment,{children:e.map(v=>v.kind==="series"?u.jsx(vC,{series:v.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o==null?void 0:o(v.series.drivers[0].id),teaching:d},v.series.base):u.jsxs("div",{className:"field-row",children:[u.jsx(sC,{driver:v.driver,value:n[v.driver.id]??bC(v.driver),lang:a,violations:r.filter(b=>b.driverId===v.driver.id),onChange:b=>i(v.driver.id,b),displayLabel:o==null?void 0:o(v.driver.id),dense:m}),!m&&d!==void 0&&(()=>{const b=d.lessonsFor([v.driver.id]);return b.length>0?u.jsx(M2,{lessons:b,progress:d.progress,lang:a,onMark:d.onMark}):null})()]},v.driver.id))})}function bC(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function dc(e,n){const t=new Map;for(const i of n){const o=Ch(i.id),d=t.get(o);d!==void 0?d.push(i):t.set(o,[i])}const a=[],r=new Set;for(const i of e){const o=Ch(i.id);if(r.has(o))continue;const d=t.get(o);d!==void 0&&d.length>=2&&wr(i.id)!==void 0?(r.add(o),a.push({kind:"series",series:{base:o,drivers:[...d].sort((m,v)=>{const b=T=>{const S=wr(T);return S===void 0?0:S.kind==="quarter"?S.n:1e3+S.n};return b(m.id)-b(v.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function xC(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function Dv({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const o="advanced-heading",d=e.map(m=>({kind:"single",driver:m}));return u.jsxs("details",{className:"advanced",children:[u.jsxs("summary",{id:o,className:"advanced-summary",children:[y(g.form.advanced,t),u.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),u.jsx("p",{className:"hint",children:y(g.form.advancedHint,t)}),u.jsx(Kr,{rows:d,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function Zl(e){return`product.stream.${e}.name`}const Rv=[{category:"mainProduct"}];function lf(e,n){var t;return e.length<=Wr?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function SC(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(y(g.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(y(g.revenue.validationWhy,n)),t}function Fo({lang:e,title:n,hint:t,children:a}){const[r,i]=q.useState(!1);return u.jsxs("div",{className:"question",children:[u.jsxs("div",{className:"question-head",children:[u.jsx("p",{className:"question-title",children:n}),u.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(o=>!o),children:y(g.teaching.button,e)})]}),u.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&u.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[u.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":y(g.teaching.close,e),onClick:()=>i(!1),children:y(g.teaching.closeGlyph,e)}),u.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:y(g.teaching.videoSlot,e)}),u.jsx("p",{className:"hint",children:y(g.revenue.tutorialPlaceholder,e)})]}),a]})}function wC({planId:e,lang:n,values:t,onChange:a,bundlingState:r,unfilledStreams:i}){const o=D2(e),{bundling:d,loading:m,update:v}=r??o,[b,T]=q.useState(1),[S,w]=q.useState(0),[E,O]=q.useState(null),[H,N]=q.useState({}),_=d.streamCount,A=Array.from({length:_},(X,de)=>de+1),D=Math.min(b,_),V=Cl(d,D),W=Math.min(S,V.length-1),ee=V[W],ae=X=>{v({...d,streamWhy:{...d.streamWhy,[String(D)]:X}})},me=X=>{v({...d,elements:{...d.elements,[String(D)]:X}})},ce=(X,de)=>{me(V.map(($,re)=>re===X?{...$,...de}:$))},Ve=()=>{if(_>=_a)return;O(null);const X=_+1,de=String(X);v({...d,streamCount:X,streamWhy:{...d.streamWhy,[de]:""},elements:{...d.elements,[de]:Rv.map(re=>({...re}))}});const $=Zl(X);N(re=>({...re,[$]:""})),a($,""),T(X),w(0)},Me=X=>{if(_<=Wr)return;const de=_-1,$=String(X);v({...d,streamCount:de,streamWhy:{...d.streamWhy,[$]:""},elements:{...d.elements,[$]:Rv.map(xe=>({...xe}))}});const re=Zl(X);N(xe=>({...xe,[re]:""})),a(re,""),T(xe=>Math.min(xe,de)),w(0),O(null)},dn=()=>{V.length>=_a||(O(null),me(Xz(V,V.length+1)),w(V.length))},Le=X=>{lf(V,X)||(me(V.filter((de,$)=>$!==X)),w(de=>Math.max(0,Math.min(de,V.length-2))),O(null))},fn=SC(V,n),te=X=>{const de=Zl(X);if(de in H)return H[de]??"";const $=t[de];return typeof $=="string"?$:""},ye=te(D).trim();return u.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":aa,"data-ready":m?"false":"true",children:[u.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:u.jsx(Fo,{lang:n,title:y(g.revenue.createTitle,n),hint:y(g.revenue.createHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:_>=_a,onClick:Ve,children:y(g.revenue.addRS,n)}),u.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:A.map(X=>{const de=y(g.bundling.streamTab,n).replace("{n}",String(X)),$=te(X).trim(),re=(E==null?void 0:E.kind)==="stream"&&E.slot===X;return u.jsxs("span",{className:"rs-tab-wrap",children:[u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":X,"aria-selected":X===D,onClick:()=>{T(X),w(0),O(null)},children:[(i==null?void 0:i[X])===!0&&u.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),$.length>0?$:de]}),u.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":X,"aria-label":y(g.revenue.deleteRS,n),title:y(g.revenue.deleteRS,n),disabled:_<=Wr,onClick:()=>{_>Wr&&O({kind:"stream",slot:X})},children:"×"}),re&&u.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":X,children:[u.jsx("span",{className:"rs-bubble-msg",children:y(g.revenue.deleteRS,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>Me(X),children:y(g.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>O(null),children:y(g.version.cancel,n)})]})]},X)})})]})})}),u.jsxs("fieldset",{className:"bundling-stream","data-stream-section":D,children:[u.jsx("legend",{children:ye.length>0?ye:y(g.bundling.streamTab,n).replace("{n}",String(D))}),u.jsx("div",{"data-stream-name-question":!0,children:u.jsx(Fo,{lang:n,title:y(g.bundling.streamName,n),hint:y(g.revenue.nameHint,n),children:u.jsx("input",{type:"text","data-driver-id":Zl(D),"data-stream-field":"name",value:te(D),placeholder:y(g.bundling.streamNamePlaceholder,n),onChange:X=>{const de=Zl(D);N($=>({...$,[de]:X.target.value})),a(de,X.target.value)}})})}),u.jsx("div",{"data-stream-why-question":!0,children:u.jsx(Fo,{lang:n,title:y(g.revenue.valueProp,n),hint:y(g.revenue.whyHint,n),children:u.jsx("textarea",{"data-stream-field":"why",value:d.streamWhy[String(D)]??"",placeholder:y(g.revenue.valuePropPlaceholder,n),onChange:X=>ae(X.target.value)})})}),u.jsx("div",{"data-component-question":!0,children:u.jsx(Fo,{lang:n,title:y(g.revenue.componentHeading,n),hint:y(g.revenue.componentHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:V.length>=_a,onClick:dn,children:y(g.revenue.addComponent,n)}),u.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:V.map((X,de)=>u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${D}.${de+1}`,"aria-selected":de===W,onClick:()=>{w(de),O(null)},children:[u.jsx("span",{className:"cat-dot","data-cat-dot":X.category,"aria-hidden":"true"}),y(g.revenue.componentTab,n).replace("{i}",String(de+1))]},de))})]})})}),ee!==void 0&&u.jsxs("div",{className:"bundling-entry","data-component-entry":`${D}.${W+1}`,children:[u.jsxs("div",{className:"bundling-entry-head",children:[u.jsx("span",{className:"bundling-entry-no",children:W+1}),u.jsx("select",{"data-component-category":!0,value:ee.category,onChange:X=>ce(W,{category:X.target.value}),children:Sr.map(X=>u.jsx("option",{value:X,children:y(g.bundling.elements[X],n)},X))}),u.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":y(g.revenue.deleteComponent,n),title:y(g.revenue.deleteComponent,n),disabled:lf(V,W),onClick:()=>{lf(V,W)||O({kind:"component",slot:W})},children:"×"}),(E==null?void 0:E.kind)==="component"&&E.slot===W&&u.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[u.jsx("span",{className:"rs-bubble-msg",children:y(g.revenue.deleteComponent,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>Le(W),children:y(g.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>O(null),children:y(g.version.cancel,n)})]})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:y(g.revenue.entryName,n)}),u.jsx("input",{type:"text","data-component-name":!0,value:ee.name??"",placeholder:y(g.bundling.elementNamePlaceholder,n),onChange:X=>ce(W,{name:X.target.value})})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:y(g.revenue.entryWhy,n)}),u.jsx("textarea",{"data-component-why":!0,value:ee.why??"",placeholder:y(g.revenue.entryWhyPlaceholder,n),onChange:X=>ce(W,{why:X.target.value})})]})]}),u.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:fn.map(X=>u.jsx("p",{className:"validation",children:X},X))})]})]})}function TC(e){return`product.stream.${e}.name`}function EC(e,n,t){const a=n[TC(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:y(g.bundling.streamTab,t).replace("{n}",String(e))}function zC(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:y(g.bundling.elements[e.category],n)}function CC({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return u.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":y(g.tree.ariaLabel,t),children:[u.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:y(g.tree.root,t)}),u.jsx("div",{className:"revenue-tree-card",children:u.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const o=(e==null?void 0:e.elements[String(i)])??[];return u.jsxs("li",{"data-tree-stream":i,children:[u.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:EC(i,n,t)}),u.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:o.map((d,m)=>u.jsx("li",{"data-tree-element":d.category,children:u.jsx("span",{className:"revenue-tree-node",children:zC(d,t)})},`${d.category}-${m}`))})]},i)})})}),u.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Sr.map(i=>u.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[u.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),y(g.bundling.elements[i],t)]},i))})]})}function _C({streams:e,active:n,names:t,lang:a,onSelect:r,unfilled:i}){return u.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":y(g.bundling.streamTablistAria,a),children:e.map(o=>{var d;return u.jsxs("button",{type:"button",role:"tab","data-stream-tab":o.index,"aria-selected":o.index===n,disabled:o.locked===!0,title:o.locked===!0?y(g.bundling.streamLocked,a):void 0,onClick:()=>r(o.index),style:{opacity:o.locked===!0?.55:1},children:[(i==null?void 0:i[o.index])===!0&&u.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((d=t==null?void 0:t[o.index])==null?void 0:d.trim())||y(g.bundling.streamTab,a).replace("{n}",String(o.index))]},o.index)})})}const Mv=[1,2,3,4,5];function Bv(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function NC(e,n){const t=wr(e.id),a=wr(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function jC(e){var a;const n=new Map;for(const r of e){if(((a=wr(r.id))==null?void 0:a.kind)!=="year")continue;const i=Ch(r.id),o=n.get(i);o!==void 0?o.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(NC)});return t}function OC(e,n=Bc){const t=Mv.map(()=>{});for(const a of jC(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Bv(e[r]);if(i===void 0)continue;let o=1;return Mv.map(d=>{if(d>=2){const m=Bv(e[`${a.base}.${String(d)}`]);m!==void 0&&(o*=1+m)}return i*o})}return t}const Uv={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Ei=300,Ur=150,lt={left:42,right:12,top:10,bottom:36},Hv=[1,2,3,4,5];function B2(e){const n=e>0?e:1;return[0,.25,.5,.75,1].map(t=>t*n)}const AC=e=>`${Math.round(e*100)}%`;function U2(e,n,t){return e.map((a,r)=>a===void 0?null:`${n(r).toFixed(1)},${t(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function DC({kind:e,lines:n,lang:t,yTitle:a,yTick:r}){const i=n.filter(E=>E.points.some(O=>O!==void 0)),o=Math.max(...i.flatMap(E=>E.points.filter(O=>O!==void 0)),0),d=o>0?o:1,m=r??(E=>String(Math.round(E))),v=Ei-lt.left-lt.right,b=Ur-lt.top-lt.bottom,T=lt.top+b,S=E=>lt.left+E*v/(Hv.length-1),w=E=>T-E/d*b;return u.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":y(g.bundling.chartAria,t),children:i.length===0?u.jsx("p",{className:"hint","data-chart-empty":!0,children:y(g.bundling.chartEmpty,t)}):u.jsxs(u.Fragment,{children:[u.jsxs("svg",{viewBox:`0 0 ${Ei} ${Ur}`,width:Ei,height:Ur,role:"img",children:[B2(o).map((E,O)=>u.jsxs("g",{children:[u.jsx("line",{x1:lt.left,x2:Ei-lt.right,y1:w(E),y2:w(E),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:lt.left-6,y:w(E)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:m(E)})]},O)),u.jsx("line",{x1:lt.left,x2:Ei-lt.right,y1:T,y2:T,stroke:"#d1d5db",strokeWidth:1}),i.map(E=>u.jsx("polyline",{"data-chart-line":E.elementKey,...e==="grossMargin"?{"data-gm-line":E.elementKey}:{},fill:"none",stroke:Uv[E.elementKey]??"#64748b",strokeWidth:2,points:U2(E.points,S,w)},E.elementKey)),Hv.map((E,O)=>u.jsx("text",{x:S(O),y:Ur-lt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${E}`},E)),u.jsx("text",{x:Ei/2,y:Ur-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(g.pricing.axisYear,t)}),a!==void 0&&u.jsx("text",{transform:`rotate(-90 ${lt.left-32} ${Ur/2})`,x:lt.left-32,y:Ur/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),u.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(E=>u.jsxs("li",{"data-legend-item":E.elementKey,children:[u.jsx("span",{className:"chart-swatch","data-gm-swatch":E.elementKey,...E.elementKey.startsWith("stream-")?{}:{style:{background:Uv[E.elementKey]??"#64748b"}},"aria-hidden":"true"}),E.label]},E.elementKey))})]})})}const RC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],MC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],BC=["resellerDiscount","onlineCommission","storeCommission"],UC=["contractTerm"],HC=["price","margin","channel","model"],LC={price:g.pricing.groupPrice,margin:g.pricing.groupMargin,channel:g.pricing.groupChannel,model:g.pricing.groupModel};function kC({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:o,onSelectStream:d,sessionDrivers:m,unfilledStreams:v}){var vt,Wn,yt;const b=i.bundling,T=t??{},S=q.useMemo(()=>{const pe=[];for(let ve=1;ve<=_a;ve+=1){const Oe=ve;pe.push({index:Oe,complete:Fz(Oe,b,T),locked:Oe>b.streamCount})}return pe},[b,T]),w=Math.min(o,b.streamCount),E=q.useMemo(()=>{const pe={};for(let ve=1;ve<=_a;ve+=1){const Oe=n[`product.stream.${String(ve)}.name`];typeof Oe=="string"&&Oe.trim().length>0&&(pe[ve]=Oe)}return pe},[n]),O=Cl(b,w),H=Ws(b,w),[N,_]=q.useState(0),A=Math.min(N,Math.max(0,O.length-1)),D=H[A]??"mainProduct",[V,W]=q.useState("price"),ee=q.useMemo(()=>new Map(m.map(pe=>[pe.id,pe])),[m]),ae=`product.stream.${String(w)}.element.${D}.`,me=`product.stream.${String(w)}.`,ce=pe=>{var ve;return((ve=pe.name)==null?void 0:ve.trim())||y(g.bundling.elements[pe.category],e)},Ve=pe=>{const ve=n[`product.stream.${String(pe)}.name`];return typeof ve=="string"&&ve.trim().length>0?ve.trim():y(g.bundling.streamTab,e).replace("{n}",String(pe))},Me=pe=>{const ve=H.indexOf(pe),Oe=ve>=0?O[ve]:void 0;return Oe!==void 0?ce(Oe):y(g.bundling.elements[pe],e)},dn=pe=>{if(pe===`${me}renewalRate`)return Ve(w);const ve=".element.",Oe=pe.indexOf(ve);if(Oe<0)return;const ne=pe.slice(Oe+ve.length),Ae=ne.slice(0,ne.indexOf("."));if(Ae!=="")return`${Ve(w)}-${Me(Ae)}`},Le=pe=>dc(pe.map(ve=>ee.get(`${ae}${ve}`)).filter(ve=>ve!==void 0),m),fn=Le(RC),te=Le(MC),ye=Le(BC),X=H[0]??"mainProduct",de=`product.stream.${String(w)}.element.${X}.`,$=dc([`${de}${UC[0]}`,`${me}${O2[0]}`].map(pe=>ee.get(pe)).filter(pe=>pe!==void 0),m),re=(pe,ve)=>{if(r(pe,ve),pe===`${de}contractTerm`)for(const Oe of H)Oe!==X&&r(`product.stream.${String(w)}.element.${Oe}.contractTerm`,ve)},xe=((Wn=(vt=b.pricingWhy)==null?void 0:vt[String(w)])==null?void 0:Wn[D])??{},Ke=(pe,ve)=>{const Oe=String(w),ne=b.pricingWhy??{},Ae=ne[Oe]??{};i.update({...b,pricingWhy:{...ne,[Oe]:{...Ae,[D]:{...Ae[D],[pe]:ve}}}})},nn=(pe,ve)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:y(ve,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":`${String(w)}.${D}`,value:xe[pe]??"",onChange:Oe=>Ke(pe,Oe.currentTarget.value)})]}),Ze=((yt=b.pricingWhyRs)==null?void 0:yt[String(w)])??{},le=(pe,ve)=>{const Oe=String(w),ne=b.pricingWhyRs??{};i.update({...b,pricingWhyRs:{...ne,[Oe]:{...ne[Oe],[pe]:ve}}})},hn=(pe,ve)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:y(ve,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":String(w),value:Ze[pe]??"",onChange:Oe=>le(pe,Oe.currentTarget.value)})]}),Fn={values:n,filled:T,lang:e,violations:a,labelFor:dn};return u.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:y(g.pricing.levelStreams,e)}),u.jsx(_C,{streams:S,active:w,names:E,lang:e,onSelect:d,unfilled:v}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:y(g.pricing.levelComponents,e)}),u.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":y(g.pricing.componentTablistAria,e),children:O.map((pe,ve)=>u.jsxs("button",{type:"button",role:"tab","data-component-tab":String(ve),"data-component-tab-category":pe.category,"aria-selected":ve===A,disabled:V==="model",title:V==="model"?y(g.pricing.sharedNote,e):void 0,onClick:()=>_(ve),children:[u.jsx("span",{className:"cat-dot","data-cat-dot":pe.category,"aria-hidden":"true"}),ce(pe)]},`${pe.category}-${String(ve)}`))}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:y(g.pricing.levelPricing,e)}),u.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":y(g.pricing.groupTablistAria,e),children:HC.map(pe=>u.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":pe,"aria-selected":pe===V,onClick:()=>W(pe),children:y(LC[pe],e)},pe))}),u.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":D,"data-pricing-group":V,role:"tabpanel",children:[V==="price"&&u.jsxs(u.Fragment,{children:[u.jsx(Kr,{rows:fn,onChange:r,...Fn}),hn("priceWhy",g.pricing.whyPrice),hn("changeStrategy",g.pricing.whyChange)]}),V==="margin"&&u.jsxs(u.Fragment,{children:[u.jsx(Kr,{rows:te,onChange:r,...Fn}),nn("marginWhy",g.pricing.whyMargin)]}),V==="channel"&&u.jsxs(u.Fragment,{children:[u.jsx(Kr,{rows:ye,onChange:r,...Fn}),nn("channelWhy",g.pricing.whyChannel)]}),V==="model"&&u.jsxs(u.Fragment,{children:[u.jsx(Kr,{rows:$,onChange:re,...Fn}),u.jsx("p",{"data-shared-note":!0,className:"hint",children:y(g.pricing.sharedNote,e)}),nn("modelWhy",g.pricing.whyModel)]})]})]})}const _u=[1,2,3,4,5];function YC(e,n,t){const a=Ws(n,t);return _u.map(r=>{const i=[];for(const o of a){const d=e[`product.stream.${String(t)}.element.${o}.grossMargin.${String(r)}`];typeof d=="number"&&Number.isFinite(d)&&i.push(d)}return i.length>0?i.reduce((o,d)=>o+d,0)/i.length:void 0})}const zi=340,Hr=190,st={left:44,right:12,top:12,bottom:40},qC=e=>Math.round(e).toLocaleString("en-US");function PC({series:e,lang:n}){const t=Math.max(..._u.flatMap((v,b)=>e.map(T=>T.points[b]??0)),0),a=t>0?t:1,r=zi-st.left-st.right,i=Hr-st.top-st.bottom,o=st.top+i,d=v=>st.left+v*r/(_u.length-1),m=v=>o-v/a*i;return u.jsxs("svg",{viewBox:`0 0 ${zi} ${Hr}`,width:zi,height:Hr,"data-price-lines-chart":!0,role:"img","aria-label":y(g.pricing.priceChartTitle,n),children:[B2(t).map((v,b)=>u.jsxs("g",{children:[u.jsx("line",{x1:st.left,x2:zi-st.right,y1:m(v),y2:m(v),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:st.left-6,y:m(v)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:qC(v)})]},b)),u.jsx("line",{x1:st.left,x2:zi-st.right,y1:o,y2:o,stroke:"#d1d5db",strokeWidth:1}),e.filter(v=>v.points.some(b=>b!==void 0)).map(v=>u.jsx("polyline",{"data-price-line":v.key,fill:"none",points:U2(v.points,d,m)},v.key)),_u.map((v,b)=>u.jsx("text",{x:d(b),y:Hr-st.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${v}`},v)),u.jsx("text",{x:zi/2,y:Hr-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:y(g.pricing.axisYear,n)}),u.jsx("text",{transform:`rotate(-90 ${st.left-34} ${Hr/2})`,x:st.left-34,y:Hr/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:y(g.pricing.axisPrice,n)})]})}function KC({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const o=t??{},d=Math.min(i,a.streamCount),m=O=>{const H=n[`product.stream.${String(O)}.name`];return typeof H=="string"&&H.trim().length>0?H.trim():y(g.bundling.streamTab,e).replace("{n}",String(O))},v=Cl(a,d),b=Ws(a,d),T=O=>{var H;return((H=O.name)==null?void 0:H.trim())||y(g.bundling.elements[O.category],e)},S=b.map(O=>({key:O,points:OC(o,r.filter(H=>H.id.startsWith(`product.stream.${String(d)}.element.${O}.`)))})),w=S.some(O=>O.points.some(H=>H!==void 0)),E=[];for(let O=1;O<=a.streamCount;O+=1){const H=O;E.push({elementKey:`stream-${String(H)}`,label:m(H),points:YC(o,a,H)})}return u.jsxs("div",{className:"pricing-charts",children:[u.jsxs("section",{"data-price-chart-card":!0,children:[u.jsxs("h4",{children:[u.jsx("span",{"data-price-chart-stream":!0,children:m(d)})," ·"," ",y(g.pricing.priceChartTitle,e)]}),u.jsx(PC,{series:S,lang:e}),!w&&u.jsx("p",{className:"hint","data-chart-empty":!0,children:y(g.bundling.chartEmpty,e)}),u.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:v.map((O,H)=>u.jsxs("li",{"data-price-legend-item":String(H),"data-price-legend-category":O.category,children:[u.jsx("span",{className:"chart-swatch","data-legend-swatch":b[H],"aria-hidden":"true"}),T(O)]},`${O.category}-${String(H)}`))})]}),u.jsxs("section",{"data-gm-average-card":!0,children:[u.jsx("h4",{children:y(g.pricing.gmChartTitle,e)}),u.jsx(DC,{kind:"grossMargin",lines:E,lang:e,yTitle:y(g.pricing.axisGrossMargin,e),yTick:AC})]})]})}function $C(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of Ws(e,t))for(const r of Pz)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of O2)n.push(`product.stream.${String(t)}.${a}`)}return n}function VC(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function GC({topicId:e,lang:n}){const[t,a]=q.useState(null);q.useEffect(()=>{let i=!1;const o=[];return(async()=>{const d=await vl(wu(e));let m=hz[e][n];if(d!==void 0)try{const S=JSON.parse(d),w=n==="zh"?S.zh:S.en;typeof w=="string"&&w.length>0&&(m=w)}catch{}const v={guide:m},b=await at(xu(e));if((b==null?void 0:b.blob)!==void 0){const S=VC(b.blob);S!==""&&o.push(S),v.doc={href:S}}else if((b==null?void 0:b.url)!==void 0)b.url!==""&&(v.doc={href:b.url});else{const S=zh[e];S!==void 0&&(v.doc={href:S})}const T=await at(Su(e));if(T!==void 0&&(v.video=T),!i)a(v);else for(const S of o)URL.revokeObjectURL(S)})(),()=>{i=!0}},[e,n]);const r=j2[e];return u.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[u.jsx("h3",{children:y(r,n)}),u.jsxs("div",{"data-topic-guide":!0,children:[u.jsx("p",{className:"tutorial-label",children:y(g.tutorial.guideHeading,n)}),u.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&u.jsxs("div",{"data-topic-doc-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:y(g.tutorial.docHeading,n)}),u.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:y(g.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&u.jsxs("div",{"data-topic-video-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:y(g.tutorial.videoHeading,n)}),u.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>Uc(t.video),children:y(g.tutorial.playVideo,n)})]})]})}const IC=[1,2,3],QC={1:g.sessions.s1,2:g.sessions.s2,3:g.sessions.s3};function ZC({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return u.jsxs("nav",{className:"session-nav","aria-label":y(g.a11y.mainNav,n),children:[u.jsx("ol",{className:"session-list",children:IC.map(i=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[y(QC[i],n),t.has(i)&&u.jsxs("span",{className:"session-flag",children:[" · ",y(g.nav.blocked,n)]})]})},i))}),u.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?y(g.nav.blocked,n):""})]})}const Lv=new Map;function XC(e){const n=Lv.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Lv.set(e.test,t),t}function FC(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let o;try{o=XC(i)(n,t)}catch(d){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${d instanceof Error?d.message:String(d)}`,en:`Validation rule ${i.id} could not run: ${d instanceof Error?d.message:String(d)}`}});continue}o===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function WC(e,n,t){const a=[];for(const r of e)a.push(...FC(r,n[r],n,t.get(r)));return a}function JC(e){return e.some(n=>n.level==="error")}const kv={1:"product",2:"gtm",3:"operation"},e5={zh:"回選單",en:"Back to menu"};function Wo(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function sf(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function n5({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:o="zh",onLangChange:d=()=>{},onLogout:m,planInfo:v,companyName:b,userName:T,onSave:S,onSaveAs:w}){const[E,O]=q.useState(t),[H,N]=q.useState(n),[_,A]=q.useState(!1),[D,V]=q.useState(()=>{const J=zu(t).length;return J===0?0:Math.min(Math.max(a,0),J-1)}),W=nC(e),ee=D2(e),[ae,me]=q.useState(1),ce=Math.min(ae,ee.bundling.streamCount),Ve=q.useMemo(()=>{var J;return((J=L0(Hc,{progress:H,values:W.values}).sections.find(Pe=>Pe.section.id===kv[E]))==null?void 0:J.rows)??[]},[H,W.values,E]),Me=q.useMemo(()=>({...uE(),...W.values}),[W.values]),dn=q.useMemo(()=>zu(E),[E]),Le=q.useMemo(()=>mv(E),[E]),{rowsFor:fn,memberIds:te,advanced:ye}=q.useMemo(()=>{const J=new Map;for(const mn of Le)J.set(mn.id,mn);const Pe=new Set,Hn=new Map;for(const mn of dn){const De=[];for(const Je of mn.drivers){const gt=J.get(Je);gt!==void 0&&(De.some(ya=>ya.id===Je)||De.push(gt))}const Gn=jv[mn.id];if(Gn!==void 0)for(const Je of Le)Je.id.startsWith(Gn)&&!De.some(gt=>gt.id===Je.id)&&De.push(Je);const xn=dc(De,Le);Hn.set(mn.id,xn);for(const Je of xn){const gt=Je.kind==="series"?Je.series.drivers:[Je.driver];for(const ya of gt)Pe.add(ya.id)}}return{rowsFor:Hn,memberIds:[...Pe],advanced:xC(E,Le,new Set([...Pe,...Le.filter(mn=>Vz(mn.id)).map(mn=>mn.id)]))}},[dn,Le,E]),X=q.useMemo(()=>$C(ee.bundling),[ee.bundling]),de=q.useMemo(()=>{const J=W.values,Pe=xn=>{const Je=J[xn];return Je===void 0||Je===""},Hn=new Set,mn=mv(1),De=new Map(mn.map(xn=>[xn.id,xn]));for(const xn of zu(1)){const Je=new Set(xn.drivers),gt=new Set(xn.drivers),ya=xn.drivers.map(bt=>De.get(bt)).filter(bt=>bt!==void 0);for(const bt of dc(ya,mn)){const K=bt.kind==="series"?bt.series.drivers:[bt.driver];for(const he of K)Je.has(he.id)||gt.add(he.id)}for(const bt of gt)Hn.add(bt)}for(const xn of X)Hn.add(xn);const Gn={};for(const xn of Hn){const Je=/^product\.stream\.([123])\./.exec(xn);Je!==null&&Pe(xn)&&(Gn[Number(Je[1])]=!0)}return Gn},[W.values,X]),$=q.useMemo(()=>{const J=new Map;for(const Pe of Le)J.set(Pe.id,Pe.sanityRules);return J},[Le]),re=q.useMemo(()=>WC([...new Set([...te,...ye.map(J=>J.id),...X])],Me,$),[te,ye,X,Me,$]),xe=q.useMemo(()=>JC(re)?new Set([E]):new Set,[re,E]),Ke=q.useMemo(()=>({values:Me}),[Me]),nn=k0(Ke),Ze=q.useRef(E);q.useEffect(()=>{Ze.current!==E&&(Ze.current=E,V(0))},[E]);const le=dn[D],hn=(le!==void 0?fn.get(le.id):void 0)??[],Fn=(()=>{const J=le!==void 0?H[le.id]??"todo":"todo";return J in of?J:"todo"})(),{dirty:vt,save:Wn}=W;q.useEffect(()=>{vt&&Wn().catch(()=>{})},[vt,Wn]);const yt=W.flushPending;q.useEffect(()=>()=>{yt()},[yt]);const pe=q.useCallback(J=>{(async()=>{try{await W.save()}catch{}J()})()},[W]),ve=q.useCallback(J=>{N(Pe=>{const Hn={...Pe,...J};return H0(e,{tutorialProgress:Hn}),Hn})},[e]),Oe=q.useCallback((J,Pe)=>ve({[J]:Pe}),[ve]),ne=q.useMemo(()=>({lessonsFor(J){const Pe=new Set;for(const Hn of J)for(const mn of lz(Hn))Pe.add(mn);return zl.filter(Hn=>Pe.has(Hn.id))},progress:H,onMark:Oe}),[H,Oe]),Ae=q.useCallback(J=>{A(!1),O(J),ve({[wE]:String(J)})},[ve]),rn=le!==void 0&&(le.id===aa||le.id===Ea||le.id in jv),Un=rn&&le!==void 0?mz[le.id]??[]:[];return u.jsxs("div",{className:rn?"shell shell--full":"shell",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("span",{className:"shell-brand",children:y(g.brand,o)}),u.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:y(g.home.designedBy,o)}),u.jsx(Fs,{companyName:b,userName:T})]}),u.jsx("span",{className:"header-spacer"}),r!==void 0&&u.jsx(oi,{onClick:r,children:y(e5,o)}),v!==void 0&&u.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:u.jsx(qz,{lang:o,name:v.name,version:v.version,compact:!0,completion:{preparedByName:v.preparedByName,preparedByTitle:v.preparedByTitle},onSave:S!==void 0?J=>pe(()=>S(J)):void 0,onSaveAs:w!==void 0?J=>pe(()=>w(J)):void 0,saveError:W.error??ee.error??null,lastSavedAt:W.lastSavedAt,filledCount:Object.keys(W.values).length})}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[y(g.language,o),u.jsxs("select",{id:"wizard-lang",value:o,onChange:J=>d(J.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-wizard-logout":!0,onClick:m,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:y(g.home.logout,o)})]}),v!==void 0&&u.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[v.name,v.version!==void 0?` · v${v.version}`:""]}),u.jsx(ZC,{current:E,lang:o,blocked:xe,onGo:Ae}),Ve.length>0&&u.jsx(kz,{sectionId:kv[E],rows:Ve,current:{session:E,unitIndex:D},lang:o,onJump:i??(()=>{})}),u.jsxs("main",{className:"shell-main wizard-main",children:[_?u.jsx(r5,{lang:o,projection:nn,onRestart:()=>Ae(1)}):rn?u.jsxs("div",{className:(le==null?void 0:le.id)===aa?"rs-layout rs-layout--tree":(le==null?void 0:le.id)===Ea?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[u.jsxs("div",{className:"wizard-form",children:[le!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":le.id,children:[u.jsx("h2",{children:y(le.title,o)}),le.id===aa||le.id===Ea?u.jsx(t5,{unitId:le.id,lang:o}):u.jsxs("p",{className:"hint",children:[le.runtimeMinutes," ",y(g.unit.runtime,o)," ·"," ",y(of[Fn],o)]})]}),u.jsxs(cc,{className:"wizard-card",children:[(le==null?void 0:le.id)===Ea?u.jsx(kC,{planId:e,lang:o,values:Me,filled:W.values,violations:re,onChange:(J,Pe)=>W.setValue(J,Pe),bundlingState:ee,activeStream:ce,onSelectStream:me,sessionDrivers:Le,unfilledStreams:de}):(le==null?void 0:le.id)===aa?u.jsx(wC,{planId:e,lang:o,values:Me,onChange:(J,Pe)=>W.setValue(J,Pe),bundlingState:ee,unfilledStreams:de}):u.jsx(Kr,{rows:hn,values:Me,filled:W.values,lang:o,violations:re,teaching:ne,onChange:(J,Pe)=>W.setValue(J,Pe)}),hn.length===0&&(le==null?void 0:le.id)!==aa&&(le==null?void 0:le.id)!==Ea&&u.jsx("p",{className:"hint",children:y(g.form.noUnitDrivers,o)})]}),u.jsx(Dv,{drivers:ye,values:Me,lang:o,violations:re,onChange:(J,Pe)=>W.setValue(J,Pe)})]}),(le==null?void 0:le.id)===aa&&u.jsx(CC,{bundling:ee.bundling,values:Me,lang:o}),(le==null?void 0:le.id)===Ea&&u.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[u.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:y(g.pricing.chartsHeading,o)}),u.jsx(KC,{lang:o,values:Me,filled:W.values,bundling:ee.bundling,sessionDrivers:Le,activeStream:ce})]}),u.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((le==null?void 0:le.id)===aa||(le==null?void 0:le.id)===Ea)&&u.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:y(g.tree.tutorialHeading,o)}),Un.map(J=>u.jsx(GC,{topicId:J,lang:o},J)),(le==null?void 0:le.id)!==aa&&(le==null?void 0:le.id)!==Ea&&u.jsx(Hs,{lang:o,projection:nn})]})]}):u.jsxs("div",{className:"wizard-form",children:[le!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":le.id,children:[u.jsx("h2",{children:y(le.title,o)}),u.jsxs("p",{className:"hint",children:[le.runtimeMinutes," ",y(g.unit.runtime,o)," ·"," ",y(of[Fn],o)]})]}),u.jsxs(cc,{className:"wizard-card",children:[u.jsx(Kr,{rows:hn,values:Me,filled:W.values,lang:o,violations:re,teaching:ne,onChange:(J,Pe)=>W.setValue(J,Pe)}),hn.length===0&&(le==null?void 0:le.id)!==aa&&(le==null?void 0:le.id)!==Ea&&u.jsx("p",{className:"hint",children:y(g.form.noUnitDrivers,o)})]}),u.jsx(Dv,{drivers:ye,values:Me,lang:o,violations:re,onChange:(J,Pe)=>W.setValue(J,Pe)})]}),u.jsx("aside",{className:"wizard-summary","aria-label":y(g.a11y.summaryRegion,o),children:!rn&&u.jsx(Hs,{lang:o,projection:nn})})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:y(g.localFirst,o)})})]})}const of={todo:g.unit.todo,read:g.unit.read,done:g.unit.done};function t5({unitId:e,lang:n}){const[t,a]=q.useState(void 0);return q.useEffect(()=>{let r=!1;return(async()=>{const i=await at(ns(e));r||a(o=>(o==null?void 0:o.url)===(i==null?void 0:i.url)&&(o==null?void 0:o.blob)===(i==null?void 0:i.blob)?o:i)})(),()=>{r=!0}}),u.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:t===void 0,onClick:()=>{t!==void 0&&Uc(t)},style:{fontSize:12,padding:"2px 10px"},children:y(g.unit.lessonVideo,n)})}function Hs({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return u.jsxs(cc,{className:"summary-card",children:[u.jsx("h2",{children:y(g.summary.title,e)}),r!==null&&u.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[y(g.summary.error,e),": ",r]}),r===null&&t===null&&a&&u.jsx("p",{role:"status","aria-live":"polite",children:y(g.summary.computing,e)}),r===null&&t===null&&!a&&u.jsx("p",{role:"status","aria-live":"polite",children:y(g.summary.waiting,e)}),t!==null&&u.jsx(a5,{lang:e,result:t})]})}function a5({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:y(g.summary.revenue,e),value:Wo(n.annual.revenue[0]??0,e)},{label:y(g.summary.grossProfit,e),value:Wo(n.annual.grossProfit[0]??0,e)},{label:y(g.summary.ebitda,e),value:Wo(n.annual.ebitda[0]??0,e)},{label:y(g.summary.cashTrough,e),value:Wo(t,e)},{label:y(g.summary.runway,e),value:a>0?y(g.summary.months,e).replace("{n}",String(a)):y(g.summary.never,e)}];return u.jsx("dl",{className:"summary-rows",children:r.map(i=>u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:i.label}),u.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function r5({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return u.jsxs(cc,{labelledBy:a,className:"wizard-card finish-card",children:[u.jsx("h2",{id:a,children:y(g.finish.title,e)}),u.jsx("p",{children:y(g.finish.lede,e)}),r!==null&&u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:y(g.summary.year,e)}),u.jsx("th",{scope:"col",children:y(g.summary.revenue,e)}),u.jsx("th",{scope:"col",children:y(g.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:y(g.summary.ebitda,e)})]})}),u.jsx("tbody",{children:r.annual.revenue.map((i,o)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(g.summary.yearN,e).replace("{n}",String(o+1))}),u.jsx("td",{className:"tabular",children:sf(r.annual.revenue[o]??0,e)}),u.jsx("td",{className:"tabular",children:sf(r.annual.grossProfit[o]??0,e)}),u.jsx("td",{className:"tabular",children:sf(r.annual.ebitda[o]??0,e)})]},o))})]})}),u.jsx("h3",{children:y(g.finish.nextSteps,e)}),u.jsxs("ul",{children:[u.jsx("li",{children:y(g.finish.step1,e)}),u.jsx("li",{children:y(g.finish.step2,e)}),u.jsx("li",{children:y(g.finish.step3,e)})]}),u.jsx(oi,{disabled:!0,hint:y(g.finish.exportPlaceholder,e),children:y(g.finish.exportPlaceholder,e)}),u.jsx(oi,{onClick:t,children:y(g.finish.restart,e)})]})}function Oi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function $r(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function i5({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const o=k0({values:e}),d=o.result;return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:y(g.tools.simulation,n)}),u.jsx(Fs,{companyName:r,userName:i})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(oi,{onClick:t,children:y(g.home.backToMenu,n)}),a&&u.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:y(g.home.logout,n)})]}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:y(g.simulation.hint,n)}),u.jsx(Hs,{lang:n,projection:o}),o.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[y(g.summary.error,n),": ",o.error]}),u.jsx("h2",{style:{marginTop:20},children:y(g.simulation.tableHeading,n)}),d!==null&&u.jsx(H2,{lang:n,result:d}),d===null&&u.jsx("p",{role:"status","aria-live":"polite",children:o.loading?y(g.summary.computing,n):y(g.summary.waiting,n)}),u.jsx("h2",{style:{marginTop:20},children:y(g.simulation.curves,n)}),d!==null&&u.jsx(L2,{lang:n,result:d})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:y(g.home.footer,n)})})]})}function H2({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return u.jsxs("div",{className:"wide-scroll",children:[u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:y(g.summary.year,e)}),u.jsx("th",{scope:"col",children:y(g.summary.revenue,e)}),u.jsx("th",{scope:"col",children:y(g.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:y(g.summary.ebitda,e)}),u.jsx("th",{scope:"col",children:y(g.simulation.cumCash,e)})]})}),u.jsx("tbody",{children:n.annual.revenue.map((a,r)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(g.summary.yearN,e).replace("{n}",String(r+1))}),u.jsx("td",{className:"tabular",children:$r(n.annual.revenue[r]??0,e)}),u.jsx("td",{className:"tabular",children:$r(n.annual.grossProfit[r]??0,e)}),u.jsx("td",{className:"tabular",children:$r(n.annual.ebitda[r]??0,e)}),u.jsx("td",{className:"tabular",children:$r(t(r),e)})]},r))})]}),u.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[y(g.summary.cashTrough,e),"：",Oi(Math.min(...n.annual.cumCashflow),e)]})]})}function L2({lang:e,result:n}){const t=[{label:y(g.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:y(g.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:y(g.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:y(g.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,o=t.flatMap(S=>S.points),d=Math.min(...o),v=Math.max(...o)-d||1,b=(S,w)=>i+S/Math.max(1,w-1)*(a-2*i),T=S=>r-i-(S-d)/v*(r-2*i);return u.jsxs("div",{"data-curve-chart":!0,children:[u.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(S=>u.jsx("polyline",{points:S.points.map((w,E)=>`${b(E,S.points.length)},${T(w)}`).join(" "),fill:"none",stroke:S.color,strokeWidth:2},S.label))}),u.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(S=>u.jsx("span",{style:{color:S.color},children:S.label},S.label))})]})}const Jo=["l1","l2","l3"];function l5({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:o}){const d=L0(Hc,{progress:e.tutorialProgress,values:e.values}),m=k0({values:e.values}),v=Bc.filter(E=>e.values[E.id]!==void 0),b=m.result,T=a===void 0,S=y(a===void 0?g.tools.reporting:g.reports[a],n),w=u.jsx("p",{role:"status","aria-live":"polite",children:m.loading?y(g.summary.computing,n):y(g.summary.waiting,n)});return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:S}),u.jsx(Fs,{companyName:i,userName:o})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(oi,{onClick:t,children:y(g.home.backToMenu,n)}),r&&u.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:y(g.home.logout,n)})]}),T&&u.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[u.jsx("h2",{children:y(g.reporting.infoHeading,n)}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reporting.planName,n)}),u.jsx("dd",{children:e.name!==""?e.name:y(g.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reporting.company,n)}),u.jsx("dd",{children:e.company?e.company:y(g.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reporting.preparedBy,n)}),u.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:y(g.reporting.notFilled,n)})]}),e.version!==void 0&&u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.version.label,n)}),u.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[u.jsx(Hs,{lang:n,projection:m}),m.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[y(g.summary.error,n),": ",m.error]})]}),(T||a==="kpi")&&u.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[u.jsx("h2",{children:y(g.reporting.progressHeading,n)}),u.jsxs("p",{children:[y(g.home.totalProgress,n)," ",u.jsxs("strong",{children:[d.overallDone," / ",d.overallTotal]}),"（",d.overallPct,"%）"]})]}),T&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[u.jsx("h2",{children:y(g.reporting.figuresHeading,n)}),u.jsx(Hs,{lang:n,projection:m}),m.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[y(g.summary.error,n),": ",m.error]})]}),a==="projection"&&u.jsxs(u.Fragment,{children:[u.jsx("h2",{style:{marginTop:20},children:y(g.simulation.tableHeading,n)}),b!==null?u.jsx(H2,{lang:n,result:b}):w,u.jsx("h2",{style:{marginTop:20},children:y(g.simulation.curves,n)}),b!==null&&u.jsx(L2,{lang:n,result:b})]}),a==="investment"&&u.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:b===null?w:u.jsxs(u.Fragment,{children:[u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reportMetrics.irr,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.irr===null?"—":`${(b.metrics.irr*100).toFixed(1)}%`})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reportMetrics.payback,n)}),u.jsx("dd",{className:"tabular",children:y(g.summary.months,n).replace("{n}",$r(b.metrics.paybackMonths,n))})]})]}),u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),Jo.map(E=>u.jsx("th",{scope:"col",children:E.toUpperCase()},E))]})}),u.jsxs("tbody",{children:[u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(g.reportMetrics.npv,n)}),Jo.map(E=>u.jsx("td",{className:"tabular",children:Oi(b.metrics.npv[E],n)},E))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(g.reportMetrics.ev,n)}),Jo.map(E=>u.jsx("td",{className:"tabular",children:Oi(b.metrics.enterpriseValue[E],n)},E))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(g.reportMetrics.tvs,n)}),Jo.map(E=>u.jsx("td",{className:"tabular",children:`${(b.metrics.terminalValueShare[E]*100).toFixed(1)}%`},E))]})]})]})}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:y(g.reportMetrics.tiersHint,n)})]})}),a==="customers"&&u.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:b===null?w:u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),b.metrics.cac.map((E,O)=>u.jsx("th",{scope:"col",children:y(g.summary.yearN,n).replace("{n}",String(O+1))},O))]})}),u.jsx("tbody",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(g.reportMetrics.cac,n)}),b.metrics.cac.map((E,O)=>u.jsx("td",{className:"tabular",children:Number.isNaN(E)?"—":Oi(E,n)},O))]})})]})}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reportMetrics.ltv,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.ltv===null?"—":Oi(b.metrics.ltv,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reportMetrics.ltvToCac,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.ltvToCac===null?"—":b.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&u.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:b===null?w:u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.summary.runway,n)}),u.jsx("dd",{className:"tabular",children:b.metrics.runwayMonths>0?y(g.summary.months,n).replace("{n}",$r(b.metrics.runwayMonths,n)):y(g.summary.never,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:y(g.reportMetrics.peakFunding,n)}),u.jsx("dd",{className:"tabular",children:Oi(b.metrics.peakFunding,n)})]})]})}),T&&u.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[u.jsx("h2",{children:y(g.reporting.driversHeading,n)}),v.length===0?u.jsx("p",{children:y(g.reporting.noDrivers,n)}):u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:y(g.form.driverLabel,n)}),u.jsx("th",{scope:"col",children:y(g.summary.year,n)})]})}),u.jsx("tbody",{children:v.map(E=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:y(E.label,n)}),u.jsx("td",{className:"tabular",children:s5(e.values[E.id],n)})]},E.id))})]})})]})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:y(g.home.footer,n)})})]})}function s5(e,n){return typeof e=="number"?$r(e,n):String(e)}function o5(){const[e,n]=q.useState(null),[t,a]=q.useState(null),[r,i]=q.useState(null),[o,d]=q.useState(null),[m,v]=q.useState(void 0),b=()=>{(async()=>{const $=await at(bu);($==null?void 0:$.blob)!==void 0&&typeof URL.createObjectURL=="function"?v(URL.createObjectURL($.blob)):v(void 0)})()},[T,S]=q.useState(void 0),[w,E]=q.useState([]),[O,H]=q.useState(!1),[N,_]=q.useState(()=>vE()),A=$=>{_($),Sv($),r!==null&&fE(r,$)},D=C2,V=$=>(async()=>{try{i($),H(!1);const re=await as($),xe=(re==null?void 0:re.role)==="admin";d(xe?"admin":"user"),S(re==null?void 0:re.company),(re==null?void 0:re.lang)!==void 0&&re.lang!==N&&(_(re.lang),Sv(re.lang)),await oE();const nn=(await ra()).filter(Ze=>Ze.savedAt!==void 0&&(!Ze.owner||Ze.owner===$))[0]??await nf(y(g.brand,(re==null?void 0:re.lang)??N),$,(re==null?void 0:re.company)!==void 0?re.company:void 0);n(nn),E(await ra()),dn(),b(),me(xe?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(D,JSON.stringify({username:$}))}catch(re){a(re instanceof Error?re.message:String(re))}})(),W=q.useRef(!1);q.useEffect(()=>{W.current||(W.current=!0,(async()=>{const $=localStorage.getItem(D);if($===null)return;let re="";try{re=JSON.parse($).username??""}catch{localStorage.removeItem(D);return}if(re===""){localStorage.removeItem(D);return}if(await as(re)===void 0){localStorage.removeItem(D);return}await V(re)})())},[]);const ee=()=>{localStorage.removeItem(D),i(null),d(null),me({kind:"menu"})},[ae,me]=q.useState({kind:"menu"}),[ce,Ve]=q.useState({intro:!1,modules:{},handouts:{}}),Me=async()=>{const $=await at(m2)!==void 0,re={};for(const Ke of Us)re[Ke.id]=await at(p2(Ke.id))!==void 0;const xe={};for(const Ke of Us)xe[Ke.id]=await at(bs(Ke.id))!==void 0;return{intro:$,modules:re,handouts:xe}},dn=()=>{Me().then(Ve)},[Le,fn]=q.useState(void 0),te=()=>{vl("disclaimer").then(fn)},ye=$=>{(async()=>{const re=await at($);re!==void 0&&Uc(re)})()},X=$=>{(async()=>{const re=await at(bs($));if((re==null?void 0:re.blob)!==void 0&&typeof URL.createObjectURL=="function"){const xe=URL.createObjectURL(re.blob),Ke=document.createElement("a");Ke.href=xe,Ke.download=`${$}.pdf`,document.body.appendChild(Ke),Ke.click(),Ke.remove(),URL.revokeObjectURL(xe)}})()},de=()=>{dn(),te(),b(),(async()=>{if(r!==null){const $=await as(r);S($==null?void 0:$.company)}})()};return q.useEffect(()=>{dn(),te(),b()},[]),ae.kind==="admin"?u.jsx(vz,{lang:N,onBack:()=>me({kind:"menu"}),onChanged:de,onLogout:ee,userName:r??"",companyName:T}):r===null?u.jsx(pE,{lang:N,logoUrl:m,onSignedIn:$=>{V($)}}):t!==null?u.jsxs("div",{className:"shell",children:[u.jsx("main",{className:"shell-main",children:u.jsx("p",{className:"msg-error",role:"alert",children:t})}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:g.localFirst.zh})})]}):e===null?u.jsx("div",{className:"shell",children:u.jsx("main",{className:"shell-main",children:u.jsx("p",{role:"status","aria-live":"polite",children:g.summary.computing.zh})})}):ae.kind==="wizard"?u.jsx(n5,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ae.target.session,initialUnit:ae.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:T,userName:r??"",onSave:$=>{(async()=>{const re=await H0(e.id,$!==void 0?{preparedByName:$.preparedByName,preparedByTitle:$.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});re!==void 0&&n(re),E(await ra())})()},onSaveAs:$=>{(async()=>{const re=await iE(e,$);E(await ra()),n(re)})()},onExit:()=>{(async()=>{await lc();const $=await Tu(e.id);$!==void 0&&n($),E(await ra()),me({kind:"menu"})})()},onJump:$=>{(async()=>{await lc();const re=await Tu(e.id);re!==void 0&&n(re),me({kind:"wizard",target:$})})()},lang:N,onLangChange:A,onLogout:ee},`${String(e.id)}:${String(ae.target.session)}:${String(ae.target.unitIndex)}`):ae.kind==="simulation"||ae.kind==="reporting"?ae.kind==="simulation"?u.jsx(i5,{values:e.values,lang:N,onBack:()=>me({kind:"menu"}),onLogout:ee,companyName:T,userName:r??""}):u.jsx(l5,{plan:e,lang:N,section:ae.section,onBack:()=>me({kind:"menu"}),onLogout:ee,companyName:T,userName:r??""}):u.jsx(dz,{progress:e.tutorialProgress,values:e.values,lang:N,onLangChange:A,companyName:T,userName:r??"",planOpened:O,isAdmin:o==="admin",logoUrl:m,onOpenItem:$=>me({kind:"wizard",target:$}),onOpenTool:$=>me({kind:$}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:w.filter($=>$.savedAt!==void 0&&(!$.owner||$.owner===r)).map($=>({id:$.id,name:$.name,version:$.version,updatedAt:$.updatedAt,versionFamilyId:$.versionFamilyId,versionNote:$.versionNote,preparedByName:$.preparedByName})),onLogout:ee,onSwitchPlan:$=>{(async()=>{const re=await Tu($);re!==void 0&&(n(re),H(!0))})()},onNewPlan:$=>{(async()=>{const re=r!==null?await as(r):void 0,xe=await nf($.name,r??void 0,re==null?void 0:re.company,{version:$.version.trim()!==""?$.version.trim():"0.0",versionNote:$.usage,preparedByName:$.completedBy,saved:!0});E(await ra()),n(xe),H(!0)})()},onDeletePlan:($,re)=>(async()=>{if(!await S2(r??"",re))return!1;const Ke=(e==null?void 0:e.id)===$;await lE($);const nn=await ra();if(E(nn),Ke){const le=nn.filter(hn=>hn.savedAt!==void 0&&(!hn.owner||hn.owner===r))[0]??await nf(y(g.brand,N),r??void 0,T!==void 0&&T!==""?T:void 0);n(le)}return!0})(),mediaHasVideo:ce,onPlayVideo:ye,mediaHasHandout:ce.handouts,onOpenHandout:X,onOpenAdmin:()=>me({kind:"admin"}),onOpenReport:$=>me({kind:"reporting",section:$}),disclaimer:Le})}typeof document<"u"&&k3(B3,document);const k2=document.getElementById("root");if(k2===null)throw new Error("main: #root is missing from index.html");M3.createRoot(k2).render(u.jsx(q.StrictMode,{children:u.jsx(o5,{})}));
