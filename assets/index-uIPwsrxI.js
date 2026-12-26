var eS=Object.defineProperty;var nS=(e,n,t)=>n in e?eS(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var Ai=(e,n,t)=>nS(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var np=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function tS(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Ay={exports:{}},Rc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var aS=Symbol.for("react.transitional.element"),rS=Symbol.for("react.fragment");function Dy(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:aS,type:e,key:a,ref:n!==void 0?n:null,props:t}}Rc.Fragment=rS;Rc.jsx=Dy;Rc.jsxs=Dy;Ay.exports=Rc;var u=Ay.exports,Ry={exports:{}},Ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jh=Symbol.for("react.transitional.element"),iS=Symbol.for("react.portal"),lS=Symbol.for("react.fragment"),sS=Symbol.for("react.strict_mode"),oS=Symbol.for("react.profiler"),uS=Symbol.for("react.consumer"),cS=Symbol.for("react.context"),dS=Symbol.for("react.forward_ref"),fS=Symbol.for("react.suspense"),hS=Symbol.for("react.memo"),My=Symbol.for("react.lazy"),mS=Symbol.for("react.activity"),pS=Symbol.for("react.view_transition"),tp=Symbol.iterator;function vS(e){return e===null||typeof e!="object"?null:(e=tp&&e[tp]||e["@@iterator"],typeof e=="function"?e:null)}var By={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Uy=Object.assign,Hy={};function Ml(e,n,t){this.props=e,this.context=n,this.refs=Hy,this.updater=t||By}Ml.prototype.isReactComponent={};Ml.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Ml.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ky(){}ky.prototype=Ml.prototype;function em(e,n,t){this.props=e,this.context=n,this.refs=Hy,this.updater=t||By}var nm=em.prototype=new ky;nm.constructor=em;Uy(nm,Ml.prototype);nm.isPureReactComponent=!0;var ap=Array.isArray;function Rf(){}var dn={H:null,A:null,T:null,S:null},Ly=Object.prototype.hasOwnProperty;function tm(e,n,t){var a=t.ref;return{$$typeof:Jh,type:e,key:n,ref:a!==void 0?a:null,props:t}}function yS(e,n){return tm(e.type,n,e.props)}function am(e){return typeof e=="object"&&e!==null&&e.$$typeof===Jh}function gS(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var rp=/\/+/g;function $d(e,n){return typeof e=="object"&&e!==null&&e.key!=null?gS(""+e.key):n.toString(36)}function bS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Rf,Rf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Li(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case Jh:case iS:o=!0;break;case My:return o=e._init,Li(o(e._payload),n,t,a,r)}}if(o)return r=r(e),o=a===""?"."+$d(e,0):a,ap(r)?(t="",o!=null&&(t=o.replace(rp,"$&/")+"/"),Li(r,n,t,"",function(p){return p})):r!=null&&(am(r)&&(r=yS(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(rp,"$&/")+"/")+o)),n.push(r)),1;o=0;var c=a===""?".":a+":";if(ap(e))for(var h=0;h<e.length;h++)a=e[h],i=c+$d(a,h),o+=Li(a,n,t,i,r);else if(h=vS(e),typeof h=="function")for(e=h.call(e),h=0;!(a=e.next()).done;)a=a.value,i=c+$d(a,h++),o+=Li(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Li(bS(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return o}function Qo(e,n,t){if(e==null)return e;var a=[],r=0;return Li(e,a,"","",function(i){return n.call(t,i,r++)}),a}function xS(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ip=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Yy(e){var n=dn.T,t={};t.types=n!==null?n.types:null,dn.T=t;try{var a=e(),r=dn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Rf,ip)}catch(i){ip(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),dn.T=n}}function qy(e){var n=dn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else Yy(qy.bind(null,e))}var SS={map:Qo,forEach:function(e,n,t){Qo(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Qo(e,function(){n++}),n},toArray:function(e){return Qo(e,function(n){return n})||[]},only:function(e){if(!am(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ae.Activity=mS;Ae.Children=SS;Ae.Component=Ml;Ae.Fragment=lS;Ae.Profiler=oS;Ae.PureComponent=em;Ae.StrictMode=sS;Ae.Suspense=fS;Ae.ViewTransition=pS;Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=dn;Ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return dn.H.useMemoCache(e)}};Ae.addTransitionType=qy;Ae.cache=function(e){return function(){return e.apply(null,arguments)}};Ae.cacheSignal=function(){return null};Ae.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Uy({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!Ly.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var o=Array(i),c=0;c<i;c++)o[c]=arguments[c+2];a.children=o}return tm(e.type,r,a)};Ae.createContext=function(e){return e={$$typeof:cS,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:uS,_context:e},e};Ae.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)Ly.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var c=Array(o),h=0;h<o;h++)c[h]=arguments[h+2];r.children=c}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)r[a]===void 0&&(r[a]=o[a]);return tm(e,i,r)};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(e){return{$$typeof:dS,render:e}};Ae.isValidElement=am;Ae.lazy=function(e){return{$$typeof:My,_payload:{_status:-1,_result:e},_init:xS}};Ae.memo=function(e,n){return{$$typeof:hS,type:e,compare:n===void 0?null:n}};Ae.startTransition=Yy;Ae.unstable_useCacheRefresh=function(){return dn.H.useCacheRefresh()};Ae.use=function(e){return dn.H.use(e)};Ae.useActionState=function(e,n,t){return dn.H.useActionState(e,n,t)};Ae.useCallback=function(e,n){return dn.H.useCallback(e,n)};Ae.useContext=function(e){return dn.H.useContext(e)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(e,n){return dn.H.useDeferredValue(e,n)};Ae.useEffect=function(e,n){return dn.H.useEffect(e,n)};Ae.useEffectEvent=function(e){return dn.H.useEffectEvent(e)};Ae.useId=function(){return dn.H.useId()};Ae.useImperativeHandle=function(e,n,t){return dn.H.useImperativeHandle(e,n,t)};Ae.useInsertionEffect=function(e,n){return dn.H.useInsertionEffect(e,n)};Ae.useLayoutEffect=function(e,n){return dn.H.useLayoutEffect(e,n)};Ae.useMemo=function(e,n){return dn.H.useMemo(e,n)};Ae.useOptimistic=function(e,n){return dn.H.useOptimistic(e,n)};Ae.useReducer=function(e,n,t){return dn.H.useReducer(e,n,t)};Ae.useRef=function(e){return dn.H.useRef(e)};Ae.useState=function(e){return dn.H.useState(e)};Ae.useSyncExternalStore=function(e,n,t){return dn.H.useSyncExternalStore(e,n,t)};Ae.useTransition=function(){return dn.H.useTransition()};Ae.version="19.3.1";Ry.exports=Ae;var q=Ry.exports,$y={exports:{}},Mc={},Py={exports:{}},Ky={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(te,ye){var F=te.length;te.push(ye);e:for(;0<F;){var de=F-1>>>1,K=te[de];if(0<r(K,ye))te[de]=ye,te[F]=K,F=de;else break e}}function t(te){return te.length===0?null:te[0]}function a(te){if(te.length===0)return null;var ye=te[0],F=te.pop();if(F!==ye){te[0]=F;e:for(var de=0,K=te.length,ae=K>>>1;de<ae;){var Se=2*(de+1)-1,Ke=te[Se],nn=Se+1,Fe=te[nn];if(0>r(Ke,F))nn<K&&0>r(Fe,Ke)?(te[de]=Fe,te[nn]=F,de=nn):(te[de]=Ke,te[Se]=F,de=Se);else if(nn<K&&0>r(Fe,F))te[de]=Fe,te[nn]=F,de=nn;else break e}}return ye}function r(te,ye){var F=te.sortIndex-ye.sortIndex;return F!==0?F:te.id-ye.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var o=Date,c=o.now();e.unstable_now=function(){return o.now()-c}}var h=[],p=[],y=1,E=null,g=3,w=!1,S=!1,_=!1,B=!1,j=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;function D(te){for(var ye=t(p);ye!==null;){if(ye.callback===null)a(p);else if(ye.startTime<=te)a(p),ye.sortIndex=ye.expirationTime,n(h,ye);else break;ye=t(p)}}function I(te){if(_=!1,D(te),!S)if(t(h)!==null)S=!0,Z||(Z=!0,De());else{var ye=t(p);ye!==null&&mn(I,ye.startTime-te)}}var Z=!1,J=-1,re=5,he=-1;function ce(){return B?!0:!(e.unstable_now()-he<re)}function Ge(){if(B=!1,Z){var te=e.unstable_now();he=te;var ye=!0;try{e:{S=!1,_&&(_=!1,z(J),J=-1),w=!0;var F=g;try{n:{for(D(te),E=t(h);E!==null&&!(E.expirationTime>te&&ce());){var de=E.callback;if(typeof de=="function"){E.callback=null,g=E.priorityLevel;var K=de(E.expirationTime<=te);if(te=e.unstable_now(),typeof K=="function"){E.callback=K,D(te),ye=!0;break n}E===t(h)&&a(h),D(te)}else a(h);E=t(h)}if(E!==null)ye=!0;else{var ae=t(p);ae!==null&&mn(I,ae.startTime-te),ye=!1}}break e}finally{E=null,g=F,w=!1}ye=void 0}}finally{ye?De():Z=!1}}}var De;if(typeof A=="function")De=function(){A(Ge)};else if(typeof MessageChannel<"u"){var hn=new MessageChannel,Ye=hn.port2;hn.port1.onmessage=Ge,De=function(){Ye.postMessage(null)}}else De=function(){j(Ge,0)};function mn(te,ye){J=j(function(){te(e.unstable_now())},ye)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(te){te.callback=null},e.unstable_forceFrameRate=function(te){0>te||125<te?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):re=0<te?Math.floor(1e3/te):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_next=function(te){switch(g){case 1:case 2:case 3:var ye=3;break;default:ye=g}var F=g;g=ye;try{return te()}finally{g=F}},e.unstable_requestPaint=function(){B=!0},e.unstable_runWithPriority=function(te,ye){switch(te){case 1:case 2:case 3:case 4:case 5:break;default:te=3}var F=g;g=te;try{return ye()}finally{g=F}},e.unstable_scheduleCallback=function(te,ye,F){var de=e.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?de+F:de):F=de,te){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=F+K,te={id:y++,callback:ye,priorityLevel:te,startTime:F,expirationTime:K,sortIndex:-1},F>de?(te.sortIndex=F,n(p,te),t(h)===null&&te===t(p)&&(_?(z(J),J=-1):_=!0,mn(I,F-de))):(te.sortIndex=K,n(h,te),S||w||(S=!0,Z||(Z=!0,De()))),te},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(te){var ye=g;return function(){var F=g;g=ye;try{return te.apply(this,arguments)}finally{g=F}}}})(Ky);Py.exports=Ky;var wS=Py.exports,Iy={exports:{}},Jn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var TS=q;function Vy(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ja(){}var ut={d:{f:Ja,r:function(){throw Error(Vy(522))},D:Ja,C:Ja,L:Ja,m:Ja,X:Ja,S:Ja,M:Ja},p:0,findDOMNode:null},ES=Symbol.for("react.portal"),zS=Symbol.for("react.recoverable"),lp=Symbol.for("react.optimistic_key");function CS(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ES,key:a==null?null:a===lp?lp:""+a,children:e,containerInfo:n,implementation:t}}var Ss=TS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Bc(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}Jn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ut;Jn.browser=function(e){return{$$typeof:zS,_reason:e}};Jn.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(Vy(299));return CS(e,n,null,t)};Jn.flushSync=function(e){var n=Ss.T,t=ut.p;try{if(Ss.T=null,ut.p=2,e)return e()}finally{Ss.T=n,ut.p=t,ut.d.f()}};Jn.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,ut.d.C(e,n))};Jn.prefetchDNS=function(e){typeof e=="string"&&ut.d.D(e)};Jn.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Bc(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?ut.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&ut.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};Jn.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Bc(n.as,n.crossOrigin);ut.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&ut.d.M(e)};Jn.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Bc(t,n.crossOrigin);ut.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};Jn.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Bc(n.as,n.crossOrigin);ut.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else ut.d.m(e)};Jn.requestFormReset=function(e){ut.d.r(e)};Jn.unstable_batchedUpdates=function(e,n){return e(n)};Jn.useFormState=function(e,n,t){return Ss.H.useFormState(e,n,t)};Jn.useFormStatus=function(){return Ss.H.useHostTransitionStatus()};Jn.version="19.3.1";function Gy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gy)}catch(e){console.error(e)}}Gy(),Iy.exports=Jn;var NS=Iy.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mn=wS,Qy=q,jS=NS;function V(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Zy(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function no(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Xy(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Fy(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function sp(e){if(no(e)!==e)throw Error(V(188))}function _S(e){var n=e.alternate;if(!n){if(n=no(e),n===null)throw Error(V(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return sp(r),e;if(i===a)return sp(r),n;i=i.sibling}throw Error(V(188))}if(t.return!==a.return)t=r,a=i;else{for(var o=!1,c=r.child;c;){if(c===t){o=!0,t=r,a=i;break}if(c===a){o=!0,a=r,t=i;break}c=c.sibling}if(!o){for(c=i.child;c;){if(c===t){o=!0,t=i,a=r;break}if(c===a){o=!0,a=i,t=r;break}c=c.sibling}if(!o)throw Error(V(189))}}if(t.alternate!==a)throw Error(V(190))}if(t.tag!==3)throw Error(V(188));return t.stateNode.current===t?e:n}function Wy(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Wy(e),n!==null)return n;e=e.sibling}return null}function bt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&bt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function gi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function op(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Jy(e){var n=[null,null],t=gi(e);return t===null||e1(n,e,t.child,{foundSelf:!1}),n}function e1(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&e1(e,n,t.child,a))return!0;t=t.sibling}return!1}function Rn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(V(559))}}var Ki=null,Mf=null;function OS(e,n,t){return e===t?!0:e===n?(Ki=e,!0):!1}function AS(e,n,t){return e===t?(Mf=e,!1):e===n?(Mf!==null&&(Ki=e),!0):!1}function up(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Bf(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var ln=Object.assign,DS=Symbol.for("react.element"),Zo=Symbol.for("react.transitional.element"),hs=Symbol.for("react.portal"),Ii=Symbol.for("react.fragment"),n1=Symbol.for("react.strict_mode"),Uf=Symbol.for("react.profiler"),t1=Symbol.for("react.consumer"),va=Symbol.for("react.context"),rm=Symbol.for("react.forward_ref"),Hf=Symbol.for("react.suspense"),kf=Symbol.for("react.suspense_list"),im=Symbol.for("react.memo"),ar=Symbol.for("react.lazy"),Lf=Symbol.for("react.activity"),RS=Symbol.for("react.legacy_hidden"),MS=Symbol.for("react.memo_cache_sentinel"),Yf=Symbol.for("react.view_transition"),BS=Symbol.for("react.recoverable"),cp=Symbol.iterator;function ns(e){return e===null||typeof e!="object"?null:(e=cp&&e[cp]||e["@@iterator"],typeof e=="function"?e:null)}var US=Symbol.for("react.client.reference");function qf(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===US?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Ii:return"Fragment";case Uf:return"Profiler";case n1:return"StrictMode";case Hf:return"Suspense";case kf:return"SuspenseList";case Lf:return"Activity";case Yf:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case hs:return"Portal";case va:return e.displayName||"Context";case t1:return(e._context.displayName||"Context")+".Consumer";case rm:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case im:return n=e.displayName||null,n!==null?n:qf(e.type)||"Memo";case ar:n=e._payload,e=e._init;try{return qf(e(n))}catch{}}return null}var ms=Array.isArray,je=Qy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ze=jS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ei={pending:!1,data:null,method:null,action:null},$f=[],Vi=-1;function Ta(e){return{current:e}}function Kn(e){0>Vi||(e.current=$f[Vi],$f[Vi]=null,Vi--)}function fn(e,n){Vi++,$f[Vi]=e.current,e.current=n}var xa=Ta(null),Hs=Ta(null),hr=Ta(null),Zu=Ta(null);function Xu(e,n){switch(fn(hr,n),fn(Hs,e),fn(xa,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Tv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Tv(n),e=E2(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Kn(xa),fn(xa,e)}function yl(){Kn(xa),Kn(Hs),Kn(hr)}function Pf(e){var n=e.memoizedState;n!==null&&(Nl._currentValue=n.memoizedState,fn(Zu,e)),n=xa.current;var t=E2(n,e.type);n!==t&&(fn(Hs,e),fn(xa,t))}function Fu(e){Hs.current===e&&(Kn(xa),Kn(Hs)),Zu.current===e&&(Kn(Zu),Nl._currentValue=ei)}var Pd,dp;function nr(e){if(Pd===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);Pd=n&&n[1]||"",dp=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pd+e+dp}var Kd=!1;function Id(e,n){if(!e||Kd)return"";Kd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var E=function(){throw Error()};if(Object.defineProperty(E.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(E,[])}catch(S){var g=S}Reflect.construct(e,[],E)}else{try{E.call()}catch(S){g=S}E=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),E=!0,new e}finally{E&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(S){g=S}(E=e())&&typeof E.catch=="function"&&E.catch(function(){})}}catch(S){if(S&&g&&typeof S.stack=="string")return[S.stack,g.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),o=i[0],c=i[1];if(o&&c){var h=o.split(`
`),p=c.split(`
`);for(r=a=0;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;for(;r<p.length&&!p[r].includes("DetermineComponentFrameRoot");)r++;if(a===h.length||r===p.length)for(a=h.length-1,r=p.length-1;1<=a&&0<=r&&h[a]!==p[r];)r--;for(;1<=a&&0<=r;a--,r--)if(h[a]!==p[r]){if(a!==1||r!==1)do if(a--,r--,0>r||h[a]!==p[r]){var y=`
`+h[a].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=a&&0<=r);break}}}finally{Kd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?nr(t):""}function HS(e,n){switch(e.tag){case 26:case 27:case 5:return nr(e.type);case 16:return nr("Lazy");case 13:return e.child!==n&&n!==null?nr("Suspense Fallback"):nr("Suspense");case 19:return nr("SuspenseList");case 0:case 15:return Id(e.type,!1);case 11:return Id(e.type.render,!1);case 1:return Id(e.type,!0);case 31:return nr("Activity");case 30:return nr("ViewTransition");default:return""}}function fp(e){try{var n="",t=null;do n+=HS(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Kf=Object.prototype.hasOwnProperty,lm=Mn.unstable_scheduleCallback,Vd=Mn.unstable_cancelCallback,kS=Mn.unstable_shouldYield,LS=Mn.unstable_requestPaint,At=Mn.unstable_now,YS=Mn.unstable_getCurrentPriorityLevel,a1=Mn.unstable_ImmediatePriority,r1=Mn.unstable_UserBlockingPriority,Wu=Mn.unstable_NormalPriority,qS=Mn.unstable_LowPriority,i1=Mn.unstable_IdlePriority,$S=Mn.log,PS=Mn.unstable_setDisableYieldValue,to=null,Dt=null;function lr(e){if(typeof $S=="function"&&PS(e),Dt&&typeof Dt.setStrictMode=="function")try{Dt.setStrictMode(to,e)}catch{}}var Rt=Math.clz32?Math.clz32:VS,KS=Math.log,IS=Math.LN2;function VS(e){return e>>>=0,e===0?32:31-(KS(e)/IS|0)|0}var Xo=256,Fo=262144,Wo=4194304;function Gr(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Uc(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?r=Gr(a):(o&=c,o!==0?r=Gr(o):t||(t=c&~e,t!==0&&(r=Gr(t))))):(c=a&~i,c!==0?r=Gr(c):o!==0?r=Gr(o):t||(t=a&~e,t!==0&&(r=Gr(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function ao(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function l1(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Rt(t),r=1<<a;n|=e[a],t&=~r}return n}function GS(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function s1(){var e=Wo;return Wo<<=1,!(Wo&62914560)&&(Wo=4194304),e}function Gd(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function ro(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function QS(e,n,t,a,r,i){var o=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var c=e.entanglements,h=e.expirationTimes,p=e.hiddenUpdates;for(t=o&~t;0<t;){var y=31-Rt(t),E=1<<y;c[y]=0,h[y]=-1;var g=p[y];if(g!==null)for(p[y]=null,y=0;y<g.length;y++){var w=g[y];w!==null&&(w.lane&=-536870913)}t&=~E}a!==0&&o1(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(o&~n))}function o1(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Rt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function u1(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Rt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function c1(e,n){var t=n&-n;return t=t&42?1:sm(t),t&(e.suspendedLanes|n)?0:t}function sm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function om(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function d1(){var e=Ze.p;return e!==0?e:(e=window.event,e===void 0?32:I2(e.type))}function hp(e,n){var t=Ze.p;try{return Ze.p=e,n()}finally{Ze.p=t}}var Pa=Math.random().toString(36).slice(2),$n="__reactFiber$"+Pa,xt="__reactProps$"+Pa,Bl="__reactContainer$"+Pa,mp="__reactEvents$"+Pa,ZS="__reactListeners$"+Pa,XS="__reactHandles$"+Pa,pp="__reactResources$"+Pa,io="__reactMarker$"+Pa,Ju="__reactLoad$"+Pa;function Hc(e){delete e[$n],delete e[xt],delete e[ZS],delete e[XS]}function Xr(e){var n;if(n=e[$n])return n;for(var t=e.parentNode;t;){if(n=t[Bl]||t[$n]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Av(e);e!==null;){if(t=e[$n])return t;e=Av(e)}return n}e=t,t=e.parentNode}return null}function Ul(e){if(e=e[$n]||e[Bl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function ps(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(V(33))}function ll(e){var n=e[pp];return n||(n=e[pp]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function kn(e){e[io]=!0}function f1(e){e[Ju]=void 0}var h1=new Set,m1={};function bi(e,n){gl(e,n),gl(e+"Capture",n)}function gl(e,n){for(m1[e]=n,e=0;e<n.length;e++)h1.add(n[e])}var FS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vp={},yp={};function WS(e){return Kf.call(yp,e)?!0:Kf.call(vp,e)?!1:FS.test(e)?yp[e]=!0:(vp[e]=!0,!1)}var Ie=!1;function gp(){var e=Ie;return Ie=!1,e}function Su(e,n,t){if(WS(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function Jo(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function _a(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Nt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function p1(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function JS(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(o){t=""+o,i.call(this,o)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function If(e){if(!e._valueTracker){var n=p1(e)?"checked":"value";e._valueTracker=JS(e,n,""+e[n])}}function v1(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=p1(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var ew=/[\n"\\]/g;function Vt(e){return e.replace(ew,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Vf(e,n,t,a,r,i,o,c){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),n!=null?o==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Nt(n)):e.value!==""+Nt(n)&&(e.value=""+Nt(n)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),n!=null?o==="number"&&e.value==n?Qd(e,Nt(e.value)):Qd(e,Nt(n)):t!=null?Qd(e,Nt(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Nt(c):e.removeAttribute("name")}function y1(e,n,t,a,r,i,o,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){If(e);return}t=t!=null?""+Nt(t):"",n=n!=null?""+Nt(n):t,c||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),If(e)}function Qd(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function sl(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Nt(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function g1(e,n,t){if(n!=null&&(n=""+Nt(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Nt(t):""}function b1(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(V(92));if(ms(a)){if(1<a.length)throw Error(V(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Nt(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),If(e)}function bl(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var nw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function bp(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||nw.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function x1(e,n,t){if(n!=null&&typeof n!="object")throw Error(V(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ie=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(bp(e,r,a),Ie=!0)}else for(var i in n)n.hasOwnProperty(i)&&bp(e,i,n[i])}function um(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),aw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wu(e){return aw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ya(){}var Gf=null;function cm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Gi=null,ol=null;function xp(e){var n=Ul(e);if(n&&(e=n.stateNode)){var t=e[xt]||null;e:switch(e=n.stateNode,n.type){case"input":if(Vf(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Vt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[xt]||null;if(!r)throw Error(V(90));Vf(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&v1(a)}break e;case"textarea":g1(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&sl(e,!!t.multiple,n,!1)}}}var Zd=!1;function S1(e,n,t){if(Zd)return e(n,t);Zd=!0;try{var a=e(n);return a}finally{if(Zd=!1,(Gi!==null||ol!==null)&&(Fc(),Gi&&(n=Gi,e=ol,ol=Gi=null,xp(n),e)))for(n=0;n<e.length;n++)xp(e[n])}}function ks(e,n){var t=e.stateNode;if(t===null)return null;var a=t[xt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(V(231,n,typeof t));return t}var Ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qf=!1;if(Ha)try{var ts={};Object.defineProperty(ts,"passive",{get:function(){Qf=!0}}),window.addEventListener("test",ts,ts),window.removeEventListener("test",ts,ts)}catch{Qf=!1}var sr=null,dm=null,Tu=null;function w1(){if(Tu)return Tu;var e,n=dm,t=n.length,a,r="value"in sr?sr.value:sr.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var o=t-e;for(a=1;a<=o&&n[t-a]===r[i-a];a++);return Tu=r.slice(e,1<a?1-a:void 0)}function Eu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function eu(){return!0}function Sp(){return!1}function ct(e){function n(t,a,r,i,o){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(t=e[c],this[c]=t?t(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?eu:Sp,this.isPropagationStopped=Sp,this}return ln(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=eu)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=eu)},persist:function(){},isPersistent:eu}),n}var Or={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kc=ct(Or),lo=ln({},Or,{view:0,detail:0}),rw=ct(lo),Xd,Fd,as,Lc=ln({},lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==as&&(as&&e.type==="mousemove"?(Xd=e.screenX-as.screenX,Fd=e.screenY-as.screenY):Fd=Xd=0,as=e),Xd)},movementY:function(e){return"movementY"in e?e.movementY:Fd}}),wp=ct(Lc),iw=ln({},Lc,{dataTransfer:0}),lw=ct(iw),sw=ln({},lo,{relatedTarget:0}),Wd=ct(sw),ow=ln({},Or,{animationName:0,elapsedTime:0,pseudoElement:0}),uw=ct(ow),cw=ln({},Or,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dw=ct(cw),fw=ln({},Or,{data:0}),Tp=ct(fw),hw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},mw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vw(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=pw[e])?!!n[e]:!1}function fm(){return vw}var yw=ln({},lo,{key:function(e){if(e.key){var n=hw[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Eu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?mw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fm,charCode:function(e){return e.type==="keypress"?Eu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Eu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gw=ct(yw),bw=ln({},Lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ep=ct(bw),xw=ln({},Or,{submitter:0}),Sw=ct(xw),ww=ln({},lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fm}),Tw=ct(ww),Ew=ln({},Or,{propertyName:0,elapsedTime:0,pseudoElement:0}),zw=ct(Ew),Cw=ln({},Lc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Nw=ct(Cw),jw=ln({},Or,{newState:0,oldState:0,source:0}),_w=ct(jw),Ow=[9,13,27,32],hm=Ha&&"CompositionEvent"in window,ws=null;Ha&&"documentMode"in document&&(ws=document.documentMode);var Aw=Ha&&"TextEvent"in window&&!ws,T1=Ha&&(!hm||ws&&8<ws&&11>=ws),zp=" ",Cp=!1;function E1(e,n){switch(e){case"keyup":return Ow.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function z1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Qi=!1;function Dw(e,n){switch(e){case"compositionend":return z1(n);case"keypress":return n.which!==32?null:(Cp=!0,zp);case"textInput":return e=n.data,e===zp&&Cp?null:e;default:return null}}function Rw(e,n){if(Qi)return e==="compositionend"||!hm&&E1(e,n)?(e=w1(),Tu=dm=sr=null,Qi=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return T1&&n.locale!=="ko"?null:n.data;default:return null}}var Mw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Np(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Mw[e.type]:n==="textarea"}function C1(e,n,t,a){Gi?ol?ol.push(a):ol=[a]:Gi=a,n=Sc(n,"onChange"),0<n.length&&(t=new kc("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Ts=null,Ls=null;function Bw(e){S2(e,0)}function Yc(e){var n=ps(e);if(v1(n))return e}function jp(e,n){if(e==="change")return n}var N1=!1;if(Ha){var Jd;if(Ha){var ef="oninput"in document;if(!ef){var _p=document.createElement("div");_p.setAttribute("oninput","return;"),ef=typeof _p.oninput=="function"}Jd=ef}else Jd=!1;N1=Jd&&(!document.documentMode||9<document.documentMode)}function Op(){Ts&&(Ts.detachEvent("onpropertychange",j1),Ls=Ts=null)}function j1(e){if(e.propertyName==="value"&&Yc(Ls)){var n=[];C1(n,Ls,e,cm(e)),S1(Bw,n)}}function Uw(e,n,t){e==="focusin"?(Op(),Ts=n,Ls=t,Ts.attachEvent("onpropertychange",j1)):e==="focusout"&&Op()}function Hw(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Yc(Ls)}function kw(e,n){if(e==="click")return Yc(n)}function Lw(e,n){if(e==="input"||e==="change")return Yc(n)}function Yw(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Bt=typeof Object.is=="function"?Object.is:Yw;function Ys(e,n){if(Bt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!Kf.call(n,r)||!Bt(e[r],n[r]))return!1}return!0}function Zf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ap(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dp(e,n){var t=Ap(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Ap(t)}}function _1(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?_1(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function O1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Zf(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=Zf(e.document)}return n}function mm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var qw=Ha&&"documentMode"in document&&11>=document.documentMode,Zi=null,Xf=null,Es=null,Ff=!1;function Rp(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Ff||Zi==null||Zi!==Zf(a)||(a=Zi,"selectionStart"in a&&mm(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Es&&Ys(Es,a)||(Es=a,a=Sc(Xf,"onSelect"),0<a.length&&(n=new kc("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=Zi)))}function qr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var Xi={animationend:qr("Animation","AnimationEnd"),animationiteration:qr("Animation","AnimationIteration"),animationstart:qr("Animation","AnimationStart"),transitionrun:qr("Transition","TransitionRun"),transitionstart:qr("Transition","TransitionStart"),transitioncancel:qr("Transition","TransitionCancel"),transitionend:qr("Transition","TransitionEnd")},nf={},A1={};Ha&&(A1=document.createElement("div").style,"AnimationEvent"in window||(delete Xi.animationend.animation,delete Xi.animationiteration.animation,delete Xi.animationstart.animation),"TransitionEvent"in window||delete Xi.transitionend.transition);function xi(e){if(nf[e])return nf[e];if(!Xi[e])return e;var n=Xi[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in A1)return nf[e]=n[t];return e}var D1=xi("animationend"),R1=xi("animationiteration"),M1=xi("animationstart"),$w=xi("transitionrun"),Pw=xi("transitionstart"),Kw=xi("transitioncancel"),B1=xi("transitionend"),U1=new Map,Wf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Wf.push("scrollEnd");function la(e,n){U1.set(e,n),bi(n,[e])}var Iw=0;function ka(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=ia.identifierPrefix;var t=Iw++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function Mp(e){if(e==null||typeof e=="string")return e;var n=null,t=pl;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Ka(e,n){return e=Mp(e),n=Mp(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var ec=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},$t=[],Fi=0,pm=0;function qc(){for(var e=Fi,n=pm=Fi=0;n<e;){var t=$t[n];$t[n++]=null;var a=$t[n];$t[n++]=null;var r=$t[n];$t[n++]=null;var i=$t[n];if($t[n++]=null,a!==null&&r!==null){var o=a.pending;o===null?r.next=r:(r.next=o.next,o.next=r),a.pending=r}i!==0&&H1(t,r,i)}}function $c(e,n,t,a){$t[Fi++]=e,$t[Fi++]=n,$t[Fi++]=t,$t[Fi++]=a,pm|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function vm(e,n,t,a){return $c(e,n,t,a),nc(e)}function Si(e,n){return $c(e,null,null,n),nc(e)}function H1(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-Rt(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function nc(e){if(50<Ms)throw Ms=0,Mu=null,Error(V(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Wi={};function Vw(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(e,n,t,a){return new Vw(e,n,t,a)}function ym(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ba(e,n){var t=e.alternate;return t===null?(t=yt(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function k1(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function zu(e,n,t,a,r,i){var o=0;if(a=e,typeof a=="function")ym(a)&&(o=1);else if(typeof a=="string")o=xT(e,t,xa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Lf:return e=yt(31,t,n,r),e.elementType=Lf,e.lanes=i,e;case Ii:return ni(t.children,r,i,n);case n1:o=8,r|=24;break;case Uf:return e=yt(12,t,n,r|2),e.elementType=Uf,e.lanes=i,e;case Hf:return e=yt(13,t,n,r),e.elementType=Hf,e.lanes=i,e;case kf:return e=yt(19,t,n,r),e.elementType=kf,e.lanes=i,e;case RS:case Yf:return e=r|32,e=yt(30,t,n,e),e.elementType=Yf,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case va:o=10;break e;case t1:o=9;break e;case rm:o=11;break e;case im:o=14;break e;case ar:o=16,a=null;break e}o=29,t=Error(V(130,e===null?"null":typeof e,"")),a=null}return n=yt(o,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function ni(e,n,t,a){return e=yt(7,e,a,n),e.lanes=t,e}function tf(e,n,t){return e=yt(6,e,null,n),e.lanes=t,e}function L1(e){var n=yt(18,null,null,0);return n.stateNode=e,n}function af(e,n,t){return n=yt(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Bp=new WeakMap;function Gt(e,n){if(typeof e=="object"&&e!==null){var t=Bp.get(e);return t!==void 0?t:(n={value:e,source:n,stack:fp(n)},Bp.set(e,n),n)}return{value:e,source:n,stack:fp(n)}}var Ji=[],el=0,tc=null,qs=0,Pt=[],Kt=0,Tr=null,ga=1,ba="";function Da(e,n){Ji[el++]=qs,Ji[el++]=tc,tc=e,qs=n}function Y1(e,n,t){Pt[Kt++]=ga,Pt[Kt++]=ba,Pt[Kt++]=Tr,Tr=e;var a=ga;e=ba;var r=32-Rt(a)-1;a&=~(1<<r),t+=1;var i=32-Rt(n)+r;if(30<i){var o=r-r%5;i=(a&(1<<o)-1).toString(32),a>>=o,r-=o,ga=1<<32-Rt(n)+r|t<<r|a,ba=i+e}else ga=1<<i|t<<r|a,ba=e}function Pc(e){e.return!==null&&(Da(e,1),Y1(e,1,0))}function gm(e){for(;e===tc;)tc=Ji[--el],Ji[el]=null,qs=Ji[--el],Ji[el]=null;for(;e===Tr;)Tr=Pt[--Kt],Pt[Kt]=null,ba=Pt[--Kt],Pt[Kt]=null,ga=Pt[--Kt],Pt[Kt]=null}function q1(e,n){Pt[Kt++]=ga,Pt[Kt++]=ba,Pt[Kt++]=Tr,ga=n.id,ba=n.overflow,Tr=e}var Ln=null,cn=null,He=!1,mr=null,Qt=!1,Jf=Error(V(519));function Er(e){var n=Error(V(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw $s(Gt(n,e)),Jf}function Up(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[$n]=e,n[xt]=a,t){case"dialog":ke("cancel",n),ke("close",n);break;case"iframe":case"object":case"embed":ke("load",n);break;case"video":case"audio":for(t=0;t<Vs.length;t++)ke(Vs[t],n);break;case"source":ke("error",n);break;case"img":case"image":case"link":ke("error",n),ke("load",n);break;case"details":ke("toggle",n);break;case"input":ke("invalid",n),y1(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ke("invalid",n);break;case"textarea":ke("invalid",n),b1(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||T2(n.textContent,t)?(a.popover!=null&&(ke("beforetoggle",n),ke("toggle",n)),a.onScroll!=null&&ke("scroll",n),a.onScrollEnd!=null&&ke("scrollend",n),a.onClick!=null&&(n.onclick=ya),n=!0):n=!1,n||Er(e,!0)}function ac(e){for(Ln=e.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Qt=!1;return;case 27:case 3:Qt=!0;return;default:Ln=Ln.return}}function Di(e){if(e!==Ln)return!1;if(!He)return ac(e),He=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Hh(e.type,e.memoizedProps)),t=!t),t&&cn&&Er(e),ac(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));cn=Ov(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));cn=Ov(e)}else n===27?(n=cn,Ar(e.type)?(e=qh,qh=null,cn=e):cn=n):cn=Ln?Zt(e.stateNode.nextSibling):null;return!0}function oi(){cn=Ln=null,He=!1}function rf(){var e=mr;return e!==null&&(pt===null?pt=e:pt.push.apply(pt,e),mr=null),e}function $s(e){mr===null?mr=[e]:mr.push(e)}var eh=Ta(null),wi=null,Ra=null;function or(e,n,t){fn(eh,n._currentValue),n._currentValue=t}function Ua(e){e._currentValue=eh.current,Kn(eh)}function Cu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function nh(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var o=r.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=r;for(var h=0;h<n.length;h++)if(c.context===n[h]){i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Cu(i.return,t,e),a||(o=null);break e}i=c.next}}else if(r.tag===18){if(o=r.return,o===null)throw Error(V(341));o.lanes|=t,i=o.alternate,i!==null&&(i.lanes|=t),Cu(o,t,e),o=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),Cu(r.return,t,e),o=r.child,o=o!==null?o.sibling:null):o=r.child;if(o!==null)o.return=r;else for(o=r;o!==null;){if(o===e){o=null;break}if(r=o.sibling,r!==null){r.return=o.return,o=r;break}o=o.return}r=o}}function ui(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var o=r.alternate;if(o===null)throw Error(V(387));if(o=o.memoizedProps,o!==null){var c=r.type;Bt(r.pendingProps.value,o.value)||(e!==null?e.push(c):e=[c])}}else if(r===Zu.current){if(o=r.alternate,o===null)throw Error(V(387));o.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Nl):e=[Nl])}r=r.return}return e!==null&&nh(n,e,t,a),n.flags|=262144,e!==null}function rc(e){for(e=e.firstContext;e!==null;){if(!Bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ci(e){wi=e,Ra=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return $1(wi,e)}function nu(e,n){return wi===null&&ci(e),$1(e,n)}function $1(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Ra===null){if(e===null)throw Error(V(308));Ra=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ra=Ra.next=n;return t}var Gw=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},Qw=Mn.unstable_scheduleCallback,Zw=Mn.unstable_NormalPriority,jn={$$typeof:va,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function bm(){return{controller:new Gw,data:new Map,refCount:0}}function so(e){e.refCount--,e.refCount===0&&Qw(Zw,function(){e.controller.abort()})}function Hp(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var vs=null;function Xw(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var zs=null,th=0,di=0,ul=null;function Fw(e,n){if(zs===null){var t=zs=[];th=0,di=Gm(),ul={status:"pending",value:void 0,then:function(a){t.push(a)}}}return th++,n.then(kp,kp),n}function kp(){if(--th===0&&(vs=null,zs!==null)){ul!==null&&(ul.status="fulfilled");var e=zs;zs=null,di=0,ul=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function Ww(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var Lp=je.S;je.S=function(e,n){if(l2=At(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Fw(e,n),vs!==null)for(var t=El;t!==null;)Hp(t,vs),t=t.next;if(t=e.types,t!==null){for(var a=El;a!==null;)Hp(a,t),a=a.next;if(di!==0){a=vs,a===null&&(a=vs=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}Lp!==null&&Lp(e,n)};var ti=Ta(null);function xm(){var e=ti.current;return e!==null?e:rn.pooledCache}function Nu(e,n){n===null?fn(ti,ti.current):fn(ti,n.pool)}function P1(){var e=xm();return e===null?null:{parent:jn._currentValue,pool:e}}var Hl=Error(V(460)),Sm=Error(V(474)),Kc=Error(V(542)),ic={then:function(){}};function Yp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function K1(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(ya,ya),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$p(e),e===void 0&&!("reason"in n)?Error(V(600)):e;default:if(typeof n.status=="string")n.then(ya,ya);else{if(e=rn,e!==null&&100<e.shellSuspendCounter)throw Error(V(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,$p(e),e}throw ai=n,Hl}}function Qr(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ai=t,Hl):t}}var ai=null;function qp(){if(ai===null)throw Error(V(459));var e=ai;return ai=null,e}function $p(e){if(e===Hl||e===Kc)throw Error(V(483))}var cl=null,Ps=0;function tu(e){var n=Ps;return Ps+=1,cl===null&&(cl=[]),K1(cl,e,n)}function er(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function au(e,n){throw n.$$typeof===DS?Error(V(525)):(e=Object.prototype.toString.call(n),Error(V(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function I1(e){function n(j,z){if(e){var A=j.deletions;A===null?(j.deletions=[z],j.flags|=16):A.push(z)}}function t(j,z){if(!e)return null;for(;z!==null;)n(j,z),z=z.sibling;return null}function a(j){for(var z=new Map;j!==null;)j.key===null?z.set(j.index,j):z.set(j.key,j),j=j.sibling;return z}function r(j,z){return j=Ba(j,z),j.index=0,j.sibling=null,j}function i(j,z,A){return j.index=A,e?(A=j.alternate,A!==null?(A=A.index,A<z?(j.flags|=2,z):A):(j.flags|=134217730,z)):(j.flags|=1048576,z)}function o(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function c(j,z,A,D){return z===null||z.tag!==6?(z=tf(A,j.mode,D),z.return=j,z):(z=r(z,A),z.return=j,z)}function h(j,z,A,D){var I=A.type;return I===Ii?(j=y(j,z,A.props.children,D,A.key),er(j,A),j):z!==null&&(z.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===ar&&Qr(I)===z.type)?(z=r(z,A.props),er(z,A),z.return=j,z):(z=zu(A.type,A.key,A.props,null,j.mode,D),er(z,A),z.return=j,z)}function p(j,z,A,D){return z===null||z.tag!==4||z.stateNode.containerInfo!==A.containerInfo||z.stateNode.implementation!==A.implementation?(z=af(A,j.mode,D),z.return=j,z):(z=r(z,A.children||[]),z.return=j,z)}function y(j,z,A,D,I){return z===null||z.tag!==7?(z=ni(A,j.mode,D,I),z.return=j,z):(z=r(z,A),z.return=j,z)}function E(j,z,A){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=tf(""+z,j.mode,A),z.return=j,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case Zo:return A=zu(z.type,z.key,z.props,null,j.mode,A),er(A,z),A.return=j,A;case hs:return z=af(z,j.mode,A),z.return=j,z;case ar:return z=Qr(z),E(j,z,A)}if(ms(z)||ns(z))return z=ni(z,j.mode,A,null),z.return=j,z;if(typeof z.then=="function")return E(j,tu(z),A);if(z.$$typeof===va)return E(j,nu(j,z),A);au(j,z)}return null}function g(j,z,A,D){var I=z!==null?z.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return I!==null?null:c(j,z,""+A,D);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case Zo:return A.key===I?h(j,z,A,D):null;case hs:return A.key===I?p(j,z,A,D):null;case ar:return A=Qr(A),g(j,z,A,D)}if(ms(A)||ns(A))return I!==null?null:y(j,z,A,D,null);if(typeof A.then=="function")return g(j,z,tu(A),D);if(A.$$typeof===va)return g(j,z,nu(j,A),D);au(j,A)}return null}function w(j,z,A,D,I){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return j=j.get(A)||null,c(z,j,""+D,I);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Zo:return j=j.get(D.key===null?A:D.key)||null,h(z,j,D,I);case hs:return j=j.get(D.key===null?A:D.key)||null,p(z,j,D,I);case ar:return D=Qr(D),w(j,z,A,D,I)}if(ms(D)||ns(D))return j=j.get(A)||null,y(z,j,D,I,null);if(typeof D.then=="function")return w(j,z,A,tu(D),I);if(D.$$typeof===va)return w(j,z,A,nu(z,D),I);au(z,D)}return null}function S(j,z,A,D){for(var I=null,Z=null,J=z,re=z=0,he=null;J!==null&&re<A.length;re++){J.index>re?(he=J,J=null):he=J.sibling;var ce=g(j,J,A[re],D);if(ce===null){J===null&&(J=he);break}e&&J&&ce.alternate===null&&n(j,J),z=i(ce,z,re),Z===null?I=ce:Z.sibling=ce,Z=ce,J=he}if(re===A.length)return t(j,J),He&&Da(j,re),I;if(J===null){for(;re<A.length;re++)J=E(j,A[re],D),J!==null&&(z=i(J,z,re),Z===null?I=J:Z.sibling=J,Z=J);return He&&Da(j,re),I}for(J=a(J);re<A.length;re++)he=w(J,j,re,A[re],D),he!==null&&(e&&(ce=he.alternate,ce!==null&&J.delete(ce.key===null?re:ce.key)),z=i(he,z,re),Z===null?I=he:Z.sibling=he,Z=he);return e&&J.forEach(function(Ge){return n(j,Ge)}),He&&Da(j,re),I}function _(j,z,A,D){if(A==null)throw Error(V(151));for(var I=null,Z=null,J=z,re=z=0,he=null,ce=A.next();J!==null&&!ce.done;re++,ce=A.next()){J.index>re?(he=J,J=null):he=J.sibling;var Ge=g(j,J,ce.value,D);if(Ge===null){J===null&&(J=he);break}e&&J&&Ge.alternate===null&&n(j,J),z=i(Ge,z,re),Z===null?I=Ge:Z.sibling=Ge,Z=Ge,J=he}if(ce.done)return t(j,J),He&&Da(j,re),I;if(J===null){for(;!ce.done;re++,ce=A.next())ce=E(j,ce.value,D),ce!==null&&(z=i(ce,z,re),Z===null?I=ce:Z.sibling=ce,Z=ce);return He&&Da(j,re),I}for(J=a(J);!ce.done;re++,ce=A.next())ce=w(J,j,re,ce.value,D),ce!==null&&(e&&(he=ce.alternate,he!==null&&J.delete(he.key===null?re:he.key)),z=i(ce,z,re),Z===null?I=ce:Z.sibling=ce,Z=ce);return e&&J.forEach(function(De){return n(j,De)}),He&&Da(j,re),I}function B(j,z,A,D){if(typeof A=="object"&&A!==null&&A.type===Ii&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case Zo:e:{for(var I=A.key;z!==null;){if(z.key===I){if(I=A.type,I===Ii){if(z.tag===7){t(j,z.sibling),D=r(z,A.props.children),er(D,A),D.return=j,j=D;break e}}else if(z.elementType===I||typeof I=="object"&&I!==null&&I.$$typeof===ar&&Qr(I)===z.type){t(j,z.sibling),D=r(z,A.props),er(D,A),D.return=j,j=D;break e}t(j,z);break}else n(j,z);z=z.sibling}A.type===Ii?(D=ni(A.props.children,j.mode,D,A.key),er(D,A),D.return=j,j=D):(D=zu(A.type,A.key,A.props,null,j.mode,D),er(D,A),D.return=j,j=D)}return o(j);case hs:e:{for(I=A.key;z!==null;){if(z.key===I)if(z.tag===4&&z.stateNode.containerInfo===A.containerInfo&&z.stateNode.implementation===A.implementation){t(j,z.sibling),D=r(z,A.children||[]),D.return=j,j=D;break e}else{t(j,z);break}else n(j,z);z=z.sibling}D=af(A,j.mode,D),D.return=j,j=D}return o(j);case ar:return A=Qr(A),B(j,z,A,D)}if(ms(A))return S(j,z,A,D);if(ns(A)){if(I=ns(A),typeof I!="function")throw Error(V(150));return A=I.call(A),_(j,z,A,D)}if(typeof A.then=="function")return B(j,z,tu(A),D);if(A.$$typeof===va)return B(j,z,nu(j,A),D);au(j,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,z!==null&&z.tag===6?(t(j,z.sibling),D=r(z,A),D.return=j,j=D):(t(j,z),D=tf(A,j.mode,D),D.return=j,j=D),o(j)):t(j,z)}return function(j,z,A,D){try{Ps=0;var I=B(j,z,A,D);return cl=null,I}catch(J){if(J===Hl||J===Kc)throw J;var Z=yt(29,J,null,j.mode);return Z.lanes=D,Z.return=j,Z}finally{}}}var fi=I1(!0),V1=I1(!1),rr=!1;function wm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ah(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pr(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function vr(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Qe&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=nc(e),H1(e,null,t),n}return $c(e,a,n,t),nc(e)}function Cs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,u1(e,t)}}function lf(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=o:i=i.next=o,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var rh=!1;function Ns(){if(rh){var e=ul;if(e!==null)throw e}}function js(e,n,t,a){rh=!1;var r=e.updateQueue;rr=!1;var i=r.firstBaseUpdate,o=r.lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var h=c,p=h.next;h.next=null,o===null?i=p:o.next=p,o=h;var y=e.alternate;y!==null&&(y=y.updateQueue,c=y.lastBaseUpdate,c!==o&&(c===null?y.firstBaseUpdate=p:c.next=p,y.lastBaseUpdate=h))}if(i!==null){var E=r.baseState;o=0,y=p=h=null,c=i;do{var g=c.lane&-536870913,w=g!==c.lane;if(w?($e&g)===g:(a&g)===g){g!==0&&g===di&&(rh=!0),y!==null&&(y=y.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var S=e,_=c;g=n;var B=t;switch(_.tag){case 1:if(S=_.payload,typeof S=="function"){E=S.call(B,E,g);break e}E=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=_.payload,g=typeof S=="function"?S.call(B,E,g):S,g==null)break e;E=ln({},E,g);break e;case 2:rr=!0}}g=c.callback,g!==null&&(e.flags|=64,w&&(e.flags|=8192),w=r.callbacks,w===null?r.callbacks=[g]:w.push(g))}else w={lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},y===null?(p=y=w,h=E):y=y.next=w,o|=g;if(c=c.next,c===null){if(c=r.shared.pending,c===null)break;w=c,c=w.next,w.next=null,r.lastBaseUpdate=w,r.shared.pending=null}}while(!0);y===null&&(h=E),r.baseState=h,r.firstBaseUpdate=p,r.lastBaseUpdate=y,i===null&&(r.shared.lanes=0),Nr|=o,e.lanes=o,e.memoizedState=E}}function G1(e,n){if(typeof e!="function")throw Error(V(191,e));e.call(n)}function Q1(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)G1(t[e],n)}var zr=Ta(null),lc=Ta(0);function Pp(e,n){e=$a,fn(lc,e),fn(zr,n),$a=e|n.baseLanes}function ih(){fn(lc,$a),fn(zr,zr.current)}function Tm(){$a=lc.current,Kn(zr),Kn(lc)}var Qn=Ta(null),Wn=null;function yr(e){var n=e.alternate;fn(In,In.current&1),fn(Qn,e),Wn===null&&(n===null||zr.current!==null||n.memoizedState!==null)&&(Wn=e)}function lh(e){fn(In,In.current),fn(Qn,e),Wn===null&&(Wn=e)}function Z1(e){e.tag===22?(fn(In,In.current),fn(Qn,e),Wn===null&&(Wn=e)):gr()}function gr(){fn(In,In.current),fn(Qn,Qn.current)}function jt(e){Kn(Qn),Wn===e&&(Wn=null),Kn(In)}var In=Ta(0);function Ks(e,n){fn(Qn,Qn.current),fn(In,n)}function Em(e){Kn(In),Kn(Qn),Wn===e&&(Wn=null)}function sc(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Yh(t)||Fm(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var La=0,Re=null,an=null,Nn=null,oc=!1,dl=!1,hi=!1,uc=0,Is=0,fl=null,Jw=0;function xn(){throw Error(V(321))}function zm(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Bt(e[t],n[t]))return!1;return!0}function Cm(e,n,t,a,r,i){return La=i,Re=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,je.H=e===null||e.memoizedState===null?Cg:Ng,hi=!1,i=t(a,r),hi=!1,dl&&(i=F1(n,t,a,r)),X1(e),i}function X1(e){je.H=cc;var n=an!==null&&an.next!==null;if(La=0,Nn=an=Re=null,oc=!1,Is=0,fl=null,n)throw Error(V(300));e===null||_n||(e=e.dependencies,e!==null&&rc(e)&&(_n=!0))}function F1(e,n,t,a){Re=e;var r=0;do{if(dl&&(fl=null),Is=0,dl=!1,25<=r)throw Error(V(301));if(r+=1,Nn=an=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}je.H=s3,i=n(t,a)}while(dl);return i}function e3(){var e=je.H,n=e.useState()[0];return n=typeof n.then=="function"?oo(n):n,e=e.useState()[0],(an!==null?an.memoizedState:null)!==e&&(Re.flags|=1024),n}function Nm(){var e=uc!==0;return uc=0,e}function jm(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function _m(e){if(oc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}oc=!1}La=0,Nn=an=Re=null,dl=!1,Is=uc=0,fl=null}function st(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nn===null?Re.memoizedState=Nn=e:Nn=Nn.next=e,Nn}function En(){if(an===null){var e=Re.alternate;e=e!==null?e.memoizedState:null}else e=an.next;var n=Nn===null?Re.memoizedState:Nn.next;if(n!==null)Nn=n,an=e;else{if(e===null)throw Re.alternate===null?Error(V(467)):Error(V(310));an=e,e={memoizedState:an.memoizedState,baseState:an.baseState,baseQueue:an.baseQueue,queue:an.queue,next:null},Nn===null?Re.memoizedState=Nn=e:Nn=Nn.next=e}return Nn}function Ic(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function oo(e){var n=Is;return Is+=1,fl===null&&(fl=[]),e=K1(fl,e,n),n=Re,(Nn===null?n.memoizedState:Nn.next)===null&&(n=n.alternate,je.H=n===null||n.memoizedState===null?Cg:Ng),e}function Vc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return oo(e);if(e.$$typeof===BS)return;if(e.$$typeof===va)return Pn(e)}throw Error(V(438,String(e)))}function Om(e){var n=null,t=Re.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=Re.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=Ic(),Re.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=MS;return n.index++,t}function Ya(e,n){return typeof n=="function"?n(e):n}function ju(e){var n=En();return Am(n,an,e)}function Am(e,n,t){var a=e.queue;if(a===null)throw Error(V(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var o=r.next;r.next=i.next,i.next=o}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var c=o=null,h=null,p=n,y=!1;do{var E=p.lane&-536870913;if(E!==p.lane?($e&E)===E:(La&E)===E){var g=p.revertLane;if(g===0)h!==null&&(h=h.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),E===di&&(y=!0);else if((La&g)===g){p=p.next,g===di&&(y=!0);continue}else E={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},h===null?(c=h=E,o=i):h=h.next=E,Re.lanes|=g,Nr|=g;E=p.action,hi&&t(i,E),i=p.hasEagerState?p.eagerState:t(i,E)}else g={lane:E,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},h===null?(c=h=g,o=i):h=h.next=g,Re.lanes|=E,Nr|=E;p=p.next}while(p!==null&&p!==n);if(h===null?o=i:h.next=c,!Bt(i,e.memoizedState)&&(_n=!0,y&&(t=ul,t!==null)))throw t;e.memoizedState=i,e.baseState=o,e.baseQueue=h,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function sf(e){var n=En(),t=n.queue;if(t===null)throw Error(V(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do i=e(i,o.action),o=o.next;while(o!==r);Bt(i,n.memoizedState)||(_n=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function W1(e,n,t){var a=Re,r=En(),i=He;if(i){if(t===void 0)throw Error(V(407));t=t()}else t=n();var o=!Bt((an||r).memoizedState,t);if(o&&(r.memoizedState=t,_n=!0),r=r.queue,Dm(ng.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||o||Nn!==null&&(Nn.memoizedState.tag&1)!==0,xl(e?9:8,{destroy:void 0},eg.bind(null,a,r,t,n),null),e){if(a.flags|=2048,rn===null)throw Error(V(349));i||La&127||J1(a,n,t)}return t}function J1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=Re.updateQueue,n===null?(n=Ic(),Re.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function eg(e,n,t,a){n.value=t,n.getSnapshot=a,tg(n)&&ag(e)}function ng(e,n,t){return t(function(){tg(n)&&ag(e)})}function tg(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Bt(e,t)}catch{return!0}}function ag(e){var n=Si(e,2);n!==null&&gt(n,e,2)}function sh(e){var n=st();if(typeof e=="function"){var t=e;if(e=t(),hi){lr(!0);try{t()}finally{lr(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:e},n}function rg(e,n,t,a){return e.baseState=t,Am(e,an,typeof a=="function"?a:Ya)}function n3(e,n,t,a,r){if(Qc(e))throw Error(V(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};je.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,ig(n,i)):(i.next=t.next,n.pending=t.next=i)}}function ig(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=je.T,o={};o.types=i!==null?i.types:null,je.T=o;try{var c=t(r,a),h=je.S;h!==null&&h(o,c),Kp(e,n,c)}catch(p){oh(e,n,p)}finally{i!==null&&o.types!==null&&(i.types=o.types),je.T=i}}else try{i=t(r,a),Kp(e,n,i)}catch(p){oh(e,n,p)}}function Kp(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){Ip(e,n,a)},function(a){return oh(e,n,a)}):Ip(e,n,t)}function Ip(e,n,t){n.status="fulfilled",n.value=t,lg(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,ig(e,t)))}function oh(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,lg(n),n=n.next;while(n!==a)}e.action=null}function lg(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function sg(e,n){return n}function Vp(e,n){if(He){var t=rn.formState;if(t!==null){e:{var a=Re;if(He){if(cn){n:{for(var r=cn,i=Qt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Zt(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){cn=Zt(r.nextSibling),a=r.data==="F!";break e}}Er(a)}a=!1}a&&(n=t[0])}}return t=st(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sg,lastRenderedState:n},t.queue=a,t=Tg.bind(null,Re,a),a.dispatch=t,a=sh(!1),i=Um.bind(null,Re,!1,a.queue),a=st(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=n3.bind(null,Re,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function Gp(e){var n=En();return og(n,an,e)}function og(e,n,t){if(n=Am(e,n,sg)[0],e=ju(Ya)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=oo(n)}catch(o){throw o===Hl?Kc:o}else a=n;n=En();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(Re.flags|=2048,xl(9,{destroy:void 0},t3.bind(null,r,t),null)),[a,i,e]}function t3(e,n){e.action=n}function Qp(e){var n=En(),t=an;if(t!==null)return og(n,t,e);En(),n=n.memoizedState,t=En();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function xl(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=Re.updateQueue,n===null&&(n=Ic(),Re.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function ug(){return En().memoizedState}function _u(e,n,t,a){var r=st();Re.flags|=e,r.memoizedState=xl(1|n,{destroy:void 0},t,a===void 0?null:a)}function Gc(e,n,t,a){var r=En();a=a===void 0?null:a;var i=r.memoizedState.inst;an!==null&&a!==null&&zm(a,an.memoizedState.deps)?r.memoizedState=xl(n,i,t,a):(Re.flags|=e,r.memoizedState=xl(1|n,i,t,a))}function Zp(e,n){_u(8390656,8,e,n)}function Dm(e,n){Gc(2048,8,e,n)}function a3(e){Re.flags|=4;var n=Re.updateQueue;if(n===null)n=Ic(),Re.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function cg(e){var n=En().memoizedState;return a3({ref:n,nextImpl:e}),function(){if(Qe&2)throw Error(V(440));return n.impl.apply(void 0,arguments)}}function dg(e,n){return Gc(4,2,e,n)}function fg(e,n){return Gc(4,4,e,n)}function hg(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function mg(e,n,t){t=t!=null?t.concat([e]):null,Gc(4,4,hg.bind(null,n,e),t)}function Rm(){}function pg(e,n){var t=En();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&zm(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function vg(e,n){var t=En();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&zm(n,a[1]))return a[0];if(a=e(),hi){lr(!0);try{e()}finally{lr(!1)}}return t.memoizedState=[a,n],a}function Mm(e,n,t){return t===void 0||La&1073741824&&!($e&261930)?e.memoizedState=n:(e.memoizedState=t,e=o2(),Re.lanes|=e,Nr|=e,t)}function yg(e,n,t,a){return Bt(t,n)?t:zr.current!==null?(e=Mm(e,t,a),Bt(e,n)||(_n=!0),e):!(La&106)||La&1073741824&&!($e&261930)?(_n=!0,e.memoizedState=t):(e=o2(),Re.lanes|=e,Nr|=e,n)}function gg(e,n,t,a,r){var i=Ze.p;Ze.p=i!==0&&8>i?i:8;var o=je.T,c={};c.types=o!==null?o.types:null,je.T=c,Um(e,!1,n,t);try{var h=r(),p=je.S;if(p!==null&&p(c,h),h!==null&&typeof h=="object"&&typeof h.then=="function"){var y=Ww(h,a);_s(e,n,y,Mt(e))}else _s(e,n,a,Mt(e))}catch(E){_s(e,n,{then:function(){},status:"rejected",reason:E},Mt())}finally{Ze.p=i,o!==null&&c.types!==null&&(o.types=c.types),je.T=o}}function r3(){}function uh(e,n,t,a){if(e.tag!==5)throw Error(V(476));var r=bg(e).queue;gg(e,r,n,ei,t===null?r3:function(){return xg(e),t(a)})}function bg(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:ei,baseState:ei,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:ei},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ya,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function xg(e){var n=bg(e);n.next===null&&(n=e.alternate.memoizedState),_s(e,n.next.queue,{},Mt())}function Bm(){return Pn(Nl)}function Sg(){return En().memoizedState}function wg(){return En().memoizedState}function i3(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=Mt();e=pr(t);var a=vr(n,e,t);a!==null&&(gt(a,n,t),Cs(a,n,t)),n={cache:bm()},e.payload=n;return}n=n.return}}function l3(e,n,t){var a=Mt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Qc(e)?Eg(n,t):(t=vm(e,n,t,a),t!==null&&(gt(t,e,a),zg(t,n,a)))}function Tg(e,n,t){var a=Mt();_s(e,n,t,a)}function _s(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Qc(e))Eg(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var o=n.lastRenderedState,c=i(o,t);if(r.hasEagerState=!0,r.eagerState=c,Bt(c,o))return $c(e,n,r,0),rn===null&&qc(),!1}catch{}finally{}if(t=vm(e,n,r,a),t!==null)return gt(t,e,a),zg(t,n,a),!0}return!1}function Um(e,n,t,a){if(a={lane:2,revertLane:Gm(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Qc(e)){if(n)throw Error(V(479))}else n=vm(e,t,a,2),n!==null&&gt(n,e,2)}function Qc(e){var n=e.alternate;return e===Re||n!==null&&n===Re}function Eg(e,n){dl=oc=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function zg(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,u1(e,t)}}var cc={readContext:Pn,use:Vc,useCallback:xn,useContext:xn,useEffect:xn,useImperativeHandle:xn,useLayoutEffect:xn,useInsertionEffect:xn,useMemo:xn,useReducer:xn,useRef:xn,useState:xn,useDebugValue:xn,useDeferredValue:xn,useTransition:xn,useSyncExternalStore:xn,useId:xn,useHostTransitionStatus:xn,useFormState:xn,useActionState:xn,useOptimistic:xn,useMemoCache:xn,useCacheRefresh:xn,useEffectEvent:xn},Cg={readContext:Pn,use:Vc,useCallback:function(e,n){return st().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:Zp,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,_u(4194308,4,hg.bind(null,n,e),t)},useLayoutEffect:function(e,n){return _u(4194308,4,e,n)},useInsertionEffect:function(e,n){_u(4,2,e,n)},useMemo:function(e,n){var t=st();n=n===void 0?null:n;var a=e();if(hi){lr(!0);try{e()}finally{lr(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=st();if(t!==void 0){var r=t(n);if(hi){lr(!0);try{t(n)}finally{lr(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=l3.bind(null,Re,e),[a.memoizedState,e]},useRef:function(e){var n=st();return e={current:e},n.memoizedState=e},useState:function(e){e=sh(e);var n=e.queue,t=Tg.bind(null,Re,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Rm,useDeferredValue:function(e,n){var t=st();return Mm(t,e,n)},useTransition:function(){var e=sh(!1);return e=gg.bind(null,Re,e.queue,!0,!1),st().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=Re,r=st();if(He){if(t===void 0)throw Error(V(407));t=t()}else{if(t=n(),rn===null)throw Error(V(349));$e&127||J1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,Zp(ng.bind(null,a,i,e),[e]),a.flags|=2048,xl(9,{destroy:void 0},eg.bind(null,a,i,t,n),null),t},useId:function(){var e=st(),n=rn.identifierPrefix;if(He){var t=ba,a=ga;t=(a&~(1<<32-Rt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=uc++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=Jw++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Bm,useFormState:Vp,useActionState:Vp,useOptimistic:function(e){var n=st();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=Um.bind(null,Re,!0,t),t.dispatch=n,[e,n]},useMemoCache:Om,useCacheRefresh:function(){return st().memoizedState=i3.bind(null,Re)},useEffectEvent:function(e){var n=st(),t={impl:e};return n.memoizedState=t,function(){if(Qe&2)throw Error(V(440));return t.impl.apply(void 0,arguments)}}},Ng={readContext:Pn,use:Vc,useCallback:pg,useContext:Pn,useEffect:Dm,useImperativeHandle:mg,useInsertionEffect:dg,useLayoutEffect:fg,useMemo:vg,useReducer:ju,useRef:ug,useState:function(){return ju(Ya)},useDebugValue:Rm,useDeferredValue:function(e,n){var t=En();return yg(t,an.memoizedState,e,n)},useTransition:function(){var e=ju(Ya)[0],n=En().memoizedState;return[typeof e=="boolean"?e:oo(e),n]},useSyncExternalStore:W1,useId:Sg,useHostTransitionStatus:Bm,useFormState:Gp,useActionState:Gp,useOptimistic:function(e,n){var t=En();return rg(t,an,e,n)},useMemoCache:Om,useCacheRefresh:wg,useEffectEvent:cg},s3={readContext:Pn,use:Vc,useCallback:pg,useContext:Pn,useEffect:Dm,useImperativeHandle:mg,useInsertionEffect:dg,useLayoutEffect:fg,useMemo:vg,useReducer:sf,useRef:ug,useState:function(){return sf(Ya)},useDebugValue:Rm,useDeferredValue:function(e,n){var t=En();return an===null?Mm(t,e,n):yg(t,an.memoizedState,e,n)},useTransition:function(){var e=sf(Ya)[0],n=En().memoizedState;return[typeof e=="boolean"?e:oo(e),n]},useSyncExternalStore:W1,useId:Sg,useHostTransitionStatus:Bm,useFormState:Qp,useActionState:Qp,useOptimistic:function(e,n){var t=En();return an!==null?rg(t,an,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Om,useCacheRefresh:wg,useEffectEvent:cg};function of(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:ln({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var ch={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=Mt(),r=pr(a);r.payload=n,t!=null&&(r.callback=t),n=vr(e,r,a),n!==null&&(gt(n,e,a),Cs(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=Mt(),r=pr(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=vr(e,r,a),n!==null&&(gt(n,e,a),Cs(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Mt(),a=pr(t);a.tag=2,n!=null&&(a.callback=n),n=vr(e,a,t),n!==null&&(gt(n,e,t),Cs(n,e,t))}};function Xp(e,n,t,a,r,i,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,o):n.prototype&&n.prototype.isPureReactComponent?!Ys(t,a)||!Ys(r,i):!0}function Fp(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&ch.enqueueReplaceState(n,n.state,null)}function mi(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=ln({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function jg(e){ec(e)}function _g(e){console.error(e)}function Og(e){ec(e)}function dc(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function Wp(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function dh(e,n,t){return t=pr(t),t.tag=3,t.payload={element:null},t.callback=function(){dc(e,n)},t}function Ag(e){return e=pr(e),e.tag=3,e}function Dg(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){Wp(n,t,a)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Wp(n,t,a),typeof r!="function"&&(br===null?br=new Set([this]):br.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function o3(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&ui(n,t,r,!0),t=Qn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Wn===null?bc():t.alternate===null&&Sn===0&&(Sn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===ic?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),pf(e,a,r)),!1;case 22:return t.flags|=65536,a===ic?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),pf(e,a,r)),!1}throw Error(V(435,t.tag))}return pf(e,a,r),bc(),!1}if(He)return n=Qn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==Jf&&(e=Error(V(422),{cause:a}),$s(Gt(e,t)))):(a!==Jf&&(n=Error(V(423),{cause:a}),$s(Gt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Gt(a,t),r=dh(e.stateNode,a,r),lf(e,r),Sn!==4&&(Sn=2)),!1;var i=Error(V(520),{cause:a});if(i=Gt(i,t),Rs===null?Rs=[i]:Rs.push(i),Sn!==4&&(Sn=2),n===null)return!0;a=Gt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=dh(t.stateNode,a,e),lf(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(br===null||!br.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=Ag(r),Dg(r,e,t,a),lf(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var Hm=Error(V(461)),_n=!1;function Dn(e,n,t,a){n.child=e===null?V1(n,null,t,a):fi(n,e.child,t,a)}function Jp(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var o={};for(var c in a)c!=="ref"&&(o[c]=a[c])}else o=a;return ci(n),a=Cm(e,n,t,o,i,r),c=Nm(),e!==null&&!_n?(jm(e,n,r),qa(e,n,r)):(He&&c&&Pc(n),n.flags|=1,Dn(e,n,a,r),n.child)}function ev(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!ym(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,Rg(e,n,i,a,r)):(e=zu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!Lm(e,r)){var o=i.memoizedProps;if(t=t.compare,t=t!==null?t:Ys,t(o,a)&&e.ref===n.ref)return qa(e,n,r)}return n.flags|=1,e=Ba(i,a),e.ref=n.ref,e.return=n,n.child=e}function Rg(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Ys(i,a)&&e.ref===n.ref)if(_n=!1,n.pendingProps=a=i,Lm(e,r))e.flags&131072&&(_n=!0);else return n.lanes=e.lanes,qa(e,n,r)}return fh(e,n,t,a,r)}function Mg(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return nv(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Nu(n,i!==null?i.cachePool:null),i!==null?Pp(n,i):ih(),Z1(n);else return a=n.lanes=536870912,nv(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Nu(n,i.cachePool),Pp(n,i),gr(),n.memoizedState=null):(e!==null&&Nu(n,null),ih(),gr());return Dn(e,n,r,t),n.child}function Os(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function nv(e,n,t,a,r){var i=xm();return i=i===null?null:{parent:jn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Nu(n,null),ih(),Z1(n),e!==null&&ui(e,n,a,!0),n.childLanes=r,null}function Ou(e,n){return n=Zc({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function tv(e,n,t){return fi(n,e.child,null,t),e=Ou(n,n.pendingProps),e.flags|=2,jt(n),n.memoizedState=null,e}function u3(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(He){if(a.mode==="hidden")return e=Ou(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Os(null,e);if(lh(n),(e=cn)?(e=R2(e,Qt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Tr!==null?{id:ga,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},t=L1(e),t.return=n,n.child=t,Ln=n,cn=null)):e=null,e===null)throw Er(n);return n.lanes=536870912,null}return Ou(n,a)}var i=e.memoizedState;if(i!==null){var o=i.dehydrated;if(lh(n),r)if(n.flags&256)n.flags&=-257,n=tv(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(V(558));else if(_n||ui(e,n,t,!1),r=(t&e.childLanes)!==0,_n||r){if(zr.current===null){if(a=rn,a!==null&&(o=c1(a,t),o!==0&&o!==i.retryLane))throw i.retryLane=o,Si(e,o),gt(a,e,o),Hm;bc()}n=tv(e,n,t)}else e=i.treeContext,cn=Zt(o.nextSibling),Ln=n,He=!0,mr=null,Qt=!1,e!==null&&q1(n,e),n=Ou(n,a),n.flags|=134221824;return n}return e=Ba(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Yi(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(V(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function fh(e,n,t,a,r){return ci(n),t=Cm(e,n,t,a,void 0,r),a=Nm(),e!==null&&!_n?(jm(e,n,r),qa(e,n,r)):(He&&a&&Pc(n),n.flags|=1,Dn(e,n,t,r),n.child)}function av(e,n,t,a,r,i){return ci(n),n.updateQueue=null,t=F1(n,a,t,r),X1(e),a=Nm(),e!==null&&!_n?(jm(e,n,i),qa(e,n,i)):(He&&a&&Pc(n),n.flags|=1,Dn(e,n,t,i),n.child)}function rv(e,n,t,a,r){if(ci(n),n.stateNode===null){var i=Wi,o=t.contextType;typeof o=="object"&&o!==null&&(i=Pn(o)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=ch,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},wm(n),o=t.contextType,i.context=typeof o=="object"&&o!==null?Pn(o):Wi,i.state=n.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(of(n,t,o,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&ch.enqueueReplaceState(i,i.state,null),js(n,a,i,r),Ns(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var c=n.memoizedProps,h=mi(t,c);i.props=h;var p=i.context,y=t.contextType;o=Wi,typeof y=="object"&&y!==null&&(o=Pn(y));var E=t.getDerivedStateFromProps;y=typeof E=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=n.pendingProps!==c,y||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||p!==o)&&Fp(n,i,a,o),rr=!1;var g=n.memoizedState;i.state=g,js(n,a,i,r),Ns(),p=n.memoizedState,c||g!==p||rr?(typeof E=="function"&&(of(n,t,E,a),p=n.memoizedState),(h=rr||Xp(n,t,h,a,g,p,o))?(y||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=p),i.props=a,i.state=p,i.context=o,a=h):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,ah(e,n),o=n.memoizedProps,y=mi(t,o),i.props=y,E=n.pendingProps,g=i.context,p=t.contextType,h=Wi,typeof p=="object"&&p!==null&&(h=Pn(p)),c=t.getDerivedStateFromProps,(p=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==E||g!==h)&&Fp(n,i,a,h),rr=!1,g=n.memoizedState,i.state=g,js(n,a,i,r),Ns();var w=n.memoizedState;o!==E||g!==w||rr||e!==null&&e.dependencies!==null&&rc(e.dependencies)?(typeof c=="function"&&(of(n,t,c,a),w=n.memoizedState),(y=rr||Xp(n,t,y,a,g,w,h)||e!==null&&e.dependencies!==null&&rc(e.dependencies))?(p||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,w,h),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,w,h)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=w),i.props=a,i.state=w,i.context=h,a=y):(typeof i.componentDidUpdate!="function"||o===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,Yi(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=fi(n,e.child,null,r),n.child=fi(n,null,t,r)):Dn(e,n,t,r),n.memoizedState=i.state,e=n.child):e=qa(e,n,r),e}function iv(e,n,t,a){return oi(),n.flags|=256,Dn(e,n,t,a),n.child}var hh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function mh(e){return{baseLanes:e,cachePool:P1()}}function ph(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=Ot),e}function Bg(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,o;if((o=i)||(o=e!==null&&e.memoizedState===null?!1:(In.current&2)!==0),o&&(r=!0,n.flags&=-129),o=(n.flags&32)!==0,n.flags&=-33,e===null){if(He){if(r?yr(n):gr(),(e=cn)?(e=R2(e,Qt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Tr!==null?{id:ga,overflow:ba}:null,retryLane:536870912,hydrationErrors:null},t=L1(e),t.return=n,n.child=t,Ln=n,cn=null)):e=null,e===null)throw Er(n);return Fm(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(gr(),r=n.mode,i=Zc({mode:"hidden",children:i},r),a=ni(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=mh(t),a.childLanes=ph(e,o,t),n.memoizedState=hh,Os(null,a)):(yr(n),km(n,i))}var c=e.memoizedState;if(c!==null){var h=c.dehydrated;if(h!==null)return c3(e,n,i,o,a,h,c,t)}return r?(gr(),r=a.fallback,i=n.mode,c=e.child,h=c.sibling,a=Ba(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,h!==null?r=Ba(h,r):(r=ni(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,Os(null,a),a=n.child,r=e.child.memoizedState,r===null?r=mh(t):(i=r.cachePool,i!==null?(c=jn._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=P1(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=ph(e,o,t),n.memoizedState=hh,Os(e.child,a)):(yr(n),t=e.child,e=t.sibling,t=Ba(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(o=n.deletions,o===null?(n.deletions=[e],n.flags|=16):o.push(e)),n.child=t,n.memoizedState=null,t)}function km(e,n){return n=Zc({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Zc(e,n){return e=yt(22,e,null,n),e.lanes=0,e}function ru(e,n,t){return fi(n,e.child,null,t),e=km(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function c3(e,n,t,a,r,i,o,c){if(t)return n.flags&256?(yr(n),n.flags&=-257,ru(e,n,c)):n.memoizedState!==null?(gr(),n.child=e.child,n.flags|=128,null):(gr(),i=r.fallback,o=n.mode,r=Zc({mode:"visible",children:r.children},o),i=ni(i,o,c,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,fi(n,e.child,null,c),r=n.child,r.memoizedState=mh(c),r.childLanes=ph(e,a,c),n.memoizedState=hh,Os(null,r));if(yr(n),Fm(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var h=a.dgst;return a=h,a!==""&&(r=Error(V(419)),r.stack="",r.digest=a,$s({value:r,source:null,stack:null})),ru(e,n,c)}if(_n||ui(e,n,c,!1),a=(c&e.childLanes)!==0,_n||a){if(zr.current!==null)return ru(e,n,c);if(a=rn,a!==null&&(r=c1(a,c),r!==0&&r!==o.retryLane))throw o.retryLane=r,Si(e,r),gt(a,e,r),Hm;return Yh(i)||bc(),ru(e,n,c)}return Yh(i)?(n.flags|=192,n.child=e.child,null):(e=o.treeContext,cn=Zt(i.nextSibling),Ln=n,He=!0,mr=null,Qt=!1,e!==null&&q1(n,e),n=km(n,r.children),n.flags|=134221824,n)}function lv(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Cu(e.return,n,t)}function sv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&sc(t)===null&&(n=e),e=e.sibling}return n}function iu(e,n,t,a,r,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(o.isBackwards=n,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=t,o.tailMode=r,o.treeForkCount=i)}function uf(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function vh(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var o=In.current;if(n.flags&128)return Ks(n,o),null;var c=(o&2)!==0;if(c?(o=o&1|2,n.flags|=128):o&=1,Ks(n,o),r==="backwards"&&e!==null?(uf(e),Dn(e,n,a,t),uf(e)):Dn(e,n,a,t),a=He?qs:0,!c&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&lv(e,t,n);else if(e.tag===19)lv(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=sv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,uf(n)),iu(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&sc(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}iu(n,!0,t,null,i,a);break;case"together":iu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=sv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),iu(n,!1,r,t,i,a)}return n.child}function ov(e,n,t){var a=n.pendingProps;return or(n,n.type,a.value),Dn(e,n,a.children,t),n.child}function qa(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Nr|=n.lanes,!(t&n.childLanes))if(e!==null){if(ui(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(V(153));if(n.child!==null){for(e=n.child,t=Ba(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ba(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Lm(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&rc(e)))}function d3(e,n,t){switch(n.tag){case 3:Xu(n,n.stateNode.containerInfo),or(n,jn,e.memoizedState.cache),oi();break;case 27:case 5:Pf(n);break;case 4:Xu(n,n.stateNode.containerInfo);break;case 10:or(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,lh(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return yr(n),n.flags|=128,null;a=ui(e,n,t,!1);var r=n.child.childLanes;return a||t&r?Bg(e,n,t):(yr(n),e=qa(e,n,t),e!==null?e.sibling:null)}yr(n);break;case 19:if(n.flags&128)return vh(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(ui(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return vh(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ks(n,In.current),a)break;return null;case 22:return n.lanes=0,Mg(e,n,t,n.pendingProps);case 24:or(n,jn,e.memoizedState.cache)}return qa(e,n,t)}function Ug(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)_n=!0;else{if(!Lm(e,t)&&!(n.flags&128))return _n=!1,d3(e,n,t);_n=!!(e.flags&131072)}else _n=!1,He&&n.flags&1048576&&Y1(n,qs,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=Qr(n.elementType),n.type=e,typeof e=="function")ym(e)?(a=mi(e,a),n.tag=1,n=rv(null,n,e,a,t)):(n.tag=0,n=fh(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===rm){n.tag=11,n=Jp(null,n,e,a,t);break e}else if(r===im){n.tag=14,n=ev(null,n,e,a,t);break e}else if(r===va){n.tag=10,n.type=e,n=ov(null,n,t);break e}}throw n=qf(e)||e,Error(V(306,n,""))}}return n;case 0:return fh(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=mi(a,n.pendingProps),rv(e,n,a,r,t);case 3:e:{if(Xu(n,n.stateNode.containerInfo),e===null)throw Error(V(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,ah(e,n),js(n,a,null,t);var o=n.memoizedState;if(a=o.cache,or(n,jn,a),a!==i.cache&&nh(n,[jn],t,!0),Ns(),a=o.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:o.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=iv(e,n,a,t);break e}else if(a!==r){r=Gt(Error(V(424)),n),$s(r),n=iv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(cn=Zt(e.firstChild),Ln=n,He=!0,mr=null,Qt=!0,t=V1(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(oi(),a===r){n=qa(e,n,t);break e}Dn(e,n,a,t)}n=n.child}return n;case 26:return Yi(e,n),e===null?(t=Rv(n.type,null,n.pendingProps,null))?n.memoizedState=t:He||(n.stateNode=z2(n.type,n.pendingProps,hr.current,n)):n.memoizedState=Rv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Pf(n),e===null&&He&&(a=n.stateNode=M2(n.type,n.pendingProps,hr.current),Ln=n,Qt=!0,r=cn,Ar(n.type)?(qh=r,cn=Zt(a.firstChild)):cn=r),Dn(e,n,n.pendingProps.children,t),Yi(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&He&&((r=a=cn)&&(a=iT(a,n.type,n.pendingProps,Qt),a!==null?(n.stateNode=a,Ln=n,cn=Zt(a.firstChild),Qt=!1,r=!0):r=!1),r||Er(n)),Pf(n),r=n.type,i=n.pendingProps,o=e!==null?e.memoizedProps:null,a=i.children,Hh(r,i)?a=null:o!==null&&Hh(r,o)&&(n.flags|=32),n.memoizedState!==null&&(r=Cm(e,n,e3,null,null,t),Nl._currentValue=r),Yi(e,n),Dn(e,n,a,t),n.child;case 6:return e===null&&He&&((e=t=cn)&&(t=lT(t,n.pendingProps,Qt),t!==null?(n.stateNode=t,Ln=n,cn=null,e=!0):e=!1),e||Er(n)),null;case 13:return Bg(e,n,t);case 4:return Xu(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=fi(n,null,a,t):Dn(e,n,a,t),n.child;case 11:return Jp(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Yi(e,n),Dn(e,n,a,t),n.child;case 8:return Dn(e,n,n.pendingProps.children,t),n.child;case 12:return Dn(e,n,n.pendingProps.children,t),n.child;case 10:return ov(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,ci(n),r=Pn(r),a=a(r),n.flags|=1,Dn(e,n,a,t),n.child;case 14:return ev(e,n,n.type,n.pendingProps,t);case 15:return Rg(e,n,n.type,n.pendingProps,t);case 19:return vh(e,n,t);case 31:return u3(e,n,t);case 22:return Mg(e,n,t,n.pendingProps);case 24:return ci(n),a=Pn(jn),e===null?(r=xm(),r===null&&(r=rn,i=bm(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},wm(n),or(n,jn,r)):(e.lanes&t&&(ah(e,n),js(n,null,null,t),Ns()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),or(n,jn,a)):(a=i.cache,or(n,jn,a),a!==r.cache&&nh(n,[jn],t,!0))),Dn(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:He&&Pc(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Yi(e,n),Dn(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(V(156,n.tag))}function Oa(e){e.flags|=4}function cf(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?Uv(n,a):Uv(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(d2())e.flags|=8192;else throw ai=ic,Sm}else e.flags&=-16777217}function uv(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!k2(n))if(d2())e.flags|=8192;else throw ai=ic,Sm}function lu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?s1():536870912,e.lanes|=n,Sl|=n)}function rs(e,n){if(!He)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function un(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function f3(e,n,t){var a=n.pendingProps;switch(gm(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return un(n),null;case 1:return un(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ua(jn),yl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Di(n)?Oa(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,rf())),un(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Oa(n),i!==null?(un(n),uv(n,i)):(un(n),cf(n,r,null,a,t))):i?i!==e.memoizedState?(Oa(n),un(n),uv(n,i)):(un(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Oa(n),un(n),cf(n,r,e,a,t)),null;case 27:if(Fu(n),t=hr.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Oa(n);else{if(!a){if(n.stateNode===null)throw Error(V(166));return un(n),n.subtreeFlags&=-33554433,null}e=xa.current,Di(n)?Up(n):(e=M2(r,a,t),n.stateNode=e,Oa(n))}return un(n),n.subtreeFlags&=-33554433,null;case 5:if(Fu(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Oa(n);else{if(!a){if(n.stateNode===null)throw Error(V(166));return un(n),n.subtreeFlags&=-33554433,null}if(i=xa.current,Di(n))Up(n);else{var o=Qs(hr.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?o.createElement(r,{is:a.is}):o.createElement(r)}}i[$n]=n,i[xt]=a;e:for(o=n.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===n)break e;for(;o.sibling===null;){if(o.return===null||o.return===n)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}n.stateNode=i;e:switch(Vn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Oa(n)}}return un(n),n.subtreeFlags&=-33554433,cf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Oa(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(V(166));if(e=hr.current,Di(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Ln,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[$n]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||T2(e.nodeValue,t)),e||Er(n,!0)}else e=Qs(e).createTextNode(a),e[$n]=n,n.stateNode=e}return un(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Di(n),t!==null){if(e===null){if(!a)throw Error(V(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(557));e[$n]=n}else oi(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;un(n),e=!1}else t=rf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(jt(n),n):(jt(n),null);if(n.flags&128)throw Error(V(558))}return un(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Di(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(V(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(V(317));r[$n]=n}else oi(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;un(n),r=!1}else r=rf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(jt(n),n):(jt(n),null)}return jt(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),lu(n,n.updateQueue),un(n),null);case 4:return yl(),e===null&&Qm(n.stateNode.containerInfo),n.flags|=67108864,un(n),null;case 10:return Ua(n.type),un(n),null;case 19:if(Em(n),a=n.memoizedState,a===null)return un(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)rs(a,!1);else{if(Sn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=sc(e),i!==null){for(n.flags|=128,rs(a,!1),e=i.updateQueue,n.updateQueue=e,lu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)k1(t,e),t=t.sibling;return Ks(n,In.current&1|2),He&&Da(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&At()>yc&&(n.flags|=128,r=!0,rs(a,!1),n.lanes=4194304)}else{if(!r)if(e=sc(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,lu(n,e),rs(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!He)return un(n),null}else 2*At()-a.renderingStartTime>yc&&t!==536870912&&(n.flags|=128,r=!0,rs(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=At(),e.sibling=null,i=In.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||He?Ks(n,i):(t=i,fn(Qn,n),fn(In,t),Wn===null&&(Wn=n)),He&&Da(n,a.treeForkCount),e}return un(n),null;case 22:case 23:return jt(n),Tm(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(un(n),n.subtreeFlags&6&&(n.flags|=8192)):un(n),t=n.updateQueue,t!==null&&lu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Kn(ti),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ua(jn),un(n),null;case 25:return null;case 30:return n.flags|=33554432,un(n),null}throw Error(V(156,n.tag))}function h3(e,n){switch(gm(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ua(jn),yl(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Fu(n),null;case 31:if(n.memoizedState!==null){if(jt(n),n.alternate===null)throw Error(V(340));oi()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(jt(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(V(340));oi()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Em(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return yl(),null;case 10:return Ua(n.type),null;case 22:case 23:return jt(n),Tm(),e!==null&&Kn(ti),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ua(jn),null;case 25:return null;default:return null}}function Hg(e,n){switch(gm(n),n.tag){case 3:Ua(jn),yl();break;case 26:case 27:case 5:Fu(n);break;case 4:yl();break;case 31:n.memoizedState!==null&&jt(n);break;case 13:jt(n);break;case 19:Em(n);break;case 10:Ua(n.type);break;case 22:case 23:jt(n),Tm(),e!==null&&Kn(ti);break;case 24:Ua(jn)}}function uo(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,o=t.inst;a=i(),o.destroy=a}t=t.next}while(t!==r)}}catch(c){en(n,n.return,c)}}function Cr(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var o=a.inst,c=o.destroy;if(c!==void 0){o.destroy=void 0,r=n;var h=t,p=c;try{p()}catch(y){en(r,h,y)}}}a=a.next}while(a!==i)}}catch(y){en(n,n.return,y)}}function kg(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{Q1(n,t)}catch(a){en(e,e.return,a)}}}function Lg(e,n,t){t.props=mi(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){en(e,n,a)}}function ha(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=ka(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=j2(i)),a=r.ref;break;case 7:if(e.stateNode===null){var o=new Ut(e);bt(e.child,!1,aT,o,void 0,void 0),e.stateNode=o}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(c){en(e,n,c)}}function qn(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){en(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){en(e,n,r)}else t.current=null}function fc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)D2(e.stateNode,n[t])}function cv(e){for(var n=e.return;n!==null&&(qm(n)&&D2(e.stateNode,n.stateNode),!Ym(n));)n=n.return}function As(e){for(var n=e.return;n!==null&&(qm(n)&&rT(e.stateNode,n.stateNode),!Ym(n));)n=n.return}function Ym(e){return e.tag===5||e.tag===3||e.tag===27}function qm(e){return e&&e.tag===7&&e.stateNode!==null}function yh(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){en(e,e.return,r)}}function df(e,n,t){try{var a=e.stateNode;L3(a,e.type,t,n),a[xt]=n}catch(r){en(e,e.return,r)}}function Yg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ar(e.type)||e.tag===4}function ff(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Yg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ar(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gh(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ya)),fc(e,a),Ie=!0;else if(r!==4&&(r===27&&(fc(e,a),a=null,Ar(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(gh(e,n,t,a),e=e.sibling;e!==null;)gh(e,n,t,a),e=e.sibling}function hc(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),fc(e,a),Ie=!0;else if(r!==4&&(r===27&&(fc(e,a),a=null,Ar(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(hc(e,n,t,a),e=e.sibling;e!==null;)hc(e,n,t,a),e=e.sibling}function qg(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Vn(n,a,t),n[$n]=e,n[xt]=t}catch(i){en(e,e.return,i)}}var mc=!1,_t=null;function dv(e){(e.tag===30||e.subtreeFlags&33554432)&&(mc=!0)}var pa=null;function fv(){var e=pa;return pa=null,e}var vt=0;function kl(e,n,t,a,r){return vt=0,$g(e.child,n,t,a,r)}function $g(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(a!==null){var c=kh(o);a.push(c),c.view&&(i=!0)}else i||kh(o).view&&(i=!0);mc=!0,C2(o,vt===0?n:n+"_"+vt,t),vt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||$g(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function wa(e,n){for(;e!==null;)e.tag===5?N2(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||wa(e.child,n)),e=e.sibling}function Au(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Au(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(V(544));var t=n.name;n=Ka(n.default,n.share),n!=="none"&&(kl(e,t,n,null,!1)||wa(e.child,!1))}e=e.sibling}}function bh(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=ka(a,t),i=Ka(a.default,t.paired?a.share:a.enter);i!=="none"?kl(e,r,i,null,!1)?(Au(e),t.paired||n||wl(e,a.onEnter)):wa(e.child,!1):Au(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)bh(e,n),e=e.sibling;else Au(e)}function xh(e){if(_t!==null&&_t.size!==0){var n=_t;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Ka(t.default,t.share);if(i!=="none"&&(kl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,wl(e,t.onShare)):wa(e.child,!1)),n.delete(a),n.size===0)break}}}xh(e)}e=e.sibling}}}function Sh(e){if(e.tag===30){var n=e.memoizedProps,t=ka(n,e.stateNode),a=_t!==null?_t.get(t):void 0,r=Ka(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(kl(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,_t.delete(t),wl(e,n.onShare)):wl(e,n.onExit):wa(e.child,!1)),_t!==null&&xh(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Sh(e),e=e.sibling;else _t!==null&&xh(e)}function Pg(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=ka(n,e.stateNode);n=Ka(n.default,n.update),e.flags&=-5,n!=="none"&&kl(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Pg(e);e=e.sibling}}function wh(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,wa(e.child,!1))}wh(e)}e=e.sibling}}function Du(e){if(e.tag===30)e.stateNode.paired=null,wa(e.child,!1),wh(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Du(e),e=e.sibling;else wh(e)}function Kg(e){for(e=e.child;e!==null;)e.tag===30?wa(e.child,!1):e.subtreeFlags&33554432&&Kg(e),e=e.sibling}function $m(e,n,t,a,r,i,o){for(var c=!1;n!==null;){if(n.tag===5){var h=n.stateNode;if(i!==null&&vt<i.length){var p=i[vt],y=kh(h);(p.view||y.view)&&(c=!0);var E;if(E=(e.flags&4)===0)if(y.clip)E=!0;else{E=p.rect;var g=y.rect;E=E.y!==g.y||E.x!==g.x||E.height!==g.height||E.width!==g.width}E&&(e.flags|=4),y.abs?y=!p.abs:(p=p.rect,y=y.rect,y=p.height!==y.height||p.width!==y.width),y&&(e.flags|=32)}else e.flags|=32;e.flags&4&&C2(h,vt===0?t:t+"_"+vt,r),c&&e.flags&4||(pa===null&&(pa=[]),pa.push(h,vt===0?a:a+"_"+vt,n.memoizedProps)),vt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&o?e.flags|=n.flags&32:$m(e,n.child,t,a,r,i,o)&&(c=!0));n=n.sibling}return c}function Ig(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=ka(t,a),i=Ka(t.default,t.update),o;o=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;vt=0,r=$m(a,c,r,r,i,o,!1),e.flags&4&&r&&wl(e,t.onUpdate)}else e.subtreeFlags&33554432&&Ig(e);e=e.sibling}}var Un=!1,Xe=!1,oa=!1,hf=!1,hv=typeof WeakSet=="function"?WeakSet:Set,Hn=null,ua=!1,ys=!1,pc=!1,Th=!1;function m3(e,n,t){if(e=e.containerInfo,Bh=jl,e=O1(e),mm(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{a.nodeType,o.nodeType}catch{a=null;break e}var c=0,h=-1,p=-1,y=0,E=0,g=e,w=null;n:for(;;){for(var S;g!==a||i!==0&&g.nodeType!==3||(h=c+i),g!==o||r!==0&&g.nodeType!==3||(p=c+r),g.nodeType===3&&(c+=g.nodeValue.length),(S=g.firstChild)!==null;)w=g,g=S;for(;;){if(g===e)break n;if(w===a&&++y===i&&(h=c),w===o&&++E===r&&(p=c),(S=g.nextSibling)!==null)break;g=w,w=g.parentNode}g=S}a=h===-1||p===-1?null:{start:h,end:p}}else a=null}a=a||{start:0,end:0}}else a=null;for(Uh={focusedElem:e,selectionRange:a},jl=!1,t=(t&335544064)===t,Hn=n,n=t?9270:1024;Hn!==null;){if(e=Hn,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Sh(a[i]);if(e.alternate===null&&e.flags&2)t&&dv(e),su(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Sh(a),su(t);continue}else if(a!==null&&a.memoizedState!==null){t&&dv(e),su(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Hn=a):(t&&Pg(e),su(t))}}_t=null}function su(e){for(;Hn!==null;){var n=Hn,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var o=mi(n.type,r);t=i.getSnapshotBeforeUpdate(o,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(c){en(n,n.return,c)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)Lh(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Lh(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=ka(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Ka(r.default,r.update),r!=="none"&&kl(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(V(163))}if(a=n.sibling,a!==null){a.return=n.return,Hn=a;break}Hn=n.return}}function Vg(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ca(e,t),a&4&&uo(5,t);break;case 1:if(ca(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(o){en(t,t.return,o)}else{var r=mi(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(o){en(t,t.return,o)}}a&64&&kg(t),a&512&&ha(t,t.return);break;case 3:if(ca(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{Q1(e,n)}catch(o){en(t,t.return,o)}}break;case 27:n===null&&a&4&&qg(t);case 26:case 5:ca(e,t),n===null&&a&4&&yh(t),a&512&&ha(t,t.return);break;case 12:ca(e,t);break;case 31:ca(e,t),a&4&&Xg(e,t);break;case 13:ca(e,t),a&4&&Fg(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=C3.bind(null,t),sT(e,t))));break;case 22:if(a=t.memoizedState!==null||Un,!a){var i=n!==null&&n.memoizedState!==null||Xe;n=Un,r=Xe,Un=a,(Xe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),ta(e,t,a)):ca(e,t),Un=n,Xe=r}break;case 30:ca(e,t),a&512&&ha(t,t.return);break;case 7:a&512&&ha(t,t.return);default:ca(e,t)}}function Eh(e,n){for(e=e.child;e!==null;)Gg(e,n),e=e.sibling}function Gg(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(h){en(e,e.return,h)}zh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ie=!0}catch(h){en(e,e.return,h)}break;case 18:try{var c=e.stateNode;n?Nv(c,!0):Nv(e.stateNode,!1)}catch(h){en(e,e.return,h)}break;case 22:case 23:e.memoizedState===null&&Eh(e,n);break;default:Eh(e,n)}}function zh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:Gg(t,a);break e;case 22:t.memoizedState===null&&zh(t,a);break e;default:zh(t,a)}}e=e.sibling}}function Qg(e){var n=e.alternate;n!==null&&(e.alternate=null,Qg(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Hc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var yn=null,ht=!1;function na(e,n,t){for(t=t.child;t!==null;)Zg(e,n,t),t=t.sibling}function Zg(e,n,t){if(Dt&&typeof Dt.onCommitFiberUnmount=="function")try{Dt.onCommitFiberUnmount(to,t)}catch{}switch(t.tag){case 26:Xe||qn(t,n),na(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Xe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xe||qn(t,n),As(t);var a=yn,r=ht;Ar(t.type)&&(yn=t.stateNode,ht=!1),na(e,n,t),B2(t.stateNode,t.type,t.memoizedProps),yn=a,ht=r;break;case 5:Xe||qn(t,n),As(t);case 6:if(t.tag===6&&As(t),a=yn,r=ht,yn=null,na(e,n,t),yn=a,ht=r,yn!==null)if(ht)try{(yn.nodeType===9?yn.body:yn.nodeName==="HTML"?yn.ownerDocument.body:yn).removeChild(t.stateNode),Ie=!0}catch(i){en(t,n,i)}else try{yn.removeChild(t.stateNode),Ie=!0}catch(i){en(t,n,i)}break;case 18:yn!==null&&(ht?(e=yn,Cv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),_l(e)):Cv(yn,t.stateNode));break;case 4:a=yn,r=ht,yn=t.stateNode.containerInfo,ht=!0,na(e,n,t),yn=a,ht=r;break;case 0:case 11:case 14:case 15:Cr(2,t,n),Xe||Cr(4,t,n),na(e,n,t);break;case 1:Xe||(qn(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&Lg(t,n,a)),na(e,n,t);break;case 21:na(e,n,t);break;case 22:Xe=(a=Xe)||t.memoizedState!==null,na(e,n,t),Xe=a;break;case 30:qn(t,n),na(e,n,t);break;case 7:Xe||qn(t,n),na(e,n,t);break;default:na(e,n,t)}}function Xg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{_l(e)}catch(t){en(n,n.return,t)}}}function Fg(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{_l(e)}catch(t){en(n,n.return,t)}}function p3(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new hv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new hv),n;default:throw Error(V(435,e.tag))}}function ou(e,n){var t=p3(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=N3.bind(null,e,a);a.then(r,r)}})}function rt(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],o=e,c=n,h=c;e:for(;h!==null;){switch(h.tag){case 27:if(Ar(h.type)){yn=h.stateNode,ht=!1;break e}break;case 5:yn=h.stateNode,ht=!1;break e;case 3:case 4:yn=h.stateNode.containerInfo,ht=!0;break e}h=h.return}if(yn===null)throw Error(V(160));Zg(o,c,i),yn=null,ht=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Wg(n,e,t),n=n.sibling}var aa=null;function Wg(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var o=a[i];o.ref.impl=o.nextImpl}rt(n,e,t),it(e),r&4&&(Cr(3,e,e.return),uo(3,e),Cr(5,e,e.return));break;case 1:rt(n,e,t),it(e),r&512&&(Xe||a===null||qn(a,a.return)),r&64&&Un&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=aa,rt(n,e,t),it(e),r&512&&(Xe||a===null||qn(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Un)e.stateNode=z2(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[io]||a[$n]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Vn(a,n,t),a[$n]=e,kn(a),n=a;break e;case"link":if(i=Bv("link","href",r).get(n+(t.href||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(o,1);break n}}a=r.createElement(n),Vn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=Bv("meta","content",r).get(n+(t.content||""))){for(o=0;o<i.length;o++)if(a=i[o],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(o,1);break n}}a=r.createElement(n),Vn(a,n,t),r.head.appendChild(a);break;default:throw Error(V(468,n))}a[$n]=e,kn(a),n=a}e.stateNode=n}else Un||$h(i,e.type,e.stateNode);else e.stateNode=Mv(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Xe||n.parentNode.removeChild(n)):r.count--,t===null?Un||$h(i,e.type,e.stateNode):Mv(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&df(e,e.memoizedProps,a.memoizedProps);break;case 27:rt(n,e,t),it(e),r&512&&(Xe||a===null||qn(a,a.return)),a!==null&&r&4&&df(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=oa,oa=!1,rt(n,e,t),oa=i,it(e),r&512&&(Xe||a===null||qn(a,a.return)),e.flags&32){n=e.stateNode;try{bl(n,""),Ie=!0}catch(y){en(e,e.return,y)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,df(e,n,a!==null?a.memoizedProps:n)),r&1024&&(hf=!0);break;case 6:if(rt(n,e,t),it(e),r&4){if(e.stateNode===null)throw Error(V(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ie=!0}catch(y){en(e,e.return,y)}}break;case 3:if(Ie=!1,Uu=null,i=aa,aa=Zs(n.containerInfo),rt(n,e,t),aa=i,it(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{_l(n.containerInfo)}catch(y){en(e,e.return,y)}hf&&(hf=!1,Jg(e)),Ie=!1;break;case 4:r=oa,oa=Un,a=gp(),i=aa,aa=Zs(e.stateNode.containerInfo),rt(n,e,t),it(e),aa=i,Ie&&ys&&(pc=!0),Ie=a,oa=r;break;case 12:rt(n,e,t),it(e);break;case 31:rt(n,e,t),it(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ou(e,n)));break;case 13:rt(n,e,t),it(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Xc=At()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ou(e,n)));break;case 22:i=e.memoizedState!==null,o=a!==null&&a.memoizedState!==null;var c=Un,h=Xe,p=oa;Un=c||i,oa=p||i,Xe=h||o,rt(n,e,t),Xe=h,oa=p,Un=c,it(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||o||Un||Xe||(n=o||Xe,t=Un,a=Xe,Un=i||Un,Xe=n,tr(e,2),Un=t,Xe=a),!i&&oa||Eh(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,ou(e,t))));break;case 19:rt(n,e,t),it(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,ou(e,n)));break;case 30:r&512&&(Xe||a===null||qn(a,a.return)),r=gp(),i=ys,o=(t&335544064)===t,c=e.memoizedProps,ys=o&&Ka(c.default,c.update)!=="none",rt(n,e,t),it(e),o&&a!==null&&Ie&&(e.flags|=4),ys=i,Ie=r;break;case 21:break;case 7:r&512&&(Xe||a===null||qn(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:rt(n,e,t),it(e)}}function it(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(Yg(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(qm(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(Ym(r))break;r=r.return}var o=a;if(t==null)throw Error(V(160));switch(t.tag){case 27:var c=t.stateNode,h=ff(e);hc(e,h,c,o);break;case 5:var p=t.stateNode;t.flags&32&&(bl(p,""),t.flags&=-33);var y=ff(e);hc(e,y,p,o);break;case 3:case 4:var E=t.stateNode.containerInfo,g=ff(e);gh(e,g,E,o);break;default:throw Error(V(161))}}catch(w){en(e,e.return,w)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Jg(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Jg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,jl=!0,n.reset(),jl=!1),e=e.sibling}}function Ri(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)e2(n,e),n=n.sibling;else Ig(n)}function e2(e,n){var t=e.alternate;if(t===null)bh(e,!1);else switch(e.tag){case 3:if(Th=ua=!1,fv(),Ri(n,e),!ua&&!pc){if(e=pa,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];N2(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Th=!0}pa=null;break;case 5:Ri(n,e);break;case 4:a=ua,ua=!1,Ri(n,e),ua&&(pc=!0),ua=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?bh(e,!1):Ri(n,e));break;case 30:a=ua,r=fv(),ua=!1,Ri(n,e),ua&&(e.flags|=4);var i=e.memoizedProps,o=e.stateNode;n=ka(i,o),o=ka(t.memoizedProps,o);var c=Ka(i.default,i.update);c==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,vt=0,n=$m(e,t,n,o,c,i,!0),vt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(wl(e,e.memoizedProps.onUpdate),pa=r):r!==null&&(r.push.apply(r,pa),pa=r),ua=e.flags&32?!0:a;break;default:Ri(n,e)}}function ca(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Vg(e,n.alternate,n),n=n.sibling}function tr(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Cr(4,t,t.return),tr(t,a);break;case 1:qn(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&Lg(t,t.return,r),tr(t,a);break;case 27:a&2&&B2(t.stateNode,t.type,t.memoizedProps);case 5:qn(t,t.return),t.tag!==5&&t.tag!==27||As(t),tr(t,a);break;case 6:As(t);break;case 26:qn(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Xe||r.parentNode.removeChild(r),tr(t,a);break;case 22:t.memoizedState===null&&tr(t,a);break;case 30:qn(t,t.return),tr(t,a);break;case 7:qn(t,t.return);default:tr(t,a)}e=e.sibling}}function ta(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,o=i.flags,c=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:ta(r,i,t),uo(4,i);break;case 1:if(ta(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(y){en(a,a.return,y)}if(a=i,r=a.updateQueue,r!==null){var h=a.stateNode;try{var p=r.shared.hiddenCallbacks;if(p!==null)for(r.shared.hiddenCallbacks=null,r=0;r<p.length;r++)G1(p[r],h)}catch(y){en(a,a.return,y)}}c&&o&64&&kg(i),ha(i,i.return);break;case 27:t&2&&qg(i);case 5:i.tag!==5&&i.tag!==27||cv(i),ta(r,i,t),c&&a===null&&o&4&&yh(i),ha(i,i.return);break;case 6:cv(i);break;case 26:h=i.stateNode,i.memoizedState!==null||h===null||Un||$h(Zs(h.ownerDocument),i.type,h),ta(r,i,t),c&&a===null&&o&4&&yh(i),ha(i,i.return);break;case 12:ta(r,i,t);break;case 31:ta(r,i,t),c&&o&4&&Xg(r,i);break;case 13:ta(r,i,t),c&&o&4&&Fg(r,i);break;case 22:i.memoizedState===null&&ta(r,i,t),ha(i,i.return);break;case 30:ta(r,i,t),ha(i,i.return);break;case 7:ha(i,i.return);default:ta(r,i,t)}n=n.sibling}}function Pm(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&so(t))}function Km(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&so(e))}function Yt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)n2(e,n,t,a),n=n.sibling;else r&&Kg(n)}function n2(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Du(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:Yt(e,n,t,a),i&2048&&uo(9,n);break;case 1:Yt(e,n,t,a);break;case 3:Yt(e,n,t,a),r&&Th&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&so(i)));break;case 12:if(i&2048){Yt(e,n,t,a),i=n.stateNode;try{var o=n.memoizedProps,c=o.id,h=o.onPostCommit;typeof h=="function"&&h(c,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(p){en(n,n.return,p)}}else Yt(e,n,t,a);break;case 31:Yt(e,n,t,a);break;case 13:Yt(e,n,t,a);break;case 23:break;case 22:o=n.stateNode,c=n.alternate,n.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&Du(c),o._visibility&2?Yt(e,n,t,a):Ds(e,n)):(r&&c!==null&&c.memoizedState!==null&&Du(n),o._visibility&2?Yt(e,n,t,a):(o._visibility|=2,qi(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&Pm(c,n);break;case 24:Yt(e,n,t,a),i&2048&&Km(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(wa(i.child,!0),wa(n.child,!0))),Yt(e,n,t,a);break;default:Yt(e,n,t,a)}}function qi(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,o=n,c=t,h=a,p=o.flags;switch(o.tag){case 0:case 11:case 15:qi(i,o,c,h,r),uo(8,o);break;case 23:break;case 22:var y=o.stateNode;o.memoizedState!==null?y._visibility&2?qi(i,o,c,h,r):Ds(i,o):(y._visibility|=2,qi(i,o,c,h,r)),r&&p&2048&&Pm(o.alternate,o);break;case 24:qi(i,o,c,h,r),r&&p&2048&&Km(o.alternate,o);break;default:qi(i,o,c,h,r)}n=n.sibling}}function Ds(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Ds(t,a),r&2048&&Pm(a.alternate,a);break;case 24:Ds(t,a),r&2048&&Km(a.alternate,a);break;default:Ds(t,a)}n=n.sibling}}var Zr=8192;function $r(e,n,t){if(e.subtreeFlags&Zr)for(e=e.child;e!==null;)t2(e,n,t),e=e.sibling}function t2(e,n,t){switch(e.tag){case 26:$r(e,n,t),e.flags&Zr&&(e.memoizedState!==null?ST(t,aa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&Hv(t,e)));break;case 5:$r(e,n,t),e.flags&Zr&&(e=e.stateNode,(n&335544128)===n&&Hv(t,e));break;case 3:case 4:var a=aa;aa=Zs(e.stateNode.containerInfo),$r(e,n,t),aa=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Zr,Zr=16777216,$r(e,n,t),Zr=a):$r(e,n,t));break;case 30:if(e.flags&Zr&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,_t===null&&(_t=new Map),_t.set(a,r)}$r(e,n,t);break;default:$r(e,n,t)}}function a2(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function is(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Hn=a,i2(a,e)}a2(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)r2(e),e=e.sibling}function r2(e){switch(e.tag){case 0:case 11:case 15:is(e),e.flags&2048&&Cr(9,e,e.return);break;case 3:is(e);break;case 12:is(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ru(e)):is(e);break;default:is(e)}}function Ru(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Hn=a,i2(a,e)}a2(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Cr(8,n,n.return),Ru(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Ru(n));break;default:Ru(n)}e=e.sibling}}function i2(e,n){for(;Hn!==null;){var t=Hn;switch(t.tag){case 0:case 11:case 15:Cr(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:so(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Hn=a;else e:for(t=e;Hn!==null;){a=Hn;var r=a.sibling,i=a.return;if(Qg(a),a===t){Hn=null;break e}if(r!==null){r.return=i,Hn=r;break e}Hn=i}}}var v3={getCacheForType:function(e){var n=Pn(jn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Pn(jn).controller.signal}},y3=typeof WeakMap=="function"?WeakMap:Map,Qe=0,rn=null,Le=null,$e=0,We=0,Ct=null,ur=!1,Ll=!1,Im=!1,$a=0,Sn=0,Nr=0,ri=0,vc=0,Ot=0,Sl=0,Rs=null,pt=null,Ch=!1,Xc=0,l2=0,yc=1/0,gc=null,br=null,gn=0,ia=null,pi=null,Sa=0,Nh=0,jh=null,s2=null,hl=null,ml=null,pl=null,Ms=0,Mu=null;function Mt(){return Qe&2&&$e!==0?$e&-$e:je.T!==null?Gm():d1()}function o2(){if(Ot===0)if(!($e&536870912)||He){var e=Fo;Fo<<=1,!(Fo&3932160)&&(Fo=262144),Ot=e}else Ot=536870912;return e=Qn.current,e!==null&&(e.flags|=32),Ot}function wl(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=j2(ka(e.memoizedProps,t))),ml===null&&(ml=[]),ml.push(n.bind(null,a))}}function gt(e,n,t){(e===rn&&(We===2||We===9)||e.cancelPendingCommit!==null)&&(Tl(e,0),cr(e,$e,Ot,!1)),ro(e,t),(!(Qe&2)||e!==rn)&&(e===rn&&(!(Qe&2)&&(ri|=t),Sn===4&&cr(e,$e,Ot,!1)),Ea(e))}function u2(e,n,t){if(Qe&6)throw Error(V(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||ao(e,n),r=a?x3(e,n):mf(e,n,!0),i=a;do{if(r===0){Ll&&!a&&cr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!g3(t)){r=mf(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){n=o;e:{var c=e;r=Rs;var h=c.current.memoizedState.isDehydrated;if(h&&(Tl(c,o).flags|=256),o=mf(c,o,!1),o!==2&&o!==6){if(Im&&!h){c.errorRecoveryDisabledLanes|=i,ri|=i,r=4;break e}i=pt,pt=r,i!==null&&(pt===null?pt=i:pt.push.apply(pt,i))}r=o}if(i=!1,r!==2)continue}}if(r===1){Tl(e,0),cr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(V(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:cr(a,n,Ot,!ur);break e;case 2:pt=null;break;case 3:case 5:break;default:throw Error(V(329))}if((n&62914560)===n&&(r=Xc+300-At(),10<r)){if(cr(a,n,Ot,!ur),Uc(a,0,!0)!==0)break e;Sa=n,a.timeoutHandle=Zm(mv.bind(null,a,t,pt,gc,Ch,n,Ot,ri,Sl,ur,i,"Throttled",-0,0),r);break e}mv(a,t,pt,gc,Ch,n,Ot,ri,Sl,ur,i,null,-0,0)}}break}while(!0);Ea(e)}function mv(e,n,t,a,r,i,o,c,h,p,y,E,g,w){e.timeoutHandle=-1;var S=n.subtreeFlags,_=(i&335544064)===i;if(E=null,(_||S&8192||(S&16785408)===16785408)&&(E={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ya},_t=null,t2(n,i,E),_&&(S=E,_=e.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(S.count++,S.waitingForViewTransition=!0,S=Xs.bind(S),_.finished.then(S,S))),S=(i&62914560)===i?Xc-At():(i&4194048)===i?l2-At():0,S=wT(E,S),S!==null)){Sa=i,e.cancelPendingCommit=S(vv.bind(null,e,n,i,t,a,r,o,c,h,p,y,E,null,g,w)),cr(e,i,o,!p);return}vv(e,n,i,t,a,r,o,c,h,p,y,E)}function g3(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Bt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function cr(e,n,t,a){n=l1(e,n),n&=~vc,n&=~ri,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-Rt(r),o=1<<i;a[i]=-1,r&=~o}t!==0&&o1(e,t,n)}function Fc(){return Qe&6?!0:(co(0),!1)}function Vm(){if(Le!==null){if(We===0)var e=Le.return;else e=Le,Ra=wi=null,_m(e),cl=null,Ps=0,e=Le;for(;e!==null;)Hg(e.alternate,e),e=e.return;Le=null}}function Tl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,$3(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),Sa=0,Vm(),rn=e,Le=t=Ba(e.current,null),$e=n,We=0,Ct=null,ur=!1,Ll=ao(e,n),Im=!1,Sl=Ot=vc=ri=Nr=Sn=0,pt=Rs=null,Ch=!1,$a=l1(e,n),qc(),t}function c2(e,n){Re=null,je.H=cc,n===Hl||n===Kc?(n=qp(),We=3):n===Sm?(n=qp(),We=4):We=n===Hm?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Ct=n,Le===null&&(Sn=1,dc(e,Gt(n,e.current)))}function d2(){var e=Qn.current;return e===null?!0:($e&4194048)===$e?Wn===null:($e&62914560)===$e||$e&536870912?e===Wn:!1}function f2(){var e=je.H;return je.H=cc,e===null?cc:e}function h2(){var e=je.A;return je.A=v3,e}function bc(){Sn=4,ur||($e&4194048)!==$e&&Qn.current!==null||(Ll=!0),!(Nr&134217727)&&!(ri&134217727)||rn===null||cr(rn,$e,Ot,!1)}function mf(e,n,t){var a=Qe;Qe|=2;var r=f2(),i=h2();(rn!==e||$e!==n)&&(gc=null,Tl(e,n)),n=!1;var o=Sn;e:do try{if(We!==0&&Le!==null){var c=Le,h=Ct;switch(We){case 8:Vm(),o=6;break e;case 3:case 2:case 9:case 6:Qn.current===null&&(n=!0);var p=We;if(We=0,Ct=null,nl(e,c,h,p),t&&Ll){o=0;break e}break;default:p=We,We=0,Ct=null,nl(e,c,h,p)}}b3(),o=Sn;break}catch(y){c2(e,y)}while(!0);return n&&e.shellSuspendCounter++,Ra=wi=null,Qe=a,je.H=r,je.A=i,Le===null&&(rn=null,$e=0,qc()),o}function b3(){for(;Le!==null;)m2(Le)}function x3(e,n){var t=Qe;Qe|=2;var a=f2(),r=h2();rn!==e||$e!==n?(gc=null,yc=At()+500,Tl(e,n)):Ll=ao(e,n);e:do try{if(We!==0&&Le!==null){n=Le;var i=Ct;n:switch(We){case 1:We=0,Ct=null,nl(e,n,i,1);break;case 2:case 9:if(Yp(i)){We=0,Ct=null,pv(n);break}n=function(){We!==2&&We!==9||rn!==e||(We=7),Ea(e)},i.then(n,n);break e;case 3:We=7;break e;case 4:We=5;break e;case 7:Yp(i)?(We=0,Ct=null,pv(n)):(We=0,Ct=null,nl(e,n,i,7));break;case 5:var o=null;switch(Le.tag){case 26:o=Le.memoizedState;case 5:case 27:var c=Le;if(o?k2(o):c.stateNode.complete){We=0,Ct=null;var h=c.sibling;if(h!==null)Le=h;else{var p=c.return;p!==null?(Le=p,Wc(p)):Le=null}break n}}We=0,Ct=null,nl(e,n,i,5);break;case 6:We=0,Ct=null,nl(e,n,i,6);break;case 8:Vm(),Sn=6;break e;default:throw Error(V(462))}}S3();break}catch(y){c2(e,y)}while(!0);return Ra=wi=null,je.H=a,je.A=r,Qe=t,Le!==null?0:(rn=null,$e=0,qc(),Sn)}function S3(){for(;Le!==null&&!kS();)m2(Le)}function m2(e){var n=Ug(e.alternate,e,$a);e.memoizedProps=e.pendingProps,n===null?Wc(e):Le=n}function pv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=av(t,n,n.pendingProps,n.type,void 0,$e);break;case 11:n=av(t,n,n.pendingProps,n.type.render,n.ref,$e);break;case 5:_m(n);var a=n;a===Ln&&(He?(ac(a),a.tag===5&&a.stateNode!=null&&(cn=a.stateNode)):(ac(a),He=!0));default:Hg(t,n),n=Le=k1(n,$a),n=Ug(t,n,$a)}e.memoizedProps=e.pendingProps,n===null?Wc(e):Le=n}function nl(e,n,t,a){Ra=wi=null,_m(n),cl=null,Ps=0;var r=n.return;try{if(o3(e,r,n,t,$e)){Sn=1,dc(e,Gt(t,e.current)),Le=null;return}}catch(i){if(r!==null)throw Le=r,i;Sn=1,dc(e,Gt(t,e.current)),Le=null;return}n.flags&32768?(He||a===1?e=!0:Ll||$e&536870912?e=!1:(ur=e=!0,(a===2||a===9||a===3||a===6)&&(a=Qn.current,a!==null&&a.tag===13&&(a.flags|=16384))),p2(n,e)):Wc(n)}function Wc(e){var n=e;do{if(n.flags&32768){p2(n,ur);return}e=n.return;var t=f3(n.alternate,n,$a);if(t!==null){Le=t;return}if(n=n.sibling,n!==null){Le=n;return}Le=n=e}while(n!==null);Sn===0&&(Sn=5)}function p2(e,n){do{var t=h3(e.alternate,e);if(t!==null){t.flags&=32767,Le=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){Le=e;return}Le=e=t}while(e!==null);Sn=6,Le=null}function vv(e,n,t,a,r,i,o,c,h,p,y,E){e.cancelPendingCommit=null;do Jc();while(gn!==0);if(Qe&6)throw Error(V(327));if(n!==null){if(n===e.current)throw Error(V(177));e===rn&&(Le=rn=null,$e=0),pi=n,ia=e,Sa=t,jh=r,s2=a,w3(e,n,t,o,c,h,E)}}function w3(e,n,t,a,r,i,o){var c=n.lanes|n.childLanes;if(Nh=c,c|=pm,QS(e,t,c,a,r,i),ml=null,(t&335544064)===t?(pl=Xw(e),a=10262):(pl=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,j3(Wu,function(){return Dh(),null})):(e.callbackNode=null,e.callbackPriority=0),mc=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=je.T,je.T=null,r=Ze.p,Ze.p=2,i=Qe,Qe|=4;try{m3(e,n,t)}finally{Qe=i,Ze.p=r,je.T=a}}gn=1,mc?hl=Q3(o,e.containerInfo,pl,_h,Oh,E3,Ah,Dh,T3):(_h(),Oh(),Ah())}function T3(e){if(gn!==0){var n=ia.onRecoverableError;n(e,{componentStack:null})}}function E3(){gn===3&&(gn=0,e2(pi,ia),gn=4)}function _h(){if(gn===1){gn=0;var e=ia,n=pi,t=Sa,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=je.T,je.T=null;var r=Ze.p;Ze.p=2;var i=Qe;Qe|=4;try{ys=pc=!1,Wg(n,e,t),t=Uh;var o=O1(e.containerInfo),c=t.focusedElem,h=t.selectionRange;if(o!==c&&c&&c.ownerDocument&&_1(c.ownerDocument.documentElement,c)){if(h!==null&&mm(c)){var p=h.start,y=h.end;if(y===void 0&&(y=p),"selectionStart"in c)c.selectionStart=p,c.selectionEnd=Math.min(y,c.value.length);else{var E=c.ownerDocument||document,g=E&&E.defaultView||window;if(g.getSelection){var w=g.getSelection(),S=c.textContent.length,_=Math.min(h.start,S),B=h.end===void 0?_:Math.min(h.end,S);!w.extend&&_>B&&(o=B,B=_,_=o);var j=Dp(c,_),z=Dp(c,B);if(j&&z&&(w.rangeCount!==1||w.anchorNode!==j.node||w.anchorOffset!==j.offset||w.focusNode!==z.node||w.focusOffset!==z.offset)){var A=E.createRange();A.setStart(j.node,j.offset),w.removeAllRanges(),_>B?(w.addRange(A),w.extend(z.node,z.offset)):(A.setEnd(z.node,z.offset),w.addRange(A))}}}}for(E=[],w=c;w=w.parentNode;)w.nodeType===1&&E.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<E.length;c++){var D=E[c];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}jl=!!Bh,Uh=Bh=null}finally{Qe=i,Ze.p=r,je.T=a}}e.current=n,gn=2}}function Oh(){if(gn===2){gn=0;var e=ia,n=pi,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=je.T,je.T=null;var a=Ze.p;Ze.p=2;var r=Qe;Qe|=4;try{Vg(e,n.alternate,n)}finally{Qe=r,Ze.p=a,je.T=t}}gn=3}}function Ah(){if(gn===4||gn===3){gn=0;var e=hl;hl=null,LS();var n=ia,t=pi,a=Sa,r=s2,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?gn=5:(gn=0,pi=ia=null,v2(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(br=null),om(a),t=t.stateNode,Dt&&typeof Dt.onCommitFiberRoot=="function")try{Dt.onCommitFiberRoot(to,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=je.T,i=Ze.p,Ze.p=2,je.T=null;try{for(var o=n.onRecoverableError,c=0;c<r.length;c++){var h=r[c];o(h.value,{componentStack:h.stack})}}finally{je.T=t,Ze.p=i}}if(r=ml,o=pl,pl=null,r!==null&&(ml=null,o===null&&(o=[]),e!==null))for(h=0;h<r.length;h++)t=(0,r[h])(o),t!==void 0&&e.finished.finally(t);Sa&3&&Jc(),Ea(n),i=n.pendingLanes,a&261930&&i&42?n===Mu?Ms++:(Ms=0,Mu=n):(Ms=0,Mu=null),co(0)}}function v2(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,so(n)))}function Jc(){return hl!==null&&(hl.skipTransition(),hl=null),_h(),Oh(),Ah(),Dh()}function Dh(){if(gn!==5)return!1;var e=ia,n=Nh;Nh=0;var t=om(Sa),a=je.T,r=Ze.p;try{Ze.p=32>t?32:t,je.T=null,t=jh,jh=null;var i=ia,o=Sa;if(gn=0,pi=ia=null,Sa=0,Qe&6)throw Error(V(331));var c=Qe;if(Qe|=4,r2(i.current),n2(i,i.current,o,t),Qe=c,co(0,!1),Dt&&typeof Dt.onPostCommitFiberRoot=="function")try{Dt.onPostCommitFiberRoot(to,i)}catch{}return!0}finally{Ze.p=r,je.T=a,v2(e,n)}}function yv(e,n,t){n=Gt(t,n),n=dh(e.stateNode,n,2),e=vr(e,n,2),e!==null&&(ro(e,2),Ea(e))}function en(e,n,t){if(e.tag===3)yv(e,e,t);else for(;n!==null;){if(n.tag===3){yv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(br===null||!br.has(a))){e=Gt(t,e),t=Ag(2),a=vr(n,t,2),a!==null&&(Dg(t,a,n,e),ro(a,2),Ea(a));break}}n=n.return}}function pf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new y3;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(Im=!0,r.add(t),e=z3.bind(null,e,n,t),n.then(e,e))}function z3(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,rn===e&&($e&t)===t&&(Sn===4||Sn===3&&($e&62914560)===$e&&300>At()-Xc?Qe&2?vc|=t:Tl(e,0):vc|=t,Sl===$e&&(Sl=0)),Ea(e)}function y2(e,n){n===0&&(n=s1()),e=Si(e,n),e!==null&&(ro(e,n),Ea(e))}function C3(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),y2(e,t)}function N3(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(V(314))}a!==null&&a.delete(n),y2(e,t)}function j3(e,n){return lm(e,n)}var El=null,$i=null,Rh=!1,xc=!1,vf=!1,dr=0;function Ea(e){e!==$i&&e.next===null&&($i===null?El=$i=e:$i=$i.next=e),xc=!0,Rh||(Rh=!0,O3())}function co(e,n){if(!vf&&xc){vf=!0;do for(var t=!1,a=El;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var o=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Rt(42|e)+1)-1,i&=r&~(o&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,gv(a,i))}else i=$e,i=Uc(a,a===rn?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||ao(a,i)||(t=!0,gv(a,i));a=a.next}while(t);vf=!1}}function _3(){g2()}function g2(){xc=Rh=!1;var e=0;dr!==0&&q3()&&(e=dr);for(var n=At(),t=null,a=El;a!==null;){var r=a.next,i=b2(a,n);i===0?(a.next=null,t===null?El=r:t.next=r,r===null&&($i=t)):(t=a,(e!==0||i&3)&&(xc=!0)),a=r}gn!==0&&gn!==5||co(e),dr!==0&&(dr=0)}function b2(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var o=31-Rt(i),c=1<<o,h=r[o];h===-1?(!(c&t)||c&a)&&(r[o]=GS(c,n)):h<=n&&(e.expiredLanes|=c),i&=~c}if(n=rn,t=$e,t=Uc(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(We===2||We===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&Vd(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||ao(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&Vd(a),om(t)){case 2:case 8:t=r1;break;case 32:t=Wu;break;case 268435456:t=i1;break;default:t=Wu}return a=x2.bind(null,e),t=lm(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&Vd(a),e.callbackPriority=2,e.callbackNode=null,2}function x2(e,n){if(gn!==0&&gn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Jc()&&e.callbackNode!==t)return null;var a=$e;return a=Uc(e,e===rn?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(u2(e,a,n),b2(e,At()),e.callbackNode!=null&&e.callbackNode===t?x2.bind(null,e):null)}function gv(e,n){if(Jc())return null;u2(e,n,!0)}function O3(){P3(function(){Qe&6?lm(a1,_3):g2()})}function Gm(){if(dr===0){var e=di;e===0&&(e=Xo,Xo<<=1,!(Xo&261888)&&(Xo=256)),dr=e}return dr}function bv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:wu(e)}function A3(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=bv((r[xt]||null).action),o=a.submitter;o&&(n=(n=o[xt]||null)?bv(n.formAction):o.getAttribute("formAction"),n!==null&&(i=n,o=null));var c=new kc("action","action",null,a,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(dr!==0){var h=new FormData(r,o);uh(t,{pending:!0,data:h,method:r.method,action:i},null,h)}}else typeof i=="function"&&(c.preventDefault(),h=new FormData(r,o),uh(t,{pending:!0,data:h,method:r.method,action:i},i,h))},currentTarget:r}]})}}for(var yf=0;yf<Wf.length;yf++){var gf=Wf[yf],D3=gf.toLowerCase(),R3=gf[0].toUpperCase()+gf.slice(1);la(D3,"on"+R3)}la(D1,"onAnimationEnd");la(R1,"onAnimationIteration");la(M1,"onAnimationStart");la("dblclick","onDoubleClick");la("focusin","onFocus");la("focusout","onBlur");la($w,"onTransitionRun");la(Pw,"onTransitionStart");la(Kw,"onTransitionCancel");la(B1,"onTransitionEnd");gl("onMouseEnter",["mouseout","mouseover"]);gl("onMouseLeave",["mouseout","mouseover"]);gl("onPointerEnter",["pointerout","pointerover"]);gl("onPointerLeave",["pointerout","pointerover"]);bi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bi("onBeforeInput",["compositionend","keypress","textInput","paste"]);bi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Vs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),M3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Vs));function S2(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var o=a.length-1;0<=o;o--){var c=a[o],h=c.instance,p=c.currentTarget;if(c=c.listener,h!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=p;try{i(r)}catch(y){ec(y)}r.currentTarget=null,i=h}else for(o=0;o<a.length;o++){if(c=a[o],h=c.instance,p=c.currentTarget,c=c.listener,h!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=p;try{i(r)}catch(y){ec(y)}r.currentTarget=null,i=h}}}}function ke(e,n){var t=n[mp];t===void 0&&(t=n[mp]=new Set);var a=e+"__bubble";t.has(a)||(w2(n,e,2,!1),t.add(a))}function bf(e,n,t){var a=0;n&&(a|=4),w2(t,e,a,n)}var uu="_reactListening"+Math.random().toString(36).slice(2);function Qm(e){if(!e[uu]){e[uu]=!0,h1.forEach(function(t){t!=="selectionchange"&&(M3.has(t)||bf(t,!1,e),bf(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[uu]||(n[uu]=!0,bf("selectionchange",!1,n))}}function w2(e,n,t,a){switch(I2(n)){case 2:var r=CT;break;case 8:r=NT;break;default:r=n0}t=r.bind(null,n,t,e),r=void 0,!Qf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function xf(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var c=a.stateNode.containerInfo;if(c===r)break;if(o===4)for(o=a.return;o!==null;){var h=o.tag;if((h===3||h===4)&&o.stateNode.containerInfo===r)return;o=o.return}for(;c!==null;){if(o=Xr(c),o===null)return;if(h=o.tag,h===5||h===6||h===26||h===27){a=i=o;continue e}c=c.parentNode}}a=a.return}S1(function(){var p=i,y=cm(t),E=[];e:{var g=U1.get(e);if(g!==void 0){var w=kc,S=e;switch(e){case"keypress":if(Eu(t)===0)break e;case"keydown":case"keyup":w=gw;break;case"focusin":S="focus",w=Wd;break;case"focusout":S="blur",w=Wd;break;case"beforeblur":case"afterblur":w=Wd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=lw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Tw;break;case D1:case R1:case M1:w=uw;break;case B1:w=zw;break;case"scroll":case"scrollend":w=rw;break;case"wheel":w=Nw;break;case"copy":case"cut":case"paste":w=dw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Ep;break;case"submit":w=Sw;break;case"toggle":case"beforetoggle":w=_w}var _=(n&4)!==0,B=!_&&(e==="scroll"||e==="scrollend"),j=_?g!==null?g+"Capture":null:g;_=[];for(var z=p,A;z!==null;){var D=z;if(A=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||A===null||j===null||(D=ks(z,j),D!=null&&_.push(Gs(z,D,A))),B)break;z=z.return}0<_.length&&(g=new w(g,S,null,t,y),E.push({event:g,listeners:_}))}}if(!(n&7)){e:{if(w=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",w&&t!==Gf&&(S=t.relatedTarget||t.fromElement)&&(Xr(S)||S[Bl]))break e;(g||w)&&(S=y.window===y?y:(w=y.ownerDocument)?w.defaultView||w.parentWindow:window,g?(w=t.relatedTarget||t.toElement,g=p,w=w?Xr(w):null,w!==null&&(B=no(w),_=w.tag,w!==B||_!==5&&_!==27&&_!==6)&&(w=null)):(g=null,w=p),g!==w&&(_=wp,D="onMouseLeave",j="onMouseEnter",z="mouse",(e==="pointerout"||e==="pointerover")&&(_=Ep,D="onPointerLeave",j="onPointerEnter",z="pointer"),B=g==null?S:ps(g),A=w==null?S:ps(w),S=new _(D,z+"leave",g,t,y),S.target=B,S.relatedTarget=A,D=null,Xr(y)===p&&(_=new _(j,z+"enter",w,t,y),_.target=A,_.relatedTarget=B,D=_),B=D,_=g&&w?Bf(g,w,B3):null,g!==null&&xv(E,S,g,_,!1),w!==null&&B!==null&&xv(E,B,w,_,!0)))}e:{if(g=p?ps(p):window,w=g.nodeName&&g.nodeName.toLowerCase(),w==="select"||w==="input"&&g.type==="file")var I=jp;else if(Np(g))if(N1)I=Lw;else{I=Hw;var Z=Uw}else w=g.nodeName,!w||w.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?p&&um(p.elementType)&&(I=jp):I=kw;if(I&&(I=I(e,p))){C1(E,I,t,y);break e}Z&&Z(e,g,p)}switch(Z=p?ps(p):window,e){case"focusin":(Np(Z)||Z.contentEditable==="true")&&(Zi=Z,Xf=p,Es=null);break;case"focusout":Es=Xf=Zi=null;break;case"mousedown":Ff=!0;break;case"contextmenu":case"mouseup":case"dragend":Ff=!1,Rp(E,t,y);break;case"selectionchange":if(qw)break;case"keydown":case"keyup":Rp(E,t,y)}var J;if(hm)e:{switch(e){case"compositionstart":var re="onCompositionStart";break e;case"compositionend":re="onCompositionEnd";break e;case"compositionupdate":re="onCompositionUpdate";break e}re=void 0}else Qi?E1(e,t)&&(re="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(re="onCompositionStart");re&&(T1&&t.locale!=="ko"&&(Qi||re!=="onCompositionStart"?re==="onCompositionEnd"&&Qi&&(J=w1()):(sr=y,dm="value"in sr?sr.value:sr.textContent,Qi=!0)),Z=Sc(p,re),0<Z.length&&(re=new Tp(re,e,null,t,y),E.push({event:re,listeners:Z}),J?re.data=J:(J=z1(t),J!==null&&(re.data=J)))),(J=Aw?Dw(e,t):Rw(e,t))&&(re=Sc(p,"onBeforeInput"),0<re.length&&(Z=new Tp("onBeforeInput","beforeinput",null,t,y),E.push({event:Z,listeners:re}),Z.data=J)),A3(E,e,p,t,y)}S2(E,n)})}function Gs(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Sc(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=ks(e,t),r!=null&&a.unshift(Gs(e,r,i)),r=ks(e,n),r!=null&&a.push(Gs(e,r,i))),e.tag===3)return a;e=e.return}return[]}function B3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function xv(e,n,t,a,r){for(var i=n._reactName,o=[];t!==null&&t!==a;){var c=t,h=c.alternate,p=c.stateNode;if(c=c.tag,h!==null&&h===a)break;c!==5&&c!==26&&c!==27||p===null||(h=p,r?(p=ks(t,i),p!=null&&o.unshift(Gs(t,p,h))):r||(p=ks(t,i),p!=null&&o.push(Gs(t,p,h)))),t=t.return}o.length!==0&&e.push({event:n,listeners:o})}var U3=/\r\n?/g,H3=/\u0000|\uFFFD/g;function Sv(e){return(typeof e=="string"?e:""+e).replace(U3,`
`).replace(H3,"")}function T2(e,n){return n=Sv(n),Sv(e)===n}function Je(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||bl(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&bl(e,""+a);else return;break;case"className":Jo(e,"class",a);break;case"tabIndex":Jo(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Jo(e,t,a);break;case"style":x1(e,a,i);return;case"data":if(n!=="object"){Jo(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=wu(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&Je(e,n,"name",r.name,r,null),Je(e,n,"formEncType",r.formEncType,r,null),Je(e,n,"formMethod",r.formMethod,r,null),Je(e,n,"formTarget",r.formTarget,r,null)):(Je(e,n,"encType",r.encType,r,null),Je(e,n,"method",r.method,r,null),Je(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=wu(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=ya);return;case"onScroll":a!=null&&ke("scroll",e);return;case"onScrollEnd":a!=null&&ke("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=wu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":ke("beforetoggle",e),ke("toggle",e),Su(e,"popover",a);break;case"xlinkActuate":_a(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":_a(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":_a(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":_a(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":_a(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":_a(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":_a(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":_a(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":_a(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Su(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=tw.get(t)||t,Su(e,t,a);else return}Ie=!0}function Mh(e,n,t,a,r,i){switch(t){case"style":x1(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")bl(e,a);else if(typeof a=="number"||typeof a=="bigint")bl(e,""+a);else return;break;case"onScroll":a!=null&&ke("scroll",e);return;case"onScrollEnd":a!=null&&ke("scrollend",e);return;case"onClick":a!=null&&(e.onclick=ya);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!m1.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[xt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ie=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Su(e,t,a)}return}Ie=!0}function Vn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ke("error",e),ke("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var o=t[i];if(o!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(V(137,n));default:Je(e,n,i,o,t,null)}}r&&Je(e,n,"srcSet",t.srcSet,t,null),a&&Je(e,n,"src",t.src,t,null);return;case"input":ke("invalid",e);var c=i=o=r=null,h=null,p=null;for(a in t)if(t.hasOwnProperty(a)){var y=t[a];if(y!=null)switch(a){case"name":r=y;break;case"type":o=y;break;case"checked":h=y;break;case"defaultChecked":p=y;break;case"value":i=y;break;case"defaultValue":c=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(V(137,n));break;default:Je(e,n,a,y,t,null)}}y1(e,i,c,h,p,o,r,!1);return;case"select":ke("invalid",e),a=o=i=null;for(r in t)if(t.hasOwnProperty(r)&&(c=t[r],c!=null))switch(r){case"value":i=c;break;case"defaultValue":o=c;break;case"multiple":a=c;default:Je(e,n,r,c,t,null)}n=i,t=o,e.multiple=!!a,n!=null?sl(e,!!a,n,!1):t!=null&&sl(e,!!a,t,!0);return;case"textarea":ke("invalid",e),i=r=a=null;for(o in t)if(t.hasOwnProperty(o)&&(c=t[o],c!=null))switch(o){case"value":a=c;break;case"defaultValue":r=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(V(91));break;default:Je(e,n,o,c,t,null)}b1(e,a,r,i);return;case"option":for(h in t)if(t.hasOwnProperty(h)&&(a=t[h],a!=null))switch(h){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Je(e,n,h,a,t,null)}return;case"dialog":ke("beforetoggle",e),ke("toggle",e),ke("cancel",e),ke("close",e);break;case"iframe":case"object":ke("load",e);break;case"video":case"audio":for(a=0;a<Vs.length;a++)ke(Vs[a],e);break;case"image":ke("error",e),ke("load",e);break;case"details":ke("toggle",e);break;case"embed":case"source":case"link":ke("error",e),ke("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in t)if(t.hasOwnProperty(p)&&(a=t[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(V(137,n));default:Je(e,n,p,a,t,null)}return;default:if(um(n)){for(y in t)t.hasOwnProperty(y)&&(a=t[y],a!==void 0&&Mh(e,n,y,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&Je(e,n,c,a,t,null))}var k3={};function L3(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,o=null,c=null,h=null,p=null,y=null;for(w in t){var E=t[w];if(t.hasOwnProperty(w)&&E!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":h=E;default:a.hasOwnProperty(w)||Je(e,n,w,null,a,E)}}for(var g in a){var w=a[g];if(E=t[g],a.hasOwnProperty(g)&&(w!=null||E!=null))switch(g){case"type":w!==E&&(Ie=!0),i=w;break;case"name":w!==E&&(Ie=!0),r=w;break;case"checked":w!==E&&(Ie=!0),p=w;break;case"defaultChecked":w!==E&&(Ie=!0),y=w;break;case"value":w!==E&&(Ie=!0),o=w;break;case"defaultValue":w!==E&&(Ie=!0),c=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(V(137,n));break;default:w!==E&&Je(e,n,g,w,a,E)}}Vf(e,o,c,h,p,y,i,r);return;case"select":w=o=c=g=null;for(i in t)if(h=t[i],t.hasOwnProperty(i)&&h!=null)switch(i){case"value":break;case"multiple":w=h;default:a.hasOwnProperty(i)||Je(e,n,i,null,a,h)}for(r in a)if(i=a[r],h=t[r],a.hasOwnProperty(r)&&(i!=null||h!=null))switch(r){case"value":i!==h&&(Ie=!0),g=i;break;case"defaultValue":i!==h&&(Ie=!0),c=i;break;case"multiple":i!==h&&(Ie=!0),o=i;default:i!==h&&Je(e,n,r,i,a,h)}n=c,t=o,a=w,g!=null?sl(e,!!t,g,!1):!!a!=!!t&&(n!=null?sl(e,!!t,n,!0):sl(e,!!t,t?[]:"",!1));return;case"textarea":w=g=null;for(c in t)if(r=t[c],t.hasOwnProperty(c)&&r!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Je(e,n,c,null,a,r)}for(o in a)if(r=a[o],i=t[o],a.hasOwnProperty(o)&&(r!=null||i!=null))switch(o){case"value":r!==i&&(Ie=!0),g=r;break;case"defaultValue":r!==i&&(Ie=!0),w=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(V(91));break;default:r!==i&&Je(e,n,o,r,a,i)}g1(e,g,w);return;case"option":for(var S in t)if(g=t[S],t.hasOwnProperty(S)&&g!=null&&!a.hasOwnProperty(S))switch(S){case"selected":e.selected=!1;break;default:Je(e,n,S,null,a,g)}for(h in a)if(g=a[h],w=t[h],a.hasOwnProperty(h)&&g!==w&&(g!=null||w!=null))switch(h){case"selected":g!==w&&(Ie=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:Je(e,n,h,g,a,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in t)g=t[_],t.hasOwnProperty(_)&&g!=null&&!a.hasOwnProperty(_)&&Je(e,n,_,null,a,g);for(p in a)if(g=a[p],w=t[p],a.hasOwnProperty(p)&&g!==w&&(g!=null||w!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(V(137,n));break;default:Je(e,n,p,g,a,w)}return;default:if(um(n)){for(var B in t)g=t[B],t.hasOwnProperty(B)&&g!==void 0&&!a.hasOwnProperty(B)&&Mh(e,n,B,void 0,a,g);for(y in a)g=a[y],w=t[y],!a.hasOwnProperty(y)||g===w||g===void 0&&w===void 0||Mh(e,n,y,g,a,w);return}}for(var j in t)g=t[j],t.hasOwnProperty(j)&&g!=null&&!a.hasOwnProperty(j)&&Je(e,n,j,null,a,g);for(E in a)g=a[E],w=t[E],!a.hasOwnProperty(E)||g===w||g==null&&w==null||Je(e,n,E,g,a,w)}function wv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Y3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,o=r.initiatorType,c=r.duration;if(i&&c&&wv(o)){for(o=0,c=r.responseEnd,a+=1;a<t.length;a++){var h=t[a],p=h.startTime;if(p>c)break;var y=h.transferSize,E=h.initiatorType;y&&wv(E)&&(h=h.responseEnd,o+=y*(h<c?1:(c-p)/(h-p)))}if(--a,n+=8*(i+o)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Bh=null,Uh=null;function Qs(e){return e.nodeType===9?e:e.ownerDocument}function Tv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function E2(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function z2(e,n,t,a){return t=Qs(t).createElement(e),t[$n]=a,t[xt]=n,Vn(t,e,n),kn(t),t}function Hh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Sf=null;function q3(){var e=window.event;return e&&e.type==="popstate"?e===Sf?!1:(Sf=e,!0):(Sf=null,!1)}var Zm=typeof setTimeout=="function"?setTimeout:void 0,$3=typeof clearTimeout=="function"?clearTimeout:void 0,Ev=typeof Promise=="function"?Promise:void 0,zv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Zm,P3=typeof queueMicrotask=="function"?queueMicrotask:typeof Ev<"u"?function(e){return Ev.resolve(null).then(e).catch(K3)}:Zm;function K3(e){setTimeout(function(){throw e})}function Ar(e){return e==="head"}function Cv(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),_l(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Tf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Tf(t);for(var i=t.firstChild;i;){var o=i.nextSibling,c=i.nodeName;i[io]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=o}}else t==="body"&&Tf(e.ownerDocument.body);t=r}while(t);_l(n)}function Nv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function C2(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function N2(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function I3(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function kh(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return I3(n,t,e)}function V3(e){return e.documentElement.clientHeight}function G3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Q3(e,n,t,a,r,i,o,c,h){var p=n.nodeType===9?n:n.ownerDocument;try{var y=p.startViewTransition({update:function(){var g=p.defaultView,w=g.navigation&&g.navigation.transition,S=p.fonts.status;a();var _=[];if(S==="loaded"&&(V3(p),p.fonts.status==="loading"&&_.push(p.fonts.ready)),S=_.length,e!==null)for(var B=e.suspenseyImages,j=0,z=0;z<B.length;z++){var A=B[z];if(!A.complete){var D=A.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<g.innerHeight&&D.left<g.innerWidth){if(j+=L2(A),j>Hu){_.length=S;break}A=new Promise(G3.bind(A)),_.push(A)}}}if(0<_.length)return g=Promise.race([Promise.all(_),new Promise(function(I){return setTimeout(I,500)})]).then(r,r),(w?Promise.allSettled([w.finished,g]):g).then(i,i);if(r(),w)return w.finished.then(i,i);i()},types:t});p.__reactViewTransition=y;var E=[];return y.ready.then(function(){for(var g=p.documentElement.getAnimations({subtree:!0}),w=0;w<g.length;w++){var S=g[w],_=S.effect,B=_.pseudoElement;if(B!=null&&B.startsWith("::view-transition")){E.push(S),S=_.getKeyframes();for(var j=B=void 0,z=!0,A=0;A<S.length;A++){var D=S[A],I=D.width;if(B===void 0)B=I;else if(B!==I){z=!1;break}if(I=D.height,j===void 0)j=I;else if(j!==I){z=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}z&&B!==void 0&&j!==void 0&&(_.setKeyframes(S),z=getComputedStyle(_.target,_.pseudoElement),z.width!==B||z.height!==j)&&(z=S[0],z.width=B,z.height=j,z=S[S.length-1],z.width=B,z.height=j,_.setKeyframes(S))}}o()},function(g){p.__reactViewTransition===y&&(p.__reactViewTransition=null);try{if(typeof g=="object"&&g!==null)switch(g.name){case"InvalidStateError":(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null)}g!==null&&h(g)}finally{a(),r(),o()}}),y.finished.finally(function(){for(var g=0;g<E.length;g++)E[g].cancel();p.__reactViewTransition===y&&(p.__reactViewTransition=null),c()}),y}catch{return a(),r(),o(),null}}function Fr(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Fr.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:ln({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};Fr.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};Fr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function j2(e){return{name:e,group:new Fr("group",e),imagePair:new Fr("image-pair",e),old:new Fr("old",e),new:new Fr("new",e)}}function Ut(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ut.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(_2(i,e,n,t)===-1){var o=this,c=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(c=function(h){o.removeEventListener(e,n,t),typeof n=="function"?n.call(this,h):n.handleEvent(h)}),a!==null&&(r=o.removeEventListener.bind(o,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=zl(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:c,cleanup:r}),bt(this._fragmentFiber.child,!1,Z3,e,c,a)}this._eventListeners=i}};function Z3(e,n,t,a){return Rn(e).addEventListener(n,t,a),!1}Ut.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=_2(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=zl(r.optionsOrUseCapture),bt(this._fragmentFiber.child,!1,X3,e,t,r),a.splice(n,1),i!==null&&i()}};function X3(e,n,t,a){return Rn(e).removeEventListener(n,t,a),!1}function zl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function _2(e,n,t,a){if(e.length===0)return-1;a=jv(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&jv(i.optionsOrUseCapture)===a)return r}return-1}Ut.prototype.dispatchEvent=function(e){var n=gi(this._fragmentFiber);if(n===null)return!0;n=Rn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,zl(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,zl(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Ut.prototype.focus=function(e){bt(this._fragmentFiber.child,!0,O2,e,void 0,void 0)};function O2(e,n){return e.tag===6?!1:(e=Rn(e),oT(e,n))}Ut.prototype.focusLast=function(e){var n=[];bt(this._fragmentFiber.child,!0,Xm,n,void 0,void 0);for(var t=n.length-1;0<=t&&!O2(n[t],e);t--);};function Xm(e,n){return n.push(e),!1}Ut.prototype.blur=function(){var e=gi(this._fragmentFiber);e!==null&&(e=Rn(e),e=Qs(e).activeElement,e!==null&&bt(this._fragmentFiber.child,!1,F3,e,void 0,void 0))};function F3(e,n){return e.tag===6?!1:(e=Rn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ut.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),bt(this._fragmentFiber.child,!1,W3,e,void 0,void 0)};function W3(e,n){return e.tag===6||(e=Rn(e),n.observe(e)),!1}Ut.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),bt(this._fragmentFiber.child,!1,J3,e,void 0,void 0);for(var t=n=0;t<ra.length;t++){var a=ra[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):ra[n++]=a}ra.length=n}};function J3(e,n){return e.tag===6||(e=Rn(e),n.unobserve(e)),!1}var ra=[],wf=!1;function eT(e,n,t){ra.push({fragmentInstance:e,observer:n,instance:t}),wf||(wf=!0,uT(function(){wf=!1;var a=ra;ra=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Ut.prototype.getClientRects=function(){var e=[];return bt(this._fragmentFiber.child,!1,nT,e,void 0,void 0),e};function nT(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Rn(e),n.push.apply(n,e.getClientRects());return!1}Ut.prototype.getRootNode=function(e){var n=gi(this._fragmentFiber);return n===null?this:Rn(n).getRootNode(e)};Ut.prototype.compareDocumentPosition=function(e){var n=gi(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];bt(this._fragmentFiber.child,!1,Xm,t,void 0,void 0);var a=Rn(n);if(t.length===0){if(t=a,op(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Jy(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Rn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Rn(t[0]),r=Rn(t[t.length-1]);var i=op(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=n.compareDocumentPosition(e),c=r.compareDocumentPosition(e),h=o&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||h||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||tT(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function tT(e,n,t,a,r){var i=Xr(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=gi(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=Bf(t,i,up),n===null?n=!1:(bt(n,!0,OS,i,t),i=Ki,Ki=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=Bf(a,i,up),n===null?n=!1:(bt(n,!0,AS,i,a),i=Ki,Mf=Ki=null,n=i!==null)),n):!1}function _v(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ut.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(V(566));var n=[];bt(this._fragmentFiber.child,!1,Xm,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Jy(this._fragmentFiber);if(a=t?a[1]||a[0]||gi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Rn(a),_v(e,t);return}if(a=Rn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=Rn(r),_v(r,t)):Rn(r).scrollIntoView(e),a+=t?-1:1}};function aT(e,n){return e=Rn(e),A2(e,n),!1}function A2(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function D2(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,zl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var o=0,c=0;c<ra.length;c++){var h=ra[c];(h.fragmentInstance!==n||h.observer!==i||h.instance!==e)&&(ra[o++]=h)}ra.length=o,i.observe(e)}),A2(e,n))}function rT(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,zl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?eT(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function Lh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Lh(t),Hc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function iT(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[io])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Zt(e.nextSibling),e===null)break}return null}function lT(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Zt(e.nextSibling),e===null))return null;return e}function R2(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Zt(e.nextSibling),e===null))return null;return e}function Yh(e){return e.data==="$?"||e.data==="$~"}function Fm(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function sT(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Zt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var qh=null;function Ov(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Zt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Av(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function oT(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function uT(e){zv(function(){zv(function(n){return e(n)})})}function M2(e,n,t){switch(n=Qs(t),e){case"html":if(e=n.documentElement,!e)throw Error(V(452));return e;case"head":if(e=n.head,!e)throw Error(V(453));return e;case"body":if(e=n.body,!e)throw Error(V(454));return e;default:throw Error(V(451))}}function B2(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&Je(e,n,a,null,k3,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ya&&(e.onclick=null),Hc(e)}function Tf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Hc(e)}var Xt=new Map,Dv=new Set;function Zs(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ia=Ze.d;Ze.d={f:cT,r:dT,D:fT,C:hT,L:mT,m:pT,X:yT,S:vT,M:gT};function cT(){var e=Ia.f(),n=Fc();return e||n}function dT(e){var n=Ul(e);n!==null&&n.tag===5&&n.type==="form"?xg(n):Ia.r(e)}var Yl=typeof document>"u"?null:document;function U2(e,n,t){var a=Yl;if(a&&typeof n=="string"&&n){var r=Vt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Dv.has(r)||(Dv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Vn(n,"link",e),kn(n),a.head.appendChild(n)))}}function fT(e){Ia.D(e),U2("dns-prefetch",e,null)}function hT(e,n){Ia.C(e,n),U2("preconnect",e,n)}function mT(e,n,t){Ia.L(e,n,t);var a=Yl;if(a&&e&&n){var r='link[rel="preload"][as="'+Vt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Vt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Vt(t.imageSizes)+'"]')):r+='[href="'+Vt(e)+'"]';var i=r;switch(n){case"style":i=Cl(e);break;case"script":i=ql(e)}if(!(Xt.has(i)||(e=ln({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Xt.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(fo(i))||n==="script"&&a.querySelector(ho(i))))){var o=a.createElement("link");Vn(o,"link",e),n==="style"&&(o[Ju]=!0,o.onload=o.onerror=function(){f1(o)}),kn(o),a.head.appendChild(o)}}}function pT(e,n){Ia.m(e,n);var t=Yl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Vt(a)+'"][href="'+Vt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ql(e)}if(!Xt.has(i)&&(e=ln({rel:"modulepreload",href:e},n),Xt.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(ho(i)))return}a=t.createElement("link"),Vn(a,"link",e),kn(a),t.head.appendChild(a)}}}function vT(e,n,t){Ia.S(e,n,t);var a=Yl;if(a&&e){var r=ll(a).hoistableStyles,i=Cl(e);n=n||"default";var o=r.get(i);if(!o){var c={loading:0,preload:null};if(o=a.querySelector(fo(i)))c.loading=5;else{e=ln({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Xt.get(i))&&Wm(e,t);var h=o=a.createElement("link");kn(h),Vn(h,"link",e),h._p=new Promise(function(p,y){h.onload=p,h.onerror=y}),h.addEventListener("load",function(){c.loading|=1}),h.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Bu(o,n,a)}o={type:"stylesheet",instance:o,count:1,state:c},r.set(i,o)}}}function yT(e,n){Ia.X(e,n);var t=Yl;if(t&&e){var a=ll(t).hoistableScripts,r=ql(e),i=a.get(r);i||(i=t.querySelector(ho(r)),i||(e=ln({src:e,async:!0},n),(n=Xt.get(r))&&Jm(e,n),i=t.createElement("script"),kn(i),Vn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function gT(e,n){Ia.M(e,n);var t=Yl;if(t&&e){var a=ll(t).hoistableScripts,r=ql(e),i=a.get(r);i||(i=t.querySelector(ho(r)),i||(e=ln({src:e,async:!0,type:"module"},n),(n=Xt.get(r))&&Jm(e,n),i=t.createElement("script"),kn(i),Vn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Rv(e,n,t,a){var r=(r=hr.current)?Zs(r):null;if(!r)throw Error(V(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Cl(t.href),n=ll(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Cl(t.href);var i=ll(r).hoistableStyles,o=i.get(e);if(o||(r=r.ownerDocument||r,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,o),(i=r.querySelector(fo(e)))?i._p||(o.instance=i,o.state.loading=5):(i=Xt.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Xt.set(e,i)),bT(r,e,i,o.state))),n&&a===null)throw Error(V(528,""));return o}if(n&&a!==null)throw Error(V(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=ql(t),n=ll(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(V(444,e))}}function Cl(e){return'href="'+Vt(e)+'"'}function fo(e){return'link[rel="stylesheet"]['+e+"]"}function H2(e){return ln({},e,{"data-precedence":e.precedence,precedence:null})}function bT(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ju]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[Ju]=!0,n.onload=n.onerror=f1.bind(null,n),Vn(n,"link",t),kn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function ql(e){return'[src="'+Vt(e)+'"]'}function ho(e){return"script[async]"+e}function Mv(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Vt(t.href)+'"]');if(a)return n.instance=a,kn(a),a;var r=ln({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),kn(a),Vn(a,"style",r),Bu(a,t.precedence,e),n.instance=a;case"stylesheet":r=Cl(t.href);var i=e.querySelector(fo(r));if(i)return n.state.loading|=4,n.instance=i,kn(i),i;a=H2(t),(r=Xt.get(r))&&Wm(a,r),i=(e.ownerDocument||e).createElement("link"),kn(i);var o=i;return o._p=new Promise(function(c,h){o.onload=c,o.onerror=h}),Vn(i,"link",a),n.state.loading|=4,Bu(i,t.precedence,e),n.instance=i;case"script":return i=ql(t.src),(r=e.querySelector(ho(i)))?(n.instance=r,kn(r),r):(a=t,(r=Xt.get(i))&&(a=ln({},t),Jm(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),kn(r),Vn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(V(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Bu(a,t.precedence,e));return n.instance}function Bu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,o=0;o<a.length;o++){var c=a[o];if(c.dataset.precedence===n)i=c;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function Wm(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Jm(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Uu=null;function Bv(e,n,t){if(Uu===null){var a=new Map,r=Uu=new Map;r.set(t,a)}else r=Uu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[io]||i[$n]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(n)||"";o=e+o;var c=a.get(o);c?c.push(i):a.set(o,[i])}}return a}function $h(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function xT(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Uv(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function k2(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function L2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Hv(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=L2(n),e.suspenseyImages.push(n)),e=TT.bind(e),n.decode().then(e,e))}function ST(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Cl(a.href),i=n.querySelector(fo(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=Xs.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,kn(i);return}i=n.ownerDocument||n,a=H2(a),(r=Xt.get(r))&&Wm(a,r),i=i.createElement("link"),kn(i);var o=i;o._p=new Promise(function(c,h){o.onload=c,o.onerror=h}),Vn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=Xs.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Hu=0;function wT(e,n){return e.stylesheets&&e.count===0&&ku(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&ku(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Hu===0&&(Hu=62500*Y3());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ku(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Hu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function Y2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ku(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function Xs(){this.count--,Y2(this)}function TT(){this.imgCount--,Y2(this)}var wc=null;function ku(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,wc=new Map,n.forEach(ET,e),wc=null,Xs.call(e))}function ET(e,n){if(!(n.state.loading&4)){var t=wc.get(e);if(t)var a=t.get(null);else{t=new Map,wc.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var o=r[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),a=o)}a&&t.set(null,a)}r=n.instance,o=r.getAttribute("data-precedence"),i=t.get(o)||a,i===a&&t.set(null,r),t.set(o,r),this.count++,a=Xs.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Nl={$$typeof:va,Provider:null,Consumer:null,_currentValue:ei,_currentValue2:ei,_threadCount:0};function zT(e,n,t,a,r,i,o,c,h){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Gd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gd(0),this.hiddenUpdates=Gd(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=h,this.transitionTypes=null,this.incompleteTransitions=new Map}function q2(e,n,t,a,r,i,o,c,h,p,y,E){return e=new zT(e,n,t,o,h,p,y,E,c),n=1,i===!0&&(n|=24),i=yt(3,null,null,n),e.current=i,i.stateNode=e,n=bm(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},wm(i),e}function $2(e){return e?(e=Wi,e):Wi}function P2(e,n,t,a,r,i){r=$2(r),a.context===null?a.context=r:a.pendingContext=r,a=pr(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=vr(e,a,n),t!==null&&(gt(t,e,n),Cs(t,e,n))}function kv(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function e0(e,n){kv(e,n),(e=e.alternate)&&kv(e,n)}function K2(e){if(e.tag===13||e.tag===31){var n=Si(e,67108864);n!==null&&gt(n,e,67108864),e0(e,67108864)}}function Lv(e){if(e.tag===13||e.tag===31){var n=Mt();n=sm(n);var t=Si(e,n);t!==null&&gt(t,e,n),e0(e,n)}}var jl=!0;function CT(e,n,t,a){var r=je.T;je.T=null;var i=Ze.p;try{Ze.p=2,n0(e,n,t,a)}finally{Ze.p=i,je.T=r}}function NT(e,n,t,a){var r=je.T;je.T=null;var i=Ze.p;try{Ze.p=8,n0(e,n,t,a)}finally{Ze.p=i,je.T=r}}function n0(e,n,t,a){if(jl){var r=Ph(a);if(r===null)xf(e,n,a,Tc,t),Yv(e,a);else if(_T(r,e,n,t,a))a.stopPropagation();else if(Yv(e,a),n&4&&-1<jT.indexOf(e)){for(;r!==null;){var i=Ul(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=Gr(i.pendingLanes);if(o!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;o;){var h=1<<31-Rt(o);c.entanglements[1]|=h,o&=~h}Ea(i),!(Qe&6)&&(yc=At()+500,co(0))}}break;case 31:case 13:c=Si(i,2),c!==null&&gt(c,i,2),Fc(),e0(i,2)}if(i=Ph(a),i===null&&xf(e,n,a,Tc,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else xf(e,n,a,null,t)}}function Ph(e){return e=cm(e),t0(e)}var Tc=null;function t0(e){if(Tc=null,e=Xr(e),e!==null){var n=no(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Xy(n),e!==null)return e;e=null}else if(t===31){if(e=Fy(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Tc=e,null}function I2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(YS()){case a1:return 2;case r1:return 8;case Wu:case qS:return 32;case i1:return 268435456;default:return 32}default:return 32}}var Kh=!1,xr=null,Sr=null,wr=null,Fs=new Map,Ws=new Map,ir=[],jT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Yv(e,n){switch(e){case"focusin":case"focusout":xr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":wr=null;break;case"pointerover":case"pointerout":Fs.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ws.delete(n.pointerId)}}function ls(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Ul(n),n!==null&&K2(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function _T(e,n,t,a,r){switch(n){case"focusin":return xr=ls(xr,e,n,t,a,r),!0;case"dragenter":return Sr=ls(Sr,e,n,t,a,r),!0;case"mouseover":return wr=ls(wr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return Fs.set(i,ls(Fs.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,Ws.set(i,ls(Ws.get(i)||null,e,n,t,a,r)),!0}return!1}function V2(e){var n=Xr(e.target);if(n!==null){var t=no(n);if(t!==null){if(n=t.tag,n===13){if(n=Xy(t),n!==null){e.blockedOn=n,hp(e.priority,function(){Lv(t)});return}}else if(n===31){if(n=Fy(t),n!==null){e.blockedOn=n,hp(e.priority,function(){Lv(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Ph(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);Gf=a,t.target.dispatchEvent(a),Gf=null}else return n=Ul(t),n!==null&&K2(n),e.blockedOn=t,!1;n.shift()}return!0}function qv(e,n,t){Lu(e)&&t.delete(n)}function OT(){Kh=!1,xr!==null&&Lu(xr)&&(xr=null),Sr!==null&&Lu(Sr)&&(Sr=null),wr!==null&&Lu(wr)&&(wr=null),Fs.forEach(qv),Ws.forEach(qv)}function cu(e,n){e.blockedOn===n&&(e.blockedOn=null,Kh||(Kh=!0,Mn.unstable_scheduleCallback(Mn.unstable_NormalPriority,OT)))}var du=null;function $v(e){du!==e&&(du=e,Mn.unstable_scheduleCallback(Mn.unstable_NormalPriority,function(){du===e&&(du=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(t0(a||t)===null)continue;break}var i=Ul(t);i!==null&&(e.splice(n,3),n-=3,uh(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function _l(e){function n(h){return cu(h,e)}xr!==null&&cu(xr,e),Sr!==null&&cu(Sr,e),wr!==null&&cu(wr,e),Fs.forEach(n),Ws.forEach(n);for(var t=0;t<ir.length;t++){var a=ir[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<ir.length&&(t=ir[0],t.blockedOn===null);)V2(t),t.blockedOn===null&&ir.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],o=r[xt]||null;if(typeof i=="function")o||$v(t);else if(o){var c=null;if(i&&i.hasAttribute("formAction")){if(r=i,o=i[xt]||null)c=o.formAction;else if(t0(r)!==null)continue}else c=o.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),$v(t)}}}function G2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return r=o})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function a0(e){this._internalRoot=e}ed.prototype.render=a0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(V(409));var t=n.current,a=Mt();P2(t,a,e,n,null,null)};ed.prototype.unmount=a0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;P2(e.current,2,null,e,null,null),Fc(),n[Bl]=null}};function ed(e){this._internalRoot=e}ed.prototype.unstable_scheduleHydration=function(e){if(e){var n=d1();e={blockedOn:null,target:e,priority:n};for(var t=0;t<ir.length&&n!==0&&n<ir[t].priority;t++);ir.splice(t,0,e),t===0&&V2(e)}};var Pv=Qy.version;if(Pv!=="19.3.1")throw Error(V(527,Pv,"19.3.1"));Ze.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(V(188)):(e=Object.keys(e).join(","),Error(V(268,e)));return e=_S(n),e=e!==null?Wy(e):null,e=e===null?null:e.stateNode,e};var AT={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:je,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fu.isDisabled&&fu.supportsFiber)try{to=fu.inject(AT),Dt=fu}catch{}}Mc.createRoot=function(e,n){if(!Zy(e))throw Error(V(299));var t=!1,a="",r=jg,i=_g,o=Og;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),n=q2(e,1,!1,null,null,t,a,null,r,i,o,G2),e[Bl]=n.current,Qm(e),new a0(n)};Mc.hydrateRoot=function(e,n,t){if(!Zy(e))throw Error(V(299));var a=!1,r="",i=jg,o=_g,c=Og,h=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(h=t.formState)),n=q2(e,1,!0,n,t??null,a,r,h,i,o,c,G2),n.context=$2(null),t=n.current,a=Mt(),a=sm(a),r=pr(a),r.callback=null,vr(t,r,a),t=a,n.current.lanes=t,ro(n,t),Ea(n),e[Bl]=n.current,Qm(e),new ed(n)};Mc.version="19.3.1";function Q2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Q2)}catch(e){console.error(e)}}Q2(),$y.exports=Mc;var DT=$y.exports;const RT={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},MT="--accent",BT=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function UT(e){return typeof e=="string"&&BT.test(e.trim())}function HT(e,n){var a;const t="documentElement"in n?n.documentElement:n;UT(e.accentColor)&&t.style.setProperty(MT,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,n)=>({zh:e,en:n}),kT=[1,2,3],LT=["mainProduct","service","thirdParty"],YT=[2,3,4,5],qT=[1,2,3,4,5],$T=[1,2,3,4,5],PT=["q1","q2","q3","q4","y2","y3","y4","y5"],Kv={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},KT=[-.5,.5],IT=[0,.6],Ec=[0,1],Z2=[0,1e6],Iv=[0,1e8],VT=[0,1e5],GT=1,QT=10,ZT=[1,50],XT=0,FT=.5,WT=.1,X2={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},F2={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},JT=["E","F","G","H"],eE=["I","J","K","L","M"],nE=["H","I","J","K","L"],tE=["H","I","J","K","L","M","N","O"],hu={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},aE={"product.stream.1.name":"s1.01-who-pays","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function rE(e){const n=aE[e.id];return n===void 0?e:{...e,anchor:n}}const ii=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),iE=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),lE=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),sE=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${FT} && plan[${JSON.stringify(e)}] > ${WT}`}),oE=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Bs={source:"待補來源",asOf:"unverified"},uE=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Bs},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Bs},{segment:"消費硬體回購",range:[.15,.4],...Bs}],cE=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Bs}]},dE=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Bs}],Ol=e=>ie(`收入流 ${e}`,`Stream ${e}`),fE=(e,n)=>ie(`收入流 ${e}：${Kv[n].zh}`,`Stream ${e}: ${Kv[n].en}`);function hE(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${Ol(e).zh}名稱`,`${Ol(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${X2[e].name}`,repeat:"stream"}}function mE(e,n,t){const a=`product.stream.${e}.element.${n}`,r=fE(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},o=YT.map((E,g)=>({id:`${a}.priceChange.${E}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${E} 年調價`,`${r.en} price change, year ${E}`),question:ie(`第 ${E} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${E}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:KT,...E===2?{benchmarks:dE()}:{},sanityRules:[iE()],leverage:"low",source:`T1!${JT[g]}${t}`,repeat:"year"})),c=qT.map((E,g)=>{const w=`${a}.grossMargin.${E}`,S=E>1?`${a}.grossMargin.${E-1}`:void 0;return{id:w,session:1,unit:"percent",label:ie(`${r.zh} 第 ${E} 年毛利率`,`${r.en} gross margin, year ${E}`),question:ie(`第 ${E} 年，每賣 100 元能留下幾元毛利？`,`In year ${E}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Ec,...E===1?{benchmarks:cE(n)}:{},sanityRules:S===void 0?[ii()]:[ii(),oE(S)],leverage:"high",source:`T1!${eE[g]}${t}`,repeat:"year"}}),h=(E,g,w,S,_,B)=>({id:`${a}.${E}`,session:1,unit:"percent",label:ie(`${r.zh} ${w}`,`${r.en} ${S}`),question:_,why:B,affects:["revenue","grossProfit"],default:0,validRange:Ec,sanityRules:[ii()],leverage:"medium",source:`T1!${g}${t}`,repeat:"element"}),p={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:GT,sanityRules:[lE()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function y(){return[h("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),h("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),h("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...o,...c,p,...y()]}function pE(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${Ol(e).zh} 回購率`,`${Ol(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:XT,benchmarks:uE(),sanityRules:[ii(),sE(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function vE(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${Ol(e).zh} 流失率`,`${Ol(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:IT,sanityRules:[ii()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function yE(e){const n=X2[e];return[hE(e),...LT.flatMap(t=>mE(e,t,n.elements[t])),pE(e,n.elements.mainProduct),vE(e)]}function gE(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:ie("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Iv,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Ec,sanityRules:[ii()],leverage:"low",source:"T1!F36"},a=$T.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:ie("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:ie("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:Iv,leverage:"low",source:`T1!${nE[i]}37`,repeat:"year"}));return[e,n,t,...a]}function bE(e,n,t){const a=F2[e],r=`product.${e}.role.${n}`,i=ie(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),o={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},c={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Z2,leverage:"low",source:`T1!D${t}`,repeat:"role"},h={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Ec,sanityRules:[ii()],leverage:"low",source:`T1!F${t}`,repeat:"role"},p={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},y=PT.map((E,g)=>({id:`${r}.headcount.${E}`,session:1,unit:"count",label:ie(`${i.zh}人數（${hu[E].zh}）`,`${i.en} headcount (${hu[E].en})`),question:ie(`${hu[E].zh}這一期的起始人數是多少？`,`How many people do you start ${hu[E].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:VT,leverage:"low",source:`T1!${tE[g]}${t}`,repeat:"period"}));return[o,c,h,p,...y]}function Vv(e){const n=F2[e],t=[{id:`product.${e}.managementName`,session:1,unit:"text",label:ie(`${n.zh}主管職位名稱`,`${n.en} management role name`),question:ie("管理層的職位叫什麼名字？","What is the management role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:"Management",leverage:"low",source:`T1!B${n.managementRow}`},{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Z2,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:QT,validRange:ZT,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>bE(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}function xE(){return{id:"product.dev.strategyNote",session:1,unit:"text",label:ie("發展團隊資源策略","Development team resources strategy"),question:ie("請用少於 200 字說明你的發展團隊資源策略。","Explain your Development Team Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.6"}}function SE(){return{id:"product.support.strategyNote",session:1,unit:"text",label:ie("支援服務資源策略","Support & Service resources strategy"),question:ie("請用少於 200 字說明你的支援服務資源策略。","Explain your Support & Service Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.7"}}const wE=[...kT.flatMap(yE),...gE(),...Vv("dev"),xE(),...Vv("support"),SE()].map(rE),r0=["q1","q2","q3","q4","y2","y3","y4","y5"],TE={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},W2={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},i0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},l0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},EE={1:0,2:25,3:50},ma={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},zE={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function CE(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const NE={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},s0=[0,1e4],jE=[0,1e3],J2=[0,1e6],_E=[0,1e5],Gv=[0,1e8],OE=[1,100],AE=[0,1],DE=10,RE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],ME=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:RE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],BE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function UE(){const e=[];for(const n of[1,2,3])for(const t of ME)for(const a of r0){const r=t.id==="direct.local.unitsPerHC",i=[ma];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(zE),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(CE(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${i0[a]}）`,en:`${t.labelEn} (${l0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?s0:jE,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${TE[a]}${t.row+EE[n]}`,repeat:BE})}return e}const HE=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],eb="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function kE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:eb}}function LE(){const e=[];for(const n of HE){const t=kE();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:J2,sanityRules:[ma],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:DE,validRange:OE,sanityRules:[ma],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of r0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${i0[a]}）`,en:`${n.roleEn} headcount (${l0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:s0,sanityRules:[ma],source:`T2!${W2[a]}${n.row}`,repeat:eb})}return e}const YE=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],qE={1:"K",2:"L",3:"M",4:"N",5:"O"};function $E(){const e=[];for(const n of YE){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:J2,sanityRules:[ma],source:`T2!D${n.row}`});for(const t of r0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${i0[t]}）`,en:`${n.roleEn} headcount (${l0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:s0,sanityRules:[ma],source:`T2!${W2[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Gv,sanityRules:[ma],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:AE,sanityRules:[ma,NE],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Gv,sanityRules:[ma],source:`T2!${qE[n]}112`,repeat:"<y> in 1..5 (annual columns K..O, row 110 headers)"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:_E,sanityRules:[ma],source:"T2!D117"}),e}const PE=[...UE(),...LE(),...$E()],Al=[0,1],vi=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),KE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",IE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:KE}),VE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Al,sanityRules:[vi()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Al,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[vi(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],GE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],QE=GE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Al,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[vi(),IE()],leverage:"high",source:`T3!${e.cell}`})),nb=[1,2,3,4,5],tb=["D","E","F","G","H"],ZE=nb.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Al,sanityRules:[vi()],leverage:"low",source:`T3!${tb[n]}18`,repeat:"y=1..5"})),XE=nb.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Al,sanityRules:[vi(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${tb[n]}19`,repeat:"y=1..5"})),FE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Al,sanityRules:[vi()],leverage:"high",source:"T3!D13"},...QE,...ZE,...XE],o0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],WE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],nd=[];o0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;nd.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});o0.forEach(({row:e},n)=>{const t=n+1;nd.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});o0.forEach(({row:e},n)=>{const t=n+1;WE.forEach(a=>{nd.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const JE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[vi()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],ez=[...VE,...FE,...nd,...JE],td=[...wE,...PE,...ez];function Qv(e){return td.filter(n=>n.session===e)}var ab={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(np,function(){var t=function(l,s){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,f){d.__proto__=f}||function(d,f){for(var m in f)Object.prototype.hasOwnProperty.call(f,m)&&(d[m]=f[m])},t(l,s)};function a(l,s){if(typeof s!="function"&&s!==null)throw new TypeError("Class extends value "+String(s)+" is not a constructor or null");t(l,s);function d(){this.constructor=l}l.prototype=s===null?Object.create(s):(d.prototype=s.prototype,new d)}var r=function(){return r=Object.assign||function(s){for(var d,f=1,m=arguments.length;f<m;f++){d=arguments[f];for(var x in d)Object.prototype.hasOwnProperty.call(d,x)&&(s[x]=d[x])}return s},r.apply(this,arguments)};function i(l,s,d){for(var f=0,m=s.length,x;f<m;f++)(x||!(f in s))&&(x||(x=Array.prototype.slice.call(s,0,f)),x[f]=s[f]);return l.concat(x||Array.prototype.slice.call(s))}typeof SuppressedError=="function"&&SuppressedError;var o=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:np,c=Object.keys,h=Array.isArray;typeof Promise<"u"&&!o.Promise&&(o.Promise=Promise);function p(l,s){return typeof s!="object"||c(s).forEach(function(d){l[d]=s[d]}),l}var y=Object.getPrototypeOf,E={}.hasOwnProperty;function g(l,s){return E.call(l,s)}function w(l,s){typeof s=="function"&&(s=s(y(l))),(typeof Reflect>"u"?c:Reflect.ownKeys)(s).forEach(function(d){_(l,d,s[d])})}var S=Object.defineProperty;function _(l,s,d,f){S(l,s,p(d&&g(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},f))}function B(l){return{from:function(s){return l.prototype=Object.create(s.prototype),_(l.prototype,"constructor",l),{extend:w.bind(null,l.prototype)}}}}var j=Object.getOwnPropertyDescriptor;function z(l,s){var d=j(l,s),f;return d||(f=y(l))&&z(f,s)}var A=[].slice;function D(l,s,d){return A.call(l,s,d)}function I(l,s){return s(l)}function Z(l){if(!l)throw new Error("Assertion Failed")}function J(l){o.setImmediate?setImmediate(l):setTimeout(l,0)}function re(l,s){return l.reduce(function(d,f,m){var x=s(f,m);return x&&(d[x[0]]=x[1]),d},{})}function he(l,s){if(typeof s=="string"&&g(l,s))return l[s];if(!s)return l;if(typeof s!="string"){for(var d=[],f=0,m=s.length;f<m;++f){var x=he(l,s[f]);d.push(x)}return d}var T=s.indexOf(".");if(T!==-1){var C=l[s.substr(0,T)];return C==null?void 0:he(C,s.substr(T+1))}}function ce(l,s,d){if(!(!l||s===void 0)&&!("isFrozen"in Object&&Object.isFrozen(l)))if(typeof s!="string"&&"length"in s){Z(typeof d!="string"&&"length"in d);for(var f=0,m=s.length;f<m;++f)ce(l,s[f],d[f])}else{var x=s.indexOf(".");if(x!==-1){var T=s.substr(0,x),C=s.substr(x+1);if(C==="")d===void 0?h(l)&&!isNaN(parseInt(T))?l.splice(T,1):delete l[T]:l[T]=d;else{var N=l[T];if(!N||!g(l,T)){if(d===void 0)return;N=l[T]={}}ce(N,C,d)}}else d===void 0?h(l)&&!isNaN(parseInt(s))?l.splice(s,1):delete l[s]:l[s]=d}}function Ge(l,s){typeof s=="string"?ce(l,s,void 0):"length"in s&&[].map.call(s,function(d){ce(l,d,void 0)})}function De(l){var s={};for(var d in l)g(l,d)&&(s[d]=l[d]);return s}var hn=[].concat;function Ye(l){return hn.apply([],l)}var mn="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(Ye([8,16,32,64].map(function(l){return["Int","Uint","Float"].map(function(s){return s+l+"Array"})}))).filter(function(l){return o[l]}),te=new Set(mn.map(function(l){return o[l]}));function ye(l){var s={};for(var d in l)if(g(l,d)){var f=l[d];s[d]=!f||typeof f!="object"||te.has(f.constructor)?f:ye(f)}return s}var F=null;function de(l){F=new WeakMap;var s=K(l);return F=null,s}function K(l){if(!l||typeof l!="object")return l;var s=F.get(l);if(s)return s;if(h(l)){s=[],F.set(l,s);for(var d=0,f=l.length;d<f;++d)s.push(K(l[d]))}else if(te.has(l.constructor))s=l;else{var m=y(l);s=m===Object.prototype?{}:Object.create(m),F.set(l,s);for(var x in l)g(l,x)&&(s[x]=K(l[x]))}return s}var ae={}.toString;function Se(l){return ae.call(l).slice(8,-1)}var Ke=typeof Symbol<"u"?Symbol.iterator:"@@iterator",nn=typeof Ke=="symbol"?function(l){var s;return l!=null&&(s=l[Ke])&&s.apply(l)}:function(){return null};function Fe(l,s){var d=l.indexOf(s);return d>=0&&l.splice(d,1),d>=0}var ee={};function tn(l){var s,d,f,m;if(arguments.length===1){if(h(l))return l.slice();if(this===ee&&typeof l=="string")return[l];if(m=nn(l)){for(d=[];f=m.next(),!f.done;)d.push(f.value);return d}if(l==null)return[l];if(s=l.length,typeof s=="number"){for(d=new Array(s);s--;)d[s]=l[s];return d}return[l]}for(s=arguments.length,d=new Array(s);s--;)d[s]=arguments[s];return d}var et=typeof Symbol<"u"?function(l){return l[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},St=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],nt=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],wt=St.concat(nt),me={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function pe(l,s){this.name=l,this.message=s}B(pe).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Me(l,s){return l+". Errors: "+Object.keys(s).map(function(d){return s[d].toString()}).filter(function(d,f,m){return m.indexOf(d)===f}).join(`
`)}function ne(l,s,d,f){this.failures=s,this.failedKeys=f,this.successCount=d,this.message=Me(l,s)}B(ne).from(pe);function Be(l,s){this.name="BulkError",this.failures=Object.keys(s).map(function(d){return s[d]}),this.failuresByPos=s,this.message=Me(l,this.failures)}B(Be).from(pe);var pn=wt.reduce(function(l,s){return l[s]=s+"Error",l},{}),zn=pe,ge=wt.reduce(function(l,s){var d=s+"Error";function f(m,x){this.name=d,m?typeof m=="string"?(this.message="".concat(m).concat(x?`
 `+x:""),this.inner=x||null):typeof m=="object"&&(this.message="".concat(m.name," ").concat(m.message),this.inner=m):(this.message=me[s]||d,this.inner=null)}return B(f).from(zn),l[s]=f,l},{});ge.Syntax=SyntaxError,ge.Type=TypeError,ge.Range=RangeError;var Ei=nt.reduce(function(l,s){return l[s+"Error"]=ge[s],l},{});function ve(l,s){if(!l||l instanceof pe||l instanceof TypeError||l instanceof SyntaxError||!l.name||!Ei[l.name])return l;var d=new Ei[l.name](s||l.message,l);return"stack"in l&&_(d,"stack",{get:function(){return this.inner.stack}}),d}var Ce=wt.reduce(function(l,s){return["Syntax","Type","Range"].indexOf(s)===-1&&(l[s+"Error"]=ge[s]),l},{});Ce.ModifyError=ne,Ce.DexieError=pe,Ce.BulkError=Be;function Oe(){}function sn(l){return l}function Ht(l,s){return l==null||l===sn?s:function(d){return s(l(d))}}function tt(l,s){return function(){l.apply(this,arguments),s.apply(this,arguments)}}function Cn(l,s){return l===Oe?s:function(){var d=l.apply(this,arguments);d!==void 0&&(arguments[0]=d);var f=this.onsuccess,m=this.onerror;this.onsuccess=null,this.onerror=null;var x=s.apply(this,arguments);return f&&(this.onsuccess=this.onsuccess?tt(f,this.onsuccess):f),m&&(this.onerror=this.onerror?tt(m,this.onerror):m),x!==void 0?x:d}}function bn(l,s){return l===Oe?s:function(){l.apply(this,arguments);var d=this.onsuccess,f=this.onerror;this.onsuccess=this.onerror=null,s.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?tt(d,this.onsuccess):d),f&&(this.onerror=this.onerror?tt(f,this.onerror):f)}}function Tt(l,s){return l===Oe?s:function(){var d=l.apply(this,arguments),f=arguments[0];p(f,d);var m=this.onsuccess,x=this.onerror;this.onsuccess=null,this.onerror=null;var T=s.apply(this,arguments);return m&&(this.onsuccess=this.onsuccess?tt(m,this.onsuccess):m),x&&(this.onerror=this.onerror?tt(x,this.onerror):x),d===void 0?T===void 0?void 0:T:p(d,T)}}function $(l,s){return l===Oe?s:function(){return s.apply(this,arguments)===!1?!1:l.apply(this,arguments)}}function oe(l,s){return l===Oe?s:function(){var d=l.apply(this,arguments);if(d&&typeof d.then=="function"){for(var f=this,m=arguments.length,x=new Array(m);m--;)x[m]=arguments[m];return d.then(function(){return s.apply(f,x)})}return s.apply(this,arguments)}}var Ue=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Ft(l,s){Ue=l}var Wt={},Pl=100,zi=typeof Promise>"u"?[]:function(){var l=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[l,y(l),l];var s=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[s,y(s),l]}(),bo=zi[0],On=zi[1],za=zi[2],xo=On&&On.then,sa=bo&&bo.constructor,ld=!!za;function kb(){queueMicrotask(Yb)}var Kl=function(l,s){Il.push([l,s]),So&&(kb(),So=!1)},sd=!0,So=!0,Dr=[],wo=[],od=sn,Ca={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Oe,pgp:!1,env:{},finalize:Oe},we=Ca,Il=[],Rr=0,To=[];function fe(l){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var s=this._PSD=we;if(typeof l!="function"){if(l!==Wt)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&cd(this,this._value);return}this._state=null,this._value=null,++s.ref,S0(this,l)}var ud={get:function(){var l=we,s=No;function d(f,m){var x=this,T=!l.global&&(l!==we||s!==No),C=T&&!Ga(),N=new fe(function(O,R){dd(x,new x0(E0(f,l,T,C),E0(m,l,T,C),O,R,l))});return this._consoleTask&&(N._consoleTask=this._consoleTask),N}return d.prototype=Wt,d},set:function(l){_(this,"then",l&&l.prototype===Wt?ud:{get:function(){return l},set:ud.set})}};w(fe.prototype,{then:ud,_then:function(l,s){dd(this,new x0(null,null,l,s,we))},catch:function(l){if(arguments.length===1)return this.then(null,l);var s=arguments[0],d=arguments[1];return typeof s=="function"?this.then(null,function(f){return f instanceof s?d(f):Eo(f)}):this.then(null,function(f){return f&&f.name===s?d(f):Eo(f)})},finally:function(l){return this.then(function(s){return fe.resolve(l()).then(function(){return s})},function(s){return fe.resolve(l()).then(function(){return Eo(s)})})},timeout:function(l,s){var d=this;return l<1/0?new fe(function(f,m){var x=setTimeout(function(){return m(new ge.Timeout(s))},l);d.then(f,m).finally(clearTimeout.bind(null,x))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&_(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),Ca.env=T0();function x0(l,s,d,f,m){this.onFulfilled=typeof l=="function"?l:null,this.onRejected=typeof s=="function"?s:null,this.resolve=d,this.reject=f,this.psd=m}w(fe,{all:function(){var l=tn.apply(null,arguments).map(jo);return new fe(function(s,d){l.length===0&&s([]);var f=l.length;l.forEach(function(m,x){return fe.resolve(m).then(function(T){l[x]=T,--f||s(l)},d)})})},resolve:function(l){if(l instanceof fe)return l;if(l&&typeof l.then=="function")return new fe(function(d,f){l.then(d,f)});var s=new fe(Wt,!0,l);return s},reject:Eo,race:function(){var l=tn.apply(null,arguments).map(jo);return new fe(function(s,d){l.map(function(f){return fe.resolve(f).then(s,d)})})},PSD:{get:function(){return we},set:function(l){return we=l}},totalEchoes:{get:function(){return No}},newPSD:Va,usePSD:Mr,scheduler:{get:function(){return Kl},set:function(l){Kl=l}},rejectionMapper:{get:function(){return od},set:function(l){od=l}},follow:function(l,s){return new fe(function(d,f){return Va(function(m,x){var T=we;T.unhandleds=[],T.onunhandled=x,T.finalize=tt(function(){var C=this;qb(function(){C.unhandleds.length===0?m():x(C.unhandleds[0])})},T.finalize),l()},s,d,f)})}}),sa&&(sa.allSettled&&_(fe,"allSettled",function(){var l=tn.apply(null,arguments).map(jo);return new fe(function(s){l.length===0&&s([]);var d=l.length,f=new Array(d);l.forEach(function(m,x){return fe.resolve(m).then(function(T){return f[x]={status:"fulfilled",value:T}},function(T){return f[x]={status:"rejected",reason:T}}).then(function(){return--d||s(f)})})})}),sa.any&&typeof AggregateError<"u"&&_(fe,"any",function(){var l=tn.apply(null,arguments).map(jo);return new fe(function(s,d){l.length===0&&d(new AggregateError([]));var f=l.length,m=new Array(f);l.forEach(function(x,T){return fe.resolve(x).then(function(C){return s(C)},function(C){m[T]=C,--f||d(new AggregateError(m))})})})}),sa.withResolvers&&(fe.withResolvers=sa.withResolvers));function S0(l,s){try{s(function(d){if(l._state===null){if(d===l)throw new TypeError("A promise cannot be resolved with itself.");var f=l._lib&&Ci();d&&typeof d.then=="function"?S0(l,function(m,x){d instanceof fe?d._then(m,x):d.then(m,x)}):(l._state=!0,l._value=d,w0(l)),f&&Ni()}},cd.bind(null,l))}catch(d){cd(l,d)}}function cd(l,s){if(wo.push(s),l._state===null){var d=l._lib&&Ci();s=od(s),l._state=!1,l._value=s,$b(l),w0(l),d&&Ni()}}function w0(l){var s=l._listeners;l._listeners=[];for(var d=0,f=s.length;d<f;++d)dd(l,s[d]);var m=l._PSD;--m.ref||m.finalize(),Rr===0&&(++Rr,Kl(function(){--Rr===0&&fd()},[]))}function dd(l,s){if(l._state===null){l._listeners.push(s);return}var d=l._state?s.onFulfilled:s.onRejected;if(d===null)return(l._state?s.resolve:s.reject)(l._value);++s.psd.ref,++Rr,Kl(Lb,[d,l,s])}function Lb(l,s,d){try{var f,m=s._value;!s._state&&wo.length&&(wo=[]),f=Ue&&s._consoleTask?s._consoleTask.run(function(){return l(m)}):l(m),!s._state&&wo.indexOf(m)===-1&&Pb(s),d.resolve(f)}catch(x){d.reject(x)}finally{--Rr===0&&fd(),--d.psd.ref||d.psd.finalize()}}function Yb(){Mr(Ca,function(){Ci()&&Ni()})}function Ci(){var l=sd;return sd=!1,So=!1,l}function Ni(){var l,s,d;do for(;Il.length>0;)for(l=Il,Il=[],d=l.length,s=0;s<d;++s){var f=l[s];f[0].apply(null,f[1])}while(Il.length>0);sd=!0,So=!0}function fd(){var l=Dr;Dr=[],l.forEach(function(f){f._PSD.onunhandled.call(null,f._value,f)});for(var s=To.slice(0),d=s.length;d;)s[--d]()}function qb(l){function s(){l(),To.splice(To.indexOf(s),1)}To.push(s),++Rr,Kl(function(){--Rr===0&&fd()},[])}function $b(l){Dr.some(function(s){return s._value===l._value})||Dr.push(l)}function Pb(l){for(var s=Dr.length;s;)if(Dr[--s]._value===l._value){Dr.splice(s,1);return}}function Eo(l){return new fe(Wt,!1,l)}function vn(l,s){var d=we;return function(){var f=Ci(),m=we;try{return Qa(d,!0),l.apply(this,arguments)}catch(x){s&&s(x)}finally{Qa(m,!1),f&&Ni()}}}var Bn={awaits:0,echoes:0,id:0},Kb=0,zo=[],Co=0,No=0,Ib=0;function Va(l,s,d,f){var m=we,x=Object.create(m);x.parent=m,x.ref=0,x.global=!1,x.id=++Ib,Ca.env,x.env=ld?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},s&&p(x,s),++m.ref,x.finalize=function(){--this.parent.ref||this.parent.finalize()};var T=Mr(x,l,d,f);return x.ref===0&&x.finalize(),T}function ji(){return Bn.id||(Bn.id=++Kb),++Bn.awaits,Bn.echoes+=Pl,Bn.id}function Ga(){return Bn.awaits?(--Bn.awaits===0&&(Bn.id=0),Bn.echoes=Bn.awaits*Pl,!0):!1}(""+xo).indexOf("[native code]")===-1&&(ji=Ga=Oe);function jo(l){return Bn.echoes&&l&&l.constructor===sa?(ji(),l.then(function(s){return Ga(),s},function(s){return Ga(),wn(s)})):l}function Vb(l){++No,(!Bn.echoes||--Bn.echoes===0)&&(Bn.echoes=Bn.awaits=Bn.id=0),zo.push(we),Qa(l,!0)}function Gb(){var l=zo[zo.length-1];zo.pop(),Qa(l,!1)}function Qa(l,s){var d=we;if((s?Bn.echoes&&(!Co++||l!==we):Co&&(!--Co||l!==we))&&queueMicrotask(s?Vb.bind(null,l):Gb),l!==we&&(we=l,d===Ca&&(Ca.env=T0()),ld)){var f=Ca.env.Promise,m=l.env;(d.global||l.global)&&(Object.defineProperty(o,"Promise",m.PromiseProp),f.all=m.all,f.race=m.race,f.resolve=m.resolve,f.reject=m.reject,m.allSettled&&(f.allSettled=m.allSettled),m.any&&(f.any=m.any))}}function T0(){var l=o.Promise;return ld?{Promise:l,PromiseProp:Object.getOwnPropertyDescriptor(o,"Promise"),all:l.all,race:l.race,allSettled:l.allSettled,any:l.any,resolve:l.resolve,reject:l.reject}:{}}function Mr(l,s,d,f,m){var x=we;try{return Qa(l,!0),s(d,f,m)}finally{Qa(x,!1)}}function E0(l,s,d,f){return typeof l!="function"?l:function(){var m=we;d&&ji(),Qa(s,!0);try{return l.apply(this,arguments)}finally{Qa(m,!1),f&&queueMicrotask(Ga)}}}function hd(l){Promise===sa&&Bn.echoes===0?Co===0?l():enqueueNativeMicroTask(l):setTimeout(l,0)}var wn=fe.reject;function md(l,s,d,f){if(!l.idbdb||!l._state.openComplete&&!we.letThrough&&!l._vip){if(l._state.openComplete)return wn(new ge.DatabaseClosed(l._state.dbOpenError));if(!l._state.isBeingOpened){if(!l._state.autoOpen)return wn(new ge.DatabaseClosed);l.open().catch(Oe)}return l._state.dbReadyPromise.then(function(){return md(l,s,d,f)})}else{var m=l._createTransaction(s,d,l._dbSchema);try{m.create(),l._state.PR1398_maxLoop=3}catch(x){return x.name===pn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return md(l,s,d,f)})):wn(x)}return m._promise(s,function(x,T){return Va(function(){return we.trans=m,f(x,T,m)})}).then(function(x){if(s==="readwrite")try{m.idbtrans.commit()}catch{}return s==="readonly"?x:m._completion.then(function(){return x})})}}var z0="4.4.7",Br="￿",pd=-1/0,Na="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",C0="String expected.",N0=1e3,_o="__dbnames",vd="readonly",yd="readwrite";function Ur(l,s){return l?s?function(){return l.apply(this,arguments)&&s.apply(this,arguments)}:l:s}var j0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Oo(l){return typeof l=="string"&&!/\./.test(l)?function(s){return s[l]===void 0&&l in s&&(s=de(s),delete s[l]),s}:function(s){return s}}function _0(){throw ge.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pe(l,s){try{var d=O0(l),f=O0(s);if(d!==f)return d==="Array"?1:f==="Array"?-1:d==="binary"?1:f==="binary"?-1:d==="string"?1:f==="string"?-1:d==="Date"?1:f!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return l>s?1:l<s?-1:0;case"binary":return Zb(A0(l),A0(s));case"Array":return Qb(l,s)}}catch{}return NaN}function Qb(l,s){for(var d=l.length,f=s.length,m=d<f?d:f,x=0;x<m;++x){var T=Pe(l[x],s[x]);if(T!==0)return T}return d===f?0:d<f?-1:1}function Zb(l,s){for(var d=l.length,f=s.length,m=d<f?d:f,x=0;x<m;++x)if(l[x]!==s[x])return l[x]<s[x]?-1:1;return d===f?0:d<f?-1:1}function O0(l){var s=typeof l;if(s!=="object")return s;if(ArrayBuffer.isView(l))return"binary";var d=Se(l);return d==="ArrayBuffer"?"binary":d}function A0(l){return l instanceof Uint8Array?l:ArrayBuffer.isView(l)?new Uint8Array(l.buffer,l.byteOffset,l.byteLength):new Uint8Array(l)}function Ao(l,s,d){var f=l.schema.yProps;return f?(s&&d.numFailures>0&&(s=s.filter(function(m,x){return!d.failures[x]})),Promise.all(f.map(function(m){var x=m.updatesTable;return s?l.db.table(x).where("k").anyOf(s).delete():l.db.table(x).clear()})).then(function(){return d})):d}var Vl=function(){function l(s){this["@@propmod"]=s}return l.prototype.execute=function(s){var d,f=this["@@propmod"];if(f.add!==void 0){var m=f.add;if(h(m))return i(i([],h(s)?s:[],!0),m).sort();if(typeof m=="number")return(Number(s)||0)+m;if(typeof m=="bigint")try{return BigInt(s)+m}catch{return BigInt(0)+m}throw new TypeError("Invalid term ".concat(m))}if(f.remove!==void 0){var x=f.remove;if(h(x))return h(s)?s.filter(function(C){return!x.includes(C)}).sort():[];if(typeof x=="number")return Number(s)-x;if(typeof x=="bigint")try{return BigInt(s)-x}catch{return BigInt(0)-x}throw new TypeError("Invalid subtrahend ".concat(x))}var T=(d=f.replacePrefix)===null||d===void 0?void 0:d[0];return T&&typeof s=="string"&&s.startsWith(T)?f.replacePrefix[1]+s.substring(T.length):s},l}();function D0(l,s){for(var d=c(s),f=d.length,m=!1,x=0;x<f;++x){var T=d[x],C=s[T],N=he(l,T);C instanceof Vl?(ce(l,T,C.execute(N)),m=!0):N!==C&&(ce(l,T,C),m=!0)}return m}var R0=function(){function l(){}return l.prototype._trans=function(s,d,f){var m=this._tx||we.trans,x=this.name,T=Ue&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(s==="readonly"?"read":"write"," ").concat(this.name));function C(R,H,k){if(!k.schema[x])throw new ge.NotFound("Table "+x+" not part of transaction");return d(k.idbtrans,k)}var N=Ci();try{var O=m&&m.db._novip===this.db._novip?m===we.trans?m._promise(s,C,f):Va(function(){return m._promise(s,C,f)},{trans:m,transless:we.transless||we}):md(this.db,s,[this.name],C);return T&&(O._consoleTask=T,O=O.catch(function(R){return console.trace(R),wn(R)})),O}finally{N&&Ni()}},l.prototype.get=function(s,d){var f=this;return s&&s.constructor===Object?this.where(s).first(d):s==null?wn(new ge.Type("Invalid argument to Table.get()")):this._trans("readonly",function(m){return f.core.get({trans:m,key:s}).then(function(x){return f.hook.reading.fire(x)})}).then(d)},l.prototype.where=function(s){if(typeof s=="string")return new this.db.WhereClause(this,s);if(h(s))return new this.db.WhereClause(this,"[".concat(s.join("+"),"]"));var d=c(s);if(d.length===1)return this.where(d[0]).equals(s[d[0]]);var f=this.schema.indexes.concat(this.schema.primKey).filter(function(R){if(R.compound&&d.every(function(k){return R.keyPath.indexOf(k)>=0})){for(var H=0;H<d.length;++H)if(d.indexOf(R.keyPath[H])===-1)return!1;return!0}return!1}).sort(function(R,H){return R.keyPath.length-H.keyPath.length})[0];if(f&&this.db._maxKey!==Br){var m=f.keyPath.slice(0,d.length);return this.where(m).equals(m.map(function(R){return s[R]}))}!f&&Ue&&console.warn("The query ".concat(JSON.stringify(s)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var x=this.schema.idxByName;function T(R,H){return Pe(R,H)===0}var C=d.reduce(function(R,H){var k=R[0],Q=R[1],M=x[H],U=s[H];return[k||M,k||!M?Ur(Q,M&&M.multi?function(Y){var L=he(Y,H);return h(L)&&L.some(function(W){return T(U,W)})}:function(Y){return T(U,he(Y,H))}):Q]},[null,null]),N=C[0],O=C[1];return N?this.where(N.name).equals(s[N.keyPath]).filter(O):f?this.filter(O):this.where(d).equals("")},l.prototype.filter=function(s){return this.toCollection().and(s)},l.prototype.count=function(s){return this.toCollection().count(s)},l.prototype.offset=function(s){return this.toCollection().offset(s)},l.prototype.limit=function(s){return this.toCollection().limit(s)},l.prototype.each=function(s){return this.toCollection().each(s)},l.prototype.toArray=function(s){return this.toCollection().toArray(s)},l.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},l.prototype.orderBy=function(s){return new this.db.Collection(new this.db.WhereClause(this,h(s)?"[".concat(s.join("+"),"]"):s))},l.prototype.reverse=function(){return this.toCollection().reverse()},l.prototype.mapToClass=function(s){var d=this,f=d.db,m=d.name;this.schema.mappedClass=s,s.prototype instanceof _0&&(s=function(N){a(O,N);function O(){return N!==null&&N.apply(this,arguments)||this}return Object.defineProperty(O.prototype,"db",{get:function(){return f},enumerable:!1,configurable:!0}),O.prototype.table=function(){return m},O}(s));for(var x=new Set,T=s.prototype;T;T=y(T))Object.getOwnPropertyNames(T).forEach(function(N){return x.add(N)});var C=function(N){if(!N)return N;var O=Object.create(s.prototype);for(var R in N)if(!x.has(R))try{O[R]=N[R]}catch{}return O};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=C,this.hook("reading",C),s},l.prototype.defineClass=function(){function s(d){p(this,d)}return this.mapToClass(s)},l.prototype.add=function(s,d){var f=this,m=this.schema.primKey,x=m.auto,T=m.keyPath,C=s;return T&&x&&(C=Oo(T)(s)),this._trans("readwrite",function(N){return f.core.mutate({trans:N,type:"add",keys:d!=null?[d]:null,values:[C]})}).then(function(N){return N.numFailures?fe.reject(N.failures[0]):N.lastResult}).then(function(N){if(T)try{ce(s,T,N)}catch{}return N})},l.prototype.upsert=function(s,d){var f=this,m=this.schema.primKey.keyPath;return this._trans("readwrite",function(x){return f.core.get({trans:x,key:s}).then(function(T){var C=T??{};return D0(C,d),m&&ce(C,m,s),f.core.mutate({trans:x,type:"put",values:[C],keys:[s],upsert:!0,updates:{keys:[s],changeSpecs:[d]}}).then(function(N){return N.numFailures?fe.reject(N.failures[0]):!!T})})})},l.prototype.update=function(s,d){if(typeof s=="object"&&!h(s)){var f=he(s,this.schema.primKey.keyPath);return f===void 0?wn(new ge.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(f).modify(d)}else return this.where(":id").equals(s).modify(d)},l.prototype.put=function(s,d){var f=this,m=this.schema.primKey,x=m.auto,T=m.keyPath,C=s;return T&&x&&(C=Oo(T)(s)),this._trans("readwrite",function(N){return f.core.mutate({trans:N,type:"put",values:[C],keys:d!=null?[d]:null})}).then(function(N){return N.numFailures?fe.reject(N.failures[0]):N.lastResult}).then(function(N){if(T)try{ce(s,T,N)}catch{}return N})},l.prototype.delete=function(s){var d=this;return this._trans("readwrite",function(f){return d.core.mutate({trans:f,type:"delete",keys:[s]}).then(function(m){return Ao(d,[s],m)}).then(function(m){return m.numFailures?fe.reject(m.failures[0]):void 0})})},l.prototype.clear=function(){var s=this;return this._trans("readwrite",function(d){return s.core.mutate({trans:d,type:"deleteRange",range:j0}).then(function(f){return Ao(s,null,f)})}).then(function(d){return d.numFailures?fe.reject(d.failures[0]):void 0})},l.prototype.bulkGet=function(s){var d=this;return this._trans("readonly",function(f){return d.core.getMany({keys:s,trans:f}).then(function(m){return m.map(function(x){return d.hook.reading.fire(x)})})})},l.prototype.bulkAdd=function(s,d,f){var m=this,x=Array.isArray(d)?d:void 0;f=f||(x?void 0:d);var T=f?f.allKeys:void 0;return this._trans("readwrite",function(C){var N=m.schema.primKey,O=N.auto,R=N.keyPath;if(R&&x)throw new ge.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(x&&x.length!==s.length)throw new ge.InvalidArgument("Arguments objects and keys must have the same length");var H=s.length,k=R&&O?s.map(Oo(R)):s;return m.core.mutate({trans:C,type:"add",keys:x,values:k,wantResults:T}).then(function(Q){var M=Q.numFailures,U=Q.results,Y=Q.lastResult,L=Q.failures,W=T?U:Y;if(M===0)return W;throw new Be("".concat(m.name,".bulkAdd(): ").concat(M," of ").concat(H," operations failed"),L)})})},l.prototype.bulkPut=function(s,d,f){var m=this,x=Array.isArray(d)?d:void 0;f=f||(x?void 0:d);var T=f?f.allKeys:void 0;return this._trans("readwrite",function(C){var N=m.schema.primKey,O=N.auto,R=N.keyPath;if(R&&x)throw new ge.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(x&&x.length!==s.length)throw new ge.InvalidArgument("Arguments objects and keys must have the same length");var H=s.length,k=R&&O?s.map(Oo(R)):s;return m.core.mutate({trans:C,type:"put",keys:x,values:k,wantResults:T}).then(function(Q){var M=Q.numFailures,U=Q.results,Y=Q.lastResult,L=Q.failures,W=T?U:Y;if(M===0)return W;throw new Be("".concat(m.name,".bulkPut(): ").concat(M," of ").concat(H," operations failed"),L)})})},l.prototype.bulkUpdate=function(s){var d=this,f=s.map(function(T){return T.key}),m=s.map(function(T){return T.changes}),x=[];return this._trans("readwrite",function(T){var C=d.core;return C.getMany({trans:T,keys:f,cache:"clone"}).then(function(N){var O=C.schema.primaryKey,R=O.outbound,H=O.extractKey,k=[],Q=[];s.forEach(function(U,Y){var L=U.key,W=U.changes,X=N[Y];if(X){for(var P=0,G=Object.keys(W);P<G.length;P++){var ue=G[P];ce(X,ue,W[ue])}if(!R&&Pe(H(X),L)!==0)throw new ge.Constraint("Cannot update primary key in bulkUpdate()");x.push(Y),k.push(L),Q.push(X)}});var M=k.length;return C.mutate({trans:T,type:"put",keys:k,values:Q,updates:{keys:f,changeSpecs:m}}).then(function(U){var Y=U.numFailures,L=U.failures;if(Y===0)return M;for(var W=0,X=Object.keys(L);W<X.length;W++){var P=X[W],G=x[Number(P)];if(G!=null){var ue=L[P];delete L[P],L[G]=ue}}throw new Be("".concat(d.name,".bulkUpdate(): ").concat(Y," of ").concat(M," operations failed"),L)})})})},l.prototype.bulkDelete=function(s){var d=this,f=s.length;return this._trans("readwrite",function(m){return d.core.mutate({trans:m,type:"delete",keys:s}).then(function(x){return Ao(d,s,x)})}).then(function(m){var x=m.numFailures,T=m.lastResult,C=m.failures;if(x===0)return T;throw new Be("".concat(d.name,".bulkDelete(): ").concat(x," of ").concat(f," operations failed"),C)})},l}();function Gl(l){var s={},d=function(C,N){if(N){for(var O=arguments.length,R=new Array(O-1);--O;)R[O-1]=arguments[O];return s[C].subscribe.apply(null,R),l}else if(typeof C=="string")return s[C]};d.addEventType=x;for(var f=1,m=arguments.length;f<m;++f)x(arguments[f]);return d;function x(C,N,O){if(typeof C=="object")return T(C);N||(N=$),O||(O=Oe);var R={subscribers:[],fire:O,subscribe:function(H){R.subscribers.indexOf(H)===-1&&(R.subscribers.push(H),R.fire=N(R.fire,H))},unsubscribe:function(H){R.subscribers=R.subscribers.filter(function(k){return k!==H}),R.fire=R.subscribers.reduce(N,O)}};return s[C]=d[C]=R,R}function T(C){c(C).forEach(function(N){var O=C[N];if(h(O))x(N,C[N][0],C[N][1]);else if(O==="asap")var R=x(N,sn,function(){for(var k=arguments.length,Q=new Array(k);k--;)Q[k]=arguments[k];R.subscribers.forEach(function(M){J(function(){M.apply(null,Q)})})});else throw new ge.InvalidArgument("Invalid event config")})}}function Ql(l,s){return B(s).from({prototype:l}),s}function Xb(l){return Ql(R0.prototype,function(d,f,m){this.db=l,this._tx=m,this.name=d,this.schema=f,this.hook=l._allTables[d]?l._allTables[d].hook:Gl(null,{creating:[Cn,Oe],reading:[Ht,sn],updating:[Tt,Oe],deleting:[bn,Oe]})})}function _i(l,s){return!(l.filter||l.algorithm||l.or)&&(s?l.justLimit:!l.replayFilter)}function gd(l,s){l.filter=Ur(l.filter,s)}function bd(l,s,d){var f=l.replayFilter;l.replayFilter=f?function(){return Ur(f(),s())}:s,l.justLimit=d&&!f}function Fb(l,s){l.isMatch=Ur(l.isMatch,s)}function Do(l,s){if(l.isPrimKey)return s.primaryKey;var d=s.getIndexByKeyPath(l.index);if(!d)throw new ge.Schema("KeyPath "+l.index+" on object store "+s.name+" is not indexed");return d}function M0(l,s,d){var f=Do(l,s.schema);return s.openCursor({trans:d,values:!l.keysOnly,reverse:l.dir==="prev",unique:!!l.unique,query:{index:f,range:l.range}})}function Ro(l,s,d,f){var m=l.replayFilter?Ur(l.filter,l.replayFilter()):l.filter;if(l.or){var x={},T=function(C,N,O){if(!m||m(N,O,function(k){return N.stop(k)},function(k){return N.fail(k)})){var R=N.primaryKey,H=""+R;H==="[object ArrayBuffer]"&&(H=""+new Uint8Array(R)),g(x,H)||(x[H]=!0,s(C,N,O))}};return Promise.all([l.or._iterate(T,d),B0(M0(l,f,d),l.algorithm,T,!l.keysOnly&&l.valueMapper)])}else return B0(M0(l,f,d),Ur(l.algorithm,m),s,!l.keysOnly&&l.valueMapper)}function B0(l,s,d,f){var m=f?function(T,C,N){return d(f(T),C,N)}:d,x=vn(m);return l.then(function(T){if(T)return T.start(function(){var C=function(){return T.continue()};(!s||s(T,function(N){return C=N},function(N){T.stop(N),C=Oe},function(N){T.fail(N),C=Oe}))&&x(T.value,T,function(N){return C=N}),C()})})}var Wb=function(){function l(){}return l.prototype._read=function(s,d){var f=this._ctx;return f.error?f.table._trans(null,wn.bind(null,f.error)):f.table._trans("readonly",s).then(d)},l.prototype._write=function(s){var d=this._ctx;return d.error?d.table._trans(null,wn.bind(null,d.error)):d.table._trans("readwrite",s,"locked")},l.prototype._addAlgorithm=function(s){var d=this._ctx;d.algorithm=Ur(d.algorithm,s)},l.prototype._iterate=function(s,d){return Ro(this._ctx,s,d,this._ctx.table.core)},l.prototype.clone=function(s){var d=Object.create(this.constructor.prototype),f=Object.create(this._ctx);return s&&p(f,s),d._ctx=f,d},l.prototype.raw=function(){return this._ctx.valueMapper=null,this},l.prototype.each=function(s){var d=this._ctx;return this._read(function(f){return Ro(d,s,f,d.table.core)})},l.prototype.count=function(s){var d=this;return this._read(function(f){var m=d._ctx,x=m.table.core;if(_i(m,!0))return x.count({trans:f,query:{index:Do(m,x.schema),range:m.range}}).then(function(C){return Math.min(C,m.limit)});var T=0;return Ro(m,function(){return++T,!1},f,x).then(function(){return T})}).then(s)},l.prototype.sortBy=function(s,d){var f=s.split(".").reverse(),m=f[0],x=f.length-1;function T(O,R){return R?T(O[f[R]],R-1):O[m]}var C=this._ctx.dir==="next"?1:-1;function N(O,R){var H=T(O,x),k=T(R,x);return Pe(H,k)*C}return this.toArray(function(O){return O.slice().sort(N)}).then(d)},l.prototype.toArray=function(s){var d=this;return this._read(function(f){var m=d._ctx;if(_i(m,!0)&&m.limit>0){var x=m.valueMapper,T=Do(m,m.table.core.schema);return m.table.core.query({trans:f,limit:m.limit,values:!0,direction:m.dir==="prev"?"prev":void 0,query:{index:T,range:m.range}}).then(function(N){var O=N.result;return x?O.map(x):O})}else{var C=[];return Ro(m,function(N){return C.push(N)},f,m.table.core).then(function(){return C})}},s)},l.prototype.offset=function(s){var d=this._ctx;return s<=0?this:(d.offset+=s,_i(d)?bd(d,function(){var f=s;return function(m,x){return f===0?!0:f===1?(--f,!1):(x(function(){m.advance(f),f=0}),!1)}}):bd(d,function(){var f=s;return function(){return--f<0}}),this)},l.prototype.limit=function(s){return this._ctx.limit=Math.min(this._ctx.limit,s),bd(this._ctx,function(){var d=s;return function(f,m,x){return--d<=0&&m(x),d>=0}},!0),this},l.prototype.until=function(s,d){return gd(this._ctx,function(f,m,x){return s(f.value)?(m(x),d):!0}),this},l.prototype.first=function(s){return this.limit(1).toArray(function(d){return d[0]}).then(s)},l.prototype.last=function(s){return this.reverse().first(s)},l.prototype.filter=function(s){return gd(this._ctx,function(d){return s(d.value)}),Fb(this._ctx,s),this},l.prototype.and=function(s){return this.filter(s)},l.prototype.or=function(s){return new this.db.WhereClause(this._ctx.table,s,this)},l.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},l.prototype.desc=function(){return this.reverse()},l.prototype.eachKey=function(s){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(f,m){s(m.key,m)})},l.prototype.eachUniqueKey=function(s){return this._ctx.unique="unique",this.eachKey(s)},l.prototype.eachPrimaryKey=function(s){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(f,m){s(m.primaryKey,m)})},l.prototype.keys=function(s){var d=this._ctx;d.keysOnly=!d.isMatch;var f=[];return this.each(function(m,x){f.push(x.key)}).then(function(){return f}).then(s)},l.prototype.primaryKeys=function(s){var d=this._ctx;if(_i(d,!0)&&d.limit>0)return this._read(function(m){var x=Do(d,d.table.core.schema);return d.table.core.query({trans:m,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:x,range:d.range}})}).then(function(m){var x=m.result;return x}).then(s);d.keysOnly=!d.isMatch;var f=[];return this.each(function(m,x){f.push(x.primaryKey)}).then(function(){return f}).then(s)},l.prototype.uniqueKeys=function(s){return this._ctx.unique="unique",this.keys(s)},l.prototype.firstKey=function(s){return this.limit(1).keys(function(d){return d[0]}).then(s)},l.prototype.lastKey=function(s){return this.reverse().firstKey(s)},l.prototype.distinct=function(){var s=this._ctx,d=s.index&&s.table.schema.idxByName[s.index];if(!d||!d.multi)return this;var f={};return gd(this._ctx,function(m){var x=m.primaryKey.toString(),T=g(f,x);return f[x]=!0,!T}),this},l.prototype.modify=function(s){var d=this,f=this._ctx;return this._write(function(m){var x;typeof s=="function"?x=s:x=function(L){return D0(L,s)};var T=f.table.core,C=T.schema.primaryKey,N=C.outbound,O=C.extractKey,R=200,H=d.db._options.modifyChunkSize;H&&(typeof H=="object"?R=H[T.name]||H["*"]||200:R=H);var k=[],Q=0,M=[],U=function(L,W){var X=W.failures,P=W.numFailures;Q+=L-P;for(var G=0,ue=c(X);G<ue.length;G++){var le=ue[G];k.push(X[le])}},Y=s===U0;return d.clone().primaryKeys().then(function(L){var W=_i(f)&&f.limit===1/0&&(typeof s!="function"||Y)&&{index:f.index,range:f.range},X=function(P){var G=Math.min(R,L.length-P),ue=L.slice(P,P+G);return(Y?Promise.resolve([]):T.getMany({trans:m,keys:ue,cache:"immutable"})).then(function(le){var se=[],be=[],qe=N?[]:null,Te=Y?ue:[];if(!Y)for(var xe=0;xe<G;++xe){var Ne=le[xe],_e={value:de(Ne),primKey:L[P+xe]};x.call(_e,_e.value,_e)!==!1&&(_e.value==null?Te.push(L[P+xe]):!N&&Pe(O(Ne),O(_e.value))!==0?(Te.push(L[P+xe]),se.push(_e.value)):(be.push(_e.value),N&&qe.push(L[P+xe])))}return Promise.resolve(se.length>0&&T.mutate({trans:m,type:"add",values:se}).then(function(on){for(var Ee in on.failures)Te.splice(parseInt(Ee),1);U(se.length,on)})).then(function(){return(be.length>0||W&&typeof s=="object")&&T.mutate({trans:m,type:"put",keys:qe,values:be,criteria:W,changeSpec:typeof s!="function"&&s,isAdditionalChunk:P>0}).then(function(on){return U(be.length,on)})}).then(function(){return(Te.length>0||W&&Y)&&T.mutate({trans:m,type:"delete",keys:Te,criteria:W,isAdditionalChunk:P>0}).then(function(on){return Ao(f.table,Te,on)}).then(function(on){return U(Te.length,on)})}).then(function(){return L.length>P+G&&X(P+R)})})};return X(0).then(function(){if(k.length>0)throw new ne("Error modifying one or more objects",k,Q,M);return L.length})})})},l.prototype.delete=function(){var s=this._ctx,d=s.range;return _i(s)&&!s.table.schema.yProps&&(s.isPrimKey||d.type===3)?this._write(function(f){var m=s.table.core.schema.primaryKey,x=d;return s.table.core.count({trans:f,query:{index:m,range:x}}).then(function(T){return s.table.core.mutate({trans:f,type:"deleteRange",range:x}).then(function(C){var N=C.failures,O=C.numFailures;if(O)throw new ne("Could not delete some values",Object.keys(N).map(function(R){return N[R]}),T-O);return T-O})})}):this.modify(U0)},l}(),U0=function(l,s){return s.value=null};function Jb(l){return Ql(Wb.prototype,function(d,f){this.db=l;var m=j0,x=null;if(f)try{m=f()}catch(O){x=O}var T=d._ctx,C=T.table,N=C.hook.reading.fire;this._ctx={table:C,index:T.index,isPrimKey:!T.index||C.schema.primKey.keyPath&&T.index===C.schema.primKey.name,range:m,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:x,or:T.or,valueMapper:N!==sn?N:null}})}function ex(l,s){return l<s?-1:l===s?0:1}function nx(l,s){return l>s?-1:l===s?0:1}function Et(l,s,d){var f=l instanceof k0?new l.Collection(l):l;return f._ctx.error=d?new d(s):new TypeError(s),f}function Oi(l){var s=new l.Collection(l,function(){return H0("")});return s._addAlgorithm(function(){return!1}),s}function tx(l){return l==="next"?function(s){return s.toUpperCase()}:function(s){return s.toLowerCase()}}function ax(l){return l==="next"?function(s){return s.toLowerCase()}:function(s){return s.toUpperCase()}}function rx(l,s,d,f,m,x){for(var T=Math.min(l.length,f.length),C=-1,N=0;N<T;++N){var O=s[N];if(O!==f[N])return m(l[N],d[N])<0?l.substr(0,N)+d[N]+d.substr(N+1):m(l[N],f[N])<0?l.substr(0,N)+f[N]+d.substr(N+1):C>=0?l.substr(0,C)+s[C]+d.substr(C+1):null;m(l[N],O)<0&&(C=N)}return T<f.length&&x==="next"?l+d.substr(l.length):T<l.length&&x==="prev"?l.substr(0,d.length):C<0?null:l.substr(0,C)+f[C]+d.substr(C+1)}function Mo(l,s,d,f){var m,x,T,C,N,O,R,H=d.length;if(!d.every(function(U){return typeof U=="string"}))return Et(l,C0);function k(U){m=tx(U),x=ax(U),T=U==="next"?ex:nx;var Y=d.map(function(L){return{lower:x(L),upper:m(L)}}).sort(function(L,W){return T(L.lower,W.lower)});C=Y.map(function(L){return L.upper}),N=Y.map(function(L){return L.lower}),O=U,R=U==="next"?"":f}k("next");var Q=new l.Collection(l,function(){return Za(C[0],N[H-1]+f)});Q._ondirectionchange=function(U){k(U)};var M=0;return Q._addAlgorithm(function(U,Y,L){var W=U.key;if(typeof W!="string")return!1;var X=x(W);if(s(X,N,M))return!0;for(var P=null,G=M;G<H;++G){var ue=rx(W,X,C[G],N[G],T,O);ue===null&&P===null?M=G+1:(P===null||T(P,ue)>0)&&(P=ue)}return Y(P!==null?function(){U.continue(P+R)}:L),!1}),Q}function Za(l,s,d,f){return{type:2,lower:l,upper:s,lowerOpen:d,upperOpen:f}}function H0(l){return{type:1,lower:l,upper:l}}var k0=function(){function l(){}return Object.defineProperty(l.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),l.prototype.between=function(s,d,f,m){f=f!==!1,m=m===!0;try{return this._cmp(s,d)>0||this._cmp(s,d)===0&&(f||m)&&!(f&&m)?Oi(this):new this.Collection(this,function(){return Za(s,d,!f,!m)})}catch{return Et(this,Na)}},l.prototype.equals=function(s){return s==null?Et(this,Na):new this.Collection(this,function(){return H0(s)})},l.prototype.above=function(s){return s==null?Et(this,Na):new this.Collection(this,function(){return Za(s,void 0,!0)})},l.prototype.aboveOrEqual=function(s){return s==null?Et(this,Na):new this.Collection(this,function(){return Za(s,void 0,!1)})},l.prototype.below=function(s){return s==null?Et(this,Na):new this.Collection(this,function(){return Za(void 0,s,!1,!0)})},l.prototype.belowOrEqual=function(s){return s==null?Et(this,Na):new this.Collection(this,function(){return Za(void 0,s)})},l.prototype.startsWith=function(s){return typeof s!="string"?Et(this,C0):this.between(s,s+Br,!0,!0)},l.prototype.startsWithIgnoreCase=function(s){return s===""?this.startsWith(s):Mo(this,function(d,f){return d.indexOf(f[0])===0},[s],Br)},l.prototype.equalsIgnoreCase=function(s){return Mo(this,function(d,f){return d===f[0]},[s],"")},l.prototype.anyOfIgnoreCase=function(){var s=tn.apply(ee,arguments);return s.length===0?Oi(this):Mo(this,function(d,f){return f.indexOf(d)!==-1},s,"")},l.prototype.startsWithAnyOfIgnoreCase=function(){var s=tn.apply(ee,arguments);return s.length===0?Oi(this):Mo(this,function(d,f){return f.some(function(m){return d.indexOf(m)===0})},s,Br)},l.prototype.anyOf=function(){var s=this,d=tn.apply(ee,arguments),f=this._cmp;try{d.sort(f)}catch{return Et(this,Na)}if(d.length===0)return Oi(this);var m=new this.Collection(this,function(){return Za(d[0],d[d.length-1])});m._ondirectionchange=function(T){f=T==="next"?s._ascending:s._descending,d.sort(f)};var x=0;return m._addAlgorithm(function(T,C,N){for(var O=T.key;f(O,d[x])>0;)if(++x,x===d.length)return C(N),!1;return f(O,d[x])===0?!0:(C(function(){T.continue(d[x])}),!1)}),m},l.prototype.notEqual=function(s){return this.inAnyRange([[pd,s],[s,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},l.prototype.noneOf=function(){var s=tn.apply(ee,arguments);if(s.length===0)return new this.Collection(this);try{s.sort(this._ascending)}catch{return Et(this,Na)}var d=s.reduce(function(f,m){return f?f.concat([[f[f.length-1][1],m]]):[[pd,m]]},null);return d.push([s[s.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},l.prototype.inAnyRange=function(s,d){var f=this,m=this._cmp,x=this._ascending,T=this._descending,C=this._min,N=this._max;if(s.length===0)return Oi(this);if(!s.every(function(G){return G[0]!==void 0&&G[1]!==void 0&&x(G[0],G[1])<=0}))return Et(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",ge.InvalidArgument);var O=!d||d.includeLowers!==!1,R=d&&d.includeUppers===!0;function H(G,ue){for(var le=0,se=G.length;le<se;++le){var be=G[le];if(m(ue[0],be[1])<0&&m(ue[1],be[0])>0){be[0]=C(be[0],ue[0]),be[1]=N(be[1],ue[1]);break}}return le===se&&G.push(ue),G}var k=x;function Q(G,ue){return k(G[0],ue[0])}var M;try{M=s.reduce(H,[]),M.sort(Q)}catch{return Et(this,Na)}var U=0,Y=R?function(G){return x(G,M[U][1])>0}:function(G){return x(G,M[U][1])>=0},L=O?function(G){return T(G,M[U][0])>0}:function(G){return T(G,M[U][0])>=0};function W(G){return!Y(G)&&!L(G)}var X=Y,P=new this.Collection(this,function(){return Za(M[0][0],M[M.length-1][1],!O,!R)});return P._ondirectionchange=function(G){G==="next"?(X=Y,k=x):(X=L,k=T),M.sort(Q)},P._addAlgorithm(function(G,ue,le){for(var se=G.key;X(se);)if(++U,U===M.length)return ue(le),!1;return W(se)?!0:(f._cmp(se,M[U][1])===0||f._cmp(se,M[U][0])===0||ue(function(){k===x?G.continue(M[U][0]):G.continue(M[U][1])}),!1)}),P},l.prototype.startsWithAnyOf=function(){var s=tn.apply(ee,arguments);return s.every(function(d){return typeof d=="string"})?s.length===0?Oi(this):this.inAnyRange(s.map(function(d){return[d,d+Br]})):Et(this,"startsWithAnyOf() only works with strings")},l}();function ix(l){return Ql(k0.prototype,function(d,f,m){if(this.db=l,this._ctx={table:d,index:f===":id"?null:f,or:m},this._cmp=this._ascending=Pe,this._descending=function(x,T){return Pe(T,x)},this._max=function(x,T){return Pe(x,T)>0?x:T},this._min=function(x,T){return Pe(x,T)<0?x:T},this._IDBKeyRange=l._deps.IDBKeyRange,!this._IDBKeyRange)throw new ge.MissingAPI})}function Jt(l){return vn(function(s){return Zl(s),l(s.target.error),!1})}function Zl(l){l.stopPropagation&&l.stopPropagation(),l.preventDefault&&l.preventDefault()}var Bo="storagemutated",xd="x-storagemutated-1",Xa=Gl(null,Bo),lx=function(){function l(){}return l.prototype._lock=function(){return Z(!we.global),++this._reculock,this._reculock===1&&!we.global&&(we.lockOwnerFor=this),this},l.prototype._unlock=function(){if(Z(!we.global),--this._reculock===0)for(we.global||(we.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var s=this._blockedFuncs.shift();try{Mr(s[1],s[0])}catch{}}return this},l.prototype._locked=function(){return this._reculock&&we.lockOwnerFor!==this},l.prototype.create=function(s){var d=this;if(!this.mode)return this;var f=this.db.idbdb,m=this.db._state.dbOpenError;if(Z(!this.idbtrans),!s&&!f)switch(m&&m.name){case"DatabaseClosedError":throw new ge.DatabaseClosed(m);case"MissingAPIError":throw new ge.MissingAPI(m.message,m);default:throw new ge.OpenFailed(m)}if(!this.active)throw new ge.TransactionInactive;return Z(this._completion._state===null),s=this.idbtrans=s||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):f.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),s.onerror=vn(function(x){Zl(x),d._reject(s.error)}),s.onabort=vn(function(x){Zl(x),d.active&&d._reject(new ge.Abort(s.error)),d.active=!1,d.on("abort").fire(x)}),s.oncomplete=vn(function(){d.active=!1,d._resolve(),"mutatedParts"in s&&Xa.storagemutated.fire(s.mutatedParts)}),this},l.prototype._promise=function(s,d,f){var m=this;if(s==="readwrite"&&this.mode!=="readwrite")return wn(new ge.ReadOnly("Transaction is readonly"));if(!this.active)return wn(new ge.TransactionInactive);if(this._locked())return new fe(function(T,C){m._blockedFuncs.push([function(){m._promise(s,d,f).then(T,C)},we])});if(f)return Va(function(){var T=new fe(function(C,N){m._lock();var O=d(C,N,m);O&&O.then&&O.then(C,N)});return T.finally(function(){return m._unlock()}),T._lib=!0,T});var x=new fe(function(T,C){var N=d(T,C,m);N&&N.then&&N.then(T,C)});return x._lib=!0,x},l.prototype._root=function(){return this.parent?this.parent._root():this},l.prototype.waitFor=function(s){var d=this._root(),f=fe.resolve(s);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return f});else{d._waitingFor=f,d._waitingQueue=[];var m=d.idbtrans.objectStore(d.storeNames[0]);(function T(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(m.get(-1/0).onsuccess=T)})()}var x=d._waitingFor;return new fe(function(T,C){f.then(function(N){return d._waitingQueue.push(vn(T.bind(null,N)))},function(N){return d._waitingQueue.push(vn(C.bind(null,N)))}).finally(function(){d._waitingFor===x&&(d._waitingFor=null)})})},l.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new ge.Abort))},l.prototype.table=function(s){var d=this._memoizedTables||(this._memoizedTables={});if(g(d,s))return d[s];var f=this.schema[s];if(!f)throw new ge.NotFound("Table "+s+" not part of transaction");var m=new this.db.Table(s,f,this);return m.core=this.db.core.table(s),d[s]=m,m},l}();function sx(l){return Ql(lx.prototype,function(d,f,m,x,T){var C=this;d!=="readonly"&&f.forEach(function(N){var O,R=(O=m[N])===null||O===void 0?void 0:O.yProps;R&&(f=f.concat(R.map(function(H){return H.updatesTable})))}),this.db=l,this.mode=d,this.storeNames=f,this.schema=m,this.chromeTransactionDurability=x,this.idbtrans=null,this.on=Gl(this,"complete","error","abort"),this.parent=T||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(N,O){C._resolve=N,C._reject=O}),this._completion.then(function(){C.active=!1,C.on.complete.fire()},function(N){var O=C.active;return C.active=!1,C.on.error.fire(N),C.parent?C.parent._reject(N):O&&C.idbtrans&&C.idbtrans.abort(),wn(N)})})}function Sd(l,s,d,f,m,x,T,C){return{name:l,keyPath:s,unique:d,multi:f,auto:m,compound:x,src:(d&&!T?"&":"")+(f?"*":"")+(m?"++":"")+L0(s),type:C}}function L0(l){return typeof l=="string"?l:l?"["+[].join.call(l,"+")+"]":""}function wd(l,s,d){return{name:l,primKey:s,indexes:d,mappedClass:null,idxByName:re(d,function(f){return[f.name,f]})}}function ox(l){return l.length===1?l[0]:l}var Xl=function(l){try{return l.only([[]]),Xl=function(){return[[]]},[[]]}catch{return Xl=function(){return Br},Br}};function Td(l){return l==null?function(){}:typeof l=="string"?ux(l):function(s){return he(s,l)}}function ux(l){var s=l.split(".");return s.length===1?function(d){return d[l]}:function(d){return he(d,l)}}function Y0(l){return[].slice.call(l)}var cx=0;function Fl(l){return l==null?":id":typeof l=="string"?l:"[".concat(l.join("+"),"]")}function dx(l,s,d){function f(k,Q){var M=Y0(k.objectStoreNames),U=M.length>0?Q.objectStore(M[0]):{};return{schema:{name:k.name,tables:M.map(function(Y){return Q.objectStore(Y)}).map(function(Y){var L=Y.keyPath,W=Y.autoIncrement,X=h(L),P=L==null,G={},ue={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:P,compound:X,keyPath:L,autoIncrement:W,unique:!0,extractKey:Td(L)},indexes:Y0(Y.indexNames).map(function(le){return Y.index(le)}).map(function(le){var se=le.name,be=le.unique,qe=le.multiEntry,Te=le.keyPath,xe=h(Te),Ne={name:se,compound:xe,keyPath:Te,unique:be,multiEntry:qe,extractKey:Td(Te)};return G[Fl(Te)]=Ne,Ne}),getIndexByKeyPath:function(le){return G[Fl(le)]}};return G[":id"]=ue.primaryKey,L!=null&&(G[Fl(L)]=ue.primaryKey),ue})},hasGetAll:M.length>0&&"getAll"in U&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in U}}function m(k){if(k.type===3)return null;if(k.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Q=k.lower,M=k.upper,U=k.lowerOpen,Y=k.upperOpen,L=Q===void 0?M===void 0?null:s.upperBound(M,!!Y):M===void 0?s.lowerBound(Q,!!U):s.bound(Q,M,!!U,!!Y);return L}function x(k){var Q=k.name;function M(L){var W=L.trans,X=L.type,P=L.keys,G=L.values,ue=L.range;return new Promise(function(le,se){le=vn(le);var be=W.objectStore(Q),qe=be.keyPath==null,Te=X==="put"||X==="add";if(!Te&&X!=="delete"&&X!=="deleteRange")throw new Error("Invalid operation type: "+X);var xe=(P||G||{length:1}).length;if(P&&G&&P.length!==G.length)throw new Error("Given keys array must have same length as given values array.");if(xe===0)return le({numFailures:0,failures:{},results:[],lastResult:void 0});var Ne,_e=[],on=[],Ee=0,An=function(Yn){++Ee,Zl(Yn)};if(X==="deleteRange"){if(ue.type===4)return le({numFailures:Ee,failures:on,results:[],lastResult:void 0});ue.type===3?_e.push(Ne=be.clear()):_e.push(Ne=be.delete(m(ue)))}else{var kt=Te?qe?[G,P]:[G,null]:[P,null],at=kt[0],Lr=kt[1];if(Te)for(var Xn=0;Xn<xe;++Xn)_e.push(Ne=Lr&&Lr[Xn]!==void 0?be[X](at[Xn],Lr[Xn]):be[X](at[Xn])),Ne.onerror=An;else for(var Xn=0;Xn<xe;++Xn)_e.push(Ne=be[X](at[Xn])),Ne.onerror=An}var Lt=function(Yn){var Yr=Yn.target.result;_e.forEach(function(ea,Go){return ea.error!=null&&(on[Go]=ea.error)}),le({numFailures:Ee,failures:on,results:X==="delete"?P:_e.map(function(ea){return ea.result}),lastResult:Yr})};Ne.onerror=function(Yn){An(Yn),Lt(Yn)},Ne.onsuccess=Lt})}function U(L){var W=L.trans,X=L.values,P=L.query,G=L.reverse,ue=L.unique;return new Promise(function(le,se){le=vn(le);var be=P.index,qe=P.range,Te=W.objectStore(Q),xe=be.isPrimaryKey?Te:Te.index(be.name),Ne=G?ue?"prevunique":"prev":ue?"nextunique":"next",_e=X||!("openKeyCursor"in xe)?xe.openCursor(m(qe),Ne):xe.openKeyCursor(m(qe),Ne);_e.onerror=Jt(se),_e.onsuccess=vn(function(on){var Ee=_e.result;if(!Ee){le(null);return}Ee.___id=++cx,Ee.done=!1;var An=Ee.continue.bind(Ee),kt=Ee.continuePrimaryKey;kt&&(kt=kt.bind(Ee));var at=Ee.advance.bind(Ee),Lr=function(){throw new Error("Cursor not started")},Xn=function(){throw new Error("Cursor not stopped")};Ee.trans=W,Ee.stop=Ee.continue=Ee.continuePrimaryKey=Ee.advance=Lr,Ee.fail=vn(se),Ee.next=function(){var Lt=this,Yn=1;return this.start(function(){return Yn--?Lt.continue():Lt.stop()}).then(function(){return Lt})},Ee.start=function(Lt){var Yn=new Promise(function(ea,Go){ea=vn(ea),_e.onerror=Jt(Go),Ee.fail=Go,Ee.stop=function(Jx){Ee.stop=Ee.continue=Ee.continuePrimaryKey=Ee.advance=Xn,ea(Jx)}}),Yr=function(){if(_e.result)try{Lt()}catch(ea){Ee.fail(ea)}else Ee.done=!0,Ee.start=function(){throw new Error("Cursor behind last entry")},Ee.stop()};return _e.onsuccess=vn(function(ea){_e.onsuccess=Yr,Yr()}),Ee.continue=An,Ee.continuePrimaryKey=kt,Ee.advance=at,Yr(),Yn},le(Ee)},se)})}function Y(L,W){return function(X){return new Promise(function(P,G){var ue;P=vn(P);var le=X.trans,se=X.values,be=X.limit,qe=X.query,Te=(ue=X.direction)!==null&&ue!==void 0?ue:"next",xe=be===1/0?void 0:be,Ne=qe.index,_e=qe.range,on=le.objectStore(Q),Ee=Ne.isPrimaryKey?on:on.index(Ne.name),An=m(_e);if(be===0)return P({result:[]});if(W){var kt={query:An,count:xe,direction:Te},at=se?Ee.getAll(kt):Ee.getAllKeys(kt);at.onsuccess=function(Yn){return P({result:Yn.target.result})},at.onerror=Jt(G)}else if(L&&Te==="next"){var at=se?Ee.getAll(An,xe):Ee.getAllKeys(An,xe);at.onsuccess=function(Yr){return P({result:Yr.target.result})},at.onerror=Jt(G)}else{var Lr=0,Xn=se||!("openKeyCursor"in Ee)?Ee.openCursor(An,Te):Ee.openKeyCursor(An,Te),Lt=[];Xn.onsuccess=function(){var Yn=Xn.result;if(!Yn)return P({result:Lt});if(Lt.push(se?Yn.value:Yn.primaryKey),++Lr===be)return P({result:Lt});Yn.continue()},Xn.onerror=Jt(G)}})}}return{name:Q,schema:k,mutate:M,getMany:function(L){var W=L.trans,X=L.keys;return new Promise(function(P,G){P=vn(P);for(var ue=W.objectStore(Q),le=X.length,se=new Array(le),be=0,qe=0,Te,xe=function(Ee){var An=Ee.target;(se[An._pos]=An.result)!=null,++qe===be&&P(se)},Ne=Jt(G),_e=0;_e<le;++_e){var on=X[_e];on!=null&&(Te=ue.get(X[_e]),Te._pos=_e,Te.onsuccess=xe,Te.onerror=Ne,++be)}be===0&&P(se)})},get:function(L){var W=L.trans,X=L.key;return new Promise(function(P,G){P=vn(P);var ue=W.objectStore(Q),le=ue.get(X);le.onsuccess=function(se){return P(se.target.result)},le.onerror=Jt(G)})},query:Y(N,O),openCursor:U,count:function(L){var W=L.query,X=L.trans,P=W.index,G=W.range;return new Promise(function(ue,le){var se=X.objectStore(Q),be=P.isPrimaryKey?se:se.index(P.name),qe=m(G),Te=qe?be.count(qe):be.count();Te.onsuccess=vn(function(xe){return ue(xe.target.result)}),Te.onerror=Jt(le)})}}}var T=f(l,d),C=T.schema,N=T.hasGetAll,O=T.hasIdb3Features,R=C.tables.map(function(k){return x(k)}),H={};return R.forEach(function(k){return H[k.name]=k}),{stack:"dbcore",transaction:l.transaction.bind(l),table:function(k){var Q=H[k];if(!Q)throw new Error("Table '".concat(k,"' not found"));return H[k]},MIN_KEY:-1/0,MAX_KEY:Xl(s),schema:C}}function fx(l,s){return s.reduce(function(d,f){var m=f.create;return r(r({},d),m(d))},l)}function hx(l,s,d,f){var m=d.IDBKeyRange;d.indexedDB;var x=fx(dx(s,m,f),l.dbcore);return{dbcore:x}}function Uo(l,s){var d=s.db,f=hx(l._middlewares,d,l._deps,s);l.core=f.dbcore,l.tables.forEach(function(m){var x=m.name;l.core.schema.tables.some(function(T){return T.name===x})&&(m.core=l.core.table(x),l[x]instanceof l.Table&&(l[x].core=m.core))})}function Ho(l,s,d,f){d.forEach(function(m){var x=f[m];s.forEach(function(T){var C=z(T,m);(!C||"value"in C&&C.value===void 0)&&(T===l.Transaction.prototype||T instanceof l.Transaction?_(T,m,{get:function(){return this.table(m)},set:function(N){S(this,m,{value:N,writable:!0,configurable:!0,enumerable:!0})}}):T[m]=new l.Table(m,x))})})}function Ed(l,s){s.forEach(function(d){for(var f in d)d[f]instanceof l.Table&&delete d[f]})}function mx(l,s){return l._cfg.version-s._cfg.version}function px(l,s,d,f){var m=l._dbSchema;d.objectStoreNames.contains("$meta")&&!m.$meta&&(m.$meta=wd("$meta",$0("")[0],[]),l._storeNames.push("$meta"));var x=l._createTransaction("readwrite",l._storeNames,m);x.create(d),x._completion.catch(f);var T=x._reject.bind(x),C=we.transless||we;Va(function(){if(we.trans=x,we.transless=C,s===0)c(m).forEach(function(N){Cd(d,N,m[N].primKey,m[N].indexes)}),Uo(l,d),fe.follow(function(){return l.on.populate.fire(x)}).catch(T);else return Uo(l,d),yx(l,x,s).then(function(N){return gx(l,N,x,d)}).catch(T)})}function vx(l,s){q0(l._dbSchema,s),s.db.version%10===0&&!s.objectStoreNames.contains("$meta")&&s.db.createObjectStore("$meta").add(Math.ceil(s.db.version/10-1),"version");var d=Lo(l,l.idbdb,s);Yo(l,l._dbSchema,s);for(var f=zd(d,l._dbSchema),m=function(O){if(O.change.length||O.recreate)return console.warn("Unable to patch indexes of table ".concat(O.name," because it has changes on the type of index or primary key.")),{value:void 0};var R=s.objectStore(O.name);O.add.forEach(function(H){Ue&&console.debug("Dexie upgrade patch: Creating missing index ".concat(O.name,".").concat(H.src)),ko(R,H)})},x=0,T=f.change;x<T.length;x++){var C=T[x],N=m(C);if(typeof N=="object")return N.value}}function yx(l,s,d){return s.storeNames.includes("$meta")?s.table("$meta").get("version").then(function(f){return f??d}):fe.resolve(d)}function gx(l,s,d,f){var m=[],x=l._versions,T=l._dbSchema=Lo(l,l.idbdb,f),C=x.filter(function(O){return O._cfg.version>=s});if(C.length===0)return fe.resolve();C.forEach(function(O){m.push(function(){var R=T,H=O._cfg.dbschema;Yo(l,R,f),Yo(l,H,f),T=l._dbSchema=H;var k=zd(R,H);k.add.forEach(function(W){Cd(f,W[0],W[1].primKey,W[1].indexes)}),k.change.forEach(function(W){if(W.recreate)throw new ge.Upgrade("Not yet support for changing primary key");var X=f.objectStore(W.name);W.add.forEach(function(P){return ko(X,P)}),W.change.forEach(function(P){X.deleteIndex(P.name),ko(X,P)}),W.del.forEach(function(P){return X.deleteIndex(P)})});var Q=O._cfg.contentUpgrade;if(Q&&O._cfg.version>s){Uo(l,f),d._memoizedTables={};var M=De(H);k.del.forEach(function(W){M[W]=R[W]}),Ed(l,[l.Transaction.prototype]),Ho(l,[l.Transaction.prototype],c(M),M),d.schema=M;var U=et(Q);U&&ji();var Y,L=fe.follow(function(){if(Y=Q(d),Y&&U){var W=Ga.bind(null,null);Y.then(W,W)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):L.then(function(){return Y})}}),m.push(function(R){var H=O._cfg.dbschema;bx(H,R),Ed(l,[l.Transaction.prototype]),Ho(l,[l.Transaction.prototype],l._storeNames,l._dbSchema),d.schema=l._dbSchema}),m.push(function(R){l.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(l.idbdb.version/10)===O._cfg.version?(l.idbdb.deleteObjectStore("$meta"),delete l._dbSchema.$meta,l._storeNames=l._storeNames.filter(function(H){return H!=="$meta"})):R.objectStore("$meta").put(O._cfg.version,"version"))})});function N(){return m.length?fe.resolve(m.shift()(d.idbtrans)).then(N):fe.resolve()}return N().then(function(){q0(T,f)})}function zd(l,s){var d={del:[],add:[],change:[]},f;for(f in l)s[f]||d.del.push(f);for(f in s){var m=l[f],x=s[f];if(!m)d.add.push([f,x]);else{var T={name:f,def:x,recreate:!1,del:[],add:[],change:[]};if(""+(m.primKey.keyPath||"")!=""+(x.primKey.keyPath||"")||m.primKey.auto!==x.primKey.auto)T.recreate=!0,d.change.push(T);else{var C=m.idxByName,N=x.idxByName,O=void 0;for(O in C)N[O]||T.del.push(O);for(O in N){var R=C[O],H=N[O];R?R.src!==H.src&&T.change.push(H):T.add.push(H)}(T.del.length>0||T.add.length>0||T.change.length>0)&&d.change.push(T)}}}return d}function Cd(l,s,d,f){var m=l.db.createObjectStore(s,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return f.forEach(function(x){return ko(m,x)}),m}function q0(l,s){c(l).forEach(function(d){s.db.objectStoreNames.contains(d)||(Ue&&console.debug("Dexie: Creating missing table",d),Cd(s,d,l[d].primKey,l[d].indexes))})}function bx(l,s){[].slice.call(s.db.objectStoreNames).forEach(function(d){return l[d]==null&&s.db.deleteObjectStore(d)})}function ko(l,s){l.createIndex(s.name,s.keyPath,{unique:s.unique,multiEntry:s.multi})}function Lo(l,s,d){var f={},m=D(s.objectStoreNames,0);return m.forEach(function(x){for(var T=d.objectStore(x),C=T.keyPath,N=Sd(L0(C),C||"",!0,!1,!!T.autoIncrement,C&&typeof C!="string",!0),O=[],R=0;R<T.indexNames.length;++R){var H=T.index(T.indexNames[R]);C=H.keyPath;var k=Sd(H.name,C,!!H.unique,!!H.multiEntry,!1,C&&typeof C!="string",!1);O.push(k)}f[x]=wd(x,N,O)}),f}function xx(l,s,d){l.verno=s.version/10;var f=l._dbSchema=Lo(l,s,d);l._storeNames=D(s.objectStoreNames,0),Ho(l,[l._allTables],c(f),f)}function Sx(l,s){var d=Lo(l,l.idbdb,s),f=zd(d,l._dbSchema);return!(f.add.length||f.change.some(function(m){return m.add.length||m.change.length}))}function Yo(l,s,d){for(var f=d.db.objectStoreNames,m=0;m<f.length;++m){var x=f[m],T=d.objectStore(x);l._hasGetAll="getAll"in T;for(var C=0;C<T.indexNames.length;++C){var N=T.indexNames[C],O=T.index(N).keyPath,R=typeof O=="string"?O:"["+D(O).join("+")+"]";if(s[x]){var H=s[x].idxByName[R];H&&(H.name=N,delete s[x].idxByName[R],s[x].idxByName[N]=H)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&o.WorkerGlobalScope&&o instanceof o.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(l._hasGetAll=!1)}function $0(l){return l.split(",").map(function(s,d){var f,m=s.split(":"),x=(f=m[1])===null||f===void 0?void 0:f.trim();s=m[0].trim();var T=s.replace(/([&*]|\+\+)/g,""),C=/^\[/.test(T)?T.match(/^\[(.*)\]$/)[1].split("+"):T;return Sd(T,C||null,/\&/.test(s),/\*/.test(s),/\+\+/.test(s),h(C),d===0,x)})}var wx=function(){function l(){}return l.prototype._createTableSchema=function(s,d,f){return wd(s,d,f)},l.prototype._parseIndexSyntax=function(s){return $0(s)},l.prototype._parseStoresSpec=function(s,d){var f=this;c(s).forEach(function(m){if(s[m]!==null){var x=f._parseIndexSyntax(s[m]),T=x.shift();if(!T)throw new ge.Schema("Invalid schema for table "+m+": "+s[m]);if(T.unique=!0,T.multi)throw new ge.Schema("Primary key cannot be multiEntry*");x.forEach(function(N){if(N.auto)throw new ge.Schema("Only primary key can be marked as autoIncrement (++)");if(!N.keyPath)throw new ge.Schema("Index must have a name and cannot be an empty string")});var C=f._createTableSchema(m,T,x);d[m]=C}})},l.prototype.stores=function(s){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?p(this._cfg.storesSource,s):s;var f=d._versions,m={},x={};return f.forEach(function(T){p(m,T._cfg.storesSource),x=T._cfg.dbschema={},T._parseStoresSpec(m,x)}),d._dbSchema=x,Ed(d,[d._allTables,d,d.Transaction.prototype]),Ho(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],c(x),x),d._storeNames=c(x),this},l.prototype.upgrade=function(s){return this._cfg.contentUpgrade=oe(this._cfg.contentUpgrade||Oe,s),this},l}();function Tx(l){return Ql(wx.prototype,function(d){this.db=l,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Wl=Ex();function Ex(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var l=new Set,s=new FinalizationRegistry(function(T){l.delete(T)}),d=function(){return Array.from(l).map(function(T){return T.deref()}).filter(function(T){return T!==void 0})},f=function(T){var C=new WeakRef(T._novip);if(l.add(C),s.register(T._novip,C,C),l.size>T._options.maxConnections){var N=l.values().next().value;l.delete(N),s.unregister(N)}},m=function(T){if(T)for(var C=l.values(),N=C.next();!N.done;){var O=N.value;if(O.deref()===T._novip){l.delete(O),s.unregister(O);return}N=C.next()}};return{toArray:d,add:f,remove:m}}else{var x=[],d=function(){return x},f=function(O){x.push(O._novip)},m=function(O){if(O){var R=x.indexOf(O._novip);R!==-1&&x.splice(R,1)}};return{toArray:d,add:f,remove:m}}}function Nd(l,s){var d=l._dbNamesDB;return d||(d=l._dbNamesDB=new ja(_o,{addons:[],indexedDB:l,IDBKeyRange:s}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function jd(l){return l&&typeof l.databases=="function"}function zx(l){var s=l.indexedDB,d=l.IDBKeyRange;return jd(s)?Promise.resolve(s.databases()).then(function(f){return f.map(function(m){return m.name}).filter(function(m){return m!==_o})}):Nd(s,d).toCollection().primaryKeys()}function Cx(l,s){var d=l.indexedDB,f=l.IDBKeyRange;!jd(d)&&s!==_o&&Nd(d,f).put({name:s}).catch(Oe)}function Nx(l,s){var d=l.indexedDB,f=l.IDBKeyRange;!jd(d)&&s!==_o&&Nd(d,f).delete(s).catch(Oe)}function _d(l){return Va(function(){return we.letThrough=!0,l()})}function jx(){var l=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!l||!indexedDB.databases)return Promise.resolve();var s;return new Promise(function(d){var f=function(){return indexedDB.databases().finally(d)};s=setInterval(f,100),f()}).finally(function(){return clearInterval(s)})}var Od;function Ad(l){return!("from"in l)}var Zn=function(l,s){if(this)p(this,arguments.length?{d:1,from:l,to:arguments.length>1?s:l}:{d:0});else{var d=new Zn;return l&&"d"in l&&p(d,l),d}};w(Zn.prototype,(Od={add:function(l){return es(this,l),this},addKey:function(l){return Jl(this,l,l),this},addKeys:function(l){var s=this;return l.forEach(function(d){return Jl(s,d,d)}),this},hasKey:function(l){var s=qo(this).next(l).value;return s&&Pe(s.from,l)<=0&&Pe(s.to,l)>=0}},Od[Ke]=function(){return qo(this)},Od));function Jl(l,s,d){var f=Pe(s,d);if(!isNaN(f)){if(f>0)throw RangeError();if(Ad(l))return p(l,{from:s,to:d,d:1});var m=l.l,x=l.r;if(Pe(d,l.from)<0)return m?Jl(m,s,d):l.l={from:s,to:d,d:1,l:null,r:null},K0(l);if(Pe(s,l.to)>0)return x?Jl(x,s,d):l.r={from:s,to:d,d:1,l:null,r:null},K0(l);Pe(s,l.from)<0&&(l.from=s,l.l=null,l.d=x?x.d+1:1),Pe(d,l.to)>0&&(l.to=d,l.r=null,l.d=l.l?l.l.d+1:1);var T=!l.r;m&&!l.l&&es(l,m),x&&T&&es(l,x)}}function es(l,s){function d(f,m){var x=m.from,T=m.to,C=m.l,N=m.r;Jl(f,x,T),C&&d(f,C),N&&d(f,N)}Ad(s)||d(l,s)}function P0(l,s){var d=qo(s),f=d.next();if(f.done)return!1;for(var m=f.value,x=qo(l),T=x.next(m.from),C=T.value;!f.done&&!T.done;){if(Pe(C.from,m.to)<=0&&Pe(C.to,m.from)>=0)return!0;Pe(m.from,C.from)<0?m=(f=d.next(C.from)).value:C=(T=x.next(m.from)).value}return!1}function qo(l){var s=Ad(l)?null:{s:0,n:l};return{next:function(d){for(var f=arguments.length>0;s;)switch(s.s){case 0:if(s.s=1,f)for(;s.n.l&&Pe(d,s.n.from)<0;)s={up:s,n:s.n.l,s:1};else for(;s.n.l;)s={up:s,n:s.n.l,s:1};case 1:if(s.s=2,!f||Pe(d,s.n.to)<=0)return{value:s.n,done:!1};case 2:if(s.n.r){s.s=3,s={up:s,n:s.n.r,s:0};continue}case 3:s=s.up}return{done:!0}}}}function K0(l){var s,d,f=(((s=l.r)===null||s===void 0?void 0:s.d)||0)-(((d=l.l)===null||d===void 0?void 0:d.d)||0),m=f>1?"r":f<-1?"l":"";if(m){var x=m==="r"?"l":"r",T=r({},l),C=l[m];l.from=C.from,l.to=C.to,l[m]=C[m],T[m]=C[x],l[x]=T,T.d=I0(T)}l.d=I0(l)}function I0(l){var s=l.r,d=l.l;return(s?d?Math.max(s.d,d.d):s.d:d?d.d:0)+1}function $o(l,s){return c(s).forEach(function(d){l[d]?es(l[d],s[d]):l[d]=ye(s[d])}),l}function Dd(l,s){return l.all||s.all||Object.keys(l).some(function(d){return s[d]&&P0(s[d],l[d])})}var Hr={},Rd={},Md=!1;function Po(l,s){$o(Rd,l),Md||(Md=!0,setTimeout(function(){Md=!1;var d=Rd;Rd={},Bd(d,!1)},0))}function Bd(l,s){s===void 0&&(s=!1);var d=new Set;if(l.all)for(var f=0,m=Object.values(Hr);f<m.length;f++){var x=m[f];V0(x,l,d,s)}else for(var T in l){var C=/^idb\:\/\/(.*)\/(.*)\//.exec(T);if(C){var N=C[1],O=C[2],x=Hr["idb://".concat(N,"/").concat(O)];x&&V0(x,l,d,s)}}d.forEach(function(R){return R()})}function V0(l,s,d,f){for(var m=[],x=0,T=Object.entries(l.queries.query);x<T.length;x++){for(var C=T[x],N=C[0],O=C[1],R=[],H=0,k=O;H<k.length;H++){var Q=k[H];Dd(s,Q.obsSet)?Q.subscribers.forEach(function(L){return d.add(L)}):f&&R.push(Q)}f&&m.push([N,R])}if(f)for(var M=0,U=m;M<U.length;M++){var Y=U[M],N=Y[0],R=Y[1];l.queries.query[N]=R}}function _x(l){var s=l._state,d=l._deps.indexedDB;if(s.isBeingOpened||l.idbdb)return s.dbReadyPromise.then(function(){return s.dbOpenError?wn(s.dbOpenError):l});s.isBeingOpened=!0,s.dbOpenError=null,s.openComplete=!1;var f=s.openCanceller,m=Math.round(l.verno*10),x=!1;function T(){if(s.openCanceller!==f)throw new ge.DatabaseClosed("db.open() was cancelled")}var C=s.dbReadyResolve,N=null,O=!1,R=function(){return new fe(function(k,Q){if(T(),!d)throw new ge.MissingAPI;var M=l.name,U=s.autoSchema||!m?d.open(M):d.open(M,m);if(!U)throw new ge.MissingAPI;U.onerror=Jt(Q),U.onblocked=vn(l._fireOnBlocked),U.onupgradeneeded=vn(function(Y){if(N=U.transaction,s.autoSchema&&!l._options.allowEmptyDB){U.onerror=Zl,N.abort(),U.result.close();var L=d.deleteDatabase(M);L.onsuccess=L.onerror=vn(function(){Q(new ge.NoSuchDatabase("Database ".concat(M," doesnt exist")))})}else{N.onerror=Jt(Q);var W=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;O=W<1,l.idbdb=U.result,x&&vx(l,N),px(l,W/10,N,Q)}},Q),U.onsuccess=vn(function(){N=null;var Y=l.idbdb=U.result,L=D(Y.objectStoreNames);if(L.length>0)try{var W=Y.transaction(ox(L),"readonly");if(s.autoSchema)xx(l,Y,W);else if(Yo(l,l._dbSchema,W),!Sx(l,W)&&!x)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),m=Y.version+1,x=!0,k(R());Uo(l,W)}catch{}Wl.add(l),Y.onversionchange=vn(function(X){s.vcFired=!0,l.on("versionchange").fire(X)}),Y.onclose=vn(function(){l.close({disableAutoOpen:!1})}),O&&Cx(l._deps,M),k()},Q)}).catch(function(k){switch(k==null?void 0:k.name){case"UnknownError":if(s.PR1398_maxLoop>0)return s.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),R();break;case"VersionError":if(m>0)return m=0,R();break}return fe.reject(k)})},H=typeof navigator<"u"&&!!d&&d===o.indexedDB;return fe.race([f,(H?jx():fe.resolve()).then(R)]).then(function(){return T(),s.onReadyBeingFired=[],fe.resolve(_d(function(){return l.on.ready.fire(l.vip)})).then(function k(){if(s.onReadyBeingFired.length>0){var Q=s.onReadyBeingFired.reduce(oe,Oe);return s.onReadyBeingFired=[],fe.resolve(_d(function(){return Q(l.vip)})).then(k)}})}).finally(function(){s.openCanceller===f&&(s.onReadyBeingFired=null,s.isBeingOpened=!1)}).catch(function(k){s.dbOpenError=k;try{N&&N.abort()}catch{}return f===s.openCanceller&&l._close(),wn(k)}).finally(function(){s.openComplete=!0,C()}).then(function(){if(O){var k={};l.tables.forEach(function(Q){Q.schema.indexes.forEach(function(M){M.name&&(k["idb://".concat(l.name,"/").concat(Q.name,"/").concat(M.name)]=new Zn(-1/0,[[[]]]))}),k["idb://".concat(l.name,"/").concat(Q.name,"/")]=k["idb://".concat(l.name,"/").concat(Q.name,"/:dels")]=new Zn(-1/0,[[[]]])}),Xa(Bo).fire(k),Bd(k,!0)}return l})}function Ud(l){var s=function(T){return l.next(T)},d=function(T){return l.throw(T)},f=x(s),m=x(d);function x(T){return function(C){var N=T(C),O=N.value;return N.done?O:!O||typeof O.then!="function"?h(O)?Promise.all(O).then(f,m):f(O):O.then(f,m)}}return x(s)()}function Ox(l,s,d){var f=arguments.length;if(f<2)throw new ge.InvalidArgument("Too few arguments");for(var m=new Array(f-1);--f;)m[f-1]=arguments[f];d=m.pop();var x=Ye(m);return[l,x,d]}function G0(l,s,d,f,m){return fe.resolve().then(function(){var x=we.transless||we,T=l._createTransaction(s,d,l._dbSchema,f);T.explicit=!0;var C={trans:T,transless:x};if(f)T.idbtrans=f.idbtrans;else try{T.create(),T.idbtrans._explicit=!0,l._state.PR1398_maxLoop=3}catch(H){return H.name===pn.InvalidState&&l.isOpen()&&--l._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),l.close({disableAutoOpen:!1}),l.open().then(function(){return G0(l,s,d,null,m)})):wn(H)}var N=et(m);N&&ji();var O,R=fe.follow(function(){if(O=m.call(T,T),O)if(N){var H=Ga.bind(null,null);O.then(H,H)}else typeof O.next=="function"&&typeof O.throw=="function"&&(O=Ud(O))},C);return(O&&typeof O.then=="function"?fe.resolve(O).then(function(H){return T.active?H:wn(new ge.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):R.then(function(){return O})).then(function(H){return f&&T._resolve(),T._completion.then(function(){return H})}).catch(function(H){return T._reject(H),wn(H)})})}function Ko(l,s,d){for(var f=h(l)?l.slice():[l],m=0;m<d;++m)f.push(s);return f}function Ax(l){return r(r({},l),{table:function(s){var d=l.table(s),f=d.schema,m=Object.create(null),x=[];function T(U,Y,L){var W=Fl(U),X=m[W]=m[W]||[],P=U==null?0:typeof U=="string"?1:U.length,G=Y>0,ue=r(r({},L),{name:G?"".concat(W,"(virtual-from:").concat(L.name,")"):L.name,lowLevelIndex:L,isVirtual:G,keyTail:Y,keyLength:P,extractKey:Td(U),unique:!G&&L.unique});if(X.push(ue),ue.isPrimaryKey||x.push(ue),P>1){var le=P===2?U[0]:U.slice(0,P-1);T(le,Y+1,L)}return X.sort(function(se,be){return se.keyTail-be.keyTail}),ue}var C=T(f.primaryKey.keyPath,0,f.primaryKey);m[":id"]=[C];for(var N=0,O=f.indexes;N<O.length;N++){var R=O[N];T(R.keyPath,0,R)}function H(U){var Y=m[Fl(U)];return Y&&Y[0]}function k(U,Y){return{type:U.type===1?2:U.type,lower:Ko(U.lower,U.lowerOpen?l.MAX_KEY:l.MIN_KEY,Y),lowerOpen:!0,upper:Ko(U.upper,U.upperOpen?l.MIN_KEY:l.MAX_KEY,Y),upperOpen:!0}}function Q(U){var Y=U.query.index;return Y.isVirtual?r(r({},U),{query:{index:Y.lowLevelIndex,range:k(U.query.range,Y.keyTail)}}):U}var M=r(r({},d),{schema:r(r({},f),{primaryKey:C,indexes:x,getIndexByKeyPath:H}),count:function(U){return d.count(Q(U))},query:function(U){return d.query(Q(U))},openCursor:function(U){var Y=U.query.index,L=Y.keyTail,W=Y.isVirtual,X=Y.keyLength;if(!W)return d.openCursor(U);function P(G){function ue(se){se!=null?G.continue(Ko(se,U.reverse?l.MAX_KEY:l.MIN_KEY,L)):U.unique?G.continue(G.key.slice(0,X).concat(U.reverse?l.MIN_KEY:l.MAX_KEY,L)):G.continue()}var le=Object.create(G,{continue:{value:ue},continuePrimaryKey:{value:function(se,be){G.continuePrimaryKey(Ko(se,l.MAX_KEY,L),be)}},primaryKey:{get:function(){return G.primaryKey}},key:{get:function(){var se=G.key;return X===1?se[0]:se.slice(0,X)}},value:{get:function(){return G.value}}});return le}return d.openCursor(Q(U)).then(function(G){return G&&P(G)})}});return M}})}var Dx={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:Ax};function Hd(l,s,d,f){return d=d||{},f=f||"",c(l).forEach(function(m){if(!g(s,m))d[f+m]=void 0;else{var x=l[m],T=s[m];if(typeof x=="object"&&typeof T=="object"&&x&&T){var C=Se(x),N=Se(T);C!==N?d[f+m]=s[m]:C==="Object"?Hd(x,T,d,f+m+"."):x!==T&&(d[f+m]=s[m])}else x!==T&&(d[f+m]=s[m])}}),c(s).forEach(function(m){g(l,m)||(d[f+m]=s[m])}),d}function kd(l,s){return s.type==="delete"?s.keys:s.keys||s.values.map(l.extractKey)}var Rx={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(l){return r(r({},l),{table:function(s){var d=l.table(s),f=d.schema.primaryKey,m=r(r({},d),{mutate:function(x){var T=we.trans,C=T.table(s).hook,N=C.deleting,O=C.creating,R=C.updating;switch(x.type){case"add":if(O.fire===Oe)break;return T._promise("readwrite",function(){return H(x)},!0);case"put":if(O.fire===Oe&&R.fire===Oe)break;return T._promise("readwrite",function(){return H(x)},!0);case"delete":if(N.fire===Oe)break;return T._promise("readwrite",function(){return H(x)},!0);case"deleteRange":if(N.fire===Oe)break;return T._promise("readwrite",function(){return k(x)},!0)}return d.mutate(x);function H(M){var U=we.trans,Y=M.keys||kd(f,M);if(!Y)throw new Error("Keys missing");return M=M.type==="add"||M.type==="put"?r(r({},M),{keys:Y}):r({},M),M.type!=="delete"&&(M.values=i([],M.values)),M.keys&&(M.keys=i([],M.keys)),Mx(d,M,Y).then(function(L){var W=Y.map(function(X,P){var G=L[P],ue={onerror:null,onsuccess:null};if(M.type==="delete")N.fire.call(ue,X,G,U);else if(M.type==="add"||G===void 0){var le=O.fire.call(ue,X,M.values[P],U);X==null&&le!=null&&(X=le,M.keys[P]=X,f.outbound||ce(M.values[P],f.keyPath,X))}else{var se=Hd(G,M.values[P]),be=R.fire.call(ue,se,X,G,U);if(be){var qe=M.values[P];Object.keys(be).forEach(function(Te){g(qe,Te)?qe[Te]=be[Te]:ce(qe,Te,be[Te])})}}return ue});return d.mutate(M).then(function(X){for(var P=X.failures,G=X.results,ue=X.numFailures,le=X.lastResult,se=0;se<Y.length;++se){var be=G?G[se]:Y[se],qe=W[se];be==null?qe.onerror&&qe.onerror(P[se]):qe.onsuccess&&qe.onsuccess(M.type==="put"&&L[se]?M.values[se]:be)}return{failures:P,results:G,numFailures:ue,lastResult:le}}).catch(function(X){return W.forEach(function(P){return P.onerror&&P.onerror(X)}),Promise.reject(X)})})}function k(M){return Q(M.trans,M.range,1e4)}function Q(M,U,Y){return d.query({trans:M,values:!1,query:{index:f,range:U},limit:Y}).then(function(L){var W=L.result;return H({type:"delete",keys:W,trans:M}).then(function(X){return X.numFailures>0?Promise.reject(X.failures[0]):W.length<Y?{failures:[],numFailures:0,lastResult:void 0}:Q(M,r(r({},U),{lower:W[W.length-1],lowerOpen:!0}),Y)})})}}});return m}})}};function Mx(l,s,d){return s.type==="add"?Promise.resolve([]):l.getMany({trans:s.trans,keys:d,cache:"immutable"})}function Q0(l,s,d){try{if(!s||s.keys.length<l.length)return null;for(var f=[],m=0,x=0;m<s.keys.length&&x<l.length;++m)Pe(s.keys[m],l[x])===0&&(f.push(d?de(s.values[m]):s.values[m]),++x);return f.length===l.length?f:null}catch{return null}}var Bx={stack:"dbcore",level:-1,create:function(l){return{table:function(s){var d=l.table(s);return r(r({},d),{getMany:function(f){if(!f.cache)return d.getMany(f);var m=Q0(f.keys,f.trans._cache,f.cache==="clone");return m?fe.resolve(m):d.getMany(f).then(function(x){return f.trans._cache={keys:f.keys,values:f.cache==="clone"?de(x):x},x})},mutate:function(f){return f.type!=="add"&&(f.trans._cache=null),d.mutate(f)}})}}}};function Z0(l,s){return l.trans.mode==="readonly"&&!!l.subscr&&!l.trans.explicit&&l.trans.db._options.cache!=="disabled"&&!s.schema.primaryKey.outbound}function X0(l,s){switch(l){case"query":return s.values&&!s.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var Ux={stack:"dbcore",level:0,name:"Observability",create:function(l){var s=l.schema.name,d=new Zn(l.MIN_KEY,l.MAX_KEY);return r(r({},l),{transaction:function(f,m,x){if(we.subscr&&m!=="readonly")throw new ge.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(we.querier));return l.transaction(f,m,x)},table:function(f){var m=l.table(f),x=m.schema,T=x.primaryKey,C=x.indexes,N=T.extractKey,O=T.outbound,R=T.autoIncrement&&C.filter(function(M){return M.compound&&M.keyPath.includes(T.keyPath)}),H=r(r({},m),{mutate:function(M){var U,Y,L=M.trans,W=M.mutatedParts||(M.mutatedParts={}),X=function(Ne){var _e="idb://".concat(s,"/").concat(f,"/").concat(Ne);return W[_e]||(W[_e]=new Zn)},P=X(""),G=X(":dels"),ue=M.type,le=M.type==="deleteRange"?[M.range]:M.type==="delete"?[M.keys]:M.values.length<50?[kd(T,M).filter(function(Ne){return Ne!=null}),M.values]:[],se=le[0],be=le[1],qe=M.trans._cache;if(h(se)){P.addKeys(se);var Te=ue==="delete"||se.length===be.length?Q0(se,qe):null;Te||G.addKeys(se),(Te||be)&&Hx(X,x,Te,be)}else if(se){var xe={from:(U=se.lower)!==null&&U!==void 0?U:l.MIN_KEY,to:(Y=se.upper)!==null&&Y!==void 0?Y:l.MAX_KEY};G.add(xe),P.add(xe)}else P.add(d),G.add(d),x.indexes.forEach(function(Ne){return X(Ne.name).add(d)});return m.mutate(M).then(function(Ne){return se&&(M.type==="add"||M.type==="put")&&(P.addKeys(Ne.results),R&&R.forEach(function(_e){for(var on=M.values.map(function(at){return _e.extractKey(at)}),Ee=_e.keyPath.findIndex(function(at){return at===T.keyPath}),An=0,kt=Ne.results.length;An<kt;++An)on[An][Ee]=Ne.results[An];X(_e.name).addKeys(on)})),L.mutatedParts=$o(L.mutatedParts||{},W),Ne})}}),k=function(M){var U,Y,L=M.query,W=L.index,X=L.range;return[W,new Zn((U=X.lower)!==null&&U!==void 0?U:l.MIN_KEY,(Y=X.upper)!==null&&Y!==void 0?Y:l.MAX_KEY)]},Q={get:function(M){return[T,new Zn(M.key)]},getMany:function(M){return[T,new Zn().addKeys(M.keys)]},count:k,query:k,openCursor:k};return c(Q).forEach(function(M){H[M]=function(U){var Y=we.subscr,L=!!Y,W=Z0(we,m)&&X0(M,U),X=W?U.obsSet={}:Y;if(L){var P=function(Te){var xe="idb://".concat(s,"/").concat(f,"/").concat(Te);return X[xe]||(X[xe]=new Zn)},G=P(""),ue=P(":dels"),le=Q[M](U),se=le[0],be=le[1];if(M==="query"&&se.isPrimaryKey&&!U.values?ue.add(be):P(se.name||"").add(be),!se.isPrimaryKey)if(M==="count")ue.add(d);else{var qe=M==="query"&&O&&U.values&&m.query(r(r({},U),{values:!1}));return m[M].apply(this,arguments).then(function(Te){if(M==="query"){if(O&&U.values)return qe.then(function(on){var Ee=on.result;return G.addKeys(Ee),Te});var xe=U.values?Te.result.map(N):Te.result;U.values?G.addKeys(xe):ue.addKeys(xe)}else if(M==="openCursor"){var Ne=Te,_e=U.values;return Ne&&Object.create(Ne,{key:{get:function(){return ue.addKey(Ne.primaryKey),Ne.key}},primaryKey:{get:function(){var on=Ne.primaryKey;return ue.addKey(on),on}},value:{get:function(){return _e&&G.addKey(Ne.primaryKey),Ne.value}}})}return Te})}}return m[M].apply(this,arguments)}}),H}})}};function Hx(l,s,d,f){function m(x){var T=l(x.name||"");function C(O){return O!=null?x.extractKey(O):null}var N=function(O){return x.multiEntry&&h(O)?O.forEach(function(R){return T.addKey(R)}):T.addKey(O)};(d||f).forEach(function(O,R){var H=d&&C(d[R]),k=f&&C(f[R]);Pe(H,k)!==0&&(H!=null&&N(H),k!=null&&N(k))})}s.indexes.forEach(m)}function F0(l,s,d){if(d.numFailures===0)return s;if(s.type==="deleteRange")return null;var f=s.keys?s.keys.length:"values"in s&&s.values?s.values.length:1;if(d.numFailures===f)return null;var m=r({},s);return h(m.keys)&&(m.keys=m.keys.filter(function(x,T){return!(T in d.failures)})),"values"in m&&h(m.values)&&(m.values=m.values.filter(function(x,T){return!(T in d.failures)})),m}function kx(l,s){return s.lower===void 0?!0:s.lowerOpen?Pe(l,s.lower)>0:Pe(l,s.lower)>=0}function Lx(l,s){return s.upper===void 0?!0:s.upperOpen?Pe(l,s.upper)<0:Pe(l,s.upper)<=0}function Ld(l,s){return kx(l,s)&&Lx(l,s)}function W0(l,s,d,f,m,x){if(!d||d.length===0)return l;var T=s.query.index,C=T.multiEntry,N=s.query.range,O=f.schema.primaryKey,R=O.extractKey,H=T.extractKey,k=(T.lowLevelIndex||T).extractKey,Q=d.reduce(function(U,Y){var L=U,W=[];if(Y.type==="add"||Y.type==="put")for(var X=new Zn,P=Y.values.length-1;P>=0;--P){var G=Y.values[P],ue=R(G);if(!X.hasKey(ue)){var le=H(G);(C&&h(le)?le.some(function(xe){return Ld(xe,N)}):Ld(le,N))&&(X.addKey(ue),W.push(G))}}switch(Y.type){case"add":{var se=new Zn().addKeys(s.values?U.map(function(xe){return R(xe)}):U);L=U.concat(s.values?W.filter(function(xe){var Ne=R(xe);return se.hasKey(Ne)?!1:(se.addKey(Ne),!0)}):W.map(function(xe){return R(xe)}).filter(function(xe){return se.hasKey(xe)?!1:(se.addKey(xe),!0)}));break}case"put":{var be=new Zn().addKeys(Y.values.map(function(xe){return R(xe)}));L=U.filter(function(xe){return!be.hasKey(s.values?R(xe):xe)}).concat(s.values?W:W.map(function(xe){return R(xe)}));break}case"delete":var qe=new Zn().addKeys(Y.keys);L=U.filter(function(xe){return!qe.hasKey(s.values?R(xe):xe)});break;case"deleteRange":var Te=Y.range;L=U.filter(function(xe){return!Ld(R(xe),Te)});break}return L},l);if(Q===l)return l;var M=function(U,Y){return Pe(k(U),k(Y))||Pe(R(U),R(Y))};return Q.sort(s.direction==="prev"||s.direction==="prevunique"?function(U,Y){return M(Y,U)}:M),s.limit&&s.limit<1/0&&(Q.length>s.limit?Q.length=s.limit:l.length===s.limit&&Q.length<s.limit&&(m.dirty=!0)),x?Object.freeze(Q):Q}function J0(l,s){return Pe(l.lower,s.lower)===0&&Pe(l.upper,s.upper)===0&&!!l.lowerOpen==!!s.lowerOpen&&!!l.upperOpen==!!s.upperOpen}function Yx(l,s,d,f){if(l===void 0)return s!==void 0?-1:0;if(s===void 0)return 1;var m=Pe(l,s);if(m===0){if(d&&f)return 0;if(d)return 1;if(f)return-1}return m}function qx(l,s,d,f){if(l===void 0)return s!==void 0?1:0;if(s===void 0)return-1;var m=Pe(l,s);if(m===0){if(d&&f)return 0;if(d)return-1;if(f)return 1}return m}function $x(l,s){return Yx(l.lower,s.lower,l.lowerOpen,s.lowerOpen)<=0&&qx(l.upper,s.upper,l.upperOpen,s.upperOpen)>=0}function Px(l,s,d,f){var m,x=Hr["idb://".concat(l,"/").concat(s)];if(!x)return[];var T=x.queries[d];if(!T)return[null,!1,x,null];var C=f.query?f.query.index.name:null,N=T[C||""];if(!N)return[null,!1,x,null];switch(d){case"query":var O=(m=f.direction)!==null&&m!==void 0?m:"next",R=N.find(function(Q){var M;return Q.req.limit===f.limit&&Q.req.values===f.values&&((M=Q.req.direction)!==null&&M!==void 0?M:"next")===O&&J0(Q.req.query.range,f.query.range)});if(R)return[R,!0,x,N];var H=N.find(function(Q){var M,U="limit"in Q.req?Q.req.limit:1/0;return U>=f.limit&&((M=Q.req.direction)!==null&&M!==void 0?M:"next")===O&&(f.values?Q.req.values:!0)&&$x(Q.req.query.range,f.query.range)});return[H,!1,x,N];case"count":var k=N.find(function(Q){return J0(Q.req.query.range,f.query.range)});return[k,!!k,x,N]}}function Kx(l,s,d,f){l.subscribers.add(d),f.addEventListener("abort",function(){l.subscribers.delete(d),l.subscribers.size===0&&Ix(l,s)})}function Ix(l,s){setTimeout(function(){l.subscribers.size===0&&Fe(s,l)},3e3)}var Vx={stack:"dbcore",level:0,name:"Cache",create:function(l){var s=l.schema.name,d=r(r({},l),{transaction:function(f,m,x){var T=l.transaction(f,m,x);if(m==="readwrite"){var C=new AbortController,N=C.signal,O=function(R){return function(){if(C.abort(),m==="readwrite"){for(var H=new Set,k=0,Q=f;k<Q.length;k++){var M=Q[k],U=Hr["idb://".concat(s,"/").concat(M)];if(U){var Y=l.table(M),L=U.optimisticOps.filter(function(_e){return _e.trans===T});if(T._explicit&&R&&T.mutatedParts)for(var W=0,X=Object.values(U.queries.query);W<X.length;W++)for(var P=X[W],G=0,ue=P.slice();G<ue.length;G++){var le=ue[G];Dd(le.obsSet,T.mutatedParts)&&(Fe(P,le),le.subscribers.forEach(function(_e){return H.add(_e)}))}else if(L.length>0){U.optimisticOps=U.optimisticOps.filter(function(_e){return _e.trans!==T});for(var se=0,be=Object.values(U.queries.query);se<be.length;se++)for(var P=be[se],qe=0,Te=P.slice();qe<Te.length;qe++){var le=Te[qe];if(le.res!=null&&T.mutatedParts)if(R&&!le.dirty){var xe=Object.isFrozen(le.res),Ne=W0(le.res,le.req,L,Y,le,xe);le.dirty?(Fe(P,le),le.subscribers.forEach(function(Ee){return H.add(Ee)})):Ne!==le.res&&(le.res=Ne,le.promise=fe.resolve({result:Ne}))}else le.dirty&&Fe(P,le),le.subscribers.forEach(function(Ee){return H.add(Ee)})}}}}H.forEach(function(_e){return _e()})}}};T.addEventListener("abort",O(!1),{signal:N}),T.addEventListener("error",O(!1),{signal:N}),T.addEventListener("complete",O(!0),{signal:N})}return T},table:function(f){var m=l.table(f),x=m.schema.primaryKey,T=r(r({},m),{mutate:function(C){var N=we.trans;if(x.outbound||N.db._options.cache==="disabled"||N.explicit||N.idbtrans.mode!=="readwrite")return m.mutate(C);var O=Hr["idb://".concat(s,"/").concat(f)];if(!O)return m.mutate(C);var R=m.mutate(C);return(C.type==="add"||C.type==="put")&&(C.values.length>=50||kd(x,C).some(function(H){return H==null}))?R.then(function(H){var k=r(r({},C),{values:C.values.map(function(M,U){var Y;if(H.failures[U])return M;var L=!((Y=x.keyPath)===null||Y===void 0)&&Y.includes(".")?de(M):r({},M);return ce(L,x.keyPath,H.results[U]),L})}),Q=F0(O,k,H);O.optimisticOps.push(Q),queueMicrotask(function(){return C.mutatedParts&&Po(C.mutatedParts)})}):(O.optimisticOps.push(C),C.mutatedParts&&Po(C.mutatedParts),R.then(function(H){if(H.numFailures>0){Fe(O.optimisticOps,C);var k=F0(O,C,H);k&&O.optimisticOps.push(k),C.mutatedParts&&Po(C.mutatedParts)}}),R.catch(function(){Fe(O.optimisticOps,C),C.mutatedParts&&Po(C.mutatedParts)})),R},query:function(C){var N;if(!Z0(we,m)||!X0("query",C))return m.query(C);var O=((N=we.trans)===null||N===void 0?void 0:N.db._options.cache)==="immutable",R=we,H=R.requery,k=R.signal,Q=Px(s,f,"query",C),M=Q[0],U=Q[1],Y=Q[2],L=Q[3];if(M&&U)M.obsSet=C.obsSet;else{var W=m.query(C).then(function(X){var P=X.result;if(M&&(M.res=P),O){for(var G=0,ue=P.length;G<ue;++G)Object.freeze(P[G]);Object.freeze(P)}return X}).catch(function(X){return L&&M&&Fe(L,M),Promise.reject(X)});M={obsSet:C.obsSet,promise:W,subscribers:new Set,type:"query",req:C,dirty:!1},L?L.push(M):(L=[M],Y||(Y=Hr["idb://".concat(s,"/").concat(f)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[C.query.index.name||""]=L)}return Kx(M,L,H,k),M.promise.then(function(X){var P=W0(X.result,C,Y==null?void 0:Y.optimisticOps,m,M,O);return{result:O?P:de(P)}})}});return T}});return d}};function Io(l,s){return new Proxy(l,{get:function(d,f,m){return f==="db"?s:Reflect.get(d,f,m)}})}var ja=function(){function l(s,d){var f=this;this._middlewares={},this.verno=0;var m=l.dependencies;this._options=d=r({addons:l.addons,autoOpen:!0,indexedDB:m.indexedDB,IDBKeyRange:m.IDBKeyRange,cache:"cloned",maxConnections:N0},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var x=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var T={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Oe,dbReadyPromise:null,cancelOpen:Oe,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};T.dbReadyPromise=new fe(function(N){T.dbReadyResolve=N}),T.openCanceller=new fe(function(N,O){T.cancelOpen=O}),this._state=T,this.name=s,this.on=Gl(this,"populate","blocked","versionchange","close",{ready:[oe,Oe]}),this.once=function(N,O){var R=function(){for(var H=[],k=0;k<arguments.length;k++)H[k]=arguments[k];f.on(N).unsubscribe(R),O.apply(f,H)};return f.on(N,R)},this.on.ready.subscribe=I(this.on.ready.subscribe,function(N){return function(O,R){l.vip(function(){var H=f._state;if(H.openComplete)H.dbOpenError||fe.resolve().then(O),R&&N(O);else if(H.onReadyBeingFired)H.onReadyBeingFired.push(O),R&&N(O);else{N(O);var k=f;R||N(function Q(){k.on.ready.unsubscribe(O),k.on.ready.unsubscribe(Q)})}})}}),this.Collection=Jb(this),this.Table=Xb(this),this.Transaction=sx(this),this.Version=Tx(this),this.WhereClause=ix(this),this.on("versionchange",function(N){N.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(f.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(f.name,"'. Closing db now to resume the delete request.")),f.close({disableAutoOpen:!1})}),this.on("blocked",function(N){!N.newVersion||N.newVersion<N.oldVersion?console.warn("Dexie.delete('".concat(f.name,"') was blocked")):console.warn("Upgrade '".concat(f.name,"' blocked by other connection holding version ").concat(N.oldVersion/10))}),this._maxKey=Xl(d.IDBKeyRange),this._createTransaction=function(N,O,R,H){return new f.Transaction(N,O,R,f._options.chromeTransactionDurability,H)},this._fireOnBlocked=function(N){f.on("blocked").fire(N),Wl.toArray().filter(function(O){return O.name===f.name&&O!==f&&!O._state.vcFired}).map(function(O){return O.on("versionchange").fire(N)})},this.use(Bx),this.use(Vx),this.use(Ux),this.use(Dx),this.use(Rx);var C=new Proxy(this,{get:function(N,O,R){if(O==="_vip")return!0;if(O==="table")return function(k){return Io(f.table(k),C)};var H=Reflect.get(N,O,R);return H instanceof R0?Io(H,C):O==="tables"?H.map(function(k){return Io(k,C)}):O==="_createTransaction"?function(){var k=H.apply(this,arguments);return Io(k,C)}:H}});this.vip=C,x.forEach(function(N){return N(f)})}return l.prototype.version=function(s){if(isNaN(s)||s<.1)throw new ge.Type("Given version is not a positive number");if(s=Math.round(s*10)/10,this.idbdb||this._state.isBeingOpened)throw new ge.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,s);var d=this._versions,f=d.filter(function(m){return m._cfg.version===s})[0];return f||(f=new this.Version(s),d.push(f),d.sort(mx),f.stores({}),this._state.autoSchema=!1,f)},l.prototype._whenReady=function(s){var d=this;return this.idbdb&&(this._state.openComplete||we.letThrough||this._vip)?s():new fe(function(f,m){if(d._state.openComplete)return m(new ge.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){m(new ge.DatabaseClosed);return}d.open().catch(Oe)}d._state.dbReadyPromise.then(f,m)}).then(s)},l.prototype.use=function(s){var d=s.stack,f=s.create,m=s.level,x=s.name;x&&this.unuse({stack:d,name:x});var T=this._middlewares[d]||(this._middlewares[d]=[]);return T.push({stack:d,create:f,level:m??10,name:x}),T.sort(function(C,N){return C.level-N.level}),this},l.prototype.unuse=function(s){var d=s.stack,f=s.name,m=s.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(x){return m?x.create!==m:f?x.name!==f:!1})),this},l.prototype.open=function(){var s=this;return Mr(Ca,function(){return _x(s)})},l.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var s=this._state;if(Wl.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}s.isBeingOpened||(s.dbReadyPromise=new fe(function(d){s.dbReadyResolve=d}),s.openCanceller=new fe(function(d,f){s.cancelOpen=f}))},l.prototype.close=function(s){var d=s===void 0?{disableAutoOpen:!0}:s,f=d.disableAutoOpen,m=this._state;f?(m.isBeingOpened&&m.cancelOpen(new ge.DatabaseClosed),this._close(),m.autoOpen=!1,m.dbOpenError=new ge.DatabaseClosed):(this._close(),m.autoOpen=this._options.autoOpen||m.isBeingOpened,m.openComplete=!1,m.dbOpenError=null)},l.prototype.delete=function(s){var d=this;s===void 0&&(s={disableAutoOpen:!0});var f=arguments.length>0&&typeof arguments[0]!="object",m=this._state;return new fe(function(x,T){var C=function(){d.close(s);var N=d._deps.indexedDB.deleteDatabase(d.name);N.onsuccess=vn(function(){Nx(d._deps,d.name),x()}),N.onerror=Jt(T),N.onblocked=d._fireOnBlocked};if(f)throw new ge.InvalidArgument("Invalid closeOptions argument to db.delete()");m.isBeingOpened?m.dbReadyPromise.then(C):C()})},l.prototype.backendDB=function(){return this.idbdb},l.prototype.isOpen=function(){return this.idbdb!==null},l.prototype.hasBeenClosed=function(){var s=this._state.dbOpenError;return s&&s.name==="DatabaseClosedError"},l.prototype.hasFailed=function(){return this._state.dbOpenError!==null},l.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(l.prototype,"tables",{get:function(){var s=this;return c(this._allTables).map(function(d){return s._allTables[d]})},enumerable:!1,configurable:!0}),l.prototype.transaction=function(){var s=Ox.apply(this,arguments);return this._transaction.apply(this,s)},l.prototype._transaction=function(s,d,f){var m=this,x=we.trans;(!x||x.db!==this||s.indexOf("!")!==-1)&&(x=null);var T=s.indexOf("?")!==-1;s=s.replace("!","").replace("?","");var C,N;try{if(N=d.map(function(R){var H=R instanceof m.Table?R.name:R;if(typeof H!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return H}),s=="r"||s===vd)C=vd;else if(s=="rw"||s==yd)C=yd;else throw new ge.InvalidArgument("Invalid transaction mode: "+s);if(x){if(x.mode===vd&&C===yd)if(T)x=null;else throw new ge.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");x&&N.forEach(function(R){if(x&&x.storeNames.indexOf(R)===-1)if(T)x=null;else throw new ge.SubTransaction("Table "+R+" not included in parent transaction.")}),T&&x&&!x.active&&(x=null)}}catch(R){return x?x._promise(null,function(H,k){k(R)}):wn(R)}var O=G0.bind(null,this,C,N,x,f);return x?x._promise(C,O,"lock"):we.trans?Mr(we.transless,function(){return m._whenReady(O)}):this._whenReady(O)},l.prototype.table=function(s){if(!g(this._allTables,s))throw new ge.InvalidTable("Table ".concat(s," does not exist"));return this._allTables[s]},l}(),Gx=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",Qx=function(){function l(s){this._subscribe=s}return l.prototype.subscribe=function(s,d,f){return this._subscribe(!s||typeof s=="function"?{next:s,error:d,complete:f}:s)},l.prototype[Gx]=function(){return this},l}(),Vo;try{Vo={indexedDB:o.indexedDB||o.mozIndexedDB||o.webkitIndexedDB||o.msIndexedDB,IDBKeyRange:o.IDBKeyRange||o.webkitIDBKeyRange}}catch{Vo={indexedDB:null,IDBKeyRange:null}}function ep(l){var s=!1,d,f=new Qx(function(m){var x=et(l);function T(L){var W=Ci();try{x&&ji();var X=Va(l,L);return x&&(X=X.finally(Ga)),X}finally{W&&Ni()}}var C=!1,N,O={},R={},H={get closed(){return C},unsubscribe:function(){C||(C=!0,N&&N.abort(),k&&Xa.storagemutated.unsubscribe(U))}};m.start&&m.start(H);var k=!1,Q=function(){return hd(Y)};function M(){return Dd(R,O)}var U=function(L){$o(O,L),M()&&Q()},Y=function(){if(!(C||!Vo.indexedDB)){O={};var L={};N&&N.abort(),N=new AbortController;var W={subscr:L,signal:N.signal,requery:Q,querier:l,trans:null},X=T(W);k||(Xa.storagemutated.subscribe(U),k=!0),Promise.resolve(X).then(function(P){s=!0,d=P,!(C||W.signal.aborted)&&(M()?Q():(R=L,M()?Q():(O={},hd(function(){return!C&&m.next&&m.next(P)}))))},function(P){C||W.signal.aborted||(s=!1,["DatabaseClosedError","AbortError"].includes(P==null?void 0:P.name)||C||hd(function(){C||m.error&&m.error(P)}))})}};return setTimeout(Q,0),H});return f.hasValue=function(){return s},f.getValue=function(){return d},f}var kr=ja;w(kr,r(r({},Ce),{delete:function(l){var s=new kr(l,{addons:[]});return s.delete()},exists:function(l){return new kr(l,{addons:[]}).open().then(function(s){return s.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(l){try{return zx(kr.dependencies).then(l)}catch{return wn(new ge.MissingAPI)}},defineClass:function(){function l(s){p(this,s)}return l},ignoreTransaction:function(l){return we.trans?Mr(we.transless||Ca,l):l()},vip:_d,async:function(l){return function(){try{var s=Ud(l.apply(this,arguments));return!s||typeof s.then!="function"?fe.resolve(s):s}catch(d){return wn(d)}}},spawn:function(l,s,d){try{var f=Ud(l.apply(d,s||[]));return!f||typeof f.then!="function"?fe.resolve(f):f}catch(m){return wn(m)}},currentTransaction:{get:function(){return we.trans||null}},waitFor:function(l,s){var d=fe.resolve(typeof l=="function"?kr.ignoreTransaction(l):l).timeout(s||6e4);return we.trans?we.trans.waitFor(d):d},Promise:fe,debug:{get:function(){return Ue},set:function(l){Ft(l)}},derive:B,extend:p,props:w,override:I,Events:Gl,on:Xa,liveQuery:ep,extendObservabilitySet:$o,getByKeyPath:he,setByKeyPath:ce,delByKeyPath:Ge,shallowClone:De,deepClone:de,getObjectDiff:Hd,cmp:Pe,asap:J,minKey:pd,addons:[],connections:{get:Wl.toArray},errnames:pn,dependencies:Vo,cache:Hr,semVer:z0,version:z0.split(".").map(function(l){return parseInt(l)}).reduce(function(l,s,d){return l+s/Math.pow(10,d*2)})})),kr.maxKey=Xl(kr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Xa(Bo,function(l){if(!Fa){var s;s=new CustomEvent(xd,{detail:l}),Fa=!0,dispatchEvent(s),Fa=!1}}),addEventListener(xd,function(l){var s=l.detail;Fa||Yd(s)}));function Yd(l){var s=Fa;try{Fa=!0,Xa.storagemutated.fire(l),Bd(l,!0)}finally{Fa=s}}var Fa=!1,Wa,qd=function(){};typeof BroadcastChannel<"u"&&(qd=function(){Wa=new BroadcastChannel(xd),Wa.onmessage=function(l){return l.data&&Yd(l.data)}},qd(),typeof Wa.unref=="function"&&Wa.unref(),Xa(Bo,function(l){Fa||Wa.postMessage(l)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(l){if(!ja.disableBfCache&&l.persisted){Ue&&console.debug("Dexie: handling persisted pagehide"),Wa==null||Wa.close();for(var s=0,d=Wl.toArray();s<d.length;s++){var f=d[s];f.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(l){!ja.disableBfCache&&l.persisted&&(Ue&&console.debug("Dexie: handling persisted pageshow"),qd(),Yd({all:new Zn(-1/0,[[]])}))}));function Zx(l){return new Vl({add:l})}function Xx(l){return new Vl({remove:l})}function Fx(l,s){return new Vl({replacePrefix:[l,s]})}fe.rejectionMapper=ve,Ft(Ue);var Wx=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:N0,Dexie:ja,Entity:_0,PropModification:Vl,RangeSet:Zn,add:Zx,cmp:Pe,default:ja,liveQuery:ep,mergeRanges:es,rangesOverlap:P0,remove:Xx,replacePrefix:Fx});return r(ja,Wx,{default:ja}),ja})})(ab);var nz=ab.exports;const Ih=tS(nz),Zv=Symbol.for("Dexie"),zc=globalThis[Zv]||(globalThis[Zv]=Ih);if(Ih.semVer!==zc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Ih.semVer} and ${zc.semVer}`);const{liveQuery:I4,mergeRanges:V4,rangesOverlap:G4,RangeSet:Q4,cmp:Z4,Entity:X4,PropModification:F4,replacePrefix:W4,add:J4,remove:eN,DexieYProvider:nN}=zc;class tz extends zc{constructor(){super("bpc");Ai(this,"plans");Ai(this,"videos");Ai(this,"scriptOverrides");Ai(this,"settings");Ai(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const ze=new tz;function li(){return new Date().toISOString()}function rb(e,n=""){const t=li();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const ib="course-intro",lb=e=>`module:${e}`,Us=e=>`handout:${e}`,Yu="brand-logo",qu=e=>`topic:${e}:doc`,$u=e=>`topic:${e}:video`,Pu=e=>`guide:${e}`,gs=e=>`lesson:${e}:video`,Vh=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function ad(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function ot(e){return ze.videos.get(e)}async function tl(e,n){await ze.videos.put({unitId:e,url:n})}async function ss(e,n){await ze.videos.put({unitId:e,blob:n})}async function mu(e){await ze.videos.delete(e)}async function sb(e){var n;return(n=await ze.scriptOverrides.get(e))==null?void 0:n.markdown}async function az(e,n){await ze.scriptOverrides.put({unitId:e,markdown:n})}async function Xv(e){await ze.scriptOverrides.delete(e)}async function Dl(e){var n;return(n=await ze.settings.get(e))==null?void 0:n.value}async function Cc(e,n){await ze.settings.put({key:e,value:n})}async function Fv(e){await ze.settings.delete(e)}let Gh=Promise.resolve();function mo(e){const n=Gh.then(e,e);return Gh=n.then(()=>{},()=>{}),n}function Nc(){return Gh.then(()=>{})}async function rz(e,n){await mo(async()=>{const a={...await ze.plans.get(e)??rb(e),values:{...n},updatedAt:li()};await ze.plans.put(a)})}async function fa(){return(await ze.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function Ku(e){return ze.plans.get(e)}async function Ef(e,n,t,a={}){const r=ub(),i={...rb(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:li()}:{}};return await mo(()=>ze.plans.put(i)),i}function ob(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function iz(e,n){return mo(async()=>{const t=await ze.plans.get(e.id)??e,a=ub(),r={...t,id:a,createdAt:li(),updatedAt:li(),name:n.name,version:ob(t.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:t.versionFamilyId??t.id,savedAt:li(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await ze.plans.put(r),r})}async function u0(e,n){return mo(async()=>{const t=await ze.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:li()};return await ze.plans.put(a),a})}async function lz(e){await mo(()=>ze.plans.delete(e))}const Wv="savedat-migration-v1",Jv="savedat-strict-v2",sz="2026-12-23T10:06:29Z";async function oz(){if(await Dl(Wv)===void 0){const a=await fa();for(const r of a)r.savedAt===void 0&&await ze.plans.update(r.id,{savedAt:r.updatedAt});await Cc(Wv,"done")}if(await Dl(Jv)===void 0){const a=Date.parse(sz),r=await fa();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await ze.plans.update(i.id,{savedAt:void 0});await Cc(Jv,"done")}const t=await fa();for(const a of t)a.savedAt===void 0&&await ze.plans.delete(a.id)}function uz(){const e={};for(const n of td){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function ub(){return crypto.randomUUID()}const cz="zh",cb="v47";function v(e,n){return e[n]}function db(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))db(n);return Object.freeze(e)}const b=db({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"}},devteam:{pending:{zh:"人數規劃等收入預測確定後顯示",en:"Headcount plan pending on revenue finalization"},yAxis:{zh:"人數",en:"Headcount"},xAxis:{zh:"期別",en:"Period"},groupY1:{zh:"Y1（四季）",en:"Y1 (quarterly)"},sectionMgmt:{zh:"管理層",en:"Management"},sectionStaff:{zh:"專業人員",en:"Professional staff"},colName:{zh:"名稱",en:"Role name"},colSalary:{zh:"月薪",en:"Monthly salary"},colSpan:{zh:"管理幅度",en:"Span of control"},colPct:{zh:"收入%",en:"% of revenue"},colMode:{zh:"人數來源",en:"Headcount source"},modeManual:{zh:"自己填（手動輸入）",en:"Manual input"},modeAuto:{zh:"系統算（系統輸入）",en:"System input"},legendMS:{zh:"M = 手動輸入（自己填）　S = 系統輸入（系統算）",en:"M = Manual input · S = System input"},chartMgmt:{zh:"管理層人數",en:"Management Headcount"},chartStaff:{zh:"專業人員人數",en:"Professional Staff Headcount"},incomplete:{zh:"人數規劃不完整：系統算的部分等收入預測確定後顯示",en:"Incomplete Headcount plan pending on revenue finalization"},staffSubtotal:{zh:"專業人員小計",en:"Professional staff subtotal"},strategyTitle:{zh:"發展團隊資源策略",en:"Development Team Resources Strategy"},strategyAsk:{zh:"請用少於 200 字說明你的發展團隊資源策略。",en:"Explain your Development Team Resources Strategy in less than 200 words."},strategyTitleSupport:{zh:"支援服務資源策略",en:"Support & Service Resources Strategy"},strategyAskSupport:{zh:"請用少於 200 字說明你的支援服務資源策略。",en:"Explain your Support & Service Resources Strategy in less than 200 words."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"channel-promise":{zh:"通路",en:"Channel"},"capacity-vs-demand":{zh:"產能",en:"Capacity"},"sales-ramp":{zh:"爬坡",en:"Ramp"},"own-vs-third-party":{zh:"自有通路",en:"Own ch."},"marketing-floor":{zh:"行銷",en:"Mktg"},"store-rent":{zh:"店租",en:"Rent"},"reseller-discount":{zh:"經銷折扣",en:"Discount"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function bs(){return ze.users.toArray()}async function xs(e){return ze.users.get(e)}async function ey(e,n,t,a){return await ze.users.get(e)!==void 0?"exists":(await ze.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}}),"ok")}async function dz(){(await ze.users.toArray()).some(n=>n.role==="admin")||await ze.users.put({username:"Admin",password:"123456",role:"admin"})}async function fz(e,n){await ze.users.update(e,{lang:n})}async function fb(e,n){const t=await xs(e);return t!==void 0&&t.password===n}async function hz(e,n){await ze.users.update(e,{password:n})}async function mz(e,n){await ze.users.update(e,{company:n})}function pz({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=q.useState(""),[i,o]=q.useState(""),[c,h]=q.useState(!1),[p,y]=q.useState(!1);q.useEffect(()=>{let g=!1;return(async()=>(await dz(),g||await bs()))(),()=>{g=!0}},[]);const E=()=>{(async()=>await fb(a.trim(),i)?n(a.trim()):h(!0))()};return u.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[u.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:u.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),u.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:v(b.brand,e)}),u.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:v(b.home.designedBy,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.startup.name,e),u.jsx("input",{"data-su-user":!0,value:a,onChange:g=>{r(g.currentTarget.value),h(!1)},autoComplete:"username",style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.startup.password,e),u.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:g=>{o(g.currentTarget.value),h(!1)},autoComplete:"current-password",onKeyDown:g=>{g.key==="Enter"&&E()},style:{marginTop:2}})]}),c&&u.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:v(b.startup.wrong,e)}),u.jsx("button",{type:"button","data-su-enter":!0,onClick:E,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:v(b.startup.signIn,e)}),u.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>y(g=>!g),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:v(b.startup.forgot,e)}),p&&u.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:v(b.startup.forgotHint,e)})]})}),u.jsxs("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:[u.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:v(b.home.copyright,e)}),u.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280",marginLeft:12},children:cb})]})]})}const hb="bpc.lang";function vz(e=mb()){const n=(e==null?void 0:e.getItem(hb))??"";return n==="zh"||n==="en"?n:cz}function ny(e,n=mb()){try{n==null||n.setItem(hb,e)}catch{}}function mb(){return typeof localStorage>"u"?void 0:localStorage}const po=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援服務資源",en:"Support & Service Resources"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"channel-promise",title:{zh:"通路是承諾",en:"Channel Is a Promise"},lessons:["s2.01-channel-is-a-promise"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"capacity-vs-demand",title:{zh:"產能 vs 需求",en:"Capacity vs Demand"},lessons:["s2.02-capacity-not-demand"],fields:["gtm.stream.1.direct.local.unitsPerHC.q1"]},{id:"sales-ramp",title:{zh:"業務團隊爬坡",en:"Sales Ramp"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.stream.1.direct.local.salesHC.q1","gtm.stream.1.direct.local.salesHC.q2"]},{id:"own-vs-third-party",title:{zh:"自有 vs 第三方通路",en:"Own vs Third-Party Channels"},lessons:["s2.05-own-vs-third-party"],fields:["gtm.stream.1.online.thirdPartyChannels.q1"]},{id:"marketing-floor",title:{zh:"行銷預算地板",en:"Marketing Budget Floor"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]},{id:"store-rent",title:{zh:"店租（只算自有門市）",en:"Store Rent (Own Stores Only)"},lessons:["s2.07-store-rent-only-own"],fields:["gtm.store.rentPerStorePerMonth"]},{id:"reseller-discount",title:{zh:"經銷折扣",en:"Reseller Discount"},lessons:["s2.04-channel-discount"],fields:["product.stream.1.element.mainProduct.resellerDiscount"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],pb="bpc-backup",vb=1;function yz(e){let n="";for(let a=0;a<e.length;a+=32768)n+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(n)}function gz(e){const n=atob(e),t=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)t[a]=n.charCodeAt(a);return t}function bz(e){const n=t=>String(t).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}.json`}async function xz(){const[e,n,t,a,r]=await Promise.all([ze.users.toArray(),ze.plans.toArray(),ze.settings.toArray(),ze.scriptOverrides.toArray(),ze.videos.toArray()]),i={users:e,plans:n,settings:t,scriptOverrides:a,videos:[]};for(const c of r)if(c.blob!==void 0){const h=new Uint8Array(await c.blob.arrayBuffer());i.videos.push({unitId:c.unitId,blobBase64:yz(h),blobType:c.blob.type})}else i.videos.push({unitId:c.unitId,...c.url!==void 0?{url:c.url}:{}});const o={kind:pb,backupVersion:vb,exportedAt:new Date().toISOString(),data:i};return{filename:bz(new Date),json:JSON.stringify(o)}}async function Sz(e){var r,i,o,c;const n=JSON.parse(e);if((n==null?void 0:n.kind)!==pb||typeof n.backupVersion!="number"||n.backupVersion>vb)throw new Error("unsupported-backup");const t=n.data,a=(t.videos??[]).map(h=>{if(h.blobBase64!==void 0){const p=gz(h.blobBase64),y=new Blob([p.buffer],{type:h.blobType??"application/octet-stream"});return{unitId:h.unitId,blob:y}}return{unitId:h.unitId,...h.url!==void 0?{url:h.url}:{}}});return await ze.transaction("rw",ze.users,ze.plans,ze.settings,ze.scriptOverrides,ze.videos,async()=>{await Promise.all([ze.users.clear(),ze.plans.clear(),ze.settings.clear(),ze.scriptOverrides.clear(),ze.videos.clear()]),await Promise.all([ze.users.bulkAdd(t.users),ze.plans.bulkAdd(t.plans),ze.settings.bulkAdd(t.settings),ze.scriptOverrides.bulkAdd(t.scriptOverrides),ze.videos.bulkAdd(a)])}),{users:((r=t.users)==null?void 0:r.length)??0,plans:((i=t.plans)==null?void 0:i.length)??0,settings:((o=t.settings)==null?void 0:o.length)??0,scriptOverrides:((c=t.scriptOverrides)==null?void 0:c.length)??0,videos:a.length}}const wz="@session",yb="bp-session-v1",os=b.handouts.titles,Js=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:os[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:os[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:os[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:os[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:os[4]}];function vo({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),o=(n??"").trim();return o===""?null:u.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&u.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",u.jsx("span",{"data-identity-user":!0,children:o})]})}const Tz=`---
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
`,Ez=`---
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
`,zz=`---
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
`,Cz=`---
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
`,Nz=`---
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
`,jz=`---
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
`,_z=`---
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
`,Oz=`---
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
`,Az=`---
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
`,Dz=`---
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
`,Rz=`---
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
`,Mz=`---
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
`,Bz=`---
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
`,Uz=`---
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
`,Hz=`---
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
`,kz=`---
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
`,Lz=`---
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
`,Yz=`---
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
`,qz=`---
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
`,$z=`---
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
`,Pz=`---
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
`,Kz=`---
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
`,Iz=`---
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
`,Vz=`---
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
`,Gz=`---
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
`,Qz=`---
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
`,Zz=`---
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
`,Xz=`---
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
`;function Fz(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function Iu(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const Qh=/^([^:]+):\s*(.*)$/;function gb(e,n,t){return e[n].text.startsWith("- ")?Jz(e,n,t):Wz(e,n,t)}function Wz(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=Qh.exec(e[r].text);if(!i)break;const o=i[1].trim();if(i[2]!==""){a[o]=Iu(i[2]),r+=1;continue}const c=e[r+1];if(c&&c.indent>t){const[h,p]=gb(e,r+1,c.indent);a[o]=h,r=p}else a[o]="",r+=1}return[a,r]}function Jz(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),o=Qh.exec(i);if(!o){a.push(Iu(i)),r+=1;continue}const c={[o[1].trim()]:Iu(o[2])};r+=1;const h=t+2;for(;r<e.length&&e[r].indent===h&&!e[r].text.startsWith("- ");){const p=Qh.exec(e[r].text);if(!p)break;c[p[1].trim()]=Iu(p[2]),r+=1}a.push(c)}return[a,r]}function eC(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=gb(Fz(n[1]),0,0),a=c=>typeof c=="string"?c:"",r=c=>{const h=c??{};return{zh:a(h.zh),en:a(h.en)}},i=c=>{const h=a(c),p=Number(h);return h!==""&&Number.isFinite(p)?p:0},o=c=>Array.isArray(c)?c.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:o(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const nC=Object.assign({"../../content/s1-product/s1.01-who-pays.mdx":Tz,"../../content/s1-product/s1.02-bundling.mdx":Ez,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":zz,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":Cz,"../../content/s1-product/s1.05-net-realization.mdx":Nz,"../../content/s1-product/s1.06-renewal-math.mdx":jz,"../../content/s1-product/s1.07-renewal-leverage.mdx":_z,"../../content/s1-product/s1.08-rd-investment.mdx":Oz,"../../content/s1-product/s1.09-team-and-span.mdx":Az,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":Dz,"../../content/s1-product/s1.11-opportunity-analysis.mdx":Rz,"../../content/s1-product/s1.12-pricing-model.mdx":Mz,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":Bz,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":Uz,"../../content/s2-gtm/s2.03-sales-ramp.mdx":Hz,"../../content/s2-gtm/s2.04-channel-discount.mdx":kz,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":Lz,"../../content/s2-gtm/s2.06-marketing-floor.mdx":Yz,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":qz,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":$z,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":Pz,"../../content/s3-mgmt/s3.02-span-of-control.mdx":Kz,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":Iz,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":Vz,"../../content/s3-mgmt/s3.05-depreciation.mdx":Gz,"../../content/s3-mgmt/s3.06-discount-rate.mdx":Qz,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":Zz,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":Xz}),Ti=Object.values(nC).map(eC).sort((e,n)=>e.session-n.session||e.order-n.order);function Vu(e){return Ti.filter(n=>n.session===e)}const tC=new Map(Ti.map(e=>[e.id,e.session]));function aC(e,n){const t=e[n];return t==="read"||t==="done"}const jc={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},rC={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function _c(e,n){const t=rC[e];return t?v(t,n):e}const iC=(()=>{const e=new Map;for(const n of Ti)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function lC(e){return iC.get(e)??[]}function bb(e){const n=tC.get(e);if(n!==1&&n!==2&&n!==3)return;const a=Vu(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function sC(e,n){var c;const t=e.fields.length,a=e.fields.filter(h=>n.values[h]!==void 0).length,r=(((c=e.plannedLessons)==null?void 0:c.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(h=>aC(n.progress,h));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function ty(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function ay(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function c0(e,n){const t=e.map(h=>{const p=h.items.map(E=>({item:E,progress:sC(E,n),target:E.lessons.length>0?bb(E.lessons[0]):void 0})),y=p.filter(ay);return{section:h,rows:p,done:y.filter(E=>E.progress.status==="done").length,total:y.length}}),a=t.flatMap(h=>h.rows).filter(ay),r=a.filter(h=>h.progress.status==="done").length,i=a.length,o=i===0?0:Math.round(r/i*100),c=a.find(h=>h.progress.status!=="done"&&h.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:o,next:c}}function ry(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}const xb={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},oC=["kpi","projection","investment","customers","funding"],Mi={...xb,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},us={...xb,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},pu={display:"flex",flexDirection:"column",gap:6,marginTop:6},uC={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function cC({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:o,plansList:c,planOpened:h=!1,onSwitchPlan:p,onDeletePlan:y,onNewPlan:E,onLogout:g,mediaHasVideo:w,mediaHasHandout:S,onPlayVideo:_,onOpenHandout:B,onOpenAdmin:j,isAdmin:z=!1,logoUrl:A,onOpenReport:D,companyName:I,userName:Z,disclaimer:J}){const re=c0(po,{progress:e,values:n}),he=v(b.brand,a),[ce,Ge]=q.useState({}),[De,hn]=q.useState(!1),[Ye,mn]=q.useState(""),[te,ye]=q.useState(""),[F,de]=q.useState(""),[K,ae]=q.useState("0.0"),[Se,Ke]=q.useState(null),[nn,Fe]=q.useState(null),ee=q.useRef(null),tn=()=>{(async()=>{try{const{filename:ne,json:Be}=await xz(),pn=URL.createObjectURL(new Blob([Be],{type:"application/json"})),zn=document.createElement("a");zn.href=pn,zn.download=ne,document.body.appendChild(zn),zn.click(),zn.remove(),URL.revokeObjectURL(pn),Fe(`${v(b.menu.backup.done,a)}：${ne}`)}catch(ne){Fe(`${v(b.menu.backup.failed,a)}：${String(ne)}`)}})()},et=ne=>{(async()=>{try{const Be=await ne.text();if(!window.confirm(v(b.menu.backup.confirm,a)))return;const pn=await Sz(Be);Fe(`${v(b.menu.backup.restored,a)}：${pn.users} ${v(b.menu.backup.accounts,a)} · ${pn.plans} ${v(b.menu.backup.plans,a)}`),window.sessionStorage.removeItem(yb),window.location.reload()}catch(Be){Fe(`${v(b.menu.backup.failed,a)}：${String(Be)}`)}})()},[St,nt]=q.useState(""),[wt,me]=q.useState(!1),pe=ne=>ce[ne]===!0,Me=ne=>{Ge(Be=>({...Be,[ne]:!(Be[ne]??!1)}))};return u.jsxs("div",{className:"shell menu-shell",children:[u.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[u.jsx(vo,{companyName:I,userName:Z,size:16,weight:600,color:"#111827"}),A!==void 0&&u.jsx("img",{"data-brand-logo":!0,src:A,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),u.jsx("span",{className:"header-spacer"}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[v(b.language,a),u.jsxs("select",{id:"menu-lang",value:a,onChange:ne=>r==null?void 0:r(ne.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-logout":!0,onClick:g,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(b.home.logout,a)})]}),u.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":he,children:[re.sections.map(ne=>{const Be=`course:${ne.section.id}`,pn=pe(Be);return u.jsxs("div",{"data-nav-id":Be,"data-nav-expanded":pn?"true":"false",children:[u.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Me(Be),style:Mi,children:[u.jsx("span",{style:{fontWeight:700},children:v(ne.section.title,a)}),u.jsx("span",{"data-section-status":!0,style:{...uC,background:jc[ty(ne.rows)]??"#cbd5e1",color:"#ffffff"},children:_c(ty(ne.rows),a)}),u.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ne.done," / ",ne.total,"）"]})]}),pn&&u.jsx("div",{"data-nav-children":!0,style:pu,children:ne.rows.map(zn=>u.jsx(dC,{row:zn,lang:a,onOpenItem:t},zn.item.id))})]},Be)}),u.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Mi,children:v(b.tools.simulation,a)}),u.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":pe("reporting")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Me("reporting"),style:Mi,children:u.jsx("span",{style:{fontWeight:700},children:v(b.tools.reporting,a)})}),pe("reporting")&&u.jsx("div",{"data-nav-children":!0,style:pu,children:oC.map(ne=>u.jsx("button",{type:"button","data-nav-id":`report:${ne}`,onClick:()=>D==null?void 0:D(ne),style:us,children:v(b.reports[ne],a)},ne))})]}),u.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":pe("videos")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Me("videos"),style:Mi,children:u.jsx("span",{style:{fontWeight:700},children:v(b.downloads.videoHeading,a)})}),pe("videos")&&u.jsxs("div",{"data-nav-children":!0,style:pu,children:[u.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":w!=null&&w.intro?void 0:"true",disabled:!(w!=null&&w.intro),onClick:()=>_==null?void 0:_("course-intro"),style:{...us,opacity:w!=null&&w.intro?1:.55},children:v(b.teaching.videoTemplate,a)}),Js.map((ne,Be)=>{var zn;const pn=((zn=w==null?void 0:w.modules)==null?void 0:zn[ne.id])??!1;return u.jsx("button",{type:"button","data-nav-id":`video:module:${ne.id}`,"data-video-module-slot":ne.id,"data-nav-dim":pn?void 0:"true",disabled:!pn,onClick:()=>_==null?void 0:_(`module:${ne.id}`),style:{...us,opacity:pn?1:.55},children:v(b.downloads.videoSlot,a).replace("{n}",String(Be+1))},ne.id)})]})]}),u.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":pe("scripts")?"true":"false",children:[u.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Me("scripts"),style:Mi,children:u.jsx("span",{style:{fontWeight:700},children:v(b.downloads.scriptHeading,a)})}),pe("scripts")&&u.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:pu,children:Js.map((ne,Be)=>S!=null&&S[ne.id]?u.jsxs("button",{type:"button","data-handout-override":ne.id,onClick:()=>B==null?void 0:B(ne.id),style:{...us},children:[Be+1,". ",v(ne.title,a)]},ne.id):u.jsxs("a",{"data-handout-id":ne.id,href:`./handouts/${ne.file}`,download:!0,style:{...us,textDecoration:"none"},children:[Be+1,". ",v(ne.title,a)]},ne.id))})]}),z&&u.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>j==null?void 0:j(),style:Mi,children:v(b.admin.entry,a)})]}),u.jsxs("main",{className:"shell-main menu-main",children:[u.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:u.jsx("h1",{style:{margin:0},children:he})}),u.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:v(b.home.designedBy,a)}),o!==void 0&&u.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[u.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:o.name!==""?o.name:v(b.reporting.notFilled,a)}),u.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[v(b.version.label,a)," ",o.version??"—"]}),o.updatedAt!==void 0&&u.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[v(b.version.loaded,a)," ",ry(o.updatedAt)]}),u.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[v(b.home.totalProgress,a)," ",re.overallPct,"%"]})]}),c!==void 0&&u.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":v(b.version.plansHeading,a),children:[u.jsx("h2",{style:{fontSize:16},children:v(b.version.plansHeading,a)}),u.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[u.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[u.jsx("span",{children:v(b.version.nameCol,a)}),u.jsx("span",{children:v(b.version.usage,a)}),u.jsx("span",{children:v(b.version.completedBy,a)}),u.jsx("span",{children:v(b.version.label,a)}),u.jsx("span",{children:v(b.version.lastUsed,a)}),u.jsx("span",{})]}),c.map(ne=>u.jsxs("div",{"data-plan-row":!0,"data-plan-current":ne.id===(o==null?void 0:o.id)?"true":void 0,"data-plan-highlight":h&&ne.id===(o==null?void 0:o.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:h&&ne.id===(o==null?void 0:o.id)?"#ecfdf5":"#ffffff",boxShadow:h&&ne.id===(o==null?void 0:o.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[u.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:h&&ne.id===(o==null?void 0:o.id)?700:void 0},children:[ne.name!==""?ne.name:v(b.reporting.notFilled,a),ne.id===(o==null?void 0:o.id)&&u.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:v(b.version.current,a)})]}),u.jsx("span",{"data-plan-usage":!0,children:ne.versionNote!==void 0&&ne.versionNote!==""?ne.versionNote:v(b.reporting.notFilled,a)}),u.jsx("span",{"data-plan-completedby":!0,children:ne.preparedByName!==void 0&&ne.preparedByName!==""?ne.preparedByName:v(b.reporting.notFilled,a)}),u.jsx("span",{"data-plan-cell-version":!0,children:ne.version??"—"}),u.jsx("span",{"data-plan-lastused":!0,children:ne.updatedAt!==void 0?ry(ne.updatedAt):"—"}),u.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[u.jsx("button",{type:"button","data-plan-open":ne.id,"aria-label":v(b.version.open,a),title:v(b.version.open,a),onClick:()=>p==null?void 0:p(ne.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:u.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:u.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),u.jsx("button",{type:"button","data-plan-delete":ne.id,"aria-label":v(b.version.delete,a),title:v(b.version.delete,a),onClick:()=>{Ke(ne),nt(""),me(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:u.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[u.jsx("path",{d:"M3 6h18"}),u.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),u.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),u.jsx("path",{d:"M10 11v6"}),u.jsx("path",{d:"M14 11v6"})]})})]})]},ne.id))]}),Se!==null&&u.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":v(b.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[v(b.version.deleteHeading,a),Se.name!==""?Se.name:v(b.reporting.notFilled,a)]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.startup.password,a),u.jsx("input",{type:"password","data-delete-password":!0,value:St,onChange:ne=>nt(ne.currentTarget.value),style:{marginTop:2}})]}),wt&&u.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:v(b.version.deleteWrong,a)}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-delete-confirm":!0,disabled:St==="",onClick:()=>{(async()=>await(y==null?void 0:y(Se.id,St))?(Ke(null),nt(""),me(!1)):me(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:v(b.version.delete,a)}),u.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ke(null),nt(""),me(!1)},style:{fontSize:12,padding:"4px 10px"},children:v(b.version.cancel,a)})]})]}),u.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{hn(!0),mn(""),ye(""),de(""),ae("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:v(b.version.newPlan,a)}),De&&u.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":v(b.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.planName,a),u.jsx("input",{"data-newplan-name":!0,value:Ye,onChange:ne=>mn(ne.currentTarget.value),placeholder:v(b.version.planName,a),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.usage,a),u.jsx("input",{"data-newplan-usage":!0,value:te,onChange:ne=>ye(ne.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.completedBy,a),u.jsx("input",{"data-newplan-completedby":!0,value:F,onChange:ne=>de(ne.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.label,a),u.jsx("input",{"data-newplan-version":!0,value:K,onChange:ne=>ae(ne.currentTarget.value),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:Ye.trim()==="",onClick:()=>{E==null||E({name:Ye.trim(),usage:te.trim(),completedBy:F.trim(),version:K.trim()!==""?K.trim():"0.0"}),hn(!1),mn(""),ye(""),de(""),ae("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(b.version.create,a)}),u.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{hn(!1),mn(""),ye(""),de(""),ae("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(b.version.cancel,a)})]})]})]}),u.jsxs("p",{style:{marginTop:16},children:[v(b.home.totalProgress,a)," ",u.jsxs("strong",{children:[re.overallPct,"%"]}),v(b.home.doneOf,a).replace("{done}",String(re.overallDone)).replace("{total}",String(re.overallTotal))]}),u.jsx("div",{role:"progressbar","aria-label":v(b.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":re.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:u.jsx("div",{style:{width:`${re.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),u.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[u.jsx("h2",{style:{fontSize:16},children:v(b.disclaimer.heading,a)}),u.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:J??Vh})]})]}),u.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[u.jsx("span",{children:v(b.home.footer,a)}),u.jsx("button",{type:"button","data-backup-export":!0,onClick:tn,style:{fontSize:12,padding:"2px 8px"},children:v(b.menu.backup.export,a)}),u.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var ne;return(ne=ee.current)==null?void 0:ne.click()},style:{fontSize:12,padding:"2px 8px"},children:v(b.menu.backup.import,a)}),u.jsx("input",{ref:ee,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:ne=>{var pn;const Be=(pn=ne.currentTarget.files)==null?void 0:pn[0];ne.currentTarget.value="",Be!==void 0&&et(Be)}}),nn!==null&&u.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:nn}),u.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:v(b.home.copyright,a)}),u.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280"},children:cb})]})]})}function dC({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,o=r.planned||a.reserved===!0||i===void 0,c=r.planned?v(b.menu.planned,n):a.reserved===!0?v(b.menu.reserved,n):r.total>0?v(b.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return u.jsxs("button",{type:"button","data-item-row":!0,disabled:o,"aria-label":`${v(a.title,n)}：${_c(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:o?.55:1},children:[u.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:jc[r.status]??"#cbd5e1",flex:"none"}}),u.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:v(a.title,n)}),c!==""&&u.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:c})]})}const Sb={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},fC={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},Zh={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},zf=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],hC={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function mC(){return Ti.map(e=>({unitId:e.id,title:e.title}))}const iy=mC(),ly=["s1.11-opportunity-analysis","s1.12-pricing-model"],sy=Js.map(e=>e.id);function pC({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[o,c]=q.useState(!1),[h,p]=q.useState(!1),[y,E]=q.useState({}),[g,w]=q.useState(null),[S,_]=q.useState({}),[B,j]=q.useState([]),[z,A]=q.useState(""),[D,I]=q.useState(""),[Z,J]=q.useState(""),[re,he]=q.useState("user"),[ce,Ge]=q.useState(null),[De,hn]=q.useState(null),[Ye,mn]=q.useState(()=>Object.fromEntries(zf.map($=>[$,Zh[$]!==void 0?"default":"none"]))),[te,ye]=q.useState({}),[F,de]=q.useState({}),[K,ae]=q.useState({});q.useEffect(()=>{let $=!1;return(async()=>{p(await ot(Yu)!==void 0),c(!0);const oe={};for(const On of iy){const za=await sb(On.unitId);za!==void 0&&(oe[On.unitId]=za)}$||E(oe);const Ue={};for(const On of sy)Ue[On]=await ot(Us(On))!==void 0;$||_(Ue);const Ft={},Wt={},Pl={};for(const On of zf){const za=await ot(qu(On));Ft[On]=(za==null?void 0:za.url)===""?"cleared":za!==void 0?"uploaded":Zh[On]!==void 0?"default":"none",Wt[On]=await ot($u(On))!==void 0;const xo=await Dl(Pu(On));if(xo!==void 0)try{const sa=JSON.parse(xo);Pl[On]={zh:sa.zh??"",en:sa.en??""}}catch{}}$||(mn(Ft),ye(Wt),de(Pl));const zi={};for(const On of ly)zi[On]=await ot(gs(On))!==void 0;$||ae(zi);const bo=await Dl("disclaimer");$||w(bo??Vh),$||j(await bs())})(),()=>{$=!0}},[]);const Se=()=>{t==null||t()},Ke=($,oe)=>{oe!==""&&(async()=>(await tl($,oe),Se()))()},nn=($,oe)=>{(async()=>(await ss($,oe),Se()))()},Fe=($,oe)=>{(async()=>(oe===""?await Xv($):await az($,oe),E(Ue=>({...Ue,[$]:oe})),Se()))()},ee=$=>{(async()=>(await Xv($),E(oe=>{const Ue={...oe};return delete Ue[$],Ue}),Se()))()},tn=()=>{g===null||g===""||(async()=>(await Cc("disclaimer",g),Se()))()},et=()=>{(async()=>(await Fv("disclaimer"),w(Vh),Se()))()},St=($,oe)=>{(async()=>(await ss(Us($),oe),_(Ue=>({...Ue,[$]:!0})),Se()))()},nt=$=>{(async()=>(await mu(Us($)),_(oe=>({...oe,[$]:!1})),Se()))()},wt=($,oe)=>{(async()=>(await ss(qu($),oe),mn(Ue=>({...Ue,[$]:"uploaded"})),Se()))()},me=$=>{(async()=>(await tl(qu($),""),mn(oe=>({...oe,[$]:"cleared"})),Se()))()},pe=($,oe)=>{(async()=>(await tl($u($),oe),ye(Ue=>({...Ue,[$]:!0})),Se()))()},Me=$=>{(async()=>(await mu($u($)),ye(oe=>({...oe,[$]:!1})),Se()))()},ne=($,oe)=>{oe!==""&&(async()=>(await tl(gs($),oe),ae(Ue=>({...Ue,[$]:!0})),Se()))()},Be=$=>{(async()=>(await mu(gs($)),ae(oe=>({...oe,[$]:!1})),Se()))()},pn=($,oe)=>{(async()=>(await ss(gs($),oe),ae(Ue=>({...Ue,[$]:!0})),Se()))()},zn=$=>{const oe=F[$]??{zh:"",en:""};(async()=>(await Cc(Pu($),JSON.stringify({zh:oe.zh,en:oe.en})),Se()))()},ge=$=>{(async()=>(await Fv(Pu($)),de(oe=>({...oe,[$]:{zh:"",en:""}})),Se()))()},Ei=($,oe)=>{(async()=>(await hz($,oe),Se()))()},ve=()=>{z===""||D===""||(Ge(null),(async()=>{if(await ey(z,D,Z===""?void 0:Z,re==="admin"?"admin":void 0)==="exists"){Ge(v(b.admin.userExists,e));return}j(await bs()),A(""),I(""),J(""),he("user")})())},[Ce,Oe]=q.useState(""),[sn,Ht]=q.useState(""),tt=()=>{Ce===""||sn===""||(hn(null),(async()=>{if(await ey(Ce.trim(),sn,void 0,"admin")==="exists"){hn(v(b.admin.userExists,e));return}j(await bs()),Oe(""),Ht("")})())},Cn=$=>{(async()=>(await ss(Yu,$),p(!0),Se()))()},bn=()=>{(async()=>(await mu(Yu),p(!1),Se()))()},Tt=($,oe)=>{(async()=>(await mz($,oe),j(await bs())))()};return u.jsx("div",{className:"shell",children:u.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[u.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:v(b.admin.title,e)}),u.jsx(vo,{companyName:i,userName:r})]}),u.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.backToMenu,e)}),u.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.logout,e)})]}),o&&u.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[u.jsxs("section",{"data-admin-logo-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.logoHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.logoHint,e)}),u.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[u.jsxs("label",{style:{fontSize:12},children:[v(b.admin.logoUpload,e),u.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:$=>{var Ue;const oe=(Ue=$.currentTarget.files)==null?void 0:Ue[0];oe!==void 0&&Cn(oe),$.currentTarget.value=""},style:{marginLeft:6}})]}),h&&u.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:bn,style:{fontSize:12,padding:"4px 10px"},children:v(b.admin.logoClear,e)})]})]}),u.jsxs("section",{"data-admin-disclaimer-section":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.disclaimerHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.disclaimerHint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[u.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:g??"",onChange:$=>w($.currentTarget.value),style:{fontSize:12}}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:g===null||g==="",onClick:tn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(b.admin.saveDisclaimer,e)}),u.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:et,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(b.admin.resetDisclaimer,e)})]})]})]}),u.jsxs("section",{"data-admin-intro-row":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.courseIntro,e)}),u.jsx(gC,{lang:e,onSaved:Se})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.moduleVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:sy.map(($,oe)=>u.jsx(bC,{handoutId:$,index:oe+1,lang:e,hasPdf:S[$]??!1,onPdf:Ue=>St($,Ue),onClearPdf:()=>nt($),onSaved:Se},$))})]}),u.jsxs("section",{children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.lessonVideos,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:iy.map($=>u.jsx(SC,{lesson:$,lang:e,override:y[$.unitId]??"",onUrl:oe=>Ke($.unitId,oe),onUpload:oe=>nn($.unitId,oe),onSaveOverride:oe=>Fe($.unitId,oe),onClearOverride:()=>ee($.unitId)},$.unitId))})]}),u.jsxs("section",{"data-admin-topics":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.topics.topicsHeading,e)}),u.jsx("p",{className:"hint",children:v(b.admin.topics.topicsHint,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:zf.map($=>u.jsx(vC,{topicId:$,lang:e,docState:Ye[$]??"none",hasVideo:te[$]??!1,guide:F[$]??{zh:"",en:""},onGuide:oe=>de(Ue=>{var Ft,Wt;return{...Ue,[$]:{zh:((Ft=Ue[$])==null?void 0:Ft.zh)??"",en:((Wt=Ue[$])==null?void 0:Wt.en)??"",...oe}}}),onDoc:oe=>wt($,oe),onClearDoc:()=>me($),onVideo:oe=>pe($,oe),onClearVideo:()=>Me($),onSaveGuide:()=>zn($),onResetGuide:()=>ge($)},$))})]}),u.jsxs("section",{"data-admin-lessons":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.lessonsHeading,e)}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:ly.map($=>u.jsx(yC,{unitId:$,lang:e,hasVideo:K[$]??!1,onUrl:oe=>ne($,oe),onClear:()=>Be($),onUpload:oe=>pn($,oe)},$))})]}),u.jsxs("section",{"data-admin-users":!0,children:[u.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.usersHeading,e)}),u.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.usersHint,e)}),u.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.userResetHint,e)}),u.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[u.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[v(b.admin.userNewName,e),u.jsx("input",{"data-admin-user-new-name":!0,value:z,placeholder:v(b.admin.userNewName,e),onChange:$=>A($.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[v(b.admin.userNewPassword,e),u.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:D,placeholder:v(b.admin.userNewPassword,e),onChange:$=>I($.currentTarget.value)})]}),u.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[v(b.admin.userNewCompany,e),u.jsx("input",{"data-admin-user-new-company":!0,value:Z,placeholder:v(b.admin.userNewCompany,e),onChange:$=>J($.currentTarget.value)})]}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[u.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:re==="admin",onChange:$=>he($.currentTarget.checked?"admin":"user")}),v(b.admin.roleAdmin,e)]}),u.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:z===""||D==="",onClick:ve,style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.userNewCreate,e)})]}),ce!==null&&u.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),u.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[u.jsx("span",{style:{fontWeight:700},children:v(b.admin.backupHeading,e)}),u.jsx("input",{"data-admin-backup-name":!0,value:Ce,placeholder:v(b.admin.backupId,e),onChange:$=>Oe($.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),u.jsx("input",{"data-admin-backup-password":!0,type:"password",value:sn,placeholder:v(b.admin.backupPassword,e),onChange:$=>Ht($.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:Ce===""||sn==="",onClick:tt,style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.backupCreate,e)})]}),De!==null&&u.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:De}),u.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:B.map($=>u.jsx(xC,{username:$.username,company:$.company??"",role:$.role,lang:e,onReset:Ei,onCompany:Tt},$.username))})]})]})]})})}function vC({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:o,onClearDoc:c,onVideo:h,onClearVideo:p,onSaveGuide:y,onResetGuide:E}){const[g,w]=q.useState(""),S=b.admin.topics;return u.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:v(Sb[e],n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:v(S.docLabel,n)}),t==="default"&&u.jsx("span",{children:v(S.docDefault,n)}),t==="uploaded"&&u.jsx("span",{children:v(S.docUploaded,n)}),t==="cleared"&&u.jsx("span",{children:v(S.docCleared,n)}),u.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:_=>{var j;const B=(j=_.target.files)==null?void 0:j[0];B!==void 0&&o(B),_.target.value=""}}),t!=="none"&&u.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:c,children:v(S.docClear,n)})]}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{children:v(S.videoLabel,n)}),u.jsx("input",{type:"text","data-topic-video-url":e,value:g,placeholder:v(b.admin.videoUrl,n),onChange:_=>w(_.currentTarget.value)}),u.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{g!==""&&(h(g),w(""))},children:v(b.admin.saveUrl,n)}),a&&u.jsx("button",{type:"button","data-topic-video-clear":e,onClick:p,children:v(b.admin.clear,n)})]}),u.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(S.guideLabel,n),u.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:_=>i({zh:_.currentTarget.value})})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(S.guideLabelEn,n),u.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:_=>i({en:_.currentTarget.value})})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-topic-guide-save":e,onClick:y,children:v(S.guideSave,n)}),u.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:E,children:v(S.guideReset,n)})]})]})]})}function yC({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var p;const[o,c]=q.useState(""),h=(p=Ti.find(y=>y.id===e))==null?void 0:p.title;return u.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[u.jsx("strong",{children:h!==void 0?v(h,n):e}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:o,placeholder:v(b.admin.videoUrl,n),onChange:y=>c(y.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{o!==""&&(a(o),c(""))},children:v(b.admin.saveUrl,n)}),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:y=>{var g;const E=(g=y.target.files)==null?void 0:g[0];E!==void 0&&i(E),y.target.value=""}}),t&&u.jsxs(u.Fragment,{children:[u.jsx("span",{children:v(b.admin.topics.docUploaded,n)}),u.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:v(b.admin.clear,n)})]})]})]})}function gC({lang:e,onSaved:n}){const[t,a]=q.useState("");return u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[v(b.admin.videoUrl,e),u.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),u.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await tl(ib,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:v(b.admin.saveUrl,e)})]})}function bC({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:o}){const[c,h]=q.useState("");return u.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsxs("span",{style:{flex:"none"},children:[n,". ",v(b.downloads.videoSlot,t).replace("{n}",String(n))]}),u.jsx("input",{"data-admin-module-url":e,value:c,placeholder:v(b.admin.videoUrl,t),onChange:p=>h(p.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),u.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{c!==""&&(async()=>(await tl(lb(e),c),h(""),o()))()},style:{fontSize:12,padding:"4px 10px"},children:v(b.admin.saveUrl,t)}),u.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[v(b.admin.uploadPdf,t),u.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:p=>{var E;const y=(E=p.currentTarget.files)==null?void 0:E[0];y!==void 0&&r(y)}})]}),a&&u.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.clear,t)})]})}function xC({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[o,c]=q.useState(""),[h,p]=q.useState(n);return u.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[u.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&u.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:v(b.admin.roleAdmin,a)}),u.jsx("input",{"data-admin-user-company":e,value:h,placeholder:v(b.admin.userNewCompany,a),onChange:y=>p(y.currentTarget.value),onBlur:()=>i(e,h),style:{flex:"1 1 160px",minWidth:160}}),u.jsx("input",{type:"password","data-admin-user-password":e,value:o,placeholder:v(b.admin.newPassword,a),onChange:y=>c(y.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-user-reset":e,disabled:o==="",onClick:()=>{r(e,o),c("")},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.resetPassword,a)})]})}function SC({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:o}){const[c,h]=q.useState(""),[p,y]=q.useState(null),E=p??t,g=p!==null&&p!==t;return u.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[u.jsx("strong",{style:{fontSize:12},children:v(e.title,n)}),u.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[u.jsx("span",{style:{flex:"none"},children:v(b.admin.videoUrl,n)}),u.jsx("input",{"data-admin-lesson-url":e.unitId,value:c,onChange:w=>h(w.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),u.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{c!==""&&(a(c),h(""))},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.saveUrl,n)}),u.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[v(b.admin.upload,n),u.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:w=>{var _;const S=(_=w.currentTarget.files)==null?void 0:_[0];S!==void 0&&r(S)}})]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[v(b.admin.scriptOverride,n),u.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:v(b.admin.overrideHint,n)}),u.jsx("textarea",{"data-admin-override":e.unitId,value:E,rows:3,onChange:w=>y(w.currentTarget.value),style:{fontSize:12}})]}),u.jsxs("div",{style:{display:"flex",gap:6},children:[u.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!g,onClick:()=>{i(E),y(null)},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.saveOverride,n)}),t!==""&&u.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{o(),y(null)},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.clear,n)})]})]})}const wC="modulepreload",TC=function(e,n){return new URL(e,n).href},oy={},EC=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const o=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),h=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(t.map(p=>{if(p=TC(p,a),p in oy)return;oy[p]=!0;const y=p.endsWith(".css"),E=y?'[rel="stylesheet"]':"";if(!!a)for(let S=o.length-1;S>=0;S--){const _=o[S];if(_.href===p&&(!y||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${E}`))return;const w=document.createElement("link");if(w.rel=y?"stylesheet":wC,y||(w.as="script"),w.crossOrigin="",w.href=p,h&&w.setAttribute("nonce",h),document.head.appendChild(w),y)return new Promise((S,_)=>{w.addEventListener("load",S),w.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${p}`)))})}))}function i(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return r.then(o=>{for(const c of o||[])c.status==="rejected"&&i(c.reason);return n().catch(i)})},zC=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),CC=async e=>(await EC(()=>import("./engine-BLK2y6gx.js"),[],import.meta.url)).runProjection(e);function NC(e=zC,n=CC){let t=null,a=!1,r=!1,i=0,o=0;const c=new Map,h=w=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${w}); falling back to main-thread computation. The UI may stall on large projections.`))},p=w=>{a=!0,h(w)},y=()=>{if(a)return null;if(t!==null)return t;try{const w=e();return w.onmessage=S=>{const _=S.data;if(typeof(_==null?void 0:_.id)!="number")return;const B=c.get(_.id);B&&(c.delete(_.id),_.ok&&_.result!==void 0?B.resolve(_.result):B.reject(new Error(_.error??"engine.worker: unknown failure")))},w.onerror=S=>{p(typeof S=="object"&&S!==null&&"message"in S?String(S.message):"onerror");const _=[...c.values()];c.clear(),t=null;for(const B of _)B.reject(new Error("engine.worker: worker terminated during computation"))},t=w,w}catch(w){return p(w instanceof Error?w.message:String(w)),null}};return{computeProjection:w=>{const S=++i,B=(async()=>{const j=y();return j!==null?new Promise((z,A)=>{c.set(S,{resolve:z,reject:A}),j.postMessage({id:S,inputs:w})}):n(w)})();return Object.defineProperty(B,"requestId",{value:S,enumerable:!1}),B},terminateWorker(){const w=t;t=null;const S=[...c.values()];c.clear();for(const _ of S)_.reject(new Error("engine.worker: client terminated"));try{w==null||w.terminate()}catch{}},get usingFallback(){return a},tryApply:w=>w<=o?!1:(o=w,!0)}}let Cf=null;function jC(){return Cf===null&&(Cf=NC()),Cf}const _C=250;function OC(e){const n=e.delayMs??_C;let t=null,a=0,r=0,i=!1;const o=()=>{t!==null&&(clearTimeout(t),t=null);const c=++a;r=c,Promise.resolve().then(()=>e.run(c)).then(h=>{!i&&r===c&&e.publish(h,c)},h=>{!i&&r===c&&e.fail(h,c)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(o,n)},flush(){t!==null&&o()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const AC={result:null,loading:!1,error:null};function DC(e,n=jC()){let t=AC;const a=new Set;let r=null;const i=h=>{t=h;for(const p of a)p()},o=n,c=OC({delayMs:e,run:async()=>{const h=r;if(h===null)throw new Error("useProjection: scheduled with no inputs queued");const p=o.computeProjection(h);try{const y=await p;return o.tryApply(p.requestId)?y:null}catch(y){throw i({...t,loading:!1,error:RC(y)}),y}},publish:h=>{i(h===null?{...t,loading:!1}:{result:h,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(h){return a.add(h),()=>a.delete(h)},getSnapshot(){return t},push(h){r=h,t.result===null&&i({...t,loading:!0}),c.schedule()},flush(){c.flush()},dispose(){c.cancel(),a.clear()}}}function RC(e){return e instanceof Error?e.message:String(e)}function d0(e){const n=q.useMemo(()=>DC(),[]);q.useEffect(()=>()=>n.dispose(),[n]);const t=q.useMemo(()=>JSON.stringify(e),[e]);q.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=q.useCallback(i=>n.subscribe(i),[n]),r=q.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function yi({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:o}){const c=[a?r:void 0,o!==void 0?`${String(e)}-hint`:void 0].filter(h=>typeof h=="string").join(" ");return u.jsxs(u.Fragment,{children:[u.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":c===""?void 0:c,children:e}),o!==void 0&&u.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:o})]})}const MC={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},BC={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},UC={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},HC={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function kC({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var o;const i=c=>u.jsx("span",{"data-status-dot":!0,"aria-label":_c(c,a),style:{background:jc[c]??jc.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return u.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[u.jsx("div",{style:{display:"flex"},children:u.jsx("span",{style:HC,children:v(((o=po.find(c=>c.id===e))==null?void 0:o.title)??{zh:"",en:""},a)})}),u.jsx("div",{"data-product-nav-row":!0,style:MC,children:n.map(c=>{const h=c.item.lessons.length>0&&c.item.reserved!==!0?c.target:void 0,p=c.progress.planned||c.item.reserved===!0||h===void 0,y=t!==void 0&&h!==void 0&&h.session===t.session&&h.unitIndex===t.unitIndex;return u.jsxs("button",{type:"button",disabled:p,"aria-current":y?"true":void 0,"aria-label":`${v(c.item.title,a)}：${_c(c.progress.status,a)}`,onClick:()=>{h!==void 0&&r(h)},style:{...BC,...y?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:p?.55:1},children:[i(c.progress.status),u.jsxs("span",{style:UC,children:[v(c.item.title,a),c.item.reserved===!0?u.jsxs("span",{className:"menu-planned",children:[" ",v(b.menu.reserved,a)]}):null]})]},c.item.id)})})]})}function LC(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function YC({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:o,onSaveAs:c,saveError:h,lastSavedAt:p,filledCount:y}){const[E,g]=q.useState(!1),[w,S]=q.useState(!1),[_,B]=q.useState(""),[j,z]=q.useState("minor"),[A,D]=q.useState(""),[I,Z]=q.useState(!1),[J,re]=q.useState(""),[he,ce]=q.useState(""),Ge=((i==null?void 0:i.preparedByName)??"")==="",De=()=>{B(n),z("minor"),D(""),re((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),S(!0)},hn=()=>{if(Ge){re((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),Z(!0);return}o==null||o(),g(!0)},Ye=a?"2px 8px":"4px 10px",mn=a?6:8;return u.jsxs(u.Fragment,{children:[u.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:mn,flexWrap:"wrap",marginTop:a?0:12},children:[u.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:v(b.reporting.notFilled,e)}),u.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[v(b.version.label,e)," ",t??"—"]}),r!==void 0&&u.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[v(b.home.totalProgress,e)," ",r,"%"]}),u.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:mn,flexWrap:"nowrap",flex:"none"},children:[u.jsx("button",{type:"button","data-save-button":!0,onClick:hn,style:{fontSize:12,padding:Ye},children:v(b.version.save,e)}),u.jsx("button",{type:"button","data-saveas-button":!0,onClick:De,style:{fontSize:12,padding:Ye},children:v(b.version.saveAs,e)}),p!=null&&p!==""&&u.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[v(b.version.lastSaved,e)," ",LC(p),y!=null?` · ${String(y)} ${v(b.version.filledUnit,e)}`:""]}),E&&!h&&u.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:v(b.version.saved,e)})]}),h!=null&&h!==""&&u.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[v(b.version.saveFailed,e),"：",h]})]}),w&&u.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":v(b.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.planName,e),u.jsx("input",{"data-saveas-name":!0,value:_,onChange:te=>B(te.currentTarget.value),placeholder:v(b.version.planName,e),style:{marginTop:2}})]}),u.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[u.jsx("legend",{children:v(b.version.revisionKind,e)}),u.jsxs("label",{style:{marginRight:12},children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:j==="minor",onChange:()=>z("minor")})," ",v(b.version.minor,e)]}),u.jsxs("label",{children:[u.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:j==="major",onChange:()=>z("major")})," ",v(b.version.major,e)]})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.note,e),u.jsx("input",{"data-saveas-note":!0,value:A,onChange:te=>D(te.currentTarget.value),placeholder:v(b.version.notePlaceholder,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.reporting.preparedBy,e),u.jsx("input",{"data-saveas-person-name":!0,value:J,onChange:te=>re(te.currentTarget.value),placeholder:v(b.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.planInfo.personTitle,e),u.jsx("input",{"data-saveas-person-title":!0,value:he,onChange:te=>ce(te.currentTarget.value),placeholder:v(b.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("p",{style:{fontSize:12,margin:0},children:[v(b.version.nextVersion,e),":"," ",u.jsx("strong",{"data-saveas-preview":!0,children:ob(t,j)})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{c==null||c({name:_,kind:j,note:A,preparedByName:J,preparedByTitle:he}),S(!1)},style:{fontSize:12,padding:Ye},children:v(b.version.confirm,e)}),u.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>S(!1),style:{fontSize:12,padding:Ye},children:v(b.version.cancel,e)})]})]}),I&&u.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":v(b.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[u.jsx("strong",{style:{fontSize:13},children:v(b.saveinfo.heading,e)}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:v(b.saveinfo.hint,e)}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.reporting.preparedBy,e),u.jsx("input",{"data-saveinfo-person-name":!0,value:J,onChange:te=>re(te.currentTarget.value),placeholder:v(b.reporting.preparedBy,e),style:{marginTop:2}})]}),u.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.planInfo.personTitle,e),u.jsx("input",{"data-saveinfo-person-title":!0,value:he,onChange:te=>ce(te.currentTarget.value),placeholder:v(b.planInfo.personTitle,e),style:{marginTop:2}})]}),u.jsxs("div",{style:{display:"flex",gap:8},children:[u.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{o==null||o({preparedByName:J,preparedByTitle:he}),Z(!1),g(!0)},style:{fontSize:12,padding:Ye},children:v(b.version.confirm,e)}),u.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>Z(!1),style:{fontSize:12,padding:Ye},children:v(b.version.cancel,e)})]})]})]})}const si=1,Ma=3,da="s1.11-opportunity-analysis",Aa="s1.12-pricing-model",uy={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},qC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],wb=["renewalRate"],jr=["mainProduct","service","thirdParty"],Tb=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],$C=[...new Set(Tb.flatMap(e=>[...e.elementFields]))],PC=[...new Set(Tb.flatMap(e=>[...e.streamFields??[]]))];function KC(e){return e.startsWith("product.stream.")}function qt(e){return e!==null&&typeof e=="object"?e:{}}function mt(e){return typeof e=="string"?e:void 0}function IC(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function Oc(){return[{category:"mainProduct"}]}function VC(e){const n=qt(e),t=IC(n.category)?n.category:"mainProduct",a=mt(n.name),r=mt(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function GC(e){const n=[];for(const t of jr){const a=qt(e[t]);if(a.used===!1)continue;const r=mt(a.name),i=mt(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:Oc()}function Nf(e){const n=qt(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(Ma,Math.max(si,n.streamCount)):si,a=qt(n.streamWhy),r={1:"",2:"",3:""};for(const S of["1","2","3"]){const _=mt(a[S]);_!==void 0&&(r[S]=_)}const i=qt(n.elements),o=["1","2","3"].some(S=>i[S]!==void 0),h=jr.some(S=>i[S]!==void 0)&&!o?GC(i):void 0,p={};for(const S of["1","2","3"]){const _=i[S];if(Array.isArray(_)){const B=_.slice(0,Ma).map(VC);p[S]=B.length>0?B:Oc()}else h!==void 0?p[S]=h.map(B=>({...B})):p[S]=Oc()}const y=qt(n.pricingWhy);let E;for(const S of["1","2","3"]){const _=qt(y[S]),B={};for(const j of jr){const z=qt(_[j]),A=mt(z.positioning),D=mt(z.priceWhy)??A,I=mt(z.changeStrategy),Z=mt(z.marginWhy),J=mt(z.channelWhy),re=mt(z.modelWhy);D===void 0&&I===void 0&&Z===void 0&&J===void 0&&re===void 0||(B[j]={...D!==void 0?{priceWhy:D}:{},...I!==void 0?{changeStrategy:I}:{},...Z!==void 0?{marginWhy:Z}:{},...J!==void 0?{channelWhy:J}:{},...re!==void 0?{modelWhy:re}:{}})}Object.keys(B).length>0&&(E={...E??{},[S]:B})}const g=qt(n.pricingWhyRs);let w;for(const S of["1","2","3"]){const _=Number(S),B=QC({elements:p},_),j=qt(y[S]),z=Z=>{for(const J of B){const re=mt(qt(j[J])[Z]);if(re!==void 0&&re.trim()!=="")return re}},A=qt(g[S]),D=mt(A.priceWhy)??z("priceWhy"),I=mt(A.changeStrategy)??z("changeStrategy");(D!==void 0||I!==void 0)&&(w={...w??{},[S]:{...D!==void 0?{priceWhy:D}:{},...I!==void 0?{changeStrategy:I}:{}}})}return{streamCount:t,streamWhy:r,elements:p,...E!==void 0?{pricingWhy:E}:{},...w!==void 0?{pricingWhyRs:w}:{}}}function $l(e,n){return e.elements[String(n)]??Oc()}function QC(e,n){const t=[];for(const a of $l(e,n))t.includes(a.category)||t.push(a.category);return t}function yo(e,n){return $l(e,n).map((t,a)=>jr[Math.min(a,jr.length-1)])}function ZC(e,n){const t=Math.min(Ma,Math.max(si,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(o=>o.category)),i=jr.find(o=>!r.has(o))??"mainProduct";a.push({category:i})}return a}function XC(e,n,t){const a=$l(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=yo(n,e);if(r.length===0)return!1;for(const i of PC){const o=`product.stream.${String(e)}.${i}`;if(t[o]===void 0)return!1}for(const i of r)for(const o of $C){const c=`product.stream.${String(e)}.element.${i}.${o}`;if(t[c]===void 0)return!1}return!0}function Eb(e){const[n,t]=q.useState(()=>Nf(void 0)),[a,r]=q.useState(!0),[i,o]=q.useState(null);q.useEffect(()=>{let h=!0;return r(!0),Nc().then(()=>Ku(e)).then(p=>{h&&(t(Nf(p==null?void 0:p.bundling)),r(!1),o(null))}).catch(p=>{h&&(r(!1),o(p instanceof Error?p.message:String(p)))}),()=>{h=!1}},[e]);const c=q.useCallback(h=>{const p=Nf(h);t(p),u0(e,{bundling:p}).then(()=>o(null)).catch(y=>o(y instanceof Error?y.message:String(y)))},[e]);return{bundling:n,loading:a,error:i,update:c}}function Ac({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return u.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const cy=e=>{let n;const t=new Set,a=(p,y)=>{const E=typeof p=="function"?p(n):p;if(!Object.is(E,n)){const g=n;n=y??(typeof E!="object"||E===null)?E:Object.assign({},n,E),t.forEach(w=>w(n,g))}},r=()=>n,c={setState:a,getState:r,getInitialState:()=>h,subscribe:p=>(t.add(p),()=>t.delete(p))},h=n=e(a,r,c);return c},FC=e=>e?cy(e):cy;function WC(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function Gu(e){return WC(e.values,e.saved)}function JC(e){return FC()((t,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},o=()=>{i(),r=setTimeout(()=>{r=null;const c=a();!c.loading&&Gu(c)&&c.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(c,h){const p={...a().values,[c]:h};t({values:p}),o()},reset(c){const{values:h,saved:p}=a();if(!(c in h))return;const y={...h};c in p?y[c]=p[c]:delete y[c],t({values:y})},async load(){try{await Nc();const c=await ze.plans.get(e),h={...(c==null?void 0:c.values)??{}},p={...h,...a().values};t({values:p,saved:h,loading:!1,error:null,lastSavedAt:(c==null?void 0:c.updatedAt)??null})}catch(c){t({loading:!1,error:c instanceof Error?c.message:String(c)})}},async save(){const{planId:c,loading:h}=a();if(!h){i();try{let p=0;for(;Gu(a())&&p<50;){const y=a().values;await rz(c,y),t({saved:{...y},error:null,lastSavedAt:new Date().toISOString()}),p+=1}}catch(p){throw t({error:p instanceof Error?p.message:String(p)}),p}}},flushPending(){i();const c=a();!c.loading&&Gu(c)&&c.save().catch(()=>{})}}})}function e5(e){const n=q.useMemo(()=>JC(e),[e]);q.useEffect(()=>{n.getState().load()},[n]);const t=q.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,flushPending:n.getState().flushPending,dirty:Gu(t),loading:t.loading,error:t.error,lastSavedAt:t.lastSavedAt}}function n5({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:o,maxLabel:c,disabled:h=!1}){return u.jsxs("div",{className:"slider-row",children:[u.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:h,onChange:p=>i(Number(p.currentTarget.value)),"aria-valuetext":String(r)}),u.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[o,u.jsx("span",{className:"slider-bounds-sep",children:" → "}),c]})]})}function t5(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return a5(a/100);default:return 1}}function a5(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Rl(e){e.currentTarget.select()}const r5=[1,3,6,12,24];function zb(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function i5(e,n){return zb(e)?`${n}-input-term1`:`${n}-input`}function Xh({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,noSlider:o=!1,dense:c=!1}){const h=q.useId(),p=i5(e,h),y=`${h}-hint`,E=`${h}-error`,g=a.filter(j=>j.level==="error"),w=a.filter(j=>j.level==="warning"),[S,_]=e.validRange??[void 0,void 0],B=S!==void 0&&_!==void 0&&typeof n=="number";return u.jsxs("div",{"data-driver-id":e.id,className:["field",c?"field-dense":"",g.length>0?"field-error":""].filter(Boolean).join(" "),children:[u.jsx("div",{className:"field-head",children:u.jsx("label",{className:"field-label",htmlFor:p,children:i??v(e.label,t)})}),u.jsx("p",{className:"field-question",children:v(e.question,t)}),u.jsx(l5,{driver:e,inputId:p,uid:h,value:n,lang:t,onChange:r,describedBy:[S!==void 0?y:"",g.length>0?E:""].filter(Boolean).join(" ")}),B&&!o&&u.jsx(n5,{id:`${h}-slider`,min:S,max:_,step:t5(e.unit,S,_),value:typeof n=="number"?n:S,onChange:r,minLabel:al(S,e,t),maxLabel:al(_,e,t)}),S!==void 0&&_!==void 0&&u.jsxs("p",{id:y,className:"hint",children:[v(b.form.range,t),": ",al(S,e,t)," –"," ",al(_,e,t)]}),u.jsxs("div",{id:E,className:"field-messages",role:"status","aria-live":"polite",children:[g.map(j=>u.jsx("p",{className:"msg-error",children:v(j.message,t)},j.ruleId)),w.map(j=>u.jsx("p",{className:"msg-warning",children:v(j.message,t)},j.ruleId))]})]})}function l5({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){var c,h,p,y;if(zb(e))return u.jsx(s5,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o});switch(e.unit){case"enum":return u.jsx("select",{id:n,value:String(a),"aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.value),children:(e.enumValues??[]).map(E=>u.jsx("option",{value:E,children:E},E))});case"boolean":return u.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.checked)});case"text":return u.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.value)});default:{if(e.unit==="percent"){const E=typeof a=="number"?a:Number.NaN,g=Number.isFinite(E)?String(Math.round(E*1e8)/1e6):"",w=S=>S===void 0?void 0:Math.round(S*1e8)/1e6;return u.jsxs("span",{className:"pct-input",children:[u.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Rl,value:g,min:w((c=e.validRange)==null?void 0:c[0]),max:w((h=e.validRange)==null?void 0:h[1]),step:1,"aria-describedby":o||void 0,onChange:S=>{const _=S.currentTarget.valueAsNumber;i(Number.isNaN(_)?_:_/100)}}),u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return u.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Rl,value:typeof a=="number"?a:"",min:(p=e.validRange)==null?void 0:p[0],max:(y=e.validRange)==null?void 0:y[1],step:e.unit==="ratio"?.01:1,"aria-describedby":o||void 0,onChange:E=>i(E.currentTarget.valueAsNumber)})}}}function s5({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:o}){const[c,h]=e.validRange??[1,60],p=typeof a=="number"?a:Number(a),y=Number.isFinite(p)?p:c,E=r5.filter(z=>z>=c&&z<=h),g=E.includes(y),w=`${t}-term`,S=`${t}-term-other`,[_,B]=q.useState(!1),j=_||!g;return u.jsxs("div",{className:"term-control",children:[u.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":v(e.label,r),children:E.map((z,A)=>u.jsxs("label",{className:"term-choice",htmlFor:A===0?n:`${t}-term${z}`,children:[u.jsx("input",{id:A===0?n:`${t}-term${z}`,type:"radio",name:w,value:z,checked:!j&&y===z,onChange:()=>{B(!1),i(z)}}),u.jsx("span",{className:"term-choice-text",children:z})]},z))}),u.jsxs("div",{className:"term-escape",children:[u.jsxs("label",{className:"term-escape-label",htmlFor:S,children:[u.jsx("input",{id:S,type:"radio",name:w,checked:j,onChange:()=>B(!0)}),u.jsx("span",{children:v(b.form.other,r)})]}),u.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:Rl,min:c,max:h,step:1,value:j?y:"",disabled:!j,"aria-label":`${v(b.form.other,r)} — ${v(b.form.range,r)} ${c}–${h}`,"aria-describedby":o||void 0,onChange:z=>i(z.currentTarget.valueAsNumber)}),u.jsx("span",{className:"hint","aria-hidden":"true",children:v(b.form.monthsSuffix,r)})]})]})}function al(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function cs(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const o=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(u.jsx("code",{className:"md-code",children:r.slice(1,-1)},o));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(u.jsx("strong",{children:r.slice(2,-2)},o));return}r!==""&&t.push(r)}),t}function dy(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function o5(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function u5({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const o=/^(#{1,6})\s+(.*)$/.exec(i);if(o!==null){const p=Math.min(o[1].length+1,6),y=`h-${String(a)}`,E=cs(o[2],y);t.push(p===2?u.jsx("h3",{children:E},y):p===3?u.jsx("h4",{children:E},y):u.jsx("h5",{children:E},y)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&o5(n[a+1].trim())){const p=dy(i);a+=2;const y=[];for(;a<n.length&&n[a].trim().startsWith("|");)y.push(dy(n[a].trim())),a+=1;const E=`t-${String(a)}`;t.push(u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsx("tr",{children:p.map((g,w)=>u.jsx("th",{scope:"col",children:cs(g,`${E}-h${String(w)}`)},`${E}-h${String(w)}`))})}),u.jsx("tbody",{children:y.map((g,w)=>u.jsx("tr",{children:g.map((S,_)=>u.jsx("td",{children:cs(S,`${E}-r${String(w)}c${String(_)}`)},`${E}-r${String(w)}c${String(_)}`))},`${E}-r${String(w)}`))})]})},E));continue}if(/^[-*]\s+/.test(i)){const p=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)p.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const y=`l-${String(a)}`;t.push(u.jsx("ul",{children:p.map((E,g)=>u.jsx("li",{children:cs(E,`${y}-${String(g)}`)},`${y}-${String(g)}`))},y));continue}const c=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)c.push(n[a].trim()),a+=1;const h=`p-${String(a)}`;t.push(u.jsx("p",{children:cs(c.join(" "),h)},h))}return u.jsx("div",{className:"prose",children:t})}function Cb({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=q.useState(!1),[o,c]=q.useState({}),[h,p]=q.useState({});return q.useEffect(()=>{if(!r){c({}),p({});return}let y=!1;return(async()=>{const E={},g={};for(const w of e){const S=await sb(w.id);S!==void 0&&(E[w.id]=S);const _=await ot(w.id);_!==void 0&&(g[w.id]=_)}y||(c(E),p(g))})(),()=>{y=!0}},[r,e.map(y=>y.id).join("|")]),q.useEffect(()=>{if(!r)return;const y=E=>{E.key==="Escape"&&i(!1)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[r]),e.length===0?null:u.jsxs("span",{className:"lesson-balloon",children:[u.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(y=>!y),children:v(b.teaching.button,t)}),r&&u.jsxs("div",{role:"dialog","aria-label":v(b.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[u.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":v(b.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:v(b.teaching.closeGlyph,t)}),e.map(y=>{const E=n[y.id]??"todo";return u.jsxs("section",{"data-lesson-id":y.id,children:[u.jsx("h3",{children:v(y.title,t)}),u.jsxs("p",{className:"hint",children:[y.runtimeMinutes," ",v(b.unit.runtime,t)," ·"," ",v(b.unit.outcome,t)]}),u.jsx("p",{children:v(y.learningOutcome,t)}),u.jsx(u5,{source:o[y.id]??y.body}),u.jsxs("div",{className:"mark-row",children:[u.jsx(yi,{onClick:()=>a(y.id,"read"),children:v(b.unit.markRead,t)}),u.jsx(yi,{onClick:()=>a(y.id,"done"),children:v(b.unit.markDone,t)}),(E==="read"||E==="done")&&u.jsx("span",{className:"hint",children:v(E==="done"?b.unit.done:b.unit.read,t)})]})]},y.id)}),u.jsx("div",{className:"mark-row",children:(()=>{const y=e.map(E=>h[E.id]).find(E=>E!==void 0);return u.jsx("button",{type:"button","data-video-slot":!0,disabled:y===void 0,onClick:()=>{y!==void 0&&ad(y)},children:v(b.teaching.videoSlot,t)})})()})]})]})}function _r(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function Fh(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function c5(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=_r(r.id),o=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;o!==a&&(t.length>0&&n.push(t),t=[],a=o),t.push(r)}return t.length>0&&n.push(t),n}function d5(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function f5(e,n){if(e.length===0)return"";const t=e.map(h=>v(h.label,n));let a=t.reduce((h,p)=>d5(h,p),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const o=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));o>0&&(a=a.slice(0,o));const c=a.lastIndexOf(" ");return c>0&&(a=a.slice(0,c)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function h5({values:e,width:n=96,height:t=28}){const a=e.filter(w=>typeof w=="number"&&Number.isFinite(w));if(a.length===0)return null;const r=Math.min(0,...a),o=Math.max(0,...a)-r||1,c=2,h=t-3,p=h-c,y=h-(0-r)/o*p,E=n/e.length,g=E*.6;return u.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:e.map((w,S)=>{if(typeof w!="number"||!Number.isFinite(w))return null;const _=h-(w-r)/o*p,B=Math.min(_,y),j=Math.abs(y-_);return u.jsx("rect",{x:Number((S*E+(E-g)/2).toFixed(1)),y:Number(B.toFixed(1)),width:Number(g.toFixed(1)),height:Number(j.toFixed(1)),fill:"currentColor"},S)})})}function Nb({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o,teaching:c}){const h=o??f5(e.drivers,a),p=c5(e),y=e.drivers[0].question,E=e.drivers.map(w=>{const S=t==null?void 0:t[w.id];return typeof S=="number"&&Number.isFinite(S)?S:void 0}),g=(c==null?void 0:c.lessonsFor(e.drivers.map(w=>w.id)))??[];return u.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[u.jsxs("div",{className:"field-head",children:[u.jsx("span",{className:"field-label",children:h}),g.length>0&&c!==void 0&&u.jsx(Cb,{lessons:g,progress:c.progress,lang:a,onMark:c.onMark})]}),u.jsx("p",{className:"field-question",children:v(y,a)}),u.jsx(h5,{values:E}),u.jsx("div",{className:"series-cells",children:p.map((w,S)=>{const _=w[0],B=_r(_.id),j=(B==null?void 0:B.kind)==="quarter"?1:(B==null?void 0:B.n)??1;return u.jsxs("div",{className:"series-group",children:[u.jsx("span",{className:"series-year",children:v(b.summary.yearN,a).replace("{n}",String(j))}),u.jsx("div",{className:"series-cells-row",children:w.map(z=>u.jsx(p5,{driver:z,value:n[z.id]??m5(z),lang:a,violations:r.filter(A=>A.driverId===z.id),onChange:A=>i(z.id,A)},z.id))})]},`group-${String(S)}`)})})]})}function m5(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function p5({driver:e,value:n,lang:t,violations:a,onChange:r}){const o=`${q.useId()}-error`,[c,h]=e.validRange??[void 0,void 0],p=a.filter(S=>S.level==="error"),y=a.filter(S=>S.level==="warning"),E=_r(e.id),g=(E==null?void 0:E.kind)==="quarter"?v(b.form.quarterCol,t).replace("{n}",String(E.n)):void 0,w=c!==void 0&&h!==void 0?`${v(b.form.range,t)}: ${al(c,e,t)} – ${al(h,e,t)}`:void 0;return u.jsxs("div",{"data-driver-id":e.id,className:["series-cell",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[g!==void 0&&u.jsx("span",{className:"series-sub","aria-hidden":"true",children:g}),e.unit==="percent"?u.jsxs("span",{className:"pct-input",children:[u.jsx("input",{type:"number",inputMode:"decimal",onFocus:Rl,value:typeof n=="number"?String(Math.round(n*1e8)/1e6):"","aria-label":v(e.label,t),"aria-describedby":p.length>0||y.length>0?o:void 0,title:w,min:c===void 0?void 0:Math.round(c*1e8)/1e6,max:h===void 0?void 0:Math.round(h*1e8)/1e6,step:1,onChange:S=>{const _=S.currentTarget.valueAsNumber;r(Number.isNaN(_)?_:_/100)}}),u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):u.jsx("input",{type:"number",inputMode:"decimal",onFocus:Rl,value:typeof n=="number"?n:"","aria-label":v(e.label,t),"aria-describedby":p.length>0||y.length>0?o:void 0,title:w,min:c,max:h,step:e.unit==="ratio"?.01:1,onChange:S=>r(S.currentTarget.valueAsNumber)}),u.jsxs("div",{id:o,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(S=>u.jsx("p",{className:"msg-error",children:v(S.message,t)},S.ruleId)),y.map(S=>u.jsx("p",{className:"msg-warning",children:v(S.message,t)},S.ruleId))]})]})}function Wr({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:o,teaching:c,dense:h=!1}){return e.length===0?null:u.jsx(u.Fragment,{children:e.map(p=>p.kind==="series"?u.jsx(Nb,{series:p.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:o==null?void 0:o(p.series.drivers[0].id),teaching:c},p.series.base):u.jsxs("div",{className:"field-row",children:[u.jsx(Xh,{driver:p.driver,value:n[p.driver.id]??v5(p.driver),lang:a,violations:r.filter(y=>y.driverId===p.driver.id),onChange:y=>i(p.driver.id,y),displayLabel:o==null?void 0:o(p.driver.id),dense:h}),!h&&c!==void 0&&(()=>{const y=c.lessonsFor([p.driver.id]);return y.length>0?u.jsx(Cb,{lessons:y,progress:c.progress,lang:a,onMark:c.onMark}):null})()]},p.driver.id))})}function v5(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function Dc(e,n){const t=new Map;for(const i of n){const o=Fh(i.id),c=t.get(o);c!==void 0?c.push(i):t.set(o,[i])}const a=[],r=new Set;for(const i of e){const o=Fh(i.id);if(r.has(o))continue;const c=t.get(o);c!==void 0&&c.length>=2&&_r(i.id)!==void 0?(r.add(o),a.push({kind:"series",series:{base:o,drivers:[...c].sort((h,p)=>{const y=E=>{const g=_r(E);return g===void 0?0:g.kind==="quarter"?g.n:1e3+g.n};return y(h.id)-y(p.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function y5(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function fy({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const o="advanced-heading",c=e.map(h=>({kind:"single",driver:h}));return u.jsxs("details",{className:"advanced",children:[u.jsxs("summary",{id:o,className:"advanced-summary",children:[v(b.form.advanced,t),u.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),u.jsx("p",{className:"hint",children:v(b.form.advancedHint,t)}),u.jsx(Wr,{rows:c,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function ds(e){return`product.stream.${e}.name`}const hy=[{category:"mainProduct"}];function jf(e,n){var t;return e.length<=si?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function g5(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(v(b.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(v(b.revenue.validationWhy,n)),t}function vu({lang:e,title:n,hint:t,children:a}){const[r,i]=q.useState(!1);return u.jsxs("div",{className:"question",children:[u.jsxs("div",{className:"question-head",children:[u.jsx("p",{className:"question-title",children:n}),u.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(o=>!o),children:v(b.teaching.button,e)})]}),u.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&u.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[u.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":v(b.teaching.close,e),onClick:()=>i(!1),children:v(b.teaching.closeGlyph,e)}),u.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:v(b.teaching.videoSlot,e)}),u.jsx("p",{className:"hint",children:v(b.revenue.tutorialPlaceholder,e)})]}),a]})}function b5({planId:e,lang:n,values:t,onChange:a,bundlingState:r,unfilledStreams:i}){const o=Eb(e),{bundling:c,loading:h,update:p}=r??o,[y,E]=q.useState(1),[g,w]=q.useState(0),[S,_]=q.useState(null),[B,j]=q.useState({}),z=c.streamCount,A=Array.from({length:z},(F,de)=>de+1),D=Math.min(y,z),I=$l(c,D),Z=Math.min(g,I.length-1),J=I[Z],re=F=>{p({...c,streamWhy:{...c.streamWhy,[String(D)]:F}})},he=F=>{p({...c,elements:{...c.elements,[String(D)]:F}})},ce=(F,de)=>{he(I.map((K,ae)=>ae===F?{...K,...de}:K))},Ge=()=>{if(z>=Ma)return;_(null);const F=z+1,de=String(F);p({...c,streamCount:F,streamWhy:{...c.streamWhy,[de]:""},elements:{...c.elements,[de]:hy.map(ae=>({...ae}))}});const K=ds(F);j(ae=>({...ae,[K]:""})),a(K,""),E(F),w(0)},De=F=>{if(z<=si)return;const de=z-1,K=String(F);p({...c,streamCount:de,streamWhy:{...c.streamWhy,[K]:""},elements:{...c.elements,[K]:hy.map(Se=>({...Se}))}});const ae=ds(F);j(Se=>({...Se,[ae]:""})),a(ae,""),E(Se=>Math.min(Se,de)),w(0),_(null)},hn=()=>{I.length>=Ma||(_(null),he(ZC(I,I.length+1)),w(I.length))},Ye=F=>{jf(I,F)||(he(I.filter((de,K)=>K!==F)),w(de=>Math.max(0,Math.min(de,I.length-2))),_(null))},mn=g5(I,n),te=F=>{const de=ds(F);if(de in B)return B[de]??"";const K=t[de];return typeof K=="string"?K:""},ye=te(D).trim();return u.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":da,"data-ready":h?"false":"true",children:[u.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:u.jsx(vu,{lang:n,title:v(b.revenue.createTitle,n),hint:v(b.revenue.createHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:z>=Ma,onClick:Ge,children:v(b.revenue.addRS,n)}),u.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:A.map(F=>{const de=v(b.bundling.streamTab,n).replace("{n}",String(F)),K=te(F).trim(),ae=(S==null?void 0:S.kind)==="stream"&&S.slot===F;return u.jsxs("span",{className:"rs-tab-wrap",children:[u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":F,"aria-selected":F===D,onClick:()=>{E(F),w(0),_(null)},children:[(i==null?void 0:i[F])===!0&&u.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),K.length>0?K:de]}),u.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":F,"aria-label":v(b.revenue.deleteRS,n),title:v(b.revenue.deleteRS,n),disabled:z<=si,onClick:()=>{z>si&&_({kind:"stream",slot:F})},children:"×"}),ae&&u.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":F,children:[u.jsx("span",{className:"rs-bubble-msg",children:v(b.revenue.deleteRS,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>De(F),children:v(b.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>_(null),children:v(b.version.cancel,n)})]})]},F)})})]})})}),u.jsxs("fieldset",{className:"bundling-stream","data-stream-section":D,children:[u.jsx("legend",{children:ye.length>0?ye:v(b.bundling.streamTab,n).replace("{n}",String(D))}),u.jsx("div",{"data-stream-name-question":!0,children:u.jsx(vu,{lang:n,title:v(b.bundling.streamName,n),hint:v(b.revenue.nameHint,n),children:u.jsx("input",{type:"text","data-driver-id":ds(D),"data-stream-field":"name",value:te(D),placeholder:v(b.bundling.streamNamePlaceholder,n),onChange:F=>{const de=ds(D);j(K=>({...K,[de]:F.target.value})),a(de,F.target.value)}})})}),u.jsx("div",{"data-stream-why-question":!0,children:u.jsx(vu,{lang:n,title:v(b.revenue.valueProp,n),hint:v(b.revenue.whyHint,n),children:u.jsx("textarea",{"data-stream-field":"why",value:c.streamWhy[String(D)]??"",placeholder:v(b.revenue.valuePropPlaceholder,n),onChange:F=>re(F.target.value)})})}),u.jsx("div",{"data-component-question":!0,children:u.jsx(vu,{lang:n,title:v(b.revenue.componentHeading,n),hint:v(b.revenue.componentHint,n),children:u.jsxs("div",{className:"rs-actions",children:[u.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:I.length>=Ma,onClick:hn,children:v(b.revenue.addComponent,n)}),u.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:I.map((F,de)=>u.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${D}.${de+1}`,"aria-selected":de===Z,onClick:()=>{w(de),_(null)},children:[u.jsx("span",{className:"cat-dot","data-cat-dot":F.category,"aria-hidden":"true"}),v(b.revenue.componentTab,n).replace("{i}",String(de+1))]},de))})]})})}),J!==void 0&&u.jsxs("div",{className:"bundling-entry","data-component-entry":`${D}.${Z+1}`,children:[u.jsxs("div",{className:"bundling-entry-head",children:[u.jsx("span",{className:"bundling-entry-no",children:Z+1}),u.jsx("select",{"data-component-category":!0,value:J.category,onChange:F=>ce(Z,{category:F.target.value}),children:jr.map(F=>u.jsx("option",{value:F,children:v(b.bundling.elements[F],n)},F))}),u.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":v(b.revenue.deleteComponent,n),title:v(b.revenue.deleteComponent,n),disabled:jf(I,Z),onClick:()=>{jf(I,Z)||_({kind:"component",slot:Z})},children:"×"}),(S==null?void 0:S.kind)==="component"&&S.slot===Z&&u.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[u.jsx("span",{className:"rs-bubble-msg",children:v(b.revenue.deleteComponent,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>Ye(Z),children:v(b.revenue.confirmDelete,n)}),u.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>_(null),children:v(b.version.cancel,n)})]})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:v(b.revenue.entryName,n)}),u.jsx("input",{type:"text","data-component-name":!0,value:J.name??"",placeholder:v(b.bundling.elementNamePlaceholder,n),onChange:F=>ce(Z,{name:F.target.value})})]}),u.jsxs("label",{className:"bundling-field",children:[u.jsx("span",{children:v(b.revenue.entryWhy,n)}),u.jsx("textarea",{"data-component-why":!0,value:J.why??"",placeholder:v(b.revenue.entryWhyPlaceholder,n),onChange:F=>ce(Z,{why:F.target.value})})]})]}),u.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:mn.map(F=>u.jsx("p",{className:"validation",children:F},F))})]})]})}const Pr="product.capex.method",x5="product.capex.pctOfRevenue",S5="product.capex.floor",w5="product.capex.manual";function T5({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const o=new Map;let c;for(const S of e)S.kind==="single"?o.set(S.driver.id,S.driver):S.series.base===w5&&(c=S.series);const h=o.get(Pr),p=o.get(x5),y=o.get(S5),E=String(n[Pr]??"N")!=="Y",g=r.filter(S=>S.driverId===Pr&&S.level==="error"),w=r.filter(S=>S.driverId===Pr&&S.level==="warning");return u.jsxs("div",{"data-capex-form":!0,children:[h!==void 0&&u.jsxs("div",{className:"field","data-driver-id":Pr,"data-capex-method":!0,children:[u.jsx("div",{className:"field-head",children:u.jsx("span",{className:"field-label",children:v(h.label,a)})}),u.jsx("p",{className:"field-question",children:v(h.question,a)}),u.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":v(h.label,a),children:[u.jsxs("label",{className:"capex-choice",children:[u.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:E,onChange:()=>i(Pr,"N")}),u.jsx("span",{children:v(b.capex.yes,a)})]}),u.jsxs("label",{className:"capex-choice",children:[u.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!E,onChange:()=>i(Pr,"Y")}),u.jsx("span",{children:v(b.capex.no,a)})]})]}),u.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[g.map(S=>u.jsx("p",{className:"msg-error",children:v(S.message,a)},S.ruleId)),w.map(S=>u.jsx("p",{className:"msg-warning",children:v(S.message,a)},S.ruleId))]})]}),E?u.jsxs(u.Fragment,{children:[p!==void 0&&u.jsx(Xh,{driver:p,value:n[p.id]??p.default,lang:a,violations:r.filter(S=>S.driverId===p.id),onChange:S=>i(p.id,S),noSlider:!0}),y!==void 0&&u.jsx(Xh,{driver:y,value:n[y.id]??y.default,lang:a,violations:r.filter(S=>S.driverId===y.id),onChange:S=>i(y.id,S),noSlider:!0})]}):c!==void 0&&u.jsx(Nb,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:v(b.capex.budgetHeading,a)})]})}function E5(e){return`product.stream.${e}.name`}function z5(e,n,t){const a=n[E5(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:v(b.bundling.streamTab,t).replace("{n}",String(e))}function C5(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:v(b.bundling.elements[e.category],n)}function N5({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return u.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":v(b.tree.ariaLabel,t),children:[u.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:v(b.tree.root,t)}),u.jsx("div",{className:"revenue-tree-card",children:u.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const o=(e==null?void 0:e.elements[String(i)])??[];return u.jsxs("li",{"data-tree-stream":i,children:[u.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:z5(i,n,t)}),u.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:o.map((c,h)=>u.jsx("li",{"data-tree-element":c.category,children:u.jsx("span",{className:"revenue-tree-node",children:C5(c,t)})},`${c.category}-${h}`))})]},i)})})}),u.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:jr.map(i=>u.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[u.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),v(b.bundling.elements[i],t)]},i))})]})}function j5({streams:e,active:n,names:t,lang:a,onSelect:r,unfilled:i}){return u.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":v(b.bundling.streamTablistAria,a),children:e.map(o=>{var c;return u.jsxs("button",{type:"button",role:"tab","data-stream-tab":o.index,"aria-selected":o.index===n,disabled:o.locked===!0,title:o.locked===!0?v(b.bundling.streamLocked,a):void 0,onClick:()=>r(o.index),style:{opacity:o.locked===!0?.55:1},children:[(i==null?void 0:i[o.index])===!0&&u.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((c=t==null?void 0:t[o.index])==null?void 0:c.trim())||v(b.bundling.streamTab,a).replace("{n}",String(o.index))]},o.index)})})}const my=[1,2,3,4,5];function py(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function _5(e,n){const t=_r(e.id),a=_r(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function O5(e){var a;const n=new Map;for(const r of e){if(((a=_r(r.id))==null?void 0:a.kind)!=="year")continue;const i=Fh(r.id),o=n.get(i);o!==void 0?o.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(_5)});return t}function A5(e,n=td){const t=my.map(()=>{});for(const a of O5(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=py(e[r]);if(i===void 0)continue;let o=1;return my.map(c=>{if(c>=2){const h=py(e[`${a.base}.${String(c)}`]);h!==void 0&&(o*=1+h)}return i*o})}return t}const vy={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Bi=300,Kr=150,dt={left:42,right:12,top:10,bottom:36},yy=[1,2,3,4,5];function go(e){const n=e>0?e:1;return[0,.25,.5,.75,1].map(t=>t*n)}const D5=e=>`${Math.round(e*100)}%`;function jb(e,n,t){return e.map((a,r)=>a===void 0?null:`${n(r).toFixed(1)},${t(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function R5({kind:e,lines:n,lang:t,yTitle:a,yTick:r}){const i=n.filter(S=>S.points.some(_=>_!==void 0)),o=Math.max(...i.flatMap(S=>S.points.filter(_=>_!==void 0)),0),c=o>0?o:1,h=r??(S=>String(Math.round(S))),p=Bi-dt.left-dt.right,y=Kr-dt.top-dt.bottom,E=dt.top+y,g=S=>dt.left+S*p/(yy.length-1),w=S=>E-S/c*y;return u.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":v(b.bundling.chartAria,t),children:i.length===0?u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(b.bundling.chartEmpty,t)}):u.jsxs(u.Fragment,{children:[u.jsxs("svg",{viewBox:`0 0 ${Bi} ${Kr}`,width:Bi,height:Kr,role:"img",children:[go(o).map((S,_)=>u.jsxs("g",{children:[u.jsx("line",{x1:dt.left,x2:Bi-dt.right,y1:w(S),y2:w(S),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:dt.left-6,y:w(S)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:h(S)})]},_)),u.jsx("line",{x1:dt.left,x2:Bi-dt.right,y1:E,y2:E,stroke:"#d1d5db",strokeWidth:1}),i.map(S=>u.jsx("polyline",{"data-chart-line":S.elementKey,...e==="grossMargin"?{"data-gm-line":S.elementKey}:{},fill:"none",stroke:vy[S.elementKey]??"#64748b",strokeWidth:2,points:jb(S.points,g,w)},S.elementKey)),yy.map((S,_)=>u.jsx("text",{x:g(_),y:Kr-dt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${S}`},S)),u.jsx("text",{x:Bi/2,y:Kr-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.pricing.axisYear,t)}),a!==void 0&&u.jsx("text",{transform:`rotate(-90 ${dt.left-32} ${Kr/2})`,x:dt.left-32,y:Kr/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),u.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(S=>u.jsxs("li",{"data-legend-item":S.elementKey,children:[u.jsx("span",{className:"chart-swatch","data-gm-swatch":S.elementKey,...S.elementKey.startsWith("stream-")?{}:{style:{background:vy[S.elementKey]??"#64748b"}},"aria-hidden":"true"}),S.label]},S.elementKey))})]})})}const M5=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],B5=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],U5=["resellerDiscount","onlineCommission","storeCommission"],H5=["contractTerm"],k5=["price","margin","channel","model"],L5={price:b.pricing.groupPrice,margin:b.pricing.groupMargin,channel:b.pricing.groupChannel,model:b.pricing.groupModel};function Y5({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:o,onSelectStream:c,sessionDrivers:h,unfilledStreams:p}){var St,nt,wt;const y=i.bundling,E=t??{},g=q.useMemo(()=>{const me=[];for(let pe=1;pe<=Ma;pe+=1){const Me=pe;me.push({index:Me,complete:XC(Me,y,E),locked:Me>y.streamCount})}return me},[y,E]),w=Math.min(o,y.streamCount),S=q.useMemo(()=>{const me={};for(let pe=1;pe<=Ma;pe+=1){const Me=n[`product.stream.${String(pe)}.name`];typeof Me=="string"&&Me.trim().length>0&&(me[pe]=Me)}return me},[n]),_=$l(y,w),B=yo(y,w),[j,z]=q.useState(0),A=Math.min(j,Math.max(0,_.length-1)),D=B[A]??"mainProduct",[I,Z]=q.useState("price"),J=q.useMemo(()=>new Map(h.map(me=>[me.id,me])),[h]),re=`product.stream.${String(w)}.element.${D}.`,he=`product.stream.${String(w)}.`,ce=me=>{var pe;return((pe=me.name)==null?void 0:pe.trim())||v(b.bundling.elements[me.category],e)},Ge=me=>{const pe=n[`product.stream.${String(me)}.name`];return typeof pe=="string"&&pe.trim().length>0?pe.trim():v(b.bundling.streamTab,e).replace("{n}",String(me))},De=me=>{const pe=B.indexOf(me),Me=pe>=0?_[pe]:void 0;return Me!==void 0?ce(Me):v(b.bundling.elements[me],e)},hn=me=>{if(me===`${he}renewalRate`)return Ge(w);const pe=".element.",Me=me.indexOf(pe);if(Me<0)return;const ne=me.slice(Me+pe.length),Be=ne.slice(0,ne.indexOf("."));if(Be!=="")return`${Ge(w)}-${De(Be)}`},Ye=me=>Dc(me.map(pe=>J.get(`${re}${pe}`)).filter(pe=>pe!==void 0),h),mn=Ye(M5),te=Ye(B5),ye=Ye(U5),F=B[0]??"mainProduct",de=`product.stream.${String(w)}.element.${F}.`,K=Dc([`${de}${H5[0]}`,`${he}${wb[0]}`].map(me=>J.get(me)).filter(me=>me!==void 0),h),ae=(me,pe)=>{if(r(me,pe),me===`${de}contractTerm`)for(const Me of B)Me!==F&&r(`product.stream.${String(w)}.element.${Me}.contractTerm`,pe)},Se=((nt=(St=y.pricingWhy)==null?void 0:St[String(w)])==null?void 0:nt[D])??{},Ke=(me,pe)=>{const Me=String(w),ne=y.pricingWhy??{},Be=ne[Me]??{};i.update({...y,pricingWhy:{...ne,[Me]:{...Be,[D]:{...Be[D],[me]:pe}}}})},nn=(me,pe)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:v(pe,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":me,"data-pricing-why-for":`${String(w)}.${D}`,value:Se[me]??"",onChange:Me=>Ke(me,Me.currentTarget.value)})]}),Fe=((wt=y.pricingWhyRs)==null?void 0:wt[String(w)])??{},ee=(me,pe)=>{const Me=String(w),ne=y.pricingWhyRs??{};i.update({...y,pricingWhyRs:{...ne,[Me]:{...ne[Me],[me]:pe}}})},tn=(me,pe)=>u.jsxs("label",{className:"pricing-why",children:[u.jsx("span",{children:v(pe,e)}),u.jsx("textarea",{rows:3,"data-pricing-why-field":me,"data-pricing-why-for":String(w),value:Fe[me]??"",onChange:Me=>ee(me,Me.currentTarget.value)})]}),et={values:n,filled:E,lang:e,violations:a,labelFor:hn};return u.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:v(b.pricing.levelStreams,e)}),u.jsx(j5,{streams:g,active:w,names:S,lang:e,onSelect:c,unfilled:p}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:v(b.pricing.levelComponents,e)}),u.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":v(b.pricing.componentTablistAria,e),children:_.map((me,pe)=>u.jsxs("button",{type:"button",role:"tab","data-component-tab":String(pe),"data-component-tab-category":me.category,"aria-selected":pe===A,disabled:I==="model",title:I==="model"?v(b.pricing.sharedNote,e):void 0,onClick:()=>z(pe),children:[u.jsx("span",{className:"cat-dot","data-cat-dot":me.category,"aria-hidden":"true"}),ce(me)]},`${me.category}-${String(pe)}`))}),u.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:v(b.pricing.levelPricing,e)}),u.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":v(b.pricing.groupTablistAria,e),children:k5.map(me=>u.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":me,"aria-selected":me===I,onClick:()=>Z(me),children:v(L5[me],e)},me))}),u.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":D,"data-pricing-group":I,role:"tabpanel",children:[I==="price"&&u.jsxs(u.Fragment,{children:[u.jsx(Wr,{rows:mn,onChange:r,...et}),tn("priceWhy",b.pricing.whyPrice),tn("changeStrategy",b.pricing.whyChange)]}),I==="margin"&&u.jsxs(u.Fragment,{children:[u.jsx(Wr,{rows:te,onChange:r,...et}),nn("marginWhy",b.pricing.whyMargin)]}),I==="channel"&&u.jsxs(u.Fragment,{children:[u.jsx(Wr,{rows:ye,onChange:r,...et}),nn("channelWhy",b.pricing.whyChannel)]}),I==="model"&&u.jsxs(u.Fragment,{children:[u.jsx(Wr,{rows:K,onChange:ae,...et}),u.jsx("p",{"data-shared-note":!0,className:"hint",children:v(b.pricing.sharedNote,e)}),nn("modelWhy",b.pricing.whyModel)]})]})]})}const Qu=[1,2,3,4,5];function q5(e,n,t){const a=yo(n,t);return Qu.map(r=>{const i=[];for(const o of a){const c=e[`product.stream.${String(t)}.element.${o}.grossMargin.${String(r)}`];typeof c=="number"&&Number.isFinite(c)&&i.push(c)}return i.length>0?i.reduce((o,c)=>o+c,0)/i.length:void 0})}const Ui=340,Ir=190,ft={left:44,right:12,top:12,bottom:40},$5=e=>Math.round(e).toLocaleString("en-US");function P5({series:e,lang:n}){const t=Math.max(...Qu.flatMap((p,y)=>e.map(E=>E.points[y]??0)),0),a=t>0?t:1,r=Ui-ft.left-ft.right,i=Ir-ft.top-ft.bottom,o=ft.top+i,c=p=>ft.left+p*r/(Qu.length-1),h=p=>o-p/a*i;return u.jsxs("svg",{viewBox:`0 0 ${Ui} ${Ir}`,width:Ui,height:Ir,"data-price-lines-chart":!0,role:"img","aria-label":v(b.pricing.priceChartTitle,n),children:[go(t).map((p,y)=>u.jsxs("g",{children:[u.jsx("line",{x1:ft.left,x2:Ui-ft.right,y1:h(p),y2:h(p),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:ft.left-6,y:h(p)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:$5(p)})]},y)),u.jsx("line",{x1:ft.left,x2:Ui-ft.right,y1:o,y2:o,stroke:"#d1d5db",strokeWidth:1}),e.filter(p=>p.points.some(y=>y!==void 0)).map(p=>u.jsx("polyline",{"data-price-line":p.key,fill:"none",points:jb(p.points,c,h)},p.key)),Qu.map((p,y)=>u.jsx("text",{x:c(y),y:Ir-ft.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${p}`},p)),u.jsx("text",{x:Ui/2,y:Ir-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.pricing.axisYear,n)}),u.jsx("text",{transform:`rotate(-90 ${ft.left-34} ${Ir/2})`,x:ft.left-34,y:Ir/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.pricing.axisPrice,n)})]})}function K5({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const o=t??{},c=Math.min(i,a.streamCount),h=_=>{const B=n[`product.stream.${String(_)}.name`];return typeof B=="string"&&B.trim().length>0?B.trim():v(b.bundling.streamTab,e).replace("{n}",String(_))},p=$l(a,c),y=yo(a,c),E=_=>{var B;return((B=_.name)==null?void 0:B.trim())||v(b.bundling.elements[_.category],e)},g=y.map(_=>({key:_,points:A5(o,r.filter(B=>B.id.startsWith(`product.stream.${String(c)}.element.${_}.`)))})),w=g.some(_=>_.points.some(B=>B!==void 0)),S=[];for(let _=1;_<=a.streamCount;_+=1){const B=_;S.push({elementKey:`stream-${String(B)}`,label:h(B),points:q5(o,a,B)})}return u.jsxs("div",{className:"pricing-charts",children:[u.jsxs("section",{"data-price-chart-card":!0,children:[u.jsxs("h4",{children:[u.jsx("span",{"data-price-chart-stream":!0,children:h(c)})," ·"," ",v(b.pricing.priceChartTitle,e)]}),u.jsx(P5,{series:g,lang:e}),!w&&u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(b.bundling.chartEmpty,e)}),u.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:p.map((_,B)=>u.jsxs("li",{"data-price-legend-item":String(B),"data-price-legend-category":_.category,children:[u.jsx("span",{className:"chart-swatch","data-legend-swatch":y[B],"aria-hidden":"true"}),E(_)]},`${_.category}-${String(B)}`))})]}),u.jsxs("section",{"data-gm-average-card":!0,children:[u.jsx("h4",{children:v(b.pricing.gmChartTitle,e)}),u.jsx(R5,{kind:"grossMargin",lines:S,lang:e,yTitle:v(b.pricing.axisGrossMargin,e),yTick:D5})]})]})}function I5(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of yo(e,t))for(const r of qC)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of wb)n.push(`product.stream.${String(t)}.${a}`)}return n}const fs=360,Hi=210,zt={left:60,right:16,top:16,bottom:56};function V5({lang:e,series:n,labels:t,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const o=n.filter(j=>j!==void 0),c=Math.max(...o,0),h=c>0?c:1,p=j=>String(Math.round(j)),y=fs-zt.left-zt.right,E=Hi-zt.top-zt.bottom,g=zt.top+E,w=j=>g-j/h*E,S=y/n.length,_=S*.55,B=j=>zt.left+j*S+(S-_)/2;return u.jsx("div",{className:"tir-chart","aria-label":v(b.bundling.chartAria,e),children:u.jsxs("svg",{viewBox:`0 0 ${fs} ${Hi}`,role:"img",children:[go(h).map((j,z)=>u.jsxs("g",{children:[u.jsx("line",{x1:zt.left,x2:fs-zt.right,y1:w(j),y2:w(j),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:zt.left-8,y:w(j)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:p(j)})]},z)),u.jsx("line",{x1:zt.left,x2:fs-zt.right,y1:g,y2:g,stroke:"#d1d5db",strokeWidth:1}),n.map((j,z)=>j===void 0?null:u.jsx("rect",{...a(z),x:B(z),y:w(j),width:_,height:Math.max(g-w(j),0),fill:"#4f46e5"},z)),n.map((j,z)=>u.jsx("text",{x:zt.left+z*S+S/2,y:Hi-zt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:t[z]},z)),r!==void 0&&u.jsx("text",{x:fs/2,y:Hi-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&u.jsx("text",{x:16,y:Hi/2,transform:`rotate(-90 16 ${Hi/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function G5({lang:e,values:n,filled:t,projection:a}){var E,g;const r=String(n["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(w=>{const S=t==null?void 0:t[`product.capex.manual.${String(w)}`];return typeof S=="number"&&Number.isFinite(S)?S:void 0}),o=(((E=a==null?void 0:a.result)==null?void 0:E.annual.revenue)??[]).some(w=>w>0),c=((g=a==null?void 0:a.result)==null?void 0:g.annual.capex.slice(0,5))??[],h=(a==null?void 0:a.result)!=null&&o&&c.length>0,p=r?i:c,y=p.some(w=>w!==void 0);return u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:v(b.tir.capexChartTitle,e)}),!r&&!h?u.jsx("p",{className:"hint","data-chart-pending":!0,children:v(b.tir.capexPending,e)}):y?u.jsx(V5,{lang:e,series:p,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:w=>({"data-capex-bar":String(w+1)}),axisTitle:v(b.pricing.axisYear,e),yAxisTitle:v(b.tir.capexYAxis,e)}):u.jsx("p",{className:"hint","data-chart-empty":!0,children:v(b.bundling.chartEmpty,e)})]})}const _b=60,gy=12;function f0(e){if(!Number.isInteger(e)||e<1||e>5)throw new RangeError(`monthRangeOfYear: year must be 1..5, got ${e}`);return[(e-1)*gy+1,e*gy]}function Gn(){return new Array(_b).fill(0)}function Q5(e){if(!Array.isArray(e)||e.length!==4)throw new TypeError("expandQuarterly: expected exactly 4 quarterly values (Q1..Q4)");const n=Gn();let t=0;for(let a=1;a<=_b;a++)a<=12&&(a-1)%3===0&&(t=e[(a-1)/3]),n[a-1]=t;return n}function Ob(e,n=[]){if(n.length>4)throw new RangeError(`expandPeriods: annual covers Y2..Y5, got ${n.length} values`);const t=Q5(e);for(let a=2;a<=5;a++){const r=a-2<n.length?n[a-2]:0,[i,o]=f0(a);for(let c=i;c<=o;c++)t[c-1]=r}return t}function tN(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[a,r]=f0(t);let i=0;for(let o=a;o<=r;o++)i+=e[o-1];n[`y${t}`]=i}return n}function aN(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[,a]=f0(t);n[`y${t}`]=e[a-1]}return n}const h0=[1,2,3],Wh=["mainProduct","service","thirdParty"],m0=["renewal","direct","online","store","channel"],rd=["direct","ownSite","3rdSite","ownStore","3rdStore","reseller"],Z5={direct:"direct",ownSite:"online","3rdSite":"online",ownStore:"store","3rdStore":"store",reseller:"channel"};function Ve(e,n){const t=e[n];if(t==null||t==="")return 0;if(typeof t=="number"){if(!Number.isFinite(t))throw new TypeError(`driver "${n}": expected a finite number, got ${t}`);return t}if(typeof t=="boolean")throw new TypeError(`driver "${n}": expected a number, got boolean ${t}`);const a=Number(t);if(!Number.isFinite(a))throw new TypeError(`driver "${n}": expected a number, got "${t}"`);return a}function ki(...e){if(e.length===0)return Gn();const[n,...t]=e;return t.reduce((a,r)=>a.map((i,o)=>i*r[o]),[...n])}function by(...e){return e.reduce((n,t)=>n.map((a,r)=>a+t[r]),Gn())}function lt(e,n){return Ob([Ve(e,`${n}.q1`),Ve(e,`${n}.q2`),Ve(e,`${n}.q3`),Ve(e,`${n}.q4`)],[Ve(e,`${n}.y2`),Ve(e,`${n}.y3`),Ve(e,`${n}.y4`),Ve(e,`${n}.y5`)])}function X5(e,n){const t=o=>`gtm.stream.${e}.${o}`,a=ki(lt(n,t("direct.local.salesHC")),lt(n,t("direct.local.unitsPerHC"))),r=ki(lt(n,t("direct.overseas.cities")),lt(n,t("direct.overseas.hcPerCity")),lt(n,t("direct.overseas.unitsPerHC"))),i={direct:by(a,r),ownSite:lt(n,t("online.ownUnitsPerMonth")),"3rdSite":ki(lt(n,t("online.thirdPartyChannels")),lt(n,t("online.unitsPerChannel"))),ownStore:ki(lt(n,t("store.ownCount")),lt(n,t("store.ownUnitsPerStore"))),"3rdStore":ki(lt(n,t("store.thirdPartyCount")),lt(n,t("store.thirdPartyUnitsPerStore"))),reseller:ki(lt(n,t("reseller.cities")),lt(n,t("reseller.perCity")),lt(n,t("reseller.unitsPerReseller")))};return{bySub:i,total:by(...rd.map(o=>i[o]))}}const xy=1,Sy=60,F5=12;function Ab(e,n){if(!Number.isInteger(n)||n<xy||n>Sy)throw new RangeError(`${e}: contract term must be a whole number of months from ${xy} to ${Sy} (1 = one-off sale, 12 = a one-year contract), got ${n}`);return n}function p0(e,n){let t=0,a=Wh[0];for(const r of Wh){const i=`product.stream.${e}.element.${r}.contractTerm`,o=n[i];if(o==null||o==="")continue;const c=Ab(i,Ve(n,i));if(c!==1){if(t===0){t=c,a=r;continue}if(c!==t)throw new RangeError(`product.stream.${e}: element.${a} has contractTerm ${t} but element.${r} has contractTerm ${c}. One revenue stream renews as a single line, so its contract products must share one term. Make them equal, or keep one-off sales at 1.`)}}return t===0?F5:t}function v0(e,n,t){const a=Ve(t,`product.stream.${e}.renewalRate`),r=p0(e,t),i=Gn();for(let o=r+1;o<=60;o++)i[o-1]=(n.total[o-r-1]+i[o-r-1])*a;return i}function W5(e,n,t){const a=v0(e,n,t),r=p0(e,t),i=Gn();let o=0;for(let c=1;c<=60;c++){const h=c>r?a[c-r-1]:0;o=a[c-1]+o-h,i[c-1]=o}return i}function J5(e,n){const t=Ve(n,`product.stream.${e}.churnRate`);if(t<0||t>=1)throw new RangeError(`churnMonthly: product.stream.${e}.churnRate must be in [0, 1), got ${t}`);return t===0?0:1-Math.pow(1-t,1/12)}function e4(e,n,t,a){const r=1-J5(e,a),i=p0(e,a),o=Math.pow(r,i),c={};for(const h of rd){const p=Gn();let y=0;for(let E=1;E<=60;E++){const g=E>i?n.bySub[h][E-i-1]*o:0;y=y*r+n.bySub[h][E-1]-g,p[E-1]=y}c[h]=p}return c}function y0(e,n,t){const a=`product.stream.${e}.element.${n}.contractTerm`;return Ab(a,Ve(t,a))}function n4(e,n,t,a){const r=t==="3rdSite"?"onlineCommission":t==="3rdStore"?"storeCommission":t==="reseller"?"resellerDiscount":null;return r===null?0:Ve(a,`product.stream.${e}.element.${n}.${r}`)}function t4(e,n,t,a,r){const o=y0(e,n,r)===1?a.bySub:t,c={};for(const h of rd)c[h]=[...o[h]];return c}function a4(e,n,t){const a=Ve(t,`product.stream.${e}.element.${n}.price`),r=Gn();let i=1,o=1;for(let c=1;c<=60;c++){const h=Math.ceil(c/12);for(;o<h;o++)i*=1+Ve(t,`product.stream.${e}.element.${n}.priceChange.${o+1}`);r[c-1]=a*i}return r}function r4(e,n,t,a,r){const i=t4(e,n,t,a,r),o={};for(const c of m0)o[c]=Gn();for(const c of rd){const h=1-n4(e,n,c,r),p=Z5[c];o[p]=o[p].map((y,E)=>y+i[c][E]*h)}return o.renewal=y0(e,n,r)===1?v0(e,a,r):W5(e,a,r),o}function i4(e,n,t,a,r){const i=y0(e,n,r),o={};for(const c of m0)o[c]=t[c].map((h,p)=>h*a[p]/i);return o}function Db(e,n){const t=X5(e,n),a=v0(e,t,n),r=e4(e,t,a,n),i=Gn();for(const o of Wh){const c=r4(e,o,r,t,n),h=i4(e,o,c,a4(e,o,n),n);for(const p of m0){const y=h[p];for(let E=0;E<60;E++)i[E]+=y[E]}}return i}const vl=["q1","q2","q3","q4","y2","y3","y4","y5"],l4={q1:1,q2:4,q3:7,q4:10,y2:13,y3:25,y4:37,y5:49},rl=e=>Math.ceil(e);function Rb(e,n){const t=e[n];return t==null?"":String(t)}function rN(e){return e==="product.dev.management"?"product.dev.managementSalary":e==="product.support.management"?"product.support.managementSalary":`${e}.salary`}function s4(e,n){return Math.pow(1+Ve(e,"hr.salaryAdjustmentPct"),n-1)}function o4(e,n,t,a,r){const i=n*(1+a)*r;return i===0?1:rl(Math.max(1,e*t/i))}function id(e){const n=[e.q1,e.q2,e.q3,e.q4],t=[e.y2,e.y3,e.y4,e.y5];return Ob(n,t)}const u4=[1,2,3,4,5,6,7];function c4(e,n){const t=Gn();for(const a of u4){const r=`hq.role.${a}`,i={};for(const c of vl)i[c]=Ve(e,`${r}.headcount.${c}`);const o=id(i);n[r]=o;for(let c=0;c<60;c++)t[c]+=o[c]}return t}const d4=[1,2,3,4];function wy(e,n,t,a){const r=Ve(e,"hr.benefitOverheadPct"),i=Gn();for(const p of d4){const y=`product.${n}.role.${p}`,E=Rb(e,`${y}.manualFlag`)==="Y",g={};for(const S of vl){const _=Ve(e,`${y}.headcount.${S}`);if(E){g[S]=_;continue}const B=Ve(e,`${y}.pctOfRevenue`),j=Ve(e,`${y}.salary`);if(B===0){g[S]=1;continue}const z=l4[S],A=Math.ceil(z/12);g[S]=o4(t()[z-1],j,B,r,s4(e,A))}const w=id(g);a[y]=w;for(let S=0;S<60;S++)i[S]+=w[S]}const o=Ve(e,`product.${n}.spanOfControl`),c=i.map(p=>o===0?0:rl(p/o));a[`product.${n}.management`]=c;const h=Gn();for(let p=0;p<60;p++)h[p]=i[p]+c[p];return h}const f4=[{market:"mainMarket",role:"salesDirector"},{market:"mainMarket",role:"accountManager"},{market:"mainMarket",role:"channelManager"},{market:"mainMarket",role:"insideSales"},{market:"overseas",role:"salesDirector"},{market:"overseas",role:"accountManager"},{market:"overseas",role:"other1"},{market:"overseas",role:"other2"}];function h4(e,n,t){const a=(o,c)=>`gtm.salesStaffing.${o}.${c}`,r={};for(const o of vl)r[o]={};for(const o of vl){let c=0,h=0,p=0;for(const S of h0)c+=Ve(e,`gtm.stream.${S}.direct.local.salesHC.${o}`),h+=Ve(e,`gtm.stream.${S}.reseller.cities.${o}`)*Ve(e,`gtm.stream.${S}.reseller.perCity.${o}`),p+=Ve(e,`gtm.stream.${S}.direct.overseas.cities.${o}`)*Ve(e,`gtm.stream.${S}.direct.overseas.hcPerCity.${o}`);const y=r[o];y["mainMarket.accountManager"]=rl(c);const E=Ve(e,"gtm.salesStaffing.mainMarket.channelManager.spanOfControl");y["mainMarket.channelManager"]=E===0?0:rl(Math.max(1,h/E));const g=Ve(e,"gtm.salesStaffing.mainMarket.salesDirector.spanOfControl");y["mainMarket.salesDirector"]=g===0?0:rl(Math.max(1,(y["mainMarket.accountManager"]+y["mainMarket.channelManager"])/g)),y["overseas.accountManager"]=p;const w=Ve(e,"gtm.salesStaffing.overseas.salesDirector.spanOfControl");y["overseas.salesDirector"]=w===0?0:rl(y["overseas.accountManager"]/w)}const i=Gn();for(const{market:o,role:c}of f4){const h=a(o,c),p=Rb(e,`${h}.manualFlag`)==="Y";if(o==="mainMarket"&&c==="insideSales"&&!p){n[h]=[...t];for(let g=0;g<60;g++)i[g]+=t[g];continue}const y={};for(const g of vl)p?y[g]=Ve(e,`${h}.headcount.${g}`):c==="other1"||c==="other2"?y[g]=0:y[g]=r[g][`${o}.${c}`];const E=id(y);n[h]=E;for(let g=0;g<60;g++)i[g]+=E[g]}return i}const m4=["marketingDirector","marketingManager"];function p4(e,n){const t=Gn();for(const a of m4){const r=`gtm.marketing.staff.${a}`,i={};for(const c of vl)i[c]=Ve(e,`${r}.headcount.${c}`);const o=id(i);n[r]=o;for(let c=0;c<60;c++)t[c]+=o[c]}return t}function v4(e,n){const t={},a=n??Gn();if(!Array.isArray(a)||a.length!==60){const h=Array.isArray(a)?`length ${a.length}`:typeof a;throw new TypeError(`headcount: insideSales must be a 60-month Series, got ${h}`)}let r;const i=()=>{if(r===void 0){const h=Gn();for(const p of h0){const y=Db(p,e);for(let E=0;E<60;E++)h[E]+=y[E]}r=h}return r},o={headquarter:c4(e,t),development:wy(e,"dev",i,t),support:wy(e,"support",i,t),sales:h4(e,t,a),marketing:p4(e,t)},c=Gn();for(const h of Object.keys(o)){const p=o[h];for(let y=0;y<60;y++)c[y]+=p[y]}return{byRole:t,byGroup:o,total:c}}function g0(e,n){const t=e[n];return t==null?"":String(t)}function il(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}function y4(e){var a;const n=((a=e.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g))==null?void 0:a.length)??0,t=e.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g," ").split(/\s+/).filter(Boolean).length;return n+t}const Fn=["q1","q2","q3","q4","y2","y3","y4","y5"],g4={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},b0={key:"dev",roles:[1,2,3,4].map(e=>`product.dev.role.${e}`),mgmtKey:"product.dev.management",mgmtNameId:"product.dev.managementName",mgmtSalaryId:"product.dev.managementSalary",spanId:"product.dev.spanOfControl",strategyId:"product.dev.strategyNote",strategyTitle:b.devteam.strategyTitle,strategyAsk:b.devteam.strategyAsk},Ty={key:"support",roles:[1,2,3,4].map(e=>`product.support.role.${e}`),mgmtKey:"product.support.management",mgmtNameId:"product.support.managementName",mgmtSalaryId:"product.support.managementSalary",spanId:"product.support.spanOfControl",strategyId:"product.support.strategyNote",strategyTitle:b.devteam.strategyTitleSupport,strategyAsk:b.devteam.strategyAskSupport},Ey=200,_f=()=>Fn.map(()=>0);function Mb(e,n=b0){const t=n.roles.map(o=>g0(e,`${o}.manualFlag`)==="Y"),a=n.roles.map((o,c)=>!t[c]&&il(e,`${o}.pctOfRevenue`)>0),r=o=>Fn.map(c=>il(e,`${o}.headcount.${c}`));let i=!1;try{for(const o of h0)if(Db(o,e).some(c=>c>0)){i=!0;break}}catch{i=!1}try{const o=v4(e),c=g=>Fn.map(w=>g[g4[w]]),h=n.roles.map((g,w)=>({id:g,manual:t[w],chartReady:t[w]||!a[w]||i,periods:t[w]?r(g):c(o.byRole[g]??[])})),p=Fn.map((g,w)=>h.reduce((S,_)=>S+(_.periods[w]??0),0)),y=c(o.byRole[n.mgmtKey]??[]);return{ok:!(a.some(Boolean)&&!i),revenueReady:i,roles:h,staff:p,management:y}}catch{return{ok:!1,revenueReady:i,roles:n.roles.map((o,c)=>({id:o,manual:t[c],chartReady:t[c],periods:t[c]?r(o):_f()})),staff:_f(),management:_f()}}}function Vr({driver:e,value:n,lang:t,violations:a,onChange:r,percent:i,disabled:o}){const c=(e==null?void 0:e.id)??"",h=a.filter(g=>g.driverId===c),p=(e==null?void 0:e.unit)==="text",y=!p&&(e==null?void 0:e.validRange)!==void 0?i?[Math.round(e.validRange[0]*1e8)/1e6,Math.round(e.validRange[1]*1e8)/1e6]:e.validRange:void 0,E=i?typeof n=="number"&&Number.isFinite(n)?String(Math.round(n*1e8)/1e6):"":String(typeof n=="number"?n:n??"");return u.jsxs("span",{className:"devteam-cell","data-driver-id":c,children:[u.jsx("input",{type:p?"text":"number",inputMode:p?void 0:"decimal",onFocus:Rl,value:E,disabled:o===!0,"aria-label":e===void 0?c:v(e.label,t),min:y==null?void 0:y[0],max:y==null?void 0:y[1],step:p?void 0:1,onChange:g=>{if(p){r(c,g.currentTarget.value);return}const w=g.currentTarget.valueAsNumber;r(c,Number.isNaN(w)?w:i?w/100:w)}}),i&&u.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"}),h.length>0&&u.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:h.map(g=>u.jsx("p",{className:g.level==="error"?"msg-error":"msg-warning",children:v(g.message,t)},g.ruleId))})]})}function Of({tag:e,value:n,pending:t}){return t?u.jsx("span",{className:"devteam-sys-pending","data-dev-hc":e,"data-pending":!0,children:"—"}):u.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),"data-dev-hc":e,tabIndex:-1,"aria-hidden":"true"})}function zy({group:e,rows:n,values:t,filled:a,lang:r,violations:i,onChange:o}){const c=new Map;for(const S of n)if(S.kind==="single")c.set(S.driver.id,S.driver);else for(const _ of S.series.drivers)c.set(_.id,_);const h=e??b0,p=Mb(t,h),y=!p.ok,E=String((a==null?void 0:a[h.strategyId])??""),g=y4(E),w=Fn.map(S=>u.jsx("span",{className:"devteam-colhead",children:S.toUpperCase()},S));return u.jsxs("div",{"data-devteam-panel":!0,children:[u.jsxs("section",{className:"devteam-section","data-devteam-section":"management",children:[u.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:v(b.devteam.sectionMgmt,r)}),u.jsxs("div",{className:"devteam-scroll",children:[u.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:v(b.devteam.groupY1,r)})]}),u.jsxs("div",{className:"devteam-row devteam-head",children:[u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colName,r)}),u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSalary,r)}),u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSpan,r)}),u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colMode,r)}),w]}),u.jsxs("div",{className:"devteam-row","data-devteam-management":!0,children:[u.jsx(Vr,{driver:c.get(h.mgmtNameId),value:t[h.mgmtNameId]??"",lang:r,violations:i,onChange:o}),u.jsx(Vr,{driver:c.get(h.mgmtSalaryId),value:il(t,h.mgmtSalaryId),lang:r,violations:i,onChange:o}),u.jsx(Vr,{driver:c.get(h.spanId),value:il(t,h.spanId),lang:r,violations:i,onChange:o}),u.jsx("span",{className:"devteam-cell devteam-source-s","data-devteam-source-s":!0,children:"S"}),Fn.map(S=>u.jsx(Of,{tag:`management-${S}`,value:p.management[Fn.indexOf(S)],pending:y},S))]})]})]}),u.jsxs("section",{className:"devteam-section","data-devteam-section":"staff",children:[u.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:v(b.devteam.sectionStaff,r)}),u.jsxs("div",{className:"devteam-scroll",children:[u.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:v(b.devteam.groupY1,r)})]}),u.jsxs("div",{className:"devteam-row devteam-head",children:[u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colName,r)}),u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSalary,r)}),u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colPct,r)}),u.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colMode,r)}),w]}),h.roles.map((S,_)=>{const B=`${S}.manualFlag`,j=g0(t,B)==="Y",z=p.roles[_];return u.jsxs("div",{className:"devteam-row","data-devteam-role":S,children:[u.jsx(Vr,{driver:c.get(`${S}.name`),value:t[`${S}.name`]??"",lang:r,violations:i,onChange:o}),u.jsx(Vr,{driver:c.get(`${S}.salary`),value:il(t,`${S}.salary`),lang:r,violations:i,onChange:o}),u.jsx(Vr,{driver:c.get(`${S}.pctOfRevenue`),value:t[`${S}.pctOfRevenue`],lang:r,violations:i,onChange:o,percent:!0,disabled:j}),u.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":B,"data-dev-mode":B,role:"radiogroup",children:[u.jsxs("label",{className:"devteam-mode-choice",children:[u.jsx("input",{type:"radio",name:B,value:"Y",checked:j,"aria-label":v(b.devteam.modeManual,r),onChange:()=>o(B,"Y")}),u.jsx("span",{"aria-hidden":"true",children:"M"})]}),u.jsxs("label",{className:"devteam-mode-choice",children:[u.jsx("input",{type:"radio",name:B,value:"N",checked:!j,"aria-label":v(b.devteam.modeAuto,r),onChange:()=>o(B,"N")}),u.jsx("span",{"aria-hidden":"true",children:"S"})]})]}),Fn.map(A=>j?u.jsx(Vr,{driver:c.get(`${S}.headcount.${A}`),value:il(t,`${S}.headcount.${A}`),lang:r,violations:i,onChange:o},A):u.jsx(Of,{tag:`role-${_+1}-${A}`,value:z.periods[Fn.indexOf(A)],pending:y},A))]},S)}),u.jsxs("div",{className:"devteam-row","data-devteam-subtotal":!0,children:[u.jsx("span",{className:"devteam-subtotal-label",children:v(b.devteam.staffSubtotal,r)}),u.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),u.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),u.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),Fn.map(S=>u.jsx(Of,{tag:`staff-${S}`,value:p.staff[Fn.indexOf(S)],pending:y},S))]})]}),u.jsx("p",{className:"devteam-legend-ms","data-dev-legend":!0,children:v(b.devteam.legendMS,r)})]}),u.jsxs("section",{className:"devteam-section","data-devteam-strategy":!0,children:[u.jsx("h5",{className:"devteam-section-title","data-devteam-strategy-title":!0,children:v(h.strategyTitle,r)}),u.jsxs("label",{className:"devteam-strategy",children:[u.jsx("span",{className:"devteam-strategy-ask",children:v(h.strategyAsk,r)}),u.jsx("textarea",{rows:5,"data-dev-strategy-input":!0,"data-driver-id":h.strategyId,value:E,onChange:S=>o(h.strategyId,S.currentTarget.value)}),u.jsxs("span",{"data-dev-strategy-count":!0,className:g>Ey?"devteam-wordcount over":"devteam-wordcount",children:[g," / ",Ey]})]})]})]})}const fr=360,It=210,Tn={left:60,right:16,top:16,bottom:56};function b4({title:e,series:n,color:t,lang:a,pending:r}){if(r)return u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:e}),u.jsx("p",{className:"hint","data-chart-pending":!0,children:v(b.devteam.pending,a)})]});const i=Fn.map(y=>y.toUpperCase()),o=Math.max(1,...n),c=y=>Tn.top+(1-y/o)*(It-Tn.top-Tn.bottom),h=y=>Tn.left+y*(fr-Tn.left-Tn.right)/(i.length-1),p=n.map((y,E)=>`${h(E)},${c(y)}`).join(" ");return u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:e}),u.jsx("div",{className:"tir-chart","data-dev-chart":"management","aria-label":e,children:u.jsxs("svg",{viewBox:`0 0 ${fr} ${It}`,role:"img",children:[go(o).map((y,E)=>u.jsxs("g",{children:[u.jsx("line",{x1:Tn.left,x2:fr-Tn.right,y1:c(y),y2:c(y),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:Tn.left-8,y:c(y)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(y))})]},E)),i.map((y,E)=>u.jsx("text",{x:h(E),y:It-Tn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:y},y)),u.jsx("text",{x:fr/2,y:It-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.devteam.xAxis,a)}),u.jsx("text",{x:16,y:It/2,transform:`rotate(-90 16 ${It/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.devteam.yAxis,a)}),u.jsx("polyline",{points:p,fill:"none",stroke:t,strokeWidth:2,"data-dev-line":"management"})]})})]})}const yu=["#1d4ed8","#0d9488","#b45309","#6d28d9"];function x4({title:e,roles:n,incomplete:t,lang:a}){const r=Fn.map(g=>g.toUpperCase()),i=Fn.map((g,w)=>n.reduce((S,_)=>S+(_.chartReady?_.periods[w]??0:0),0)),o=Math.max(1,...i),c=g=>Tn.top+(1-g/o)*(It-Tn.top-Tn.bottom),h=(fr-Tn.left-Tn.right)/r.length,p=22,y=g=>Tn.left+g*h+(h-p)/2,E=[];for(let g=0;g<Fn.length;g++){let w=0;n.forEach((S,_)=>{if(!S.chartReady)return;const B=S.periods[g]??0;B>0&&(E.push({key:`${S.id}-${Fn[g]}`,x:y(g),y:c(w+B),h:c(w)-c(w+B),fill:yu[_%yu.length],role:S.id,label:`${S.name} ${r[g]} ${Math.round(B)}`}),w+=B)})}return u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:e}),u.jsxs("div",{className:"tir-chart","data-dev-chart":"staff","aria-label":e,children:[u.jsxs("svg",{viewBox:`0 0 ${fr} ${It}`,role:"img",children:[go(o).map((g,w)=>u.jsxs("g",{children:[u.jsx("line",{x1:Tn.left,x2:fr-Tn.right,y1:c(g),y2:c(g),stroke:"#e5e7eb",strokeWidth:1}),u.jsx("text",{x:Tn.left-8,y:c(g)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(g))})]},w)),r.map((g,w)=>u.jsx("text",{x:Tn.left+w*h+h/2,y:It-Tn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:g},g)),u.jsx("text",{x:fr/2,y:It-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.devteam.xAxis,a)}),u.jsx("text",{x:16,y:It/2,transform:`rotate(-90 16 ${It/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.devteam.yAxis,a)}),E.map(g=>u.jsx("rect",{x:g.x,y:g.y,width:p,height:g.h,fill:g.fill,"data-dev-seg":!0,"data-dev-seg-role":g.role,"aria-label":g.label},g.key))]}),u.jsx("div",{className:"dev-stack-legend","data-dev-stack-legend":!0,children:n.map((g,w)=>u.jsxs("span",{"data-dev-stack-chip":g.id,className:g.chartReady?"dev-stack-chip":"dev-stack-chip dim",children:[u.jsx("span",{className:"dev-stack-swatch",style:{background:yu[w%yu.length]},"aria-hidden":"true"}),g.name]},g.id))}),t&&u.jsx("p",{className:"dev-chart-note","data-dev-chart-incomplete":!0,children:v(b.devteam.incomplete,a)})]})]})}function S4({lang:e,values:n,group:t}){const a=Mb(n,t??b0),r=!a.ok,i=a.roles.map(c=>({id:c.id,name:g0(n,`${c.id}.name`)||c.id,chartReady:c.chartReady,periods:c.periods})),o=a.roles.filter(c=>c.chartReady).length;return u.jsxs(u.Fragment,{children:[u.jsx(b4,{chartKey:"management",title:v(b.devteam.chartMgmt,e),series:a.management,color:"#2563eb",lang:e,pending:r}),o>0?u.jsx(x4,{title:v(b.devteam.chartStaff,e),roles:i,incomplete:o<a.roles.length,lang:e}):u.jsxs("section",{"data-tir-chart-card":!0,children:[u.jsx("h4",{children:v(b.devteam.chartStaff,e)}),u.jsx("p",{className:"hint","data-chart-pending":!0,children:v(b.devteam.pending,e)})]})]})}function w4(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function T4({topicId:e,lang:n}){const[t,a]=q.useState(null);q.useEffect(()=>{let i=!1;const o=[];return(async()=>{const c=await Dl(Pu(e));let h=fC[e][n];if(c!==void 0)try{const g=JSON.parse(c),w=n==="zh"?g.zh:g.en;typeof w=="string"&&w.length>0&&(h=w)}catch{}const p={guide:h},y=await ot(qu(e));if((y==null?void 0:y.blob)!==void 0){const g=w4(y.blob);g!==""&&o.push(g),p.doc={href:g}}else if((y==null?void 0:y.url)!==void 0)y.url!==""&&(p.doc={href:y.url});else{const g=Zh[e];g!==void 0&&(p.doc={href:g})}const E=await ot($u(e));if(E!==void 0&&(p.video=E),!i)a(p);else for(const g of o)URL.revokeObjectURL(g)})(),()=>{i=!0}},[e,n]);const r=Sb[e];return u.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[u.jsx("h3",{children:v(r,n)}),u.jsxs("div",{"data-topic-guide":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(b.tutorial.guideHeading,n)}),u.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&u.jsxs("div",{"data-topic-doc-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(b.tutorial.docHeading,n)}),u.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:v(b.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&u.jsxs("div",{"data-topic-video-slot":!0,children:[u.jsx("p",{className:"tutorial-label",children:v(b.tutorial.videoHeading,n)}),u.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>ad(t.video),children:v(b.tutorial.playVideo,n)})]})]})}const E4=[1,2,3],z4={1:b.sessions.s1,2:b.sessions.s2,3:b.sessions.s3};function C4({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return u.jsxs("nav",{className:"session-nav","aria-label":v(b.a11y.mainNav,n),children:[u.jsx("ol",{className:"session-list",children:E4.map(i=>u.jsx("li",{children:u.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[v(z4[i],n),t.has(i)&&u.jsxs("span",{className:"session-flag",children:[" · ",v(b.nav.blocked,n)]})]})},i))}),u.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?v(b.nav.blocked,n):""})]})}const Cy=new Map;function N4(e){const n=Cy.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Cy.set(e.test,t),t}function j4(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let o;try{o=N4(i)(n,t)}catch(c){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${c instanceof Error?c.message:String(c)}`,en:`Validation rule ${i.id} could not run: ${c instanceof Error?c.message:String(c)}`}});continue}o===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function _4(e,n,t){const a=[];for(const r of e)a.push(...j4(r,n[r],n,t.get(r)));return a}function O4(e){return e.some(n=>n.level==="error")}const Ny={1:"product",2:"gtm",3:"operation"},A4=new Set(["s1.08-rd-investment","s1.09-team-and-span","s1.10-service-cost-to-serve"]),gu="s1.08-rd-investment",D4="s1.09-team-and-span",jy="s1.10-service-cost-to-serve",R4=new Set(["s3.02-span-of-control"]),M4={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"},"s3.02-span-of-control":{zh:"支援服務對你生意的角色",en:"The Role of Support & Service to Your Business"}};function _y(e){const n=new Set;for(const t of po)for(const a of t.items)if(a.lessons.includes(e))for(const r of a.lessons)n.add(r);return[...n]}function Oy({tabs:e,activeUnitId:n,lang:t,onPick:a}){return e.length<2?null:u.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var c;const i=M4[r]??((c=Ti.find(h=>h.id===r))==null?void 0:c.title)??{zh:r,en:r},o=R4.has(r)&&r!==n;return u.jsx("button",{type:"button",className:o?"unit-tab unit-tab--reserved":"unit-tab","data-unit-tab":r,"aria-current":r===n?"true":void 0,"aria-disabled":o?"true":void 0,onClick:o?void 0:()=>a(r),children:v(i,t)},r)})})}const B4={zh:"回選單",en:"Back to menu"};function bu(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Af(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function U4({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:o="zh",onLangChange:c=()=>{},onLogout:h,planInfo:p,companyName:y,userName:E,onSave:g,onSaveAs:w}){const[S,_]=q.useState(t),[B,j]=q.useState(n),[z,A]=q.useState(!1),[D,I]=q.useState(()=>{const ve=Vu(t).length;return ve===0?0:Math.min(Math.max(a,0),ve-1)}),Z=e5(e),J=Eb(e),[re,he]=q.useState(1),ce=Math.min(re,J.bundling.streamCount),Ge=q.useMemo(()=>{var ve;return((ve=c0(po,{progress:B,values:Z.values}).sections.find(Ce=>Ce.section.id===Ny[S]))==null?void 0:ve.rows)??[]},[B,Z.values,S]),De=q.useMemo(()=>({...uz(),...Z.values}),[Z.values]),hn=q.useMemo(()=>Vu(S),[S]),Ye=q.useMemo(()=>Qv(S),[S]),{rowsFor:mn,memberIds:te,advanced:ye}=q.useMemo(()=>{const ve=new Map;for(const sn of Ye)ve.set(sn.id,sn);const Ce=new Set,Oe=new Map;for(const sn of hn){const Ht=[];for(const bn of sn.drivers){const Tt=ve.get(bn);Tt!==void 0&&(Ht.some($=>$.id===bn)||Ht.push(Tt))}const tt=uy[sn.id];if(tt!==void 0)for(const bn of Ye)bn.id.startsWith(tt)&&!Ht.some(Tt=>Tt.id===bn.id)&&Ht.push(bn);const Cn=Dc(Ht,Ye);Oe.set(sn.id,Cn);for(const bn of Cn){const Tt=bn.kind==="series"?bn.series.drivers:[bn.driver];for(const $ of Tt)Ce.add($.id)}}return{rowsFor:Oe,memberIds:[...Ce],advanced:y5(S,Ye,new Set([...Ce,...Ye.filter(sn=>KC(sn.id)).map(sn=>sn.id)]))}},[hn,Ye,S]),F=q.useMemo(()=>I5(J.bundling),[J.bundling]),de=q.useMemo(()=>{const ve=Z.values,Ce=Cn=>{const bn=ve[Cn];return bn===void 0||bn===""},Oe=new Set,sn=Qv(1),Ht=new Map(sn.map(Cn=>[Cn.id,Cn]));for(const Cn of Vu(1)){const bn=new Set(Cn.drivers),Tt=new Set(Cn.drivers),$=Cn.drivers.map(oe=>Ht.get(oe)).filter(oe=>oe!==void 0);for(const oe of Dc($,sn)){const Ue=oe.kind==="series"?oe.series.drivers:[oe.driver];for(const Ft of Ue)bn.has(Ft.id)||Tt.add(Ft.id)}for(const oe of Tt)Oe.add(oe)}for(const Cn of F)Oe.add(Cn);const tt={};for(const Cn of Oe){const bn=/^product\.stream\.([123])\./.exec(Cn);bn!==null&&Ce(Cn)&&(tt[Number(bn[1])]=!0)}return tt},[Z.values,F]),K=q.useMemo(()=>{const ve=new Map;for(const Ce of Ye)ve.set(Ce.id,Ce.sanityRules);return ve},[Ye]),ae=q.useMemo(()=>_4([...new Set([...te,...ye.map(ve=>ve.id),...F])],De,K),[te,ye,F,De,K]),Se=q.useMemo(()=>O4(ae)?new Set([S]):new Set,[ae,S]),Ke=q.useMemo(()=>({values:De}),[De]),nn=d0(Ke),Fe=q.useRef(S);q.useEffect(()=>{Fe.current!==S&&(Fe.current=S,I(0))},[S]);const ee=hn[D],tn=(ee!==void 0?mn.get(ee.id):void 0)??[],et=(()=>{const ve=ee!==void 0?B[ee.id]??"todo":"todo";return ve in Df?ve:"todo"})(),{dirty:St,save:nt}=Z;q.useEffect(()=>{St&&nt().catch(()=>{})},[St,nt]);const wt=Z.flushPending;q.useEffect(()=>()=>{wt()},[wt]);const me=q.useCallback(ve=>{(async()=>{try{await Z.save()}catch{}ve()})()},[Z]),pe=q.useCallback(ve=>{j(Ce=>{const Oe={...Ce,...ve};return u0(e,{tutorialProgress:Oe}),Oe})},[e]),Me=q.useCallback((ve,Ce)=>pe({[ve]:Ce}),[pe]),ne=q.useMemo(()=>({lessonsFor(ve){const Ce=new Set;for(const Oe of ve)for(const sn of lC(Oe))Ce.add(sn);return Ti.filter(Oe=>Ce.has(Oe.id))},progress:B,onMark:Me}),[B,Me]),Be=q.useCallback(ve=>{A(!1),_(ve),pe({[wz]:String(ve)})},[pe]),pn=q.useCallback(ve=>{const Ce=bb(ve);Ce!==void 0&&(i??(()=>{}))(Ce)},[i]),zn=ee!==void 0&&(ee.id===da||ee.id===Aa||ee.id in uy),ge=ee!==void 0&&A4.has(ee.id),Ei=zn&&ee!==void 0?hC[ee.id]??[]:[];return u.jsxs("div",{className:zn?"shell shell--full":"shell",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("span",{className:"shell-brand",children:v(b.brand,o)}),u.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:v(b.home.designedBy,o)}),u.jsx(vo,{companyName:y,userName:E})]}),u.jsx("span",{className:"header-spacer"}),r!==void 0&&u.jsx(yi,{onClick:r,children:v(B4,o)}),p!==void 0&&u.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:u.jsx(YC,{lang:o,name:p.name,version:p.version,compact:!0,completion:{preparedByName:p.preparedByName,preparedByTitle:p.preparedByTitle},onSave:g!==void 0?ve=>me(()=>g(ve)):void 0,onSaveAs:w!==void 0?ve=>me(()=>w(ve)):void 0,saveError:Z.error??J.error??null,lastSavedAt:Z.lastSavedAt,filledCount:Object.keys(Z.values).length})}),u.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[v(b.language,o),u.jsxs("select",{id:"wizard-lang",value:o,onChange:ve=>c(ve.currentTarget.value),children:[u.jsx("option",{value:"zh",children:"中文"}),u.jsx("option",{value:"en",children:"English"})]})]}),u.jsx("button",{type:"button","data-wizard-logout":!0,onClick:h,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(b.home.logout,o)})]}),p!==void 0&&u.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[p.name,p.version!==void 0?` · v${p.version}`:""]}),u.jsx(C4,{current:S,lang:o,blocked:Se,onGo:Be}),Ge.length>0&&u.jsx(kC,{sectionId:Ny[S],rows:Ge,current:{session:S,unitIndex:D},lang:o,onJump:i??(()=>{})}),u.jsxs("main",{className:"shell-main wizard-main",children:[z?u.jsx(L4,{lang:o,projection:nn,onRestart:()=>Be(1)}):zn?u.jsxs(u.Fragment,{children:[ee!==void 0&&u.jsx(Oy,{tabs:_y(ee.id),activeUnitId:ee.id,lang:o,onPick:pn}),u.jsxs("div",{className:(ee==null?void 0:ee.id)===da?"rs-layout rs-layout--tree":(ee==null?void 0:ee.id)===Aa||ge?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[u.jsxs("div",{className:"wizard-form",children:[ee!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ee.id,children:[u.jsx("h2",{children:v(ee.title,o)}),ee.id===da||ee.id===Aa||ee.id===gu?u.jsx(H4,{unitId:ee.id,lang:o,...ee.id===gu?{label:b.tir.lessonRnD}:{}}):u.jsxs("p",{className:"hint",children:[ee.runtimeMinutes," ",v(b.unit.runtime,o)," ·"," ",v(Df[et],o)]})]}),u.jsxs(Ac,{className:"wizard-card",children:[(ee==null?void 0:ee.id)===gu?u.jsx(T5,{rows:tn,values:De,filled:Z.values,lang:o,violations:ae,onChange:(ve,Ce)=>Z.setValue(ve,Ce)}):(ee==null?void 0:ee.id)===D4?u.jsx(zy,{rows:tn,values:De,filled:Z.values,lang:o,violations:ae,onChange:(ve,Ce)=>Z.setValue(ve,Ce)}):(ee==null?void 0:ee.id)===jy?u.jsx(zy,{group:Ty,rows:tn,values:De,filled:Z.values,lang:o,violations:ae,onChange:(ve,Ce)=>Z.setValue(ve,Ce)}):(ee==null?void 0:ee.id)===Aa?u.jsx(Y5,{planId:e,lang:o,values:De,filled:Z.values,violations:ae,onChange:(ve,Ce)=>Z.setValue(ve,Ce),bundlingState:J,activeStream:ce,onSelectStream:he,sessionDrivers:Ye,unfilledStreams:de}):(ee==null?void 0:ee.id)===da?u.jsx(b5,{planId:e,lang:o,values:De,onChange:(ve,Ce)=>Z.setValue(ve,Ce),bundlingState:J,unfilledStreams:de}):u.jsx(Wr,{rows:tn,values:De,filled:Z.values,lang:o,violations:ae,teaching:ne,onChange:(ve,Ce)=>Z.setValue(ve,Ce)}),tn.length===0&&(ee==null?void 0:ee.id)!==da&&(ee==null?void 0:ee.id)!==Aa&&u.jsx("p",{className:"hint",children:v(b.form.noUnitDrivers,o)})]}),u.jsx(fy,{drivers:ye,values:De,lang:o,violations:ae,onChange:(ve,Ce)=>Z.setValue(ve,Ce)})]}),(ee==null?void 0:ee.id)===da&&u.jsx(N5,{bundling:J.bundling,values:De,lang:o}),(ee==null?void 0:ee.id)===Aa&&u.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[u.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:v(b.pricing.chartsHeading,o)}),u.jsx(K5,{lang:o,values:De,filled:Z.values,bundling:J.bundling,sessionDrivers:Ye,activeStream:ce})]}),ge&&u.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[u.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:v(b.tir.chartsHeading,o)}),(ee==null?void 0:ee.id)===gu?u.jsx(G5,{lang:o,values:De,filled:Z.values,projection:nn}):u.jsx(S4,{lang:o,values:De,group:(ee==null?void 0:ee.id)===jy?Ty:void 0})]}),u.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((ee==null?void 0:ee.id)===da||(ee==null?void 0:ee.id)===Aa||ge)&&u.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(b.tree.tutorialHeading,o)}),Ei.map(ve=>u.jsx(T4,{topicId:ve,lang:o},ve)),ee!==void 0&&!ge&&ee.id!==da&&ee.id!==Aa&&u.jsx(eo,{lang:o,projection:nn})]})]})]}):u.jsxs("div",{className:"wizard-form",children:[ee!==void 0&&u.jsx(Oy,{tabs:_y(ee.id),activeUnitId:ee.id,lang:o,onPick:pn}),ee!==void 0&&u.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ee.id,children:[u.jsx("h2",{children:v(ee.title,o)}),u.jsxs("p",{className:"hint",children:[ee.runtimeMinutes," ",v(b.unit.runtime,o)," ·"," ",v(Df[et],o)]})]}),u.jsxs(Ac,{className:"wizard-card",children:[u.jsx(Wr,{rows:tn,values:De,filled:Z.values,lang:o,violations:ae,teaching:ne,onChange:(ve,Ce)=>Z.setValue(ve,Ce)}),tn.length===0&&(ee==null?void 0:ee.id)!==da&&(ee==null?void 0:ee.id)!==Aa&&u.jsx("p",{className:"hint",children:v(b.form.noUnitDrivers,o)})]}),u.jsx(fy,{drivers:ye,values:De,lang:o,violations:ae,onChange:(ve,Ce)=>Z.setValue(ve,Ce)})]}),u.jsx("aside",{className:"wizard-summary","aria-label":v(b.a11y.summaryRegion,o),children:!zn&&u.jsx(eo,{lang:o,projection:nn})})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(b.localFirst,o)})})]})}const Df={todo:b.unit.todo,read:b.unit.read,done:b.unit.done};function H4({unitId:e,lang:n,label:t}){const[a,r]=q.useState(void 0);return q.useEffect(()=>{let i=!1;return(async()=>{const o=await ot(gs(e));i||r(c=>(c==null?void 0:c.url)===(o==null?void 0:o.url)&&(c==null?void 0:c.blob)===(o==null?void 0:o.blob)?c:o)})(),()=>{i=!0}}),u.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&ad(a)},style:{fontSize:12,padding:"2px 10px"},children:v(t??b.unit.lessonVideo,n)})}function eo({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return u.jsxs(Ac,{className:"summary-card",children:[u.jsx("h2",{children:v(b.summary.title,e)}),r!==null&&u.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[v(b.summary.error,e),": ",r]}),r===null&&t===null&&a&&u.jsx("p",{role:"status","aria-live":"polite",children:v(b.summary.computing,e)}),r===null&&t===null&&!a&&u.jsx("p",{role:"status","aria-live":"polite",children:v(b.summary.waiting,e)}),t!==null&&u.jsx(k4,{lang:e,result:t})]})}function k4({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:v(b.summary.revenue,e),value:bu(n.annual.revenue[0]??0,e)},{label:v(b.summary.grossProfit,e),value:bu(n.annual.grossProfit[0]??0,e)},{label:v(b.summary.ebitda,e),value:bu(n.annual.ebitda[0]??0,e)},{label:v(b.summary.cashTrough,e),value:bu(t,e)},{label:v(b.summary.runway,e),value:a>0?v(b.summary.months,e).replace("{n}",String(a)):v(b.summary.never,e)}];return u.jsx("dl",{className:"summary-rows",children:r.map(i=>u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:i.label}),u.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function L4({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return u.jsxs(Ac,{labelledBy:a,className:"wizard-card finish-card",children:[u.jsx("h2",{id:a,children:v(b.finish.title,e)}),u.jsx("p",{children:v(b.finish.lede,e)}),r!==null&&u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(b.summary.year,e)}),u.jsx("th",{scope:"col",children:v(b.summary.revenue,e)}),u.jsx("th",{scope:"col",children:v(b.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:v(b.summary.ebitda,e)})]})}),u.jsx("tbody",{children:r.annual.revenue.map((i,o)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(b.summary.yearN,e).replace("{n}",String(o+1))}),u.jsx("td",{className:"tabular",children:Af(r.annual.revenue[o]??0,e)}),u.jsx("td",{className:"tabular",children:Af(r.annual.grossProfit[o]??0,e)}),u.jsx("td",{className:"tabular",children:Af(r.annual.ebitda[o]??0,e)})]},o))})]})}),u.jsx("h3",{children:v(b.finish.nextSteps,e)}),u.jsxs("ul",{children:[u.jsx("li",{children:v(b.finish.step1,e)}),u.jsx("li",{children:v(b.finish.step2,e)}),u.jsx("li",{children:v(b.finish.step3,e)})]}),u.jsx(yi,{disabled:!0,hint:v(b.finish.exportPlaceholder,e),children:v(b.finish.exportPlaceholder,e)}),u.jsx(yi,{onClick:t,children:v(b.finish.restart,e)})]})}function Pi(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Jr(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function Y4({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const o=d0({values:e}),c=o.result;return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:v(b.tools.simulation,n)}),u.jsx(vo,{companyName:r,userName:i})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(yi,{onClick:t,children:v(b.home.backToMenu,n)}),a&&u.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.logout,n)})]}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(b.simulation.hint,n)}),u.jsx(eo,{lang:n,projection:o}),o.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(b.summary.error,n),": ",o.error]}),u.jsx("h2",{style:{marginTop:20},children:v(b.simulation.tableHeading,n)}),c!==null&&u.jsx(Bb,{lang:n,result:c}),c===null&&u.jsx("p",{role:"status","aria-live":"polite",children:o.loading?v(b.summary.computing,n):v(b.summary.waiting,n)}),u.jsx("h2",{style:{marginTop:20},children:v(b.simulation.curves,n)}),c!==null&&u.jsx(Ub,{lang:n,result:c})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(b.home.footer,n)})})]})}function Bb({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return u.jsxs("div",{className:"wide-scroll",children:[u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(b.summary.year,e)}),u.jsx("th",{scope:"col",children:v(b.summary.revenue,e)}),u.jsx("th",{scope:"col",children:v(b.summary.grossProfit,e)}),u.jsx("th",{scope:"col",children:v(b.summary.ebitda,e)}),u.jsx("th",{scope:"col",children:v(b.simulation.cumCash,e)})]})}),u.jsx("tbody",{children:n.annual.revenue.map((a,r)=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(b.summary.yearN,e).replace("{n}",String(r+1))}),u.jsx("td",{className:"tabular",children:Jr(n.annual.revenue[r]??0,e)}),u.jsx("td",{className:"tabular",children:Jr(n.annual.grossProfit[r]??0,e)}),u.jsx("td",{className:"tabular",children:Jr(n.annual.ebitda[r]??0,e)}),u.jsx("td",{className:"tabular",children:Jr(t(r),e)})]},r))})]}),u.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[v(b.summary.cashTrough,e),"：",Pi(Math.min(...n.annual.cumCashflow),e)]})]})}function Ub({lang:e,result:n}){const t=[{label:v(b.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:v(b.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:v(b.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:v(b.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,o=t.flatMap(g=>g.points),c=Math.min(...o),p=Math.max(...o)-c||1,y=(g,w)=>i+g/Math.max(1,w-1)*(a-2*i),E=g=>r-i-(g-c)/p*(r-2*i);return u.jsxs("div",{"data-curve-chart":!0,children:[u.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(g=>u.jsx("polyline",{points:g.points.map((w,S)=>`${y(S,g.points.length)},${E(w)}`).join(" "),fill:"none",stroke:g.color,strokeWidth:2},g.label))}),u.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(g=>u.jsx("span",{style:{color:g.color},children:g.label},g.label))})]})}const xu=["l1","l2","l3"];function q4({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:o}){const c=c0(po,{progress:e.tutorialProgress,values:e.values}),h=d0({values:e.values}),p=td.filter(S=>e.values[S.id]!==void 0),y=h.result,E=a===void 0,g=v(a===void 0?b.tools.reporting:b.reports[a],n),w=u.jsx("p",{role:"status","aria-live":"polite",children:h.loading?v(b.summary.computing,n):v(b.summary.waiting,n)});return u.jsxs("div",{className:"shell",children:[u.jsxs("main",{className:"shell-main",children:[u.jsxs("header",{className:"shell-header",children:[u.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[u.jsx("h1",{style:{margin:0},children:g}),u.jsx(vo,{companyName:i,userName:o})]}),u.jsx("span",{className:"header-spacer"}),u.jsx(yi,{onClick:t,children:v(b.home.backToMenu,n)}),r&&u.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.logout,n)})]}),E&&u.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[u.jsx("h2",{children:v(b.reporting.infoHeading,n)}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reporting.planName,n)}),u.jsx("dd",{children:e.name!==""?e.name:v(b.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reporting.company,n)}),u.jsx("dd",{children:e.company?e.company:v(b.reporting.notFilled,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reporting.preparedBy,n)}),u.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:v(b.reporting.notFilled,n)})]}),e.version!==void 0&&u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.version.label,n)}),u.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[u.jsx(eo,{lang:n,projection:h}),h.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(b.summary.error,n),": ",h.error]})]}),(E||a==="kpi")&&u.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(b.reporting.progressHeading,n)}),u.jsxs("p",{children:[v(b.home.totalProgress,n)," ",u.jsxs("strong",{children:[c.overallDone," / ",c.overallTotal]}),"（",c.overallPct,"%）"]})]}),E&&u.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(b.reporting.figuresHeading,n)}),u.jsx(eo,{lang:n,projection:h}),h.error!==null&&u.jsxs("p",{className:"msg-error",role:"alert",children:[v(b.summary.error,n),": ",h.error]})]}),a==="projection"&&u.jsxs(u.Fragment,{children:[u.jsx("h2",{style:{marginTop:20},children:v(b.simulation.tableHeading,n)}),y!==null?u.jsx(Bb,{lang:n,result:y}):w,u.jsx("h2",{style:{marginTop:20},children:v(b.simulation.curves,n)}),y!==null&&u.jsx(Ub,{lang:n,result:y})]}),a==="investment"&&u.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:y===null?w:u.jsxs(u.Fragment,{children:[u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reportMetrics.irr,n)}),u.jsx("dd",{className:"tabular",children:y.metrics.irr===null?"—":`${(y.metrics.irr*100).toFixed(1)}%`})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reportMetrics.payback,n)}),u.jsx("dd",{className:"tabular",children:v(b.summary.months,n).replace("{n}",Jr(y.metrics.paybackMonths,n))})]})]}),u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),xu.map(S=>u.jsx("th",{scope:"col",children:S.toUpperCase()},S))]})}),u.jsxs("tbody",{children:[u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(b.reportMetrics.npv,n)}),xu.map(S=>u.jsx("td",{className:"tabular",children:Pi(y.metrics.npv[S],n)},S))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(b.reportMetrics.ev,n)}),xu.map(S=>u.jsx("td",{className:"tabular",children:Pi(y.metrics.enterpriseValue[S],n)},S))]}),u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(b.reportMetrics.tvs,n)}),xu.map(S=>u.jsx("td",{className:"tabular",children:`${(y.metrics.terminalValueShare[S]*100).toFixed(1)}%`},S))]})]})]})}),u.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(b.reportMetrics.tiersHint,n)})]})}),a==="customers"&&u.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:y===null?w:u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col","aria-hidden":"true"}),y.metrics.cac.map((S,_)=>u.jsx("th",{scope:"col",children:v(b.summary.yearN,n).replace("{n}",String(_+1))},_))]})}),u.jsx("tbody",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(b.reportMetrics.cac,n)}),y.metrics.cac.map((S,_)=>u.jsx("td",{className:"tabular",children:Number.isNaN(S)?"—":Pi(S,n)},_))]})})]})}),u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reportMetrics.ltv,n)}),u.jsx("dd",{className:"tabular",children:y.metrics.ltv===null?"—":Pi(y.metrics.ltv,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reportMetrics.ltvToCac,n)}),u.jsx("dd",{className:"tabular",children:y.metrics.ltvToCac===null?"—":y.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&u.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:y===null?w:u.jsxs("dl",{className:"summary-rows",children:[u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.summary.runway,n)}),u.jsx("dd",{className:"tabular",children:y.metrics.runwayMonths>0?v(b.summary.months,n).replace("{n}",Jr(y.metrics.runwayMonths,n)):v(b.summary.never,n)})]}),u.jsxs("div",{className:"summary-row",children:[u.jsx("dt",{children:v(b.reportMetrics.peakFunding,n)}),u.jsx("dd",{className:"tabular",children:Pi(y.metrics.peakFunding,n)})]})]})}),E&&u.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[u.jsx("h2",{children:v(b.reporting.driversHeading,n)}),p.length===0?u.jsx("p",{children:v(b.reporting.noDrivers,n)}):u.jsx("div",{className:"wide-scroll",children:u.jsxs("table",{className:"md-table",children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:v(b.form.driverLabel,n)}),u.jsx("th",{scope:"col",children:v(b.summary.year,n)})]})}),u.jsx("tbody",{children:p.map(S=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v(S.label,n)}),u.jsx("td",{className:"tabular",children:$4(e.values[S.id],n)})]},S.id))})]})})]})]}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:v(b.home.footer,n)})})]})}function $4(e,n){return typeof e=="number"?Jr(e,n):String(e)}function P4(){const[e,n]=q.useState(null),[t,a]=q.useState(null),[r,i]=q.useState(null),[o,c]=q.useState(null),[h,p]=q.useState(void 0),y=()=>{(async()=>{const K=await ot(Yu);(K==null?void 0:K.blob)!==void 0&&typeof URL.createObjectURL=="function"?p(URL.createObjectURL(K.blob)):p(void 0)})()},[E,g]=q.useState(void 0),[w,S]=q.useState([]),[_,B]=q.useState(!1),[j,z]=q.useState(()=>vz()),A=K=>{z(K),ny(K),r!==null&&fz(r,K)},D=yb,I=K=>(async()=>{try{i(K),B(!1);const ae=await xs(K),Se=(ae==null?void 0:ae.role)==="admin";c(Se?"admin":"user"),g(ae==null?void 0:ae.company),(ae==null?void 0:ae.lang)!==void 0&&ae.lang!==j&&(z(ae.lang),ny(ae.lang)),await oz();const nn=(await fa()).filter(Fe=>Fe.savedAt!==void 0&&(!Fe.owner||Fe.owner===K))[0]??await Ef(v(b.brand,(ae==null?void 0:ae.lang)??j),K,(ae==null?void 0:ae.company)!==void 0?ae.company:void 0);n(nn),S(await fa()),hn(),y(),he(Se?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(D,JSON.stringify({username:K}))}catch(ae){a(ae instanceof Error?ae.message:String(ae))}})(),Z=q.useRef(!1);q.useEffect(()=>{Z.current||(Z.current=!0,(async()=>{const K=localStorage.getItem(D);if(K===null)return;let ae="";try{ae=JSON.parse(K).username??""}catch{localStorage.removeItem(D);return}if(ae===""){localStorage.removeItem(D);return}if(await xs(ae)===void 0){localStorage.removeItem(D);return}await I(ae)})())},[]);const J=()=>{localStorage.removeItem(D),i(null),c(null),he({kind:"menu"})},[re,he]=q.useState({kind:"menu"}),[ce,Ge]=q.useState({intro:!1,modules:{},handouts:{}}),De=async()=>{const K=await ot(ib)!==void 0,ae={};for(const Ke of Js)ae[Ke.id]=await ot(lb(Ke.id))!==void 0;const Se={};for(const Ke of Js)Se[Ke.id]=await ot(Us(Ke.id))!==void 0;return{intro:K,modules:ae,handouts:Se}},hn=()=>{De().then(Ge)},[Ye,mn]=q.useState(void 0),te=()=>{Dl("disclaimer").then(mn)},ye=K=>{(async()=>{const ae=await ot(K);ae!==void 0&&ad(ae)})()},F=K=>{(async()=>{const ae=await ot(Us(K));if((ae==null?void 0:ae.blob)!==void 0&&typeof URL.createObjectURL=="function"){const Se=URL.createObjectURL(ae.blob),Ke=document.createElement("a");Ke.href=Se,Ke.download=`${K}.pdf`,document.body.appendChild(Ke),Ke.click(),Ke.remove(),URL.revokeObjectURL(Se)}})()},de=()=>{hn(),te(),y(),(async()=>{if(r!==null){const K=await xs(r);g(K==null?void 0:K.company)}})()};return q.useEffect(()=>{hn(),te(),y()},[]),re.kind==="admin"?u.jsx(pC,{lang:j,onBack:()=>he({kind:"menu"}),onChanged:de,onLogout:J,userName:r??"",companyName:E}):r===null?u.jsx(pz,{lang:j,logoUrl:h,onSignedIn:K=>{I(K)}}):t!==null?u.jsxs("div",{className:"shell",children:[u.jsx("main",{className:"shell-main",children:u.jsx("p",{className:"msg-error",role:"alert",children:t})}),u.jsx("footer",{className:"shell-footer",children:u.jsx("span",{children:b.localFirst.zh})})]}):e===null?u.jsx("div",{className:"shell",children:u.jsx("main",{className:"shell-main",children:u.jsx("p",{role:"status","aria-live":"polite",children:b.summary.computing.zh})})}):re.kind==="wizard"?u.jsx(U4,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:re.target.session,initialUnit:re.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:E,userName:r??"",onSave:K=>{(async()=>{const ae=await u0(e.id,K!==void 0?{preparedByName:K.preparedByName,preparedByTitle:K.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});ae!==void 0&&n(ae),S(await fa())})()},onSaveAs:K=>{(async()=>{const ae=await iz(e,K);S(await fa()),n(ae)})()},onExit:()=>{(async()=>{await Nc();const K=await Ku(e.id);K!==void 0&&n(K),S(await fa()),he({kind:"menu"})})()},onJump:K=>{(async()=>{await Nc();const ae=await Ku(e.id);ae!==void 0&&n(ae),he({kind:"wizard",target:K})})()},lang:j,onLangChange:A,onLogout:J},`${String(e.id)}:${String(re.target.session)}:${String(re.target.unitIndex)}`):re.kind==="simulation"||re.kind==="reporting"?re.kind==="simulation"?u.jsx(Y4,{values:e.values,lang:j,onBack:()=>he({kind:"menu"}),onLogout:J,companyName:E,userName:r??""}):u.jsx(q4,{plan:e,lang:j,section:re.section,onBack:()=>he({kind:"menu"}),onLogout:J,companyName:E,userName:r??""}):u.jsx(cC,{progress:e.tutorialProgress,values:e.values,lang:j,onLangChange:A,companyName:E,userName:r??"",planOpened:_,isAdmin:o==="admin",logoUrl:h,onOpenItem:K=>he({kind:"wizard",target:K}),onOpenTool:K=>he({kind:K}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:w.filter(K=>K.savedAt!==void 0&&(!K.owner||K.owner===r)).map(K=>({id:K.id,name:K.name,version:K.version,updatedAt:K.updatedAt,versionFamilyId:K.versionFamilyId,versionNote:K.versionNote,preparedByName:K.preparedByName})),onLogout:J,onSwitchPlan:K=>{(async()=>{const ae=await Ku(K);ae!==void 0&&(n(ae),B(!0))})()},onNewPlan:K=>{(async()=>{const ae=r!==null?await xs(r):void 0,Se=await Ef(K.name,r??void 0,ae==null?void 0:ae.company,{version:K.version.trim()!==""?K.version.trim():"0.0",versionNote:K.usage,preparedByName:K.completedBy,saved:!0});S(await fa()),n(Se),B(!0)})()},onDeletePlan:(K,ae)=>(async()=>{if(!await fb(r??"",ae))return!1;const Ke=(e==null?void 0:e.id)===K;await lz(K);const nn=await fa();if(S(nn),Ke){const ee=nn.filter(tn=>tn.savedAt!==void 0&&(!tn.owner||tn.owner===r))[0]??await Ef(v(b.brand,j),r??void 0,E!==void 0&&E!==""?E:void 0);n(ee)}return!0})(),mediaHasVideo:ce,onPlayVideo:ye,mediaHasHandout:ce.handouts,onOpenHandout:F,onOpenAdmin:()=>he({kind:"admin"}),onOpenReport:K=>he({kind:"reporting",section:K}),disclaimer:Ye})}typeof document<"u"&&HT(RT,document);const Hb=document.getElementById("root");if(Hb===null)throw new Error("main: #root is missing from index.html");DT.createRoot(Hb).render(u.jsx(q.StrictMode,{children:u.jsx(P4,{})}));export{m0 as C,Wh as E,_b as M,h0 as S,tN as a,aN as b,J5 as c,X5 as d,Ob as e,i4 as f,rd as g,v4 as h,e4 as i,n4 as j,Ve as n,a4 as p,v0 as r,rN as s,r4 as u,Gn as z};
