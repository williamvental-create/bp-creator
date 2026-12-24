var Vb=Object.defineProperty;var $b=(e,n,t)=>n in e?Vb(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var yi=(e,n,t)=>$b(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var pm=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function Gb(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Av={exports:{}},sc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ib=Symbol.for("react.transitional.element"),Qb=Symbol.for("react.fragment");function Rv(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:Ib,type:e,key:a,ref:n!==void 0?n:null,props:t}}sc.Fragment=Qb;sc.jsx=Rv;sc.jsxs=Rv;Av.exports=sc;var u=Av.exports,Mv={exports:{}},je={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sh=Symbol.for("react.transitional.element"),Zb=Symbol.for("react.portal"),Xb=Symbol.for("react.fragment"),Wb=Symbol.for("react.strict_mode"),Fb=Symbol.for("react.profiler"),Jb=Symbol.for("react.consumer"),ex=Symbol.for("react.context"),nx=Symbol.for("react.forward_ref"),tx=Symbol.for("react.suspense"),ax=Symbol.for("react.memo"),Bv=Symbol.for("react.lazy"),rx=Symbol.for("react.activity"),ix=Symbol.for("react.view_transition"),vm=Symbol.iterator;function lx(e){return e===null||typeof e!="object"?null:(e=vm&&e[vm]||e["@@iterator"],typeof e=="function"?e:null)}var Uv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Hv=Object.assign,Lv={};function hl(e,n,t){this.props=e,this.context=n,this.refs=Lv,this.updater=t||Uv}hl.prototype.isReactComponent={};hl.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};hl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function qv(){}qv.prototype=hl.prototype;function wh(e,n,t){this.props=e,this.context=n,this.refs=Lv,this.updater=t||Uv}var Th=wh.prototype=new qv;Th.constructor=wh;Hv(Th,hl.prototype);Th.isPureReactComponent=!0;var ym=Array.isArray;function ad(){}var un={H:null,A:null,T:null,S:null},Yv=Object.prototype.hasOwnProperty;function Eh(e,n,t){var a=t.ref;return{$$typeof:Sh,type:e,key:n,ref:a!==void 0?a:null,props:t}}function sx(e,n){return Eh(e.type,n,e.props)}function zh(e){return typeof e=="object"&&e!==null&&e.$$typeof===Sh}function ox(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var gm=/\/+/g;function pf(e,n){return typeof e=="object"&&e!==null&&e.key!=null?ox(""+e.key):n.toString(36)}function ux(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ad,ad):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Si(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Sh:case Zb:o=!0;break;case Bv:return o=e._init,Si(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+pf(e,0):a,ym(r)?(t="",o!=null&&(t=o.replace(gm,"$&/")+"/"),Si(r,n,t,"",function(y){return y})):r!=null&&(zh(r)&&(r=sx(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(gm,"$&/")+"/")+o)),n.push(r)),1;o=0;var f=a===""?".":a+":";if(ym(e))for(var m=0;m<e.length;m++)a=e[m],i=f+pf(a,m),o+=Si(a,n,t,i,r);else if(m=lx(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,i=f+pf(a,m++),o+=Si(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Si(ux(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function wo(e,n,t){if(e==null)return e;var a=[],r=0;return Si(e,a,"","",function(i){return n.call(t,i,r++)}),a}function cx(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var bm=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function kv(e){var n=un.T,t={};t.types=n!==null?n.types:null,un.T=t;try{var a=e(),r=un.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(ad,bm)}catch(i){bm(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),un.T=n}}function Pv(e){var n=un.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else kv(Pv.bind(null,e))}var fx={map:wo,forEach:function(e,n,t){wo(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return wo(e,function(){n++}),n},toArray:function(e){return wo(e,function(n){return n})||[]},only:function(e){if(!zh(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};je.Activity=rx;je.Children=fx;je.Component=hl;je.Fragment=Xb;je.Profiler=Fb;je.PureComponent=wh;je.StrictMode=Wb;je.Suspense=tx;je.ViewTransition=ix;je.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=un;je.__COMPILER_RUNTIME={__proto__:null,c:function(e){return un.H.useMemoCache(e)}};je.addTransitionType=Pv;je.cache=function(e){return function(){return e.apply(null,arguments)}};je.cacheSignal=function(){return null};je.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Hv({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!Yv.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var o=Array(i),f=0;f<i;f++)o[f]=arguments[f+2];a.children=o}return Eh(e.type,r,a)};je.createContext=function(e){return e={$$typeof:ex,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Jb,_context:e},e};je.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Yv.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var f=Array(o),m=0;m<o;m++)f[m]=arguments[m+2];r.children=f}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return Eh(e,i,r)};je.createRef=function(){return{current:null}};je.forwardRef=function(e){return{$$typeof:nx,render:e}};je.isValidElement=zh;je.lazy=function(e){return{$$typeof:Bv,_payload:{_status:-1,_result:e},_init:cx}};je.memo=function(e,n){return{$$typeof:ax,type:e,compare:n===void 0?null:n}};je.startTransition=kv;je.unstable_useCacheRefresh=function(){return un.H.useCacheRefresh()};je.use=function(e){return un.H.use(e)};je.useActionState=function(e,n,t){return un.H.useActionState(e,n,t)};je.useCallback=function(e,n){return un.H.useCallback(e,n)};je.useContext=function(e){return un.H.useContext(e)};je.useDebugValue=function(){};je.useDeferredValue=function(e,n){return un.H.useDeferredValue(e,n)};je.useEffect=function(e,n){return un.H.useEffect(e,n)};je.useEffectEvent=function(e){return un.H.useEffectEvent(e)};je.useId=function(){return un.H.useId()};je.useImperativeHandle=function(e,n,t){return un.H.useImperativeHandle(e,n,t)};je.useInsertionEffect=function(e,n){return un.H.useInsertionEffect(e,n)};je.useLayoutEffect=function(e,n){return un.H.useLayoutEffect(e,n)};je.useMemo=function(e,n){return un.H.useMemo(e,n)};je.useOptimistic=function(e,n){return un.H.useOptimistic(e,n)};je.useReducer=function(e,n,t){return un.H.useReducer(e,n,t)};je.useRef=function(e){return un.H.useRef(e)};je.useState=function(e){return un.H.useState(e)};je.useSyncExternalStore=function(e,n,t){return un.H.useSyncExternalStore(e,n,t)};je.useTransition=function(){return un.H.useTransition()};je.version="19.3.1";Mv.exports=je;var P=Mv.exports,Kv={exports:{}},oc={},Vv={exports:{}},$v={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(ae,X){var W=ae.length;ae.push(X);e:for(;0<W;){var pe=W-1>>>1,I=ae[pe];if(0<r(I,X))ae[pe]=X,ae[W]=I,W=pe;else break e}}function t(ae){return ae.length===0?null:ae[0]}function a(ae){if(ae.length===0)return null;var X=ae[0],W=ae.pop();if(W!==X){ae[0]=W;e:for(var pe=0,I=ae.length,re=I>>>1;pe<re;){var Pe=2*(pe+1)-1,Ye=ae[Pe],dn=Pe+1,Qe=ae[dn];if(0>r(Ye,W))dn<I&&0>r(Qe,Ye)?(ae[pe]=Qe,ae[dn]=W,pe=dn):(ae[pe]=Ye,ae[Pe]=W,pe=Pe);else if(dn<I&&0>r(Qe,W))ae[pe]=Qe,ae[dn]=W,pe=dn;else break e}}return X}function r(ae,X){var W=ae.sortIndex-X.sortIndex;return W!==0?W:ae.id-X.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,f=o.now();e.unstable_now=function(){return o.now()-f}}var m=[],y=[],S=1,T=null,x=3,w=!1,N=!1,M=!1,H=!1,_=typeof setTimeout=="function"?setTimeout:null,C=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function D(ae){for(var X=t(y);X!==null;){if(X.callback===null)a(y);else if(X.startTime<=ae)a(y),X.sortIndex=X.expirationTime,n(m,X);else break;X=t(y)}}function V(ae){if(M=!1,D(ae),!N)if(t(m)!==null)N=!0,ne||(ne=!0,Re());else{var X=t(y);X!==null&&fn(V,X.startTime-ae)}}var ne=!1,J=-1,ee=5,ve=-1;function he(){return H?!0:!(e.unstable_now()-ve<ee)}function Ae(){if(H=!1,ne){var ae=e.unstable_now();ve=ae;var X=!0;try{e:{N=!1,M&&(M=!1,C(J),J=-1),w=!0;var W=x;try{n:{for(D(ae),T=t(m);T!==null&&!(T.expirationTime>ae&&he());){var pe=T.callback;if(typeof pe=="function"){T.callback=null,x=T.priorityLevel;var I=pe(T.expirationTime<=ae);if(ae=e.unstable_now(),typeof I=="function"){T.callback=I,D(ae),X=!0;break n}T===t(m)&&a(m),D(ae)}else a(m);T=t(m)}if(T!==null)X=!0;else{var re=t(y);re!==null&&fn(V,re.startTime-ae),X=!1}}break e}finally{T=null,x=W,w=!1}X=void 0}}finally{X?Re():ne=!1}}}var Re;if(typeof O=="function")Re=function(){O(Ae)};else if(typeof MessageChannel<"u"){var He=new MessageChannel,Ie=He.port2;He.port1.onmessage=Ae,Re=function(){Ie.postMessage(null)}}else Re=function(){_(Ae,0)};function fn(ae,X){J=_(function(){ae(e.unstable_now())},X)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ae){ae.callback=null},e.unstable_forceFrameRate=function(ae){0>ae||125<ae?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ee=0<ae?Math.floor(1e3/ae):5},e.unstable_getCurrentPriorityLevel=function(){return x},e.unstable_next=function(ae){switch(x){case 1:case 2:case 3:var X=3;break;default:X=x}var W=x;x=X;try{return ae()}finally{x=W}},e.unstable_requestPaint=function(){H=!0},e.unstable_runWithPriority=function(ae,X){switch(ae){case 1:case 2:case 3:case 4:case 5:break;default:ae=3}var W=x;x=ae;try{return X()}finally{x=W}},e.unstable_scheduleCallback=function(ae,X,W){var pe=e.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?pe+W:pe):W=pe,ae){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=W+I,ae={id:S++,callback:X,priorityLevel:ae,startTime:W,expirationTime:I,sortIndex:-1},W>pe?(ae.sortIndex=W,n(y,ae),t(m)===null&&ae===t(y)&&(M?(C(J),J=-1):M=!0,fn(V,W-pe))):(ae.sortIndex=I,n(m,ae),N||w||(N=!0,ne||(ne=!0,Re()))),ae},e.unstable_shouldYield=he,e.unstable_wrapCallback=function(ae){var X=x;return function(){var W=x;x=X;try{return ae.apply(this,arguments)}finally{x=W}}}})($v);Vv.exports=$v;var dx=Vv.exports,Gv={exports:{}},Jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hx=P;function Iv(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Pa(){}var st={d:{f:Pa,r:function(){throw Error(Iv(522))},D:Pa,C:Pa,L:Pa,m:Pa,X:Pa,S:Pa,M:Pa},p:0,findDOMNode:null},mx=Symbol.for("react.portal"),px=Symbol.for("react.recoverable"),xm=Symbol.for("react.optimistic_key");function vx(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mx,key:a==null?null:a===xm?xm:""+a,children:e,containerInfo:n,implementation:t}}var Jl=hx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function uc(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=st;Jn.browser=function(e){return{$$typeof:px,_reason:e}};Jn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Iv(299));return vx(e,n,null,t)};Jn.flushSync=function(e){var n=Jl.T,t=st.p;try{if(Jl.T=null,st.p=2,e)return e()}finally{Jl.T=n,st.p=t,st.d.f()}};Jn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,st.d.C(e,n))};Jn.prefetchDNS=function(e){typeof e=="string"&&st.d.D(e)};Jn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=uc(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?st.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&st.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Jn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=uc(n.as,n.crossOrigin);st.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&st.d.M(e)};Jn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=uc(t,n.crossOrigin);st.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Jn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=uc(n.as,n.crossOrigin);st.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else st.d.m(e)};Jn.requestFormReset=function(e){st.d.r(e)};Jn.unstable_batchedUpdates=function(e,n){return e(n)};Jn.useFormState=function(e,n,t){return Jl.H.useFormState(e,n,t)};Jn.useFormStatus=function(){return Jl.H.useHostTransitionStatus()};Jn.version="19.3.1";function Qv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qv)}catch(e){console.error(e)}}Qv(),Gv.exports=Jn;var yx=Gv.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rn=dx,Zv=P,gx=yx;function $(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Xv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Rs(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Wv(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Fv(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Sm(e){if(Rs(e)!==e)throw Error($(188))}function bx(e){var n=e.alternate;if(!n){if(n=Rs(e),n===null)throw Error($(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return Sm(r),e;if(i===a)return Sm(r),n;i=i.sibling}throw Error($(188))}if(t.return!==a.return)t=r,a=i;else{for(var o=!1,f=r.child;f;){if(f===t){o=!0,t=r,a=i;break}if(f===a){o=!0,a=r,t=i;break}f=f.sibling}if(!o){for(f=i.child;f;){if(f===t){o=!0,t=i,a=r;break}if(f===a){o=!0,a=i,t=r;break}f=f.sibling}if(!o)throw Error($(189))}}if(t.alternate!==a)throw Error($(190))}if(t.tag!==3)throw Error($(188));return t.stateNode.current===t?e:n}function Jv(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Jv(e),n!==null)return n;e=e.sibling}return null}function pt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&pt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function si(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function wm(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function ey(e){var n=[null,null],t=si(e);return t===null||ny(n,e,t.child,{foundSelf:!1}),n}function ny(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&ny(e,n,t.child,a))return!0;t=t.sibling}return!1}function An(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error($(559))}}var Ci=null,rd=null;function xx(e,n,t){return e===t?!0:e===n?(Ci=e,!0):!1}function Sx(e,n,t){return e===t?(rd=e,!1):e===n?(rd!==null&&(Ci=e),!0):!1}function Tm(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function id(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var an=Object.assign,wx=Symbol.for("react.element"),To=Symbol.for("react.transitional.element"),$l=Symbol.for("react.portal"),_i=Symbol.for("react.fragment"),ty=Symbol.for("react.strict_mode"),ld=Symbol.for("react.profiler"),ay=Symbol.for("react.consumer"),ia=Symbol.for("react.context"),Ch=Symbol.for("react.forward_ref"),sd=Symbol.for("react.suspense"),od=Symbol.for("react.suspense_list"),_h=Symbol.for("react.memo"),Ia=Symbol.for("react.lazy"),ud=Symbol.for("react.activity"),Tx=Symbol.for("react.legacy_hidden"),Ex=Symbol.for("react.memo_cache_sentinel"),cd=Symbol.for("react.view_transition"),zx=Symbol.for("react.recoverable"),Em=Symbol.iterator;function Ml(e){return e===null||typeof e!="object"?null:(e=Em&&e[Em]||e["@@iterator"],typeof e=="function"?e:null)}var Cx=Symbol.for("react.client.reference");function fd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Cx?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _i:return"Fragment";case ld:return"Profiler";case ty:return"StrictMode";case sd:return"Suspense";case od:return"SuspenseList";case ud:return"Activity";case cd:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case $l:return"Portal";case ia:return e.displayName||"Context";case ay:return(e._context.displayName||"Context")+".Consumer";case Ch:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case _h:return n=e.displayName||null,n!==null?n:fd(e.type)||"Memo";case Ia:n=e._payload,e=e._init;try{return fd(e(n))}catch{}}return null}var Gl=Array.isArray,Ce=Zv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,$e=gx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Pr={pending:!1,data:null,method:null,action:null},dd=[],Ni=-1;function da(e){return{current:e}}function Gn(e){0>Ni||(e.current=dd[Ni],dd[Ni]=null,Ni--)}function cn(e,n){Ni++,dd[Ni]=e.current,e.current=n}var ua=da(null),ps=da(null),ar=da(null),Tu=da(null);function Eu(e,n){switch(cn(ar,n),cn(ps,e),cn(ua,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Hp(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Hp(n),e=zg(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Gn(ua),cn(ua,e)}function Xi(){Gn(ua),Gn(ps),Gn(ar)}function hd(e){var n=e.memoizedState;n!==null&&(ll._currentValue=n.memoizedState,cn(Tu,e)),n=ua.current;var t=zg(n,e.type);n!==t&&(cn(ps,e),cn(ua,t))}function zu(e){ps.current===e&&(Gn(ua),Gn(ps)),Tu.current===e&&(Gn(Tu),ll._currentValue=Pr)}var vf,zm;function $a(e){if(vf===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);vf=n&&n[1]||"",zm=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vf+e+zm}var yf=!1;function gf(e,n){if(!e||yf)return"";yf=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var T=function(){throw Error()};if(Object.defineProperty(T.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(T,[])}catch(N){var x=N}Reflect.construct(e,[],T)}else{try{T.call()}catch(N){x=N}T=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),T=!0,new e}finally{T&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(N){x=N}(T=e())&&typeof T.catch=="function"&&T.catch(function(){})}}catch(N){if(N&&x&&typeof N.stack=="string")return[N.stack,x.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],f=i[1];if(o&&f){var m=o.split(`
`),y=f.split(`
`);for(r=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;r<y.length&&!y[r].includes("DetermineComponentFrameRoot");)r++;if(a===m.length||r===y.length)for(a=m.length-1,r=y.length-1;1<=a&&0<=r&&m[a]!==y[r];)r--;for(;1<=a&&0<=r;a--,r--)if(m[a]!==y[r]){if(a!==1||r!==1)do if(a--,r--,0>r||m[a]!==y[r]){var S=`
`+m[a].replace(" at new "," at ");return e.displayName&&S.includes("<anonymous>")&&(S=S.replace("<anonymous>",e.displayName)),S}while(1<=a&&0<=r);break}}}finally{yf=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?$a(t):""}function _x(e,n){switch(e.tag){case 26:case 27:case 5:return $a(e.type);case 16:return $a("Lazy");case 13:return e.child!==n&&n!==null?$a("Suspense Fallback"):$a("Suspense");case 19:return $a("SuspenseList");case 0:case 15:return gf(e.type,!1);case 11:return gf(e.type.render,!1);case 1:return gf(e.type,!0);case 31:return $a("Activity");case 30:return $a("ViewTransition");default:return""}}function Cm(e){try{var n="",t=null;do n+=_x(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var md=Object.prototype.hasOwnProperty,Nh=Rn.unstable_scheduleCallback,bf=Rn.unstable_cancelCallback,Nx=Rn.unstable_shouldYield,jx=Rn.unstable_requestPaint,zt=Rn.unstable_now,Ox=Rn.unstable_getCurrentPriorityLevel,ry=Rn.unstable_ImmediatePriority,iy=Rn.unstable_UserBlockingPriority,Cu=Rn.unstable_NormalPriority,Dx=Rn.unstable_LowPriority,ly=Rn.unstable_IdlePriority,Ax=Rn.log,Rx=Rn.unstable_setDisableYieldValue,Ms=null,Ct=null;function Wa(e){if(typeof Ax=="function"&&Rx(e),Ct&&typeof Ct.setStrictMode=="function")try{Ct.setStrictMode(Ms,e)}catch{}}var _t=Math.clz32?Math.clz32:Ux,Mx=Math.log,Bx=Math.LN2;function Ux(e){return e>>>=0,e===0?32:31-(Mx(e)/Bx|0)|0}var Eo=256,zo=262144,Co=4194304;function Br(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function cc(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~i,a!==0?r=Br(a):(o&=f,o!==0?r=Br(o):t||(t=f&~e,t!==0&&(r=Br(t))))):(f=a&~i,f!==0?r=Br(f):o!==0?r=Br(o):t||(t=a&~e,t!==0&&(r=Br(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function Bs(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function sy(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-_t(t),r=1<<a;n|=e[a],t&=~r}return n}function Hx(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function oy(){var e=Co;return Co<<=1,!(Co&62914560)&&(Co=4194304),e}function xf(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Us(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Lx(e,n,t,a,r,i){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,y=e.hiddenUpdates;for(t=o&~t;0<t;){var S=31-_t(t),T=1<<S;f[S]=0,m[S]=-1;var x=y[S];if(x!==null)for(y[S]=null,S=0;S<x.length;S++){var w=x[S];w!==null&&(w.lane&=-536870913)}t&=~T}a!==0&&uy(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~n))}function uy(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-_t(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function cy(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-_t(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function fy(e,n){var t=n&-n;return t=t&42?1:jh(t),t&(e.suspendedLanes|n)?0:t}function jh(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Oh(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function dy(){var e=$e.p;return e!==0?e:(e=window.event,e===void 0?32:Gg(e.type))}function _m(e,n){var t=$e.p;try{return $e.p=e,n()}finally{$e.p=t}}var Da=Math.random().toString(36).slice(2),Vn="__reactFiber$"+Da,vt="__reactProps$"+Da,ml="__reactContainer$"+Da,Nm="__reactEvents$"+Da,qx="__reactListeners$"+Da,Yx="__reactHandles$"+Da,jm="__reactResources$"+Da,Hs="__reactMarker$"+Da,_u="__reactLoad$"+Da;function fc(e){delete e[Vn],delete e[vt],delete e[qx],delete e[Yx]}function Lr(e){var n;if(n=e[Vn])return n;for(var t=e.parentNode;t;){if(n=t[ml]||t[Vn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=$p(e);e!==null;){if(t=e[Vn])return t;e=$p(e)}return n}e=t,t=e.parentNode}return null}function pl(e){if(e=e[Vn]||e[ml]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Il(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error($(33))}function Yi(e){var n=e[jm];return n||(n=e[jm]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ln(e){e[Hs]=!0}function hy(e){e[_u]=void 0}var my=new Set,py={};function oi(e,n){Wi(e,n),Wi(e+"Capture",n)}function Wi(e,n){for(py[e]=n,e=0;e<n.length;e++)my.add(n[e])}var kx=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Om={},Dm={};function Px(e){return md.call(Dm,e)?!0:md.call(Om,e)?!1:kx.test(e)?Dm[e]=!0:(Om[e]=!0,!1)}var Ke=!1;function Am(){var e=Ke;return Ke=!1,e}function Xo(e,n,t){if(Px(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function _o(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function ga(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function St(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function vy(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Kx(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function pd(e){if(!e._valueTracker){var n=vy(e)?"checked":"value";e._valueTracker=Kx(e,n,""+e[n])}}function yy(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=vy(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Vx=/[\n"\\]/g;function Lt(e){return e.replace(Vx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function vd(e,n,t,a,r,i,o,f){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+St(n)):e.value!==""+St(n)&&(e.value=""+St(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?Sf(e,St(e.value)):Sf(e,St(n)):t!=null?Sf(e,St(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+St(f):e.removeAttribute("name")}function gy(e,n,t,a,r,i,o,f){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){pd(e);return}t=t!=null?""+St(t):"",n=n!=null?""+St(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),pd(e)}function Sf(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ki(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+St(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function by(e,n,t){if(n!=null&&(n=""+St(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+St(t):""}function xy(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error($(92));if(Gl(a)){if(1<a.length)throw Error($(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=St(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),pd(e)}function Fi(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var $x=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Rm(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||$x.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Sy(e,n,t){if(n!=null&&typeof n!="object")throw Error($(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ke=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(Rm(e,r,a),Ke=!0)}else for(var i in n)n.hasOwnProperty(i)&&Rm(e,i,n[i])}function Dh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ix=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wo(e){return Ix.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function la(){}var yd=null;function Ah(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ji=null,Pi=null;function Mm(e){var n=pl(e);if(n&&(e=n.stateNode)){var t=e[vt]||null;e:switch(e=n.stateNode,n.type){case"input":if(vd(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Lt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[vt]||null;if(!r)throw Error($(90));vd(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&yy(a)}break e;case"textarea":by(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&ki(e,!!t.multiple,n,!1)}}}var wf=!1;function wy(e,n,t){if(wf)return e(n,t);wf=!0;try{var a=e(n);return a}finally{if(wf=!1,(ji!==null||Pi!==null)&&(zc(),ji&&(n=ji,e=Pi,Pi=ji=null,Mm(n),e)))for(n=0;n<e.length;n++)Mm(e[n])}}function vs(e,n){var t=e.stateNode;if(t===null)return null;var a=t[vt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error($(231,n,typeof t));return t}var za=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gd=!1;if(za)try{var Bl={};Object.defineProperty(Bl,"passive",{get:function(){gd=!0}}),window.addEventListener("test",Bl,Bl),window.removeEventListener("test",Bl,Bl)}catch{gd=!1}var Fa=null,Rh=null,Fo=null;function Ty(){if(Fo)return Fo;var e,n=Rh,t=n.length,a,r="value"in Fa?Fa.value:Fa.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[i-a];a++);return Fo=r.slice(e,1<a?1-a:void 0)}function Jo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function No(){return!0}function Bm(){return!1}function ot(e){function n(t,a,r,i,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(i):i[f]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?No:Bm,this.isPropagationStopped=Bm,this}return an(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=No)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=No)},persist:function(){},isPersistent:No}),n}var br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dc=ot(br),Ls=an({},br,{view:0,detail:0}),Qx=ot(Ls),Tf,Ef,Ul,hc=an({},Ls,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mh,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ul&&(Ul&&e.type==="mousemove"?(Tf=e.screenX-Ul.screenX,Ef=e.screenY-Ul.screenY):Ef=Tf=0,Ul=e),Tf)},movementY:function(e){return"movementY"in e?e.movementY:Ef}}),Um=ot(hc),Zx=an({},hc,{dataTransfer:0}),Xx=ot(Zx),Wx=an({},Ls,{relatedTarget:0}),zf=ot(Wx),Fx=an({},br,{animationName:0,elapsedTime:0,pseudoElement:0}),Jx=ot(Fx),eS=an({},br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),nS=ot(eS),tS=an({},br,{data:0}),Hm=ot(tS),aS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function lS(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=iS[e])?!!n[e]:!1}function Mh(){return lS}var sS=an({},Ls,{key:function(e){if(e.key){var n=aS[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Jo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?rS[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mh,charCode:function(e){return e.type==="keypress"?Jo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Jo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),oS=ot(sS),uS=an({},hc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Lm=ot(uS),cS=an({},br,{submitter:0}),fS=ot(cS),dS=an({},Ls,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mh}),hS=ot(dS),mS=an({},br,{propertyName:0,elapsedTime:0,pseudoElement:0}),pS=ot(mS),vS=an({},hc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yS=ot(vS),gS=an({},br,{newState:0,oldState:0,source:0}),bS=ot(gS),xS=[9,13,27,32],Bh=za&&"CompositionEvent"in window,es=null;za&&"documentMode"in document&&(es=document.documentMode);var SS=za&&"TextEvent"in window&&!es,Ey=za&&(!Bh||es&&8<es&&11>=es),qm=" ",Ym=!1;function zy(e,n){switch(e){case"keyup":return xS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Oi=!1;function wS(e,n){switch(e){case"compositionend":return Cy(n);case"keypress":return n.which!==32?null:(Ym=!0,qm);case"textInput":return e=n.data,e===qm&&Ym?null:e;default:return null}}function TS(e,n){if(Oi)return e==="compositionend"||!Bh&&zy(e,n)?(e=Ty(),Fo=Rh=Fa=null,Oi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Ey&&n.locale!=="ko"?null:n.data;default:return null}}var ES={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function km(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ES[e.type]:n==="textarea"}function _y(e,n,t,a){ji?Pi?Pi.push(a):Pi=[a]:ji=a,n=Zu(n,"onChange"),0<n.length&&(t=new dc("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var ns=null,ys=null;function zS(e){wg(e,0)}function mc(e){var n=Il(e);if(yy(n))return e}function Pm(e,n){if(e==="change")return n}var Ny=!1;if(za){var Cf;if(za){var _f="oninput"in document;if(!_f){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),_f=typeof Km.oninput=="function"}Cf=_f}else Cf=!1;Ny=Cf&&(!document.documentMode||9<document.documentMode)}function Vm(){ns&&(ns.detachEvent("onpropertychange",jy),ys=ns=null)}function jy(e){if(e.propertyName==="value"&&mc(ys)){var n=[];_y(n,ys,e,Ah(e)),wy(zS,n)}}function CS(e,n,t){e==="focusin"?(Vm(),ns=n,ys=t,ns.attachEvent("onpropertychange",jy)):e==="focusout"&&Vm()}function _S(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return mc(ys)}function NS(e,n){if(e==="click")return mc(n)}function jS(e,n){if(e==="input"||e==="change")return mc(n)}function OS(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var jt=typeof Object.is=="function"?Object.is:OS;function gs(e,n){if(jt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!md.call(n,r)||!jt(e[r],n[r]))return!1}return!0}function bd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $m(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Gm(e,n){var t=$m(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=$m(t)}}function Oy(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Oy(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Dy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=bd(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=bd(e.document)}return n}function Uh(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var DS=za&&"documentMode"in document&&11>=document.documentMode,Di=null,xd=null,ts=null,Sd=!1;function Im(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Sd||Di==null||Di!==bd(a)||(a=Di,"selectionStart"in a&&Uh(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),ts&&gs(ts,a)||(ts=a,a=Zu(xd,"onSelect"),0<a.length&&(n=new dc("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Di)))}function Rr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Ai={animationend:Rr("Animation","AnimationEnd"),animationiteration:Rr("Animation","AnimationIteration"),animationstart:Rr("Animation","AnimationStart"),transitionrun:Rr("Transition","TransitionRun"),transitionstart:Rr("Transition","TransitionStart"),transitioncancel:Rr("Transition","TransitionCancel"),transitionend:Rr("Transition","TransitionEnd")},Nf={},Ay={};za&&(Ay=document.createElement("div").style,"AnimationEvent"in window||(delete Ai.animationend.animation,delete Ai.animationiteration.animation,delete Ai.animationstart.animation),"TransitionEvent"in window||delete Ai.transitionend.transition);function ui(e){if(Nf[e])return Nf[e];if(!Ai[e])return e;var n=Ai[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Ay)return Nf[e]=n[t];return e}var Ry=ui("animationend"),My=ui("animationiteration"),By=ui("animationstart"),AS=ui("transitionrun"),RS=ui("transitionstart"),MS=ui("transitioncancel"),Uy=ui("transitionend"),Hy=new Map,wd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");wd.push("scrollEnd");function Xt(e,n){Hy.set(e,n),oi(n,[e])}var BS=0;function Ca(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Zt.identifierPrefix;var t=BS++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Qm(e){if(e==null||typeof e=="string")return e;var n=null,t=Zi;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Aa(e,n){return e=Qm(e),n=Qm(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Nu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Bt=[],Ri=0,Hh=0;function pc(){for(var e=Ri,n=Hh=Ri=0;n<e;){var t=Bt[n];Bt[n++]=null;var a=Bt[n];Bt[n++]=null;var r=Bt[n];Bt[n++]=null;var i=Bt[n];if(Bt[n++]=null,a!==null&&r!==null){var o=a.pending;o===null?r.next=r:(r.next=o.next,o.next=r),a.pending=r}i!==0&&Ly(t,r,i)}}function vc(e,n,t,a){Bt[Ri++]=e,Bt[Ri++]=n,Bt[Ri++]=t,Bt[Ri++]=a,Hh|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Lh(e,n,t,a){return vc(e,n,t,a),ju(e)}function ci(e,n){return vc(e,null,null,n),ju(e)}function Ly(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-_t(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function ju(e){if(50<ds)throw ds=0,uu=null,Error($(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Mi={};function US(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ht(e,n,t,a){return new US(e,n,t,a)}function qh(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ta(e,n){var t=e.alternate;return t===null?(t=ht(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function qy(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function eu(e,n,t,a,r,i){var o=0;if(a=e,typeof a=="function")qh(a)&&(o=1);else if(typeof a=="string")o=c3(e,t,ua.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case ud:return e=ht(31,t,n,r),e.elementType=ud,e.lanes=i,e;case _i:return Kr(t.children,r,i,n);case ty:o=8,r|=24;break;case ld:return e=ht(12,t,n,r|2),e.elementType=ld,e.lanes=i,e;case sd:return e=ht(13,t,n,r),e.elementType=sd,e.lanes=i,e;case od:return e=ht(19,t,n,r),e.elementType=od,e.lanes=i,e;case Tx:case cd:return e=r|32,e=ht(30,t,n,e),e.elementType=cd,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ia:o=10;break e;case ay:o=9;break e;case Ch:o=11;break e;case _h:o=14;break e;case Ia:o=16,a=null;break e}o=29,t=Error($(130,e===null?"null":typeof e,"")),a=null}return n=ht(o,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function Kr(e,n,t,a){return e=ht(7,e,a,n),e.lanes=t,e}function jf(e,n,t){return e=ht(6,e,null,n),e.lanes=t,e}function Yy(e){var n=ht(18,null,null,0);return n.stateNode=e,n}function Of(e,n,t){return n=ht(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Zm=new WeakMap;function qt(e,n){if(typeof e=="object"&&e!==null){var t=Zm.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Cm(n)},Zm.set(e,n),n)}return{value:e,source:n,stack:Cm(n)}}var Bi=[],Ui=0,Ou=null,bs=0,Ut=[],Ht=0,hr=null,sa=1,oa="";function xa(e,n){Bi[Ui++]=bs,Bi[Ui++]=Ou,Ou=e,bs=n}function ky(e,n,t){Ut[Ht++]=sa,Ut[Ht++]=oa,Ut[Ht++]=hr,hr=e;var a=sa;e=oa;var r=32-_t(a)-1;a&=~(1<<r),t+=1;var i=32-_t(n)+r;if(30<i){var o=r-r%5;i=(a&(1<<o)-1).toString(32),a>>=o,r-=o,sa=1<<32-_t(n)+r|t<<r|a,oa=i+e}else sa=1<<i|t<<r|a,oa=e}function yc(e){e.return!==null&&(xa(e,1),ky(e,1,0))}function Yh(e){for(;e===Ou;)Ou=Bi[--Ui],Bi[Ui]=null,bs=Bi[--Ui],Bi[Ui]=null;for(;e===hr;)hr=Ut[--Ht],Ut[Ht]=null,oa=Ut[--Ht],Ut[Ht]=null,sa=Ut[--Ht],Ut[Ht]=null}function Py(e,n){Ut[Ht++]=sa,Ut[Ht++]=oa,Ut[Ht++]=hr,sa=n.id,oa=n.overflow,hr=e}var qn=null,on=null,De=!1,rr=null,Yt=!1,Td=Error($(519));function mr(e){var n=Error($(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw xs(qt(n,e)),Td}function Xm(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Vn]=e,n[vt]=a,t){case"dialog":Be("cancel",n),Be("close",n);break;case"iframe":case"object":case"embed":Be("load",n);break;case"video":case"audio":for(t=0;t<Es.length;t++)Be(Es[t],n);break;case"source":Be("error",n);break;case"img":case"image":case"link":Be("error",n),Be("load",n);break;case"details":Be("toggle",n);break;case"input":Be("invalid",n),gy(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Be("invalid",n);break;case"textarea":Be("invalid",n),xy(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||Eg(n.textContent,t)?(a.popover!=null&&(Be("beforetoggle",n),Be("toggle",n)),a.onScroll!=null&&Be("scroll",n),a.onScrollEnd!=null&&Be("scrollend",n),a.onClick!=null&&(n.onclick=la),n=!0):n=!1,n||mr(e,!0)}function Du(e){for(qn=e.return;qn;)switch(qn.tag){case 5:case 31:case 13:Yt=!1;return;case 27:case 3:Yt=!0;return;default:qn=qn.return}}function gi(e){if(e!==qn)return!1;if(!De)return Du(e),De=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||sh(e.type,e.memoizedProps)),t=!t),t&&on&&mr(e),Du(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));on=Vp(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(317));on=Vp(e)}else n===27?(n=on,xr(e.type)?(e=fh,fh=null,on=e):on=n):on=qn?kt(e.stateNode.nextSibling):null;return!0}function Xr(){on=qn=null,De=!1}function Df(){var e=rr;return e!==null&&(ft===null?ft=e:ft.push.apply(ft,e),rr=null),e}function xs(e){rr===null?rr=[e]:rr.push(e)}var Ed=da(null),fi=null,Sa=null;function Ja(e,n,t){cn(Ed,n._currentValue),n._currentValue=t}function Ea(e){e._currentValue=Ed.current,Gn(Ed)}function nu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function zd(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var f=i;i=r;for(var m=0;m<n.length;m++)if(f.context===n[m]){i.lanes|=t,f=i.alternate,f!==null&&(f.lanes|=t),nu(i.return,t,e),a||(o=null);break e}i=f.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error($(341));o.lanes|=t,i=o.alternate,i!==null&&(i.lanes|=t),nu(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),nu(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function Wr(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error($(387));if(o=o.memoizedProps,o!==null){var f=r.type;jt(r.pendingProps.value,o.value)||(e!==null?e.push(f):e=[f])}}else if(r===Tu.current){if(o=r.alternate,o===null)throw Error($(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(ll):e=[ll])}r=r.return}return e!==null&&zd(n,e,t,a),n.flags|=262144,e!==null}function Au(e){for(e=e.firstContext;e!==null;){if(!jt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Fr(e){fi=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function $n(e){return Ky(fi,e)}function jo(e,n){return fi===null&&Fr(e),Ky(e,n)}function Ky(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Sa===null){if(e===null)throw Error($(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return t}var HS=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},LS=Rn.unstable_scheduleCallback,qS=Rn.unstable_NormalPriority,Cn={$$typeof:ia,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function kh(){return{controller:new HS,data:new Map,refCount:0}}function qs(e){e.refCount--,e.refCount===0&&LS(qS,function(){e.controller.abort()})}function Wm(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var Ql=null;function YS(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var as=null,Cd=0,Jr=0,Ki=null;function kS(e,n){if(as===null){var t=as=[];Cd=0,Jr=p0(),Ki={status:"pending",value:void 0,then:function(a){t.push(a)}}}return Cd++,n.then(Fm,Fm),n}function Fm(){if(--Cd===0&&(Ql=null,as!==null)){Ki!==null&&(Ki.status="fulfilled");var e=as;as=null,Jr=0,Ki=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function PS(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var Jm=Ce.S;Ce.S=function(e,n){if(sg=zt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&kS(e,n),Ql!==null)for(var t=al;t!==null;)Wm(t,Ql),t=t.next;if(t=e.types,t!==null){for(var a=al;a!==null;)Wm(a,t),a=a.next;if(Jr!==0){a=Ql,a===null&&(a=Ql=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}Jm!==null&&Jm(e,n)};var Vr=da(null);function Ph(){var e=Vr.current;return e!==null?e:tn.pooledCache}function tu(e,n){n===null?cn(Vr,Vr.current):cn(Vr,n.pool)}function Vy(){var e=Ph();return e===null?null:{parent:Cn._currentValue,pool:e}}var vl=Error($(460)),Kh=Error($(474)),gc=Error($(542)),Ru={then:function(){}};function ep(e){return e=e.status,e==="fulfilled"||e==="rejected"}function $y(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(la,la),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,tp(e),e===void 0&&!("reason"in n)?Error($(600)):e;default:if(typeof n.status=="string")n.then(la,la);else{if(e=tn,e!==null&&100<e.shellSuspendCounter)throw Error($(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,tp(e),e}throw $r=n,vl}}function Ur(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?($r=t,vl):t}}var $r=null;function np(){if($r===null)throw Error($(459));var e=$r;return $r=null,e}function tp(e){if(e===vl||e===gc)throw Error($(483))}var Vi=null,Ss=0;function Oo(e){var n=Ss;return Ss+=1,Vi===null&&(Vi=[]),$y(Vi,e,n)}function Ka(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function Do(e,n){throw n.$$typeof===wx?Error($(525)):(e=Object.prototype.toString.call(n),Error($(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Gy(e){function n(_,C){if(e){var O=_.deletions;O===null?(_.deletions=[C],_.flags|=16):O.push(C)}}function t(_,C){if(!e)return null;for(;C!==null;)n(_,C),C=C.sibling;return null}function a(_){for(var C=new Map;_!==null;)_.key===null?C.set(_.index,_):C.set(_.key,_),_=_.sibling;return C}function r(_,C){return _=Ta(_,C),_.index=0,_.sibling=null,_}function i(_,C,O){return _.index=O,e?(O=_.alternate,O!==null?(O=O.index,O<C?(_.flags|=2,C):O):(_.flags|=134217730,C)):(_.flags|=1048576,C)}function o(_){return e&&_.alternate===null&&(_.flags|=134217730),_}function f(_,C,O,D){return C===null||C.tag!==6?(C=jf(O,_.mode,D),C.return=_,C):(C=r(C,O),C.return=_,C)}function m(_,C,O,D){var V=O.type;return V===_i?(_=S(_,C,O.props.children,D,O.key),Ka(_,O),_):C!==null&&(C.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Ia&&Ur(V)===C.type)?(C=r(C,O.props),Ka(C,O),C.return=_,C):(C=eu(O.type,O.key,O.props,null,_.mode,D),Ka(C,O),C.return=_,C)}function y(_,C,O,D){return C===null||C.tag!==4||C.stateNode.containerInfo!==O.containerInfo||C.stateNode.implementation!==O.implementation?(C=Of(O,_.mode,D),C.return=_,C):(C=r(C,O.children||[]),C.return=_,C)}function S(_,C,O,D,V){return C===null||C.tag!==7?(C=Kr(O,_.mode,D,V),C.return=_,C):(C=r(C,O),C.return=_,C)}function T(_,C,O){if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return C=jf(""+C,_.mode,O),C.return=_,C;if(typeof C=="object"&&C!==null){switch(C.$$typeof){case To:return O=eu(C.type,C.key,C.props,null,_.mode,O),Ka(O,C),O.return=_,O;case $l:return C=Of(C,_.mode,O),C.return=_,C;case Ia:return C=Ur(C),T(_,C,O)}if(Gl(C)||Ml(C))return C=Kr(C,_.mode,O,null),C.return=_,C;if(typeof C.then=="function")return T(_,Oo(C),O);if(C.$$typeof===ia)return T(_,jo(_,C),O);Do(_,C)}return null}function x(_,C,O,D){var V=C!==null?C.key:null;if(typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint")return V!==null?null:f(_,C,""+O,D);if(typeof O=="object"&&O!==null){switch(O.$$typeof){case To:return O.key===V?m(_,C,O,D):null;case $l:return O.key===V?y(_,C,O,D):null;case Ia:return O=Ur(O),x(_,C,O,D)}if(Gl(O)||Ml(O))return V!==null?null:S(_,C,O,D,null);if(typeof O.then=="function")return x(_,C,Oo(O),D);if(O.$$typeof===ia)return x(_,C,jo(_,O),D);Do(_,O)}return null}function w(_,C,O,D,V){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return _=_.get(O)||null,f(C,_,""+D,V);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case To:return _=_.get(D.key===null?O:D.key)||null,m(C,_,D,V);case $l:return _=_.get(D.key===null?O:D.key)||null,y(C,_,D,V);case Ia:return D=Ur(D),w(_,C,O,D,V)}if(Gl(D)||Ml(D))return _=_.get(O)||null,S(C,_,D,V,null);if(typeof D.then=="function")return w(_,C,O,Oo(D),V);if(D.$$typeof===ia)return w(_,C,O,jo(C,D),V);Do(C,D)}return null}function N(_,C,O,D){for(var V=null,ne=null,J=C,ee=C=0,ve=null;J!==null&&ee<O.length;ee++){J.index>ee?(ve=J,J=null):ve=J.sibling;var he=x(_,J,O[ee],D);if(he===null){J===null&&(J=ve);break}e&&J&&he.alternate===null&&n(_,J),C=i(he,C,ee),ne===null?V=he:ne.sibling=he,ne=he,J=ve}if(ee===O.length)return t(_,J),De&&xa(_,ee),V;if(J===null){for(;ee<O.length;ee++)J=T(_,O[ee],D),J!==null&&(C=i(J,C,ee),ne===null?V=J:ne.sibling=J,ne=J);return De&&xa(_,ee),V}for(J=a(J);ee<O.length;ee++)ve=w(J,_,ee,O[ee],D),ve!==null&&(e&&(he=ve.alternate,he!==null&&J.delete(he.key===null?ee:he.key)),C=i(ve,C,ee),ne===null?V=ve:ne.sibling=ve,ne=ve);return e&&J.forEach(function(Ae){return n(_,Ae)}),De&&xa(_,ee),V}function M(_,C,O,D){if(O==null)throw Error($(151));for(var V=null,ne=null,J=C,ee=C=0,ve=null,he=O.next();J!==null&&!he.done;ee++,he=O.next()){J.index>ee?(ve=J,J=null):ve=J.sibling;var Ae=x(_,J,he.value,D);if(Ae===null){J===null&&(J=ve);break}e&&J&&Ae.alternate===null&&n(_,J),C=i(Ae,C,ee),ne===null?V=Ae:ne.sibling=Ae,ne=Ae,J=ve}if(he.done)return t(_,J),De&&xa(_,ee),V;if(J===null){for(;!he.done;ee++,he=O.next())he=T(_,he.value,D),he!==null&&(C=i(he,C,ee),ne===null?V=he:ne.sibling=he,ne=he);return De&&xa(_,ee),V}for(J=a(J);!he.done;ee++,he=O.next())he=w(J,_,ee,he.value,D),he!==null&&(e&&(ve=he.alternate,ve!==null&&J.delete(ve.key===null?ee:ve.key)),C=i(he,C,ee),ne===null?V=he:ne.sibling=he,ne=he);return e&&J.forEach(function(Re){return n(_,Re)}),De&&xa(_,ee),V}function H(_,C,O,D){if(typeof O=="object"&&O!==null&&O.type===_i&&O.key===null&&O.props.ref===void 0&&(O=O.props.children),typeof O=="object"&&O!==null){switch(O.$$typeof){case To:e:{for(var V=O.key;C!==null;){if(C.key===V){if(V=O.type,V===_i){if(C.tag===7){t(_,C.sibling),D=r(C,O.props.children),Ka(D,O),D.return=_,_=D;break e}}else if(C.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===Ia&&Ur(V)===C.type){t(_,C.sibling),D=r(C,O.props),Ka(D,O),D.return=_,_=D;break e}t(_,C);break}else n(_,C);C=C.sibling}O.type===_i?(D=Kr(O.props.children,_.mode,D,O.key),Ka(D,O),D.return=_,_=D):(D=eu(O.type,O.key,O.props,null,_.mode,D),Ka(D,O),D.return=_,_=D)}return o(_);case $l:e:{for(V=O.key;C!==null;){if(C.key===V)if(C.tag===4&&C.stateNode.containerInfo===O.containerInfo&&C.stateNode.implementation===O.implementation){t(_,C.sibling),D=r(C,O.children||[]),D.return=_,_=D;break e}else{t(_,C);break}else n(_,C);C=C.sibling}D=Of(O,_.mode,D),D.return=_,_=D}return o(_);case Ia:return O=Ur(O),H(_,C,O,D)}if(Gl(O))return N(_,C,O,D);if(Ml(O)){if(V=Ml(O),typeof V!="function")throw Error($(150));return O=V.call(O),M(_,C,O,D)}if(typeof O.then=="function")return H(_,C,Oo(O),D);if(O.$$typeof===ia)return H(_,C,jo(_,O),D);Do(_,O)}return typeof O=="string"&&O!==""||typeof O=="number"||typeof O=="bigint"?(O=""+O,C!==null&&C.tag===6?(t(_,C.sibling),D=r(C,O),D.return=_,_=D):(t(_,C),D=jf(O,_.mode,D),D.return=_,_=D),o(_)):t(_,C)}return function(_,C,O,D){try{Ss=0;var V=H(_,C,O,D);return Vi=null,V}catch(J){if(J===vl||J===gc)throw J;var ne=ht(29,J,null,_.mode);return ne.lanes=D,ne.return=_,ne}finally{}}}var ei=Gy(!0),Iy=Gy(!1),Qa=!1;function Vh(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _d(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ir(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function lr(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ve&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=ju(e),Ly(e,null,t),n}return vc(e,a,n,t),ju(e)}function rs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,cy(e,t)}}function Af(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var Nd=!1;function is(){if(Nd){var e=Ki;if(e!==null)throw e}}function ls(e,n,t,a){Nd=!1;var r=e.updateQueue;Qa=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,f=r.shared.pending;if(f!==null){r.shared.pending=null;var m=f,y=m.next;m.next=null,o===null?i=y:o.next=y,o=m;var S=e.alternate;S!==null&&(S=S.updateQueue,f=S.lastBaseUpdate,f!==o&&(f===null?S.firstBaseUpdate=y:f.next=y,S.lastBaseUpdate=m))}if(i!==null){var T=r.baseState;o=0,S=y=m=null,f=i;do{var x=f.lane&-536870913,w=x!==f.lane;if(w?(qe&x)===x:(a&x)===x){x!==0&&x===Jr&&(Nd=!0),S!==null&&(S=S.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var N=e,M=f;x=n;var H=t;switch(M.tag){case 1:if(N=M.payload,typeof N=="function"){T=N.call(H,T,x);break e}T=N;break e;case 3:N.flags=N.flags&-65537|128;case 0:if(N=M.payload,x=typeof N=="function"?N.call(H,T,x):N,x==null)break e;T=an({},T,x);break e;case 2:Qa=!0}}x=f.callback,x!==null&&(e.flags|=64,w&&(e.flags|=8192),w=r.callbacks,w===null?r.callbacks=[x]:w.push(x))}else w={lane:x,tag:f.tag,payload:f.payload,callback:f.callback,next:null},S===null?(y=S=w,m=T):S=S.next=w,o|=x;if(f=f.next,f===null){if(f=r.shared.pending,f===null)break;w=f,f=w.next,w.next=null,r.lastBaseUpdate=w,r.shared.pending=null}}while(!0);S===null&&(m=T),r.baseState=m,r.firstBaseUpdate=y,r.lastBaseUpdate=S,i===null&&(r.shared.lanes=0),yr|=o,e.lanes=o,e.memoizedState=T}}function Qy(e,n){if(typeof e!="function")throw Error($(191,e));e.call(n)}function Zy(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)Qy(t[e],n)}var pr=da(null),Mu=da(0);function ap(e,n){e=Oa,cn(Mu,e),cn(pr,n),Oa=e|n.baseLanes}function jd(){cn(Mu,Oa),cn(pr,pr.current)}function $h(){Oa=Mu.current,Gn(pr),Gn(Mu)}var Zn=da(null),Fn=null;function sr(e){var n=e.alternate;cn(In,In.current&1),cn(Zn,e),Fn===null&&(n===null||pr.current!==null||n.memoizedState!==null)&&(Fn=e)}function Od(e){cn(In,In.current),cn(Zn,e),Fn===null&&(Fn=e)}function Xy(e){e.tag===22?(cn(In,In.current),cn(Zn,e),Fn===null&&(Fn=e)):or()}function or(){cn(In,In.current),cn(Zn,Zn.current)}function wt(e){Gn(Zn),Fn===e&&(Fn=null),Gn(In)}var In=da(0);function ws(e,n){cn(Zn,Zn.current),cn(In,n)}function Gh(e){Gn(In),Gn(Zn),Fn===e&&(Fn=null)}function Bu(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||ch(t)||b0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var _a=0,Oe=null,en=null,zn=null,Uu=!1,$i=!1,ni=!1,Hu=0,Ts=0,Gi=null,KS=0;function Sn(){throw Error($(321))}function Ih(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!jt(e[t],n[t]))return!1;return!0}function Qh(e,n,t,a,r,i){return _a=i,Oe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ce.H=e===null||e.memoizedState===null?_1:N1,ni=!1,i=t(a,r),ni=!1,$i&&(i=Fy(n,t,a,r)),Wy(e),i}function Wy(e){Ce.H=Lu;var n=en!==null&&en.next!==null;if(_a=0,zn=en=Oe=null,Uu=!1,Ts=0,Gi=null,n)throw Error($(300));e===null||_n||(e=e.dependencies,e!==null&&Au(e)&&(_n=!0))}function Fy(e,n,t,a){Oe=e;var r=0;do{if($i&&(Gi=null),Ts=0,$i=!1,25<=r)throw Error($(301));if(r+=1,zn=en=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Ce.H=WS,i=n(t,a)}while($i);return i}function VS(){var e=Ce.H,n=e.useState()[0];return n=typeof n.then=="function"?Ys(n):n,e=e.useState()[0],(en!==null?en.memoizedState:null)!==e&&(Oe.flags|=1024),n}function Zh(){var e=Hu!==0;return Hu=0,e}function Xh(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Wh(e){if(Uu){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}Uu=!1}_a=0,zn=en=Oe=null,$i=!1,Ts=Hu=0,Gi=null}function it(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return zn===null?Oe.memoizedState=zn=e:zn=zn.next=e,zn}function En(){if(en===null){var e=Oe.alternate;e=e!==null?e.memoizedState:null}else e=en.next;var n=zn===null?Oe.memoizedState:zn.next;if(n!==null)zn=n,en=e;else{if(e===null)throw Oe.alternate===null?Error($(467)):Error($(310));en=e,e={memoizedState:en.memoizedState,baseState:en.baseState,baseQueue:en.baseQueue,queue:en.queue,next:null},zn===null?Oe.memoizedState=zn=e:zn=zn.next=e}return zn}function bc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ys(e){var n=Ts;return Ts+=1,Gi===null&&(Gi=[]),e=$y(Gi,e,n),n=Oe,(zn===null?n.memoizedState:zn.next)===null&&(n=n.alternate,Ce.H=n===null||n.memoizedState===null?_1:N1),e}function xc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ys(e);if(e.$$typeof===zx)return;if(e.$$typeof===ia)return $n(e)}throw Error($(438,String(e)))}function Fh(e){var n=null,t=Oe.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Oe.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=bc(),Oe.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=Ex;return n.index++,t}function Na(e,n){return typeof n=="function"?n(e):n}function au(e){var n=En();return Jh(n,en,e)}function Jh(e,n,t){var a=e.queue;if(a===null)throw Error($(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var f=o=null,m=null,y=n,S=!1;do{var T=y.lane&-536870913;if(T!==y.lane?(qe&T)===T:(_a&T)===T){var x=y.revertLane;if(x===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),T===Jr&&(S=!0);else if((_a&x)===x){y=y.next,x===Jr&&(S=!0);continue}else T={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=T,o=i):m=m.next=T,Oe.lanes|=x,yr|=x;T=y.action,ni&&t(i,T),i=y.hasEagerState?y.eagerState:t(i,T)}else x={lane:T,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=x,o=i):m=m.next=x,Oe.lanes|=T,yr|=T;y=y.next}while(y!==null&&y!==n);if(m===null?o=i:m.next=f,!jt(i,e.memoizedState)&&(_n=!0,S&&(t=Ki,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=m,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Rf(e){var n=En(),t=n.queue;if(t===null)throw Error($(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);jt(i,n.memoizedState)||(_n=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function Jy(e,n,t){var a=Oe,r=En(),i=De;if(i){if(t===void 0)throw Error($(407));t=t()}else t=n();var o=!jt((en||r).memoizedState,t);if(o&&(r.memoizedState=t,_n=!0),r=r.queue,e0(t1.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||o||zn!==null&&(zn.memoizedState.tag&1)!==0,Ji(e?9:8,{destroy:void 0},n1.bind(null,a,r,t,n),null),e){if(a.flags|=2048,tn===null)throw Error($(349));i||_a&127||e1(a,n,t)}return t}function e1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Oe.updateQueue,n===null?(n=bc(),Oe.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function n1(e,n,t,a){n.value=t,n.getSnapshot=a,a1(n)&&r1(e)}function t1(e,n,t){return t(function(){a1(n)&&r1(e)})}function a1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!jt(e,t)}catch{return!0}}function r1(e){var n=ci(e,2);n!==null&&mt(n,e,2)}function Dd(e){var n=it();if(typeof e=="function"){var t=e;if(e=t(),ni){Wa(!0);try{t()}finally{Wa(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:e},n}function i1(e,n,t,a){return e.baseState=t,Jh(e,en,typeof a=="function"?a:Na)}function $S(e,n,t,a,r){if(wc(e))throw Error($(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};Ce.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,l1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function l1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=Ce.T,o={};o.types=i!==null?i.types:null,Ce.T=o;try{var f=t(r,a),m=Ce.S;m!==null&&m(o,f),rp(e,n,f)}catch(y){Ad(e,n,y)}finally{i!==null&&o.types!==null&&(i.types=o.types),Ce.T=i}}else try{i=t(r,a),rp(e,n,i)}catch(y){Ad(e,n,y)}}function rp(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){ip(e,n,a)},function(a){return Ad(e,n,a)}):ip(e,n,t)}function ip(e,n,t){n.status="fulfilled",n.value=t,s1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,l1(e,t)))}function Ad(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,s1(n),n=n.next;while(n!==a)}e.action=null}function s1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function o1(e,n){return n}function lp(e,n){if(De){var t=tn.formState;if(t!==null){e:{var a=Oe;if(De){if(on){n:{for(var r=on,i=Yt;r.nodeType!==8;){if(!i){r=null;break n}if(r=kt(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){on=kt(r.nextSibling),a=r.data==="F!";break e}}mr(a)}a=!1}a&&(n=t[0])}}return t=it(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:o1,lastRenderedState:n},t.queue=a,t=E1.bind(null,Oe,a),a.dispatch=t,a=Dd(!1),i=r0.bind(null,Oe,!1,a.queue),a=it(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=$S.bind(null,Oe,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function sp(e){var n=En();return u1(n,en,e)}function u1(e,n,t){if(n=Jh(e,n,o1)[0],e=au(Na)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Ys(n)}catch(o){throw o===vl?gc:o}else a=n;n=En();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(Oe.flags|=2048,Ji(9,{destroy:void 0},GS.bind(null,r,t),null)),[a,i,e]}function GS(e,n){e.action=n}function op(e){var n=En(),t=en;if(t!==null)return u1(n,t,e);En(),n=n.memoizedState,t=En();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Ji(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Oe.updateQueue,n===null&&(n=bc(),Oe.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function c1(){return En().memoizedState}function ru(e,n,t,a){var r=it();Oe.flags|=e,r.memoizedState=Ji(1|n,{destroy:void 0},t,a===void 0?null:a)}function Sc(e,n,t,a){var r=En();a=a===void 0?null:a;var i=r.memoizedState.inst;en!==null&&a!==null&&Ih(a,en.memoizedState.deps)?r.memoizedState=Ji(n,i,t,a):(Oe.flags|=e,r.memoizedState=Ji(1|n,i,t,a))}function up(e,n){ru(8390656,8,e,n)}function e0(e,n){Sc(2048,8,e,n)}function IS(e){Oe.flags|=4;var n=Oe.updateQueue;if(n===null)n=bc(),Oe.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function f1(e){var n=En().memoizedState;return IS({ref:n,nextImpl:e}),function(){if(Ve&2)throw Error($(440));return n.impl.apply(void 0,arguments)}}function d1(e,n){return Sc(4,2,e,n)}function h1(e,n){return Sc(4,4,e,n)}function m1(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function p1(e,n,t){t=t!=null?t.concat([e]):null,Sc(4,4,m1.bind(null,n,e),t)}function n0(){}function v1(e,n){var t=En();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Ih(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function y1(e,n){var t=En();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Ih(n,a[1]))return a[0];if(a=e(),ni){Wa(!0);try{e()}finally{Wa(!1)}}return t.memoizedState=[a,n],a}function t0(e,n,t){return t===void 0||_a&1073741824&&!(qe&261930)?e.memoizedState=n:(e.memoizedState=t,e=ug(),Oe.lanes|=e,yr|=e,t)}function g1(e,n,t,a){return jt(t,n)?t:pr.current!==null?(e=t0(e,t,a),jt(e,n)||(_n=!0),e):!(_a&106)||_a&1073741824&&!(qe&261930)?(_n=!0,e.memoizedState=t):(e=ug(),Oe.lanes|=e,yr|=e,n)}function b1(e,n,t,a,r){var i=$e.p;$e.p=i!==0&&8>i?i:8;var o=Ce.T,f={};f.types=o!==null?o.types:null,Ce.T=f,r0(e,!1,n,t);try{var m=r(),y=Ce.S;if(y!==null&&y(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var S=PS(m,a);ss(e,n,S,Nt(e))}else ss(e,n,a,Nt(e))}catch(T){ss(e,n,{then:function(){},status:"rejected",reason:T},Nt())}finally{$e.p=i,o!==null&&f.types!==null&&(o.types=f.types),Ce.T=o}}function QS(){}function Rd(e,n,t,a){if(e.tag!==5)throw Error($(476));var r=x1(e).queue;b1(e,r,n,Pr,t===null?QS:function(){return S1(e),t(a)})}function x1(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:Pr,baseState:Pr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:Pr},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Na,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function S1(e){var n=x1(e);n.next===null&&(n=e.alternate.memoizedState),ss(e,n.next.queue,{},Nt())}function a0(){return $n(ll)}function w1(){return En().memoizedState}function T1(){return En().memoizedState}function ZS(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Nt();e=ir(t);var a=lr(n,e,t);a!==null&&(mt(a,n,t),rs(a,n,t)),n={cache:kh()},e.payload=n;return}n=n.return}}function XS(e,n,t){var a=Nt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},wc(e)?z1(n,t):(t=Lh(e,n,t,a),t!==null&&(mt(t,e,a),C1(t,n,a)))}function E1(e,n,t){var a=Nt();ss(e,n,t,a)}function ss(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(wc(e))z1(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,f=i(o,t);if(r.hasEagerState=!0,r.eagerState=f,jt(f,o))return vc(e,n,r,0),tn===null&&pc(),!1}catch{}finally{}if(t=Lh(e,n,r,a),t!==null)return mt(t,e,a),C1(t,n,a),!0}return!1}function r0(e,n,t,a){if(a={lane:2,revertLane:p0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},wc(e)){if(n)throw Error($(479))}else n=Lh(e,t,a,2),n!==null&&mt(n,e,2)}function wc(e){var n=e.alternate;return e===Oe||n!==null&&n===Oe}function z1(e,n){$i=Uu=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function C1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,cy(e,t)}}var Lu={readContext:$n,use:xc,useCallback:Sn,useContext:Sn,useEffect:Sn,useImperativeHandle:Sn,useLayoutEffect:Sn,useInsertionEffect:Sn,useMemo:Sn,useReducer:Sn,useRef:Sn,useState:Sn,useDebugValue:Sn,useDeferredValue:Sn,useTransition:Sn,useSyncExternalStore:Sn,useId:Sn,useHostTransitionStatus:Sn,useFormState:Sn,useActionState:Sn,useOptimistic:Sn,useMemoCache:Sn,useCacheRefresh:Sn,useEffectEvent:Sn},_1={readContext:$n,use:xc,useCallback:function(e,n){return it().memoizedState=[e,n===void 0?null:n],e},useContext:$n,useEffect:up,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,ru(4194308,4,m1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return ru(4194308,4,e,n)},useInsertionEffect:function(e,n){ru(4,2,e,n)},useMemo:function(e,n){var t=it();n=n===void 0?null:n;var a=e();if(ni){Wa(!0);try{e()}finally{Wa(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=it();if(t!==void 0){var r=t(n);if(ni){Wa(!0);try{t(n)}finally{Wa(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=XS.bind(null,Oe,e),[a.memoizedState,e]},useRef:function(e){var n=it();return e={current:e},n.memoizedState=e},useState:function(e){e=Dd(e);var n=e.queue,t=E1.bind(null,Oe,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:n0,useDeferredValue:function(e,n){var t=it();return t0(t,e,n)},useTransition:function(){var e=Dd(!1);return e=b1.bind(null,Oe,e.queue,!0,!1),it().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Oe,r=it();if(De){if(t===void 0)throw Error($(407));t=t()}else{if(t=n(),tn===null)throw Error($(349));qe&127||e1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,up(t1.bind(null,a,i,e),[e]),a.flags|=2048,Ji(9,{destroy:void 0},n1.bind(null,a,i,t,n),null),t},useId:function(){var e=it(),n=tn.identifierPrefix;if(De){var t=oa,a=sa;t=(a&~(1<<32-_t(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Hu++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=KS++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:a0,useFormState:lp,useActionState:lp,useOptimistic:function(e){var n=it();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=r0.bind(null,Oe,!0,t),t.dispatch=n,[e,n]},useMemoCache:Fh,useCacheRefresh:function(){return it().memoizedState=ZS.bind(null,Oe)},useEffectEvent:function(e){var n=it(),t={impl:e};return n.memoizedState=t,function(){if(Ve&2)throw Error($(440));return t.impl.apply(void 0,arguments)}}},N1={readContext:$n,use:xc,useCallback:v1,useContext:$n,useEffect:e0,useImperativeHandle:p1,useInsertionEffect:d1,useLayoutEffect:h1,useMemo:y1,useReducer:au,useRef:c1,useState:function(){return au(Na)},useDebugValue:n0,useDeferredValue:function(e,n){var t=En();return g1(t,en.memoizedState,e,n)},useTransition:function(){var e=au(Na)[0],n=En().memoizedState;return[typeof e=="boolean"?e:Ys(e),n]},useSyncExternalStore:Jy,useId:w1,useHostTransitionStatus:a0,useFormState:sp,useActionState:sp,useOptimistic:function(e,n){var t=En();return i1(t,en,e,n)},useMemoCache:Fh,useCacheRefresh:T1,useEffectEvent:f1},WS={readContext:$n,use:xc,useCallback:v1,useContext:$n,useEffect:e0,useImperativeHandle:p1,useInsertionEffect:d1,useLayoutEffect:h1,useMemo:y1,useReducer:Rf,useRef:c1,useState:function(){return Rf(Na)},useDebugValue:n0,useDeferredValue:function(e,n){var t=En();return en===null?t0(t,e,n):g1(t,en.memoizedState,e,n)},useTransition:function(){var e=Rf(Na)[0],n=En().memoizedState;return[typeof e=="boolean"?e:Ys(e),n]},useSyncExternalStore:Jy,useId:w1,useHostTransitionStatus:a0,useFormState:op,useActionState:op,useOptimistic:function(e,n){var t=En();return en!==null?i1(t,en,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Fh,useCacheRefresh:T1,useEffectEvent:f1};function Mf(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:an({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Md={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Nt(),r=ir(a);r.payload=n,t!=null&&(r.callback=t),n=lr(e,r,a),n!==null&&(mt(n,e,a),rs(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Nt(),r=ir(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=lr(e,r,a),n!==null&&(mt(n,e,a),rs(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Nt(),a=ir(t);a.tag=2,n!=null&&(a.callback=n),n=lr(e,a,t),n!==null&&(mt(n,e,t),rs(n,e,t))}};function cp(e,n,t,a,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):n.prototype&&n.prototype.isPureReactComponent?!gs(t,a)||!gs(r,i):!0}function fp(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&Md.enqueueReplaceState(n,n.state,null)}function ti(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=an({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function j1(e){Nu(e)}function O1(e){console.error(e)}function D1(e){Nu(e)}function qu(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function dp(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Bd(e,n,t){return t=ir(t),t.tag=3,t.payload={element:null},t.callback=function(){qu(e,n)},t}function A1(e){return e=ir(e),e.tag=3,e}function R1(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){dp(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){dp(n,t,a),typeof r!="function"&&(ur===null?ur=new Set([this]):ur.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function FS(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&Wr(n,t,r,!0),t=Zn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Fn===null?Iu():t.alternate===null&&wn===0&&(wn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===Ru?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),kf(e,a,r)),!1;case 22:return t.flags|=65536,a===Ru?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),kf(e,a,r)),!1}throw Error($(435,t.tag))}return kf(e,a,r),Iu(),!1}if(De)return n=Zn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Td&&(e=Error($(422),{cause:a}),xs(qt(e,t)))):(a!==Td&&(n=Error($(423),{cause:a}),xs(qt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=qt(a,t),r=Bd(e.stateNode,a,r),Af(e,r),wn!==4&&(wn=2)),!1;var i=Error($(520),{cause:a});if(i=qt(i,t),fs===null?fs=[i]:fs.push(i),wn!==4&&(wn=2),n===null)return!0;a=qt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Bd(t.stateNode,a,e),Af(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(ur===null||!ur.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=A1(r),R1(r,e,t,a),Af(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var i0=Error($(461)),_n=!1;function Dn(e,n,t,a){n.child=e===null?Iy(n,null,t,a):ei(n,e.child,t,a)}function hp(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var o={};for(var f in a)f!=="ref"&&(o[f]=a[f])}else o=a;return Fr(n),a=Qh(e,n,t,o,i,r),f=Zh(),e!==null&&!_n?(Xh(e,n,r),ja(e,n,r)):(De&&f&&yc(n),n.flags|=1,Dn(e,n,a,r),n.child)}function mp(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!qh(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,M1(e,n,i,a,r)):(e=eu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!s0(e,r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:gs,t(o,a)&&e.ref===n.ref)return ja(e,n,r)}return n.flags|=1,e=Ta(i,a),e.ref=n.ref,e.return=n,n.child=e}function M1(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(gs(i,a)&&e.ref===n.ref)if(_n=!1,n.pendingProps=a=i,s0(e,r))e.flags&131072&&(_n=!0);else return n.lanes=e.lanes,ja(e,n,r)}return Ud(e,n,t,a,r)}function B1(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return pp(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&tu(n,i!==null?i.cachePool:null),i!==null?ap(n,i):jd(),Xy(n);else return a=n.lanes=536870912,pp(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(tu(n,i.cachePool),ap(n,i),or(),n.memoizedState=null):(e!==null&&tu(n,null),jd(),or());return Dn(e,n,r,t),n.child}function os(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function pp(e,n,t,a,r){var i=Ph();return i=i===null?null:{parent:Cn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&tu(n,null),jd(),Xy(n),e!==null&&Wr(e,n,a,!0),n.childLanes=r,null}function iu(e,n){return n=Tc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function vp(e,n,t){return ei(n,e.child,null,t),e=iu(n,n.pendingProps),e.flags|=2,wt(n),n.memoizedState=null,e}function JS(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(De){if(a.mode==="hidden")return e=iu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},os(null,e);if(Od(n),(e=on)?(e=Mg(e,Yt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:hr!==null?{id:sa,overflow:oa}:null,retryLane:536870912,hydrationErrors:null},t=Yy(e),t.return=n,n.child=t,qn=n,on=null)):e=null,e===null)throw mr(n);return n.lanes=536870912,null}return iu(n,a)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(Od(n),r)if(n.flags&256)n.flags&=-257,n=vp(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error($(558));else if(_n||Wr(e,n,t,!1),r=(t&e.childLanes)!==0,_n||r){if(pr.current===null){if(a=tn,a!==null&&(o=fy(a,t),o!==0&&o!==i.retryLane))throw i.retryLane=o,ci(e,o),mt(a,e,o),i0;Iu()}n=vp(e,n,t)}else e=i.treeContext,on=kt(o.nextSibling),qn=n,De=!0,rr=null,Yt=!1,e!==null&&Py(n,e),n=iu(n,a),n.flags|=134221824;return n}return e=Ta(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function wi(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error($(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Ud(e,n,t,a,r){return Fr(n),t=Qh(e,n,t,a,void 0,r),a=Zh(),e!==null&&!_n?(Xh(e,n,r),ja(e,n,r)):(De&&a&&yc(n),n.flags|=1,Dn(e,n,t,r),n.child)}function yp(e,n,t,a,r,i){return Fr(n),n.updateQueue=null,t=Fy(n,a,t,r),Wy(e),a=Zh(),e!==null&&!_n?(Xh(e,n,i),ja(e,n,i)):(De&&a&&yc(n),n.flags|=1,Dn(e,n,t,i),n.child)}function gp(e,n,t,a,r){if(Fr(n),n.stateNode===null){var i=Mi,o=t.contextType;typeof o=="object"&&o!==null&&(i=$n(o)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Md,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},Vh(n),o=t.contextType,i.context=typeof o=="object"&&o!==null?$n(o):Mi,i.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Mf(n,t,o,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&Md.enqueueReplaceState(i,i.state,null),ls(n,a,i,r),is(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var f=n.memoizedProps,m=ti(t,f);i.props=m;var y=i.context,S=t.contextType;o=Mi,typeof S=="object"&&S!==null&&(o=$n(S));var T=t.getDerivedStateFromProps;S=typeof T=="function"||typeof i.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,S||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(f||y!==o)&&fp(n,i,a,o),Qa=!1;var x=n.memoizedState;i.state=x,ls(n,a,i,r),is(),y=n.memoizedState,f||x!==y||Qa?(typeof T=="function"&&(Mf(n,t,T,a),y=n.memoizedState),(m=Qa||cp(n,t,m,a,x,y,o))?(S||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=y),i.props=a,i.state=y,i.context=o,a=m):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,_d(e,n),o=n.memoizedProps,S=ti(t,o),i.props=S,T=n.pendingProps,x=i.context,y=t.contextType,m=Mi,typeof y=="object"&&y!==null&&(m=$n(y)),f=t.getDerivedStateFromProps,(y=typeof f=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==T||x!==m)&&fp(n,i,a,m),Qa=!1,x=n.memoizedState,i.state=x,ls(n,a,i,r),is();var w=n.memoizedState;o!==T||x!==w||Qa||e!==null&&e.dependencies!==null&&Au(e.dependencies)?(typeof f=="function"&&(Mf(n,t,f,a),w=n.memoizedState),(S=Qa||cp(n,t,S,a,x,w,m)||e!==null&&e.dependencies!==null&&Au(e.dependencies))?(y||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,w,m),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,w,m)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=w),i.props=a,i.state=w,i.context=m,a=S):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&x===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,wi(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=ei(n,e.child,null,r),n.child=ei(n,null,t,r)):Dn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=ja(e,n,r),e}function bp(e,n,t,a){return Xr(),n.flags|=256,Dn(e,n,t,a),n.child}var Hd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ld(e){return{baseLanes:e,cachePool:Vy()}}function qd(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Et),e}function U1(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),o&&(r=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(De){if(r?sr(n):or(),(e=on)?(e=Mg(e,Yt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:hr!==null?{id:sa,overflow:oa}:null,retryLane:536870912,hydrationErrors:null},t=Yy(e),t.return=n,n.child=t,qn=n,on=null)):e=null,e===null)throw mr(n);return b0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(or(),r=n.mode,i=Tc({mode:"hidden",children:i},r),a=Kr(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=Ld(t),a.childLanes=qd(e,o,t),n.memoizedState=Hd,os(null,a)):(sr(n),l0(n,i))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return ew(e,n,i,o,a,m,f,t)}return r?(or(),r=a.fallback,i=n.mode,f=e.child,m=f.sibling,a=Ta(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?r=Ta(m,r):(r=Kr(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,os(null,a),a=n.child,r=e.child.memoizedState,r===null?r=Ld(t):(i=r.cachePool,i!==null?(f=Cn._currentValue,i=i.parent!==f?{parent:f,pool:f}:i):i=Vy(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=qd(e,o,t),n.memoizedState=Hd,os(e.child,a)):(sr(n),t=e.child,e=t.sibling,t=Ta(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function l0(e,n){return n=Tc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Tc(e,n){return e=ht(22,e,null,n),e.lanes=0,e}function Ao(e,n,t){return ei(n,e.child,null,t),e=l0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function ew(e,n,t,a,r,i,o,f){if(t)return n.flags&256?(sr(n),n.flags&=-257,Ao(e,n,f)):n.memoizedState!==null?(or(),n.child=e.child,n.flags|=128,null):(or(),i=r.fallback,o=n.mode,r=Tc({mode:"visible",children:r.children},o),i=Kr(i,o,f,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,ei(n,e.child,null,f),r=n.child,r.memoizedState=Ld(f),r.childLanes=qd(e,a,f),n.memoizedState=Hd,os(null,r));if(sr(n),b0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(r=Error($(419)),r.stack="",r.digest=a,xs({value:r,source:null,stack:null})),Ao(e,n,f)}if(_n||Wr(e,n,f,!1),a=(f&e.childLanes)!==0,_n||a){if(pr.current!==null)return Ao(e,n,f);if(a=tn,a!==null&&(r=fy(a,f),r!==0&&r!==o.retryLane))throw o.retryLane=r,ci(e,r),mt(a,e,r),i0;return ch(i)||Iu(),Ao(e,n,f)}return ch(i)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,on=kt(i.nextSibling),qn=n,De=!0,rr=null,Yt=!1,e!==null&&Py(n,e),n=l0(n,r.children),n.flags|=134221824,n)}function xp(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),nu(e.return,n,t)}function Sp(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Bu(t)===null&&(n=e),e=e.sibling}return n}function Ro(e,n,t,a,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=r,o.treeForkCount=i)}function Bf(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Yd(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var o=In.current;if(n.flags&128)return ws(n,o),null;var f=(o&2)!==0;if(f?(o=o&1|2,n.flags|=128):o&=1,ws(n,o),r==="backwards"&&e!==null?(Bf(e),Dn(e,n,a,t),Bf(e)):Dn(e,n,a,t),a=De?bs:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&xp(e,t,n);else if(e.tag===19)xp(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=Sp(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,Bf(n)),Ro(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&Bu(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}Ro(n,!0,t,null,i,a);break;case"together":Ro(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=Sp(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),Ro(n,!1,r,t,i,a)}return n.child}function wp(e,n,t){var a=n.pendingProps;return Ja(n,n.type,a.value),Dn(e,n,a.children,t),n.child}function ja(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),yr|=n.lanes,!(t&n.childLanes))if(e!==null){if(Wr(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error($(153));if(n.child!==null){for(e=n.child,t=Ta(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ta(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function s0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&Au(e)))}function nw(e,n,t){switch(n.tag){case 3:Eu(n,n.stateNode.containerInfo),Ja(n,Cn,e.memoizedState.cache),Xr();break;case 27:case 5:hd(n);break;case 4:Eu(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Od(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return sr(n),n.flags|=128,null;a=Wr(e,n,t,!1);var r=n.child.childLanes;return a||t&r?U1(e,n,t):(sr(n),e=ja(e,n,t),e!==null?e.sibling:null)}sr(n);break;case 19:if(n.flags&128)return Yd(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(Wr(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Yd(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ws(n,In.current),a)break;return null;case 22:return n.lanes=0,B1(e,n,t,n.pendingProps);case 24:Ja(n,Cn,e.memoizedState.cache)}return ja(e,n,t)}function H1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)_n=!0;else{if(!s0(e,t)&&!(n.flags&128))return _n=!1,nw(e,n,t);_n=!!(e.flags&131072)}else _n=!1,De&&n.flags&1048576&&ky(n,bs,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Ur(n.elementType),n.type=e,typeof e=="function")qh(e)?(a=ti(e,a),n.tag=1,n=gp(null,n,e,a,t)):(n.tag=0,n=Ud(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===Ch){n.tag=11,n=hp(null,n,e,a,t);break e}else if(r===_h){n.tag=14,n=mp(null,n,e,a,t);break e}else if(r===ia){n.tag=10,n.type=e,n=wp(null,n,t);break e}}throw n=fd(e)||e,Error($(306,n,""))}}return n;case 0:return Ud(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=ti(a,n.pendingProps),gp(e,n,a,r,t);case 3:e:{if(Eu(n,n.stateNode.containerInfo),e===null)throw Error($(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,_d(e,n),ls(n,a,null,t);var o=n.memoizedState;if(a=o.cache,Ja(n,Cn,a),a!==i.cache&&zd(n,[Cn],t,!0),is(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=bp(e,n,a,t);break e}else if(a!==r){r=qt(Error($(424)),n),xs(r),n=bp(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(on=kt(e.firstChild),qn=n,De=!0,rr=null,Yt=!0,t=Iy(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(Xr(),a===r){n=ja(e,n,t);break e}Dn(e,n,a,t)}n=n.child}return n;case 26:return wi(e,n),e===null?(t=Ip(n.type,null,n.pendingProps,null))?n.memoizedState=t:De||(n.stateNode=Cg(n.type,n.pendingProps,ar.current,n)):n.memoizedState=Ip(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return hd(n),e===null&&De&&(a=n.stateNode=Bg(n.type,n.pendingProps,ar.current),qn=n,Yt=!0,r=on,xr(n.type)?(fh=r,on=kt(a.firstChild)):on=r),Dn(e,n,n.pendingProps.children,t),wi(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&De&&((r=a=on)&&(a=Zw(a,n.type,n.pendingProps,Yt),a!==null?(n.stateNode=a,qn=n,on=kt(a.firstChild),Yt=!1,r=!0):r=!1),r||mr(n)),hd(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,sh(r,i)?a=null:o!==null&&sh(r,o)&&(n.flags|=32),n.memoizedState!==null&&(r=Qh(e,n,VS,null,null,t),ll._currentValue=r),wi(e,n),Dn(e,n,a,t),n.child;case 6:return e===null&&De&&((e=t=on)&&(t=Xw(t,n.pendingProps,Yt),t!==null?(n.stateNode=t,qn=n,on=null,e=!0):e=!1),e||mr(n)),null;case 13:return U1(e,n,t);case 4:return Eu(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=ei(n,null,a,t):Dn(e,n,a,t),n.child;case 11:return hp(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,wi(e,n),Dn(e,n,a,t),n.child;case 8:return Dn(e,n,n.pendingProps.children,t),n.child;case 12:return Dn(e,n,n.pendingProps.children,t),n.child;case 10:return wp(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Fr(n),r=$n(r),a=a(r),n.flags|=1,Dn(e,n,a,t),n.child;case 14:return mp(e,n,n.type,n.pendingProps,t);case 15:return M1(e,n,n.type,n.pendingProps,t);case 19:return Yd(e,n,t);case 31:return JS(e,n,t);case 22:return B1(e,n,t,n.pendingProps);case 24:return Fr(n),a=$n(Cn),e===null?(r=Ph(),r===null&&(r=tn,i=kh(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},Vh(n),Ja(n,Cn,r)):(e.lanes&t&&(_d(e,n),ls(n,null,null,t),is()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),Ja(n,Cn,a)):(a=i.cache,Ja(n,Cn,a),a!==r.cache&&zd(n,[Cn],t,!0))),Dn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:De&&yc(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:wi(e,n),Dn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error($(156,n.tag))}function ba(e){e.flags|=4}function Uf(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Xp(n,a):Xp(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(dg())e.flags|=8192;else throw $r=Ru,Kh}else e.flags&=-16777217}function Tp(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!qg(n))if(dg())e.flags|=8192;else throw $r=Ru,Kh}function Mo(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?oy():536870912,e.lanes|=n,el|=n)}function Hl(e,n){if(!De)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function sn(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function tw(e,n,t){var a=n.pendingProps;switch(Yh(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return sn(n),null;case 1:return sn(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ea(Cn),Xi(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(gi(n)?ba(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,Df())),sn(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(ba(n),i!==null?(sn(n),Tp(n,i)):(sn(n),Uf(n,r,null,a,t))):i?i!==e.memoizedState?(ba(n),sn(n),Tp(n,i)):(sn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&ba(n),sn(n),Uf(n,r,e,a,t)),null;case 27:if(zu(n),t=ar.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ba(n);else{if(!a){if(n.stateNode===null)throw Error($(166));return sn(n),n.subtreeFlags&=-33554433,null}e=ua.current,gi(n)?Xm(n):(e=Bg(r,a,t),n.stateNode=e,ba(n))}return sn(n),n.subtreeFlags&=-33554433,null;case 5:if(zu(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&ba(n);else{if(!a){if(n.stateNode===null)throw Error($(166));return sn(n),n.subtreeFlags&=-33554433,null}if(i=ua.current,gi(n))Xm(n);else{var o=Cs(ar.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?o.createElement(r,{is:a.is}):o.createElement(r)}}i[Vn]=n,i[vt]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=i;e:switch(Qn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ba(n)}}return sn(n),n.subtreeFlags&=-33554433,Uf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&ba(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error($(166));if(e=ar.current,gi(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=qn,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Vn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Eg(e.nodeValue,t)),e||mr(n,!0)}else e=Cs(e).createTextNode(a),e[Vn]=n,n.stateNode=e}return sn(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=gi(n),t!==null){if(e===null){if(!a)throw Error($(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error($(557));e[Vn]=n}else Xr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;sn(n),e=!1}else t=Df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(wt(n),n):(wt(n),null);if(n.flags&128)throw Error($(558))}return sn(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=gi(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error($(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error($(317));r[Vn]=n}else Xr(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;sn(n),r=!1}else r=Df(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(wt(n),n):(wt(n),null)}return wt(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),Mo(n,n.updateQueue),sn(n),null);case 4:return Xi(),e===null&&v0(n.stateNode.containerInfo),n.flags|=67108864,sn(n),null;case 10:return Ea(n.type),sn(n),null;case 19:if(Gh(n),a=n.memoizedState,a===null)return sn(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)Hl(a,!1);else{if(wn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=Bu(e),i!==null){for(n.flags|=128,Hl(a,!1),e=i.updateQueue,n.updateQueue=e,Mo(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)qy(t,e),t=t.sibling;return ws(n,In.current&1|2),De&&xa(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&zt()>$u&&(n.flags|=128,r=!0,Hl(a,!1),n.lanes=4194304)}else{if(!r)if(e=Bu(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,Mo(n,e),Hl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!De)return sn(n),null}else 2*zt()-a.renderingStartTime>$u&&t!==536870912&&(n.flags|=128,r=!0,Hl(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=zt(),e.sibling=null,i=In.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||De?ws(n,i):(t=i,cn(Zn,n),cn(In,t),Fn===null&&(Fn=n)),De&&xa(n,a.treeForkCount),e}return sn(n),null;case 22:case 23:return wt(n),$h(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(sn(n),n.subtreeFlags&6&&(n.flags|=8192)):sn(n),t=n.updateQueue,t!==null&&Mo(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Gn(Vr),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ea(Cn),sn(n),null;case 25:return null;case 30:return n.flags|=33554432,sn(n),null}throw Error($(156,n.tag))}function aw(e,n){switch(Yh(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ea(Cn),Xi(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return zu(n),null;case 31:if(n.memoizedState!==null){if(wt(n),n.alternate===null)throw Error($(340));Xr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(wt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error($(340));Xr()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Gh(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Xi(),null;case 10:return Ea(n.type),null;case 22:case 23:return wt(n),$h(),e!==null&&Gn(Vr),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ea(Cn),null;case 25:return null;default:return null}}function L1(e,n){switch(Yh(n),n.tag){case 3:Ea(Cn),Xi();break;case 26:case 27:case 5:zu(n);break;case 4:Xi();break;case 31:n.memoizedState!==null&&wt(n);break;case 13:wt(n);break;case 19:Gh(n);break;case 10:Ea(n.type);break;case 22:case 23:wt(n),$h(),e!==null&&Gn(Vr);break;case 24:Ea(Cn)}}function ks(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,o=t.inst;a=i(),o.destroy=a}t=t.next}while(t!==r)}}catch(f){Je(n,n.return,f)}}function vr(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var o=a.inst,f=o.destroy;if(f!==void 0){o.destroy=void 0,r=n;var m=t,y=f;try{y()}catch(S){Je(r,m,S)}}}a=a.next}while(a!==i)}}catch(S){Je(n,n.return,S)}}function q1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{Zy(n,t)}catch(a){Je(e,e.return,a)}}}function Y1(e,n,t){t.props=ti(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Je(e,n,a)}}function ta(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Ca(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=jg(i)),a=r.ref;break;case 7:if(e.stateNode===null){var o=new Ot(e);pt(e.child,!1,Iw,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Je(e,n,f)}}function Kn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Je(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Je(e,n,r)}else t.current=null}function Yu(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)Rg(e.stateNode,n[t])}function Ep(e){for(var n=e.return;n!==null&&(u0(n)&&Rg(e.stateNode,n.stateNode),!o0(n));)n=n.return}function us(e){for(var n=e.return;n!==null&&(u0(n)&&Qw(e.stateNode,n.stateNode),!o0(n));)n=n.return}function o0(e){return e.tag===5||e.tag===3||e.tag===27}function u0(e){return e&&e.tag===7&&e.stateNode!==null}function kd(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Je(e,e.return,r)}}function Hf(e,n,t){try{var a=e.stateNode;jw(a,e.type,t,n),a[vt]=n}catch(r){Je(e,e.return,r)}}function k1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&xr(e.type)||e.tag===4}function Lf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||k1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&xr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Pd(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=la)),Yu(e,a),Ke=!0;else if(r!==4&&(r===27&&(Yu(e,a),a=null,xr(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Pd(e,n,t,a),e=e.sibling;e!==null;)Pd(e,n,t,a),e=e.sibling}function ku(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Yu(e,a),Ke=!0;else if(r!==4&&(r===27&&(Yu(e,a),a=null,xr(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(ku(e,n,t,a),e=e.sibling;e!==null;)ku(e,n,t,a),e=e.sibling}function P1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Qn(n,a,t),n[Vn]=e,n[vt]=t}catch(i){Je(e,e.return,i)}}var Pu=!1,Tt=null;function zp(e){(e.tag===30||e.subtreeFlags&33554432)&&(Pu=!0)}var ra=null;function Cp(){var e=ra;return ra=null,e}var dt=0;function yl(e,n,t,a,r){return dt=0,K1(e.child,n,t,a,r)}function K1(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var f=oh(o);a.push(f),f.view&&(i=!0)}else i||oh(o).view&&(i=!0);Pu=!0,_g(o,dt===0?n:n+"_"+dt,t),dt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||K1(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function fa(e,n){for(;e!==null;)e.tag===5?Ng(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||fa(e.child,n)),e=e.sibling}function lu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(lu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error($(544));var t=n.name;n=Aa(n.default,n.share),n!=="none"&&(yl(e,t,n,null,!1)||fa(e.child,!1))}e=e.sibling}}function Kd(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=Ca(a,t),i=Aa(a.default,t.paired?a.share:a.enter);i!=="none"?yl(e,r,i,null,!1)?(lu(e),t.paired||n||nl(e,a.onEnter)):fa(e.child,!1):lu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Kd(e,n),e=e.sibling;else lu(e)}function Vd(e){if(Tt!==null&&Tt.size!==0){var n=Tt;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Aa(t.default,t.share);if(i!=="none"&&(yl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,nl(e,t.onShare)):fa(e.child,!1)),n.delete(a),n.size===0)break}}}Vd(e)}e=e.sibling}}}function $d(e){if(e.tag===30){var n=e.memoizedProps,t=Ca(n,e.stateNode),a=Tt!==null?Tt.get(t):void 0,r=Aa(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(yl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Tt.delete(t),nl(e,n.onShare)):nl(e,n.onExit):fa(e.child,!1)),Tt!==null&&Vd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$d(e),e=e.sibling;else Tt!==null&&Vd(e)}function V1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Ca(n,e.stateNode);n=Aa(n.default,n.update),e.flags&=-5,n!=="none"&&yl(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&V1(e);e=e.sibling}}function Gd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,fa(e.child,!1))}Gd(e)}e=e.sibling}}function su(e){if(e.tag===30)e.stateNode.paired=null,fa(e.child,!1),Gd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)su(e),e=e.sibling;else Gd(e)}function $1(e){for(e=e.child;e!==null;)e.tag===30?fa(e.child,!1):e.subtreeFlags&33554432&&$1(e),e=e.sibling}function c0(e,n,t,a,r,i,o){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(i!==null&&dt<i.length){var y=i[dt],S=oh(m);(y.view||S.view)&&(f=!0);var T;if(T=(e.flags&4)===0)if(S.clip)T=!0;else{T=y.rect;var x=S.rect;T=T.y!==x.y||T.x!==x.x||T.height!==x.height||T.width!==x.width}T&&(e.flags|=4),S.abs?S=!y.abs:(y=y.rect,S=S.rect,S=y.height!==S.height||y.width!==S.width),S&&(e.flags|=32)}else e.flags|=32;e.flags&4&&_g(m,dt===0?t:t+"_"+dt,r),f&&e.flags&4||(ra===null&&(ra=[]),ra.push(m,dt===0?a:a+"_"+dt,n.memoizedProps)),dt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:c0(e,n.child,t,a,r,i,o)&&(f=!0));n=n.sibling}return f}function G1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=Ca(t,a),i=Aa(t.default,t.update),o;o=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;dt=0,r=c0(a,f,r,r,i,o,!1),e.flags&4&&r&&nl(e,t.onUpdate)}else e.subtreeFlags&33554432&&G1(e);e=e.sibling}}var Un=!1,Xe=!1,Ft=!1,qf=!1,_p=typeof WeakSet=="function"?WeakSet:Set,Hn=null,Jt=!1,Zl=!1,Ku=!1,Id=!1;function rw(e,n,t){if(e=e.containerInfo,ih=sl,e=Dy(e),Uh(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var f=0,m=-1,y=-1,S=0,T=0,x=e,w=null;n:for(;;){for(var N;x!==a||i!==0&&x.nodeType!==3||(m=f+i),x!==o||r!==0&&x.nodeType!==3||(y=f+r),x.nodeType===3&&(f+=x.nodeValue.length),(N=x.firstChild)!==null;)w=x,x=N;for(;;){if(x===e)break n;if(w===a&&++S===i&&(m=f),w===o&&++T===r&&(y=f),(N=x.nextSibling)!==null)break;x=w,w=x.parentNode}x=N}a=m===-1||y===-1?null:{start:m,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(lh={focusedElem:e,selectionRange:a},sl=!1,t=(t&335544064)===t,Hn=n,n=t?9270:1024;Hn!==null;){if(e=Hn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&$d(a[i]);if(e.alternate===null&&e.flags&2)t&&zp(e),Bo(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&$d(a),Bo(t);continue}else if(a!==null&&a.memoizedState!==null){t&&zp(e),Bo(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Hn=a):(t&&V1(e),Bo(t))}}Tt=null}function Bo(e){for(;Hn!==null;){var n=Hn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var o=ti(n.type,r);t=i.getSnapshotBeforeUpdate(o,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(f){Je(n,n.return,f)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)uh(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":uh(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Ca(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Aa(r.default,r.update),r!=="none"&&yl(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error($(163))}if(a=n.sibling,a!==null){a.return=n.return,Hn=a;break}Hn=n.return}}function I1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ea(e,t),a&4&&ks(5,t);break;case 1:if(ea(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){Je(t,t.return,o)}else{var r=ti(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){Je(t,t.return,o)}}a&64&&q1(t),a&512&&ta(t,t.return);break;case 3:if(ea(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{Zy(e,n)}catch(o){Je(t,t.return,o)}}break;case 27:n===null&&a&4&&P1(t);case 26:case 5:ea(e,t),n===null&&a&4&&kd(t),a&512&&ta(t,t.return);break;case 12:ea(e,t);break;case 31:ea(e,t),a&4&&W1(e,t);break;case 13:ea(e,t),a&4&&F1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=vw.bind(null,t),Ww(e,t))));break;case 22:if(a=t.memoizedState!==null||Un,!a){var i=n!==null&&n.memoizedState!==null||Xe;n=Un,r=Xe,Un=a,(Xe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),Gt(e,t,a)):ea(e,t),Un=n,Xe=r}break;case 30:ea(e,t),a&512&&ta(t,t.return);break;case 7:a&512&&ta(t,t.return);default:ea(e,t)}}function Qd(e,n){for(e=e.child;e!==null;)Q1(e,n),e=e.sibling}function Q1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(m){Je(e,e.return,m)}Zd(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ke=!0}catch(m){Je(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?kp(f,!0):kp(e.stateNode,!1)}catch(m){Je(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&Qd(e,n);break;default:Qd(e,n)}}function Zd(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Q1(t,a);break e;case 22:t.memoizedState===null&&Zd(t,a);break e;default:Zd(t,a)}}e=e.sibling}}function Z1(e){var n=e.alternate;n!==null&&(e.alternate=null,Z1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&fc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var vn=null,ut=!1;function $t(e,n,t){for(t=t.child;t!==null;)X1(e,n,t),t=t.sibling}function X1(e,n,t){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Ms,t)}catch{}switch(t.tag){case 26:Xe||Kn(t,n),$t(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Xe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xe||Kn(t,n),us(t);var a=vn,r=ut;xr(t.type)&&(vn=t.stateNode,ut=!1),$t(e,n,t),Ug(t.stateNode,t.type,t.memoizedProps),vn=a,ut=r;break;case 5:Xe||Kn(t,n),us(t);case 6:if(t.tag===6&&us(t),a=vn,r=ut,vn=null,$t(e,n,t),vn=a,ut=r,vn!==null)if(ut)try{(vn.nodeType===9?vn.body:vn.nodeName==="HTML"?vn.ownerDocument.body:vn).removeChild(t.stateNode),Ke=!0}catch(i){Je(t,n,i)}else try{vn.removeChild(t.stateNode),Ke=!0}catch(i){Je(t,n,i)}break;case 18:vn!==null&&(ut?(e=vn,Yp(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),ol(e)):Yp(vn,t.stateNode));break;case 4:a=vn,r=ut,vn=t.stateNode.containerInfo,ut=!0,$t(e,n,t),vn=a,ut=r;break;case 0:case 11:case 14:case 15:vr(2,t,n),Xe||vr(4,t,n),$t(e,n,t);break;case 1:Xe||(Kn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Y1(t,n,a)),$t(e,n,t);break;case 21:$t(e,n,t);break;case 22:Xe=(a=Xe)||t.memoizedState!==null,$t(e,n,t),Xe=a;break;case 30:Kn(t,n),$t(e,n,t);break;case 7:Xe||Kn(t,n),$t(e,n,t);break;default:$t(e,n,t)}}function W1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ol(e)}catch(t){Je(n,n.return,t)}}}function F1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ol(e)}catch(t){Je(n,n.return,t)}}function iw(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new _p),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new _p),n;default:throw Error($(435,e.tag))}}function Uo(e,n){var t=iw(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=yw.bind(null,e,a);a.then(r,r)}})}function at(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],o=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(xr(m.type)){vn=m.stateNode,ut=!1;break e}break;case 5:vn=m.stateNode,ut=!1;break e;case 3:case 4:vn=m.stateNode.containerInfo,ut=!0;break e}m=m.return}if(vn===null)throw Error($(160));X1(o,f,i),vn=null,ut=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)J1(n,e,t),n=n.sibling}var It=null;function J1(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var o=a[i];o.ref.impl=o.nextImpl}at(n,e,t),rt(e),r&4&&(vr(3,e,e.return),ks(3,e),vr(5,e,e.return));break;case 1:at(n,e,t),rt(e),r&512&&(Xe||a===null||Kn(a,a.return)),r&64&&Un&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=It,at(n,e,t),rt(e),r&512&&(Xe||a===null||Kn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Un)e.stateNode=Cg(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Hs]||a[Vn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Qn(a,n,t),a[Vn]=e,Ln(a),n=a;break e;case"link":if(i=Zp("link","href",r).get(n+(t.href||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(o,1);break n}}a=r.createElement(n),Qn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=Zp("meta","content",r).get(n+(t.content||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(o,1);break n}}a=r.createElement(n),Qn(a,n,t),r.head.appendChild(a);break;default:throw Error($(468,n))}a[Vn]=e,Ln(a),n=a}e.stateNode=n}else Un||dh(i,e.type,e.stateNode);else e.stateNode=Qp(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Xe||n.parentNode.removeChild(n)):r.count--,t===null?Un||dh(i,e.type,e.stateNode):Qp(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Hf(e,e.memoizedProps,a.memoizedProps);break;case 27:at(n,e,t),rt(e),r&512&&(Xe||a===null||Kn(a,a.return)),a!==null&&r&4&&Hf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=Ft,Ft=!1,at(n,e,t),Ft=i,rt(e),r&512&&(Xe||a===null||Kn(a,a.return)),e.flags&32){n=e.stateNode;try{Fi(n,""),Ke=!0}catch(S){Je(e,e.return,S)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Hf(e,n,a!==null?a.memoizedProps:n)),r&1024&&(qf=!0);break;case 6:if(at(n,e,t),rt(e),r&4){if(e.stateNode===null)throw Error($(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ke=!0}catch(S){Je(e,e.return,S)}}break;case 3:if(Ke=!1,fu=null,i=It,It=_s(n.containerInfo),at(n,e,t),It=i,rt(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{ol(n.containerInfo)}catch(S){Je(e,e.return,S)}qf&&(qf=!1,eg(e)),Ke=!1;break;case 4:r=Ft,Ft=Un,a=Am(),i=It,It=_s(e.stateNode.containerInfo),at(n,e,t),rt(e),It=i,Ke&&Zl&&(Ku=!0),Ke=a,Ft=r;break;case 12:at(n,e,t),rt(e);break;case 31:at(n,e,t),rt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Uo(e,n)));break;case 13:at(n,e,t),rt(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Ec=zt()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Uo(e,n)));break;case 22:i=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var f=Un,m=Xe,y=Ft;Un=f||i,Ft=y||i,Xe=m||o,at(n,e,t),Xe=m,Ft=y,Un=f,rt(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||o||Un||Xe||(n=o||Xe,t=Un,a=Xe,Un=i||Un,Xe=n,Ga(e,2),Un=t,Xe=a),!i&&Ft||Qd(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Uo(e,t))));break;case 19:at(n,e,t),rt(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Uo(e,n)));break;case 30:r&512&&(Xe||a===null||Kn(a,a.return)),r=Am(),i=Zl,o=(t&335544064)===t,f=e.memoizedProps,Zl=o&&Aa(f.default,f.update)!=="none",at(n,e,t),rt(e),o&&a!==null&&Ke&&(e.flags|=4),Zl=i,Ke=r;break;case 21:break;case 7:r&512&&(Xe||a===null||Kn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:at(n,e,t),rt(e)}}function rt(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(k1(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(u0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(o0(r))break;r=r.return}var o=a;if(t==null)throw Error($(160));switch(t.tag){case 27:var f=t.stateNode,m=Lf(e);ku(e,m,f,o);break;case 5:var y=t.stateNode;t.flags&32&&(Fi(y,""),t.flags&=-33);var S=Lf(e);ku(e,S,y,o);break;case 3:case 4:var T=t.stateNode.containerInfo,x=Lf(e);Pd(e,x,T,o);break;default:throw Error($(161))}}catch(w){Je(e,e.return,w)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function eg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;eg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,sl=!0,n.reset(),sl=!1),e=e.sibling}}function bi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)ng(n,e),n=n.sibling;else G1(n)}function ng(e,n){var t=e.alternate;if(t===null)Kd(e,!1);else switch(e.tag){case 3:if(Id=Jt=!1,Cp(),bi(n,e),!Jt&&!Ku){if(e=ra,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];Ng(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Id=!0}ra=null;break;case 5:bi(n,e);break;case 4:a=Jt,Jt=!1,bi(n,e),Jt&&(Ku=!0),Jt=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?Kd(e,!1):bi(n,e));break;case 30:a=Jt,r=Cp(),Jt=!1,bi(n,e),Jt&&(e.flags|=4);var i=e.memoizedProps,o=e.stateNode;n=Ca(i,o),o=Ca(t.memoizedProps,o);var f=Aa(i.default,i.update);f==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,dt=0,n=c0(e,t,n,o,f,i,!0),dt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(nl(e,e.memoizedProps.onUpdate),ra=r):r!==null&&(r.push.apply(r,ra),ra=r),Jt=e.flags&32?!0:a;break;default:bi(n,e)}}function ea(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)I1(e,n.alternate,n),n=n.sibling}function Ga(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:vr(4,t,t.return),Ga(t,a);break;case 1:Kn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&Y1(t,t.return,r),Ga(t,a);break;case 27:a&2&&Ug(t.stateNode,t.type,t.memoizedProps);case 5:Kn(t,t.return),t.tag!==5&&t.tag!==27||us(t),Ga(t,a);break;case 6:us(t);break;case 26:Kn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Xe||r.parentNode.removeChild(r),Ga(t,a);break;case 22:t.memoizedState===null&&Ga(t,a);break;case 30:Kn(t,t.return),Ga(t,a);break;case 7:Kn(t,t.return);default:Ga(t,a)}e=e.sibling}}function Gt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,o=i.flags,f=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:Gt(r,i,t),ks(4,i);break;case 1:if(Gt(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(S){Je(a,a.return,S)}if(a=i,r=a.updateQueue,r!==null){var m=a.stateNode;try{var y=r.shared.hiddenCallbacks;if(y!==null)for(r.shared.hiddenCallbacks=null,r=0;r<y.length;r++)Qy(y[r],m)}catch(S){Je(a,a.return,S)}}f&&o&64&&q1(i),ta(i,i.return);break;case 27:t&2&&P1(i);case 5:i.tag!==5&&i.tag!==27||Ep(i),Gt(r,i,t),f&&a===null&&o&4&&kd(i),ta(i,i.return);break;case 6:Ep(i);break;case 26:m=i.stateNode,i.memoizedState!==null||m===null||Un||dh(_s(m.ownerDocument),i.type,m),Gt(r,i,t),f&&a===null&&o&4&&kd(i),ta(i,i.return);break;case 12:Gt(r,i,t);break;case 31:Gt(r,i,t),f&&o&4&&W1(r,i);break;case 13:Gt(r,i,t),f&&o&4&&F1(r,i);break;case 22:i.memoizedState===null&&Gt(r,i,t),ta(i,i.return);break;case 30:Gt(r,i,t),ta(i,i.return);break;case 7:ta(i,i.return);default:Gt(r,i,t)}n=n.sibling}}function f0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&qs(t))}function d0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&qs(e))}function Rt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)tg(e,n,t,a),n=n.sibling;else r&&$1(n)}function tg(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&su(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Rt(e,n,t,a),i&2048&&ks(9,n);break;case 1:Rt(e,n,t,a);break;case 3:Rt(e,n,t,a),r&&Id&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&qs(i)));break;case 12:if(i&2048){Rt(e,n,t,a),i=n.stateNode;try{var o=n.memoizedProps,f=o.id,m=o.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(y){Je(n,n.return,y)}}else Rt(e,n,t,a);break;case 31:Rt(e,n,t,a);break;case 13:Rt(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,f=n.alternate,n.memoizedState!==null?(r&&f!==null&&f.memoizedState===null&&su(f),o._visibility&2?Rt(e,n,t,a):cs(e,n)):(r&&f!==null&&f.memoizedState!==null&&su(n),o._visibility&2?Rt(e,n,t,a):(o._visibility|=2,Ti(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&f0(f,n);break;case 24:Rt(e,n,t,a),i&2048&&d0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(fa(i.child,!0),fa(n.child,!0))),Rt(e,n,t,a);break;default:Rt(e,n,t,a)}}function Ti(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,o=n,f=t,m=a,y=o.flags;switch(o.tag){case 0:case 11:case 15:Ti(i,o,f,m,r),ks(8,o);break;case 23:break;case 22:var S=o.stateNode;o.memoizedState!==null?S._visibility&2?Ti(i,o,f,m,r):cs(i,o):(S._visibility|=2,Ti(i,o,f,m,r)),r&&y&2048&&f0(o.alternate,o);break;case 24:Ti(i,o,f,m,r),r&&y&2048&&d0(o.alternate,o);break;default:Ti(i,o,f,m,r)}n=n.sibling}}function cs(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:cs(t,a),r&2048&&f0(a.alternate,a);break;case 24:cs(t,a),r&2048&&d0(a.alternate,a);break;default:cs(t,a)}n=n.sibling}}var Hr=8192;function Mr(e,n,t){if(e.subtreeFlags&Hr)for(e=e.child;e!==null;)ag(e,n,t),e=e.sibling}function ag(e,n,t){switch(e.tag){case 26:Mr(e,n,t),e.flags&Hr&&(e.memoizedState!==null?f3(t,It,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Wp(t,e)));break;case 5:Mr(e,n,t),e.flags&Hr&&(e=e.stateNode,(n&335544128)===n&&Wp(t,e));break;case 3:case 4:var a=It;It=_s(e.stateNode.containerInfo),Mr(e,n,t),It=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Hr,Hr=16777216,Mr(e,n,t),Hr=a):Mr(e,n,t));break;case 30:if(e.flags&Hr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Tt===null&&(Tt=new Map),Tt.set(a,r)}Mr(e,n,t);break;default:Mr(e,n,t)}}function rg(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function Ll(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Hn=a,lg(a,e)}rg(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ig(e),e=e.sibling}function ig(e){switch(e.tag){case 0:case 11:case 15:Ll(e),e.flags&2048&&vr(9,e,e.return);break;case 3:Ll(e);break;case 12:Ll(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ou(e)):Ll(e);break;default:Ll(e)}}function ou(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Hn=a,lg(a,e)}rg(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:vr(8,n,n.return),ou(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,ou(n));break;default:ou(n)}e=e.sibling}}function lg(e,n){for(;Hn!==null;){var t=Hn;switch(t.tag){case 0:case 11:case 15:vr(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:qs(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Hn=a;else e:for(t=e;Hn!==null;){a=Hn;var r=a.sibling,i=a.return;if(Z1(a),a===t){Hn=null;break e}if(r!==null){r.return=i,Hn=r;break e}Hn=i}}}var lw={getCacheForType:function(e){var n=$n(Cn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return $n(Cn).controller.signal}},sw=typeof WeakMap=="function"?WeakMap:Map,Ve=0,tn=null,Ue=null,qe=0,We=0,xt=null,er=!1,gl=!1,h0=!1,Oa=0,wn=0,yr=0,Gr=0,Vu=0,Et=0,el=0,fs=null,ft=null,Xd=!1,Ec=0,sg=0,$u=1/0,Gu=null,ur=null,bn=0,Zt=null,ai=null,ca=0,Wd=0,Fd=null,og=null,Ii=null,Qi=null,Zi=null,ds=0,uu=null;function Nt(){return Ve&2&&qe!==0?qe&-qe:Ce.T!==null?p0():dy()}function ug(){if(Et===0)if(!(qe&536870912)||De){var e=zo;zo<<=1,!(zo&3932160)&&(zo=262144),Et=e}else Et=536870912;return e=Zn.current,e!==null&&(e.flags|=32),Et}function nl(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=jg(Ca(e.memoizedProps,t))),Qi===null&&(Qi=[]),Qi.push(n.bind(null,a))}}function mt(e,n,t){(e===tn&&(We===2||We===9)||e.cancelPendingCommit!==null)&&(tl(e,0),nr(e,qe,Et,!1)),Us(e,t),(!(Ve&2)||e!==tn)&&(e===tn&&(!(Ve&2)&&(Gr|=t),wn===4&&nr(e,qe,Et,!1)),ha(e))}function cg(e,n,t){if(Ve&6)throw Error($(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||Bs(e,n),r=a?cw(e,n):Yf(e,n,!0),i=a;do{if(r===0){gl&&!a&&nr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!ow(t)){r=Yf(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var f=e;r=fs;var m=f.current.memoizedState.isDehydrated;if(m&&(tl(f,o).flags|=256),o=Yf(f,o,!1),o!==2&&o!==6){if(h0&&!m){f.errorRecoveryDisabledLanes|=i,Gr|=i,r=4;break e}i=ft,ft=r,i!==null&&(ft===null?ft=i:ft.push.apply(ft,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){tl(e,0),nr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error($(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:nr(a,n,Et,!er);break e;case 2:ft=null;break;case 3:case 5:break;default:throw Error($(329))}if((n&62914560)===n&&(r=Ec+300-zt(),10<r)){if(nr(a,n,Et,!er),cc(a,0,!0)!==0)break e;ca=n,a.timeoutHandle=y0(Np.bind(null,a,t,ft,Gu,Xd,n,Et,Gr,el,er,i,"Throttled",-0,0),r);break e}Np(a,t,ft,Gu,Xd,n,Et,Gr,el,er,i,null,-0,0)}}break}while(!0);ha(e)}function Np(e,n,t,a,r,i,o,f,m,y,S,T,x,w){e.timeoutHandle=-1;var N=n.subtreeFlags,M=(i&335544064)===i;if(T=null,(M||N&8192||(N&16785408)===16785408)&&(T={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:la},Tt=null,ag(n,i,T),M&&(N=T,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(N.count++,N.waitingForViewTransition=!0,N=Ns.bind(N),M.finished.then(N,N))),N=(i&62914560)===i?Ec-zt():(i&4194048)===i?sg-zt():0,N=d3(T,N),N!==null)){ca=i,e.cancelPendingCommit=N(Op.bind(null,e,n,i,t,a,r,o,f,m,y,S,T,null,x,w)),nr(e,i,o,!y);return}Op(e,n,i,t,a,r,o,f,m,y,S,T)}function ow(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!jt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function nr(e,n,t,a){n=sy(e,n),n&=~Vu,n&=~Gr,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-_t(r),o=1<<i;a[i]=-1,r&=~o}t!==0&&uy(e,t,n)}function zc(){return Ve&6?!0:(Ps(0),!1)}function m0(){if(Ue!==null){if(We===0)var e=Ue.return;else e=Ue,Sa=fi=null,Wh(e),Vi=null,Ss=0,e=Ue;for(;e!==null;)L1(e.alternate,e),e=e.return;Ue=null}}function tl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Aw(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),ca=0,m0(),tn=e,Ue=t=Ta(e.current,null),qe=n,We=0,xt=null,er=!1,gl=Bs(e,n),h0=!1,el=Et=Vu=Gr=yr=wn=0,ft=fs=null,Xd=!1,Oa=sy(e,n),pc(),t}function fg(e,n){Oe=null,Ce.H=Lu,n===vl||n===gc?(n=np(),We=3):n===Kh?(n=np(),We=4):We=n===i0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,xt=n,Ue===null&&(wn=1,qu(e,qt(n,e.current)))}function dg(){var e=Zn.current;return e===null?!0:(qe&4194048)===qe?Fn===null:(qe&62914560)===qe||qe&536870912?e===Fn:!1}function hg(){var e=Ce.H;return Ce.H=Lu,e===null?Lu:e}function mg(){var e=Ce.A;return Ce.A=lw,e}function Iu(){wn=4,er||(qe&4194048)!==qe&&Zn.current!==null||(gl=!0),!(yr&134217727)&&!(Gr&134217727)||tn===null||nr(tn,qe,Et,!1)}function Yf(e,n,t){var a=Ve;Ve|=2;var r=hg(),i=mg();(tn!==e||qe!==n)&&(Gu=null,tl(e,n)),n=!1;var o=wn;e:do try{if(We!==0&&Ue!==null){var f=Ue,m=xt;switch(We){case 8:m0(),o=6;break e;case 3:case 2:case 9:case 6:Zn.current===null&&(n=!0);var y=We;if(We=0,xt=null,Hi(e,f,m,y),t&&gl){o=0;break e}break;default:y=We,We=0,xt=null,Hi(e,f,m,y)}}uw(),o=wn;break}catch(S){fg(e,S)}while(!0);return n&&e.shellSuspendCounter++,Sa=fi=null,Ve=a,Ce.H=r,Ce.A=i,Ue===null&&(tn=null,qe=0,pc()),o}function uw(){for(;Ue!==null;)pg(Ue)}function cw(e,n){var t=Ve;Ve|=2;var a=hg(),r=mg();tn!==e||qe!==n?(Gu=null,$u=zt()+500,tl(e,n)):gl=Bs(e,n);e:do try{if(We!==0&&Ue!==null){n=Ue;var i=xt;n:switch(We){case 1:We=0,xt=null,Hi(e,n,i,1);break;case 2:case 9:if(ep(i)){We=0,xt=null,jp(n);break}n=function(){We!==2&&We!==9||tn!==e||(We=7),ha(e)},i.then(n,n);break e;case 3:We=7;break e;case 4:We=5;break e;case 7:ep(i)?(We=0,xt=null,jp(n)):(We=0,xt=null,Hi(e,n,i,7));break;case 5:var o=null;switch(Ue.tag){case 26:o=Ue.memoizedState;case 5:case 27:var f=Ue;if(o?qg(o):f.stateNode.complete){We=0,xt=null;var m=f.sibling;if(m!==null)Ue=m;else{var y=f.return;y!==null?(Ue=y,Cc(y)):Ue=null}break n}}We=0,xt=null,Hi(e,n,i,5);break;case 6:We=0,xt=null,Hi(e,n,i,6);break;case 8:m0(),wn=6;break e;default:throw Error($(462))}}fw();break}catch(S){fg(e,S)}while(!0);return Sa=fi=null,Ce.H=a,Ce.A=r,Ve=t,Ue!==null?0:(tn=null,qe=0,pc(),wn)}function fw(){for(;Ue!==null&&!Nx();)pg(Ue)}function pg(e){var n=H1(e.alternate,e,Oa);e.memoizedProps=e.pendingProps,n===null?Cc(e):Ue=n}function jp(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=yp(t,n,n.pendingProps,n.type,void 0,qe);break;case 11:n=yp(t,n,n.pendingProps,n.type.render,n.ref,qe);break;case 5:Wh(n);var a=n;a===qn&&(De?(Du(a),a.tag===5&&a.stateNode!=null&&(on=a.stateNode)):(Du(a),De=!0));default:L1(t,n),n=Ue=qy(n,Oa),n=H1(t,n,Oa)}e.memoizedProps=e.pendingProps,n===null?Cc(e):Ue=n}function Hi(e,n,t,a){Sa=fi=null,Wh(n),Vi=null,Ss=0;var r=n.return;try{if(FS(e,r,n,t,qe)){wn=1,qu(e,qt(t,e.current)),Ue=null;return}}catch(i){if(r!==null)throw Ue=r,i;wn=1,qu(e,qt(t,e.current)),Ue=null;return}n.flags&32768?(De||a===1?e=!0:gl||qe&536870912?e=!1:(er=e=!0,(a===2||a===9||a===3||a===6)&&(a=Zn.current,a!==null&&a.tag===13&&(a.flags|=16384))),vg(n,e)):Cc(n)}function Cc(e){var n=e;do{if(n.flags&32768){vg(n,er);return}e=n.return;var t=tw(n.alternate,n,Oa);if(t!==null){Ue=t;return}if(n=n.sibling,n!==null){Ue=n;return}Ue=n=e}while(n!==null);wn===0&&(wn=5)}function vg(e,n){do{var t=aw(e.alternate,e);if(t!==null){t.flags&=32767,Ue=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Ue=e;return}Ue=e=t}while(e!==null);wn=6,Ue=null}function Op(e,n,t,a,r,i,o,f,m,y,S,T){e.cancelPendingCommit=null;do _c();while(bn!==0);if(Ve&6)throw Error($(327));if(n!==null){if(n===e.current)throw Error($(177));e===tn&&(Ue=tn=null,qe=0),ai=n,Zt=e,ca=t,Fd=r,og=a,dw(e,n,t,o,f,m,T)}}function dw(e,n,t,a,r,i,o){var f=n.lanes|n.childLanes;if(Wd=f,f|=Hh,Lx(e,t,f,a,r,i),Qi=null,(t&335544064)===t?(Zi=YS(e),a=10262):(Zi=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,gw(Cu,function(){return th(),null})):(e.callbackNode=null,e.callbackPriority=0),Pu=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=Ce.T,Ce.T=null,r=$e.p,$e.p=2,i=Ve,Ve|=4;try{rw(e,n,t)}finally{Ve=i,$e.p=r,Ce.T=a}}bn=1,Pu?Ii=Lw(o,e.containerInfo,Zi,Jd,eh,mw,nh,th,hw):(Jd(),eh(),nh())}function hw(e){if(bn!==0){var n=Zt.onRecoverableError;n(e,{componentStack:null})}}function mw(){bn===3&&(bn=0,ng(ai,Zt),bn=4)}function Jd(){if(bn===1){bn=0;var e=Zt,n=ai,t=ca,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=Ce.T,Ce.T=null;var r=$e.p;$e.p=2;var i=Ve;Ve|=4;try{Zl=Ku=!1,J1(n,e,t),t=lh;var o=Dy(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(o!==f&&f&&f.ownerDocument&&Oy(f.ownerDocument.documentElement,f)){if(m!==null&&Uh(f)){var y=m.start,S=m.end;if(S===void 0&&(S=y),"selectionStart"in f)f.selectionStart=y,f.selectionEnd=Math.min(S,f.value.length);else{var T=f.ownerDocument||document,x=T&&T.defaultView||window;if(x.getSelection){var w=x.getSelection(),N=f.textContent.length,M=Math.min(m.start,N),H=m.end===void 0?M:Math.min(m.end,N);!w.extend&&M>H&&(o=H,H=M,M=o);var _=Gm(f,M),C=Gm(f,H);if(_&&C&&(w.rangeCount!==1||w.anchorNode!==_.node||w.anchorOffset!==_.offset||w.focusNode!==C.node||w.focusOffset!==C.offset)){var O=T.createRange();O.setStart(_.node,_.offset),w.removeAllRanges(),M>H?(w.addRange(O),w.extend(C.node,C.offset)):(O.setEnd(C.node,C.offset),w.addRange(O))}}}}for(T=[],w=f;w=w.parentNode;)w.nodeType===1&&T.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<T.length;f++){var D=T[f];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}sl=!!ih,lh=ih=null}finally{Ve=i,$e.p=r,Ce.T=a}}e.current=n,bn=2}}function eh(){if(bn===2){bn=0;var e=Zt,n=ai,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=Ce.T,Ce.T=null;var a=$e.p;$e.p=2;var r=Ve;Ve|=4;try{I1(e,n.alternate,n)}finally{Ve=r,$e.p=a,Ce.T=t}}bn=3}}function nh(){if(bn===4||bn===3){bn=0;var e=Ii;Ii=null,jx();var n=Zt,t=ai,a=ca,r=og,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?bn=5:(bn=0,ai=Zt=null,yg(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(ur=null),Oh(a),t=t.stateNode,Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Ms,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=Ce.T,i=$e.p,$e.p=2,Ce.T=null;try{for(var o=n.onRecoverableError,f=0;f<r.length;f++){var m=r[f];o(m.value,{componentStack:m.stack})}}finally{Ce.T=t,$e.p=i}}if(r=Qi,o=Zi,Zi=null,r!==null&&(Qi=null,o===null&&(o=[]),e!==null))for(m=0;m<r.length;m++)t=(0,r[m])(o),t!==void 0&&e.finished.finally(t);ca&3&&_c(),ha(n),i=n.pendingLanes,a&261930&&i&42?n===uu?ds++:(ds=0,uu=n):(ds=0,uu=null),Ps(0)}}function yg(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,qs(n)))}function _c(){return Ii!==null&&(Ii.skipTransition(),Ii=null),Jd(),eh(),nh(),th()}function th(){if(bn!==5)return!1;var e=Zt,n=Wd;Wd=0;var t=Oh(ca),a=Ce.T,r=$e.p;try{$e.p=32>t?32:t,Ce.T=null,t=Fd,Fd=null;var i=Zt,o=ca;if(bn=0,ai=Zt=null,ca=0,Ve&6)throw Error($(331));var f=Ve;if(Ve|=4,ig(i.current),tg(i,i.current,o,t),Ve=f,Ps(0,!1),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Ms,i)}catch{}return!0}finally{$e.p=r,Ce.T=a,yg(e,n)}}function Dp(e,n,t){n=qt(t,n),n=Bd(e.stateNode,n,2),e=lr(e,n,2),e!==null&&(Us(e,2),ha(e))}function Je(e,n,t){if(e.tag===3)Dp(e,e,t);else for(;n!==null;){if(n.tag===3){Dp(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ur===null||!ur.has(a))){e=qt(t,e),t=A1(2),a=lr(n,t,2),a!==null&&(R1(t,a,n,e),Us(a,2),ha(a));break}}n=n.return}}function kf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new sw;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(h0=!0,r.add(t),e=pw.bind(null,e,n,t),n.then(e,e))}function pw(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,tn===e&&(qe&t)===t&&(wn===4||wn===3&&(qe&62914560)===qe&&300>zt()-Ec?Ve&2?Vu|=t:tl(e,0):Vu|=t,el===qe&&(el=0)),ha(e)}function gg(e,n){n===0&&(n=oy()),e=ci(e,n),e!==null&&(Us(e,n),ha(e))}function vw(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),gg(e,t)}function yw(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error($(314))}a!==null&&a.delete(n),gg(e,t)}function gw(e,n){return Nh(e,n)}var al=null,Ei=null,ah=!1,Qu=!1,Pf=!1,tr=0;function ha(e){e!==Ei&&e.next===null&&(Ei===null?al=Ei=e:Ei=Ei.next=e),Qu=!0,ah||(ah=!0,xw())}function Ps(e,n){if(!Pf&&Qu){Pf=!0;do for(var t=!1,a=al;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var o=a.suspendedLanes,f=a.pingedLanes;i=(1<<31-_t(42|e)+1)-1,i&=r&~(o&~f),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Ap(a,i))}else i=qe,i=cc(a,a===tn?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||Bs(a,i)||(t=!0,Ap(a,i));a=a.next}while(t);Pf=!1}}function bw(){bg()}function bg(){Qu=ah=!1;var e=0;tr!==0&&Dw()&&(e=tr);for(var n=zt(),t=null,a=al;a!==null;){var r=a.next,i=xg(a,n);i===0?(a.next=null,t===null?al=r:t.next=r,r===null&&(Ei=t)):(t=a,(e!==0||i&3)&&(Qu=!0)),a=r}bn!==0&&bn!==5||Ps(e),tr!==0&&(tr=0)}function xg(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-_t(i),f=1<<o,m=r[o];m===-1?(!(f&t)||f&a)&&(r[o]=Hx(f,n)):m<=n&&(e.expiredLanes|=f),i&=~f}if(n=tn,t=qe,t=cc(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(We===2||We===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&bf(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||Bs(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&bf(a),Oh(t)){case 2:case 8:t=iy;break;case 32:t=Cu;break;case 268435456:t=ly;break;default:t=Cu}return a=Sg.bind(null,e),t=Nh(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&bf(a),e.callbackPriority=2,e.callbackNode=null,2}function Sg(e,n){if(bn!==0&&bn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(_c()&&e.callbackNode!==t)return null;var a=qe;return a=cc(e,e===tn?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(cg(e,a,n),xg(e,zt()),e.callbackNode!=null&&e.callbackNode===t?Sg.bind(null,e):null)}function Ap(e,n){if(_c())return null;cg(e,n,!0)}function xw(){Rw(function(){Ve&6?Nh(ry,bw):bg()})}function p0(){if(tr===0){var e=Jr;e===0&&(e=Eo,Eo<<=1,!(Eo&261888)&&(Eo=256)),tr=e}return tr}function Rp(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Wo(e)}function Sw(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=Rp((r[vt]||null).action),o=a.submitter;o&&(n=(n=o[vt]||null)?Rp(n.formAction):o.getAttribute("formAction"),n!==null&&(i=n,o=null));var f=new dc("action","action",null,a,r);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(tr!==0){var m=new FormData(r,o);Rd(t,{pending:!0,data:m,method:r.method,action:i},null,m)}}else typeof i=="function"&&(f.preventDefault(),m=new FormData(r,o),Rd(t,{pending:!0,data:m,method:r.method,action:i},i,m))},currentTarget:r}]})}}for(var Kf=0;Kf<wd.length;Kf++){var Vf=wd[Kf],ww=Vf.toLowerCase(),Tw=Vf[0].toUpperCase()+Vf.slice(1);Xt(ww,"on"+Tw)}Xt(Ry,"onAnimationEnd");Xt(My,"onAnimationIteration");Xt(By,"onAnimationStart");Xt("dblclick","onDoubleClick");Xt("focusin","onFocus");Xt("focusout","onBlur");Xt(AS,"onTransitionRun");Xt(RS,"onTransitionStart");Xt(MS,"onTransitionCancel");Xt(Uy,"onTransitionEnd");Wi("onMouseEnter",["mouseout","mouseover"]);Wi("onMouseLeave",["mouseout","mouseover"]);Wi("onPointerEnter",["pointerout","pointerover"]);Wi("onPointerLeave",["pointerout","pointerover"]);oi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));oi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));oi("onBeforeInput",["compositionend","keypress","textInput","paste"]);oi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));oi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));oi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Es="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Ew=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Es));function wg(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var o=a.length-1;0<=o;o--){var f=a[o],m=f.instance,y=f.currentTarget;if(f=f.listener,m!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=y;try{i(r)}catch(S){Nu(S)}r.currentTarget=null,i=m}else for(o=0;o<a.length;o++){if(f=a[o],m=f.instance,y=f.currentTarget,f=f.listener,m!==i&&r.isPropagationStopped())break e;i=f,r.currentTarget=y;try{i(r)}catch(S){Nu(S)}r.currentTarget=null,i=m}}}}function Be(e,n){var t=n[Nm];t===void 0&&(t=n[Nm]=new Set);var a=e+"__bubble";t.has(a)||(Tg(n,e,2,!1),t.add(a))}function $f(e,n,t){var a=0;n&&(a|=4),Tg(t,e,a,n)}var Ho="_reactListening"+Math.random().toString(36).slice(2);function v0(e){if(!e[Ho]){e[Ho]=!0,my.forEach(function(t){t!=="selectionchange"&&(Ew.has(t)||$f(t,!1,e),$f(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ho]||(n[Ho]=!0,$f("selectionchange",!1,n))}}function Tg(e,n,t,a){switch(Gg(n)){case 2:var r=v3;break;case 8:r=y3;break;default:r=T0}t=r.bind(null,n,t,e),r=void 0,!gd||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Gf(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var f=a.stateNode.containerInfo;if(f===r)break;if(o===4)for(o=a.return;o!==null;){var m=o.tag;if((m===3||m===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;f!==null;){if(o=Lr(f),o===null)return;if(m=o.tag,m===5||m===6||m===26||m===27){a=i=o;continue e}f=f.parentNode}}a=a.return}wy(function(){var y=i,S=Ah(t),T=[];e:{var x=Hy.get(e);if(x!==void 0){var w=dc,N=e;switch(e){case"keypress":if(Jo(t)===0)break e;case"keydown":case"keyup":w=oS;break;case"focusin":N="focus",w=zf;break;case"focusout":N="blur",w=zf;break;case"beforeblur":case"afterblur":w=zf;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Um;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Xx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=hS;break;case Ry:case My:case By:w=Jx;break;case Uy:w=pS;break;case"scroll":case"scrollend":w=Qx;break;case"wheel":w=yS;break;case"copy":case"cut":case"paste":w=nS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Lm;break;case"submit":w=fS;break;case"toggle":case"beforetoggle":w=bS}var M=(n&4)!==0,H=!M&&(e==="scroll"||e==="scrollend"),_=M?x!==null?x+"Capture":null:x;M=[];for(var C=y,O;C!==null;){var D=C;if(O=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||O===null||_===null||(D=vs(C,_),D!=null&&M.push(zs(C,D,O))),H)break;C=C.return}0<M.length&&(x=new w(x,N,null,t,S),T.push({event:x,listeners:M}))}}if(!(n&7)){e:{if(w=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",w&&t!==yd&&(N=t.relatedTarget||t.fromElement)&&(Lr(N)||N[ml]))break e;(x||w)&&(N=S.window===S?S:(w=S.ownerDocument)?w.defaultView||w.parentWindow:window,x?(w=t.relatedTarget||t.toElement,x=y,w=w?Lr(w):null,w!==null&&(H=Rs(w),M=w.tag,w!==H||M!==5&&M!==27&&M!==6)&&(w=null)):(x=null,w=y),x!==w&&(M=Um,D="onMouseLeave",_="onMouseEnter",C="mouse",(e==="pointerout"||e==="pointerover")&&(M=Lm,D="onPointerLeave",_="onPointerEnter",C="pointer"),H=x==null?N:Il(x),O=w==null?N:Il(w),N=new M(D,C+"leave",x,t,S),N.target=H,N.relatedTarget=O,D=null,Lr(S)===y&&(M=new M(_,C+"enter",w,t,S),M.target=O,M.relatedTarget=H,D=M),H=D,M=x&&w?id(x,w,zw):null,x!==null&&Mp(T,N,x,M,!1),w!==null&&H!==null&&Mp(T,H,w,M,!0)))}e:{if(x=y?Il(y):window,w=x.nodeName&&x.nodeName.toLowerCase(),w==="select"||w==="input"&&x.type==="file")var V=Pm;else if(km(x))if(Ny)V=jS;else{V=_S;var ne=CS}else w=x.nodeName,!w||w.toLowerCase()!=="input"||x.type!=="checkbox"&&x.type!=="radio"?y&&Dh(y.elementType)&&(V=Pm):V=NS;if(V&&(V=V(e,y))){_y(T,V,t,S);break e}ne&&ne(e,x,y)}switch(ne=y?Il(y):window,e){case"focusin":(km(ne)||ne.contentEditable==="true")&&(Di=ne,xd=y,ts=null);break;case"focusout":ts=xd=Di=null;break;case"mousedown":Sd=!0;break;case"contextmenu":case"mouseup":case"dragend":Sd=!1,Im(T,t,S);break;case"selectionchange":if(DS)break;case"keydown":case"keyup":Im(T,t,S)}var J;if(Bh)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else Oi?zy(e,t)&&(ee="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ee="onCompositionStart");ee&&(Ey&&t.locale!=="ko"&&(Oi||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&Oi&&(J=Ty()):(Fa=S,Rh="value"in Fa?Fa.value:Fa.textContent,Oi=!0)),ne=Zu(y,ee),0<ne.length&&(ee=new Hm(ee,e,null,t,S),T.push({event:ee,listeners:ne}),J?ee.data=J:(J=Cy(t),J!==null&&(ee.data=J)))),(J=SS?wS(e,t):TS(e,t))&&(ee=Zu(y,"onBeforeInput"),0<ee.length&&(ne=new Hm("onBeforeInput","beforeinput",null,t,S),T.push({event:ne,listeners:ee}),ne.data=J)),Sw(T,e,y,t,S)}wg(T,n)})}function zs(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Zu(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=vs(e,t),r!=null&&a.unshift(zs(e,r,i)),r=vs(e,n),r!=null&&a.push(zs(e,r,i))),e.tag===3)return a;e=e.return}return[]}function zw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Mp(e,n,t,a,r){for(var i=n._reactName,o=[];t!==null&&t!==a;){var f=t,m=f.alternate,y=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||y===null||(m=y,r?(y=vs(t,i),y!=null&&o.unshift(zs(t,y,m))):r||(y=vs(t,i),y!=null&&o.push(zs(t,y,m)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var Cw=/\r\n?/g,_w=/\u0000|\uFFFD/g;function Bp(e){return(typeof e=="string"?e:""+e).replace(Cw,`
`).replace(_w,"")}function Eg(e,n){return n=Bp(n),Bp(e)===n}function Fe(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||Fi(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&Fi(e,""+a);else return;break;case"className":_o(e,"class",a);break;case"tabIndex":_o(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":_o(e,t,a);break;case"style":Sy(e,a,i);return;case"data":if(n!=="object"){_o(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Wo(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Fe(e,n,"name",r.name,r,null),Fe(e,n,"formEncType",r.formEncType,r,null),Fe(e,n,"formMethod",r.formMethod,r,null),Fe(e,n,"formTarget",r.formTarget,r,null)):(Fe(e,n,"encType",r.encType,r,null),Fe(e,n,"method",r.method,r,null),Fe(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Wo(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=la);return;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error($(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error($(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Wo(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Be("beforetoggle",e),Be("toggle",e),Xo(e,"popover",a);break;case"xlinkActuate":ga(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":ga(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":ga(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":ga(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":ga(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":ga(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":ga(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":ga(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":ga(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Xo(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Gx.get(t)||t,Xo(e,t,a);else return}Ke=!0}function rh(e,n,t,a,r,i){switch(t){case"style":Sy(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error($(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error($(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")Fi(e,a);else if(typeof a=="number"||typeof a=="bigint")Fi(e,""+a);else return;break;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=la);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!py.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[vt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ke=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Xo(e,t,a)}return}Ke=!0}function Qn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",e),Be("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var o=t[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error($(137,n));default:Fe(e,n,i,o,t,null)}}r&&Fe(e,n,"srcSet",t.srcSet,t,null),a&&Fe(e,n,"src",t.src,t,null);return;case"input":Be("invalid",e);var f=i=o=r=null,m=null,y=null;for(a in t)if(t.hasOwnProperty(a)){var S=t[a];if(S!=null)switch(a){case"name":r=S;break;case"type":o=S;break;case"checked":m=S;break;case"defaultChecked":y=S;break;case"value":i=S;break;case"defaultValue":f=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error($(137,n));break;default:Fe(e,n,a,S,t,null)}}gy(e,i,f,m,y,o,r,!1);return;case"select":Be("invalid",e),a=o=i=null;for(r in t)if(t.hasOwnProperty(r)&&(f=t[r],f!=null))switch(r){case"value":i=f;break;case"defaultValue":o=f;break;case"multiple":a=f;default:Fe(e,n,r,f,t,null)}n=i,t=o,e.multiple=!!a,n!=null?ki(e,!!a,n,!1):t!=null&&ki(e,!!a,t,!0);return;case"textarea":Be("invalid",e),i=r=a=null;for(o in t)if(t.hasOwnProperty(o)&&(f=t[o],f!=null))switch(o){case"value":a=f;break;case"defaultValue":r=f;break;case"children":i=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error($(91));break;default:Fe(e,n,o,f,t,null)}xy(e,a,r,i);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Fe(e,n,m,a,t,null)}return;case"dialog":Be("beforetoggle",e),Be("toggle",e),Be("cancel",e),Be("close",e);break;case"iframe":case"object":Be("load",e);break;case"video":case"audio":for(a=0;a<Es.length;a++)Be(Es[a],e);break;case"image":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"embed":case"source":case"link":Be("error",e),Be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in t)if(t.hasOwnProperty(y)&&(a=t[y],a!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error($(137,n));default:Fe(e,n,y,a,t,null)}return;default:if(Dh(n)){for(S in t)t.hasOwnProperty(S)&&(a=t[S],a!==void 0&&rh(e,n,S,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Fe(e,n,f,a,t,null))}var Nw={};function jw(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,f=null,m=null,y=null,S=null;for(w in t){var T=t[w];if(t.hasOwnProperty(w)&&T!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":m=T;default:a.hasOwnProperty(w)||Fe(e,n,w,null,a,T)}}for(var x in a){var w=a[x];if(T=t[x],a.hasOwnProperty(x)&&(w!=null||T!=null))switch(x){case"type":w!==T&&(Ke=!0),i=w;break;case"name":w!==T&&(Ke=!0),r=w;break;case"checked":w!==T&&(Ke=!0),y=w;break;case"defaultChecked":w!==T&&(Ke=!0),S=w;break;case"value":w!==T&&(Ke=!0),o=w;break;case"defaultValue":w!==T&&(Ke=!0),f=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error($(137,n));break;default:w!==T&&Fe(e,n,x,w,a,T)}}vd(e,o,f,m,y,S,i,r);return;case"select":w=o=f=x=null;for(i in t)if(m=t[i],t.hasOwnProperty(i)&&m!=null)switch(i){case"value":break;case"multiple":w=m;default:a.hasOwnProperty(i)||Fe(e,n,i,null,a,m)}for(r in a)if(i=a[r],m=t[r],a.hasOwnProperty(r)&&(i!=null||m!=null))switch(r){case"value":i!==m&&(Ke=!0),x=i;break;case"defaultValue":i!==m&&(Ke=!0),f=i;break;case"multiple":i!==m&&(Ke=!0),o=i;default:i!==m&&Fe(e,n,r,i,a,m)}n=f,t=o,a=w,x!=null?ki(e,!!t,x,!1):!!a!=!!t&&(n!=null?ki(e,!!t,n,!0):ki(e,!!t,t?[]:"",!1));return;case"textarea":w=x=null;for(f in t)if(r=t[f],t.hasOwnProperty(f)&&r!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Fe(e,n,f,null,a,r)}for(o in a)if(r=a[o],i=t[o],a.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":r!==i&&(Ke=!0),x=r;break;case"defaultValue":r!==i&&(Ke=!0),w=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error($(91));break;default:r!==i&&Fe(e,n,o,r,a,i)}by(e,x,w);return;case"option":for(var N in t)if(x=t[N],t.hasOwnProperty(N)&&x!=null&&!a.hasOwnProperty(N))switch(N){case"selected":e.selected=!1;break;default:Fe(e,n,N,null,a,x)}for(m in a)if(x=a[m],w=t[m],a.hasOwnProperty(m)&&x!==w&&(x!=null||w!=null))switch(m){case"selected":x!==w&&(Ke=!0),e.selected=x&&typeof x!="function"&&typeof x!="symbol";break;default:Fe(e,n,m,x,a,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in t)x=t[M],t.hasOwnProperty(M)&&x!=null&&!a.hasOwnProperty(M)&&Fe(e,n,M,null,a,x);for(y in a)if(x=a[y],w=t[y],a.hasOwnProperty(y)&&x!==w&&(x!=null||w!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(x!=null)throw Error($(137,n));break;default:Fe(e,n,y,x,a,w)}return;default:if(Dh(n)){for(var H in t)x=t[H],t.hasOwnProperty(H)&&x!==void 0&&!a.hasOwnProperty(H)&&rh(e,n,H,void 0,a,x);for(S in a)x=a[S],w=t[S],!a.hasOwnProperty(S)||x===w||x===void 0&&w===void 0||rh(e,n,S,x,a,w);return}}for(var _ in t)x=t[_],t.hasOwnProperty(_)&&x!=null&&!a.hasOwnProperty(_)&&Fe(e,n,_,null,a,x);for(T in a)x=a[T],w=t[T],!a.hasOwnProperty(T)||x===w||x==null&&w==null||Fe(e,n,T,x,a,w)}function Up(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Ow(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,o=r.initiatorType,f=r.duration;if(i&&f&&Up(o)){for(o=0,f=r.responseEnd,a+=1;a<t.length;a++){var m=t[a],y=m.startTime;if(y>f)break;var S=m.transferSize,T=m.initiatorType;S&&Up(T)&&(m=m.responseEnd,o+=S*(m<f?1:(f-y)/(m-y)))}if(--a,n+=8*(i+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var ih=null,lh=null;function Cs(e){return e.nodeType===9?e:e.ownerDocument}function Hp(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zg(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Cg(e,n,t,a){return t=Cs(t).createElement(e),t[Vn]=a,t[vt]=n,Qn(t,e,n),Ln(t),t}function sh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var If=null;function Dw(){var e=window.event;return e&&e.type==="popstate"?e===If?!1:(If=e,!0):(If=null,!1)}var y0=typeof setTimeout=="function"?setTimeout:void 0,Aw=typeof clearTimeout=="function"?clearTimeout:void 0,Lp=typeof Promise=="function"?Promise:void 0,qp=typeof requestAnimationFrame=="function"?requestAnimationFrame:y0,Rw=typeof queueMicrotask=="function"?queueMicrotask:typeof Lp<"u"?function(e){return Lp.resolve(null).then(e).catch(Mw)}:y0;function Mw(e){setTimeout(function(){throw e})}function xr(e){return e==="head"}function Yp(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),ol(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Zf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Zf(t);for(var i=t.firstChild;i;){var o=i.nextSibling,f=i.nodeName;i[Hs]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=o}}else t==="body"&&Zf(e.ownerDocument.body);t=r}while(t);ol(n)}function kp(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function _g(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function Ng(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function Bw(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function oh(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return Bw(n,t,e)}function Uw(e){return e.documentElement.clientHeight}function Hw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Lw(e,n,t,a,r,i,o,f,m){var y=n.nodeType===9?n:n.ownerDocument;try{var S=y.startViewTransition({update:function(){var x=y.defaultView,w=x.navigation&&x.navigation.transition,N=y.fonts.status;a();var M=[];if(N==="loaded"&&(Uw(y),y.fonts.status==="loading"&&M.push(y.fonts.ready)),N=M.length,e!==null)for(var H=e.suspenseyImages,_=0,C=0;C<H.length;C++){var O=H[C];if(!O.complete){var D=O.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<x.innerHeight&&D.left<x.innerWidth){if(_+=Yg(O),_>du){M.length=N;break}O=new Promise(Hw.bind(O)),M.push(O)}}}if(0<M.length)return x=Promise.race([Promise.all(M),new Promise(function(V){return setTimeout(V,500)})]).then(r,r),(w?Promise.allSettled([w.finished,x]):x).then(i,i);if(r(),w)return w.finished.then(i,i);i()},types:t});y.__reactViewTransition=S;var T=[];return S.ready.then(function(){for(var x=y.documentElement.getAnimations({subtree:!0}),w=0;w<x.length;w++){var N=x[w],M=N.effect,H=M.pseudoElement;if(H!=null&&H.startsWith("::view-transition")){T.push(N),N=M.getKeyframes();for(var _=H=void 0,C=!0,O=0;O<N.length;O++){var D=N[O],V=D.width;if(H===void 0)H=V;else if(H!==V){C=!1;break}if(V=D.height,_===void 0)_=V;else if(_!==V){C=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}C&&H!==void 0&&_!==void 0&&(M.setKeyframes(N),C=getComputedStyle(M.target,M.pseudoElement),C.width!==H||C.height!==_)&&(C=N[0],C.width=H,C.height=_,C=N[N.length-1],C.width=H,C.height=_,M.setKeyframes(N))}}o()},function(x){y.__reactViewTransition===S&&(y.__reactViewTransition=null);try{if(typeof x=="object"&&x!==null)switch(x.name){case"InvalidStateError":(x.message==="View transition was skipped because document visibility state is hidden."||x.message==="Skipping view transition because document visibility state has become hidden."||x.message==="Skipping view transition because viewport size changed."||x.message==="Transition was aborted because of invalid state")&&(x=null)}x!==null&&m(x)}finally{a(),r(),o()}}),S.finished.finally(function(){for(var x=0;x<T.length;x++)T[x].cancel();y.__reactViewTransition===S&&(y.__reactViewTransition=null),f()}),S}catch{return a(),r(),o(),null}}function qr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}qr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:an({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};qr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};qr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function jg(e){return{name:e,group:new qr("group",e),imagePair:new qr("image-pair",e),old:new qr("old",e),new:new qr("new",e)}}function Ot(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ot.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(Og(i,e,n,t)===-1){var o=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(r=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=rl(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:r}),pt(this._fragmentFiber.child,!1,qw,e,f,a)}this._eventListeners=i}};function qw(e,n,t,a){return An(e).addEventListener(n,t,a),!1}Ot.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=Og(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=rl(r.optionsOrUseCapture),pt(this._fragmentFiber.child,!1,Yw,e,t,r),a.splice(n,1),i!==null&&i()}};function Yw(e,n,t,a){return An(e).removeEventListener(n,t,a),!1}function rl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Pp(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Og(e,n,t,a){if(e.length===0)return-1;a=Pp(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&Pp(i.optionsOrUseCapture)===a)return r}return-1}Ot.prototype.dispatchEvent=function(e){var n=si(this._fragmentFiber);if(n===null)return!0;n=An(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,rl(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,rl(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Ot.prototype.focus=function(e){pt(this._fragmentFiber.child,!0,Dg,e,void 0,void 0)};function Dg(e,n){return e.tag===6?!1:(e=An(e),Fw(e,n))}Ot.prototype.focusLast=function(e){var n=[];pt(this._fragmentFiber.child,!0,g0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!Dg(n[t],e);t--);};function g0(e,n){return n.push(e),!1}Ot.prototype.blur=function(){var e=si(this._fragmentFiber);e!==null&&(e=An(e),e=Cs(e).activeElement,e!==null&&pt(this._fragmentFiber.child,!1,kw,e,void 0,void 0))};function kw(e,n){return e.tag===6?!1:(e=An(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ot.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),pt(this._fragmentFiber.child,!1,Pw,e,void 0,void 0)};function Pw(e,n){return e.tag===6||(e=An(e),n.observe(e)),!1}Ot.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),pt(this._fragmentFiber.child,!1,Kw,e,void 0,void 0);for(var t=n=0;t<Qt.length;t++){var a=Qt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):Qt[n++]=a}Qt.length=n}};function Kw(e,n){return e.tag===6||(e=An(e),n.unobserve(e)),!1}var Qt=[],Qf=!1;function Vw(e,n,t){Qt.push({fragmentInstance:e,observer:n,instance:t}),Qf||(Qf=!0,Jw(function(){Qf=!1;var a=Qt;Qt=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Ot.prototype.getClientRects=function(){var e=[];return pt(this._fragmentFiber.child,!1,$w,e,void 0,void 0),e};function $w(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=An(e),n.push.apply(n,e.getClientRects());return!1}Ot.prototype.getRootNode=function(e){var n=si(this._fragmentFiber);return n===null?this:An(n).getRootNode(e)};Ot.prototype.compareDocumentPosition=function(e){var n=si(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];pt(this._fragmentFiber.child,!1,g0,t,void 0,void 0);var a=An(n);if(t.length===0){if(t=a,wm(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=ey(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=An(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=An(t[0]),r=An(t[t.length-1]);var i=wm(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),f=r.compareDocumentPosition(e),m=o&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Gw(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Gw(e,n,t,a,r){var i=Lr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=si(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=id(t,i,Tm),n===null?n=!1:(pt(n,!0,xx,i,t),i=Ci,Ci=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=id(a,i,Tm),n===null?n=!1:(pt(n,!0,Sx,i,a),i=Ci,rd=Ci=null,n=i!==null)),n):!1}function Kp(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ot.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error($(566));var n=[];pt(this._fragmentFiber.child,!1,g0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=ey(this._fragmentFiber);if(a=t?a[1]||a[0]||si(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=An(a),Kp(e,t);return}if(a=An(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=An(r),Kp(r,t)):An(r).scrollIntoView(e),a+=t?-1:1}};function Iw(e,n){return e=An(e),Ag(e,n),!1}function Ag(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function Rg(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,rl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var o=0,f=0;f<Qt.length;f++){var m=Qt[f];(m.fragmentInstance!==n||m.observer!==i||m.instance!==e)&&(Qt[o++]=m)}Qt.length=o,i.observe(e)}),Ag(e,n))}function Qw(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,rl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?Vw(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function uh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":uh(t),fc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function Zw(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Hs])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=kt(e.nextSibling),e===null)break}return null}function Xw(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=kt(e.nextSibling),e===null))return null;return e}function Mg(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=kt(e.nextSibling),e===null))return null;return e}function ch(e){return e.data==="$?"||e.data==="$~"}function b0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ww(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function kt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var fh=null;function Vp(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return kt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function $p(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function Fw(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function Jw(e){qp(function(){qp(function(n){return e(n)})})}function Bg(e,n,t){switch(n=Cs(t),e){case"html":if(e=n.documentElement,!e)throw Error($(452));return e;case"head":if(e=n.head,!e)throw Error($(453));return e;case"body":if(e=n.body,!e)throw Error($(454));return e;default:throw Error($(451))}}function Ug(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Fe(e,n,a,null,Nw,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===la&&(e.onclick=null),fc(e)}function Zf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);fc(e)}var Pt=new Map,Gp=new Set;function _s(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=$e.d;$e.d={f:e3,r:n3,D:t3,C:a3,L:r3,m:i3,X:s3,S:l3,M:o3};function e3(){var e=Ra.f(),n=zc();return e||n}function n3(e){var n=pl(e);n!==null&&n.tag===5&&n.type==="form"?S1(n):Ra.r(e)}var bl=typeof document>"u"?null:document;function Hg(e,n,t){var a=bl;if(a&&typeof n=="string"&&n){var r=Lt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Gp.has(r)||(Gp.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Qn(n,"link",e),Ln(n),a.head.appendChild(n)))}}function t3(e){Ra.D(e),Hg("dns-prefetch",e,null)}function a3(e,n){Ra.C(e,n),Hg("preconnect",e,n)}function r3(e,n,t){Ra.L(e,n,t);var a=bl;if(a&&e&&n){var r='link[rel="preload"][as="'+Lt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Lt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Lt(t.imageSizes)+'"]')):r+='[href="'+Lt(e)+'"]';var i=r;switch(n){case"style":i=il(e);break;case"script":i=xl(e)}if(!(Pt.has(i)||(e=an({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Pt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(Ks(i))||n==="script"&&a.querySelector(Vs(i))))){var o=a.createElement("link");Qn(o,"link",e),n==="style"&&(o[_u]=!0,o.onload=o.onerror=function(){hy(o)}),Ln(o),a.head.appendChild(o)}}}function i3(e,n){Ra.m(e,n);var t=bl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Lt(a)+'"][href="'+Lt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=xl(e)}if(!Pt.has(i)&&(e=an({rel:"modulepreload",href:e},n),Pt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Vs(i)))return}a=t.createElement("link"),Qn(a,"link",e),Ln(a),t.head.appendChild(a)}}}function l3(e,n,t){Ra.S(e,n,t);var a=bl;if(a&&e){var r=Yi(a).hoistableStyles,i=il(e);n=n||"default";var o=r.get(i);if(!o){var f={loading:0,preload:null};if(o=a.querySelector(Ks(i)))f.loading=5;else{e=an({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Pt.get(i))&&x0(e,t);var m=o=a.createElement("link");Ln(m),Qn(m,"link",e),m._p=new Promise(function(y,S){m.onload=y,m.onerror=S}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,cu(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:f},r.set(i,o)}}}function s3(e,n){Ra.X(e,n);var t=bl;if(t&&e){var a=Yi(t).hoistableScripts,r=xl(e),i=a.get(r);i||(i=t.querySelector(Vs(r)),i||(e=an({src:e,async:!0},n),(n=Pt.get(r))&&S0(e,n),i=t.createElement("script"),Ln(i),Qn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function o3(e,n){Ra.M(e,n);var t=bl;if(t&&e){var a=Yi(t).hoistableScripts,r=xl(e),i=a.get(r);i||(i=t.querySelector(Vs(r)),i||(e=an({src:e,async:!0,type:"module"},n),(n=Pt.get(r))&&S0(e,n),i=t.createElement("script"),Ln(i),Qn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Ip(e,n,t,a){var r=(r=ar.current)?_s(r):null;if(!r)throw Error($(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=il(t.href),n=Yi(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=il(t.href);var i=Yi(r).hoistableStyles,o=i.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=r.querySelector(Ks(e)))?i._p||(o.instance=i,o.state.loading=5):(i=Pt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Pt.set(e,i)),u3(r,e,i,o.state))),n&&a===null)throw Error($(528,""));return o}if(n&&a!==null)throw Error($(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=xl(t),n=Yi(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error($(444,e))}}function il(e){return'href="'+Lt(e)+'"'}function Ks(e){return'link[rel="stylesheet"]['+e+"]"}function Lg(e){return an({},e,{"data-precedence":e.precedence,precedence:null})}function u3(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[_u]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[_u]=!0,n.onload=n.onerror=hy.bind(null,n),Qn(n,"link",t),Ln(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function xl(e){return'[src="'+Lt(e)+'"]'}function Vs(e){return"script[async]"+e}function Qp(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Lt(t.href)+'"]');if(a)return n.instance=a,Ln(a),a;var r=an({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Ln(a),Qn(a,"style",r),cu(a,t.precedence,e),n.instance=a;case"stylesheet":r=il(t.href);var i=e.querySelector(Ks(r));if(i)return n.state.loading|=4,n.instance=i,Ln(i),i;a=Lg(t),(r=Pt.get(r))&&x0(a,r),i=(e.ownerDocument||e).createElement("link"),Ln(i);var o=i;return o._p=new Promise(function(f,m){o.onload=f,o.onerror=m}),Qn(i,"link",a),n.state.loading|=4,cu(i,t.precedence,e),n.instance=i;case"script":return i=xl(t.src),(r=e.querySelector(Vs(i)))?(n.instance=r,Ln(r),r):(a=t,(r=Pt.get(i))&&(a=an({},t),S0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Ln(r),Qn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error($(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,cu(a,t.precedence,e));return n.instance}function cu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,o=0;o<a.length;o++){var f=a[o];if(f.dataset.precedence===n)i=f;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function x0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function S0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var fu=null;function Zp(e,n,t){if(fu===null){var a=new Map,r=fu=new Map;r.set(t,a)}else r=fu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[Hs]||i[Vn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(n)||"";o=e+o;var f=a.get(o);f?f.push(i):a.set(o,[i])}}return a}function dh(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function c3(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Xp(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function qg(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function Yg(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Wp(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=Yg(n),e.suspenseyImages.push(n)),e=h3.bind(e),n.decode().then(e,e))}function f3(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=il(a.href),i=n.querySelector(Ks(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Ns.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Ln(i);return}i=n.ownerDocument||n,a=Lg(a),(r=Pt.get(r))&&x0(a,r),i=i.createElement("link"),Ln(i);var o=i;o._p=new Promise(function(f,m){o.onload=f,o.onerror=m}),Qn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=Ns.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var du=0;function d3(e,n){return e.stylesheets&&e.count===0&&hu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&hu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&du===0&&(du=62500*Ow());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&hu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>du?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function kg(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)hu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Ns(){this.count--,kg(this)}function h3(){this.imgCount--,kg(this)}var Xu=null;function hu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Xu=new Map,n.forEach(m3,e),Xu=null,Ns.call(e))}function m3(e,n){if(!(n.state.loading&4)){var t=Xu.get(e);if(t)var a=t.get(null);else{t=new Map,Xu.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}r=n.instance,o=r.getAttribute("data-precedence"),i=t.get(o)||a,i===a&&t.set(null,r),t.set(o,r),this.count++,a=Ns.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var ll={$$typeof:ia,Provider:null,Consumer:null,_currentValue:Pr,_currentValue2:Pr,_threadCount:0};function p3(e,n,t,a,r,i,o,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xf(0),this.hiddenUpdates=xf(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function Pg(e,n,t,a,r,i,o,f,m,y,S,T){return e=new p3(e,n,t,o,m,y,S,T,f),n=1,i===!0&&(n|=24),i=ht(3,null,null,n),e.current=i,i.stateNode=e,n=kh(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},Vh(i),e}function Kg(e){return e?(e=Mi,e):Mi}function Vg(e,n,t,a,r,i){r=Kg(r),a.context===null?a.context=r:a.pendingContext=r,a=ir(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=lr(e,a,n),t!==null&&(mt(t,e,n),rs(t,e,n))}function Fp(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function w0(e,n){Fp(e,n),(e=e.alternate)&&Fp(e,n)}function $g(e){if(e.tag===13||e.tag===31){var n=ci(e,67108864);n!==null&&mt(n,e,67108864),w0(e,67108864)}}function Jp(e){if(e.tag===13||e.tag===31){var n=Nt();n=jh(n);var t=ci(e,n);t!==null&&mt(t,e,n),w0(e,n)}}var sl=!0;function v3(e,n,t,a){var r=Ce.T;Ce.T=null;var i=$e.p;try{$e.p=2,T0(e,n,t,a)}finally{$e.p=i,Ce.T=r}}function y3(e,n,t,a){var r=Ce.T;Ce.T=null;var i=$e.p;try{$e.p=8,T0(e,n,t,a)}finally{$e.p=i,Ce.T=r}}function T0(e,n,t,a){if(sl){var r=hh(a);if(r===null)Gf(e,n,a,Wu,t),ev(e,a);else if(b3(r,e,n,t,a))a.stopPropagation();else if(ev(e,a),n&4&&-1<g3.indexOf(e)){for(;r!==null;){var i=pl(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Br(i.pendingLanes);if(o!==0){var f=i;for(f.pendingLanes|=2,f.entangledLanes|=2;o;){var m=1<<31-_t(o);f.entanglements[1]|=m,o&=~m}ha(i),!(Ve&6)&&($u=zt()+500,Ps(0))}}break;case 31:case 13:f=ci(i,2),f!==null&&mt(f,i,2),zc(),w0(i,2)}if(i=hh(a),i===null&&Gf(e,n,a,Wu,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Gf(e,n,a,null,t)}}function hh(e){return e=Ah(e),E0(e)}var Wu=null;function E0(e){if(Wu=null,e=Lr(e),e!==null){var n=Rs(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Wv(n),e!==null)return e;e=null}else if(t===31){if(e=Fv(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Wu=e,null}function Gg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ox()){case ry:return 2;case iy:return 8;case Cu:case Dx:return 32;case ly:return 268435456;default:return 32}default:return 32}}var mh=!1,cr=null,fr=null,dr=null,js=new Map,Os=new Map,Za=[],g3="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ev(e,n){switch(e){case"focusin":case"focusout":cr=null;break;case"dragenter":case"dragleave":fr=null;break;case"mouseover":case"mouseout":dr=null;break;case"pointerover":case"pointerout":js.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Os.delete(n.pointerId)}}function ql(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=pl(n),n!==null&&$g(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function b3(e,n,t,a,r){switch(n){case"focusin":return cr=ql(cr,e,n,t,a,r),!0;case"dragenter":return fr=ql(fr,e,n,t,a,r),!0;case"mouseover":return dr=ql(dr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return js.set(i,ql(js.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,Os.set(i,ql(Os.get(i)||null,e,n,t,a,r)),!0}return!1}function Ig(e){var n=Lr(e.target);if(n!==null){var t=Rs(n);if(t!==null){if(n=t.tag,n===13){if(n=Wv(t),n!==null){e.blockedOn=n,_m(e.priority,function(){Jp(t)});return}}else if(n===31){if(n=Fv(t),n!==null){e.blockedOn=n,_m(e.priority,function(){Jp(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function mu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=hh(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);yd=a,t.target.dispatchEvent(a),yd=null}else return n=pl(t),n!==null&&$g(n),e.blockedOn=t,!1;n.shift()}return!0}function nv(e,n,t){mu(e)&&t.delete(n)}function x3(){mh=!1,cr!==null&&mu(cr)&&(cr=null),fr!==null&&mu(fr)&&(fr=null),dr!==null&&mu(dr)&&(dr=null),js.forEach(nv),Os.forEach(nv)}function Lo(e,n){e.blockedOn===n&&(e.blockedOn=null,mh||(mh=!0,Rn.unstable_scheduleCallback(Rn.unstable_NormalPriority,x3)))}var qo=null;function tv(e){qo!==e&&(qo=e,Rn.unstable_scheduleCallback(Rn.unstable_NormalPriority,function(){qo===e&&(qo=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(E0(a||t)===null)continue;break}var i=pl(t);i!==null&&(e.splice(n,3),n-=3,Rd(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function ol(e){function n(m){return Lo(m,e)}cr!==null&&Lo(cr,e),fr!==null&&Lo(fr,e),dr!==null&&Lo(dr,e),js.forEach(n),Os.forEach(n);for(var t=0;t<Za.length;t++){var a=Za[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Za.length&&(t=Za[0],t.blockedOn===null);)Ig(t),t.blockedOn===null&&Za.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],o=r[vt]||null;if(typeof i=="function")o||tv(t);else if(o){var f=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[vt]||null)f=o.formAction;else if(E0(r)!==null)continue}else f=o.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),tv(t)}}}function Qg(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function z0(e){this._internalRoot=e}Nc.prototype.render=z0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error($(409));var t=n.current,a=Nt();Vg(t,a,e,n,null,null)};Nc.prototype.unmount=z0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Vg(e.current,2,null,e,null,null),zc(),n[ml]=null}};function Nc(e){this._internalRoot=e}Nc.prototype.unstable_scheduleHydration=function(e){if(e){var n=dy();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Za.length&&n!==0&&n<Za[t].priority;t++);Za.splice(t,0,e),t===0&&Ig(e)}};var av=Zv.version;if(av!=="19.3.1")throw Error($(527,av,"19.3.1"));$e.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error($(188)):(e=Object.keys(e).join(","),Error($(268,e)));return e=bx(n),e=e!==null?Jv(e):null,e=e===null?null:e.stateNode,e};var S3={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ce,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yo.isDisabled&&Yo.supportsFiber)try{Ms=Yo.inject(S3),Ct=Yo}catch{}}oc.createRoot=function(e,n){if(!Xv(e))throw Error($(299));var t=!1,a="",r=j1,i=O1,o=D1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=Pg(e,1,!1,null,null,t,a,null,r,i,o,Qg),e[ml]=n.current,v0(e),new z0(n)};oc.hydrateRoot=function(e,n,t){if(!Xv(e))throw Error($(299));var a=!1,r="",i=j1,o=O1,f=D1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=Pg(e,1,!0,n,t??null,a,r,m,i,o,f,Qg),n.context=Kg(null),t=n.current,a=Nt(),a=jh(a),r=ir(a),r.callback=null,lr(t,r,a),t=a,n.current.lanes=t,Us(n,t),ha(n),e[ml]=n.current,v0(e),new Nc(n)};oc.version="19.3.1";function Zg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Zg)}catch(e){console.error(e)}}Zg(),Kv.exports=oc;var w3=Kv.exports;const T3={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},E3="--accent",z3=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function C3(e){return typeof e=="string"&&z3.test(e.trim())}function _3(e,n){var a;const t="documentElement"in n?n.documentElement:n;C3(e.accentColor)&&t.style.setProperty(E3,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const le=(e,n)=>({zh:e,en:n}),N3=[1,2,3],j3=["mainProduct","service","thirdParty"],O3=[2,3,4,5],D3=[1,2,3,4,5],A3=[1,2,3,4,5],R3=["q1","q2","q3","q4","y2","y3","y4","y5"],rv={mainProduct:le("主產品","Main product"),service:le("服務","Service"),thirdParty:le("第三方產品","Third-party product")},M3=[-.5,.5],B3=[0,.6],Fu=[0,1],Xg=[0,1e6],iv=[0,1e8],U3=[0,1e5],H3=1,L3=10,q3=[1,50],Y3=0,k3=.5,P3=.1,Wg={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},Fg={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},K3=["E","F","G","H"],V3=["I","J","K","L","M"],$3=["H","I","J","K","L"],G3=["H","I","J","K","L","M","N","O"],ko={q1:le("第 1 年 Q1","Y1 Q1"),q2:le("第 1 年 Q2","Y1 Q2"),q3:le("第 1 年 Q3","Y1 Q3"),q4:le("第 1 年 Q4","Y1 Q4"),y2:le("第 2 年","Year 2"),y3:le("第 3 年","Year 3"),y4:le("第 4 年","Year 4"),y5:le("第 5 年","Year 5")},I3={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function Q3(e){const n=I3[e.id];return n===void 0?e:{...e,anchor:n}}const Ir=()=>({id:"range01",level:"error",message:le("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),Z3=()=>({id:"priceChangeRange",level:"error",message:le("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),X3=()=>({id:"termInteger",level:"error",message:le("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),W3=e=>({id:"renewalVsPrice",level:"warning",message:le("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${k3} && plan[${JSON.stringify(e)}] > ${P3}`}),F3=e=>({id:"marginJump",level:"warning",message:le("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),hs={source:"待補來源",asOf:"unverified"},J3=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...hs},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...hs},{segment:"消費硬體回購",range:[.15,.4],...hs}],eT=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...hs}]},nT=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...hs}],ul=e=>le(`收入流 ${e}`,`Stream ${e}`),tT=(e,n)=>le(`收入流 ${e}：${rv[n].zh}`,`Stream ${e}: ${rv[n].en}`);function aT(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:le(`${ul(e).zh}名稱`,`${ul(e).en} name`),question:le("這條收入流叫什麼名字？","What is this revenue stream called?"),why:le("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Wg[e].name}`,repeat:"stream"}}function rT(e,n,t){const a=`product.stream.${e}.element.${n}`,r=tT(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:le(`${r.zh}單價`,`${r.en} price`),question:le("一份合約賣多少錢？","What does one contract sell for?"),why:le("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},o=O3.map((T,x)=>({id:`${a}.priceChange.${T}`,session:1,unit:"percent",label:le(`${r.zh} 第 ${T} 年調價`,`${r.en} price change, year ${T}`),question:le(`第 ${T} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${T}, up or down?`),why:le("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:M3,...T===2?{benchmarks:nT()}:{},sanityRules:[Z3()],leverage:"low",source:`T1!${K3[x]}${t}`,repeat:"year"})),f=D3.map((T,x)=>{const w=`${a}.grossMargin.${T}`,N=T>1?`${a}.grossMargin.${T-1}`:void 0;return{id:w,session:1,unit:"percent",label:le(`${r.zh} 第 ${T} 年毛利率`,`${r.en} gross margin, year ${T}`),question:le(`第 ${T} 年，每賣 100 元能留下幾元毛利？`,`In year ${T}, of every 100 you sell, how much is gross profit?`),why:le("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Fu,...T===1?{benchmarks:eT(n)}:{},sanityRules:N===void 0?[Ir()]:[Ir(),F3(N)],leverage:"high",source:`T1!${V3[x]}${t}`,repeat:"year"}}),m=(T,x,w,N,M,H)=>({id:`${a}.${T}`,session:1,unit:"percent",label:le(`${r.zh} ${w}`,`${r.en} ${N}`),question:M,why:H,affects:["revenue","grossProfit"],default:0,validRange:Fu,sanityRules:[Ir()],leverage:"medium",source:`T1!${x}${t}`,repeat:"element"}),y={id:`${a}.contractTerm`,session:1,unit:"months",label:le(`${r.zh} 合約期`,`${r.en} contract term`),question:le("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:le("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:H3,sanityRules:[X3()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function S(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",le("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),le("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",le("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),le("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",le("門市賣你的產品，抽多少比例？","What share does a store take?"),le("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...o,...f,y,...S()]}function iT(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:le(`${ul(e).zh} 回購率`,`${ul(e).en} renewal rate`),question:le("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:le("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:Y3,benchmarks:J3(),sanityRules:[Ir(),W3(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function lT(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:le(`${ul(e).zh} 流失率`,`${ul(e).en} churn rate`),question:le("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:le("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:B3,sanityRules:[Ir()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function sT(e){const n=Wg[e];return[aT(e),...j3.flatMap(t=>rT(e,t,n.elements[t])),iT(e,n.elements.mainProduct),lT(e)]}function oT(){const e={id:"product.capex.method",session:1,unit:"enum",label:le("資本支出算法","Capex method"),question:le("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:le("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:le("資本支出最低金額","Capex floor"),question:le("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:le("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:iv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:le("資本支出佔營收比例","Capex share of revenue"),question:le("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:le("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Fu,sanityRules:[Ir()],leverage:"low",source:"T1!F36"},a=A3.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:le(`第 ${r} 年資本支出（自己填）`,`Capex you enter, year ${r}`),question:le(`第 ${r} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${r}?`),why:le("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:iv,leverage:"low",source:`T1!${$3[i]}37`,repeat:"year"}));return[e,n,t,...a]}function uT(e,n,t){const a=Fg[e],r=`product.${e}.role.${n}`,i=le(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),o={id:`${r}.name`,session:1,unit:"text",label:le(`${i.zh}名稱`,`${i.en} name`),question:le("這個職位叫什麼名字？","What is this role called?"),why:le("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:le(`${i.zh}月薪`,`${i.en} monthly salary`),question:le("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:le("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Xg,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:le(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:le("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:le("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Fu,sanityRules:[Ir()],leverage:"low",source:`T1!F${t}`,repeat:"role"},y={id:`${r}.manualFlag`,session:1,unit:"enum",label:le(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:le("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:le("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},S=R3.map((T,x)=>({id:`${r}.headcount.${T}`,session:1,unit:"count",label:le(`${i.zh}人數（${ko[T].zh}）`,`${i.en} headcount (${ko[T].en})`),question:le(`${ko[T].zh}這一期的起始人數是多少？`,`How many people do you start ${ko[T].en} with?`),why:le("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:U3,leverage:"low",source:`T1!${G3[x]}${t}`,repeat:"period"}));return[o,f,m,y,...S]}function lv(e){const n=Fg[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:le(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:le("主管每一個月要付多少錢？","What does a manager cost per month?"),why:le("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Xg,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:le(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:le("一個主管最多帶多少人？","How many people can one manager lead?"),why:le("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:L3,validRange:q3,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>uT(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}const cT=[...N3.flatMap(sT),...oT(),...lv("dev"),...lv("support")].map(Q3),C0=["q1","q2","q3","q4","y2","y3","y4","y5"],fT={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},Jg={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},_0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},N0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},dT={1:0,2:25,3:50},aa={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},hT={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function mT(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const pT={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},j0=[0,1e4],vT=[0,1e3],e2=[0,1e6],yT=[0,1e5],sv=[0,1e8],gT=[1,100],bT=[0,1],xT=10,ST=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],wT=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:ST},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],TT="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function ET(){const e=[];for(const n of[1,2,3])for(const t of wT)for(const a of C0){const r=t.id==="direct.local.unitsPerHC",i=[aa];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(hT),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(mT(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${_0[a]}）`,en:`${t.labelEn} (${N0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?j0:vT,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${fT[a]}${t.row+dT[n]}`,repeat:TT})}return e}const zT=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],n2="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function CT(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:n2}}function _T(){const e=[];for(const n of zT){const t=CT();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:e2,sanityRules:[aa],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:xT,validRange:gT,sanityRules:[aa],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of C0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${_0[a]}）`,en:`${n.roleEn} headcount (${N0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:j0,sanityRules:[aa],source:`T2!${Jg[a]}${n.row}`,repeat:n2})}return e}const NT=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],jT={1:"K",2:"L",3:"M",4:"N",5:"O"};function OT(){const e=[];for(const n of NT){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:e2,sanityRules:[aa],source:`T2!D${n.row}`});for(const t of C0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${_0[t]}）`,en:`${n.roleEn} headcount (${N0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:j0,sanityRules:[aa],source:`T2!${Jg[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:sv,sanityRules:[aa],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:bT,sanityRules:[aa,pT],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:sv,sanityRules:[aa],source:`T2!${jT[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:yT,sanityRules:[aa],source:"T2!D117"}),e}const DT=[...ET(),..._T(),...OT()],cl=[0,1],ri=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),AT="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",RT=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:AT}),MT=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:cl,sanityRules:[ri()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:cl,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[ri(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],BT=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],UT=BT.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:cl,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[ri(),RT()],leverage:"high",source:`T3!${e.cell}`})),t2=[1,2,3,4,5],a2=["D","E","F","G","H"],HT=t2.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:cl,sanityRules:[ri()],leverage:"low",source:`T3!${a2[n]}18`,repeat:"y=1..5"})),LT=t2.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:cl,sanityRules:[ri(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${a2[n]}19`,repeat:"y=1..5"})),qT=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:cl,sanityRules:[ri()],leverage:"high",source:"T3!D13"},...UT,...HT,...LT],O0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],YT=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],jc=[];O0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;jc.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});O0.forEach(({row:e},n)=>{const t=n+1;jc.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});O0.forEach(({row:e},n)=>{const t=n+1;YT.forEach(a=>{jc.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const kT=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[ri()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],PT=[...MT,...qT,...jc,...kT],$s=[...cT,...DT,...PT];function KT(e){return $s.find(n=>n.id===e)}function ov(e){return $s.filter(n=>n.session===e)}var r2={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(pm,function(){var t=function(l,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(c,d){c.__proto__=d}||function(c,d){for(var h in d)Object.prototype.hasOwnProperty.call(d,h)&&(c[h]=d[h])},t(l,s)};function a(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(l,s);function c(){this.constructor=l}l.prototype=s===null?Object.create(s):(c.prototype=s.prototype,new c)}var r=function(){return r=Object.assign||function(s){for(var c,d=1,h=arguments.length;d<h;d++){c=arguments[d];for(var p in c)Object.prototype.hasOwnProperty.call(c,p)&&(s[p]=c[p])}return s},r.apply(this,arguments)};function i(l,s,c){for(var d=0,h=s.length,p;d<h;d++)(p||!(d in s))&&(p||(p=Array.prototype.slice.call(s,0,d)),p[d]=s[d]);return l.concat(p||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var o=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:pm,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!o.Promise&&(o.Promise=Promise);function y(l,s){return typeof s!="object"||f(s).forEach(function(c){l[c]=s[c]}),l}var S=Object.getPrototypeOf,T={}.hasOwnProperty;function x(l,s){return T.call(l,s)}function w(l,s){typeof s=="function"&&(s=s(S(l))),(typeof Reflect>"u"?f:Reflect.ownKeys)(s).forEach(function(c){M(l,c,s[c])})}var N=Object.defineProperty;function M(l,s,c,d){N(l,s,y(c&&x(c,"get")&&typeof c.get=="function"?{get:c.get,set:c.set,configurable:!0}:{value:c,configurable:!0,writable:!0},d))}function H(l){return{from:function(s){return l.prototype=Object.create(s.prototype),M(l.prototype,"constructor",l),{extend:w.bind(null,l.prototype)}}}}var _=Object.getOwnPropertyDescriptor;function C(l,s){var c=_(l,s),d;return c||(d=S(l))&&C(d,s)}var O=[].slice;function D(l,s,c){return O.call(l,s,c)}function V(l,s){return s(l)}function ne(l){if(!l)throw new Error("Assertion Failed")}function J(l){o.setImmediate?setImmediate(l):setTimeout(l,0)}function ee(l,s){return l.reduce(function(c,d,h){var p=s(d,h);return p&&(c[p[0]]=p[1]),c},{})}function ve(l,s){if(typeof s=="string"&&x(l,s))return l[s];if(!s)return l;if(typeof s!="string"){for(var c=[],d=0,h=s.length;d<h;++d){var p=ve(l,s[d]);c.push(p)}return c}var b=s.indexOf(".");if(b!==-1){var E=l[s.substr(0,b)];return E==null?void 0:ve(E,s.substr(b+1))}}function he(l,s,c){if(!(!l||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof s!="string"&&"length"in s){ne(typeof c!="string"&&"length"in c);for(var d=0,h=s.length;d<h;++d)he(l,s[d],c[d])}else{var p=s.indexOf(".");if(p!==-1){var b=s.substr(0,p),E=s.substr(p+1);if(E==="")c===void 0?m(l)&&!isNaN(parseInt(b))?l.splice(b,1):delete l[b]:l[b]=c;else{var z=l[b];if(!z||!x(l,b)){if(c===void 0)return;z=l[b]={}}he(z,E,c)}}else c===void 0?m(l)&&!isNaN(parseInt(s))?l.splice(s,1):delete l[s]:l[s]=c}}function Ae(l,s){typeof s=="string"?he(l,s,void 0):"length"in s&&[].map.call(s,function(c){he(l,c,void 0)})}function Re(l){var s={};for(var c in l)x(l,c)&&(s[c]=l[c]);return s}var He=[].concat;function Ie(l){return He.apply([],l)}var fn="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Ie([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(s){return s+l+"Array"})}))).filter(function(l){return o[l]}),ae=new Set(fn.map(function(l){return o[l]}));function X(l){var s={};for(var c in l)if(x(l,c)){var d=l[c];s[c]=!d||typeof d!="object"||ae.has(d.constructor)?d:X(d)}return s}var W=null;function pe(l){W=new WeakMap;var s=I(l);return W=null,s}function I(l){if(!l||typeof l!="object")return l;var s=W.get(l);if(s)return s;if(m(l)){s=[],W.set(l,s);for(var c=0,d=l.length;c<d;++c)s.push(I(l[c]))}else if(ae.has(l.constructor))s=l;else{var h=S(l);s=h===Object.prototype?{}:Object.create(h),W.set(l,s);for(var p in l)x(l,p)&&(s[p]=I(l[p]))}return s}var re={}.toString;function Pe(l){return re.call(l).slice(8,-1)}var Ye=typeof Symbol<"u"?Symbol.iterator:"@@iterator",dn=typeof Ye=="symbol"?function(l){var s;return l!=null&&(s=l[Ye])&&s.apply(l)}:function(){return null};function Qe(l,s){var c=l.indexOf(s);return c>=0&&l.splice(c,1),c>=0}var Yn={};function Ze(l){var s,c,d,h;if(arguments.length===1){if(m(l))return l.slice();if(this===Yn&&typeof l=="string")return[l];if(h=dn(l)){for(c=[];d=h.next(),!d.done;)c.push(d.value);return c}if(l==null)return[l];if(s=l.length,typeof s=="number"){for(c=new Array(s);s--;)c[s]=l[s];return c}return[l]}for(s=arguments.length,c=new Array(s);s--;)c[s]=arguments[s];return c}var Mn=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},et=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],ie=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],hn=et.concat(ie),oe={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function xn(l,s){this.name=l,this.message=s}H(xn).from(Error).extend({toString:function(){return this.name+": "+this.message}});function me(l,s){return l+". Errors: "+Object.keys(s).map(function(c){return s[c].toString()}).filter(function(c,d,h){return h.indexOf(c)===d}).join(`
`)}function Te(l,s,c,d){this.failures=s,this.failedKeys=d,this.successCount=c,this.message=me(l,s)}H(Te).from(xn);function Me(l,s){this.name="BulkError",this.failures=Object.keys(s).map(function(c){return s[c]}),this.failuresByPos=s,this.message=me(l,this.failures)}H(Me).from(xn);var Nn=hn.reduce(function(l,s){return l[s]=s+"Error",l},{}),nt=xn,ye=hn.reduce(function(l,s){var c=s+"Error";function d(h,p){this.name=c,h?typeof h=="string"?(this.message="".concat(h).concat(p?`
 `+p:""),this.inner=p||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=oe[s]||c,this.inner=null)}return H(d).from(nt),l[s]=d,l},{});ye.Syntax=SyntaxError,ye.Type=TypeError,ye.Range=RangeError;var Wt=ie.reduce(function(l,s){return l[s+"Error"]=ye[s],l},{});function ma(l,s){if(!l||l instanceof xn||l instanceof TypeError||l instanceof SyntaxError||!l.name||!Wt[l.name])return l;var c=new Wt[l.name](s||l.message,l);return"stack"in l&&M(c,"stack",{get:function(){return this.inner.stack}}),c}var Ma=hn.reduce(function(l,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(l[s+"Error"]=ye[s]),l},{});Ma.ModifyError=Te,Ma.DexieError=xn,Ma.BulkError=Me;function te(){}function Ee(l){return l}function yn(l,s){return l==null||l===Ee?s:function(c){return s(l(c))}}function L(l,s){return function(){l.apply(this,arguments),s.apply(this,arguments)}}function fe(l,s){return l===te?s:function(){var c=l.apply(this,arguments);c!==void 0&&(arguments[0]=c);var d=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var p=s.apply(this,arguments);return d&&(this.onsuccess=this.onsuccess?L(d,this.onsuccess):d),h&&(this.onerror=this.onerror?L(h,this.onerror):h),p!==void 0?p:c}}function Ne(l,s){return l===te?s:function(){l.apply(this,arguments);var c=this.onsuccess,d=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),c&&(this.onsuccess=this.onsuccess?L(c,this.onsuccess):c),d&&(this.onerror=this.onerror?L(d,this.onerror):d)}}function gn(l,s){return l===te?s:function(){var c=l.apply(this,arguments),d=arguments[0];y(d,c);var h=this.onsuccess,p=this.onerror;this.onsuccess=null,this.onerror=null;var b=s.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?L(h,this.onsuccess):h),p&&(this.onerror=this.onerror?L(p,this.onerror):p),c===void 0?b===void 0?void 0:b:y(c,b)}}function rn(l,s){return l===te?s:function(){return s.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function nn(l,s){return l===te?s:function(){var c=l.apply(this,arguments);if(c&&typeof c.then=="function"){for(var d=this,h=arguments.length,p=new Array(h);h--;)p[h]=arguments[h];return c.then(function(){return s.apply(d,p)})}return s.apply(this,arguments)}}var jn=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Sr(l,s){jn=l}var mn={},yt=100,kn=typeof Promise>"u"?[]:function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,S(l),l];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,S(s),l]}(),wr=kn[0],wl=kn[1],C2=kn[2],_2=wl&&wl.then,Tr=wr&&wr.constructor,Ac=!!C2;function N2(){queueMicrotask(O2)}var Tl=function(l,s){El.push([l,s]),Qs&&(N2(),Qs=!1)},Rc=!0,Qs=!0,Er=[],Zs=[],Mc=Ee,pa={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:te,pgp:!1,env:{},finalize:te},xe=pa,El=[],zr=0,Xs=[];function de(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=xe;if(typeof l!="function"){if(l!==mn)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Uc(this,this._value);return}this._state=null,this._value=null,++s.ref,B0(this,l)}var Bc={get:function(){var l=xe,s=eo;function c(d,h){var p=this,b=!l.global&&(l!==xe||s!==eo),E=b&&!Ua(),z=new de(function(j,A){Hc(p,new M0(L0(d,l,b,E),L0(h,l,b,E),j,A,l))});return this._consoleTask&&(z._consoleTask=this._consoleTask),z}return c.prototype=mn,c},set:function(l){M(this,"then",l&&l.prototype===mn?Bc:{get:function(){return l},set:Bc.set})}};w(de.prototype,{then:Bc,_then:function(l,s){Hc(this,new M0(null,null,l,s,xe))},catch:function(l){if(arguments.length===1)return this.then(null,l);var s=arguments[0],c=arguments[1];return typeof s=="function"?this.then(null,function(d){return d instanceof s?c(d):Ws(d)}):this.then(null,function(d){return d&&d.name===s?c(d):Ws(d)})},finally:function(l){return this.then(function(s){return de.resolve(l()).then(function(){return s})},function(s){return de.resolve(l()).then(function(){return Ws(s)})})},timeout:function(l,s){var c=this;return l<1/0?new de(function(d,h){var p=setTimeout(function(){return h(new ye.Timeout(s))},l);c.then(d,h).finally(clearTimeout.bind(null,p))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&M(de.prototype,Symbol.toStringTag,"Dexie.Promise"),pa.env=H0();function M0(l,s,c,d,h){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof s=="function"?s:null,this.resolve=c,this.reject=d,this.psd=h}w(de,{all:function(){var l=Ze.apply(null,arguments).map(no);return new de(function(s,c){l.length===0&&s([]);var d=l.length;l.forEach(function(h,p){return de.resolve(h).then(function(b){l[p]=b,--d||s(l)},c)})})},resolve:function(l){if(l instanceof de)return l;if(l&&typeof l.then=="function")return new de(function(c,d){l.then(c,d)});var s=new de(mn,!0,l);return s},reject:Ws,race:function(){var l=Ze.apply(null,arguments).map(no);return new de(function(s,c){l.map(function(d){return de.resolve(d).then(s,c)})})},PSD:{get:function(){return xe},set:function(l){return xe=l}},totalEchoes:{get:function(){return eo}},newPSD:Ba,usePSD:Cr,scheduler:{get:function(){return Tl},set:function(l){Tl=l}},rejectionMapper:{get:function(){return Mc},set:function(l){Mc=l}},follow:function(l,s){return new de(function(c,d){return Ba(function(h,p){var b=xe;b.unhandleds=[],b.onunhandled=p,b.finalize=L(function(){var E=this;D2(function(){E.unhandleds.length===0?h():p(E.unhandleds[0])})},b.finalize),l()},s,c,d)})}}),Tr&&(Tr.allSettled&&M(de,"allSettled",function(){var l=Ze.apply(null,arguments).map(no);return new de(function(s){l.length===0&&s([]);var c=l.length,d=new Array(c);l.forEach(function(h,p){return de.resolve(h).then(function(b){return d[p]={status:"fulfilled",value:b}},function(b){return d[p]={status:"rejected",reason:b}}).then(function(){return--c||s(d)})})})}),Tr.any&&typeof AggregateError<"u"&&M(de,"any",function(){var l=Ze.apply(null,arguments).map(no);return new de(function(s,c){l.length===0&&c(new AggregateError([]));var d=l.length,h=new Array(d);l.forEach(function(p,b){return de.resolve(p).then(function(E){return s(E)},function(E){h[b]=E,--d||c(new AggregateError(h))})})})}),Tr.withResolvers&&(de.withResolvers=Tr.withResolvers));function B0(l,s){try{s(function(c){if(l._state===null){if(c===l)throw new TypeError("A promise cannot be resolved with itself.");var d=l._lib&&di();c&&typeof c.then=="function"?B0(l,function(h,p){c instanceof de?c._then(h,p):c.then(h,p)}):(l._state=!0,l._value=c,U0(l)),d&&hi()}},Uc.bind(null,l))}catch(c){Uc(l,c)}}function Uc(l,s){if(Zs.push(s),l._state===null){var c=l._lib&&di();s=Mc(s),l._state=!1,l._value=s,A2(l),U0(l),c&&hi()}}function U0(l){var s=l._listeners;l._listeners=[];for(var c=0,d=s.length;c<d;++c)Hc(l,s[c]);var h=l._PSD;--h.ref||h.finalize(),zr===0&&(++zr,Tl(function(){--zr===0&&Lc()},[]))}function Hc(l,s){if(l._state===null){l._listeners.push(s);return}var c=l._state?s.onFulfilled:s.onRejected;if(c===null)return(l._state?s.resolve:s.reject)(l._value);++s.psd.ref,++zr,Tl(j2,[c,l,s])}function j2(l,s,c){try{var d,h=s._value;!s._state&&Zs.length&&(Zs=[]),d=jn&&s._consoleTask?s._consoleTask.run(function(){return l(h)}):l(h),!s._state&&Zs.indexOf(h)===-1&&R2(s),c.resolve(d)}catch(p){c.reject(p)}finally{--zr===0&&Lc(),--c.psd.ref||c.psd.finalize()}}function O2(){Cr(pa,function(){di()&&hi()})}function di(){var l=Rc;return Rc=!1,Qs=!1,l}function hi(){var l,s,c;do for(;El.length>0;)for(l=El,El=[],c=l.length,s=0;s<c;++s){var d=l[s];d[0].apply(null,d[1])}while(El.length>0);Rc=!0,Qs=!0}function Lc(){var l=Er;Er=[],l.forEach(function(d){d._PSD.onunhandled.call(null,d._value,d)});for(var s=Xs.slice(0),c=s.length;c;)s[--c]()}function D2(l){function s(){l(),Xs.splice(Xs.indexOf(s),1)}Xs.push(s),++zr,Tl(function(){--zr===0&&Lc()},[])}function A2(l){Er.some(function(s){return s._value===l._value})||Er.push(l)}function R2(l){for(var s=Er.length;s;)if(Er[--s]._value===l._value){Er.splice(s,1);return}}function Ws(l){return new de(mn,!1,l)}function pn(l,s){var c=xe;return function(){var d=di(),h=xe;try{return Ha(c,!0),l.apply(this,arguments)}catch(p){s&&s(p)}finally{Ha(h,!1),d&&hi()}}}var Bn={awaits:0,echoes:0,id:0},M2=0,Fs=[],Js=0,eo=0,B2=0;function Ba(l,s,c,d){var h=xe,p=Object.create(h);p.parent=h,p.ref=0,p.global=!1,p.id=++B2,pa.env,p.env=Ac?{Promise:de,PromiseProp:{value:de,configurable:!0,writable:!0},all:de.all,race:de.race,allSettled:de.allSettled,any:de.any,resolve:de.resolve,reject:de.reject}:{},s&&y(p,s),++h.ref,p.finalize=function(){--this.parent.ref||this.parent.finalize()};var b=Cr(p,l,c,d);return p.ref===0&&p.finalize(),b}function mi(){return Bn.id||(Bn.id=++M2),++Bn.awaits,Bn.echoes+=yt,Bn.id}function Ua(){return Bn.awaits?(--Bn.awaits===0&&(Bn.id=0),Bn.echoes=Bn.awaits*yt,!0):!1}(""+_2).indexOf("[native code]")===-1&&(mi=Ua=te);function no(l){return Bn.echoes&&l&&l.constructor===Tr?(mi(),l.then(function(s){return Ua(),s},function(s){return Ua(),Tn(s)})):l}function U2(l){++eo,(!Bn.echoes||--Bn.echoes===0)&&(Bn.echoes=Bn.awaits=Bn.id=0),Fs.push(xe),Ha(l,!0)}function H2(){var l=Fs[Fs.length-1];Fs.pop(),Ha(l,!1)}function Ha(l,s){var c=xe;if((s?Bn.echoes&&(!Js++||l!==xe):Js&&(!--Js||l!==xe))&&queueMicrotask(s?U2.bind(null,l):H2),l!==xe&&(xe=l,c===pa&&(pa.env=H0()),Ac)){var d=pa.env.Promise,h=l.env;(c.global||l.global)&&(Object.defineProperty(o,"Promise",h.PromiseProp),d.all=h.all,d.race=h.race,d.resolve=h.resolve,d.reject=h.reject,h.allSettled&&(d.allSettled=h.allSettled),h.any&&(d.any=h.any))}}function H0(){var l=o.Promise;return Ac?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(o,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function Cr(l,s,c,d,h){var p=xe;try{return Ha(l,!0),s(c,d,h)}finally{Ha(p,!1)}}function L0(l,s,c,d){return typeof l!="function"?l:function(){var h=xe;c&&mi(),Ha(s,!0);try{return l.apply(this,arguments)}finally{Ha(h,!1),d&&queueMicrotask(Ua)}}}function qc(l){Promise===Tr&&Bn.echoes===0?Js===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var Tn=de.reject;function Yc(l,s,c,d){if(!l.idbdb||!l._state.openComplete&&!xe.letThrough&&!l._vip){if(l._state.openComplete)return Tn(new ye.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return Tn(new ye.DatabaseClosed);l.open().catch(te)}return l._state.dbReadyPromise.then(function(){return Yc(l,s,c,d)})}else{var h=l._createTransaction(s,c,l._dbSchema);try{h.create(),l._state.PR1398_maxLoop=3}catch(p){return p.name===Nn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return Yc(l,s,c,d)})):Tn(p)}return h._promise(s,function(p,b){return Ba(function(){return xe.trans=h,d(p,b,h)})}).then(function(p){if(s==="readwrite")try{h.idbtrans.commit()}catch{}return s==="readonly"?p:h._completion.then(function(){return p})})}}var q0="4.4.7",_r="￿",kc=-1/0,va="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Y0="String expected.",k0=1e3,to="__dbnames",Pc="readonly",Kc="readwrite";function Nr(l,s){return l?s?function(){return l.apply(this,arguments)&&s.apply(this,arguments)}:l:s}var P0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function ao(l){return typeof l=="string"&&!/\./.test(l)?function(s){return s[l]===void 0&&l in s&&(s=pe(s),delete s[l]),s}:function(s){return s}}function K0(){throw ye.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function ke(l,s){try{var c=V0(l),d=V0(s);if(c!==d)return c==="Array"?1:d==="Array"?-1:c==="binary"?1:d==="binary"?-1:c==="string"?1:d==="string"?-1:c==="Date"?1:d!=="Date"?NaN:-1;switch(c){case"number":case"Date":case"string":return l>s?1:l<s?-1:0;case"binary":return q2($0(l),$0(s));case"Array":return L2(l,s)}}catch{}return NaN}function L2(l,s){for(var c=l.length,d=s.length,h=c<d?c:d,p=0;p<h;++p){var b=ke(l[p],s[p]);if(b!==0)return b}return c===d?0:c<d?-1:1}function q2(l,s){for(var c=l.length,d=s.length,h=c<d?c:d,p=0;p<h;++p)if(l[p]!==s[p])return l[p]<s[p]?-1:1;return c===d?0:c<d?-1:1}function V0(l){var s=typeof l;if(s!=="object")return s;if(ArrayBuffer.isView(l))return"binary";var c=Pe(l);return c==="ArrayBuffer"?"binary":c}function $0(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function ro(l,s,c){var d=l.schema.yProps;return d?(s&&c.numFailures>0&&(s=s.filter(function(h,p){return!c.failures[p]})),Promise.all(d.map(function(h){var p=h.updatesTable;return s?l.db.table(p).where("k").anyOf(s).delete():l.db.table(p).clear()})).then(function(){return c})):c}var zl=function(){function l(s){this["@@propmod"]=s}return l.prototype.execute=function(s){var c,d=this["@@propmod"];if(d.add!==void 0){var h=d.add;if(m(h))return i(i([],m(s)?s:[],!0),h).sort();if(typeof h=="number")return(Number(s)||0)+h;if(typeof h=="bigint")try{return BigInt(s)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(d.remove!==void 0){var p=d.remove;if(m(p))return m(s)?s.filter(function(E){return!p.includes(E)}).sort():[];if(typeof p=="number")return Number(s)-p;if(typeof p=="bigint")try{return BigInt(s)-p}catch{return BigInt(0)-p}throw new TypeError("Invalid subtrahend ".concat(p))}var b=(c=d.replacePrefix)===null||c===void 0?void 0:c[0];return b&&typeof s=="string"&&s.startsWith(b)?d.replacePrefix[1]+s.substring(b.length):s},l}();function G0(l,s){for(var c=f(s),d=c.length,h=!1,p=0;p<d;++p){var b=c[p],E=s[b],z=ve(l,b);E instanceof zl?(he(l,b,E.execute(z)),h=!0):z!==E&&(he(l,b,E),h=!0)}return h}var I0=function(){function l(){}return l.prototype._trans=function(s,c,d){var h=this._tx||xe.trans,p=this.name,b=jn&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function E(A,U,q){if(!q.schema[p])throw new ye.NotFound("Table "+p+" not part of transaction");return c(q.idbtrans,q)}var z=di();try{var j=h&&h.db._novip===this.db._novip?h===xe.trans?h._promise(s,E,d):Ba(function(){return h._promise(s,E,d)},{trans:h,transless:xe.transless||xe}):Yc(this.db,s,[this.name],E);return b&&(j._consoleTask=b,j=j.catch(function(A){return console.trace(A),Tn(A)})),j}finally{z&&hi()}},l.prototype.get=function(s,c){var d=this;return s&&s.constructor===Object?this.where(s).first(c):s==null?Tn(new ye.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return d.core.get({trans:h,key:s}).then(function(p){return d.hook.reading.fire(p)})}).then(c)},l.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(m(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var c=f(s);if(c.length===1)return this.where(c[0]).equals(s[c[0]]);var d=this.schema.indexes.concat(this.schema.primKey).filter(function(A){if(A.compound&&c.every(function(q){return A.keyPath.indexOf(q)>=0})){for(var U=0;U<c.length;++U)if(c.indexOf(A.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(A,U){return A.keyPath.length-U.keyPath.length})[0];if(d&&this.db._maxKey!==_r){var h=d.keyPath.slice(0,c.length);return this.where(h).equals(h.map(function(A){return s[A]}))}!d&&jn&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(c.join("+"),"]"));var p=this.schema.idxByName;function b(A,U){return ke(A,U)===0}var E=c.reduce(function(A,U){var q=A[0],Q=A[1],R=p[U],B=s[U];return[q||R,q||!R?Nr(Q,R&&R.multi?function(k){var Y=ve(k,U);return m(Y)&&Y.some(function(F){return b(B,F)})}:function(k){return b(B,ve(k,U))}):Q]},[null,null]),z=E[0],j=E[1];return z?this.where(z.name).equals(s[z.keyPath]).filter(j):d?this.filter(j):this.where(c).equals("")},l.prototype.filter=function(s){return this.toCollection().and(s)},l.prototype.count=function(s){return this.toCollection().count(s)},l.prototype.offset=function(s){return this.toCollection().offset(s)},l.prototype.limit=function(s){return this.toCollection().limit(s)},l.prototype.each=function(s){return this.toCollection().each(s)},l.prototype.toArray=function(s){return this.toCollection().toArray(s)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,m(s)?"[".concat(s.join("+"),"]"):s))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(s){var c=this,d=c.db,h=c.name;this.schema.mappedClass=s,s.prototype instanceof K0&&(s=function(z){a(j,z);function j(){return z!==null&&z.apply(this,arguments)||this}return Object.defineProperty(j.prototype,"db",{get:function(){return d},enumerable:!1,configurable:!0}),j.prototype.table=function(){return h},j}(s));for(var p=new Set,b=s.prototype;b;b=S(b))Object.getOwnPropertyNames(b).forEach(function(z){return p.add(z)});var E=function(z){if(!z)return z;var j=Object.create(s.prototype);for(var A in z)if(!p.has(A))try{j[A]=z[A]}catch{}return j};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=E,this.hook("reading",E),s},l.prototype.defineClass=function(){function s(c){y(this,c)}return this.mapToClass(s)},l.prototype.add=function(s,c){var d=this,h=this.schema.primKey,p=h.auto,b=h.keyPath,E=s;return b&&p&&(E=ao(b)(s)),this._trans("readwrite",function(z){return d.core.mutate({trans:z,type:"add",keys:c!=null?[c]:null,values:[E]})}).then(function(z){return z.numFailures?de.reject(z.failures[0]):z.lastResult}).then(function(z){if(b)try{he(s,b,z)}catch{}return z})},l.prototype.upsert=function(s,c){var d=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(p){return d.core.get({trans:p,key:s}).then(function(b){var E=b??{};return G0(E,c),h&&he(E,h,s),d.core.mutate({trans:p,type:"put",values:[E],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[c]}}).then(function(z){return z.numFailures?de.reject(z.failures[0]):!!b})})})},l.prototype.update=function(s,c){if(typeof s=="object"&&!m(s)){var d=ve(s,this.schema.primKey.keyPath);return d===void 0?Tn(new ye.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(d).modify(c)}else return this.where(":id").equals(s).modify(c)},l.prototype.put=function(s,c){var d=this,h=this.schema.primKey,p=h.auto,b=h.keyPath,E=s;return b&&p&&(E=ao(b)(s)),this._trans("readwrite",function(z){return d.core.mutate({trans:z,type:"put",values:[E],keys:c!=null?[c]:null})}).then(function(z){return z.numFailures?de.reject(z.failures[0]):z.lastResult}).then(function(z){if(b)try{he(s,b,z)}catch{}return z})},l.prototype.delete=function(s){var c=this;return this._trans("readwrite",function(d){return c.core.mutate({trans:d,type:"delete",keys:[s]}).then(function(h){return ro(c,[s],h)}).then(function(h){return h.numFailures?de.reject(h.failures[0]):void 0})})},l.prototype.clear=function(){var s=this;return this._trans("readwrite",function(c){return s.core.mutate({trans:c,type:"deleteRange",range:P0}).then(function(d){return ro(s,null,d)})}).then(function(c){return c.numFailures?de.reject(c.failures[0]):void 0})},l.prototype.bulkGet=function(s){var c=this;return this._trans("readonly",function(d){return c.core.getMany({keys:s,trans:d}).then(function(h){return h.map(function(p){return c.hook.reading.fire(p)})})})},l.prototype.bulkAdd=function(s,c,d){var h=this,p=Array.isArray(c)?c:void 0;d=d||(p?void 0:c);var b=d?d.allKeys:void 0;return this._trans("readwrite",function(E){var z=h.schema.primKey,j=z.auto,A=z.keyPath;if(A&&p)throw new ye.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(p&&p.length!==s.length)throw new ye.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,q=A&&j?s.map(ao(A)):s;return h.core.mutate({trans:E,type:"add",keys:p,values:q,wantResults:b}).then(function(Q){var R=Q.numFailures,B=Q.results,k=Q.lastResult,Y=Q.failures,F=b?B:k;if(R===0)return F;throw new Me("".concat(h.name,".bulkAdd(): ").concat(R," of ").concat(U," operations failed"),Y)})})},l.prototype.bulkPut=function(s,c,d){var h=this,p=Array.isArray(c)?c:void 0;d=d||(p?void 0:c);var b=d?d.allKeys:void 0;return this._trans("readwrite",function(E){var z=h.schema.primKey,j=z.auto,A=z.keyPath;if(A&&p)throw new ye.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(p&&p.length!==s.length)throw new ye.InvalidArgument("Arguments objects and keys must have the same length");var U=s.length,q=A&&j?s.map(ao(A)):s;return h.core.mutate({trans:E,type:"put",keys:p,values:q,wantResults:b}).then(function(Q){var R=Q.numFailures,B=Q.results,k=Q.lastResult,Y=Q.failures,F=b?B:k;if(R===0)return F;throw new Me("".concat(h.name,".bulkPut(): ").concat(R," of ").concat(U," operations failed"),Y)})})},l.prototype.bulkUpdate=function(s){var c=this,d=s.map(function(b){return b.key}),h=s.map(function(b){return b.changes}),p=[];return this._trans("readwrite",function(b){var E=c.core;return E.getMany({trans:b,keys:d,cache:"clone"}).then(function(z){var j=E.schema.primaryKey,A=j.outbound,U=j.extractKey,q=[],Q=[];s.forEach(function(B,k){var Y=B.key,F=B.changes,Z=z[k];if(Z){for(var K=0,G=Object.keys(F);K<G.length;K++){var ce=G[K];he(Z,ce,F[ce])}if(!A&&ke(U(Z),Y)!==0)throw new ye.Constraint("Cannot update primary key in bulkUpdate()");p.push(k),q.push(Y),Q.push(Z)}});var R=q.length;return E.mutate({trans:b,type:"put",keys:q,values:Q,updates:{keys:d,changeSpecs:h}}).then(function(B){var k=B.numFailures,Y=B.failures;if(k===0)return R;for(var F=0,Z=Object.keys(Y);F<Z.length;F++){var K=Z[F],G=p[Number(K)];if(G!=null){var ce=Y[K];delete Y[K],Y[G]=ce}}throw new Me("".concat(c.name,".bulkUpdate(): ").concat(k," of ").concat(R," operations failed"),Y)})})})},l.prototype.bulkDelete=function(s){var c=this,d=s.length;return this._trans("readwrite",function(h){return c.core.mutate({trans:h,type:"delete",keys:s}).then(function(p){return ro(c,s,p)})}).then(function(h){var p=h.numFailures,b=h.lastResult,E=h.failures;if(p===0)return b;throw new Me("".concat(c.name,".bulkDelete(): ").concat(p," of ").concat(d," operations failed"),E)})},l}();function Cl(l){var s={},c=function(E,z){if(z){for(var j=arguments.length,A=new Array(j-1);--j;)A[j-1]=arguments[j];return s[E].subscribe.apply(null,A),l}else if(typeof E=="string")return s[E]};c.addEventType=p;for(var d=1,h=arguments.length;d<h;++d)p(arguments[d]);return c;function p(E,z,j){if(typeof E=="object")return b(E);z||(z=rn),j||(j=te);var A={subscribers:[],fire:j,subscribe:function(U){A.subscribers.indexOf(U)===-1&&(A.subscribers.push(U),A.fire=z(A.fire,U))},unsubscribe:function(U){A.subscribers=A.subscribers.filter(function(q){return q!==U}),A.fire=A.subscribers.reduce(z,j)}};return s[E]=c[E]=A,A}function b(E){f(E).forEach(function(z){var j=E[z];if(m(j))p(z,E[z][0],E[z][1]);else if(j==="asap")var A=p(z,Ee,function(){for(var q=arguments.length,Q=new Array(q);q--;)Q[q]=arguments[q];A.subscribers.forEach(function(R){J(function(){R.apply(null,Q)})})});else throw new ye.InvalidArgument("Invalid event config")})}}function _l(l,s){return H(s).from({prototype:l}),s}function Y2(l){return _l(I0.prototype,function(c,d,h){this.db=l,this._tx=h,this.name=c,this.schema=d,this.hook=l._allTables[c]?l._allTables[c].hook:Cl(null,{creating:[fe,te],reading:[yn,Ee],updating:[gn,te],deleting:[Ne,te]})})}function pi(l,s){return!(l.filter||l.algorithm||l.or)&&(s?l.justLimit:!l.replayFilter)}function Vc(l,s){l.filter=Nr(l.filter,s)}function $c(l,s,c){var d=l.replayFilter;l.replayFilter=d?function(){return Nr(d(),s())}:s,l.justLimit=c&&!d}function k2(l,s){l.isMatch=Nr(l.isMatch,s)}function io(l,s){if(l.isPrimKey)return s.primaryKey;var c=s.getIndexByKeyPath(l.index);if(!c)throw new ye.Schema("KeyPath "+l.index+" on object store "+s.name+" is not indexed");return c}function Q0(l,s,c){var d=io(l,s.schema);return s.openCursor({trans:c,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:d,range:l.range}})}function lo(l,s,c,d){var h=l.replayFilter?Nr(l.filter,l.replayFilter()):l.filter;if(l.or){var p={},b=function(E,z,j){if(!h||h(z,j,function(q){return z.stop(q)},function(q){return z.fail(q)})){var A=z.primaryKey,U=""+A;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(A)),x(p,U)||(p[U]=!0,s(E,z,j))}};return Promise.all([l.or._iterate(b,c),Z0(Q0(l,d,c),l.algorithm,b,!l.keysOnly&&l.valueMapper)])}else return Z0(Q0(l,d,c),Nr(l.algorithm,h),s,!l.keysOnly&&l.valueMapper)}function Z0(l,s,c,d){var h=d?function(b,E,z){return c(d(b),E,z)}:c,p=pn(h);return l.then(function(b){if(b)return b.start(function(){var E=function(){return b.continue()};(!s||s(b,function(z){return E=z},function(z){b.stop(z),E=te},function(z){b.fail(z),E=te}))&&p(b.value,b,function(z){return E=z}),E()})})}var P2=function(){function l(){}return l.prototype._read=function(s,c){var d=this._ctx;return d.error?d.table._trans(null,Tn.bind(null,d.error)):d.table._trans("readonly",s).then(c)},l.prototype._write=function(s){var c=this._ctx;return c.error?c.table._trans(null,Tn.bind(null,c.error)):c.table._trans("readwrite",s,"locked")},l.prototype._addAlgorithm=function(s){var c=this._ctx;c.algorithm=Nr(c.algorithm,s)},l.prototype._iterate=function(s,c){return lo(this._ctx,s,c,this._ctx.table.core)},l.prototype.clone=function(s){var c=Object.create(this.constructor.prototype),d=Object.create(this._ctx);return s&&y(d,s),c._ctx=d,c},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(s){var c=this._ctx;return this._read(function(d){return lo(c,s,d,c.table.core)})},l.prototype.count=function(s){var c=this;return this._read(function(d){var h=c._ctx,p=h.table.core;if(pi(h,!0))return p.count({trans:d,query:{index:io(h,p.schema),range:h.range}}).then(function(E){return Math.min(E,h.limit)});var b=0;return lo(h,function(){return++b,!1},d,p).then(function(){return b})}).then(s)},l.prototype.sortBy=function(s,c){var d=s.split(".").reverse(),h=d[0],p=d.length-1;function b(j,A){return A?b(j[d[A]],A-1):j[h]}var E=this._ctx.dir==="next"?1:-1;function z(j,A){var U=b(j,p),q=b(A,p);return ke(U,q)*E}return this.toArray(function(j){return j.slice().sort(z)}).then(c)},l.prototype.toArray=function(s){var c=this;return this._read(function(d){var h=c._ctx;if(pi(h,!0)&&h.limit>0){var p=h.valueMapper,b=io(h,h.table.core.schema);return h.table.core.query({trans:d,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:b,range:h.range}}).then(function(z){var j=z.result;return p?j.map(p):j})}else{var E=[];return lo(h,function(z){return E.push(z)},d,h.table.core).then(function(){return E})}},s)},l.prototype.offset=function(s){var c=this._ctx;return s<=0?this:(c.offset+=s,pi(c)?$c(c,function(){var d=s;return function(h,p){return d===0?!0:d===1?(--d,!1):(p(function(){h.advance(d),d=0}),!1)}}):$c(c,function(){var d=s;return function(){return--d<0}}),this)},l.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),$c(this._ctx,function(){var c=s;return function(d,h,p){return--c<=0&&h(p),c>=0}},!0),this},l.prototype.until=function(s,c){return Vc(this._ctx,function(d,h,p){return s(d.value)?(h(p),c):!0}),this},l.prototype.first=function(s){return this.limit(1).toArray(function(c){return c[0]}).then(s)},l.prototype.last=function(s){return this.reverse().first(s)},l.prototype.filter=function(s){return Vc(this._ctx,function(c){return s(c.value)}),k2(this._ctx,s),this},l.prototype.and=function(s){return this.filter(s)},l.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(s){var c=this._ctx;return c.keysOnly=!c.isMatch,this.each(function(d,h){s(h.key,h)})},l.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},l.prototype.eachPrimaryKey=function(s){var c=this._ctx;return c.keysOnly=!c.isMatch,this.each(function(d,h){s(h.primaryKey,h)})},l.prototype.keys=function(s){var c=this._ctx;c.keysOnly=!c.isMatch;var d=[];return this.each(function(h,p){d.push(p.key)}).then(function(){return d}).then(s)},l.prototype.primaryKeys=function(s){var c=this._ctx;if(pi(c,!0)&&c.limit>0)return this._read(function(h){var p=io(c,c.table.core.schema);return c.table.core.query({trans:h,values:!1,limit:c.limit,direction:c.dir==="prev"?"prev":void 0,query:{index:p,range:c.range}})}).then(function(h){var p=h.result;return p}).then(s);c.keysOnly=!c.isMatch;var d=[];return this.each(function(h,p){d.push(p.primaryKey)}).then(function(){return d}).then(s)},l.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},l.prototype.firstKey=function(s){return this.limit(1).keys(function(c){return c[0]}).then(s)},l.prototype.lastKey=function(s){return this.reverse().firstKey(s)},l.prototype.distinct=function(){var s=this._ctx,c=s.index&&s.table.schema.idxByName[s.index];if(!c||!c.multi)return this;var d={};return Vc(this._ctx,function(h){var p=h.primaryKey.toString(),b=x(d,p);return d[p]=!0,!b}),this},l.prototype.modify=function(s){var c=this,d=this._ctx;return this._write(function(h){var p;typeof s=="function"?p=s:p=function(Y){return G0(Y,s)};var b=d.table.core,E=b.schema.primaryKey,z=E.outbound,j=E.extractKey,A=200,U=c.db._options.modifyChunkSize;U&&(typeof U=="object"?A=U[b.name]||U["*"]||200:A=U);var q=[],Q=0,R=[],B=function(Y,F){var Z=F.failures,K=F.numFailures;Q+=Y-K;for(var G=0,ce=f(Z);G<ce.length;G++){var se=ce[G];q.push(Z[se])}},k=s===X0;return c.clone().primaryKeys().then(function(Y){var F=pi(d)&&d.limit===1/0&&(typeof s!="function"||k)&&{index:d.index,range:d.range},Z=function(K){var G=Math.min(A,Y.length-K),ce=Y.slice(K,K+G);return(k?Promise.resolve([]):b.getMany({trans:h,keys:ce,cache:"immutable"})).then(function(se){var ue=[],ge=[],Le=z?[]:null,Se=k?ce:[];if(!k)for(var be=0;be<G;++be){var ze=se[be],_e={value:pe(ze),primKey:Y[K+be]};p.call(_e,_e.value,_e)!==!1&&(_e.value==null?Se.push(Y[K+be]):!z&&ke(j(ze),j(_e.value))!==0?(Se.push(Y[K+be]),ue.push(_e.value)):(ge.push(_e.value),z&&Le.push(Y[K+be])))}return Promise.resolve(ue.length>0&&b.mutate({trans:h,type:"add",values:ue}).then(function(ln){for(var we in ln.failures)Se.splice(parseInt(we),1);B(ue.length,ln)})).then(function(){return(ge.length>0||F&&typeof s=="object")&&b.mutate({trans:h,type:"put",keys:Le,values:ge,criteria:F,changeSpec:typeof s!="function"&&s,isAdditionalChunk:K>0}).then(function(ln){return B(ge.length,ln)})}).then(function(){return(Se.length>0||F&&k)&&b.mutate({trans:h,type:"delete",keys:Se,criteria:F,isAdditionalChunk:K>0}).then(function(ln){return ro(d.table,Se,ln)}).then(function(ln){return B(Se.length,ln)})}).then(function(){return Y.length>K+G&&Z(K+A)})})};return Z(0).then(function(){if(q.length>0)throw new Te("Error modifying one or more objects",q,Q,R);return Y.length})})})},l.prototype.delete=function(){var s=this._ctx,c=s.range;return pi(s)&&!s.table.schema.yProps&&(s.isPrimKey||c.type===3)?this._write(function(d){var h=s.table.core.schema.primaryKey,p=c;return s.table.core.count({trans:d,query:{index:h,range:p}}).then(function(b){return s.table.core.mutate({trans:d,type:"deleteRange",range:p}).then(function(E){var z=E.failures,j=E.numFailures;if(j)throw new Te("Could not delete some values",Object.keys(z).map(function(A){return z[A]}),b-j);return b-j})})}):this.modify(X0)},l}(),X0=function(l,s){return s.value=null};function K2(l){return _l(P2.prototype,function(c,d){this.db=l;var h=P0,p=null;if(d)try{h=d()}catch(j){p=j}var b=c._ctx,E=b.table,z=E.hook.reading.fire;this._ctx={table:E,index:b.index,isPrimKey:!b.index||E.schema.primKey.keyPath&&b.index===E.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:p,or:b.or,valueMapper:z!==Ee?z:null}})}function V2(l,s){return l<s?-1:l===s?0:1}function $2(l,s){return l>s?-1:l===s?0:1}function gt(l,s,c){var d=l instanceof F0?new l.Collection(l):l;return d._ctx.error=c?new c(s):new TypeError(s),d}function vi(l){var s=new l.Collection(l,function(){return W0("")});return s._addAlgorithm(function(){return!1}),s}function G2(l){return l==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function I2(l){return l==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function Q2(l,s,c,d,h,p){for(var b=Math.min(l.length,d.length),E=-1,z=0;z<b;++z){var j=s[z];if(j!==d[z])return h(l[z],c[z])<0?l.substr(0,z)+c[z]+c.substr(z+1):h(l[z],d[z])<0?l.substr(0,z)+d[z]+c.substr(z+1):E>=0?l.substr(0,E)+s[E]+c.substr(E+1):null;h(l[z],j)<0&&(E=z)}return b<d.length&&p==="next"?l+c.substr(l.length):b<l.length&&p==="prev"?l.substr(0,c.length):E<0?null:l.substr(0,E)+d[E]+c.substr(E+1)}function so(l,s,c,d){var h,p,b,E,z,j,A,U=c.length;if(!c.every(function(B){return typeof B=="string"}))return gt(l,Y0);function q(B){h=G2(B),p=I2(B),b=B==="next"?V2:$2;var k=c.map(function(Y){return{lower:p(Y),upper:h(Y)}}).sort(function(Y,F){return b(Y.lower,F.lower)});E=k.map(function(Y){return Y.upper}),z=k.map(function(Y){return Y.lower}),j=B,A=B==="next"?"":d}q("next");var Q=new l.Collection(l,function(){return La(E[0],z[U-1]+d)});Q._ondirectionchange=function(B){q(B)};var R=0;return Q._addAlgorithm(function(B,k,Y){var F=B.key;if(typeof F!="string")return!1;var Z=p(F);if(s(Z,z,R))return!0;for(var K=null,G=R;G<U;++G){var ce=Q2(F,Z,E[G],z[G],b,j);ce===null&&K===null?R=G+1:(K===null||b(K,ce)>0)&&(K=ce)}return k(K!==null?function(){B.continue(K+A)}:Y),!1}),Q}function La(l,s,c,d){return{type:2,lower:l,upper:s,lowerOpen:c,upperOpen:d}}function W0(l){return{type:1,lower:l,upper:l}}var F0=function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(s,c,d,h){d=d!==!1,h=h===!0;try{return this._cmp(s,c)>0||this._cmp(s,c)===0&&(d||h)&&!(d&&h)?vi(this):new this.Collection(this,function(){return La(s,c,!d,!h)})}catch{return gt(this,va)}},l.prototype.equals=function(s){return s==null?gt(this,va):new this.Collection(this,function(){return W0(s)})},l.prototype.above=function(s){return s==null?gt(this,va):new this.Collection(this,function(){return La(s,void 0,!0)})},l.prototype.aboveOrEqual=function(s){return s==null?gt(this,va):new this.Collection(this,function(){return La(s,void 0,!1)})},l.prototype.below=function(s){return s==null?gt(this,va):new this.Collection(this,function(){return La(void 0,s,!1,!0)})},l.prototype.belowOrEqual=function(s){return s==null?gt(this,va):new this.Collection(this,function(){return La(void 0,s)})},l.prototype.startsWith=function(s){return typeof s!="string"?gt(this,Y0):this.between(s,s+_r,!0,!0)},l.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):so(this,function(c,d){return c.indexOf(d[0])===0},[s],_r)},l.prototype.equalsIgnoreCase=function(s){return so(this,function(c,d){return c===d[0]},[s],"")},l.prototype.anyOfIgnoreCase=function(){var s=Ze.apply(Yn,arguments);return s.length===0?vi(this):so(this,function(c,d){return d.indexOf(c)!==-1},s,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var s=Ze.apply(Yn,arguments);return s.length===0?vi(this):so(this,function(c,d){return d.some(function(h){return c.indexOf(h)===0})},s,_r)},l.prototype.anyOf=function(){var s=this,c=Ze.apply(Yn,arguments),d=this._cmp;try{c.sort(d)}catch{return gt(this,va)}if(c.length===0)return vi(this);var h=new this.Collection(this,function(){return La(c[0],c[c.length-1])});h._ondirectionchange=function(b){d=b==="next"?s._ascending:s._descending,c.sort(d)};var p=0;return h._addAlgorithm(function(b,E,z){for(var j=b.key;d(j,c[p])>0;)if(++p,p===c.length)return E(z),!1;return d(j,c[p])===0?!0:(E(function(){b.continue(c[p])}),!1)}),h},l.prototype.notEqual=function(s){return this.inAnyRange([[kc,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var s=Ze.apply(Yn,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return gt(this,va)}var c=s.reduce(function(d,h){return d?d.concat([[d[d.length-1][1],h]]):[[kc,h]]},null);return c.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(c,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(s,c){var d=this,h=this._cmp,p=this._ascending,b=this._descending,E=this._min,z=this._max;if(s.length===0)return vi(this);if(!s.every(function(G){return G[0]!==void 0&&G[1]!==void 0&&p(G[0],G[1])<=0}))return gt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",ye.InvalidArgument);var j=!c||c.includeLowers!==!1,A=c&&c.includeUppers===!0;function U(G,ce){for(var se=0,ue=G.length;se<ue;++se){var ge=G[se];if(h(ce[0],ge[1])<0&&h(ce[1],ge[0])>0){ge[0]=E(ge[0],ce[0]),ge[1]=z(ge[1],ce[1]);break}}return se===ue&&G.push(ce),G}var q=p;function Q(G,ce){return q(G[0],ce[0])}var R;try{R=s.reduce(U,[]),R.sort(Q)}catch{return gt(this,va)}var B=0,k=A?function(G){return p(G,R[B][1])>0}:function(G){return p(G,R[B][1])>=0},Y=j?function(G){return b(G,R[B][0])>0}:function(G){return b(G,R[B][0])>=0};function F(G){return!k(G)&&!Y(G)}var Z=k,K=new this.Collection(this,function(){return La(R[0][0],R[R.length-1][1],!j,!A)});return K._ondirectionchange=function(G){G==="next"?(Z=k,q=p):(Z=Y,q=b),R.sort(Q)},K._addAlgorithm(function(G,ce,se){for(var ue=G.key;Z(ue);)if(++B,B===R.length)return ce(se),!1;return F(ue)?!0:(d._cmp(ue,R[B][1])===0||d._cmp(ue,R[B][0])===0||ce(function(){q===p?G.continue(R[B][0]):G.continue(R[B][1])}),!1)}),K},l.prototype.startsWithAnyOf=function(){var s=Ze.apply(Yn,arguments);return s.every(function(c){return typeof c=="string"})?s.length===0?vi(this):this.inAnyRange(s.map(function(c){return[c,c+_r]})):gt(this,"startsWithAnyOf() only works with strings")},l}();function Z2(l){return _l(F0.prototype,function(c,d,h){if(this.db=l,this._ctx={table:c,index:d===":id"?null:d,or:h},this._cmp=this._ascending=ke,this._descending=function(p,b){return ke(b,p)},this._max=function(p,b){return ke(p,b)>0?p:b},this._min=function(p,b){return ke(p,b)<0?p:b},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new ye.MissingAPI})}function Kt(l){return pn(function(s){return Nl(s),l(s.target.error),!1})}function Nl(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var oo="storagemutated",Gc="x-storagemutated-1",qa=Cl(null,oo),X2=function(){function l(){}return l.prototype._lock=function(){return ne(!xe.global),++this._reculock,this._reculock===1&&!xe.global&&(xe.lockOwnerFor=this),this},l.prototype._unlock=function(){if(ne(!xe.global),--this._reculock===0)for(xe.global||(xe.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{Cr(s[1],s[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&xe.lockOwnerFor!==this},l.prototype.create=function(s){var c=this;if(!this.mode)return this;var d=this.db.idbdb,h=this.db._state.dbOpenError;if(ne(!this.idbtrans),!s&&!d)switch(h&&h.name){case"DatabaseClosedError":throw new ye.DatabaseClosed(h);case"MissingAPIError":throw new ye.MissingAPI(h.message,h);default:throw new ye.OpenFailed(h)}if(!this.active)throw new ye.TransactionInactive;return ne(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):d.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=pn(function(p){Nl(p),c._reject(s.error)}),s.onabort=pn(function(p){Nl(p),c.active&&c._reject(new ye.Abort(s.error)),c.active=!1,c.on("abort").fire(p)}),s.oncomplete=pn(function(){c.active=!1,c._resolve(),"mutatedParts"in s&&qa.storagemutated.fire(s.mutatedParts)}),this},l.prototype._promise=function(s,c,d){var h=this;if(s==="readwrite"&&this.mode!=="readwrite")return Tn(new ye.ReadOnly("Transaction is readonly"));if(!this.active)return Tn(new ye.TransactionInactive);if(this._locked())return new de(function(b,E){h._blockedFuncs.push([function(){h._promise(s,c,d).then(b,E)},xe])});if(d)return Ba(function(){var b=new de(function(E,z){h._lock();var j=c(E,z,h);j&&j.then&&j.then(E,z)});return b.finally(function(){return h._unlock()}),b._lib=!0,b});var p=new de(function(b,E){var z=c(b,E,h);z&&z.then&&z.then(b,E)});return p._lib=!0,p},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(s){var c=this._root(),d=de.resolve(s);if(c._waitingFor)c._waitingFor=c._waitingFor.then(function(){return d});else{c._waitingFor=d,c._waitingQueue=[];var h=c.idbtrans.objectStore(c.storeNames[0]);(function b(){for(++c._spinCount;c._waitingQueue.length;)c._waitingQueue.shift()();c._waitingFor&&(h.get(-1/0).onsuccess=b)})()}var p=c._waitingFor;return new de(function(b,E){d.then(function(z){return c._waitingQueue.push(pn(b.bind(null,z)))},function(z){return c._waitingQueue.push(pn(E.bind(null,z)))}).finally(function(){c._waitingFor===p&&(c._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new ye.Abort))},l.prototype.table=function(s){var c=this._memoizedTables||(this._memoizedTables={});if(x(c,s))return c[s];var d=this.schema[s];if(!d)throw new ye.NotFound("Table "+s+" not part of transaction");var h=new this.db.Table(s,d,this);return h.core=this.db.core.table(s),c[s]=h,h},l}();function W2(l){return _l(X2.prototype,function(c,d,h,p,b){var E=this;c!=="readonly"&&d.forEach(function(z){var j,A=(j=h[z])===null||j===void 0?void 0:j.yProps;A&&(d=d.concat(A.map(function(U){return U.updatesTable})))}),this.db=l,this.mode=c,this.storeNames=d,this.schema=h,this.chromeTransactionDurability=p,this.idbtrans=null,this.on=Cl(this,"complete","error","abort"),this.parent=b||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new de(function(z,j){E._resolve=z,E._reject=j}),this._completion.then(function(){E.active=!1,E.on.complete.fire()},function(z){var j=E.active;return E.active=!1,E.on.error.fire(z),E.parent?E.parent._reject(z):j&&E.idbtrans&&E.idbtrans.abort(),Tn(z)})})}function Ic(l,s,c,d,h,p,b,E){return{name:l,keyPath:s,unique:c,multi:d,auto:h,compound:p,src:(c&&!b?"&":"")+(d?"*":"")+(h?"++":"")+J0(s),type:E}}function J0(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function Qc(l,s,c){return{name:l,primKey:s,indexes:c,mappedClass:null,idxByName:ee(c,function(d){return[d.name,d]})}}function F2(l){return l.length===1?l[0]:l}var jl=function(l){try{return l.only([[]]),jl=function(){return[[]]},[[]]}catch{return jl=function(){return _r},_r}};function Zc(l){return l==null?function(){}:typeof l=="string"?J2(l):function(s){return ve(s,l)}}function J2(l){var s=l.split(".");return s.length===1?function(c){return c[l]}:function(c){return ve(c,l)}}function em(l){return[].slice.call(l)}var eb=0;function Ol(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function nb(l,s,c){function d(q,Q){var R=em(q.objectStoreNames),B=R.length>0?Q.objectStore(R[0]):{};return{schema:{name:q.name,tables:R.map(function(k){return Q.objectStore(k)}).map(function(k){var Y=k.keyPath,F=k.autoIncrement,Z=m(Y),K=Y==null,G={},ce={name:k.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:K,compound:Z,keyPath:Y,autoIncrement:F,unique:!0,extractKey:Zc(Y)},indexes:em(k.indexNames).map(function(se){return k.index(se)}).map(function(se){var ue=se.name,ge=se.unique,Le=se.multiEntry,Se=se.keyPath,be=m(Se),ze={name:ue,compound:be,keyPath:Se,unique:ge,multiEntry:Le,extractKey:Zc(Se)};return G[Ol(Se)]=ze,ze}),getIndexByKeyPath:function(se){return G[Ol(se)]}};return G[":id"]=ce.primaryKey,Y!=null&&(G[Ol(Y)]=ce.primaryKey),ce})},hasGetAll:R.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function h(q){if(q.type===3)return null;if(q.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Q=q.lower,R=q.upper,B=q.lowerOpen,k=q.upperOpen,Y=Q===void 0?R===void 0?null:s.upperBound(R,!!k):R===void 0?s.lowerBound(Q,!!B):s.bound(Q,R,!!B,!!k);return Y}function p(q){var Q=q.name;function R(Y){var F=Y.trans,Z=Y.type,K=Y.keys,G=Y.values,ce=Y.range;return new Promise(function(se,ue){se=pn(se);var ge=F.objectStore(Q),Le=ge.keyPath==null,Se=Z==="put"||Z==="add";if(!Se&&Z!=="delete"&&Z!=="deleteRange")throw new Error("Invalid operation type: "+Z);var be=(K||G||{length:1}).length;if(K&&G&&K.length!==G.length)throw new Error("Given keys array must have same length as given values array.");if(be===0)return se({numFailures:0,failures:{},results:[],lastResult:void 0});var ze,_e=[],ln=[],we=0,On=function(Pn){++we,Nl(Pn)};if(Z==="deleteRange"){if(ce.type===4)return se({numFailures:we,failures:ln,results:[],lastResult:void 0});ce.type===3?_e.push(ze=ge.clear()):_e.push(ze=ge.delete(h(ce)))}else{var Dt=Se?Le?[G,K]:[G,null]:[K,null],tt=Dt[0],Dr=Dt[1];if(Se)for(var Wn=0;Wn<be;++Wn)_e.push(ze=Dr&&Dr[Wn]!==void 0?ge[Z](tt[Wn],Dr[Wn]):ge[Z](tt[Wn])),ze.onerror=On;else for(var Wn=0;Wn<be;++Wn)_e.push(ze=ge[Z](tt[Wn])),ze.onerror=On}var At=function(Pn){var Ar=Pn.target.result;_e.forEach(function(Vt,So){return Vt.error!=null&&(ln[So]=Vt.error)}),se({numFailures:we,failures:ln,results:Z==="delete"?K:_e.map(function(Vt){return Vt.result}),lastResult:Ar})};ze.onerror=function(Pn){On(Pn),At(Pn)},ze.onsuccess=At})}function B(Y){var F=Y.trans,Z=Y.values,K=Y.query,G=Y.reverse,ce=Y.unique;return new Promise(function(se,ue){se=pn(se);var ge=K.index,Le=K.range,Se=F.objectStore(Q),be=ge.isPrimaryKey?Se:Se.index(ge.name),ze=G?ce?"prevunique":"prev":ce?"nextunique":"next",_e=Z||!("openKeyCursor"in be)?be.openCursor(h(Le),ze):be.openKeyCursor(h(Le),ze);_e.onerror=Kt(ue),_e.onsuccess=pn(function(ln){var we=_e.result;if(!we){se(null);return}we.___id=++eb,we.done=!1;var On=we.continue.bind(we),Dt=we.continuePrimaryKey;Dt&&(Dt=Dt.bind(we));var tt=we.advance.bind(we),Dr=function(){throw new Error("Cursor not started")},Wn=function(){throw new Error("Cursor not stopped")};we.trans=F,we.stop=we.continue=we.continuePrimaryKey=we.advance=Dr,we.fail=pn(ue),we.next=function(){var At=this,Pn=1;return this.start(function(){return Pn--?At.continue():At.stop()}).then(function(){return At})},we.start=function(At){var Pn=new Promise(function(Vt,So){Vt=pn(Vt),_e.onerror=Kt(So),we.fail=So,we.stop=function(Kb){we.stop=we.continue=we.continuePrimaryKey=we.advance=Wn,Vt(Kb)}}),Ar=function(){if(_e.result)try{At()}catch(Vt){we.fail(Vt)}else we.done=!0,we.start=function(){throw new Error("Cursor behind last entry")},we.stop()};return _e.onsuccess=pn(function(Vt){_e.onsuccess=Ar,Ar()}),we.continue=On,we.continuePrimaryKey=Dt,we.advance=tt,Ar(),Pn},se(we)},ue)})}function k(Y,F){return function(Z){return new Promise(function(K,G){var ce;K=pn(K);var se=Z.trans,ue=Z.values,ge=Z.limit,Le=Z.query,Se=(ce=Z.direction)!==null&&ce!==void 0?ce:"next",be=ge===1/0?void 0:ge,ze=Le.index,_e=Le.range,ln=se.objectStore(Q),we=ze.isPrimaryKey?ln:ln.index(ze.name),On=h(_e);if(ge===0)return K({result:[]});if(F){var Dt={query:On,count:be,direction:Se},tt=ue?we.getAll(Dt):we.getAllKeys(Dt);tt.onsuccess=function(Pn){return K({result:Pn.target.result})},tt.onerror=Kt(G)}else if(Y&&Se==="next"){var tt=ue?we.getAll(On,be):we.getAllKeys(On,be);tt.onsuccess=function(Ar){return K({result:Ar.target.result})},tt.onerror=Kt(G)}else{var Dr=0,Wn=ue||!("openKeyCursor"in we)?we.openCursor(On,Se):we.openKeyCursor(On,Se),At=[];Wn.onsuccess=function(){var Pn=Wn.result;if(!Pn)return K({result:At});if(At.push(ue?Pn.value:Pn.primaryKey),++Dr===ge)return K({result:At});Pn.continue()},Wn.onerror=Kt(G)}})}}return{name:Q,schema:q,mutate:R,getMany:function(Y){var F=Y.trans,Z=Y.keys;return new Promise(function(K,G){K=pn(K);for(var ce=F.objectStore(Q),se=Z.length,ue=new Array(se),ge=0,Le=0,Se,be=function(we){var On=we.target;(ue[On._pos]=On.result)!=null,++Le===ge&&K(ue)},ze=Kt(G),_e=0;_e<se;++_e){var ln=Z[_e];ln!=null&&(Se=ce.get(Z[_e]),Se._pos=_e,Se.onsuccess=be,Se.onerror=ze,++ge)}ge===0&&K(ue)})},get:function(Y){var F=Y.trans,Z=Y.key;return new Promise(function(K,G){K=pn(K);var ce=F.objectStore(Q),se=ce.get(Z);se.onsuccess=function(ue){return K(ue.target.result)},se.onerror=Kt(G)})},query:k(z,j),openCursor:B,count:function(Y){var F=Y.query,Z=Y.trans,K=F.index,G=F.range;return new Promise(function(ce,se){var ue=Z.objectStore(Q),ge=K.isPrimaryKey?ue:ue.index(K.name),Le=h(G),Se=Le?ge.count(Le):ge.count();Se.onsuccess=pn(function(be){return ce(be.target.result)}),Se.onerror=Kt(se)})}}}var b=d(l,c),E=b.schema,z=b.hasGetAll,j=b.hasIdb3Features,A=E.tables.map(function(q){return p(q)}),U={};return A.forEach(function(q){return U[q.name]=q}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(q){var Q=U[q];if(!Q)throw new Error("Table '".concat(q,"' not found"));return U[q]},MIN_KEY:-1/0,MAX_KEY:jl(s),schema:E}}function tb(l,s){return s.reduce(function(c,d){var h=d.create;return r(r({},c),h(c))},l)}function ab(l,s,c,d){var h=c.IDBKeyRange;c.indexedDB;var p=tb(nb(s,h,d),l.dbcore);return{dbcore:p}}function uo(l,s){var c=s.db,d=ab(l._middlewares,c,l._deps,s);l.core=d.dbcore,l.tables.forEach(function(h){var p=h.name;l.core.schema.tables.some(function(b){return b.name===p})&&(h.core=l.core.table(p),l[p]instanceof l.Table&&(l[p].core=h.core))})}function co(l,s,c,d){c.forEach(function(h){var p=d[h];s.forEach(function(b){var E=C(b,h);(!E||"value"in E&&E.value===void 0)&&(b===l.Transaction.prototype||b instanceof l.Transaction?M(b,h,{get:function(){return this.table(h)},set:function(z){N(this,h,{value:z,writable:!0,configurable:!0,enumerable:!0})}}):b[h]=new l.Table(h,p))})})}function Xc(l,s){s.forEach(function(c){for(var d in c)c[d]instanceof l.Table&&delete c[d]})}function rb(l,s){return l._cfg.version-s._cfg.version}function ib(l,s,c,d){var h=l._dbSchema;c.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=Qc("$meta",tm("")[0],[]),l._storeNames.push("$meta"));var p=l._createTransaction("readwrite",l._storeNames,h);p.create(c),p._completion.catch(d);var b=p._reject.bind(p),E=xe.transless||xe;Ba(function(){if(xe.trans=p,xe.transless=E,s===0)f(h).forEach(function(z){Fc(c,z,h[z].primKey,h[z].indexes)}),uo(l,c),de.follow(function(){return l.on.populate.fire(p)}).catch(b);else return uo(l,c),sb(l,p,s).then(function(z){return ob(l,z,p,c)}).catch(b)})}function lb(l,s){nm(l._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var c=ho(l,l.idbdb,s);mo(l,l._dbSchema,s);for(var d=Wc(c,l._dbSchema),h=function(j){if(j.change.length||j.recreate)return console.warn("Unable to patch indexes of table ".concat(j.name," because it has changes on the type of index or primary key.")),{value:void 0};var A=s.objectStore(j.name);j.add.forEach(function(U){jn&&console.debug("Dexie upgrade patch: Creating missing index ".concat(j.name,".").concat(U.src)),fo(A,U)})},p=0,b=d.change;p<b.length;p++){var E=b[p],z=h(E);if(typeof z=="object")return z.value}}function sb(l,s,c){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(d){return d??c}):de.resolve(c)}function ob(l,s,c,d){var h=[],p=l._versions,b=l._dbSchema=ho(l,l.idbdb,d),E=p.filter(function(j){return j._cfg.version>=s});if(E.length===0)return de.resolve();E.forEach(function(j){h.push(function(){var A=b,U=j._cfg.dbschema;mo(l,A,d),mo(l,U,d),b=l._dbSchema=U;var q=Wc(A,U);q.add.forEach(function(F){Fc(d,F[0],F[1].primKey,F[1].indexes)}),q.change.forEach(function(F){if(F.recreate)throw new ye.Upgrade("Not yet support for changing primary key");var Z=d.objectStore(F.name);F.add.forEach(function(K){return fo(Z,K)}),F.change.forEach(function(K){Z.deleteIndex(K.name),fo(Z,K)}),F.del.forEach(function(K){return Z.deleteIndex(K)})});var Q=j._cfg.contentUpgrade;if(Q&&j._cfg.version>s){uo(l,d),c._memoizedTables={};var R=Re(U);q.del.forEach(function(F){R[F]=A[F]}),Xc(l,[l.Transaction.prototype]),co(l,[l.Transaction.prototype],f(R),R),c.schema=R;var B=Mn(Q);B&&mi();var k,Y=de.follow(function(){if(k=Q(c),k&&B){var F=Ua.bind(null,null);k.then(F,F)}});return k&&typeof k.then=="function"?de.resolve(k):Y.then(function(){return k})}}),h.push(function(A){var U=j._cfg.dbschema;ub(U,A),Xc(l,[l.Transaction.prototype]),co(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),c.schema=l._dbSchema}),h.push(function(A){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===j._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(U){return U!=="$meta"})):A.objectStore("$meta").put(j._cfg.version,"version"))})});function z(){return h.length?de.resolve(h.shift()(c.idbtrans)).then(z):de.resolve()}return z().then(function(){nm(b,d)})}function Wc(l,s){var c={del:[],add:[],change:[]},d;for(d in l)s[d]||c.del.push(d);for(d in s){var h=l[d],p=s[d];if(!h)c.add.push([d,p]);else{var b={name:d,def:p,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(p.primKey.keyPath||"")||h.primKey.auto!==p.primKey.auto)b.recreate=!0,c.change.push(b);else{var E=h.idxByName,z=p.idxByName,j=void 0;for(j in E)z[j]||b.del.push(j);for(j in z){var A=E[j],U=z[j];A?A.src!==U.src&&b.change.push(U):b.add.push(U)}(b.del.length>0||b.add.length>0||b.change.length>0)&&c.change.push(b)}}}return c}function Fc(l,s,c,d){var h=l.db.createObjectStore(s,c.keyPath?{keyPath:c.keyPath,autoIncrement:c.auto}:{autoIncrement:c.auto});return d.forEach(function(p){return fo(h,p)}),h}function nm(l,s){f(l).forEach(function(c){s.db.objectStoreNames.contains(c)||(jn&&console.debug("Dexie: Creating missing table",c),Fc(s,c,l[c].primKey,l[c].indexes))})}function ub(l,s){[].slice.call(s.db.objectStoreNames).forEach(function(c){return l[c]==null&&s.db.deleteObjectStore(c)})}function fo(l,s){l.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function ho(l,s,c){var d={},h=D(s.objectStoreNames,0);return h.forEach(function(p){for(var b=c.objectStore(p),E=b.keyPath,z=Ic(J0(E),E||"",!0,!1,!!b.autoIncrement,E&&typeof E!="string",!0),j=[],A=0;A<b.indexNames.length;++A){var U=b.index(b.indexNames[A]);E=U.keyPath;var q=Ic(U.name,E,!!U.unique,!!U.multiEntry,!1,E&&typeof E!="string",!1);j.push(q)}d[p]=Qc(p,z,j)}),d}function cb(l,s,c){l.verno=s.version/10;var d=l._dbSchema=ho(l,s,c);l._storeNames=D(s.objectStoreNames,0),co(l,[l._allTables],f(d),d)}function fb(l,s){var c=ho(l,l.idbdb,s),d=Wc(c,l._dbSchema);return!(d.add.length||d.change.some(function(h){return h.add.length||h.change.length}))}function mo(l,s,c){for(var d=c.db.objectStoreNames,h=0;h<d.length;++h){var p=d[h],b=c.objectStore(p);l._hasGetAll="getAll"in b;for(var E=0;E<b.indexNames.length;++E){var z=b.indexNames[E],j=b.index(z).keyPath,A=typeof j=="string"?j:"["+D(j).join("+")+"]";if(s[p]){var U=s[p].idxByName[A];U&&(U.name=z,delete s[p].idxByName[A],s[p].idxByName[z]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&o.WorkerGlobalScope&&o instanceof o.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function tm(l){return l.split(",").map(function(s,c){var d,h=s.split(":"),p=(d=h[1])===null||d===void 0?void 0:d.trim();s=h[0].trim();var b=s.replace(/([&*]|\+\+)/g,""),E=/^\[/.test(b)?b.match(/^\[(.*)\]$/)[1].split("+"):b;return Ic(b,E||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),m(E),c===0,p)})}var db=function(){function l(){}return l.prototype._createTableSchema=function(s,c,d){return Qc(s,c,d)},l.prototype._parseIndexSyntax=function(s){return tm(s)},l.prototype._parseStoresSpec=function(s,c){var d=this;f(s).forEach(function(h){if(s[h]!==null){var p=d._parseIndexSyntax(s[h]),b=p.shift();if(!b)throw new ye.Schema("Invalid schema for table "+h+": "+s[h]);if(b.unique=!0,b.multi)throw new ye.Schema("Primary key cannot be multiEntry*");p.forEach(function(z){if(z.auto)throw new ye.Schema("Only primary key can be marked as autoIncrement (++)");if(!z.keyPath)throw new ye.Schema("Index must have a name and cannot be an empty string")});var E=d._createTableSchema(h,b,p);c[h]=E}})},l.prototype.stores=function(s){var c=this.db;this._cfg.storesSource=this._cfg.storesSource?y(this._cfg.storesSource,s):s;var d=c._versions,h={},p={};return d.forEach(function(b){y(h,b._cfg.storesSource),p=b._cfg.dbschema={},b._parseStoresSpec(h,p)}),c._dbSchema=p,Xc(c,[c._allTables,c,c.Transaction.prototype]),co(c,[c._allTables,c,c.Transaction.prototype,this._cfg.tables],f(p),p),c._storeNames=f(p),this},l.prototype.upgrade=function(s){return this._cfg.contentUpgrade=nn(this._cfg.contentUpgrade||te,s),this},l}();function hb(l){return _l(db.prototype,function(c){this.db=l,this._cfg={version:c,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Dl=mb();function mb(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,s=new FinalizationRegistry(function(b){l.delete(b)}),c=function(){return Array.from(l).map(function(b){return b.deref()}).filter(function(b){return b!==void 0})},d=function(b){var E=new WeakRef(b._novip);if(l.add(E),s.register(b._novip,E,E),l.size>b._options.maxConnections){var z=l.values().next().value;l.delete(z),s.unregister(z)}},h=function(b){if(b)for(var E=l.values(),z=E.next();!z.done;){var j=z.value;if(j.deref()===b._novip){l.delete(j),s.unregister(j);return}z=E.next()}};return{toArray:c,add:d,remove:h}}else{var p=[],c=function(){return p},d=function(j){p.push(j._novip)},h=function(j){if(j){var A=p.indexOf(j._novip);A!==-1&&p.splice(A,1)}};return{toArray:c,add:d,remove:h}}}function Jc(l,s){var c=l._dbNamesDB;return c||(c=l._dbNamesDB=new ya(to,{addons:[],indexedDB:l,IDBKeyRange:s}),c.version(1).stores({dbnames:"name"})),c.table("dbnames")}function ef(l){return l&&typeof l.databases=="function"}function pb(l){var s=l.indexedDB,c=l.IDBKeyRange;return ef(s)?Promise.resolve(s.databases()).then(function(d){return d.map(function(h){return h.name}).filter(function(h){return h!==to})}):Jc(s,c).toCollection().primaryKeys()}function vb(l,s){var c=l.indexedDB,d=l.IDBKeyRange;!ef(c)&&s!==to&&Jc(c,d).put({name:s}).catch(te)}function yb(l,s){var c=l.indexedDB,d=l.IDBKeyRange;!ef(c)&&s!==to&&Jc(c,d).delete(s).catch(te)}function nf(l){return Ba(function(){return xe.letThrough=!0,l()})}function gb(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(c){var d=function(){return indexedDB.databases().finally(c)};s=setInterval(d,100),d()}).finally(function(){return clearInterval(s)})}var tf;function af(l){return!("from"in l)}var Xn=function(l,s){if(this)y(this,arguments.length?{d:1,from:l,to:arguments.length>1?s:l}:{d:0});else{var c=new Xn;return l&&"d"in l&&y(c,l),c}};w(Xn.prototype,(tf={add:function(l){return Rl(this,l),this},addKey:function(l){return Al(this,l,l),this},addKeys:function(l){var s=this;return l.forEach(function(c){return Al(s,c,c)}),this},hasKey:function(l){var s=po(this).next(l).value;return s&&ke(s.from,l)<=0&&ke(s.to,l)>=0}},tf[Ye]=function(){return po(this)},tf));function Al(l,s,c){var d=ke(s,c);if(!isNaN(d)){if(d>0)throw RangeError();if(af(l))return y(l,{from:s,to:c,d:1});var h=l.l,p=l.r;if(ke(c,l.from)<0)return h?Al(h,s,c):l.l={from:s,to:c,d:1,l:null,r:null},rm(l);if(ke(s,l.to)>0)return p?Al(p,s,c):l.r={from:s,to:c,d:1,l:null,r:null},rm(l);ke(s,l.from)<0&&(l.from=s,l.l=null,l.d=p?p.d+1:1),ke(c,l.to)>0&&(l.to=c,l.r=null,l.d=l.l?l.l.d+1:1);var b=!l.r;h&&!l.l&&Rl(l,h),p&&b&&Rl(l,p)}}function Rl(l,s){function c(d,h){var p=h.from,b=h.to,E=h.l,z=h.r;Al(d,p,b),E&&c(d,E),z&&c(d,z)}af(s)||c(l,s)}function am(l,s){var c=po(s),d=c.next();if(d.done)return!1;for(var h=d.value,p=po(l),b=p.next(h.from),E=b.value;!d.done&&!b.done;){if(ke(E.from,h.to)<=0&&ke(E.to,h.from)>=0)return!0;ke(h.from,E.from)<0?h=(d=c.next(E.from)).value:E=(b=p.next(h.from)).value}return!1}function po(l){var s=af(l)?null:{s:0,n:l};return{next:function(c){for(var d=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,d)for(;s.n.l&&ke(c,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!d||ke(c,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function rm(l){var s,c,d=(((s=l.r)===null||s===void 0?void 0:s.d)||0)-(((c=l.l)===null||c===void 0?void 0:c.d)||0),h=d>1?"r":d<-1?"l":"";if(h){var p=h==="r"?"l":"r",b=r({},l),E=l[h];l.from=E.from,l.to=E.to,l[h]=E[h],b[h]=E[p],l[p]=b,b.d=im(b)}l.d=im(l)}function im(l){var s=l.r,c=l.l;return(s?c?Math.max(s.d,c.d):s.d:c?c.d:0)+1}function vo(l,s){return f(s).forEach(function(c){l[c]?Rl(l[c],s[c]):l[c]=X(s[c])}),l}function rf(l,s){return l.all||s.all||Object.keys(l).some(function(c){return s[c]&&am(s[c],l[c])})}var jr={},lf={},sf=!1;function yo(l,s){vo(lf,l),sf||(sf=!0,setTimeout(function(){sf=!1;var c=lf;lf={},of(c,!1)},0))}function of(l,s){s===void 0&&(s=!1);var c=new Set;if(l.all)for(var d=0,h=Object.values(jr);d<h.length;d++){var p=h[d];lm(p,l,c,s)}else for(var b in l){var E=/^idb\:\/\/(.*)\/(.*)\//.exec(b);if(E){var z=E[1],j=E[2],p=jr["idb://".concat(z,"/").concat(j)];p&&lm(p,l,c,s)}}c.forEach(function(A){return A()})}function lm(l,s,c,d){for(var h=[],p=0,b=Object.entries(l.queries.query);p<b.length;p++){for(var E=b[p],z=E[0],j=E[1],A=[],U=0,q=j;U<q.length;U++){var Q=q[U];rf(s,Q.obsSet)?Q.subscribers.forEach(function(Y){return c.add(Y)}):d&&A.push(Q)}d&&h.push([z,A])}if(d)for(var R=0,B=h;R<B.length;R++){var k=B[R],z=k[0],A=k[1];l.queries.query[z]=A}}function bb(l){var s=l._state,c=l._deps.indexedDB;if(s.isBeingOpened||l.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?Tn(s.dbOpenError):l});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var d=s.openCanceller,h=Math.round(l.verno*10),p=!1;function b(){if(s.openCanceller!==d)throw new ye.DatabaseClosed("db.open() was cancelled")}var E=s.dbReadyResolve,z=null,j=!1,A=function(){return new de(function(q,Q){if(b(),!c)throw new ye.MissingAPI;var R=l.name,B=s.autoSchema||!h?c.open(R):c.open(R,h);if(!B)throw new ye.MissingAPI;B.onerror=Kt(Q),B.onblocked=pn(l._fireOnBlocked),B.onupgradeneeded=pn(function(k){if(z=B.transaction,s.autoSchema&&!l._options.allowEmptyDB){B.onerror=Nl,z.abort(),B.result.close();var Y=c.deleteDatabase(R);Y.onsuccess=Y.onerror=pn(function(){Q(new ye.NoSuchDatabase("Database ".concat(R," doesnt exist")))})}else{z.onerror=Kt(Q);var F=k.oldVersion>Math.pow(2,62)?0:k.oldVersion;j=F<1,l.idbdb=B.result,p&&lb(l,z),ib(l,F/10,z,Q)}},Q),B.onsuccess=pn(function(){z=null;var k=l.idbdb=B.result,Y=D(k.objectStoreNames);if(Y.length>0)try{var F=k.transaction(F2(Y),"readonly");if(s.autoSchema)cb(l,k,F);else if(mo(l,l._dbSchema,F),!fb(l,F)&&!p)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),k.close(),h=k.version+1,p=!0,q(A());uo(l,F)}catch{}Dl.add(l),k.onversionchange=pn(function(Z){s.vcFired=!0,l.on("versionchange").fire(Z)}),k.onclose=pn(function(){l.close({disableAutoOpen:!1})}),j&&vb(l._deps,R),q()},Q)}).catch(function(q){switch(q==null?void 0:q.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),A();break;case"VersionError":if(h>0)return h=0,A();break}return de.reject(q)})},U=typeof navigator<"u"&&!!c&&c===o.indexedDB;return de.race([d,(U?gb():de.resolve()).then(A)]).then(function(){return b(),s.onReadyBeingFired=[],de.resolve(nf(function(){return l.on.ready.fire(l.vip)})).then(function q(){if(s.onReadyBeingFired.length>0){var Q=s.onReadyBeingFired.reduce(nn,te);return s.onReadyBeingFired=[],de.resolve(nf(function(){return Q(l.vip)})).then(q)}})}).finally(function(){s.openCanceller===d&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(q){s.dbOpenError=q;try{z&&z.abort()}catch{}return d===s.openCanceller&&l._close(),Tn(q)}).finally(function(){s.openComplete=!0,E()}).then(function(){if(j){var q={};l.tables.forEach(function(Q){Q.schema.indexes.forEach(function(R){R.name&&(q["idb://".concat(l.name,"/").concat(Q.name,"/").concat(R.name)]=new Xn(-1/0,[[[]]]))}),q["idb://".concat(l.name,"/").concat(Q.name,"/")]=q["idb://".concat(l.name,"/").concat(Q.name,"/:dels")]=new Xn(-1/0,[[[]]])}),qa(oo).fire(q),of(q,!0)}return l})}function uf(l){var s=function(b){return l.next(b)},c=function(b){return l.throw(b)},d=p(s),h=p(c);function p(b){return function(E){var z=b(E),j=z.value;return z.done?j:!j||typeof j.then!="function"?m(j)?Promise.all(j).then(d,h):d(j):j.then(d,h)}}return p(s)()}function xb(l,s,c){var d=arguments.length;if(d<2)throw new ye.InvalidArgument("Too few arguments");for(var h=new Array(d-1);--d;)h[d-1]=arguments[d];c=h.pop();var p=Ie(h);return[l,p,c]}function sm(l,s,c,d,h){return de.resolve().then(function(){var p=xe.transless||xe,b=l._createTransaction(s,c,l._dbSchema,d);b.explicit=!0;var E={trans:b,transless:p};if(d)b.idbtrans=d.idbtrans;else try{b.create(),b.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(U){return U.name===Nn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return sm(l,s,c,null,h)})):Tn(U)}var z=Mn(h);z&&mi();var j,A=de.follow(function(){if(j=h.call(b,b),j)if(z){var U=Ua.bind(null,null);j.then(U,U)}else typeof j.next=="function"&&typeof j.throw=="function"&&(j=uf(j))},E);return(j&&typeof j.then=="function"?de.resolve(j).then(function(U){return b.active?U:Tn(new ye.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):A.then(function(){return j})).then(function(U){return d&&b._resolve(),b._completion.then(function(){return U})}).catch(function(U){return b._reject(U),Tn(U)})})}function go(l,s,c){for(var d=m(l)?l.slice():[l],h=0;h<c;++h)d.push(s);return d}function Sb(l){return r(r({},l),{table:function(s){var c=l.table(s),d=c.schema,h=Object.create(null),p=[];function b(B,k,Y){var F=Ol(B),Z=h[F]=h[F]||[],K=B==null?0:typeof B=="string"?1:B.length,G=k>0,ce=r(r({},Y),{name:G?"".concat(F,"(virtual-from:").concat(Y.name,")"):Y.name,lowLevelIndex:Y,isVirtual:G,keyTail:k,keyLength:K,extractKey:Zc(B),unique:!G&&Y.unique});if(Z.push(ce),ce.isPrimaryKey||p.push(ce),K>1){var se=K===2?B[0]:B.slice(0,K-1);b(se,k+1,Y)}return Z.sort(function(ue,ge){return ue.keyTail-ge.keyTail}),ce}var E=b(d.primaryKey.keyPath,0,d.primaryKey);h[":id"]=[E];for(var z=0,j=d.indexes;z<j.length;z++){var A=j[z];b(A.keyPath,0,A)}function U(B){var k=h[Ol(B)];return k&&k[0]}function q(B,k){return{type:B.type===1?2:B.type,lower:go(B.lower,B.lowerOpen?l.MAX_KEY:l.MIN_KEY,k),lowerOpen:!0,upper:go(B.upper,B.upperOpen?l.MIN_KEY:l.MAX_KEY,k),upperOpen:!0}}function Q(B){var k=B.query.index;return k.isVirtual?r(r({},B),{query:{index:k.lowLevelIndex,range:q(B.query.range,k.keyTail)}}):B}var R=r(r({},c),{schema:r(r({},d),{primaryKey:E,indexes:p,getIndexByKeyPath:U}),count:function(B){return c.count(Q(B))},query:function(B){return c.query(Q(B))},openCursor:function(B){var k=B.query.index,Y=k.keyTail,F=k.isVirtual,Z=k.keyLength;if(!F)return c.openCursor(B);function K(G){function ce(ue){ue!=null?G.continue(go(ue,B.reverse?l.MAX_KEY:l.MIN_KEY,Y)):B.unique?G.continue(G.key.slice(0,Z).concat(B.reverse?l.MIN_KEY:l.MAX_KEY,Y)):G.continue()}var se=Object.create(G,{continue:{value:ce},continuePrimaryKey:{value:function(ue,ge){G.continuePrimaryKey(go(ue,l.MAX_KEY,Y),ge)}},primaryKey:{get:function(){return G.primaryKey}},key:{get:function(){var ue=G.key;return Z===1?ue[0]:ue.slice(0,Z)}},value:{get:function(){return G.value}}});return se}return c.openCursor(Q(B)).then(function(G){return G&&K(G)})}});return R}})}var wb={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Sb};function cf(l,s,c,d){return c=c||{},d=d||"",f(l).forEach(function(h){if(!x(s,h))c[d+h]=void 0;else{var p=l[h],b=s[h];if(typeof p=="object"&&typeof b=="object"&&p&&b){var E=Pe(p),z=Pe(b);E!==z?c[d+h]=s[h]:E==="Object"?cf(p,b,c,d+h+"."):p!==b&&(c[d+h]=s[h])}else p!==b&&(c[d+h]=s[h])}}),f(s).forEach(function(h){x(l,h)||(c[d+h]=s[h])}),c}function ff(l,s){return s.type==="delete"?s.keys:s.keys||s.values.map(l.extractKey)}var Tb={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return r(r({},l),{table:function(s){var c=l.table(s),d=c.schema.primaryKey,h=r(r({},c),{mutate:function(p){var b=xe.trans,E=b.table(s).hook,z=E.deleting,j=E.creating,A=E.updating;switch(p.type){case"add":if(j.fire===te)break;return b._promise("readwrite",function(){return U(p)},!0);case"put":if(j.fire===te&&A.fire===te)break;return b._promise("readwrite",function(){return U(p)},!0);case"delete":if(z.fire===te)break;return b._promise("readwrite",function(){return U(p)},!0);case"deleteRange":if(z.fire===te)break;return b._promise("readwrite",function(){return q(p)},!0)}return c.mutate(p);function U(R){var B=xe.trans,k=R.keys||ff(d,R);if(!k)throw new Error("Keys missing");return R=R.type==="add"||R.type==="put"?r(r({},R),{keys:k}):r({},R),R.type!=="delete"&&(R.values=i([],R.values)),R.keys&&(R.keys=i([],R.keys)),Eb(c,R,k).then(function(Y){var F=k.map(function(Z,K){var G=Y[K],ce={onerror:null,onsuccess:null};if(R.type==="delete")z.fire.call(ce,Z,G,B);else if(R.type==="add"||G===void 0){var se=j.fire.call(ce,Z,R.values[K],B);Z==null&&se!=null&&(Z=se,R.keys[K]=Z,d.outbound||he(R.values[K],d.keyPath,Z))}else{var ue=cf(G,R.values[K]),ge=A.fire.call(ce,ue,Z,G,B);if(ge){var Le=R.values[K];Object.keys(ge).forEach(function(Se){x(Le,Se)?Le[Se]=ge[Se]:he(Le,Se,ge[Se])})}}return ce});return c.mutate(R).then(function(Z){for(var K=Z.failures,G=Z.results,ce=Z.numFailures,se=Z.lastResult,ue=0;ue<k.length;++ue){var ge=G?G[ue]:k[ue],Le=F[ue];ge==null?Le.onerror&&Le.onerror(K[ue]):Le.onsuccess&&Le.onsuccess(R.type==="put"&&Y[ue]?R.values[ue]:ge)}return{failures:K,results:G,numFailures:ce,lastResult:se}}).catch(function(Z){return F.forEach(function(K){return K.onerror&&K.onerror(Z)}),Promise.reject(Z)})})}function q(R){return Q(R.trans,R.range,1e4)}function Q(R,B,k){return c.query({trans:R,values:!1,query:{index:d,range:B},limit:k}).then(function(Y){var F=Y.result;return U({type:"delete",keys:F,trans:R}).then(function(Z){return Z.numFailures>0?Promise.reject(Z.failures[0]):F.length<k?{failures:[],numFailures:0,lastResult:void 0}:Q(R,r(r({},B),{lower:F[F.length-1],lowerOpen:!0}),k)})})}}});return h}})}};function Eb(l,s,c){return s.type==="add"?Promise.resolve([]):l.getMany({trans:s.trans,keys:c,cache:"immutable"})}function om(l,s,c){try{if(!s||s.keys.length<l.length)return null;for(var d=[],h=0,p=0;h<s.keys.length&&p<l.length;++h)ke(s.keys[h],l[p])===0&&(d.push(c?pe(s.values[h]):s.values[h]),++p);return d.length===l.length?d:null}catch{return null}}var zb={stack:"dbcore",level:-1,create:function(l){return{table:function(s){var c=l.table(s);return r(r({},c),{getMany:function(d){if(!d.cache)return c.getMany(d);var h=om(d.keys,d.trans._cache,d.cache==="clone");return h?de.resolve(h):c.getMany(d).then(function(p){return d.trans._cache={keys:d.keys,values:d.cache==="clone"?pe(p):p},p})},mutate:function(d){return d.type!=="add"&&(d.trans._cache=null),c.mutate(d)}})}}}};function um(l,s){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function cm(l,s){switch(l){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Cb={stack:"dbcore",level:0,name:"Observability",create:function(l){var s=l.schema.name,c=new Xn(l.MIN_KEY,l.MAX_KEY);return r(r({},l),{transaction:function(d,h,p){if(xe.subscr&&h!=="readonly")throw new ye.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(xe.querier));return l.transaction(d,h,p)},table:function(d){var h=l.table(d),p=h.schema,b=p.primaryKey,E=p.indexes,z=b.extractKey,j=b.outbound,A=b.autoIncrement&&E.filter(function(R){return R.compound&&R.keyPath.includes(b.keyPath)}),U=r(r({},h),{mutate:function(R){var B,k,Y=R.trans,F=R.mutatedParts||(R.mutatedParts={}),Z=function(ze){var _e="idb://".concat(s,"/").concat(d,"/").concat(ze);return F[_e]||(F[_e]=new Xn)},K=Z(""),G=Z(":dels"),ce=R.type,se=R.type==="deleteRange"?[R.range]:R.type==="delete"?[R.keys]:R.values.length<50?[ff(b,R).filter(function(ze){return ze!=null}),R.values]:[],ue=se[0],ge=se[1],Le=R.trans._cache;if(m(ue)){K.addKeys(ue);var Se=ce==="delete"||ue.length===ge.length?om(ue,Le):null;Se||G.addKeys(ue),(Se||ge)&&_b(Z,p,Se,ge)}else if(ue){var be={from:(B=ue.lower)!==null&&B!==void 0?B:l.MIN_KEY,to:(k=ue.upper)!==null&&k!==void 0?k:l.MAX_KEY};G.add(be),K.add(be)}else K.add(c),G.add(c),p.indexes.forEach(function(ze){return Z(ze.name).add(c)});return h.mutate(R).then(function(ze){return ue&&(R.type==="add"||R.type==="put")&&(K.addKeys(ze.results),A&&A.forEach(function(_e){for(var ln=R.values.map(function(tt){return _e.extractKey(tt)}),we=_e.keyPath.findIndex(function(tt){return tt===b.keyPath}),On=0,Dt=ze.results.length;On<Dt;++On)ln[On][we]=ze.results[On];Z(_e.name).addKeys(ln)})),Y.mutatedParts=vo(Y.mutatedParts||{},F),ze})}}),q=function(R){var B,k,Y=R.query,F=Y.index,Z=Y.range;return[F,new Xn((B=Z.lower)!==null&&B!==void 0?B:l.MIN_KEY,(k=Z.upper)!==null&&k!==void 0?k:l.MAX_KEY)]},Q={get:function(R){return[b,new Xn(R.key)]},getMany:function(R){return[b,new Xn().addKeys(R.keys)]},count:q,query:q,openCursor:q};return f(Q).forEach(function(R){U[R]=function(B){var k=xe.subscr,Y=!!k,F=um(xe,h)&&cm(R,B),Z=F?B.obsSet={}:k;if(Y){var K=function(Se){var be="idb://".concat(s,"/").concat(d,"/").concat(Se);return Z[be]||(Z[be]=new Xn)},G=K(""),ce=K(":dels"),se=Q[R](B),ue=se[0],ge=se[1];if(R==="query"&&ue.isPrimaryKey&&!B.values?ce.add(ge):K(ue.name||"").add(ge),!ue.isPrimaryKey)if(R==="count")ce.add(c);else{var Le=R==="query"&&j&&B.values&&h.query(r(r({},B),{values:!1}));return h[R].apply(this,arguments).then(function(Se){if(R==="query"){if(j&&B.values)return Le.then(function(ln){var we=ln.result;return G.addKeys(we),Se});var be=B.values?Se.result.map(z):Se.result;B.values?G.addKeys(be):ce.addKeys(be)}else if(R==="openCursor"){var ze=Se,_e=B.values;return ze&&Object.create(ze,{key:{get:function(){return ce.addKey(ze.primaryKey),ze.key}},primaryKey:{get:function(){var ln=ze.primaryKey;return ce.addKey(ln),ln}},value:{get:function(){return _e&&G.addKey(ze.primaryKey),ze.value}}})}return Se})}}return h[R].apply(this,arguments)}}),U}})}};function _b(l,s,c,d){function h(p){var b=l(p.name||"");function E(j){return j!=null?p.extractKey(j):null}var z=function(j){return p.multiEntry&&m(j)?j.forEach(function(A){return b.addKey(A)}):b.addKey(j)};(c||d).forEach(function(j,A){var U=c&&E(c[A]),q=d&&E(d[A]);ke(U,q)!==0&&(U!=null&&z(U),q!=null&&z(q))})}s.indexes.forEach(h)}function fm(l,s,c){if(c.numFailures===0)return s;if(s.type==="deleteRange")return null;var d=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(c.numFailures===d)return null;var h=r({},s);return m(h.keys)&&(h.keys=h.keys.filter(function(p,b){return!(b in c.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(p,b){return!(b in c.failures)})),h}function Nb(l,s){return s.lower===void 0?!0:s.lowerOpen?ke(l,s.lower)>0:ke(l,s.lower)>=0}function jb(l,s){return s.upper===void 0?!0:s.upperOpen?ke(l,s.upper)<0:ke(l,s.upper)<=0}function df(l,s){return Nb(l,s)&&jb(l,s)}function dm(l,s,c,d,h,p){if(!c||c.length===0)return l;var b=s.query.index,E=b.multiEntry,z=s.query.range,j=d.schema.primaryKey,A=j.extractKey,U=b.extractKey,q=(b.lowLevelIndex||b).extractKey,Q=c.reduce(function(B,k){var Y=B,F=[];if(k.type==="add"||k.type==="put")for(var Z=new Xn,K=k.values.length-1;K>=0;--K){var G=k.values[K],ce=A(G);if(!Z.hasKey(ce)){var se=U(G);(E&&m(se)?se.some(function(be){return df(be,z)}):df(se,z))&&(Z.addKey(ce),F.push(G))}}switch(k.type){case"add":{var ue=new Xn().addKeys(s.values?B.map(function(be){return A(be)}):B);Y=B.concat(s.values?F.filter(function(be){var ze=A(be);return ue.hasKey(ze)?!1:(ue.addKey(ze),!0)}):F.map(function(be){return A(be)}).filter(function(be){return ue.hasKey(be)?!1:(ue.addKey(be),!0)}));break}case"put":{var ge=new Xn().addKeys(k.values.map(function(be){return A(be)}));Y=B.filter(function(be){return!ge.hasKey(s.values?A(be):be)}).concat(s.values?F:F.map(function(be){return A(be)}));break}case"delete":var Le=new Xn().addKeys(k.keys);Y=B.filter(function(be){return!Le.hasKey(s.values?A(be):be)});break;case"deleteRange":var Se=k.range;Y=B.filter(function(be){return!df(A(be),Se)});break}return Y},l);if(Q===l)return l;var R=function(B,k){return ke(q(B),q(k))||ke(A(B),A(k))};return Q.sort(s.direction==="prev"||s.direction==="prevunique"?function(B,k){return R(k,B)}:R),s.limit&&s.limit<1/0&&(Q.length>s.limit?Q.length=s.limit:l.length===s.limit&&Q.length<s.limit&&(h.dirty=!0)),p?Object.freeze(Q):Q}function hm(l,s){return ke(l.lower,s.lower)===0&&ke(l.upper,s.upper)===0&&!!l.lowerOpen==!!s.lowerOpen&&!!l.upperOpen==!!s.upperOpen}function Ob(l,s,c,d){if(l===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var h=ke(l,s);if(h===0){if(c&&d)return 0;if(c)return 1;if(d)return-1}return h}function Db(l,s,c,d){if(l===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var h=ke(l,s);if(h===0){if(c&&d)return 0;if(c)return-1;if(d)return 1}return h}function Ab(l,s){return Ob(l.lower,s.lower,l.lowerOpen,s.lowerOpen)<=0&&Db(l.upper,s.upper,l.upperOpen,s.upperOpen)>=0}function Rb(l,s,c,d){var h,p=jr["idb://".concat(l,"/").concat(s)];if(!p)return[];var b=p.queries[c];if(!b)return[null,!1,p,null];var E=d.query?d.query.index.name:null,z=b[E||""];if(!z)return[null,!1,p,null];switch(c){case"query":var j=(h=d.direction)!==null&&h!==void 0?h:"next",A=z.find(function(Q){var R;return Q.req.limit===d.limit&&Q.req.values===d.values&&((R=Q.req.direction)!==null&&R!==void 0?R:"next")===j&&hm(Q.req.query.range,d.query.range)});if(A)return[A,!0,p,z];var U=z.find(function(Q){var R,B="limit"in Q.req?Q.req.limit:1/0;return B>=d.limit&&((R=Q.req.direction)!==null&&R!==void 0?R:"next")===j&&(d.values?Q.req.values:!0)&&Ab(Q.req.query.range,d.query.range)});return[U,!1,p,z];case"count":var q=z.find(function(Q){return hm(Q.req.query.range,d.query.range)});return[q,!!q,p,z]}}function Mb(l,s,c,d){l.subscribers.add(c),d.addEventListener("abort",function(){l.subscribers.delete(c),l.subscribers.size===0&&Bb(l,s)})}function Bb(l,s){setTimeout(function(){l.subscribers.size===0&&Qe(s,l)},3e3)}var Ub={stack:"dbcore",level:0,name:"Cache",create:function(l){var s=l.schema.name,c=r(r({},l),{transaction:function(d,h,p){var b=l.transaction(d,h,p);if(h==="readwrite"){var E=new AbortController,z=E.signal,j=function(A){return function(){if(E.abort(),h==="readwrite"){for(var U=new Set,q=0,Q=d;q<Q.length;q++){var R=Q[q],B=jr["idb://".concat(s,"/").concat(R)];if(B){var k=l.table(R),Y=B.optimisticOps.filter(function(_e){return _e.trans===b});if(b._explicit&&A&&b.mutatedParts)for(var F=0,Z=Object.values(B.queries.query);F<Z.length;F++)for(var K=Z[F],G=0,ce=K.slice();G<ce.length;G++){var se=ce[G];rf(se.obsSet,b.mutatedParts)&&(Qe(K,se),se.subscribers.forEach(function(_e){return U.add(_e)}))}else if(Y.length>0){B.optimisticOps=B.optimisticOps.filter(function(_e){return _e.trans!==b});for(var ue=0,ge=Object.values(B.queries.query);ue<ge.length;ue++)for(var K=ge[ue],Le=0,Se=K.slice();Le<Se.length;Le++){var se=Se[Le];if(se.res!=null&&b.mutatedParts)if(A&&!se.dirty){var be=Object.isFrozen(se.res),ze=dm(se.res,se.req,Y,k,se,be);se.dirty?(Qe(K,se),se.subscribers.forEach(function(we){return U.add(we)})):ze!==se.res&&(se.res=ze,se.promise=de.resolve({result:ze}))}else se.dirty&&Qe(K,se),se.subscribers.forEach(function(we){return U.add(we)})}}}}U.forEach(function(_e){return _e()})}}};b.addEventListener("abort",j(!1),{signal:z}),b.addEventListener("error",j(!1),{signal:z}),b.addEventListener("complete",j(!0),{signal:z})}return b},table:function(d){var h=l.table(d),p=h.schema.primaryKey,b=r(r({},h),{mutate:function(E){var z=xe.trans;if(p.outbound||z.db._options.cache==="disabled"||z.explicit||z.idbtrans.mode!=="readwrite")return h.mutate(E);var j=jr["idb://".concat(s,"/").concat(d)];if(!j)return h.mutate(E);var A=h.mutate(E);return(E.type==="add"||E.type==="put")&&(E.values.length>=50||ff(p,E).some(function(U){return U==null}))?A.then(function(U){var q=r(r({},E),{values:E.values.map(function(R,B){var k;if(U.failures[B])return R;var Y=!((k=p.keyPath)===null||k===void 0)&&k.includes(".")?pe(R):r({},R);return he(Y,p.keyPath,U.results[B]),Y})}),Q=fm(j,q,U);j.optimisticOps.push(Q),queueMicrotask(function(){return E.mutatedParts&&yo(E.mutatedParts)})}):(j.optimisticOps.push(E),E.mutatedParts&&yo(E.mutatedParts),A.then(function(U){if(U.numFailures>0){Qe(j.optimisticOps,E);var q=fm(j,E,U);q&&j.optimisticOps.push(q),E.mutatedParts&&yo(E.mutatedParts)}}),A.catch(function(){Qe(j.optimisticOps,E),E.mutatedParts&&yo(E.mutatedParts)})),A},query:function(E){var z;if(!um(xe,h)||!cm("query",E))return h.query(E);var j=((z=xe.trans)===null||z===void 0?void 0:z.db._options.cache)==="immutable",A=xe,U=A.requery,q=A.signal,Q=Rb(s,d,"query",E),R=Q[0],B=Q[1],k=Q[2],Y=Q[3];if(R&&B)R.obsSet=E.obsSet;else{var F=h.query(E).then(function(Z){var K=Z.result;if(R&&(R.res=K),j){for(var G=0,ce=K.length;G<ce;++G)Object.freeze(K[G]);Object.freeze(K)}return Z}).catch(function(Z){return Y&&R&&Qe(Y,R),Promise.reject(Z)});R={obsSet:E.obsSet,promise:F,subscribers:new Set,type:"query",req:E,dirty:!1},Y?Y.push(R):(Y=[R],k||(k=jr["idb://".concat(s,"/").concat(d)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),k.queries.query[E.query.index.name||""]=Y)}return Mb(R,Y,U,q),R.promise.then(function(Z){var K=dm(Z.result,E,k==null?void 0:k.optimisticOps,h,R,j);return{result:j?K:pe(K)}})}});return b}});return c}};function bo(l,s){return new Proxy(l,{get:function(c,d,h){return d==="db"?s:Reflect.get(c,d,h)}})}var ya=function(){function l(s,c){var d=this;this._middlewares={},this.verno=0;var h=l.dependencies;this._options=c=r({addons:l.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:k0},c),this._deps={indexedDB:c.indexedDB,IDBKeyRange:c.IDBKeyRange};var p=c.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var b={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:te,dbReadyPromise:null,cancelOpen:te,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:c.autoOpen};b.dbReadyPromise=new de(function(z){b.dbReadyResolve=z}),b.openCanceller=new de(function(z,j){b.cancelOpen=j}),this._state=b,this.name=s,this.on=Cl(this,"populate","blocked","versionchange","close",{ready:[nn,te]}),this.once=function(z,j){var A=function(){for(var U=[],q=0;q<arguments.length;q++)U[q]=arguments[q];d.on(z).unsubscribe(A),j.apply(d,U)};return d.on(z,A)},this.on.ready.subscribe=V(this.on.ready.subscribe,function(z){return function(j,A){l.vip(function(){var U=d._state;if(U.openComplete)U.dbOpenError||de.resolve().then(j),A&&z(j);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(j),A&&z(j);else{z(j);var q=d;A||z(function Q(){q.on.ready.unsubscribe(j),q.on.ready.unsubscribe(Q)})}})}}),this.Collection=K2(this),this.Table=Y2(this),this.Transaction=W2(this),this.Version=hb(this),this.WhereClause=Z2(this),this.on("versionchange",function(z){z.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(d.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(d.name,"'. Closing db now to resume the delete request.")),d.close({disableAutoOpen:!1})}),this.on("blocked",function(z){!z.newVersion||z.newVersion<z.oldVersion?console.warn("Dexie.delete('".concat(d.name,"') was blocked")):console.warn("Upgrade '".concat(d.name,"' blocked by other connection holding version ").concat(z.oldVersion/10))}),this._maxKey=jl(c.IDBKeyRange),this._createTransaction=function(z,j,A,U){return new d.Transaction(z,j,A,d._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(z){d.on("blocked").fire(z),Dl.toArray().filter(function(j){return j.name===d.name&&j!==d&&!j._state.vcFired}).map(function(j){return j.on("versionchange").fire(z)})},this.use(zb),this.use(Ub),this.use(Cb),this.use(wb),this.use(Tb);var E=new Proxy(this,{get:function(z,j,A){if(j==="_vip")return!0;if(j==="table")return function(q){return bo(d.table(q),E)};var U=Reflect.get(z,j,A);return U instanceof I0?bo(U,E):j==="tables"?U.map(function(q){return bo(q,E)}):j==="_createTransaction"?function(){var q=U.apply(this,arguments);return bo(q,E)}:U}});this.vip=E,p.forEach(function(z){return z(d)})}return l.prototype.version=function(s){if(isNaN(s)||s<.1)throw new ye.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new ye.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var c=this._versions,d=c.filter(function(h){return h._cfg.version===s})[0];return d||(d=new this.Version(s),c.push(d),c.sort(rb),d.stores({}),this._state.autoSchema=!1,d)},l.prototype._whenReady=function(s){var c=this;return this.idbdb&&(this._state.openComplete||xe.letThrough||this._vip)?s():new de(function(d,h){if(c._state.openComplete)return h(new ye.DatabaseClosed(c._state.dbOpenError));if(!c._state.isBeingOpened){if(!c._state.autoOpen){h(new ye.DatabaseClosed);return}c.open().catch(te)}c._state.dbReadyPromise.then(d,h)}).then(s)},l.prototype.use=function(s){var c=s.stack,d=s.create,h=s.level,p=s.name;p&&this.unuse({stack:c,name:p});var b=this._middlewares[c]||(this._middlewares[c]=[]);return b.push({stack:c,create:d,level:h??10,name:p}),b.sort(function(E,z){return E.level-z.level}),this},l.prototype.unuse=function(s){var c=s.stack,d=s.name,h=s.create;return c&&this._middlewares[c]&&(this._middlewares[c]=this._middlewares[c].filter(function(p){return h?p.create!==h:d?p.name!==d:!1})),this},l.prototype.open=function(){var s=this;return Cr(pa,function(){return bb(s)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(Dl.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new de(function(c){s.dbReadyResolve=c}),s.openCanceller=new de(function(c,d){s.cancelOpen=d}))},l.prototype.close=function(s){var c=s===void 0?{disableAutoOpen:!0}:s,d=c.disableAutoOpen,h=this._state;d?(h.isBeingOpened&&h.cancelOpen(new ye.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new ye.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},l.prototype.delete=function(s){var c=this;s===void 0&&(s={disableAutoOpen:!0});var d=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new de(function(p,b){var E=function(){c.close(s);var z=c._deps.indexedDB.deleteDatabase(c.name);z.onsuccess=pn(function(){yb(c._deps,c.name),p()}),z.onerror=Kt(b),z.onblocked=c._fireOnBlocked};if(d)throw new ye.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(E):E()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var s=this;return f(this._allTables).map(function(c){return s._allTables[c]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var s=xb.apply(this,arguments);return this._transaction.apply(this,s)},l.prototype._transaction=function(s,c,d){var h=this,p=xe.trans;(!p||p.db!==this||s.indexOf("!")!==-1)&&(p=null);var b=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var E,z;try{if(z=c.map(function(A){var U=A instanceof h.Table?A.name:A;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),s=="r"||s===Pc)E=Pc;else if(s=="rw"||s==Kc)E=Kc;else throw new ye.InvalidArgument("Invalid transaction mode: "+s);if(p){if(p.mode===Pc&&E===Kc)if(b)p=null;else throw new ye.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");p&&z.forEach(function(A){if(p&&p.storeNames.indexOf(A)===-1)if(b)p=null;else throw new ye.SubTransaction("Table "+A+" not included in parent transaction.")}),b&&p&&!p.active&&(p=null)}}catch(A){return p?p._promise(null,function(U,q){q(A)}):Tn(A)}var j=sm.bind(null,this,E,z,p,d);return p?p._promise(E,j,"lock"):xe.trans?Cr(xe.transless,function(){return h._whenReady(j)}):this._whenReady(j)},l.prototype.table=function(s){if(!x(this._allTables,s))throw new ye.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},l}(),Hb=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Lb=function(){function l(s){this._subscribe=s}return l.prototype.subscribe=function(s,c,d){return this._subscribe(!s||typeof s=="function"?{next:s,error:c,complete:d}:s)},l.prototype[Hb]=function(){return this},l}(),xo;try{xo={indexedDB:o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB,IDBKeyRange:o.IDBKeyRange||o.webkitIDBKeyRange}}catch{xo={indexedDB:null,IDBKeyRange:null}}function mm(l){var s=!1,c,d=new Lb(function(h){var p=Mn(l);function b(Y){var F=di();try{p&&mi();var Z=Ba(l,Y);return p&&(Z=Z.finally(Ua)),Z}finally{F&&hi()}}var E=!1,z,j={},A={},U={get closed(){return E},unsubscribe:function(){E||(E=!0,z&&z.abort(),q&&qa.storagemutated.unsubscribe(B))}};h.start&&h.start(U);var q=!1,Q=function(){return qc(k)};function R(){return rf(A,j)}var B=function(Y){vo(j,Y),R()&&Q()},k=function(){if(!(E||!xo.indexedDB)){j={};var Y={};z&&z.abort(),z=new AbortController;var F={subscr:Y,signal:z.signal,requery:Q,querier:l,trans:null},Z=b(F);q||(qa.storagemutated.subscribe(B),q=!0),Promise.resolve(Z).then(function(K){s=!0,c=K,!(E||F.signal.aborted)&&(R()?Q():(A=Y,R()?Q():(j={},qc(function(){return!E&&h.next&&h.next(K)}))))},function(K){E||F.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(K==null?void 0:K.name)||E||qc(function(){E||h.error&&h.error(K)}))})}};return setTimeout(Q,0),U});return d.hasValue=function(){return s},d.getValue=function(){return c},d}var Or=ya;w(Or,r(r({},Ma),{delete:function(l){var s=new Or(l,{addons:[]});return s.delete()},exists:function(l){return new Or(l,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return pb(Or.dependencies).then(l)}catch{return Tn(new ye.MissingAPI)}},defineClass:function(){function l(s){y(this,s)}return l},ignoreTransaction:function(l){return xe.trans?Cr(xe.transless||pa,l):l()},vip:nf,async:function(l){return function(){try{var s=uf(l.apply(this,arguments));return!s||typeof s.then!="function"?de.resolve(s):s}catch(c){return Tn(c)}}},spawn:function(l,s,c){try{var d=uf(l.apply(c,s||[]));return!d||typeof d.then!="function"?de.resolve(d):d}catch(h){return Tn(h)}},currentTransaction:{get:function(){return xe.trans||null}},waitFor:function(l,s){var c=de.resolve(typeof l=="function"?Or.ignoreTransaction(l):l).timeout(s||6e4);return xe.trans?xe.trans.waitFor(c):c},Promise:de,debug:{get:function(){return jn},set:function(l){Sr(l)}},derive:H,extend:y,props:w,override:V,Events:Cl,on:qa,liveQuery:mm,extendObservabilitySet:vo,getByKeyPath:ve,setByKeyPath:he,delByKeyPath:Ae,shallowClone:Re,deepClone:pe,getObjectDiff:cf,cmp:ke,asap:J,minKey:kc,addons:[],connections:{get:Dl.toArray},errnames:Nn,dependencies:xo,cache:jr,semVer:q0,version:q0.split(".").map(function(l){return parseInt(l)}).reduce(function(l,s,c){return l+s/Math.pow(10,c*2)})})),Or.maxKey=jl(Or.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(qa(oo,function(l){if(!Ya){var s;s=new CustomEvent(Gc,{detail:l}),Ya=!0,dispatchEvent(s),Ya=!1}}),addEventListener(Gc,function(l){var s=l.detail;Ya||hf(s)}));function hf(l){var s=Ya;try{Ya=!0,qa.storagemutated.fire(l),of(l,!0)}finally{Ya=s}}var Ya=!1,ka,mf=function(){};typeof BroadcastChannel<"u"&&(mf=function(){ka=new BroadcastChannel(Gc),ka.onmessage=function(l){return l.data&&hf(l.data)}},mf(),typeof ka.unref=="function"&&ka.unref(),qa(oo,function(l){Ya||ka.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!ya.disableBfCache&&l.persisted){jn&&console.debug("Dexie: handling persisted pagehide"),ka==null||ka.close();for(var s=0,c=Dl.toArray();s<c.length;s++){var d=c[s];d.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!ya.disableBfCache&&l.persisted&&(jn&&console.debug("Dexie: handling persisted pageshow"),mf(),hf({all:new Xn(-1/0,[[]])}))}));function qb(l){return new zl({add:l})}function Yb(l){return new zl({remove:l})}function kb(l,s){return new zl({replacePrefix:[l,s]})}de.rejectionMapper=ma,Sr(jn);var Pb=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:k0,Dexie:ya,Entity:K0,PropModification:zl,RangeSet:Xn,add:qb,cmp:ke,default:ya,liveQuery:mm,mergeRanges:Rl,rangesOverlap:am,remove:Yb,replacePrefix:kb});return r(ya,Pb,{default:ya}),ya})})(r2);var VT=r2.exports;const ph=Gb(VT),uv=Symbol.for("Dexie"),Ju=globalThis[uv]||(globalThis[uv]=ph);if(ph.semVer!==Ju.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${ph.semVer} and ${Ju.semVer}`);const{liveQuery:$C,mergeRanges:GC,rangesOverlap:IC,RangeSet:QC,cmp:ZC,Entity:XC,PropModification:WC,replacePrefix:FC,add:JC,remove:e5,DexieYProvider:n5}=Ju;class $T extends Ju{constructor(){super("bpc");yi(this,"plans");yi(this,"videos");yi(this,"scriptOverrides");yi(this,"settings");yi(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const Ge=new $T;function Qr(){return new Date().toISOString()}function i2(e,n=""){const t=Qr();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const l2="course-intro",s2=e=>`module:${e}`,ms=e=>`handout:${e}`,pu="brand-logo",vu=e=>`topic:${e}:doc`,yu=e=>`topic:${e}:video`,gu=e=>`guide:${e}`,Xl=e=>`lesson:${e}:video`,vh=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function Oc(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function lt(e){return Ge.videos.get(e)}async function Li(e,n){await Ge.videos.put({unitId:e,url:n})}async function Yl(e,n){await Ge.videos.put({unitId:e,blob:n})}async function Po(e){await Ge.videos.delete(e)}async function o2(e){var n;return(n=await Ge.scriptOverrides.get(e))==null?void 0:n.markdown}async function GT(e,n){await Ge.scriptOverrides.put({unitId:e,markdown:n})}async function cv(e){await Ge.scriptOverrides.delete(e)}async function fl(e){var n;return(n=await Ge.settings.get(e))==null?void 0:n.value}async function ec(e,n){await Ge.settings.put({key:e,value:n})}async function fv(e){await Ge.settings.delete(e)}async function Xa(){return(await Ge.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function bu(e){return Ge.plans.get(e)}async function Xf(e,n,t,a={}){const r=c2(),i={...i2(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Qr()}:{}};return await Ge.plans.put(i),i}function u2(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function IT(e,n){const t=c2(),a={...e,id:t,createdAt:Qr(),updatedAt:Qr(),name:n.name,version:u2(e.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:e.versionFamilyId??e.id,savedAt:Qr(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await Ge.plans.put(a),a}async function D0(e,n){const t=await Ge.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:Qr()};return await Ge.plans.put(a),a}async function QT(e){await Ge.plans.delete(e)}const dv="savedat-migration-v1",hv="savedat-strict-v2",ZT="2026-12-23T10:06:29Z";async function XT(){if(await fl(dv)===void 0){const a=await Xa();for(const r of a)r.savedAt===void 0&&await Ge.plans.update(r.id,{savedAt:r.updatedAt});await ec(dv,"done")}if(await fl(hv)===void 0){const a=Date.parse(ZT),r=await Xa();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await Ge.plans.update(i.id,{savedAt:void 0});await ec(hv,"done")}const t=await Xa();for(const a of t)a.savedAt===void 0&&await Ge.plans.delete(a.id)}function WT(){const e={};for(const n of $s){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function c2(){return crypto.randomUUID()}const FT="zh";function v(e,n){return e[n]}function f2(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))f2(n);return Object.freeze(e)}const g=f2({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},entryHint:{zh:"同類別的元件會共用該類別的定價數字。",en:"Same-category components share that category’s pricing numbers."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedCategoryHint:{zh:"同類別的元件共用同一組定價數字。",en:"Components of the same category share one set of pricing numbers."},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"},sharedPricingNote:{zh:"共用定價",en:"shared pricing"}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},save:{unfilledTitle:{zh:"還有這些欄位沒填",en:"These fields are still empty"},unfilledContinue:{zh:"繼續存檔",en:"Save anyway"},unfilledCancel:{zh:"回去填寫",en:"Go back and fill"}},menu:{navAria:{zh:"課程選單",en:"Course menu"},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Wl(){return Ge.users.toArray()}async function Fl(e){return Ge.users.get(e)}async function mv(e,n,t,a){await Ge.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}})}async function JT(){(await Ge.users.toArray()).some(n=>n.role==="admin")||await Ge.users.put({username:"Admin",password:"123456",role:"admin"})}async function eE(e,n){await Ge.users.update(e,{lang:n})}async function d2(e,n){const t=await Fl(e);return t!==void 0&&t.password===n}async function nE(e,n){await Ge.users.update(e,{password:n})}async function tE(e,n){await Ge.users.update(e,{company:n})}function aE({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=P.useState(""),[i,o]=P.useState(""),[f,m]=P.useState(!1),[y,S]=P.useState(!1);P.useEffect(()=>{let x=!1;return(async()=>(await JT(),x||await Wl()))(),()=>{x=!0}},[]);const T=()=>{(async()=>await d2(a.trim(),i)?n(a.trim()):m(!0))()};return u.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[u.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:u.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),u.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:v(g.brand,e)}),u.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:v(g.home.designedBy,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.startup.name,e),u.jsx("input",{"data-su-user":!0,value:a,onChange:x=>{r(x.currentTarget.value),m(!1)},autoComplete:"username",style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.startup.password,e),u.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:x=>{o(x.currentTarget.value),m(!1)},autoComplete:"current-password",onKeyDown:x=>{x.key==="Enter"&&T()},style:{marginTop:2}})]}),f&&u.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:v(g.startup.wrong,e)}),u.jsx("button",{type:"button","data-su-enter":!0,onClick:T,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:v(g.startup.signIn,e)}),u.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>S(x=>!x),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:v(g.startup.forgot,e)}),y&&u.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:v(g.startup.forgotHint,e)})]})}),u.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:u.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:v(g.home.copyright,e)})})]})}const h2="bpc.lang";function rE(e=m2()){const n=(e==null?void 0:e.getItem(h2))??"";return n==="zh"||n==="en"?n:FT}function pv(e,n=m2()){try{n==null||n.setItem(h2,e)}catch{}}function m2(){return typeof localStorage>"u"?void 0:localStorage}const Dc=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援／服務決策",en:"Support & Service Decision"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],kl=g.handouts.titles,Ds=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:kl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:kl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:kl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:kl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:kl[4]}];function Gs({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),o=(n??"").trim();return o===""?null:u.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&u.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",u.jsx("span",{"data-identity-user":!0,children:o})]})}const iE=`---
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
`,lE=`---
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
`,sE=`---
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
`,oE=`---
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
`,uE=`---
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
`,cE=`---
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
`,fE=`---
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
`,dE=`---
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
`,hE=`---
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
`,mE=`---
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
`,pE=`---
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
`,vE=`---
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
`,yE=`---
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
`,gE=`---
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
`,bE=`---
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
`,xE=`---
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
`,SE=`---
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
`,wE=`---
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
`,TE=`---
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
`,EE=`---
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
`,zE=`---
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
`,CE=`---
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
`,_E=`---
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
`,NE=`---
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
`,jE=`---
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
`,OE=`---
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
`,DE=`---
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
`,AE=`---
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
`;function RE(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function xu(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const yh=/^([^:]+):\s*(.*)$/;function p2(e,n,t){return e[n].text.startsWith("- ")?BE(e,n,t):ME(e,n,t)}function ME(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=yh.exec(e[r].text);if(!i)break;const o=i[1].trim();if(i[2]!==""){a[o]=xu(i[2]),r+=1;continue}const f=e[r+1];if(f&&f.indent>t){const[m,y]=p2(e,r+1,f.indent);a[o]=m,r=y}else a[o]="",r+=1}return[a,r]}function BE(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),o=yh.exec(i);if(!o){a.push(xu(i)),r+=1;continue}const f={[o[1].trim()]:xu(o[2])};r+=1;const m=t+2;for(;r<e.length&&e[r].indent===m&&!e[r].text.startsWith("- ");){const y=yh.exec(e[r].text);if(!y)break;f[y[1].trim()]=xu(y[2]),r+=1}a.push(f)}return[a,r]}function UE(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=p2(RE(n[1]),0,0),a=f=>typeof f=="string"?f:"",r=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},i=f=>{const m=a(f),y=Number(m);return m!==""&&Number.isFinite(y)?y:0},o=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:o(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const HE=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":iE,"../../content/s1-product/s1.02-bundling.mdx":lE,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":sE,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":oE,"../../content/s1-product/s1.05-net-realization.mdx":uE,"../../content/s1-product/s1.06-renewal-math.mdx":cE,"../../content/s1-product/s1.07-renewal-leverage.mdx":fE,"../../content/s1-product/s1.08-rd-investment.mdx":dE,"../../content/s1-product/s1.09-team-and-span.mdx":hE,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":mE,"../../content/s1-product/s1.11-opportunity-analysis.mdx":pE,"../../content/s1-product/s1.12-pricing-model.mdx":vE,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":yE,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":gE,"../../content/s2-gtm/s2.03-sales-ramp.mdx":bE,"../../content/s2-gtm/s2.04-channel-discount.mdx":xE,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":SE,"../../content/s2-gtm/s2.06-marketing-floor.mdx":wE,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":TE,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":EE,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":zE,"../../content/s3-mgmt/s3.02-span-of-control.mdx":CE,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":_E,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":NE,"../../content/s3-mgmt/s3.05-depreciation.mdx":jE,"../../content/s3-mgmt/s3.06-discount-rate.mdx":OE,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":DE,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":AE}),ii=Object.values(HE).map(UE).sort((e,n)=>e.session-n.session||e.order-n.order);function Su(e){return ii.filter(n=>n.session===e)}const LE=new Map(ii.map(e=>[e.id,e.session]));function qE(e,n){const t=e[n];return t==="read"||t==="done"}const nc={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},YE={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function tc(e,n){const t=YE[e];return t?v(t,n):e}const kE=(()=>{const e=new Map;for(const n of ii)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function PE(e){return kE.get(e)??[]}function KE(e){const n=LE.get(e);if(n!==1&&n!==2&&n!==3)return;const a=Su(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function VE(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,r=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(m=>qE(n.progress,m));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function vv(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function yv(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function A0(e,n){const t=e.map(m=>{const y=m.items.map(T=>({item:T,progress:VE(T,n),target:T.lessons.length>0?KE(T.lessons[0]):void 0})),S=y.filter(yv);return{section:m,rows:y,done:S.filter(T=>T.progress.status==="done").length,total:S.length}}),a=t.flatMap(m=>m.rows).filter(yv),r=a.filter(m=>m.progress.status==="done").length,i=a.length,o=i===0?0:Math.round(r/i*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:o,next:f}}const v2={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},$E=["kpi","projection","investment","customers","funding"],xi={...v2,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},Pl={...v2,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},Ko={display:"flex",flexDirection:"column",gap:6,marginTop:6},GE={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function IE({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:o,plansList:f,planOpened:m=!1,onSwitchPlan:y,onDeletePlan:S,onNewPlan:T,onLogout:x,mediaHasVideo:w,mediaHasHandout:N,onPlayVideo:M,onOpenHandout:H,onOpenAdmin:_,isAdmin:C=!1,logoUrl:O,onOpenReport:D,companyName:V,userName:ne,disclaimer:J}){const ee=A0(Dc,{progress:e,values:n}),ve=v(g.brand,a),[he,Ae]=P.useState({}),[Re,He]=P.useState(!1),[Ie,fn]=P.useState(""),[ae,X]=P.useState(""),[W,pe]=P.useState(""),[I,re]=P.useState("0.0"),[Pe,Ye]=P.useState(null),[dn,Qe]=P.useState(""),[Yn,Ze]=P.useState(!1),Mn=ie=>he[ie]===!0,et=ie=>{Ae(hn=>({...hn,[ie]:!(hn[ie]??!1)}))};return u.jsxs("div",{className:"shell menu-shell",children:[u.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[u.jsx(Gs,{companyName:V,userName:ne,size:16,weight:600,color:"#111827"}),O!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:O,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),u.jsx("span",{className:"header-spacer"}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[v(g.language,a),u.jsxs("select",{id:"menu-lang",value:a,onChange:ie=>r==null?void 0:r(ie.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-logout":!0,onClick:x,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(g.home.logout,a)})]}),u.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":ve,children:[ee.sections.map(ie=>{const hn=`course:${ie.section.id}`,oe=Mn(hn);return u.jsxs("div",{"data-nav-id":hn,"data-nav-expanded":oe?"true":"false",children:[u.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>et(hn),style:xi,children:[u.jsx("span",{style:{fontWeight:700},children:v(ie.section.title,a)}),u.jsx("span",{"data-section-status":!0,style:{...GE,background:nc[vv(ie.rows)]??"#cbd5e1",color:"#ffffff"},children:tc(vv(ie.rows),a)}),u.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ie.done," / ",ie.total,"）"]})]}),oe&&u.jsx("div",{"data-nav-children":!0,style:Ko,children:ie.rows.map(xn=>u.jsx(QE,{row:xn,lang:a,onOpenItem:t},xn.item.id))})]},hn)}),u.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:xi,children:v(g.tools.simulation,a)}),u.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":Mn("reporting")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>et("reporting"),style:xi,children:u.jsx("span",{style:{fontWeight:700},children:v(g.tools.reporting,a)})}),Mn("reporting")&&u.jsx("div",{"data-nav-children":!0,style:Ko,children:$E.map(ie=>u.jsx("button",{type:"button","data-nav-id":`report:${ie}`,onClick:()=>D==null?void 0:D(ie),style:Pl,children:v(g.reports[ie],a)},ie))})]}),u.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":Mn("videos")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>et("videos"),style:xi,children:u.jsx("span",{style:{fontWeight:700},children:v(g.downloads.videoHeading,a)})}),Mn("videos")&&u.jsxs("div",{"data-nav-children":!0,style:Ko,children:[u.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":w!=null&&w.intro?void 0:"true",disabled:!(w!=null&&w.intro),onClick:()=>M==null?void 0:M("course-intro"),style:{...Pl,opacity:w!=null&&w.intro?1:.55},children:v(g.teaching.videoTemplate,a)}),Ds.map((ie,hn)=>{var xn;const oe=((xn=w==null?void 0:w.modules)==null?void 0:xn[ie.id])??!1;return u.jsx("button",{type:"button","data-nav-id":`video:module:${ie.id}`,"data-video-module-slot":ie.id,"data-nav-dim":oe?void 0:"true",disabled:!oe,onClick:()=>M==null?void 0:M(`module:${ie.id}`),style:{...Pl,opacity:oe?1:.55},children:v(g.downloads.videoSlot,a).replace("{n}",String(hn+1))},ie.id)})]})]}),u.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":Mn("scripts")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>et("scripts"),style:xi,children:u.jsx("span",{style:{fontWeight:700},children:v(g.downloads.scriptHeading,a)})}),Mn("scripts")&&u.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:Ko,children:Ds.map((ie,hn)=>N!=null&&N[ie.id]?u.jsxs("button",{type:"button","data-handout-override":ie.id,onClick:()=>H==null?void 0:H(ie.id),style:{...Pl},children:[hn+1,". ",v(ie.title,a)]},ie.id):u.jsxs("a",{"data-handout-id":ie.id,href:`./handouts/${ie.file}`,download:!0,style:{...Pl,textDecoration:"none"},children:[hn+1,". ",v(ie.title,a)]},ie.id))})]}),C&&u.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>_==null?void 0:_(),style:xi,children:v(g.admin.entry,a)})]}),u.jsxs("main",{className:"shell-main menu-main",children:[u.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:u.jsx("h1",{style:{margin:0},children:ve})}),u.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:v(g.home.designedBy,a)}),m&&o!==void 0&&u.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[u.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:o.name!==""?o.name:v(g.reporting.notFilled,a)}),u.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[v(g.version.label,a)," ",o.version??"—"]}),u.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[v(g.home.totalProgress,a)," ",ee.overallPct,"%"]})]}),f!==void 0&&u.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":v(g.version.plansHeading,a),children:[u.jsx("h2",{style:{fontSize:16},children:v(g.version.plansHeading,a)}),u.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[u.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[u.jsx("span",{children:v(g.version.nameCol,a)}),u.jsx("span",{children:v(g.version.usage,a)}),u.jsx("span",{children:v(g.version.completedBy,a)}),u.jsx("span",{children:v(g.version.label,a)}),u.jsx("span",{children:v(g.version.lastUsed,a)}),u.jsx("span",{})]}),f.map(ie=>u.jsxs("div",{"data-plan-row":!0,"data-plan-current":ie.id===(o==null?void 0:o.id)?"true":void 0,"data-plan-highlight":m&&ie.id===(o==null?void 0:o.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:m&&ie.id===(o==null?void 0:o.id)?"#ecfdf5":"#ffffff",boxShadow:m&&ie.id===(o==null?void 0:o.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[u.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:m&&ie.id===(o==null?void 0:o.id)?700:void 0},children:[ie.name!==""?ie.name:v(g.reporting.notFilled,a),ie.id===(o==null?void 0:o.id)&&u.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:v(g.version.current,a)})]}),u.jsx("span",{"data-plan-usage":!0,children:ie.versionNote!==void 0&&ie.versionNote!==""?ie.versionNote:v(g.reporting.notFilled,a)}),u.jsx("span",{"data-plan-completedby":!0,children:ie.preparedByName!==void 0&&ie.preparedByName!==""?ie.preparedByName:v(g.reporting.notFilled,a)}),u.jsx("span",{"data-plan-cell-version":!0,children:ie.version??"—"}),u.jsx("span",{"data-plan-lastused":!0,children:ie.updatedAt!==void 0?ie.updatedAt.slice(0,10):"—"}),u.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[u.jsx("button",{type:"button","data-plan-open":ie.id,"aria-label":v(g.version.open,a),title:v(g.version.open,a),onClick:()=>y==null?void 0:y(ie.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:u.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),u.jsx("button",{type:"button","data-plan-delete":ie.id,"aria-label":v(g.version.delete,a),title:v(g.version.delete,a),onClick:()=>{Ye(ie),Qe(""),Ze(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:u.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("path",{d:"M3 6h18"}),u.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),u.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),u.jsx("path",{d:"M10 11v6"}),u.jsx("path",{d:"M14 11v6"})]})})]})]},ie.id))]}),Pe!==null&&u.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":v(g.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[v(g.version.deleteHeading,a),Pe.name!==""?Pe.name:v(g.reporting.notFilled,a)]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.startup.password,a),u.jsx("input",{type:"password","data-delete-password":!0,value:dn,onChange:ie=>Qe(ie.currentTarget.value),style:{marginTop:2}})]}),Yn&&u.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:v(g.version.deleteWrong,a)}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-delete-confirm":!0,disabled:dn==="",onClick:()=>{(async()=>await(S==null?void 0:S(Pe.id,dn))?(Ye(null),Qe(""),Ze(!1)):Ze(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:v(g.version.delete,a)}),u.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ye(null),Qe(""),Ze(!1)},style:{fontSize:12,padding:"4px 10px"},children:v(g.version.cancel,a)})]})]}),u.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{He(!0),fn(""),X(""),pe(""),re("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:v(g.version.newPlan,a)}),Re&&u.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":v(g.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.planName,a),u.jsx("input",{"data-newplan-name":!0,value:Ie,onChange:ie=>fn(ie.currentTarget.value),placeholder:v(g.version.planName,a),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.usage,a),u.jsx("input",{"data-newplan-usage":!0,value:ae,onChange:ie=>X(ie.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.completedBy,a),u.jsx("input",{"data-newplan-completedby":!0,value:W,onChange:ie=>pe(ie.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.label,a),u.jsx("input",{"data-newplan-version":!0,value:I,onChange:ie=>re(ie.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:Ie.trim()==="",onClick:()=>{T==null||T({name:Ie.trim(),usage:ae.trim(),completedBy:W.trim(),version:I.trim()!==""?I.trim():"0.0"}),He(!1),fn(""),X(""),pe(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(g.version.create,a)}),u.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{He(!1),fn(""),X(""),pe(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(g.version.cancel,a)})]})]})]}),u.jsxs("p",{style:{marginTop:16},children:[v(g.home.totalProgress,a)," ",u.jsxs("strong",{children:[ee.overallPct,"%"]}),v(g.home.doneOf,a).replace("{done}",String(ee.overallDone)).replace("{total}",String(ee.overallTotal))]}),u.jsx("div",{role:"progressbar","aria-label":v(g.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ee.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:u.jsx("div",{style:{width:`${ee.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),u.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[u.jsx("h2",{style:{fontSize:16},children:v(g.disclaimer.heading,a)}),u.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:J??vh})]})]}),u.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[u.jsx("span",{children:v(g.home.footer,a)}),u.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:v(g.home.copyright,a)})]})]})}function QE({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,o=r.planned||a.reserved===!0||i===void 0,f=r.planned?v(g.menu.planned,n):a.reserved===!0?v(g.menu.reserved,n):r.total>0?v(g.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return u.jsxs("button",{type:"button","data-item-row":!0,disabled:o,"aria-label":`${v(a.title,n)}：${tc(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:o?.55:1},children:[u.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:nc[r.status]??"#cbd5e1",flex:"none"}}),u.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:v(a.title,n)}),f!==""&&u.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:f})]})}const y2={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},ZE={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},gh={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},Wf=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],XE={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function WE(){return ii.map(e=>({unitId:e.id,title:e.title}))}const gv=WE(),bv=["s1.11-opportunity-analysis","s1.12-pricing-model"],xv=Ds.map(e=>e.id);function FE({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[o,f]=P.useState(!1),[m,y]=P.useState(!1),[S,T]=P.useState({}),[x,w]=P.useState(null),[N,M]=P.useState({}),[H,_]=P.useState([]),[C,O]=P.useState(""),[D,V]=P.useState(""),[ne,J]=P.useState(""),[ee,ve]=P.useState("user"),[he,Ae]=P.useState(()=>Object.fromEntries(Wf.map(L=>[L,gh[L]!==void 0?"default":"none"]))),[Re,He]=P.useState({}),[Ie,fn]=P.useState({}),[ae,X]=P.useState({});P.useEffect(()=>{let L=!1;return(async()=>{y(await lt(pu)!==void 0),f(!0);const fe={};for(const mn of gv){const yt=await o2(mn.unitId);yt!==void 0&&(fe[mn.unitId]=yt)}L||T(fe);const Ne={};for(const mn of xv)Ne[mn]=await lt(ms(mn))!==void 0;L||M(Ne);const gn={},rn={},nn={};for(const mn of Wf){const yt=await lt(vu(mn));gn[mn]=(yt==null?void 0:yt.url)===""?"cleared":yt!==void 0?"uploaded":gh[mn]!==void 0?"default":"none",rn[mn]=await lt(yu(mn))!==void 0;const kn=await fl(gu(mn));if(kn!==void 0)try{const wr=JSON.parse(kn);nn[mn]={zh:wr.zh??"",en:wr.en??""}}catch{}}L||(Ae(gn),He(rn),fn(nn));const jn={};for(const mn of bv)jn[mn]=await lt(Xl(mn))!==void 0;L||X(jn);const Sr=await fl("disclaimer");L||w(Sr??vh),L||_(await Wl())})(),()=>{L=!0}},[]);const W=()=>{t==null||t()},pe=(L,fe)=>{fe!==""&&(async()=>(await Li(L,fe),W()))()},I=(L,fe)=>{(async()=>(await Yl(L,fe),W()))()},re=(L,fe)=>{(async()=>(fe===""?await cv(L):await GT(L,fe),T(Ne=>({...Ne,[L]:fe})),W()))()},Pe=L=>{(async()=>(await cv(L),T(fe=>{const Ne={...fe};return delete Ne[L],Ne}),W()))()},Ye=()=>{x===null||x===""||(async()=>(await ec("disclaimer",x),W()))()},dn=()=>{(async()=>(await fv("disclaimer"),w(vh),W()))()},Qe=(L,fe)=>{(async()=>(await Yl(ms(L),fe),M(Ne=>({...Ne,[L]:!0})),W()))()},Yn=L=>{(async()=>(await Po(ms(L)),M(fe=>({...fe,[L]:!1})),W()))()},Ze=(L,fe)=>{(async()=>(await Yl(vu(L),fe),Ae(Ne=>({...Ne,[L]:"uploaded"})),W()))()},Mn=L=>{(async()=>(await Li(vu(L),""),Ae(fe=>({...fe,[L]:"cleared"})),W()))()},et=(L,fe)=>{(async()=>(await Li(yu(L),fe),He(Ne=>({...Ne,[L]:!0})),W()))()},ie=L=>{(async()=>(await Po(yu(L)),He(fe=>({...fe,[L]:!1})),W()))()},hn=(L,fe)=>{fe!==""&&(async()=>(await Li(Xl(L),fe),X(Ne=>({...Ne,[L]:!0})),W()))()},oe=L=>{(async()=>(await Po(Xl(L)),X(fe=>({...fe,[L]:!1})),W()))()},xn=(L,fe)=>{(async()=>(await Yl(Xl(L),fe),X(Ne=>({...Ne,[L]:!0})),W()))()},me=L=>{const fe=Ie[L]??{zh:"",en:""};(async()=>(await ec(gu(L),JSON.stringify({zh:fe.zh,en:fe.en})),W()))()},Te=L=>{(async()=>(await fv(gu(L)),fn(fe=>({...fe,[L]:{zh:"",en:""}})),W()))()},Me=(L,fe)=>{(async()=>(await nE(L,fe),W()))()},Nn=()=>{C===""||D===""||(async()=>(await mv(C,D,ne===""?void 0:ne,ee==="admin"?"admin":void 0),_(await Wl()),O(""),V(""),J(""),ve("user")))()},[nt,ye]=P.useState(""),[Wt,ma]=P.useState(""),Ma=()=>{nt===""||Wt===""||(async()=>(await mv(nt.trim(),Wt,void 0,"admin"),_(await Wl()),ye(""),ma("")))()},te=L=>{(async()=>(await Yl(pu,L),y(!0),W()))()},Ee=()=>{(async()=>(await Po(pu),y(!1),W()))()},yn=(L,fe)=>{(async()=>(await tE(L,fe),_(await Wl())))()};return u.jsx("div",{className:"shell",children:u.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[u.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:v(g.admin.title,e)}),u.jsx(Gs,{companyName:i,userName:r})]}),u.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.backToMenu,e)}),u.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.logout,e)})]}),o&&u.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[u.jsxs("section",{"data-admin-logo-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.logoHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.logoHint,e)}),u.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[u.jsxs("label",{style:{fontSize:12},children:[v(g.admin.logoUpload,e),u.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:L=>{var Ne;const fe=(Ne=L.currentTarget.files)==null?void 0:Ne[0];fe!==void 0&&te(fe),L.currentTarget.value=""},style:{marginLeft:6}})]}),m&&u.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:Ee,style:{fontSize:12,padding:"4px 10px"},children:v(g.admin.logoClear,e)})]})]}),u.jsxs("section",{"data-admin-disclaimer-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.disclaimerHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.disclaimerHint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[u.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:x??"",onChange:L=>w(L.currentTarget.value),style:{fontSize:12}}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:x===null||x==="",onClick:Ye,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(g.admin.saveDisclaimer,e)}),u.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:dn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(g.admin.resetDisclaimer,e)})]})]})]}),u.jsxs("section",{"data-admin-intro-row":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.courseIntro,e)}),u.jsx(nz,{lang:e,onSaved:W})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.moduleVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:xv.map((L,fe)=>u.jsx(tz,{handoutId:L,index:fe+1,lang:e,hasPdf:N[L]??!1,onPdf:Ne=>Qe(L,Ne),onClearPdf:()=>Yn(L),onSaved:W},L))})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.lessonVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:gv.map(L=>u.jsx(rz,{lesson:L,lang:e,override:S[L.unitId]??"",onUrl:fe=>pe(L.unitId,fe),onUpload:fe=>I(L.unitId,fe),onSaveOverride:fe=>re(L.unitId,fe),onClearOverride:()=>Pe(L.unitId)},L.unitId))})]}),u.jsxs("section",{"data-admin-topics":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.topics.topicsHeading,e)}),u.jsx("p",{className:"hint",children:v(g.admin.topics.topicsHint,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Wf.map(L=>u.jsx(JE,{topicId:L,lang:e,docState:he[L]??"none",hasVideo:Re[L]??!1,guide:Ie[L]??{zh:"",en:""},onGuide:fe=>fn(Ne=>{var gn,rn;return{...Ne,[L]:{zh:((gn=Ne[L])==null?void 0:gn.zh)??"",en:((rn=Ne[L])==null?void 0:rn.en)??"",...fe}}}),onDoc:fe=>Ze(L,fe),onClearDoc:()=>Mn(L),onVideo:fe=>et(L,fe),onClearVideo:()=>ie(L),onSaveGuide:()=>me(L),onResetGuide:()=>Te(L)},L))})]}),u.jsxs("section",{"data-admin-lessons":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.lessonsHeading,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:bv.map(L=>u.jsx(ez,{unitId:L,lang:e,hasVideo:ae[L]??!1,onUrl:fe=>hn(L,fe),onClear:()=>oe(L),onUpload:fe=>xn(L,fe)},L))})]}),u.jsxs("section",{"data-admin-users":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(g.admin.usersHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(g.admin.usersHint,e)}),u.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[u.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[v(g.admin.userNewName,e),u.jsx("input",{"data-admin-user-new-name":!0,value:C,placeholder:v(g.admin.userNewName,e),onChange:L=>O(L.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[v(g.admin.userNewPassword,e),u.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:D,placeholder:v(g.admin.userNewPassword,e),onChange:L=>V(L.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[v(g.admin.userNewCompany,e),u.jsx("input",{"data-admin-user-new-company":!0,value:ne,placeholder:v(g.admin.userNewCompany,e),onChange:L=>J(L.currentTarget.value)})]}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[u.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ee==="admin",onChange:L=>ve(L.currentTarget.checked?"admin":"user")}),v(g.admin.roleAdmin,e)]}),u.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:C===""||D==="",onClick:Nn,style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.userNewCreate,e)})]}),u.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[u.jsx("span",{style:{fontWeight:700},children:v(g.admin.backupHeading,e)}),u.jsx("input",{"data-admin-backup-name":!0,value:nt,placeholder:v(g.admin.backupId,e),onChange:L=>ye(L.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),u.jsx("input",{"data-admin-backup-password":!0,type:"password",value:Wt,placeholder:v(g.admin.backupPassword,e),onChange:L=>ma(L.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:nt===""||Wt==="",onClick:Ma,style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.backupCreate,e)})]}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:H.map(L=>u.jsx(az,{username:L.username,company:L.company??"",role:L.role,lang:e,onReset:Me,onCompany:yn},L.username))})]})]})]})})}function JE({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:o,onClearDoc:f,onVideo:m,onClearVideo:y,onSaveGuide:S,onResetGuide:T}){const[x,w]=P.useState(""),N=g.admin.topics;return u.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:v(y2[e],n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:v(N.docLabel,n)}),t==="default"&&u.jsx("span",{children:v(N.docDefault,n)}),t==="uploaded"&&u.jsx("span",{children:v(N.docUploaded,n)}),t==="cleared"&&u.jsx("span",{children:v(N.docCleared,n)}),u.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:M=>{var _;const H=(_=M.target.files)==null?void 0:_[0];H!==void 0&&o(H),M.target.value=""}}),t!=="none"&&u.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:f,children:v(N.docClear,n)})]}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:v(N.videoLabel,n)}),u.jsx("input",{type:"text","data-topic-video-url":e,value:x,placeholder:v(g.admin.videoUrl,n),onChange:M=>w(M.currentTarget.value)}),u.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{x!==""&&(m(x),w(""))},children:v(g.admin.saveUrl,n)}),a&&u.jsx("button",{type:"button","data-topic-video-clear":e,onClick:y,children:v(g.admin.clear,n)})]}),u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(N.guideLabel,n),u.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:M=>i({zh:M.currentTarget.value})})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(N.guideLabelEn,n),u.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:M=>i({en:M.currentTarget.value})})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-topic-guide-save":e,onClick:S,children:v(N.guideSave,n)}),u.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:T,children:v(N.guideReset,n)})]})]})]})}function ez({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var y;const[o,f]=P.useState(""),m=(y=ii.find(S=>S.id===e))==null?void 0:y.title;return u.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:m!==void 0?v(m,n):e}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:o,placeholder:v(g.admin.videoUrl,n),onChange:S=>f(S.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{o!==""&&(a(o),f(""))},children:v(g.admin.saveUrl,n)}),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:S=>{var x;const T=(x=S.target.files)==null?void 0:x[0];T!==void 0&&i(T),S.target.value=""}}),t&&u.jsxs(u.Fragment,{children:[u.jsx("span",{children:v(g.admin.topics.docUploaded,n)}),u.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:v(g.admin.clear,n)})]})]})]})}function nz({lang:e,onSaved:n}){const[t,a]=P.useState("");return u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[v(g.admin.videoUrl,e),u.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await Li(l2,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:v(g.admin.saveUrl,e)})]})}function tz({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:o}){const[f,m]=P.useState("");return u.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsxs("span",{style:{flex:"none"},children:[n,". ",v(g.downloads.videoSlot,t).replace("{n}",String(n))]}),u.jsx("input",{"data-admin-module-url":e,value:f,placeholder:v(g.admin.videoUrl,t),onChange:y=>m(y.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),u.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{f!==""&&(async()=>(await Li(s2(e),f),m(""),o()))()},style:{fontSize:12,padding:"4px 10px"},children:v(g.admin.saveUrl,t)}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[v(g.admin.uploadPdf,t),u.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:y=>{var T;const S=(T=y.currentTarget.files)==null?void 0:T[0];S!==void 0&&r(S)}})]}),a&&u.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.clear,t)})]})}function az({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[o,f]=P.useState(""),[m,y]=P.useState(n);return u.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&u.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:v(g.admin.roleAdmin,a)}),u.jsx("input",{"data-admin-user-company":e,value:m,placeholder:v(g.admin.userNewCompany,a),onChange:S=>y(S.currentTarget.value),onBlur:()=>i(e,m),style:{flex:"1 1 160px",minWidth:160}}),u.jsx("input",{type:"password","data-admin-user-password":e,value:o,placeholder:v(g.admin.newPassword,a),onChange:S=>f(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-user-reset":e,disabled:o==="",onClick:()=>{r(e,o),f("")},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.resetPassword,a)})]})}function rz({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:o}){const[f,m]=P.useState(""),[y,S]=P.useState(null),T=y??t,x=y!==null&&y!==t;return u.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[u.jsx("strong",{style:{fontSize:12},children:v(e.title,n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[u.jsx("span",{style:{flex:"none"},children:v(g.admin.videoUrl,n)}),u.jsx("input",{"data-admin-lesson-url":e.unitId,value:f,onChange:w=>m(w.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{f!==""&&(a(f),m(""))},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.saveUrl,n)}),u.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[v(g.admin.upload,n),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:w=>{var M;const N=(M=w.currentTarget.files)==null?void 0:M[0];N!==void 0&&r(N)}})]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[v(g.admin.scriptOverride,n),u.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:v(g.admin.overrideHint,n)}),u.jsx("textarea",{"data-admin-override":e.unitId,value:T,rows:3,onChange:w=>S(w.currentTarget.value),style:{fontSize:12}})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!x,onClick:()=>{i(T),S(null)},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.saveOverride,n)}),t!==""&&u.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{o(),S(null)},style:{fontSize:12,padding:"4px 8px"},children:v(g.admin.clear,n)})]})]})}const iz="modulepreload",lz=function(e,n){return new URL(e,n).href},Sv={},sz=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const o=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=Promise.allSettled(t.map(y=>{if(y=lz(y,a),y in Sv)return;Sv[y]=!0;const S=y.endsWith(".css"),T=S?'[rel="stylesheet"]':"";if(!!a)for(let N=o.length-1;N>=0;N--){const M=o[N];if(M.href===y&&(!S||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${T}`))return;const w=document.createElement("link");if(w.rel=S?"stylesheet":iz,S||(w.as="script"),w.crossOrigin="",w.href=y,m&&w.setAttribute("nonce",m),document.head.appendChild(w),S)return new Promise((N,M)=>{w.addEventListener("load",N),w.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${y}`)))})}))}function i(o){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=o,window.dispatchEvent(f),!f.defaultPrevented)throw o}return r.then(o=>{for(const f of o||[])f.status==="rejected"&&i(f.reason);return n().catch(i)})},oz=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),uz=async e=>(await sz(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function cz(e=oz,n=uz){let t=null,a=!1,r=!1,i=0,o=0;const f=new Map,m=w=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${w}); falling back to main-thread computation. The UI may stall on large projections.`))},y=w=>{a=!0,m(w)},S=()=>{if(a)return null;if(t!==null)return t;try{const w=e();return w.onmessage=N=>{const M=N.data;if(typeof(M==null?void 0:M.id)!="number")return;const H=f.get(M.id);H&&(f.delete(M.id),M.ok&&M.result!==void 0?H.resolve(M.result):H.reject(new Error(M.error??"engine.worker: unknown failure")))},w.onerror=N=>{y(typeof N=="object"&&N!==null&&"message"in N?String(N.message):"onerror");const M=[...f.values()];f.clear(),t=null;for(const H of M)H.reject(new Error("engine.worker: worker terminated during computation"))},t=w,w}catch(w){return y(w instanceof Error?w.message:String(w)),null}};return{computeProjection:w=>{const N=++i,H=(async()=>{const _=S();return _!==null?new Promise((C,O)=>{f.set(N,{resolve:C,reject:O}),_.postMessage({id:N,inputs:w})}):n(w)})();return Object.defineProperty(H,"requestId",{value:N,enumerable:!1}),H},terminateWorker(){const w=t;t=null;const N=[...f.values()];f.clear();for(const M of N)M.reject(new Error("engine.worker: client terminated"));try{w==null||w.terminate()}catch{}},get usingFallback(){return a},tryApply:w=>w<=o?!1:(o=w,!0)}}let Ff=null;function fz(){return Ff===null&&(Ff=cz()),Ff}const dz=250;function hz(e){const n=e.delayMs??dz;let t=null,a=0,r=0,i=!1;const o=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;r=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!i&&r===f&&e.publish(m,f)},m=>{!i&&r===f&&e.fail(m,f)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(o,n)},flush(){t!==null&&o()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const mz={result:null,loading:!1,error:null};function pz(e,n=fz()){let t=mz;const a=new Set;let r=null;const i=m=>{t=m;for(const y of a)y()},o=n,f=hz({delayMs:e,run:async()=>{const m=r;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const y=o.computeProjection(m);try{const S=await y;return o.tryApply(y.requestId)?S:null}catch(S){throw i({...t,loading:!1,error:vz(S)}),S}},publish:m=>{i(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){r=m,t.result===null&&i({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function vz(e){return e instanceof Error?e.message:String(e)}function R0(e){const n=P.useMemo(()=>pz(),[]);P.useEffect(()=>()=>n.dispose(),[n]);const t=P.useMemo(()=>JSON.stringify(e),[e]);P.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=P.useCallback(i=>n.subscribe(i),[n]),r=P.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function li({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:o}){const f=[a?r:void 0,o!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return u.jsxs(u.Fragment,{children:[u.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),o!==void 0&&u.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:o})]})}const yz={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},gz={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},bz={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},xz={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function Sz({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var o;const i=f=>u.jsx("span",{"data-status-dot":!0,"aria-label":tc(f,a),style:{background:nc[f]??nc.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return u.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[u.jsx("div",{style:{display:"flex"},children:u.jsx("span",{style:xz,children:v(((o=Dc.find(f=>f.id===e))==null?void 0:o.title)??{zh:"",en:""},a)})}),u.jsx("div",{"data-product-nav-row":!0,style:yz,children:n.map(f=>{const m=f.item.lessons.length>0&&f.item.reserved!==!0?f.target:void 0,y=f.progress.planned||f.item.reserved===!0||m===void 0,S=t!==void 0&&m!==void 0&&m.session===t.session&&m.unitIndex===t.unitIndex;return u.jsxs("button",{type:"button",disabled:y,"aria-current":S?"true":void 0,"aria-label":`${v(f.item.title,a)}：${tc(f.progress.status,a)}`,onClick:()=>{m!==void 0&&r(m)},style:{...gz,...S?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:y?.55:1},children:[i(f.progress.status),u.jsxs("span",{style:bz,children:[v(f.item.title,a),f.item.reserved===!0?u.jsxs("span",{className:"menu-planned",children:[" ",v(g.menu.reserved,a)]}):null]})]},f.item.id)})})]})}function wz({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:o,onSaveAs:f}){const[m,y]=P.useState(!1),[S,T]=P.useState(!1),[x,w]=P.useState(""),[N,M]=P.useState("minor"),[H,_]=P.useState(""),[C,O]=P.useState(!1),[D,V]=P.useState(""),[ne,J]=P.useState(""),ee=((i==null?void 0:i.preparedByName)??"")==="",ve=()=>{w(n),M("minor"),_(""),V((i==null?void 0:i.preparedByName)??""),J((i==null?void 0:i.preparedByTitle)??""),T(!0)},he=()=>{if(ee){V((i==null?void 0:i.preparedByName)??""),J((i==null?void 0:i.preparedByTitle)??""),O(!0);return}o==null||o(),y(!0)},Ae=a?"2px 8px":"4px 10px",Re=a?6:8;return u.jsxs(u.Fragment,{children:[u.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Re,flexWrap:"wrap",marginTop:a?0:12},children:[u.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:v(g.reporting.notFilled,e)}),u.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[v(g.version.label,e)," ",t??"—"]}),r!==void 0&&u.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[v(g.home.totalProgress,e)," ",r,"%"]}),u.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Re,flexWrap:"nowrap",flex:"none"},children:[u.jsx("button",{type:"button","data-save-button":!0,onClick:he,style:{fontSize:12,padding:Ae},children:v(g.version.save,e)}),u.jsx("button",{type:"button","data-saveas-button":!0,onClick:ve,style:{fontSize:12,padding:Ae},children:v(g.version.saveAs,e)}),m&&u.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:v(g.version.saved,e)})]})]}),S&&u.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":v(g.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.planName,e),u.jsx("input",{"data-saveas-name":!0,value:x,onChange:He=>w(He.currentTarget.value),placeholder:v(g.version.planName,e),style:{marginTop:2}})]}),u.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[u.jsx("legend",{children:v(g.version.revisionKind,e)}),u.jsxs("label",{style:{marginRight:12},children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:N==="minor",onChange:()=>M("minor")})," ",v(g.version.minor,e)]}),u.jsxs("label",{children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:N==="major",onChange:()=>M("major")})," ",v(g.version.major,e)]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.version.note,e),u.jsx("input",{"data-saveas-note":!0,value:H,onChange:He=>_(He.currentTarget.value),placeholder:v(g.version.notePlaceholder,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.reporting.preparedBy,e),u.jsx("input",{"data-saveas-person-name":!0,value:D,onChange:He=>V(He.currentTarget.value),placeholder:v(g.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.planInfo.personTitle,e),u.jsx("input",{"data-saveas-person-title":!0,value:ne,onChange:He=>J(He.currentTarget.value),placeholder:v(g.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("p",{style:{fontSize:12,margin:0},children:[v(g.version.nextVersion,e),":"," ",u.jsx("strong",{"data-saveas-preview":!0,children:u2(t,N)})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{f==null||f({name:x,kind:N,note:H,preparedByName:D,preparedByTitle:ne}),T(!1)},style:{fontSize:12,padding:Ae},children:v(g.version.confirm,e)}),u.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>T(!1),style:{fontSize:12,padding:Ae},children:v(g.version.cancel,e)})]})]}),C&&u.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":v(g.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsx("strong",{style:{fontSize:13},children:v(g.saveinfo.heading,e)}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:v(g.saveinfo.hint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.reporting.preparedBy,e),u.jsx("input",{"data-saveinfo-person-name":!0,value:D,onChange:He=>V(He.currentTarget.value),placeholder:v(g.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(g.planInfo.personTitle,e),u.jsx("input",{"data-saveinfo-person-title":!0,value:ne,onChange:He=>J(He.currentTarget.value),placeholder:v(g.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{o==null||o({preparedByName:D,preparedByTitle:ne}),O(!1),y(!0)},style:{fontSize:12,padding:Ae},children:v(g.version.confirm,e)}),u.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>O(!1),style:{fontSize:12,padding:Ae},children:v(g.version.cancel,e)})]})]})]})}const Zr=1,wa=3,na="s1.11-opportunity-analysis",bt="s1.12-pricing-model",wv={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},Tz=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],g2=["renewalRate"],dl=["mainProduct","service","thirdParty"],b2=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],Ez=[...new Set(b2.flatMap(e=>[...e.elementFields]))],zz=[...new Set(b2.flatMap(e=>[...e.streamFields??[]]))];function Cz(e){return e.startsWith("product.stream.")}function Mt(e){return e!==null&&typeof e=="object"?e:{}}function ct(e){return typeof e=="string"?e:void 0}function _z(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function ac(){return[{category:"mainProduct"}]}function Nz(e){const n=Mt(e),t=_z(n.category)?n.category:"mainProduct",a=ct(n.name),r=ct(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function jz(e){const n=[];for(const t of dl){const a=Mt(e[t]);if(a.used===!1)continue;const r=ct(a.name),i=ct(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:ac()}function Jf(e){const n=Mt(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(wa,Math.max(Zr,n.streamCount)):Zr,a=Mt(n.streamWhy),r={1:"",2:"",3:""};for(const N of["1","2","3"]){const M=ct(a[N]);M!==void 0&&(r[N]=M)}const i=Mt(n.elements),o=["1","2","3"].some(N=>i[N]!==void 0),m=dl.some(N=>i[N]!==void 0)&&!o?jz(i):void 0,y={};for(const N of["1","2","3"]){const M=i[N];if(Array.isArray(M)){const H=M.slice(0,wa).map(Nz);y[N]=H.length>0?H:ac()}else m!==void 0?y[N]=m.map(H=>({...H})):y[N]=ac()}const S=Mt(n.pricingWhy);let T;for(const N of["1","2","3"]){const M=Mt(S[N]),H={};for(const _ of dl){const C=Mt(M[_]),O=ct(C.positioning),D=ct(C.priceWhy)??O,V=ct(C.changeStrategy),ne=ct(C.marginWhy),J=ct(C.channelWhy),ee=ct(C.modelWhy);D===void 0&&V===void 0&&ne===void 0&&J===void 0&&ee===void 0||(H[_]={...D!==void 0?{priceWhy:D}:{},...V!==void 0?{changeStrategy:V}:{},...ne!==void 0?{marginWhy:ne}:{},...J!==void 0?{channelWhy:J}:{},...ee!==void 0?{modelWhy:ee}:{}})}Object.keys(H).length>0&&(T={...T??{},[N]:H})}const x=Mt(n.pricingWhyRs);let w;for(const N of["1","2","3"]){const M=Number(N),H=Sl({elements:y},M),_=Mt(S[N]),C=ne=>{for(const J of H){const ee=ct(Mt(_[J])[ne]);if(ee!==void 0&&ee.trim()!=="")return ee}},O=Mt(x[N]),D=ct(O.priceWhy)??C("priceWhy"),V=ct(O.changeStrategy)??C("changeStrategy");(D!==void 0||V!==void 0)&&(w={...w??{},[N]:{...D!==void 0?{priceWhy:D}:{},...V!==void 0?{changeStrategy:V}:{}}})}return{streamCount:t,streamWhy:r,elements:y,...T!==void 0?{pricingWhy:T}:{},...w!==void 0?{pricingWhyRs:w}:{}}}function Is(e,n){return e.elements[String(n)]??ac()}function Sl(e,n){const t=[];for(const a of Is(e,n))t.includes(a.category)||t.push(a.category);return t}function Oz(e,n){const t=Math.min(wa,Math.max(Zr,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(o=>o.category)),i=dl.find(o=>!r.has(o))??"mainProduct";a.push({category:i})}return a}function Dz(e,n,t){const a=Is(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Sl(n,e);if(r.length===0)return!1;for(const i of zz){const o=`product.stream.${String(e)}.${i}`;if(t[o]===void 0)return!1}for(const i of r)for(const o of Ez){const f=`product.stream.${String(e)}.element.${i}.${o}`;if(t[f]===void 0)return!1}return!0}function x2(e){const[n,t]=P.useState(()=>Jf(void 0)),[a,r]=P.useState(!0),i=P.useRef(Promise.resolve());P.useEffect(()=>{let f=!0;return r(!0),bu(e).then(m=>{f&&(t(Jf(m==null?void 0:m.bundling)),r(!1))}).catch(()=>{f&&r(!1)}),()=>{f=!1}},[e]);const o=P.useCallback(f=>{const m=Jf(f);t(m),i.current=i.current.then(()=>D0(e,{bundling:m}))},[e]);return{bundling:n,loading:a,update:o}}const Az="@session";function rc({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return u.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Tv=e=>{let n;const t=new Set,a=(y,S)=>{const T=typeof y=="function"?y(n):y;if(!Object.is(T,n)){const x=n;n=S??(typeof T!="object"||T===null)?T:Object.assign({},n,T),t.forEach(w=>w(n,x))}},r=()=>n,f={setState:a,getState:r,getInitialState:()=>m,subscribe:y=>(t.add(y),()=>t.delete(y))},m=n=e(a,r,f);return f},Rz=e=>e?Tv(e):Tv;function Mz(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function Bz(e){return Mz(e.values,e.saved)}function Uz(e){return Rz()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(r,i){const o={...a().values,[r]:i};t({values:o})},reset(r){const{values:i,saved:o}=a();if(!(r in i))return;const f={...i};r in o?f[r]=o[r]:delete f[r],t({values:f})},async load(){try{const r=await Ge.plans.get(e),i={...(r==null?void 0:r.values)??{}};t({values:i,saved:{...i},loading:!1,error:null})}catch(r){t({loading:!1,error:r instanceof Error?r.message:String(r)})}},async save(){const{planId:r,values:i}=a();try{const m={...await Ge.plans.get(r)??i2(r),values:{...i},updatedAt:Qr()};await Ge.plans.put(m),t({saved:{...i},error:null})}catch(o){throw t({error:o instanceof Error?o.message:String(o)}),o}}}))}function Hz(e){const n=P.useMemo(()=>Uz(e),[e]);P.useEffect(()=>{n.getState().load()},[n]);const t=P.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:Bz(t),loading:t.loading,error:t.error}}function Lz({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:o,maxLabel:f,disabled:m=!1}){return u.jsxs("div",{className:"slider-row",children:[u.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:m,onChange:y=>i(Number(y.currentTarget.value)),"aria-valuetext":String(r)}),u.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[o,u.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function qz(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return Yz(a/100);default:return 1}}function Yz(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}const kz=[1,3,6,12,24];function S2(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function Pz(e,n){return S2(e)?`${n}-input-term1`:`${n}-input`}function Kz({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,dense:o=!1}){const f=P.useId(),m=Pz(e,f),y=`${f}-hint`,S=`${f}-error`,T=a.filter(H=>H.level==="error"),x=a.filter(H=>H.level==="warning"),[w,N]=e.validRange??[void 0,void 0],M=w!==void 0&&N!==void 0&&typeof n=="number";return u.jsxs("div",{"data-driver-id":e.id,className:["field",o?"field-dense":"",T.length>0?"field-error":""].filter(Boolean).join(" "),children:[u.jsx("div",{className:"field-head",children:u.jsx("label",{className:"field-label",htmlFor:m,children:i??v(e.label,t)})}),u.jsx("p",{className:"field-question",children:v(e.question,t)}),u.jsx(Vz,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[w!==void 0?y:"",T.length>0?S:""].filter(Boolean).join(" ")}),M&&u.jsx(Lz,{id:`${f}-slider`,min:w,max:N,step:qz(e.unit,w,N),value:typeof n=="number"?n:w,onChange:r,minLabel:qi(w,e,t),maxLabel:qi(N,e,t)}),w!==void 0&&N!==void 0&&u.jsxs("p",{id:y,className:"hint",children:[v(g.form.range,t),": ",qi(w,e,t)," –"," ",qi(N,e,t)]}),u.jsxs("div",{id:S,className:"field-messages",role:"status","aria-live":"polite",children:[T.map(H=>u.jsx("p",{className:"msg-error",children:v(H.message,t)},H.ruleId)),x.map(H=>u.jsx("p",{className:"msg-warning",children:v(H.message,t)},H.ruleId))]})]})}function Vz({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){var f,m;if(S2(e))return u.jsx($z,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o});switch(e.unit){case"enum":return u.jsx("select",{id:n,value:String(a),"aria-describedby":o||void 0,onChange:y=>i(y.currentTarget.value),children:(e.enumValues??[]).map(y=>u.jsx("option",{value:y,children:y},y))});case"boolean":return u.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":o||void 0,onChange:y=>i(y.currentTarget.checked)});case"text":return u.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":o||void 0,onChange:y=>i(y.currentTarget.value)});default:return u.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":o||void 0,onChange:y=>i(y.currentTarget.valueAsNumber)})}}function $z({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){const[f,m]=e.validRange??[1,60],y=typeof a=="number"?a:Number(a),S=Number.isFinite(y)?y:f,T=kz.filter(C=>C>=f&&C<=m),x=T.includes(S),w=`${t}-term`,N=`${t}-term-other`,[M,H]=P.useState(!1),_=M||!x;return u.jsxs("div",{className:"term-control",children:[u.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":v(e.label,r),children:T.map((C,O)=>u.jsxs("label",{className:"term-choice",htmlFor:O===0?n:`${t}-term${C}`,children:[u.jsx("input",{id:O===0?n:`${t}-term${C}`,type:"radio",name:w,value:C,checked:!_&&S===C,onChange:()=>{H(!1),i(C)}}),u.jsx("span",{className:"term-choice-text",children:C})]},C))}),u.jsxs("div",{className:"term-escape",children:[u.jsxs("label",{className:"term-escape-label",htmlFor:N,children:[u.jsx("input",{id:N,type:"radio",name:w,checked:_,onChange:()=>H(!0)}),u.jsx("span",{children:v(g.form.other,r)})]}),u.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:_?S:"",disabled:!_,"aria-label":`${v(g.form.other,r)} — ${v(g.form.range,r)} ${f}–${m}`,"aria-describedby":o||void 0,onChange:C=>i(C.currentTarget.valueAsNumber)}),u.jsx("span",{className:"hint","aria-hidden":"true",children:v(g.form.monthsSuffix,r)})]})]})}function qi(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function Kl(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const o=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(u.jsx("code",{className:"md-code",children:r.slice(1,-1)},o));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(u.jsx("strong",{children:r.slice(2,-2)},o));return}r!==""&&t.push(r)}),t}function Ev(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Gz(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function Iz({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const o=/^(#{1,6})\s+(.*)$/.exec(i);if(o!==null){const y=Math.min(o[1].length+1,6),S=`h-${String(a)}`,T=Kl(o[2],S);t.push(y===2?u.jsx("h3",{children:T},S):y===3?u.jsx("h4",{children:T},S):u.jsx("h5",{children:T},S)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&Gz(n[a+1].trim())){const y=Ev(i);a+=2;const S=[];for(;a<n.length&&n[a].trim().startsWith("|");)S.push(Ev(n[a].trim())),a+=1;const T=`t-${String(a)}`;t.push(u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsx("tr",{children:y.map((x,w)=>u.jsx("th",{scope:"col",children:Kl(x,`${T}-h${String(w)}`)},`${T}-h${String(w)}`))})}),u.jsx("tbody",{children:S.map((x,w)=>u.jsx("tr",{children:x.map((N,M)=>u.jsx("td",{children:Kl(N,`${T}-r${String(w)}c${String(M)}`)},`${T}-r${String(w)}c${String(M)}`))},`${T}-r${String(w)}`))})]})},T));continue}if(/^[-*]\s+/.test(i)){const y=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)y.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const S=`l-${String(a)}`;t.push(u.jsx("ul",{children:y.map((T,x)=>u.jsx("li",{children:Kl(T,`${S}-${String(x)}`)},`${S}-${String(x)}`))},S));continue}const f=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(u.jsx("p",{children:Kl(f.join(" "),m)},m))}return u.jsx("div",{className:"prose",children:t})}function w2({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=P.useState(!1),[o,f]=P.useState({}),[m,y]=P.useState({});return P.useEffect(()=>{if(!r){f({}),y({});return}let S=!1;return(async()=>{const T={},x={};for(const w of e){const N=await o2(w.id);N!==void 0&&(T[w.id]=N);const M=await lt(w.id);M!==void 0&&(x[w.id]=M)}S||(f(T),y(x))})(),()=>{S=!0}},[r,e.map(S=>S.id).join("|")]),P.useEffect(()=>{if(!r)return;const S=T=>{T.key==="Escape"&&i(!1)};return document.addEventListener("keydown",S),()=>document.removeEventListener("keydown",S)},[r]),e.length===0?null:u.jsxs("span",{className:"lesson-balloon",children:[u.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(S=>!S),children:v(g.teaching.button,t)}),r&&u.jsxs("div",{role:"dialog","aria-label":v(g.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[u.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":v(g.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:v(g.teaching.closeGlyph,t)}),e.map(S=>{const T=n[S.id]??"todo";return u.jsxs("section",{"data-lesson-id":S.id,children:[u.jsx("h3",{children:v(S.title,t)}),u.jsxs("p",{className:"hint",children:[S.runtimeMinutes," ",v(g.unit.runtime,t)," ·"," ",v(g.unit.outcome,t)]}),u.jsx("p",{children:v(S.learningOutcome,t)}),u.jsx(Iz,{source:o[S.id]??S.body}),u.jsxs("div",{className:"mark-row",children:[u.jsx(li,{onClick:()=>a(S.id,"read"),children:v(g.unit.markRead,t)}),u.jsx(li,{onClick:()=>a(S.id,"done"),children:v(g.unit.markDone,t)}),(T==="read"||T==="done")&&u.jsx("span",{className:"hint",children:v(T==="done"?g.unit.done:g.unit.read,t)})]})]},S.id)}),u.jsx("div",{className:"mark-row",children:(()=>{const S=e.map(T=>m[T.id]).find(T=>T!==void 0);return u.jsx("button",{type:"button","data-video-slot":!0,disabled:S===void 0,onClick:()=>{S!==void 0&&Oc(S)},children:v(g.teaching.videoSlot,t)})})()})]})]})}function gr(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function bh(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function Qz(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=gr(r.id),o=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;o!==a&&(t.length>0&&n.push(t),t=[],a=o),t.push(r)}return t.length>0&&n.push(t),n}function Zz(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function Xz(e,n){if(e.length===0)return"";const t=e.map(m=>v(m.label,n));let a=t.reduce((m,y)=>Zz(m,y),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const o=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));o>0&&(a=a.slice(0,o));const f=a.lastIndexOf(" ");return f>0&&(a=a.slice(0,f)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function Wz({values:e,width:n=96,height:t=28}){const a=e.filter(T=>typeof T=="number"&&Number.isFinite(T));if(a.length===0)return null;const r=Math.min(...a),o=Math.max(...a)-r,f=T=>e.length<=1?n/2:2+T/(e.length-1)*(n-4),m=T=>o===0?t/2:t-3-(T-r)/o*(t-6),y=e.map((T,x)=>typeof T=="number"&&Number.isFinite(T)?`${f(x).toFixed(1)},${m(T).toFixed(1)}`:null).filter(T=>T!==null),S=e.findIndex(T=>typeof T=="number"&&Number.isFinite(T));return u.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:y.length>=2?u.jsx("polyline",{points:y.join(" "),fill:"none",stroke:"currentColor",strokeWidth:"1.5"}):u.jsx("circle",{cx:f(S),cy:m(a[0]),r:"2.5",fill:"currentColor"})})}function Fz({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o,teaching:f}){const m=o??Xz(e.drivers,a),y=Qz(e),S=e.drivers[0].question,T=e.drivers.map(w=>{const N=t==null?void 0:t[w.id];return typeof N=="number"&&Number.isFinite(N)?N:void 0}),x=(f==null?void 0:f.lessonsFor(e.drivers.map(w=>w.id)))??[];return u.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[u.jsxs("div",{className:"field-head",children:[u.jsx("span",{className:"field-label",children:m}),x.length>0&&f!==void 0&&u.jsx(w2,{lessons:x,progress:f.progress,lang:a,onMark:f.onMark})]}),u.jsx("p",{className:"field-question",children:v(S,a)}),u.jsx(Wz,{values:T}),u.jsx("div",{className:"series-cells",children:y.map((w,N)=>{const M=w[0],H=gr(M.id),_=(H==null?void 0:H.kind)==="quarter"?1:(H==null?void 0:H.n)??1;return u.jsxs("div",{className:"series-group",children:[u.jsx("span",{className:"series-year",children:v(g.summary.yearN,a).replace("{n}",String(_))}),u.jsx("div",{className:"series-cells-row",children:w.map(C=>u.jsx(eC,{driver:C,value:n[C.id]??Jz(C),lang:a,violations:r.filter(O=>O.driverId===C.id),onChange:O=>i(C.id,O)},C.id))})]},`group-${String(N)}`)})})]})}function Jz(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function eC({driver:e,value:n,lang:t,violations:a,onChange:r}){const o=`${P.useId()}-error`,[f,m]=e.validRange??[void 0,void 0],y=a.filter(N=>N.level==="error"),S=a.filter(N=>N.level==="warning"),T=gr(e.id),x=(T==null?void 0:T.kind)==="quarter"?v(g.form.quarterCol,t).replace("{n}",String(T.n)):void 0,w=f!==void 0&&m!==void 0?`${v(g.form.range,t)}: ${qi(f,e,t)} – ${qi(m,e,t)}`:void 0;return u.jsxs("div",{"data-driver-id":e.id,className:["series-cell",y.length>0?"field-error":""].filter(Boolean).join(" "),children:[x!==void 0&&u.jsx("span",{className:"series-sub","aria-hidden":"true",children:x}),u.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":v(e.label,t),"aria-describedby":y.length>0||S.length>0?o:void 0,title:w,min:f,max:m,step:e.unit==="percent"||e.unit==="ratio"?.01:1,onChange:N=>r(N.currentTarget.valueAsNumber)}),u.jsxs("div",{id:o,className:"field-messages",role:"status","aria-live":"polite",children:[y.map(N=>u.jsx("p",{className:"msg-error",children:v(N.message,t)},N.ruleId)),S.map(N=>u.jsx("p",{className:"msg-warning",children:v(N.message,t)},N.ruleId))]})]})}function Yr({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:o,teaching:f,dense:m=!1}){return e.length===0?null:u.jsx(u.Fragment,{children:e.map(y=>y.kind==="series"?u.jsx(Fz,{series:y.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o==null?void 0:o(y.series.drivers[0].id),teaching:f},y.series.base):u.jsxs("div",{className:"field-row",children:[u.jsx(Kz,{driver:y.driver,value:n[y.driver.id]??nC(y.driver),lang:a,violations:r.filter(S=>S.driverId===y.driver.id),onChange:S=>i(y.driver.id,S),displayLabel:o==null?void 0:o(y.driver.id),dense:m}),!m&&f!==void 0&&(()=>{const S=f.lessonsFor([y.driver.id]);return S.length>0?u.jsx(w2,{lessons:S,progress:f.progress,lang:a,onMark:f.onMark}):null})()]},y.driver.id))})}function nC(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function ic(e,n){const t=new Map;for(const i of n){const o=bh(i.id),f=t.get(o);f!==void 0?f.push(i):t.set(o,[i])}const a=[],r=new Set;for(const i of e){const o=bh(i.id);if(r.has(o))continue;const f=t.get(o);f!==void 0&&f.length>=2&&gr(i.id)!==void 0?(r.add(o),a.push({kind:"series",series:{base:o,drivers:[...f].sort((m,y)=>{const S=T=>{const x=gr(T);return x===void 0?0:x.kind==="quarter"?x.n:1e3+x.n};return S(m.id)-S(y.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function tC(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function zv({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const o="advanced-heading",f=e.map(m=>({kind:"single",driver:m}));return u.jsxs("details",{className:"advanced",children:[u.jsxs("summary",{id:o,className:"advanced-summary",children:[v(g.form.advanced,t),u.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),u.jsx("p",{className:"hint",children:v(g.form.advancedHint,t)}),u.jsx(Yr,{rows:f,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function Vl(e){return`product.stream.${e}.name`}const Cv=[{category:"mainProduct"}];function ed(e,n){var t;return e.length<=Zr?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function aC(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(v(g.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(v(g.revenue.validationWhy,n)),t}function Vo({lang:e,title:n,hint:t,children:a}){const[r,i]=P.useState(!1);return u.jsxs("div",{className:"question",children:[u.jsxs("div",{className:"question-head",children:[u.jsx("p",{className:"question-title",children:n}),u.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(o=>!o),children:v(g.teaching.button,e)})]}),u.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&u.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[u.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":v(g.teaching.close,e),onClick:()=>i(!1),children:v(g.teaching.closeGlyph,e)}),u.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:v(g.teaching.videoSlot,e)}),u.jsx("p",{className:"hint",children:v(g.revenue.tutorialPlaceholder,e)})]}),a]})}function rC({planId:e,lang:n,values:t,onChange:a,bundlingState:r}){const i=x2(e),{bundling:o,loading:f,update:m}=r??i,[y,S]=P.useState(1),[T,x]=P.useState(0),[w,N]=P.useState(null),[M,H]=P.useState({}),_=o.streamCount,C=Array.from({length:_},(X,W)=>W+1),O=Math.min(y,_),D=Is(o,O),V=Math.min(T,D.length-1),ne=D[V],J=X=>{m({...o,streamWhy:{...o.streamWhy,[String(O)]:X}})},ee=X=>{m({...o,elements:{...o.elements,[String(O)]:X}})},ve=(X,W)=>{ee(D.map((pe,I)=>I===X?{...pe,...W}:pe))},he=()=>{if(_>=wa)return;N(null);const X=_+1,W=String(X);m({...o,streamCount:X,streamWhy:{...o.streamWhy,[W]:""},elements:{...o.elements,[W]:Cv.map(I=>({...I}))}});const pe=Vl(X);H(I=>({...I,[pe]:""})),a(pe,""),S(X),x(0)},Ae=X=>{if(_<=Zr)return;const W=_-1,pe=String(X);m({...o,streamCount:W,streamWhy:{...o.streamWhy,[pe]:""},elements:{...o.elements,[pe]:Cv.map(re=>({...re}))}});const I=Vl(X);H(re=>({...re,[I]:""})),a(I,""),S(re=>Math.min(re,W)),x(0),N(null)},Re=()=>{D.length>=wa||(N(null),ee(Oz(D,D.length+1)),x(D.length))},He=X=>{ed(D,X)||(ee(D.filter((W,pe)=>pe!==X)),x(W=>Math.max(0,Math.min(W,D.length-2))),N(null))},Ie=aC(D,n),fn=X=>{const W=Vl(X);if(W in M)return M[W]??"";const pe=t[W];return typeof pe=="string"?pe:""},ae=fn(O).trim();return u.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":na,"data-ready":f?"false":"true",children:[u.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:u.jsx(Vo,{lang:n,title:v(g.revenue.createTitle,n),hint:v(g.revenue.createHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:_>=wa,onClick:he,children:v(g.revenue.addRS,n)}),u.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:C.map(X=>{const W=v(g.bundling.streamTab,n).replace("{n}",String(X)),pe=fn(X).trim(),I=(w==null?void 0:w.kind)==="stream"&&w.slot===X;return u.jsxs("span",{className:"rs-tab-wrap",children:[u.jsx("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":X,"aria-selected":X===O,onClick:()=>{S(X),x(0),N(null)},children:pe.length>0?pe:W}),u.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":X,"aria-label":v(g.revenue.deleteRS,n),title:v(g.revenue.deleteRS,n),disabled:_<=Zr,onClick:()=>{_>Zr&&N({kind:"stream",slot:X})},children:"×"}),I&&u.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":X,children:[u.jsx("span",{className:"rs-bubble-msg",children:v(g.revenue.deleteRS,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>Ae(X),children:v(g.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>N(null),children:v(g.version.cancel,n)})]})]},X)})})]})})}),u.jsxs("fieldset",{className:"bundling-stream","data-stream-section":O,children:[u.jsx("legend",{children:ae.length>0?ae:v(g.bundling.streamTab,n).replace("{n}",String(O))}),u.jsx("div",{"data-stream-name-question":!0,children:u.jsx(Vo,{lang:n,title:v(g.bundling.streamName,n),hint:v(g.revenue.nameHint,n),children:u.jsx("input",{type:"text","data-driver-id":Vl(O),"data-stream-field":"name",value:fn(O),placeholder:v(g.bundling.streamNamePlaceholder,n),onChange:X=>{const W=Vl(O);H(pe=>({...pe,[W]:X.target.value})),a(W,X.target.value)}})})}),u.jsx("div",{"data-stream-why-question":!0,children:u.jsx(Vo,{lang:n,title:v(g.revenue.valueProp,n),hint:v(g.revenue.whyHint,n),children:u.jsx("textarea",{"data-stream-field":"why",value:o.streamWhy[String(O)]??"",placeholder:v(g.revenue.valuePropPlaceholder,n),onChange:X=>J(X.target.value)})})}),u.jsx("div",{"data-component-question":!0,children:u.jsx(Vo,{lang:n,title:v(g.revenue.componentHeading,n),hint:v(g.revenue.componentHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:D.length>=wa,onClick:Re,children:v(g.revenue.addComponent,n)}),u.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:D.map((X,W)=>u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${O}.${W+1}`,"aria-selected":W===V,onClick:()=>{x(W),N(null)},children:[u.jsx("span",{className:"cat-dot","data-cat-dot":X.category,"aria-hidden":"true"}),v(g.revenue.componentTab,n).replace("{i}",String(W+1))]},W))})]})})}),ne!==void 0&&u.jsxs("div",{className:"bundling-entry","data-component-entry":`${O}.${V+1}`,children:[u.jsxs("div",{className:"bundling-entry-head",children:[u.jsx("span",{className:"bundling-entry-no",children:V+1}),u.jsx("select",{"data-component-category":!0,value:ne.category,onChange:X=>ve(V,{category:X.target.value}),children:dl.map(X=>u.jsx("option",{value:X,children:v(g.bundling.elements[X],n)},X))}),u.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":v(g.revenue.deleteComponent,n),title:v(g.revenue.deleteComponent,n),disabled:ed(D,V),onClick:()=>{ed(D,V)||N({kind:"component",slot:V})},children:"×"}),(w==null?void 0:w.kind)==="component"&&w.slot===V&&u.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[u.jsx("span",{className:"rs-bubble-msg",children:v(g.revenue.deleteComponent,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>He(V),children:v(g.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>N(null),children:v(g.version.cancel,n)})]})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:v(g.revenue.entryName,n)}),u.jsx("input",{type:"text","data-component-name":!0,value:ne.name??"",placeholder:v(g.bundling.elementNamePlaceholder,n),onChange:X=>ve(V,{name:X.target.value})})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:v(g.revenue.entryWhy,n)}),u.jsx("textarea",{"data-component-why":!0,value:ne.why??"",placeholder:v(g.revenue.entryWhyPlaceholder,n),onChange:X=>ve(V,{why:X.target.value})})]}),u.jsx("p",{className:"hint","data-hint":!0,children:v(g.revenue.entryHint,n)})]}),u.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:Ie.map(X=>u.jsx("p",{className:"validation",children:X},X))})]})]})}function iC(e){return`product.stream.${e}.name`}function lC(e,n,t){const a=n[iC(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:v(g.bundling.streamTab,t).replace("{n}",String(e))}function sC(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:v(g.bundling.elements[e.category],n)}function oC({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return u.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":v(g.tree.ariaLabel,t),children:[u.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:v(g.tree.root,t)}),u.jsx("div",{className:"revenue-tree-card",children:u.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const o=(e==null?void 0:e.elements[String(i)])??[];return u.jsxs("li",{"data-tree-stream":i,children:[u.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:lC(i,n,t)}),u.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:o.map((f,m)=>u.jsx("li",{"data-tree-element":f.category,children:u.jsx("span",{className:"revenue-tree-node",children:sC(f,t)})},`${f.category}-${m}`))})]},i)})})}),u.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:dl.map(i=>u.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[u.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),v(g.bundling.elements[i],t)]},i))})]})}function uC({streams:e,active:n,names:t,lang:a,onSelect:r}){return u.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":v(g.bundling.streamTablistAria,a),children:e.map(i=>{var o;return u.jsx("button",{type:"button",role:"tab","data-stream-tab":i.index,"aria-selected":i.index===n,disabled:i.locked===!0,title:i.locked===!0?v(g.bundling.streamLocked,a):void 0,onClick:()=>r(i.index),style:{opacity:i.locked===!0?.55:1},children:((o=t==null?void 0:t[i.index])==null?void 0:o.trim())||v(g.bundling.streamTab,a).replace("{n}",String(i.index))},i.index)})})}const _v=[1,2,3,4,5];function Nv(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function cC(e,n){const t=gr(e.id),a=gr(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function fC(e){var a;const n=new Map;for(const r of e){if(((a=gr(r.id))==null?void 0:a.kind)!=="year")continue;const i=bh(r.id),o=n.get(i);o!==void 0?o.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(cC)});return t}function dC(e,n=$s){const t=_v.map(()=>{});for(const a of fC(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Nv(e[r]);if(i===void 0)continue;let o=1;return _v.map(f=>{if(f>=2){const m=Nv(e[`${a.base}.${String(f)}`]);m!==void 0&&(o*=1+m)}return i*o})}return t}const jv={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},xh=260,lc=88,$o=6;function hC({kind:e,lines:n,lang:t}){const a=n.filter(r=>r.points.some(i=>i!==void 0));return u.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":v(g.bundling.chartAria,t),children:a.length===0?u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(g.bundling.chartEmpty,t)}):u.jsxs(u.Fragment,{children:[u.jsx("svg",{viewBox:`0 0 ${xh} ${lc}`,width:xh,height:lc,role:"img",children:a.map(r=>u.jsx("polyline",{"data-chart-line":r.elementKey,...e==="grossMargin"?{"data-gm-line":r.elementKey}:{},fill:"none",stroke:jv[r.elementKey]??"#64748b",strokeWidth:2,points:mC(r.points)},r.elementKey))}),u.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:a.map(r=>u.jsxs("li",{"data-legend-item":r.elementKey,children:[u.jsx("span",{className:"chart-swatch",style:{background:jv[r.elementKey]??"#64748b"},"aria-hidden":"true"}),r.label]},r.elementKey))})]})})}function mC(e){const n=e.filter(o=>o!==void 0),t=Math.min(...n),r=Math.max(...n)-t||1,i=n.length>1?n.length-1:1;return n.map((o,f)=>{const m=$o+f*(xh-$o*2)/i,y=lc-$o-(o-t)/r*(lc-$o*2);return`${m.toFixed(1)},${y.toFixed(1)}`}).join(" ")}const pC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],vC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],yC=["resellerDiscount","onlineCommission","storeCommission"],gC=["contractTerm"],bC=["price","margin","channel","model"],xC={price:g.pricing.groupPrice,margin:g.pricing.groupMargin,channel:g.pricing.groupChannel,model:g.pricing.groupModel};function SC({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:o,onSelectStream:f,sessionDrivers:m}){var ie,hn,oe,xn;const y=i.bundling,S=t??{},T=P.useMemo(()=>{const me=[];for(let Te=1;Te<=wa;Te+=1){const Me=Te;me.push({index:Me,complete:Dz(Me,y,S),locked:Me>y.streamCount})}return me},[y,S]),x=Math.min(o,y.streamCount),w=P.useMemo(()=>{const me={};for(let Te=1;Te<=wa;Te+=1){const Me=n[`product.stream.${String(Te)}.name`];typeof Me=="string"&&Me.trim().length>0&&(me[Te]=Me)}return me},[n]),N=Is(y,x),[M,H]=P.useState(0),_=Math.min(M,Math.max(0,N.length-1)),C=((ie=N[_])==null?void 0:ie.category)??"mainProduct",O=N.map(me=>me.category),D=new Set(O).size!==O.length,[V,ne]=P.useState("price"),J=P.useMemo(()=>new Map(m.map(me=>[me.id,me])),[m]),ee=`product.stream.${String(x)}.element.${C}.`,ve=`product.stream.${String(x)}.`,he=me=>{var Te;return((Te=me.name)==null?void 0:Te.trim())||v(g.bundling.elements[me.category],e)},Ae=me=>{const Te=n[`product.stream.${String(me)}.name`];return typeof Te=="string"&&Te.trim().length>0?Te.trim():v(g.bundling.streamTab,e).replace("{n}",String(me))},Re=me=>{const Te=me===C?N[_]:N.find(Me=>Me.category===me);return Te!==void 0?he(Te):v(g.bundling.elements[me],e)},He=me=>{if(me===`${ve}renewalRate`)return Ae(x);const Te=".element.",Me=me.indexOf(Te);if(Me<0)return;const Nn=me.slice(Me+Te.length),nt=Nn.slice(0,Nn.indexOf("."));if(nt!=="")return`${Ae(x)}-${Re(nt)}`},Ie=me=>ic(me.map(Te=>J.get(`${ee}${Te}`)).filter(Te=>Te!==void 0),m),fn=Ie(pC),ae=Ie(vC),X=Ie(yC),W=Sl(y,x),pe=W[0]??"mainProduct",I=`product.stream.${String(x)}.element.${pe}.`,re=ic([`${I}${gC[0]}`,`${ve}${g2[0]}`].map(me=>J.get(me)).filter(me=>me!==void 0),m),Pe=(me,Te)=>{if(r(me,Te),me===`${I}contractTerm`)for(const Me of W)Me!==pe&&r(`product.stream.${String(x)}.element.${Me}.contractTerm`,Te)},Ye=((oe=(hn=y.pricingWhy)==null?void 0:hn[String(x)])==null?void 0:oe[C])??{},dn=(me,Te)=>{const Me=String(x),Nn=y.pricingWhy??{},nt=Nn[Me]??{};i.update({...y,pricingWhy:{...Nn,[Me]:{...nt,[C]:{...nt[C],[me]:Te}}}})},Qe=(me,Te)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:v(Te,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":me,"data-pricing-why-for":`${String(x)}.${C}`,value:Ye[me]??"",onChange:Me=>dn(me,Me.currentTarget.value)})]}),Yn=((xn=y.pricingWhyRs)==null?void 0:xn[String(x)])??{},Ze=(me,Te)=>{const Me=String(x),Nn=y.pricingWhyRs??{};i.update({...y,pricingWhyRs:{...Nn,[Me]:{...Nn[Me],[me]:Te}}})},Mn=(me,Te)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:v(Te,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":me,"data-pricing-why-for":String(x),value:Yn[me]??"",onChange:Me=>Ze(me,Me.currentTarget.value)})]}),et={values:n,filled:S,lang:e,violations:a,labelFor:He};return u.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:v(g.pricing.levelStreams,e)}),u.jsx(uC,{streams:T,active:x,names:w,lang:e,onSelect:f}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:v(g.pricing.levelComponents,e)}),u.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":v(g.pricing.componentTablistAria,e),children:N.map((me,Te)=>u.jsxs("button",{type:"button",role:"tab","data-component-tab":String(Te),"data-component-tab-category":me.category,"aria-selected":Te===_,disabled:V==="model",title:V==="model"?v(g.pricing.sharedNote,e):void 0,onClick:()=>H(Te),children:[u.jsx("span",{className:"cat-dot","data-cat-dot":me.category,"aria-hidden":"true"}),he(me)]},`${me.category}-${String(Te)}`))}),D&&V!=="model"&&u.jsx("p",{className:"hint","data-shared-category-hint":!0,children:v(g.pricing.sharedCategoryHint,e)}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:v(g.pricing.levelPricing,e)}),u.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":v(g.pricing.groupTablistAria,e),children:bC.map(me=>u.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":me,"aria-selected":me===V,onClick:()=>ne(me),children:v(xC[me],e)},me))}),u.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":C,"data-pricing-group":V,role:"tabpanel",children:[V==="price"&&u.jsxs(u.Fragment,{children:[u.jsx(Yr,{rows:fn,onChange:r,...et}),Mn("priceWhy",g.pricing.whyPrice),Mn("changeStrategy",g.pricing.whyChange)]}),V==="margin"&&u.jsxs(u.Fragment,{children:[u.jsx(Yr,{rows:ae,onChange:r,...et}),Qe("marginWhy",g.pricing.whyMargin)]}),V==="channel"&&u.jsxs(u.Fragment,{children:[u.jsx(Yr,{rows:X,onChange:r,...et}),Qe("channelWhy",g.pricing.whyChannel)]}),V==="model"&&u.jsxs(u.Fragment,{children:[u.jsx(Yr,{rows:re,onChange:Pe,...et}),u.jsx("p",{"data-shared-note":!0,className:"hint",children:v(g.pricing.sharedNote,e)}),Qe("modelWhy",g.pricing.whyModel)]})]})]})}const wu=[1,2,3,4,5];function wC(e,n,t){const a=Sl(n,t);return wu.map(r=>{const i=[];for(const o of a){const f=e[`product.stream.${String(t)}.element.${o}.grossMargin.${String(r)}`];typeof f=="number"&&Number.isFinite(f)&&i.push(f)}return i.length>0?i.reduce((o,f)=>o+f,0)/i.length:void 0})}const Go=320,Io=170,Va={left:10,right:10,top:10,bottom:20};function TC({series:e,lang:n}){const t=wu.map((S,T)=>e.reduce((x,w)=>x+(w.points[T]??0),0)),a=Math.max(...t,0),r=a>0?a:1,i=Go-Va.left-Va.right,o=Io-Va.top-Va.bottom,f=i/wu.length,m=f*.6,y=Va.top+o;return u.jsxs("svg",{viewBox:`0 0 ${Go} ${Io}`,width:Go,height:Io,"data-price-stacked-chart":!0,role:"img","aria-label":v(g.pricing.priceChartTitle,n),children:[u.jsx("line",{x1:Va.left,x2:Go-Va.right,y1:y,y2:y,stroke:"#d1d5db",strokeWidth:1}),wu.map((S,T)=>{const x=Va.left+T*f+(f-m)/2;let w=y;return u.jsxs("g",{children:[e.map(N=>{const M=N.points[T];if(M===void 0||M<=0)return null;const H=M/r*o,_=w-H;return w=_,u.jsx("rect",{x,y:_,width:m,height:H,"data-price-segment":N.key,"data-price-year":S},N.key)}),u.jsx("text",{x:x+m/2,y:Io-6,textAnchor:"middle",fontSize:9,fill:"#6b7280",children:`Y${S}`})]},S)})]})}function EC({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const o=t??{},f=Math.min(i,a.streamCount),m=Sl(a,f),y=H=>{const _=n[`product.stream.${String(H)}.name`];return typeof _=="string"&&_.trim().length>0?_.trim():v(g.bundling.streamTab,e).replace("{n}",String(H))},S=Is(a,f),T=new Map;for(const H of S)T.set(H.category,(T.get(H.category)??0)+1);const x=H=>{var _;return((_=H.name)==null?void 0:_.trim())||v(g.bundling.elements[H.category],e)},w=m.map(H=>({key:H,points:dC(o,r.filter(_=>_.id.startsWith(`product.stream.${String(f)}.element.${H}.`)))})),N=w.some(H=>H.points.some(_=>_!==void 0)),M=[];for(let H=1;H<=a.streamCount;H+=1){const _=H;M.push({elementKey:`stream-${String(_)}`,label:y(_),points:wC(o,a,_)})}return u.jsxs("div",{className:"pricing-charts",children:[u.jsxs("section",{"data-price-chart-card":!0,children:[u.jsx("h4",{children:v(g.pricing.priceChartTitle,e)}),u.jsx(TC,{series:w,lang:e}),!N&&u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(g.bundling.chartEmpty,e)}),u.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:S.map((H,_)=>{const C=(T.get(H.category)??0)>1;return u.jsxs("li",{"data-price-legend-item":String(_),"data-price-legend-category":H.category,children:[u.jsx("span",{className:"chart-swatch","data-legend-swatch":H.category,"aria-hidden":"true"}),x(H),C&&u.jsx("span",{className:"hint","data-price-legend-shared":!0,children:v(g.pricing.sharedPricingNote,e)})]},`${H.category}-${String(_)}`)})})]}),u.jsxs("section",{"data-gm-average-card":!0,children:[u.jsx("h4",{children:v(g.pricing.gmChartTitle,e)}),u.jsx(hC,{kind:"grossMargin",lines:M,lang:e})]})]})}function zC(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of Sl(e,t))for(const r of Tz)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of g2)n.push(`product.stream.${String(t)}.${a}`)}return n}function CC(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function _C({topicId:e,lang:n}){const[t,a]=P.useState(null);P.useEffect(()=>{let i=!1;const o=[];return(async()=>{const f=await fl(gu(e));let m=ZE[e][n];if(f!==void 0)try{const x=JSON.parse(f),w=n==="zh"?x.zh:x.en;typeof w=="string"&&w.length>0&&(m=w)}catch{}const y={guide:m},S=await lt(vu(e));if((S==null?void 0:S.blob)!==void 0){const x=CC(S.blob);x!==""&&o.push(x),y.doc={href:x}}else if((S==null?void 0:S.url)!==void 0)S.url!==""&&(y.doc={href:S.url});else{const x=gh[e];x!==void 0&&(y.doc={href:x})}const T=await lt(yu(e));if(T!==void 0&&(y.video=T),!i)a(y);else for(const x of o)URL.revokeObjectURL(x)})(),()=>{i=!0}},[e,n]);const r=y2[e];return u.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[u.jsx("h3",{children:v(r,n)}),u.jsxs("div",{"data-topic-guide":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(g.tutorial.guideHeading,n)}),u.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&u.jsxs("div",{"data-topic-doc-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(g.tutorial.docHeading,n)}),u.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:v(g.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&u.jsxs("div",{"data-topic-video-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(g.tutorial.videoHeading,n)}),u.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>Oc(t.video),children:v(g.tutorial.playVideo,n)})]})]})}const NC=[1,2,3],jC={1:g.sessions.s1,2:g.sessions.s2,3:g.sessions.s3};function OC({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return u.jsxs("nav",{className:"session-nav","aria-label":v(g.a11y.mainNav,n),children:[u.jsx("ol",{className:"session-list",children:NC.map(i=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[v(jC[i],n),t.has(i)&&u.jsxs("span",{className:"session-flag",children:[" · ",v(g.nav.blocked,n)]})]})},i))}),u.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?v(g.nav.blocked,n):""})]})}const Ov=new Map;function DC(e){const n=Ov.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Ov.set(e.test,t),t}function AC(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let o;try{o=DC(i)(n,t)}catch(f){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${i.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}o===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function RC(e,n,t){const a=[];for(const r of e)a.push(...AC(r,n[r],n,t.get(r)));return a}function MC(e){return e.some(n=>n.level==="error")}const Dv={1:"product",2:"gtm",3:"operation"},BC={zh:"回選單",en:"Back to menu"};function Qo(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function nd(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function UC({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:o="zh",onLangChange:f=()=>{},onLogout:m,planInfo:y,companyName:S,userName:T,onSave:x,onSaveAs:w}){const[N,M]=P.useState(t),[H,_]=P.useState(n),[C,O]=P.useState(!1),[D,V]=P.useState(()=>{const te=Su(t).length;return te===0?0:Math.min(Math.max(a,0),te-1)}),ne=Hz(e),J=x2(e),[ee,ve]=P.useState(1),he=Math.min(ee,J.bundling.streamCount),Ae=P.useMemo(()=>{var te;return((te=A0(Dc,{progress:H,values:ne.values}).sections.find(Ee=>Ee.section.id===Dv[N]))==null?void 0:te.rows)??[]},[H,ne.values,N]),Re=P.useMemo(()=>({...WT(),...ne.values}),[ne.values]),He=P.useMemo(()=>Su(N),[N]),Ie=P.useMemo(()=>ov(N),[N]),{rowsFor:fn,memberIds:ae,advanced:X}=P.useMemo(()=>{const te=new Map;for(const L of Ie)te.set(L.id,L);const Ee=new Set,yn=new Map;for(const L of He){const fe=[];for(const rn of L.drivers){const nn=te.get(rn);nn!==void 0&&(fe.some(jn=>jn.id===rn)||fe.push(nn))}const Ne=wv[L.id];if(Ne!==void 0)for(const rn of Ie)rn.id.startsWith(Ne)&&!fe.some(nn=>nn.id===rn.id)&&fe.push(rn);const gn=ic(fe,Ie);yn.set(L.id,gn);for(const rn of gn){const nn=rn.kind==="series"?rn.series.drivers:[rn.driver];for(const jn of nn)Ee.add(jn.id)}}return{rowsFor:yn,memberIds:[...Ee],advanced:tC(N,Ie,new Set([...Ee,...Ie.filter(L=>Cz(L.id)).map(L=>L.id)]))}},[He,Ie,N]),W=P.useMemo(()=>zC(J.bundling),[J.bundling]),pe=P.useMemo(()=>{const te=ne.values,Ee=Ne=>{const gn=te[Ne];return gn===void 0||gn===""},yn=Ne=>{const gn=KT(Ne);return gn!==void 0?v(gn.label,o):Ne},L=[];for(const Ne of[1,2,3]){const gn=ov(Ne),rn=new Map(gn.map(nn=>[nn.id,nn]));for(const nn of Su(Ne)){const jn=new Set(nn.drivers),Sr=new Set(nn.drivers),mn=nn.drivers.map(kn=>rn.get(kn)).filter(kn=>kn!==void 0);for(const kn of ic(mn,gn)){const wr=kn.kind==="series"?kn.series.drivers:[kn.driver];for(const wl of wr)jn.has(wl.id)||Sr.add(wl.id)}const yt=[...Sr].filter(Ee).map(kn=>({id:kn,label:yn(kn)}));yt.length>0&&L.push({key:nn.id,title:v(nn.title,o),rows:yt})}}const fe=W.filter(Ee).map(Ne=>({id:Ne,label:yn(Ne)}));if(fe.length>0){const Ne=ii.find(rn=>rn.id===bt),gn=L.find(rn=>rn.key===bt);if(gn!==void 0){const rn=new Set(gn.rows.map(nn=>nn.id));for(const nn of fe)rn.has(nn.id)||gn.rows.push(nn)}else L.push({key:bt,title:Ne!==void 0?v(Ne.title,o):bt,rows:fe})}return L},[ne.values,W,o]),I=P.useRef(null),re=P.useRef(!1),[Pe,Ye]=P.useState(null),dn=te=>{if(pe.length===0||re.current)return;const Ee=te.target,yn=I.current;yn===null||!yn.contains(Ee)||(Ee.closest("[data-save-button]")!==null?(te.stopPropagation(),te.preventDefault(),Ye("save")):Ee.closest("[data-saveas-button]")!==null&&(te.stopPropagation(),te.preventDefault(),Ye("saveAs")))},Qe=P.useCallback(()=>{var L;const te=Pe;if(Ye(null),te===null)return;const Ee=te==="save"?"[data-save-button]":"[data-saveas-button]",yn=(L=I.current)==null?void 0:L.querySelector(Ee);yn!=null&&(re.current=!0,yn.click(),re.current=!1)},[Pe]),Yn=P.useMemo(()=>{const te=new Map;for(const Ee of Ie)te.set(Ee.id,Ee.sanityRules);return te},[Ie]),Ze=P.useMemo(()=>RC([...new Set([...ae,...X.map(te=>te.id),...W])],Re,Yn),[ae,X,W,Re,Yn]),Mn=P.useMemo(()=>MC(Ze)?new Set([N]):new Set,[Ze,N]),et=P.useMemo(()=>({values:Re}),[Re]),ie=R0(et),hn=P.useRef(N);P.useEffect(()=>{hn.current!==N&&(hn.current=N,V(0))},[N]);const oe=He[D],xn=(oe!==void 0?fn.get(oe.id):void 0)??[],me=(()=>{const te=oe!==void 0?H[oe.id]??"todo":"todo";return te in td?te:"todo"})(),{dirty:Te,save:Me}=ne;P.useEffect(()=>{Te&&Me()},[Te,Me]);const Nn=P.useCallback(te=>{_(Ee=>{const yn={...Ee,...te};return D0(e,{tutorialProgress:yn}),yn})},[e]),nt=P.useCallback((te,Ee)=>Nn({[te]:Ee}),[Nn]),ye=P.useMemo(()=>({lessonsFor(te){const Ee=new Set;for(const yn of te)for(const L of PE(yn))Ee.add(L);return ii.filter(yn=>Ee.has(yn.id))},progress:H,onMark:nt}),[H,nt]),Wt=P.useCallback(te=>{O(!1),M(te),Nn({[Az]:String(te)})},[Nn]),ma=oe!==void 0&&(oe.id===na||oe.id===bt||oe.id in wv),Ma=ma&&oe!==void 0?XE[oe.id]??[]:[];return u.jsxs("div",{className:ma?"shell shell--full":"shell",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("span",{className:"shell-brand",children:v(g.brand,o)}),u.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:v(g.home.designedBy,o)}),u.jsx(Gs,{companyName:S,userName:T})]}),u.jsx("span",{className:"header-spacer"}),r!==void 0&&u.jsx(li,{onClick:r,children:v(BC,o)}),y!==void 0&&u.jsx("div",{"data-wizard-savebar":!0,ref:I,style:{marginLeft:8},onClickCapture:dn,children:u.jsx(wz,{lang:o,name:y.name,version:y.version,compact:!0,completion:{preparedByName:y.preparedByName,preparedByTitle:y.preparedByTitle},onSave:x,onSaveAs:w})}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[v(g.language,o),u.jsxs("select",{id:"wizard-lang",value:o,onChange:te=>f(te.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-wizard-logout":!0,onClick:m,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(g.home.logout,o)})]}),y!==void 0&&u.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[y.name,y.version!==void 0?` · v${y.version}`:""]}),u.jsx(OC,{current:N,lang:o,blocked:Mn,onGo:Wt}),Ae.length>0&&u.jsx(Sz,{sectionId:Dv[N],rows:Ae,current:{session:N,unitIndex:D},lang:o,onJump:i??(()=>{})}),u.jsxs("main",{className:"shell-main wizard-main",children:[C?u.jsx(qC,{lang:o,projection:ie,onRestart:()=>Wt(1)}):ma?u.jsxs("div",{className:(oe==null?void 0:oe.id)===na?"rs-layout rs-layout--tree":(oe==null?void 0:oe.id)===bt?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[u.jsxs("div",{className:"wizard-form",children:[oe!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":oe.id,children:[u.jsx("h2",{children:v(oe.title,o)}),oe.id===na||oe.id===bt?u.jsx(HC,{unitId:oe.id,lang:o}):u.jsxs("p",{className:"hint",children:[oe.runtimeMinutes," ",v(g.unit.runtime,o)," ·"," ",v(td[me],o)]})]}),u.jsxs(rc,{className:"wizard-card",children:[(oe==null?void 0:oe.id)===bt?u.jsx(SC,{planId:e,lang:o,values:Re,filled:ne.values,violations:Ze,onChange:(te,Ee)=>ne.setValue(te,Ee),bundlingState:J,activeStream:he,onSelectStream:ve,sessionDrivers:Ie}):(oe==null?void 0:oe.id)===na?u.jsx(rC,{planId:e,lang:o,values:Re,onChange:(te,Ee)=>ne.setValue(te,Ee),bundlingState:J}):u.jsx(Yr,{rows:xn,values:Re,filled:ne.values,lang:o,violations:Ze,teaching:ye,onChange:(te,Ee)=>ne.setValue(te,Ee)}),xn.length===0&&(oe==null?void 0:oe.id)!==na&&(oe==null?void 0:oe.id)!==bt&&u.jsx("p",{className:"hint",children:v(g.form.noUnitDrivers,o)})]}),u.jsx(zv,{drivers:X,values:Re,lang:o,violations:Ze,onChange:(te,Ee)=>ne.setValue(te,Ee)})]}),(oe==null?void 0:oe.id)===na&&u.jsx(oC,{bundling:J.bundling,values:Re,lang:o}),(oe==null?void 0:oe.id)===bt&&u.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[u.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:v(g.pricing.chartsHeading,o)}),u.jsx(EC,{lang:o,values:Re,filled:ne.values,bundling:J.bundling,sessionDrivers:Ie,activeStream:he})]}),u.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((oe==null?void 0:oe.id)===na||(oe==null?void 0:oe.id)===bt)&&u.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(g.tree.tutorialHeading,o)}),Ma.map(te=>u.jsx(_C,{topicId:te,lang:o},te)),(oe==null?void 0:oe.id)!==na&&(oe==null?void 0:oe.id)!==bt&&u.jsx(As,{lang:o,projection:ie})]})]}):u.jsxs("div",{className:"wizard-form",children:[oe!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":oe.id,children:[u.jsx("h2",{children:v(oe.title,o)}),u.jsxs("p",{className:"hint",children:[oe.runtimeMinutes," ",v(g.unit.runtime,o)," ·"," ",v(td[me],o)]})]}),u.jsxs(rc,{className:"wizard-card",children:[u.jsx(Yr,{rows:xn,values:Re,filled:ne.values,lang:o,violations:Ze,teaching:ye,onChange:(te,Ee)=>ne.setValue(te,Ee)}),xn.length===0&&(oe==null?void 0:oe.id)!==na&&(oe==null?void 0:oe.id)!==bt&&u.jsx("p",{className:"hint",children:v(g.form.noUnitDrivers,o)})]}),u.jsx(zv,{drivers:X,values:Re,lang:o,violations:Ze,onChange:(te,Ee)=>ne.setValue(te,Ee)})]}),u.jsx("aside",{className:"wizard-summary","aria-label":v(g.a11y.summaryRegion,o),children:!ma&&u.jsx(As,{lang:o,projection:ie})})]}),Pe!==null&&u.jsx("div",{"data-save-alert":!0,role:"dialog","aria-modal":"true","aria-label":v(g.save.unfilledTitle,o),style:{position:"fixed",inset:0,background:"rgba(15, 23, 42, 0.45)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:60,padding:16},children:u.jsxs("div",{style:{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:16,maxWidth:520,width:"100%",maxHeight:"80vh",overflowY:"auto",boxShadow:"0 12px 32px rgba(15, 23, 42, 0.25)"},children:[u.jsx("h3",{style:{margin:"0 0 8px",fontSize:15},children:v(g.save.unfilledTitle,o)}),pe.map(te=>u.jsxs("div",{"data-save-alert-group":!0,style:{marginBottom:10},children:[u.jsx("p",{style:{margin:"0 0 4px",fontSize:12,fontWeight:600},children:te.title}),u.jsx("ul",{style:{margin:0,paddingLeft:18},children:te.rows.map(Ee=>u.jsx("li",{"data-save-alert-field":Ee.id,style:{fontSize:12},children:Ee.label},Ee.id))})]},te.key)),u.jsxs("div",{style:{display:"flex",gap:8,marginTop:8},children:[u.jsx("button",{type:"button","data-save-alert-continue":!0,onClick:Qe,style:{fontSize:13,padding:"6px 12px",background:"#1e40af",color:"#fff",border:"none",borderRadius:6},children:v(g.save.unfilledContinue,o)}),u.jsx("button",{type:"button","data-save-alert-cancel":!0,onClick:()=>Ye(null),style:{fontSize:13,padding:"6px 12px",background:"#e2e8f0",color:"#0f172a",border:"none",borderRadius:6},children:v(g.save.unfilledCancel,o)})]})]})}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(g.localFirst,o)})})]})}const td={todo:g.unit.todo,read:g.unit.read,done:g.unit.done};function HC({unitId:e,lang:n}){const[t,a]=P.useState(void 0);return P.useEffect(()=>{let r=!1;return(async()=>{const i=await lt(Xl(e));r||a(o=>(o==null?void 0:o.url)===(i==null?void 0:i.url)&&(o==null?void 0:o.blob)===(i==null?void 0:i.blob)?o:i)})(),()=>{r=!0}}),u.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:t===void 0,onClick:()=>{t!==void 0&&Oc(t)},style:{fontSize:12,padding:"2px 10px"},children:v(g.unit.lessonVideo,n)})}function As({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return u.jsxs(rc,{className:"summary-card",children:[u.jsx("h2",{children:v(g.summary.title,e)}),r!==null&&u.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[v(g.summary.error,e),": ",r]}),r===null&&t===null&&a&&u.jsx("p",{role:"status","aria-live":"polite",children:v(g.summary.computing,e)}),r===null&&t===null&&!a&&u.jsx("p",{role:"status","aria-live":"polite",children:v(g.summary.waiting,e)}),t!==null&&u.jsx(LC,{lang:e,result:t})]})}function LC({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:v(g.summary.revenue,e),value:Qo(n.annual.revenue[0]??0,e)},{label:v(g.summary.grossProfit,e),value:Qo(n.annual.grossProfit[0]??0,e)},{label:v(g.summary.ebitda,e),value:Qo(n.annual.ebitda[0]??0,e)},{label:v(g.summary.cashTrough,e),value:Qo(t,e)},{label:v(g.summary.runway,e),value:a>0?v(g.summary.months,e).replace("{n}",String(a)):v(g.summary.never,e)}];return u.jsx("dl",{className:"summary-rows",children:r.map(i=>u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:i.label}),u.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function qC({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return u.jsxs(rc,{labelledBy:a,className:"wizard-card finish-card",children:[u.jsx("h2",{id:a,children:v(g.finish.title,e)}),u.jsx("p",{children:v(g.finish.lede,e)}),r!==null&&u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(g.summary.year,e)}),u.jsx("th",{scope:"col",children:v(g.summary.revenue,e)}),u.jsx("th",{scope:"col",children:v(g.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:v(g.summary.ebitda,e)})]})}),u.jsx("tbody",{children:r.annual.revenue.map((i,o)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.summary.yearN,e).replace("{n}",String(o+1))}),u.jsx("td",{className:"tabular",children:nd(r.annual.revenue[o]??0,e)}),u.jsx("td",{className:"tabular",children:nd(r.annual.grossProfit[o]??0,e)}),u.jsx("td",{className:"tabular",children:nd(r.annual.ebitda[o]??0,e)})]},o))})]})}),u.jsx("h3",{children:v(g.finish.nextSteps,e)}),u.jsxs("ul",{children:[u.jsx("li",{children:v(g.finish.step1,e)}),u.jsx("li",{children:v(g.finish.step2,e)}),u.jsx("li",{children:v(g.finish.step3,e)})]}),u.jsx(li,{disabled:!0,hint:v(g.finish.exportPlaceholder,e),children:v(g.finish.exportPlaceholder,e)}),u.jsx(li,{onClick:t,children:v(g.finish.restart,e)})]})}function zi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function kr(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function YC({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const o=R0({values:e}),f=o.result;return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:v(g.tools.simulation,n)}),u.jsx(Gs,{companyName:r,userName:i})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(li,{onClick:t,children:v(g.home.backToMenu,n)}),a&&u.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.logout,n)})]}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(g.simulation.hint,n)}),u.jsx(As,{lang:n,projection:o}),o.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(g.summary.error,n),": ",o.error]}),u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.tableHeading,n)}),f!==null&&u.jsx(T2,{lang:n,result:f}),f===null&&u.jsx("p",{role:"status","aria-live":"polite",children:o.loading?v(g.summary.computing,n):v(g.summary.waiting,n)}),u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.curves,n)}),f!==null&&u.jsx(E2,{lang:n,result:f})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(g.home.footer,n)})})]})}function T2({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return u.jsxs("div",{className:"wide-scroll",children:[u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(g.summary.year,e)}),u.jsx("th",{scope:"col",children:v(g.summary.revenue,e)}),u.jsx("th",{scope:"col",children:v(g.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:v(g.summary.ebitda,e)}),u.jsx("th",{scope:"col",children:v(g.simulation.cumCash,e)})]})}),u.jsx("tbody",{children:n.annual.revenue.map((a,r)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.summary.yearN,e).replace("{n}",String(r+1))}),u.jsx("td",{className:"tabular",children:kr(n.annual.revenue[r]??0,e)}),u.jsx("td",{className:"tabular",children:kr(n.annual.grossProfit[r]??0,e)}),u.jsx("td",{className:"tabular",children:kr(n.annual.ebitda[r]??0,e)}),u.jsx("td",{className:"tabular",children:kr(t(r),e)})]},r))})]}),u.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[v(g.summary.cashTrough,e),"：",zi(Math.min(...n.annual.cumCashflow),e)]})]})}function E2({lang:e,result:n}){const t=[{label:v(g.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:v(g.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:v(g.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:v(g.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,o=t.flatMap(x=>x.points),f=Math.min(...o),y=Math.max(...o)-f||1,S=(x,w)=>i+x/Math.max(1,w-1)*(a-2*i),T=x=>r-i-(x-f)/y*(r-2*i);return u.jsxs("div",{"data-curve-chart":!0,children:[u.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(x=>u.jsx("polyline",{points:x.points.map((w,N)=>`${S(N,x.points.length)},${T(w)}`).join(" "),fill:"none",stroke:x.color,strokeWidth:2},x.label))}),u.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(x=>u.jsx("span",{style:{color:x.color},children:x.label},x.label))})]})}const Zo=["l1","l2","l3"];function kC({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:o}){const f=A0(Dc,{progress:e.tutorialProgress,values:e.values}),m=R0({values:e.values}),y=$s.filter(N=>e.values[N.id]!==void 0),S=m.result,T=a===void 0,x=v(a===void 0?g.tools.reporting:g.reports[a],n),w=u.jsx("p",{role:"status","aria-live":"polite",children:m.loading?v(g.summary.computing,n):v(g.summary.waiting,n)});return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:x}),u.jsx(Gs,{companyName:i,userName:o})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(li,{onClick:t,children:v(g.home.backToMenu,n)}),r&&u.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:v(g.home.logout,n)})]}),T&&u.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[u.jsx("h2",{children:v(g.reporting.infoHeading,n)}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reporting.planName,n)}),u.jsx("dd",{children:e.name!==""?e.name:v(g.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reporting.company,n)}),u.jsx("dd",{children:e.company?e.company:v(g.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reporting.preparedBy,n)}),u.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:v(g.reporting.notFilled,n)})]}),e.version!==void 0&&u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.version.label,n)}),u.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[u.jsx(As,{lang:n,projection:m}),m.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(g.summary.error,n),": ",m.error]})]}),(T||a==="kpi")&&u.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(g.reporting.progressHeading,n)}),u.jsxs("p",{children:[v(g.home.totalProgress,n)," ",u.jsxs("strong",{children:[f.overallDone," / ",f.overallTotal]}),"（",f.overallPct,"%）"]})]}),T&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(g.reporting.figuresHeading,n)}),u.jsx(As,{lang:n,projection:m}),m.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(g.summary.error,n),": ",m.error]})]}),a==="projection"&&u.jsxs(u.Fragment,{children:[u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.tableHeading,n)}),S!==null?u.jsx(T2,{lang:n,result:S}):w,u.jsx("h2",{style:{marginTop:20},children:v(g.simulation.curves,n)}),S!==null&&u.jsx(E2,{lang:n,result:S})]}),a==="investment"&&u.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:S===null?w:u.jsxs(u.Fragment,{children:[u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.irr,n)}),u.jsx("dd",{className:"tabular",children:S.metrics.irr===null?"—":`${(S.metrics.irr*100).toFixed(1)}%`})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.payback,n)}),u.jsx("dd",{className:"tabular",children:v(g.summary.months,n).replace("{n}",kr(S.metrics.paybackMonths,n))})]})]}),u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),Zo.map(N=>u.jsx("th",{scope:"col",children:N.toUpperCase()},N))]})}),u.jsxs("tbody",{children:[u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.npv,n)}),Zo.map(N=>u.jsx("td",{className:"tabular",children:zi(S.metrics.npv[N],n)},N))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.ev,n)}),Zo.map(N=>u.jsx("td",{className:"tabular",children:zi(S.metrics.enterpriseValue[N],n)},N))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.tvs,n)}),Zo.map(N=>u.jsx("td",{className:"tabular",children:`${(S.metrics.terminalValueShare[N]*100).toFixed(1)}%`},N))]})]})]})}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(g.reportMetrics.tiersHint,n)})]})}),a==="customers"&&u.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:S===null?w:u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),S.metrics.cac.map((N,M)=>u.jsx("th",{scope:"col",children:v(g.summary.yearN,n).replace("{n}",String(M+1))},M))]})}),u.jsx("tbody",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(g.reportMetrics.cac,n)}),S.metrics.cac.map((N,M)=>u.jsx("td",{className:"tabular",children:Number.isNaN(N)?"—":zi(N,n)},M))]})})]})}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.ltv,n)}),u.jsx("dd",{className:"tabular",children:S.metrics.ltv===null?"—":zi(S.metrics.ltv,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.ltvToCac,n)}),u.jsx("dd",{className:"tabular",children:S.metrics.ltvToCac===null?"—":S.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&u.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:S===null?w:u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.summary.runway,n)}),u.jsx("dd",{className:"tabular",children:S.metrics.runwayMonths>0?v(g.summary.months,n).replace("{n}",kr(S.metrics.runwayMonths,n)):v(g.summary.never,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(g.reportMetrics.peakFunding,n)}),u.jsx("dd",{className:"tabular",children:zi(S.metrics.peakFunding,n)})]})]})}),T&&u.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(g.reporting.driversHeading,n)}),y.length===0?u.jsx("p",{children:v(g.reporting.noDrivers,n)}):u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(g.form.driverLabel,n)}),u.jsx("th",{scope:"col",children:v(g.summary.year,n)})]})}),u.jsx("tbody",{children:y.map(N=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(N.label,n)}),u.jsx("td",{className:"tabular",children:PC(e.values[N.id],n)})]},N.id))})]})})]})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(g.home.footer,n)})})]})}function PC(e,n){return typeof e=="number"?kr(e,n):String(e)}function KC(){const[e,n]=P.useState(null),[t,a]=P.useState(null),[r,i]=P.useState(null),[o,f]=P.useState(null),[m,y]=P.useState(void 0),S=()=>{(async()=>{const I=await lt(pu);(I==null?void 0:I.blob)!==void 0&&typeof URL.createObjectURL=="function"?y(URL.createObjectURL(I.blob)):y(void 0)})()},[T,x]=P.useState(void 0),[w,N]=P.useState([]),[M,H]=P.useState(!1),[_,C]=P.useState(()=>rE()),O=I=>{C(I),pv(I),r!==null&&eE(r,I)},D="bp-session-v1",V=I=>(async()=>{try{i(I),H(!1);const re=await Fl(I),Pe=(re==null?void 0:re.role)==="admin";f(Pe?"admin":"user"),x(re==null?void 0:re.company),(re==null?void 0:re.lang)!==void 0&&re.lang!==_&&(C(re.lang),pv(re.lang)),await XT();const dn=(await Xa()).filter(Qe=>Qe.savedAt!==void 0&&(!Qe.owner||Qe.owner===I))[0]??await Xf(v(g.brand,(re==null?void 0:re.lang)??_),I,(re==null?void 0:re.company)!==void 0?re.company:void 0);n(dn),N(await Xa()),He(),S(),ve(Pe?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(D,JSON.stringify({username:I}))}catch(re){a(re instanceof Error?re.message:String(re))}})(),ne=P.useRef(!1);P.useEffect(()=>{ne.current||(ne.current=!0,(async()=>{const I=localStorage.getItem(D);if(I===null)return;let re="";try{re=JSON.parse(I).username??""}catch{localStorage.removeItem(D);return}if(re===""){localStorage.removeItem(D);return}if(await Fl(re)===void 0){localStorage.removeItem(D);return}await V(re)})())},[]);const J=()=>{localStorage.removeItem(D),i(null),f(null),ve({kind:"menu"})},[ee,ve]=P.useState({kind:"menu"}),[he,Ae]=P.useState({intro:!1,modules:{},handouts:{}}),Re=async()=>{const I=await lt(l2)!==void 0,re={};for(const Ye of Ds)re[Ye.id]=await lt(s2(Ye.id))!==void 0;const Pe={};for(const Ye of Ds)Pe[Ye.id]=await lt(ms(Ye.id))!==void 0;return{intro:I,modules:re,handouts:Pe}},He=()=>{Re().then(Ae)},[Ie,fn]=P.useState(void 0),ae=()=>{fl("disclaimer").then(fn)},X=I=>{(async()=>{const re=await lt(I);re!==void 0&&Oc(re)})()},W=I=>{(async()=>{const re=await lt(ms(I));if((re==null?void 0:re.blob)!==void 0&&typeof URL.createObjectURL=="function"){const Pe=URL.createObjectURL(re.blob),Ye=document.createElement("a");Ye.href=Pe,Ye.download=`${I}.pdf`,document.body.appendChild(Ye),Ye.click(),Ye.remove(),URL.revokeObjectURL(Pe)}})()},pe=()=>{He(),ae(),S(),(async()=>{if(r!==null){const I=await Fl(r);x(I==null?void 0:I.company)}})()};return P.useEffect(()=>{He(),ae(),S()},[]),ee.kind==="admin"?u.jsx(FE,{lang:_,onBack:()=>ve({kind:"menu"}),onChanged:pe,onLogout:J,userName:r??"",companyName:T}):r===null?u.jsx(aE,{lang:_,logoUrl:m,onSignedIn:I=>{V(I)}}):t!==null?u.jsxs("div",{className:"shell",children:[u.jsx("main",{className:"shell-main",children:u.jsx("p",{className:"msg-error",role:"alert",children:t})}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:g.localFirst.zh})})]}):e===null?u.jsx("div",{className:"shell",children:u.jsx("main",{className:"shell-main",children:u.jsx("p",{role:"status","aria-live":"polite",children:g.summary.computing.zh})})}):ee.kind==="wizard"?u.jsx(UC,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ee.target.session,initialUnit:ee.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},companyName:T,userName:r??"",onSave:I=>{(async()=>{const re=await D0(e.id,I!==void 0?{preparedByName:I.preparedByName,preparedByTitle:I.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});re!==void 0&&n(re)})()},onSaveAs:I=>{(async()=>{const re=await IT(e,I);N(await Xa()),n(re)})()},onExit:()=>{(async()=>{const I=await bu(e.id);I!==void 0&&n(I),ve({kind:"menu"})})()},onJump:I=>{(async()=>{const re=await bu(e.id);re!==void 0&&n(re),ve({kind:"wizard",target:I})})()},lang:_,onLangChange:O,onLogout:J},`${String(ee.target.session)}:${String(ee.target.unitIndex)}`):ee.kind==="simulation"||ee.kind==="reporting"?ee.kind==="simulation"?u.jsx(YC,{values:e.values,lang:_,onBack:()=>ve({kind:"menu"}),onLogout:J,companyName:T,userName:r??""}):u.jsx(kC,{plan:e,lang:_,section:ee.section,onBack:()=>ve({kind:"menu"}),onLogout:J,companyName:T,userName:r??""}):u.jsx(IE,{progress:e.tutorialProgress,values:e.values,lang:_,onLangChange:O,companyName:T,userName:r??"",planOpened:M,isAdmin:o==="admin",logoUrl:m,onOpenItem:I=>ve({kind:"wizard",target:I}),onOpenTool:I=>ve({kind:I}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:w.filter(I=>I.savedAt!==void 0&&(!I.owner||I.owner===r)).map(I=>({id:I.id,name:I.name,version:I.version,updatedAt:I.updatedAt,versionFamilyId:I.versionFamilyId,versionNote:I.versionNote,preparedByName:I.preparedByName})),onLogout:J,onSwitchPlan:I=>{(async()=>{const re=await bu(I);re!==void 0&&(n(re),H(!0))})()},onNewPlan:I=>{(async()=>{const re=r!==null?await Fl(r):void 0,Pe=await Xf(I.name,r??void 0,re==null?void 0:re.company,{version:I.version.trim()!==""?I.version.trim():"0.0",versionNote:I.usage,preparedByName:I.completedBy,saved:!0});N(await Xa()),n(Pe),H(!0)})()},onDeletePlan:(I,re)=>(async()=>{if(!await d2(r??"",re))return!1;const Ye=(e==null?void 0:e.id)===I;await QT(I);const dn=await Xa();if(N(dn),Ye){const Yn=dn.filter(Ze=>Ze.savedAt!==void 0&&(!Ze.owner||Ze.owner===r))[0]??await Xf(v(g.brand,_),r??void 0,T!==void 0&&T!==""?T:void 0);n(Yn)}return!0})(),mediaHasVideo:he,onPlayVideo:X,mediaHasHandout:he.handouts,onOpenHandout:W,onOpenAdmin:()=>ve({kind:"admin"}),onOpenReport:I=>ve({kind:"reporting",section:I}),disclaimer:Ie})}typeof document<"u"&&_3(T3,document);const z2=document.getElementById("root");if(z2===null)throw new Error("main: #root is missing from index.html");w3.createRoot(z2).render(u.jsx(P.StrictMode,{children:u.jsx(KC,{})}));
