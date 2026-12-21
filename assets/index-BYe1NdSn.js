var E2=Object.defineProperty;var S2=(e,n,t)=>n in e?E2(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var id=(e,n,t)=>S2(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))a(l);new MutationObserver(l=>{for(const r of l)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function t(l){const r={};return l.integrity&&(r.integrity=l.integrity),l.referrerPolicy&&(r.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?r.credentials="include":l.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(l){if(l.ep)return;l.ep=!0;const r=t(l);fetch(l.href,r)}})();var ud=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function w2(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var sv={exports:{}},ks={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T2=Symbol.for("react.transitional.element"),_2=Symbol.for("react.fragment");function ov(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var l in n)l!=="key"&&(t[l]=n[l])}else t=n;return n=t.ref,{$$typeof:T2,type:e,key:a,ref:n!==void 0?n:null,props:t}}ks.Fragment=_2;ks.jsx=ov;ks.jsxs=ov;sv.exports=ks;var S=sv.exports,cv={exports:{}},ye={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var i0=Symbol.for("react.transitional.element"),z2=Symbol.for("react.portal"),C2=Symbol.for("react.fragment"),x2=Symbol.for("react.strict_mode"),O2=Symbol.for("react.profiler"),A2=Symbol.for("react.consumer"),D2=Symbol.for("react.context"),N2=Symbol.for("react.forward_ref"),M2=Symbol.for("react.suspense"),R2=Symbol.for("react.memo"),fv=Symbol.for("react.lazy"),B2=Symbol.for("react.activity"),j2=Symbol.for("react.view_transition"),sd=Symbol.iterator;function U2(e){return e===null||typeof e!="object"?null:(e=sd&&e[sd]||e["@@iterator"],typeof e=="function"?e:null)}var hv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dv=Object.assign,mv={};function Nr(e,n,t){this.props=e,this.context=n,this.refs=mv,this.updater=t||hv}Nr.prototype.isReactComponent={};Nr.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Nr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function vv(){}vv.prototype=Nr.prototype;function u0(e,n,t){this.props=e,this.context=n,this.refs=mv,this.updater=t||hv}var s0=u0.prototype=new vv;s0.constructor=u0;dv(s0,Nr.prototype);s0.isPureReactComponent=!0;var od=Array.isArray;function Lc(){}var Qe={H:null,A:null,T:null,S:null},yv=Object.prototype.hasOwnProperty;function o0(e,n,t){var a=t.ref;return{$$typeof:i0,type:e,key:n,ref:a!==void 0?a:null,props:t}}function H2(e,n){return o0(e.type,n,e.props)}function c0(e){return typeof e=="object"&&e!==null&&e.$$typeof===i0}function q2(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var cd=/\/+/g;function tc(e,n){return typeof e=="object"&&e!==null&&e.key!=null?q2(""+e.key):n.toString(36)}function Y2(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Lc,Lc):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Vl(e,n,t,a,l){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case i0:case z2:s=!0;break;case fv:return s=e._init,Vl(s(e._payload),n,t,a,l)}}if(s)return l=l(e),s=a===""?"."+tc(e,0):a,od(l)?(t="",s!=null&&(t=s.replace(cd,"$&/")+"/"),Vl(l,n,t,"",function(y){return y})):l!=null&&(c0(l)&&(l=H2(l,t+(l.key==null||e&&e.key===l.key?"":(""+l.key).replace(cd,"$&/")+"/")+s)),n.push(l)),1;s=0;var f=a===""?".":a+":";if(od(e))for(var m=0;m<e.length;m++)a=e[m],r=f+tc(a,m),s+=Vl(a,n,t,r,l);else if(m=U2(e),typeof m=="function")for(e=m.call(e),m=0;!(a=e.next()).done;)a=a.value,r=f+tc(a,m++),s+=Vl(a,n,t,r,l);else if(r==="object"){if(typeof e.then=="function")return Vl(Y2(e),n,t,a,l);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return s}function Au(e,n,t){if(e==null)return e;var a=[],l=0;return Vl(e,a,"","",function(r){return n.call(t,r,l++)}),a}function L2(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function pv(e){var n=Qe.T,t={};t.types=n!==null?n.types:null,Qe.T=t;try{var a=e(),l=Qe.S;l!==null&&l(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Lc,fd)}catch(r){fd(r)}finally{n!==null&&t.types!==null&&(n.types=t.types),Qe.T=n}}function gv(e){var n=Qe.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else pv(gv.bind(null,e))}var K2={map:Au,forEach:function(e,n,t){Au(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Au(e,function(){n++}),n},toArray:function(e){return Au(e,function(n){return n})||[]},only:function(e){if(!c0(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ye.Activity=B2;ye.Children=K2;ye.Component=Nr;ye.Fragment=C2;ye.Profiler=O2;ye.PureComponent=u0;ye.StrictMode=x2;ye.Suspense=M2;ye.ViewTransition=j2;ye.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Qe;ye.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Qe.H.useMemoCache(e)}};ye.addTransitionType=gv;ye.cache=function(e){return function(){return e.apply(null,arguments)}};ye.cacheSignal=function(){return null};ye.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=dv({},e.props),l=e.key;if(n!=null)for(r in n.key!==void 0&&(l=""+n.key),n)!yv.call(n,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&n.ref===void 0||(a[r]=n[r]);var r=arguments.length-2;if(r===1)a.children=t;else if(1<r){for(var s=Array(r),f=0;f<r;f++)s[f]=arguments[f+2];a.children=s}return o0(e.type,l,a)};ye.createContext=function(e){return e={$$typeof:D2,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:A2,_context:e},e};ye.createElement=function(e,n,t){var a,l={},r=null;if(n!=null)for(a in n.key!==void 0&&(r=""+n.key),n)yv.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(l[a]=n[a]);var s=arguments.length-2;if(s===1)l.children=t;else if(1<s){for(var f=Array(s),m=0;m<s;m++)f[m]=arguments[m+2];l.children=f}if(e&&e.defaultProps)for(a in s=e.defaultProps,s)l[a]===void 0&&(l[a]=s[a]);return o0(e,r,l)};ye.createRef=function(){return{current:null}};ye.forwardRef=function(e){return{$$typeof:N2,render:e}};ye.isValidElement=c0;ye.lazy=function(e){return{$$typeof:fv,_payload:{_status:-1,_result:e},_init:L2}};ye.memo=function(e,n){return{$$typeof:R2,type:e,compare:n===void 0?null:n}};ye.startTransition=pv;ye.unstable_useCacheRefresh=function(){return Qe.H.useCacheRefresh()};ye.use=function(e){return Qe.H.use(e)};ye.useActionState=function(e,n,t){return Qe.H.useActionState(e,n,t)};ye.useCallback=function(e,n){return Qe.H.useCallback(e,n)};ye.useContext=function(e){return Qe.H.useContext(e)};ye.useDebugValue=function(){};ye.useDeferredValue=function(e,n){return Qe.H.useDeferredValue(e,n)};ye.useEffect=function(e,n){return Qe.H.useEffect(e,n)};ye.useEffectEvent=function(e){return Qe.H.useEffectEvent(e)};ye.useId=function(){return Qe.H.useId()};ye.useImperativeHandle=function(e,n,t){return Qe.H.useImperativeHandle(e,n,t)};ye.useInsertionEffect=function(e,n){return Qe.H.useInsertionEffect(e,n)};ye.useLayoutEffect=function(e,n){return Qe.H.useLayoutEffect(e,n)};ye.useMemo=function(e,n){return Qe.H.useMemo(e,n)};ye.useOptimistic=function(e,n){return Qe.H.useOptimistic(e,n)};ye.useReducer=function(e,n,t){return Qe.H.useReducer(e,n,t)};ye.useRef=function(e){return Qe.H.useRef(e)};ye.useState=function(e){return Qe.H.useState(e)};ye.useSyncExternalStore=function(e,n,t){return Qe.H.useSyncExternalStore(e,n,t)};ye.useTransition=function(){return Qe.H.useTransition()};ye.version="19.3.1";cv.exports=ye;var ve=cv.exports,bv={exports:{}},Xs={},Ev={exports:{}},Sv={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(ee,pe){var he=ee.length;ee.push(pe);e:for(;0<he;){var xe=he-1>>>1,He=ee[xe];if(0<l(He,pe))ee[xe]=pe,ee[he]=He,he=xe;else break e}}function t(ee){return ee.length===0?null:ee[0]}function a(ee){if(ee.length===0)return null;var pe=ee[0],he=ee.pop();if(he!==pe){ee[0]=he;e:for(var xe=0,He=ee.length,Yt=He>>>1;xe<Yt;){var St=2*(xe+1)-1,Nn=ee[St],ft=St+1,Mn=ee[ft];if(0>l(Nn,he))ft<He&&0>l(Mn,Nn)?(ee[xe]=Mn,ee[ft]=he,xe=ft):(ee[xe]=Nn,ee[St]=he,xe=St);else if(ft<He&&0>l(Mn,he))ee[xe]=Mn,ee[ft]=he,xe=ft;else break e}}return pe}function l(ee,pe){var he=ee.sortIndex-pe.sortIndex;return he!==0?he:ee.id-pe.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;e.unstable_now=function(){return r.now()}}else{var s=Date,f=s.now();e.unstable_now=function(){return s.now()-f}}var m=[],y=[],T=1,_=null,b=3,z=!1,R=!1,q=!1,X=!1,w=typeof setTimeout=="function"?setTimeout:null,E=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;function M(ee){for(var pe=t(y);pe!==null;){if(pe.callback===null)a(y);else if(pe.startTime<=ee)a(y),pe.sortIndex=pe.expirationTime,n(m,pe);else break;pe=t(y)}}function Z(ee){if(q=!1,M(ee),!R)if(t(m)!==null)R=!0,re||(re=!0,Ln());else{var pe=t(y);pe!==null&&Dn(Z,pe.startTime-ee)}}var re=!1,W=-1,te=5,we=-1;function ne(){return X?!0:!(e.unstable_now()-we<te)}function bn(){if(X=!1,re){var ee=e.unstable_now();we=ee;var pe=!0;try{e:{R=!1,q&&(q=!1,E(W),W=-1),z=!0;var he=b;try{n:{for(M(ee),_=t(m);_!==null&&!(_.expirationTime>ee&&ne());){var xe=_.callback;if(typeof xe=="function"){_.callback=null,b=_.priorityLevel;var He=xe(_.expirationTime<=ee);if(ee=e.unstable_now(),typeof He=="function"){_.callback=He,M(ee),pe=!0;break n}_===t(m)&&a(m),M(ee)}else a(m);_=t(m)}if(_!==null)pe=!0;else{var Yt=t(y);Yt!==null&&Dn(Z,Yt.startTime-ee),pe=!1}}break e}finally{_=null,b=he,z=!1}pe=void 0}}finally{pe?Ln():re=!1}}}var Ln;if(typeof x=="function")Ln=function(){x(bn)};else if(typeof MessageChannel<"u"){var Xa=new MessageChannel,$a=Xa.port2;Xa.port1.onmessage=bn,Ln=function(){$a.postMessage(null)}}else Ln=function(){w(bn,0)};function Dn(ee,pe){W=w(function(){ee(e.unstable_now())},pe)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ee){ee.callback=null},e.unstable_forceFrameRate=function(ee){0>ee||125<ee?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):te=0<ee?Math.floor(1e3/ee):5},e.unstable_getCurrentPriorityLevel=function(){return b},e.unstable_next=function(ee){switch(b){case 1:case 2:case 3:var pe=3;break;default:pe=b}var he=b;b=pe;try{return ee()}finally{b=he}},e.unstable_requestPaint=function(){X=!0},e.unstable_runWithPriority=function(ee,pe){switch(ee){case 1:case 2:case 3:case 4:case 5:break;default:ee=3}var he=b;b=ee;try{return pe()}finally{b=he}},e.unstable_scheduleCallback=function(ee,pe,he){var xe=e.unstable_now();switch(typeof he=="object"&&he!==null?(he=he.delay,he=typeof he=="number"&&0<he?xe+he:xe):he=xe,ee){case 1:var He=-1;break;case 2:He=250;break;case 5:He=1073741823;break;case 4:He=1e4;break;default:He=5e3}return He=he+He,ee={id:T++,callback:pe,priorityLevel:ee,startTime:he,expirationTime:He,sortIndex:-1},he>xe?(ee.sortIndex=he,n(y,ee),t(m)===null&&ee===t(y)&&(q?(E(W),W=-1):q=!0,Dn(Z,he-xe))):(ee.sortIndex=He,n(m,ee),R||z||(R=!0,re||(re=!0,Ln()))),ee},e.unstable_shouldYield=ne,e.unstable_wrapCallback=function(ee){var pe=b;return function(){var he=b;b=pe;try{return ee.apply(this,arguments)}finally{b=he}}}})(Sv);Ev.exports=Sv;var G2=Ev.exports,wv={exports:{}},Tn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q2=ve;function Tv(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ma(){}var On={d:{f:ma,r:function(){throw Error(Tv(522))},D:ma,C:ma,L:ma,m:ma,X:ma,S:ma,M:ma},p:0,findDOMNode:null},V2=Symbol.for("react.portal"),Z2=Symbol.for("react.recoverable"),hd=Symbol.for("react.optimistic_key");function k2(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:V2,key:a==null?null:a===hd?hd:""+a,children:e,containerInfo:n,implementation:t}}var ci=Q2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function $s(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Tn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=On;Tn.browser=function(e){return{$$typeof:Z2,_reason:e}};Tn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Tv(299));return k2(e,n,null,t)};Tn.flushSync=function(e){var n=ci.T,t=On.p;try{if(ci.T=null,On.p=2,e)return e()}finally{ci.T=n,On.p=t,On.d.f()}};Tn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,On.d.C(e,n))};Tn.prefetchDNS=function(e){typeof e=="string"&&On.d.D(e)};Tn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=$s(t,n.crossOrigin),l=typeof n.integrity=="string"?n.integrity:void 0,r=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?On.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:l,fetchPriority:r}):t==="script"&&On.d.X(e,{crossOrigin:a,integrity:l,fetchPriority:r,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Tn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=$s(n.as,n.crossOrigin);On.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&On.d.M(e)};Tn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=$s(t,n.crossOrigin);On.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Tn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=$s(n.as,n.crossOrigin);On.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else On.d.m(e)};Tn.requestFormReset=function(e){On.d.r(e)};Tn.unstable_batchedUpdates=function(e,n){return e(n)};Tn.useFormState=function(e,n,t){return ci.H.useFormState(e,n,t)};Tn.useFormStatus=function(){return ci.H.useHostTransitionStatus()};Tn.version="19.3.1";function _v(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_v)}catch(e){console.error(e)}}_v(),wv.exports=Tn;var X2=wv.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ln=G2,zv=ve,$2=X2;function Y(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Cv(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Gi(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function xv(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Ov(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function dd(e){if(Gi(e)!==e)throw Error(Y(188))}function I2(e){var n=e.alternate;if(!n){if(n=Gi(e),n===null)throw Error(Y(188));return n!==e?null:e}for(var t=e,a=n;;){var l=t.return;if(l===null)break;var r=l.alternate;if(r===null){if(a=l.return,a!==null){t=a;continue}break}if(l.child===r.child){for(r=l.child;r;){if(r===t)return dd(l),e;if(r===a)return dd(l),n;r=r.sibling}throw Error(Y(188))}if(t.return!==a.return)t=l,a=r;else{for(var s=!1,f=l.child;f;){if(f===t){s=!0,t=l,a=r;break}if(f===a){s=!0,a=l,t=r;break}f=f.sibling}if(!s){for(f=r.child;f;){if(f===t){s=!0,t=r,a=l;break}if(f===a){s=!0,a=r,t=l;break}f=f.sibling}if(!s)throw Error(Y(189))}}if(t.alternate!==a)throw Error(Y(190))}if(t.tag!==3)throw Error(Y(188));return t.stateNode.current===t?e:n}function Av(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Av(e),n!==null)return n;e=e.sibling}return null}function qn(e,n,t,a,l,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,l,r)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&qn(e.child,n,t,a,l,r))return!0;e=e.sibling}return!1}function Ol(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function md(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Dv(e){var n=[null,null],t=Ol(e);return t===null||Nv(n,e,t.child,{foundSelf:!1}),n}function Nv(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&Nv(e,n,t.child,a))return!0;t=t.sibling}return!1}function an(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(Y(559))}}var $l=null,Kc=null;function P2(e,n,t){return e===t?!0:e===n?($l=e,!0):!1}function J2(e,n,t){return e===t?(Kc=e,!1):e===n?(Kc!==null&&($l=e),!0):!1}function vd(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Gc(e,n,t){for(var a=0,l=e;l;l=t(l))a++;l=0;for(var r=n;r;r=t(r))l++;for(;0<a-l;)e=t(e),a--;for(;0<l-a;)n=t(n),l--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var Ye=Object.assign,F2=Symbol.for("react.element"),Du=Symbol.for("react.transitional.element"),ri=Symbol.for("react.portal"),Il=Symbol.for("react.fragment"),Mv=Symbol.for("react.strict_mode"),Qc=Symbol.for("react.profiler"),Rv=Symbol.for("react.consumer"),Dt=Symbol.for("react.context"),f0=Symbol.for("react.forward_ref"),Vc=Symbol.for("react.suspense"),Zc=Symbol.for("react.suspense_list"),h0=Symbol.for("react.memo"),ba=Symbol.for("react.lazy"),kc=Symbol.for("react.activity"),W2=Symbol.for("react.legacy_hidden"),eb=Symbol.for("react.memo_cache_sentinel"),Xc=Symbol.for("react.view_transition"),nb=Symbol.for("react.recoverable"),yd=Symbol.iterator;function Fr(e){return e===null||typeof e!="object"?null:(e=yd&&e[yd]||e["@@iterator"],typeof e=="function"?e:null)}var tb=Symbol.for("react.client.reference");function $c(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===tb?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Il:return"Fragment";case Qc:return"Profiler";case Mv:return"StrictMode";case Vc:return"Suspense";case Zc:return"SuspenseList";case kc:return"Activity";case Xc:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case ri:return"Portal";case Dt:return e.displayName||"Context";case Rv:return(e._context.displayName||"Context")+".Consumer";case f0:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case h0:return n=e.displayName||null,n!==null?n:$c(e.type)||"Memo";case ba:n=e._payload,e=e._init;try{return $c(e(n))}catch{}}return null}var ii=Array.isArray,fe=zv.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,De=$2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,dl={pending:!1,data:null,method:null,action:null},Ic=[],Pl=-1;function Ht(e){return{current:e}}function vn(e){0>Pl||(e.current=Ic[Pl],Ic[Pl]=null,Pl--)}function Ve(e,n){Pl++,Ic[Pl]=e.current,e.current=n}var Bt=Ht(null),zi=Ht(null),Oa=Ht(null),ys=Ht(null);function ps(e,n){switch(Ve(Oa,n),Ve(zi,e),Ve(Bt,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Am(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Am(n),e=np(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}vn(Bt),Ve(Bt,e)}function yr(){vn(Bt),vn(zi),vn(Oa)}function Pc(e){var n=e.memoizedState;n!==null&&(Cr._currentValue=n.memoizedState,Ve(ys,e)),n=Bt.current;var t=np(n,e.type);n!==t&&(Ve(zi,e),Ve(Bt,t))}function gs(e){zi.current===e&&(vn(Bt),vn(zi)),ys.current===e&&(vn(ys),Cr._currentValue=dl)}var ac,pd;function ya(e){if(ac===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);ac=n&&n[1]||"",pd=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ac+e+pd}var lc=!1;function rc(e,n){if(!e||lc)return"";lc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(R){var b=R}Reflect.construct(e,[],_)}else{try{_.call()}catch(R){b=R}_=!1;try{var z=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_=!0,new e}finally{_&&(z!==void 0?Object.defineProperty(e.prototype,"props",z):delete e.prototype.props)}}}else{try{throw Error()}catch(R){b=R}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(R){if(R&&b&&typeof R.stack=="string")return[R.stack,b.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),s=r[0],f=r[1];if(s&&f){var m=s.split(`
`),y=f.split(`
`);for(l=a=0;a<m.length&&!m[a].includes("DetermineComponentFrameRoot");)a++;for(;l<y.length&&!y[l].includes("DetermineComponentFrameRoot");)l++;if(a===m.length||l===y.length)for(a=m.length-1,l=y.length-1;1<=a&&0<=l&&m[a]!==y[l];)l--;for(;1<=a&&0<=l;a--,l--)if(m[a]!==y[l]){if(a!==1||l!==1)do if(a--,l--,0>l||m[a]!==y[l]){var T=`
`+m[a].replace(" at new "," at ");return e.displayName&&T.includes("<anonymous>")&&(T=T.replace("<anonymous>",e.displayName)),T}while(1<=a&&0<=l);break}}}finally{lc=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?ya(t):""}function ab(e,n){switch(e.tag){case 26:case 27:case 5:return ya(e.type);case 16:return ya("Lazy");case 13:return e.child!==n&&n!==null?ya("Suspense Fallback"):ya("Suspense");case 19:return ya("SuspenseList");case 0:case 15:return rc(e.type,!1);case 11:return rc(e.type.render,!1);case 1:return rc(e.type,!0);case 31:return ya("Activity");case 30:return ya("ViewTransition");default:return""}}function gd(e){try{var n="",t=null;do n+=ab(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Jc=Object.prototype.hasOwnProperty,d0=ln.unstable_scheduleCallback,ic=ln.unstable_cancelCallback,lb=ln.unstable_shouldYield,rb=ln.unstable_requestPaint,$n=ln.unstable_now,ib=ln.unstable_getCurrentPriorityLevel,Bv=ln.unstable_ImmediatePriority,jv=ln.unstable_UserBlockingPriority,bs=ln.unstable_NormalPriority,ub=ln.unstable_LowPriority,Uv=ln.unstable_IdlePriority,sb=ln.log,ob=ln.unstable_setDisableYieldValue,Qi=null,In=null;function wa(e){if(typeof sb=="function"&&ob(e),In&&typeof In.setStrictMode=="function")try{In.setStrictMode(Qi,e)}catch{}}var Pn=Math.clz32?Math.clz32:hb,cb=Math.log,fb=Math.LN2;function hb(e){return e>>>=0,e===0?32:31-(cb(e)/fb|0)|0}var Nu=256,Mu=262144,Ru=4194304;function sl(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Is(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var l=0,r=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var f=a&134217727;return f!==0?(a=f&~r,a!==0?l=sl(a):(s&=f,s!==0?l=sl(s):t||(t=f&~e,t!==0&&(l=sl(t))))):(f=a&~r,f!==0?l=sl(f):s!==0?l=sl(s):t||(t=a&~e,t!==0&&(l=sl(t)))),l===0?0:n!==0&&n!==l&&!(n&r)&&(r=l&-l,t=n&-n,r>=t||r===32&&(t&4194048)!==0)?n:l}function Vi(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Hv(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Pn(t),l=1<<a;n|=e[a],t&=~l}return n}function db(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qv(){var e=Ru;return Ru<<=1,!(Ru&62914560)&&(Ru=4194304),e}function uc(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Zi(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mb(e,n,t,a,l,r){var s=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var f=e.entanglements,m=e.expirationTimes,y=e.hiddenUpdates;for(t=s&~t;0<t;){var T=31-Pn(t),_=1<<T;f[T]=0,m[T]=-1;var b=y[T];if(b!==null)for(y[T]=null,T=0;T<b.length;T++){var z=b[T];z!==null&&(z.lane&=-536870913)}t&=~_}a!==0&&Yv(e,a,0),r!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=r&~(s&~n))}function Yv(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Pn(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Lv(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Pn(t),l=1<<a;l&n|e[a]&n&&(e[a]|=n),t&=~l}}function Kv(e,n){var t=n&-n;return t=t&42?1:m0(t),t&(e.suspendedLanes|n)?0:t}function m0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function v0(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Gv(){var e=De.p;return e!==0?e:(e=window.event,e===void 0?32:wp(e.type))}function bd(e,n){var t=De.p;try{return De.p=e,n()}finally{De.p=t}}var aa=Math.random().toString(36).slice(2),dn="__reactFiber$"+aa,Yn="__reactProps$"+aa,Mr="__reactContainer$"+aa,Ed="__reactEvents$"+aa,vb="__reactListeners$"+aa,yb="__reactHandles$"+aa,Sd="__reactResources$"+aa,ki="__reactMarker$"+aa,Es="__reactLoad$"+aa;function Ps(e){delete e[dn],delete e[Yn],delete e[vb],delete e[yb]}function fl(e){var n;if(n=e[dn])return n;for(var t=e.parentNode;t;){if(n=t[Mr]||t[dn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Hm(e);e!==null;){if(t=e[dn])return t;e=Hm(e)}return n}e=t,t=e.parentNode}return null}function Rr(e){if(e=e[dn]||e[Mr]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ui(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(Y(33))}function ir(e){var n=e[Sd];return n||(n=e[Sd]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function on(e){e[ki]=!0}function Qv(e){e[Es]=void 0}var Vv=new Set,Zv={};function Al(e,n){pr(e,n),pr(e+"Capture",n)}function pr(e,n){for(Zv[e]=n,e=0;e<n.length;e++)Vv.add(n[e])}var pb=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wd={},Td={};function gb(e){return Jc.call(Td,e)?!0:Jc.call(wd,e)?!1:pb.test(e)?Td[e]=!0:(wd[e]=!0,!1)}var Oe=!1;function _d(){var e=Oe;return Oe=!1,e}function Pu(e,n,t){if(gb(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Bu(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Vt(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Vn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function kv(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function bb(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,r=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(s){t=""+s,r.call(this,s)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Fc(e){if(!e._valueTracker){var n=kv(e)?"checked":"value";e._valueTracker=bb(e,n,""+e[n])}}function Xv(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=kv(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Eb=/[\n"\\]/g;function it(e){return e.replace(Eb,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Wc(e,n,t,a,l,r,s,f){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),n!=null?s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Vn(n)):e.value!==""+Vn(n)&&(e.value=""+Vn(n)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),n!=null?s==="number"&&e.value==n?sc(e,Vn(e.value)):sc(e,Vn(n)):t!=null?sc(e,Vn(t)):a!=null&&e.removeAttribute("value"),l==null&&r!=null&&(e.defaultChecked=!!r),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?e.name=""+Vn(f):e.removeAttribute("name")}function $v(e,n,t,a,l,r,s,f){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),n!=null||t!=null){if(!(r!=="submit"&&r!=="reset"||n!=null)){Fc(e);return}t=t!=null?""+Vn(t):"",n=n!=null?""+Vn(n):t,f||n===e.value||(e.value=n),e.defaultValue=n}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=f?e.checked:!!a,e.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),Fc(e)}function sc(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function ur(e,n,t,a){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Vn(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,a&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function Iv(e,n,t){if(n!=null&&(n=""+Vn(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Vn(t):""}function Pv(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(Y(92));if(ii(a)){if(1<a.length)throw Error(Y(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Vn(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),Fc(e)}function gr(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var Sb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function zd(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||Sb.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Jv(e,n,t){if(n!=null&&typeof n!="object")throw Error(Y(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Oe=!0);for(var l in n)a=n[l],n.hasOwnProperty(l)&&t[l]!==a&&(zd(e,l,a),Oe=!0)}else for(var r in n)n.hasOwnProperty(r)&&zd(e,r,n[r])}function y0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ju(e){return Tb.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Nt(){}var ef=null;function p0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Jl=null,sr=null;function Cd(e){var n=Rr(e);if(n&&(e=n.stateNode)){var t=e[Yn]||null;e:switch(e=n.stateNode,n.type){case"input":if(Wc(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+it(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var l=a[Yn]||null;if(!l)throw Error(Y(90));Wc(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&Xv(a)}break e;case"textarea":Iv(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&ur(e,!!t.multiple,n,!1)}}}var oc=!1;function Fv(e,n,t){if(oc)return e(n,t);oc=!0;try{var a=e(n);return a}finally{if(oc=!1,(Jl!==null||sr!==null)&&(co(),Jl&&(n=Jl,e=sr,sr=Jl=null,Cd(n),e)))for(n=0;n<e.length;n++)Cd(e[n])}}function Ci(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Yn]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(Y(231,n,typeof t));return t}var Jt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nf=!1;if(Jt)try{var Wr={};Object.defineProperty(Wr,"passive",{get:function(){nf=!0}}),window.addEventListener("test",Wr,Wr),window.removeEventListener("test",Wr,Wr)}catch{nf=!1}var Ta=null,g0=null,Fu=null;function Wv(){if(Fu)return Fu;var e,n=g0,t=n.length,a,l="value"in Ta?Ta.value:Ta.textContent,r=l.length;for(e=0;e<t&&n[e]===l[e];e++);var s=t-e;for(a=1;a<=s&&n[t-a]===l[r-a];a++);return Fu=l.slice(e,1<a?1-a:void 0)}function Wu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function ju(){return!0}function xd(){return!1}function An(e){function n(t,a,l,r,s){this._reactName=t,this._targetInst=l,this.type=a,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var f in e)e.hasOwnProperty(f)&&(t=e[f],this[f]=t?t(r):r[f]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?ju:xd,this.isPropagationStopped=xd,this}return Ye(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ju)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ju)},persist:function(){},isPersistent:ju}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Js=An(Za),Xi=Ye({},Za,{view:0,detail:0}),_b=An(Xi),cc,fc,ei,Fs=Ye({},Xi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:b0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ei&&(ei&&e.type==="mousemove"?(cc=e.screenX-ei.screenX,fc=e.screenY-ei.screenY):fc=cc=0,ei=e),cc)},movementY:function(e){return"movementY"in e?e.movementY:fc}}),Od=An(Fs),zb=Ye({},Fs,{dataTransfer:0}),Cb=An(zb),xb=Ye({},Xi,{relatedTarget:0}),hc=An(xb),Ob=Ye({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),Ab=An(Ob),Db=Ye({},Za,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Nb=An(Db),Mb=Ye({},Za,{data:0}),Ad=An(Mb),Rb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ub(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=jb[e])?!!n[e]:!1}function b0(){return Ub}var Hb=Ye({},Xi,{key:function(e){if(e.key){var n=Rb[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Wu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Bb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:b0,charCode:function(e){return e.type==="keypress"?Wu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),qb=An(Hb),Yb=Ye({},Fs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dd=An(Yb),Lb=Ye({},Za,{submitter:0}),Kb=An(Lb),Gb=Ye({},Xi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:b0}),Qb=An(Gb),Vb=Ye({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zb=An(Vb),kb=Ye({},Fs,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xb=An(kb),$b=Ye({},Za,{newState:0,oldState:0,source:0}),Ib=An($b),Pb=[9,13,27,32],E0=Jt&&"CompositionEvent"in window,fi=null;Jt&&"documentMode"in document&&(fi=document.documentMode);var Jb=Jt&&"TextEvent"in window&&!fi,ey=Jt&&(!E0||fi&&8<fi&&11>=fi),Nd=" ",Md=!1;function ny(e,n){switch(e){case"keyup":return Pb.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ty(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Fl=!1;function Fb(e,n){switch(e){case"compositionend":return ty(n);case"keypress":return n.which!==32?null:(Md=!0,Nd);case"textInput":return e=n.data,e===Nd&&Md?null:e;default:return null}}function Wb(e,n){if(Fl)return e==="compositionend"||!E0&&ny(e,n)?(e=Wv(),Fu=g0=Ta=null,Fl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ey&&n.locale!=="ko"?null:n.data;default:return null}}var e3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!e3[e.type]:n==="textarea"}function ay(e,n,t,a){Jl?sr?sr.push(a):sr=[a]:Jl=a,n=Gs(n,"onChange"),0<n.length&&(t=new Js("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var hi=null,xi=null;function n3(e){F1(e,0)}function Ws(e){var n=ui(e);if(Xv(n))return e}function Bd(e,n){if(e==="change")return n}var ly=!1;if(Jt){var dc;if(Jt){var mc="oninput"in document;if(!mc){var jd=document.createElement("div");jd.setAttribute("oninput","return;"),mc=typeof jd.oninput=="function"}dc=mc}else dc=!1;ly=dc&&(!document.documentMode||9<document.documentMode)}function Ud(){hi&&(hi.detachEvent("onpropertychange",ry),xi=hi=null)}function ry(e){if(e.propertyName==="value"&&Ws(xi)){var n=[];ay(n,xi,e,p0(e)),Fv(n3,n)}}function t3(e,n,t){e==="focusin"?(Ud(),hi=n,xi=t,hi.attachEvent("onpropertychange",ry)):e==="focusout"&&Ud()}function a3(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ws(xi)}function l3(e,n){if(e==="click")return Ws(n)}function r3(e,n){if(e==="input"||e==="change")return Ws(n)}function i3(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Fn=typeof Object.is=="function"?Object.is:i3;function Oi(e,n){if(Fn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var l=t[a];if(!Jc.call(n,l)||!Fn(e[l],n[l]))return!1}return!0}function tf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Hd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qd(e,n){var t=Hd(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Hd(t)}}function iy(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?iy(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function uy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=tf(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=tf(e.document)}return n}function S0(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var u3=Jt&&"documentMode"in document&&11>=document.documentMode,Wl=null,af=null,di=null,lf=!1;function Yd(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;lf||Wl==null||Wl!==tf(a)||(a=Wl,"selectionStart"in a&&S0(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),di&&Oi(di,a)||(di=a,a=Gs(af,"onSelect"),0<a.length&&(n=new Js("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Wl)))}function il(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var er={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionrun:il("Transition","TransitionRun"),transitionstart:il("Transition","TransitionStart"),transitioncancel:il("Transition","TransitionCancel"),transitionend:il("Transition","TransitionEnd")},vc={},sy={};Jt&&(sy=document.createElement("div").style,"AnimationEvent"in window||(delete er.animationend.animation,delete er.animationiteration.animation,delete er.animationstart.animation),"TransitionEvent"in window||delete er.transitionend.transition);function Dl(e){if(vc[e])return vc[e];if(!er[e])return e;var n=er[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in sy)return vc[e]=n[t];return e}var oy=Dl("animationend"),cy=Dl("animationiteration"),fy=Dl("animationstart"),s3=Dl("transitionrun"),o3=Dl("transitionstart"),c3=Dl("transitioncancel"),hy=Dl("transitionend"),dy=new Map,rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rf.push("scrollEnd");function Et(e,n){dy.set(e,n),Al(n,[e])}var f3=0;function Ft(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=bt.identifierPrefix;var t=f3++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Ld(e){if(e==null||typeof e=="string")return e;var n=null,t=vr;if(t!==null)for(var a=0;a<t.length;a++){var l=e[t[a]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??e.default}function la(e,n){return e=Ld(e),n=Ld(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Ss=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},at=[],nr=0,w0=0;function eo(){for(var e=nr,n=w0=nr=0;n<e;){var t=at[n];at[n++]=null;var a=at[n];at[n++]=null;var l=at[n];at[n++]=null;var r=at[n];if(at[n++]=null,a!==null&&l!==null){var s=a.pending;s===null?l.next=l:(l.next=s.next,s.next=l),a.pending=l}r!==0&&my(t,l,r)}}function no(e,n,t,a){at[nr++]=e,at[nr++]=n,at[nr++]=t,at[nr++]=a,w0|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function T0(e,n,t,a){return no(e,n,t,a),ws(e)}function Nl(e,n){return no(e,null,null,n),ws(e)}function my(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var l=!1,r=e.return;r!==null;)r.childLanes|=t,a=r.alternate,a!==null&&(a.childLanes|=t),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(l=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,l&&n!==null&&(l=31-Pn(t),e=r.hiddenUpdates,a=e[l],a===null?e[l]=[n]:a.push(n),n.lane=t|536870912),r):null}function ws(e){if(50<Ti)throw Ti=0,os=null,Error(Y(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var tr={};function h3(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Un(e,n,t,a){return new h3(e,n,t,a)}function _0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function $t(e,n){var t=e.alternate;return t===null?(t=Un(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function vy(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function es(e,n,t,a,l,r){var s=0;if(a=e,typeof a=="function")_0(a)&&(s=1);else if(typeof a=="string")s=LE(e,t,Bt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case kc:return e=Un(31,t,n,l),e.elementType=kc,e.lanes=r,e;case Il:return ml(t.children,l,r,n);case Mv:s=8,l|=24;break;case Qc:return e=Un(12,t,n,l|2),e.elementType=Qc,e.lanes=r,e;case Vc:return e=Un(13,t,n,l),e.elementType=Vc,e.lanes=r,e;case Zc:return e=Un(19,t,n,l),e.elementType=Zc,e.lanes=r,e;case W2:case Xc:return e=l|32,e=Un(30,t,n,e),e.elementType=Xc,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Dt:s=10;break e;case Rv:s=9;break e;case f0:s=11;break e;case h0:s=14;break e;case ba:s=16,a=null;break e}s=29,t=Error(Y(130,e===null?"null":typeof e,"")),a=null}return n=Un(s,t,n,l),n.elementType=e,n.type=a,n.lanes=r,n}function ml(e,n,t,a){return e=Un(7,e,a,n),e.lanes=t,e}function yc(e,n,t){return e=Un(6,e,null,n),e.lanes=t,e}function yy(e){var n=Un(18,null,null,0);return n.stateNode=e,n}function pc(e,n,t){return n=Un(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Kd=new WeakMap;function ut(e,n){if(typeof e=="object"&&e!==null){var t=Kd.get(e);return t!==void 0?t:(n={value:e,source:n,stack:gd(n)},Kd.set(e,n),n)}return{value:e,source:n,stack:gd(n)}}var ar=[],lr=0,Ts=null,Ai=0,lt=[],rt=0,Ya=null,Mt=1,Rt="";function kt(e,n){ar[lr++]=Ai,ar[lr++]=Ts,Ts=e,Ai=n}function py(e,n,t){lt[rt++]=Mt,lt[rt++]=Rt,lt[rt++]=Ya,Ya=e;var a=Mt;e=Rt;var l=32-Pn(a)-1;a&=~(1<<l),t+=1;var r=32-Pn(n)+l;if(30<r){var s=l-l%5;r=(a&(1<<s)-1).toString(32),a>>=s,l-=s,Mt=1<<32-Pn(n)+l|t<<l|a,Rt=r+e}else Mt=1<<r|t<<l|a,Rt=e}function to(e){e.return!==null&&(kt(e,1),py(e,1,0))}function z0(e){for(;e===Ts;)Ts=ar[--lr],ar[lr]=null,Ai=ar[--lr],ar[lr]=null;for(;e===Ya;)Ya=lt[--rt],lt[rt]=null,Rt=lt[--rt],lt[rt]=null,Mt=lt[--rt],lt[rt]=null}function gy(e,n){lt[rt++]=Mt,lt[rt++]=Rt,lt[rt++]=Ya,Mt=n.id,Rt=n.overflow,Ya=e}var cn=null,Ge=null,be=!1,Aa=null,st=!1,uf=Error(Y(519));function La(e){var n=Error(Y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Di(ut(n,e)),uf}function Gd(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[dn]=e,n[Yn]=a,t){case"dialog":Ee("cancel",n),Ee("close",n);break;case"iframe":case"object":case"embed":Ee("load",n);break;case"video":case"audio":for(t=0;t<Bi.length;t++)Ee(Bi[t],n);break;case"source":Ee("error",n);break;case"img":case"image":case"link":Ee("error",n),Ee("load",n);break;case"details":Ee("toggle",n);break;case"input":Ee("invalid",n),$v(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ee("invalid",n);break;case"textarea":Ee("invalid",n),Pv(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||ep(n.textContent,t)?(a.popover!=null&&(Ee("beforetoggle",n),Ee("toggle",n)),a.onScroll!=null&&Ee("scroll",n),a.onScrollEnd!=null&&Ee("scrollend",n),a.onClick!=null&&(n.onclick=Nt),n=!0):n=!1,n||La(e,!0)}function _s(e){for(cn=e.return;cn;)switch(cn.tag){case 5:case 31:case 13:st=!1;return;case 27:case 3:st=!0;return;default:cn=cn.return}}function Gl(e){if(e!==cn)return!1;if(!be)return _s(e),be=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Zf(e.type,e.memoizedProps)),t=!t),t&&Ge&&La(e),_s(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(317));Ge=Um(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(317));Ge=Um(e)}else n===27?(n=Ge,ka(e.type)?(e=If,If=null,Ge=e):Ge=n):Ge=cn?ot(e.stateNode.nextSibling):null;return!0}function bl(){Ge=cn=null,be=!1}function gc(){var e=Aa;return e!==null&&(Bn===null?Bn=e:Bn.push.apply(Bn,e),Aa=null),e}function Di(e){Aa===null?Aa=[e]:Aa.push(e)}var sf=Ht(null),Ml=null,Xt=null;function _a(e,n,t){Ve(sf,n._currentValue),n._currentValue=t}function It(e){e._currentValue=sf.current,vn(sf)}function ns(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function of(e,n,t,a){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var r=l.dependencies;if(r!==null){var s=l.child;r=r.firstContext;e:for(;r!==null;){var f=r;r=l;for(var m=0;m<n.length;m++)if(f.context===n[m]){r.lanes|=t,f=r.alternate,f!==null&&(f.lanes|=t),ns(r.return,t,e),a||(s=null);break e}r=f.next}}else if(l.tag===18){if(s=l.return,s===null)throw Error(Y(341));s.lanes|=t,r=s.alternate,r!==null&&(r.lanes|=t),ns(s,t,e),s=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=t,s=l.alternate,s!==null&&(s.lanes|=t),ns(l.return,t,e),s=l.child,s=s!==null?s.sibling:null):s=l.child;if(s!==null)s.return=l;else for(s=l;s!==null;){if(s===e){s=null;break}if(l=s.sibling,l!==null){l.return=s.return,s=l;break}s=s.return}l=s}}function El(e,n,t,a){e=null;for(var l=n,r=!1;l!==null;){if(!r){if(l.flags&524288)r=!0;else if(l.flags&262144)break}if(l.tag===10){var s=l.alternate;if(s===null)throw Error(Y(387));if(s=s.memoizedProps,s!==null){var f=l.type;Fn(l.pendingProps.value,s.value)||(e!==null?e.push(f):e=[f])}}else if(l===ys.current){if(s=l.alternate,s===null)throw Error(Y(387));s.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Cr):e=[Cr])}l=l.return}return e!==null&&of(n,e,t,a),n.flags|=262144,e!==null}function zs(e){for(e=e.firstContext;e!==null;){if(!Fn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Sl(e){Ml=e,Xt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function mn(e){return by(Ml,e)}function Uu(e,n){return Ml===null&&Sl(e),by(e,n)}function by(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Xt===null){if(e===null)throw Error(Y(308));Xt=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Xt=Xt.next=n;return t}var d3=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},m3=ln.unstable_scheduleCallback,v3=ln.unstable_NormalPriority,We={$$typeof:Dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function C0(){return{controller:new d3,data:new Map,refCount:0}}function $i(e){e.refCount--,e.refCount===0&&m3(v3,function(){e.controller.abort()})}function Qd(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var si=null;function y3(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var mi=null,cf=0,wl=0,or=null;function p3(e,n){if(mi===null){var t=mi=[];cf=0,wl=eh(),or={status:"pending",value:void 0,then:function(a){t.push(a)}}}return cf++,n.then(Vd,Vd),n}function Vd(){if(--cf===0&&(si=null,mi!==null)){or!==null&&(or.status="fulfilled");var e=mi;mi=null,wl=0,or=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function g3(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(l){t.push(l)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var l=0;l<t.length;l++)(0,t[l])(n)},function(l){for(a.status="rejected",a.reason=l,l=0;l<t.length;l++)(0,t[l])(void 0)}),a}var Zd=fe.S;fe.S=function(e,n){if(H1=$n(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&p3(e,n),si!==null)for(var t=Tr;t!==null;)Qd(t,si),t=t.next;if(t=e.types,t!==null){for(var a=Tr;a!==null;)Qd(a,t),a=a.next;if(wl!==0){a=si,a===null&&(a=si=[]);for(var l=0;l<t.length;l++){var r=t[l];a.indexOf(r)===-1&&a.push(r)}}}Zd!==null&&Zd(e,n)};var vl=Ht(null);function x0(){var e=vl.current;return e!==null?e:qe.pooledCache}function ts(e,n){n===null?Ve(vl,vl.current):Ve(vl,n.pool)}function Ey(){var e=x0();return e===null?null:{parent:We._currentValue,pool:e}}var Br=Error(Y(460)),O0=Error(Y(474)),ao=Error(Y(542)),Cs={then:function(){}};function kd(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Sy(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(Nt,Nt),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$d(e),e===void 0&&!("reason"in n)?Error(Y(600)):e;default:if(typeof n.status=="string")n.then(Nt,Nt);else{if(e=qe,e!==null&&100<e.shellSuspendCounter)throw Error(Y(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=a}},function(a){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$d(e),e}throw yl=n,Br}}function ol(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(yl=t,Br):t}}var yl=null;function Xd(){if(yl===null)throw Error(Y(459));var e=yl;return yl=null,e}function $d(e){if(e===Br||e===ao)throw Error(Y(483))}var cr=null,Ni=0;function Hu(e){var n=Ni;return Ni+=1,cr===null&&(cr=[]),Sy(cr,e,n)}function va(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function qu(e,n){throw n.$$typeof===F2?Error(Y(525)):(e=Object.prototype.toString.call(n),Error(Y(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function wy(e){function n(w,E){if(e){var x=w.deletions;x===null?(w.deletions=[E],w.flags|=16):x.push(E)}}function t(w,E){if(!e)return null;for(;E!==null;)n(w,E),E=E.sibling;return null}function a(w){for(var E=new Map;w!==null;)w.key===null?E.set(w.index,w):E.set(w.key,w),w=w.sibling;return E}function l(w,E){return w=$t(w,E),w.index=0,w.sibling=null,w}function r(w,E,x){return w.index=x,e?(x=w.alternate,x!==null?(x=x.index,x<E?(w.flags|=2,E):x):(w.flags|=134217730,E)):(w.flags|=1048576,E)}function s(w){return e&&w.alternate===null&&(w.flags|=134217730),w}function f(w,E,x,M){return E===null||E.tag!==6?(E=yc(x,w.mode,M),E.return=w,E):(E=l(E,x),E.return=w,E)}function m(w,E,x,M){var Z=x.type;return Z===Il?(w=T(w,E,x.props.children,M,x.key),va(w,x),w):E!==null&&(E.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ba&&ol(Z)===E.type)?(E=l(E,x.props),va(E,x),E.return=w,E):(E=es(x.type,x.key,x.props,null,w.mode,M),va(E,x),E.return=w,E)}function y(w,E,x,M){return E===null||E.tag!==4||E.stateNode.containerInfo!==x.containerInfo||E.stateNode.implementation!==x.implementation?(E=pc(x,w.mode,M),E.return=w,E):(E=l(E,x.children||[]),E.return=w,E)}function T(w,E,x,M,Z){return E===null||E.tag!==7?(E=ml(x,w.mode,M,Z),E.return=w,E):(E=l(E,x),E.return=w,E)}function _(w,E,x){if(typeof E=="string"&&E!==""||typeof E=="number"||typeof E=="bigint")return E=yc(""+E,w.mode,x),E.return=w,E;if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Du:return x=es(E.type,E.key,E.props,null,w.mode,x),va(x,E),x.return=w,x;case ri:return E=pc(E,w.mode,x),E.return=w,E;case ba:return E=ol(E),_(w,E,x)}if(ii(E)||Fr(E))return E=ml(E,w.mode,x,null),E.return=w,E;if(typeof E.then=="function")return _(w,Hu(E),x);if(E.$$typeof===Dt)return _(w,Uu(w,E),x);qu(w,E)}return null}function b(w,E,x,M){var Z=E!==null?E.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return Z!==null?null:f(w,E,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Du:return x.key===Z?m(w,E,x,M):null;case ri:return x.key===Z?y(w,E,x,M):null;case ba:return x=ol(x),b(w,E,x,M)}if(ii(x)||Fr(x))return Z!==null?null:T(w,E,x,M,null);if(typeof x.then=="function")return b(w,E,Hu(x),M);if(x.$$typeof===Dt)return b(w,E,Uu(w,x),M);qu(w,x)}return null}function z(w,E,x,M,Z){if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return w=w.get(x)||null,f(E,w,""+M,Z);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Du:return w=w.get(M.key===null?x:M.key)||null,m(E,w,M,Z);case ri:return w=w.get(M.key===null?x:M.key)||null,y(E,w,M,Z);case ba:return M=ol(M),z(w,E,x,M,Z)}if(ii(M)||Fr(M))return w=w.get(x)||null,T(E,w,M,Z,null);if(typeof M.then=="function")return z(w,E,x,Hu(M),Z);if(M.$$typeof===Dt)return z(w,E,x,Uu(E,M),Z);qu(E,M)}return null}function R(w,E,x,M){for(var Z=null,re=null,W=E,te=E=0,we=null;W!==null&&te<x.length;te++){W.index>te?(we=W,W=null):we=W.sibling;var ne=b(w,W,x[te],M);if(ne===null){W===null&&(W=we);break}e&&W&&ne.alternate===null&&n(w,W),E=r(ne,E,te),re===null?Z=ne:re.sibling=ne,re=ne,W=we}if(te===x.length)return t(w,W),be&&kt(w,te),Z;if(W===null){for(;te<x.length;te++)W=_(w,x[te],M),W!==null&&(E=r(W,E,te),re===null?Z=W:re.sibling=W,re=W);return be&&kt(w,te),Z}for(W=a(W);te<x.length;te++)we=z(W,w,te,x[te],M),we!==null&&(e&&(ne=we.alternate,ne!==null&&W.delete(ne.key===null?te:ne.key)),E=r(we,E,te),re===null?Z=we:re.sibling=we,re=we);return e&&W.forEach(function(bn){return n(w,bn)}),be&&kt(w,te),Z}function q(w,E,x,M){if(x==null)throw Error(Y(151));for(var Z=null,re=null,W=E,te=E=0,we=null,ne=x.next();W!==null&&!ne.done;te++,ne=x.next()){W.index>te?(we=W,W=null):we=W.sibling;var bn=b(w,W,ne.value,M);if(bn===null){W===null&&(W=we);break}e&&W&&bn.alternate===null&&n(w,W),E=r(bn,E,te),re===null?Z=bn:re.sibling=bn,re=bn,W=we}if(ne.done)return t(w,W),be&&kt(w,te),Z;if(W===null){for(;!ne.done;te++,ne=x.next())ne=_(w,ne.value,M),ne!==null&&(E=r(ne,E,te),re===null?Z=ne:re.sibling=ne,re=ne);return be&&kt(w,te),Z}for(W=a(W);!ne.done;te++,ne=x.next())ne=z(W,w,te,ne.value,M),ne!==null&&(e&&(we=ne.alternate,we!==null&&W.delete(we.key===null?te:we.key)),E=r(ne,E,te),re===null?Z=ne:re.sibling=ne,re=ne);return e&&W.forEach(function(Ln){return n(w,Ln)}),be&&kt(w,te),Z}function X(w,E,x,M){if(typeof x=="object"&&x!==null&&x.type===Il&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Du:e:{for(var Z=x.key;E!==null;){if(E.key===Z){if(Z=x.type,Z===Il){if(E.tag===7){t(w,E.sibling),M=l(E,x.props.children),va(M,x),M.return=w,w=M;break e}}else if(E.elementType===Z||typeof Z=="object"&&Z!==null&&Z.$$typeof===ba&&ol(Z)===E.type){t(w,E.sibling),M=l(E,x.props),va(M,x),M.return=w,w=M;break e}t(w,E);break}else n(w,E);E=E.sibling}x.type===Il?(M=ml(x.props.children,w.mode,M,x.key),va(M,x),M.return=w,w=M):(M=es(x.type,x.key,x.props,null,w.mode,M),va(M,x),M.return=w,w=M)}return s(w);case ri:e:{for(Z=x.key;E!==null;){if(E.key===Z)if(E.tag===4&&E.stateNode.containerInfo===x.containerInfo&&E.stateNode.implementation===x.implementation){t(w,E.sibling),M=l(E,x.children||[]),M.return=w,w=M;break e}else{t(w,E);break}else n(w,E);E=E.sibling}M=pc(x,w.mode,M),M.return=w,w=M}return s(w);case ba:return x=ol(x),X(w,E,x,M)}if(ii(x))return R(w,E,x,M);if(Fr(x)){if(Z=Fr(x),typeof Z!="function")throw Error(Y(150));return x=Z.call(x),q(w,E,x,M)}if(typeof x.then=="function")return X(w,E,Hu(x),M);if(x.$$typeof===Dt)return X(w,E,Uu(w,x),M);qu(w,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,E!==null&&E.tag===6?(t(w,E.sibling),M=l(E,x),M.return=w,w=M):(t(w,E),M=yc(x,w.mode,M),M.return=w,w=M),s(w)):t(w,E)}return function(w,E,x,M){try{Ni=0;var Z=X(w,E,x,M);return cr=null,Z}catch(W){if(W===Br||W===ao)throw W;var re=Un(29,W,null,w.mode);return re.lanes=M,re.return=w,re}finally{}}}var Tl=wy(!0),Ty=wy(!1),Ea=!1;function A0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ff(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Da(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Na(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ae&2){var l=a.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),a.pending=n,n=ws(e),my(e,null,t),n}return no(e,a,n,t),ws(e)}function vi(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Lv(e,t)}}function bc(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var l=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};r===null?l=r=s:r=r.next=s,t=t.next}while(t!==null);r===null?l=r=n:r=r.next=n}else l=r=n;t={baseState:a.baseState,firstBaseUpdate:l,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var hf=!1;function yi(){if(hf){var e=or;if(e!==null)throw e}}function pi(e,n,t,a){hf=!1;var l=e.updateQueue;Ea=!1;var r=l.firstBaseUpdate,s=l.lastBaseUpdate,f=l.shared.pending;if(f!==null){l.shared.pending=null;var m=f,y=m.next;m.next=null,s===null?r=y:s.next=y,s=m;var T=e.alternate;T!==null&&(T=T.updateQueue,f=T.lastBaseUpdate,f!==s&&(f===null?T.firstBaseUpdate=y:f.next=y,T.lastBaseUpdate=m))}if(r!==null){var _=l.baseState;s=0,T=y=m=null,f=r;do{var b=f.lane&-536870913,z=b!==f.lane;if(z?(_e&b)===b:(a&b)===b){b!==0&&b===wl&&(hf=!0),T!==null&&(T=T.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});e:{var R=e,q=f;b=n;var X=t;switch(q.tag){case 1:if(R=q.payload,typeof R=="function"){_=R.call(X,_,b);break e}_=R;break e;case 3:R.flags=R.flags&-65537|128;case 0:if(R=q.payload,b=typeof R=="function"?R.call(X,_,b):R,b==null)break e;_=Ye({},_,b);break e;case 2:Ea=!0}}b=f.callback,b!==null&&(e.flags|=64,z&&(e.flags|=8192),z=l.callbacks,z===null?l.callbacks=[b]:z.push(b))}else z={lane:b,tag:f.tag,payload:f.payload,callback:f.callback,next:null},T===null?(y=T=z,m=_):T=T.next=z,s|=b;if(f=f.next,f===null){if(f=l.shared.pending,f===null)break;z=f,f=z.next,z.next=null,l.lastBaseUpdate=z,l.shared.pending=null}}while(!0);T===null&&(m=_),l.baseState=m,l.firstBaseUpdate=y,l.lastBaseUpdate=T,r===null&&(l.shared.lanes=0),Qa|=s,e.lanes=s,e.memoizedState=_}}function _y(e,n){if(typeof e!="function")throw Error(Y(191,e));e.call(n)}function zy(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)_y(t[e],n)}var Ka=Ht(null),xs=Ht(0);function Id(e,n){e=ta,Ve(xs,e),Ve(Ka,n),ta=e|n.baseLanes}function df(){Ve(xs,ta),Ve(Ka,Ka.current)}function D0(){ta=xs.current,vn(Ka),vn(xs)}var gn=Ht(null),wn=null;function Ma(e){var n=e.alternate;Ve(yn,yn.current&1),Ve(gn,e),wn===null&&(n===null||Ka.current!==null||n.memoizedState!==null)&&(wn=e)}function mf(e){Ve(yn,yn.current),Ve(gn,e),wn===null&&(wn=e)}function Cy(e){e.tag===22?(Ve(yn,yn.current),Ve(gn,e),wn===null&&(wn=e)):Ra()}function Ra(){Ve(yn,yn.current),Ve(gn,gn.current)}function Zn(e){vn(gn),wn===e&&(wn=null),vn(yn)}var yn=Ht(0);function Mi(e,n){Ve(gn,gn.current),Ve(yn,n)}function N0(e){vn(yn),vn(gn),wn===e&&(wn=null)}function Os(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||$f(t)||lh(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Wt=0,ge=null,Ue=null,Fe=null,As=!1,fr=!1,_l=!1,Ds=0,Ri=0,hr=null,b3=0;function $e(){throw Error(Y(321))}function M0(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Fn(e[t],n[t]))return!1;return!0}function R0(e,n,t,a,l,r){return Wt=r,ge=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,fe.H=e===null||e.memoizedState===null?a1:l1,_l=!1,r=t(a,l),_l=!1,fr&&(r=Oy(n,t,a,l)),xy(e),r}function xy(e){fe.H=Ns;var n=Ue!==null&&Ue.next!==null;if(Wt=0,Fe=Ue=ge=null,As=!1,Ri=0,hr=null,n)throw Error(Y(300));e===null||en||(e=e.dependencies,e!==null&&zs(e)&&(en=!0))}function Oy(e,n,t,a){ge=e;var l=0;do{if(fr&&(hr=null),Ri=0,fr=!1,25<=l)throw Error(Y(301));if(l+=1,Fe=Ue=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}fe.H=x3,r=n(t,a)}while(fr);return r}function E3(){var e=fe.H,n=e.useState()[0];return n=typeof n.then=="function"?Ii(n):n,e=e.useState()[0],(Ue!==null?Ue.memoizedState:null)!==e&&(ge.flags|=1024),n}function B0(){var e=Ds!==0;return Ds=0,e}function j0(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function U0(e){if(As){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}As=!1}Wt=0,Fe=Ue=ge=null,fr=!1,Ri=Ds=0,hr=null}function xn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fe===null?ge.memoizedState=Fe=e:Fe=Fe.next=e,Fe}function Je(){if(Ue===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Ue.next;var n=Fe===null?ge.memoizedState:Fe.next;if(n!==null)Fe=n,Ue=e;else{if(e===null)throw ge.alternate===null?Error(Y(467)):Error(Y(310));Ue=e,e={memoizedState:Ue.memoizedState,baseState:Ue.baseState,baseQueue:Ue.baseQueue,queue:Ue.queue,next:null},Fe===null?ge.memoizedState=Fe=e:Fe=Fe.next=e}return Fe}function lo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ii(e){var n=Ri;return Ri+=1,hr===null&&(hr=[]),e=Sy(hr,e,n),n=ge,(Fe===null?n.memoizedState:Fe.next)===null&&(n=n.alternate,fe.H=n===null||n.memoizedState===null?a1:l1),e}function ro(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ii(e);if(e.$$typeof===nb)return;if(e.$$typeof===Dt)return mn(e)}throw Error(Y(438,String(e)))}function H0(e){var n=null,t=ge.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=ge.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=lo(),ge.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=eb;return n.index++,t}function ea(e,n){return typeof n=="function"?n(e):n}function as(e){var n=Je();return q0(n,Ue,e)}function q0(e,n,t){var a=e.queue;if(a===null)throw Error(Y(311));a.lastRenderedReducer=t;var l=e.baseQueue,r=a.pending;if(r!==null){if(l!==null){var s=l.next;l.next=r.next,r.next=s}n.baseQueue=l=r,a.pending=null}if(r=e.baseState,l===null)e.memoizedState=r;else{n=l.next;var f=s=null,m=null,y=n,T=!1;do{var _=y.lane&-536870913;if(_!==y.lane?(_e&_)===_:(Wt&_)===_){var b=y.revertLane;if(b===0)m!==null&&(m=m.next={lane:0,revertLane:0,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null}),_===wl&&(T=!0);else if((Wt&b)===b){y=y.next,b===wl&&(T=!0);continue}else _={lane:0,revertLane:y.revertLane,gesture:null,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=_,s=r):m=m.next=_,ge.lanes|=b,Qa|=b;_=y.action,_l&&t(r,_),r=y.hasEagerState?y.eagerState:t(r,_)}else b={lane:_,revertLane:y.revertLane,gesture:y.gesture,action:y.action,hasEagerState:y.hasEagerState,eagerState:y.eagerState,next:null},m===null?(f=m=b,s=r):m=m.next=b,ge.lanes|=_,Qa|=_;y=y.next}while(y!==null&&y!==n);if(m===null?s=r:m.next=f,!Fn(r,e.memoizedState)&&(en=!0,T&&(t=or,t!==null)))throw t;e.memoizedState=r,e.baseState=s,e.baseQueue=m,a.lastRenderedState=r}return l===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Ec(e){var n=Je(),t=n.queue;if(t===null)throw Error(Y(311));t.lastRenderedReducer=e;var a=t.dispatch,l=t.pending,r=n.memoizedState;if(l!==null){t.pending=null;var s=l=l.next;do r=e(r,s.action),s=s.next;while(s!==l);Fn(r,n.memoizedState)||(en=!0),n.memoizedState=r,n.baseQueue===null&&(n.baseState=r),t.lastRenderedState=r}return[r,a]}function Ay(e,n,t){var a=ge,l=Je(),r=be;if(r){if(t===void 0)throw Error(Y(407));t=t()}else t=n();var s=!Fn((Ue||l).memoizedState,t);if(s&&(l.memoizedState=t,en=!0),l=l.queue,Y0(My.bind(null,a,l,e),[e]),e=l.getSnapshot!==n||s||Fe!==null&&(Fe.memoizedState.tag&1)!==0,br(e?9:8,{destroy:void 0},Ny.bind(null,a,l,t,n),null),e){if(a.flags|=2048,qe===null)throw Error(Y(349));r||Wt&127||Dy(a,n,t)}return t}function Dy(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=ge.updateQueue,n===null?(n=lo(),ge.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function Ny(e,n,t,a){n.value=t,n.getSnapshot=a,Ry(n)&&By(e)}function My(e,n,t){return t(function(){Ry(n)&&By(e)})}function Ry(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Fn(e,t)}catch{return!0}}function By(e){var n=Nl(e,2);n!==null&&Hn(n,e,2)}function vf(e){var n=xn();if(typeof e=="function"){var t=e;if(e=t(),_l){wa(!0);try{t()}finally{wa(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:e},n}function jy(e,n,t,a){return e.baseState=t,q0(e,Ue,typeof a=="function"?a:ea)}function S3(e,n,t,a,l){if(uo(e))throw Error(Y(485));if(e=n.action,e!==null){var r={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};fe.T!==null?t(!0):r.isTransition=!1,a(r),t=n.pending,t===null?(r.next=n.pending=r,Uy(n,r)):(r.next=t.next,n.pending=t.next=r)}}function Uy(e,n){var t=n.action,a=n.payload,l=e.state;if(n.isTransition){var r=fe.T,s={};s.types=r!==null?r.types:null,fe.T=s;try{var f=t(l,a),m=fe.S;m!==null&&m(s,f),Pd(e,n,f)}catch(y){yf(e,n,y)}finally{r!==null&&s.types!==null&&(r.types=s.types),fe.T=r}}else try{r=t(l,a),Pd(e,n,r)}catch(y){yf(e,n,y)}}function Pd(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Jd(e,n,a)},function(a){return yf(e,n,a)}):Jd(e,n,t)}function Jd(e,n,t){n.status="fulfilled",n.value=t,Hy(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,Uy(e,t)))}function yf(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,Hy(n),n=n.next;while(n!==a)}e.action=null}function Hy(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function qy(e,n){return n}function Fd(e,n){if(be){var t=qe.formState;if(t!==null){e:{var a=ge;if(be){if(Ge){n:{for(var l=Ge,r=st;l.nodeType!==8;){if(!r){l=null;break n}if(l=ot(l.nextSibling),l===null){l=null;break n}}r=l.data,l=r==="F!"||r==="F"?l:null}if(l){Ge=ot(l.nextSibling),a=l.data==="F!";break e}}La(a)}a=!1}a&&(n=t[0])}}return t=xn(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qy,lastRenderedState:n},t.queue=a,t=e1.bind(null,ge,a),a.dispatch=t,a=vf(!1),r=Q0.bind(null,ge,!1,a.queue),a=xn(),l={state:n,dispatch:null,action:e,pending:null},a.queue=l,t=S3.bind(null,ge,l,r,t),l.dispatch=t,a.memoizedState=e,[n,t,!1]}function Wd(e){var n=Je();return Yy(n,Ue,e)}function Yy(e,n,t){if(n=q0(e,n,qy)[0],e=as(ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=Ii(n)}catch(s){throw s===Br?ao:s}else a=n;n=Je();var l=n.queue,r=l.dispatch;return t!==n.memoizedState&&(ge.flags|=2048,br(9,{destroy:void 0},w3.bind(null,l,t),null)),[a,r,e]}function w3(e,n){e.action=n}function em(e){var n=Je(),t=Ue;if(t!==null)return Yy(n,t,e);Je(),n=n.memoizedState,t=Je();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function br(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=ge.updateQueue,n===null&&(n=lo(),ge.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function Ly(){return Je().memoizedState}function ls(e,n,t,a){var l=xn();ge.flags|=e,l.memoizedState=br(1|n,{destroy:void 0},t,a===void 0?null:a)}function io(e,n,t,a){var l=Je();a=a===void 0?null:a;var r=l.memoizedState.inst;Ue!==null&&a!==null&&M0(a,Ue.memoizedState.deps)?l.memoizedState=br(n,r,t,a):(ge.flags|=e,l.memoizedState=br(1|n,r,t,a))}function nm(e,n){ls(8390656,8,e,n)}function Y0(e,n){io(2048,8,e,n)}function T3(e){ge.flags|=4;var n=ge.updateQueue;if(n===null)n=lo(),ge.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function Ky(e){var n=Je().memoizedState;return T3({ref:n,nextImpl:e}),function(){if(Ae&2)throw Error(Y(440));return n.impl.apply(void 0,arguments)}}function Gy(e,n){return io(4,2,e,n)}function Qy(e,n){return io(4,4,e,n)}function Vy(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function Zy(e,n,t){t=t!=null?t.concat([e]):null,io(4,4,Vy.bind(null,n,e),t)}function L0(){}function ky(e,n){var t=Je();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&M0(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function Xy(e,n){var t=Je();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&M0(n,a[1]))return a[0];if(a=e(),_l){wa(!0);try{e()}finally{wa(!1)}}return t.memoizedState=[a,n],a}function K0(e,n,t){return t===void 0||Wt&1073741824&&!(_e&261930)?e.memoizedState=n:(e.memoizedState=t,e=Y1(),ge.lanes|=e,Qa|=e,t)}function $y(e,n,t,a){return Fn(t,n)?t:Ka.current!==null?(e=K0(e,t,a),Fn(e,n)||(en=!0),e):!(Wt&106)||Wt&1073741824&&!(_e&261930)?(en=!0,e.memoizedState=t):(e=Y1(),ge.lanes|=e,Qa|=e,n)}function Iy(e,n,t,a,l){var r=De.p;De.p=r!==0&&8>r?r:8;var s=fe.T,f={};f.types=s!==null?s.types:null,fe.T=f,Q0(e,!1,n,t);try{var m=l(),y=fe.S;if(y!==null&&y(f,m),m!==null&&typeof m=="object"&&typeof m.then=="function"){var T=g3(m,a);gi(e,n,T,Jn(e))}else gi(e,n,a,Jn(e))}catch(_){gi(e,n,{then:function(){},status:"rejected",reason:_},Jn())}finally{De.p=r,s!==null&&f.types!==null&&(s.types=f.types),fe.T=s}}function _3(){}function pf(e,n,t,a){if(e.tag!==5)throw Error(Y(476));var l=Py(e).queue;Iy(e,l,n,dl,t===null?_3:function(){return Jy(e),t(a)})}function Py(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:dl,baseState:dl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:dl},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ea,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function Jy(e){var n=Py(e);n.next===null&&(n=e.alternate.memoizedState),gi(e,n.next.queue,{},Jn())}function G0(){return mn(Cr)}function Fy(){return Je().memoizedState}function Wy(){return Je().memoizedState}function z3(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Jn();e=Da(t);var a=Na(n,e,t);a!==null&&(Hn(a,n,t),vi(a,n,t)),n={cache:C0()},e.payload=n;return}n=n.return}}function C3(e,n,t){var a=Jn();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},uo(e)?n1(n,t):(t=T0(e,n,t,a),t!==null&&(Hn(t,e,a),t1(t,n,a)))}function e1(e,n,t){var a=Jn();gi(e,n,t,a)}function gi(e,n,t,a){var l={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(uo(e))n1(n,l);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=n.lastRenderedReducer,r!==null))try{var s=n.lastRenderedState,f=r(s,t);if(l.hasEagerState=!0,l.eagerState=f,Fn(f,s))return no(e,n,l,0),qe===null&&eo(),!1}catch{}finally{}if(t=T0(e,n,l,a),t!==null)return Hn(t,e,a),t1(t,n,a),!0}return!1}function Q0(e,n,t,a){if(a={lane:2,revertLane:eh(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uo(e)){if(n)throw Error(Y(479))}else n=T0(e,t,a,2),n!==null&&Hn(n,e,2)}function uo(e){var n=e.alternate;return e===ge||n!==null&&n===ge}function n1(e,n){fr=As=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function t1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Lv(e,t)}}var Ns={readContext:mn,use:ro,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},a1={readContext:mn,use:ro,useCallback:function(e,n){return xn().memoizedState=[e,n===void 0?null:n],e},useContext:mn,useEffect:nm,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,ls(4194308,4,Vy.bind(null,n,e),t)},useLayoutEffect:function(e,n){return ls(4194308,4,e,n)},useInsertionEffect:function(e,n){ls(4,2,e,n)},useMemo:function(e,n){var t=xn();n=n===void 0?null:n;var a=e();if(_l){wa(!0);try{e()}finally{wa(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=xn();if(t!==void 0){var l=t(n);if(_l){wa(!0);try{t(n)}finally{wa(!1)}}}else l=n;return a.memoizedState=a.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},a.queue=e,e=e.dispatch=C3.bind(null,ge,e),[a.memoizedState,e]},useRef:function(e){var n=xn();return e={current:e},n.memoizedState=e},useState:function(e){e=vf(e);var n=e.queue,t=e1.bind(null,ge,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:L0,useDeferredValue:function(e,n){var t=xn();return K0(t,e,n)},useTransition:function(){var e=vf(!1);return e=Iy.bind(null,ge,e.queue,!0,!1),xn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=ge,l=xn();if(be){if(t===void 0)throw Error(Y(407));t=t()}else{if(t=n(),qe===null)throw Error(Y(349));_e&127||Dy(a,n,t)}l.memoizedState=t;var r={value:t,getSnapshot:n};return l.queue=r,nm(My.bind(null,a,r,e),[e]),a.flags|=2048,br(9,{destroy:void 0},Ny.bind(null,a,r,t,n),null),t},useId:function(){var e=xn(),n=qe.identifierPrefix;if(be){var t=Rt,a=Mt;t=(a&~(1<<32-Pn(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Ds++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=b3++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:G0,useFormState:Fd,useActionState:Fd,useOptimistic:function(e){var n=xn();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Q0.bind(null,ge,!0,t),t.dispatch=n,[e,n]},useMemoCache:H0,useCacheRefresh:function(){return xn().memoizedState=z3.bind(null,ge)},useEffectEvent:function(e){var n=xn(),t={impl:e};return n.memoizedState=t,function(){if(Ae&2)throw Error(Y(440));return t.impl.apply(void 0,arguments)}}},l1={readContext:mn,use:ro,useCallback:ky,useContext:mn,useEffect:Y0,useImperativeHandle:Zy,useInsertionEffect:Gy,useLayoutEffect:Qy,useMemo:Xy,useReducer:as,useRef:Ly,useState:function(){return as(ea)},useDebugValue:L0,useDeferredValue:function(e,n){var t=Je();return $y(t,Ue.memoizedState,e,n)},useTransition:function(){var e=as(ea)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:Ii(e),n]},useSyncExternalStore:Ay,useId:Fy,useHostTransitionStatus:G0,useFormState:Wd,useActionState:Wd,useOptimistic:function(e,n){var t=Je();return jy(t,Ue,e,n)},useMemoCache:H0,useCacheRefresh:Wy,useEffectEvent:Ky},x3={readContext:mn,use:ro,useCallback:ky,useContext:mn,useEffect:Y0,useImperativeHandle:Zy,useInsertionEffect:Gy,useLayoutEffect:Qy,useMemo:Xy,useReducer:Ec,useRef:Ly,useState:function(){return Ec(ea)},useDebugValue:L0,useDeferredValue:function(e,n){var t=Je();return Ue===null?K0(t,e,n):$y(t,Ue.memoizedState,e,n)},useTransition:function(){var e=Ec(ea)[0],n=Je().memoizedState;return[typeof e=="boolean"?e:Ii(e),n]},useSyncExternalStore:Ay,useId:Fy,useHostTransitionStatus:G0,useFormState:em,useActionState:em,useOptimistic:function(e,n){var t=Je();return Ue!==null?jy(t,Ue,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:H0,useCacheRefresh:Wy,useEffectEvent:Ky};function Sc(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:Ye({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var gf={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Jn(),l=Da(a);l.payload=n,t!=null&&(l.callback=t),n=Na(e,l,a),n!==null&&(Hn(n,e,a),vi(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Jn(),l=Da(a);l.tag=1,l.payload=n,t!=null&&(l.callback=t),n=Na(e,l,a),n!==null&&(Hn(n,e,a),vi(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Jn(),a=Da(t);a.tag=2,n!=null&&(a.callback=n),n=Na(e,a,t),n!==null&&(Hn(n,e,t),vi(n,e,t))}};function tm(e,n,t,a,l,r,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,s):n.prototype&&n.prototype.isPureReactComponent?!Oi(t,a)||!Oi(l,r):!0}function am(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&gf.enqueueReplaceState(n,n.state,null)}function zl(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=Ye({},t));for(var l in e)t[l]===void 0&&(t[l]=e[l])}return t}function r1(e){Ss(e)}function i1(e){console.error(e)}function u1(e){Ss(e)}function Ms(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function lm(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function bf(e,n,t){return t=Da(t),t.tag=3,t.payload={element:null},t.callback=function(){Ms(e,n)},t}function s1(e){return e=Da(e),e.tag=3,e}function o1(e,n,t,a){var l=t.type.getDerivedStateFromError;if(typeof l=="function"){var r=a.value;e.payload=function(){return l(r)},e.callback=function(){lm(n,t,a)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){lm(n,t,a),typeof l!="function"&&(Ba===null?Ba=new Set([this]):Ba.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function O3(e,n,t,a,l){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&El(n,t,l,!0),t=gn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return wn===null?Ls():t.alternate===null&&Ie===0&&(Ie=3),t.flags&=-257,t.flags|=65536,t.lanes=l,a===Cs?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Oc(e,a,l)),!1;case 22:return t.flags|=65536,a===Cs?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Oc(e,a,l)),!1}throw Error(Y(435,t.tag))}return Oc(e,a,l),Ls(),!1}if(be)return n=gn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=l,a!==uf&&(e=Error(Y(422),{cause:a}),Di(ut(e,t)))):(a!==uf&&(n=Error(Y(423),{cause:a}),Di(ut(n,t))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,a=ut(a,t),l=bf(e.stateNode,a,l),bc(e,l),Ie!==4&&(Ie=2)),!1;var r=Error(Y(520),{cause:a});if(r=ut(r,t),wi===null?wi=[r]:wi.push(r),Ie!==4&&(Ie=2),n===null)return!0;a=ut(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=l&-l,t.lanes|=e,e=bf(t.stateNode,a,e),bc(t,e),!1;case 1:if(n=t.type,r=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Ba===null||!Ba.has(r))))return t.flags|=65536,l&=-l,t.lanes|=l,l=s1(l),o1(l,e,t,a),bc(t,l),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var V0=Error(Y(461)),en=!1;function tn(e,n,t,a){n.child=e===null?Ty(n,null,t,a):Tl(n,e.child,t,a)}function rm(e,n,t,a,l){t=t.render;var r=n.ref;if("ref"in a){var s={};for(var f in a)f!=="ref"&&(s[f]=a[f])}else s=a;return Sl(n),a=R0(e,n,t,s,r,l),f=B0(),e!==null&&!en?(j0(e,n,l),na(e,n,l)):(be&&f&&to(n),n.flags|=1,tn(e,n,a,l),n.child)}function im(e,n,t,a,l){if(e===null){var r=t.type;return typeof r=="function"&&!_0(r)&&r.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=r,c1(e,n,r,a,l)):(e=es(t.type,null,a,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(r=e.child,!k0(e,l)){var s=r.memoizedProps;if(t=t.compare,t=t!==null?t:Oi,t(s,a)&&e.ref===n.ref)return na(e,n,l)}return n.flags|=1,e=$t(r,a),e.ref=n.ref,e.return=n,n.child=e}function c1(e,n,t,a,l){if(e!==null){var r=e.memoizedProps;if(Oi(r,a)&&e.ref===n.ref)if(en=!1,n.pendingProps=a=r,k0(e,l))e.flags&131072&&(en=!0);else return n.lanes=e.lanes,na(e,n,l)}return Ef(e,n,t,a,l)}function f1(e,n,t,a){var l=a.children,r=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(r=r!==null?r.baseLanes|t:t,e!==null){for(a=n.child=e.child,l=0;a!==null;)l=l|a.lanes|a.childLanes,a=a.sibling;a=l&~r}else a=0,n.child=null;return um(e,n,r,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ts(n,r!==null?r.cachePool:null),r!==null?Id(n,r):df(),Cy(n);else return a=n.lanes=536870912,um(e,n,r!==null?r.baseLanes|t:t,t,a)}else r!==null?(ts(n,r.cachePool),Id(n,r),Ra(),n.memoizedState=null):(e!==null&&ts(n,null),df(),Ra());return tn(e,n,l,t),n.child}function bi(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function um(e,n,t,a,l){var r=x0();return r=r===null?null:{parent:We._currentValue,pool:r},n.memoizedState={baseLanes:t,cachePool:r},e!==null&&ts(n,null),df(),Cy(n),e!==null&&El(e,n,a,!0),n.childLanes=l,null}function rs(e,n){return n=so({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function sm(e,n,t){return Tl(n,e.child,null,t),e=rs(n,n.pendingProps),e.flags|=2,Zn(n),n.memoizedState=null,e}function A3(e,n,t){var a=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(be){if(a.mode==="hidden")return e=rs(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},bi(null,e);if(mf(n),(e=Ge)?(e=cp(e,st),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:Mt,overflow:Rt}:null,retryLane:536870912,hydrationErrors:null},t=yy(e),t.return=n,n.child=t,cn=n,Ge=null)):e=null,e===null)throw La(n);return n.lanes=536870912,null}return rs(n,a)}var r=e.memoizedState;if(r!==null){var s=r.dehydrated;if(mf(n),l)if(n.flags&256)n.flags&=-257,n=sm(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(Y(558));else if(en||El(e,n,t,!1),l=(t&e.childLanes)!==0,en||l){if(Ka.current===null){if(a=qe,a!==null&&(s=Kv(a,t),s!==0&&s!==r.retryLane))throw r.retryLane=s,Nl(e,s),Hn(a,e,s),V0;Ls()}n=sm(e,n,t)}else e=r.treeContext,Ge=ot(s.nextSibling),cn=n,be=!0,Aa=null,st=!1,e!==null&&gy(n,e),n=rs(n,a),n.flags|=134221824;return n}return e=$t(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Zl(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(Y(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Ef(e,n,t,a,l){return Sl(n),t=R0(e,n,t,a,void 0,l),a=B0(),e!==null&&!en?(j0(e,n,l),na(e,n,l)):(be&&a&&to(n),n.flags|=1,tn(e,n,t,l),n.child)}function om(e,n,t,a,l,r){return Sl(n),n.updateQueue=null,t=Oy(n,a,t,l),xy(e),a=B0(),e!==null&&!en?(j0(e,n,r),na(e,n,r)):(be&&a&&to(n),n.flags|=1,tn(e,n,t,r),n.child)}function cm(e,n,t,a,l){if(Sl(n),n.stateNode===null){var r=tr,s=t.contextType;typeof s=="object"&&s!==null&&(r=mn(s)),r=new t(a,r),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=gf,n.stateNode=r,r._reactInternals=n,r=n.stateNode,r.props=a,r.state=n.memoizedState,r.refs={},A0(n),s=t.contextType,r.context=typeof s=="object"&&s!==null?mn(s):tr,r.state=n.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Sc(n,t,s,a),r.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&gf.enqueueReplaceState(r,r.state,null),pi(n,a,r,l),yi(),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){r=n.stateNode;var f=n.memoizedProps,m=zl(t,f);r.props=m;var y=r.context,T=t.contextType;s=tr,typeof T=="object"&&T!==null&&(s=mn(T));var _=t.getDerivedStateFromProps;T=typeof _=="function"||typeof r.getSnapshotBeforeUpdate=="function",f=n.pendingProps!==f,T||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(f||y!==s)&&am(n,r,a,s),Ea=!1;var b=n.memoizedState;r.state=b,pi(n,a,r,l),yi(),y=n.memoizedState,f||b!==y||Ea?(typeof _=="function"&&(Sc(n,t,_,a),y=n.memoizedState),(m=Ea||tm(n,t,m,a,b,y,s))?(T||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(n.flags|=4194308)):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=y),r.props=a,r.state=y,r.context=s,a=m):(typeof r.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{r=n.stateNode,ff(e,n),s=n.memoizedProps,T=zl(t,s),r.props=T,_=n.pendingProps,b=r.context,y=t.contextType,m=tr,typeof y=="object"&&y!==null&&(m=mn(y)),f=t.getDerivedStateFromProps,(y=typeof f=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==_||b!==m)&&am(n,r,a,m),Ea=!1,b=n.memoizedState,r.state=b,pi(n,a,r,l),yi();var z=n.memoizedState;s!==_||b!==z||Ea||e!==null&&e.dependencies!==null&&zs(e.dependencies)?(typeof f=="function"&&(Sc(n,t,f,a),z=n.memoizedState),(T=Ea||tm(n,t,T,a,b,z,m)||e!==null&&e.dependencies!==null&&zs(e.dependencies))?(y||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,z,m),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,z,m)),typeof r.componentDidUpdate=="function"&&(n.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=z),r.props=a,r.state=z,r.context=m,a=T):(typeof r.componentDidUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&b===e.memoizedState||(n.flags|=1024),a=!1)}return r=a,Zl(e,n),a=(n.flags&128)!==0,r||a?(r=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:r.render(),n.flags|=1,e!==null&&a?(n.child=Tl(n,e.child,null,l),n.child=Tl(n,null,t,l)):tn(e,n,t,l),n.memoizedState=r.state,e=n.child):e=na(e,n,l),e}function fm(e,n,t,a){return bl(),n.flags|=256,tn(e,n,t,a),n.child}var Sf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wf(e){return{baseLanes:e,cachePool:Ey()}}function Tf(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Xn),e}function h1(e,n,t){var a=n.pendingProps,l=!1,r=(n.flags&128)!==0,s;if((s=r)||(s=e!==null&&e.memoizedState===null?!1:(yn.current&2)!==0),s&&(l=!0,n.flags&=-129),s=(n.flags&32)!==0,n.flags&=-33,e===null){if(be){if(l?Ma(n):Ra(),(e=Ge)?(e=cp(e,st),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Ya!==null?{id:Mt,overflow:Rt}:null,retryLane:536870912,hydrationErrors:null},t=yy(e),t.return=n,n.child=t,cn=n,Ge=null)):e=null,e===null)throw La(n);return lh(e)?n.lanes=32:n.lanes=536870912,null}return r=a.children,a=a.fallback,l?(Ra(),l=n.mode,r=so({mode:"hidden",children:r},l),a=ml(a,l,t,null),r.return=n,a.return=n,r.sibling=a,n.child=r,a=n.child,a.memoizedState=wf(t),a.childLanes=Tf(e,s,t),n.memoizedState=Sf,bi(null,a)):(Ma(n),Z0(n,r))}var f=e.memoizedState;if(f!==null){var m=f.dehydrated;if(m!==null)return D3(e,n,r,s,a,m,f,t)}return l?(Ra(),l=a.fallback,r=n.mode,f=e.child,m=f.sibling,a=$t(f,{mode:"hidden",children:a.children}),a.subtreeFlags=f.subtreeFlags&1206910976,m!==null?l=$t(m,l):(l=ml(l,r,t,null),l.flags|=2),l.return=n,a.return=n,a.sibling=l,n.child=a,bi(null,a),a=n.child,l=e.child.memoizedState,l===null?l=wf(t):(r=l.cachePool,r!==null?(f=We._currentValue,r=r.parent!==f?{parent:f,pool:f}:r):r=Ey(),l={baseLanes:l.baseLanes|t,cachePool:r}),a.memoizedState=l,a.childLanes=Tf(e,s,t),n.memoizedState=Sf,bi(e.child,a)):(Ma(n),t=e.child,e=t.sibling,t=$t(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(s=n.deletions,s===null?(n.deletions=[e],n.flags|=16):s.push(e)),n.child=t,n.memoizedState=null,t)}function Z0(e,n){return n=so({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function so(e,n){return e=Un(22,e,null,n),e.lanes=0,e}function Yu(e,n,t){return Tl(n,e.child,null,t),e=Z0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function D3(e,n,t,a,l,r,s,f){if(t)return n.flags&256?(Ma(n),n.flags&=-257,Yu(e,n,f)):n.memoizedState!==null?(Ra(),n.child=e.child,n.flags|=128,null):(Ra(),r=l.fallback,s=n.mode,l=so({mode:"visible",children:l.children},s),r=ml(r,s,f,null),r.flags|=2,l.return=n,r.return=n,l.sibling=r,n.child=l,Tl(n,e.child,null,f),l=n.child,l.memoizedState=wf(f),l.childLanes=Tf(e,a,f),n.memoizedState=Sf,bi(null,l));if(Ma(n),lh(r)){if(a=r.nextSibling&&r.nextSibling.dataset,a)var m=a.dgst;return a=m,a!==""&&(l=Error(Y(419)),l.stack="",l.digest=a,Di({value:l,source:null,stack:null})),Yu(e,n,f)}if(en||El(e,n,f,!1),a=(f&e.childLanes)!==0,en||a){if(Ka.current!==null)return Yu(e,n,f);if(a=qe,a!==null&&(l=Kv(a,f),l!==0&&l!==s.retryLane))throw s.retryLane=l,Nl(e,l),Hn(a,e,l),V0;return $f(r)||Ls(),Yu(e,n,f)}return $f(r)?(n.flags|=192,n.child=e.child,null):(e=s.treeContext,Ge=ot(r.nextSibling),cn=n,be=!0,Aa=null,st=!1,e!==null&&gy(n,e),n=Z0(n,l.children),n.flags|=134221824,n)}function hm(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),ns(e.return,n,t)}function dm(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&Os(t)===null&&(n=e),e=e.sibling}return n}function Lu(e,n,t,a,l,r){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:l,treeForkCount:r}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=t,s.tailMode=l,s.treeForkCount=r)}function wc(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function _f(e,n,t){var a=n.pendingProps,l=a.revealOrder,r=a.tail;a=a.children;var s=yn.current;if(n.flags&128)return Mi(n,s),null;var f=(s&2)!==0;if(f?(s=s&1|2,n.flags|=128):s&=1,Mi(n,s),l==="backwards"&&e!==null?(wc(e),tn(e,n,a,t),wc(e)):tn(e,n,a,t),a=be?Ai:0,!f&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&hm(e,t,n);else if(e.tag===19)hm(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(l){case"backwards":t=dm(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null,wc(n)),Lu(n,!0,l,null,r,a);break;case"unstable_legacy-backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Os(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}Lu(n,!0,t,null,r,a);break;case"together":Lu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=dm(n.child),t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),Lu(n,!1,l,t,r,a)}return n.child}function mm(e,n,t){var a=n.pendingProps;return _a(n,n.type,a.value),tn(e,n,a.children,t),n.child}function na(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Qa|=n.lanes,!(t&n.childLanes))if(e!==null){if(El(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(Y(153));if(n.child!==null){for(e=n.child,t=$t(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=$t(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function k0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&zs(e)))}function N3(e,n,t){switch(n.tag){case 3:ps(n,n.stateNode.containerInfo),_a(n,We,e.memoizedState.cache),bl();break;case 27:case 5:Pc(n);break;case 4:ps(n,n.stateNode.containerInfo);break;case 10:_a(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,mf(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Ma(n),n.flags|=128,null;a=El(e,n,t,!1);var l=n.child.childLanes;return a||t&l?h1(e,n,t):(Ma(n),e=na(e,n,t),e!==null?e.sibling:null)}Ma(n);break;case 19:if(n.flags&128)return _f(e,n,t);if(l=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(El(e,n,t,!1),a=(t&n.childLanes)!==0),l){if(a)return _f(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Mi(n,yn.current),a)break;return null;case 22:return n.lanes=0,f1(e,n,t,n.pendingProps);case 24:_a(n,We,e.memoizedState.cache)}return na(e,n,t)}function d1(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)en=!0;else{if(!k0(e,t)&&!(n.flags&128))return en=!1,N3(e,n,t);en=!!(e.flags&131072)}else en=!1,be&&n.flags&1048576&&py(n,Ai,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=ol(n.elementType),n.type=e,typeof e=="function")_0(e)?(a=zl(e,a),n.tag=1,n=cm(null,n,e,a,t)):(n.tag=0,n=Ef(null,n,e,a,t));else{if(e!=null){var l=e.$$typeof;if(l===f0){n.tag=11,n=rm(null,n,e,a,t);break e}else if(l===h0){n.tag=14,n=im(null,n,e,a,t);break e}else if(l===Dt){n.tag=10,n.type=e,n=mm(null,n,t);break e}}throw n=$c(e)||e,Error(Y(306,n,""))}}return n;case 0:return Ef(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,l=zl(a,n.pendingProps),cm(e,n,a,l,t);case 3:e:{if(ps(n,n.stateNode.containerInfo),e===null)throw Error(Y(387));a=n.pendingProps;var r=n.memoizedState;l=r.element,ff(e,n),pi(n,a,null,t);var s=n.memoizedState;if(a=s.cache,_a(n,We,a),a!==r.cache&&of(n,[We],t,!0),yi(),a=s.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:s.cache},n.updateQueue.baseState=r,n.memoizedState=r,n.flags&256){n=fm(e,n,a,t);break e}else if(a!==l){l=ut(Error(Y(424)),n),Di(l),n=fm(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ge=ot(e.firstChild),cn=n,be=!0,Aa=null,st=!0,t=Ty(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(bl(),a===l){n=na(e,n,t);break e}tn(e,n,a,t)}n=n.child}return n;case 26:return Zl(e,n),e===null?(t=Ym(n.type,null,n.pendingProps,null))?n.memoizedState=t:be||(n.stateNode=tp(n.type,n.pendingProps,Oa.current,n)):n.memoizedState=Ym(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Pc(n),e===null&&be&&(a=n.stateNode=fp(n.type,n.pendingProps,Oa.current),cn=n,st=!0,l=Ge,ka(n.type)?(If=l,Ge=ot(a.firstChild)):Ge=l),tn(e,n,n.pendingProps.children,t),Zl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&be&&((l=a=Ge)&&(a=zE(a,n.type,n.pendingProps,st),a!==null?(n.stateNode=a,cn=n,Ge=ot(a.firstChild),st=!1,l=!0):l=!1),l||La(n)),Pc(n),l=n.type,r=n.pendingProps,s=e!==null?e.memoizedProps:null,a=r.children,Zf(l,r)?a=null:s!==null&&Zf(l,s)&&(n.flags|=32),n.memoizedState!==null&&(l=R0(e,n,E3,null,null,t),Cr._currentValue=l),Zl(e,n),tn(e,n,a,t),n.child;case 6:return e===null&&be&&((e=t=Ge)&&(t=CE(t,n.pendingProps,st),t!==null?(n.stateNode=t,cn=n,Ge=null,e=!0):e=!1),e||La(n)),null;case 13:return h1(e,n,t);case 4:return ps(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Tl(n,null,a,t):tn(e,n,a,t),n.child;case 11:return rm(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Zl(e,n),tn(e,n,a,t),n.child;case 8:return tn(e,n,n.pendingProps.children,t),n.child;case 12:return tn(e,n,n.pendingProps.children,t),n.child;case 10:return mm(e,n,t);case 9:return l=n.type._context,a=n.pendingProps.children,Sl(n),l=mn(l),a=a(l),n.flags|=1,tn(e,n,a,t),n.child;case 14:return im(e,n,n.type,n.pendingProps,t);case 15:return c1(e,n,n.type,n.pendingProps,t);case 19:return _f(e,n,t);case 31:return A3(e,n,t);case 22:return f1(e,n,t,n.pendingProps);case 24:return Sl(n),a=mn(We),e===null?(l=x0(),l===null&&(l=qe,r=C0(),l.pooledCache=r,r.refCount++,r!==null&&(l.pooledCacheLanes|=t),l=r),n.memoizedState={parent:a,cache:l},A0(n),_a(n,We,l)):(e.lanes&t&&(ff(e,n),pi(n,null,null,t),yi()),l=e.memoizedState,r=n.memoizedState,l.parent!==a?(l={parent:a,cache:a},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),_a(n,We,a)):(a=r.cache,_a(n,We,a),a!==l.cache&&of(n,[We],t,!0))),tn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:be&&to(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Zl(e,n),tn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(Y(156,n.tag))}function Zt(e){e.flags|=4}function Tc(e,n,t,a,l){var r;if((r=(e.mode&32)!==0)&&(r=t===null?Gm(n,a):Gm(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),r){if(e.flags|=16777216,(l&335544128)===l)if(e.stateNode.complete)e.flags|=8192;else if(G1())e.flags|=8192;else throw yl=Cs,O0}else e.flags&=-16777217}function vm(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!vp(n))if(G1())e.flags|=8192;else throw yl=Cs,O0}function Ku(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?qv():536870912,e.lanes|=n,Er|=n)}function ni(e,n){if(!be)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function Ke(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags&1206910976,a|=l.flags&1206910976,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,a|=l.subtreeFlags,a|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function M3(e,n,t){var a=n.pendingProps;switch(z0(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),It(We),yr(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Gl(n)?Zt(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,gc())),Ke(n),null;case 26:var l=n.type,r=n.memoizedState;return e===null?(Zt(n),r!==null?(Ke(n),vm(n,r)):(Ke(n),Tc(n,l,null,a,t))):r?r!==e.memoizedState?(Zt(n),Ke(n),vm(n,r)):(Ke(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Zt(n),Ke(n),Tc(n,l,e,a,t)),null;case 27:if(gs(n),t=Oa.current,l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Zt(n);else{if(!a){if(n.stateNode===null)throw Error(Y(166));return Ke(n),n.subtreeFlags&=-33554433,null}e=Bt.current,Gl(n)?Gd(n):(e=fp(l,a,t),n.stateNode=e,Zt(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(gs(n),l=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Zt(n);else{if(!a){if(n.stateNode===null)throw Error(Y(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(r=Bt.current,Gl(n))Gd(n);else{var s=Ui(Oa.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?s.createElement(l,{is:a.is}):s.createElement(l)}}r[dn]=n,r[Yn]=a;e:for(s=n.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break e;for(;s.sibling===null;){if(s.return===null||s.return===n)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}n.stateNode=r;e:switch(pn(r,l,a),l){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Zt(n)}}return Ke(n),n.subtreeFlags&=-33554433,Tc(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Zt(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(Y(166));if(e=Oa.current,Gl(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,l=cn,l!==null)switch(l.tag){case 27:case 5:a=l.memoizedProps}e[dn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||ep(e.nodeValue,t)),e||La(n,!0)}else e=Ui(e).createTextNode(a),e[dn]=n,n.stateNode=e}return Ke(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Gl(n),t!==null){if(e===null){if(!a)throw Error(Y(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Y(557));e[dn]=n}else bl(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Ke(n),e=!1}else t=gc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(Zn(n),n):(Zn(n),null);if(n.flags&128)throw Error(Y(558))}return Ke(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=Gl(n),a!==null&&a.dehydrated!==null){if(e===null){if(!l)throw Error(Y(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(Y(317));l[dn]=n}else bl(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;Ke(n),l=!1}else l=gc(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(Zn(n),n):(Zn(n),null)}return Zn(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,l=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(l=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==l&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),Ku(n,n.updateQueue),Ke(n),null);case 4:return yr(),e===null&&nh(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return It(n.type),Ke(n),null;case 19:if(N0(n),a=n.memoizedState,a===null)return Ke(n),null;if(l=(n.flags&128)!==0,r=a.rendering,r===null)if(l)ni(a,!1);else{if(Ie!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(r=Os(e),r!==null){for(n.flags|=128,ni(a,!1),e=r.updateQueue,n.updateQueue=e,Ku(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)vy(t,e),t=t.sibling;return Mi(n,yn.current&1|2),be&&kt(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&$n()>qs&&(n.flags|=128,l=!0,ni(a,!1),n.lanes=4194304)}else{if(!l)if(e=Os(r),e!==null){if(n.flags|=128,l=!0,e=e.updateQueue,n.updateQueue=e,Ku(n,e),ni(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!r.alternate&&!be)return Ke(n),null}else 2*$n()-a.renderingStartTime>qs&&t!==536870912&&(n.flags|=128,l=!0,ni(a,!1),n.lanes=4194304);a.isBackwards?(r.sibling=n.child,n.child=r):(e=a.last,e!==null?e.sibling=r:n.child=r,a.last=r)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=$n(),e.sibling=null,r=yn.current,r=l?r&1|2:r&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||be?Mi(n,r):(t=r,Ve(gn,n),Ve(yn,t),wn===null&&(wn=n)),be&&kt(n,a.treeForkCount),e}return Ke(n),null;case 22:case 23:return Zn(n),D0(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),t=n.updateQueue,t!==null&&Ku(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&vn(vl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),It(We),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(Y(156,n.tag))}function R3(e,n){switch(z0(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return It(We),yr(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return gs(n),null;case 31:if(n.memoizedState!==null){if(Zn(n),n.alternate===null)throw Error(Y(340));bl()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Zn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(Y(340));bl()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return N0(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return yr(),null;case 10:return It(n.type),null;case 22:case 23:return Zn(n),D0(),e!==null&&vn(vl),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return It(We),null;case 25:return null;default:return null}}function m1(e,n){switch(z0(n),n.tag){case 3:It(We),yr();break;case 26:case 27:case 5:gs(n);break;case 4:yr();break;case 31:n.memoizedState!==null&&Zn(n);break;case 13:Zn(n);break;case 19:N0(n);break;case 10:It(n.type);break;case 22:case 23:Zn(n),D0(),e!==null&&vn(vl);break;case 24:It(We)}}function Pi(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var l=a.next;t=l;do{if((t.tag&e)===e){a=void 0;var r=t.create,s=t.inst;a=r(),s.destroy=a}t=t.next}while(t!==l)}}catch(f){Be(n,n.return,f)}}function Ga(e,n,t){try{var a=n.updateQueue,l=a!==null?a.lastEffect:null;if(l!==null){var r=l.next;a=r;do{if((a.tag&e)===e){var s=a.inst,f=s.destroy;if(f!==void 0){s.destroy=void 0,l=n;var m=t,y=f;try{y()}catch(T){Be(l,m,T)}}}a=a.next}while(a!==r)}}catch(T){Be(n,n.return,T)}}function v1(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{zy(n,t)}catch(a){Be(e,e.return,a)}}}function y1(e,n,t){t.props=zl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Be(e,n,a)}}function Ct(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var l=e.stateNode,r=Ft(e.memoizedProps,l);(l.ref===null||l.ref.name!==r)&&(l.ref=rp(r)),a=l.ref;break;case 7:if(e.stateNode===null){var s=new Wn(e);qn(e.child,!1,TE,s,void 0,void 0),e.stateNode=s}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(f){Be(e,n,f)}}function hn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(l){Be(e,n,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(l){Be(e,n,l)}else t.current=null}function Rs(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)op(e.stateNode,n[t])}function ym(e){for(var n=e.return;n!==null&&($0(n)&&op(e.stateNode,n.stateNode),!X0(n));)n=n.return}function Ei(e){for(var n=e.return;n!==null&&($0(n)&&_E(e.stateNode,n.stateNode),!X0(n));)n=n.return}function X0(e){return e.tag===5||e.tag===3||e.tag===27}function $0(e){return e&&e.tag===7&&e.stateNode!==null}function zf(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(l){Be(e,e.return,l)}}function _c(e,n,t){try{var a=e.stateNode;rE(a,e.type,t,n),a[Yn]=n}catch(l){Be(e,e.return,l)}}function p1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ka(e.type)||e.tag===4}function zc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||p1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ka(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Cf(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(l,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(l),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=Nt)),Rs(e,a),Oe=!0;else if(l!==4&&(l===27&&(Rs(e,a),a=null,ka(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Cf(e,n,t,a),e=e.sibling;e!==null;)Cf(e,n,t,a),e=e.sibling}function Bs(e,n,t,a){var l=e.tag;if(l===5||l===6)l=e.stateNode,n?t.insertBefore(l,n):t.appendChild(l),Rs(e,a),Oe=!0;else if(l!==4&&(l===27&&(Rs(e,a),a=null,ka(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Bs(e,n,t,a),e=e.sibling;e!==null;)Bs(e,n,t,a),e=e.sibling}function g1(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);pn(n,a,t),n[dn]=e,n[Yn]=t}catch(r){Be(e,e.return,r)}}var js=!1,kn=null;function pm(e){(e.tag===30||e.subtreeFlags&33554432)&&(js=!0)}var At=null;function gm(){var e=At;return At=null,e}var jn=0;function jr(e,n,t,a,l){return jn=0,b1(e.child,n,t,a,l)}function b1(e,n,t,a,l){for(var r=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(a!==null){var f=kf(s);a.push(f),f.view&&(r=!0)}else r||kf(s).view&&(r=!0);js=!0,ap(s,jn===0?n:n+"_"+jn,t),jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&l||b1(e.child,n,t,a,l)&&(r=!0));e=e.sibling}return r}function Ut(e,n){for(;e!==null;)e.tag===5?lp(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ut(e.child,n)),e=e.sibling}function is(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(is(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(Y(544));var t=n.name;n=la(n.default,n.share),n!=="none"&&(jr(e,t,n,null,!1)||Ut(e.child,!1))}e=e.sibling}}function xf(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,l=Ft(a,t),r=la(a.default,t.paired?a.share:a.enter);r!=="none"?jr(e,l,r,null,!1)?(is(e),t.paired||n||Sr(e,a.onEnter)):Ut(e.child,!1):is(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)xf(e,n),e=e.sibling;else is(e)}function Of(e){if(kn!==null&&kn.size!==0){var n=kn;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var l=n.get(a);if(l!==void 0){var r=la(t.default,t.share);if(r!=="none"&&(jr(e,a,r,null,!1)?(r=e.stateNode,l.paired=r,r.paired=l,Sr(e,t.onShare)):Ut(e.child,!1)),n.delete(a),n.size===0)break}}}Of(e)}e=e.sibling}}}function Af(e){if(e.tag===30){var n=e.memoizedProps,t=Ft(n,e.stateNode),a=kn!==null?kn.get(t):void 0,l=la(n.default,a!==void 0?n.share:n.exit);l!=="none"&&(jr(e,t,l,null,!1)?a!==void 0?(l=e.stateNode,a.paired=l,l.paired=a,kn.delete(t),Sr(e,n.onShare)):Sr(e,n.onExit):Ut(e.child,!1)),kn!==null&&Of(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Af(e),e=e.sibling;else kn!==null&&Of(e)}function E1(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=Ft(n,e.stateNode);n=la(n.default,n.update),e.flags&=-5,n!=="none"&&jr(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&E1(e);e=e.sibling}}function Df(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ut(e.child,!1))}Df(e)}e=e.sibling}}function us(e){if(e.tag===30)e.stateNode.paired=null,Ut(e.child,!1),Df(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)us(e),e=e.sibling;else Df(e)}function S1(e){for(e=e.child;e!==null;)e.tag===30?Ut(e.child,!1):e.subtreeFlags&33554432&&S1(e),e=e.sibling}function I0(e,n,t,a,l,r,s){for(var f=!1;n!==null;){if(n.tag===5){var m=n.stateNode;if(r!==null&&jn<r.length){var y=r[jn],T=kf(m);(y.view||T.view)&&(f=!0);var _;if(_=(e.flags&4)===0)if(T.clip)_=!0;else{_=y.rect;var b=T.rect;_=_.y!==b.y||_.x!==b.x||_.height!==b.height||_.width!==b.width}_&&(e.flags|=4),T.abs?T=!y.abs:(y=y.rect,T=T.rect,T=y.height!==T.height||y.width!==T.width),T&&(e.flags|=32)}else e.flags|=32;e.flags&4&&ap(m,jn===0?t:t+"_"+jn,l),f&&e.flags&4||(At===null&&(At=[]),At.push(m,jn===0?a:a+"_"+jn,n.memoizedProps)),jn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&s?e.flags|=n.flags&32:I0(e,n.child,t,a,l,r,s)&&(f=!0));n=n.sibling}return f}function w1(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,l=Ft(t,a),r=la(t.default,t.update),s;s=e.memoizedState,e.memoizedState=null,a=e;var f=e.child;jn=0,l=I0(a,f,l,l,r,s,!1),e.flags&4&&l&&Sr(e,t.onUpdate)}else e.subtreeFlags&33554432&&w1(e);e=e.sibling}}var un=!1,Ne=!1,Tt=!1,Cc=!1,bm=typeof WeakSet=="function"?WeakSet:Set,sn=null,_t=!1,oi=!1,Us=!1,Nf=!1;function B3(e,n,t){if(e=e.containerInfo,Qf=xr,e=uy(e),S0(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var l=a.getSelection&&a.getSelection();if(l&&l.rangeCount!==0){a=l.anchorNode;var r=l.anchorOffset,s=l.focusNode;l=l.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var f=0,m=-1,y=-1,T=0,_=0,b=e,z=null;n:for(;;){for(var R;b!==a||r!==0&&b.nodeType!==3||(m=f+r),b!==s||l!==0&&b.nodeType!==3||(y=f+l),b.nodeType===3&&(f+=b.nodeValue.length),(R=b.firstChild)!==null;)z=b,b=R;for(;;){if(b===e)break n;if(z===a&&++T===r&&(m=f),z===s&&++_===l&&(y=f),(R=b.nextSibling)!==null)break;b=z,z=b.parentNode}b=R}a=m===-1||y===-1?null:{start:m,end:y}}else a=null}a=a||{start:0,end:0}}else a=null;for(Vf={focusedElem:e,selectionRange:a},xr=!1,t=(t&335544064)===t,sn=n,n=t?9270:1024;sn!==null;){if(e=sn,t&&(a=e.deletions,a!==null))for(r=0;r<a.length;r++)t&&Af(a[r]);if(e.alternate===null&&e.flags&2)t&&pm(e),Gu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Af(a),Gu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&pm(e),Gu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,sn=a):(t&&E1(e),Gu(t))}}kn=null}function Gu(e){for(;sn!==null;){var n=sn,t=e,a=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(l&1024&&a!==null){t=void 0,l=a.memoizedProps,a=a.memoizedState;var r=n.stateNode;try{var s=zl(n.type,l);t=r.getSnapshotBeforeUpdate(s,a),r.__reactInternalSnapshotBeforeUpdate=t}catch(f){Be(n,n.return,f)}}break;case 3:if(l&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Xf(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Xf(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=Ft(a.memoizedProps,a.stateNode),l=n.memoizedProps,l=la(l.default,l.update),l!=="none"&&jr(a,t,l,a.memoizedState=[],!0));break;default:if(l&1024)throw Error(Y(163))}if(a=n.sibling,a!==null){a.return=n.return,sn=a;break}sn=n.return}}function T1(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:zt(e,t),a&4&&Pi(5,t);break;case 1:if(zt(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(s){Be(t,t.return,s)}else{var l=zl(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(l,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Be(t,t.return,s)}}a&64&&v1(t),a&512&&Ct(t,t.return);break;case 3:if(zt(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{zy(e,n)}catch(s){Be(t,t.return,s)}}break;case 27:n===null&&a&4&&g1(t);case 26:case 5:zt(e,t),n===null&&a&4&&zf(t),a&512&&Ct(t,t.return);break;case 12:zt(e,t);break;case 31:zt(e,t),a&4&&x1(e,t);break;case 13:zt(e,t),a&4&&O1(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=k3.bind(null,t),xE(e,t))));break;case 22:if(a=t.memoizedState!==null||un,!a){var r=n!==null&&n.memoizedState!==null||Ne;n=un,l=Ne,un=a,(Ne=r)&&!l?(a=2,t.subtreeFlags&8772&&(a|=1),yt(e,t,a)):zt(e,t),un=n,Ne=l}break;case 30:zt(e,t),a&512&&Ct(t,t.return);break;case 7:a&512&&Ct(t,t.return);default:zt(e,t)}}function Mf(e,n){for(e=e.child;e!==null;)_1(e,n),e=e.sibling}function _1(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var l=e.stateNode,r=e.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;l.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(m){Be(e,e.return,m)}Rf(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Oe=!0}catch(m){Be(e,e.return,m)}break;case 18:try{var f=e.stateNode;n?Rm(f,!0):Rm(e.stateNode,!1)}catch(m){Be(e,e.return,m)}break;case 22:case 23:e.memoizedState===null&&Mf(e,n);break;default:Mf(e,n)}}function Rf(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:_1(t,a);break e;case 22:t.memoizedState===null&&Rf(t,a);break e;default:Rf(t,a)}}e=e.sibling}}function z1(e){var n=e.alternate;n!==null&&(e.alternate=null,z1(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Ps(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ke=null,Rn=!1;function vt(e,n,t){for(t=t.child;t!==null;)C1(e,n,t),t=t.sibling}function C1(e,n,t){if(In&&typeof In.onCommitFiberUnmount=="function")try{In.onCommitFiberUnmount(Qi,t)}catch{}switch(t.tag){case 26:Ne||hn(t,n),vt(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Ne&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Ne||hn(t,n),Ei(t);var a=ke,l=Rn;ka(t.type)&&(ke=t.stateNode,Rn=!1),vt(e,n,t),hp(t.stateNode,t.type,t.memoizedProps),ke=a,Rn=l;break;case 5:Ne||hn(t,n),Ei(t);case 6:if(t.tag===6&&Ei(t),a=ke,l=Rn,ke=null,vt(e,n,t),ke=a,Rn=l,ke!==null)if(Rn)try{(ke.nodeType===9?ke.body:ke.nodeName==="HTML"?ke.ownerDocument.body:ke).removeChild(t.stateNode),Oe=!0}catch(r){Be(t,n,r)}else try{ke.removeChild(t.stateNode),Oe=!0}catch(r){Be(t,n,r)}break;case 18:ke!==null&&(Rn?(e=ke,Mm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Or(e)):Mm(ke,t.stateNode));break;case 4:a=ke,l=Rn,ke=t.stateNode.containerInfo,Rn=!0,vt(e,n,t),ke=a,Rn=l;break;case 0:case 11:case 14:case 15:Ga(2,t,n),Ne||Ga(4,t,n),vt(e,n,t);break;case 1:Ne||(hn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&y1(t,n,a)),vt(e,n,t);break;case 21:vt(e,n,t);break;case 22:Ne=(a=Ne)||t.memoizedState!==null,vt(e,n,t),Ne=a;break;case 30:hn(t,n),vt(e,n,t);break;case 7:Ne||hn(t,n),vt(e,n,t);break;default:vt(e,n,t)}}function x1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Or(e)}catch(t){Be(n,n.return,t)}}}function O1(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Or(e)}catch(t){Be(n,n.return,t)}}function j3(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new bm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new bm),n;default:throw Error(Y(435,e.tag))}}function Qu(e,n){var t=j3(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var l=X3.bind(null,e,a);a.then(l,l)}})}function zn(e,n,t){var a=n.deletions;if(a!==null)for(var l=0;l<a.length;l++){var r=a[l],s=e,f=n,m=f;e:for(;m!==null;){switch(m.tag){case 27:if(ka(m.type)){ke=m.stateNode,Rn=!1;break e}break;case 5:ke=m.stateNode,Rn=!1;break e;case 3:case 4:ke=m.stateNode.containerInfo,Rn=!0;break e}m=m.return}if(ke===null)throw Error(Y(160));C1(s,f,r),ke=null,Rn=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)A1(n,e,t),n=n.sibling}var pt=null;function A1(e,n,t){var a=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(l&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var r=0;r<a.length;r++){var s=a[r];s.ref.impl=s.nextImpl}zn(n,e,t),Cn(e),l&4&&(Ga(3,e,e.return),Pi(3,e),Ga(5,e,e.return));break;case 1:zn(n,e,t),Cn(e),l&512&&(Ne||a===null||hn(a,a.return)),l&64&&un&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(r=pt,zn(n,e,t),Cn(e),l&512&&(Ne||a===null||hn(a,a.return)),l&4)if(l=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(un)e.stateNode=tp(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,l=r.ownerDocument||r;n:switch(n){case"title":a=l.getElementsByTagName("title")[0],(!a||a[ki]||a[dn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=l.createElement(n),l.head.insertBefore(a,l.querySelector("head > title"))),pn(a,n,t),a[dn]=e,on(a),n=a;break e;case"link":if(r=Km("link","href",l).get(n+(t.href||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){r.splice(s,1);break n}}a=l.createElement(n),pn(a,n,t),l.head.appendChild(a);break;case"meta":if(r=Km("meta","content",l).get(n+(t.content||""))){for(s=0;s<r.length;s++)if(a=r[s],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){r.splice(s,1);break n}}a=l.createElement(n),pn(a,n,t),l.head.appendChild(a);break;default:throw Error(Y(468,n))}a[dn]=e,on(a),n=a}e.stateNode=n}else un||Pf(r,e.type,e.stateNode);else e.stateNode=Lm(r,t,e.memoizedProps);else l!==t?(l===null?(n=a.stateNode,n===null||Ne||n.parentNode.removeChild(n)):l.count--,t===null?un||Pf(r,e.type,e.stateNode):Lm(r,t,e.memoizedProps)):t===null&&e.stateNode!==null&&_c(e,e.memoizedProps,a.memoizedProps);break;case 27:zn(n,e,t),Cn(e),l&512&&(Ne||a===null||hn(a,a.return)),a!==null&&l&4&&_c(e,e.memoizedProps,a.memoizedProps);break;case 5:if(r=Tt,Tt=!1,zn(n,e,t),Tt=r,Cn(e),l&512&&(Ne||a===null||hn(a,a.return)),e.flags&32){n=e.stateNode;try{gr(n,""),Oe=!0}catch(T){Be(e,e.return,T)}}l&4&&e.stateNode!=null&&(n=e.memoizedProps,_c(e,n,a!==null?a.memoizedProps:n)),l&1024&&(Cc=!0);break;case 6:if(zn(n,e,t),Cn(e),l&4){if(e.stateNode===null)throw Error(Y(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Oe=!0}catch(T){Be(e,e.return,T)}}break;case 3:if(Oe=!1,fs=null,r=pt,pt=Hi(n.containerInfo),zn(n,e,t),pt=r,Cn(e),l&4&&a!==null&&a.memoizedState.isDehydrated)try{Or(n.containerInfo)}catch(T){Be(e,e.return,T)}Cc&&(Cc=!1,D1(e)),Oe=!1;break;case 4:l=Tt,Tt=un,a=_d(),r=pt,pt=Hi(e.stateNode.containerInfo),zn(n,e,t),Cn(e),pt=r,Oe&&oi&&(Us=!0),Oe=a,Tt=l;break;case 12:zn(n,e,t),Cn(e);break;case 31:zn(n,e,t),Cn(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Qu(e,n)));break;case 13:zn(n,e,t),Cn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(oo=$n()),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Qu(e,n)));break;case 22:r=e.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var f=un,m=Ne,y=Tt;un=f||r,Tt=y||r,Ne=m||s,zn(n,e,t),Ne=m,Tt=y,un=f,Cn(e),l&8192&&(n=e.stateNode,n._visibility=r?n._visibility&-2:n._visibility|1,!r||a===null||s||un||Ne||(n=s||Ne,t=un,a=Ne,un=r||un,Ne=n,pa(e,2),un=t,Ne=a),!r&&Tt||Mf(e,r)),l&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,Qu(e,t))));break;case 19:zn(n,e,t),Cn(e),l&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Qu(e,n)));break;case 30:l&512&&(Ne||a===null||hn(a,a.return)),l=_d(),r=oi,s=(t&335544064)===t,f=e.memoizedProps,oi=s&&la(f.default,f.update)!=="none",zn(n,e,t),Cn(e),s&&a!==null&&Oe&&(e.flags|=4),oi=r,Oe=l;break;case 21:break;case 7:l&512&&(Ne||a===null||hn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:zn(n,e,t),Cn(e)}}function Cn(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(p1(a)){t=a;break}a=a.return}a=null;for(var l=e.return;l!==null;){if($0(l)){var r=l.stateNode;a===null?a=[r]:a.push(r)}if(X0(l))break;l=l.return}var s=a;if(t==null)throw Error(Y(160));switch(t.tag){case 27:var f=t.stateNode,m=zc(e);Bs(e,m,f,s);break;case 5:var y=t.stateNode;t.flags&32&&(gr(y,""),t.flags&=-33);var T=zc(e);Bs(e,T,y,s);break;case 3:case 4:var _=t.stateNode.containerInfo,b=zc(e);Cf(e,b,_,s);break;default:throw Error(Y(161))}}catch(z){Be(e,e.return,z)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function D1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;D1(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,xr=!0,n.reset(),xr=!1),e=e.sibling}}function Ql(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)N1(n,e),n=n.sibling;else w1(n)}function N1(e,n){var t=e.alternate;if(t===null)xf(e,!1);else switch(e.tag){case 3:if(Nf=_t=!1,gm(),Ql(n,e),!_t&&!Us){if(e=At,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var l=e[a+1];lp(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Nf=!0}At=null;break;case 5:Ql(n,e);break;case 4:a=_t,_t=!1,Ql(n,e),_t&&(Us=!0),_t=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?xf(e,!1):Ql(n,e));break;case 30:a=_t,l=gm(),_t=!1,Ql(n,e),_t&&(e.flags|=4);var r=e.memoizedProps,s=e.stateNode;n=Ft(r,s),s=Ft(t.memoizedProps,s);var f=la(r.default,r.update);f==="none"?n=!1:(r=t.memoizedState,t.memoizedState=null,t=e.child,jn=0,n=I0(e,t,n,s,f,r,!0),jn!==(r===null?0:r.length)&&(e.flags|=32)),e.flags&4&&n?(Sr(e,e.memoizedProps.onUpdate),At=l):l!==null&&(l.push.apply(l,At),At=l),_t=e.flags&32?!0:a;break;default:Ql(n,e)}}function zt(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)T1(e,n.alternate,n),n=n.sibling}function pa(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Ga(4,t,t.return),pa(t,a);break;case 1:hn(t,t.return);var l=t.stateNode;typeof l.componentWillUnmount=="function"&&y1(t,t.return,l),pa(t,a);break;case 27:a&2&&hp(t.stateNode,t.type,t.memoizedProps);case 5:hn(t,t.return),t.tag!==5&&t.tag!==27||Ei(t),pa(t,a);break;case 6:Ei(t);break;case 26:hn(t,t.return),l=t.stateNode,t.memoizedState!==null||l===null||Ne||l.parentNode.removeChild(l),pa(t,a);break;case 22:t.memoizedState===null&&pa(t,a);break;case 30:hn(t,t.return),pa(t,a);break;case 7:hn(t,t.return);default:pa(t,a)}e=e.sibling}}function yt(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,l=e,r=n,s=r.flags,f=(t&1)!==0;switch(r.tag){case 0:case 11:case 15:yt(l,r,t),Pi(4,r);break;case 1:if(yt(l,r,t),a=r,l=a.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(T){Be(a,a.return,T)}if(a=r,l=a.updateQueue,l!==null){var m=a.stateNode;try{var y=l.shared.hiddenCallbacks;if(y!==null)for(l.shared.hiddenCallbacks=null,l=0;l<y.length;l++)_y(y[l],m)}catch(T){Be(a,a.return,T)}}f&&s&64&&v1(r),Ct(r,r.return);break;case 27:t&2&&g1(r);case 5:r.tag!==5&&r.tag!==27||ym(r),yt(l,r,t),f&&a===null&&s&4&&zf(r),Ct(r,r.return);break;case 6:ym(r);break;case 26:m=r.stateNode,r.memoizedState!==null||m===null||un||Pf(Hi(m.ownerDocument),r.type,m),yt(l,r,t),f&&a===null&&s&4&&zf(r),Ct(r,r.return);break;case 12:yt(l,r,t);break;case 31:yt(l,r,t),f&&s&4&&x1(l,r);break;case 13:yt(l,r,t),f&&s&4&&O1(l,r);break;case 22:r.memoizedState===null&&yt(l,r,t),Ct(r,r.return);break;case 30:yt(l,r,t),Ct(r,r.return);break;case 7:Ct(r,r.return);default:yt(l,r,t)}n=n.sibling}}function P0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&$i(t))}function J0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&$i(e))}function tt(e,n,t,a){var l=(t&335544064)===t;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)M1(e,n,t,a),n=n.sibling;else l&&S1(n)}function M1(e,n,t,a){var l=(t&335544064)===t;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&us(n);var r=n.flags;switch(n.tag){case 0:case 11:case 15:tt(e,n,t,a),r&2048&&Pi(9,n);break;case 1:tt(e,n,t,a);break;case 3:tt(e,n,t,a),l&&Nf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,n.alternate!==null&&(r=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==r&&(n.refCount++,r!=null&&$i(r)));break;case 12:if(r&2048){tt(e,n,t,a),r=n.stateNode;try{var s=n.memoizedProps,f=s.id,m=s.onPostCommit;typeof m=="function"&&m(f,n.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(y){Be(n,n.return,y)}}else tt(e,n,t,a);break;case 31:tt(e,n,t,a);break;case 13:tt(e,n,t,a);break;case 23:break;case 22:s=n.stateNode,f=n.alternate,n.memoizedState!==null?(l&&f!==null&&f.memoizedState===null&&us(f),s._visibility&2?tt(e,n,t,a):Si(e,n)):(l&&f!==null&&f.memoizedState!==null&&us(n),s._visibility&2?tt(e,n,t,a):(s._visibility|=2,kl(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),r&2048&&P0(f,n);break;case 24:tt(e,n,t,a),r&2048&&J0(n.alternate,n);break;case 30:l&&(r=n.alternate,r!==null&&(Ut(r.child,!0),Ut(n.child,!0))),tt(e,n,t,a);break;default:tt(e,n,t,a)}}function kl(e,n,t,a,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var r=e,s=n,f=t,m=a,y=s.flags;switch(s.tag){case 0:case 11:case 15:kl(r,s,f,m,l),Pi(8,s);break;case 23:break;case 22:var T=s.stateNode;s.memoizedState!==null?T._visibility&2?kl(r,s,f,m,l):Si(r,s):(T._visibility|=2,kl(r,s,f,m,l)),l&&y&2048&&P0(s.alternate,s);break;case 24:kl(r,s,f,m,l),l&&y&2048&&J0(s.alternate,s);break;default:kl(r,s,f,m,l)}n=n.sibling}}function Si(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,l=a.flags;switch(a.tag){case 22:Si(t,a),l&2048&&P0(a.alternate,a);break;case 24:Si(t,a),l&2048&&J0(a.alternate,a);break;default:Si(t,a)}n=n.sibling}}var cl=8192;function ul(e,n,t){if(e.subtreeFlags&cl)for(e=e.child;e!==null;)R1(e,n,t),e=e.sibling}function R1(e,n,t){switch(e.tag){case 26:ul(e,n,t),e.flags&cl&&(e.memoizedState!==null?KE(t,pt,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Qm(t,e)));break;case 5:ul(e,n,t),e.flags&cl&&(e=e.stateNode,(n&335544128)===n&&Qm(t,e));break;case 3:case 4:var a=pt;pt=Hi(e.stateNode.containerInfo),ul(e,n,t),pt=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=cl,cl=16777216,ul(e,n,t),cl=a):ul(e,n,t));break;case 30:if(e.flags&cl&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var l=e.stateNode;l.paired=null,kn===null&&(kn=new Map),kn.set(a,l)}ul(e,n,t);break;default:ul(e,n,t)}}function B1(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ti(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];sn=a,U1(a,e)}B1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)j1(e),e=e.sibling}function j1(e){switch(e.tag){case 0:case 11:case 15:ti(e),e.flags&2048&&Ga(9,e,e.return);break;case 3:ti(e);break;case 12:ti(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,ss(e)):ti(e);break;default:ti(e)}}function ss(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];sn=a,U1(a,e)}B1(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ga(8,n,n.return),ss(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,ss(n));break;default:ss(n)}e=e.sibling}}function U1(e,n){for(;sn!==null;){var t=sn;switch(t.tag){case 0:case 11:case 15:Ga(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:$i(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,sn=a;else e:for(t=e;sn!==null;){a=sn;var l=a.sibling,r=a.return;if(z1(a),a===t){sn=null;break e}if(l!==null){l.return=r,sn=l;break e}sn=r}}}var U3={getCacheForType:function(e){var n=mn(We),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return mn(We).controller.signal}},H3=typeof WeakMap=="function"?WeakMap:Map,Ae=0,qe=null,Se=null,_e=0,Me=0,Qn=null,za=!1,Ur=!1,F0=!1,ta=0,Ie=0,Qa=0,pl=0,Hs=0,Xn=0,Er=0,wi=null,Bn=null,Bf=!1,oo=0,H1=0,qs=1/0,Ys=null,Ba=null,Xe=0,bt=null,Cl=null,jt=0,jf=0,Uf=null,q1=null,dr=null,mr=null,vr=null,Ti=0,os=null;function Jn(){return Ae&2&&_e!==0?_e&-_e:fe.T!==null?eh():Gv()}function Y1(){if(Xn===0)if(!(_e&536870912)||be){var e=Mu;Mu<<=1,!(Mu&3932160)&&(Mu=262144),Xn=e}else Xn=536870912;return e=gn.current,e!==null&&(e.flags|=32),Xn}function Sr(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=rp(Ft(e.memoizedProps,t))),mr===null&&(mr=[]),mr.push(n.bind(null,a))}}function Hn(e,n,t){(e===qe&&(Me===2||Me===9)||e.cancelPendingCommit!==null)&&(wr(e,0),Ca(e,_e,Xn,!1)),Zi(e,t),(!(Ae&2)||e!==qe)&&(e===qe&&(!(Ae&2)&&(pl|=t),Ie===4&&Ca(e,_e,Xn,!1)),qt(e))}function L1(e,n,t){if(Ae&6)throw Error(Y(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||Vi(e,n),l=a?L3(e,n):xc(e,n,!0),r=a;do{if(l===0){Ur&&!a&&Ca(e,n,0,!1);break}else{if(t=e.current.alternate,r&&!q3(t)){l=xc(e,n,!1),r=!1;continue}if(l===2){if(r=n,e.errorRecoveryDisabledLanes&r)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){n=s;e:{var f=e;l=wi;var m=f.current.memoizedState.isDehydrated;if(m&&(wr(f,s).flags|=256),s=xc(f,s,!1),s!==2&&s!==6){if(F0&&!m){f.errorRecoveryDisabledLanes|=r,pl|=r,l=4;break e}r=Bn,Bn=l,r!==null&&(Bn===null?Bn=r:Bn.push.apply(Bn,r))}l=s}if(r=!1,l!==2)continue}}if(l===1){wr(e,0),Ca(e,n,0,!0);break}e:{switch(a=e,r=l,r){case 0:case 1:throw Error(Y(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ca(a,n,Xn,!za);break e;case 2:Bn=null;break;case 3:case 5:break;default:throw Error(Y(329))}if((n&62914560)===n&&(l=oo+300-$n(),10<l)){if(Ca(a,n,Xn,!za),Is(a,0,!0)!==0)break e;jt=n,a.timeoutHandle=th(Em.bind(null,a,t,Bn,Ys,Bf,n,Xn,pl,Er,za,r,"Throttled",-0,0),l);break e}Em(a,t,Bn,Ys,Bf,n,Xn,pl,Er,za,r,null,-0,0)}}break}while(!0);qt(e)}function Em(e,n,t,a,l,r,s,f,m,y,T,_,b,z){e.timeoutHandle=-1;var R=n.subtreeFlags,q=(r&335544064)===r;if(_=null,(q||R&8192||(R&16785408)===16785408)&&(_={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Nt},kn=null,R1(n,r,_),q&&(R=_,q=e.containerInfo,q=(q.nodeType===9?q:q.ownerDocument).__reactViewTransition,q!=null&&(R.count++,R.waitingForViewTransition=!0,R=qi.bind(R),q.finished.then(R,R))),R=(r&62914560)===r?oo-$n():(r&4194048)===r?H1-$n():0,R=GE(_,R),R!==null)){jt=r,e.cancelPendingCommit=R(wm.bind(null,e,n,r,t,a,l,s,f,m,y,T,_,null,b,z)),Ca(e,r,s,!y);return}wm(e,n,r,t,a,l,s,f,m,y,T,_)}function q3(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var l=t[a],r=l.getSnapshot;l=l.value;try{if(!Fn(r(),l))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ca(e,n,t,a){n=Hv(e,n),n&=~Hs,n&=~pl,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var l=n;0<l;){var r=31-Pn(l),s=1<<r;a[r]=-1,l&=~s}t!==0&&Yv(e,t,n)}function co(){return Ae&6?!0:(Ji(0),!1)}function W0(){if(Se!==null){if(Me===0)var e=Se.return;else e=Se,Xt=Ml=null,U0(e),cr=null,Ni=0,e=Se;for(;e!==null;)m1(e.alternate,e),e=e.return;Se=null}}function wr(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,sE(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),jt=0,W0(),qe=e,Se=t=$t(e.current,null),_e=n,Me=0,Qn=null,za=!1,Ur=Vi(e,n),F0=!1,Er=Xn=Hs=pl=Qa=Ie=0,Bn=wi=null,Bf=!1,ta=Hv(e,n),eo(),t}function K1(e,n){ge=null,fe.H=Ns,n===Br||n===ao?(n=Xd(),Me=3):n===O0?(n=Xd(),Me=4):Me=n===V0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qn=n,Se===null&&(Ie=1,Ms(e,ut(n,e.current)))}function G1(){var e=gn.current;return e===null?!0:(_e&4194048)===_e?wn===null:(_e&62914560)===_e||_e&536870912?e===wn:!1}function Q1(){var e=fe.H;return fe.H=Ns,e===null?Ns:e}function V1(){var e=fe.A;return fe.A=U3,e}function Ls(){Ie=4,za||(_e&4194048)!==_e&&gn.current!==null||(Ur=!0),!(Qa&134217727)&&!(pl&134217727)||qe===null||Ca(qe,_e,Xn,!1)}function xc(e,n,t){var a=Ae;Ae|=2;var l=Q1(),r=V1();(qe!==e||_e!==n)&&(Ys=null,wr(e,n)),n=!1;var s=Ie;e:do try{if(Me!==0&&Se!==null){var f=Se,m=Qn;switch(Me){case 8:W0(),s=6;break e;case 3:case 2:case 9:case 6:gn.current===null&&(n=!0);var y=Me;if(Me=0,Qn=null,rr(e,f,m,y),t&&Ur){s=0;break e}break;default:y=Me,Me=0,Qn=null,rr(e,f,m,y)}}Y3(),s=Ie;break}catch(T){K1(e,T)}while(!0);return n&&e.shellSuspendCounter++,Xt=Ml=null,Ae=a,fe.H=l,fe.A=r,Se===null&&(qe=null,_e=0,eo()),s}function Y3(){for(;Se!==null;)Z1(Se)}function L3(e,n){var t=Ae;Ae|=2;var a=Q1(),l=V1();qe!==e||_e!==n?(Ys=null,qs=$n()+500,wr(e,n)):Ur=Vi(e,n);e:do try{if(Me!==0&&Se!==null){n=Se;var r=Qn;n:switch(Me){case 1:Me=0,Qn=null,rr(e,n,r,1);break;case 2:case 9:if(kd(r)){Me=0,Qn=null,Sm(n);break}n=function(){Me!==2&&Me!==9||qe!==e||(Me=7),qt(e)},r.then(n,n);break e;case 3:Me=7;break e;case 4:Me=5;break e;case 7:kd(r)?(Me=0,Qn=null,Sm(n)):(Me=0,Qn=null,rr(e,n,r,7));break;case 5:var s=null;switch(Se.tag){case 26:s=Se.memoizedState;case 5:case 27:var f=Se;if(s?vp(s):f.stateNode.complete){Me=0,Qn=null;var m=f.sibling;if(m!==null)Se=m;else{var y=f.return;y!==null?(Se=y,fo(y)):Se=null}break n}}Me=0,Qn=null,rr(e,n,r,5);break;case 6:Me=0,Qn=null,rr(e,n,r,6);break;case 8:W0(),Ie=6;break e;default:throw Error(Y(462))}}K3();break}catch(T){K1(e,T)}while(!0);return Xt=Ml=null,fe.H=a,fe.A=l,Ae=t,Se!==null?0:(qe=null,_e=0,eo(),Ie)}function K3(){for(;Se!==null&&!lb();)Z1(Se)}function Z1(e){var n=d1(e.alternate,e,ta);e.memoizedProps=e.pendingProps,n===null?fo(e):Se=n}function Sm(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=om(t,n,n.pendingProps,n.type,void 0,_e);break;case 11:n=om(t,n,n.pendingProps,n.type.render,n.ref,_e);break;case 5:U0(n);var a=n;a===cn&&(be?(_s(a),a.tag===5&&a.stateNode!=null&&(Ge=a.stateNode)):(_s(a),be=!0));default:m1(t,n),n=Se=vy(n,ta),n=d1(t,n,ta)}e.memoizedProps=e.pendingProps,n===null?fo(e):Se=n}function rr(e,n,t,a){Xt=Ml=null,U0(n),cr=null,Ni=0;var l=n.return;try{if(O3(e,l,n,t,_e)){Ie=1,Ms(e,ut(t,e.current)),Se=null;return}}catch(r){if(l!==null)throw Se=l,r;Ie=1,Ms(e,ut(t,e.current)),Se=null;return}n.flags&32768?(be||a===1?e=!0:Ur||_e&536870912?e=!1:(za=e=!0,(a===2||a===9||a===3||a===6)&&(a=gn.current,a!==null&&a.tag===13&&(a.flags|=16384))),k1(n,e)):fo(n)}function fo(e){var n=e;do{if(n.flags&32768){k1(n,za);return}e=n.return;var t=M3(n.alternate,n,ta);if(t!==null){Se=t;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=e}while(n!==null);Ie===0&&(Ie=5)}function k1(e,n){do{var t=R3(e.alternate,e);if(t!==null){t.flags&=32767,Se=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Se=e;return}Se=e=t}while(e!==null);Ie=6,Se=null}function wm(e,n,t,a,l,r,s,f,m,y,T,_){e.cancelPendingCommit=null;do ho();while(Xe!==0);if(Ae&6)throw Error(Y(327));if(n!==null){if(n===e.current)throw Error(Y(177));e===qe&&(Se=qe=null,_e=0),Cl=n,bt=e,jt=t,Uf=l,q1=a,G3(e,n,t,s,f,m,_)}}function G3(e,n,t,a,l,r,s){var f=n.lanes|n.childLanes;if(jf=f,f|=w0,mb(e,t,f,a,l,r),mr=null,(t&335544064)===t?(vr=y3(e),a=10262):(vr=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,$3(bs,function(){return Lf(),null})):(e.callbackNode=null,e.callbackPriority=0),js=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=fe.T,fe.T=null,l=De.p,De.p=2,r=Ae,Ae|=4;try{B3(e,n,t)}finally{Ae=r,De.p=l,fe.T=a}}Xe=1,js?dr=mE(s,e.containerInfo,vr,Hf,qf,V3,Yf,Lf,Q3):(Hf(),qf(),Yf())}function Q3(e){if(Xe!==0){var n=bt.onRecoverableError;n(e,{componentStack:null})}}function V3(){Xe===3&&(Xe=0,N1(Cl,bt),Xe=4)}function Hf(){if(Xe===1){Xe=0;var e=bt,n=Cl,t=jt,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=fe.T,fe.T=null;var l=De.p;De.p=2;var r=Ae;Ae|=4;try{oi=Us=!1,A1(n,e,t),t=Vf;var s=uy(e.containerInfo),f=t.focusedElem,m=t.selectionRange;if(s!==f&&f&&f.ownerDocument&&iy(f.ownerDocument.documentElement,f)){if(m!==null&&S0(f)){var y=m.start,T=m.end;if(T===void 0&&(T=y),"selectionStart"in f)f.selectionStart=y,f.selectionEnd=Math.min(T,f.value.length);else{var _=f.ownerDocument||document,b=_&&_.defaultView||window;if(b.getSelection){var z=b.getSelection(),R=f.textContent.length,q=Math.min(m.start,R),X=m.end===void 0?q:Math.min(m.end,R);!z.extend&&q>X&&(s=X,X=q,q=s);var w=qd(f,q),E=qd(f,X);if(w&&E&&(z.rangeCount!==1||z.anchorNode!==w.node||z.anchorOffset!==w.offset||z.focusNode!==E.node||z.focusOffset!==E.offset)){var x=_.createRange();x.setStart(w.node,w.offset),z.removeAllRanges(),q>X?(z.addRange(x),z.extend(E.node,E.offset)):(x.setEnd(E.node,E.offset),z.addRange(x))}}}}for(_=[],z=f;z=z.parentNode;)z.nodeType===1&&_.push({element:z,left:z.scrollLeft,top:z.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<_.length;f++){var M=_[f];M.element.scrollLeft=M.left,M.element.scrollTop=M.top}}xr=!!Qf,Vf=Qf=null}finally{Ae=r,De.p=l,fe.T=a}}e.current=n,Xe=2}}function qf(){if(Xe===2){Xe=0;var e=bt,n=Cl,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=fe.T,fe.T=null;var a=De.p;De.p=2;var l=Ae;Ae|=4;try{T1(e,n.alternate,n)}finally{Ae=l,De.p=a,fe.T=t}}Xe=3}}function Yf(){if(Xe===4||Xe===3){Xe=0;var e=dr;dr=null,rb();var n=bt,t=Cl,a=jt,l=q1,r=(a&335544064)===a?10262:10256;if(t.subtreeFlags&r||t.flags&r?Xe=5:(Xe=0,Cl=bt=null,X1(n,n.pendingLanes)),r=n.pendingLanes,r===0&&(Ba=null),v0(a),t=t.stateNode,In&&typeof In.onCommitFiberRoot=="function")try{In.onCommitFiberRoot(Qi,t,void 0,(t.current.flags&128)===128)}catch{}if(l!==null){t=fe.T,r=De.p,De.p=2,fe.T=null;try{for(var s=n.onRecoverableError,f=0;f<l.length;f++){var m=l[f];s(m.value,{componentStack:m.stack})}}finally{fe.T=t,De.p=r}}if(l=mr,s=vr,vr=null,l!==null&&(mr=null,s===null&&(s=[]),e!==null))for(m=0;m<l.length;m++)t=(0,l[m])(s),t!==void 0&&e.finished.finally(t);jt&3&&ho(),qt(n),r=n.pendingLanes,a&261930&&r&42?n===os?Ti++:(Ti=0,os=n):(Ti=0,os=null),Ji(0)}}function X1(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,$i(n)))}function ho(){return dr!==null&&(dr.skipTransition(),dr=null),Hf(),qf(),Yf(),Lf()}function Lf(){if(Xe!==5)return!1;var e=bt,n=jf;jf=0;var t=v0(jt),a=fe.T,l=De.p;try{De.p=32>t?32:t,fe.T=null,t=Uf,Uf=null;var r=bt,s=jt;if(Xe=0,Cl=bt=null,jt=0,Ae&6)throw Error(Y(331));var f=Ae;if(Ae|=4,j1(r.current),M1(r,r.current,s,t),Ae=f,Ji(0,!1),In&&typeof In.onPostCommitFiberRoot=="function")try{In.onPostCommitFiberRoot(Qi,r)}catch{}return!0}finally{De.p=l,fe.T=a,X1(e,n)}}function Tm(e,n,t){n=ut(t,n),n=bf(e.stateNode,n,2),e=Na(e,n,2),e!==null&&(Zi(e,2),qt(e))}function Be(e,n,t){if(e.tag===3)Tm(e,e,t);else for(;n!==null;){if(n.tag===3){Tm(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Ba===null||!Ba.has(a))){e=ut(t,e),t=s1(2),a=Na(n,t,2),a!==null&&(o1(t,a,n,e),Zi(a,2),qt(a));break}}n=n.return}}function Oc(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new H3;var l=new Set;a.set(n,l)}else l=a.get(n),l===void 0&&(l=new Set,a.set(n,l));l.has(t)||(F0=!0,l.add(t),e=Z3.bind(null,e,n,t),n.then(e,e))}function Z3(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,qe===e&&(_e&t)===t&&(Ie===4||Ie===3&&(_e&62914560)===_e&&300>$n()-oo?Ae&2?Hs|=t:wr(e,0):Hs|=t,Er===_e&&(Er=0)),qt(e)}function $1(e,n){n===0&&(n=qv()),e=Nl(e,n),e!==null&&(Zi(e,n),qt(e))}function k3(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),$1(e,t)}function X3(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(Y(314))}a!==null&&a.delete(n),$1(e,t)}function $3(e,n){return d0(e,n)}var Tr=null,Xl=null,Kf=!1,Ks=!1,Ac=!1,xa=0;function qt(e){e!==Xl&&e.next===null&&(Xl===null?Tr=Xl=e:Xl=Xl.next=e),Ks=!0,Kf||(Kf=!0,P3())}function Ji(e,n){if(!Ac&&Ks){Ac=!0;do for(var t=!1,a=Tr;a!==null;){if(e!==0){var l=a.pendingLanes;if(l===0)var r=0;else{var s=a.suspendedLanes,f=a.pingedLanes;r=(1<<31-Pn(42|e)+1)-1,r&=l&~(s&~f),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(t=!0,_m(a,r))}else r=_e,r=Is(a,a===qe?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(r&3)||Vi(a,r)||(t=!0,_m(a,r));a=a.next}while(t);Ac=!1}}function I3(){I1()}function I1(){Ks=Kf=!1;var e=0;xa!==0&&uE()&&(e=xa);for(var n=$n(),t=null,a=Tr;a!==null;){var l=a.next,r=P1(a,n);r===0?(a.next=null,t===null?Tr=l:t.next=l,l===null&&(Xl=t)):(t=a,(e!==0||r&3)&&(Ks=!0)),a=l}Xe!==0&&Xe!==5||Ji(e),xa!==0&&(xa=0)}function P1(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,l=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var s=31-Pn(r),f=1<<s,m=l[s];m===-1?(!(f&t)||f&a)&&(l[s]=db(f,n)):m<=n&&(e.expiredLanes|=f),r&=~f}if(n=qe,t=_e,t=Is(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Me===2||Me===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&ic(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||Vi(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&ic(a),v0(t)){case 2:case 8:t=jv;break;case 32:t=bs;break;case 268435456:t=Uv;break;default:t=bs}return a=J1.bind(null,e),t=d0(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&ic(a),e.callbackPriority=2,e.callbackNode=null,2}function J1(e,n){if(Xe!==0&&Xe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(ho()&&e.callbackNode!==t)return null;var a=_e;return a=Is(e,e===qe?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(L1(e,a,n),P1(e,$n()),e.callbackNode!=null&&e.callbackNode===t?J1.bind(null,e):null)}function _m(e,n){if(ho())return null;L1(e,n,!0)}function P3(){oE(function(){Ae&6?d0(Bv,I3):I1()})}function eh(){if(xa===0){var e=wl;e===0&&(e=Nu,Nu<<=1,!(Nu&261888)&&(Nu=256)),xa=e}return xa}function zm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ju(e)}function J3(e,n,t,a,l){if(n==="submit"&&t&&t.stateNode===l){var r=zm((l[Yn]||null).action),s=a.submitter;s&&(n=(n=s[Yn]||null)?zm(n.formAction):s.getAttribute("formAction"),n!==null&&(r=n,s=null));var f=new Js("action","action",null,a,l);e.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(xa!==0){var m=new FormData(l,s);pf(t,{pending:!0,data:m,method:l.method,action:r},null,m)}}else typeof r=="function"&&(f.preventDefault(),m=new FormData(l,s),pf(t,{pending:!0,data:m,method:l.method,action:r},r,m))},currentTarget:l}]})}}for(var Dc=0;Dc<rf.length;Dc++){var Nc=rf[Dc],F3=Nc.toLowerCase(),W3=Nc[0].toUpperCase()+Nc.slice(1);Et(F3,"on"+W3)}Et(oy,"onAnimationEnd");Et(cy,"onAnimationIteration");Et(fy,"onAnimationStart");Et("dblclick","onDoubleClick");Et("focusin","onFocus");Et("focusout","onBlur");Et(s3,"onTransitionRun");Et(o3,"onTransitionStart");Et(c3,"onTransitionCancel");Et(hy,"onTransitionEnd");pr("onMouseEnter",["mouseout","mouseover"]);pr("onMouseLeave",["mouseout","mouseover"]);pr("onPointerEnter",["pointerout","pointerover"]);pr("onPointerLeave",["pointerout","pointerover"]);Al("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Al("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Al("onBeforeInput",["compositionend","keypress","textInput","paste"]);Al("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Al("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Al("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Bi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Bi));function F1(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],l=a.event;a=a.listeners;e:{var r=void 0;if(n)for(var s=a.length-1;0<=s;s--){var f=a[s],m=f.instance,y=f.currentTarget;if(f=f.listener,m!==r&&l.isPropagationStopped())break e;r=f,l.currentTarget=y;try{r(l)}catch(T){Ss(T)}l.currentTarget=null,r=m}else for(s=0;s<a.length;s++){if(f=a[s],m=f.instance,y=f.currentTarget,f=f.listener,m!==r&&l.isPropagationStopped())break e;r=f,l.currentTarget=y;try{r(l)}catch(T){Ss(T)}l.currentTarget=null,r=m}}}}function Ee(e,n){var t=n[Ed];t===void 0&&(t=n[Ed]=new Set);var a=e+"__bubble";t.has(a)||(W1(n,e,2,!1),t.add(a))}function Mc(e,n,t){var a=0;n&&(a|=4),W1(t,e,a,n)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function nh(e){if(!e[Vu]){e[Vu]=!0,Vv.forEach(function(t){t!=="selectionchange"&&(eE.has(t)||Mc(t,!1,e),Mc(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Vu]||(n[Vu]=!0,Mc("selectionchange",!1,n))}}function W1(e,n,t,a){switch(wp(n)){case 2:var l=kE;break;case 8:l=XE;break;default:l=sh}t=l.bind(null,n,t,e),l=void 0,!nf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),a?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function Rc(e,n,t,a,l){var r=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var f=a.stateNode.containerInfo;if(f===l)break;if(s===4)for(s=a.return;s!==null;){var m=s.tag;if((m===3||m===4)&&s.stateNode.containerInfo===l)return;s=s.return}for(;f!==null;){if(s=fl(f),s===null)return;if(m=s.tag,m===5||m===6||m===26||m===27){a=r=s;continue e}f=f.parentNode}}a=a.return}Fv(function(){var y=r,T=p0(t),_=[];e:{var b=dy.get(e);if(b!==void 0){var z=Js,R=e;switch(e){case"keypress":if(Wu(t)===0)break e;case"keydown":case"keyup":z=qb;break;case"focusin":R="focus",z=hc;break;case"focusout":R="blur",z=hc;break;case"beforeblur":case"afterblur":z=hc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":z=Od;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":z=Cb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":z=Qb;break;case oy:case cy:case fy:z=Ab;break;case hy:z=Zb;break;case"scroll":case"scrollend":z=_b;break;case"wheel":z=Xb;break;case"copy":case"cut":case"paste":z=Nb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":z=Dd;break;case"submit":z=Kb;break;case"toggle":case"beforetoggle":z=Ib}var q=(n&4)!==0,X=!q&&(e==="scroll"||e==="scrollend"),w=q?b!==null?b+"Capture":null:b;q=[];for(var E=y,x;E!==null;){var M=E;if(x=M.stateNode,M=M.tag,M!==5&&M!==26&&M!==27||x===null||w===null||(M=Ci(E,w),M!=null&&q.push(ji(E,M,x))),X)break;E=E.return}0<q.length&&(b=new z(b,R,null,t,T),_.push({event:b,listeners:q}))}}if(!(n&7)){e:{if(z=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",z&&t!==ef&&(R=t.relatedTarget||t.fromElement)&&(fl(R)||R[Mr]))break e;(b||z)&&(R=T.window===T?T:(z=T.ownerDocument)?z.defaultView||z.parentWindow:window,b?(z=t.relatedTarget||t.toElement,b=y,z=z?fl(z):null,z!==null&&(X=Gi(z),q=z.tag,z!==X||q!==5&&q!==27&&q!==6)&&(z=null)):(b=null,z=y),b!==z&&(q=Od,M="onMouseLeave",w="onMouseEnter",E="mouse",(e==="pointerout"||e==="pointerover")&&(q=Dd,M="onPointerLeave",w="onPointerEnter",E="pointer"),X=b==null?R:ui(b),x=z==null?R:ui(z),R=new q(M,E+"leave",b,t,T),R.target=X,R.relatedTarget=x,M=null,fl(T)===y&&(q=new q(w,E+"enter",z,t,T),q.target=x,q.relatedTarget=X,M=q),X=M,q=b&&z?Gc(b,z,nE):null,b!==null&&Cm(_,R,b,q,!1),z!==null&&X!==null&&Cm(_,X,z,q,!0)))}e:{if(b=y?ui(y):window,z=b.nodeName&&b.nodeName.toLowerCase(),z==="select"||z==="input"&&b.type==="file")var Z=Bd;else if(Rd(b))if(ly)Z=r3;else{Z=a3;var re=t3}else z=b.nodeName,!z||z.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?y&&y0(y.elementType)&&(Z=Bd):Z=l3;if(Z&&(Z=Z(e,y))){ay(_,Z,t,T);break e}re&&re(e,b,y)}switch(re=y?ui(y):window,e){case"focusin":(Rd(re)||re.contentEditable==="true")&&(Wl=re,af=y,di=null);break;case"focusout":di=af=Wl=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,Yd(_,t,T);break;case"selectionchange":if(u3)break;case"keydown":case"keyup":Yd(_,t,T)}var W;if(E0)e:{switch(e){case"compositionstart":var te="onCompositionStart";break e;case"compositionend":te="onCompositionEnd";break e;case"compositionupdate":te="onCompositionUpdate";break e}te=void 0}else Fl?ny(e,t)&&(te="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(te="onCompositionStart");te&&(ey&&t.locale!=="ko"&&(Fl||te!=="onCompositionStart"?te==="onCompositionEnd"&&Fl&&(W=Wv()):(Ta=T,g0="value"in Ta?Ta.value:Ta.textContent,Fl=!0)),re=Gs(y,te),0<re.length&&(te=new Ad(te,e,null,t,T),_.push({event:te,listeners:re}),W?te.data=W:(W=ty(t),W!==null&&(te.data=W)))),(W=Jb?Fb(e,t):Wb(e,t))&&(te=Gs(y,"onBeforeInput"),0<te.length&&(re=new Ad("onBeforeInput","beforeinput",null,t,T),_.push({event:re,listeners:te}),re.data=W)),J3(_,e,y,t,T)}F1(_,n)})}function ji(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Gs(e,n){for(var t=n+"Capture",a=[];e!==null;){var l=e,r=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||r===null||(l=Ci(e,t),l!=null&&a.unshift(ji(e,l,r)),l=Ci(e,n),l!=null&&a.push(ji(e,l,r))),e.tag===3)return a;e=e.return}return[]}function nE(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Cm(e,n,t,a,l){for(var r=n._reactName,s=[];t!==null&&t!==a;){var f=t,m=f.alternate,y=f.stateNode;if(f=f.tag,m!==null&&m===a)break;f!==5&&f!==26&&f!==27||y===null||(m=y,l?(y=Ci(t,r),y!=null&&s.unshift(ji(t,y,m))):l||(y=Ci(t,r),y!=null&&s.push(ji(t,y,m)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var tE=/\r\n?/g,aE=/\u0000|\uFFFD/g;function xm(e){return(typeof e=="string"?e:""+e).replace(tE,`
`).replace(aE,"")}function ep(e,n){return n=xm(n),xm(e)===n}function Re(e,n,t,a,l,r){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||gr(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&gr(e,""+a);else return;break;case"className":Bu(e,"class",a);break;case"tabIndex":Bu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Bu(e,t,a);break;case"style":Jv(e,a,r);return;case"data":if(n!=="object"){Bu(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Ju(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(t==="formAction"?(n!=="input"&&Re(e,n,"name",l.name,l,null),Re(e,n,"formEncType",l.formEncType,l,null),Re(e,n,"formMethod",l.formMethod,l,null),Re(e,n,"formTarget",l.formTarget,l,null)):(Re(e,n,"encType",l.encType,l,null),Re(e,n,"method",l.method,l,null),Re(e,n,"target",l.target,l,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Ju(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=Nt);return;case"onScroll":a!=null&&Ee("scroll",e);return;case"onScrollEnd":a!=null&&Ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Y(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(Y(60));(r!=null?r.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Ju(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Ee("beforetoggle",e),Ee("toggle",e),Pu(e,"popover",a);break;case"xlinkActuate":Vt(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Vt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Vt(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Vt(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Vt(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Vt(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Vt(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Pu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=wb.get(t)||t,Pu(e,t,a);else return}Oe=!0}function Gf(e,n,t,a,l,r){switch(t){case"style":Jv(e,a,r);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Y(61));if(t=a.__html,t!=null){if(l.children!=null)throw Error(Y(60));(r!=null?r.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")gr(e,a);else if(typeof a=="number"||typeof a=="bigint")gr(e,""+a);else return;break;case"onScroll":a!=null&&Ee("scroll",e);return;case"onScrollEnd":a!=null&&Ee("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Nt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Zv.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(l=t.endsWith("Capture"),r=t.slice(2,l?t.length-7:void 0),n=e[Yn]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(r,n,l),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(r,a,l);break e}Oe=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Pu(e,t,a)}return}Oe=!0}function pn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ee("error",e),Ee("load",e);var a=!1,l=!1,r;for(r in t)if(t.hasOwnProperty(r)){var s=t[r];if(s!=null)switch(r){case"src":a=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,n));default:Re(e,n,r,s,t,null)}}l&&Re(e,n,"srcSet",t.srcSet,t,null),a&&Re(e,n,"src",t.src,t,null);return;case"input":Ee("invalid",e);var f=r=s=l=null,m=null,y=null;for(a in t)if(t.hasOwnProperty(a)){var T=t[a];if(T!=null)switch(a){case"name":l=T;break;case"type":s=T;break;case"checked":m=T;break;case"defaultChecked":y=T;break;case"value":r=T;break;case"defaultValue":f=T;break;case"children":case"dangerouslySetInnerHTML":if(T!=null)throw Error(Y(137,n));break;default:Re(e,n,a,T,t,null)}}$v(e,r,f,m,y,s,l,!1);return;case"select":Ee("invalid",e),a=s=r=null;for(l in t)if(t.hasOwnProperty(l)&&(f=t[l],f!=null))switch(l){case"value":r=f;break;case"defaultValue":s=f;break;case"multiple":a=f;default:Re(e,n,l,f,t,null)}n=r,t=s,e.multiple=!!a,n!=null?ur(e,!!a,n,!1):t!=null&&ur(e,!!a,t,!0);return;case"textarea":Ee("invalid",e),r=l=a=null;for(s in t)if(t.hasOwnProperty(s)&&(f=t[s],f!=null))switch(s){case"value":a=f;break;case"defaultValue":l=f;break;case"children":r=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(Y(91));break;default:Re(e,n,s,f,t,null)}Pv(e,a,l,r);return;case"option":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Re(e,n,m,a,t,null)}return;case"dialog":Ee("beforetoggle",e),Ee("toggle",e),Ee("cancel",e),Ee("close",e);break;case"iframe":case"object":Ee("load",e);break;case"video":case"audio":for(a=0;a<Bi.length;a++)Ee(Bi[a],e);break;case"image":Ee("error",e),Ee("load",e);break;case"details":Ee("toggle",e);break;case"embed":case"source":case"link":Ee("error",e),Ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(y in t)if(t.hasOwnProperty(y)&&(a=t[y],a!=null))switch(y){case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,n));default:Re(e,n,y,a,t,null)}return;default:if(y0(n)){for(T in t)t.hasOwnProperty(T)&&(a=t[T],a!==void 0&&Gf(e,n,T,a,t,void 0));return}}for(f in t)t.hasOwnProperty(f)&&(a=t[f],a!=null&&Re(e,n,f,a,t,null))}var lE={};function rE(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,r=null,s=null,f=null,m=null,y=null,T=null;for(z in t){var _=t[z];if(t.hasOwnProperty(z)&&_!=null)switch(z){case"checked":break;case"value":break;case"defaultValue":m=_;default:a.hasOwnProperty(z)||Re(e,n,z,null,a,_)}}for(var b in a){var z=a[b];if(_=t[b],a.hasOwnProperty(b)&&(z!=null||_!=null))switch(b){case"type":z!==_&&(Oe=!0),r=z;break;case"name":z!==_&&(Oe=!0),l=z;break;case"checked":z!==_&&(Oe=!0),y=z;break;case"defaultChecked":z!==_&&(Oe=!0),T=z;break;case"value":z!==_&&(Oe=!0),s=z;break;case"defaultValue":z!==_&&(Oe=!0),f=z;break;case"children":case"dangerouslySetInnerHTML":if(z!=null)throw Error(Y(137,n));break;default:z!==_&&Re(e,n,b,z,a,_)}}Wc(e,s,f,m,y,T,r,l);return;case"select":z=s=f=b=null;for(r in t)if(m=t[r],t.hasOwnProperty(r)&&m!=null)switch(r){case"value":break;case"multiple":z=m;default:a.hasOwnProperty(r)||Re(e,n,r,null,a,m)}for(l in a)if(r=a[l],m=t[l],a.hasOwnProperty(l)&&(r!=null||m!=null))switch(l){case"value":r!==m&&(Oe=!0),b=r;break;case"defaultValue":r!==m&&(Oe=!0),f=r;break;case"multiple":r!==m&&(Oe=!0),s=r;default:r!==m&&Re(e,n,l,r,a,m)}n=f,t=s,a=z,b!=null?ur(e,!!t,b,!1):!!a!=!!t&&(n!=null?ur(e,!!t,n,!0):ur(e,!!t,t?[]:"",!1));return;case"textarea":z=b=null;for(f in t)if(l=t[f],t.hasOwnProperty(f)&&l!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:Re(e,n,f,null,a,l)}for(s in a)if(l=a[s],r=t[s],a.hasOwnProperty(s)&&(l!=null||r!=null))switch(s){case"value":l!==r&&(Oe=!0),b=l;break;case"defaultValue":l!==r&&(Oe=!0),z=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(Y(91));break;default:l!==r&&Re(e,n,s,l,a,r)}Iv(e,b,z);return;case"option":for(var R in t)if(b=t[R],t.hasOwnProperty(R)&&b!=null&&!a.hasOwnProperty(R))switch(R){case"selected":e.selected=!1;break;default:Re(e,n,R,null,a,b)}for(m in a)if(b=a[m],z=t[m],a.hasOwnProperty(m)&&b!==z&&(b!=null||z!=null))switch(m){case"selected":b!==z&&(Oe=!0),e.selected=b&&typeof b!="function"&&typeof b!="symbol";break;default:Re(e,n,m,b,a,z)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var q in t)b=t[q],t.hasOwnProperty(q)&&b!=null&&!a.hasOwnProperty(q)&&Re(e,n,q,null,a,b);for(y in a)if(b=a[y],z=t[y],a.hasOwnProperty(y)&&b!==z&&(b!=null||z!=null))switch(y){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(Y(137,n));break;default:Re(e,n,y,b,a,z)}return;default:if(y0(n)){for(var X in t)b=t[X],t.hasOwnProperty(X)&&b!==void 0&&!a.hasOwnProperty(X)&&Gf(e,n,X,void 0,a,b);for(T in a)b=a[T],z=t[T],!a.hasOwnProperty(T)||b===z||b===void 0&&z===void 0||Gf(e,n,T,b,a,z);return}}for(var w in t)b=t[w],t.hasOwnProperty(w)&&b!=null&&!a.hasOwnProperty(w)&&Re(e,n,w,null,a,b);for(_ in a)b=a[_],z=t[_],!a.hasOwnProperty(_)||b===z||b==null&&z==null||Re(e,n,_,b,a,z)}function Om(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function iE(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var l=t[a],r=l.transferSize,s=l.initiatorType,f=l.duration;if(r&&f&&Om(s)){for(s=0,f=l.responseEnd,a+=1;a<t.length;a++){var m=t[a],y=m.startTime;if(y>f)break;var T=m.transferSize,_=m.initiatorType;T&&Om(_)&&(m=m.responseEnd,s+=T*(m<f?1:(f-y)/(m-y)))}if(--a,n+=8*(r+s)/(l.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Qf=null,Vf=null;function Ui(e){return e.nodeType===9?e:e.ownerDocument}function Am(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function np(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function tp(e,n,t,a){return t=Ui(t).createElement(e),t[dn]=a,t[Yn]=n,pn(t,e,n),on(t),t}function Zf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Bc=null;function uE(){var e=window.event;return e&&e.type==="popstate"?e===Bc?!1:(Bc=e,!0):(Bc=null,!1)}var th=typeof setTimeout=="function"?setTimeout:void 0,sE=typeof clearTimeout=="function"?clearTimeout:void 0,Dm=typeof Promise=="function"?Promise:void 0,Nm=typeof requestAnimationFrame=="function"?requestAnimationFrame:th,oE=typeof queueMicrotask=="function"?queueMicrotask:typeof Dm<"u"?function(e){return Dm.resolve(null).then(e).catch(cE)}:th;function cE(e){setTimeout(function(){throw e})}function ka(e){return e==="head"}function Mm(e,n){var t=n,a=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(l),Or(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Uc(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Uc(t);for(var r=t.firstChild;r;){var s=r.nextSibling,f=r.nodeName;r[ki]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&r.rel.toLowerCase()==="stylesheet"||t.removeChild(r),r=s}}else t==="body"&&Uc(e.ownerDocument.body);t=l}while(t);Or(n)}function Rm(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function ap(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var l=a=0;l<n.length;l++){var r=n[l];0<r.width&&0<r.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function lp(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function fE(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function kf(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return fE(n,t,e)}function hE(e){return e.documentElement.clientHeight}function dE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function mE(e,n,t,a,l,r,s,f,m){var y=n.nodeType===9?n:n.ownerDocument;try{var T=y.startViewTransition({update:function(){var b=y.defaultView,z=b.navigation&&b.navigation.transition,R=y.fonts.status;a();var q=[];if(R==="loaded"&&(hE(y),y.fonts.status==="loading"&&q.push(y.fonts.ready)),R=q.length,e!==null)for(var X=e.suspenseyImages,w=0,E=0;E<X.length;E++){var x=X[E];if(!x.complete){var M=x.getBoundingClientRect();if(0<M.bottom&&0<M.right&&M.top<b.innerHeight&&M.left<b.innerWidth){if(w+=yp(x),w>hs){q.length=R;break}x=new Promise(dE.bind(x)),q.push(x)}}}if(0<q.length)return b=Promise.race([Promise.all(q),new Promise(function(Z){return setTimeout(Z,500)})]).then(l,l),(z?Promise.allSettled([z.finished,b]):b).then(r,r);if(l(),z)return z.finished.then(r,r);r()},types:t});y.__reactViewTransition=T;var _=[];return T.ready.then(function(){for(var b=y.documentElement.getAnimations({subtree:!0}),z=0;z<b.length;z++){var R=b[z],q=R.effect,X=q.pseudoElement;if(X!=null&&X.startsWith("::view-transition")){_.push(R),R=q.getKeyframes();for(var w=X=void 0,E=!0,x=0;x<R.length;x++){var M=R[x],Z=M.width;if(X===void 0)X=Z;else if(X!==Z){E=!1;break}if(Z=M.height,w===void 0)w=Z;else if(w!==Z){E=!1;break}delete M.width,delete M.height,M.transform==="none"&&delete M.transform}E&&X!==void 0&&w!==void 0&&(q.setKeyframes(R),E=getComputedStyle(q.target,q.pseudoElement),E.width!==X||E.height!==w)&&(E=R[0],E.width=X,E.height=w,E=R[R.length-1],E.width=X,E.height=w,q.setKeyframes(R))}}s()},function(b){y.__reactViewTransition===T&&(y.__reactViewTransition=null);try{if(typeof b=="object"&&b!==null)switch(b.name){case"InvalidStateError":(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null)}b!==null&&m(b)}finally{a(),l(),s()}}),T.finished.finally(function(){for(var b=0;b<_.length;b++)_[b].cancel();y.__reactViewTransition===T&&(y.__reactViewTransition=null),f()}),T}catch{return a(),l(),s(),null}}function hl(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}hl.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:Ye({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};hl.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],l=0;l<t.length;l++){var r=t[l].effect;r!==null&&r.target===e&&r.pseudoElement===n&&a.push(t[l])}return a};hl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function rp(e){return{name:e,group:new hl("group",e),imagePair:new hl("image-pair",e),old:new hl("old",e),new:new hl("new",e)}}function Wn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Wn.prototype.addEventListener=function(e,n,t){var a=null,l=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(ip(r,e,n,t)===-1){var s=this,f=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(f=function(m){s.removeEventListener(e,n,t),typeof n=="function"?n.call(this,m):n.handleEvent(m)}),a!==null&&(l=s.removeEventListener.bind(s,e,n,t),a.addEventListener("abort",l,{once:!0}),l=a.removeEventListener.bind(a,"abort",l)),a=_r(t),r.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:f,cleanup:l}),qn(this._fragmentFiber.child,!1,vE,e,f,a)}this._eventListeners=r}};function vE(e,n,t,a){return an(e).addEventListener(n,t,a),!1}Wn.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=ip(a,e,n,t),n!==-1)){var l=a[n];t=l.attachedListener;var r=l.cleanup;l=_r(l.optionsOrUseCapture),qn(this._fragmentFiber.child,!1,yE,e,t,l),a.splice(n,1),r!==null&&r()}};function yE(e,n,t,a){return an(e).removeEventListener(n,t,a),!1}function _r(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ip(e,n,t,a){if(e.length===0)return-1;a=Bm(a);for(var l=0;l<e.length;l++){var r=e[l];if(r.type===n&&r.listener===t&&Bm(r.optionsOrUseCapture)===a)return l}return-1}Wn.prototype.dispatchEvent=function(e){var n=Ol(this._fragmentFiber);if(n===null)return!0;n=an(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var l=0;l<t.length;l++){var r=t[l];a.addEventListener(r.type,r.attachedListener,_r(r.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(l=0;l<t.length;l++)r=t[l],a.removeEventListener(r.type,r.attachedListener,_r(r.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Wn.prototype.focus=function(e){qn(this._fragmentFiber.child,!0,up,e,void 0,void 0)};function up(e,n){return e.tag===6?!1:(e=an(e),OE(e,n))}Wn.prototype.focusLast=function(e){var n=[];qn(this._fragmentFiber.child,!0,ah,n,void 0,void 0);for(var t=n.length-1;0<=t&&!up(n[t],e);t--);};function ah(e,n){return n.push(e),!1}Wn.prototype.blur=function(){var e=Ol(this._fragmentFiber);e!==null&&(e=an(e),e=Ui(e).activeElement,e!==null&&qn(this._fragmentFiber.child,!1,pE,e,void 0,void 0))};function pE(e,n){return e.tag===6?!1:(e=an(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Wn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),qn(this._fragmentFiber.child,!1,gE,e,void 0,void 0)};function gE(e,n){return e.tag===6||(e=an(e),n.observe(e)),!1}Wn.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),qn(this._fragmentFiber.child,!1,bE,e,void 0,void 0);for(var t=n=0;t<gt.length;t++){var a=gt[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):gt[n++]=a}gt.length=n}};function bE(e,n){return e.tag===6||(e=an(e),n.unobserve(e)),!1}var gt=[],jc=!1;function EE(e,n,t){gt.push({fragmentInstance:e,observer:n,instance:t}),jc||(jc=!0,AE(function(){jc=!1;var a=gt;gt=[];for(var l=0;l<a.length;l++){var r=a[l];r.observer.unobserve(r.instance)}}))}Wn.prototype.getClientRects=function(){var e=[];return qn(this._fragmentFiber.child,!1,SE,e,void 0,void 0),e};function SE(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=an(e),n.push.apply(n,e.getClientRects());return!1}Wn.prototype.getRootNode=function(e){var n=Ol(this._fragmentFiber);return n===null?this:an(n).getRootNode(e)};Wn.prototype.compareDocumentPosition=function(e){var n=Ol(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];qn(this._fragmentFiber.child,!1,ah,t,void 0,void 0);var a=an(n);if(t.length===0){if(t=a,md(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var l=a=t.compareDocumentPosition(e);return t===e?l=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Dv(n)[1],t===null?l=Node.DOCUMENT_POSITION_PRECEDING:(e=an(t).compareDocumentPosition(e),l=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=an(t[0]),l=an(t[t.length-1]);var r=md(this._fragmentFiber)?n.parentElement:a;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=r.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=n.compareDocumentPosition(e),f=l.compareDocumentPosition(e),m=s&Node.DOCUMENT_POSITION_CONTAINED_BY||f&Node.DOCUMENT_POSITION_CONTAINED_BY;return f=a&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&f&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||r&&l===e||m||f?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!r&&l===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wE(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wE(e,n,t,a,l){var r=fl(l);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===n||r.alternate===n)){t=!0;break e}r=r.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=l.ownerDocument,l===r||l===r.documentElement||l===r.body;e:{for(r=n,n=Ol(n);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==n&&r.alternate!==n)){r=!0;break e}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!r)&&!(n=r===t)&&(n=Gc(t,r,vd),n===null?n=!1:(qn(n,!0,P2,r,t),r=$l,$l=null,n=r!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!r)&&!(n=r===a)&&(n=Gc(a,r,vd),n===null?n=!1:(qn(n,!0,J2,r,a),r=$l,Kc=$l=null,n=r!==null)),n):!1}function jm(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Wn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(Y(566));var n=[];qn(this._fragmentFiber.child,!1,ah,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Dv(this._fragmentFiber);if(a=t?a[1]||a[0]||Ol(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=an(a),jm(e,t);return}if(a=an(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var l=n[a];l.tag===6?(l=an(l),jm(l,t)):an(l).scrollIntoView(e),a+=t?-1:1}};function TE(e,n){return e=an(e),sp(e,n),!1}function sp(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function op(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.addEventListener(l.type,l.attachedListener,_r(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){for(var s=0,f=0;f<gt.length;f++){var m=gt[f];(m.fragmentInstance!==n||m.observer!==r||m.instance!==e)&&(gt[s++]=m)}gt.length=s,r.observe(e)}),sp(e,n))}function _E(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var l=t[a];e.removeEventListener(l.type,l.attachedListener,_r(l.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(r){typeof r.rootMargin=="string"?EE(n,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Xf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Xf(t),Ps(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function zE(e,n,t,a){for(;e.nodeType===1;){var l=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ki])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var r=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=ot(e.nextSibling),e===null)break}return null}function CE(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ot(e.nextSibling),e===null))return null;return e}function cp(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ot(e.nextSibling),e===null))return null;return e}function $f(e){return e.data==="$?"||e.data==="$~"}function lh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function xE(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ot(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var If=null;function Um(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return ot(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Hm(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function OE(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function AE(e){Nm(function(){Nm(function(n){return e(n)})})}function fp(e,n,t){switch(n=Ui(t),e){case"html":if(e=n.documentElement,!e)throw Error(Y(452));return e;case"head":if(e=n.head,!e)throw Error(Y(453));return e;case"body":if(e=n.body,!e)throw Error(Y(454));return e;default:throw Error(Y(451))}}function hp(e,n,t){for(var a in t){var l=t[a];t.hasOwnProperty(a)&&l!=null&&Re(e,n,a,null,lE,l)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Nt&&(e.onclick=null),Ps(e)}function Uc(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ps(e)}var ct=new Map,qm=new Set;function Hi(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var ra=De.d;De.d={f:DE,r:NE,D:ME,C:RE,L:BE,m:jE,X:HE,S:UE,M:qE};function DE(){var e=ra.f(),n=co();return e||n}function NE(e){var n=Rr(e);n!==null&&n.tag===5&&n.type==="form"?Jy(n):ra.r(e)}var Hr=typeof document>"u"?null:document;function dp(e,n,t){var a=Hr;if(a&&typeof n=="string"&&n){var l=it(n);l='link[rel="'+e+'"][href="'+l+'"]',typeof t=="string"&&(l+='[crossorigin="'+t+'"]'),qm.has(l)||(qm.add(l),e={rel:e,crossOrigin:t,href:n},a.querySelector(l)===null&&(n=a.createElement("link"),pn(n,"link",e),on(n),a.head.appendChild(n)))}}function ME(e){ra.D(e),dp("dns-prefetch",e,null)}function RE(e,n){ra.C(e,n),dp("preconnect",e,n)}function BE(e,n,t){ra.L(e,n,t);var a=Hr;if(a&&e&&n){var l='link[rel="preload"][as="'+it(n)+'"]';n==="image"&&t&&t.imageSrcSet?(l+='[imagesrcset="'+it(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(l+='[imagesizes="'+it(t.imageSizes)+'"]')):l+='[href="'+it(e)+'"]';var r=l;switch(n){case"style":r=zr(e);break;case"script":r=qr(e)}if(!(ct.has(r)||(e=Ye({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),ct.set(r,e),a.querySelector(l)!==null||n==="style"&&a.querySelector(Fi(r))||n==="script"&&a.querySelector(Wi(r))))){var s=a.createElement("link");pn(s,"link",e),n==="style"&&(s[Es]=!0,s.onload=s.onerror=function(){Qv(s)}),on(s),a.head.appendChild(s)}}}function jE(e,n){ra.m(e,n);var t=Hr;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+it(a)+'"][href="'+it(e)+'"]',r=l;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=qr(e)}if(!ct.has(r)&&(e=Ye({rel:"modulepreload",href:e},n),ct.set(r,e),t.querySelector(l)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Wi(r)))return}a=t.createElement("link"),pn(a,"link",e),on(a),t.head.appendChild(a)}}}function UE(e,n,t){ra.S(e,n,t);var a=Hr;if(a&&e){var l=ir(a).hoistableStyles,r=zr(e);n=n||"default";var s=l.get(r);if(!s){var f={loading:0,preload:null};if(s=a.querySelector(Fi(r)))f.loading=5;else{e=Ye({rel:"stylesheet",href:e,"data-precedence":n},t),(t=ct.get(r))&&rh(e,t);var m=s=a.createElement("link");on(m),pn(m,"link",e),m._p=new Promise(function(y,T){m.onload=y,m.onerror=T}),m.addEventListener("load",function(){f.loading|=1}),m.addEventListener("error",function(){f.loading|=2}),f.loading|=4,cs(s,n,a)}s={type:"stylesheet",instance:s,count:1,state:f},l.set(r,s)}}}function HE(e,n){ra.X(e,n);var t=Hr;if(t&&e){var a=ir(t).hoistableScripts,l=qr(e),r=a.get(l);r||(r=t.querySelector(Wi(l)),r||(e=Ye({src:e,async:!0},n),(n=ct.get(l))&&ih(e,n),r=t.createElement("script"),on(r),pn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function qE(e,n){ra.M(e,n);var t=Hr;if(t&&e){var a=ir(t).hoistableScripts,l=qr(e),r=a.get(l);r||(r=t.querySelector(Wi(l)),r||(e=Ye({src:e,async:!0,type:"module"},n),(n=ct.get(l))&&ih(e,n),r=t.createElement("script"),on(r),pn(r,"link",e),t.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(l,r))}}function Ym(e,n,t,a){var l=(l=Oa.current)?Hi(l):null;if(!l)throw Error(Y(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=zr(t.href),n=ir(l).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=zr(t.href);var r=ir(l).hoistableStyles,s=r.get(e);if(s||(l=l.ownerDocument||l,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,s),(r=l.querySelector(Fi(e)))?r._p||(s.instance=r,s.state.loading=5):(r=ct.get(e),r||(r={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},ct.set(e,r)),YE(l,e,r,s.state))),n&&a===null)throw Error(Y(528,""));return s}if(n&&a!==null)throw Error(Y(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=qr(t),n=ir(l).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(Y(444,e))}}function zr(e){return'href="'+it(e)+'"'}function Fi(e){return'link[rel="stylesheet"]['+e+"]"}function mp(e){return Ye({},e,{"data-precedence":e.precedence,precedence:null})}function YE(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Es]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Es]=!0,n.onload=n.onerror=Qv.bind(null,n),pn(n,"link",t),on(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function qr(e){return'[src="'+it(e)+'"]'}function Wi(e){return"script[async]"+e}function Lm(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+it(t.href)+'"]');if(a)return n.instance=a,on(a),a;var l=Ye({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),on(a),pn(a,"style",l),cs(a,t.precedence,e),n.instance=a;case"stylesheet":l=zr(t.href);var r=e.querySelector(Fi(l));if(r)return n.state.loading|=4,n.instance=r,on(r),r;a=mp(t),(l=ct.get(l))&&rh(a,l),r=(e.ownerDocument||e).createElement("link"),on(r);var s=r;return s._p=new Promise(function(f,m){s.onload=f,s.onerror=m}),pn(r,"link",a),n.state.loading|=4,cs(r,t.precedence,e),n.instance=r;case"script":return r=qr(t.src),(l=e.querySelector(Wi(r)))?(n.instance=l,on(l),l):(a=t,(l=ct.get(r))&&(a=Ye({},t),ih(a,l)),e=e.ownerDocument||e,l=e.createElement("script"),on(l),pn(l,"link",a),e.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(Y(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,cs(a,t.precedence,e));return n.instance}function cs(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=a.length?a[a.length-1]:null,r=l,s=0;s<a.length;s++){var f=a[s];if(f.dataset.precedence===n)r=f;else if(r!==l)break}r?r.parentNode.insertBefore(e,r.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function rh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function ih(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var fs=null;function Km(e,n,t){if(fs===null){var a=new Map,l=fs=new Map;l.set(t,a)}else l=fs,a=l.get(t),a||(a=new Map,l.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),l=0;l<t.length;l++){var r=t[l];if(!(r[ki]||r[dn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(n)||"";s=e+s;var f=a.get(s);f?f.push(r):a.set(s,[r])}}return a}function Pf(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function LE(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Gm(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function vp(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function yp(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Qm(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=yp(n),e.suspenseyImages.push(n)),e=QE.bind(e),n.decode().then(e,e))}function KE(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var l=zr(a.href),r=n.querySelector(Fi(l));if(r){n=r._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=qi.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=r,on(r);return}r=n.ownerDocument||n,a=mp(a),(l=ct.get(l))&&rh(a,l),r=r.createElement("link"),on(r);var s=r;s._p=new Promise(function(f,m){s.onload=f,s.onerror=m}),pn(r,"link",a),t.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=qi.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var hs=0;function GE(e,n){return e.stylesheets&&e.count===0&&ds(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&ds(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+n);0<e.imgBytes&&hs===0&&(hs=62500*iE());var l=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ds(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>hs?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(l)}}:null}function pp(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ds(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function qi(){this.count--,pp(this)}function QE(){this.imgCount--,pp(this)}var Qs=null;function ds(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qs=new Map,n.forEach(VE,e),Qs=null,qi.call(e))}function VE(e,n){if(!(n.state.loading&4)){var t=Qs.get(e);if(t)var a=t.get(null);else{t=new Map,Qs.set(e,t);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<l.length;r++){var s=l[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(t.set(s.dataset.precedence,s),a=s)}a&&t.set(null,a)}l=n.instance,s=l.getAttribute("data-precedence"),r=t.get(s)||a,r===a&&t.set(null,l),t.set(s,l),this.count++,a=qi.bind(this),l.addEventListener("load",a),l.addEventListener("error",a),r?r.parentNode.insertBefore(l,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),n.state.loading|=4}}var Cr={$$typeof:Dt,Provider:null,Consumer:null,_currentValue:dl,_currentValue2:dl,_threadCount:0};function ZE(e,n,t,a,l,r,s,f,m){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=uc(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=uc(0),this.hiddenUpdates=uc(null),this.identifierPrefix=a,this.onUncaughtError=l,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=m,this.transitionTypes=null,this.incompleteTransitions=new Map}function gp(e,n,t,a,l,r,s,f,m,y,T,_){return e=new ZE(e,n,t,s,m,y,T,_,f),n=1,r===!0&&(n|=24),r=Un(3,null,null,n),e.current=r,r.stateNode=e,n=C0(),n.refCount++,e.pooledCache=n,n.refCount++,r.memoizedState={element:a,isDehydrated:t,cache:n},A0(r),e}function bp(e){return e?(e=tr,e):tr}function Ep(e,n,t,a,l,r){l=bp(l),a.context===null?a.context=l:a.pendingContext=l,a=Da(n),a.payload={element:t},r=r===void 0?null:r,r!==null&&(a.callback=r),t=Na(e,a,n),t!==null&&(Hn(t,e,n),vi(t,e,n))}function Vm(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function uh(e,n){Vm(e,n),(e=e.alternate)&&Vm(e,n)}function Sp(e){if(e.tag===13||e.tag===31){var n=Nl(e,67108864);n!==null&&Hn(n,e,67108864),uh(e,67108864)}}function Zm(e){if(e.tag===13||e.tag===31){var n=Jn();n=m0(n);var t=Nl(e,n);t!==null&&Hn(t,e,n),uh(e,n)}}var xr=!0;function kE(e,n,t,a){var l=fe.T;fe.T=null;var r=De.p;try{De.p=2,sh(e,n,t,a)}finally{De.p=r,fe.T=l}}function XE(e,n,t,a){var l=fe.T;fe.T=null;var r=De.p;try{De.p=8,sh(e,n,t,a)}finally{De.p=r,fe.T=l}}function sh(e,n,t,a){if(xr){var l=Jf(a);if(l===null)Rc(e,n,a,Vs,t),km(e,a);else if(IE(l,e,n,t,a))a.stopPropagation();else if(km(e,a),n&4&&-1<$E.indexOf(e)){for(;l!==null;){var r=Rr(l);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=sl(r.pendingLanes);if(s!==0){var f=r;for(f.pendingLanes|=2,f.entangledLanes|=2;s;){var m=1<<31-Pn(s);f.entanglements[1]|=m,s&=~m}qt(r),!(Ae&6)&&(qs=$n()+500,Ji(0))}}break;case 31:case 13:f=Nl(r,2),f!==null&&Hn(f,r,2),co(),uh(r,2)}if(r=Jf(a),r===null&&Rc(e,n,a,Vs,t),r===l)break;l=r}l!==null&&a.stopPropagation()}else Rc(e,n,a,null,t)}}function Jf(e){return e=p0(e),oh(e)}var Vs=null;function oh(e){if(Vs=null,e=fl(e),e!==null){var n=Gi(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=xv(n),e!==null)return e;e=null}else if(t===31){if(e=Ov(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Vs=e,null}function wp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ib()){case Bv:return 2;case jv:return 8;case bs:case ub:return 32;case Uv:return 268435456;default:return 32}default:return 32}}var Ff=!1,ja=null,Ua=null,Ha=null,Yi=new Map,Li=new Map,Sa=[],$E="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function km(e,n){switch(e){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":Ha=null;break;case"pointerover":case"pointerout":Yi.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Li.delete(n.pointerId)}}function ai(e,n,t,a,l,r){return e===null||e.nativeEvent!==r?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:r,targetContainers:[l]},n!==null&&(n=Rr(n),n!==null&&Sp(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function IE(e,n,t,a,l){switch(n){case"focusin":return ja=ai(ja,e,n,t,a,l),!0;case"dragenter":return Ua=ai(Ua,e,n,t,a,l),!0;case"mouseover":return Ha=ai(Ha,e,n,t,a,l),!0;case"pointerover":var r=l.pointerId;return Yi.set(r,ai(Yi.get(r)||null,e,n,t,a,l)),!0;case"gotpointercapture":return r=l.pointerId,Li.set(r,ai(Li.get(r)||null,e,n,t,a,l)),!0}return!1}function Tp(e){var n=fl(e.target);if(n!==null){var t=Gi(n);if(t!==null){if(n=t.tag,n===13){if(n=xv(t),n!==null){e.blockedOn=n,bd(e.priority,function(){Zm(t)});return}}else if(n===31){if(n=Ov(t),n!==null){e.blockedOn=n,bd(e.priority,function(){Zm(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ms(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Jf(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);ef=a,t.target.dispatchEvent(a),ef=null}else return n=Rr(t),n!==null&&Sp(n),e.blockedOn=t,!1;n.shift()}return!0}function Xm(e,n,t){ms(e)&&t.delete(n)}function PE(){Ff=!1,ja!==null&&ms(ja)&&(ja=null),Ua!==null&&ms(Ua)&&(Ua=null),Ha!==null&&ms(Ha)&&(Ha=null),Yi.forEach(Xm),Li.forEach(Xm)}function Zu(e,n){e.blockedOn===n&&(e.blockedOn=null,Ff||(Ff=!0,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,PE)))}var ku=null;function $m(e){ku!==e&&(ku=e,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,function(){ku===e&&(ku=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],l=e[n+2];if(typeof a!="function"){if(oh(a||t)===null)continue;break}var r=Rr(t);r!==null&&(e.splice(n,3),n-=3,pf(r,{pending:!0,data:l,method:t.method,action:a},a,l))}}))}function Or(e){function n(m){return Zu(m,e)}ja!==null&&Zu(ja,e),Ua!==null&&Zu(Ua,e),Ha!==null&&Zu(Ha,e),Yi.forEach(n),Li.forEach(n);for(var t=0;t<Sa.length;t++){var a=Sa[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Sa.length&&(t=Sa[0],t.blockedOn===null);)Tp(t),t.blockedOn===null&&Sa.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var l=t[a],r=t[a+1],s=l[Yn]||null;if(typeof r=="function")s||$m(t);else if(s){var f=null;if(r&&r.hasAttribute("formAction")){if(l=r,s=r[Yn]||null)f=s.formAction;else if(oh(l)!==null)continue}else f=s.action;typeof f=="function"?t[a+1]=f:(t.splice(a,3),a-=3),$m(t)}}}function _p(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return l=s})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,l=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function ch(e){this._internalRoot=e}mo.prototype.render=ch.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(Y(409));var t=n.current,a=Jn();Ep(t,a,e,n,null,null)};mo.prototype.unmount=ch.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;Ep(e.current,2,null,e,null,null),co(),n[Mr]=null}};function mo(e){this._internalRoot=e}mo.prototype.unstable_scheduleHydration=function(e){if(e){var n=Gv();e={blockedOn:null,target:e,priority:n};for(var t=0;t<Sa.length&&n!==0&&n<Sa[t].priority;t++);Sa.splice(t,0,e),t===0&&Tp(e)}};var Im=zv.version;if(Im!=="19.3.1")throw Error(Y(527,Im,"19.3.1"));De.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(Y(188)):(e=Object.keys(e).join(","),Error(Y(268,e)));return e=I2(n),e=e!==null?Av(e):null,e=e===null?null:e.stateNode,e};var JE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:fe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xu.isDisabled&&Xu.supportsFiber)try{Qi=Xu.inject(JE),In=Xu}catch{}}Xs.createRoot=function(e,n){if(!Cv(e))throw Error(Y(299));var t=!1,a="",l=r1,r=i1,s=u1;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=gp(e,1,!1,null,null,t,a,null,l,r,s,_p),e[Mr]=n.current,nh(e),new ch(n)};Xs.hydrateRoot=function(e,n,t){if(!Cv(e))throw Error(Y(299));var a=!1,l="",r=r1,s=i1,f=u1,m=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(f=t.onRecoverableError),t.formState!==void 0&&(m=t.formState)),n=gp(e,1,!0,n,t??null,a,l,m,r,s,f,_p),n.context=bp(null),t=n.current,a=Jn(),a=m0(a),l=Da(a),l.callback=null,Na(t,l,a),t=a,n.current.lanes=t,Zi(n,t),qt(n),e[Mr]=n.current,nh(e),new mo(n)};Xs.version="19.3.1";function zp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(zp)}catch(e){console.error(e)}}zp(),bv.exports=Xs;var FE=bv.exports;const WE={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},eS="--accent",nS=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function tS(e){return typeof e=="string"&&nS.test(e.trim())}function aS(e,n){var a;const t="documentElement"in n?n.documentElement:n;tS(e.accentColor)&&t.style.setProperty(eS,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const $=(e,n)=>({zh:e,en:n}),lS=[1,2,3],rS=["mainProduct","service","thirdParty"],iS=[2,3,4,5],uS=[1,2,3,4,5],sS=[1,2,3,4,5],oS=["q1","q2","q3","q4","y2","y3","y4","y5"],Pm={mainProduct:$("主產品","Main product"),service:$("服務","Service"),thirdParty:$("第三方產品","Third-party product")},cS=[-.5,.5],fS=[0,.6],Ki=[0,1],hS=[0,1e6],Cp=[0,1e6],Jm=[0,1e8],dS=[0,1e5],mS=1,vS=10,yS=[1,50],pS=0,gS=.5,bS=.1,xp={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},Op={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},ES=["E","F","G","H"],SS=["I","J","K","L","M"],wS=["H","I","J","K","L"],TS=["H","I","J","K","L","M","N","O"],$u={q1:$("第 1 年 Q1","Y1 Q1"),q2:$("第 1 年 Q2","Y1 Q2"),q3:$("第 1 年 Q3","Y1 Q3"),q4:$("第 1 年 Q4","Y1 Q4"),y2:$("第 2 年","Year 2"),y3:$("第 3 年","Year 3"),y4:$("第 4 年","Year 4"),y5:$("第 5 年","Year 5")},_S={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function zS(e){const n=_S[e.id];return n===void 0?e:{...e,anchor:n}}const gl=()=>({id:"range01",level:"error",message:$("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),CS=()=>({id:"priceChangeRange",level:"error",message:$("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),xS=()=>({id:"termInteger",level:"error",message:$("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),OS=e=>({id:"renewalVsPrice",level:"warning",message:$("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${gS} && plan[${JSON.stringify(e)}] > ${bS}`}),AS=e=>({id:"marginJump",level:"warning",message:$("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),_i={source:"待補來源",asOf:"unverified"},DS=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],..._i},{segment:"B2B SaaS（大型企業）",range:[.85,.97],..._i},{segment:"消費硬體回購",range:[.15,.4],..._i}],NS=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],..._i}]},MS=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],..._i}],Ar=e=>$(`收入流 ${e}`,`Stream ${e}`),RS=(e,n)=>$(`收入流 ${e}：${Pm[n].zh}`,`Stream ${e}: ${Pm[n].en}`);function BS(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:$(`${Ar(e).zh}名稱`,`${Ar(e).en} name`),question:$("這條收入流叫什麼名字？","What is this revenue stream called?"),why:$("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${xp[e].name}`,repeat:"stream"}}function jS(e,n,t){const a=`product.stream.${e}.element.${n}`,l=RS(e,n),r={id:`${a}.price`,session:1,unit:"currency",label:$(`${l.zh}單價`,`${l.en} price`),question:$("一份合約賣多少錢？","What does one contract sell for?"),why:$("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:hS,leverage:"high",source:`T1!D${t}`,repeat:"element"},s=iS.map((_,b)=>({id:`${a}.priceChange.${_}`,session:1,unit:"percent",label:$(`${l.zh} 第 ${_} 年調價`,`${l.en} price change, year ${_}`),question:$(`第 ${_} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${_}, up or down?`),why:$("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:cS,..._===2?{benchmarks:MS()}:{},sanityRules:[CS()],leverage:"low",source:`T1!${ES[b]}${t}`,repeat:"year"})),f=uS.map((_,b)=>{const z=`${a}.grossMargin.${_}`,R=_>1?`${a}.grossMargin.${_-1}`:void 0;return{id:z,session:1,unit:"percent",label:$(`${l.zh} 第 ${_} 年毛利率`,`${l.en} gross margin, year ${_}`),question:$(`第 ${_} 年，每賣 100 元能留下幾元毛利？`,`In year ${_}, of every 100 you sell, how much is gross profit?`),why:$("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Ki,..._===1?{benchmarks:NS(n)}:{},sanityRules:R===void 0?[gl()]:[gl(),AS(R)],leverage:"high",source:`T1!${SS[b]}${t}`,repeat:"year"}}),m=(_,b,z,R,q,X)=>({id:`${a}.${_}`,session:1,unit:"percent",label:$(`${l.zh} ${z}`,`${l.en} ${R}`),question:q,why:X,affects:["revenue","grossProfit"],default:0,validRange:Ki,sanityRules:[gl()],leverage:"medium",source:`T1!${b}${t}`,repeat:"element"}),y={id:`${a}.contractTerm`,session:1,unit:"months",label:$(`${l.zh} 合約期`,`${l.en} contract term`),question:$("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:$("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:mS,validRange:[1,60],sanityRules:[xS()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function T(){return[m("resellerDiscount","N","經銷商折扣","reseller discount",$("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),$("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),m("onlineCommission","O","線上平台抽成","online platform commission",$("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),$("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),m("storeCommission","P","門市抽成","store commission",$("門市賣你的產品，抽多少比例？","What share does a store take?"),$("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[r,...s,...f,y,...T()]}function US(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:$(`${Ar(e).zh} 回購率`,`${Ar(e).en} renewal rate`),question:$("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:$("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:pS,validRange:Ki,benchmarks:DS(),sanityRules:[gl(),OS(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function HS(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:$(`${Ar(e).zh} 流失率`,`${Ar(e).en} churn rate`),question:$("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:$("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:fS,sanityRules:[gl()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function qS(e){const n=xp[e];return[BS(e),...rS.flatMap(t=>jS(e,t,n.elements[t])),US(e,n.elements.mainProduct),HS(e)]}function YS(){const e={id:"product.capex.method",session:1,unit:"enum",label:$("資本支出算法","Capex method"),question:$("資本支出要系統算，還是你自己填？","Should the system work out capex, or do you enter it?"),why:$("選 N：系統用營收百分比算，但不會低於下面的地板值。選 Y：你自己填每年的金額。","Choose N: the system uses a percent of revenue and never goes below the floor below. Choose Y: you type each year yourself."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:$("資本支出最低金額","Capex floor"),question:$("不管有沒有賺錢，一年至少要花多少資本支出？","However much you earn, what is the least you will spend on capex in a year?"),why:$("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Jm,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:$("資本支出佔營收比例","Capex share of revenue"),question:$("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:$("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Ki,sanityRules:[gl()],leverage:"low",source:"T1!F36"},a=sS.map((l,r)=>({id:`product.capex.manual.${l}`,session:1,unit:"currency",label:$(`第 ${l} 年資本支出（自己填）`,`Capex you enter, year ${l}`),question:$(`第 ${l} 年你打算花多少資本支出？`,`How much capex do you plan to spend in year ${l}?`),why:$("只有上面的算法選成 Y 時，才會用到這個數字。","This number is used only when the method above is set to Y."),affects:["cashflow","valuation"],default:0,validRange:Jm,leverage:"low",source:`T1!${wS[r]}37`,repeat:"year"}));return[e,n,t,...a]}function LS(e,n,t){const a=Op[e],l=`product.${e}.role.${n}`,r=$(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),s={id:`${l}.name`,session:1,unit:"text",label:$(`${r.zh}名稱`,`${r.en} name`),question:$("這個職位叫什麼名字？","What is this role called?"),why:$("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},f={id:`${l}.salary`,session:1,unit:"currencyPerMonth",label:$(`${r.zh}月薪`,`${r.en} monthly salary`),question:$("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:$("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Cp,leverage:"low",source:`T1!D${t}`,repeat:"role"},m={id:`${l}.pctOfRevenue`,session:1,unit:"percent",label:$(`${r.zh}薪資佔營收比例`,`${r.en} salary share of revenue`),question:$("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:$("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Ki,sanityRules:[gl()],leverage:"low",source:`T1!F${t}`,repeat:"role"},y={id:`${l}.manualFlag`,session:1,unit:"enum",label:$(`${r.zh}人數自己填`,`${r.en} manual headcount`),question:$("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:$("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},T=oS.map((_,b)=>({id:`${l}.headcount.${_}`,session:1,unit:"count",label:$(`${r.zh}人數（${$u[_].zh}）`,`${r.en} headcount (${$u[_].en})`),question:$(`${$u[_].zh}這一期的起始人數是多少？`,`How many people do you start ${$u[_].en} with?`),why:$("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:dS,leverage:"low",source:`T1!${TS[b]}${t}`,repeat:"period"}));return[s,f,m,y,...T]}function Fm(e){const n=Op[e],t=[{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:$(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:$("主管每一個月要付多少錢？","What does a manager cost per month?"),why:$("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Cp,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:$(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:$("一個主管最多帶多少人？","How many people can one manager lead?"),why:$("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:vS,validRange:yS,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(l,r)=>LS(e,r+1,n.roleFirstRow+r)).flat();return[...t,...a]}const KS=[...lS.flatMap(qS),...YS(),...Fm("dev"),...Fm("support")].map(zS),fh=["q1","q2","q3","q4","y2","y3","y4","y5"],GS={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},Ap={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},hh={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},dh={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},QS={1:0,2:25,3:50},xt={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},VS={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function ZS(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,l=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,r=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${l} > 0 && ${a} > 3 * ${l} && ${r} === value`}}const kS={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},mh=[0,1e4],XS=[0,1e3],Dp=[0,1e6],$S=[0,1e5],Wm=[0,1e8],IS=[1,100],PS=[0,1],JS=10,FS=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],WS=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:FS},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],e5="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function n5(){const e=[];for(const n of[1,2,3])for(const t of WS)for(const a of fh){const l=t.id==="direct.local.unitsPerHC",r=[xt];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&r.push(VS),l&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&r.push(ZS(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${hh[a]}）`,en:`${t.labelEn} (${dh[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?mh:XS,benchmarks:t.benchmarks,sanityRules:r,leverage:t.leverage,source:`T2!${GS[a]}${t.row+QS[n]}`,repeat:e5})}return e}const t5=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],Np="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function a5(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Np}}function l5(){const e=[];for(const n of t5){const t=a5();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Dp,sanityRules:[xt],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:JS,validRange:IS,sanityRules:[xt],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of fh)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${hh[a]}）`,en:`${n.roleEn} headcount (${dh[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:mh,sanityRules:[xt],source:`T2!${Ap[a]}${n.row}`,repeat:Np})}return e}const r5=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],i5={1:"K",2:"L",3:"M",4:"N",5:"O"};function u5(){const e=[];for(const n of r5){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Dp,sanityRules:[xt],source:`T2!D${n.row}`});for(const t of fh)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${hh[t]}）`,en:`${n.roleEn} headcount (${dh[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:mh,sanityRules:[xt],source:`T2!${Ap[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Wm,sanityRules:[xt],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:PS,sanityRules:[xt,kS],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Wm,sanityRules:[xt],source:`T2!${i5[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:$S,sanityRules:[xt],source:"T2!D117"}),e}const s5=[...n5(),...l5(),...u5()],Dr=[0,1],xl=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),o5="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",c5=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:o5}),f5=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Dr,sanityRules:[xl()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Dr,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[xl(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],h5=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],d5=h5.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Dr,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[xl(),c5()],leverage:"high",source:`T3!${e.cell}`})),Mp=[1,2,3,4,5],Rp=["D","E","F","G","H"],m5=Mp.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Dr,sanityRules:[xl()],leverage:"low",source:`T3!${Rp[n]}18`,repeat:"y=1..5"})),v5=Mp.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Dr,sanityRules:[xl(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Rp[n]}19`,repeat:"y=1..5"})),y5=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Dr,sanityRules:[xl()],leverage:"high",source:"T3!D13"},...d5,...m5,...v5],vh=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],p5=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],vo=[];vh.forEach((e,n)=>{const{row:t,title:a}=e,l=n+1;vo.push({id:`hq.role.${l}.name`,session:3,unit:"text",label:{zh:`總部職位 ${l} 名稱`,en:`HQ role ${l} name`},question:{zh:`總部第 ${l} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${l} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});vh.forEach(({row:e},n)=>{const t=n+1;vo.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});vh.forEach(({row:e},n)=>{const t=n+1;p5.forEach(a=>{vo.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const g5=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[xl()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],b5=[...f5,...y5,...vo,...g5],yo=[...KS,...s5,...b5];function E5(e){return yo.filter(n=>n.session===e)}var Bp={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(ud,function(){var t=function(i,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(o,c){o.__proto__=c}||function(o,c){for(var h in c)Object.prototype.hasOwnProperty.call(c,h)&&(o[h]=c[h])},t(i,u)};function a(i,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(i,u);function o(){this.constructor=i}i.prototype=u===null?Object.create(u):(o.prototype=u.prototype,new o)}var l=function(){return l=Object.assign||function(u){for(var o,c=1,h=arguments.length;c<h;c++){o=arguments[c];for(var d in o)Object.prototype.hasOwnProperty.call(o,d)&&(u[d]=o[d])}return u},l.apply(this,arguments)};function r(i,u,o){for(var c=0,h=u.length,d;c<h;c++)(d||!(c in u))&&(d||(d=Array.prototype.slice.call(u,0,c)),d[c]=u[c]);return i.concat(d||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:ud,f=Object.keys,m=Array.isArray;typeof Promise<"u"&&!s.Promise&&(s.Promise=Promise);function y(i,u){return typeof u!="object"||f(u).forEach(function(o){i[o]=u[o]}),i}var T=Object.getPrototypeOf,_={}.hasOwnProperty;function b(i,u){return _.call(i,u)}function z(i,u){typeof u=="function"&&(u=u(T(i))),(typeof Reflect>"u"?f:Reflect.ownKeys)(u).forEach(function(o){q(i,o,u[o])})}var R=Object.defineProperty;function q(i,u,o,c){R(i,u,y(o&&b(o,"get")&&typeof o.get=="function"?{get:o.get,set:o.set,configurable:!0}:{value:o,configurable:!0,writable:!0},c))}function X(i){return{from:function(u){return i.prototype=Object.create(u.prototype),q(i.prototype,"constructor",i),{extend:z.bind(null,i.prototype)}}}}var w=Object.getOwnPropertyDescriptor;function E(i,u){var o=w(i,u),c;return o||(c=T(i))&&E(c,u)}var x=[].slice;function M(i,u,o){return x.call(i,u,o)}function Z(i,u){return u(i)}function re(i){if(!i)throw new Error("Assertion Failed")}function W(i){s.setImmediate?setImmediate(i):setTimeout(i,0)}function te(i,u){return i.reduce(function(o,c,h){var d=u(c,h);return d&&(o[d[0]]=d[1]),o},{})}function we(i,u){if(typeof u=="string"&&b(i,u))return i[u];if(!u)return i;if(typeof u!="string"){for(var o=[],c=0,h=u.length;c<h;++c){var d=we(i,u[c]);o.push(d)}return o}var v=u.indexOf(".");if(v!==-1){var p=i[u.substr(0,v)];return p==null?void 0:we(p,u.substr(v+1))}}function ne(i,u,o){if(!(!i||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(i)))if(typeof u!="string"&&"length"in u){re(typeof o!="string"&&"length"in o);for(var c=0,h=u.length;c<h;++c)ne(i,u[c],o[c])}else{var d=u.indexOf(".");if(d!==-1){var v=u.substr(0,d),p=u.substr(d+1);if(p==="")o===void 0?m(i)&&!isNaN(parseInt(v))?i.splice(v,1):delete i[v]:i[v]=o;else{var g=i[v];if(!g||!b(i,v)){if(o===void 0)return;g=i[v]={}}ne(g,p,o)}}else o===void 0?m(i)&&!isNaN(parseInt(u))?i.splice(u,1):delete i[u]:i[u]=o}}function bn(i,u){typeof u=="string"?ne(i,u,void 0):"length"in u&&[].map.call(u,function(o){ne(i,o,void 0)})}function Ln(i){var u={};for(var o in i)b(i,o)&&(u[o]=i[o]);return u}var Xa=[].concat;function $a(i){return Xa.apply([],i)}var Dn="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat($a([8,16,32,64].map(function(i){return["Int","Uint","Float"].map(function(u){return u+i+"Array"})}))).filter(function(i){return s[i]}),ee=new Set(Dn.map(function(i){return s[i]}));function pe(i){var u={};for(var o in i)if(b(i,o)){var c=i[o];u[o]=!c||typeof c!="object"||ee.has(c.constructor)?c:pe(c)}return u}var he=null;function xe(i){he=new WeakMap;var u=He(i);return he=null,u}function He(i){if(!i||typeof i!="object")return i;var u=he.get(i);if(u)return u;if(m(i)){u=[],he.set(i,u);for(var o=0,c=i.length;o<c;++o)u.push(He(i[o]))}else if(ee.has(i.constructor))u=i;else{var h=T(i);u=h===Object.prototype?{}:Object.create(h),he.set(i,u);for(var d in i)b(i,d)&&(u[d]=He(i[d]))}return u}var Yt={}.toString;function St(i){return Yt.call(i).slice(8,-1)}var Nn=typeof Symbol<"u"?Symbol.iterator:"@@iterator",ft=typeof Nn=="symbol"?function(i){var u;return i!=null&&(u=i[Nn])&&u.apply(i)}:function(){return null};function Mn(i,u){var o=i.indexOf(u);return o>=0&&i.splice(o,1),o>=0}var de={};function Ce(i){var u,o,c,h;if(arguments.length===1){if(m(i))return i.slice();if(this===de&&typeof i=="string")return[i];if(h=ft(i)){for(o=[];c=h.next(),!c.done;)o.push(c.value);return o}if(i==null)return[i];if(u=i.length,typeof u=="number"){for(o=new Array(u);u--;)o[u]=i[u];return o}return[i]}for(u=arguments.length,o=new Array(u);u--;)o[u]=arguments[u];return o}var Kn=typeof Symbol<"u"?function(i){return i[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},Lt=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Rl=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Bl=Lt.concat(Rl),ia={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ht(i,u){this.name=i,this.message=u}X(ht).from(Error).extend({toString:function(){return this.name+": "+this.message}});function jl(i,u){return i+". Errors: "+Object.keys(u).map(function(o){return u[o].toString()}).filter(function(o,c,h){return h.indexOf(o)===c}).join(`
`)}function eu(i,u,o,c){this.failures=u,this.failedKeys=c,this.successCount=o,this.message=jl(i,u)}X(eu).from(ht);function Ul(i,u){this.name="BulkError",this.failures=Object.keys(u).map(function(o){return u[o]}),this.failuresByPos=u,this.message=jl(i,this.failures)}X(Ul).from(ht);var po=Bl.reduce(function(i,u){return i[u]=u+"Error",i},{}),Ip=ht,oe=Bl.reduce(function(i,u){var o=u+"Error";function c(h,d){this.name=o,h?typeof h=="string"?(this.message="".concat(h).concat(d?`
 `+d:""),this.inner=d||null):typeof h=="object"&&(this.message="".concat(h.name," ").concat(h.message),this.inner=h):(this.message=ia[u]||o,this.inner=null)}return X(c).from(Ip),i[u]=c,i},{});oe.Syntax=SyntaxError,oe.Type=TypeError,oe.Range=RangeError;var Eh=Rl.reduce(function(i,u){return i[u+"Error"]=oe[u],i},{});function Pp(i,u){if(!i||i instanceof ht||i instanceof TypeError||i instanceof SyntaxError||!i.name||!Eh[i.name])return i;var o=new Eh[i.name](u||i.message,i);return"stack"in i&&q(o,"stack",{get:function(){return this.inner.stack}}),o}var nu=Bl.reduce(function(i,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(i[u+"Error"]=oe[u]),i},{});nu.ModifyError=eu,nu.DexieError=ht,nu.BulkError=Ul;function je(){}function Yr(i){return i}function Jp(i,u){return i==null||i===Yr?u:function(o){return u(i(o))}}function Ia(i,u){return function(){i.apply(this,arguments),u.apply(this,arguments)}}function Fp(i,u){return i===je?u:function(){var o=i.apply(this,arguments);o!==void 0&&(arguments[0]=o);var c=this.onsuccess,h=this.onerror;this.onsuccess=null,this.onerror=null;var d=u.apply(this,arguments);return c&&(this.onsuccess=this.onsuccess?Ia(c,this.onsuccess):c),h&&(this.onerror=this.onerror?Ia(h,this.onerror):h),d!==void 0?d:o}}function Wp(i,u){return i===je?u:function(){i.apply(this,arguments);var o=this.onsuccess,c=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),o&&(this.onsuccess=this.onsuccess?Ia(o,this.onsuccess):o),c&&(this.onerror=this.onerror?Ia(c,this.onerror):c)}}function eg(i,u){return i===je?u:function(){var o=i.apply(this,arguments),c=arguments[0];y(c,o);var h=this.onsuccess,d=this.onerror;this.onsuccess=null,this.onerror=null;var v=u.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Ia(h,this.onsuccess):h),d&&(this.onerror=this.onerror?Ia(d,this.onerror):d),o===void 0?v===void 0?void 0:v:y(o,v)}}function ng(i,u){return i===je?u:function(){return u.apply(this,arguments)===!1?!1:i.apply(this,arguments)}}function go(i,u){return i===je?u:function(){var o=i.apply(this,arguments);if(o&&typeof o.then=="function"){for(var c=this,h=arguments.length,d=new Array(h);h--;)d[h]=arguments[h];return o.then(function(){return u.apply(c,d)})}return u.apply(this,arguments)}}var wt=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Sh(i,u){wt=i}var Lr={},wh=100,bo=typeof Promise>"u"?[]:function(){var i=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[i,T(i),i];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,T(u),i]}(),Th=bo[0],_h=bo[1],tg=bo[2],ag=_h&&_h.then,Pa=Th&&Th.constructor,Eo=!!tg;function lg(){queueMicrotask(ig)}var Kr=function(i,u){Gr.push([i,u]),tu&&(lg(),tu=!1)},So=!0,tu=!0,Ja=[],au=[],wo=Yr,Kt={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:je,pgp:!1,env:{},finalize:je},ie=Kt,Gr=[],Fa=0,lu=[];function F(i){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=ie;if(typeof i!="function"){if(i!==Lr)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&_o(this,this._value);return}this._state=null,this._value=null,++u.ref,Ch(this,i)}var To={get:function(){var i=ie,u=su;function o(c,h){var d=this,v=!i.global&&(i!==ie||u!==su),p=v&&!sa(),g=new F(function(C,O){zo(d,new zh(Ah(c,i,v,p),Ah(h,i,v,p),C,O,i))});return this._consoleTask&&(g._consoleTask=this._consoleTask),g}return o.prototype=Lr,o},set:function(i){q(this,"then",i&&i.prototype===Lr?To:{get:function(){return i},set:To.set})}};z(F.prototype,{then:To,_then:function(i,u){zo(this,new zh(null,null,i,u,ie))},catch:function(i){if(arguments.length===1)return this.then(null,i);var u=arguments[0],o=arguments[1];return typeof u=="function"?this.then(null,function(c){return c instanceof u?o(c):ru(c)}):this.then(null,function(c){return c&&c.name===u?o(c):ru(c)})},finally:function(i){return this.then(function(u){return F.resolve(i()).then(function(){return u})},function(u){return F.resolve(i()).then(function(){return ru(u)})})},timeout:function(i,u){var o=this;return i<1/0?new F(function(c,h){var d=setTimeout(function(){return h(new oe.Timeout(u))},i);o.then(c,h).finally(clearTimeout.bind(null,d))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&q(F.prototype,Symbol.toStringTag,"Dexie.Promise"),Kt.env=Oh();function zh(i,u,o,c,h){this.onFulfilled=typeof i=="function"?i:null,this.onRejected=typeof u=="function"?u:null,this.resolve=o,this.reject=c,this.psd=h}z(F,{all:function(){var i=Ce.apply(null,arguments).map(ou);return new F(function(u,o){i.length===0&&u([]);var c=i.length;i.forEach(function(h,d){return F.resolve(h).then(function(v){i[d]=v,--c||u(i)},o)})})},resolve:function(i){if(i instanceof F)return i;if(i&&typeof i.then=="function")return new F(function(o,c){i.then(o,c)});var u=new F(Lr,!0,i);return u},reject:ru,race:function(){var i=Ce.apply(null,arguments).map(ou);return new F(function(u,o){i.map(function(c){return F.resolve(c).then(u,o)})})},PSD:{get:function(){return ie},set:function(i){return ie=i}},totalEchoes:{get:function(){return su}},newPSD:ua,usePSD:Wa,scheduler:{get:function(){return Kr},set:function(i){Kr=i}},rejectionMapper:{get:function(){return wo},set:function(i){wo=i}},follow:function(i,u){return new F(function(o,c){return ua(function(h,d){var v=ie;v.unhandleds=[],v.onunhandled=d,v.finalize=Ia(function(){var p=this;ug(function(){p.unhandleds.length===0?h():d(p.unhandleds[0])})},v.finalize),i()},u,o,c)})}}),Pa&&(Pa.allSettled&&q(F,"allSettled",function(){var i=Ce.apply(null,arguments).map(ou);return new F(function(u){i.length===0&&u([]);var o=i.length,c=new Array(o);i.forEach(function(h,d){return F.resolve(h).then(function(v){return c[d]={status:"fulfilled",value:v}},function(v){return c[d]={status:"rejected",reason:v}}).then(function(){return--o||u(c)})})})}),Pa.any&&typeof AggregateError<"u"&&q(F,"any",function(){var i=Ce.apply(null,arguments).map(ou);return new F(function(u,o){i.length===0&&o(new AggregateError([]));var c=i.length,h=new Array(c);i.forEach(function(d,v){return F.resolve(d).then(function(p){return u(p)},function(p){h[v]=p,--c||o(new AggregateError(h))})})})}),Pa.withResolvers&&(F.withResolvers=Pa.withResolvers));function Ch(i,u){try{u(function(o){if(i._state===null){if(o===i)throw new TypeError("A promise cannot be resolved with itself.");var c=i._lib&&Hl();o&&typeof o.then=="function"?Ch(i,function(h,d){o instanceof F?o._then(h,d):o.then(h,d)}):(i._state=!0,i._value=o,xh(i)),c&&ql()}},_o.bind(null,i))}catch(o){_o(i,o)}}function _o(i,u){if(au.push(u),i._state===null){var o=i._lib&&Hl();u=wo(u),i._state=!1,i._value=u,sg(i),xh(i),o&&ql()}}function xh(i){var u=i._listeners;i._listeners=[];for(var o=0,c=u.length;o<c;++o)zo(i,u[o]);var h=i._PSD;--h.ref||h.finalize(),Fa===0&&(++Fa,Kr(function(){--Fa===0&&Co()},[]))}function zo(i,u){if(i._state===null){i._listeners.push(u);return}var o=i._state?u.onFulfilled:u.onRejected;if(o===null)return(i._state?u.resolve:u.reject)(i._value);++u.psd.ref,++Fa,Kr(rg,[o,i,u])}function rg(i,u,o){try{var c,h=u._value;!u._state&&au.length&&(au=[]),c=wt&&u._consoleTask?u._consoleTask.run(function(){return i(h)}):i(h),!u._state&&au.indexOf(h)===-1&&og(u),o.resolve(c)}catch(d){o.reject(d)}finally{--Fa===0&&Co(),--o.psd.ref||o.psd.finalize()}}function ig(){Wa(Kt,function(){Hl()&&ql()})}function Hl(){var i=So;return So=!1,tu=!1,i}function ql(){var i,u,o;do for(;Gr.length>0;)for(i=Gr,Gr=[],o=i.length,u=0;u<o;++u){var c=i[u];c[0].apply(null,c[1])}while(Gr.length>0);So=!0,tu=!0}function Co(){var i=Ja;Ja=[],i.forEach(function(c){c._PSD.onunhandled.call(null,c._value,c)});for(var u=lu.slice(0),o=u.length;o;)u[--o]()}function ug(i){function u(){i(),lu.splice(lu.indexOf(u),1)}lu.push(u),++Fa,Kr(function(){--Fa===0&&Co()},[])}function sg(i){Ja.some(function(u){return u._value===i._value})||Ja.push(i)}function og(i){for(var u=Ja.length;u;)if(Ja[--u]._value===i._value){Ja.splice(u,1);return}}function ru(i){return new F(Lr,!1,i)}function Ze(i,u){var o=ie;return function(){var c=Hl(),h=ie;try{return oa(o,!0),i.apply(this,arguments)}catch(d){u&&u(d)}finally{oa(h,!1),c&&ql()}}}var rn={awaits:0,echoes:0,id:0},cg=0,iu=[],uu=0,su=0,fg=0;function ua(i,u,o,c){var h=ie,d=Object.create(h);d.parent=h,d.ref=0,d.global=!1,d.id=++fg,Kt.env,d.env=Eo?{Promise:F,PromiseProp:{value:F,configurable:!0,writable:!0},all:F.all,race:F.race,allSettled:F.allSettled,any:F.any,resolve:F.resolve,reject:F.reject}:{},u&&y(d,u),++h.ref,d.finalize=function(){--this.parent.ref||this.parent.finalize()};var v=Wa(d,i,o,c);return d.ref===0&&d.finalize(),v}function Yl(){return rn.id||(rn.id=++cg),++rn.awaits,rn.echoes+=wh,rn.id}function sa(){return rn.awaits?(--rn.awaits===0&&(rn.id=0),rn.echoes=rn.awaits*wh,!0):!1}(""+ag).indexOf("[native code]")===-1&&(Yl=sa=je);function ou(i){return rn.echoes&&i&&i.constructor===Pa?(Yl(),i.then(function(u){return sa(),u},function(u){return sa(),Pe(u)})):i}function hg(i){++su,(!rn.echoes||--rn.echoes===0)&&(rn.echoes=rn.awaits=rn.id=0),iu.push(ie),oa(i,!0)}function dg(){var i=iu[iu.length-1];iu.pop(),oa(i,!1)}function oa(i,u){var o=ie;if((u?rn.echoes&&(!uu++||i!==ie):uu&&(!--uu||i!==ie))&&queueMicrotask(u?hg.bind(null,i):dg),i!==ie&&(ie=i,o===Kt&&(Kt.env=Oh()),Eo)){var c=Kt.env.Promise,h=i.env;(o.global||i.global)&&(Object.defineProperty(s,"Promise",h.PromiseProp),c.all=h.all,c.race=h.race,c.resolve=h.resolve,c.reject=h.reject,h.allSettled&&(c.allSettled=h.allSettled),h.any&&(c.any=h.any))}}function Oh(){var i=s.Promise;return Eo?{Promise:i,PromiseProp:Object.getOwnPropertyDescriptor(s,"Promise"),all:i.all,race:i.race,allSettled:i.allSettled,any:i.any,resolve:i.resolve,reject:i.reject}:{}}function Wa(i,u,o,c,h){var d=ie;try{return oa(i,!0),u(o,c,h)}finally{oa(d,!1)}}function Ah(i,u,o,c){return typeof i!="function"?i:function(){var h=ie;o&&Yl(),oa(u,!0);try{return i.apply(this,arguments)}finally{oa(h,!1),c&&queueMicrotask(sa)}}}function xo(i){Promise===Pa&&rn.echoes===0?uu===0?i():enqueueNativeMicroTask(i):setTimeout(i,0)}var Pe=F.reject;function Oo(i,u,o,c){if(!i.idbdb||!i._state.openComplete&&!ie.letThrough&&!i._vip){if(i._state.openComplete)return Pe(new oe.DatabaseClosed(i._state.dbOpenError));if(!i._state.isBeingOpened){if(!i._state.autoOpen)return Pe(new oe.DatabaseClosed);i.open().catch(je)}return i._state.dbReadyPromise.then(function(){return Oo(i,u,o,c)})}else{var h=i._createTransaction(u,o,i._dbSchema);try{h.create(),i._state.PR1398_maxLoop=3}catch(d){return d.name===po.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return Oo(i,u,o,c)})):Pe(d)}return h._promise(u,function(d,v){return ua(function(){return ie.trans=h,c(d,v,h)})}).then(function(d){if(u==="readwrite")try{h.idbtrans.commit()}catch{}return u==="readonly"?d:h._completion.then(function(){return d})})}}var Dh="4.4.7",el="￿",Ao=-1/0,Gt="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",Nh="String expected.",Mh=1e3,cu="__dbnames",Do="readonly",No="readwrite";function nl(i,u){return i?u?function(){return i.apply(this,arguments)&&u.apply(this,arguments)}:i:u}var Rh={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function fu(i){return typeof i=="string"&&!/\./.test(i)?function(u){return u[i]===void 0&&i in u&&(u=xe(u),delete u[i]),u}:function(u){return u}}function Bh(){throw oe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function ze(i,u){try{var o=jh(i),c=jh(u);if(o!==c)return o==="Array"?1:c==="Array"?-1:o==="binary"?1:c==="binary"?-1:o==="string"?1:c==="string"?-1:o==="Date"?1:c!=="Date"?NaN:-1;switch(o){case"number":case"Date":case"string":return i>u?1:i<u?-1:0;case"binary":return vg(Uh(i),Uh(u));case"Array":return mg(i,u)}}catch{}return NaN}function mg(i,u){for(var o=i.length,c=u.length,h=o<c?o:c,d=0;d<h;++d){var v=ze(i[d],u[d]);if(v!==0)return v}return o===c?0:o<c?-1:1}function vg(i,u){for(var o=i.length,c=u.length,h=o<c?o:c,d=0;d<h;++d)if(i[d]!==u[d])return i[d]<u[d]?-1:1;return o===c?0:o<c?-1:1}function jh(i){var u=typeof i;if(u!=="object")return u;if(ArrayBuffer.isView(i))return"binary";var o=St(i);return o==="ArrayBuffer"?"binary":o}function Uh(i){return i instanceof Uint8Array?i:ArrayBuffer.isView(i)?new Uint8Array(i.buffer,i.byteOffset,i.byteLength):new Uint8Array(i)}function hu(i,u,o){var c=i.schema.yProps;return c?(u&&o.numFailures>0&&(u=u.filter(function(h,d){return!o.failures[d]})),Promise.all(c.map(function(h){var d=h.updatesTable;return u?i.db.table(d).where("k").anyOf(u).delete():i.db.table(d).clear()})).then(function(){return o})):o}var Qr=function(){function i(u){this["@@propmod"]=u}return i.prototype.execute=function(u){var o,c=this["@@propmod"];if(c.add!==void 0){var h=c.add;if(m(h))return r(r([],m(u)?u:[],!0),h).sort();if(typeof h=="number")return(Number(u)||0)+h;if(typeof h=="bigint")try{return BigInt(u)+h}catch{return BigInt(0)+h}throw new TypeError("Invalid term ".concat(h))}if(c.remove!==void 0){var d=c.remove;if(m(d))return m(u)?u.filter(function(p){return!d.includes(p)}).sort():[];if(typeof d=="number")return Number(u)-d;if(typeof d=="bigint")try{return BigInt(u)-d}catch{return BigInt(0)-d}throw new TypeError("Invalid subtrahend ".concat(d))}var v=(o=c.replacePrefix)===null||o===void 0?void 0:o[0];return v&&typeof u=="string"&&u.startsWith(v)?c.replacePrefix[1]+u.substring(v.length):u},i}();function Hh(i,u){for(var o=f(u),c=o.length,h=!1,d=0;d<c;++d){var v=o[d],p=u[v],g=we(i,v);p instanceof Qr?(ne(i,v,p.execute(g)),h=!0):g!==p&&(ne(i,v,p),h=!0)}return h}var qh=function(){function i(){}return i.prototype._trans=function(u,o,c){var h=this._tx||ie.trans,d=this.name,v=wt&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function p(O,N,B){if(!B.schema[d])throw new oe.NotFound("Table "+d+" not part of transaction");return o(B.idbtrans,B)}var g=Hl();try{var C=h&&h.db._novip===this.db._novip?h===ie.trans?h._promise(u,p,c):ua(function(){return h._promise(u,p,c)},{trans:h,transless:ie.transless||ie}):Oo(this.db,u,[this.name],p);return v&&(C._consoleTask=v,C=C.catch(function(O){return console.trace(O),Pe(O)})),C}finally{g&&ql()}},i.prototype.get=function(u,o){var c=this;return u&&u.constructor===Object?this.where(u).first(o):u==null?Pe(new oe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(h){return c.core.get({trans:h,key:u}).then(function(d){return c.hook.reading.fire(d)})}).then(o)},i.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(m(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var o=f(u);if(o.length===1)return this.where(o[0]).equals(u[o[0]]);var c=this.schema.indexes.concat(this.schema.primKey).filter(function(O){if(O.compound&&o.every(function(B){return O.keyPath.indexOf(B)>=0})){for(var N=0;N<o.length;++N)if(o.indexOf(O.keyPath[N])===-1)return!1;return!0}return!1}).sort(function(O,N){return O.keyPath.length-N.keyPath.length})[0];if(c&&this.db._maxKey!==el){var h=c.keyPath.slice(0,o.length);return this.where(h).equals(h.map(function(O){return u[O]}))}!c&&wt&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(o.join("+"),"]"));var d=this.schema.idxByName;function v(O,N){return ze(O,N)===0}var p=o.reduce(function(O,N){var B=O[0],K=O[1],A=d[N],D=u[N];return[B||A,B||!A?nl(K,A&&A.multi?function(U){var j=we(U,N);return m(j)&&j.some(function(Q){return v(D,Q)})}:function(U){return v(D,we(U,N))}):K]},[null,null]),g=p[0],C=p[1];return g?this.where(g.name).equals(u[g.keyPath]).filter(C):c?this.filter(C):this.where(o).equals("")},i.prototype.filter=function(u){return this.toCollection().and(u)},i.prototype.count=function(u){return this.toCollection().count(u)},i.prototype.offset=function(u){return this.toCollection().offset(u)},i.prototype.limit=function(u){return this.toCollection().limit(u)},i.prototype.each=function(u){return this.toCollection().each(u)},i.prototype.toArray=function(u){return this.toCollection().toArray(u)},i.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},i.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,m(u)?"[".concat(u.join("+"),"]"):u))},i.prototype.reverse=function(){return this.toCollection().reverse()},i.prototype.mapToClass=function(u){var o=this,c=o.db,h=o.name;this.schema.mappedClass=u,u.prototype instanceof Bh&&(u=function(g){a(C,g);function C(){return g!==null&&g.apply(this,arguments)||this}return Object.defineProperty(C.prototype,"db",{get:function(){return c},enumerable:!1,configurable:!0}),C.prototype.table=function(){return h},C}(u));for(var d=new Set,v=u.prototype;v;v=T(v))Object.getOwnPropertyNames(v).forEach(function(g){return d.add(g)});var p=function(g){if(!g)return g;var C=Object.create(u.prototype);for(var O in g)if(!d.has(O))try{C[O]=g[O]}catch{}return C};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=p,this.hook("reading",p),u},i.prototype.defineClass=function(){function u(o){y(this,o)}return this.mapToClass(u)},i.prototype.add=function(u,o){var c=this,h=this.schema.primKey,d=h.auto,v=h.keyPath,p=u;return v&&d&&(p=fu(v)(u)),this._trans("readwrite",function(g){return c.core.mutate({trans:g,type:"add",keys:o!=null?[o]:null,values:[p]})}).then(function(g){return g.numFailures?F.reject(g.failures[0]):g.lastResult}).then(function(g){if(v)try{ne(u,v,g)}catch{}return g})},i.prototype.upsert=function(u,o){var c=this,h=this.schema.primKey.keyPath;return this._trans("readwrite",function(d){return c.core.get({trans:d,key:u}).then(function(v){var p=v??{};return Hh(p,o),h&&ne(p,h,u),c.core.mutate({trans:d,type:"put",values:[p],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[o]}}).then(function(g){return g.numFailures?F.reject(g.failures[0]):!!v})})})},i.prototype.update=function(u,o){if(typeof u=="object"&&!m(u)){var c=we(u,this.schema.primKey.keyPath);return c===void 0?Pe(new oe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(c).modify(o)}else return this.where(":id").equals(u).modify(o)},i.prototype.put=function(u,o){var c=this,h=this.schema.primKey,d=h.auto,v=h.keyPath,p=u;return v&&d&&(p=fu(v)(u)),this._trans("readwrite",function(g){return c.core.mutate({trans:g,type:"put",values:[p],keys:o!=null?[o]:null})}).then(function(g){return g.numFailures?F.reject(g.failures[0]):g.lastResult}).then(function(g){if(v)try{ne(u,v,g)}catch{}return g})},i.prototype.delete=function(u){var o=this;return this._trans("readwrite",function(c){return o.core.mutate({trans:c,type:"delete",keys:[u]}).then(function(h){return hu(o,[u],h)}).then(function(h){return h.numFailures?F.reject(h.failures[0]):void 0})})},i.prototype.clear=function(){var u=this;return this._trans("readwrite",function(o){return u.core.mutate({trans:o,type:"deleteRange",range:Rh}).then(function(c){return hu(u,null,c)})}).then(function(o){return o.numFailures?F.reject(o.failures[0]):void 0})},i.prototype.bulkGet=function(u){var o=this;return this._trans("readonly",function(c){return o.core.getMany({keys:u,trans:c}).then(function(h){return h.map(function(d){return o.hook.reading.fire(d)})})})},i.prototype.bulkAdd=function(u,o,c){var h=this,d=Array.isArray(o)?o:void 0;c=c||(d?void 0:o);var v=c?c.allKeys:void 0;return this._trans("readwrite",function(p){var g=h.schema.primKey,C=g.auto,O=g.keyPath;if(O&&d)throw new oe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(d&&d.length!==u.length)throw new oe.InvalidArgument("Arguments objects and keys must have the same length");var N=u.length,B=O&&C?u.map(fu(O)):u;return h.core.mutate({trans:p,type:"add",keys:d,values:B,wantResults:v}).then(function(K){var A=K.numFailures,D=K.results,U=K.lastResult,j=K.failures,Q=v?D:U;if(A===0)return Q;throw new Ul("".concat(h.name,".bulkAdd(): ").concat(A," of ").concat(N," operations failed"),j)})})},i.prototype.bulkPut=function(u,o,c){var h=this,d=Array.isArray(o)?o:void 0;c=c||(d?void 0:o);var v=c?c.allKeys:void 0;return this._trans("readwrite",function(p){var g=h.schema.primKey,C=g.auto,O=g.keyPath;if(O&&d)throw new oe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(d&&d.length!==u.length)throw new oe.InvalidArgument("Arguments objects and keys must have the same length");var N=u.length,B=O&&C?u.map(fu(O)):u;return h.core.mutate({trans:p,type:"put",keys:d,values:B,wantResults:v}).then(function(K){var A=K.numFailures,D=K.results,U=K.lastResult,j=K.failures,Q=v?D:U;if(A===0)return Q;throw new Ul("".concat(h.name,".bulkPut(): ").concat(A," of ").concat(N," operations failed"),j)})})},i.prototype.bulkUpdate=function(u){var o=this,c=u.map(function(v){return v.key}),h=u.map(function(v){return v.changes}),d=[];return this._trans("readwrite",function(v){var p=o.core;return p.getMany({trans:v,keys:c,cache:"clone"}).then(function(g){var C=p.schema.primaryKey,O=C.outbound,N=C.extractKey,B=[],K=[];u.forEach(function(D,U){var j=D.key,Q=D.changes,G=g[U];if(G){for(var H=0,L=Object.keys(Q);H<L.length;H++){var J=L[H];ne(G,J,Q[J])}if(!O&&ze(N(G),j)!==0)throw new oe.Constraint("Cannot update primary key in bulkUpdate()");d.push(U),B.push(j),K.push(G)}});var A=B.length;return p.mutate({trans:v,type:"put",keys:B,values:K,updates:{keys:c,changeSpecs:h}}).then(function(D){var U=D.numFailures,j=D.failures;if(U===0)return A;for(var Q=0,G=Object.keys(j);Q<G.length;Q++){var H=G[Q],L=d[Number(H)];if(L!=null){var J=j[H];delete j[H],j[L]=J}}throw new Ul("".concat(o.name,".bulkUpdate(): ").concat(U," of ").concat(A," operations failed"),j)})})})},i.prototype.bulkDelete=function(u){var o=this,c=u.length;return this._trans("readwrite",function(h){return o.core.mutate({trans:h,type:"delete",keys:u}).then(function(d){return hu(o,u,d)})}).then(function(h){var d=h.numFailures,v=h.lastResult,p=h.failures;if(d===0)return v;throw new Ul("".concat(o.name,".bulkDelete(): ").concat(d," of ").concat(c," operations failed"),p)})},i}();function Vr(i){var u={},o=function(p,g){if(g){for(var C=arguments.length,O=new Array(C-1);--C;)O[C-1]=arguments[C];return u[p].subscribe.apply(null,O),i}else if(typeof p=="string")return u[p]};o.addEventType=d;for(var c=1,h=arguments.length;c<h;++c)d(arguments[c]);return o;function d(p,g,C){if(typeof p=="object")return v(p);g||(g=ng),C||(C=je);var O={subscribers:[],fire:C,subscribe:function(N){O.subscribers.indexOf(N)===-1&&(O.subscribers.push(N),O.fire=g(O.fire,N))},unsubscribe:function(N){O.subscribers=O.subscribers.filter(function(B){return B!==N}),O.fire=O.subscribers.reduce(g,C)}};return u[p]=o[p]=O,O}function v(p){f(p).forEach(function(g){var C=p[g];if(m(C))d(g,p[g][0],p[g][1]);else if(C==="asap")var O=d(g,Yr,function(){for(var B=arguments.length,K=new Array(B);B--;)K[B]=arguments[B];O.subscribers.forEach(function(A){W(function(){A.apply(null,K)})})});else throw new oe.InvalidArgument("Invalid event config")})}}function Zr(i,u){return X(u).from({prototype:i}),u}function yg(i){return Zr(qh.prototype,function(o,c,h){this.db=i,this._tx=h,this.name=o,this.schema=c,this.hook=i._allTables[o]?i._allTables[o].hook:Vr(null,{creating:[Fp,je],reading:[Jp,Yr],updating:[eg,je],deleting:[Wp,je]})})}function Ll(i,u){return!(i.filter||i.algorithm||i.or)&&(u?i.justLimit:!i.replayFilter)}function Mo(i,u){i.filter=nl(i.filter,u)}function Ro(i,u,o){var c=i.replayFilter;i.replayFilter=c?function(){return nl(c(),u())}:u,i.justLimit=o&&!c}function pg(i,u){i.isMatch=nl(i.isMatch,u)}function du(i,u){if(i.isPrimKey)return u.primaryKey;var o=u.getIndexByKeyPath(i.index);if(!o)throw new oe.Schema("KeyPath "+i.index+" on object store "+u.name+" is not indexed");return o}function Yh(i,u,o){var c=du(i,u.schema);return u.openCursor({trans:o,values:!i.keysOnly,reverse:i.dir==="prev",unique:!!i.unique,query:{index:c,range:i.range}})}function mu(i,u,o,c){var h=i.replayFilter?nl(i.filter,i.replayFilter()):i.filter;if(i.or){var d={},v=function(p,g,C){if(!h||h(g,C,function(B){return g.stop(B)},function(B){return g.fail(B)})){var O=g.primaryKey,N=""+O;N==="[object ArrayBuffer]"&&(N=""+new Uint8Array(O)),b(d,N)||(d[N]=!0,u(p,g,C))}};return Promise.all([i.or._iterate(v,o),Lh(Yh(i,c,o),i.algorithm,v,!i.keysOnly&&i.valueMapper)])}else return Lh(Yh(i,c,o),nl(i.algorithm,h),u,!i.keysOnly&&i.valueMapper)}function Lh(i,u,o,c){var h=c?function(v,p,g){return o(c(v),p,g)}:o,d=Ze(h);return i.then(function(v){if(v)return v.start(function(){var p=function(){return v.continue()};(!u||u(v,function(g){return p=g},function(g){v.stop(g),p=je},function(g){v.fail(g),p=je}))&&d(v.value,v,function(g){return p=g}),p()})})}var gg=function(){function i(){}return i.prototype._read=function(u,o){var c=this._ctx;return c.error?c.table._trans(null,Pe.bind(null,c.error)):c.table._trans("readonly",u).then(o)},i.prototype._write=function(u){var o=this._ctx;return o.error?o.table._trans(null,Pe.bind(null,o.error)):o.table._trans("readwrite",u,"locked")},i.prototype._addAlgorithm=function(u){var o=this._ctx;o.algorithm=nl(o.algorithm,u)},i.prototype._iterate=function(u,o){return mu(this._ctx,u,o,this._ctx.table.core)},i.prototype.clone=function(u){var o=Object.create(this.constructor.prototype),c=Object.create(this._ctx);return u&&y(c,u),o._ctx=c,o},i.prototype.raw=function(){return this._ctx.valueMapper=null,this},i.prototype.each=function(u){var o=this._ctx;return this._read(function(c){return mu(o,u,c,o.table.core)})},i.prototype.count=function(u){var o=this;return this._read(function(c){var h=o._ctx,d=h.table.core;if(Ll(h,!0))return d.count({trans:c,query:{index:du(h,d.schema),range:h.range}}).then(function(p){return Math.min(p,h.limit)});var v=0;return mu(h,function(){return++v,!1},c,d).then(function(){return v})}).then(u)},i.prototype.sortBy=function(u,o){var c=u.split(".").reverse(),h=c[0],d=c.length-1;function v(C,O){return O?v(C[c[O]],O-1):C[h]}var p=this._ctx.dir==="next"?1:-1;function g(C,O){var N=v(C,d),B=v(O,d);return ze(N,B)*p}return this.toArray(function(C){return C.slice().sort(g)}).then(o)},i.prototype.toArray=function(u){var o=this;return this._read(function(c){var h=o._ctx;if(Ll(h,!0)&&h.limit>0){var d=h.valueMapper,v=du(h,h.table.core.schema);return h.table.core.query({trans:c,limit:h.limit,values:!0,direction:h.dir==="prev"?"prev":void 0,query:{index:v,range:h.range}}).then(function(g){var C=g.result;return d?C.map(d):C})}else{var p=[];return mu(h,function(g){return p.push(g)},c,h.table.core).then(function(){return p})}},u)},i.prototype.offset=function(u){var o=this._ctx;return u<=0?this:(o.offset+=u,Ll(o)?Ro(o,function(){var c=u;return function(h,d){return c===0?!0:c===1?(--c,!1):(d(function(){h.advance(c),c=0}),!1)}}):Ro(o,function(){var c=u;return function(){return--c<0}}),this)},i.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),Ro(this._ctx,function(){var o=u;return function(c,h,d){return--o<=0&&h(d),o>=0}},!0),this},i.prototype.until=function(u,o){return Mo(this._ctx,function(c,h,d){return u(c.value)?(h(d),o):!0}),this},i.prototype.first=function(u){return this.limit(1).toArray(function(o){return o[0]}).then(u)},i.prototype.last=function(u){return this.reverse().first(u)},i.prototype.filter=function(u){return Mo(this._ctx,function(o){return u(o.value)}),pg(this._ctx,u),this},i.prototype.and=function(u){return this.filter(u)},i.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},i.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},i.prototype.desc=function(){return this.reverse()},i.prototype.eachKey=function(u){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(c,h){u(h.key,h)})},i.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},i.prototype.eachPrimaryKey=function(u){var o=this._ctx;return o.keysOnly=!o.isMatch,this.each(function(c,h){u(h.primaryKey,h)})},i.prototype.keys=function(u){var o=this._ctx;o.keysOnly=!o.isMatch;var c=[];return this.each(function(h,d){c.push(d.key)}).then(function(){return c}).then(u)},i.prototype.primaryKeys=function(u){var o=this._ctx;if(Ll(o,!0)&&o.limit>0)return this._read(function(h){var d=du(o,o.table.core.schema);return o.table.core.query({trans:h,values:!1,limit:o.limit,direction:o.dir==="prev"?"prev":void 0,query:{index:d,range:o.range}})}).then(function(h){var d=h.result;return d}).then(u);o.keysOnly=!o.isMatch;var c=[];return this.each(function(h,d){c.push(d.primaryKey)}).then(function(){return c}).then(u)},i.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},i.prototype.firstKey=function(u){return this.limit(1).keys(function(o){return o[0]}).then(u)},i.prototype.lastKey=function(u){return this.reverse().firstKey(u)},i.prototype.distinct=function(){var u=this._ctx,o=u.index&&u.table.schema.idxByName[u.index];if(!o||!o.multi)return this;var c={};return Mo(this._ctx,function(h){var d=h.primaryKey.toString(),v=b(c,d);return c[d]=!0,!v}),this},i.prototype.modify=function(u){var o=this,c=this._ctx;return this._write(function(h){var d;typeof u=="function"?d=u:d=function(j){return Hh(j,u)};var v=c.table.core,p=v.schema.primaryKey,g=p.outbound,C=p.extractKey,O=200,N=o.db._options.modifyChunkSize;N&&(typeof N=="object"?O=N[v.name]||N["*"]||200:O=N);var B=[],K=0,A=[],D=function(j,Q){var G=Q.failures,H=Q.numFailures;K+=j-H;for(var L=0,J=f(G);L<J.length;L++){var I=J[L];B.push(G[I])}},U=u===Kh;return o.clone().primaryKeys().then(function(j){var Q=Ll(c)&&c.limit===1/0&&(typeof u!="function"||U)&&{index:c.index,range:c.range},G=function(H){var L=Math.min(O,j.length-H),J=j.slice(H,H+L);return(U?Promise.resolve([]):v.getMany({trans:h,keys:J,cache:"immutable"})).then(function(I){var P=[],ae=[],Te=g?[]:null,ue=U?J:[];if(!U)for(var le=0;le<L;++le){var ce=I[le],me={value:xe(ce),primKey:j[H+le]};d.call(me,me.value,me)!==!1&&(me.value==null?ue.push(j[H+le]):!g&&ze(C(ce),C(me.value))!==0?(ue.push(j[H+le]),P.push(me.value)):(ae.push(me.value),g&&Te.push(j[H+le])))}return Promise.resolve(P.length>0&&v.mutate({trans:h,type:"add",values:P}).then(function(Le){for(var se in Le.failures)ue.splice(parseInt(se),1);D(P.length,Le)})).then(function(){return(ae.length>0||Q&&typeof u=="object")&&v.mutate({trans:h,type:"put",keys:Te,values:ae,criteria:Q,changeSpec:typeof u!="function"&&u,isAdditionalChunk:H>0}).then(function(Le){return D(ae.length,Le)})}).then(function(){return(ue.length>0||Q&&U)&&v.mutate({trans:h,type:"delete",keys:ue,criteria:Q,isAdditionalChunk:H>0}).then(function(Le){return hu(c.table,ue,Le)}).then(function(Le){return D(ue.length,Le)})}).then(function(){return j.length>H+L&&G(H+O)})})};return G(0).then(function(){if(B.length>0)throw new eu("Error modifying one or more objects",B,K,A);return j.length})})})},i.prototype.delete=function(){var u=this._ctx,o=u.range;return Ll(u)&&!u.table.schema.yProps&&(u.isPrimKey||o.type===3)?this._write(function(c){var h=u.table.core.schema.primaryKey,d=o;return u.table.core.count({trans:c,query:{index:h,range:d}}).then(function(v){return u.table.core.mutate({trans:c,type:"deleteRange",range:d}).then(function(p){var g=p.failures,C=p.numFailures;if(C)throw new eu("Could not delete some values",Object.keys(g).map(function(O){return g[O]}),v-C);return v-C})})}):this.modify(Kh)},i}(),Kh=function(i,u){return u.value=null};function bg(i){return Zr(gg.prototype,function(o,c){this.db=i;var h=Rh,d=null;if(c)try{h=c()}catch(C){d=C}var v=o._ctx,p=v.table,g=p.hook.reading.fire;this._ctx={table:p,index:v.index,isPrimKey:!v.index||p.schema.primKey.keyPath&&v.index===p.schema.primKey.name,range:h,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:d,or:v.or,valueMapper:g!==Yr?g:null}})}function Eg(i,u){return i<u?-1:i===u?0:1}function Sg(i,u){return i>u?-1:i===u?0:1}function Gn(i,u,o){var c=i instanceof Qh?new i.Collection(i):i;return c._ctx.error=o?new o(u):new TypeError(u),c}function Kl(i){var u=new i.Collection(i,function(){return Gh("")});return u._addAlgorithm(function(){return!1}),u}function wg(i){return i==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function Tg(i){return i==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function _g(i,u,o,c,h,d){for(var v=Math.min(i.length,c.length),p=-1,g=0;g<v;++g){var C=u[g];if(C!==c[g])return h(i[g],o[g])<0?i.substr(0,g)+o[g]+o.substr(g+1):h(i[g],c[g])<0?i.substr(0,g)+c[g]+o.substr(g+1):p>=0?i.substr(0,p)+u[p]+o.substr(p+1):null;h(i[g],C)<0&&(p=g)}return v<c.length&&d==="next"?i+o.substr(i.length):v<i.length&&d==="prev"?i.substr(0,o.length):p<0?null:i.substr(0,p)+c[p]+o.substr(p+1)}function vu(i,u,o,c){var h,d,v,p,g,C,O,N=o.length;if(!o.every(function(D){return typeof D=="string"}))return Gn(i,Nh);function B(D){h=wg(D),d=Tg(D),v=D==="next"?Eg:Sg;var U=o.map(function(j){return{lower:d(j),upper:h(j)}}).sort(function(j,Q){return v(j.lower,Q.lower)});p=U.map(function(j){return j.upper}),g=U.map(function(j){return j.lower}),C=D,O=D==="next"?"":c}B("next");var K=new i.Collection(i,function(){return ca(p[0],g[N-1]+c)});K._ondirectionchange=function(D){B(D)};var A=0;return K._addAlgorithm(function(D,U,j){var Q=D.key;if(typeof Q!="string")return!1;var G=d(Q);if(u(G,g,A))return!0;for(var H=null,L=A;L<N;++L){var J=_g(Q,G,p[L],g[L],v,C);J===null&&H===null?A=L+1:(H===null||v(H,J)>0)&&(H=J)}return U(H!==null?function(){D.continue(H+O)}:j),!1}),K}function ca(i,u,o,c){return{type:2,lower:i,upper:u,lowerOpen:o,upperOpen:c}}function Gh(i){return{type:1,lower:i,upper:i}}var Qh=function(){function i(){}return Object.defineProperty(i.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),i.prototype.between=function(u,o,c,h){c=c!==!1,h=h===!0;try{return this._cmp(u,o)>0||this._cmp(u,o)===0&&(c||h)&&!(c&&h)?Kl(this):new this.Collection(this,function(){return ca(u,o,!c,!h)})}catch{return Gn(this,Gt)}},i.prototype.equals=function(u){return u==null?Gn(this,Gt):new this.Collection(this,function(){return Gh(u)})},i.prototype.above=function(u){return u==null?Gn(this,Gt):new this.Collection(this,function(){return ca(u,void 0,!0)})},i.prototype.aboveOrEqual=function(u){return u==null?Gn(this,Gt):new this.Collection(this,function(){return ca(u,void 0,!1)})},i.prototype.below=function(u){return u==null?Gn(this,Gt):new this.Collection(this,function(){return ca(void 0,u,!1,!0)})},i.prototype.belowOrEqual=function(u){return u==null?Gn(this,Gt):new this.Collection(this,function(){return ca(void 0,u)})},i.prototype.startsWith=function(u){return typeof u!="string"?Gn(this,Nh):this.between(u,u+el,!0,!0)},i.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):vu(this,function(o,c){return o.indexOf(c[0])===0},[u],el)},i.prototype.equalsIgnoreCase=function(u){return vu(this,function(o,c){return o===c[0]},[u],"")},i.prototype.anyOfIgnoreCase=function(){var u=Ce.apply(de,arguments);return u.length===0?Kl(this):vu(this,function(o,c){return c.indexOf(o)!==-1},u,"")},i.prototype.startsWithAnyOfIgnoreCase=function(){var u=Ce.apply(de,arguments);return u.length===0?Kl(this):vu(this,function(o,c){return c.some(function(h){return o.indexOf(h)===0})},u,el)},i.prototype.anyOf=function(){var u=this,o=Ce.apply(de,arguments),c=this._cmp;try{o.sort(c)}catch{return Gn(this,Gt)}if(o.length===0)return Kl(this);var h=new this.Collection(this,function(){return ca(o[0],o[o.length-1])});h._ondirectionchange=function(v){c=v==="next"?u._ascending:u._descending,o.sort(c)};var d=0;return h._addAlgorithm(function(v,p,g){for(var C=v.key;c(C,o[d])>0;)if(++d,d===o.length)return p(g),!1;return c(C,o[d])===0?!0:(p(function(){v.continue(o[d])}),!1)}),h},i.prototype.notEqual=function(u){return this.inAnyRange([[Ao,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},i.prototype.noneOf=function(){var u=Ce.apply(de,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return Gn(this,Gt)}var o=u.reduce(function(c,h){return c?c.concat([[c[c.length-1][1],h]]):[[Ao,h]]},null);return o.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(o,{includeLowers:!1,includeUppers:!1})},i.prototype.inAnyRange=function(u,o){var c=this,h=this._cmp,d=this._ascending,v=this._descending,p=this._min,g=this._max;if(u.length===0)return Kl(this);if(!u.every(function(L){return L[0]!==void 0&&L[1]!==void 0&&d(L[0],L[1])<=0}))return Gn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",oe.InvalidArgument);var C=!o||o.includeLowers!==!1,O=o&&o.includeUppers===!0;function N(L,J){for(var I=0,P=L.length;I<P;++I){var ae=L[I];if(h(J[0],ae[1])<0&&h(J[1],ae[0])>0){ae[0]=p(ae[0],J[0]),ae[1]=g(ae[1],J[1]);break}}return I===P&&L.push(J),L}var B=d;function K(L,J){return B(L[0],J[0])}var A;try{A=u.reduce(N,[]),A.sort(K)}catch{return Gn(this,Gt)}var D=0,U=O?function(L){return d(L,A[D][1])>0}:function(L){return d(L,A[D][1])>=0},j=C?function(L){return v(L,A[D][0])>0}:function(L){return v(L,A[D][0])>=0};function Q(L){return!U(L)&&!j(L)}var G=U,H=new this.Collection(this,function(){return ca(A[0][0],A[A.length-1][1],!C,!O)});return H._ondirectionchange=function(L){L==="next"?(G=U,B=d):(G=j,B=v),A.sort(K)},H._addAlgorithm(function(L,J,I){for(var P=L.key;G(P);)if(++D,D===A.length)return J(I),!1;return Q(P)?!0:(c._cmp(P,A[D][1])===0||c._cmp(P,A[D][0])===0||J(function(){B===d?L.continue(A[D][0]):L.continue(A[D][1])}),!1)}),H},i.prototype.startsWithAnyOf=function(){var u=Ce.apply(de,arguments);return u.every(function(o){return typeof o=="string"})?u.length===0?Kl(this):this.inAnyRange(u.map(function(o){return[o,o+el]})):Gn(this,"startsWithAnyOf() only works with strings")},i}();function zg(i){return Zr(Qh.prototype,function(o,c,h){if(this.db=i,this._ctx={table:o,index:c===":id"?null:c,or:h},this._cmp=this._ascending=ze,this._descending=function(d,v){return ze(v,d)},this._max=function(d,v){return ze(d,v)>0?d:v},this._min=function(d,v){return ze(d,v)<0?d:v},this._IDBKeyRange=i._deps.IDBKeyRange,!this._IDBKeyRange)throw new oe.MissingAPI})}function dt(i){return Ze(function(u){return kr(u),i(u.target.error),!1})}function kr(i){i.stopPropagation&&i.stopPropagation(),i.preventDefault&&i.preventDefault()}var yu="storagemutated",Bo="x-storagemutated-1",fa=Vr(null,yu),Cg=function(){function i(){}return i.prototype._lock=function(){return re(!ie.global),++this._reculock,this._reculock===1&&!ie.global&&(ie.lockOwnerFor=this),this},i.prototype._unlock=function(){if(re(!ie.global),--this._reculock===0)for(ie.global||(ie.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Wa(u[1],u[0])}catch{}}return this},i.prototype._locked=function(){return this._reculock&&ie.lockOwnerFor!==this},i.prototype.create=function(u){var o=this;if(!this.mode)return this;var c=this.db.idbdb,h=this.db._state.dbOpenError;if(re(!this.idbtrans),!u&&!c)switch(h&&h.name){case"DatabaseClosedError":throw new oe.DatabaseClosed(h);case"MissingAPIError":throw new oe.MissingAPI(h.message,h);default:throw new oe.OpenFailed(h)}if(!this.active)throw new oe.TransactionInactive;return re(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):c.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=Ze(function(d){kr(d),o._reject(u.error)}),u.onabort=Ze(function(d){kr(d),o.active&&o._reject(new oe.Abort(u.error)),o.active=!1,o.on("abort").fire(d)}),u.oncomplete=Ze(function(){o.active=!1,o._resolve(),"mutatedParts"in u&&fa.storagemutated.fire(u.mutatedParts)}),this},i.prototype._promise=function(u,o,c){var h=this;if(u==="readwrite"&&this.mode!=="readwrite")return Pe(new oe.ReadOnly("Transaction is readonly"));if(!this.active)return Pe(new oe.TransactionInactive);if(this._locked())return new F(function(v,p){h._blockedFuncs.push([function(){h._promise(u,o,c).then(v,p)},ie])});if(c)return ua(function(){var v=new F(function(p,g){h._lock();var C=o(p,g,h);C&&C.then&&C.then(p,g)});return v.finally(function(){return h._unlock()}),v._lib=!0,v});var d=new F(function(v,p){var g=o(v,p,h);g&&g.then&&g.then(v,p)});return d._lib=!0,d},i.prototype._root=function(){return this.parent?this.parent._root():this},i.prototype.waitFor=function(u){var o=this._root(),c=F.resolve(u);if(o._waitingFor)o._waitingFor=o._waitingFor.then(function(){return c});else{o._waitingFor=c,o._waitingQueue=[];var h=o.idbtrans.objectStore(o.storeNames[0]);(function v(){for(++o._spinCount;o._waitingQueue.length;)o._waitingQueue.shift()();o._waitingFor&&(h.get(-1/0).onsuccess=v)})()}var d=o._waitingFor;return new F(function(v,p){c.then(function(g){return o._waitingQueue.push(Ze(v.bind(null,g)))},function(g){return o._waitingQueue.push(Ze(p.bind(null,g)))}).finally(function(){o._waitingFor===d&&(o._waitingFor=null)})})},i.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new oe.Abort))},i.prototype.table=function(u){var o=this._memoizedTables||(this._memoizedTables={});if(b(o,u))return o[u];var c=this.schema[u];if(!c)throw new oe.NotFound("Table "+u+" not part of transaction");var h=new this.db.Table(u,c,this);return h.core=this.db.core.table(u),o[u]=h,h},i}();function xg(i){return Zr(Cg.prototype,function(o,c,h,d,v){var p=this;o!=="readonly"&&c.forEach(function(g){var C,O=(C=h[g])===null||C===void 0?void 0:C.yProps;O&&(c=c.concat(O.map(function(N){return N.updatesTable})))}),this.db=i,this.mode=o,this.storeNames=c,this.schema=h,this.chromeTransactionDurability=d,this.idbtrans=null,this.on=Vr(this,"complete","error","abort"),this.parent=v||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new F(function(g,C){p._resolve=g,p._reject=C}),this._completion.then(function(){p.active=!1,p.on.complete.fire()},function(g){var C=p.active;return p.active=!1,p.on.error.fire(g),p.parent?p.parent._reject(g):C&&p.idbtrans&&p.idbtrans.abort(),Pe(g)})})}function jo(i,u,o,c,h,d,v,p){return{name:i,keyPath:u,unique:o,multi:c,auto:h,compound:d,src:(o&&!v?"&":"")+(c?"*":"")+(h?"++":"")+Vh(u),type:p}}function Vh(i){return typeof i=="string"?i:i?"["+[].join.call(i,"+")+"]":""}function Uo(i,u,o){return{name:i,primKey:u,indexes:o,mappedClass:null,idxByName:te(o,function(c){return[c.name,c]})}}function Og(i){return i.length===1?i[0]:i}var Xr=function(i){try{return i.only([[]]),Xr=function(){return[[]]},[[]]}catch{return Xr=function(){return el},el}};function Ho(i){return i==null?function(){}:typeof i=="string"?Ag(i):function(u){return we(u,i)}}function Ag(i){var u=i.split(".");return u.length===1?function(o){return o[i]}:function(o){return we(o,i)}}function Zh(i){return[].slice.call(i)}var Dg=0;function $r(i){return i==null?":id":typeof i=="string"?i:"[".concat(i.join("+"),"]")}function Ng(i,u,o){function c(B,K){var A=Zh(B.objectStoreNames),D=A.length>0?K.objectStore(A[0]):{};return{schema:{name:B.name,tables:A.map(function(U){return K.objectStore(U)}).map(function(U){var j=U.keyPath,Q=U.autoIncrement,G=m(j),H=j==null,L={},J={name:U.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:H,compound:G,keyPath:j,autoIncrement:Q,unique:!0,extractKey:Ho(j)},indexes:Zh(U.indexNames).map(function(I){return U.index(I)}).map(function(I){var P=I.name,ae=I.unique,Te=I.multiEntry,ue=I.keyPath,le=m(ue),ce={name:P,compound:le,keyPath:ue,unique:ae,multiEntry:Te,extractKey:Ho(ue)};return L[$r(ue)]=ce,ce}),getIndexByKeyPath:function(I){return L[$r(I)]}};return L[":id"]=J.primaryKey,j!=null&&(L[$r(j)]=J.primaryKey),J})},hasGetAll:A.length>0&&"getAll"in D&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in D}}function h(B){if(B.type===3)return null;if(B.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var K=B.lower,A=B.upper,D=B.lowerOpen,U=B.upperOpen,j=K===void 0?A===void 0?null:u.upperBound(A,!!U):A===void 0?u.lowerBound(K,!!D):u.bound(K,A,!!D,!!U);return j}function d(B){var K=B.name;function A(j){var Q=j.trans,G=j.type,H=j.keys,L=j.values,J=j.range;return new Promise(function(I,P){I=Ze(I);var ae=Q.objectStore(K),Te=ae.keyPath==null,ue=G==="put"||G==="add";if(!ue&&G!=="delete"&&G!=="deleteRange")throw new Error("Invalid operation type: "+G);var le=(H||L||{length:1}).length;if(H&&L&&H.length!==L.length)throw new Error("Given keys array must have same length as given values array.");if(le===0)return I({numFailures:0,failures:{},results:[],lastResult:void 0});var ce,me=[],Le=[],se=0,nn=function(fn){++se,kr(fn)};if(G==="deleteRange"){if(J.type===4)return I({numFailures:se,failures:Le,results:[],lastResult:void 0});J.type===3?me.push(ce=ae.clear()):me.push(ce=ae.delete(h(J)))}else{var et=ue?Te?[L,H]:[L,null]:[H,null],_n=et[0],ll=et[1];if(ue)for(var Sn=0;Sn<le;++Sn)me.push(ce=ll&&ll[Sn]!==void 0?ae[G](_n[Sn],ll[Sn]):ae[G](_n[Sn])),ce.onerror=nn;else for(var Sn=0;Sn<le;++Sn)me.push(ce=ae[G](_n[Sn])),ce.onerror=nn}var nt=function(fn){var rl=fn.target.result;me.forEach(function(mt,Ou){return mt.error!=null&&(Le[Ou]=mt.error)}),I({numFailures:se,failures:Le,results:G==="delete"?H:me.map(function(mt){return mt.result}),lastResult:rl})};ce.onerror=function(fn){nn(fn),nt(fn)},ce.onsuccess=nt})}function D(j){var Q=j.trans,G=j.values,H=j.query,L=j.reverse,J=j.unique;return new Promise(function(I,P){I=Ze(I);var ae=H.index,Te=H.range,ue=Q.objectStore(K),le=ae.isPrimaryKey?ue:ue.index(ae.name),ce=L?J?"prevunique":"prev":J?"nextunique":"next",me=G||!("openKeyCursor"in le)?le.openCursor(h(Te),ce):le.openKeyCursor(h(Te),ce);me.onerror=dt(P),me.onsuccess=Ze(function(Le){var se=me.result;if(!se){I(null);return}se.___id=++Dg,se.done=!1;var nn=se.continue.bind(se),et=se.continuePrimaryKey;et&&(et=et.bind(se));var _n=se.advance.bind(se),ll=function(){throw new Error("Cursor not started")},Sn=function(){throw new Error("Cursor not stopped")};se.trans=Q,se.stop=se.continue=se.continuePrimaryKey=se.advance=ll,se.fail=Ze(P),se.next=function(){var nt=this,fn=1;return this.start(function(){return fn--?nt.continue():nt.stop()}).then(function(){return nt})},se.start=function(nt){var fn=new Promise(function(mt,Ou){mt=Ze(mt),me.onerror=dt(Ou),se.fail=Ou,se.stop=function(b2){se.stop=se.continue=se.continuePrimaryKey=se.advance=Sn,mt(b2)}}),rl=function(){if(me.result)try{nt()}catch(mt){se.fail(mt)}else se.done=!0,se.start=function(){throw new Error("Cursor behind last entry")},se.stop()};return me.onsuccess=Ze(function(mt){me.onsuccess=rl,rl()}),se.continue=nn,se.continuePrimaryKey=et,se.advance=_n,rl(),fn},I(se)},P)})}function U(j,Q){return function(G){return new Promise(function(H,L){var J;H=Ze(H);var I=G.trans,P=G.values,ae=G.limit,Te=G.query,ue=(J=G.direction)!==null&&J!==void 0?J:"next",le=ae===1/0?void 0:ae,ce=Te.index,me=Te.range,Le=I.objectStore(K),se=ce.isPrimaryKey?Le:Le.index(ce.name),nn=h(me);if(ae===0)return H({result:[]});if(Q){var et={query:nn,count:le,direction:ue},_n=P?se.getAll(et):se.getAllKeys(et);_n.onsuccess=function(fn){return H({result:fn.target.result})},_n.onerror=dt(L)}else if(j&&ue==="next"){var _n=P?se.getAll(nn,le):se.getAllKeys(nn,le);_n.onsuccess=function(rl){return H({result:rl.target.result})},_n.onerror=dt(L)}else{var ll=0,Sn=P||!("openKeyCursor"in se)?se.openCursor(nn,ue):se.openKeyCursor(nn,ue),nt=[];Sn.onsuccess=function(){var fn=Sn.result;if(!fn)return H({result:nt});if(nt.push(P?fn.value:fn.primaryKey),++ll===ae)return H({result:nt});fn.continue()},Sn.onerror=dt(L)}})}}return{name:K,schema:B,mutate:A,getMany:function(j){var Q=j.trans,G=j.keys;return new Promise(function(H,L){H=Ze(H);for(var J=Q.objectStore(K),I=G.length,P=new Array(I),ae=0,Te=0,ue,le=function(se){var nn=se.target;(P[nn._pos]=nn.result)!=null,++Te===ae&&H(P)},ce=dt(L),me=0;me<I;++me){var Le=G[me];Le!=null&&(ue=J.get(G[me]),ue._pos=me,ue.onsuccess=le,ue.onerror=ce,++ae)}ae===0&&H(P)})},get:function(j){var Q=j.trans,G=j.key;return new Promise(function(H,L){H=Ze(H);var J=Q.objectStore(K),I=J.get(G);I.onsuccess=function(P){return H(P.target.result)},I.onerror=dt(L)})},query:U(g,C),openCursor:D,count:function(j){var Q=j.query,G=j.trans,H=Q.index,L=Q.range;return new Promise(function(J,I){var P=G.objectStore(K),ae=H.isPrimaryKey?P:P.index(H.name),Te=h(L),ue=Te?ae.count(Te):ae.count();ue.onsuccess=Ze(function(le){return J(le.target.result)}),ue.onerror=dt(I)})}}}var v=c(i,o),p=v.schema,g=v.hasGetAll,C=v.hasIdb3Features,O=p.tables.map(function(B){return d(B)}),N={};return O.forEach(function(B){return N[B.name]=B}),{stack:"dbcore",transaction:i.transaction.bind(i),table:function(B){var K=N[B];if(!K)throw new Error("Table '".concat(B,"' not found"));return N[B]},MIN_KEY:-1/0,MAX_KEY:Xr(u),schema:p}}function Mg(i,u){return u.reduce(function(o,c){var h=c.create;return l(l({},o),h(o))},i)}function Rg(i,u,o,c){var h=o.IDBKeyRange;o.indexedDB;var d=Mg(Ng(u,h,c),i.dbcore);return{dbcore:d}}function pu(i,u){var o=u.db,c=Rg(i._middlewares,o,i._deps,u);i.core=c.dbcore,i.tables.forEach(function(h){var d=h.name;i.core.schema.tables.some(function(v){return v.name===d})&&(h.core=i.core.table(d),i[d]instanceof i.Table&&(i[d].core=h.core))})}function gu(i,u,o,c){o.forEach(function(h){var d=c[h];u.forEach(function(v){var p=E(v,h);(!p||"value"in p&&p.value===void 0)&&(v===i.Transaction.prototype||v instanceof i.Transaction?q(v,h,{get:function(){return this.table(h)},set:function(g){R(this,h,{value:g,writable:!0,configurable:!0,enumerable:!0})}}):v[h]=new i.Table(h,d))})})}function qo(i,u){u.forEach(function(o){for(var c in o)o[c]instanceof i.Table&&delete o[c]})}function Bg(i,u){return i._cfg.version-u._cfg.version}function jg(i,u,o,c){var h=i._dbSchema;o.objectStoreNames.contains("$meta")&&!h.$meta&&(h.$meta=Uo("$meta",Xh("")[0],[]),i._storeNames.push("$meta"));var d=i._createTransaction("readwrite",i._storeNames,h);d.create(o),d._completion.catch(c);var v=d._reject.bind(d),p=ie.transless||ie;ua(function(){if(ie.trans=d,ie.transless=p,u===0)f(h).forEach(function(g){Lo(o,g,h[g].primKey,h[g].indexes)}),pu(i,o),F.follow(function(){return i.on.populate.fire(d)}).catch(v);else return pu(i,o),Hg(i,d,u).then(function(g){return qg(i,g,d,o)}).catch(v)})}function Ug(i,u){kh(i._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var o=Eu(i,i.idbdb,u);Su(i,i._dbSchema,u);for(var c=Yo(o,i._dbSchema),h=function(C){if(C.change.length||C.recreate)return console.warn("Unable to patch indexes of table ".concat(C.name," because it has changes on the type of index or primary key.")),{value:void 0};var O=u.objectStore(C.name);C.add.forEach(function(N){wt&&console.debug("Dexie upgrade patch: Creating missing index ".concat(C.name,".").concat(N.src)),bu(O,N)})},d=0,v=c.change;d<v.length;d++){var p=v[d],g=h(p);if(typeof g=="object")return g.value}}function Hg(i,u,o){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(c){return c??o}):F.resolve(o)}function qg(i,u,o,c){var h=[],d=i._versions,v=i._dbSchema=Eu(i,i.idbdb,c),p=d.filter(function(C){return C._cfg.version>=u});if(p.length===0)return F.resolve();p.forEach(function(C){h.push(function(){var O=v,N=C._cfg.dbschema;Su(i,O,c),Su(i,N,c),v=i._dbSchema=N;var B=Yo(O,N);B.add.forEach(function(Q){Lo(c,Q[0],Q[1].primKey,Q[1].indexes)}),B.change.forEach(function(Q){if(Q.recreate)throw new oe.Upgrade("Not yet support for changing primary key");var G=c.objectStore(Q.name);Q.add.forEach(function(H){return bu(G,H)}),Q.change.forEach(function(H){G.deleteIndex(H.name),bu(G,H)}),Q.del.forEach(function(H){return G.deleteIndex(H)})});var K=C._cfg.contentUpgrade;if(K&&C._cfg.version>u){pu(i,c),o._memoizedTables={};var A=Ln(N);B.del.forEach(function(Q){A[Q]=O[Q]}),qo(i,[i.Transaction.prototype]),gu(i,[i.Transaction.prototype],f(A),A),o.schema=A;var D=Kn(K);D&&Yl();var U,j=F.follow(function(){if(U=K(o),U&&D){var Q=sa.bind(null,null);U.then(Q,Q)}});return U&&typeof U.then=="function"?F.resolve(U):j.then(function(){return U})}}),h.push(function(O){var N=C._cfg.dbschema;Yg(N,O),qo(i,[i.Transaction.prototype]),gu(i,[i.Transaction.prototype],i._storeNames,i._dbSchema),o.schema=i._dbSchema}),h.push(function(O){i.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(i.idbdb.version/10)===C._cfg.version?(i.idbdb.deleteObjectStore("$meta"),delete i._dbSchema.$meta,i._storeNames=i._storeNames.filter(function(N){return N!=="$meta"})):O.objectStore("$meta").put(C._cfg.version,"version"))})});function g(){return h.length?F.resolve(h.shift()(o.idbtrans)).then(g):F.resolve()}return g().then(function(){kh(v,c)})}function Yo(i,u){var o={del:[],add:[],change:[]},c;for(c in i)u[c]||o.del.push(c);for(c in u){var h=i[c],d=u[c];if(!h)o.add.push([c,d]);else{var v={name:c,def:d,recreate:!1,del:[],add:[],change:[]};if(""+(h.primKey.keyPath||"")!=""+(d.primKey.keyPath||"")||h.primKey.auto!==d.primKey.auto)v.recreate=!0,o.change.push(v);else{var p=h.idxByName,g=d.idxByName,C=void 0;for(C in p)g[C]||v.del.push(C);for(C in g){var O=p[C],N=g[C];O?O.src!==N.src&&v.change.push(N):v.add.push(N)}(v.del.length>0||v.add.length>0||v.change.length>0)&&o.change.push(v)}}}return o}function Lo(i,u,o,c){var h=i.db.createObjectStore(u,o.keyPath?{keyPath:o.keyPath,autoIncrement:o.auto}:{autoIncrement:o.auto});return c.forEach(function(d){return bu(h,d)}),h}function kh(i,u){f(i).forEach(function(o){u.db.objectStoreNames.contains(o)||(wt&&console.debug("Dexie: Creating missing table",o),Lo(u,o,i[o].primKey,i[o].indexes))})}function Yg(i,u){[].slice.call(u.db.objectStoreNames).forEach(function(o){return i[o]==null&&u.db.deleteObjectStore(o)})}function bu(i,u){i.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function Eu(i,u,o){var c={},h=M(u.objectStoreNames,0);return h.forEach(function(d){for(var v=o.objectStore(d),p=v.keyPath,g=jo(Vh(p),p||"",!0,!1,!!v.autoIncrement,p&&typeof p!="string",!0),C=[],O=0;O<v.indexNames.length;++O){var N=v.index(v.indexNames[O]);p=N.keyPath;var B=jo(N.name,p,!!N.unique,!!N.multiEntry,!1,p&&typeof p!="string",!1);C.push(B)}c[d]=Uo(d,g,C)}),c}function Lg(i,u,o){i.verno=u.version/10;var c=i._dbSchema=Eu(i,u,o);i._storeNames=M(u.objectStoreNames,0),gu(i,[i._allTables],f(c),c)}function Kg(i,u){var o=Eu(i,i.idbdb,u),c=Yo(o,i._dbSchema);return!(c.add.length||c.change.some(function(h){return h.add.length||h.change.length}))}function Su(i,u,o){for(var c=o.db.objectStoreNames,h=0;h<c.length;++h){var d=c[h],v=o.objectStore(d);i._hasGetAll="getAll"in v;for(var p=0;p<v.indexNames.length;++p){var g=v.indexNames[p],C=v.index(g).keyPath,O=typeof C=="string"?C:"["+M(C).join("+")+"]";if(u[d]){var N=u[d].idxByName[O];N&&(N.name=g,delete u[d].idxByName[O],u[d].idxByName[g]=N)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&s.WorkerGlobalScope&&s instanceof s.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(i._hasGetAll=!1)}function Xh(i){return i.split(",").map(function(u,o){var c,h=u.split(":"),d=(c=h[1])===null||c===void 0?void 0:c.trim();u=h[0].trim();var v=u.replace(/([&*]|\+\+)/g,""),p=/^\[/.test(v)?v.match(/^\[(.*)\]$/)[1].split("+"):v;return jo(v,p||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),m(p),o===0,d)})}var Gg=function(){function i(){}return i.prototype._createTableSchema=function(u,o,c){return Uo(u,o,c)},i.prototype._parseIndexSyntax=function(u){return Xh(u)},i.prototype._parseStoresSpec=function(u,o){var c=this;f(u).forEach(function(h){if(u[h]!==null){var d=c._parseIndexSyntax(u[h]),v=d.shift();if(!v)throw new oe.Schema("Invalid schema for table "+h+": "+u[h]);if(v.unique=!0,v.multi)throw new oe.Schema("Primary key cannot be multiEntry*");d.forEach(function(g){if(g.auto)throw new oe.Schema("Only primary key can be marked as autoIncrement (++)");if(!g.keyPath)throw new oe.Schema("Index must have a name and cannot be an empty string")});var p=c._createTableSchema(h,v,d);o[h]=p}})},i.prototype.stores=function(u){var o=this.db;this._cfg.storesSource=this._cfg.storesSource?y(this._cfg.storesSource,u):u;var c=o._versions,h={},d={};return c.forEach(function(v){y(h,v._cfg.storesSource),d=v._cfg.dbschema={},v._parseStoresSpec(h,d)}),o._dbSchema=d,qo(o,[o._allTables,o,o.Transaction.prototype]),gu(o,[o._allTables,o,o.Transaction.prototype,this._cfg.tables],f(d),d),o._storeNames=f(d),this},i.prototype.upgrade=function(u){return this._cfg.contentUpgrade=go(this._cfg.contentUpgrade||je,u),this},i}();function Qg(i){return Zr(Gg.prototype,function(o){this.db=i,this._cfg={version:o,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Ir=Vg();function Vg(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var i=new Set,u=new FinalizationRegistry(function(v){i.delete(v)}),o=function(){return Array.from(i).map(function(v){return v.deref()}).filter(function(v){return v!==void 0})},c=function(v){var p=new WeakRef(v._novip);if(i.add(p),u.register(v._novip,p,p),i.size>v._options.maxConnections){var g=i.values().next().value;i.delete(g),u.unregister(g)}},h=function(v){if(v)for(var p=i.values(),g=p.next();!g.done;){var C=g.value;if(C.deref()===v._novip){i.delete(C),u.unregister(C);return}g=p.next()}};return{toArray:o,add:c,remove:h}}else{var d=[],o=function(){return d},c=function(C){d.push(C._novip)},h=function(C){if(C){var O=d.indexOf(C._novip);O!==-1&&d.splice(O,1)}};return{toArray:o,add:c,remove:h}}}function Ko(i,u){var o=i._dbNamesDB;return o||(o=i._dbNamesDB=new Qt(cu,{addons:[],indexedDB:i,IDBKeyRange:u}),o.version(1).stores({dbnames:"name"})),o.table("dbnames")}function Go(i){return i&&typeof i.databases=="function"}function Zg(i){var u=i.indexedDB,o=i.IDBKeyRange;return Go(u)?Promise.resolve(u.databases()).then(function(c){return c.map(function(h){return h.name}).filter(function(h){return h!==cu})}):Ko(u,o).toCollection().primaryKeys()}function kg(i,u){var o=i.indexedDB,c=i.IDBKeyRange;!Go(o)&&u!==cu&&Ko(o,c).put({name:u}).catch(je)}function Xg(i,u){var o=i.indexedDB,c=i.IDBKeyRange;!Go(o)&&u!==cu&&Ko(o,c).delete(u).catch(je)}function Qo(i){return ua(function(){return ie.letThrough=!0,i()})}function $g(){var i=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!i||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(o){var c=function(){return indexedDB.databases().finally(o)};u=setInterval(c,100),c()}).finally(function(){return clearInterval(u)})}var Vo;function Zo(i){return!("from"in i)}var En=function(i,u){if(this)y(this,arguments.length?{d:1,from:i,to:arguments.length>1?u:i}:{d:0});else{var o=new En;return i&&"d"in i&&y(o,i),o}};z(En.prototype,(Vo={add:function(i){return Jr(this,i),this},addKey:function(i){return Pr(this,i,i),this},addKeys:function(i){var u=this;return i.forEach(function(o){return Pr(u,o,o)}),this},hasKey:function(i){var u=wu(this).next(i).value;return u&&ze(u.from,i)<=0&&ze(u.to,i)>=0}},Vo[Nn]=function(){return wu(this)},Vo));function Pr(i,u,o){var c=ze(u,o);if(!isNaN(c)){if(c>0)throw RangeError();if(Zo(i))return y(i,{from:u,to:o,d:1});var h=i.l,d=i.r;if(ze(o,i.from)<0)return h?Pr(h,u,o):i.l={from:u,to:o,d:1,l:null,r:null},Ih(i);if(ze(u,i.to)>0)return d?Pr(d,u,o):i.r={from:u,to:o,d:1,l:null,r:null},Ih(i);ze(u,i.from)<0&&(i.from=u,i.l=null,i.d=d?d.d+1:1),ze(o,i.to)>0&&(i.to=o,i.r=null,i.d=i.l?i.l.d+1:1);var v=!i.r;h&&!i.l&&Jr(i,h),d&&v&&Jr(i,d)}}function Jr(i,u){function o(c,h){var d=h.from,v=h.to,p=h.l,g=h.r;Pr(c,d,v),p&&o(c,p),g&&o(c,g)}Zo(u)||o(i,u)}function $h(i,u){var o=wu(u),c=o.next();if(c.done)return!1;for(var h=c.value,d=wu(i),v=d.next(h.from),p=v.value;!c.done&&!v.done;){if(ze(p.from,h.to)<=0&&ze(p.to,h.from)>=0)return!0;ze(h.from,p.from)<0?h=(c=o.next(p.from)).value:p=(v=d.next(h.from)).value}return!1}function wu(i){var u=Zo(i)?null:{s:0,n:i};return{next:function(o){for(var c=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,c)for(;u.n.l&&ze(o,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!c||ze(o,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Ih(i){var u,o,c=(((u=i.r)===null||u===void 0?void 0:u.d)||0)-(((o=i.l)===null||o===void 0?void 0:o.d)||0),h=c>1?"r":c<-1?"l":"";if(h){var d=h==="r"?"l":"r",v=l({},i),p=i[h];i.from=p.from,i.to=p.to,i[h]=p[h],v[h]=p[d],i[d]=v,v.d=Ph(v)}i.d=Ph(i)}function Ph(i){var u=i.r,o=i.l;return(u?o?Math.max(u.d,o.d):u.d:o?o.d:0)+1}function Tu(i,u){return f(u).forEach(function(o){i[o]?Jr(i[o],u[o]):i[o]=pe(u[o])}),i}function ko(i,u){return i.all||u.all||Object.keys(i).some(function(o){return u[o]&&$h(u[o],i[o])})}var tl={},Xo={},$o=!1;function _u(i,u){Tu(Xo,i),$o||($o=!0,setTimeout(function(){$o=!1;var o=Xo;Xo={},Io(o,!1)},0))}function Io(i,u){u===void 0&&(u=!1);var o=new Set;if(i.all)for(var c=0,h=Object.values(tl);c<h.length;c++){var d=h[c];Jh(d,i,o,u)}else for(var v in i){var p=/^idb\:\/\/(.*)\/(.*)\//.exec(v);if(p){var g=p[1],C=p[2],d=tl["idb://".concat(g,"/").concat(C)];d&&Jh(d,i,o,u)}}o.forEach(function(O){return O()})}function Jh(i,u,o,c){for(var h=[],d=0,v=Object.entries(i.queries.query);d<v.length;d++){for(var p=v[d],g=p[0],C=p[1],O=[],N=0,B=C;N<B.length;N++){var K=B[N];ko(u,K.obsSet)?K.subscribers.forEach(function(j){return o.add(j)}):c&&O.push(K)}c&&h.push([g,O])}if(c)for(var A=0,D=h;A<D.length;A++){var U=D[A],g=U[0],O=U[1];i.queries.query[g]=O}}function Ig(i){var u=i._state,o=i._deps.indexedDB;if(u.isBeingOpened||i.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Pe(u.dbOpenError):i});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var c=u.openCanceller,h=Math.round(i.verno*10),d=!1;function v(){if(u.openCanceller!==c)throw new oe.DatabaseClosed("db.open() was cancelled")}var p=u.dbReadyResolve,g=null,C=!1,O=function(){return new F(function(B,K){if(v(),!o)throw new oe.MissingAPI;var A=i.name,D=u.autoSchema||!h?o.open(A):o.open(A,h);if(!D)throw new oe.MissingAPI;D.onerror=dt(K),D.onblocked=Ze(i._fireOnBlocked),D.onupgradeneeded=Ze(function(U){if(g=D.transaction,u.autoSchema&&!i._options.allowEmptyDB){D.onerror=kr,g.abort(),D.result.close();var j=o.deleteDatabase(A);j.onsuccess=j.onerror=Ze(function(){K(new oe.NoSuchDatabase("Database ".concat(A," doesnt exist")))})}else{g.onerror=dt(K);var Q=U.oldVersion>Math.pow(2,62)?0:U.oldVersion;C=Q<1,i.idbdb=D.result,d&&Ug(i,g),jg(i,Q/10,g,K)}},K),D.onsuccess=Ze(function(){g=null;var U=i.idbdb=D.result,j=M(U.objectStoreNames);if(j.length>0)try{var Q=U.transaction(Og(j),"readonly");if(u.autoSchema)Lg(i,U,Q);else if(Su(i,i._dbSchema,Q),!Kg(i,Q)&&!d)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),U.close(),h=U.version+1,d=!0,B(O());pu(i,Q)}catch{}Ir.add(i),U.onversionchange=Ze(function(G){u.vcFired=!0,i.on("versionchange").fire(G)}),U.onclose=Ze(function(){i.close({disableAutoOpen:!1})}),C&&kg(i._deps,A),B()},K)}).catch(function(B){switch(B==null?void 0:B.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),O();break;case"VersionError":if(h>0)return h=0,O();break}return F.reject(B)})},N=typeof navigator<"u"&&!!o&&o===s.indexedDB;return F.race([c,(N?$g():F.resolve()).then(O)]).then(function(){return v(),u.onReadyBeingFired=[],F.resolve(Qo(function(){return i.on.ready.fire(i.vip)})).then(function B(){if(u.onReadyBeingFired.length>0){var K=u.onReadyBeingFired.reduce(go,je);return u.onReadyBeingFired=[],F.resolve(Qo(function(){return K(i.vip)})).then(B)}})}).finally(function(){u.openCanceller===c&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(B){u.dbOpenError=B;try{g&&g.abort()}catch{}return c===u.openCanceller&&i._close(),Pe(B)}).finally(function(){u.openComplete=!0,p()}).then(function(){if(C){var B={};i.tables.forEach(function(K){K.schema.indexes.forEach(function(A){A.name&&(B["idb://".concat(i.name,"/").concat(K.name,"/").concat(A.name)]=new En(-1/0,[[[]]]))}),B["idb://".concat(i.name,"/").concat(K.name,"/")]=B["idb://".concat(i.name,"/").concat(K.name,"/:dels")]=new En(-1/0,[[[]]])}),fa(yu).fire(B),Io(B,!0)}return i})}function Po(i){var u=function(v){return i.next(v)},o=function(v){return i.throw(v)},c=d(u),h=d(o);function d(v){return function(p){var g=v(p),C=g.value;return g.done?C:!C||typeof C.then!="function"?m(C)?Promise.all(C).then(c,h):c(C):C.then(c,h)}}return d(u)()}function Pg(i,u,o){var c=arguments.length;if(c<2)throw new oe.InvalidArgument("Too few arguments");for(var h=new Array(c-1);--c;)h[c-1]=arguments[c];o=h.pop();var d=$a(h);return[i,d,o]}function Fh(i,u,o,c,h){return F.resolve().then(function(){var d=ie.transless||ie,v=i._createTransaction(u,o,i._dbSchema,c);v.explicit=!0;var p={trans:v,transless:d};if(c)v.idbtrans=c.idbtrans;else try{v.create(),v.idbtrans._explicit=!0,i._state.PR1398_maxLoop=3}catch(N){return N.name===po.InvalidState&&i.isOpen()&&--i._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),i.close({disableAutoOpen:!1}),i.open().then(function(){return Fh(i,u,o,null,h)})):Pe(N)}var g=Kn(h);g&&Yl();var C,O=F.follow(function(){if(C=h.call(v,v),C)if(g){var N=sa.bind(null,null);C.then(N,N)}else typeof C.next=="function"&&typeof C.throw=="function"&&(C=Po(C))},p);return(C&&typeof C.then=="function"?F.resolve(C).then(function(N){return v.active?N:Pe(new oe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):O.then(function(){return C})).then(function(N){return c&&v._resolve(),v._completion.then(function(){return N})}).catch(function(N){return v._reject(N),Pe(N)})})}function zu(i,u,o){for(var c=m(i)?i.slice():[i],h=0;h<o;++h)c.push(u);return c}function Jg(i){return l(l({},i),{table:function(u){var o=i.table(u),c=o.schema,h=Object.create(null),d=[];function v(D,U,j){var Q=$r(D),G=h[Q]=h[Q]||[],H=D==null?0:typeof D=="string"?1:D.length,L=U>0,J=l(l({},j),{name:L?"".concat(Q,"(virtual-from:").concat(j.name,")"):j.name,lowLevelIndex:j,isVirtual:L,keyTail:U,keyLength:H,extractKey:Ho(D),unique:!L&&j.unique});if(G.push(J),J.isPrimaryKey||d.push(J),H>1){var I=H===2?D[0]:D.slice(0,H-1);v(I,U+1,j)}return G.sort(function(P,ae){return P.keyTail-ae.keyTail}),J}var p=v(c.primaryKey.keyPath,0,c.primaryKey);h[":id"]=[p];for(var g=0,C=c.indexes;g<C.length;g++){var O=C[g];v(O.keyPath,0,O)}function N(D){var U=h[$r(D)];return U&&U[0]}function B(D,U){return{type:D.type===1?2:D.type,lower:zu(D.lower,D.lowerOpen?i.MAX_KEY:i.MIN_KEY,U),lowerOpen:!0,upper:zu(D.upper,D.upperOpen?i.MIN_KEY:i.MAX_KEY,U),upperOpen:!0}}function K(D){var U=D.query.index;return U.isVirtual?l(l({},D),{query:{index:U.lowLevelIndex,range:B(D.query.range,U.keyTail)}}):D}var A=l(l({},o),{schema:l(l({},c),{primaryKey:p,indexes:d,getIndexByKeyPath:N}),count:function(D){return o.count(K(D))},query:function(D){return o.query(K(D))},openCursor:function(D){var U=D.query.index,j=U.keyTail,Q=U.isVirtual,G=U.keyLength;if(!Q)return o.openCursor(D);function H(L){function J(P){P!=null?L.continue(zu(P,D.reverse?i.MAX_KEY:i.MIN_KEY,j)):D.unique?L.continue(L.key.slice(0,G).concat(D.reverse?i.MIN_KEY:i.MAX_KEY,j)):L.continue()}var I=Object.create(L,{continue:{value:J},continuePrimaryKey:{value:function(P,ae){L.continuePrimaryKey(zu(P,i.MAX_KEY,j),ae)}},primaryKey:{get:function(){return L.primaryKey}},key:{get:function(){var P=L.key;return G===1?P[0]:P.slice(0,G)}},value:{get:function(){return L.value}}});return I}return o.openCursor(K(D)).then(function(L){return L&&H(L)})}});return A}})}var Fg={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Jg};function Jo(i,u,o,c){return o=o||{},c=c||"",f(i).forEach(function(h){if(!b(u,h))o[c+h]=void 0;else{var d=i[h],v=u[h];if(typeof d=="object"&&typeof v=="object"&&d&&v){var p=St(d),g=St(v);p!==g?o[c+h]=u[h]:p==="Object"?Jo(d,v,o,c+h+"."):d!==v&&(o[c+h]=u[h])}else d!==v&&(o[c+h]=u[h])}}),f(u).forEach(function(h){b(i,h)||(o[c+h]=u[h])}),o}function Fo(i,u){return u.type==="delete"?u.keys:u.keys||u.values.map(i.extractKey)}var Wg={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(i){return l(l({},i),{table:function(u){var o=i.table(u),c=o.schema.primaryKey,h=l(l({},o),{mutate:function(d){var v=ie.trans,p=v.table(u).hook,g=p.deleting,C=p.creating,O=p.updating;switch(d.type){case"add":if(C.fire===je)break;return v._promise("readwrite",function(){return N(d)},!0);case"put":if(C.fire===je&&O.fire===je)break;return v._promise("readwrite",function(){return N(d)},!0);case"delete":if(g.fire===je)break;return v._promise("readwrite",function(){return N(d)},!0);case"deleteRange":if(g.fire===je)break;return v._promise("readwrite",function(){return B(d)},!0)}return o.mutate(d);function N(A){var D=ie.trans,U=A.keys||Fo(c,A);if(!U)throw new Error("Keys missing");return A=A.type==="add"||A.type==="put"?l(l({},A),{keys:U}):l({},A),A.type!=="delete"&&(A.values=r([],A.values)),A.keys&&(A.keys=r([],A.keys)),e2(o,A,U).then(function(j){var Q=U.map(function(G,H){var L=j[H],J={onerror:null,onsuccess:null};if(A.type==="delete")g.fire.call(J,G,L,D);else if(A.type==="add"||L===void 0){var I=C.fire.call(J,G,A.values[H],D);G==null&&I!=null&&(G=I,A.keys[H]=G,c.outbound||ne(A.values[H],c.keyPath,G))}else{var P=Jo(L,A.values[H]),ae=O.fire.call(J,P,G,L,D);if(ae){var Te=A.values[H];Object.keys(ae).forEach(function(ue){b(Te,ue)?Te[ue]=ae[ue]:ne(Te,ue,ae[ue])})}}return J});return o.mutate(A).then(function(G){for(var H=G.failures,L=G.results,J=G.numFailures,I=G.lastResult,P=0;P<U.length;++P){var ae=L?L[P]:U[P],Te=Q[P];ae==null?Te.onerror&&Te.onerror(H[P]):Te.onsuccess&&Te.onsuccess(A.type==="put"&&j[P]?A.values[P]:ae)}return{failures:H,results:L,numFailures:J,lastResult:I}}).catch(function(G){return Q.forEach(function(H){return H.onerror&&H.onerror(G)}),Promise.reject(G)})})}function B(A){return K(A.trans,A.range,1e4)}function K(A,D,U){return o.query({trans:A,values:!1,query:{index:c,range:D},limit:U}).then(function(j){var Q=j.result;return N({type:"delete",keys:Q,trans:A}).then(function(G){return G.numFailures>0?Promise.reject(G.failures[0]):Q.length<U?{failures:[],numFailures:0,lastResult:void 0}:K(A,l(l({},D),{lower:Q[Q.length-1],lowerOpen:!0}),U)})})}}});return h}})}};function e2(i,u,o){return u.type==="add"?Promise.resolve([]):i.getMany({trans:u.trans,keys:o,cache:"immutable"})}function Wh(i,u,o){try{if(!u||u.keys.length<i.length)return null;for(var c=[],h=0,d=0;h<u.keys.length&&d<i.length;++h)ze(u.keys[h],i[d])===0&&(c.push(o?xe(u.values[h]):u.values[h]),++d);return c.length===i.length?c:null}catch{return null}}var n2={stack:"dbcore",level:-1,create:function(i){return{table:function(u){var o=i.table(u);return l(l({},o),{getMany:function(c){if(!c.cache)return o.getMany(c);var h=Wh(c.keys,c.trans._cache,c.cache==="clone");return h?F.resolve(h):o.getMany(c).then(function(d){return c.trans._cache={keys:c.keys,values:c.cache==="clone"?xe(d):d},d})},mutate:function(c){return c.type!=="add"&&(c.trans._cache=null),o.mutate(c)}})}}}};function ed(i,u){return i.trans.mode==="readonly"&&!!i.subscr&&!i.trans.explicit&&i.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function nd(i,u){switch(i){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var t2={stack:"dbcore",level:0,name:"Observability",create:function(i){var u=i.schema.name,o=new En(i.MIN_KEY,i.MAX_KEY);return l(l({},i),{transaction:function(c,h,d){if(ie.subscr&&h!=="readonly")throw new oe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(ie.querier));return i.transaction(c,h,d)},table:function(c){var h=i.table(c),d=h.schema,v=d.primaryKey,p=d.indexes,g=v.extractKey,C=v.outbound,O=v.autoIncrement&&p.filter(function(A){return A.compound&&A.keyPath.includes(v.keyPath)}),N=l(l({},h),{mutate:function(A){var D,U,j=A.trans,Q=A.mutatedParts||(A.mutatedParts={}),G=function(ce){var me="idb://".concat(u,"/").concat(c,"/").concat(ce);return Q[me]||(Q[me]=new En)},H=G(""),L=G(":dels"),J=A.type,I=A.type==="deleteRange"?[A.range]:A.type==="delete"?[A.keys]:A.values.length<50?[Fo(v,A).filter(function(ce){return ce!=null}),A.values]:[],P=I[0],ae=I[1],Te=A.trans._cache;if(m(P)){H.addKeys(P);var ue=J==="delete"||P.length===ae.length?Wh(P,Te):null;ue||L.addKeys(P),(ue||ae)&&a2(G,d,ue,ae)}else if(P){var le={from:(D=P.lower)!==null&&D!==void 0?D:i.MIN_KEY,to:(U=P.upper)!==null&&U!==void 0?U:i.MAX_KEY};L.add(le),H.add(le)}else H.add(o),L.add(o),d.indexes.forEach(function(ce){return G(ce.name).add(o)});return h.mutate(A).then(function(ce){return P&&(A.type==="add"||A.type==="put")&&(H.addKeys(ce.results),O&&O.forEach(function(me){for(var Le=A.values.map(function(_n){return me.extractKey(_n)}),se=me.keyPath.findIndex(function(_n){return _n===v.keyPath}),nn=0,et=ce.results.length;nn<et;++nn)Le[nn][se]=ce.results[nn];G(me.name).addKeys(Le)})),j.mutatedParts=Tu(j.mutatedParts||{},Q),ce})}}),B=function(A){var D,U,j=A.query,Q=j.index,G=j.range;return[Q,new En((D=G.lower)!==null&&D!==void 0?D:i.MIN_KEY,(U=G.upper)!==null&&U!==void 0?U:i.MAX_KEY)]},K={get:function(A){return[v,new En(A.key)]},getMany:function(A){return[v,new En().addKeys(A.keys)]},count:B,query:B,openCursor:B};return f(K).forEach(function(A){N[A]=function(D){var U=ie.subscr,j=!!U,Q=ed(ie,h)&&nd(A,D),G=Q?D.obsSet={}:U;if(j){var H=function(ue){var le="idb://".concat(u,"/").concat(c,"/").concat(ue);return G[le]||(G[le]=new En)},L=H(""),J=H(":dels"),I=K[A](D),P=I[0],ae=I[1];if(A==="query"&&P.isPrimaryKey&&!D.values?J.add(ae):H(P.name||"").add(ae),!P.isPrimaryKey)if(A==="count")J.add(o);else{var Te=A==="query"&&C&&D.values&&h.query(l(l({},D),{values:!1}));return h[A].apply(this,arguments).then(function(ue){if(A==="query"){if(C&&D.values)return Te.then(function(Le){var se=Le.result;return L.addKeys(se),ue});var le=D.values?ue.result.map(g):ue.result;D.values?L.addKeys(le):J.addKeys(le)}else if(A==="openCursor"){var ce=ue,me=D.values;return ce&&Object.create(ce,{key:{get:function(){return J.addKey(ce.primaryKey),ce.key}},primaryKey:{get:function(){var Le=ce.primaryKey;return J.addKey(Le),Le}},value:{get:function(){return me&&L.addKey(ce.primaryKey),ce.value}}})}return ue})}}return h[A].apply(this,arguments)}}),N}})}};function a2(i,u,o,c){function h(d){var v=i(d.name||"");function p(C){return C!=null?d.extractKey(C):null}var g=function(C){return d.multiEntry&&m(C)?C.forEach(function(O){return v.addKey(O)}):v.addKey(C)};(o||c).forEach(function(C,O){var N=o&&p(o[O]),B=c&&p(c[O]);ze(N,B)!==0&&(N!=null&&g(N),B!=null&&g(B))})}u.indexes.forEach(h)}function td(i,u,o){if(o.numFailures===0)return u;if(u.type==="deleteRange")return null;var c=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(o.numFailures===c)return null;var h=l({},u);return m(h.keys)&&(h.keys=h.keys.filter(function(d,v){return!(v in o.failures)})),"values"in h&&m(h.values)&&(h.values=h.values.filter(function(d,v){return!(v in o.failures)})),h}function l2(i,u){return u.lower===void 0?!0:u.lowerOpen?ze(i,u.lower)>0:ze(i,u.lower)>=0}function r2(i,u){return u.upper===void 0?!0:u.upperOpen?ze(i,u.upper)<0:ze(i,u.upper)<=0}function Wo(i,u){return l2(i,u)&&r2(i,u)}function ad(i,u,o,c,h,d){if(!o||o.length===0)return i;var v=u.query.index,p=v.multiEntry,g=u.query.range,C=c.schema.primaryKey,O=C.extractKey,N=v.extractKey,B=(v.lowLevelIndex||v).extractKey,K=o.reduce(function(D,U){var j=D,Q=[];if(U.type==="add"||U.type==="put")for(var G=new En,H=U.values.length-1;H>=0;--H){var L=U.values[H],J=O(L);if(!G.hasKey(J)){var I=N(L);(p&&m(I)?I.some(function(le){return Wo(le,g)}):Wo(I,g))&&(G.addKey(J),Q.push(L))}}switch(U.type){case"add":{var P=new En().addKeys(u.values?D.map(function(le){return O(le)}):D);j=D.concat(u.values?Q.filter(function(le){var ce=O(le);return P.hasKey(ce)?!1:(P.addKey(ce),!0)}):Q.map(function(le){return O(le)}).filter(function(le){return P.hasKey(le)?!1:(P.addKey(le),!0)}));break}case"put":{var ae=new En().addKeys(U.values.map(function(le){return O(le)}));j=D.filter(function(le){return!ae.hasKey(u.values?O(le):le)}).concat(u.values?Q:Q.map(function(le){return O(le)}));break}case"delete":var Te=new En().addKeys(U.keys);j=D.filter(function(le){return!Te.hasKey(u.values?O(le):le)});break;case"deleteRange":var ue=U.range;j=D.filter(function(le){return!Wo(O(le),ue)});break}return j},i);if(K===i)return i;var A=function(D,U){return ze(B(D),B(U))||ze(O(D),O(U))};return K.sort(u.direction==="prev"||u.direction==="prevunique"?function(D,U){return A(U,D)}:A),u.limit&&u.limit<1/0&&(K.length>u.limit?K.length=u.limit:i.length===u.limit&&K.length<u.limit&&(h.dirty=!0)),d?Object.freeze(K):K}function ld(i,u){return ze(i.lower,u.lower)===0&&ze(i.upper,u.upper)===0&&!!i.lowerOpen==!!u.lowerOpen&&!!i.upperOpen==!!u.upperOpen}function i2(i,u,o,c){if(i===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var h=ze(i,u);if(h===0){if(o&&c)return 0;if(o)return 1;if(c)return-1}return h}function u2(i,u,o,c){if(i===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var h=ze(i,u);if(h===0){if(o&&c)return 0;if(o)return-1;if(c)return 1}return h}function s2(i,u){return i2(i.lower,u.lower,i.lowerOpen,u.lowerOpen)<=0&&u2(i.upper,u.upper,i.upperOpen,u.upperOpen)>=0}function o2(i,u,o,c){var h,d=tl["idb://".concat(i,"/").concat(u)];if(!d)return[];var v=d.queries[o];if(!v)return[null,!1,d,null];var p=c.query?c.query.index.name:null,g=v[p||""];if(!g)return[null,!1,d,null];switch(o){case"query":var C=(h=c.direction)!==null&&h!==void 0?h:"next",O=g.find(function(K){var A;return K.req.limit===c.limit&&K.req.values===c.values&&((A=K.req.direction)!==null&&A!==void 0?A:"next")===C&&ld(K.req.query.range,c.query.range)});if(O)return[O,!0,d,g];var N=g.find(function(K){var A,D="limit"in K.req?K.req.limit:1/0;return D>=c.limit&&((A=K.req.direction)!==null&&A!==void 0?A:"next")===C&&(c.values?K.req.values:!0)&&s2(K.req.query.range,c.query.range)});return[N,!1,d,g];case"count":var B=g.find(function(K){return ld(K.req.query.range,c.query.range)});return[B,!!B,d,g]}}function c2(i,u,o,c){i.subscribers.add(o),c.addEventListener("abort",function(){i.subscribers.delete(o),i.subscribers.size===0&&f2(i,u)})}function f2(i,u){setTimeout(function(){i.subscribers.size===0&&Mn(u,i)},3e3)}var h2={stack:"dbcore",level:0,name:"Cache",create:function(i){var u=i.schema.name,o=l(l({},i),{transaction:function(c,h,d){var v=i.transaction(c,h,d);if(h==="readwrite"){var p=new AbortController,g=p.signal,C=function(O){return function(){if(p.abort(),h==="readwrite"){for(var N=new Set,B=0,K=c;B<K.length;B++){var A=K[B],D=tl["idb://".concat(u,"/").concat(A)];if(D){var U=i.table(A),j=D.optimisticOps.filter(function(me){return me.trans===v});if(v._explicit&&O&&v.mutatedParts)for(var Q=0,G=Object.values(D.queries.query);Q<G.length;Q++)for(var H=G[Q],L=0,J=H.slice();L<J.length;L++){var I=J[L];ko(I.obsSet,v.mutatedParts)&&(Mn(H,I),I.subscribers.forEach(function(me){return N.add(me)}))}else if(j.length>0){D.optimisticOps=D.optimisticOps.filter(function(me){return me.trans!==v});for(var P=0,ae=Object.values(D.queries.query);P<ae.length;P++)for(var H=ae[P],Te=0,ue=H.slice();Te<ue.length;Te++){var I=ue[Te];if(I.res!=null&&v.mutatedParts)if(O&&!I.dirty){var le=Object.isFrozen(I.res),ce=ad(I.res,I.req,j,U,I,le);I.dirty?(Mn(H,I),I.subscribers.forEach(function(se){return N.add(se)})):ce!==I.res&&(I.res=ce,I.promise=F.resolve({result:ce}))}else I.dirty&&Mn(H,I),I.subscribers.forEach(function(se){return N.add(se)})}}}}N.forEach(function(me){return me()})}}};v.addEventListener("abort",C(!1),{signal:g}),v.addEventListener("error",C(!1),{signal:g}),v.addEventListener("complete",C(!0),{signal:g})}return v},table:function(c){var h=i.table(c),d=h.schema.primaryKey,v=l(l({},h),{mutate:function(p){var g=ie.trans;if(d.outbound||g.db._options.cache==="disabled"||g.explicit||g.idbtrans.mode!=="readwrite")return h.mutate(p);var C=tl["idb://".concat(u,"/").concat(c)];if(!C)return h.mutate(p);var O=h.mutate(p);return(p.type==="add"||p.type==="put")&&(p.values.length>=50||Fo(d,p).some(function(N){return N==null}))?O.then(function(N){var B=l(l({},p),{values:p.values.map(function(A,D){var U;if(N.failures[D])return A;var j=!((U=d.keyPath)===null||U===void 0)&&U.includes(".")?xe(A):l({},A);return ne(j,d.keyPath,N.results[D]),j})}),K=td(C,B,N);C.optimisticOps.push(K),queueMicrotask(function(){return p.mutatedParts&&_u(p.mutatedParts)})}):(C.optimisticOps.push(p),p.mutatedParts&&_u(p.mutatedParts),O.then(function(N){if(N.numFailures>0){Mn(C.optimisticOps,p);var B=td(C,p,N);B&&C.optimisticOps.push(B),p.mutatedParts&&_u(p.mutatedParts)}}),O.catch(function(){Mn(C.optimisticOps,p),p.mutatedParts&&_u(p.mutatedParts)})),O},query:function(p){var g;if(!ed(ie,h)||!nd("query",p))return h.query(p);var C=((g=ie.trans)===null||g===void 0?void 0:g.db._options.cache)==="immutable",O=ie,N=O.requery,B=O.signal,K=o2(u,c,"query",p),A=K[0],D=K[1],U=K[2],j=K[3];if(A&&D)A.obsSet=p.obsSet;else{var Q=h.query(p).then(function(G){var H=G.result;if(A&&(A.res=H),C){for(var L=0,J=H.length;L<J;++L)Object.freeze(H[L]);Object.freeze(H)}return G}).catch(function(G){return j&&A&&Mn(j,A),Promise.reject(G)});A={obsSet:p.obsSet,promise:Q,subscribers:new Set,type:"query",req:p,dirty:!1},j?j.push(A):(j=[A],U||(U=tl["idb://".concat(u,"/").concat(c)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),U.queries.query[p.query.index.name||""]=j)}return c2(A,j,N,B),A.promise.then(function(G){var H=ad(G.result,p,U==null?void 0:U.optimisticOps,h,A,C);return{result:C?H:xe(H)}})}});return v}});return o}};function Cu(i,u){return new Proxy(i,{get:function(o,c,h){return c==="db"?u:Reflect.get(o,c,h)}})}var Qt=function(){function i(u,o){var c=this;this._middlewares={},this.verno=0;var h=i.dependencies;this._options=o=l({addons:i.addons,autoOpen:!0,indexedDB:h.indexedDB,IDBKeyRange:h.IDBKeyRange,cache:"cloned",maxConnections:Mh},o),this._deps={indexedDB:o.indexedDB,IDBKeyRange:o.IDBKeyRange};var d=o.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var v={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:je,dbReadyPromise:null,cancelOpen:je,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:o.autoOpen};v.dbReadyPromise=new F(function(g){v.dbReadyResolve=g}),v.openCanceller=new F(function(g,C){v.cancelOpen=C}),this._state=v,this.name=u,this.on=Vr(this,"populate","blocked","versionchange","close",{ready:[go,je]}),this.once=function(g,C){var O=function(){for(var N=[],B=0;B<arguments.length;B++)N[B]=arguments[B];c.on(g).unsubscribe(O),C.apply(c,N)};return c.on(g,O)},this.on.ready.subscribe=Z(this.on.ready.subscribe,function(g){return function(C,O){i.vip(function(){var N=c._state;if(N.openComplete)N.dbOpenError||F.resolve().then(C),O&&g(C);else if(N.onReadyBeingFired)N.onReadyBeingFired.push(C),O&&g(C);else{g(C);var B=c;O||g(function K(){B.on.ready.unsubscribe(C),B.on.ready.unsubscribe(K)})}})}}),this.Collection=bg(this),this.Table=yg(this),this.Transaction=xg(this),this.Version=Qg(this),this.WhereClause=zg(this),this.on("versionchange",function(g){g.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(c.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(c.name,"'. Closing db now to resume the delete request.")),c.close({disableAutoOpen:!1})}),this.on("blocked",function(g){!g.newVersion||g.newVersion<g.oldVersion?console.warn("Dexie.delete('".concat(c.name,"') was blocked")):console.warn("Upgrade '".concat(c.name,"' blocked by other connection holding version ").concat(g.oldVersion/10))}),this._maxKey=Xr(o.IDBKeyRange),this._createTransaction=function(g,C,O,N){return new c.Transaction(g,C,O,c._options.chromeTransactionDurability,N)},this._fireOnBlocked=function(g){c.on("blocked").fire(g),Ir.toArray().filter(function(C){return C.name===c.name&&C!==c&&!C._state.vcFired}).map(function(C){return C.on("versionchange").fire(g)})},this.use(n2),this.use(h2),this.use(t2),this.use(Fg),this.use(Wg);var p=new Proxy(this,{get:function(g,C,O){if(C==="_vip")return!0;if(C==="table")return function(B){return Cu(c.table(B),p)};var N=Reflect.get(g,C,O);return N instanceof qh?Cu(N,p):C==="tables"?N.map(function(B){return Cu(B,p)}):C==="_createTransaction"?function(){var B=N.apply(this,arguments);return Cu(B,p)}:N}});this.vip=p,d.forEach(function(g){return g(c)})}return i.prototype.version=function(u){if(isNaN(u)||u<.1)throw new oe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new oe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var o=this._versions,c=o.filter(function(h){return h._cfg.version===u})[0];return c||(c=new this.Version(u),o.push(c),o.sort(Bg),c.stores({}),this._state.autoSchema=!1,c)},i.prototype._whenReady=function(u){var o=this;return this.idbdb&&(this._state.openComplete||ie.letThrough||this._vip)?u():new F(function(c,h){if(o._state.openComplete)return h(new oe.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen){h(new oe.DatabaseClosed);return}o.open().catch(je)}o._state.dbReadyPromise.then(c,h)}).then(u)},i.prototype.use=function(u){var o=u.stack,c=u.create,h=u.level,d=u.name;d&&this.unuse({stack:o,name:d});var v=this._middlewares[o]||(this._middlewares[o]=[]);return v.push({stack:o,create:c,level:h??10,name:d}),v.sort(function(p,g){return p.level-g.level}),this},i.prototype.unuse=function(u){var o=u.stack,c=u.name,h=u.create;return o&&this._middlewares[o]&&(this._middlewares[o]=this._middlewares[o].filter(function(d){return h?d.create!==h:c?d.name!==c:!1})),this},i.prototype.open=function(){var u=this;return Wa(Kt,function(){return Ig(u)})},i.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(Ir.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new F(function(o){u.dbReadyResolve=o}),u.openCanceller=new F(function(o,c){u.cancelOpen=c}))},i.prototype.close=function(u){var o=u===void 0?{disableAutoOpen:!0}:u,c=o.disableAutoOpen,h=this._state;c?(h.isBeingOpened&&h.cancelOpen(new oe.DatabaseClosed),this._close(),h.autoOpen=!1,h.dbOpenError=new oe.DatabaseClosed):(this._close(),h.autoOpen=this._options.autoOpen||h.isBeingOpened,h.openComplete=!1,h.dbOpenError=null)},i.prototype.delete=function(u){var o=this;u===void 0&&(u={disableAutoOpen:!0});var c=arguments.length>0&&typeof arguments[0]!="object",h=this._state;return new F(function(d,v){var p=function(){o.close(u);var g=o._deps.indexedDB.deleteDatabase(o.name);g.onsuccess=Ze(function(){Xg(o._deps,o.name),d()}),g.onerror=dt(v),g.onblocked=o._fireOnBlocked};if(c)throw new oe.InvalidArgument("Invalid closeOptions argument to db.delete()");h.isBeingOpened?h.dbReadyPromise.then(p):p()})},i.prototype.backendDB=function(){return this.idbdb},i.prototype.isOpen=function(){return this.idbdb!==null},i.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},i.prototype.hasFailed=function(){return this._state.dbOpenError!==null},i.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(i.prototype,"tables",{get:function(){var u=this;return f(this._allTables).map(function(o){return u._allTables[o]})},enumerable:!1,configurable:!0}),i.prototype.transaction=function(){var u=Pg.apply(this,arguments);return this._transaction.apply(this,u)},i.prototype._transaction=function(u,o,c){var h=this,d=ie.trans;(!d||d.db!==this||u.indexOf("!")!==-1)&&(d=null);var v=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var p,g;try{if(g=o.map(function(O){var N=O instanceof h.Table?O.name:O;if(typeof N!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return N}),u=="r"||u===Do)p=Do;else if(u=="rw"||u==No)p=No;else throw new oe.InvalidArgument("Invalid transaction mode: "+u);if(d){if(d.mode===Do&&p===No)if(v)d=null;else throw new oe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");d&&g.forEach(function(O){if(d&&d.storeNames.indexOf(O)===-1)if(v)d=null;else throw new oe.SubTransaction("Table "+O+" not included in parent transaction.")}),v&&d&&!d.active&&(d=null)}}catch(O){return d?d._promise(null,function(N,B){B(O)}):Pe(O)}var C=Fh.bind(null,this,p,g,d,c);return d?d._promise(p,C,"lock"):ie.trans?Wa(ie.transless,function(){return h._whenReady(C)}):this._whenReady(C)},i.prototype.table=function(u){if(!b(this._allTables,u))throw new oe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},i}(),d2=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",m2=function(){function i(u){this._subscribe=u}return i.prototype.subscribe=function(u,o,c){return this._subscribe(!u||typeof u=="function"?{next:u,error:o,complete:c}:u)},i.prototype[d2]=function(){return this},i}(),xu;try{xu={indexedDB:s.indexedDB||s.mozIndexedDB||s.webkitIndexedDB||s.msIndexedDB,IDBKeyRange:s.IDBKeyRange||s.webkitIDBKeyRange}}catch{xu={indexedDB:null,IDBKeyRange:null}}function rd(i){var u=!1,o,c=new m2(function(h){var d=Kn(i);function v(j){var Q=Hl();try{d&&Yl();var G=ua(i,j);return d&&(G=G.finally(sa)),G}finally{Q&&ql()}}var p=!1,g,C={},O={},N={get closed(){return p},unsubscribe:function(){p||(p=!0,g&&g.abort(),B&&fa.storagemutated.unsubscribe(D))}};h.start&&h.start(N);var B=!1,K=function(){return xo(U)};function A(){return ko(O,C)}var D=function(j){Tu(C,j),A()&&K()},U=function(){if(!(p||!xu.indexedDB)){C={};var j={};g&&g.abort(),g=new AbortController;var Q={subscr:j,signal:g.signal,requery:K,querier:i,trans:null},G=v(Q);B||(fa.storagemutated.subscribe(D),B=!0),Promise.resolve(G).then(function(H){u=!0,o=H,!(p||Q.signal.aborted)&&(A()?K():(O=j,A()?K():(C={},xo(function(){return!p&&h.next&&h.next(H)}))))},function(H){p||Q.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(H==null?void 0:H.name)||p||xo(function(){p||h.error&&h.error(H)}))})}};return setTimeout(K,0),N});return c.hasValue=function(){return u},c.getValue=function(){return o},c}var al=Qt;z(al,l(l({},nu),{delete:function(i){var u=new al(i,{addons:[]});return u.delete()},exists:function(i){return new al(i,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(i){try{return Zg(al.dependencies).then(i)}catch{return Pe(new oe.MissingAPI)}},defineClass:function(){function i(u){y(this,u)}return i},ignoreTransaction:function(i){return ie.trans?Wa(ie.transless||Kt,i):i()},vip:Qo,async:function(i){return function(){try{var u=Po(i.apply(this,arguments));return!u||typeof u.then!="function"?F.resolve(u):u}catch(o){return Pe(o)}}},spawn:function(i,u,o){try{var c=Po(i.apply(o,u||[]));return!c||typeof c.then!="function"?F.resolve(c):c}catch(h){return Pe(h)}},currentTransaction:{get:function(){return ie.trans||null}},waitFor:function(i,u){var o=F.resolve(typeof i=="function"?al.ignoreTransaction(i):i).timeout(u||6e4);return ie.trans?ie.trans.waitFor(o):o},Promise:F,debug:{get:function(){return wt},set:function(i){Sh(i)}},derive:X,extend:y,props:z,override:Z,Events:Vr,on:fa,liveQuery:rd,extendObservabilitySet:Tu,getByKeyPath:we,setByKeyPath:ne,delByKeyPath:bn,shallowClone:Ln,deepClone:xe,getObjectDiff:Jo,cmp:ze,asap:W,minKey:Ao,addons:[],connections:{get:Ir.toArray},errnames:po,dependencies:xu,cache:tl,semVer:Dh,version:Dh.split(".").map(function(i){return parseInt(i)}).reduce(function(i,u,o){return i+u/Math.pow(10,o*2)})})),al.maxKey=Xr(al.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(fa(yu,function(i){if(!ha){var u;u=new CustomEvent(Bo,{detail:i}),ha=!0,dispatchEvent(u),ha=!1}}),addEventListener(Bo,function(i){var u=i.detail;ha||ec(u)}));function ec(i){var u=ha;try{ha=!0,fa.storagemutated.fire(i),Io(i,!0)}finally{ha=u}}var ha=!1,da,nc=function(){};typeof BroadcastChannel<"u"&&(nc=function(){da=new BroadcastChannel(Bo),da.onmessage=function(i){return i.data&&ec(i.data)}},nc(),typeof da.unref=="function"&&da.unref(),fa(yu,function(i){ha||da.postMessage(i)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(i){if(!Qt.disableBfCache&&i.persisted){wt&&console.debug("Dexie: handling persisted pagehide"),da==null||da.close();for(var u=0,o=Ir.toArray();u<o.length;u++){var c=o[u];c.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(i){!Qt.disableBfCache&&i.persisted&&(wt&&console.debug("Dexie: handling persisted pageshow"),nc(),ec({all:new En(-1/0,[[]])}))}));function v2(i){return new Qr({add:i})}function y2(i){return new Qr({remove:i})}function p2(i,u){return new Qr({replacePrefix:[i,u]})}F.rejectionMapper=Pp,Sh(wt);var g2=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:Mh,Dexie:Qt,Entity:Bh,PropModification:Qr,RangeSet:En,add:v2,cmp:ze,default:Qt,liveQuery:rd,mergeRanges:Jr,rangesOverlap:$h,remove:y2,replacePrefix:p2});return l(Qt,g2,{default:Qt}),Qt})})(Bp);var S5=Bp.exports;const Wf=w2(S5),ev=Symbol.for("Dexie"),Zs=globalThis[ev]||(globalThis[ev]=Wf);if(Wf.semVer!==Zs.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Wf.semVer} and ${Zs.semVer}`);const{liveQuery:vT,mergeRanges:yT,rangesOverlap:pT,RangeSet:gT,cmp:bT,Entity:ET,PropModification:ST,replacePrefix:wT,add:TT,remove:_T,DexieYProvider:zT}=Zs;class w5 extends Zs{constructor(){super("bpc");id(this,"plans");this.version(1).stores({plans:"id, updatedAt"})}}const qa=new w5;function yh(){return new Date().toISOString()}function jp(e,n=""){const t=yh();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}async function T5(){return(await qa.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function nv(e){return qa.plans.get(e)}async function _5(e){const n=jp(x5(),e);return await qa.plans.put(n),n}async function z5(e,n){const t=await qa.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:yh()};return await qa.plans.put(a),a}function C5(){const e={};for(const n of yo){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function x5(){return crypto.randomUUID()}const ph=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"opportunity-analysis",title:{zh:"機會分析",en:"Opportunity Analysis"},lessons:[],plannedLessons:["s1.11-opportunity-analysis"],fields:[]},{id:"revenue-stream",title:{zh:"收入流：誰付錢、付什麼",en:"Revenue Stream: Who Pays, and For What"},lessons:["s1.01-who-pays"],fields:["product.stream.1.name"]},{id:"bundling",title:{zh:"價值綑綁",en:"Bundling"},lessons:["s1.02-bundling"],fields:[]},{id:"component-price",title:{zh:"元件單價",en:"Price per Component"},lessons:["s1.02-bundling"],fields:["product.stream.1.element.mainProduct.price"]},{id:"gross-margin",title:{zh:"毛利率",en:"Gross Profit Margin"},lessons:["s1.03-margin-is-a-choice"],fields:["product.stream.1.element.mainProduct.grossMargin.1"]},{id:"price-change",title:{zh:"價格變動",en:"Price Change"},lessons:["s1.04-price-level-vs-trajectory"],fields:["product.stream.1.element.mainProduct.priceChange.2"]},{id:"pricing-model",title:{zh:"收費模式",en:"Pricing Model"},lessons:["s1.06-renewal-math","s1.07-renewal-leverage"],plannedLessons:["s1.12-pricing-model"],fields:["product.stream.1.renewalRate"]},{id:"net-realization",title:{zh:"淨實現",en:"Net Realization"},lessons:["s1.05-net-realization","s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"],crossListedWith:"net-realization"}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],O5=`---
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
`,A5=`---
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
`,D5=`---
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
`,N5=`---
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
`,M5=`---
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
`,R5=`---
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
`,B5=`---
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
`,j5=`---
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
`,U5=`---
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
`,H5=`---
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
`,q5=`---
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
`,Y5=`---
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
`,L5=`---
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
`,K5=`---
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
`,G5=`---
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
`,Q5=`---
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
`,V5=`---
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
`,Z5=`---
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
`,k5=`---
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
`,X5=`---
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
`,$5=`---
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
`,I5=`---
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
`,P5=`---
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
`,J5=`---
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
`,F5=`---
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
`,W5=`---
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
`;function ew(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function vs(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const e0=/^([^:]+):\s*(.*)$/;function Up(e,n,t){return e[n].text.startsWith("- ")?tw(e,n,t):nw(e,n,t)}function nw(e,n,t){const a={};let l=n;for(;l<e.length&&e[l].indent===t&&!e[l].text.startsWith("- ");){const r=e0.exec(e[l].text);if(!r)break;const s=r[1].trim();if(r[2]!==""){a[s]=vs(r[2]),l+=1;continue}const f=e[l+1];if(f&&f.indent>t){const[m,y]=Up(e,l+1,f.indent);a[s]=m,l=y}else a[s]="",l+=1}return[a,l]}function tw(e,n,t){const a=[];let l=n;for(;l<e.length&&e[l].indent===t&&e[l].text.startsWith("- ");){const r=e[l].text.slice(2).trim(),s=e0.exec(r);if(!s){a.push(vs(r)),l+=1;continue}const f={[s[1].trim()]:vs(s[2])};l+=1;const m=t+2;for(;l<e.length&&e[l].indent===m&&!e[l].text.startsWith("- ");){const y=e0.exec(e[l].text);if(!y)break;f[y[1].trim()]=vs(y[2]),l+=1}a.push(f)}return[a,l]}function aw(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=Up(ew(n[1]),0,0),a=f=>typeof f=="string"?f:"",l=f=>{const m=f??{};return{zh:a(m.zh),en:a(m.en)}},r=f=>{const m=a(f),y=Number(m);return m!==""&&Number.isFinite(y)?y:0},s=f=>Array.isArray(f)?f.map(a):[];return{id:a(t.id),session:r(t.session),order:r(t.order),title:l(t.title),drivers:s(t.drivers),runtimeMinutes:r(t.runtimeMinutes),learningOutcome:l(t.learningOutcome),body:n[2].trim()}}const lw=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":O5,"../../content/s1-product/s1.02-bundling.mdx":A5,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":D5,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":N5,"../../content/s1-product/s1.05-net-realization.mdx":M5,"../../content/s1-product/s1.06-renewal-math.mdx":R5,"../../content/s1-product/s1.07-renewal-leverage.mdx":B5,"../../content/s1-product/s1.08-rd-investment.mdx":j5,"../../content/s1-product/s1.09-team-and-span.mdx":U5,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":H5,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":q5,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":Y5,"../../content/s2-gtm/s2.03-sales-ramp.mdx":L5,"../../content/s2-gtm/s2.04-channel-discount.mdx":K5,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":G5,"../../content/s2-gtm/s2.06-marketing-floor.mdx":Q5,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":V5,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":Z5,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":k5,"../../content/s3-mgmt/s3.02-span-of-control.mdx":X5,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":$5,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":I5,"../../content/s3-mgmt/s3.05-depreciation.mdx":P5,"../../content/s3-mgmt/s3.06-discount-rate.mdx":J5,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":F5,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":W5}),gh=Object.values(lw).map(aw).sort((e,n)=>e.session-n.session||e.order-n.order);function n0(e){return gh.filter(n=>n.session===e)}const rw=new Map(gh.map(e=>[e.id,e.session]));function iw(e,n){const t=e[n];return t==="read"||t==="done"}const uw=(()=>{const e=new Map;for(const n of ph)for(const t of n.items)for(const a of t.fields){const l=e.get(a)??[];for(const r of t.lessons)l.includes(r)||l.push(r);e.set(a,l)}return e})();function sw(e){return uw.get(e)??[]}function Hp(e){const n=rw.get(e);if(n!==1&&n!==2&&n!==3)return;const a=n0(n).findIndex(l=>l.id===e);if(!(a<0))return{session:n,unitIndex:a}}function qp(e,n){var f;const t=e.fields.length,a=e.fields.filter(m=>n.values[m]!==void 0).length,l=(((f=e.plannedLessons)==null?void 0:f.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:l};const r=e.lessons.every(m=>iw(n.progress,m));return{status:r&&a===t?"done":a>0||r?"partial":"todo",filled:a,total:t,planned:l}}function tv(e){return!e.progress.planned&&e.item.crossListedWith===void 0}function ow(e,n){const t=e.map(m=>{const y=m.items.map(_=>({item:_,progress:qp(_,n),target:_.lessons.length>0?Hp(_.lessons[0]):void 0})),T=y.filter(tv);return{section:m,rows:y,done:T.filter(_=>_.progress.status==="done").length,total:T.length}}),a=t.flatMap(m=>m.rows).filter(tv),l=a.filter(m=>m.progress.status==="done").length,r=a.length,s=r===0?0:Math.round(l/r*100),f=a.find(m=>m.progress.status!=="done"&&m.target!==void 0)??null;return{sections:t,overallDone:l,overallTotal:r,overallPct:s,next:f}}const t0={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},Yp={done:"已完成",partial:"進行中",todo:"未開始"};function cw({progress:e,values:n,onOpenItem:t}){const a=ow(ph,{progress:e,values:n});return S.jsxs("div",{className:"shell",children:[S.jsxs("main",{className:"shell-main",children:[S.jsxs("h1",{children:["商業計畫課程 ",S.jsx("span",{className:"shell-brand-en",children:"Business Plan Course"})]}),S.jsxs("p",{children:["總進度 ",S.jsxs("strong",{children:[a.overallPct,"%"]}),"（",a.overallDone," / ",a.overallTotal," 項完成）"]}),S.jsx("div",{role:"progressbar","aria-label":"總進度","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":a.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:S.jsx("div",{style:{width:`${a.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),a.next!==null&&a.next.target!==void 0&&S.jsx("p",{style:{marginTop:16},children:S.jsxs("button",{onClick:()=>t(a.next.target),children:["下一步：",a.next.item.title.zh]})}),a.sections.map(l=>S.jsxs("section",{style:{marginTop:24},children:[S.jsxs("h2",{children:[l.section.title.zh," ",S.jsx("span",{className:"shell-brand-en",children:l.section.title.en})," ","（",l.done," / ",l.total,"）"]}),S.jsx("ul",{style:{listStyle:"none",padding:0,margin:0},children:l.rows.map(r=>S.jsx(fw,{row:r,onOpenItem:t},r.item.id))})]},l.section.id))]}),S.jsx("footer",{className:"shell-footer",children:S.jsx("span",{children:"本機為主：你的資料只存在這台裝置。"})})]})}function fw({row:e,onOpenItem:n}){const{item:t,progress:a,target:l}=e,r=a.planned||l===void 0,s=a.planned?"施工中":a.total>0?`欄位 ${a.filled} / ${a.total}`:"";return S.jsx("li",{style:{margin:"2px 0"},children:S.jsxs("button",{disabled:r,"aria-label":`${t.title.zh}：${Yp[a.status]??a.status}`,onClick:()=>{l!==void 0&&n(l)},style:{display:"flex",gap:8,alignItems:"baseline",width:"100%",maxWidth:480,textAlign:"left",padding:"6px 10px",opacity:r?.55:1},children:[S.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:t0[a.status]??"#cbd5e1",flex:"none",alignSelf:"center"}}),S.jsxs("span",{children:[t.title.zh," ",S.jsx("small",{className:"shell-brand-en",children:t.title.en})]}),s!==""&&S.jsx("span",{style:{marginInlineStart:"auto",whiteSpace:"nowrap"},children:s})]})})}const hw="@session",dw="zh";function V(e,n){return e[n]}function Lp(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))Lp(n);return Object.freeze(e)}const k=Lp({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{previous:{zh:"上一場",en:"Previous session"},next:{zh:"下一場",en:"Next session"},finish:{zh:"看結果",en:"See the result"},unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},why:{zh:"為什麼問這個",en:"Why we ask"},range:{zh:"可填範圍",en:"Allowed range"},benchmark:{zh:"業界參考",en:"Industry benchmark"},unverified:{zh:"未驗證",en:"Unverified"},leverage:{zh:"高槓桿",en:"High leverage"},leverageHint:{zh:"這個數字對結果影響很大，值得多花時間。",en:"This number moves the result a lot. Worth your time."},defaults:{zh:"預設",en:"Default"},reset:{zh:"還原預設",en:"Reset to default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},menu:{navAria:{zh:"課程選單",en:"Course menu"},planned:{zh:"施工中",en:"In the works"}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"}},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});function Pt({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:l,className:r,hint:s}){const f=[a?l:void 0,s!==void 0?`${String(e)}-hint`:void 0].filter(m=>typeof m=="string").join(" ");return S.jsxs(S.Fragment,{children:[S.jsx("button",{type:t,className:["touch-target",r].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":f===""?void 0:f,children:e}),s!==void 0&&S.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:s})]})}const ga=[1,2,3],mw={1:k.sessions.s1,2:k.sessions.s2,3:k.sessions.s3};function vw({current:e,lang:n,blocked:t,reached:a,onGo:l}){const r=t.has(e);return S.jsxs("nav",{className:"session-nav","aria-label":V(k.a11y.mainNav,n),children:[S.jsx("ol",{className:"session-list",children:ga.filter(s=>s<=a).map(s=>S.jsx("li",{children:S.jsxs("button",{type:"button",className:["session-pill",s===e?"session-pill-current":"",t.has(s)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>l(s),"aria-current":s===e?"step":void 0,children:[V(mw[s],n),t.has(s)&&S.jsxs("span",{className:"session-flag",children:[" · ",V(k.nav.blocked,n)]})]})},s))}),S.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?V(k.nav.blocked,n):""})]})}function yw({lang:e,isFirst:n,isLast:t,nextBlocked:a,nextBlockedReason:l,onPrevious:r,onNext:s}){const f="next-blocked-reason";return S.jsxs("div",{className:"session-step",children:[S.jsx(Pt,{onClick:r,disabled:n,children:V(k.nav.previous,e)}),S.jsx(Pt,{onClick:s,disabled:a,describedBy:a?f:void 0,children:V(t?k.nav.finish:k.nav.next,e)}),S.jsx("span",{id:f,className:"nav-status",role:"status","aria-live":"polite",children:a?l??"":""})]})}const pw={product:1,gtm:2,operation:3};function gw({currentSession:e,progress:n,values:t,lang:a,onJump:l}){const[r,s]=ve.useState({});return S.jsx("nav",{className:"menu-nav","aria-label":V(k.menu.navAria,a),children:ph.map(f=>{const m=pw[f.id]===e,y=r[f.id]===!0;return S.jsxs("div",{className:"menu-nav-section",children:[S.jsx("button",{type:"button","aria-current":m?"true":void 0,"aria-expanded":y,onClick:()=>s(T=>({...T,[f.id]:!y})),children:V(f.title,a)}),y&&S.jsx("ul",{children:f.items.map(T=>{const _=qp(T,{progress:n,values:t}),b=T.lessons.length>0?Hp(T.lessons[0]):void 0;return S.jsx("li",{children:S.jsxs("button",{type:"button",disabled:b===void 0,onClick:()=>{b!==void 0&&l(b)},children:[S.jsx("span",{"data-status-dot":!0,"aria-label":Yp[_.status]??_.status,style:{background:t0[_.status]??t0.todo,width:10,height:10,borderRadius:9999,display:"inline-block"}}),V(T.title,a),_.planned&&S.jsx("span",{className:"menu-planned",children:V(k.menu.planned,a)})]})},T.id)})})]},f.id)})})}function bh({children:e,labelledBy:n,className:t,as:a="section"}){const l=a;return S.jsx(l,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const av=e=>{let n;const t=new Set,a=(y,T)=>{const _=typeof y=="function"?y(n):y;if(!Object.is(_,n)){const b=n;n=T??(typeof _!="object"||_===null)?_:Object.assign({},n,_),t.forEach(z=>z(n,b))}},l=()=>n,f={setState:a,getState:l,getInitialState:()=>m,subscribe:y=>(t.add(y),()=>t.delete(y))},m=n=e(a,l,f);return f},bw=e=>e?av(e):av;function Ew(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function Sw(e){return Ew(e.values,e.saved)}function ww(e){return bw()((t,a)=>({planId:e,values:{},saved:{},loading:!0,error:null,setValue(l,r){const s={...a().values,[l]:r};t({values:s})},reset(l){const{values:r,saved:s}=a();if(!(l in r))return;const f={...r};l in s?f[l]=s[l]:delete f[l],t({values:f})},async load(){try{const l=await qa.plans.get(e),r={...(l==null?void 0:l.values)??{}};t({values:r,saved:{...r},loading:!1,error:null})}catch(l){t({loading:!1,error:l instanceof Error?l.message:String(l)})}},async save(){const{planId:l,values:r}=a();try{const m={...await qa.plans.get(l)??jp(l),values:{...r},updatedAt:yh()};await qa.plans.put(m),t({saved:{...r},error:null})}catch(s){throw t({error:s instanceof Error?s.message:String(s)}),s}}}))}function Tw(e){const n=ve.useMemo(()=>ww(e),[e]);ve.useEffect(()=>{n.getState().load()},[n]);const t=ve.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,dirty:Sw(t),loading:t.loading,error:t.error}}const _w="modulepreload",zw=function(e,n){return new URL(e,n).href},lv={},Cw=function(n,t,a){let l=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),f=document.querySelector("meta[property=csp-nonce]"),m=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));l=Promise.allSettled(t.map(y=>{if(y=zw(y,a),y in lv)return;lv[y]=!0;const T=y.endsWith(".css"),_=T?'[rel="stylesheet"]':"";if(!!a)for(let R=s.length-1;R>=0;R--){const q=s[R];if(q.href===y&&(!T||q.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${y}"]${_}`))return;const z=document.createElement("link");if(z.rel=T?"stylesheet":_w,T||(z.as="script"),z.crossOrigin="",z.href=y,m&&z.setAttribute("nonce",m),document.head.appendChild(z),T)return new Promise((R,q)=>{z.addEventListener("load",R),z.addEventListener("error",()=>q(new Error(`Unable to preload CSS for ${y}`)))})}))}function r(s){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=s,window.dispatchEvent(f),!f.defaultPrevented)throw s}return l.then(s=>{for(const f of s||[])f.status==="rejected"&&r(f.reason);return n().catch(r)})},xw=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),Ow=async e=>(await Cw(()=>import("./engine-CkSnOP9x.js"),[],import.meta.url)).runProjection(e);function Aw(e=xw,n=Ow){let t=null,a=!1,l=!1,r=0,s=0;const f=new Map,m=z=>{l||(l=!0,console.warn(`[app/worker] engine worker unavailable (${z}); falling back to main-thread computation. The UI may stall on large projections.`))},y=z=>{a=!0,m(z)},T=()=>{if(a)return null;if(t!==null)return t;try{const z=e();return z.onmessage=R=>{const q=R.data;if(typeof(q==null?void 0:q.id)!="number")return;const X=f.get(q.id);X&&(f.delete(q.id),q.ok&&q.result!==void 0?X.resolve(q.result):X.reject(new Error(q.error??"engine.worker: unknown failure")))},z.onerror=R=>{y(typeof R=="object"&&R!==null&&"message"in R?String(R.message):"onerror");const q=[...f.values()];f.clear(),t=null;for(const X of q)X.reject(new Error("engine.worker: worker terminated during computation"))},t=z,z}catch(z){return y(z instanceof Error?z.message:String(z)),null}};return{computeProjection:z=>{const R=++r,X=(async()=>{const w=T();return w!==null?new Promise((E,x)=>{f.set(R,{resolve:E,reject:x}),w.postMessage({id:R,inputs:z})}):n(z)})();return Object.defineProperty(X,"requestId",{value:R,enumerable:!1}),X},terminateWorker(){const z=t;t=null;const R=[...f.values()];f.clear();for(const q of R)q.reject(new Error("engine.worker: client terminated"));try{z==null||z.terminate()}catch{}},get usingFallback(){return a},tryApply:z=>z<=s?!1:(s=z,!0)}}let Hc=null;function Dw(){return Hc===null&&(Hc=Aw()),Hc}const Nw=250;function Mw(e){const n=e.delayMs??Nw;let t=null,a=0,l=0,r=!1;const s=()=>{t!==null&&(clearTimeout(t),t=null);const f=++a;l=f,Promise.resolve().then(()=>e.run(f)).then(m=>{!r&&l===f&&e.publish(m,f)},m=>{!r&&l===f&&e.fail(m,f)})};return{schedule(){r=!1,t!==null&&clearTimeout(t),t=setTimeout(s,n)},flush(){t!==null&&s()},cancel(){r=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const Rw={result:null,loading:!1,error:null};function Bw(e,n=Dw()){let t=Rw;const a=new Set;let l=null;const r=m=>{t=m;for(const y of a)y()},s=n,f=Mw({delayMs:e,run:async()=>{const m=l;if(m===null)throw new Error("useProjection: scheduled with no inputs queued");const y=s.computeProjection(m);try{const T=await y;return s.tryApply(y.requestId)?T:null}catch(T){throw r({...t,loading:!1,error:jw(T)}),T}},publish:m=>{r(m===null?{...t,loading:!1}:{result:m,loading:!1,error:null})},fail:()=>{r({...t,loading:!1})}});return{subscribe(m){return a.add(m),()=>a.delete(m)},getSnapshot(){return t},push(m){l=m,t.result===null&&r({...t,loading:!0}),f.schedule()},flush(){f.flush()},dispose(){f.cancel(),a.clear()}}}function jw(e){return e instanceof Error?e.message:String(e)}function Uw(e){const n=ve.useMemo(()=>Bw(),[]);ve.useEffect(()=>()=>n.dispose(),[n]);const t=ve.useMemo(()=>JSON.stringify(e),[e]);ve.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=ve.useCallback(r=>n.subscribe(r),[n]),l=ve.useSyncExternalStore(a,n.getSnapshot);return{result:l.result,loading:l.loading,error:l.error}}function Hw({id:e,min:n,max:t,step:a,value:l,onChange:r,minLabel:s,maxLabel:f,disabled:m=!1}){return S.jsxs("div",{className:"slider-row",children:[S.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(l)?l:n,disabled:m,onChange:y=>r(Number(y.currentTarget.value)),"aria-valuetext":String(l)}),S.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[s,S.jsx("span",{className:"slider-bounds-sep",children:" → "}),f]})]})}function qw(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return Yw(a/100);default:return 1}}function Yw(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Kp({label:e,children:n,tone:t="neutral"}){return S.jsxs("details",{className:["tooltip",t==="warn"?"tooltip-warn":""].filter(Boolean).join(" "),children:[S.jsx("summary",{className:"tooltip-trigger",children:e}),S.jsx("div",{className:"tooltip-body",children:n})]})}const Lw=[1,3,6,12,24];function Gp(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function Kw(e,n){return Gp(e)?`${n}-input-term1`:`${n}-input`}function Gw({driver:e,value:n,lang:t,violations:a,onChange:l,onReset:r,dense:s=!1}){const f=ve.useId(),m=Kw(e,f),y=`${f}-why`,T=`${f}-hint`,_=`${f}-error`,b=a.filter(w=>w.level==="error"),z=a.filter(w=>w.level==="warning"),[R,q]=e.validRange??[void 0,void 0],X=R!==void 0&&q!==void 0&&typeof n=="number";return S.jsxs("div",{"data-driver-id":e.id,className:["field",s?"field-dense":"",e.leverage==="high"?"field-high-leverage":"",b.length>0?"field-error":""].filter(Boolean).join(" "),children:[S.jsxs("div",{className:"field-head",children:[S.jsx("label",{className:"field-label",htmlFor:m,children:V(e.label,t)}),e.leverage==="high"&&S.jsx("span",{className:"leverage-tag",title:V(k.form.leverageHint,t),children:V(k.form.leverage,t)})]}),S.jsx("p",{className:"field-question",children:V(e.question,t)}),e.why!==void 0&&S.jsx(Kp,{label:V(k.form.why,t),children:S.jsx("p",{id:y,children:V(e.why,t)})}),S.jsx(Qw,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:l,describedBy:[R!==void 0?T:"",b.length>0?_:""].filter(Boolean).join(" ")}),X&&S.jsx(Hw,{id:`${f}-slider`,min:R,max:q,step:qw(e.unit,R,q),value:typeof n=="number"?n:R,onChange:l,minLabel:Ot(R,e,t),maxLabel:Ot(q,e,t)}),R!==void 0&&q!==void 0&&S.jsxs("p",{id:T,className:"hint",children:[V(k.form.range,t),": ",Ot(R,e,t)," –"," ",Ot(q,e,t)]}),e.benchmarks!==void 0&&e.benchmarks.length>0&&S.jsx("ul",{className:"benchmarks",children:e.benchmarks.map((w,E)=>{const x=w.asOf==="unverified";return S.jsxs("li",{className:x?"benchmark-unverified":"",children:[S.jsx("span",{className:"benchmark-segment",children:w.segment})," ",S.jsxs("span",{className:"benchmark-range",children:[Ot(w.range[0],e,t)," – ",Ot(w.range[1],e,t)]})," ",x&&S.jsx("span",{className:"unverified-tag",children:V(k.form.unverified,t)})]},`${w.segment}-${String(E)}`)})}),S.jsxs("div",{id:_,className:"field-messages",role:"status","aria-live":"polite",children:[b.map(w=>S.jsx("p",{className:"msg-error",children:V(w.message,t)},w.ruleId)),z.map(w=>S.jsx("p",{className:"msg-warning",children:V(w.message,t)},w.ruleId))]}),S.jsx(Pt,{onClick:r,className:"field-reset",children:V(k.form.reset,t)})]})}function Qw({driver:e,inputId:n,uid:t,value:a,lang:l,onChange:r,describedBy:s}){var f,m;if(Gp(e))return S.jsx(Vw,{driver:e,inputId:n,uid:t,value:a,lang:l,onChange:r,describedBy:s});switch(e.unit){case"enum":return S.jsx("select",{id:n,value:String(a),"aria-describedby":s||void 0,onChange:y=>r(y.currentTarget.value),children:(e.enumValues??[]).map(y=>S.jsx("option",{value:y,children:y},y))});case"boolean":return S.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":s||void 0,onChange:y=>r(y.currentTarget.checked)});case"text":return S.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":s||void 0,onChange:y=>r(y.currentTarget.value)});default:return S.jsx("input",{id:n,type:"number",inputMode:"decimal",value:typeof a=="number"?a:"",min:(f=e.validRange)==null?void 0:f[0],max:(m=e.validRange)==null?void 0:m[1],step:e.unit==="percent"||e.unit==="ratio"?.01:1,"aria-describedby":s||void 0,onChange:y=>r(y.currentTarget.valueAsNumber)})}}function Vw({driver:e,inputId:n,uid:t,value:a,lang:l,onChange:r,describedBy:s}){const[f,m]=e.validRange??[1,60],y=typeof a=="number"?a:Number(a),T=Number.isFinite(y)?y:f,_=Lw.filter(E=>E>=f&&E<=m),b=_.includes(T),z=`${t}-term`,R=`${t}-term-other`,[q,X]=ve.useState(!1),w=q||!b;return S.jsxs("div",{className:"term-control",children:[S.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":V(e.label,l),children:_.map((E,x)=>S.jsxs("label",{className:"term-choice",htmlFor:x===0?n:`${t}-term${E}`,children:[S.jsx("input",{id:x===0?n:`${t}-term${E}`,type:"radio",name:z,value:E,checked:!w&&T===E,onChange:()=>{X(!1),r(E)}}),S.jsx("span",{className:"term-choice-text",children:E})]},E))}),S.jsxs("div",{className:"term-escape",children:[S.jsxs("label",{className:"term-escape-label",htmlFor:R,children:[S.jsx("input",{id:R,type:"radio",name:z,checked:w,onChange:()=>X(!0)}),S.jsx("span",{children:V(k.form.other,l)})]}),S.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",min:f,max:m,step:1,value:w?T:"",disabled:!w,"aria-label":`${V(k.form.other,l)} — ${V(k.form.range,l)} ${f}–${m}`,"aria-describedby":s||void 0,onChange:E=>r(E.currentTarget.valueAsNumber)}),S.jsx("span",{className:"hint","aria-hidden":"true",children:V(k.form.monthsSuffix,l)})]})]})}function Ot(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function li(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((l,r)=>{const s=`${n}-${String(r)}`;if(l.startsWith("`")&&l.endsWith("`")&&l.length>2){t.push(S.jsx("code",{className:"md-code",children:l.slice(1,-1)},s));return}if(l.startsWith("**")&&l.endsWith("**")&&l.length>4){t.push(S.jsx("strong",{children:l.slice(2,-2)},s));return}l!==""&&t.push(l)}),t}function rv(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function Zw(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function kw({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const r=n[a].trim();if(r===""){a+=1;continue}const s=/^(#{1,6})\s+(.*)$/.exec(r);if(s!==null){const y=Math.min(s[1].length+1,6),T=`h-${String(a)}`,_=li(s[2],T);t.push(y===2?S.jsx("h3",{children:_},T):y===3?S.jsx("h4",{children:_},T):S.jsx("h5",{children:_},T)),a+=1;continue}if(r.startsWith("|")&&a+1<n.length&&Zw(n[a+1].trim())){const y=rv(r);a+=2;const T=[];for(;a<n.length&&n[a].trim().startsWith("|");)T.push(rv(n[a].trim())),a+=1;const _=`t-${String(a)}`;t.push(S.jsx("div",{className:"wide-scroll",children:S.jsxs("table",{className:"md-table",children:[S.jsx("thead",{children:S.jsx("tr",{children:y.map((b,z)=>S.jsx("th",{scope:"col",children:li(b,`${_}-h${String(z)}`)},`${_}-h${String(z)}`))})}),S.jsx("tbody",{children:T.map((b,z)=>S.jsx("tr",{children:b.map((R,q)=>S.jsx("td",{children:li(R,`${_}-r${String(z)}c${String(q)}`)},`${_}-r${String(z)}c${String(q)}`))},`${_}-r${String(z)}`))})]})},_));continue}if(/^[-*]\s+/.test(r)){const y=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)y.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const T=`l-${String(a)}`;t.push(S.jsx("ul",{children:y.map((_,b)=>S.jsx("li",{children:li(_,`${T}-${String(b)}`)},`${T}-${String(b)}`))},T));continue}const f=[r];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)f.push(n[a].trim()),a+=1;const m=`p-${String(a)}`;t.push(S.jsx("p",{children:li(f.join(" "),m)},m))}return S.jsx("div",{className:"prose",children:t})}function Qp({lessons:e,progress:n,lang:t,onMark:a}){const[l,r]=ve.useState(!1);return ve.useEffect(()=>{if(!l)return;const s=f=>{f.key==="Escape"&&r(!1)};return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[l]),e.length===0?null:S.jsxs("span",{className:"lesson-balloon",children:[S.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":l,onClick:()=>r(s=>!s),children:V(k.teaching.button,t)}),l&&S.jsxs("div",{role:"dialog","aria-label":V(k.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",top:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[e.map(s=>{const f=n[s.id]??"todo";return S.jsxs("section",{"data-lesson-id":s.id,children:[S.jsx("h3",{children:V(s.title,t)}),S.jsxs("p",{className:"hint",children:[s.runtimeMinutes," ",V(k.unit.runtime,t)," ·"," ",V(k.unit.outcome,t)]}),S.jsx("p",{children:V(s.learningOutcome,t)}),S.jsx(kw,{source:s.body}),S.jsxs("div",{className:"mark-row",children:[S.jsx(Pt,{onClick:()=>a(s.id,"read"),children:V(k.unit.markRead,t)}),S.jsx(Pt,{onClick:()=>a(s.id,"done"),children:V(k.unit.markDone,t)}),(f==="read"||f==="done")&&S.jsx("span",{className:"hint",children:V(f==="done"?k.unit.done:k.unit.read,t)})]})]},s.id)}),S.jsx("div",{className:"mark-row",children:S.jsx(Pt,{onClick:()=>r(!1),children:V(k.teaching.close,t)})})]})]})}function Va(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function a0(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function Xw(e){const n=[];let t=[],a=Number.NaN;for(const l of e.drivers){const r=Va(l.id),s=(r==null?void 0:r.kind)==="quarter"?1:(r==null?void 0:r.n)??1;s!==a&&(t.length>0&&n.push(t),t=[],a=s),t.push(l)}return t.length>0&&n.push(t),n}function $w(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function Vp(e,n){if(e.length===0)return"";const t=e.map(m=>V(m.label,n));let a=t.reduce((m,y)=>$w(m,y),t[0]);const l=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),r=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));l>r&&(a=a.slice(0,l));const s=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));s>0&&(a=a.slice(0,s));const f=a.lastIndexOf(" ");return f>0&&(a=a.slice(0,f)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function Zp({values:e,width:n=96,height:t=28}){const a=e.filter(_=>typeof _=="number"&&Number.isFinite(_));if(a.length===0)return null;const l=Math.min(...a),s=Math.max(...a)-l,f=_=>e.length<=1?n/2:2+_/(e.length-1)*(n-4),m=_=>s===0?t/2:t-3-(_-l)/s*(t-6),y=e.map((_,b)=>typeof _=="number"&&Number.isFinite(_)?`${f(b).toFixed(1)},${m(_).toFixed(1)}`:null).filter(_=>_!==null),T=e.findIndex(_=>typeof _=="number"&&Number.isFinite(_));return S.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:y.length>=2?S.jsx("polyline",{points:y.join(" "),fill:"none",stroke:"currentColor",strokeWidth:"1.5"}):S.jsx("circle",{cx:f(T),cy:m(a[0]),r:"2.5",fill:"currentColor"})})}function Iw({series:e,values:n,filled:t,lang:a,violations:l,onChange:r,teaching:s}){var q,X;const f=Vp(e.drivers,a),m=Xw(e),y=e.drivers[0].question,T=(q=e.drivers.find(w=>w.why!==void 0))==null?void 0:q.why,_=(X=e.drivers.find(w=>{var E;return(((E=w.benchmarks)==null?void 0:E.length)??0)>0}))==null?void 0:X.benchmarks,b=e.drivers.some(w=>w.leverage==="high"),z=e.drivers.map(w=>{const E=t==null?void 0:t[w.id];return typeof E=="number"&&Number.isFinite(E)?E:void 0}),R=(s==null?void 0:s.lessonsFor(e.drivers.map(w=>w.id)))??[];return S.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[S.jsxs("div",{className:"field-head",children:[S.jsx("span",{className:"field-label",children:f}),b&&S.jsx("span",{className:"leverage-tag",title:V(k.form.leverageHint,a),children:V(k.form.leverage,a)}),R.length>0&&s!==void 0&&S.jsx(Qp,{lessons:R,progress:s.progress,lang:a,onMark:s.onMark})]}),S.jsx("p",{className:"field-question",children:V(y,a)}),T!==void 0&&S.jsx(Kp,{label:V(k.form.why,a),children:S.jsx("p",{children:V(T,a)})}),S.jsx(Zp,{values:z}),_!==void 0&&_.length>0&&S.jsx("ul",{className:"benchmarks",children:_.map((w,E)=>{const x=w.asOf==="unverified";return S.jsxs("li",{className:x?"benchmark-unverified":"",children:[S.jsx("span",{className:"benchmark-segment",children:w.segment})," ",S.jsxs("span",{className:"benchmark-range",children:[Ot(w.range[0],e.drivers[0],a)," –"," ",Ot(w.range[1],e.drivers[0],a)]})," ",x&&S.jsx("span",{className:"unverified-tag",children:V(k.form.unverified,a)})]},`${w.segment}-${String(E)}`)})}),S.jsx("div",{className:"series-cells",children:m.map((w,E)=>{const x=w[0],M=Va(x.id),Z=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return S.jsxs("div",{className:"series-group",children:[S.jsx("span",{className:"series-year",children:V(k.summary.yearN,a).replace("{n}",String(Z))}),S.jsx("div",{className:"series-cells-row",children:w.map(re=>S.jsx(Jw,{driver:re,value:n[re.id]??Pw(re),lang:a,violations:l.filter(W=>W.driverId===re.id),onChange:W=>r(re.id,W)},re.id))})]},`group-${String(E)}`)})})]})}function Pw(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function Jw({driver:e,value:n,lang:t,violations:a,onChange:l}){const s=`${ve.useId()}-error`,[f,m]=e.validRange??[void 0,void 0],y=a.filter(R=>R.level==="error"),T=a.filter(R=>R.level==="warning"),_=Va(e.id),b=(_==null?void 0:_.kind)==="quarter"?V(k.form.quarterCol,t).replace("{n}",String(_.n)):void 0,z=f!==void 0&&m!==void 0?`${V(k.form.range,t)}: ${Ot(f,e,t)} – ${Ot(m,e,t)}`:void 0;return S.jsxs("div",{"data-driver-id":e.id,className:["series-cell",y.length>0?"field-error":""].filter(Boolean).join(" "),children:[b!==void 0&&S.jsx("span",{className:"series-sub","aria-hidden":"true",children:b}),S.jsx("input",{type:"number",inputMode:"decimal",value:typeof n=="number"?n:"","aria-label":V(e.label,t),"aria-describedby":y.length>0||T.length>0?s:void 0,title:z,min:f,max:m,step:e.unit==="percent"||e.unit==="ratio"?.01:1,onChange:R=>l(R.currentTarget.valueAsNumber)}),S.jsxs("div",{id:s,className:"field-messages",role:"status","aria-live":"polite",children:[y.map(R=>S.jsx("p",{className:"msg-error",children:V(R.message,t)},R.ruleId)),T.map(R=>S.jsx("p",{className:"msg-warning",children:V(R.message,t)},R.ruleId))]})]})}function kp({rows:e,values:n,filled:t,lang:a,violations:l,onChange:r,onReset:s,teaching:f,dense:m=!1}){return e.length===0?null:S.jsx(S.Fragment,{children:e.map(y=>y.kind==="series"?S.jsx(Iw,{series:y.series,values:n,filled:t,lang:a,violations:l,onChange:r,onReset:s,teaching:f},y.series.base):S.jsxs("div",{className:"field-row",children:[S.jsx(Gw,{driver:y.driver,value:n[y.driver.id]??Fw(y.driver),lang:a,violations:l.filter(T=>T.driverId===y.driver.id),onChange:T=>r(y.driver.id,T),onReset:()=>s(y.driver.id),dense:m}),!m&&f!==void 0&&(()=>{const T=f.lessonsFor([y.driver.id]);return T.length>0?S.jsx(Qp,{lessons:T,progress:f.progress,lang:a,onMark:f.onMark}):null})()]},y.driver.id))})}function Fw(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function Ww(e,n){const t=new Map;for(const r of n){const s=a0(r.id),f=t.get(s);f!==void 0?f.push(r):t.set(s,[r])}const a=[],l=new Set;for(const r of e){const s=a0(r.id);if(l.has(s))continue;const f=t.get(s);f!==void 0&&f.length>=2&&Va(r.id)!==void 0?(l.add(s),a.push({kind:"series",series:{base:s,drivers:[...f].sort((m,y)=>{const T=_=>{const b=Va(_);return b===void 0?0:b.kind==="quarter"?b.n:1e3+b.n};return T(m.id)-T(y.id)})}})):(l.add(r.id),a.push({kind:"single",driver:r}))}return a}function eT(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function nT({drivers:e,values:n,lang:t,violations:a,onChange:l,onReset:r}){if(e.length===0)return null;const s="advanced-heading",f=e.map(m=>({kind:"single",driver:m}));return S.jsxs("details",{className:"advanced",children:[S.jsxs("summary",{id:s,className:"advanced-summary",children:[V(k.form.advanced,t),S.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),S.jsx("p",{className:"hint",children:V(k.form.advancedHint,t)}),S.jsx(kp,{rows:f,values:n,lang:t,violations:a,onChange:l,onReset:r,dense:!0})]})}const l0=[1,2,3,4,5];function r0(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function tT(e,n){const t=Va(e.id),a=Va(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function Xp(e){var a;const n=new Map;for(const l of e){if(((a=Va(l.id))==null?void 0:a.kind)!=="year")continue;const r=a0(l.id),s=n.get(r);s!==void 0?s.push(l):n.set(r,[l])}const t=[];for(const[l,r]of n)r.length>=2&&t.push({base:l,drivers:[...r].sort(tT)});return t}function aT(e,n=yo){const t=l0.map(()=>{});for(const a of Xp(n)){if(!a.base.endsWith("Change"))continue;const l=a.base.slice(0,-6);if(l===a.base)continue;const r=r0(e[l]);if(r===void 0)continue;let s=1;return l0.map(f=>{if(f>=2){const m=r0(e[`${a.base}.${String(f)}`]);m!==void 0&&(s*=1+m)}return r*s})}return t}function lT({values:e,lang:n,drivers:t=yo}){const a=[],l=aT(e,t);l.some(r=>r!==void 0)&&a.push({label:V(k.trajectory.priceLine,n),points:l});for(const r of Xp(t)){const s=l0.map(f=>r0(e[`${r.base}.${String(f)}`]));s.some(f=>f!==void 0)&&a.push({label:Vp(r.drivers,n),points:s})}return S.jsxs("section",{className:"summary-card trajectory-card","aria-label":V(k.trajectory.title,n),children:[S.jsx("h2",{children:V(k.trajectory.title,n)}),a.length===0?S.jsx("p",{className:"hint",children:V(k.trajectory.empty,n)}):S.jsxs(S.Fragment,{children:[S.jsx("p",{className:"hint",children:V(k.trajectory.hint,n)}),S.jsx("ul",{className:"trajectory-lines",children:a.map((r,s)=>S.jsxs("li",{children:[S.jsx("span",{className:"trajectory-label",children:r.label}),S.jsx(Zp,{values:r.points,width:140,height:32})]},`${r.label}-${String(s)}`))})]})]})}const iv=new Map;function rT(e){const n=iv.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return iv.set(e.test,t),t}function iT(e,n,t,a){if(a===void 0||a.length===0)return[];const l=[];for(const r of a){let s;try{s=rT(r)(n,t)}catch(f){l.push({ruleId:r.id,level:"error",driverId:e,message:{zh:`驗證規則 ${r.id} 無法執行：${f instanceof Error?f.message:String(f)}`,en:`Validation rule ${r.id} could not run: ${f instanceof Error?f.message:String(f)}`}});continue}s===!0&&l.push({ruleId:r.id,level:r.level,driverId:e,message:r.message})}return l}function uT(e,n,t){const a=[];for(const l of e)a.push(...iT(l,n[l],n,t.get(l)));return a}function qc(e){return e.some(n=>n.level==="error")}const sT={zh:"回選單",en:"Back to menu"};function Iu(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Yc(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function oT({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:l,onJump:r}){const[s,f]=ve.useState(dw),[m,y]=ve.useState(t),[T,_]=ve.useState(t),[b,z]=ve.useState(n),[R,q]=ve.useState(!1),[X,w]=ve.useState(()=>{const de=n0(t).length;return de===0?0:Math.min(Math.max(a,0),de-1)}),E=Tw(e),x=ve.useMemo(()=>({...C5(),...E.values}),[E.values]),M=ve.useMemo(()=>n0(m),[m]),Z=ve.useMemo(()=>E5(m),[m]),{rowsFor:re,memberIds:W,advanced:te}=ve.useMemo(()=>{const de=new Map;for(const Lt of Z)de.set(Lt.id,Lt);const Ce=new Set,Kn=new Map;for(const Lt of M){const Rl=[];for(const ia of Lt.drivers){const ht=de.get(ia);ht!==void 0&&(Rl.some(jl=>jl.id===ia)||Rl.push(ht))}const Bl=Ww(Rl,Z);Kn.set(Lt.id,Bl);for(const ia of Bl){const ht=ia.kind==="series"?ia.series.drivers:[ia.driver];for(const jl of ht)Ce.add(jl.id)}}return{rowsFor:Kn,memberIds:[...Ce],advanced:eT(m,Z,Ce)}},[M,Z,m]),we=ve.useMemo(()=>{const de=new Map;for(const Ce of Z)de.set(Ce.id,Ce.sanityRules);return de},[Z]),ne=ve.useMemo(()=>uT([...W,...te.map(de=>de.id)],x,we),[W,te,x,we]),bn=ve.useMemo(()=>qc(ne)?new Set([m]):new Set,[ne,m]),Ln=ve.useMemo(()=>({values:x}),[x]),Xa=Uw(Ln),$a=ve.useRef(m);ve.useEffect(()=>{$a.current!==m&&($a.current=m,w(0))},[m]);const Dn=M[X],ee=(Dn!==void 0?re.get(Dn.id):void 0)??[],pe=(()=>{const de=Dn!==void 0?b[Dn.id]??"todo":"todo";return de in uv?de:"todo"})(),{dirty:he,save:xe}=E;ve.useEffect(()=>{he&&xe()},[he,xe]);const He=ve.useCallback(de=>{z(Ce=>{const Kn={...Ce,...de};return z5(e,{tutorialProgress:Kn}),Kn})},[e]),Yt=ve.useCallback((de,Ce)=>He({[de]:Ce}),[He]),St=ve.useMemo(()=>({lessonsFor(de){const Ce=new Set;for(const Kn of de)for(const Lt of sw(Kn))Ce.add(Lt);return gh.filter(Kn=>Ce.has(Kn.id))},progress:b,onMark:Yt}),[b,Yt]),Nn=ve.useCallback(de=>{q(!1),y(de),_(Ce=>de>Ce?de:Ce),He({[hw]:String(de)})},[He]),ft=ve.useCallback(()=>{if(qc(ne))return;if(X<M.length-1){w(Ce=>Ce+1);return}const de=ga[ga.indexOf(m)+1];de===void 0?q(!0):Nn(de)},[ne,X,M.length,m,Nn]),Mn=ve.useCallback(()=>{if(X>0){w(Ce=>Ce-1);return}const de=ga[ga.indexOf(m)-1];de!==void 0&&Nn(de)},[X,m,Nn]);return S.jsxs("div",{className:"shell",children:[S.jsxs("header",{className:"shell-header",children:[S.jsx("span",{className:"shell-brand",children:V(k.brand,s)}),S.jsx("span",{className:"shell-brand-en",children:V(k.brandNote,s)}),S.jsx("span",{className:"header-spacer"}),l!==void 0&&S.jsx(Pt,{onClick:l,children:V(sT,s)}),S.jsxs("label",{className:"lang-switch",htmlFor:"wizard-lang",children:[V(k.language,s),S.jsxs("select",{id:"wizard-lang",value:s,onChange:de=>f(de.currentTarget.value),children:[S.jsx("option",{value:"zh",children:"中文"}),S.jsx("option",{value:"en",children:"English"})]})]})]}),S.jsx(vw,{current:m,lang:s,blocked:bn,reached:T,onGo:Nn}),S.jsx(gw,{currentSession:m,progress:b,values:E.values,lang:s,onJump:r??(()=>{})}),S.jsxs("main",{className:"shell-main wizard-main",children:[R?S.jsx(hT,{lang:s,projection:Xa,onRestart:()=>Nn(1)}):S.jsxs("div",{className:"wizard-form",children:[Dn!==void 0&&S.jsxs("div",{className:"unit-slim","data-unit-id":Dn.id,children:[S.jsx("h2",{children:V(Dn.title,s)}),S.jsxs("p",{className:"hint",children:[Dn.runtimeMinutes," ",V(k.unit.runtime,s)," ·"," ",V(uv[pe],s)]})]}),S.jsxs(bh,{className:"wizard-card",children:[S.jsx(kp,{rows:ee,values:x,filled:E.values,lang:s,violations:ne,teaching:St,onChange:(de,Ce)=>E.setValue(de,Ce),onReset:de=>E.reset(de)}),ee.length===0&&S.jsx("p",{className:"hint",children:V(k.form.noUnitDrivers,s)})]}),S.jsx(nT,{drivers:te,values:x,lang:s,violations:ne,onChange:(de,Ce)=>E.setValue(de,Ce),onReset:de=>E.reset(de)}),S.jsx(yw,{lang:s,isFirst:m===ga[0]&&X===0,isLast:m===ga[ga.length-1]&&X===M.length-1,nextBlocked:qc(ne),nextBlockedReason:V(k.nav.blocked,s),onPrevious:Mn,onNext:ft})]}),S.jsxs("aside",{className:"wizard-summary","aria-label":V(k.a11y.summaryRegion,s),children:[S.jsx(cT,{lang:s,projection:Xa}),S.jsx(lT,{values:E.values,lang:s})]})]}),S.jsx("footer",{className:"shell-footer",children:S.jsx("span",{children:V(k.localFirst,s)})})]})}const uv={todo:k.unit.todo,read:k.unit.read,done:k.unit.done};function cT({lang:e,projection:n}){const{result:t,loading:a,error:l}=n;return S.jsxs(bh,{className:"summary-card",children:[S.jsx("h2",{children:V(k.summary.title,e)}),l!==null&&S.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[V(k.summary.error,e),": ",l]}),l===null&&t===null&&a&&S.jsx("p",{role:"status","aria-live":"polite",children:V(k.summary.computing,e)}),l===null&&t===null&&!a&&S.jsx("p",{role:"status","aria-live":"polite",children:V(k.summary.waiting,e)}),t!==null&&S.jsx(fT,{lang:e,result:t})]})}function fT({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,l=[{label:V(k.summary.revenue,e),value:Iu(n.annual.revenue[0]??0,e)},{label:V(k.summary.grossProfit,e),value:Iu(n.annual.grossProfit[0]??0,e)},{label:V(k.summary.ebitda,e),value:Iu(n.annual.ebitda[0]??0,e)},{label:V(k.summary.cashTrough,e),value:Iu(t,e)},{label:V(k.summary.runway,e),value:a>0?V(k.summary.months,e).replace("{n}",String(a)):V(k.summary.never,e)}];return S.jsx("dl",{className:"summary-rows",children:l.map(r=>S.jsxs("div",{className:"summary-row",children:[S.jsx("dt",{children:r.label}),S.jsx("dd",{className:"tabular",children:r.value})]},r.label))})}function hT({lang:e,projection:n,onRestart:t}){const a="finish-title",l=n.result;return S.jsxs(bh,{labelledBy:a,className:"wizard-card finish-card",children:[S.jsx("h2",{id:a,children:V(k.finish.title,e)}),S.jsx("p",{children:V(k.finish.lede,e)}),l!==null&&S.jsx("div",{className:"wide-scroll",children:S.jsxs("table",{className:"md-table",children:[S.jsx("thead",{children:S.jsxs("tr",{children:[S.jsx("th",{scope:"col",children:V(k.summary.year,e)}),S.jsx("th",{scope:"col",children:V(k.summary.revenue,e)}),S.jsx("th",{scope:"col",children:V(k.summary.grossProfit,e)}),S.jsx("th",{scope:"col",children:V(k.summary.ebitda,e)})]})}),S.jsx("tbody",{children:l.annual.revenue.map((r,s)=>S.jsxs("tr",{children:[S.jsx("th",{scope:"row",children:V(k.summary.yearN,e).replace("{n}",String(s+1))}),S.jsx("td",{className:"tabular",children:Yc(l.annual.revenue[s]??0,e)}),S.jsx("td",{className:"tabular",children:Yc(l.annual.grossProfit[s]??0,e)}),S.jsx("td",{className:"tabular",children:Yc(l.annual.ebitda[s]??0,e)})]},s))})]})}),S.jsx("h3",{children:V(k.finish.nextSteps,e)}),S.jsxs("ul",{children:[S.jsx("li",{children:V(k.finish.step1,e)}),S.jsx("li",{children:V(k.finish.step2,e)}),S.jsx("li",{children:V(k.finish.step3,e)})]}),S.jsx(Pt,{disabled:!0,hint:V(k.finish.exportPlaceholder,e),children:V(k.finish.exportPlaceholder,e)}),S.jsx(Pt,{onClick:t,children:V(k.finish.restart,e)})]})}function dT(){const[e,n]=ve.useState(null),[t,a]=ve.useState(null),[l,r]=ve.useState({kind:"menu"});return ve.useEffect(()=>{let s=!1;return(async()=>{try{const m=(await T5())[0]??await _5(k.brand.zh);s||n(m)}catch(f){s||a(f instanceof Error?f.message:String(f))}})(),()=>{s=!0}},[]),t!==null?S.jsxs("div",{className:"shell",children:[S.jsx("main",{className:"shell-main",children:S.jsx("p",{className:"msg-error",role:"alert",children:t})}),S.jsx("footer",{className:"shell-footer",children:S.jsx("span",{children:k.localFirst.zh})})]}):e===null?S.jsx("div",{className:"shell",children:S.jsx("main",{className:"shell-main",children:S.jsx("p",{role:"status","aria-live":"polite",children:k.summary.computing.zh})})}):l.kind==="wizard"?S.jsx(oT,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:l.target.session,initialUnit:l.target.unitIndex,onExit:()=>{(async()=>{const s=await nv(e.id);s!==void 0&&n(s),r({kind:"menu"})})()},onJump:s=>{(async()=>{const f=await nv(e.id);f!==void 0&&n(f),r({kind:"wizard",target:s})})()}},`${String(l.target.session)}:${String(l.target.unitIndex)}`):S.jsx(cw,{progress:e.tutorialProgress,values:e.values,onOpenItem:s=>r({kind:"wizard",target:s})})}typeof document<"u"&&aS(WE,document);const $p=document.getElementById("root");if($p===null)throw new Error("main: #root is missing from index.html");FE.createRoot($p).render(S.jsx(ve.StrictMode,{children:S.jsx(dT,{})}));
