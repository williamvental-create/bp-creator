var CS=Object.defineProperty;var _S=(e,n,t)=>n in e?CS(e,n,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[n]=t;var qi=(e,n,t)=>_S(e,typeof n!="symbol"?n+"":n,t);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=t(r);fetch(r.href,i)}})();var Sp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function OS(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var tg={exports:{}},Ic={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var AS=Symbol.for("react.transitional.element"),MS=Symbol.for("react.fragment");function ag(e,n,t){var a=null;if(t!==void 0&&(a=""+t),n.key!==void 0&&(a=""+n.key),"key"in n){t={};for(var r in n)r!=="key"&&(t[r]=n[r])}else t=n;return n=t.ref,{$$typeof:AS,type:e,key:a,ref:n!==void 0?n:null,props:t}}Ic.Fragment=MS;Ic.jsx=ag;Ic.jsxs=ag;tg.exports=Ic;var l=tg.exports,rg={exports:{}},Ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym=Symbol.for("react.transitional.element"),DS=Symbol.for("react.portal"),RS=Symbol.for("react.fragment"),kS=Symbol.for("react.strict_mode"),BS=Symbol.for("react.profiler"),US=Symbol.for("react.consumer"),HS=Symbol.for("react.context"),LS=Symbol.for("react.forward_ref"),$S=Symbol.for("react.suspense"),qS=Symbol.for("react.memo"),ig=Symbol.for("react.lazy"),YS=Symbol.for("react.activity"),PS=Symbol.for("react.view_transition"),wp=Symbol.iterator;function IS(e){return e===null||typeof e!="object"?null:(e=wp&&e[wp]||e["@@iterator"],typeof e=="function"?e:null)}var lg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sg=Object.assign,og={};function Il(e,n,t){this.props=e,this.context=n,this.refs=og,this.updater=t||lg}Il.prototype.isReactComponent={};Il.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Il.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ug(){}ug.prototype=Il.prototype;function gm(e,n,t){this.props=e,this.context=n,this.refs=og,this.updater=t||lg}var bm=gm.prototype=new ug;bm.constructor=gm;sg(bm,Il.prototype);bm.isPureReactComponent=!0;var Tp=Array.isArray;function Zf(){}var cn={H:null,A:null,T:null,S:null},cg=Object.prototype.hasOwnProperty;function xm(e,n,t){var a=t.ref;return{$$typeof:ym,type:e,key:n,ref:a!==void 0?a:null,props:t}}function KS(e,n){return xm(e.type,n,e.props)}function Sm(e){return typeof e=="object"&&e!==null&&e.$$typeof===ym}function VS(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Ep=/\/+/g;function nf(e,n){return typeof e=="object"&&e!==null&&e.key!=null?VS(""+e.key):n.toString(36)}function GS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Zf,Zf):(e.status="pending",e.then(function(n){e.status==="pending"&&(e.status="fulfilled",e.value=n)},function(n){e.status==="pending"&&(e.status="rejected",e.reason=n)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Xi(e,n,t,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"bigint":case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case ym:case DS:s=!0;break;case ig:return s=e._init,Xi(s(e._payload),n,t,a,r)}}if(s)return r=r(e),s=a===""?"."+nf(e,0):a,Tp(r)?(t="",s!=null&&(t=s.replace(Ep,"$&/")+"/"),Xi(r,n,t,"",function(m){return m})):r!=null&&(Sm(r)&&(r=KS(r,t+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Ep,"$&/")+"/")+s)),n.push(r)),1;s=0;var c=a===""?".":a+":";if(Tp(e))for(var f=0;f<e.length;f++)a=e[f],i=c+nf(a,f),s+=Xi(a,n,t,i,r);else if(f=IS(e),typeof f=="function")for(e=f.call(e),f=0;!(a=e.next()).done;)a=a.value,i=c+nf(a,f++),s+=Xi(a,n,t,i,r);else if(i==="object"){if(typeof e.then=="function")return Xi(GS(e),n,t,a,r);throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.")}return s}function iu(e,n,t){if(e==null)return e;var a=[],r=0;return Xi(e,a,"","",function(i){return n.call(t,i,r++)}),a}function QS(e){if(e._status===-1){var n=e._result,t=n();t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,t.status===void 0&&(t.status="fulfilled",t.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,t.status===void 0&&(t.status="rejected",t.reason=a))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var zp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function dg(e){var n=cn.T,t={};t.types=n!==null?n.types:null,cn.T=t;try{var a=e(),r=cn.S;r!==null&&r(t,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(Zf,zp)}catch(i){zp(i)}finally{n!==null&&t.types!==null&&(n.types=t.types),cn.T=n}}function fg(e){var n=cn.T;if(n!==null){var t=n.types;t===null?n.types=[e]:t.indexOf(e)===-1&&t.push(e)}else dg(fg.bind(null,e))}var ZS={map:iu,forEach:function(e,n,t){iu(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return iu(e,function(){n++}),n},toArray:function(e){return iu(e,function(n){return n})||[]},only:function(e){if(!Sm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ae.Activity=YS;Ae.Children=ZS;Ae.Component=Il;Ae.Fragment=RS;Ae.Profiler=BS;Ae.PureComponent=gm;Ae.StrictMode=kS;Ae.Suspense=$S;Ae.ViewTransition=PS;Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=cn;Ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return cn.H.useMemoCache(e)}};Ae.addTransitionType=fg;Ae.cache=function(e){return function(){return e.apply(null,arguments)}};Ae.cacheSignal=function(){return null};Ae.cloneElement=function(e,n,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=sg({},e.props),r=e.key;if(n!=null)for(i in n.key!==void 0&&(r=""+n.key),n)!cg.call(n,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&n.ref===void 0||(a[i]=n[i]);var i=arguments.length-2;if(i===1)a.children=t;else if(1<i){for(var s=Array(i),c=0;c<i;c++)s[c]=arguments[c+2];a.children=s}return xm(e.type,r,a)};Ae.createContext=function(e){return e={$$typeof:HS,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:US,_context:e},e};Ae.createElement=function(e,n,t){var a,r={},i=null;if(n!=null)for(a in n.key!==void 0&&(i=""+n.key),n)cg.call(n,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=n[a]);var s=arguments.length-2;if(s===1)r.children=t;else if(1<s){for(var c=Array(s),f=0;f<s;f++)c[f]=arguments[f+2];r.children=c}if(e&&e.defaultProps)for(a in s=e.defaultProps,s)r[a]===void 0&&(r[a]=s[a]);return xm(e,i,r)};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(e){return{$$typeof:LS,render:e}};Ae.isValidElement=Sm;Ae.lazy=function(e){return{$$typeof:ig,_payload:{_status:-1,_result:e},_init:QS}};Ae.memo=function(e,n){return{$$typeof:qS,type:e,compare:n===void 0?null:n}};Ae.startTransition=dg;Ae.unstable_useCacheRefresh=function(){return cn.H.useCacheRefresh()};Ae.use=function(e){return cn.H.use(e)};Ae.useActionState=function(e,n,t){return cn.H.useActionState(e,n,t)};Ae.useCallback=function(e,n){return cn.H.useCallback(e,n)};Ae.useContext=function(e){return cn.H.useContext(e)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(e,n){return cn.H.useDeferredValue(e,n)};Ae.useEffect=function(e,n){return cn.H.useEffect(e,n)};Ae.useEffectEvent=function(e){return cn.H.useEffectEvent(e)};Ae.useId=function(){return cn.H.useId()};Ae.useImperativeHandle=function(e,n,t){return cn.H.useImperativeHandle(e,n,t)};Ae.useInsertionEffect=function(e,n){return cn.H.useInsertionEffect(e,n)};Ae.useLayoutEffect=function(e,n){return cn.H.useLayoutEffect(e,n)};Ae.useMemo=function(e,n){return cn.H.useMemo(e,n)};Ae.useOptimistic=function(e,n){return cn.H.useOptimistic(e,n)};Ae.useReducer=function(e,n,t){return cn.H.useReducer(e,n,t)};Ae.useRef=function(e){return cn.H.useRef(e)};Ae.useState=function(e){return cn.H.useState(e)};Ae.useSyncExternalStore=function(e,n,t){return cn.H.useSyncExternalStore(e,n,t)};Ae.useTransition=function(){return cn.H.useTransition()};Ae.version="19.3.1";rg.exports=Ae;var H=rg.exports,hg={exports:{}},Kc={},mg={exports:{}},pg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(ne,he){var F=ne.length;ne.push(he);e:for(;0<F;){var de=F-1>>>1,I=ne[de];if(0<r(I,he))ne[de]=he,ne[F]=I,F=de;else break e}}function t(ne){return ne.length===0?null:ne[0]}function a(ne){if(ne.length===0)return null;var he=ne[0],F=ne.pop();if(F!==he){ne[0]=F;e:for(var de=0,I=ne.length,re=I>>>1;de<re;){var ge=2*(de+1)-1,Ie=ne[ge],qe=ge+1,nn=ne[qe];if(0>r(Ie,F))qe<I&&0>r(nn,Ie)?(ne[de]=nn,ne[qe]=F,de=qe):(ne[de]=Ie,ne[ge]=F,de=ge);else if(qe<I&&0>r(nn,F))ne[de]=nn,ne[qe]=F,de=qe;else break e}}return he}function r(ne,he){var F=ne.sortIndex-he.sortIndex;return F!==0?F:ne.id-he.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,c=s.now();e.unstable_now=function(){return s.now()-c}}var f=[],m=[],y=1,T=null,g=3,w=!1,x=!1,_=!1,M=!1,j=typeof setTimeout=="function"?setTimeout:null,z=typeof clearTimeout=="function"?clearTimeout:null,A=typeof setImmediate<"u"?setImmediate:null;function D(ne){for(var he=t(m);he!==null;){if(he.callback===null)a(m);else if(he.startTime<=ne)a(m),he.sortIndex=he.expirationTime,n(f,he);else break;he=t(m)}}function K(ne){if(_=!1,D(ne),!x)if(t(f)!==null)x=!0,Z||(Z=!0,ln());else{var he=t(m);he!==null&&Me(K,he.startTime-ne)}}var Z=!1,J=-1,ae=5,me=-1;function ce(){return M?!0:!(e.unstable_now()-me<ae)}function Ze(){if(M=!1,Z){var ne=e.unstable_now();me=ne;var he=!0;try{e:{x=!1,_&&(_=!1,z(J),J=-1),w=!0;var F=g;try{n:{for(D(ne),T=t(f);T!==null&&!(T.expirationTime>ne&&ce());){var de=T.callback;if(typeof de=="function"){T.callback=null,g=T.priorityLevel;var I=de(T.expirationTime<=ne);if(ne=e.unstable_now(),typeof I=="function"){T.callback=I,D(ne),he=!0;break n}T===t(f)&&a(f),D(ne)}else a(f);T=t(f)}if(T!==null)he=!0;else{var re=t(m);re!==null&&Me(K,re.startTime-ne),he=!1}}break e}finally{T=null,g=F,w=!1}he=void 0}}finally{he?ln():Z=!1}}}var ln;if(typeof A=="function")ln=function(){A(Ze)};else if(typeof MessageChannel<"u"){var vn=new MessageChannel,en=vn.port2;vn.port1.onmessage=Ze,ln=function(){en.postMessage(null)}}else ln=function(){j(Ze,0)};function Me(ne,he){J=j(function(){ne(e.unstable_now())},he)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ne){ne.callback=null},e.unstable_forceFrameRate=function(ne){0>ne||125<ne?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ae=0<ne?Math.floor(1e3/ne):5},e.unstable_getCurrentPriorityLevel=function(){return g},e.unstable_next=function(ne){switch(g){case 1:case 2:case 3:var he=3;break;default:he=g}var F=g;g=he;try{return ne()}finally{g=F}},e.unstable_requestPaint=function(){M=!0},e.unstable_runWithPriority=function(ne,he){switch(ne){case 1:case 2:case 3:case 4:case 5:break;default:ne=3}var F=g;g=ne;try{return he()}finally{g=F}},e.unstable_scheduleCallback=function(ne,he,F){var de=e.unstable_now();switch(typeof F=="object"&&F!==null?(F=F.delay,F=typeof F=="number"&&0<F?de+F:de):F=de,ne){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=F+I,ne={id:y++,callback:he,priorityLevel:ne,startTime:F,expirationTime:I,sortIndex:-1},F>de?(ne.sortIndex=F,n(m,ne),t(f)===null&&ne===t(m)&&(_?(z(J),J=-1):_=!0,Me(K,F-de))):(ne.sortIndex=I,n(f,ne),x||w||(x=!0,Z||(Z=!0,ln()))),ne},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(ne){var he=g;return function(){var F=g;g=he;try{return ne.apply(this,arguments)}finally{g=F}}}})(pg);mg.exports=pg;var XS=mg.exports,vg={exports:{}},tt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var FS=H;function yg(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function tr(){}var dt={d:{f:tr,r:function(){throw Error(yg(522))},D:tr,C:tr,L:tr,m:tr,X:tr,S:tr,M:tr},p:0,findDOMNode:null},WS=Symbol.for("react.portal"),JS=Symbol.for("react.recoverable"),jp=Symbol.for("react.optimistic_key");function ew(e,n,t){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:WS,key:a==null?null:a===jp?jp:""+a,children:e,containerInfo:n,implementation:t}}var As=FS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Vc(e,n){if(e==="font")return"";if(typeof n=="string")return n==="use-credentials"?n:""}tt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=dt;tt.browser=function(e){return{$$typeof:JS,_reason:e}};tt.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)throw Error(yg(299));return ew(e,n,null,t)};tt.flushSync=function(e){var n=As.T,t=dt.p;try{if(As.T=null,dt.p=2,e)return e()}finally{As.T=n,dt.p=t,dt.d.f()}};tt.preconnect=function(e,n){typeof e=="string"&&(n?(n=n.crossOrigin,n=typeof n=="string"?n==="use-credentials"?n:"":void 0):n=null,dt.d.C(e,n))};tt.prefetchDNS=function(e){typeof e=="string"&&dt.d.D(e)};tt.preinit=function(e,n){if(typeof e=="string"&&n&&typeof n.as=="string"){var t=n.as,a=Vc(t,n.crossOrigin),r=typeof n.integrity=="string"?n.integrity:void 0,i=typeof n.fetchPriority=="string"?n.fetchPriority:void 0;t==="style"?dt.d.S(e,typeof n.precedence=="string"?n.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):t==="script"&&dt.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof n.nonce=="string"?n.nonce:void 0})}};tt.preinitModule=function(e,n){if(typeof e=="string")if(typeof n=="object"&&n!==null){if(n.as==null||n.as==="script"){var t=Vc(n.as,n.crossOrigin);dt.d.M(e,{crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}}else n==null&&dt.d.M(e)};tt.preload=function(e,n){if(typeof e=="string"&&typeof n=="object"&&n!==null&&typeof n.as=="string"){var t=n.as,a=Vc(t,n.crossOrigin);dt.d.L(e,t,{crossOrigin:a,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,type:typeof n.type=="string"?n.type:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0,referrerPolicy:typeof n.referrerPolicy=="string"?n.referrerPolicy:void 0,imageSrcSet:typeof n.imageSrcSet=="string"?n.imageSrcSet:void 0,imageSizes:typeof n.imageSizes=="string"?n.imageSizes:void 0,media:typeof n.media=="string"?n.media:void 0})}};tt.preloadModule=function(e,n){if(typeof e=="string")if(n){var t=Vc(n.as,n.crossOrigin);dt.d.m(e,{as:typeof n.as=="string"&&n.as!=="script"?n.as:void 0,crossOrigin:t,integrity:typeof n.integrity=="string"?n.integrity:void 0,nonce:typeof n.nonce=="string"?n.nonce:void 0,fetchPriority:typeof n.fetchPriority=="string"?n.fetchPriority:void 0})}else dt.d.m(e)};tt.requestFormReset=function(e){dt.d.r(e)};tt.unstable_batchedUpdates=function(e,n){return e(n)};tt.useFormState=function(e,n,t){return As.H.useFormState(e,n,t)};tt.useFormStatus=function(){return As.H.useHostTransitionStatus()};tt.version="19.3.1";function gg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gg)}catch(e){console.error(e)}}gg(),vg.exports=tt;var nw=vg.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dn=XS,bg=H,tw=nw;function V(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function vo(e){for(var n=e,t=n;t&&!t.alternate;)n=t,n.flags&4098&&(e=n.return),t=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function Sg(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function wg(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function Np(e){if(vo(e)!==e)throw Error(V(188))}function aw(e){var n=e.alternate;if(!n){if(n=vo(e),n===null)throw Error(V(188));return n!==e?null:e}for(var t=e,a=n;;){var r=t.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){t=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===t)return Np(r),e;if(i===a)return Np(r),n;i=i.sibling}throw Error(V(188))}if(t.return!==a.return)t=r,a=i;else{for(var s=!1,c=r.child;c;){if(c===t){s=!0,t=r,a=i;break}if(c===a){s=!0,a=r,t=i;break}c=c.sibling}if(!s){for(c=i.child;c;){if(c===t){s=!0,t=i,a=r;break}if(c===a){s=!0,a=i,t=r;break}c=c.sibling}if(!s)throw Error(V(189))}}if(t.alternate!==a)throw Error(V(190))}if(t.tag!==3)throw Error(V(188));return t.stateNode.current===t?e:n}function Tg(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=Tg(e),n!==null)return n;e=e.sibling}return null}function wt(e,n,t,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&wt(e.child,n,t,a,r,i))return!0;e=e.sibling}return!1}function Oi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Cp(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function Eg(e){var n=[null,null],t=Oi(e);return t===null||zg(n,e,t.child,{foundSelf:!1}),n}function zg(e,n,t,a){for(;t!==null;){if(t===n)a.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(a.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&zg(e,n,t.child,a))return!0;t=t.sibling}return!1}function Mn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(V(559))}}var nl=null,Xf=null;function rw(e,n,t){return e===t?!0:e===n?(nl=e,!0):!1}function iw(e,n,t){return e===t?(Xf=e,!1):e===n?(Xf!==null&&(nl=e),!0):!1}function _p(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ff(e,n,t){for(var a=0,r=e;r;r=t(r))a++;r=0;for(var i=n;i;i=t(i))r++;for(;0<a-r;)e=t(e),a--;for(;0<r-a;)n=t(n),r--;for(;a--;){if(e===n||n!==null&&e===n.alternate)return e;e=t(e),n=t(n)}return null}var rn=Object.assign,lw=Symbol.for("react.element"),lu=Symbol.for("react.transitional.element"),Ts=Symbol.for("react.portal"),tl=Symbol.for("react.fragment"),jg=Symbol.for("react.strict_mode"),Wf=Symbol.for("react.profiler"),Ng=Symbol.for("react.consumer"),ya=Symbol.for("react.context"),wm=Symbol.for("react.forward_ref"),Jf=Symbol.for("react.suspense"),eh=Symbol.for("react.suspense_list"),Tm=Symbol.for("react.memo"),lr=Symbol.for("react.lazy"),nh=Symbol.for("react.activity"),sw=Symbol.for("react.legacy_hidden"),ow=Symbol.for("react.memo_cache_sentinel"),th=Symbol.for("react.view_transition"),uw=Symbol.for("react.recoverable"),Op=Symbol.iterator;function ds(e){return e===null||typeof e!="object"?null:(e=Op&&e[Op]||e["@@iterator"],typeof e=="function"?e:null)}var cw=Symbol.for("react.client.reference");function ah(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===cw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case tl:return"Fragment";case Wf:return"Profiler";case jg:return"StrictMode";case Jf:return"Suspense";case eh:return"SuspenseList";case nh:return"Activity";case th:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ts:return"Portal";case ya:return e.displayName||"Context";case Ng:return(e._context.displayName||"Context")+".Consumer";case wm:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Tm:return n=e.displayName||null,n!==null?n:ah(e.type)||"Memo";case lr:n=e._payload,e=e._init;try{return ah(e(n))}catch{}}return null}var Es=Array.isArray,_e=bg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe=tw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,di={pending:!1,data:null,method:null,action:null},rh=[],al=-1;function Ea(e){return{current:e}}function Gn(e){0>al||(e.current=rh[al],rh[al]=null,al--)}function dn(e,n){al++,rh[al]=e.current,e.current=n}var Sa=Ea(null),Qs=Ea(null),yr=Ea(null),sc=Ea(null);function oc(e,n){switch(dn(yr,n),dn(Qs,e),dn(Sa,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?Pv(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=Pv(n),e=Z2(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Gn(Sa),dn(Sa,e)}function Nl(){Gn(Sa),Gn(Qs),Gn(yr)}function ih(e){var n=e.memoizedState;n!==null&&(Ul._currentValue=n.memoizedState,dn(sc,e)),n=Sa.current;var t=Z2(n,e.type);n!==t&&(dn(Qs,e),dn(Sa,t))}function uc(e){Qs.current===e&&(Gn(Sa),Gn(Qs)),sc.current===e&&(Gn(sc),Ul._currentValue=di)}var tf,Ap;function rr(e){if(tf===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);tf=n&&n[1]||"",Ap=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+tf+e+Ap}var af=!1;function rf(e,n){if(!e||af)return"";af=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(n){var T=function(){throw Error()};if(Object.defineProperty(T.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(T,[])}catch(x){var g=x}Reflect.construct(e,[],T)}else{try{T.call()}catch(x){g=x}T=!1;try{var w=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),T=!0,new e}finally{T&&(w!==void 0?Object.defineProperty(e.prototype,"props",w):delete e.prototype.props)}}}else{try{throw Error()}catch(x){g=x}(T=e())&&typeof T.catch=="function"&&T.catch(function(){})}}catch(x){if(x&&g&&typeof x.stack=="string")return[x.stack,g.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),s=i[0],c=i[1];if(s&&c){var f=s.split(`
`),m=c.split(`
`);for(r=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;r<m.length&&!m[r].includes("DetermineComponentFrameRoot");)r++;if(a===f.length||r===m.length)for(a=f.length-1,r=m.length-1;1<=a&&0<=r&&f[a]!==m[r];)r--;for(;1<=a&&0<=r;a--,r--)if(f[a]!==m[r]){if(a!==1||r!==1)do if(a--,r--,0>r||f[a]!==m[r]){var y=`
`+f[a].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=a&&0<=r);break}}}finally{af=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?rr(t):""}function dw(e,n){switch(e.tag){case 26:case 27:case 5:return rr(e.type);case 16:return rr("Lazy");case 13:return e.child!==n&&n!==null?rr("Suspense Fallback"):rr("Suspense");case 19:return rr("SuspenseList");case 0:case 15:return rf(e.type,!1);case 11:return rf(e.type.render,!1);case 1:return rf(e.type,!0);case 31:return rr("Activity");case 30:return rr("ViewTransition");default:return""}}function Mp(e){try{var n="",t=null;do n+=dw(e,t),t=e,e=e.return;while(e);return n}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var lh=Object.prototype.hasOwnProperty,Em=Dn.unstable_scheduleCallback,lf=Dn.unstable_cancelCallback,fw=Dn.unstable_shouldYield,hw=Dn.unstable_requestPaint,Mt=Dn.unstable_now,mw=Dn.unstable_getCurrentPriorityLevel,Cg=Dn.unstable_ImmediatePriority,_g=Dn.unstable_UserBlockingPriority,cc=Dn.unstable_NormalPriority,pw=Dn.unstable_LowPriority,Og=Dn.unstable_IdlePriority,vw=Dn.log,yw=Dn.unstable_setDisableYieldValue,yo=null,Dt=null;function ur(e){if(typeof vw=="function"&&yw(e),Dt&&typeof Dt.setStrictMode=="function")try{Dt.setStrictMode(yo,e)}catch{}}var Rt=Math.clz32?Math.clz32:xw,gw=Math.log,bw=Math.LN2;function xw(e){return e>>>=0,e===0?32:31-(gw(e)/bw|0)|0}var su=256,ou=262144,uu=4194304;function ai(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Gc(e,n,t){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,s=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?r=ai(a):(s&=c,s!==0?r=ai(s):t||(t=c&~e,t!==0&&(r=ai(t))))):(c=a&~i,c!==0?r=ai(c):s!==0?r=ai(s):t||(t=a&~e,t!==0&&(r=ai(t)))),r===0?0:n!==0&&n!==r&&!(n&i)&&(i=r&-r,t=n&-n,i>=t||i===32&&(t&4194048)!==0)?n:r}function go(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function Ag(e,n){n&8&&(n|=n&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=n;0<t;){var a=31-Rt(t),r=1<<a;n|=e[a],t&=~r}return n}function Sw(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mg(){var e=uu;return uu<<=1,!(uu&62914560)&&(uu=4194304),e}function sf(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function bo(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ww(e,n,t,a,r,i){var s=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var c=e.entanglements,f=e.expirationTimes,m=e.hiddenUpdates;for(t=s&~t;0<t;){var y=31-Rt(t),T=1<<y;c[y]=0,f[y]=-1;var g=m[y];if(g!==null)for(m[y]=null,y=0;y<g.length;y++){var w=g[y];w!==null&&(w.lane&=-536870913)}t&=~T}a!==0&&Dg(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(s&~n))}function Dg(e,n,t){e.pendingLanes|=n,e.suspendedLanes&=~n;var a=31-Rt(n);e.entangledLanes|=n,e.entanglements[a]=e.entanglements[a]|1073741824|t&261930}function Rg(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var a=31-Rt(t),r=1<<a;r&n|e[a]&n&&(e[a]|=n),t&=~r}}function kg(e,n){var t=n&-n;return t=t&42?1:zm(t),t&(e.suspendedLanes|n)?0:t}function zm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function jm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Bg(){var e=Qe.p;return e!==0?e:(e=window.event,e===void 0?32:vb(e.type))}function Dp(e,n){var t=Qe.p;try{return Qe.p=e,n()}finally{Qe.p=t}}var Ia=Math.random().toString(36).slice(2),Kn="__reactFiber$"+Ia,Tt="__reactProps$"+Ia,Kl="__reactContainer$"+Ia,Rp="__reactEvents$"+Ia,Tw="__reactListeners$"+Ia,Ew="__reactHandles$"+Ia,kp="__reactResources$"+Ia,xo="__reactMarker$"+Ia,dc="__reactLoad$"+Ia;function Qc(e){delete e[Kn],delete e[Tt],delete e[Tw],delete e[Ew]}function li(e){var n;if(n=e[Kn])return n;for(var t=e.parentNode;t;){if(n=t[Kl]||t[Kn]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=Fv(e);e!==null;){if(t=e[Kn])return t;e=Fv(e)}return n}e=t,t=e.parentNode}return null}function Vl(e){if(e=e[Kn]||e[Kl]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function zs(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(V(33))}function vl(e){var n=e[kp];return n||(n=e[kp]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Hn(e){e[xo]=!0}function Ug(e){e[dc]=void 0}var Hg=new Set,Lg={};function Ai(e,n){Cl(e,n),Cl(e+"Capture",n)}function Cl(e,n){for(Lg[e]=n,e=0;e<n.length;e++)Hg.add(n[e])}var zw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bp={},Up={};function jw(e){return lh.call(Up,e)?!0:lh.call(Bp,e)?!1:zw.test(e)?Up[e]=!0:(Bp[e]=!0,!1)}var Ve=!1;function Hp(){var e=Ve;return Ve=!1,e}function Du(e,n,t){if(jw(n))if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var a=n.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,t)}}function cu(e,n,t){if(t===null)e.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,t)}}function Oa(e,n,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(n,t,a)}}function Ct(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $g(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Nw(e,n,t){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return r.call(this)},set:function(s){t=""+s,i.call(this,s)}}),Object.defineProperty(e,n,{enumerable:a.enumerable}),{getValue:function(){return t},setValue:function(s){t=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function sh(e){if(!e._valueTracker){var n=$g(e)?"checked":"value";e._valueTracker=Nw(e,n,""+e[n])}}function qg(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),a="";return e&&(a=$g(e)?e.checked?"true":"false":e.value),e=a,e!==t?(n.setValue(e),!0):!1}var Cw=/[\n"\\]/g;function Gt(e){return e.replace(Cw,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function oh(e,n,t,a,r,i,s,c){e.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.type=s:e.removeAttribute("type"),n!=null?s==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Ct(n)):e.value!==""+Ct(n)&&(e.value=""+Ct(n)):s!=="submit"&&s!=="reset"||e.removeAttribute("value"),n!=null?s==="number"&&e.value==n?of(e,Ct(e.value)):of(e,Ct(n)):t!=null?of(e,Ct(t)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+Ct(c):e.removeAttribute("name")}function Yg(e,n,t,a,r,i,s,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),n!=null||t!=null){if(!(i!=="submit"&&i!=="reset"||n!=null)){sh(e);return}t=t!=null?""+Ct(t):"",n=n!=null?""+Ct(n):t,c||n===e.value||(e.value=n),e.defaultValue=n}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.name=s),sh(e)}function of(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function yl(e,n,t,a){if(e=e.options,n){n={};for(var r=0;r<t.length;r++)n["$"+t[r]]=!0;for(t=0;t<e.length;t++)r=n.hasOwnProperty("$"+e[t].value),e[t].selected!==r&&(e[t].selected=r),r&&a&&(e[t].defaultSelected=!0)}else{for(t=""+Ct(t),n=null,r=0;r<e.length;r++){if(e[r].value===t){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}n!==null||e[r].disabled||(n=e[r])}n!==null&&(n.selected=!0)}}function Pg(e,n,t){if(n!=null&&(n=""+Ct(n),n!==e.value&&(e.value=n),t==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=t!=null?""+Ct(t):""}function Ig(e,n,t,a){if(n==null){if(a!=null){if(t!=null)throw Error(V(92));if(Es(a)){if(1<a.length)throw Error(V(93));a=a[0]}t=a}t==null&&(t=""),n=t}t=Ct(n),e.defaultValue=t,a=e.textContent,a===t&&a!==""&&a!==null&&(e.value=a),sh(e)}function _l(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var _w=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Lp(e,n,t){var a=n.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?a?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":a?e.setProperty(n,t):typeof t!="number"||t===0||_w.has(n)?n==="float"?e.cssFloat=t:e[n]=(""+t).trim():e[n]=t+"px"}function Kg(e,n,t){if(n!=null&&typeof n!="object")throw Error(V(62));if(e=e.style,t!=null){for(var a in t)!t.hasOwnProperty(a)||n!=null&&n.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ve=!0);for(var r in n)a=n[r],n.hasOwnProperty(r)&&t[r]!==a&&(Lp(e,r,a),Ve=!0)}else for(var i in n)n.hasOwnProperty(i)&&Lp(e,i,n[i])}function Nm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ow=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Aw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ru(e){return Aw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ga(){}var uh=null;function Cm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var rl=null,gl=null;function $p(e){var n=Vl(e);if(n&&(e=n.stateNode)){var t=e[Tt]||null;e:switch(e=n.stateNode,n.type){case"input":if(oh(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+Gt(""+n)+'"][type="radio"]'),n=0;n<t.length;n++){var a=t[n];if(a!==e&&a.form===e.form){var r=a[Tt]||null;if(!r)throw Error(V(90));oh(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(n=0;n<t.length;n++)a=t[n],a.form===e.form&&qg(a)}break e;case"textarea":Pg(e,t.value,t.defaultValue);break e;case"select":n=t.value,n!=null&&yl(e,!!t.multiple,n,!1)}}}var uf=!1;function Vg(e,n,t){if(uf)return e(n,t);uf=!0;try{var a=e(n);return a}finally{if(uf=!1,(rl!==null||gl!==null)&&(od(),rl&&(n=rl,e=gl,gl=rl=null,$p(n),e)))for(n=0;n<e.length;n++)$p(e[n])}}function Zs(e,n){var t=e.stateNode;if(t===null)return null;var a=t[Tt]||null;if(a===null)return null;t=a[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(V(231,n,typeof t));return t}var Ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ch=!1;if(Ha)try{var fs={};Object.defineProperty(fs,"passive",{get:function(){ch=!0}}),window.addEventListener("test",fs,fs),window.removeEventListener("test",fs,fs)}catch{ch=!1}var cr=null,_m=null,ku=null;function Gg(){if(ku)return ku;var e,n=_m,t=n.length,a,r="value"in cr?cr.value:cr.textContent,i=r.length;for(e=0;e<t&&n[e]===r[e];e++);var s=t-e;for(a=1;a<=s&&n[t-a]===r[i-a];a++);return ku=r.slice(e,1<a?1-a:void 0)}function Bu(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function du(){return!0}function qp(){return!1}function ft(e){function n(t,a,r,i,s){this._reactName=t,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(t=e[c],this[c]=t?t(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?du:qp,this.isPropagationStopped=qp,this}return rn(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=du)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=du)},persist:function(){},isPersistent:du}),n}var Br={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Zc=ft(Br),So=rn({},Br,{view:0,detail:0}),Mw=ft(So),cf,df,hs,Xc=rn({},So,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Om,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==hs&&(hs&&e.type==="mousemove"?(cf=e.screenX-hs.screenX,df=e.screenY-hs.screenY):df=cf=0,hs=e),cf)},movementY:function(e){return"movementY"in e?e.movementY:df}}),Yp=ft(Xc),Dw=rn({},Xc,{dataTransfer:0}),Rw=ft(Dw),kw=rn({},So,{relatedTarget:0}),ff=ft(kw),Bw=rn({},Br,{animationName:0,elapsedTime:0,pseudoElement:0}),Uw=ft(Bw),Hw=rn({},Br,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lw=ft(Hw),$w=rn({},Br,{data:0}),Pp=ft($w),qw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Iw(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Pw[e])?!!n[e]:!1}function Om(){return Iw}var Kw=rn({},So,{key:function(e){if(e.key){var n=qw[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=Bu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Yw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Om,charCode:function(e){return e.type==="keypress"?Bu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Bu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vw=ft(Kw),Gw=rn({},Xc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ip=ft(Gw),Qw=rn({},Br,{submitter:0}),Zw=ft(Qw),Xw=rn({},So,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Om}),Fw=ft(Xw),Ww=rn({},Br,{propertyName:0,elapsedTime:0,pseudoElement:0}),Jw=ft(Ww),e3=rn({},Xc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),n3=ft(e3),t3=rn({},Br,{newState:0,oldState:0,source:0}),a3=ft(t3),r3=[9,13,27,32],Am=Ha&&"CompositionEvent"in window,Ms=null;Ha&&"documentMode"in document&&(Ms=document.documentMode);var i3=Ha&&"TextEvent"in window&&!Ms,Qg=Ha&&(!Am||Ms&&8<Ms&&11>=Ms),Kp=" ",Vp=!1;function Zg(e,n){switch(e){case"keyup":return r3.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var il=!1;function l3(e,n){switch(e){case"compositionend":return Xg(n);case"keypress":return n.which!==32?null:(Vp=!0,Kp);case"textInput":return e=n.data,e===Kp&&Vp?null:e;default:return null}}function s3(e,n){if(il)return e==="compositionend"||!Am&&Zg(e,n)?(e=Gg(),ku=_m=cr=null,il=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Qg&&n.locale!=="ko"?null:n.data;default:return null}}var o3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!o3[e.type]:n==="textarea"}function Fg(e,n,t,a){rl?gl?gl.push(a):gl=[a]:rl=a,n=Dc(n,"onChange"),0<n.length&&(t=new Zc("onChange","change",null,t,a),e.push({event:t,listeners:n}))}var Ds=null,Xs=null;function u3(e){V2(e,0)}function Fc(e){var n=zs(e);if(qg(n))return e}function Qp(e,n){if(e==="change")return n}var Wg=!1;if(Ha){var hf;if(Ha){var mf="oninput"in document;if(!mf){var Zp=document.createElement("div");Zp.setAttribute("oninput","return;"),mf=typeof Zp.oninput=="function"}hf=mf}else hf=!1;Wg=hf&&(!document.documentMode||9<document.documentMode)}function Xp(){Ds&&(Ds.detachEvent("onpropertychange",Jg),Xs=Ds=null)}function Jg(e){if(e.propertyName==="value"&&Fc(Xs)){var n=[];Fg(n,Xs,e,Cm(e)),Vg(u3,n)}}function c3(e,n,t){e==="focusin"?(Xp(),Ds=n,Xs=t,Ds.attachEvent("onpropertychange",Jg)):e==="focusout"&&Xp()}function d3(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Fc(Xs)}function f3(e,n){if(e==="click")return Fc(n)}function h3(e,n){if(e==="input"||e==="change")return Fc(n)}function m3(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Bt=typeof Object.is=="function"?Object.is:m3;function Fs(e,n){if(Bt(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),a=Object.keys(n);if(t.length!==a.length)return!1;for(a=0;a<t.length;a++){var r=t[a];if(!lh.call(n,r)||!Bt(e[r],n[r]))return!1}return!0}function dh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Fp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wp(e,n){var t=Fp(e);e=0;for(var a;t;){if(t.nodeType===3){if(a=e+t.textContent.length,e<=n&&a>=n)return{node:t,offset:n-e};e=a}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Fp(t)}}function e1(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?e1(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function n1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=dh(e.document);n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=dh(e.document)}return n}function Mm(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var p3=Ha&&"documentMode"in document&&11>=document.documentMode,ll=null,fh=null,Rs=null,hh=!1;function Jp(e,n,t){var a=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;hh||ll==null||ll!==dh(a)||(a=ll,"selectionStart"in a&&Mm(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Rs&&Fs(Rs,a)||(Rs=a,a=Dc(fh,"onSelect"),0<a.length&&(n=new Zc("onSelect","select",null,n,t),e.push({event:n,listeners:a}),n.target=ll)))}function Xr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var sl={animationend:Xr("Animation","AnimationEnd"),animationiteration:Xr("Animation","AnimationIteration"),animationstart:Xr("Animation","AnimationStart"),transitionrun:Xr("Transition","TransitionRun"),transitionstart:Xr("Transition","TransitionStart"),transitioncancel:Xr("Transition","TransitionCancel"),transitionend:Xr("Transition","TransitionEnd")},pf={},t1={};Ha&&(t1=document.createElement("div").style,"AnimationEvent"in window||(delete sl.animationend.animation,delete sl.animationiteration.animation,delete sl.animationstart.animation),"TransitionEvent"in window||delete sl.transitionend.transition);function Mi(e){if(pf[e])return pf[e];if(!sl[e])return e;var n=sl[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in t1)return pf[e]=n[t];return e}var a1=Mi("animationend"),r1=Mi("animationiteration"),i1=Mi("animationstart"),v3=Mi("transitionrun"),y3=Mi("transitionstart"),g3=Mi("transitioncancel"),l1=Mi("transitionend"),s1=new Map,mh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");mh.push("scrollEnd");function sa(e,n){s1.set(e,n),Ai(n,[e])}var b3=0;function La(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=la.identifierPrefix;var t=b3++;return e="_"+e+"t_"+t.toString(32)+"_",n.autoName=e}function ev(e){if(e==null||typeof e=="string")return e;var n=null,t=zl;if(t!==null)for(var a=0;a<t.length;a++){var r=e[t[a]];if(r!=null){if(r==="none")return"none";n=n==null?r:n+(" "+r)}}return n??e.default}function Ka(e,n){return e=ev(e),n=ev(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var fc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Pt=[],ol=0,Dm=0;function Wc(){for(var e=ol,n=Dm=ol=0;n<e;){var t=Pt[n];Pt[n++]=null;var a=Pt[n];Pt[n++]=null;var r=Pt[n];Pt[n++]=null;var i=Pt[n];if(Pt[n++]=null,a!==null&&r!==null){var s=a.pending;s===null?r.next=r:(r.next=s.next,s.next=r),a.pending=r}i!==0&&o1(t,r,i)}}function Jc(e,n,t,a){Pt[ol++]=e,Pt[ol++]=n,Pt[ol++]=t,Pt[ol++]=a,Dm|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Rm(e,n,t,a){return Jc(e,n,t,a),hc(e)}function Di(e,n){return Jc(e,null,null,n),hc(e)}function o1(e,n,t){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t);for(var r=!1,i=e.return;i!==null;)i.childLanes|=t,a=i.alternate,a!==null&&(a.childLanes|=t),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&n!==null&&(r=31-Rt(t),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[n]:a.push(n),n.lane=t|536870912),i):null}function hc(e){if(50<Is)throw Is=0,Vu=null,Error(V(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var ul={};function x3(e,n,t,a){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xt(e,n,t,a){return new x3(e,n,t,a)}function km(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ba(e,n){var t=e.alternate;return t===null?(t=xt(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function u1(e,n){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,n=t.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Uu(e,n,t,a,r,i){var s=0;if(a=e,typeof a=="function")km(a)&&(s=1);else if(typeof a=="string")s=QT(e,t,Sa.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case nh:return e=xt(31,t,n,r),e.elementType=nh,e.lanes=i,e;case tl:return fi(t.children,r,i,n);case jg:s=8,r|=24;break;case Wf:return e=xt(12,t,n,r|2),e.elementType=Wf,e.lanes=i,e;case Jf:return e=xt(13,t,n,r),e.elementType=Jf,e.lanes=i,e;case eh:return e=xt(19,t,n,r),e.elementType=eh,e.lanes=i,e;case sw:case th:return e=r|32,e=xt(30,t,n,e),e.elementType=th,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ya:s=10;break e;case Ng:s=9;break e;case wm:s=11;break e;case Tm:s=14;break e;case lr:s=16,a=null;break e}s=29,t=Error(V(130,e===null?"null":typeof e,"")),a=null}return n=xt(s,t,n,r),n.elementType=e,n.type=a,n.lanes=i,n}function fi(e,n,t,a){return e=xt(7,e,a,n),e.lanes=t,e}function vf(e,n,t){return e=xt(6,e,null,n),e.lanes=t,e}function c1(e){var n=xt(18,null,null,0);return n.stateNode=e,n}function yf(e,n,t){return n=xt(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var nv=new WeakMap;function Qt(e,n){if(typeof e=="object"&&e!==null){var t=nv.get(e);return t!==void 0?t:(n={value:e,source:n,stack:Mp(n)},nv.set(e,n),n)}return{value:e,source:n,stack:Mp(n)}}var cl=[],dl=0,mc=null,Ws=0,It=[],Kt=0,Cr=null,ba=1,xa="";function Da(e,n){cl[dl++]=Ws,cl[dl++]=mc,mc=e,Ws=n}function d1(e,n,t){It[Kt++]=ba,It[Kt++]=xa,It[Kt++]=Cr,Cr=e;var a=ba;e=xa;var r=32-Rt(a)-1;a&=~(1<<r),t+=1;var i=32-Rt(n)+r;if(30<i){var s=r-r%5;i=(a&(1<<s)-1).toString(32),a>>=s,r-=s,ba=1<<32-Rt(n)+r|t<<r|a,xa=i+e}else ba=1<<i|t<<r|a,xa=e}function ed(e){e.return!==null&&(Da(e,1),d1(e,1,0))}function Bm(e){for(;e===mc;)mc=cl[--dl],cl[dl]=null,Ws=cl[--dl],cl[dl]=null;for(;e===Cr;)Cr=It[--Kt],It[Kt]=null,xa=It[--Kt],It[Kt]=null,ba=It[--Kt],It[Kt]=null}function f1(e,n){It[Kt++]=ba,It[Kt++]=xa,It[Kt++]=Cr,ba=n.id,xa=n.overflow,Cr=e}var Ln=null,un=null,Be=!1,gr=null,Zt=!1,ph=Error(V(519));function _r(e){var n=Error(V(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Js(Qt(n,e)),ph}function tv(e){var n=e.stateNode,t=e.type,a=e.memoizedProps;switch(n[Kn]=e,n[Tt]=a,t){case"dialog":Ue("cancel",n),Ue("close",n);break;case"iframe":case"object":case"embed":Ue("load",n);break;case"video":case"audio":for(t=0;t<ao.length;t++)Ue(ao[t],n);break;case"source":Ue("error",n);break;case"img":case"image":case"link":Ue("error",n),Ue("load",n);break;case"details":Ue("toggle",n);break;case"input":Ue("invalid",n),Yg(n,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Ue("invalid",n);break;case"textarea":Ue("invalid",n),Ig(n,a.value,a.defaultValue,a.children)}t=a.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||n.textContent===""+t||a.suppressHydrationWarning===!0||Q2(n.textContent,t)?(a.popover!=null&&(Ue("beforetoggle",n),Ue("toggle",n)),a.onScroll!=null&&Ue("scroll",n),a.onScrollEnd!=null&&Ue("scrollend",n),a.onClick!=null&&(n.onclick=ga),n=!0):n=!1,n||_r(e,!0)}function pc(e){for(Ln=e.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Zt=!1;return;case 27:case 3:Zt=!0;return;default:Ln=Ln.return}}function Yi(e){if(e!==Ln)return!1;if(!Be)return pc(e),Be=!0,!1;var n=e.tag,t;if((t=n!==3&&n!==27)&&((t=n===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||Jh(e.type,e.memoizedProps)),t=!t),t&&un&&_r(e),pc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));un=Xv(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));un=Xv(e)}else n===27?(n=un,Ur(e.type)?(e=am,am=null,un=e):un=n):un=Ln?Xt(e.stateNode.nextSibling):null;return!0}function bi(){un=Ln=null,Be=!1}function gf(){var e=gr;return e!==null&&(gt===null?gt=e:gt.push.apply(gt,e),gr=null),e}function Js(e){gr===null?gr=[e]:gr.push(e)}var vh=Ea(null),Ri=null,Ra=null;function dr(e,n,t){dn(vh,n._currentValue),n._currentValue=t}function Ua(e){e._currentValue=vh.current,Gn(vh)}function Hu(e,n,t){for(;e!==null;){var a=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,a!==null&&(a.childLanes|=n)):a!==null&&(a.childLanes&n)!==n&&(a.childLanes|=n),e===t)break;e=e.return}}function yh(e,n,t,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var s=r.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=r;for(var f=0;f<n.length;f++)if(c.context===n[f]){i.lanes|=t,c=i.alternate,c!==null&&(c.lanes|=t),Hu(i.return,t,e),a||(s=null);break e}i=c.next}}else if(r.tag===18){if(s=r.return,s===null)throw Error(V(341));s.lanes|=t,i=s.alternate,i!==null&&(i.lanes|=t),Hu(s,t,e),s=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=t,s=r.alternate,s!==null&&(s.lanes|=t),Hu(r.return,t,e),s=r.child,s=s!==null?s.sibling:null):s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===e){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}}function xi(e,n,t,a){e=null;for(var r=n,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var s=r.alternate;if(s===null)throw Error(V(387));if(s=s.memoizedProps,s!==null){var c=r.type;Bt(r.pendingProps.value,s.value)||(e!==null?e.push(c):e=[c])}}else if(r===sc.current){if(s=r.alternate,s===null)throw Error(V(387));s.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Ul):e=[Ul])}r=r.return}return e!==null&&yh(n,e,t,a),n.flags|=262144,e!==null}function vc(e){for(e=e.firstContext;e!==null;){if(!Bt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Si(e){Ri=e,Ra=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Vn(e){return h1(Ri,e)}function fu(e,n){return Ri===null&&Si(e),h1(e,n)}function h1(e,n){var t=n._currentValue;if(n={context:n,memoizedValue:t,next:null},Ra===null){if(e===null)throw Error(V(308));Ra=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Ra=Ra.next=n;return t}var S3=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(t,a){e.push(a)}};this.abort=function(){n.aborted=!0,e.forEach(function(t){return t()})}},w3=Dn.unstable_scheduleCallback,T3=Dn.unstable_NormalPriority,zn={$$typeof:ya,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Um(){return{controller:new S3,data:new Map,refCount:0}}function wo(e){e.refCount--,e.refCount===0&&w3(T3,function(){e.controller.abort()})}function av(e,n){if(e.pendingLanes&4194048){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<n.length;e++){var a=n[e];t.indexOf(a)===-1&&t.push(a)}}}var js=null;function E3(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var ks=null,gh=0,wi=0,bl=null;function z3(e,n){if(ks===null){var t=ks=[];gh=0,wi=d0(),bl={status:"pending",value:void 0,then:function(a){t.push(a)}}}return gh++,n.then(rv,rv),n}function rv(){if(--gh===0&&(js=null,ks!==null)){bl!==null&&(bl.status="fulfilled");var e=ks;ks=null,wi=0,bl=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function j3(e,n){var t=[],a={status:"pending",value:null,reason:null,then:function(r){t.push(r)}};return e.then(function(){a.status="fulfilled",a.value=n;for(var r=0;r<t.length;r++)(0,t[r])(n)},function(r){for(a.status="rejected",a.reason=r,r=0;r<t.length;r++)(0,t[r])(void 0)}),a}var iv=_e.S;_e.S=function(e,n){if(A2=Mt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&z3(e,n),js!==null)for(var t=Rl;t!==null;)av(t,js),t=t.next;if(t=e.types,t!==null){for(var a=Rl;a!==null;)av(a,t),a=a.next;if(wi!==0){a=js,a===null&&(a=js=[]);for(var r=0;r<t.length;r++){var i=t[r];a.indexOf(i)===-1&&a.push(i)}}}iv!==null&&iv(e,n)};var hi=Ea(null);function Hm(){var e=hi.current;return e!==null?e:an.pooledCache}function Lu(e,n){n===null?dn(hi,hi.current):dn(hi,n.pool)}function m1(){var e=Hm();return e===null?null:{parent:zn._currentValue,pool:e}}var Gl=Error(V(460)),Lm=Error(V(474)),nd=Error(V(542)),yc={then:function(){}};function lv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function p1(e,n,t){switch(t=e[t],t===void 0?e.push(n):t!==n&&(n.then(ga,ga),n=t),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,ov(e),e===void 0&&!("reason"in n)?Error(V(600)):e;default:if(typeof n.status=="string")n.then(ga,ga);else{if(e=an,e!==null&&100<e.shellSuspendCounter)throw Error(V(482));e=n,e.status="pending",e.then(function(a){if(n.status==="pending"){var r=n;r.status="fulfilled",r.value=a}},function(a){if(n.status==="pending"){var r=n;r.status="rejected",r.reason=a}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,ov(e),e}throw mi=n,Gl}}function ri(e){try{var n=e._init;return n(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(mi=t,Gl):t}}var mi=null;function sv(){if(mi===null)throw Error(V(459));var e=mi;return mi=null,e}function ov(e){if(e===Gl||e===nd)throw Error(V(483))}var xl=null,eo=0;function hu(e){var n=eo;return eo+=1,xl===null&&(xl=[]),p1(xl,e,n)}function ar(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function mu(e,n){throw n.$$typeof===lw?Error(V(525)):(e=Object.prototype.toString.call(n),Error(V(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function v1(e){function n(j,z){if(e){var A=j.deletions;A===null?(j.deletions=[z],j.flags|=16):A.push(z)}}function t(j,z){if(!e)return null;for(;z!==null;)n(j,z),z=z.sibling;return null}function a(j){for(var z=new Map;j!==null;)j.key===null?z.set(j.index,j):z.set(j.key,j),j=j.sibling;return z}function r(j,z){return j=Ba(j,z),j.index=0,j.sibling=null,j}function i(j,z,A){return j.index=A,e?(A=j.alternate,A!==null?(A=A.index,A<z?(j.flags|=2,z):A):(j.flags|=134217730,z)):(j.flags|=1048576,z)}function s(j){return e&&j.alternate===null&&(j.flags|=134217730),j}function c(j,z,A,D){return z===null||z.tag!==6?(z=vf(A,j.mode,D),z.return=j,z):(z=r(z,A),z.return=j,z)}function f(j,z,A,D){var K=A.type;return K===tl?(j=y(j,z,A.props.children,D,A.key),ar(j,A),j):z!==null&&(z.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===lr&&ri(K)===z.type)?(z=r(z,A.props),ar(z,A),z.return=j,z):(z=Uu(A.type,A.key,A.props,null,j.mode,D),ar(z,A),z.return=j,z)}function m(j,z,A,D){return z===null||z.tag!==4||z.stateNode.containerInfo!==A.containerInfo||z.stateNode.implementation!==A.implementation?(z=yf(A,j.mode,D),z.return=j,z):(z=r(z,A.children||[]),z.return=j,z)}function y(j,z,A,D,K){return z===null||z.tag!==7?(z=fi(A,j.mode,D,K),z.return=j,z):(z=r(z,A),z.return=j,z)}function T(j,z,A){if(typeof z=="string"&&z!==""||typeof z=="number"||typeof z=="bigint")return z=vf(""+z,j.mode,A),z.return=j,z;if(typeof z=="object"&&z!==null){switch(z.$$typeof){case lu:return A=Uu(z.type,z.key,z.props,null,j.mode,A),ar(A,z),A.return=j,A;case Ts:return z=yf(z,j.mode,A),z.return=j,z;case lr:return z=ri(z),T(j,z,A)}if(Es(z)||ds(z))return z=fi(z,j.mode,A,null),z.return=j,z;if(typeof z.then=="function")return T(j,hu(z),A);if(z.$$typeof===ya)return T(j,fu(j,z),A);mu(j,z)}return null}function g(j,z,A,D){var K=z!==null?z.key:null;if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return K!==null?null:c(j,z,""+A,D);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case lu:return A.key===K?f(j,z,A,D):null;case Ts:return A.key===K?m(j,z,A,D):null;case lr:return A=ri(A),g(j,z,A,D)}if(Es(A)||ds(A))return K!==null?null:y(j,z,A,D,null);if(typeof A.then=="function")return g(j,z,hu(A),D);if(A.$$typeof===ya)return g(j,z,fu(j,A),D);mu(j,A)}return null}function w(j,z,A,D,K){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return j=j.get(A)||null,c(z,j,""+D,K);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case lu:return j=j.get(D.key===null?A:D.key)||null,f(z,j,D,K);case Ts:return j=j.get(D.key===null?A:D.key)||null,m(z,j,D,K);case lr:return D=ri(D),w(j,z,A,D,K)}if(Es(D)||ds(D))return j=j.get(A)||null,y(z,j,D,K,null);if(typeof D.then=="function")return w(j,z,A,hu(D),K);if(D.$$typeof===ya)return w(j,z,A,fu(z,D),K);mu(z,D)}return null}function x(j,z,A,D){for(var K=null,Z=null,J=z,ae=z=0,me=null;J!==null&&ae<A.length;ae++){J.index>ae?(me=J,J=null):me=J.sibling;var ce=g(j,J,A[ae],D);if(ce===null){J===null&&(J=me);break}e&&J&&ce.alternate===null&&n(j,J),z=i(ce,z,ae),Z===null?K=ce:Z.sibling=ce,Z=ce,J=me}if(ae===A.length)return t(j,J),Be&&Da(j,ae),K;if(J===null){for(;ae<A.length;ae++)J=T(j,A[ae],D),J!==null&&(z=i(J,z,ae),Z===null?K=J:Z.sibling=J,Z=J);return Be&&Da(j,ae),K}for(J=a(J);ae<A.length;ae++)me=w(J,j,ae,A[ae],D),me!==null&&(e&&(ce=me.alternate,ce!==null&&J.delete(ce.key===null?ae:ce.key)),z=i(me,z,ae),Z===null?K=me:Z.sibling=me,Z=me);return e&&J.forEach(function(Ze){return n(j,Ze)}),Be&&Da(j,ae),K}function _(j,z,A,D){if(A==null)throw Error(V(151));for(var K=null,Z=null,J=z,ae=z=0,me=null,ce=A.next();J!==null&&!ce.done;ae++,ce=A.next()){J.index>ae?(me=J,J=null):me=J.sibling;var Ze=g(j,J,ce.value,D);if(Ze===null){J===null&&(J=me);break}e&&J&&Ze.alternate===null&&n(j,J),z=i(Ze,z,ae),Z===null?K=Ze:Z.sibling=Ze,Z=Ze,J=me}if(ce.done)return t(j,J),Be&&Da(j,ae),K;if(J===null){for(;!ce.done;ae++,ce=A.next())ce=T(j,ce.value,D),ce!==null&&(z=i(ce,z,ae),Z===null?K=ce:Z.sibling=ce,Z=ce);return Be&&Da(j,ae),K}for(J=a(J);!ce.done;ae++,ce=A.next())ce=w(J,j,ae,ce.value,D),ce!==null&&(e&&(me=ce.alternate,me!==null&&J.delete(me.key===null?ae:me.key)),z=i(ce,z,ae),Z===null?K=ce:Z.sibling=ce,Z=ce);return e&&J.forEach(function(ln){return n(j,ln)}),Be&&Da(j,ae),K}function M(j,z,A,D){if(typeof A=="object"&&A!==null&&A.type===tl&&A.key===null&&A.props.ref===void 0&&(A=A.props.children),typeof A=="object"&&A!==null){switch(A.$$typeof){case lu:e:{for(var K=A.key;z!==null;){if(z.key===K){if(K=A.type,K===tl){if(z.tag===7){t(j,z.sibling),D=r(z,A.props.children),ar(D,A),D.return=j,j=D;break e}}else if(z.elementType===K||typeof K=="object"&&K!==null&&K.$$typeof===lr&&ri(K)===z.type){t(j,z.sibling),D=r(z,A.props),ar(D,A),D.return=j,j=D;break e}t(j,z);break}else n(j,z);z=z.sibling}A.type===tl?(D=fi(A.props.children,j.mode,D,A.key),ar(D,A),D.return=j,j=D):(D=Uu(A.type,A.key,A.props,null,j.mode,D),ar(D,A),D.return=j,j=D)}return s(j);case Ts:e:{for(K=A.key;z!==null;){if(z.key===K)if(z.tag===4&&z.stateNode.containerInfo===A.containerInfo&&z.stateNode.implementation===A.implementation){t(j,z.sibling),D=r(z,A.children||[]),D.return=j,j=D;break e}else{t(j,z);break}else n(j,z);z=z.sibling}D=yf(A,j.mode,D),D.return=j,j=D}return s(j);case lr:return A=ri(A),M(j,z,A,D)}if(Es(A))return x(j,z,A,D);if(ds(A)){if(K=ds(A),typeof K!="function")throw Error(V(150));return A=K.call(A),_(j,z,A,D)}if(typeof A.then=="function")return M(j,z,hu(A),D);if(A.$$typeof===ya)return M(j,z,fu(j,A),D);mu(j,A)}return typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint"?(A=""+A,z!==null&&z.tag===6?(t(j,z.sibling),D=r(z,A),D.return=j,j=D):(t(j,z),D=vf(A,j.mode,D),D.return=j,j=D),s(j)):t(j,z)}return function(j,z,A,D){try{eo=0;var K=M(j,z,A,D);return xl=null,K}catch(J){if(J===Gl||J===nd)throw J;var Z=xt(29,J,null,j.mode);return Z.lanes=D,Z.return=j,Z}finally{}}}var Ti=v1(!0),y1=v1(!1),sr=!1;function $m(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bh(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function br(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xr(e,n,t){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ge&2){var r=a.pending;return r===null?n.next=n:(n.next=r.next,r.next=n),a.pending=n,n=hc(e),o1(e,null,t),n}return Jc(e,a,n,t),hc(e)}function Bs(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194048)!==0)){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Rg(e,t)}}function bf(e,n){var t=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,t===a)){var r=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var s={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};i===null?r=i=s:i=i.next=s,t=t.next}while(t!==null);i===null?r=i=n:i=i.next=n}else r=i=n;t={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}var xh=!1;function Us(){if(xh){var e=bl;if(e!==null)throw e}}function Hs(e,n,t,a){xh=!1;var r=e.updateQueue;sr=!1;var i=r.firstBaseUpdate,s=r.lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var f=c,m=f.next;f.next=null,s===null?i=m:s.next=m,s=f;var y=e.alternate;y!==null&&(y=y.updateQueue,c=y.lastBaseUpdate,c!==s&&(c===null?y.firstBaseUpdate=m:c.next=m,y.lastBaseUpdate=f))}if(i!==null){var T=r.baseState;s=0,y=m=f=null,c=i;do{var g=c.lane&-536870913,w=g!==c.lane;if(w?($e&g)===g:(a&g)===g){g!==0&&g===wi&&(xh=!0),y!==null&&(y=y.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var x=e,_=c;g=n;var M=t;switch(_.tag){case 1:if(x=_.payload,typeof x=="function"){T=x.call(M,T,g);break e}T=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=_.payload,g=typeof x=="function"?x.call(M,T,g):x,g==null)break e;T=rn({},T,g);break e;case 2:sr=!0}}g=c.callback,g!==null&&(e.flags|=64,w&&(e.flags|=8192),w=r.callbacks,w===null?r.callbacks=[g]:w.push(g))}else w={lane:g,tag:c.tag,payload:c.payload,callback:c.callback,next:null},y===null?(m=y=w,f=T):y=y.next=w,s|=g;if(c=c.next,c===null){if(c=r.shared.pending,c===null)break;w=c,c=w.next,w.next=null,r.lastBaseUpdate=w,r.shared.pending=null}}while(!0);y===null&&(f=T),r.baseState=f,r.firstBaseUpdate=m,r.lastBaseUpdate=y,i===null&&(r.shared.lanes=0),Mr|=s,e.lanes=s,e.memoizedState=T}}function g1(e,n){if(typeof e!="function")throw Error(V(191,e));e.call(n)}function b1(e,n){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)g1(t[e],n)}var Or=Ea(null),gc=Ea(0);function uv(e,n){e=Pa,dn(gc,e),dn(Or,n),Pa=e|n.baseLanes}function Sh(){dn(gc,Pa),dn(Or,Or.current)}function qm(){Pa=gc.current,Gn(Or),Gn(gc)}var Fn=Ea(null),nt=null;function Sr(e){var n=e.alternate;dn(Qn,Qn.current&1),dn(Fn,e),nt===null&&(n===null||Or.current!==null||n.memoizedState!==null)&&(nt=e)}function wh(e){dn(Qn,Qn.current),dn(Fn,e),nt===null&&(nt=e)}function x1(e){e.tag===22?(dn(Qn,Qn.current),dn(Fn,e),nt===null&&(nt=e)):wr()}function wr(){dn(Qn,Qn.current),dn(Fn,Fn.current)}function _t(e){Gn(Fn),nt===e&&(nt=null),Gn(Qn)}var Qn=Ea(0);function no(e,n){dn(Fn,Fn.current),dn(Qn,n)}function Ym(e){Gn(Qn),Gn(Fn),nt===e&&(nt=null)}function bc(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||tm(t)||p0(t)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var $a=0,De=null,tn=null,En=null,xc=!1,Sl=!1,Ei=!1,Sc=0,to=0,wl=null,N3=0;function gn(){throw Error(V(321))}function Pm(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!Bt(e[t],n[t]))return!1;return!0}function Im(e,n,t,a,r,i){return $a=i,De=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,_e.H=e===null||e.memoizedState===null?F1:W1,Ei=!1,i=t(a,r),Ei=!1,Sl&&(i=w1(n,t,a,r)),S1(e),i}function S1(e){_e.H=wc;var n=tn!==null&&tn.next!==null;if($a=0,En=tn=De=null,xc=!1,to=0,wl=null,n)throw Error(V(300));e===null||jn||(e=e.dependencies,e!==null&&vc(e)&&(jn=!0))}function w1(e,n,t,a){De=e;var r=0;do{if(Sl&&(wl=null),to=0,Sl=!1,25<=r)throw Error(V(301));if(r+=1,En=tn=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}_e.H=k3,i=n(t,a)}while(Sl);return i}function C3(){var e=_e.H,n=e.useState()[0];return n=typeof n.then=="function"?To(n):n,e=e.useState()[0],(tn!==null?tn.memoizedState:null)!==e&&(De.flags|=1024),n}function Km(){var e=Sc!==0;return Sc=0,e}function Vm(e,n,t){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~t}function Gm(e){if(xc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}xc=!1}$a=0,En=tn=De=null,Sl=!1,to=Sc=0,wl=null}function ut(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?De.memoizedState=En=e:En=En.next=e,En}function wn(){if(tn===null){var e=De.alternate;e=e!==null?e.memoizedState:null}else e=tn.next;var n=En===null?De.memoizedState:En.next;if(n!==null)En=n,tn=e;else{if(e===null)throw De.alternate===null?Error(V(467)):Error(V(310));tn=e,e={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},En===null?De.memoizedState=En=e:En=En.next=e}return En}function td(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function To(e){var n=to;return to+=1,wl===null&&(wl=[]),e=p1(wl,e,n),n=De,(En===null?n.memoizedState:En.next)===null&&(n=n.alternate,_e.H=n===null||n.memoizedState===null?F1:W1),e}function ad(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return To(e);if(e.$$typeof===uw)return;if(e.$$typeof===ya)return Vn(e)}throw Error(V(438,String(e)))}function Qm(e){var n=null,t=De.updateQueue;if(t!==null&&(n=t.memoCache),n==null){var a=De.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(n={data:a.data.map(function(r){return r.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),t===null&&(t=td(),De.updateQueue=t),t.memoCache=n,t=n.data[n.index],t===void 0)for(t=n.data[n.index]=Array(e),a=0;a<e;a++)t[a]=ow;return n.index++,t}function qa(e,n){return typeof n=="function"?n(e):n}function $u(e){var n=wn();return Zm(n,tn,e)}function Zm(e,n,t){var a=e.queue;if(a===null)throw Error(V(311));a.lastRenderedReducer=t;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var s=r.next;r.next=i.next,i.next=s}n.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{n=r.next;var c=s=null,f=null,m=n,y=!1;do{var T=m.lane&-536870913;if(T!==m.lane?($e&T)===T:($a&T)===T){var g=m.revertLane;if(g===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),T===wi&&(y=!0);else if(($a&g)===g){m=m.next,g===wi&&(y=!0);continue}else T={lane:0,revertLane:m.revertLane,gesture:null,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(c=f=T,s=i):f=f.next=T,De.lanes|=g,Mr|=g;T=m.action,Ei&&t(i,T),i=m.hasEagerState?m.eagerState:t(i,T)}else g={lane:T,revertLane:m.revertLane,gesture:m.gesture,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},f===null?(c=f=g,s=i):f=f.next=g,De.lanes|=T,Mr|=T;m=m.next}while(m!==null&&m!==n);if(f===null?s=i:f.next=c,!Bt(i,e.memoizedState)&&(jn=!0,y&&(t=bl,t!==null)))throw t;e.memoizedState=i,e.baseState=s,e.baseQueue=f,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function xf(e){var n=wn(),t=n.queue;if(t===null)throw Error(V(311));t.lastRenderedReducer=e;var a=t.dispatch,r=t.pending,i=n.memoizedState;if(r!==null){t.pending=null;var s=r=r.next;do i=e(i,s.action),s=s.next;while(s!==r);Bt(i,n.memoizedState)||(jn=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,a]}function T1(e,n,t){var a=De,r=wn(),i=Be;if(i){if(t===void 0)throw Error(V(407));t=t()}else t=n();var s=!Bt((tn||r).memoizedState,t);if(s&&(r.memoizedState=t,jn=!0),r=r.queue,Xm(j1.bind(null,a,r,e),[e]),e=r.getSnapshot!==n||s||En!==null&&(En.memoizedState.tag&1)!==0,Ol(e?9:8,{destroy:void 0},z1.bind(null,a,r,t,n),null),e){if(a.flags|=2048,an===null)throw Error(V(349));i||$a&127||E1(a,n,t)}return t}function E1(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=De.updateQueue,n===null?(n=td(),De.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function z1(e,n,t,a){n.value=t,n.getSnapshot=a,N1(n)&&C1(e)}function j1(e,n,t){return t(function(){N1(n)&&C1(e)})}function N1(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!Bt(e,t)}catch{return!0}}function C1(e){var n=Di(e,2);n!==null&&St(n,e,2)}function Th(e){var n=ut();if(typeof e=="function"){var t=e;if(e=t(),Ei){ur(!0);try{t()}finally{ur(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:e},n}function _1(e,n,t,a){return e.baseState=t,Zm(e,tn,typeof a=="function"?a:qa)}function _3(e,n,t,a,r){if(id(e))throw Error(V(485));if(e=n.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){i.listeners.push(s)}};_e.T!==null?t(!0):i.isTransition=!1,a(i),t=n.pending,t===null?(i.next=n.pending=i,O1(n,i)):(i.next=t.next,n.pending=t.next=i)}}function O1(e,n){var t=n.action,a=n.payload,r=e.state;if(n.isTransition){var i=_e.T,s={};s.types=i!==null?i.types:null,_e.T=s;try{var c=t(r,a),f=_e.S;f!==null&&f(s,c),cv(e,n,c)}catch(m){Eh(e,n,m)}finally{i!==null&&s.types!==null&&(i.types=s.types),_e.T=i}}else try{i=t(r,a),cv(e,n,i)}catch(m){Eh(e,n,m)}}function cv(e,n,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(a){dv(e,n,a)},function(a){return Eh(e,n,a)}):dv(e,n,t)}function dv(e,n,t){n.status="fulfilled",n.value=t,A1(n),e.state=t,n=e.pending,n!==null&&(t=n.next,t===n?e.pending=null:(t=t.next,n.next=t,O1(e,t)))}function Eh(e,n,t){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do n.status="rejected",n.reason=t,A1(n),n=n.next;while(n!==a)}e.action=null}function A1(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function M1(e,n){return n}function fv(e,n){if(Be){var t=an.formState;if(t!==null){e:{var a=De;if(Be){if(un){n:{for(var r=un,i=Zt;r.nodeType!==8;){if(!i){r=null;break n}if(r=Xt(r.nextSibling),r===null){r=null;break n}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){un=Xt(r.nextSibling),a=r.data==="F!";break e}}_r(a)}a=!1}a&&(n=t[0])}}return t=ut(),t.memoizedState=t.baseState=n,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:M1,lastRenderedState:n},t.queue=a,t=Q1.bind(null,De,a),a.dispatch=t,a=Th(!1),i=e0.bind(null,De,!1,a.queue),a=ut(),r={state:n,dispatch:null,action:e,pending:null},a.queue=r,t=_3.bind(null,De,r,i,t),r.dispatch=t,a.memoizedState=e,[n,t,!1]}function hv(e){var n=wn();return D1(n,tn,e)}function D1(e,n,t){if(n=Zm(e,n,M1)[0],e=$u(qa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var a=To(n)}catch(s){throw s===Gl?nd:s}else a=n;n=wn();var r=n.queue,i=r.dispatch;return t!==n.memoizedState&&(De.flags|=2048,Ol(9,{destroy:void 0},O3.bind(null,r,t),null)),[a,i,e]}function O3(e,n){e.action=n}function mv(e){var n=wn(),t=tn;if(t!==null)return D1(n,t,e);wn(),n=n.memoizedState,t=wn();var a=t.queue.dispatch;return t.memoizedState=e,[n,a,!1]}function Ol(e,n,t,a){return e={tag:e,create:t,deps:a,inst:n,next:null},n=De.updateQueue,n===null&&(n=td(),De.updateQueue=n),t=n.lastEffect,t===null?n.lastEffect=e.next=e:(a=t.next,t.next=e,e.next=a,n.lastEffect=e),e}function R1(){return wn().memoizedState}function qu(e,n,t,a){var r=ut();De.flags|=e,r.memoizedState=Ol(1|n,{destroy:void 0},t,a===void 0?null:a)}function rd(e,n,t,a){var r=wn();a=a===void 0?null:a;var i=r.memoizedState.inst;tn!==null&&a!==null&&Pm(a,tn.memoizedState.deps)?r.memoizedState=Ol(n,i,t,a):(De.flags|=e,r.memoizedState=Ol(1|n,i,t,a))}function pv(e,n){qu(8390656,8,e,n)}function Xm(e,n){rd(2048,8,e,n)}function A3(e){De.flags|=4;var n=De.updateQueue;if(n===null)n=td(),De.updateQueue=n,n.events=[e];else{var t=n.events;t===null?n.events=[e]:t.push(e)}}function k1(e){var n=wn().memoizedState;return A3({ref:n,nextImpl:e}),function(){if(Ge&2)throw Error(V(440));return n.impl.apply(void 0,arguments)}}function B1(e,n){return rd(4,2,e,n)}function U1(e,n){return rd(4,4,e,n)}function H1(e,n){if(typeof n=="function"){e=e();var t=n(e);return function(){typeof t=="function"?t():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function L1(e,n,t){t=t!=null?t.concat([e]):null,rd(4,4,H1.bind(null,n,e),t)}function Fm(){}function $1(e,n){var t=wn();n=n===void 0?null:n;var a=t.memoizedState;return n!==null&&Pm(n,a[1])?a[0]:(t.memoizedState=[e,n],e)}function q1(e,n){var t=wn();n=n===void 0?null:n;var a=t.memoizedState;if(n!==null&&Pm(n,a[1]))return a[0];if(a=e(),Ei){ur(!0);try{e()}finally{ur(!1)}}return t.memoizedState=[a,n],a}function Wm(e,n,t){return t===void 0||$a&1073741824&&!($e&261930)?e.memoizedState=n:(e.memoizedState=t,e=D2(),De.lanes|=e,Mr|=e,t)}function Y1(e,n,t,a){return Bt(t,n)?t:Or.current!==null?(e=Wm(e,t,a),Bt(e,n)||(jn=!0),e):!($a&106)||$a&1073741824&&!($e&261930)?(jn=!0,e.memoizedState=t):(e=D2(),De.lanes|=e,Mr|=e,n)}function P1(e,n,t,a,r){var i=Qe.p;Qe.p=i!==0&&8>i?i:8;var s=_e.T,c={};c.types=s!==null?s.types:null,_e.T=c,e0(e,!1,n,t);try{var f=r(),m=_e.S;if(m!==null&&m(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var y=j3(f,a);Ls(e,n,y,kt(e))}else Ls(e,n,a,kt(e))}catch(T){Ls(e,n,{then:function(){},status:"rejected",reason:T},kt())}finally{Qe.p=i,s!==null&&c.types!==null&&(s.types=c.types),_e.T=s}}function M3(){}function zh(e,n,t,a){if(e.tag!==5)throw Error(V(476));var r=I1(e).queue;P1(e,r,n,di,t===null?M3:function(){return K1(e),t(a)})}function I1(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:di,baseState:di,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:di},next:null};var t={};return n.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:qa,lastRenderedState:t},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function K1(e){var n=I1(e);n.next===null&&(n=e.alternate.memoizedState),Ls(e,n.next.queue,{},kt())}function Jm(){return Vn(Ul)}function V1(){return wn().memoizedState}function G1(){return wn().memoizedState}function D3(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var t=kt();e=br(t);var a=xr(n,e,t);a!==null&&(St(a,n,t),Bs(a,n,t)),n={cache:Um()},e.payload=n;return}n=n.return}}function R3(e,n,t){var a=kt();t={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},id(e)?Z1(n,t):(t=Rm(e,n,t,a),t!==null&&(St(t,e,a),X1(t,n,a)))}function Q1(e,n,t){var a=kt();Ls(e,n,t,a)}function Ls(e,n,t,a){var r={lane:a,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(id(e))Z1(n,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var s=n.lastRenderedState,c=i(s,t);if(r.hasEagerState=!0,r.eagerState=c,Bt(c,s))return Jc(e,n,r,0),an===null&&Wc(),!1}catch{}finally{}if(t=Rm(e,n,r,a),t!==null)return St(t,e,a),X1(t,n,a),!0}return!1}function e0(e,n,t,a){if(a={lane:2,revertLane:d0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},id(e)){if(n)throw Error(V(479))}else n=Rm(e,t,a,2),n!==null&&St(n,e,2)}function id(e){var n=e.alternate;return e===De||n!==null&&n===De}function Z1(e,n){Sl=xc=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function X1(e,n,t){if(t&4194048){var a=n.lanes;a&=e.pendingLanes,t|=a,n.lanes=t,Rg(e,t)}}var wc={readContext:Vn,use:ad,useCallback:gn,useContext:gn,useEffect:gn,useImperativeHandle:gn,useLayoutEffect:gn,useInsertionEffect:gn,useMemo:gn,useReducer:gn,useRef:gn,useState:gn,useDebugValue:gn,useDeferredValue:gn,useTransition:gn,useSyncExternalStore:gn,useId:gn,useHostTransitionStatus:gn,useFormState:gn,useActionState:gn,useOptimistic:gn,useMemoCache:gn,useCacheRefresh:gn,useEffectEvent:gn},F1={readContext:Vn,use:ad,useCallback:function(e,n){return ut().memoizedState=[e,n===void 0?null:n],e},useContext:Vn,useEffect:pv,useImperativeHandle:function(e,n,t){t=t!=null?t.concat([e]):null,qu(4194308,4,H1.bind(null,n,e),t)},useLayoutEffect:function(e,n){return qu(4194308,4,e,n)},useInsertionEffect:function(e,n){qu(4,2,e,n)},useMemo:function(e,n){var t=ut();n=n===void 0?null:n;var a=e();if(Ei){ur(!0);try{e()}finally{ur(!1)}}return t.memoizedState=[a,n],a},useReducer:function(e,n,t){var a=ut();if(t!==void 0){var r=t(n);if(Ei){ur(!0);try{t(n)}finally{ur(!1)}}}else r=n;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=R3.bind(null,De,e),[a.memoizedState,e]},useRef:function(e){var n=ut();return e={current:e},n.memoizedState=e},useState:function(e){e=Th(e);var n=e.queue,t=Q1.bind(null,De,n);return n.dispatch=t,[e.memoizedState,t]},useDebugValue:Fm,useDeferredValue:function(e,n){var t=ut();return Wm(t,e,n)},useTransition:function(){var e=Th(!1);return e=P1.bind(null,De,e.queue,!0,!1),ut().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,t){var a=De,r=ut();if(Be){if(t===void 0)throw Error(V(407));t=t()}else{if(t=n(),an===null)throw Error(V(349));$e&127||E1(a,n,t)}r.memoizedState=t;var i={value:t,getSnapshot:n};return r.queue=i,pv(j1.bind(null,a,i,e),[e]),a.flags|=2048,Ol(9,{destroy:void 0},z1.bind(null,a,i,t,n),null),t},useId:function(){var e=ut(),n=an.identifierPrefix;if(Be){var t=xa,a=ba;t=(a&~(1<<32-Rt(a)-1)).toString(32)+t,n="_"+n+"R_"+t,t=Sc++,0<t&&(n+="H"+t.toString(32)),n+="_"}else t=N3++,n="_"+n+"r_"+t.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Jm,useFormState:fv,useActionState:fv,useOptimistic:function(e){var n=ut();n.memoizedState=n.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=t,n=e0.bind(null,De,!0,t),t.dispatch=n,[e,n]},useMemoCache:Qm,useCacheRefresh:function(){return ut().memoizedState=D3.bind(null,De)},useEffectEvent:function(e){var n=ut(),t={impl:e};return n.memoizedState=t,function(){if(Ge&2)throw Error(V(440));return t.impl.apply(void 0,arguments)}}},W1={readContext:Vn,use:ad,useCallback:$1,useContext:Vn,useEffect:Xm,useImperativeHandle:L1,useInsertionEffect:B1,useLayoutEffect:U1,useMemo:q1,useReducer:$u,useRef:R1,useState:function(){return $u(qa)},useDebugValue:Fm,useDeferredValue:function(e,n){var t=wn();return Y1(t,tn.memoizedState,e,n)},useTransition:function(){var e=$u(qa)[0],n=wn().memoizedState;return[typeof e=="boolean"?e:To(e),n]},useSyncExternalStore:T1,useId:V1,useHostTransitionStatus:Jm,useFormState:hv,useActionState:hv,useOptimistic:function(e,n){var t=wn();return _1(t,tn,e,n)},useMemoCache:Qm,useCacheRefresh:G1,useEffectEvent:k1},k3={readContext:Vn,use:ad,useCallback:$1,useContext:Vn,useEffect:Xm,useImperativeHandle:L1,useInsertionEffect:B1,useLayoutEffect:U1,useMemo:q1,useReducer:xf,useRef:R1,useState:function(){return xf(qa)},useDebugValue:Fm,useDeferredValue:function(e,n){var t=wn();return tn===null?Wm(t,e,n):Y1(t,tn.memoizedState,e,n)},useTransition:function(){var e=xf(qa)[0],n=wn().memoizedState;return[typeof e=="boolean"?e:To(e),n]},useSyncExternalStore:T1,useId:V1,useHostTransitionStatus:Jm,useFormState:mv,useActionState:mv,useOptimistic:function(e,n){var t=wn();return tn!==null?_1(t,tn,e,n):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Qm,useCacheRefresh:G1,useEffectEvent:k1};function Sf(e,n,t,a){n=e.memoizedState,t=t(a,n),t=t==null?n:rn({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var jh={enqueueSetState:function(e,n,t){e=e._reactInternals;var a=kt(),r=br(a);r.payload=n,t!=null&&(r.callback=t),n=xr(e,r,a),n!==null&&(St(n,e,a),Bs(n,e,a))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var a=kt(),r=br(a);r.tag=1,r.payload=n,t!=null&&(r.callback=t),n=xr(e,r,a),n!==null&&(St(n,e,a),Bs(n,e,a))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=kt(),a=br(t);a.tag=2,n!=null&&(a.callback=n),n=xr(e,a,t),n!==null&&(St(n,e,t),Bs(n,e,t))}};function vv(e,n,t,a,r,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,s):n.prototype&&n.prototype.isPureReactComponent?!Fs(t,a)||!Fs(r,i):!0}function yv(e,n,t,a){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,a),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,a),n.state!==e&&jh.enqueueReplaceState(n,n.state,null)}function zi(e,n){var t=n;if("ref"in n){t={};for(var a in n)a!=="ref"&&(t[a]=n[a])}if(e=e.defaultProps){t===n&&(t=rn({},t));for(var r in e)t[r]===void 0&&(t[r]=e[r])}return t}function J1(e){fc(e)}function e2(e){console.error(e)}function n2(e){fc(e)}function Tc(e,n){try{var t=e.onUncaughtError;t(n.value,{componentStack:n.stack})}catch(a){setTimeout(function(){throw a})}}function gv(e,n,t){try{var a=e.onCaughtError;a(t.value,{componentStack:t.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Nh(e,n,t){return t=br(t),t.tag=3,t.payload={element:null},t.callback=function(){Tc(e,n)},t}function t2(e){return e=br(e),e.tag=3,e}function a2(e,n,t,a){var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){gv(n,t,a)}}var s=t.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(e.callback=function(){gv(n,t,a),typeof r!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function B3(e,n,t,a,r){if(t.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(n=t.alternate,n!==null&&xi(n,t,r,!0),t=Fn.current,t!==null){switch(t.tag){case 31:case 13:case 19:return nt===null?Ac():t.alternate===null&&bn===0&&(bn=3),t.flags&=-257,t.flags|=65536,t.lanes=r,a===yc?t.flags|=16384:(n=t.updateQueue,n===null?t.updateQueue=new Set([a]):n.add(a),Cf(e,a,r)),!1;case 22:return t.flags|=65536,a===yc?t.flags|=16384:(n=t.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([a])},t.updateQueue=n):(t=n.retryQueue,t===null?n.retryQueue=new Set([a]):t.add(a)),Cf(e,a,r)),!1}throw Error(V(435,t.tag))}return Cf(e,a,r),Ac(),!1}if(Be)return n=Fn.current,n!==null?(!(n.flags&65536)&&(n.flags|=256),n.flags|=65536,n.lanes=r,a!==ph&&(e=Error(V(422),{cause:a}),Js(Qt(e,t)))):(a!==ph&&(n=Error(V(423),{cause:a}),Js(Qt(n,t))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Qt(a,t),r=Nh(e.stateNode,a,r),bf(e,r),bn!==4&&(bn=2)),!1;var i=Error(V(520),{cause:a});if(i=Qt(i,t),Ps===null?Ps=[i]:Ps.push(i),bn!==4&&(bn=2),n===null)return!0;a=Qt(a,t),t=n;do{switch(t.tag){case 3:return t.flags|=65536,e=r&-r,t.lanes|=e,e=Nh(t.stateNode,a,e),bf(t,e),!1;case 1:if(n=t.type,i=t.stateNode,!(t.flags&128)&&(typeof n.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Tr===null||!Tr.has(i))))return t.flags|=65536,r&=-r,t.lanes|=r,r=t2(r),a2(r,e,t,a),bf(t,r),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var n0=Error(V(461)),jn=!1;function An(e,n,t,a){n.child=e===null?y1(n,null,t,a):Ti(n,e.child,t,a)}function bv(e,n,t,a,r){t=t.render;var i=n.ref;if("ref"in a){var s={};for(var c in a)c!=="ref"&&(s[c]=a[c])}else s=a;return Si(n),a=Im(e,n,t,s,i,r),c=Km(),e!==null&&!jn?(Vm(e,n,r),Ya(e,n,r)):(Be&&c&&ed(n),n.flags|=1,An(e,n,a,r),n.child)}function xv(e,n,t,a,r){if(e===null){var i=t.type;return typeof i=="function"&&!km(i)&&i.defaultProps===void 0&&t.compare===null?(n.tag=15,n.type=i,r2(e,n,i,a,r)):(e=Uu(t.type,null,a,n,n.mode,r),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!a0(e,r)){var s=i.memoizedProps;if(t=t.compare,t=t!==null?t:Fs,t(s,a)&&e.ref===n.ref)return Ya(e,n,r)}return n.flags|=1,e=Ba(i,a),e.ref=n.ref,e.return=n,n.child=e}function r2(e,n,t,a,r){if(e!==null){var i=e.memoizedProps;if(Fs(i,a)&&e.ref===n.ref)if(jn=!1,n.pendingProps=a=i,a0(e,r))e.flags&131072&&(jn=!0);else return n.lanes=e.lanes,Ya(e,n,r)}return Ch(e,n,t,a,r)}function i2(e,n,t,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(n.flags&128){if(i=i!==null?i.baseLanes|t:t,e!==null){for(a=n.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,n.child=null;return Sv(e,n,i,t,a)}if(t&536870912)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&Lu(n,i!==null?i.cachePool:null),i!==null?uv(n,i):Sh(),x1(n);else return a=n.lanes=536870912,Sv(e,n,i!==null?i.baseLanes|t:t,t,a)}else i!==null?(Lu(n,i.cachePool),uv(n,i),wr(),n.memoizedState=null):(e!==null&&Lu(n,null),Sh(),wr());return An(e,n,r,t),n.child}function $s(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Sv(e,n,t,a,r){var i=Hm();return i=i===null?null:{parent:zn._currentValue,pool:i},n.memoizedState={baseLanes:t,cachePool:i},e!==null&&Lu(n,null),Sh(),x1(n),e!==null&&xi(e,n,a,!0),n.childLanes=r,null}function Yu(e,n){return n=ld({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function wv(e,n,t){return Ti(n,e.child,null,t),e=Yu(n,n.pendingProps),e.flags|=2,_t(n),n.memoizedState=null,e}function U3(e,n,t){var a=n.pendingProps,r=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Be){if(a.mode==="hidden")return e=Yu(n,a),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},$s(null,e);if(wh(n),(e=un)?(e=rb(e,Zt),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Cr!==null?{id:ba,overflow:xa}:null,retryLane:536870912,hydrationErrors:null},t=c1(e),t.return=n,n.child=t,Ln=n,un=null)):e=null,e===null)throw _r(n);return n.lanes=536870912,null}return Yu(n,a)}var i=e.memoizedState;if(i!==null){var s=i.dehydrated;if(wh(n),r)if(n.flags&256)n.flags&=-257,n=wv(e,n,t);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(V(558));else if(jn||xi(e,n,t,!1),r=(t&e.childLanes)!==0,jn||r){if(Or.current===null){if(a=an,a!==null&&(s=kg(a,t),s!==0&&s!==i.retryLane))throw i.retryLane=s,Di(e,s),St(a,e,s),n0;Ac()}n=wv(e,n,t)}else e=i.treeContext,un=Xt(s.nextSibling),Ln=n,Be=!0,gr=null,Zt=!1,e!==null&&f1(n,e),n=Yu(n,a),n.flags|=134221824;return n}return e=Ba(e.child,{mode:a.mode,children:a.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Fi(e,n){var t=n.ref;if(t===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(V(284));(e===null||e.ref!==t)&&(n.flags|=4194816)}}function Ch(e,n,t,a,r){return Si(n),t=Im(e,n,t,a,void 0,r),a=Km(),e!==null&&!jn?(Vm(e,n,r),Ya(e,n,r)):(Be&&a&&ed(n),n.flags|=1,An(e,n,t,r),n.child)}function Tv(e,n,t,a,r,i){return Si(n),n.updateQueue=null,t=w1(n,a,t,r),S1(e),a=Km(),e!==null&&!jn?(Vm(e,n,i),Ya(e,n,i)):(Be&&a&&ed(n),n.flags|=1,An(e,n,t,i),n.child)}function Ev(e,n,t,a,r){if(Si(n),n.stateNode===null){var i=ul,s=t.contextType;typeof s=="object"&&s!==null&&(i=Vn(s)),i=new t(a,i),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=jh,n.stateNode=i,i._reactInternals=n,i=n.stateNode,i.props=a,i.state=n.memoizedState,i.refs={},$m(n),s=t.contextType,i.context=typeof s=="object"&&s!==null?Vn(s):ul,i.state=n.memoizedState,s=t.getDerivedStateFromProps,typeof s=="function"&&(Sf(n,t,s,a),i.state=n.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(s=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),s!==i.state&&jh.enqueueReplaceState(i,i.state,null),Hs(n,a,i,r),Us(),i.state=n.memoizedState),typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!0}else if(e===null){i=n.stateNode;var c=n.memoizedProps,f=zi(t,c);i.props=f;var m=i.context,y=t.contextType;s=ul,typeof y=="object"&&y!==null&&(s=Vn(y));var T=t.getDerivedStateFromProps;y=typeof T=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=n.pendingProps!==c,y||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||m!==s)&&yv(n,i,a,s),sr=!1;var g=n.memoizedState;i.state=g,Hs(n,a,i,r),Us(),m=n.memoizedState,c||g!==m||sr?(typeof T=="function"&&(Sf(n,t,T,a),m=n.memoizedState),(f=sr||vv(n,t,f,a,g,m,s))?(y||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(n.flags|=4194308)):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=a,n.memoizedState=m),i.props=a,i.state=m,i.context=s,a=f):(typeof i.componentDidMount=="function"&&(n.flags|=4194308),a=!1)}else{i=n.stateNode,bh(e,n),s=n.memoizedProps,y=zi(t,s),i.props=y,T=n.pendingProps,g=i.context,m=t.contextType,f=ul,typeof m=="object"&&m!==null&&(f=Vn(m)),c=t.getDerivedStateFromProps,(m=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(s!==T||g!==f)&&yv(n,i,a,f),sr=!1,g=n.memoizedState,i.state=g,Hs(n,a,i,r),Us();var w=n.memoizedState;s!==T||g!==w||sr||e!==null&&e.dependencies!==null&&vc(e.dependencies)?(typeof c=="function"&&(Sf(n,t,c,a),w=n.memoizedState),(y=sr||vv(n,t,y,a,g,w,f)||e!==null&&e.dependencies!==null&&vc(e.dependencies))?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,w,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,w,f)),typeof i.componentDidUpdate=="function"&&(n.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),n.memoizedProps=a,n.memoizedState=w),i.props=a,i.state=w,i.context=f,a=y):(typeof i.componentDidUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&g===e.memoizedState||(n.flags|=1024),a=!1)}return i=a,Fi(e,n),a=(n.flags&128)!==0,i||a?(i=n.stateNode,t=a&&typeof t.getDerivedStateFromError!="function"?null:i.render(),n.flags|=1,e!==null&&a?(n.child=Ti(n,e.child,null,r),n.child=Ti(n,null,t,r)):An(e,n,t,r),n.memoizedState=i.state,e=n.child):e=Ya(e,n,r),e}function zv(e,n,t,a){return bi(),n.flags|=256,An(e,n,t,a),n.child}var _h={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Oh(e){return{baseLanes:e,cachePool:m1()}}function Ah(e,n,t){return e=e!==null?e.childLanes&~t:0,n&&(e|=At),e}function l2(e,n,t){var a=n.pendingProps,r=!1,i=(n.flags&128)!==0,s;if((s=i)||(s=e!==null&&e.memoizedState===null?!1:(Qn.current&2)!==0),s&&(r=!0,n.flags&=-129),s=(n.flags&32)!==0,n.flags&=-33,e===null){if(Be){if(r?Sr(n):wr(),(e=un)?(e=rb(e,Zt),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:Cr!==null?{id:ba,overflow:xa}:null,retryLane:536870912,hydrationErrors:null},t=c1(e),t.return=n,n.child=t,Ln=n,un=null)):e=null,e===null)throw _r(n);return p0(e)?n.lanes=32:n.lanes=536870912,null}return i=a.children,a=a.fallback,r?(wr(),r=n.mode,i=ld({mode:"hidden",children:i},r),a=fi(a,r,t,null),i.return=n,a.return=n,i.sibling=a,n.child=i,a=n.child,a.memoizedState=Oh(t),a.childLanes=Ah(e,s,t),n.memoizedState=_h,$s(null,a)):(Sr(n),t0(n,i))}var c=e.memoizedState;if(c!==null){var f=c.dehydrated;if(f!==null)return H3(e,n,i,s,a,f,c,t)}return r?(wr(),r=a.fallback,i=n.mode,c=e.child,f=c.sibling,a=Ba(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,f!==null?r=Ba(f,r):(r=fi(r,i,t,null),r.flags|=2),r.return=n,a.return=n,a.sibling=r,n.child=a,$s(null,a),a=n.child,r=e.child.memoizedState,r===null?r=Oh(t):(i=r.cachePool,i!==null?(c=zn._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=m1(),r={baseLanes:r.baseLanes|t,cachePool:i}),a.memoizedState=r,a.childLanes=Ah(e,s,t),n.memoizedState=_h,$s(e.child,a)):(Sr(n),t=e.child,e=t.sibling,t=Ba(t,{mode:"visible",children:a.children}),t.return=n,t.sibling=null,e!==null&&(s=n.deletions,s===null?(n.deletions=[e],n.flags|=16):s.push(e)),n.child=t,n.memoizedState=null,t)}function t0(e,n){return n=ld({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function ld(e,n){return e=xt(22,e,null,n),e.lanes=0,e}function pu(e,n,t){return Ti(n,e.child,null,t),e=t0(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function H3(e,n,t,a,r,i,s,c){if(t)return n.flags&256?(Sr(n),n.flags&=-257,pu(e,n,c)):n.memoizedState!==null?(wr(),n.child=e.child,n.flags|=128,null):(wr(),i=r.fallback,s=n.mode,r=ld({mode:"visible",children:r.children},s),i=fi(i,s,c,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,Ti(n,e.child,null,c),r=n.child,r.memoizedState=Oh(c),r.childLanes=Ah(e,a,c),n.memoizedState=_h,$s(null,r));if(Sr(n),p0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var f=a.dgst;return a=f,a!==""&&(r=Error(V(419)),r.stack="",r.digest=a,Js({value:r,source:null,stack:null})),pu(e,n,c)}if(jn||xi(e,n,c,!1),a=(c&e.childLanes)!==0,jn||a){if(Or.current!==null)return pu(e,n,c);if(a=an,a!==null&&(r=kg(a,c),r!==0&&r!==s.retryLane))throw s.retryLane=r,Di(e,r),St(a,e,r),n0;return tm(i)||Ac(),pu(e,n,c)}return tm(i)?(n.flags|=192,n.child=e.child,null):(e=s.treeContext,un=Xt(i.nextSibling),Ln=n,Be=!0,gr=null,Zt=!1,e!==null&&f1(n,e),n=t0(n,r.children),n.flags|=134221824,n)}function jv(e,n,t){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n),Hu(e.return,n,t)}function Nv(e){for(var n=null;e!==null;){var t=e.alternate;t!==null&&bc(t)===null&&(n=e),e=e.sibling}return n}function vu(e,n,t,a,r,i){var s=e.memoizedState;s===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:a,tail:t,tailMode:r,treeForkCount:i}:(s.isBackwards=n,s.rendering=null,s.renderingStartTime=0,s.last=a,s.tail=t,s.tailMode=r,s.treeForkCount=i)}function wf(e){var n=e.child;for(e.child=null;n!==null;){var t=n.sibling;n.sibling=e.child,e.child=n,n=t}}function Mh(e,n,t){var a=n.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var s=Qn.current;if(n.flags&128)return no(n,s),null;var c=(s&2)!==0;if(c?(s=s&1|2,n.flags|=128):s&=1,no(n,s),r==="backwards"&&e!==null?(wf(e),An(e,n,a,t),wf(e)):An(e,n,a,t),a=Be?Ws:0,!c&&e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&jv(e,t,n);else if(e.tag===19)jv(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":t=Nv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null,wf(n)),vu(n,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(t=null,r=n.child,n.child=null;r!==null;){if(e=r.alternate,e!==null&&bc(e)===null){n.child=r;break}e=r.sibling,r.sibling=t,t=r,r=e}vu(n,!0,t,null,i,a);break;case"together":vu(n,!1,null,null,void 0,a);break;case"independent":n.memoizedState=null;break;default:t=Nv(n.child),t===null?(r=n.child,n.child=null):(r=t.sibling,t.sibling=null),vu(n,!1,r,t,i,a)}return n.child}function Cv(e,n,t){var a=n.pendingProps;return dr(n,n.type,a.value),An(e,n,a.children,t),n.child}function Ya(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),Mr|=n.lanes,!(t&n.childLanes))if(e!==null){if(xi(e,n,t,!1),(t&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(V(153));if(n.child!==null){for(e=n.child,t=Ba(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Ba(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function a0(e,n){return e.lanes&n?!0:(e=e.dependencies,!!(e!==null&&vc(e)))}function L3(e,n,t){switch(n.tag){case 3:oc(n,n.stateNode.containerInfo),dr(n,zn,e.memoizedState.cache),bi();break;case 27:case 5:ih(n);break;case 4:oc(n,n.stateNode.containerInfo);break;case 10:dr(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,wh(n),null;break;case 13:var a=n.memoizedState;if(a!==null){if(a.dehydrated!==null)return Sr(n),n.flags|=128,null;a=xi(e,n,t,!1);var r=n.child.childLanes;return a||t&r?l2(e,n,t):(Sr(n),e=Ya(e,n,t),e!==null?e.sibling:null)}Sr(n);break;case 19:if(n.flags&128)return Mh(e,n,t);if(r=(e.flags&128)!==0,a=(t&n.childLanes)!==0,a||(xi(e,n,t,!1),a=(t&n.childLanes)!==0),r){if(a)return Mh(e,n,t);n.flags|=128}if(r=n.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),no(n,Qn.current),a)break;return null;case 22:return n.lanes=0,i2(e,n,t,n.pendingProps);case 24:dr(n,zn,e.memoizedState.cache)}return Ya(e,n,t)}function s2(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps)jn=!0;else{if(!a0(e,t)&&!(n.flags&128))return jn=!1,L3(e,n,t);jn=!!(e.flags&131072)}else jn=!1,Be&&n.flags&1048576&&d1(n,Ws,n.index);switch(n.lanes=0,n.tag){case 16:e:{var a=n.pendingProps;if(e=ri(n.elementType),n.type=e,typeof e=="function")km(e)?(a=zi(e,a),n.tag=1,n=Ev(null,n,e,a,t)):(n.tag=0,n=Ch(null,n,e,a,t));else{if(e!=null){var r=e.$$typeof;if(r===wm){n.tag=11,n=bv(null,n,e,a,t);break e}else if(r===Tm){n.tag=14,n=xv(null,n,e,a,t);break e}else if(r===ya){n.tag=10,n.type=e,n=Cv(null,n,t);break e}}throw n=ah(e)||e,Error(V(306,n,""))}}return n;case 0:return Ch(e,n,n.type,n.pendingProps,t);case 1:return a=n.type,r=zi(a,n.pendingProps),Ev(e,n,a,r,t);case 3:e:{if(oc(n,n.stateNode.containerInfo),e===null)throw Error(V(387));a=n.pendingProps;var i=n.memoizedState;r=i.element,bh(e,n),Hs(n,a,null,t);var s=n.memoizedState;if(a=s.cache,dr(n,zn,a),a!==i.cache&&yh(n,[zn],t,!0),Us(),a=s.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:s.cache},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){n=zv(e,n,a,t);break e}else if(a!==r){r=Qt(Error(V(424)),n),Js(r),n=zv(e,n,a,t);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(un=Xt(e.firstChild),Ln=n,Be=!0,gr=null,Zt=!0,t=y1(n,null,a,t),n.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling}else{if(bi(),a===r){n=Ya(e,n,t);break e}An(e,n,a,t)}n=n.child}return n;case 26:return Fi(e,n),e===null?(t=Jv(n.type,null,n.pendingProps,null))?n.memoizedState=t:Be||(n.stateNode=X2(n.type,n.pendingProps,yr.current,n)):n.memoizedState=Jv(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return ih(n),e===null&&Be&&(a=n.stateNode=ib(n.type,n.pendingProps,yr.current),Ln=n,Zt=!0,r=un,Ur(n.type)?(am=r,un=Xt(a.firstChild)):un=r),An(e,n,n.pendingProps.children,t),Fi(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Be&&((r=a=un)&&(a=DT(a,n.type,n.pendingProps,Zt),a!==null?(n.stateNode=a,Ln=n,un=Xt(a.firstChild),Zt=!1,r=!0):r=!1),r||_r(n)),ih(n),r=n.type,i=n.pendingProps,s=e!==null?e.memoizedProps:null,a=i.children,Jh(r,i)?a=null:s!==null&&Jh(r,s)&&(n.flags|=32),n.memoizedState!==null&&(r=Im(e,n,C3,null,null,t),Ul._currentValue=r),Fi(e,n),An(e,n,a,t),n.child;case 6:return e===null&&Be&&((e=t=un)&&(t=RT(t,n.pendingProps,Zt),t!==null?(n.stateNode=t,Ln=n,un=null,e=!0):e=!1),e||_r(n)),null;case 13:return l2(e,n,t);case 4:return oc(n,n.stateNode.containerInfo),a=n.pendingProps,e===null?n.child=Ti(n,null,a,t):An(e,n,a,t),n.child;case 11:return bv(e,n,n.type,n.pendingProps,t);case 7:return a=n.pendingProps,Fi(e,n),An(e,n,a,t),n.child;case 8:return An(e,n,n.pendingProps.children,t),n.child;case 12:return An(e,n,n.pendingProps.children,t),n.child;case 10:return Cv(e,n,t);case 9:return r=n.type._context,a=n.pendingProps.children,Si(n),r=Vn(r),a=a(r),n.flags|=1,An(e,n,a,t),n.child;case 14:return xv(e,n,n.type,n.pendingProps,t);case 15:return r2(e,n,n.type,n.pendingProps,t);case 19:return Mh(e,n,t);case 31:return U3(e,n,t);case 22:return i2(e,n,t,n.pendingProps);case 24:return Si(n),a=Vn(zn),e===null?(r=Hm(),r===null&&(r=an,i=Um(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=t),r=i),n.memoizedState={parent:a,cache:r},$m(n),dr(n,zn,r)):(e.lanes&t&&(bh(e,n),Hs(n,null,null,t),Us()),r=e.memoizedState,i=n.memoizedState,r.parent!==a?(r={parent:a,cache:a},n.memoizedState=r,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=r),dr(n,zn,a)):(a=i.cache,dr(n,zn,a),a!==r.cache&&yh(n,[zn],t,!0))),An(e,n,n.pendingProps.children,t),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=n.pendingProps,a.name!=null&&a.name!=="auto"?n.flags|=e===null?18882560:18874368:Be&&ed(n),e!==null&&e.memoizedProps.name!==a.name?n.flags|=4194816:Fi(e,n),An(e,n,a.children,t),n.child;case 29:throw n.pendingProps}throw Error(V(156,n.tag))}function Aa(e){e.flags|=4}function Tf(e,n,t,a,r){var i;if((i=(e.mode&32)!==0)&&(i=t===null?ty(n,a):ty(n,a)&&(a.src!==t.src||a.srcSet!==t.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(B2())e.flags|=8192;else throw mi=yc,Lm}else e.flags&=-16777217}function _v(e,n){if(n.type!=="stylesheet"||n.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!ub(n))if(B2())e.flags|=8192;else throw mi=yc,Lm}function yu(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?Mg():536870912,e.lanes|=n,Al|=n)}function ms(e,n){if(!Be)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(n=e.tail,t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null}}function on(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,a=0;if(n)for(var r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)t|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=t,n}function $3(e,n,t){var a=n.pendingProps;switch(Bm(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return on(n),null;case 1:return on(n),null;case 3:return t=n.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ua(zn),Nl(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Yi(n)?Aa(n):e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,gf())),on(n),null;case 26:var r=n.type,i=n.memoizedState;return e===null?(Aa(n),i!==null?(on(n),_v(n,i)):(on(n),Tf(n,r,null,a,t))):i?i!==e.memoizedState?(Aa(n),on(n),_v(n,i)):(on(n),n.flags&=-16777217):(e=e.memoizedProps,e!==a&&Aa(n),on(n),Tf(n,r,e,a,t)),null;case 27:if(uc(n),t=yr.current,r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Aa(n);else{if(!a){if(n.stateNode===null)throw Error(V(166));return on(n),n.subtreeFlags&=-33554433,null}e=Sa.current,Yi(n)?tv(n):(e=ib(r,a,t),n.stateNode=e,Aa(n))}return on(n),n.subtreeFlags&=-33554433,null;case 5:if(uc(n),r=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==a&&Aa(n);else{if(!a){if(n.stateNode===null)throw Error(V(166));return on(n),n.subtreeFlags&=-33554433,null}if(i=Sa.current,Yi(n))tv(n);else{var s=io(yr.current);switch(i){case 1:i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=s.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=s.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=s.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?s.createElement("select",{is:a.is}):s.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?s.createElement(r,{is:a.is}):s.createElement(r)}}i[Kn]=n,i[Tt]=a;e:for(s=n.child;s!==null;){if(s.tag===5||s.tag===6)i.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===n)break e;for(;s.sibling===null;){if(s.return===null||s.return===n)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}n.stateNode=i;e:switch(Zn(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Aa(n)}}return on(n),n.subtreeFlags&=-33554433,Tf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,t),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==a&&Aa(n);else{if(typeof a!="string"&&n.stateNode===null)throw Error(V(166));if(e=yr.current,Yi(n)){if(e=n.stateNode,t=n.memoizedProps,a=null,r=Ln,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Kn]=n,e=!!(e.nodeValue===t||a!==null&&a.suppressHydrationWarning===!0||Q2(e.nodeValue,t)),e||_r(n,!0)}else e=io(e).createTextNode(a),e[Kn]=n,n.stateNode=e}return on(n),null;case 31:if(t=n.memoizedState,e===null||e.memoizedState!==null){if(a=Yi(n),t!==null){if(e===null){if(!a)throw Error(V(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(557));e[Kn]=n}else bi(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),e=!1}else t=gf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return n.flags&256?(_t(n),n):(_t(n),null);if(n.flags&128)throw Error(V(558))}return on(n),null;case 13:if(a=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Yi(n),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(V(318));if(r=n.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(V(317));r[Kn]=n}else bi(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;on(n),r=!1}else r=gf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return n.flags&256?(_t(n),n):(_t(n),null)}return _t(n),n.flags&128?(n.lanes=t,n):(t=a!==null,e=e!==null&&e.memoizedState!==null,t&&(a=n.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),t!==e&&t&&(n.child.flags|=8192),yu(n,n.updateQueue),on(n),null);case 4:return Nl(),e===null&&f0(n.stateNode.containerInfo),n.flags|=67108864,on(n),null;case 10:return Ua(n.type),on(n),null;case 19:if(Ym(n),a=n.memoizedState,a===null)return on(n),null;if(r=(n.flags&128)!==0,i=a.rendering,i===null)if(r)ms(a,!1);else{if(bn!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(i=bc(e),i!==null){for(n.flags|=128,ms(a,!1),e=i.updateQueue,n.updateQueue=e,yu(n,e),n.subtreeFlags=0,e=t,t=n.child;t!==null;)u1(t,e),t=t.sibling;return no(n,Qn.current&1|2),Be&&Da(n,a.treeForkCount),n.child}e=e.sibling}a.tail!==null&&Mt()>_c&&(n.flags|=128,r=!0,ms(a,!1),n.lanes=4194304)}else{if(!r)if(e=bc(i),e!==null){if(n.flags|=128,r=!0,e=e.updateQueue,n.updateQueue=e,yu(n,e),ms(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Be)return on(n),null}else 2*Mt()-a.renderingStartTime>_c&&t!==536870912&&(n.flags|=128,r=!0,ms(a,!1),n.lanes=4194304);a.isBackwards?(i.sibling=n.child,n.child=i):(e=a.last,e!==null?e.sibling=i:n.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Mt(),e.sibling=null,i=Qn.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!t||Be?no(n,i):(t=i,dn(Fn,n),dn(Qn,t),nt===null&&(nt=n)),Be&&Da(n,a.treeForkCount),e}return on(n),null;case 22:case 23:return _t(n),qm(),a=n.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(n.flags|=8192):a&&(n.flags|=8192),a?t&536870912&&!(n.flags&128)&&(on(n),n.subtreeFlags&6&&(n.flags|=8192)):on(n),t=n.updateQueue,t!==null&&yu(n,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),a=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(a=n.memoizedState.cachePool.pool),a!==t&&(n.flags|=2048),e!==null&&Gn(hi),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),n.memoizedState.cache!==t&&(n.flags|=2048),Ua(zn),on(n),null;case 25:return null;case 30:return n.flags|=33554432,on(n),null}throw Error(V(156,n.tag))}function q3(e,n){switch(Bm(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Ua(zn),Nl(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return uc(n),null;case 31:if(n.memoizedState!==null){if(_t(n),n.alternate===null)throw Error(V(340));bi()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(_t(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(V(340));bi()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Ym(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return Nl(),null;case 10:return Ua(n.type),null;case 22:case 23:return _t(n),qm(),e!==null&&Gn(hi),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Ua(zn),null;case 25:return null;default:return null}}function o2(e,n){switch(Bm(n),n.tag){case 3:Ua(zn),Nl();break;case 26:case 27:case 5:uc(n);break;case 4:Nl();break;case 31:n.memoizedState!==null&&_t(n);break;case 13:_t(n);break;case 19:Ym(n);break;case 10:Ua(n.type);break;case 22:case 23:_t(n),qm(),e!==null&&Gn(hi);break;case 24:Ua(zn)}}function Eo(e,n){try{var t=n.updateQueue,a=t!==null?t.lastEffect:null;if(a!==null){var r=a.next;t=r;do{if((t.tag&e)===e){a=void 0;var i=t.create,s=t.inst;a=i(),s.destroy=a}t=t.next}while(t!==r)}}catch(c){Je(n,n.return,c)}}function Ar(e,n,t){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var s=a.inst,c=s.destroy;if(c!==void 0){s.destroy=void 0,r=n;var f=t,m=c;try{m()}catch(y){Je(r,f,y)}}}a=a.next}while(a!==i)}}catch(y){Je(n,n.return,y)}}function u2(e){var n=e.updateQueue;if(n!==null){var t=e.stateNode;try{b1(n,t)}catch(a){Je(e,e.return,a)}}}function c2(e,n,t){t.props=zi(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(a){Je(e,n,a)}}function ma(e,n){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=La(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=J2(i)),a=r.ref;break;case 7:if(e.stateNode===null){var s=new Ut(e);wt(e.child,!1,AT,s,void 0,void 0),e.stateNode=s}a=e.stateNode;break;default:a=e.stateNode}typeof t=="function"?e.refCleanup=t(a):t.current=a}}catch(c){Je(e,n,c)}}function In(e,n){var t=e.ref,a=e.refCleanup;if(t!==null)if(typeof a=="function")try{a()}catch(r){Je(e,n,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(r){Je(e,n,r)}else t.current=null}function Ec(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var t=0;t<n.length;t++)ab(e.stateNode,n[t])}function Ov(e){for(var n=e.return;n!==null&&(i0(n)&&ab(e.stateNode,n.stateNode),!r0(n));)n=n.return}function qs(e){for(var n=e.return;n!==null&&(i0(n)&&MT(e.stateNode,n.stateNode),!r0(n));)n=n.return}function r0(e){return e.tag===5||e.tag===3||e.tag===27}function i0(e){return e&&e.tag===7&&e.stateNode!==null}function Dh(e){var n=e.type,t=e.memoizedProps,a=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":t.autoFocus&&a.focus();break e;case"img":t.src?a.src=t.src:t.srcSet&&(a.srcset=t.srcSet)}}catch(r){Je(e,e.return,r)}}function Ef(e,n,t){try{var a=e.stateNode;hT(a,e.type,t,n),a[Tt]=n}catch(r){Je(e,e.return,r)}}function d2(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ur(e.type)||e.tag===4}function zf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||d2(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ur(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rh(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(r,n):(n=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.appendChild(r),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=ga)),Ec(e,a),Ve=!0;else if(r!==4&&(r===27&&(Ec(e,a),a=null,Ur(e.type)&&(t=e.stateNode,n=null)),e=e.child,e!==null))for(Rh(e,n,t,a),e=e.sibling;e!==null;)Rh(e,n,t,a),e=e.sibling}function zc(e,n,t,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,n?t.insertBefore(r,n):t.appendChild(r),Ec(e,a),Ve=!0;else if(r!==4&&(r===27&&(Ec(e,a),a=null,Ur(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(zc(e,n,t,a),e=e.sibling;e!==null;)zc(e,n,t,a),e=e.sibling}function f2(e){var n=e.stateNode,t=e.memoizedProps;try{for(var a=e.type,r=n.attributes;r.length;)n.removeAttributeNode(r[0]);Zn(n,a,t),n[Kn]=e,n[Tt]=t}catch(i){Je(e,e.return,i)}}var jc=!1,Ot=null;function Av(e){(e.tag===30||e.subtreeFlags&33554432)&&(jc=!0)}var va=null;function Mv(){var e=va;return va=null,e}var bt=0;function Ql(e,n,t,a,r){return bt=0,h2(e.child,n,t,a,r)}function h2(e,n,t,a,r){for(var i=!1;e!==null;){if(e.tag===5){var s=e.stateNode;if(a!==null){var c=em(s);a.push(c),c.view&&(i=!0)}else i||em(s).view&&(i=!0);jc=!0,F2(s,bt===0?n:n+"_"+bt,t),bt++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||h2(e.child,n,t,a,r)&&(i=!0));e=e.sibling}return i}function Ta(e,n){for(;e!==null;)e.tag===5?W2(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ta(e.child,n)),e=e.sibling}function Pu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Pu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(V(544));var t=n.name;n=Ka(n.default,n.share),n!=="none"&&(Ql(e,t,n,null,!1)||Ta(e.child,!1))}e=e.sibling}}function kh(e,n){if(e.tag===30){var t=e.stateNode,a=e.memoizedProps,r=La(a,t),i=Ka(a.default,t.paired?a.share:a.enter);i!=="none"?Ql(e,r,i,null,!1)?(Pu(e),t.paired||n||Ml(e,a.onEnter)):Ta(e.child,!1):Pu(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)kh(e,n),e=e.sibling;else Pu(e)}function Bh(e){if(Ot!==null&&Ot.size!==0){var n=Ot;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.memoizedProps,a=t.name;if(a!=null&&a!=="auto"){var r=n.get(a);if(r!==void 0){var i=Ka(t.default,t.share);if(i!=="none"&&(Ql(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,Ml(e,t.onShare)):Ta(e.child,!1)),n.delete(a),n.size===0)break}}}Bh(e)}e=e.sibling}}}function Uh(e){if(e.tag===30){var n=e.memoizedProps,t=La(n,e.stateNode),a=Ot!==null?Ot.get(t):void 0,r=Ka(n.default,a!==void 0?n.share:n.exit);r!=="none"&&(Ql(e,t,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Ot.delete(t),Ml(e,n.onShare)):Ml(e,n.onExit):Ta(e.child,!1)),Ot!==null&&Bh(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Uh(e),e=e.sibling;else Ot!==null&&Bh(e)}function m2(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,t=La(n,e.stateNode);n=Ka(n.default,n.update),e.flags&=-5,n!=="none"&&Ql(e,t,n,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&m2(e);e=e.sibling}}function Hh(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ta(e.child,!1))}Hh(e)}e=e.sibling}}function Iu(e){if(e.tag===30)e.stateNode.paired=null,Ta(e.child,!1),Hh(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Iu(e),e=e.sibling;else Hh(e)}function p2(e){for(e=e.child;e!==null;)e.tag===30?Ta(e.child,!1):e.subtreeFlags&33554432&&p2(e),e=e.sibling}function l0(e,n,t,a,r,i,s){for(var c=!1;n!==null;){if(n.tag===5){var f=n.stateNode;if(i!==null&&bt<i.length){var m=i[bt],y=em(f);(m.view||y.view)&&(c=!0);var T;if(T=(e.flags&4)===0)if(y.clip)T=!0;else{T=m.rect;var g=y.rect;T=T.y!==g.y||T.x!==g.x||T.height!==g.height||T.width!==g.width}T&&(e.flags|=4),y.abs?y=!m.abs:(m=m.rect,y=y.rect,y=m.height!==y.height||m.width!==y.width),y&&(e.flags|=32)}else e.flags|=32;e.flags&4&&F2(f,bt===0?t:t+"_"+bt,r),c&&e.flags&4||(va===null&&(va=[]),va.push(f,bt===0?a:a+"_"+bt,n.memoizedProps)),bt++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&s?e.flags|=n.flags&32:l0(e,n.child,t,a,r,i,s)&&(c=!0));n=n.sibling}return c}function v2(e,n){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,a=e.stateNode,r=La(t,a),i=Ka(t.default,t.update),s;s=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;bt=0,r=l0(a,c,r,r,i,s,!1),e.flags&4&&r&&Ml(e,t.onUpdate)}else e.subtreeFlags&33554432&&v2(e);e=e.sibling}}var Bn=!1,Xe=!1,ua=!1,jf=!1,Dv=typeof WeakSet=="function"?WeakSet:Set,Un=null,ca=!1,Ns=!1,Nc=!1,Lh=!1;function Y3(e,n,t){if(e=e.containerInfo,Fh=Hl,e=n1(e),Mm(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{a.nodeType,s.nodeType}catch{a=null;break e}var c=0,f=-1,m=-1,y=0,T=0,g=e,w=null;n:for(;;){for(var x;g!==a||i!==0&&g.nodeType!==3||(f=c+i),g!==s||r!==0&&g.nodeType!==3||(m=c+r),g.nodeType===3&&(c+=g.nodeValue.length),(x=g.firstChild)!==null;)w=g,g=x;for(;;){if(g===e)break n;if(w===a&&++y===i&&(f=c),w===s&&++T===r&&(m=c),(x=g.nextSibling)!==null)break;g=w,w=g.parentNode}g=x}a=f===-1||m===-1?null:{start:f,end:m}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wh={focusedElem:e,selectionRange:a},Hl=!1,t=(t&335544064)===t,Un=n,n=t?9270:1024;Un!==null;){if(e=Un,t&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)t&&Uh(a[i]);if(e.alternate===null&&e.flags&2)t&&Av(e),gu(t);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&t&&Uh(a),gu(t);continue}else if(a!==null&&a.memoizedState!==null){t&&Av(e),gu(t);continue}}a=e.child,e.subtreeFlags&n&&a!==null?(a.return=e,Un=a):(t&&m2(e),gu(t))}}Ot=null}function gu(e){for(;Un!==null;){var n=Un,t=e,a=n.alternate,r=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){t=void 0,r=a.memoizedProps,a=a.memoizedState;var i=n.stateNode;try{var s=zi(n.type,r);t=i.getSnapshotBeforeUpdate(s,a),i.__reactInternalSnapshotBeforeUpdate=t}catch(c){Je(n,n.return,c)}}break;case 3:if(r&1024){if(a=n.stateNode.containerInfo,t=a.nodeType,t===9)nm(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":nm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&a!==null&&(t=La(a.memoizedProps,a.stateNode),r=n.memoizedProps,r=Ka(r.default,r.update),r!=="none"&&Ql(a,t,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(V(163))}if(a=n.sibling,a!==null){a.return=n.return,Un=a;break}Un=n.return}}function y2(e,n,t){var a=t.flags;switch(t.tag){case 0:case 11:case 15:da(e,t),a&4&&Eo(5,t);break;case 1:if(da(e,t),a&4)if(e=t.stateNode,n===null)try{e.componentDidMount()}catch(s){Je(t,t.return,s)}else{var r=zi(t.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(r,n,e.__reactInternalSnapshotBeforeUpdate)}catch(s){Je(t,t.return,s)}}a&64&&u2(t),a&512&&ma(t,t.return);break;case 3:if(da(e,t),a&64&&(e=t.updateQueue,e!==null)){if(n=null,t.child!==null)switch(t.child.tag){case 27:case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}try{b1(e,n)}catch(s){Je(t,t.return,s)}}break;case 27:n===null&&a&4&&f2(t);case 26:case 5:da(e,t),n===null&&a&4&&Dh(t),a&512&&ma(t,t.return);break;case 12:da(e,t);break;case 31:da(e,t),a&4&&S2(e,t);break;case 13:da(e,t),a&4&&w2(e,t),a&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=eT.bind(null,t),kT(e,t))));break;case 22:if(a=t.memoizedState!==null||Bn,!a){var i=n!==null&&n.memoizedState!==null||Xe;n=Bn,r=Xe,Bn=a,(Xe=i)&&!r?(a=2,t.subtreeFlags&8772&&(a|=1),aa(e,t,a)):da(e,t),Bn=n,Xe=r}break;case 30:da(e,t),a&512&&ma(t,t.return);break;case 7:a&512&&ma(t,t.return);default:da(e,t)}}function $h(e,n){for(e=e.child;e!==null;)g2(e,n),e=e.sibling}function g2(e,n){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(n){var a=t.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,s=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(f){Je(e,e.return,f)}qh(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,Ve=!0}catch(f){Je(e,e.return,f)}break;case 18:try{var c=e.stateNode;n?Gv(c,!0):Gv(e.stateNode,!1)}catch(f){Je(e,e.return,f)}break;case 22:case 23:e.memoizedState===null&&$h(e,n);break;default:$h(e,n)}}function qh(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,a=n;switch(t.tag){case 4:g2(t,a);break e;case 22:t.memoizedState===null&&qh(t,a);break e;default:qh(t,a)}}e=e.sibling}}function b2(e){var n=e.alternate;n!==null&&(e.alternate=null,b2(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Qc(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pn=null,vt=!1;function na(e,n,t){for(t=t.child;t!==null;)x2(e,n,t),t=t.sibling}function x2(e,n,t){if(Dt&&typeof Dt.onCommitFiberUnmount=="function")try{Dt.onCommitFiberUnmount(yo,t)}catch{}switch(t.tag){case 26:Xe||In(t,n),na(e,n,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Xe&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Xe||In(t,n),qs(t);var a=pn,r=vt;Ur(t.type)&&(pn=t.stateNode,vt=!1),na(e,n,t),lb(t.stateNode,t.type,t.memoizedProps),pn=a,vt=r;break;case 5:Xe||In(t,n),qs(t);case 6:if(t.tag===6&&qs(t),a=pn,r=vt,pn=null,na(e,n,t),pn=a,vt=r,pn!==null)if(vt)try{(pn.nodeType===9?pn.body:pn.nodeName==="HTML"?pn.ownerDocument.body:pn).removeChild(t.stateNode),Ve=!0}catch(i){Je(t,n,i)}else try{pn.removeChild(t.stateNode),Ve=!0}catch(i){Je(t,n,i)}break;case 18:pn!==null&&(vt?(e=pn,Vv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Ll(e)):Vv(pn,t.stateNode));break;case 4:a=pn,r=vt,pn=t.stateNode.containerInfo,vt=!0,na(e,n,t),pn=a,vt=r;break;case 0:case 11:case 14:case 15:Ar(2,t,n),Xe||Ar(4,t,n),na(e,n,t);break;case 1:Xe||(In(t,n),a=t.stateNode,typeof a.componentWillUnmount=="function"&&c2(t,n,a)),na(e,n,t);break;case 21:na(e,n,t);break;case 22:Xe=(a=Xe)||t.memoizedState!==null,na(e,n,t),Xe=a;break;case 30:In(t,n),na(e,n,t);break;case 7:Xe||In(t,n),na(e,n,t);break;default:na(e,n,t)}}function S2(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ll(e)}catch(t){Je(n,n.return,t)}}}function w2(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ll(e)}catch(t){Je(n,n.return,t)}}function P3(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Dv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Dv),n;default:throw Error(V(435,e.tag))}}function bu(e,n){var t=P3(e);n.forEach(function(a){if(!t.has(a)){t.add(a);var r=nT.bind(null,e,a);a.then(r,r)}})}function lt(e,n,t){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],s=e,c=n,f=c;e:for(;f!==null;){switch(f.tag){case 27:if(Ur(f.type)){pn=f.stateNode,vt=!1;break e}break;case 5:pn=f.stateNode,vt=!1;break e;case 3:case 4:pn=f.stateNode.containerInfo,vt=!0;break e}f=f.return}if(pn===null)throw Error(V(160));x2(s,c,i),pn=null,vt=!1,s=i.alternate,s!==null&&(s.return=null),i.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)T2(n,e,t),n=n.sibling}var ra=null;function T2(e,n,t){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var s=a[i];s.ref.impl=s.nextImpl}lt(n,e,t),st(e),r&4&&(Ar(3,e,e.return),Eo(3,e),Ar(5,e,e.return));break;case 1:lt(n,e,t),st(e),r&512&&(Xe||a===null||In(a,a.return)),r&64&&Bn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?n:t.concat(n))));break;case 26:if(i=ra,lt(n,e,t),st(e),r&512&&(Xe||a===null||In(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,t=e.memoizedState,a===null)if(t===null)if(e.stateNode===null)if(Bn)e.stateNode=X2(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,t=e.memoizedProps,r=i.ownerDocument||i;n:switch(n){case"title":a=r.getElementsByTagName("title")[0],(!a||a[xo]||a[Kn]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(n),r.head.insertBefore(a,r.querySelector("head > title"))),Zn(a,n,t),a[Kn]=e,Hn(a),n=a;break e;case"link":if(i=ny("link","href",r).get(n+(t.href||""))){for(s=0;s<i.length;s++)if(a=i[s],a.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&a.getAttribute("rel")===(t.rel==null?null:t.rel)&&a.getAttribute("title")===(t.title==null?null:t.title)&&a.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){i.splice(s,1);break n}}a=r.createElement(n),Zn(a,n,t),r.head.appendChild(a);break;case"meta":if(i=ny("meta","content",r).get(n+(t.content||""))){for(s=0;s<i.length;s++)if(a=i[s],a.getAttribute("content")===(t.content==null?null:""+t.content)&&a.getAttribute("name")===(t.name==null?null:t.name)&&a.getAttribute("property")===(t.property==null?null:t.property)&&a.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&a.getAttribute("charset")===(t.charSet==null?null:t.charSet)){i.splice(s,1);break n}}a=r.createElement(n),Zn(a,n,t),r.head.appendChild(a);break;default:throw Error(V(468,n))}a[Kn]=e,Hn(a),n=a}e.stateNode=n}else Bn||rm(i,e.type,e.stateNode);else e.stateNode=ey(i,t,e.memoizedProps);else r!==t?(r===null?(n=a.stateNode,n===null||Xe||n.parentNode.removeChild(n)):r.count--,t===null?Bn||rm(i,e.type,e.stateNode):ey(i,t,e.memoizedProps)):t===null&&e.stateNode!==null&&Ef(e,e.memoizedProps,a.memoizedProps);break;case 27:lt(n,e,t),st(e),r&512&&(Xe||a===null||In(a,a.return)),a!==null&&r&4&&Ef(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ua,ua=!1,lt(n,e,t),ua=i,st(e),r&512&&(Xe||a===null||In(a,a.return)),e.flags&32){n=e.stateNode;try{_l(n,""),Ve=!0}catch(y){Je(e,e.return,y)}}r&4&&e.stateNode!=null&&(n=e.memoizedProps,Ef(e,n,a!==null?a.memoizedProps:n)),r&1024&&(jf=!0);break;case 6:if(lt(n,e,t),st(e),r&4){if(e.stateNode===null)throw Error(V(162));n=e.memoizedProps,t=e.stateNode;try{t.nodeValue=n,Ve=!0}catch(y){Je(e,e.return,y)}}break;case 3:if(Ve=!1,Qu=null,i=ra,ra=lo(n.containerInfo),lt(n,e,t),ra=i,st(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Ll(n.containerInfo)}catch(y){Je(e,e.return,y)}jf&&(jf=!1,E2(e)),Ve=!1;break;case 4:r=ua,ua=Bn,a=Hp(),i=ra,ra=lo(e.stateNode.containerInfo),lt(n,e,t),st(e),ra=i,Ve&&Ns&&(Nc=!0),Ve=a,ua=r;break;case 12:lt(n,e,t),st(e);break;case 31:lt(n,e,t),st(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 13:lt(n,e,t),st(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(sd=Mt()),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 22:i=e.memoizedState!==null,s=a!==null&&a.memoizedState!==null;var c=Bn,f=Xe,m=ua;Bn=c||i,ua=m||i,Xe=f||s,lt(n,e,t),Xe=f,ua=m,Bn=c,st(e),r&8192&&(n=e.stateNode,n._visibility=i?n._visibility&-2:n._visibility|1,!i||a===null||s||Bn||Xe||(n=s||Xe,t=Bn,a=Xe,Bn=i||Bn,Xe=n,ir(e,2),Bn=t,Xe=a),!i&&ua||$h(e,i)),r&4&&(n=e.updateQueue,n!==null&&(t=n.retryQueue,t!==null&&(n.retryQueue=null,bu(e,t))));break;case 19:lt(n,e,t),st(e),r&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,bu(e,n)));break;case 30:r&512&&(Xe||a===null||In(a,a.return)),r=Hp(),i=Ns,s=(t&335544064)===t,c=e.memoizedProps,Ns=s&&Ka(c.default,c.update)!=="none",lt(n,e,t),st(e),s&&a!==null&&Ve&&(e.flags|=4),Ns=i,Ve=r;break;case 21:break;case 7:r&512&&(Xe||a===null||In(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:lt(n,e,t),st(e)}}function st(e){var n=e.flags;if(n&2){try{for(var t,a=e.return;a!==null;){if(d2(a)){t=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(i0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(r0(r))break;r=r.return}var s=a;if(t==null)throw Error(V(160));switch(t.tag){case 27:var c=t.stateNode,f=zf(e);zc(e,f,c,s);break;case 5:var m=t.stateNode;t.flags&32&&(_l(m,""),t.flags&=-33);var y=zf(e);zc(e,y,m,s);break;case 3:case 4:var T=t.stateNode.containerInfo,g=zf(e);Rh(e,g,T,s);break;default:throw Error(V(161))}}catch(w){Je(e,e.return,w)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function E2(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;E2(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Hl=!0,n.reset(),Hl=!1),e=e.sibling}}function Pi(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)z2(n,e),n=n.sibling;else v2(n)}function z2(e,n){var t=e.alternate;if(t===null)kh(e,!1);else switch(e.tag){case 3:if(Lh=ca=!1,Mv(),Pi(n,e),!ca&&!Nc){if(e=va,e!==null)for(var a=0;a<e.length;a+=3){t=e[a];var r=e[a+1];W2(t,e[a+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Lh=!0}va=null;break;case 5:Pi(n,e);break;case 4:a=ca,ca=!1,Pi(n,e),ca&&(Nc=!0),ca=a;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?kh(e,!1):Pi(n,e));break;case 30:a=ca,r=Mv(),ca=!1,Pi(n,e),ca&&(e.flags|=4);var i=e.memoizedProps,s=e.stateNode;n=La(i,s),s=La(t.memoizedProps,s);var c=Ka(i.default,i.update);c==="none"?n=!1:(i=t.memoizedState,t.memoizedState=null,t=e.child,bt=0,n=l0(e,t,n,s,c,i,!0),bt!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&n?(Ml(e,e.memoizedProps.onUpdate),va=r):r!==null&&(r.push.apply(r,va),va=r),ca=e.flags&32?!0:a;break;default:Pi(n,e)}}function da(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)y2(e,n.alternate,n),n=n.sibling}function ir(e,n){for(e=e.child;e!==null;){var t=e,a=n;switch(t.tag){case 0:case 11:case 14:case 15:Ar(4,t,t.return),ir(t,a);break;case 1:In(t,t.return);var r=t.stateNode;typeof r.componentWillUnmount=="function"&&c2(t,t.return,r),ir(t,a);break;case 27:a&2&&lb(t.stateNode,t.type,t.memoizedProps);case 5:In(t,t.return),t.tag!==5&&t.tag!==27||qs(t),ir(t,a);break;case 6:qs(t);break;case 26:In(t,t.return),r=t.stateNode,t.memoizedState!==null||r===null||Xe||r.parentNode.removeChild(r),ir(t,a);break;case 22:t.memoizedState===null&&ir(t,a);break;case 30:In(t,t.return),ir(t,a);break;case 7:In(t,t.return);default:ir(t,a)}e=e.sibling}}function aa(e,n,t){for(t=n.subtreeFlags&8772?t:t&-2,n=n.child;n!==null;){var a=n.alternate,r=e,i=n,s=i.flags,c=(t&1)!==0;switch(i.tag){case 0:case 11:case 15:aa(r,i,t),Eo(4,i);break;case 1:if(aa(r,i,t),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(y){Je(a,a.return,y)}if(a=i,r=a.updateQueue,r!==null){var f=a.stateNode;try{var m=r.shared.hiddenCallbacks;if(m!==null)for(r.shared.hiddenCallbacks=null,r=0;r<m.length;r++)g1(m[r],f)}catch(y){Je(a,a.return,y)}}c&&s&64&&u2(i),ma(i,i.return);break;case 27:t&2&&f2(i);case 5:i.tag!==5&&i.tag!==27||Ov(i),aa(r,i,t),c&&a===null&&s&4&&Dh(i),ma(i,i.return);break;case 6:Ov(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||Bn||rm(lo(f.ownerDocument),i.type,f),aa(r,i,t),c&&a===null&&s&4&&Dh(i),ma(i,i.return);break;case 12:aa(r,i,t);break;case 31:aa(r,i,t),c&&s&4&&S2(r,i);break;case 13:aa(r,i,t),c&&s&4&&w2(r,i);break;case 22:i.memoizedState===null&&aa(r,i,t),ma(i,i.return);break;case 30:aa(r,i,t),ma(i,i.return);break;case 7:ma(i,i.return);default:aa(r,i,t)}n=n.sibling}}function s0(e,n){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&wo(t))}function o0(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&wo(e))}function qt(e,n,t,a){var r=(t&335544064)===t;if(n.subtreeFlags&(r?10262:10256))for(n=n.child;n!==null;)j2(e,n,t,a),n=n.sibling;else r&&p2(n)}function j2(e,n,t,a){var r=(t&335544064)===t;r&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Iu(n);var i=n.flags;switch(n.tag){case 0:case 11:case 15:qt(e,n,t,a),i&2048&&Eo(9,n);break;case 1:qt(e,n,t,a);break;case 3:qt(e,n,t,a),r&&Lh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,n.alternate!==null&&(i=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==i&&(n.refCount++,i!=null&&wo(i)));break;case 12:if(i&2048){qt(e,n,t,a),i=n.stateNode;try{var s=n.memoizedProps,c=s.id,f=s.onPostCommit;typeof f=="function"&&f(c,n.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(m){Je(n,n.return,m)}}else qt(e,n,t,a);break;case 31:qt(e,n,t,a);break;case 13:qt(e,n,t,a);break;case 23:break;case 22:s=n.stateNode,c=n.alternate,n.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&Iu(c),s._visibility&2?qt(e,n,t,a):Ys(e,n)):(r&&c!==null&&c.memoizedState!==null&&Iu(n),s._visibility&2?qt(e,n,t,a):(s._visibility|=2,Wi(e,n,t,a,(n.subtreeFlags&10256)!==0||!1))),i&2048&&s0(c,n);break;case 24:qt(e,n,t,a),i&2048&&o0(n.alternate,n);break;case 30:r&&(i=n.alternate,i!==null&&(Ta(i.child,!0),Ta(n.child,!0))),qt(e,n,t,a);break;default:qt(e,n,t,a)}}function Wi(e,n,t,a,r){for(r=r&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var i=e,s=n,c=t,f=a,m=s.flags;switch(s.tag){case 0:case 11:case 15:Wi(i,s,c,f,r),Eo(8,s);break;case 23:break;case 22:var y=s.stateNode;s.memoizedState!==null?y._visibility&2?Wi(i,s,c,f,r):Ys(i,s):(y._visibility|=2,Wi(i,s,c,f,r)),r&&m&2048&&s0(s.alternate,s);break;case 24:Wi(i,s,c,f,r),r&&m&2048&&o0(s.alternate,s);break;default:Wi(i,s,c,f,r)}n=n.sibling}}function Ys(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var t=e,a=n,r=a.flags;switch(a.tag){case 22:Ys(t,a),r&2048&&s0(a.alternate,a);break;case 24:Ys(t,a),r&2048&&o0(a.alternate,a);break;default:Ys(t,a)}n=n.sibling}}var ii=8192;function Fr(e,n,t){if(e.subtreeFlags&ii)for(e=e.child;e!==null;)N2(e,n,t),e=e.sibling}function N2(e,n,t){switch(e.tag){case 26:Fr(e,n,t),e.flags&ii&&(e.memoizedState!==null?ZT(t,ra,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&ay(t,e)));break;case 5:Fr(e,n,t),e.flags&ii&&(e=e.stateNode,(n&335544128)===n&&ay(t,e));break;case 3:case 4:var a=ra;ra=lo(e.stateNode.containerInfo),Fr(e,n,t),ra=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=ii,ii=16777216,Fr(e,n,t),ii=a):Fr(e,n,t));break;case 30:if(e.flags&ii&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Ot===null&&(Ot=new Map),Ot.set(a,r)}Fr(e,n,t);break;default:Fr(e,n,t)}}function C2(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ps(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Un=a,O2(a,e)}C2(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)_2(e),e=e.sibling}function _2(e){switch(e.tag){case 0:case 11:case 15:ps(e),e.flags&2048&&Ar(9,e,e.return);break;case 3:ps(e);break;case 12:ps(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Ku(e)):ps(e);break;default:ps(e)}}function Ku(e){var n=e.deletions;if(e.flags&16){if(n!==null)for(var t=0;t<n.length;t++){var a=n[t];Un=a,O2(a,e)}C2(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ar(8,n,n.return),Ku(n);break;case 22:t=n.stateNode,t._visibility&2&&(t._visibility&=-3,Ku(n));break;default:Ku(n)}e=e.sibling}}function O2(e,n){for(;Un!==null;){var t=Un;switch(t.tag){case 0:case 11:case 15:Ar(8,t,n);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var a=t.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:wo(t.memoizedState.cache)}if(a=t.child,a!==null)a.return=t,Un=a;else e:for(t=e;Un!==null;){a=Un;var r=a.sibling,i=a.return;if(b2(a),a===t){Un=null;break e}if(r!==null){r.return=i,Un=r;break e}Un=i}}}var I3={getCacheForType:function(e){var n=Vn(zn),t=n.data.get(e);return t===void 0&&(t=e(),n.data.set(e,t)),t},cacheSignal:function(){return Vn(zn).controller.signal}},K3=typeof WeakMap=="function"?WeakMap:Map,Ge=0,an=null,He=null,$e=0,Fe=0,Nt=null,fr=!1,Zl=!1,u0=!1,Pa=0,bn=0,Mr=0,pi=0,Cc=0,At=0,Al=0,Ps=null,gt=null,Yh=!1,sd=0,A2=0,_c=1/0,Oc=null,Tr=null,yn=0,la=null,ji=null,wa=0,Ph=0,Ih=null,M2=null,Tl=null,El=null,zl=null,Is=0,Vu=null;function kt(){return Ge&2&&$e!==0?$e&-$e:_e.T!==null?d0():Bg()}function D2(){if(At===0)if(!($e&536870912)||Be){var e=ou;ou<<=1,!(ou&3932160)&&(ou=262144),At=e}else At=536870912;return e=Fn.current,e!==null&&(e.flags|=32),At}function Ml(e,n){if(n!=null){var t=e.stateNode,a=t.ref;a===null&&(a=t.ref=J2(La(e.memoizedProps,t))),El===null&&(El=[]),El.push(n.bind(null,a))}}function St(e,n,t){(e===an&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(Dl(e,0),hr(e,$e,At,!1)),bo(e,t),(!(Ge&2)||e!==an)&&(e===an&&(!(Ge&2)&&(pi|=t),bn===4&&hr(e,$e,At,!1)),za(e))}function R2(e,n,t){if(Ge&6)throw Error(V(327));var a=!t&&(n&127)===0&&(n&e.expiredLanes)===0||go(e,n),r=a?Q3(e,n):Nf(e,n,!0),i=a;do{if(r===0){Zl&&!a&&hr(e,n,0,!1);break}else{if(t=e.current.alternate,i&&!V3(t)){r=Nf(e,n,!1),i=!1;continue}if(r===2){if(i=n,e.errorRecoveryDisabledLanes&i)var s=0;else s=e.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){n=s;e:{var c=e;r=Ps;var f=c.current.memoizedState.isDehydrated;if(f&&(Dl(c,s).flags|=256),s=Nf(c,s,!1),s!==2&&s!==6){if(u0&&!f){c.errorRecoveryDisabledLanes|=i,pi|=i,r=4;break e}i=gt,gt=r,i!==null&&(gt===null?gt=i:gt.push.apply(gt,i))}r=s}if(i=!1,r!==2)continue}}if(r===1){Dl(e,0),hr(e,n,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(V(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:hr(a,n,At,!fr);break e;case 2:gt=null;break;case 3:case 5:break;default:throw Error(V(329))}if((n&62914560)===n&&(r=sd+300-Mt(),10<r)){if(hr(a,n,At,!fr),Gc(a,0,!0)!==0)break e;wa=n,a.timeoutHandle=h0(Rv.bind(null,a,t,gt,Oc,Yh,n,At,pi,Al,fr,i,"Throttled",-0,0),r);break e}Rv(a,t,gt,Oc,Yh,n,At,pi,Al,fr,i,null,-0,0)}}break}while(!0);za(e)}function Rv(e,n,t,a,r,i,s,c,f,m,y,T,g,w){e.timeoutHandle=-1;var x=n.subtreeFlags,_=(i&335544064)===i;if(T=null,(_||x&8192||(x&16785408)===16785408)&&(T={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ga},Ot=null,N2(n,i,T),_&&(x=T,_=e.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(x.count++,x.waitingForViewTransition=!0,x=so.bind(x),_.finished.then(x,x))),x=(i&62914560)===i?sd-Mt():(i&4194048)===i?A2-Mt():0,x=XT(T,x),x!==null)){wa=i,e.cancelPendingCommit=x(Bv.bind(null,e,n,i,t,a,r,s,c,f,m,y,T,null,g,w)),hr(e,i,s,!m);return}Bv(e,n,i,t,a,r,s,c,f,m,y,T)}function V3(e){for(var n=e;;){var t=n.tag;if((t===0||t===11||t===15)&&n.flags&16384&&(t=n.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var a=0;a<t.length;a++){var r=t[a],i=r.getSnapshot;r=r.value;try{if(!Bt(i(),r))return!1}catch{return!1}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function hr(e,n,t,a){n=Ag(e,n),n&=~Cc,n&=~pi,e.suspendedLanes|=n,e.pingedLanes&=~n,a&&(e.warmLanes|=n),a=e.expirationTimes;for(var r=n;0<r;){var i=31-Rt(r),s=1<<i;a[i]=-1,r&=~s}t!==0&&Dg(e,t,n)}function od(){return Ge&6?!0:(zo(0),!1)}function c0(){if(He!==null){if(Fe===0)var e=He.return;else e=He,Ra=Ri=null,Gm(e),xl=null,eo=0,e=He;for(;e!==null;)o2(e.alternate,e),e=e.return;He=null}}function Dl(e,n){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,vT(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),wa=0,c0(),an=e,He=t=Ba(e.current,null),$e=n,Fe=0,Nt=null,fr=!1,Zl=go(e,n),u0=!1,Al=At=Cc=pi=Mr=bn=0,gt=Ps=null,Yh=!1,Pa=Ag(e,n),Wc(),t}function k2(e,n){De=null,_e.H=wc,n===Gl||n===nd?(n=sv(),Fe=3):n===Lm?(n=sv(),Fe=4):Fe=n===n0?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Nt=n,He===null&&(bn=1,Tc(e,Qt(n,e.current)))}function B2(){var e=Fn.current;return e===null?!0:($e&4194048)===$e?nt===null:($e&62914560)===$e||$e&536870912?e===nt:!1}function U2(){var e=_e.H;return _e.H=wc,e===null?wc:e}function H2(){var e=_e.A;return _e.A=I3,e}function Ac(){bn=4,fr||($e&4194048)!==$e&&Fn.current!==null||(Zl=!0),!(Mr&134217727)&&!(pi&134217727)||an===null||hr(an,$e,At,!1)}function Nf(e,n,t){var a=Ge;Ge|=2;var r=U2(),i=H2();(an!==e||$e!==n)&&(Oc=null,Dl(e,n)),n=!1;var s=bn;e:do try{if(Fe!==0&&He!==null){var c=He,f=Nt;switch(Fe){case 8:c0(),s=6;break e;case 3:case 2:case 9:case 6:Fn.current===null&&(n=!0);var m=Fe;if(Fe=0,Nt=null,fl(e,c,f,m),t&&Zl){s=0;break e}break;default:m=Fe,Fe=0,Nt=null,fl(e,c,f,m)}}G3(),s=bn;break}catch(y){k2(e,y)}while(!0);return n&&e.shellSuspendCounter++,Ra=Ri=null,Ge=a,_e.H=r,_e.A=i,He===null&&(an=null,$e=0,Wc()),s}function G3(){for(;He!==null;)L2(He)}function Q3(e,n){var t=Ge;Ge|=2;var a=U2(),r=H2();an!==e||$e!==n?(Oc=null,_c=Mt()+500,Dl(e,n)):Zl=go(e,n);e:do try{if(Fe!==0&&He!==null){n=He;var i=Nt;n:switch(Fe){case 1:Fe=0,Nt=null,fl(e,n,i,1);break;case 2:case 9:if(lv(i)){Fe=0,Nt=null,kv(n);break}n=function(){Fe!==2&&Fe!==9||an!==e||(Fe=7),za(e)},i.then(n,n);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:lv(i)?(Fe=0,Nt=null,kv(n)):(Fe=0,Nt=null,fl(e,n,i,7));break;case 5:var s=null;switch(He.tag){case 26:s=He.memoizedState;case 5:case 27:var c=He;if(s?ub(s):c.stateNode.complete){Fe=0,Nt=null;var f=c.sibling;if(f!==null)He=f;else{var m=c.return;m!==null?(He=m,ud(m)):He=null}break n}}Fe=0,Nt=null,fl(e,n,i,5);break;case 6:Fe=0,Nt=null,fl(e,n,i,6);break;case 8:c0(),bn=6;break e;default:throw Error(V(462))}}Z3();break}catch(y){k2(e,y)}while(!0);return Ra=Ri=null,_e.H=a,_e.A=r,Ge=t,He!==null?0:(an=null,$e=0,Wc(),bn)}function Z3(){for(;He!==null&&!fw();)L2(He)}function L2(e){var n=s2(e.alternate,e,Pa);e.memoizedProps=e.pendingProps,n===null?ud(e):He=n}function kv(e){var n=e,t=n.alternate;switch(n.tag){case 15:case 0:n=Tv(t,n,n.pendingProps,n.type,void 0,$e);break;case 11:n=Tv(t,n,n.pendingProps,n.type.render,n.ref,$e);break;case 5:Gm(n);var a=n;a===Ln&&(Be?(pc(a),a.tag===5&&a.stateNode!=null&&(un=a.stateNode)):(pc(a),Be=!0));default:o2(t,n),n=He=u1(n,Pa),n=s2(t,n,Pa)}e.memoizedProps=e.pendingProps,n===null?ud(e):He=n}function fl(e,n,t,a){Ra=Ri=null,Gm(n),xl=null,eo=0;var r=n.return;try{if(B3(e,r,n,t,$e)){bn=1,Tc(e,Qt(t,e.current)),He=null;return}}catch(i){if(r!==null)throw He=r,i;bn=1,Tc(e,Qt(t,e.current)),He=null;return}n.flags&32768?(Be||a===1?e=!0:Zl||$e&536870912?e=!1:(fr=e=!0,(a===2||a===9||a===3||a===6)&&(a=Fn.current,a!==null&&a.tag===13&&(a.flags|=16384))),$2(n,e)):ud(n)}function ud(e){var n=e;do{if(n.flags&32768){$2(n,fr);return}e=n.return;var t=$3(n.alternate,n,Pa);if(t!==null){He=t;return}if(n=n.sibling,n!==null){He=n;return}He=n=e}while(n!==null);bn===0&&(bn=5)}function $2(e,n){do{var t=q3(e.alternate,e);if(t!==null){t.flags&=32767,He=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!n&&(e=e.sibling,e!==null)){He=e;return}He=e=t}while(e!==null);bn=6,He=null}function Bv(e,n,t,a,r,i,s,c,f,m,y,T){e.cancelPendingCommit=null;do cd();while(yn!==0);if(Ge&6)throw Error(V(327));if(n!==null){if(n===e.current)throw Error(V(177));e===an&&(He=an=null,$e=0),ji=n,la=e,wa=t,Ih=r,M2=a,X3(e,n,t,s,c,f,T)}}function X3(e,n,t,a,r,i,s){var c=n.lanes|n.childLanes;if(Ph=c,c|=Dm,ww(e,t,c,a,r,i),El=null,(t&335544064)===t?(zl=E3(e),a=10262):(zl=null,a=10256),n.subtreeFlags&a||n.flags&a?(e.callbackNode=null,e.callbackPriority=0,tT(cc,function(){return Qh(),null})):(e.callbackNode=null,e.callbackPriority=0),jc=!1,a=(n.flags&13878)!==0,n.subtreeFlags&13878||a){a=_e.T,_e.T=null,r=Qe.p,Qe.p=2,i=Ge,Ge|=4;try{Y3(e,n,t)}finally{Ge=i,Qe.p=r,_e.T=a}}yn=1,jc?Tl=wT(s,e.containerInfo,zl,Kh,Vh,W3,Gh,Qh,F3):(Kh(),Vh(),Gh())}function F3(e){if(yn!==0){var n=la.onRecoverableError;n(e,{componentStack:null})}}function W3(){yn===3&&(yn=0,z2(ji,la),yn=4)}function Kh(){if(yn===1){yn=0;var e=la,n=ji,t=wa,a=(n.flags&13878)!==0;if(n.subtreeFlags&13878||a){a=_e.T,_e.T=null;var r=Qe.p;Qe.p=2;var i=Ge;Ge|=4;try{Ns=Nc=!1,T2(n,e,t),t=Wh;var s=n1(e.containerInfo),c=t.focusedElem,f=t.selectionRange;if(s!==c&&c&&c.ownerDocument&&e1(c.ownerDocument.documentElement,c)){if(f!==null&&Mm(c)){var m=f.start,y=f.end;if(y===void 0&&(y=m),"selectionStart"in c)c.selectionStart=m,c.selectionEnd=Math.min(y,c.value.length);else{var T=c.ownerDocument||document,g=T&&T.defaultView||window;if(g.getSelection){var w=g.getSelection(),x=c.textContent.length,_=Math.min(f.start,x),M=f.end===void 0?_:Math.min(f.end,x);!w.extend&&_>M&&(s=M,M=_,_=s);var j=Wp(c,_),z=Wp(c,M);if(j&&z&&(w.rangeCount!==1||w.anchorNode!==j.node||w.anchorOffset!==j.offset||w.focusNode!==z.node||w.focusOffset!==z.offset)){var A=T.createRange();A.setStart(j.node,j.offset),w.removeAllRanges(),_>M?(w.addRange(A),w.extend(z.node,z.offset)):(A.setEnd(z.node,z.offset),w.addRange(A))}}}}for(T=[],w=c;w=w.parentNode;)w.nodeType===1&&T.push({element:w,left:w.scrollLeft,top:w.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<T.length;c++){var D=T[c];D.element.scrollLeft=D.left,D.element.scrollTop=D.top}}Hl=!!Fh,Wh=Fh=null}finally{Ge=i,Qe.p=r,_e.T=a}}e.current=n,yn=2}}function Vh(){if(yn===2){yn=0;var e=la,n=ji,t=(n.flags&8772)!==0;if(n.subtreeFlags&8772||t){t=_e.T,_e.T=null;var a=Qe.p;Qe.p=2;var r=Ge;Ge|=4;try{y2(e,n.alternate,n)}finally{Ge=r,Qe.p=a,_e.T=t}}yn=3}}function Gh(){if(yn===4||yn===3){yn=0;var e=Tl;Tl=null,hw();var n=la,t=ji,a=wa,r=M2,i=(a&335544064)===a?10262:10256;if(t.subtreeFlags&i||t.flags&i?yn=5:(yn=0,ji=la=null,q2(n,n.pendingLanes)),i=n.pendingLanes,i===0&&(Tr=null),jm(a),t=t.stateNode,Dt&&typeof Dt.onCommitFiberRoot=="function")try{Dt.onCommitFiberRoot(yo,t,void 0,(t.current.flags&128)===128)}catch{}if(r!==null){t=_e.T,i=Qe.p,Qe.p=2,_e.T=null;try{for(var s=n.onRecoverableError,c=0;c<r.length;c++){var f=r[c];s(f.value,{componentStack:f.stack})}}finally{_e.T=t,Qe.p=i}}if(r=El,s=zl,zl=null,r!==null&&(El=null,s===null&&(s=[]),e!==null))for(f=0;f<r.length;f++)t=(0,r[f])(s),t!==void 0&&e.finished.finally(t);wa&3&&cd(),za(n),i=n.pendingLanes,a&261930&&i&42?n===Vu?Is++:(Is=0,Vu=n):(Is=0,Vu=null),zo(0)}}function q2(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,wo(n)))}function cd(){return Tl!==null&&(Tl.skipTransition(),Tl=null),Kh(),Vh(),Gh(),Qh()}function Qh(){if(yn!==5)return!1;var e=la,n=Ph;Ph=0;var t=jm(wa),a=_e.T,r=Qe.p;try{Qe.p=32>t?32:t,_e.T=null,t=Ih,Ih=null;var i=la,s=wa;if(yn=0,ji=la=null,wa=0,Ge&6)throw Error(V(331));var c=Ge;if(Ge|=4,_2(i.current),j2(i,i.current,s,t),Ge=c,zo(0,!1),Dt&&typeof Dt.onPostCommitFiberRoot=="function")try{Dt.onPostCommitFiberRoot(yo,i)}catch{}return!0}finally{Qe.p=r,_e.T=a,q2(e,n)}}function Uv(e,n,t){n=Qt(t,n),n=Nh(e.stateNode,n,2),e=xr(e,n,2),e!==null&&(bo(e,2),za(e))}function Je(e,n,t){if(e.tag===3)Uv(e,e,t);else for(;n!==null;){if(n.tag===3){Uv(n,e,t);break}else if(n.tag===1){var a=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Tr===null||!Tr.has(a))){e=Qt(t,e),t=t2(2),a=xr(n,t,2),a!==null&&(a2(t,a,n,e),bo(a,2),za(a));break}}n=n.return}}function Cf(e,n,t){var a=e.pingCache;if(a===null){a=e.pingCache=new K3;var r=new Set;a.set(n,r)}else r=a.get(n),r===void 0&&(r=new Set,a.set(n,r));r.has(t)||(u0=!0,r.add(t),e=J3.bind(null,e,n,t),n.then(e,e))}function J3(e,n,t){var a=e.pingCache;a!==null&&a.delete(n),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,an===e&&($e&t)===t&&(bn===4||bn===3&&($e&62914560)===$e&&300>Mt()-sd?Ge&2?Cc|=t:Dl(e,0):Cc|=t,Al===$e&&(Al=0)),za(e)}function Y2(e,n){n===0&&(n=Mg()),e=Di(e,n),e!==null&&(bo(e,n),za(e))}function eT(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Y2(e,t)}function nT(e,n){var t=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(t=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(V(314))}a!==null&&a.delete(n),Y2(e,t)}function tT(e,n){return Em(e,n)}var Rl=null,Ji=null,Zh=!1,Mc=!1,_f=!1,mr=0;function za(e){e!==Ji&&e.next===null&&(Ji===null?Rl=Ji=e:Ji=Ji.next=e),Mc=!0,Zh||(Zh=!0,rT())}function zo(e,n){if(!_f&&Mc){_f=!0;do for(var t=!1,a=Rl;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var s=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Rt(42|e)+1)-1,i&=r&~(s&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(t=!0,Hv(a,i))}else i=$e,i=Gc(a,a===an?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||go(a,i)||(t=!0,Hv(a,i));a=a.next}while(t);_f=!1}}function aT(){P2()}function P2(){Mc=Zh=!1;var e=0;mr!==0&&pT()&&(e=mr);for(var n=Mt(),t=null,a=Rl;a!==null;){var r=a.next,i=I2(a,n);i===0?(a.next=null,t===null?Rl=r:t.next=r,r===null&&(Ji=t)):(t=a,(e!==0||i&3)&&(Mc=!0)),a=r}yn!==0&&yn!==5||zo(e),mr!==0&&(mr=0)}function I2(e,n){for(var t=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var s=31-Rt(i),c=1<<s,f=r[s];f===-1?(!(c&t)||c&a)&&(r[s]=Sw(c,n)):f<=n&&(e.expiredLanes|=c),i&=~c}if(n=an,t=$e,t=Gc(e,e===n?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,t===0||e===n&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&lf(a),e.callbackNode=null,e.callbackPriority=0;if(!(t&3)||go(e,t)){if(n=t&-t,n===e.callbackPriority)return n;switch(a!==null&&lf(a),jm(t)){case 2:case 8:t=_g;break;case 32:t=cc;break;case 268435456:t=Og;break;default:t=cc}return a=K2.bind(null,e),t=Em(t,a),e.callbackPriority=n,e.callbackNode=t,n}return a!==null&&a!==null&&lf(a),e.callbackPriority=2,e.callbackNode=null,2}function K2(e,n){if(yn!==0&&yn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(cd()&&e.callbackNode!==t)return null;var a=$e;return a=Gc(e,e===an?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(R2(e,a,n),I2(e,Mt()),e.callbackNode!=null&&e.callbackNode===t?K2.bind(null,e):null)}function Hv(e,n){if(cd())return null;R2(e,n,!0)}function rT(){yT(function(){Ge&6?Em(Cg,aT):P2()})}function d0(){if(mr===0){var e=wi;e===0&&(e=su,su<<=1,!(su&261888)&&(su=256)),mr=e}return mr}function Lv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ru(e)}function iT(e,n,t,a,r){if(n==="submit"&&t&&t.stateNode===r){var i=Lv((r[Tt]||null).action),s=a.submitter;s&&(n=(n=s[Tt]||null)?Lv(n.formAction):s.getAttribute("formAction"),n!==null&&(i=n,s=null));var c=new Zc("action","action",null,a,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(mr!==0){var f=new FormData(r,s);zh(t,{pending:!0,data:f,method:r.method,action:i},null,f)}}else typeof i=="function"&&(c.preventDefault(),f=new FormData(r,s),zh(t,{pending:!0,data:f,method:r.method,action:i},i,f))},currentTarget:r}]})}}for(var Of=0;Of<mh.length;Of++){var Af=mh[Of],lT=Af.toLowerCase(),sT=Af[0].toUpperCase()+Af.slice(1);sa(lT,"on"+sT)}sa(a1,"onAnimationEnd");sa(r1,"onAnimationIteration");sa(i1,"onAnimationStart");sa("dblclick","onDoubleClick");sa("focusin","onFocus");sa("focusout","onBlur");sa(v3,"onTransitionRun");sa(y3,"onTransitionStart");sa(g3,"onTransitionCancel");sa(l1,"onTransitionEnd");Cl("onMouseEnter",["mouseout","mouseover"]);Cl("onMouseLeave",["mouseout","mouseover"]);Cl("onPointerEnter",["pointerout","pointerover"]);Cl("onPointerLeave",["pointerout","pointerover"]);Ai("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ai("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ai("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ai("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ai("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ai("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ao="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),oT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ao));function V2(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var a=e[t],r=a.event;a=a.listeners;e:{var i=void 0;if(n)for(var s=a.length-1;0<=s;s--){var c=a[s],f=c.instance,m=c.currentTarget;if(c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=m;try{i(r)}catch(y){fc(y)}r.currentTarget=null,i=f}else for(s=0;s<a.length;s++){if(c=a[s],f=c.instance,m=c.currentTarget,c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=m;try{i(r)}catch(y){fc(y)}r.currentTarget=null,i=f}}}}function Ue(e,n){var t=n[Rp];t===void 0&&(t=n[Rp]=new Set);var a=e+"__bubble";t.has(a)||(G2(n,e,2,!1),t.add(a))}function Mf(e,n,t){var a=0;n&&(a|=4),G2(t,e,a,n)}var xu="_reactListening"+Math.random().toString(36).slice(2);function f0(e){if(!e[xu]){e[xu]=!0,Hg.forEach(function(t){t!=="selectionchange"&&(oT.has(t)||Mf(t,!1,e),Mf(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[xu]||(n[xu]=!0,Mf("selectionchange",!1,n))}}function G2(e,n,t,a){switch(vb(n)){case 2:var r=eE;break;case 8:r=nE;break;default:r=b0}t=r.bind(null,n,t,e),r=void 0,!ch||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(n,t,{capture:!0,passive:r}):e.addEventListener(n,t,!0):r!==void 0?e.addEventListener(n,t,{passive:r}):e.addEventListener(n,t,!1)}function Df(e,n,t,a,r){var i=a;if(!(n&1)&&!(n&2)&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var c=a.stateNode.containerInfo;if(c===r)break;if(s===4)for(s=a.return;s!==null;){var f=s.tag;if((f===3||f===4)&&s.stateNode.containerInfo===r)return;s=s.return}for(;c!==null;){if(s=li(c),s===null)return;if(f=s.tag,f===5||f===6||f===26||f===27){a=i=s;continue e}c=c.parentNode}}a=a.return}Vg(function(){var m=i,y=Cm(t),T=[];e:{var g=s1.get(e);if(g!==void 0){var w=Zc,x=e;switch(e){case"keypress":if(Bu(t)===0)break e;case"keydown":case"keyup":w=Vw;break;case"focusin":x="focus",w=ff;break;case"focusout":x="blur",w=ff;break;case"beforeblur":case"afterblur":w=ff;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=Yp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=Rw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Fw;break;case a1:case r1:case i1:w=Uw;break;case l1:w=Jw;break;case"scroll":case"scrollend":w=Mw;break;case"wheel":w=n3;break;case"copy":case"cut":case"paste":w=Lw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=Ip;break;case"submit":w=Zw;break;case"toggle":case"beforetoggle":w=a3}var _=(n&4)!==0,M=!_&&(e==="scroll"||e==="scrollend"),j=_?g!==null?g+"Capture":null:g;_=[];for(var z=m,A;z!==null;){var D=z;if(A=D.stateNode,D=D.tag,D!==5&&D!==26&&D!==27||A===null||j===null||(D=Zs(z,j),D!=null&&_.push(ro(z,D,A))),M)break;z=z.return}0<_.length&&(g=new w(g,x,null,t,y),T.push({event:g,listeners:_}))}}if(!(n&7)){e:{if(w=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",w&&t!==uh&&(x=t.relatedTarget||t.fromElement)&&(li(x)||x[Kl]))break e;(g||w)&&(x=y.window===y?y:(w=y.ownerDocument)?w.defaultView||w.parentWindow:window,g?(w=t.relatedTarget||t.toElement,g=m,w=w?li(w):null,w!==null&&(M=vo(w),_=w.tag,w!==M||_!==5&&_!==27&&_!==6)&&(w=null)):(g=null,w=m),g!==w&&(_=Yp,D="onMouseLeave",j="onMouseEnter",z="mouse",(e==="pointerout"||e==="pointerover")&&(_=Ip,D="onPointerLeave",j="onPointerEnter",z="pointer"),M=g==null?x:zs(g),A=w==null?x:zs(w),x=new _(D,z+"leave",g,t,y),x.target=M,x.relatedTarget=A,D=null,li(y)===m&&(_=new _(j,z+"enter",w,t,y),_.target=A,_.relatedTarget=M,D=_),M=D,_=g&&w?Ff(g,w,uT):null,g!==null&&$v(T,x,g,_,!1),w!==null&&M!==null&&$v(T,M,w,_,!0)))}e:{if(g=m?zs(m):window,w=g.nodeName&&g.nodeName.toLowerCase(),w==="select"||w==="input"&&g.type==="file")var K=Qp;else if(Gp(g))if(Wg)K=h3;else{K=d3;var Z=c3}else w=g.nodeName,!w||w.toLowerCase()!=="input"||g.type!=="checkbox"&&g.type!=="radio"?m&&Nm(m.elementType)&&(K=Qp):K=f3;if(K&&(K=K(e,m))){Fg(T,K,t,y);break e}Z&&Z(e,g,m)}switch(Z=m?zs(m):window,e){case"focusin":(Gp(Z)||Z.contentEditable==="true")&&(ll=Z,fh=m,Rs=null);break;case"focusout":Rs=fh=ll=null;break;case"mousedown":hh=!0;break;case"contextmenu":case"mouseup":case"dragend":hh=!1,Jp(T,t,y);break;case"selectionchange":if(p3)break;case"keydown":case"keyup":Jp(T,t,y)}var J;if(Am)e:{switch(e){case"compositionstart":var ae="onCompositionStart";break e;case"compositionend":ae="onCompositionEnd";break e;case"compositionupdate":ae="onCompositionUpdate";break e}ae=void 0}else il?Zg(e,t)&&(ae="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(ae="onCompositionStart");ae&&(Qg&&t.locale!=="ko"&&(il||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&il&&(J=Gg()):(cr=y,_m="value"in cr?cr.value:cr.textContent,il=!0)),Z=Dc(m,ae),0<Z.length&&(ae=new Pp(ae,e,null,t,y),T.push({event:ae,listeners:Z}),J?ae.data=J:(J=Xg(t),J!==null&&(ae.data=J)))),(J=i3?l3(e,t):s3(e,t))&&(ae=Dc(m,"onBeforeInput"),0<ae.length&&(Z=new Pp("onBeforeInput","beforeinput",null,t,y),T.push({event:Z,listeners:ae}),Z.data=J)),iT(T,e,m,t,y)}V2(T,n)})}function ro(e,n,t){return{instance:e,listener:n,currentTarget:t}}function Dc(e,n){for(var t=n+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=Zs(e,t),r!=null&&a.unshift(ro(e,r,i)),r=Zs(e,n),r!=null&&a.push(ro(e,r,i))),e.tag===3)return a;e=e.return}return[]}function uT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function $v(e,n,t,a,r){for(var i=n._reactName,s=[];t!==null&&t!==a;){var c=t,f=c.alternate,m=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||m===null||(f=m,r?(m=Zs(t,i),m!=null&&s.unshift(ro(t,m,f))):r||(m=Zs(t,i),m!=null&&s.push(ro(t,m,f)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var cT=/\r\n?/g,dT=/\u0000|\uFFFD/g;function qv(e){return(typeof e=="string"?e:""+e).replace(cT,`
`).replace(dT,"")}function Q2(e,n){return n=qv(n),qv(e)===n}function We(e,n,t,a,r,i){switch(t){case"children":if(typeof a=="string")n==="body"||n==="textarea"&&a===""||_l(e,a);else if(typeof a=="number"||typeof a=="bigint")n!=="body"&&_l(e,""+a);else return;break;case"className":cu(e,"class",a);break;case"tabIndex":cu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":cu(e,t,a);break;case"style":Kg(e,a,i);return;case"data":if(n!=="object"){cu(e,"data",a);break}case"src":case"href":if(a===""&&(n!=="a"||t!=="href")){e.removeAttribute(t);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Ru(a),e.setAttribute(t,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(t==="formAction"?(n!=="input"&&We(e,n,"name",r.name,r,null),We(e,n,"formEncType",r.formEncType,r,null),We(e,n,"formMethod",r.formMethod,r,null),We(e,n,"formTarget",r.formTarget,r,null)):(We(e,n,"encType",r.encType,r,null),We(e,n,"method",r.method,r,null),We(e,n,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(t);break}a=Ru(a),e.setAttribute(t,a);break;case"onClick":a!=null&&(e.onclick=ga);return;case"onScroll":a!=null&&Ue("scroll",e);return;case"onScrollEnd":a!=null&&Ue("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}t=Ru(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":a===!0?e.setAttribute(t,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(t,a):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(t,a):e.removeAttribute(t);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(t):e.setAttribute(t,a);break;case"popover":Ue("beforetoggle",e),Ue("toggle",e),Du(e,"popover",a);break;case"xlinkActuate":Oa(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Oa(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Oa(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Oa(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Oa(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Oa(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Oa(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Oa(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Oa(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Du(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=Ow.get(t)||t,Du(e,t,a);else return}Ve=!0}function Xh(e,n,t,a,r,i){switch(t){case"style":Kg(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(t=a.__html,t!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==t&&(e.innerHTML=t)}}break;case"children":if(typeof a=="string")_l(e,a);else if(typeof a=="number"||typeof a=="bigint")_l(e,""+a);else return;break;case"onScroll":a!=null&&Ue("scroll",e);return;case"onScrollEnd":a!=null&&Ue("scrollend",e);return;case"onClick":a!=null&&(e.onclick=ga);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Lg.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(r=t.endsWith("Capture"),i=t.slice(2,r?t.length-7:void 0),n=e[Tt]||null,n=n!=null?n[t]:null,typeof n=="function"&&e.removeEventListener(i,n,r),typeof a=="function")){typeof n!="function"&&n!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(i,a,r);break e}Ve=!0,t in e?e[t]=a:a===!0?e.setAttribute(t,""):Du(e,t,a)}return}Ve=!0}function Zn(e,n,t){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Ue("error",e),Ue("load",e);var a=!1,r=!1,i;for(i in t)if(t.hasOwnProperty(i)){var s=t[i];if(s!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(V(137,n));default:We(e,n,i,s,t,null)}}r&&We(e,n,"srcSet",t.srcSet,t,null),a&&We(e,n,"src",t.src,t,null);return;case"input":Ue("invalid",e);var c=i=s=r=null,f=null,m=null;for(a in t)if(t.hasOwnProperty(a)){var y=t[a];if(y!=null)switch(a){case"name":r=y;break;case"type":s=y;break;case"checked":f=y;break;case"defaultChecked":m=y;break;case"value":i=y;break;case"defaultValue":c=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(V(137,n));break;default:We(e,n,a,y,t,null)}}Yg(e,i,c,f,m,s,r,!1);return;case"select":Ue("invalid",e),a=s=i=null;for(r in t)if(t.hasOwnProperty(r)&&(c=t[r],c!=null))switch(r){case"value":i=c;break;case"defaultValue":s=c;break;case"multiple":a=c;default:We(e,n,r,c,t,null)}n=i,t=s,e.multiple=!!a,n!=null?yl(e,!!a,n,!1):t!=null&&yl(e,!!a,t,!0);return;case"textarea":Ue("invalid",e),i=r=a=null;for(s in t)if(t.hasOwnProperty(s)&&(c=t[s],c!=null))switch(s){case"value":a=c;break;case"defaultValue":r=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(V(91));break;default:We(e,n,s,c,t,null)}Ig(e,a,r,i);return;case"option":for(f in t)if(t.hasOwnProperty(f)&&(a=t[f],a!=null))switch(f){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:We(e,n,f,a,t,null)}return;case"dialog":Ue("beforetoggle",e),Ue("toggle",e),Ue("cancel",e),Ue("close",e);break;case"iframe":case"object":Ue("load",e);break;case"video":case"audio":for(a=0;a<ao.length;a++)Ue(ao[a],e);break;case"image":Ue("error",e),Ue("load",e);break;case"details":Ue("toggle",e);break;case"embed":case"source":case"link":Ue("error",e),Ue("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in t)if(t.hasOwnProperty(m)&&(a=t[m],a!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(V(137,n));default:We(e,n,m,a,t,null)}return;default:if(Nm(n)){for(y in t)t.hasOwnProperty(y)&&(a=t[y],a!==void 0&&Xh(e,n,y,a,t,void 0));return}}for(c in t)t.hasOwnProperty(c)&&(a=t[c],a!=null&&We(e,n,c,a,t,null))}var fT={};function hT(e,n,t,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,s=null,c=null,f=null,m=null,y=null;for(w in t){var T=t[w];if(t.hasOwnProperty(w)&&T!=null)switch(w){case"checked":break;case"value":break;case"defaultValue":f=T;default:a.hasOwnProperty(w)||We(e,n,w,null,a,T)}}for(var g in a){var w=a[g];if(T=t[g],a.hasOwnProperty(g)&&(w!=null||T!=null))switch(g){case"type":w!==T&&(Ve=!0),i=w;break;case"name":w!==T&&(Ve=!0),r=w;break;case"checked":w!==T&&(Ve=!0),m=w;break;case"defaultChecked":w!==T&&(Ve=!0),y=w;break;case"value":w!==T&&(Ve=!0),s=w;break;case"defaultValue":w!==T&&(Ve=!0),c=w;break;case"children":case"dangerouslySetInnerHTML":if(w!=null)throw Error(V(137,n));break;default:w!==T&&We(e,n,g,w,a,T)}}oh(e,s,c,f,m,y,i,r);return;case"select":w=s=c=g=null;for(i in t)if(f=t[i],t.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":w=f;default:a.hasOwnProperty(i)||We(e,n,i,null,a,f)}for(r in a)if(i=a[r],f=t[r],a.hasOwnProperty(r)&&(i!=null||f!=null))switch(r){case"value":i!==f&&(Ve=!0),g=i;break;case"defaultValue":i!==f&&(Ve=!0),c=i;break;case"multiple":i!==f&&(Ve=!0),s=i;default:i!==f&&We(e,n,r,i,a,f)}n=c,t=s,a=w,g!=null?yl(e,!!t,g,!1):!!a!=!!t&&(n!=null?yl(e,!!t,n,!0):yl(e,!!t,t?[]:"",!1));return;case"textarea":w=g=null;for(c in t)if(r=t[c],t.hasOwnProperty(c)&&r!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:We(e,n,c,null,a,r)}for(s in a)if(r=a[s],i=t[s],a.hasOwnProperty(s)&&(r!=null||i!=null))switch(s){case"value":r!==i&&(Ve=!0),g=r;break;case"defaultValue":r!==i&&(Ve=!0),w=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(V(91));break;default:r!==i&&We(e,n,s,r,a,i)}Pg(e,g,w);return;case"option":for(var x in t)if(g=t[x],t.hasOwnProperty(x)&&g!=null&&!a.hasOwnProperty(x))switch(x){case"selected":e.selected=!1;break;default:We(e,n,x,null,a,g)}for(f in a)if(g=a[f],w=t[f],a.hasOwnProperty(f)&&g!==w&&(g!=null||w!=null))switch(f){case"selected":g!==w&&(Ve=!0),e.selected=g&&typeof g!="function"&&typeof g!="symbol";break;default:We(e,n,f,g,a,w)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in t)g=t[_],t.hasOwnProperty(_)&&g!=null&&!a.hasOwnProperty(_)&&We(e,n,_,null,a,g);for(m in a)if(g=a[m],w=t[m],a.hasOwnProperty(m)&&g!==w&&(g!=null||w!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(V(137,n));break;default:We(e,n,m,g,a,w)}return;default:if(Nm(n)){for(var M in t)g=t[M],t.hasOwnProperty(M)&&g!==void 0&&!a.hasOwnProperty(M)&&Xh(e,n,M,void 0,a,g);for(y in a)g=a[y],w=t[y],!a.hasOwnProperty(y)||g===w||g===void 0&&w===void 0||Xh(e,n,y,g,a,w);return}}for(var j in t)g=t[j],t.hasOwnProperty(j)&&g!=null&&!a.hasOwnProperty(j)&&We(e,n,j,null,a,g);for(T in a)g=a[T],w=t[T],!a.hasOwnProperty(T)||g===w||g==null&&w==null||We(e,n,T,g,a,w)}function Yv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function mT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,t=performance.getEntriesByType("resource"),a=0;a<t.length;a++){var r=t[a],i=r.transferSize,s=r.initiatorType,c=r.duration;if(i&&c&&Yv(s)){for(s=0,c=r.responseEnd,a+=1;a<t.length;a++){var f=t[a],m=f.startTime;if(m>c)break;var y=f.transferSize,T=f.initiatorType;y&&Yv(T)&&(f=f.responseEnd,s+=y*(f<c?1:(c-m)/(f-m)))}if(--a,n+=8*(i+s)/(r.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Fh=null,Wh=null;function io(e){return e.nodeType===9?e:e.ownerDocument}function Pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Z2(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function X2(e,n,t,a){return t=io(t).createElement(e),t[Kn]=a,t[Tt]=n,Zn(t,e,n),Hn(t),t}function Jh(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Rf=null;function pT(){var e=window.event;return e&&e.type==="popstate"?e===Rf?!1:(Rf=e,!0):(Rf=null,!1)}var h0=typeof setTimeout=="function"?setTimeout:void 0,vT=typeof clearTimeout=="function"?clearTimeout:void 0,Iv=typeof Promise=="function"?Promise:void 0,Kv=typeof requestAnimationFrame=="function"?requestAnimationFrame:h0,yT=typeof queueMicrotask=="function"?queueMicrotask:typeof Iv<"u"?function(e){return Iv.resolve(null).then(e).catch(gT)}:h0;function gT(e){setTimeout(function(){throw e})}function Ur(e){return e==="head"}function Vv(e,n){var t=n,a=0;do{var r=t.nextSibling;if(e.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"||t==="/&"){if(a===0){e.removeChild(r),Ll(n);return}a--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")a++;else if(t==="html")Bf(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,Bf(t);for(var i=t.firstChild;i;){var s=i.nextSibling,c=i.nodeName;i[xo]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||t.removeChild(i),i=s}}else t==="body"&&Bf(e.ownerDocument.body);t=r}while(t);Ll(n)}function Gv(e,n){var t=e;e=0;do{var a=t.nextSibling;if(t.nodeType===1?n?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(n?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=a}while(t)}function F2(e,n,t){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(n=e.getClientRects(),n.length===1)var a=1;else for(var r=a=0;r<n.length;r++){var i=n[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function W2(e,n){e=e.style,n=n.style;var t=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(t=n.display,e.display=t==null||typeof t=="boolean"?"":t,t=n.margin,t!=null?e.margin=t:(t=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function bT(e,n,t){return t=t.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function em(e){var n=e.getBoundingClientRect(),t=getComputedStyle(e);return bT(n,t,e)}function xT(e){return e.documentElement.clientHeight}function ST(e){this.addEventListener("load",e),this.addEventListener("error",e)}function wT(e,n,t,a,r,i,s,c,f){var m=n.nodeType===9?n:n.ownerDocument;try{var y=m.startViewTransition({update:function(){var g=m.defaultView,w=g.navigation&&g.navigation.transition,x=m.fonts.status;a();var _=[];if(x==="loaded"&&(xT(m),m.fonts.status==="loading"&&_.push(m.fonts.ready)),x=_.length,e!==null)for(var M=e.suspenseyImages,j=0,z=0;z<M.length;z++){var A=M[z];if(!A.complete){var D=A.getBoundingClientRect();if(0<D.bottom&&0<D.right&&D.top<g.innerHeight&&D.left<g.innerWidth){if(j+=cb(A),j>Zu){_.length=x;break}A=new Promise(ST.bind(A)),_.push(A)}}}if(0<_.length)return g=Promise.race([Promise.all(_),new Promise(function(K){return setTimeout(K,500)})]).then(r,r),(w?Promise.allSettled([w.finished,g]):g).then(i,i);if(r(),w)return w.finished.then(i,i);i()},types:t});m.__reactViewTransition=y;var T=[];return y.ready.then(function(){for(var g=m.documentElement.getAnimations({subtree:!0}),w=0;w<g.length;w++){var x=g[w],_=x.effect,M=_.pseudoElement;if(M!=null&&M.startsWith("::view-transition")){T.push(x),x=_.getKeyframes();for(var j=M=void 0,z=!0,A=0;A<x.length;A++){var D=x[A],K=D.width;if(M===void 0)M=K;else if(M!==K){z=!1;break}if(K=D.height,j===void 0)j=K;else if(j!==K){z=!1;break}delete D.width,delete D.height,D.transform==="none"&&delete D.transform}z&&M!==void 0&&j!==void 0&&(_.setKeyframes(x),z=getComputedStyle(_.target,_.pseudoElement),z.width!==M||z.height!==j)&&(z=x[0],z.width=M,z.height=j,z=x[x.length-1],z.width=M,z.height=j,_.setKeyframes(x))}}s()},function(g){m.__reactViewTransition===y&&(m.__reactViewTransition=null);try{if(typeof g=="object"&&g!==null)switch(g.name){case"InvalidStateError":(g.message==="View transition was skipped because document visibility state is hidden."||g.message==="Skipping view transition because document visibility state has become hidden."||g.message==="Skipping view transition because viewport size changed."||g.message==="Transition was aborted because of invalid state")&&(g=null)}g!==null&&f(g)}finally{a(),r(),s()}}),y.finished.finally(function(){for(var g=0;g<T.length;g++)T[g].cancel();m.__reactViewTransition===y&&(m.__reactViewTransition=null),c()}),y}catch{return a(),r(),s(),null}}function si(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}si.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:rn({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)};si.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,t=e.getAnimations({subtree:!0}),a=[],r=0;r<t.length;r++){var i=t[r].effect;i!==null&&i.target===e&&i.pseudoElement===n&&a.push(t[r])}return a};si.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function J2(e){return{name:e,group:new si("group",e),imagePair:new si("image-pair",e),old:new si("old",e),new:new si("new",e)}}function Ut(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ut.prototype.addEventListener=function(e,n,t){var a=null,r=null;if(!(t!=null&&typeof t!="boolean"&&(a=t.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(eb(i,e,n,t)===-1){var s=this,c=n;t!=null&&typeof t!="boolean"&&t.once===!0&&(c=function(f){s.removeEventListener(e,n,t),typeof n=="function"?n.call(this,f):n.handleEvent(f)}),a!==null&&(r=s.removeEventListener.bind(s,e,n,t),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=kl(t),i.push({type:e,listener:n,optionsOrUseCapture:t,attachedListener:c,cleanup:r}),wt(this._fragmentFiber.child,!1,TT,e,c,a)}this._eventListeners=i}};function TT(e,n,t,a){return Mn(e).addEventListener(n,t,a),!1}Ut.prototype.removeEventListener=function(e,n,t){var a=this._eventListeners;if(a!==null&&(n=eb(a,e,n,t),n!==-1)){var r=a[n];t=r.attachedListener;var i=r.cleanup;r=kl(r.optionsOrUseCapture),wt(this._fragmentFiber.child,!1,ET,e,t,r),a.splice(n,1),i!==null&&i()}};function ET(e,n,t,a){return Mn(e).removeEventListener(n,t,a),!1}function kl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Qv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function eb(e,n,t,a){if(e.length===0)return-1;a=Qv(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===n&&i.listener===t&&Qv(i.optionsOrUseCapture)===a)return r}return-1}Ut.prototype.dispatchEvent=function(e){var n=Oi(this._fragmentFiber);if(n===null)return!0;n=Mn(n);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var a=n.nodeType===9?n.createComment(""):document.createTextNode("");if(t)for(var r=0;r<t.length;r++){var i=t[r];a.addEventListener(i.type,i.attachedListener,kl(i.optionsOrUseCapture))}if(n.appendChild(a),e=a.dispatchEvent(e),t)for(r=0;r<t.length;r++)i=t[r],a.removeEventListener(i.type,i.attachedListener,kl(i.optionsOrUseCapture));return n.removeChild(a),e}return n.dispatchEvent(e)};Ut.prototype.focus=function(e){wt(this._fragmentFiber.child,!0,nb,e,void 0,void 0)};function nb(e,n){return e.tag===6?!1:(e=Mn(e),BT(e,n))}Ut.prototype.focusLast=function(e){var n=[];wt(this._fragmentFiber.child,!0,m0,n,void 0,void 0);for(var t=n.length-1;0<=t&&!nb(n[t],e);t--);};function m0(e,n){return n.push(e),!1}Ut.prototype.blur=function(){var e=Oi(this._fragmentFiber);e!==null&&(e=Mn(e),e=io(e).activeElement,e!==null&&wt(this._fragmentFiber.child,!1,zT,e,void 0,void 0))};function zT(e,n){return e.tag===6?!1:(e=Mn(e),e===n||e.contains(n)?(n.blur(),!0):!1)}Ut.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),wt(this._fragmentFiber.child,!1,jT,e,void 0,void 0)};function jT(e,n){return e.tag===6||(e=Mn(e),n.observe(e)),!1}Ut.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),wt(this._fragmentFiber.child,!1,NT,e,void 0,void 0);for(var t=n=0;t<ia.length;t++){var a=ia[t];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):ia[n++]=a}ia.length=n}};function NT(e,n){return e.tag===6||(e=Mn(e),n.unobserve(e)),!1}var ia=[],kf=!1;function CT(e,n,t){ia.push({fragmentInstance:e,observer:n,instance:t}),kf||(kf=!0,UT(function(){kf=!1;var a=ia;ia=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Ut.prototype.getClientRects=function(){var e=[];return wt(this._fragmentFiber.child,!1,_T,e,void 0,void 0),e};function _T(e,n){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),n.push.apply(n,t.getClientRects())}else e=Mn(e),n.push.apply(n,e.getClientRects());return!1}Ut.prototype.getRootNode=function(e){var n=Oi(this._fragmentFiber);return n===null?this:Mn(n).getRootNode(e)};Ut.prototype.compareDocumentPosition=function(e){var n=Oi(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];wt(this._fragmentFiber.child,!1,m0,t,void 0,void 0);var a=Mn(n);if(t.length===0){if(t=a,Cp(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(t=n)}n=this._fragmentFiber;var r=a=t.compareDocumentPosition(e);return t===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Eg(n)[1],t===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Mn(t).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=Mn(t[0]),r=Mn(t[t.length-1]);var i=Cp(this._fragmentFiber)?n.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=n.compareDocumentPosition(e),c=r.compareDocumentPosition(e),f=s&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&s&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,n=a&&n===e||i&&r===e||f||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&n===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||OT(n,this._fragmentFiber,t[0],t[t.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function OT(e,n,t,a,r){var i=li(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===n||i.alternate===n)){t=!0;break e}i=i.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=n,n=Oi(n);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==n&&i.alternate!==n)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!i)&&!(n=i===t)&&(n=Ff(t,i,_p),n===null?n=!1:(wt(n,!0,rw,i,t),i=nl,nl=null,n=i!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!i)&&!(n=i===a)&&(n=Ff(a,i,_p),n===null?n=!1:(wt(n,!0,iw,i,a),i=nl,Xf=nl=null,n=i!==null)),n):!1}function Zv(e,n){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ut.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(V(566));var n=[];wt(this._fragmentFiber.child,!1,m0,n,void 0,void 0);var t=e!==!1;if(n.length===0){var a=Eg(this._fragmentFiber);if(a=t?a[1]||a[0]||Oi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Mn(a),Zv(e,t);return}if(a=Mn(a),a.nodeType!==9){if(a.nodeType===11){t="host"in a?a.host:null,t!==null&&t.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=t?n.length-1:0;a!==(t?-1:n.length);){var r=n[a];r.tag===6?(r=Mn(r),Zv(r,t)):Mn(r).scrollIntoView(e),a+=t?-1:1}};function AT(e,n){return e=Mn(e),tb(e,n),!1}function tb(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function ab(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.addEventListener(r.type,r.attachedListener,kl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){for(var s=0,c=0;c<ia.length;c++){var f=ia[c];(f.fragmentInstance!==n||f.observer!==i||f.instance!==e)&&(ia[s++]=f)}ia.length=s,i.observe(e)}),tb(e,n))}function MT(e,n){var t=n._eventListeners;if(t!==null)for(var a=0;a<t.length;a++){var r=t[a];e.removeEventListener(r.type,r.attachedListener,kl(r.optionsOrUseCapture))}e.nodeType!==3&&(t=n._observers,t!==null&&t.forEach(function(i){typeof i.rootMargin=="string"?CT(n,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function nm(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var t=n;switch(n=n.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":nm(t),Qc(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function DT(e,n,t,a){for(;e.nodeType===1;){var r=t;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[xo])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Xt(e.nextSibling),e===null)break}return null}function RT(e,n,t){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Xt(e.nextSibling),e===null))return null;return e}function rb(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Xt(e.nextSibling),e===null))return null;return e}function tm(e){return e.data==="$?"||e.data==="$~"}function p0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function kT(e,n){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||t.readyState!=="loading")n();else{var a=function(){n(),t.removeEventListener("DOMContentLoaded",a)};t.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Xt(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var am=null;function Xv(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(n===0)return Xt(e.nextSibling);n--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||n++}e=e.nextSibling}return null}function Fv(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(n===0)return e;n--}else t!=="/$"&&t!=="/&"||n++}e=e.previousSibling}return null}function BT(e,n){function t(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return a}function UT(e){Kv(function(){Kv(function(n){return e(n)})})}function ib(e,n,t){switch(n=io(t),e){case"html":if(e=n.documentElement,!e)throw Error(V(452));return e;case"head":if(e=n.head,!e)throw Error(V(453));return e;case"body":if(e=n.body,!e)throw Error(V(454));return e;default:throw Error(V(451))}}function lb(e,n,t){for(var a in t){var r=t[a];t.hasOwnProperty(a)&&r!=null&&We(e,n,a,null,fT,r)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ga&&(e.onclick=null),Qc(e)}function Bf(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Qc(e)}var Ft=new Map,Wv=new Set;function lo(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Va=Qe.d;Qe.d={f:HT,r:LT,D:$T,C:qT,L:YT,m:PT,X:KT,S:IT,M:VT};function HT(){var e=Va.f(),n=od();return e||n}function LT(e){var n=Vl(e);n!==null&&n.tag===5&&n.type==="form"?K1(n):Va.r(e)}var Xl=typeof document>"u"?null:document;function sb(e,n,t){var a=Xl;if(a&&typeof n=="string"&&n){var r=Gt(n);r='link[rel="'+e+'"][href="'+r+'"]',typeof t=="string"&&(r+='[crossorigin="'+t+'"]'),Wv.has(r)||(Wv.add(r),e={rel:e,crossOrigin:t,href:n},a.querySelector(r)===null&&(n=a.createElement("link"),Zn(n,"link",e),Hn(n),a.head.appendChild(n)))}}function $T(e){Va.D(e),sb("dns-prefetch",e,null)}function qT(e,n){Va.C(e,n),sb("preconnect",e,n)}function YT(e,n,t){Va.L(e,n,t);var a=Xl;if(a&&e&&n){var r='link[rel="preload"][as="'+Gt(n)+'"]';n==="image"&&t&&t.imageSrcSet?(r+='[imagesrcset="'+Gt(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(r+='[imagesizes="'+Gt(t.imageSizes)+'"]')):r+='[href="'+Gt(e)+'"]';var i=r;switch(n){case"style":i=Bl(e);break;case"script":i=Fl(e)}if(!(Ft.has(i)||(e=rn({rel:"preload",href:n==="image"&&t&&t.imageSrcSet?void 0:e,as:n},t),Ft.set(i,e),a.querySelector(r)!==null||n==="style"&&a.querySelector(jo(i))||n==="script"&&a.querySelector(No(i))))){var s=a.createElement("link");Zn(s,"link",e),n==="style"&&(s[dc]=!0,s.onload=s.onerror=function(){Ug(s)}),Hn(s),a.head.appendChild(s)}}}function PT(e,n){Va.m(e,n);var t=Xl;if(t&&e){var a=n&&typeof n.as=="string"?n.as:"script",r='link[rel="modulepreload"][as="'+Gt(a)+'"][href="'+Gt(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Fl(e)}if(!Ft.has(i)&&(e=rn({rel:"modulepreload",href:e},n),Ft.set(i,e),t.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(No(i)))return}a=t.createElement("link"),Zn(a,"link",e),Hn(a),t.head.appendChild(a)}}}function IT(e,n,t){Va.S(e,n,t);var a=Xl;if(a&&e){var r=vl(a).hoistableStyles,i=Bl(e);n=n||"default";var s=r.get(i);if(!s){var c={loading:0,preload:null};if(s=a.querySelector(jo(i)))c.loading=5;else{e=rn({rel:"stylesheet",href:e,"data-precedence":n},t),(t=Ft.get(i))&&v0(e,t);var f=s=a.createElement("link");Hn(f),Zn(f,"link",e),f._p=new Promise(function(m,y){f.onload=m,f.onerror=y}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Gu(s,n,a)}s={type:"stylesheet",instance:s,count:1,state:c},r.set(i,s)}}}function KT(e,n){Va.X(e,n);var t=Xl;if(t&&e){var a=vl(t).hoistableScripts,r=Fl(e),i=a.get(r);i||(i=t.querySelector(No(r)),i||(e=rn({src:e,async:!0},n),(n=Ft.get(r))&&y0(e,n),i=t.createElement("script"),Hn(i),Zn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function VT(e,n){Va.M(e,n);var t=Xl;if(t&&e){var a=vl(t).hoistableScripts,r=Fl(e),i=a.get(r);i||(i=t.querySelector(No(r)),i||(e=rn({src:e,async:!0,type:"module"},n),(n=Ft.get(r))&&y0(e,n),i=t.createElement("script"),Hn(i),Zn(i,"link",e),t.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function Jv(e,n,t,a){var r=(r=yr.current)?lo(r):null;if(!r)throw Error(V(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Bl(t.href),n=vl(r).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Bl(t.href);var i=vl(r).hoistableStyles,s=i.get(e);if(s||(r=r.ownerDocument||r,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,s),(i=r.querySelector(jo(e)))?i._p||(s.instance=i,s.state.loading=5):(i=Ft.get(e),i||(i={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ft.set(e,i)),GT(r,e,i,s.state))),n&&a===null)throw Error(V(528,""));return s}if(n&&a!==null)throw Error(V(529,""));return null;case"script":return n=t.async,t=t.src,typeof t=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(t=Fl(t),n=vl(r).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(V(444,e))}}function Bl(e){return'href="'+Gt(e)+'"'}function jo(e){return'link[rel="stylesheet"]['+e+"]"}function ob(e){return rn({},e,{"data-precedence":e.precedence,precedence:null})}function GT(e,n,t,a){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[dc]!==!0){a.loading=1;return}}else n=e.createElement("link"),n[dc]=!0,n.onload=n.onerror=Ug.bind(null,n),Zn(n,"link",t),Hn(n),e.head.appendChild(n);a.preload=n,n.addEventListener("load",function(){return a.loading|=1}),n.addEventListener("error",function(){return a.loading|=2})}function Fl(e){return'[src="'+Gt(e)+'"]'}function No(e){return"script[async]"+e}function ey(e,n,t){if(n.count++,n.instance===null)switch(n.type){case"style":var a=e.querySelector('style[data-href~="'+Gt(t.href)+'"]');if(a)return n.instance=a,Hn(a),a;var r=rn({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Hn(a),Zn(a,"style",r),Gu(a,t.precedence,e),n.instance=a;case"stylesheet":r=Bl(t.href);var i=e.querySelector(jo(r));if(i)return n.state.loading|=4,n.instance=i,Hn(i),i;a=ob(t),(r=Ft.get(r))&&v0(a,r),i=(e.ownerDocument||e).createElement("link"),Hn(i);var s=i;return s._p=new Promise(function(c,f){s.onload=c,s.onerror=f}),Zn(i,"link",a),n.state.loading|=4,Gu(i,t.precedence,e),n.instance=i;case"script":return i=Fl(t.src),(r=e.querySelector(No(i)))?(n.instance=r,Hn(r),r):(a=t,(r=Ft.get(i))&&(a=rn({},t),y0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Hn(r),Zn(r,"link",a),e.head.appendChild(r),n.instance=r);case"void":return null;default:throw Error(V(443,n.type))}else n.type==="stylesheet"&&!(n.state.loading&4)&&(a=n.instance,n.state.loading|=4,Gu(a,t.precedence,e));return n.instance}function Gu(e,n,t){for(var a=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,s=0;s<a.length;s++){var c=a[s];if(c.dataset.precedence===n)i=c;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(n=t.nodeType===9?t.head:t,n.insertBefore(e,n.firstChild))}function v0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function y0(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Qu=null;function ny(e,n,t){if(Qu===null){var a=new Map,r=Qu=new Map;r.set(t,a)}else r=Qu,a=r.get(t),a||(a=new Map,r.set(t,a));if(a.has(e))return a;for(a.set(e,null),t=t.getElementsByTagName(e),r=0;r<t.length;r++){var i=t[r];if(!(i[xo]||i[Kn]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var s=i.getAttribute(n)||"";s=e+s;var c=a.get(s);c?c.push(i):a.set(s,[i])}}return a}function rm(e,n,t){e=e.ownerDocument||e,e.head.insertBefore(t,n==="title"?e.querySelector("head > title"):null)}function QT(e,n,t){if(t===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ty(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function ub(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function cb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ay(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=cb(n),e.suspenseyImages.push(n)),e=FT.bind(e),n.decode().then(e,e))}function ZT(e,n,t,a){if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(t.state.loading&4)){if(t.instance===null){var r=Bl(a.href),i=n.querySelector(jo(r));if(i){n=i._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=so.bind(e),n.then(e,e)),t.state.loading|=4,t.instance=i,Hn(i);return}i=n.ownerDocument||n,a=ob(a),(r=Ft.get(r))&&v0(a,r),i=i.createElement("link"),Hn(i);var s=i;s._p=new Promise(function(c,f){s.onload=c,s.onerror=f}),Zn(i,"link",a),t.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,n),(n=t.state.preload)&&!(t.state.loading&3)&&(e.count++,t=so.bind(e),n.addEventListener("load",t),n.addEventListener("error",t))}}var Zu=0;function XT(e,n){return e.stylesheets&&e.count===0&&Xu(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var a=setTimeout(function(){if(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+n);0<e.imgBytes&&Zu===0&&(Zu=62500*mT());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xu(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>Zu?50:800)+n);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function db(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Xu(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function so(){this.count--,db(this)}function FT(){this.imgCount--,db(this)}var Rc=null;function Xu(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Rc=new Map,n.forEach(WT,e),Rc=null,so.call(e))}function WT(e,n){if(!(n.state.loading&4)){var t=Rc.get(e);if(t)var a=t.get(null);else{t=new Map,Rc.set(e,t);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var s=r[i];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(t.set(s.dataset.precedence,s),a=s)}a&&t.set(null,a)}r=n.instance,s=r.getAttribute("data-precedence"),i=t.get(s)||a,i===a&&t.set(null,r),t.set(s,r),this.count++,a=so.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),n.state.loading|=4}}var Ul={$$typeof:ya,Provider:null,Consumer:null,_currentValue:di,_currentValue2:di,_threadCount:0};function JT(e,n,t,a,r,i,s,c,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=sf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sf(0),this.hiddenUpdates=sf(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function fb(e,n,t,a,r,i,s,c,f,m,y,T){return e=new JT(e,n,t,s,f,m,y,T,c),n=1,i===!0&&(n|=24),i=xt(3,null,null,n),e.current=i,i.stateNode=e,n=Um(),n.refCount++,e.pooledCache=n,n.refCount++,i.memoizedState={element:a,isDehydrated:t,cache:n},$m(i),e}function hb(e){return e?(e=ul,e):ul}function mb(e,n,t,a,r,i){r=hb(r),a.context===null?a.context=r:a.pendingContext=r,a=br(n),a.payload={element:t},i=i===void 0?null:i,i!==null&&(a.callback=i),t=xr(e,a,n),t!==null&&(St(t,e,n),Bs(t,e,n))}function ry(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function g0(e,n){ry(e,n),(e=e.alternate)&&ry(e,n)}function pb(e){if(e.tag===13||e.tag===31){var n=Di(e,67108864);n!==null&&St(n,e,67108864),g0(e,67108864)}}function iy(e){if(e.tag===13||e.tag===31){var n=kt();n=zm(n);var t=Di(e,n);t!==null&&St(t,e,n),g0(e,n)}}var Hl=!0;function eE(e,n,t,a){var r=_e.T;_e.T=null;var i=Qe.p;try{Qe.p=2,b0(e,n,t,a)}finally{Qe.p=i,_e.T=r}}function nE(e,n,t,a){var r=_e.T;_e.T=null;var i=Qe.p;try{Qe.p=8,b0(e,n,t,a)}finally{Qe.p=i,_e.T=r}}function b0(e,n,t,a){if(Hl){var r=im(a);if(r===null)Df(e,n,a,kc,t),ly(e,a);else if(aE(r,e,n,t,a))a.stopPropagation();else if(ly(e,a),n&4&&-1<tE.indexOf(e)){for(;r!==null;){var i=Vl(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var s=ai(i.pendingLanes);if(s!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;s;){var f=1<<31-Rt(s);c.entanglements[1]|=f,s&=~f}za(i),!(Ge&6)&&(_c=Mt()+500,zo(0))}}break;case 31:case 13:c=Di(i,2),c!==null&&St(c,i,2),od(),g0(i,2)}if(i=im(a),i===null&&Df(e,n,a,kc,t),i===r)break;r=i}r!==null&&a.stopPropagation()}else Df(e,n,a,null,t)}}function im(e){return e=Cm(e),x0(e)}var kc=null;function x0(e){if(kc=null,e=li(e),e!==null){var n=vo(e);if(n===null)e=null;else{var t=n.tag;if(t===13){if(e=Sg(n),e!==null)return e;e=null}else if(t===31){if(e=wg(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return kc=e,null}function vb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mw()){case Cg:return 2;case _g:return 8;case cc:case pw:return 32;case Og:return 268435456;default:return 32}default:return 32}}var lm=!1,Er=null,zr=null,jr=null,oo=new Map,uo=new Map,or=[],tE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ly(e,n){switch(e){case"focusin":case"focusout":Er=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":jr=null;break;case"pointerover":case"pointerout":oo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":uo.delete(n.pointerId)}}function vs(e,n,t,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},n!==null&&(n=Vl(n),n!==null&&pb(n)),e):(e.eventSystemFlags|=a,n=e.targetContainers,r!==null&&n.indexOf(r)===-1&&n.push(r),e)}function aE(e,n,t,a,r){switch(n){case"focusin":return Er=vs(Er,e,n,t,a,r),!0;case"dragenter":return zr=vs(zr,e,n,t,a,r),!0;case"mouseover":return jr=vs(jr,e,n,t,a,r),!0;case"pointerover":var i=r.pointerId;return oo.set(i,vs(oo.get(i)||null,e,n,t,a,r)),!0;case"gotpointercapture":return i=r.pointerId,uo.set(i,vs(uo.get(i)||null,e,n,t,a,r)),!0}return!1}function yb(e){var n=li(e.target);if(n!==null){var t=vo(n);if(t!==null){if(n=t.tag,n===13){if(n=Sg(t),n!==null){e.blockedOn=n,Dp(e.priority,function(){iy(t)});return}}else if(n===31){if(n=wg(t),n!==null){e.blockedOn=n,Dp(e.priority,function(){iy(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Fu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=im(e.nativeEvent);if(t===null){t=e.nativeEvent;var a=new t.constructor(t.type,t);uh=a,t.target.dispatchEvent(a),uh=null}else return n=Vl(t),n!==null&&pb(n),e.blockedOn=t,!1;n.shift()}return!0}function sy(e,n,t){Fu(e)&&t.delete(n)}function rE(){lm=!1,Er!==null&&Fu(Er)&&(Er=null),zr!==null&&Fu(zr)&&(zr=null),jr!==null&&Fu(jr)&&(jr=null),oo.forEach(sy),uo.forEach(sy)}function Su(e,n){e.blockedOn===n&&(e.blockedOn=null,lm||(lm=!0,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,rE)))}var wu=null;function oy(e){wu!==e&&(wu=e,Dn.unstable_scheduleCallback(Dn.unstable_NormalPriority,function(){wu===e&&(wu=null);for(var n=0;n<e.length;n+=3){var t=e[n],a=e[n+1],r=e[n+2];if(typeof a!="function"){if(x0(a||t)===null)continue;break}var i=Vl(t);i!==null&&(e.splice(n,3),n-=3,zh(i,{pending:!0,data:r,method:t.method,action:a},a,r))}}))}function Ll(e){function n(f){return Su(f,e)}Er!==null&&Su(Er,e),zr!==null&&Su(zr,e),jr!==null&&Su(jr,e),oo.forEach(n),uo.forEach(n);for(var t=0;t<or.length;t++){var a=or[t];a.blockedOn===e&&(a.blockedOn=null)}for(;0<or.length&&(t=or[0],t.blockedOn===null);)yb(t),t.blockedOn===null&&or.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(a=0;a<t.length;a+=3){var r=t[a],i=t[a+1],s=r[Tt]||null;if(typeof i=="function")s||oy(t);else if(s){var c=null;if(i&&i.hasAttribute("formAction")){if(r=i,s=i[Tt]||null)c=s.formAction;else if(x0(r)!==null)continue}else c=s.action;typeof c=="function"?t[a+1]=c:(t.splice(a,3),a-=3),oy(t)}}}function gb(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(s){return r=s})},focusReset:"manual",scroll:"manual"})}function n(){r!==null&&(r(),r=null),a||setTimeout(t,20)}function t(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(t,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),r!==null&&(r(),r=null)}}}function S0(e){this._internalRoot=e}dd.prototype.render=S0.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(V(409));var t=n.current,a=kt();mb(t,a,e,n,null,null)};dd.prototype.unmount=S0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;mb(e.current,2,null,e,null,null),od(),n[Kl]=null}};function dd(e){this._internalRoot=e}dd.prototype.unstable_scheduleHydration=function(e){if(e){var n=Bg();e={blockedOn:null,target:e,priority:n};for(var t=0;t<or.length&&n!==0&&n<or[t].priority;t++);or.splice(t,0,e),t===0&&yb(e)}};var uy=bg.version;if(uy!=="19.3.1")throw Error(V(527,uy,"19.3.1"));Qe.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(V(188)):(e=Object.keys(e).join(","),Error(V(268,e)));return e=aw(n),e=e!==null?Tg(e):null,e=e===null?null:e.stateNode,e};var iE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:_e,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tu.isDisabled&&Tu.supportsFiber)try{yo=Tu.inject(iE),Dt=Tu}catch{}}Kc.createRoot=function(e,n){if(!xg(e))throw Error(V(299));var t=!1,a="",r=J1,i=e2,s=n2;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),n=fb(e,1,!1,null,null,t,a,null,r,i,s,gb),e[Kl]=n.current,f0(e),new S0(n)};Kc.hydrateRoot=function(e,n,t){if(!xg(e))throw Error(V(299));var a=!1,r="",i=J1,s=e2,c=n2,f=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError),t.formState!==void 0&&(f=t.formState)),n=fb(e,1,!0,n,t??null,a,r,f,i,s,c,gb),n.context=hb(null),t=n.current,a=kt(),a=zm(a),r=br(a),r.callback=null,xr(t,r,a),t=a,n.current.lanes=t,bo(n,t),za(n),e[Kl]=n.current,f0(e),new dd(n)};Kc.version="19.3.1";function bb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(bb)}catch(e){console.error(e)}}bb(),hg.exports=Kc;var lE=hg.exports;const sE={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},oE="--accent",uE=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function cE(e){return typeof e=="string"&&uE.test(e.trim())}function dE(e,n){var a;const t="documentElement"in n?n.documentElement:n;cE(e.accentColor)&&t.style.setProperty(oE,e.accentColor.trim()),(a=t.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,n)=>({zh:e,en:n}),fE=[1,2,3],hE=["mainProduct","service","thirdParty"],mE=[2,3,4,5],pE=[1,2,3,4,5],vE=[1,2,3,4,5],yE=["q1","q2","q3","q4","y2","y3","y4","y5"],cy={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},gE=[-.5,.5],bE=[0,.6],Bc=[0,1],xb=[0,1e6],dy=[0,1e8],xE=[0,1e5],SE=1,wE=10,TE=[1,50],EE=0,zE=.5,jE=.1,Sb={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},wb={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},NE=["E","F","G","H"],CE=["I","J","K","L","M"],_E=["H","I","J","K","L"],OE=["H","I","J","K","L","M","N","O"],Eu={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},AE={"product.stream.1.name":"s1.11-opportunity-analysis","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function ME(e){const n=AE[e.id];return n===void 0?e:{...e,anchor:n}}const vi=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),DE=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),RE=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),kE=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${zE} && plan[${JSON.stringify(e)}] > ${jE}`}),BE=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),Ks={source:"待補來源",asOf:"unverified"},UE=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...Ks},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...Ks},{segment:"消費硬體回購",range:[.15,.4],...Ks}],HE=e=>{const n={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},t={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:n[e],range:[...t[e]],...Ks}]},LE=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...Ks}],$l=e=>ie(`收入流 ${e}`,`Stream ${e}`),$E=(e,n)=>ie(`收入流 ${e}：${cy[n].zh}`,`Stream ${e}: ${cy[n].en}`);function qE(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${$l(e).zh}名稱`,`${$l(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Sb[e].name}`,repeat:"stream"}}function YE(e,n,t){const a=`product.stream.${e}.element.${n}`,r=$E(e,n),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${t}`,repeat:"element"},s=mE.map((T,g)=>({id:`${a}.priceChange.${T}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${T} 年調價`,`${r.en} price change, year ${T}`),question:ie(`第 ${T} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${T}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:gE,...T===2?{benchmarks:LE()}:{},sanityRules:[DE()],leverage:"low",source:`T1!${NE[g]}${t}`,repeat:"year"})),c=pE.map((T,g)=>{const w=`${a}.grossMargin.${T}`,x=T>1?`${a}.grossMargin.${T-1}`:void 0;return{id:w,session:1,unit:"percent",label:ie(`${r.zh} 第 ${T} 年毛利率`,`${r.en} gross margin, year ${T}`),question:ie(`第 ${T} 年，每賣 100 元能留下幾元毛利？`,`In year ${T}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Bc,...T===1?{benchmarks:HE(n)}:{},sanityRules:x===void 0?[vi()]:[vi(),BE(x)],leverage:"high",source:`T1!${CE[g]}${t}`,repeat:"year"}}),f=(T,g,w,x,_,M)=>({id:`${a}.${T}`,session:1,unit:"percent",label:ie(`${r.zh} ${w}`,`${r.en} ${x}`),question:_,why:M,affects:["revenue","grossProfit"],default:0,validRange:Bc,sanityRules:[vi()],leverage:"medium",source:`T1!${g}${t}`,repeat:"element"}),m={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:SE,sanityRules:[RE()],leverage:"high",source:`T1!Q${t}`,repeat:"element"};function y(){return[f("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),f("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),f("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...s,...c,m,...y()]}function PE(e,n){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${$l(e).zh} 回購率`,`${$l(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:EE,benchmarks:UE(),sanityRules:[vi(),kE(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${n}`,repeat:"stream"}}function IE(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${$l(e).zh} 流失率`,`${$l(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:bE,sanityRules:[vi()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function KE(e){const n=Sb[e];return[qE(e),...hE.flatMap(t=>YE(e,t,n.elements[t])),PE(e,n.elements.mainProduct),IE(e)]}function VE(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:ie("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},n={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:dy,leverage:"low",source:"T1!E36"},t={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Bc,sanityRules:[vi()],leverage:"low",source:"T1!F36"},a=vE.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:ie("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:ie("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:dy,leverage:"low",source:`T1!${_E[i]}37`,repeat:"year"}));return[e,n,t,...a]}function GE(e,n,t){const a=wb[e],r=`product.${e}.role.${n}`,i=ie(`${a.zh}角色 ${n}`,`${a.en} role ${n}`),s={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:n===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${t}`,repeat:"role"},c={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:xb,leverage:"low",source:`T1!D${t}`,repeat:"role"},f={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Bc,sanityRules:[vi()],leverage:"low",source:`T1!F${t}`,repeat:"role"},m={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:n===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${t}`,repeat:"role"},y=yE.map((T,g)=>({id:`${r}.headcount.${T}`,session:1,unit:"count",label:ie(`${i.zh}人數（${Eu[T].zh}）`,`${i.en} headcount (${Eu[T].en})`),question:ie(`${Eu[T].zh}這一期的起始人數是多少？`,`How many people do you start ${Eu[T].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:xE,leverage:"low",source:`T1!${OE[g]}${t}`,repeat:"period"}));return[s,c,f,m,...y]}function fy(e){const n=wb[e],t=[{id:`product.${e}.managementName`,session:1,unit:"text",label:ie(`${n.zh}主管職位名稱`,`${n.en} management role name`),question:ie("管理層的職位叫什麼名字？","What is the management role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:"Management",leverage:"low",source:`T1!B${n.managementRow}`},{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${n.zh}主管月薪`,`${n.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:xb,leverage:"low",source:`T1!D${n.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${n.zh}管理幅度`,`${n.en} ${n.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:wE,validRange:TE,leverage:"low",source:`T1!E${n.managementRow}`}],a=Array.from({length:n.roleCount},(r,i)=>GE(e,i+1,n.roleFirstRow+i)).flat();return[...t,...a]}function QE(){return{id:"product.dev.strategyNote",session:1,unit:"text",label:ie("發展團隊資源策略","Development team resources strategy"),question:ie("請用少於 200 字說明你的發展團隊資源策略。","Explain your Development Team Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.6"}}function ZE(){return{id:"product.support.strategyNote",session:1,unit:"text",label:ie("支援服務資源策略","Support & Service resources strategy"),question:ie("請用少於 200 字說明你的支援服務資源策略。","Explain your Support & Service Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.7"}}const XE=[...fE.flatMap(KE),...VE(),...fy("dev"),QE(),...fy("support"),ZE()].map(ME),w0=["q1","q2","q3","q4","y2","y3","y4","y5"],FE={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},Tb={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},T0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},E0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},WE={1:0,2:25,3:50},pa={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},JE={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function ez(e,n){const t=n==="y2"?"q1":`y${Number(n.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${t}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const nz={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},z0=[0,1e4],tz=[0,1e3],Eb=[0,1e6],az=[0,1e5],hy=[0,1e8],rz=[1,100],iz=[0,1],lz=10,sz=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],oz=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:sz},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數",labelEn:"Number of reseller cities",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],uz="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function cz(){const e=[];for(const n of[1,2,3])for(const t of oz)for(const a of w0){const r=t.id==="direct.local.unitsPerHC",i=[pa];(t.id==="direct.local.unitsPerHC"||t.id==="direct.overseas.unitsPerHC"||t.id==="reseller.unitsPerReseller")&&i.push(JE),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(ez(n,a)),e.push({id:`gtm.stream.${n}.${t.id}.${a}`,session:2,unit:t.unit,label:{zh:`${t.labelZh}（${T0[a]}）`,en:`${t.labelEn} (${E0[a]})`},question:{zh:t.qZh,en:t.qEn},why:{zh:t.whyZh,en:t.whyEn},anchor:t.anchor,affects:["installedBase"],default:0,validRange:t.unit==="count"?z0:tz,benchmarks:t.benchmarks,sanityRules:i,leverage:t.leverage,source:`T2!${FE[a]}${t.row+WE[n]}`,repeat:uz})}return e}const sm=[{slug:"directLocal",label:{zh:"直接銷售 — 本地市場",en:"Direct Sales — Local Market"},question:{zh:"你會用業務親自拜訪客戶（本地市場）來賣嗎？",en:"Do you sell through in-person direct sales in your local market?"},why:{zh:"勾了才會出現本地業務人數與每人產能的欄位。",en:"Tick it to reveal the local sales headcount and productivity fields."},bases:["direct.local.salesHC","direct.local.unitsPerHC"]},{slug:"directOverseas",label:{zh:"直接銷售 — 海外市場",en:"Direct Sales — Overseas Market"},question:{zh:"你會在海外市場設點、派業務親自銷售嗎？",en:"Will you post salespeople to overseas markets?"},why:{zh:"勾了才會出現海外城市、每城人數與每人產能的欄位。",en:"Tick it to reveal overseas cities, headcount per city, and productivity."},bases:["direct.overseas.cities","direct.overseas.hcPerCity","direct.overseas.unitsPerHC"]},{slug:"insideSales",label:{zh:"內勤銷售 — 續約與回購",en:"Inside Sales — for renewal or repurchase sales"},question:{zh:"你會用內勤團隊（電話或線上）做續約與回購嗎？",en:"Do you run an inside-sales team for renewals and repurchases?"},why:{zh:"勾了才會出現每位內勤每月續約件的欄位。",en:"Tick it to reveal renewals per inside salesperson per month."},bases:["insideSales.renewalsPerHC"]},{slug:"onlineOwn",label:{zh:"線上通路 — 自有官網",en:"Online — self-owned"},question:{zh:"你會用自己的官網賣嗎？",en:"Do you sell through your own website?"},why:{zh:"勾了才會出現官網月銷量的欄位。",en:"Tick it to reveal own-site monthly units."},bases:["online.ownUnitsPerMonth"]},{slug:"onlineThird",label:{zh:"線上通路 — 第三方平台",en:"Online — third party"},question:{zh:"你會透過第三方平台（蝦皮、淘寶、Amazon 等）賣嗎？",en:"Do you sell through third-party platforms?"},why:{zh:"勾了才會出現平台數與每平台月銷量的欄位。",en:"Tick it to reveal platform count and units per platform."},bases:["online.thirdPartyChannels","online.unitsPerChannel"]},{slug:"storeOwn",label:{zh:"零售門市 — 自有店",en:"Retail Stores — self-owned"},question:{zh:"你會開自己的實體門市嗎？",en:"Do you run your own physical stores?"},why:{zh:"勾了才會出現自有門市數與每店月銷量，店租也跟著出現。",en:"Tick it to reveal own store counts, units per store, and store rent."},bases:["store.ownCount","store.ownUnitsPerStore"]},{slug:"storeThird",label:{zh:"零售門市 — 第三方店",en:"Retail Stores — third party"},question:{zh:"你的商品會放在別人的門市寄賣嗎？",en:"Will your goods sit in other people's stores?"},why:{zh:"勾了才會出現第三方門市數與每店月銷量的欄位。",en:"Tick it to reveal third-party store counts and units per store."},bases:["store.thirdPartyCount","store.thirdPartyUnitsPerStore"]},{slug:"reseller",label:{zh:"經銷通路",en:"Reseller channel"},question:{zh:"你會透過經銷商鋪貨賣嗎？",en:"Will you sell through resellers?"},why:{zh:"勾了才會出現經銷城市、每城家數與每家月銷量的欄位。",en:"Tick it to reveal reseller cities, resellers per city, and units per reseller."},bases:["reseller.cities","reseller.perCity","reseller.unitsPerReseller"]}];function dz(){const e=[];for(const n of[1,2,3])for(const t of sm)e.push({id:`gtm.stream.${n}.channelMix.${t.slug}`,session:2,unit:"boolean",label:t.label,question:t.question,why:t.why,affects:[],leverage:"low",default:!1,source:"NEW:R1.8",repeat:"<s> in 1|2|3"});return e}const co=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,flagDefault:"N",flagWhyZh:"空白範本裡這格是空白的，行為等同 N（由系統推算）。",flagWhyEn:"The blank template leaves this cell empty, which behaves like N (derived).",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第一欄）",roleEn:"Overseas staff (slot 1)"},{market:"overseas",role:"other2",row:98,flagDefault:"Y",flagWhyZh:"空白範本裡這格是 Y，也就是由你自己填人數。",flagWhyEn:"The blank template ships Y here, meaning you enter the headcount yourself.",roleZh:"海外其他人員（第二欄）",roleEn:"Overseas staff (slot 2)"}],zb="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function fz(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:zb}}function hz(){const e=[];for(const n of co){const t=fz();e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:Eb,sanityRules:[pa],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:lz,validRange:rz,sanityRules:[pa],source:`T2!E${n.spanRow}`}),e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.manualFlag`,unit:"enum",label:{zh:`${n.roleZh}人數編列方式`,en:`${n.roleEn} headcount mode`},question:{zh:"這個職位的人數，要由你自己填嗎？選 N：系統依銷售計畫自動推算。選 Y：用你填的數字。",en:"Will you set this role’s headcount yourself? N: the engine derives it from the sales plan. Y: your number is used."},why:{zh:n.flagWhyZh,en:n.flagWhyEn},default:n.flagDefault,enumValues:["N","Y"],source:`T2!F${n.row}`});for(const a of w0)e.push({...t,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${a}`,unit:"count",label:{zh:`${n.roleZh}人數（${T0[a]}）`,en:`${n.roleEn} headcount (${E0[a]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"編列方式選 N 時，這個數字由系統推算，你在這裡填的值不會生效。",en:"With mode N this number is derived by the engine; what you type here has no effect."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:z0,sanityRules:[pa],source:`T2!${Tb[a]}${n.row}`,repeat:zb})}return e}const fd=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],mz={1:"K",2:"L",3:"M",4:"N",5:"O"};function pz(){const e=[];for(const n of fd){e.push({session:2,id:`gtm.marketing.staff.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:Eb,sanityRules:[pa],source:`T2!D${n.row}`});for(const t of w0)e.push({session:2,id:`gtm.marketing.staff.${n.role}.headcount.${t}`,unit:"count",label:{zh:`${n.roleZh}人數（${T0[t]}）`,en:`${n.roleEn} headcount (${E0[t]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:z0,sanityRules:[pa],source:`T2!${Tb[t]}${n.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:hy,sanityRules:[pa],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:iz,sanityRules:[pa,nz],source:"T2!F111"});for(const n of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${n}`,unit:"currency",label:{zh:`第 ${n} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${n} (manual, per year)`},question:{zh:`第 ${n} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${n}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:hy,sanityRules:[pa],source:`T2!${mz[n]}112`,repeat:"year"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:az,sanityRules:[pa],source:"T2!D117"}),e}function vz(){return[{id:"gtm.salesStaffing.strategyNote",session:2,unit:"text",label:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},question:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排業務人數。",en:"The strategy note tells report readers why the sales headcount is arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.9"},{id:"gtm.marketing.strategyNote",session:2,unit:"text",label:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},question:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排行銷資源。",en:"The strategy note tells report readers why the marketing resources are arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.10"}]}const yz=[...cz(),...dz(),...hz(),...vz(),...pz()],ql=[0,1],Ni=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),gz="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",bz=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:gz}),xz=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:ql,sanityRules:[Ni()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:ql,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Ni(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],Sz=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],wz=Sz.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:ql,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Ni(),bz()],leverage:"high",source:`T3!${e.cell}`})),jb=[1,2,3,4,5],Nb=["D","E","F","G","H"],Tz=jb.map((e,n)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:ql,sanityRules:[Ni()],leverage:"low",source:`T3!${Nb[n]}18`,repeat:"y=1..5"})),Ez=jb.map((e,n)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:ql,sanityRules:[Ni(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Nb[n]}19`,repeat:"y=1..5"})),zz=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:ql,sanityRules:[Ni()],leverage:"high",source:"T3!D13"},...wz,...Tz,...Ez],j0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],jz=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],hd=[];j0.forEach((e,n)=>{const{row:t,title:a}=e,r=n+1;hd.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${t}`,repeat:"i=1..7"})});j0.forEach(({row:e},n)=>{const t=n+1;hd.push({id:`hq.role.${t}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${t} 月薪`,en:`HQ role ${t} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});j0.forEach(({row:e},n)=>{const t=n+1;jz.forEach(a=>{hd.push({id:`hq.role.${t}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${t} — ${a.zh}人數`,en:`HQ role ${t} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const Nz=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Ni()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],Cz=[...xz,...zz,...hd,...Nz],md=[...XE,...yz,...Cz];function my(e){return md.filter(n=>n.session===e)}var Cb={exports:{}};(function(e,n){(function(t,a){e.exports=a()})(Sp,function(){var t=function(o,u){return t=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,h){d.__proto__=h}||function(d,h){for(var p in h)Object.prototype.hasOwnProperty.call(h,p)&&(d[p]=h[p])},t(o,u)};function a(o,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");t(o,u);function d(){this.constructor=o}o.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var r=function(){return r=Object.assign||function(u){for(var d,h=1,p=arguments.length;h<p;h++){d=arguments[h];for(var S in d)Object.prototype.hasOwnProperty.call(d,S)&&(u[S]=d[S])}return u},r.apply(this,arguments)};function i(o,u,d){for(var h=0,p=u.length,S;h<p;h++)(S||!(h in u))&&(S||(S=Array.prototype.slice.call(u,0,h)),S[h]=u[h]);return o.concat(S||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var s=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Sp,c=Object.keys,f=Array.isArray;typeof Promise<"u"&&!s.Promise&&(s.Promise=Promise);function m(o,u){return typeof u!="object"||c(u).forEach(function(d){o[d]=u[d]}),o}var y=Object.getPrototypeOf,T={}.hasOwnProperty;function g(o,u){return T.call(o,u)}function w(o,u){typeof u=="function"&&(u=u(y(o))),(typeof Reflect>"u"?c:Reflect.ownKeys)(u).forEach(function(d){_(o,d,u[d])})}var x=Object.defineProperty;function _(o,u,d,h){x(o,u,m(d&&g(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},h))}function M(o){return{from:function(u){return o.prototype=Object.create(u.prototype),_(o.prototype,"constructor",o),{extend:w.bind(null,o.prototype)}}}}var j=Object.getOwnPropertyDescriptor;function z(o,u){var d=j(o,u),h;return d||(h=y(o))&&z(h,u)}var A=[].slice;function D(o,u,d){return A.call(o,u,d)}function K(o,u){return u(o)}function Z(o){if(!o)throw new Error("Assertion Failed")}function J(o){s.setImmediate?setImmediate(o):setTimeout(o,0)}function ae(o,u){return o.reduce(function(d,h,p){var S=u(h,p);return S&&(d[S[0]]=S[1]),d},{})}function me(o,u){if(typeof u=="string"&&g(o,u))return o[u];if(!u)return o;if(typeof u!="string"){for(var d=[],h=0,p=u.length;h<p;++h){var S=me(o,u[h]);d.push(S)}return d}var E=u.indexOf(".");if(E!==-1){var N=o[u.substr(0,E)];return N==null?void 0:me(N,u.substr(E+1))}}function ce(o,u,d){if(!(!o||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(o)))if(typeof u!="string"&&"length"in u){Z(typeof d!="string"&&"length"in d);for(var h=0,p=u.length;h<p;++h)ce(o,u[h],d[h])}else{var S=u.indexOf(".");if(S!==-1){var E=u.substr(0,S),N=u.substr(S+1);if(N==="")d===void 0?f(o)&&!isNaN(parseInt(E))?o.splice(E,1):delete o[E]:o[E]=d;else{var C=o[E];if(!C||!g(o,E)){if(d===void 0)return;C=o[E]={}}ce(C,N,d)}}else d===void 0?f(o)&&!isNaN(parseInt(u))?o.splice(u,1):delete o[u]:o[u]=d}}function Ze(o,u){typeof u=="string"?ce(o,u,void 0):"length"in u&&[].map.call(u,function(d){ce(o,d,void 0)})}function ln(o){var u={};for(var d in o)g(o,d)&&(u[d]=o[d]);return u}var vn=[].concat;function en(o){return vn.apply([],o)}var Me="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(en([8,16,32,64].map(function(o){return["Int","Uint","Float"].map(function(u){return u+o+"Array"})}))).filter(function(o){return s[o]}),ne=new Set(Me.map(function(o){return s[o]}));function he(o){var u={};for(var d in o)if(g(o,d)){var h=o[d];u[d]=!h||typeof h!="object"||ne.has(h.constructor)?h:he(h)}return u}var F=null;function de(o){F=new WeakMap;var u=I(o);return F=null,u}function I(o){if(!o||typeof o!="object")return o;var u=F.get(o);if(u)return u;if(f(o)){u=[],F.set(o,u);for(var d=0,h=o.length;d<h;++d)u.push(I(o[d]))}else if(ne.has(o.constructor))u=o;else{var p=y(o);u=p===Object.prototype?{}:Object.create(p),F.set(o,u);for(var S in o)g(o,S)&&(u[S]=I(o[S]))}return u}var re={}.toString;function ge(o){return re.call(o).slice(8,-1)}var Ie=typeof Symbol<"u"?Symbol.iterator:"@@iterator",qe=typeof Ie=="symbol"?function(o){var u;return o!=null&&(u=o[Ie])&&u.apply(o)}:function(){return null};function nn(o,u){var d=o.indexOf(u);return d>=0&&o.splice(d,1),d>=0}var $n={};function fn(o){var u,d,h,p;if(arguments.length===1){if(f(o))return o.slice();if(this===$n&&typeof o=="string")return[o];if(p=qe(o)){for(d=[];h=p.next(),!h.done;)d.push(h.value);return d}if(o==null)return[o];if(u=o.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=o[u];return d}return[o]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var at=typeof Symbol<"u"?function(o){return o[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},te=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],Tn=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Et=te.concat(Tn),pe={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ye(o,u){this.name=o,this.message=u}M(ye).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ke(o,u){return o+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,h,p){return p.indexOf(d)===h}).join(`
`)}function ee(o,u,d,h){this.failures=u,this.failedKeys=h,this.successCount=d,this.message=ke(o,u)}M(ee).from(ye);function Re(o,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=ke(o,this.failures)}M(Re).from(ye);var hn=Et.reduce(function(o,u){return o[u]=u+"Error",o},{}),Nn=ye,be=Et.reduce(function(o,u){var d=u+"Error";function h(p,S){this.name=d,p?typeof p=="string"?(this.message="".concat(p).concat(S?`
 `+S:""),this.inner=S||null):typeof p=="object"&&(this.message="".concat(p.name," ").concat(p.message),this.inner=p):(this.message=pe[u]||d,this.inner=null)}return M(h).from(Nn),o[u]=h,o},{});be.Syntax=SyntaxError,be.Type=TypeError,be.Range=RangeError;var Lr=Tn.reduce(function(o,u){return o[u+"Error"]=be[u],o},{});function Ga(o,u){if(!o||o instanceof ye||o instanceof TypeError||o instanceof SyntaxError||!o.name||!Lr[o.name])return o;var d=new Lr[o.name](u||o.message,o);return"stack"in o&&_(d,"stack",{get:function(){return this.inner.stack}}),d}var ht=Et.reduce(function(o,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(o[u+"Error"]=be[u]),o},{});ht.ModifyError=ee,ht.DexieError=ye,ht.BulkError=Re;function Ye(){}function Ht(o){return o}function ve(o,u){return o==null||o===Ht?u:function(d){return u(o(d))}}function Ne(o,u){return function(){o.apply(this,arguments),u.apply(this,arguments)}}function qn(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);d!==void 0&&(arguments[0]=d);var h=this.onsuccess,p=this.onerror;this.onsuccess=null,this.onerror=null;var S=u.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Ne(h,this.onsuccess):h),p&&(this.onerror=this.onerror?Ne(p,this.onerror):p),S!==void 0?S:d}}function Cn(o,u){return o===Ye?u:function(){o.apply(this,arguments);var d=this.onsuccess,h=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?Ne(d,this.onsuccess):d),h&&(this.onerror=this.onerror?Ne(h,this.onerror):h)}}function Wt(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments),h=arguments[0];m(h,d);var p=this.onsuccess,S=this.onerror;this.onsuccess=null,this.onerror=null;var E=u.apply(this,arguments);return p&&(this.onsuccess=this.onsuccess?Ne(p,this.onsuccess):p),S&&(this.onerror=this.onerror?Ne(S,this.onerror):S),d===void 0?E===void 0?void 0:E:m(d,E)}}function Y(o,u){return o===Ye?u:function(){return u.apply(this,arguments)===!1?!1:o.apply(this,arguments)}}function le(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);if(d&&typeof d.then=="function"){for(var h=this,p=arguments.length,S=new Array(p);p--;)S[p]=arguments[p];return d.then(function(){return u.apply(h,S)})}return u.apply(this,arguments)}}var Te=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Rn(o,u){Te=o}var Yn={},rt=100,Qa=typeof Promise>"u"?[]:function(){var o=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[o,y(o),o];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,y(u),o]}(),$r=Qa[0],_n=Qa[1],ja=Qa[2],Ao=_n&&_n.then,oa=$r&&$r.constructor,bd=!!ja;function fx(){queueMicrotask(mx)}var es=function(o,u){ns.push([o,u]),Mo&&(fx(),Mo=!1)},xd=!0,Mo=!0,qr=[],Do=[],Sd=Ht,Na={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Ye,pgp:!1,env:{},finalize:Ye},we=Na,ns=[],Yr=0,Ro=[];function fe(o){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=we;if(typeof o!="function"){if(o!==Yn)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Td(this,this._value);return}this._state=null,this._value=null,++u.ref,q0(this,o)}var wd={get:function(){var o=we,u=Ho;function d(h,p){var S=this,E=!o.global&&(o!==we||u!==Ho),N=E&&!Xa(),C=new fe(function(O,R){Ed(S,new $0(I0(h,o,E,N),I0(p,o,E,N),O,R,o))});return this._consoleTask&&(C._consoleTask=this._consoleTask),C}return d.prototype=Yn,d},set:function(o){_(this,"then",o&&o.prototype===Yn?wd:{get:function(){return o},set:wd.set})}};w(fe.prototype,{then:wd,_then:function(o,u){Ed(this,new $0(null,null,o,u,we))},catch:function(o){if(arguments.length===1)return this.then(null,o);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(h){return h instanceof u?d(h):ko(h)}):this.then(null,function(h){return h&&h.name===u?d(h):ko(h)})},finally:function(o){return this.then(function(u){return fe.resolve(o()).then(function(){return u})},function(u){return fe.resolve(o()).then(function(){return ko(u)})})},timeout:function(o,u){var d=this;return o<1/0?new fe(function(h,p){var S=setTimeout(function(){return p(new be.Timeout(u))},o);d.then(h,p).finally(clearTimeout.bind(null,S))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&_(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),Na.env=P0();function $0(o,u,d,h,p){this.onFulfilled=typeof o=="function"?o:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=h,this.psd=p}w(fe,{all:function(){var o=fn.apply(null,arguments).map(Lo);return new fe(function(u,d){o.length===0&&u([]);var h=o.length;o.forEach(function(p,S){return fe.resolve(p).then(function(E){o[S]=E,--h||u(o)},d)})})},resolve:function(o){if(o instanceof fe)return o;if(o&&typeof o.then=="function")return new fe(function(d,h){o.then(d,h)});var u=new fe(Yn,!0,o);return u},reject:ko,race:function(){var o=fn.apply(null,arguments).map(Lo);return new fe(function(u,d){o.map(function(h){return fe.resolve(h).then(u,d)})})},PSD:{get:function(){return we},set:function(o){return we=o}},totalEchoes:{get:function(){return Ho}},newPSD:Za,usePSD:Pr,scheduler:{get:function(){return es},set:function(o){es=o}},rejectionMapper:{get:function(){return Sd},set:function(o){Sd=o}},follow:function(o,u){return new fe(function(d,h){return Za(function(p,S){var E=we;E.unhandleds=[],E.onunhandled=S,E.finalize=Ne(function(){var N=this;px(function(){N.unhandleds.length===0?p():S(N.unhandleds[0])})},E.finalize),o()},u,d,h)})}}),oa&&(oa.allSettled&&_(fe,"allSettled",function(){var o=fn.apply(null,arguments).map(Lo);return new fe(function(u){o.length===0&&u([]);var d=o.length,h=new Array(d);o.forEach(function(p,S){return fe.resolve(p).then(function(E){return h[S]={status:"fulfilled",value:E}},function(E){return h[S]={status:"rejected",reason:E}}).then(function(){return--d||u(h)})})})}),oa.any&&typeof AggregateError<"u"&&_(fe,"any",function(){var o=fn.apply(null,arguments).map(Lo);return new fe(function(u,d){o.length===0&&d(new AggregateError([]));var h=o.length,p=new Array(h);o.forEach(function(S,E){return fe.resolve(S).then(function(N){return u(N)},function(N){p[E]=N,--h||d(new AggregateError(p))})})})}),oa.withResolvers&&(fe.withResolvers=oa.withResolvers));function q0(o,u){try{u(function(d){if(o._state===null){if(d===o)throw new TypeError("A promise cannot be resolved with itself.");var h=o._lib&&Bi();d&&typeof d.then=="function"?q0(o,function(p,S){d instanceof fe?d._then(p,S):d.then(p,S)}):(o._state=!0,o._value=d,Y0(o)),h&&Ui()}},Td.bind(null,o))}catch(d){Td(o,d)}}function Td(o,u){if(Do.push(u),o._state===null){var d=o._lib&&Bi();u=Sd(u),o._state=!1,o._value=u,vx(o),Y0(o),d&&Ui()}}function Y0(o){var u=o._listeners;o._listeners=[];for(var d=0,h=u.length;d<h;++d)Ed(o,u[d]);var p=o._PSD;--p.ref||p.finalize(),Yr===0&&(++Yr,es(function(){--Yr===0&&zd()},[]))}function Ed(o,u){if(o._state===null){o._listeners.push(u);return}var d=o._state?u.onFulfilled:u.onRejected;if(d===null)return(o._state?u.resolve:u.reject)(o._value);++u.psd.ref,++Yr,es(hx,[d,o,u])}function hx(o,u,d){try{var h,p=u._value;!u._state&&Do.length&&(Do=[]),h=Te&&u._consoleTask?u._consoleTask.run(function(){return o(p)}):o(p),!u._state&&Do.indexOf(p)===-1&&yx(u),d.resolve(h)}catch(S){d.reject(S)}finally{--Yr===0&&zd(),--d.psd.ref||d.psd.finalize()}}function mx(){Pr(Na,function(){Bi()&&Ui()})}function Bi(){var o=xd;return xd=!1,Mo=!1,o}function Ui(){var o,u,d;do for(;ns.length>0;)for(o=ns,ns=[],d=o.length,u=0;u<d;++u){var h=o[u];h[0].apply(null,h[1])}while(ns.length>0);xd=!0,Mo=!0}function zd(){var o=qr;qr=[],o.forEach(function(h){h._PSD.onunhandled.call(null,h._value,h)});for(var u=Ro.slice(0),d=u.length;d;)u[--d]()}function px(o){function u(){o(),Ro.splice(Ro.indexOf(u),1)}Ro.push(u),++Yr,es(function(){--Yr===0&&zd()},[])}function vx(o){qr.some(function(u){return u._value===o._value})||qr.push(o)}function yx(o){for(var u=qr.length;u;)if(qr[--u]._value===o._value){qr.splice(u,1);return}}function ko(o){return new fe(Yn,!1,o)}function mn(o,u){var d=we;return function(){var h=Bi(),p=we;try{return Fa(d,!0),o.apply(this,arguments)}catch(S){u&&u(S)}finally{Fa(p,!1),h&&Ui()}}}var kn={awaits:0,echoes:0,id:0},gx=0,Bo=[],Uo=0,Ho=0,bx=0;function Za(o,u,d,h){var p=we,S=Object.create(p);S.parent=p,S.ref=0,S.global=!1,S.id=++bx,Na.env,S.env=bd?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},u&&m(S,u),++p.ref,S.finalize=function(){--this.parent.ref||this.parent.finalize()};var E=Pr(S,o,d,h);return S.ref===0&&S.finalize(),E}function Hi(){return kn.id||(kn.id=++gx),++kn.awaits,kn.echoes+=rt,kn.id}function Xa(){return kn.awaits?(--kn.awaits===0&&(kn.id=0),kn.echoes=kn.awaits*rt,!0):!1}(""+Ao).indexOf("[native code]")===-1&&(Hi=Xa=Ye);function Lo(o){return kn.echoes&&o&&o.constructor===oa?(Hi(),o.then(function(u){return Xa(),u},function(u){return Xa(),xn(u)})):o}function xx(o){++Ho,(!kn.echoes||--kn.echoes===0)&&(kn.echoes=kn.awaits=kn.id=0),Bo.push(we),Fa(o,!0)}function Sx(){var o=Bo[Bo.length-1];Bo.pop(),Fa(o,!1)}function Fa(o,u){var d=we;if((u?kn.echoes&&(!Uo++||o!==we):Uo&&(!--Uo||o!==we))&&queueMicrotask(u?xx.bind(null,o):Sx),o!==we&&(we=o,d===Na&&(Na.env=P0()),bd)){var h=Na.env.Promise,p=o.env;(d.global||o.global)&&(Object.defineProperty(s,"Promise",p.PromiseProp),h.all=p.all,h.race=p.race,h.resolve=p.resolve,h.reject=p.reject,p.allSettled&&(h.allSettled=p.allSettled),p.any&&(h.any=p.any))}}function P0(){var o=s.Promise;return bd?{Promise:o,PromiseProp:Object.getOwnPropertyDescriptor(s,"Promise"),all:o.all,race:o.race,allSettled:o.allSettled,any:o.any,resolve:o.resolve,reject:o.reject}:{}}function Pr(o,u,d,h,p){var S=we;try{return Fa(o,!0),u(d,h,p)}finally{Fa(S,!1)}}function I0(o,u,d,h){return typeof o!="function"?o:function(){var p=we;d&&Hi(),Fa(u,!0);try{return o.apply(this,arguments)}finally{Fa(p,!1),h&&queueMicrotask(Xa)}}}function jd(o){Promise===oa&&kn.echoes===0?Uo===0?o():enqueueNativeMicroTask(o):setTimeout(o,0)}var xn=fe.reject;function Nd(o,u,d,h){if(!o.idbdb||!o._state.openComplete&&!we.letThrough&&!o._vip){if(o._state.openComplete)return xn(new be.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen)return xn(new be.DatabaseClosed);o.open().catch(Ye)}return o._state.dbReadyPromise.then(function(){return Nd(o,u,d,h)})}else{var p=o._createTransaction(u,d,o._dbSchema);try{p.create(),o._state.PR1398_maxLoop=3}catch(S){return S.name===hn.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return Nd(o,u,d,h)})):xn(S)}return p._promise(u,function(S,E){return Za(function(){return we.trans=p,h(S,E,p)})}).then(function(S){if(u==="readwrite")try{p.idbtrans.commit()}catch{}return u==="readonly"?S:p._completion.then(function(){return S})})}}var K0="4.4.7",Ir="￿",Cd=-1/0,Ca="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",V0="String expected.",G0=1e3,$o="__dbnames",_d="readonly",Od="readwrite";function Kr(o,u){return o?u?function(){return o.apply(this,arguments)&&u.apply(this,arguments)}:o:u}var Q0={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function qo(o){return typeof o=="string"&&!/\./.test(o)?function(u){return u[o]===void 0&&o in u&&(u=de(u),delete u[o]),u}:function(u){return u}}function Z0(){throw be.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pe(o,u){try{var d=X0(o),h=X0(u);if(d!==h)return d==="Array"?1:h==="Array"?-1:d==="binary"?1:h==="binary"?-1:d==="string"?1:h==="string"?-1:d==="Date"?1:h!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return o>u?1:o<u?-1:0;case"binary":return Tx(F0(o),F0(u));case"Array":return wx(o,u)}}catch{}return NaN}function wx(o,u){for(var d=o.length,h=u.length,p=d<h?d:h,S=0;S<p;++S){var E=Pe(o[S],u[S]);if(E!==0)return E}return d===h?0:d<h?-1:1}function Tx(o,u){for(var d=o.length,h=u.length,p=d<h?d:h,S=0;S<p;++S)if(o[S]!==u[S])return o[S]<u[S]?-1:1;return d===h?0:d<h?-1:1}function X0(o){var u=typeof o;if(u!=="object")return u;if(ArrayBuffer.isView(o))return"binary";var d=ge(o);return d==="ArrayBuffer"?"binary":d}function F0(o){return o instanceof Uint8Array?o:ArrayBuffer.isView(o)?new Uint8Array(o.buffer,o.byteOffset,o.byteLength):new Uint8Array(o)}function Yo(o,u,d){var h=o.schema.yProps;return h?(u&&d.numFailures>0&&(u=u.filter(function(p,S){return!d.failures[S]})),Promise.all(h.map(function(p){var S=p.updatesTable;return u?o.db.table(S).where("k").anyOf(u).delete():o.db.table(S).clear()})).then(function(){return d})):d}var ts=function(){function o(u){this["@@propmod"]=u}return o.prototype.execute=function(u){var d,h=this["@@propmod"];if(h.add!==void 0){var p=h.add;if(f(p))return i(i([],f(u)?u:[],!0),p).sort();if(typeof p=="number")return(Number(u)||0)+p;if(typeof p=="bigint")try{return BigInt(u)+p}catch{return BigInt(0)+p}throw new TypeError("Invalid term ".concat(p))}if(h.remove!==void 0){var S=h.remove;if(f(S))return f(u)?u.filter(function(N){return!S.includes(N)}).sort():[];if(typeof S=="number")return Number(u)-S;if(typeof S=="bigint")try{return BigInt(u)-S}catch{return BigInt(0)-S}throw new TypeError("Invalid subtrahend ".concat(S))}var E=(d=h.replacePrefix)===null||d===void 0?void 0:d[0];return E&&typeof u=="string"&&u.startsWith(E)?h.replacePrefix[1]+u.substring(E.length):u},o}();function W0(o,u){for(var d=c(u),h=d.length,p=!1,S=0;S<h;++S){var E=d[S],N=u[E],C=me(o,E);N instanceof ts?(ce(o,E,N.execute(C)),p=!0):C!==N&&(ce(o,E,N),p=!0)}return p}var J0=function(){function o(){}return o.prototype._trans=function(u,d,h){var p=this._tx||we.trans,S=this.name,E=Te&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function N(R,U,L){if(!L.schema[S])throw new be.NotFound("Table "+S+" not part of transaction");return d(L.idbtrans,L)}var C=Bi();try{var O=p&&p.db._novip===this.db._novip?p===we.trans?p._promise(u,N,h):Za(function(){return p._promise(u,N,h)},{trans:p,transless:we.transless||we}):Nd(this.db,u,[this.name],N);return E&&(O._consoleTask=E,O=O.catch(function(R){return console.trace(R),xn(R)})),O}finally{C&&Ui()}},o.prototype.get=function(u,d){var h=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?xn(new be.Type("Invalid argument to Table.get()")):this._trans("readonly",function(p){return h.core.get({trans:p,key:u}).then(function(S){return h.hook.reading.fire(S)})}).then(d)},o.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(f(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=c(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var h=this.schema.indexes.concat(this.schema.primKey).filter(function(R){if(R.compound&&d.every(function(L){return R.keyPath.indexOf(L)>=0})){for(var U=0;U<d.length;++U)if(d.indexOf(R.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(R,U){return R.keyPath.length-U.keyPath.length})[0];if(h&&this.db._maxKey!==Ir){var p=h.keyPath.slice(0,d.length);return this.where(p).equals(p.map(function(R){return u[R]}))}!h&&Te&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var S=this.schema.idxByName;function E(R,U){return Pe(R,U)===0}var N=d.reduce(function(R,U){var L=R[0],Q=R[1],k=S[U],B=u[U];return[L||k,L||!k?Kr(Q,k&&k.multi?function(q){var $=me(q,U);return f($)&&$.some(function(W){return E(B,W)})}:function(q){return E(B,me(q,U))}):Q]},[null,null]),C=N[0],O=N[1];return C?this.where(C.name).equals(u[C.keyPath]).filter(O):h?this.filter(O):this.where(d).equals("")},o.prototype.filter=function(u){return this.toCollection().and(u)},o.prototype.count=function(u){return this.toCollection().count(u)},o.prototype.offset=function(u){return this.toCollection().offset(u)},o.prototype.limit=function(u){return this.toCollection().limit(u)},o.prototype.each=function(u){return this.toCollection().each(u)},o.prototype.toArray=function(u){return this.toCollection().toArray(u)},o.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},o.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,f(u)?"[".concat(u.join("+"),"]"):u))},o.prototype.reverse=function(){return this.toCollection().reverse()},o.prototype.mapToClass=function(u){var d=this,h=d.db,p=d.name;this.schema.mappedClass=u,u.prototype instanceof Z0&&(u=function(C){a(O,C);function O(){return C!==null&&C.apply(this,arguments)||this}return Object.defineProperty(O.prototype,"db",{get:function(){return h},enumerable:!1,configurable:!0}),O.prototype.table=function(){return p},O}(u));for(var S=new Set,E=u.prototype;E;E=y(E))Object.getOwnPropertyNames(E).forEach(function(C){return S.add(C)});var N=function(C){if(!C)return C;var O=Object.create(u.prototype);for(var R in C)if(!S.has(R))try{O[R]=C[R]}catch{}return O};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=N,this.hook("reading",N),u},o.prototype.defineClass=function(){function u(d){m(this,d)}return this.mapToClass(u)},o.prototype.add=function(u,d){var h=this,p=this.schema.primKey,S=p.auto,E=p.keyPath,N=u;return E&&S&&(N=qo(E)(u)),this._trans("readwrite",function(C){return h.core.mutate({trans:C,type:"add",keys:d!=null?[d]:null,values:[N]})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(E)try{ce(u,E,C)}catch{}return C})},o.prototype.upsert=function(u,d){var h=this,p=this.schema.primKey.keyPath;return this._trans("readwrite",function(S){return h.core.get({trans:S,key:u}).then(function(E){var N=E??{};return W0(N,d),p&&ce(N,p,u),h.core.mutate({trans:S,type:"put",values:[N],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):!!E})})})},o.prototype.update=function(u,d){if(typeof u=="object"&&!f(u)){var h=me(u,this.schema.primKey.keyPath);return h===void 0?xn(new be.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(h).modify(d)}else return this.where(":id").equals(u).modify(d)},o.prototype.put=function(u,d){var h=this,p=this.schema.primKey,S=p.auto,E=p.keyPath,N=u;return E&&S&&(N=qo(E)(u)),this._trans("readwrite",function(C){return h.core.mutate({trans:C,type:"put",values:[N],keys:d!=null?[d]:null})}).then(function(C){return C.numFailures?fe.reject(C.failures[0]):C.lastResult}).then(function(C){if(E)try{ce(u,E,C)}catch{}return C})},o.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(h){return d.core.mutate({trans:h,type:"delete",keys:[u]}).then(function(p){return Yo(d,[u],p)}).then(function(p){return p.numFailures?fe.reject(p.failures[0]):void 0})})},o.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:Q0}).then(function(h){return Yo(u,null,h)})}).then(function(d){return d.numFailures?fe.reject(d.failures[0]):void 0})},o.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(h){return d.core.getMany({keys:u,trans:h}).then(function(p){return p.map(function(S){return d.hook.reading.fire(S)})})})},o.prototype.bulkAdd=function(u,d,h){var p=this,S=Array.isArray(d)?d:void 0;h=h||(S?void 0:d);var E=h?h.allKeys:void 0;return this._trans("readwrite",function(N){var C=p.schema.primKey,O=C.auto,R=C.keyPath;if(R&&S)throw new be.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(S&&S.length!==u.length)throw new be.InvalidArgument("Arguments objects and keys must have the same length");var U=u.length,L=R&&O?u.map(qo(R)):u;return p.core.mutate({trans:N,type:"add",keys:S,values:L,wantResults:E}).then(function(Q){var k=Q.numFailures,B=Q.results,q=Q.lastResult,$=Q.failures,W=E?B:q;if(k===0)return W;throw new Re("".concat(p.name,".bulkAdd(): ").concat(k," of ").concat(U," operations failed"),$)})})},o.prototype.bulkPut=function(u,d,h){var p=this,S=Array.isArray(d)?d:void 0;h=h||(S?void 0:d);var E=h?h.allKeys:void 0;return this._trans("readwrite",function(N){var C=p.schema.primKey,O=C.auto,R=C.keyPath;if(R&&S)throw new be.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(S&&S.length!==u.length)throw new be.InvalidArgument("Arguments objects and keys must have the same length");var U=u.length,L=R&&O?u.map(qo(R)):u;return p.core.mutate({trans:N,type:"put",keys:S,values:L,wantResults:E}).then(function(Q){var k=Q.numFailures,B=Q.results,q=Q.lastResult,$=Q.failures,W=E?B:q;if(k===0)return W;throw new Re("".concat(p.name,".bulkPut(): ").concat(k," of ").concat(U," operations failed"),$)})})},o.prototype.bulkUpdate=function(u){var d=this,h=u.map(function(E){return E.key}),p=u.map(function(E){return E.changes}),S=[];return this._trans("readwrite",function(E){var N=d.core;return N.getMany({trans:E,keys:h,cache:"clone"}).then(function(C){var O=N.schema.primaryKey,R=O.outbound,U=O.extractKey,L=[],Q=[];u.forEach(function(B,q){var $=B.key,W=B.changes,X=C[q];if(X){for(var P=0,G=Object.keys(W);P<G.length;P++){var ue=G[P];ce(X,ue,W[ue])}if(!R&&Pe(U(X),$)!==0)throw new be.Constraint("Cannot update primary key in bulkUpdate()");S.push(q),L.push($),Q.push(X)}});var k=L.length;return N.mutate({trans:E,type:"put",keys:L,values:Q,updates:{keys:h,changeSpecs:p}}).then(function(B){var q=B.numFailures,$=B.failures;if(q===0)return k;for(var W=0,X=Object.keys($);W<X.length;W++){var P=X[W],G=S[Number(P)];if(G!=null){var ue=$[P];delete $[P],$[G]=ue}}throw new Re("".concat(d.name,".bulkUpdate(): ").concat(q," of ").concat(k," operations failed"),$)})})})},o.prototype.bulkDelete=function(u){var d=this,h=u.length;return this._trans("readwrite",function(p){return d.core.mutate({trans:p,type:"delete",keys:u}).then(function(S){return Yo(d,u,S)})}).then(function(p){var S=p.numFailures,E=p.lastResult,N=p.failures;if(S===0)return E;throw new Re("".concat(d.name,".bulkDelete(): ").concat(S," of ").concat(h," operations failed"),N)})},o}();function as(o){var u={},d=function(N,C){if(C){for(var O=arguments.length,R=new Array(O-1);--O;)R[O-1]=arguments[O];return u[N].subscribe.apply(null,R),o}else if(typeof N=="string")return u[N]};d.addEventType=S;for(var h=1,p=arguments.length;h<p;++h)S(arguments[h]);return d;function S(N,C,O){if(typeof N=="object")return E(N);C||(C=Y),O||(O=Ye);var R={subscribers:[],fire:O,subscribe:function(U){R.subscribers.indexOf(U)===-1&&(R.subscribers.push(U),R.fire=C(R.fire,U))},unsubscribe:function(U){R.subscribers=R.subscribers.filter(function(L){return L!==U}),R.fire=R.subscribers.reduce(C,O)}};return u[N]=d[N]=R,R}function E(N){c(N).forEach(function(C){var O=N[C];if(f(O))S(C,N[C][0],N[C][1]);else if(O==="asap")var R=S(C,Ht,function(){for(var L=arguments.length,Q=new Array(L);L--;)Q[L]=arguments[L];R.subscribers.forEach(function(k){J(function(){k.apply(null,Q)})})});else throw new be.InvalidArgument("Invalid event config")})}}function rs(o,u){return M(u).from({prototype:o}),u}function Ex(o){return rs(J0.prototype,function(d,h,p){this.db=o,this._tx=p,this.name=d,this.schema=h,this.hook=o._allTables[d]?o._allTables[d].hook:as(null,{creating:[qn,Ye],reading:[ve,Ht],updating:[Wt,Ye],deleting:[Cn,Ye]})})}function Li(o,u){return!(o.filter||o.algorithm||o.or)&&(u?o.justLimit:!o.replayFilter)}function Ad(o,u){o.filter=Kr(o.filter,u)}function Md(o,u,d){var h=o.replayFilter;o.replayFilter=h?function(){return Kr(h(),u())}:u,o.justLimit=d&&!h}function zx(o,u){o.isMatch=Kr(o.isMatch,u)}function Po(o,u){if(o.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(o.index);if(!d)throw new be.Schema("KeyPath "+o.index+" on object store "+u.name+" is not indexed");return d}function ep(o,u,d){var h=Po(o,u.schema);return u.openCursor({trans:d,values:!o.keysOnly,reverse:o.dir==="prev",unique:!!o.unique,query:{index:h,range:o.range}})}function Io(o,u,d,h){var p=o.replayFilter?Kr(o.filter,o.replayFilter()):o.filter;if(o.or){var S={},E=function(N,C,O){if(!p||p(C,O,function(L){return C.stop(L)},function(L){return C.fail(L)})){var R=C.primaryKey,U=""+R;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(R)),g(S,U)||(S[U]=!0,u(N,C,O))}};return Promise.all([o.or._iterate(E,d),np(ep(o,h,d),o.algorithm,E,!o.keysOnly&&o.valueMapper)])}else return np(ep(o,h,d),Kr(o.algorithm,p),u,!o.keysOnly&&o.valueMapper)}function np(o,u,d,h){var p=h?function(E,N,C){return d(h(E),N,C)}:d,S=mn(p);return o.then(function(E){if(E)return E.start(function(){var N=function(){return E.continue()};(!u||u(E,function(C){return N=C},function(C){E.stop(C),N=Ye},function(C){E.fail(C),N=Ye}))&&S(E.value,E,function(C){return N=C}),N()})})}var jx=function(){function o(){}return o.prototype._read=function(u,d){var h=this._ctx;return h.error?h.table._trans(null,xn.bind(null,h.error)):h.table._trans("readonly",u).then(d)},o.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,xn.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},o.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=Kr(d.algorithm,u)},o.prototype._iterate=function(u,d){return Io(this._ctx,u,d,this._ctx.table.core)},o.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),h=Object.create(this._ctx);return u&&m(h,u),d._ctx=h,d},o.prototype.raw=function(){return this._ctx.valueMapper=null,this},o.prototype.each=function(u){var d=this._ctx;return this._read(function(h){return Io(d,u,h,d.table.core)})},o.prototype.count=function(u){var d=this;return this._read(function(h){var p=d._ctx,S=p.table.core;if(Li(p,!0))return S.count({trans:h,query:{index:Po(p,S.schema),range:p.range}}).then(function(N){return Math.min(N,p.limit)});var E=0;return Io(p,function(){return++E,!1},h,S).then(function(){return E})}).then(u)},o.prototype.sortBy=function(u,d){var h=u.split(".").reverse(),p=h[0],S=h.length-1;function E(O,R){return R?E(O[h[R]],R-1):O[p]}var N=this._ctx.dir==="next"?1:-1;function C(O,R){var U=E(O,S),L=E(R,S);return Pe(U,L)*N}return this.toArray(function(O){return O.slice().sort(C)}).then(d)},o.prototype.toArray=function(u){var d=this;return this._read(function(h){var p=d._ctx;if(Li(p,!0)&&p.limit>0){var S=p.valueMapper,E=Po(p,p.table.core.schema);return p.table.core.query({trans:h,limit:p.limit,values:!0,direction:p.dir==="prev"?"prev":void 0,query:{index:E,range:p.range}}).then(function(C){var O=C.result;return S?O.map(S):O})}else{var N=[];return Io(p,function(C){return N.push(C)},h,p.table.core).then(function(){return N})}},u)},o.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,Li(d)?Md(d,function(){var h=u;return function(p,S){return h===0?!0:h===1?(--h,!1):(S(function(){p.advance(h),h=0}),!1)}}):Md(d,function(){var h=u;return function(){return--h<0}}),this)},o.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),Md(this._ctx,function(){var d=u;return function(h,p,S){return--d<=0&&p(S),d>=0}},!0),this},o.prototype.until=function(u,d){return Ad(this._ctx,function(h,p,S){return u(h.value)?(p(S),d):!0}),this},o.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},o.prototype.last=function(u){return this.reverse().first(u)},o.prototype.filter=function(u){return Ad(this._ctx,function(d){return u(d.value)}),zx(this._ctx,u),this},o.prototype.and=function(u){return this.filter(u)},o.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},o.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},o.prototype.desc=function(){return this.reverse()},o.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,p){u(p.key,p)})},o.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},o.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,p){u(p.primaryKey,p)})},o.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var h=[];return this.each(function(p,S){h.push(S.key)}).then(function(){return h}).then(u)},o.prototype.primaryKeys=function(u){var d=this._ctx;if(Li(d,!0)&&d.limit>0)return this._read(function(p){var S=Po(d,d.table.core.schema);return d.table.core.query({trans:p,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:S,range:d.range}})}).then(function(p){var S=p.result;return S}).then(u);d.keysOnly=!d.isMatch;var h=[];return this.each(function(p,S){h.push(S.primaryKey)}).then(function(){return h}).then(u)},o.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},o.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},o.prototype.lastKey=function(u){return this.reverse().firstKey(u)},o.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var h={};return Ad(this._ctx,function(p){var S=p.primaryKey.toString(),E=g(h,S);return h[S]=!0,!E}),this},o.prototype.modify=function(u){var d=this,h=this._ctx;return this._write(function(p){var S;typeof u=="function"?S=u:S=function($){return W0($,u)};var E=h.table.core,N=E.schema.primaryKey,C=N.outbound,O=N.extractKey,R=200,U=d.db._options.modifyChunkSize;U&&(typeof U=="object"?R=U[E.name]||U["*"]||200:R=U);var L=[],Q=0,k=[],B=function($,W){var X=W.failures,P=W.numFailures;Q+=$-P;for(var G=0,ue=c(X);G<ue.length;G++){var se=ue[G];L.push(X[se])}},q=u===tp;return d.clone().primaryKeys().then(function($){var W=Li(h)&&h.limit===1/0&&(typeof u!="function"||q)&&{index:h.index,range:h.range},X=function(P){var G=Math.min(R,$.length-P),ue=$.slice(P,P+G);return(q?Promise.resolve([]):E.getMany({trans:p,keys:ue,cache:"immutable"})).then(function(se){var oe=[],xe=[],Le=C?[]:null,Ee=q?ue:[];if(!q)for(var Se=0;Se<G;++Se){var Ce=se[Se],Oe={value:de(Ce),primKey:$[P+Se]};S.call(Oe,Oe.value,Oe)!==!1&&(Oe.value==null?Ee.push($[P+Se]):!C&&Pe(O(Ce),O(Oe.value))!==0?(Ee.push($[P+Se]),oe.push(Oe.value)):(xe.push(Oe.value),C&&Le.push($[P+Se])))}return Promise.resolve(oe.length>0&&E.mutate({trans:p,type:"add",values:oe}).then(function(sn){for(var ze in sn.failures)Ee.splice(parseInt(ze),1);B(oe.length,sn)})).then(function(){return(xe.length>0||W&&typeof u=="object")&&E.mutate({trans:p,type:"put",keys:Le,values:xe,criteria:W,changeSpec:typeof u!="function"&&u,isAdditionalChunk:P>0}).then(function(sn){return B(xe.length,sn)})}).then(function(){return(Ee.length>0||W&&q)&&E.mutate({trans:p,type:"delete",keys:Ee,criteria:W,isAdditionalChunk:P>0}).then(function(sn){return Yo(h.table,Ee,sn)}).then(function(sn){return B(Ee.length,sn)})}).then(function(){return $.length>P+G&&X(P+R)})})};return X(0).then(function(){if(L.length>0)throw new ee("Error modifying one or more objects",L,Q,k);return $.length})})})},o.prototype.delete=function(){var u=this._ctx,d=u.range;return Li(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(h){var p=u.table.core.schema.primaryKey,S=d;return u.table.core.count({trans:h,query:{index:p,range:S}}).then(function(E){return u.table.core.mutate({trans:h,type:"deleteRange",range:S}).then(function(N){var C=N.failures,O=N.numFailures;if(O)throw new ee("Could not delete some values",Object.keys(C).map(function(R){return C[R]}),E-O);return E-O})})}):this.modify(tp)},o}(),tp=function(o,u){return u.value=null};function Nx(o){return rs(jx.prototype,function(d,h){this.db=o;var p=Q0,S=null;if(h)try{p=h()}catch(O){S=O}var E=d._ctx,N=E.table,C=N.hook.reading.fire;this._ctx={table:N,index:E.index,isPrimKey:!E.index||N.schema.primKey.keyPath&&E.index===N.schema.primKey.name,range:p,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:S,or:E.or,valueMapper:C!==Ht?C:null}})}function Cx(o,u){return o<u?-1:o===u?0:1}function _x(o,u){return o>u?-1:o===u?0:1}function zt(o,u,d){var h=o instanceof rp?new o.Collection(o):o;return h._ctx.error=d?new d(u):new TypeError(u),h}function $i(o){var u=new o.Collection(o,function(){return ap("")});return u._addAlgorithm(function(){return!1}),u}function Ox(o){return o==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function Ax(o){return o==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function Mx(o,u,d,h,p,S){for(var E=Math.min(o.length,h.length),N=-1,C=0;C<E;++C){var O=u[C];if(O!==h[C])return p(o[C],d[C])<0?o.substr(0,C)+d[C]+d.substr(C+1):p(o[C],h[C])<0?o.substr(0,C)+h[C]+d.substr(C+1):N>=0?o.substr(0,N)+u[N]+d.substr(N+1):null;p(o[C],O)<0&&(N=C)}return E<h.length&&S==="next"?o+d.substr(o.length):E<o.length&&S==="prev"?o.substr(0,d.length):N<0?null:o.substr(0,N)+h[N]+d.substr(N+1)}function Ko(o,u,d,h){var p,S,E,N,C,O,R,U=d.length;if(!d.every(function(B){return typeof B=="string"}))return zt(o,V0);function L(B){p=Ox(B),S=Ax(B),E=B==="next"?Cx:_x;var q=d.map(function($){return{lower:S($),upper:p($)}}).sort(function($,W){return E($.lower,W.lower)});N=q.map(function($){return $.upper}),C=q.map(function($){return $.lower}),O=B,R=B==="next"?"":h}L("next");var Q=new o.Collection(o,function(){return Wa(N[0],C[U-1]+h)});Q._ondirectionchange=function(B){L(B)};var k=0;return Q._addAlgorithm(function(B,q,$){var W=B.key;if(typeof W!="string")return!1;var X=S(W);if(u(X,C,k))return!0;for(var P=null,G=k;G<U;++G){var ue=Mx(W,X,N[G],C[G],E,O);ue===null&&P===null?k=G+1:(P===null||E(P,ue)>0)&&(P=ue)}return q(P!==null?function(){B.continue(P+R)}:$),!1}),Q}function Wa(o,u,d,h){return{type:2,lower:o,upper:u,lowerOpen:d,upperOpen:h}}function ap(o){return{type:1,lower:o,upper:o}}var rp=function(){function o(){}return Object.defineProperty(o.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),o.prototype.between=function(u,d,h,p){h=h!==!1,p=p===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(h||p)&&!(h&&p)?$i(this):new this.Collection(this,function(){return Wa(u,d,!h,!p)})}catch{return zt(this,Ca)}},o.prototype.equals=function(u){return u==null?zt(this,Ca):new this.Collection(this,function(){return ap(u)})},o.prototype.above=function(u){return u==null?zt(this,Ca):new this.Collection(this,function(){return Wa(u,void 0,!0)})},o.prototype.aboveOrEqual=function(u){return u==null?zt(this,Ca):new this.Collection(this,function(){return Wa(u,void 0,!1)})},o.prototype.below=function(u){return u==null?zt(this,Ca):new this.Collection(this,function(){return Wa(void 0,u,!1,!0)})},o.prototype.belowOrEqual=function(u){return u==null?zt(this,Ca):new this.Collection(this,function(){return Wa(void 0,u)})},o.prototype.startsWith=function(u){return typeof u!="string"?zt(this,V0):this.between(u,u+Ir,!0,!0)},o.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):Ko(this,function(d,h){return d.indexOf(h[0])===0},[u],Ir)},o.prototype.equalsIgnoreCase=function(u){return Ko(this,function(d,h){return d===h[0]},[u],"")},o.prototype.anyOfIgnoreCase=function(){var u=fn.apply($n,arguments);return u.length===0?$i(this):Ko(this,function(d,h){return h.indexOf(d)!==-1},u,"")},o.prototype.startsWithAnyOfIgnoreCase=function(){var u=fn.apply($n,arguments);return u.length===0?$i(this):Ko(this,function(d,h){return h.some(function(p){return d.indexOf(p)===0})},u,Ir)},o.prototype.anyOf=function(){var u=this,d=fn.apply($n,arguments),h=this._cmp;try{d.sort(h)}catch{return zt(this,Ca)}if(d.length===0)return $i(this);var p=new this.Collection(this,function(){return Wa(d[0],d[d.length-1])});p._ondirectionchange=function(E){h=E==="next"?u._ascending:u._descending,d.sort(h)};var S=0;return p._addAlgorithm(function(E,N,C){for(var O=E.key;h(O,d[S])>0;)if(++S,S===d.length)return N(C),!1;return h(O,d[S])===0?!0:(N(function(){E.continue(d[S])}),!1)}),p},o.prototype.notEqual=function(u){return this.inAnyRange([[Cd,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},o.prototype.noneOf=function(){var u=fn.apply($n,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return zt(this,Ca)}var d=u.reduce(function(h,p){return h?h.concat([[h[h.length-1][1],p]]):[[Cd,p]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},o.prototype.inAnyRange=function(u,d){var h=this,p=this._cmp,S=this._ascending,E=this._descending,N=this._min,C=this._max;if(u.length===0)return $i(this);if(!u.every(function(G){return G[0]!==void 0&&G[1]!==void 0&&S(G[0],G[1])<=0}))return zt(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",be.InvalidArgument);var O=!d||d.includeLowers!==!1,R=d&&d.includeUppers===!0;function U(G,ue){for(var se=0,oe=G.length;se<oe;++se){var xe=G[se];if(p(ue[0],xe[1])<0&&p(ue[1],xe[0])>0){xe[0]=N(xe[0],ue[0]),xe[1]=C(xe[1],ue[1]);break}}return se===oe&&G.push(ue),G}var L=S;function Q(G,ue){return L(G[0],ue[0])}var k;try{k=u.reduce(U,[]),k.sort(Q)}catch{return zt(this,Ca)}var B=0,q=R?function(G){return S(G,k[B][1])>0}:function(G){return S(G,k[B][1])>=0},$=O?function(G){return E(G,k[B][0])>0}:function(G){return E(G,k[B][0])>=0};function W(G){return!q(G)&&!$(G)}var X=q,P=new this.Collection(this,function(){return Wa(k[0][0],k[k.length-1][1],!O,!R)});return P._ondirectionchange=function(G){G==="next"?(X=q,L=S):(X=$,L=E),k.sort(Q)},P._addAlgorithm(function(G,ue,se){for(var oe=G.key;X(oe);)if(++B,B===k.length)return ue(se),!1;return W(oe)?!0:(h._cmp(oe,k[B][1])===0||h._cmp(oe,k[B][0])===0||ue(function(){L===S?G.continue(k[B][0]):G.continue(k[B][1])}),!1)}),P},o.prototype.startsWithAnyOf=function(){var u=fn.apply($n,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?$i(this):this.inAnyRange(u.map(function(d){return[d,d+Ir]})):zt(this,"startsWithAnyOf() only works with strings")},o}();function Dx(o){return rs(rp.prototype,function(d,h,p){if(this.db=o,this._ctx={table:d,index:h===":id"?null:h,or:p},this._cmp=this._ascending=Pe,this._descending=function(S,E){return Pe(E,S)},this._max=function(S,E){return Pe(S,E)>0?S:E},this._min=function(S,E){return Pe(S,E)<0?S:E},this._IDBKeyRange=o._deps.IDBKeyRange,!this._IDBKeyRange)throw new be.MissingAPI})}function Jt(o){return mn(function(u){return is(u),o(u.target.error),!1})}function is(o){o.stopPropagation&&o.stopPropagation(),o.preventDefault&&o.preventDefault()}var Vo="storagemutated",Dd="x-storagemutated-1",Ja=as(null,Vo),Rx=function(){function o(){}return o.prototype._lock=function(){return Z(!we.global),++this._reculock,this._reculock===1&&!we.global&&(we.lockOwnerFor=this),this},o.prototype._unlock=function(){if(Z(!we.global),--this._reculock===0)for(we.global||(we.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Pr(u[1],u[0])}catch{}}return this},o.prototype._locked=function(){return this._reculock&&we.lockOwnerFor!==this},o.prototype.create=function(u){var d=this;if(!this.mode)return this;var h=this.db.idbdb,p=this.db._state.dbOpenError;if(Z(!this.idbtrans),!u&&!h)switch(p&&p.name){case"DatabaseClosedError":throw new be.DatabaseClosed(p);case"MissingAPIError":throw new be.MissingAPI(p.message,p);default:throw new be.OpenFailed(p)}if(!this.active)throw new be.TransactionInactive;return Z(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):h.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=mn(function(S){is(S),d._reject(u.error)}),u.onabort=mn(function(S){is(S),d.active&&d._reject(new be.Abort(u.error)),d.active=!1,d.on("abort").fire(S)}),u.oncomplete=mn(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&Ja.storagemutated.fire(u.mutatedParts)}),this},o.prototype._promise=function(u,d,h){var p=this;if(u==="readwrite"&&this.mode!=="readwrite")return xn(new be.ReadOnly("Transaction is readonly"));if(!this.active)return xn(new be.TransactionInactive);if(this._locked())return new fe(function(E,N){p._blockedFuncs.push([function(){p._promise(u,d,h).then(E,N)},we])});if(h)return Za(function(){var E=new fe(function(N,C){p._lock();var O=d(N,C,p);O&&O.then&&O.then(N,C)});return E.finally(function(){return p._unlock()}),E._lib=!0,E});var S=new fe(function(E,N){var C=d(E,N,p);C&&C.then&&C.then(E,N)});return S._lib=!0,S},o.prototype._root=function(){return this.parent?this.parent._root():this},o.prototype.waitFor=function(u){var d=this._root(),h=fe.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return h});else{d._waitingFor=h,d._waitingQueue=[];var p=d.idbtrans.objectStore(d.storeNames[0]);(function E(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(p.get(-1/0).onsuccess=E)})()}var S=d._waitingFor;return new fe(function(E,N){h.then(function(C){return d._waitingQueue.push(mn(E.bind(null,C)))},function(C){return d._waitingQueue.push(mn(N.bind(null,C)))}).finally(function(){d._waitingFor===S&&(d._waitingFor=null)})})},o.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new be.Abort))},o.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(g(d,u))return d[u];var h=this.schema[u];if(!h)throw new be.NotFound("Table "+u+" not part of transaction");var p=new this.db.Table(u,h,this);return p.core=this.db.core.table(u),d[u]=p,p},o}();function kx(o){return rs(Rx.prototype,function(d,h,p,S,E){var N=this;d!=="readonly"&&h.forEach(function(C){var O,R=(O=p[C])===null||O===void 0?void 0:O.yProps;R&&(h=h.concat(R.map(function(U){return U.updatesTable})))}),this.db=o,this.mode=d,this.storeNames=h,this.schema=p,this.chromeTransactionDurability=S,this.idbtrans=null,this.on=as(this,"complete","error","abort"),this.parent=E||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(C,O){N._resolve=C,N._reject=O}),this._completion.then(function(){N.active=!1,N.on.complete.fire()},function(C){var O=N.active;return N.active=!1,N.on.error.fire(C),N.parent?N.parent._reject(C):O&&N.idbtrans&&N.idbtrans.abort(),xn(C)})})}function Rd(o,u,d,h,p,S,E,N){return{name:o,keyPath:u,unique:d,multi:h,auto:p,compound:S,src:(d&&!E?"&":"")+(h?"*":"")+(p?"++":"")+ip(u),type:N}}function ip(o){return typeof o=="string"?o:o?"["+[].join.call(o,"+")+"]":""}function kd(o,u,d){return{name:o,primKey:u,indexes:d,mappedClass:null,idxByName:ae(d,function(h){return[h.name,h]})}}function Bx(o){return o.length===1?o[0]:o}var ls=function(o){try{return o.only([[]]),ls=function(){return[[]]},[[]]}catch{return ls=function(){return Ir},Ir}};function Bd(o){return o==null?function(){}:typeof o=="string"?Ux(o):function(u){return me(u,o)}}function Ux(o){var u=o.split(".");return u.length===1?function(d){return d[o]}:function(d){return me(d,o)}}function lp(o){return[].slice.call(o)}var Hx=0;function ss(o){return o==null?":id":typeof o=="string"?o:"[".concat(o.join("+"),"]")}function Lx(o,u,d){function h(L,Q){var k=lp(L.objectStoreNames),B=k.length>0?Q.objectStore(k[0]):{};return{schema:{name:L.name,tables:k.map(function(q){return Q.objectStore(q)}).map(function(q){var $=q.keyPath,W=q.autoIncrement,X=f($),P=$==null,G={},ue={name:q.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:P,compound:X,keyPath:$,autoIncrement:W,unique:!0,extractKey:Bd($)},indexes:lp(q.indexNames).map(function(se){return q.index(se)}).map(function(se){var oe=se.name,xe=se.unique,Le=se.multiEntry,Ee=se.keyPath,Se=f(Ee),Ce={name:oe,compound:Se,keyPath:Ee,unique:xe,multiEntry:Le,extractKey:Bd(Ee)};return G[ss(Ee)]=Ce,Ce}),getIndexByKeyPath:function(se){return G[ss(se)]}};return G[":id"]=ue.primaryKey,$!=null&&(G[ss($)]=ue.primaryKey),ue})},hasGetAll:k.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function p(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Q=L.lower,k=L.upper,B=L.lowerOpen,q=L.upperOpen,$=Q===void 0?k===void 0?null:u.upperBound(k,!!q):k===void 0?u.lowerBound(Q,!!B):u.bound(Q,k,!!B,!!q);return $}function S(L){var Q=L.name;function k($){var W=$.trans,X=$.type,P=$.keys,G=$.values,ue=$.range;return new Promise(function(se,oe){se=mn(se);var xe=W.objectStore(Q),Le=xe.keyPath==null,Ee=X==="put"||X==="add";if(!Ee&&X!=="delete"&&X!=="deleteRange")throw new Error("Invalid operation type: "+X);var Se=(P||G||{length:1}).length;if(P&&G&&P.length!==G.length)throw new Error("Given keys array must have same length as given values array.");if(Se===0)return se({numFailures:0,failures:{},results:[],lastResult:void 0});var Ce,Oe=[],sn=[],ze=0,On=function(Pn){++ze,is(Pn)};if(X==="deleteRange"){if(ue.type===4)return se({numFailures:ze,failures:sn,results:[],lastResult:void 0});ue.type===3?Oe.push(Ce=xe.clear()):Oe.push(Ce=xe.delete(p(ue)))}else{var Lt=Ee?Le?[G,P]:[G,null]:[P,null],it=Lt[0],Qr=Lt[1];if(Ee)for(var Jn=0;Jn<Se;++Jn)Oe.push(Ce=Qr&&Qr[Jn]!==void 0?xe[X](it[Jn],Qr[Jn]):xe[X](it[Jn])),Ce.onerror=On;else for(var Jn=0;Jn<Se;++Jn)Oe.push(Ce=xe[X](it[Jn])),Ce.onerror=On}var $t=function(Pn){var Zr=Pn.target.result;Oe.forEach(function(ea,ru){return ea.error!=null&&(sn[ru]=ea.error)}),se({numFailures:ze,failures:sn,results:X==="delete"?P:Oe.map(function(ea){return ea.result}),lastResult:Zr})};Ce.onerror=function(Pn){On(Pn),$t(Pn)},Ce.onsuccess=$t})}function B($){var W=$.trans,X=$.values,P=$.query,G=$.reverse,ue=$.unique;return new Promise(function(se,oe){se=mn(se);var xe=P.index,Le=P.range,Ee=W.objectStore(Q),Se=xe.isPrimaryKey?Ee:Ee.index(xe.name),Ce=G?ue?"prevunique":"prev":ue?"nextunique":"next",Oe=X||!("openKeyCursor"in Se)?Se.openCursor(p(Le),Ce):Se.openKeyCursor(p(Le),Ce);Oe.onerror=Jt(oe),Oe.onsuccess=mn(function(sn){var ze=Oe.result;if(!ze){se(null);return}ze.___id=++Hx,ze.done=!1;var On=ze.continue.bind(ze),Lt=ze.continuePrimaryKey;Lt&&(Lt=Lt.bind(ze));var it=ze.advance.bind(ze),Qr=function(){throw new Error("Cursor not started")},Jn=function(){throw new Error("Cursor not stopped")};ze.trans=W,ze.stop=ze.continue=ze.continuePrimaryKey=ze.advance=Qr,ze.fail=mn(oe),ze.next=function(){var $t=this,Pn=1;return this.start(function(){return Pn--?$t.continue():$t.stop()}).then(function(){return $t})},ze.start=function($t){var Pn=new Promise(function(ea,ru){ea=mn(ea),Oe.onerror=Jt(ru),ze.fail=ru,ze.stop=function(NS){ze.stop=ze.continue=ze.continuePrimaryKey=ze.advance=Jn,ea(NS)}}),Zr=function(){if(Oe.result)try{$t()}catch(ea){ze.fail(ea)}else ze.done=!0,ze.start=function(){throw new Error("Cursor behind last entry")},ze.stop()};return Oe.onsuccess=mn(function(ea){Oe.onsuccess=Zr,Zr()}),ze.continue=On,ze.continuePrimaryKey=Lt,ze.advance=it,Zr(),Pn},se(ze)},oe)})}function q($,W){return function(X){return new Promise(function(P,G){var ue;P=mn(P);var se=X.trans,oe=X.values,xe=X.limit,Le=X.query,Ee=(ue=X.direction)!==null&&ue!==void 0?ue:"next",Se=xe===1/0?void 0:xe,Ce=Le.index,Oe=Le.range,sn=se.objectStore(Q),ze=Ce.isPrimaryKey?sn:sn.index(Ce.name),On=p(Oe);if(xe===0)return P({result:[]});if(W){var Lt={query:On,count:Se,direction:Ee},it=oe?ze.getAll(Lt):ze.getAllKeys(Lt);it.onsuccess=function(Pn){return P({result:Pn.target.result})},it.onerror=Jt(G)}else if($&&Ee==="next"){var it=oe?ze.getAll(On,Se):ze.getAllKeys(On,Se);it.onsuccess=function(Zr){return P({result:Zr.target.result})},it.onerror=Jt(G)}else{var Qr=0,Jn=oe||!("openKeyCursor"in ze)?ze.openCursor(On,Ee):ze.openKeyCursor(On,Ee),$t=[];Jn.onsuccess=function(){var Pn=Jn.result;if(!Pn)return P({result:$t});if($t.push(oe?Pn.value:Pn.primaryKey),++Qr===xe)return P({result:$t});Pn.continue()},Jn.onerror=Jt(G)}})}}return{name:Q,schema:L,mutate:k,getMany:function($){var W=$.trans,X=$.keys;return new Promise(function(P,G){P=mn(P);for(var ue=W.objectStore(Q),se=X.length,oe=new Array(se),xe=0,Le=0,Ee,Se=function(ze){var On=ze.target;(oe[On._pos]=On.result)!=null,++Le===xe&&P(oe)},Ce=Jt(G),Oe=0;Oe<se;++Oe){var sn=X[Oe];sn!=null&&(Ee=ue.get(X[Oe]),Ee._pos=Oe,Ee.onsuccess=Se,Ee.onerror=Ce,++xe)}xe===0&&P(oe)})},get:function($){var W=$.trans,X=$.key;return new Promise(function(P,G){P=mn(P);var ue=W.objectStore(Q),se=ue.get(X);se.onsuccess=function(oe){return P(oe.target.result)},se.onerror=Jt(G)})},query:q(C,O),openCursor:B,count:function($){var W=$.query,X=$.trans,P=W.index,G=W.range;return new Promise(function(ue,se){var oe=X.objectStore(Q),xe=P.isPrimaryKey?oe:oe.index(P.name),Le=p(G),Ee=Le?xe.count(Le):xe.count();Ee.onsuccess=mn(function(Se){return ue(Se.target.result)}),Ee.onerror=Jt(se)})}}}var E=h(o,d),N=E.schema,C=E.hasGetAll,O=E.hasIdb3Features,R=N.tables.map(function(L){return S(L)}),U={};return R.forEach(function(L){return U[L.name]=L}),{stack:"dbcore",transaction:o.transaction.bind(o),table:function(L){var Q=U[L];if(!Q)throw new Error("Table '".concat(L,"' not found"));return U[L]},MIN_KEY:-1/0,MAX_KEY:ls(u),schema:N}}function $x(o,u){return u.reduce(function(d,h){var p=h.create;return r(r({},d),p(d))},o)}function qx(o,u,d,h){var p=d.IDBKeyRange;d.indexedDB;var S=$x(Lx(u,p,h),o.dbcore);return{dbcore:S}}function Go(o,u){var d=u.db,h=qx(o._middlewares,d,o._deps,u);o.core=h.dbcore,o.tables.forEach(function(p){var S=p.name;o.core.schema.tables.some(function(E){return E.name===S})&&(p.core=o.core.table(S),o[S]instanceof o.Table&&(o[S].core=p.core))})}function Qo(o,u,d,h){d.forEach(function(p){var S=h[p];u.forEach(function(E){var N=z(E,p);(!N||"value"in N&&N.value===void 0)&&(E===o.Transaction.prototype||E instanceof o.Transaction?_(E,p,{get:function(){return this.table(p)},set:function(C){x(this,p,{value:C,writable:!0,configurable:!0,enumerable:!0})}}):E[p]=new o.Table(p,S))})})}function Ud(o,u){u.forEach(function(d){for(var h in d)d[h]instanceof o.Table&&delete d[h]})}function Yx(o,u){return o._cfg.version-u._cfg.version}function Px(o,u,d,h){var p=o._dbSchema;d.objectStoreNames.contains("$meta")&&!p.$meta&&(p.$meta=kd("$meta",op("")[0],[]),o._storeNames.push("$meta"));var S=o._createTransaction("readwrite",o._storeNames,p);S.create(d),S._completion.catch(h);var E=S._reject.bind(S),N=we.transless||we;Za(function(){if(we.trans=S,we.transless=N,u===0)c(p).forEach(function(C){Ld(d,C,p[C].primKey,p[C].indexes)}),Go(o,d),fe.follow(function(){return o.on.populate.fire(S)}).catch(E);else return Go(o,d),Kx(o,S,u).then(function(C){return Vx(o,C,S,d)}).catch(E)})}function Ix(o,u){sp(o._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=Xo(o,o.idbdb,u);Fo(o,o._dbSchema,u);for(var h=Hd(d,o._dbSchema),p=function(O){if(O.change.length||O.recreate)return console.warn("Unable to patch indexes of table ".concat(O.name," because it has changes on the type of index or primary key.")),{value:void 0};var R=u.objectStore(O.name);O.add.forEach(function(U){Te&&console.debug("Dexie upgrade patch: Creating missing index ".concat(O.name,".").concat(U.src)),Zo(R,U)})},S=0,E=h.change;S<E.length;S++){var N=E[S],C=p(N);if(typeof C=="object")return C.value}}function Kx(o,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(h){return h??d}):fe.resolve(d)}function Vx(o,u,d,h){var p=[],S=o._versions,E=o._dbSchema=Xo(o,o.idbdb,h),N=S.filter(function(O){return O._cfg.version>=u});if(N.length===0)return fe.resolve();N.forEach(function(O){p.push(function(){var R=E,U=O._cfg.dbschema;Fo(o,R,h),Fo(o,U,h),E=o._dbSchema=U;var L=Hd(R,U);L.add.forEach(function(W){Ld(h,W[0],W[1].primKey,W[1].indexes)}),L.change.forEach(function(W){if(W.recreate)throw new be.Upgrade("Not yet support for changing primary key");var X=h.objectStore(W.name);W.add.forEach(function(P){return Zo(X,P)}),W.change.forEach(function(P){X.deleteIndex(P.name),Zo(X,P)}),W.del.forEach(function(P){return X.deleteIndex(P)})});var Q=O._cfg.contentUpgrade;if(Q&&O._cfg.version>u){Go(o,h),d._memoizedTables={};var k=ln(U);L.del.forEach(function(W){k[W]=R[W]}),Ud(o,[o.Transaction.prototype]),Qo(o,[o.Transaction.prototype],c(k),k),d.schema=k;var B=at(Q);B&&Hi();var q,$=fe.follow(function(){if(q=Q(d),q&&B){var W=Xa.bind(null,null);q.then(W,W)}});return q&&typeof q.then=="function"?fe.resolve(q):$.then(function(){return q})}}),p.push(function(R){var U=O._cfg.dbschema;Gx(U,R),Ud(o,[o.Transaction.prototype]),Qo(o,[o.Transaction.prototype],o._storeNames,o._dbSchema),d.schema=o._dbSchema}),p.push(function(R){o.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(o.idbdb.version/10)===O._cfg.version?(o.idbdb.deleteObjectStore("$meta"),delete o._dbSchema.$meta,o._storeNames=o._storeNames.filter(function(U){return U!=="$meta"})):R.objectStore("$meta").put(O._cfg.version,"version"))})});function C(){return p.length?fe.resolve(p.shift()(d.idbtrans)).then(C):fe.resolve()}return C().then(function(){sp(E,h)})}function Hd(o,u){var d={del:[],add:[],change:[]},h;for(h in o)u[h]||d.del.push(h);for(h in u){var p=o[h],S=u[h];if(!p)d.add.push([h,S]);else{var E={name:h,def:S,recreate:!1,del:[],add:[],change:[]};if(""+(p.primKey.keyPath||"")!=""+(S.primKey.keyPath||"")||p.primKey.auto!==S.primKey.auto)E.recreate=!0,d.change.push(E);else{var N=p.idxByName,C=S.idxByName,O=void 0;for(O in N)C[O]||E.del.push(O);for(O in C){var R=N[O],U=C[O];R?R.src!==U.src&&E.change.push(U):E.add.push(U)}(E.del.length>0||E.add.length>0||E.change.length>0)&&d.change.push(E)}}}return d}function Ld(o,u,d,h){var p=o.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return h.forEach(function(S){return Zo(p,S)}),p}function sp(o,u){c(o).forEach(function(d){u.db.objectStoreNames.contains(d)||(Te&&console.debug("Dexie: Creating missing table",d),Ld(u,d,o[d].primKey,o[d].indexes))})}function Gx(o,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return o[d]==null&&u.db.deleteObjectStore(d)})}function Zo(o,u){o.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function Xo(o,u,d){var h={},p=D(u.objectStoreNames,0);return p.forEach(function(S){for(var E=d.objectStore(S),N=E.keyPath,C=Rd(ip(N),N||"",!0,!1,!!E.autoIncrement,N&&typeof N!="string",!0),O=[],R=0;R<E.indexNames.length;++R){var U=E.index(E.indexNames[R]);N=U.keyPath;var L=Rd(U.name,N,!!U.unique,!!U.multiEntry,!1,N&&typeof N!="string",!1);O.push(L)}h[S]=kd(S,C,O)}),h}function Qx(o,u,d){o.verno=u.version/10;var h=o._dbSchema=Xo(o,u,d);o._storeNames=D(u.objectStoreNames,0),Qo(o,[o._allTables],c(h),h)}function Zx(o,u){var d=Xo(o,o.idbdb,u),h=Hd(d,o._dbSchema);return!(h.add.length||h.change.some(function(p){return p.add.length||p.change.length}))}function Fo(o,u,d){for(var h=d.db.objectStoreNames,p=0;p<h.length;++p){var S=h[p],E=d.objectStore(S);o._hasGetAll="getAll"in E;for(var N=0;N<E.indexNames.length;++N){var C=E.indexNames[N],O=E.index(C).keyPath,R=typeof O=="string"?O:"["+D(O).join("+")+"]";if(u[S]){var U=u[S].idxByName[R];U&&(U.name=C,delete u[S].idxByName[R],u[S].idxByName[C]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&s.WorkerGlobalScope&&s instanceof s.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(o._hasGetAll=!1)}function op(o){return o.split(",").map(function(u,d){var h,p=u.split(":"),S=(h=p[1])===null||h===void 0?void 0:h.trim();u=p[0].trim();var E=u.replace(/([&*]|\+\+)/g,""),N=/^\[/.test(E)?E.match(/^\[(.*)\]$/)[1].split("+"):E;return Rd(E,N||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),f(N),d===0,S)})}var Xx=function(){function o(){}return o.prototype._createTableSchema=function(u,d,h){return kd(u,d,h)},o.prototype._parseIndexSyntax=function(u){return op(u)},o.prototype._parseStoresSpec=function(u,d){var h=this;c(u).forEach(function(p){if(u[p]!==null){var S=h._parseIndexSyntax(u[p]),E=S.shift();if(!E)throw new be.Schema("Invalid schema for table "+p+": "+u[p]);if(E.unique=!0,E.multi)throw new be.Schema("Primary key cannot be multiEntry*");S.forEach(function(C){if(C.auto)throw new be.Schema("Only primary key can be marked as autoIncrement (++)");if(!C.keyPath)throw new be.Schema("Index must have a name and cannot be an empty string")});var N=h._createTableSchema(p,E,S);d[p]=N}})},o.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?m(this._cfg.storesSource,u):u;var h=d._versions,p={},S={};return h.forEach(function(E){m(p,E._cfg.storesSource),S=E._cfg.dbschema={},E._parseStoresSpec(p,S)}),d._dbSchema=S,Ud(d,[d._allTables,d,d.Transaction.prototype]),Qo(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],c(S),S),d._storeNames=c(S),this},o.prototype.upgrade=function(u){return this._cfg.contentUpgrade=le(this._cfg.contentUpgrade||Ye,u),this},o}();function Fx(o){return rs(Xx.prototype,function(d){this.db=o,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var os=Wx();function Wx(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var o=new Set,u=new FinalizationRegistry(function(E){o.delete(E)}),d=function(){return Array.from(o).map(function(E){return E.deref()}).filter(function(E){return E!==void 0})},h=function(E){var N=new WeakRef(E._novip);if(o.add(N),u.register(E._novip,N,N),o.size>E._options.maxConnections){var C=o.values().next().value;o.delete(C),u.unregister(C)}},p=function(E){if(E)for(var N=o.values(),C=N.next();!C.done;){var O=C.value;if(O.deref()===E._novip){o.delete(O),u.unregister(O);return}C=N.next()}};return{toArray:d,add:h,remove:p}}else{var S=[],d=function(){return S},h=function(O){S.push(O._novip)},p=function(O){if(O){var R=S.indexOf(O._novip);R!==-1&&S.splice(R,1)}};return{toArray:d,add:h,remove:p}}}function $d(o,u){var d=o._dbNamesDB;return d||(d=o._dbNamesDB=new _a($o,{addons:[],indexedDB:o,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function qd(o){return o&&typeof o.databases=="function"}function Jx(o){var u=o.indexedDB,d=o.IDBKeyRange;return qd(u)?Promise.resolve(u.databases()).then(function(h){return h.map(function(p){return p.name}).filter(function(p){return p!==$o})}):$d(u,d).toCollection().primaryKeys()}function eS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!qd(d)&&u!==$o&&$d(d,h).put({name:u}).catch(Ye)}function nS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!qd(d)&&u!==$o&&$d(d,h).delete(u).catch(Ye)}function Yd(o){return Za(function(){return we.letThrough=!0,o()})}function tS(){var o=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!o||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var h=function(){return indexedDB.databases().finally(d)};u=setInterval(h,100),h()}).finally(function(){return clearInterval(u)})}var Pd;function Id(o){return!("from"in o)}var Wn=function(o,u){if(this)m(this,arguments.length?{d:1,from:o,to:arguments.length>1?u:o}:{d:0});else{var d=new Wn;return o&&"d"in o&&m(d,o),d}};w(Wn.prototype,(Pd={add:function(o){return cs(this,o),this},addKey:function(o){return us(this,o,o),this},addKeys:function(o){var u=this;return o.forEach(function(d){return us(u,d,d)}),this},hasKey:function(o){var u=Wo(this).next(o).value;return u&&Pe(u.from,o)<=0&&Pe(u.to,o)>=0}},Pd[Ie]=function(){return Wo(this)},Pd));function us(o,u,d){var h=Pe(u,d);if(!isNaN(h)){if(h>0)throw RangeError();if(Id(o))return m(o,{from:u,to:d,d:1});var p=o.l,S=o.r;if(Pe(d,o.from)<0)return p?us(p,u,d):o.l={from:u,to:d,d:1,l:null,r:null},cp(o);if(Pe(u,o.to)>0)return S?us(S,u,d):o.r={from:u,to:d,d:1,l:null,r:null},cp(o);Pe(u,o.from)<0&&(o.from=u,o.l=null,o.d=S?S.d+1:1),Pe(d,o.to)>0&&(o.to=d,o.r=null,o.d=o.l?o.l.d+1:1);var E=!o.r;p&&!o.l&&cs(o,p),S&&E&&cs(o,S)}}function cs(o,u){function d(h,p){var S=p.from,E=p.to,N=p.l,C=p.r;us(h,S,E),N&&d(h,N),C&&d(h,C)}Id(u)||d(o,u)}function up(o,u){var d=Wo(u),h=d.next();if(h.done)return!1;for(var p=h.value,S=Wo(o),E=S.next(p.from),N=E.value;!h.done&&!E.done;){if(Pe(N.from,p.to)<=0&&Pe(N.to,p.from)>=0)return!0;Pe(p.from,N.from)<0?p=(h=d.next(N.from)).value:N=(E=S.next(p.from)).value}return!1}function Wo(o){var u=Id(o)?null:{s:0,n:o};return{next:function(d){for(var h=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,h)for(;u.n.l&&Pe(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!h||Pe(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function cp(o){var u,d,h=(((u=o.r)===null||u===void 0?void 0:u.d)||0)-(((d=o.l)===null||d===void 0?void 0:d.d)||0),p=h>1?"r":h<-1?"l":"";if(p){var S=p==="r"?"l":"r",E=r({},o),N=o[p];o.from=N.from,o.to=N.to,o[p]=N[p],E[p]=N[S],o[S]=E,E.d=dp(E)}o.d=dp(o)}function dp(o){var u=o.r,d=o.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function Jo(o,u){return c(u).forEach(function(d){o[d]?cs(o[d],u[d]):o[d]=he(u[d])}),o}function Kd(o,u){return o.all||u.all||Object.keys(o).some(function(d){return u[d]&&up(u[d],o[d])})}var Vr={},Vd={},Gd=!1;function eu(o,u){Jo(Vd,o),Gd||(Gd=!0,setTimeout(function(){Gd=!1;var d=Vd;Vd={},Qd(d,!1)},0))}function Qd(o,u){u===void 0&&(u=!1);var d=new Set;if(o.all)for(var h=0,p=Object.values(Vr);h<p.length;h++){var S=p[h];fp(S,o,d,u)}else for(var E in o){var N=/^idb\:\/\/(.*)\/(.*)\//.exec(E);if(N){var C=N[1],O=N[2],S=Vr["idb://".concat(C,"/").concat(O)];S&&fp(S,o,d,u)}}d.forEach(function(R){return R()})}function fp(o,u,d,h){for(var p=[],S=0,E=Object.entries(o.queries.query);S<E.length;S++){for(var N=E[S],C=N[0],O=N[1],R=[],U=0,L=O;U<L.length;U++){var Q=L[U];Kd(u,Q.obsSet)?Q.subscribers.forEach(function($){return d.add($)}):h&&R.push(Q)}h&&p.push([C,R])}if(h)for(var k=0,B=p;k<B.length;k++){var q=B[k],C=q[0],R=q[1];o.queries.query[C]=R}}function aS(o){var u=o._state,d=o._deps.indexedDB;if(u.isBeingOpened||o.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?xn(u.dbOpenError):o});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var h=u.openCanceller,p=Math.round(o.verno*10),S=!1;function E(){if(u.openCanceller!==h)throw new be.DatabaseClosed("db.open() was cancelled")}var N=u.dbReadyResolve,C=null,O=!1,R=function(){return new fe(function(L,Q){if(E(),!d)throw new be.MissingAPI;var k=o.name,B=u.autoSchema||!p?d.open(k):d.open(k,p);if(!B)throw new be.MissingAPI;B.onerror=Jt(Q),B.onblocked=mn(o._fireOnBlocked),B.onupgradeneeded=mn(function(q){if(C=B.transaction,u.autoSchema&&!o._options.allowEmptyDB){B.onerror=is,C.abort(),B.result.close();var $=d.deleteDatabase(k);$.onsuccess=$.onerror=mn(function(){Q(new be.NoSuchDatabase("Database ".concat(k," doesnt exist")))})}else{C.onerror=Jt(Q);var W=q.oldVersion>Math.pow(2,62)?0:q.oldVersion;O=W<1,o.idbdb=B.result,S&&Ix(o,C),Px(o,W/10,C,Q)}},Q),B.onsuccess=mn(function(){C=null;var q=o.idbdb=B.result,$=D(q.objectStoreNames);if($.length>0)try{var W=q.transaction(Bx($),"readonly");if(u.autoSchema)Qx(o,q,W);else if(Fo(o,o._dbSchema,W),!Zx(o,W)&&!S)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),q.close(),p=q.version+1,S=!0,L(R());Go(o,W)}catch{}os.add(o),q.onversionchange=mn(function(X){u.vcFired=!0,o.on("versionchange").fire(X)}),q.onclose=mn(function(){o.close({disableAutoOpen:!1})}),O&&eS(o._deps,k),L()},Q)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),R();break;case"VersionError":if(p>0)return p=0,R();break}return fe.reject(L)})},U=typeof navigator<"u"&&!!d&&d===s.indexedDB;return fe.race([h,(U?tS():fe.resolve()).then(R)]).then(function(){return E(),u.onReadyBeingFired=[],fe.resolve(Yd(function(){return o.on.ready.fire(o.vip)})).then(function L(){if(u.onReadyBeingFired.length>0){var Q=u.onReadyBeingFired.reduce(le,Ye);return u.onReadyBeingFired=[],fe.resolve(Yd(function(){return Q(o.vip)})).then(L)}})}).finally(function(){u.openCanceller===h&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(L){u.dbOpenError=L;try{C&&C.abort()}catch{}return h===u.openCanceller&&o._close(),xn(L)}).finally(function(){u.openComplete=!0,N()}).then(function(){if(O){var L={};o.tables.forEach(function(Q){Q.schema.indexes.forEach(function(k){k.name&&(L["idb://".concat(o.name,"/").concat(Q.name,"/").concat(k.name)]=new Wn(-1/0,[[[]]]))}),L["idb://".concat(o.name,"/").concat(Q.name,"/")]=L["idb://".concat(o.name,"/").concat(Q.name,"/:dels")]=new Wn(-1/0,[[[]]])}),Ja(Vo).fire(L),Qd(L,!0)}return o})}function Zd(o){var u=function(E){return o.next(E)},d=function(E){return o.throw(E)},h=S(u),p=S(d);function S(E){return function(N){var C=E(N),O=C.value;return C.done?O:!O||typeof O.then!="function"?f(O)?Promise.all(O).then(h,p):h(O):O.then(h,p)}}return S(u)()}function rS(o,u,d){var h=arguments.length;if(h<2)throw new be.InvalidArgument("Too few arguments");for(var p=new Array(h-1);--h;)p[h-1]=arguments[h];d=p.pop();var S=en(p);return[o,S,d]}function hp(o,u,d,h,p){return fe.resolve().then(function(){var S=we.transless||we,E=o._createTransaction(u,d,o._dbSchema,h);E.explicit=!0;var N={trans:E,transless:S};if(h)E.idbtrans=h.idbtrans;else try{E.create(),E.idbtrans._explicit=!0,o._state.PR1398_maxLoop=3}catch(U){return U.name===hn.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return hp(o,u,d,null,p)})):xn(U)}var C=at(p);C&&Hi();var O,R=fe.follow(function(){if(O=p.call(E,E),O)if(C){var U=Xa.bind(null,null);O.then(U,U)}else typeof O.next=="function"&&typeof O.throw=="function"&&(O=Zd(O))},N);return(O&&typeof O.then=="function"?fe.resolve(O).then(function(U){return E.active?U:xn(new be.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):R.then(function(){return O})).then(function(U){return h&&E._resolve(),E._completion.then(function(){return U})}).catch(function(U){return E._reject(U),xn(U)})})}function nu(o,u,d){for(var h=f(o)?o.slice():[o],p=0;p<d;++p)h.push(u);return h}function iS(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema,p=Object.create(null),S=[];function E(B,q,$){var W=ss(B),X=p[W]=p[W]||[],P=B==null?0:typeof B=="string"?1:B.length,G=q>0,ue=r(r({},$),{name:G?"".concat(W,"(virtual-from:").concat($.name,")"):$.name,lowLevelIndex:$,isVirtual:G,keyTail:q,keyLength:P,extractKey:Bd(B),unique:!G&&$.unique});if(X.push(ue),ue.isPrimaryKey||S.push(ue),P>1){var se=P===2?B[0]:B.slice(0,P-1);E(se,q+1,$)}return X.sort(function(oe,xe){return oe.keyTail-xe.keyTail}),ue}var N=E(h.primaryKey.keyPath,0,h.primaryKey);p[":id"]=[N];for(var C=0,O=h.indexes;C<O.length;C++){var R=O[C];E(R.keyPath,0,R)}function U(B){var q=p[ss(B)];return q&&q[0]}function L(B,q){return{type:B.type===1?2:B.type,lower:nu(B.lower,B.lowerOpen?o.MAX_KEY:o.MIN_KEY,q),lowerOpen:!0,upper:nu(B.upper,B.upperOpen?o.MIN_KEY:o.MAX_KEY,q),upperOpen:!0}}function Q(B){var q=B.query.index;return q.isVirtual?r(r({},B),{query:{index:q.lowLevelIndex,range:L(B.query.range,q.keyTail)}}):B}var k=r(r({},d),{schema:r(r({},h),{primaryKey:N,indexes:S,getIndexByKeyPath:U}),count:function(B){return d.count(Q(B))},query:function(B){return d.query(Q(B))},openCursor:function(B){var q=B.query.index,$=q.keyTail,W=q.isVirtual,X=q.keyLength;if(!W)return d.openCursor(B);function P(G){function ue(oe){oe!=null?G.continue(nu(oe,B.reverse?o.MAX_KEY:o.MIN_KEY,$)):B.unique?G.continue(G.key.slice(0,X).concat(B.reverse?o.MIN_KEY:o.MAX_KEY,$)):G.continue()}var se=Object.create(G,{continue:{value:ue},continuePrimaryKey:{value:function(oe,xe){G.continuePrimaryKey(nu(oe,o.MAX_KEY,$),xe)}},primaryKey:{get:function(){return G.primaryKey}},key:{get:function(){var oe=G.key;return X===1?oe[0]:oe.slice(0,X)}},value:{get:function(){return G.value}}});return se}return d.openCursor(Q(B)).then(function(G){return G&&P(G)})}});return k}})}var lS={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:iS};function Xd(o,u,d,h){return d=d||{},h=h||"",c(o).forEach(function(p){if(!g(u,p))d[h+p]=void 0;else{var S=o[p],E=u[p];if(typeof S=="object"&&typeof E=="object"&&S&&E){var N=ge(S),C=ge(E);N!==C?d[h+p]=u[p]:N==="Object"?Xd(S,E,d,h+p+"."):S!==E&&(d[h+p]=u[p])}else S!==E&&(d[h+p]=u[p])}}),c(u).forEach(function(p){g(o,p)||(d[h+p]=u[p])}),d}function Fd(o,u){return u.type==="delete"?u.keys:u.keys||u.values.map(o.extractKey)}var sS={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema.primaryKey,p=r(r({},d),{mutate:function(S){var E=we.trans,N=E.table(u).hook,C=N.deleting,O=N.creating,R=N.updating;switch(S.type){case"add":if(O.fire===Ye)break;return E._promise("readwrite",function(){return U(S)},!0);case"put":if(O.fire===Ye&&R.fire===Ye)break;return E._promise("readwrite",function(){return U(S)},!0);case"delete":if(C.fire===Ye)break;return E._promise("readwrite",function(){return U(S)},!0);case"deleteRange":if(C.fire===Ye)break;return E._promise("readwrite",function(){return L(S)},!0)}return d.mutate(S);function U(k){var B=we.trans,q=k.keys||Fd(h,k);if(!q)throw new Error("Keys missing");return k=k.type==="add"||k.type==="put"?r(r({},k),{keys:q}):r({},k),k.type!=="delete"&&(k.values=i([],k.values)),k.keys&&(k.keys=i([],k.keys)),oS(d,k,q).then(function($){var W=q.map(function(X,P){var G=$[P],ue={onerror:null,onsuccess:null};if(k.type==="delete")C.fire.call(ue,X,G,B);else if(k.type==="add"||G===void 0){var se=O.fire.call(ue,X,k.values[P],B);X==null&&se!=null&&(X=se,k.keys[P]=X,h.outbound||ce(k.values[P],h.keyPath,X))}else{var oe=Xd(G,k.values[P]),xe=R.fire.call(ue,oe,X,G,B);if(xe){var Le=k.values[P];Object.keys(xe).forEach(function(Ee){g(Le,Ee)?Le[Ee]=xe[Ee]:ce(Le,Ee,xe[Ee])})}}return ue});return d.mutate(k).then(function(X){for(var P=X.failures,G=X.results,ue=X.numFailures,se=X.lastResult,oe=0;oe<q.length;++oe){var xe=G?G[oe]:q[oe],Le=W[oe];xe==null?Le.onerror&&Le.onerror(P[oe]):Le.onsuccess&&Le.onsuccess(k.type==="put"&&$[oe]?k.values[oe]:xe)}return{failures:P,results:G,numFailures:ue,lastResult:se}}).catch(function(X){return W.forEach(function(P){return P.onerror&&P.onerror(X)}),Promise.reject(X)})})}function L(k){return Q(k.trans,k.range,1e4)}function Q(k,B,q){return d.query({trans:k,values:!1,query:{index:h,range:B},limit:q}).then(function($){var W=$.result;return U({type:"delete",keys:W,trans:k}).then(function(X){return X.numFailures>0?Promise.reject(X.failures[0]):W.length<q?{failures:[],numFailures:0,lastResult:void 0}:Q(k,r(r({},B),{lower:W[W.length-1],lowerOpen:!0}),q)})})}}});return p}})}};function oS(o,u,d){return u.type==="add"?Promise.resolve([]):o.getMany({trans:u.trans,keys:d,cache:"immutable"})}function mp(o,u,d){try{if(!u||u.keys.length<o.length)return null;for(var h=[],p=0,S=0;p<u.keys.length&&S<o.length;++p)Pe(u.keys[p],o[S])===0&&(h.push(d?de(u.values[p]):u.values[p]),++S);return h.length===o.length?h:null}catch{return null}}var uS={stack:"dbcore",level:-1,create:function(o){return{table:function(u){var d=o.table(u);return r(r({},d),{getMany:function(h){if(!h.cache)return d.getMany(h);var p=mp(h.keys,h.trans._cache,h.cache==="clone");return p?fe.resolve(p):d.getMany(h).then(function(S){return h.trans._cache={keys:h.keys,values:h.cache==="clone"?de(S):S},S})},mutate:function(h){return h.type!=="add"&&(h.trans._cache=null),d.mutate(h)}})}}}};function pp(o,u){return o.trans.mode==="readonly"&&!!o.subscr&&!o.trans.explicit&&o.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function vp(o,u){switch(o){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var cS={stack:"dbcore",level:0,name:"Observability",create:function(o){var u=o.schema.name,d=new Wn(o.MIN_KEY,o.MAX_KEY);return r(r({},o),{transaction:function(h,p,S){if(we.subscr&&p!=="readonly")throw new be.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(we.querier));return o.transaction(h,p,S)},table:function(h){var p=o.table(h),S=p.schema,E=S.primaryKey,N=S.indexes,C=E.extractKey,O=E.outbound,R=E.autoIncrement&&N.filter(function(k){return k.compound&&k.keyPath.includes(E.keyPath)}),U=r(r({},p),{mutate:function(k){var B,q,$=k.trans,W=k.mutatedParts||(k.mutatedParts={}),X=function(Ce){var Oe="idb://".concat(u,"/").concat(h,"/").concat(Ce);return W[Oe]||(W[Oe]=new Wn)},P=X(""),G=X(":dels"),ue=k.type,se=k.type==="deleteRange"?[k.range]:k.type==="delete"?[k.keys]:k.values.length<50?[Fd(E,k).filter(function(Ce){return Ce!=null}),k.values]:[],oe=se[0],xe=se[1],Le=k.trans._cache;if(f(oe)){P.addKeys(oe);var Ee=ue==="delete"||oe.length===xe.length?mp(oe,Le):null;Ee||G.addKeys(oe),(Ee||xe)&&dS(X,S,Ee,xe)}else if(oe){var Se={from:(B=oe.lower)!==null&&B!==void 0?B:o.MIN_KEY,to:(q=oe.upper)!==null&&q!==void 0?q:o.MAX_KEY};G.add(Se),P.add(Se)}else P.add(d),G.add(d),S.indexes.forEach(function(Ce){return X(Ce.name).add(d)});return p.mutate(k).then(function(Ce){return oe&&(k.type==="add"||k.type==="put")&&(P.addKeys(Ce.results),R&&R.forEach(function(Oe){for(var sn=k.values.map(function(it){return Oe.extractKey(it)}),ze=Oe.keyPath.findIndex(function(it){return it===E.keyPath}),On=0,Lt=Ce.results.length;On<Lt;++On)sn[On][ze]=Ce.results[On];X(Oe.name).addKeys(sn)})),$.mutatedParts=Jo($.mutatedParts||{},W),Ce})}}),L=function(k){var B,q,$=k.query,W=$.index,X=$.range;return[W,new Wn((B=X.lower)!==null&&B!==void 0?B:o.MIN_KEY,(q=X.upper)!==null&&q!==void 0?q:o.MAX_KEY)]},Q={get:function(k){return[E,new Wn(k.key)]},getMany:function(k){return[E,new Wn().addKeys(k.keys)]},count:L,query:L,openCursor:L};return c(Q).forEach(function(k){U[k]=function(B){var q=we.subscr,$=!!q,W=pp(we,p)&&vp(k,B),X=W?B.obsSet={}:q;if($){var P=function(Ee){var Se="idb://".concat(u,"/").concat(h,"/").concat(Ee);return X[Se]||(X[Se]=new Wn)},G=P(""),ue=P(":dels"),se=Q[k](B),oe=se[0],xe=se[1];if(k==="query"&&oe.isPrimaryKey&&!B.values?ue.add(xe):P(oe.name||"").add(xe),!oe.isPrimaryKey)if(k==="count")ue.add(d);else{var Le=k==="query"&&O&&B.values&&p.query(r(r({},B),{values:!1}));return p[k].apply(this,arguments).then(function(Ee){if(k==="query"){if(O&&B.values)return Le.then(function(sn){var ze=sn.result;return G.addKeys(ze),Ee});var Se=B.values?Ee.result.map(C):Ee.result;B.values?G.addKeys(Se):ue.addKeys(Se)}else if(k==="openCursor"){var Ce=Ee,Oe=B.values;return Ce&&Object.create(Ce,{key:{get:function(){return ue.addKey(Ce.primaryKey),Ce.key}},primaryKey:{get:function(){var sn=Ce.primaryKey;return ue.addKey(sn),sn}},value:{get:function(){return Oe&&G.addKey(Ce.primaryKey),Ce.value}}})}return Ee})}}return p[k].apply(this,arguments)}}),U}})}};function dS(o,u,d,h){function p(S){var E=o(S.name||"");function N(O){return O!=null?S.extractKey(O):null}var C=function(O){return S.multiEntry&&f(O)?O.forEach(function(R){return E.addKey(R)}):E.addKey(O)};(d||h).forEach(function(O,R){var U=d&&N(d[R]),L=h&&N(h[R]);Pe(U,L)!==0&&(U!=null&&C(U),L!=null&&C(L))})}u.indexes.forEach(p)}function yp(o,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var h=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===h)return null;var p=r({},u);return f(p.keys)&&(p.keys=p.keys.filter(function(S,E){return!(E in d.failures)})),"values"in p&&f(p.values)&&(p.values=p.values.filter(function(S,E){return!(E in d.failures)})),p}function fS(o,u){return u.lower===void 0?!0:u.lowerOpen?Pe(o,u.lower)>0:Pe(o,u.lower)>=0}function hS(o,u){return u.upper===void 0?!0:u.upperOpen?Pe(o,u.upper)<0:Pe(o,u.upper)<=0}function Wd(o,u){return fS(o,u)&&hS(o,u)}function gp(o,u,d,h,p,S){if(!d||d.length===0)return o;var E=u.query.index,N=E.multiEntry,C=u.query.range,O=h.schema.primaryKey,R=O.extractKey,U=E.extractKey,L=(E.lowLevelIndex||E).extractKey,Q=d.reduce(function(B,q){var $=B,W=[];if(q.type==="add"||q.type==="put")for(var X=new Wn,P=q.values.length-1;P>=0;--P){var G=q.values[P],ue=R(G);if(!X.hasKey(ue)){var se=U(G);(N&&f(se)?se.some(function(Se){return Wd(Se,C)}):Wd(se,C))&&(X.addKey(ue),W.push(G))}}switch(q.type){case"add":{var oe=new Wn().addKeys(u.values?B.map(function(Se){return R(Se)}):B);$=B.concat(u.values?W.filter(function(Se){var Ce=R(Se);return oe.hasKey(Ce)?!1:(oe.addKey(Ce),!0)}):W.map(function(Se){return R(Se)}).filter(function(Se){return oe.hasKey(Se)?!1:(oe.addKey(Se),!0)}));break}case"put":{var xe=new Wn().addKeys(q.values.map(function(Se){return R(Se)}));$=B.filter(function(Se){return!xe.hasKey(u.values?R(Se):Se)}).concat(u.values?W:W.map(function(Se){return R(Se)}));break}case"delete":var Le=new Wn().addKeys(q.keys);$=B.filter(function(Se){return!Le.hasKey(u.values?R(Se):Se)});break;case"deleteRange":var Ee=q.range;$=B.filter(function(Se){return!Wd(R(Se),Ee)});break}return $},o);if(Q===o)return o;var k=function(B,q){return Pe(L(B),L(q))||Pe(R(B),R(q))};return Q.sort(u.direction==="prev"||u.direction==="prevunique"?function(B,q){return k(q,B)}:k),u.limit&&u.limit<1/0&&(Q.length>u.limit?Q.length=u.limit:o.length===u.limit&&Q.length<u.limit&&(p.dirty=!0)),S?Object.freeze(Q):Q}function bp(o,u){return Pe(o.lower,u.lower)===0&&Pe(o.upper,u.upper)===0&&!!o.lowerOpen==!!u.lowerOpen&&!!o.upperOpen==!!u.upperOpen}function mS(o,u,d,h){if(o===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var p=Pe(o,u);if(p===0){if(d&&h)return 0;if(d)return 1;if(h)return-1}return p}function pS(o,u,d,h){if(o===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var p=Pe(o,u);if(p===0){if(d&&h)return 0;if(d)return-1;if(h)return 1}return p}function vS(o,u){return mS(o.lower,u.lower,o.lowerOpen,u.lowerOpen)<=0&&pS(o.upper,u.upper,o.upperOpen,u.upperOpen)>=0}function yS(o,u,d,h){var p,S=Vr["idb://".concat(o,"/").concat(u)];if(!S)return[];var E=S.queries[d];if(!E)return[null,!1,S,null];var N=h.query?h.query.index.name:null,C=E[N||""];if(!C)return[null,!1,S,null];switch(d){case"query":var O=(p=h.direction)!==null&&p!==void 0?p:"next",R=C.find(function(Q){var k;return Q.req.limit===h.limit&&Q.req.values===h.values&&((k=Q.req.direction)!==null&&k!==void 0?k:"next")===O&&bp(Q.req.query.range,h.query.range)});if(R)return[R,!0,S,C];var U=C.find(function(Q){var k,B="limit"in Q.req?Q.req.limit:1/0;return B>=h.limit&&((k=Q.req.direction)!==null&&k!==void 0?k:"next")===O&&(h.values?Q.req.values:!0)&&vS(Q.req.query.range,h.query.range)});return[U,!1,S,C];case"count":var L=C.find(function(Q){return bp(Q.req.query.range,h.query.range)});return[L,!!L,S,C]}}function gS(o,u,d,h){o.subscribers.add(d),h.addEventListener("abort",function(){o.subscribers.delete(d),o.subscribers.size===0&&bS(o,u)})}function bS(o,u){setTimeout(function(){o.subscribers.size===0&&nn(u,o)},3e3)}var xS={stack:"dbcore",level:0,name:"Cache",create:function(o){var u=o.schema.name,d=r(r({},o),{transaction:function(h,p,S){var E=o.transaction(h,p,S);if(p==="readwrite"){var N=new AbortController,C=N.signal,O=function(R){return function(){if(N.abort(),p==="readwrite"){for(var U=new Set,L=0,Q=h;L<Q.length;L++){var k=Q[L],B=Vr["idb://".concat(u,"/").concat(k)];if(B){var q=o.table(k),$=B.optimisticOps.filter(function(Oe){return Oe.trans===E});if(E._explicit&&R&&E.mutatedParts)for(var W=0,X=Object.values(B.queries.query);W<X.length;W++)for(var P=X[W],G=0,ue=P.slice();G<ue.length;G++){var se=ue[G];Kd(se.obsSet,E.mutatedParts)&&(nn(P,se),se.subscribers.forEach(function(Oe){return U.add(Oe)}))}else if($.length>0){B.optimisticOps=B.optimisticOps.filter(function(Oe){return Oe.trans!==E});for(var oe=0,xe=Object.values(B.queries.query);oe<xe.length;oe++)for(var P=xe[oe],Le=0,Ee=P.slice();Le<Ee.length;Le++){var se=Ee[Le];if(se.res!=null&&E.mutatedParts)if(R&&!se.dirty){var Se=Object.isFrozen(se.res),Ce=gp(se.res,se.req,$,q,se,Se);se.dirty?(nn(P,se),se.subscribers.forEach(function(ze){return U.add(ze)})):Ce!==se.res&&(se.res=Ce,se.promise=fe.resolve({result:Ce}))}else se.dirty&&nn(P,se),se.subscribers.forEach(function(ze){return U.add(ze)})}}}}U.forEach(function(Oe){return Oe()})}}};E.addEventListener("abort",O(!1),{signal:C}),E.addEventListener("error",O(!1),{signal:C}),E.addEventListener("complete",O(!0),{signal:C})}return E},table:function(h){var p=o.table(h),S=p.schema.primaryKey,E=r(r({},p),{mutate:function(N){var C=we.trans;if(S.outbound||C.db._options.cache==="disabled"||C.explicit||C.idbtrans.mode!=="readwrite")return p.mutate(N);var O=Vr["idb://".concat(u,"/").concat(h)];if(!O)return p.mutate(N);var R=p.mutate(N);return(N.type==="add"||N.type==="put")&&(N.values.length>=50||Fd(S,N).some(function(U){return U==null}))?R.then(function(U){var L=r(r({},N),{values:N.values.map(function(k,B){var q;if(U.failures[B])return k;var $=!((q=S.keyPath)===null||q===void 0)&&q.includes(".")?de(k):r({},k);return ce($,S.keyPath,U.results[B]),$})}),Q=yp(O,L,U);O.optimisticOps.push(Q),queueMicrotask(function(){return N.mutatedParts&&eu(N.mutatedParts)})}):(O.optimisticOps.push(N),N.mutatedParts&&eu(N.mutatedParts),R.then(function(U){if(U.numFailures>0){nn(O.optimisticOps,N);var L=yp(O,N,U);L&&O.optimisticOps.push(L),N.mutatedParts&&eu(N.mutatedParts)}}),R.catch(function(){nn(O.optimisticOps,N),N.mutatedParts&&eu(N.mutatedParts)})),R},query:function(N){var C;if(!pp(we,p)||!vp("query",N))return p.query(N);var O=((C=we.trans)===null||C===void 0?void 0:C.db._options.cache)==="immutable",R=we,U=R.requery,L=R.signal,Q=yS(u,h,"query",N),k=Q[0],B=Q[1],q=Q[2],$=Q[3];if(k&&B)k.obsSet=N.obsSet;else{var W=p.query(N).then(function(X){var P=X.result;if(k&&(k.res=P),O){for(var G=0,ue=P.length;G<ue;++G)Object.freeze(P[G]);Object.freeze(P)}return X}).catch(function(X){return $&&k&&nn($,k),Promise.reject(X)});k={obsSet:N.obsSet,promise:W,subscribers:new Set,type:"query",req:N,dirty:!1},$?$.push(k):($=[k],q||(q=Vr["idb://".concat(u,"/").concat(h)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),q.queries.query[N.query.index.name||""]=$)}return gS(k,$,U,L),k.promise.then(function(X){var P=gp(X.result,N,q==null?void 0:q.optimisticOps,p,k,O);return{result:O?P:de(P)}})}});return E}});return d}};function tu(o,u){return new Proxy(o,{get:function(d,h,p){return h==="db"?u:Reflect.get(d,h,p)}})}var _a=function(){function o(u,d){var h=this;this._middlewares={},this.verno=0;var p=o.dependencies;this._options=d=r({addons:o.addons,autoOpen:!0,indexedDB:p.indexedDB,IDBKeyRange:p.IDBKeyRange,cache:"cloned",maxConnections:G0},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var S=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var E={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Ye,dbReadyPromise:null,cancelOpen:Ye,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};E.dbReadyPromise=new fe(function(C){E.dbReadyResolve=C}),E.openCanceller=new fe(function(C,O){E.cancelOpen=O}),this._state=E,this.name=u,this.on=as(this,"populate","blocked","versionchange","close",{ready:[le,Ye]}),this.once=function(C,O){var R=function(){for(var U=[],L=0;L<arguments.length;L++)U[L]=arguments[L];h.on(C).unsubscribe(R),O.apply(h,U)};return h.on(C,R)},this.on.ready.subscribe=K(this.on.ready.subscribe,function(C){return function(O,R){o.vip(function(){var U=h._state;if(U.openComplete)U.dbOpenError||fe.resolve().then(O),R&&C(O);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(O),R&&C(O);else{C(O);var L=h;R||C(function Q(){L.on.ready.unsubscribe(O),L.on.ready.unsubscribe(Q)})}})}}),this.Collection=Nx(this),this.Table=Ex(this),this.Transaction=kx(this),this.Version=Fx(this),this.WhereClause=Dx(this),this.on("versionchange",function(C){C.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(h.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(h.name,"'. Closing db now to resume the delete request.")),h.close({disableAutoOpen:!1})}),this.on("blocked",function(C){!C.newVersion||C.newVersion<C.oldVersion?console.warn("Dexie.delete('".concat(h.name,"') was blocked")):console.warn("Upgrade '".concat(h.name,"' blocked by other connection holding version ").concat(C.oldVersion/10))}),this._maxKey=ls(d.IDBKeyRange),this._createTransaction=function(C,O,R,U){return new h.Transaction(C,O,R,h._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(C){h.on("blocked").fire(C),os.toArray().filter(function(O){return O.name===h.name&&O!==h&&!O._state.vcFired}).map(function(O){return O.on("versionchange").fire(C)})},this.use(uS),this.use(xS),this.use(cS),this.use(lS),this.use(sS);var N=new Proxy(this,{get:function(C,O,R){if(O==="_vip")return!0;if(O==="table")return function(L){return tu(h.table(L),N)};var U=Reflect.get(C,O,R);return U instanceof J0?tu(U,N):O==="tables"?U.map(function(L){return tu(L,N)}):O==="_createTransaction"?function(){var L=U.apply(this,arguments);return tu(L,N)}:U}});this.vip=N,S.forEach(function(C){return C(h)})}return o.prototype.version=function(u){if(isNaN(u)||u<.1)throw new be.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new be.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,h=d.filter(function(p){return p._cfg.version===u})[0];return h||(h=new this.Version(u),d.push(h),d.sort(Yx),h.stores({}),this._state.autoSchema=!1,h)},o.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||we.letThrough||this._vip)?u():new fe(function(h,p){if(d._state.openComplete)return p(new be.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){p(new be.DatabaseClosed);return}d.open().catch(Ye)}d._state.dbReadyPromise.then(h,p)}).then(u)},o.prototype.use=function(u){var d=u.stack,h=u.create,p=u.level,S=u.name;S&&this.unuse({stack:d,name:S});var E=this._middlewares[d]||(this._middlewares[d]=[]);return E.push({stack:d,create:h,level:p??10,name:S}),E.sort(function(N,C){return N.level-C.level}),this},o.prototype.unuse=function(u){var d=u.stack,h=u.name,p=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(S){return p?S.create!==p:h?S.name!==h:!1})),this},o.prototype.open=function(){var u=this;return Pr(Na,function(){return aS(u)})},o.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(os.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new fe(function(d){u.dbReadyResolve=d}),u.openCanceller=new fe(function(d,h){u.cancelOpen=h}))},o.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,h=d.disableAutoOpen,p=this._state;h?(p.isBeingOpened&&p.cancelOpen(new be.DatabaseClosed),this._close(),p.autoOpen=!1,p.dbOpenError=new be.DatabaseClosed):(this._close(),p.autoOpen=this._options.autoOpen||p.isBeingOpened,p.openComplete=!1,p.dbOpenError=null)},o.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var h=arguments.length>0&&typeof arguments[0]!="object",p=this._state;return new fe(function(S,E){var N=function(){d.close(u);var C=d._deps.indexedDB.deleteDatabase(d.name);C.onsuccess=mn(function(){nS(d._deps,d.name),S()}),C.onerror=Jt(E),C.onblocked=d._fireOnBlocked};if(h)throw new be.InvalidArgument("Invalid closeOptions argument to db.delete()");p.isBeingOpened?p.dbReadyPromise.then(N):N()})},o.prototype.backendDB=function(){return this.idbdb},o.prototype.isOpen=function(){return this.idbdb!==null},o.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},o.prototype.hasFailed=function(){return this._state.dbOpenError!==null},o.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(o.prototype,"tables",{get:function(){var u=this;return c(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),o.prototype.transaction=function(){var u=rS.apply(this,arguments);return this._transaction.apply(this,u)},o.prototype._transaction=function(u,d,h){var p=this,S=we.trans;(!S||S.db!==this||u.indexOf("!")!==-1)&&(S=null);var E=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var N,C;try{if(C=d.map(function(R){var U=R instanceof p.Table?R.name:R;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),u=="r"||u===_d)N=_d;else if(u=="rw"||u==Od)N=Od;else throw new be.InvalidArgument("Invalid transaction mode: "+u);if(S){if(S.mode===_d&&N===Od)if(E)S=null;else throw new be.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");S&&C.forEach(function(R){if(S&&S.storeNames.indexOf(R)===-1)if(E)S=null;else throw new be.SubTransaction("Table "+R+" not included in parent transaction.")}),E&&S&&!S.active&&(S=null)}}catch(R){return S?S._promise(null,function(U,L){L(R)}):xn(R)}var O=hp.bind(null,this,N,C,S,h);return S?S._promise(N,O,"lock"):we.trans?Pr(we.transless,function(){return p._whenReady(O)}):this._whenReady(O)},o.prototype.table=function(u){if(!g(this._allTables,u))throw new be.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},o}(),SS=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",wS=function(){function o(u){this._subscribe=u}return o.prototype.subscribe=function(u,d,h){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:h}:u)},o.prototype[SS]=function(){return this},o}(),au;try{au={indexedDB:s.indexedDB||s.mozIndexedDB||s.webkitIndexedDB||s.msIndexedDB,IDBKeyRange:s.IDBKeyRange||s.webkitIDBKeyRange}}catch{au={indexedDB:null,IDBKeyRange:null}}function xp(o){var u=!1,d,h=new wS(function(p){var S=at(o);function E($){var W=Bi();try{S&&Hi();var X=Za(o,$);return S&&(X=X.finally(Xa)),X}finally{W&&Ui()}}var N=!1,C,O={},R={},U={get closed(){return N},unsubscribe:function(){N||(N=!0,C&&C.abort(),L&&Ja.storagemutated.unsubscribe(B))}};p.start&&p.start(U);var L=!1,Q=function(){return jd(q)};function k(){return Kd(R,O)}var B=function($){Jo(O,$),k()&&Q()},q=function(){if(!(N||!au.indexedDB)){O={};var $={};C&&C.abort(),C=new AbortController;var W={subscr:$,signal:C.signal,requery:Q,querier:o,trans:null},X=E(W);L||(Ja.storagemutated.subscribe(B),L=!0),Promise.resolve(X).then(function(P){u=!0,d=P,!(N||W.signal.aborted)&&(k()?Q():(R=$,k()?Q():(O={},jd(function(){return!N&&p.next&&p.next(P)}))))},function(P){N||W.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(P==null?void 0:P.name)||N||jd(function(){N||p.error&&p.error(P)}))})}};return setTimeout(Q,0),U});return h.hasValue=function(){return u},h.getValue=function(){return d},h}var Gr=_a;w(Gr,r(r({},ht),{delete:function(o){var u=new Gr(o,{addons:[]});return u.delete()},exists:function(o){return new Gr(o,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(o){try{return Jx(Gr.dependencies).then(o)}catch{return xn(new be.MissingAPI)}},defineClass:function(){function o(u){m(this,u)}return o},ignoreTransaction:function(o){return we.trans?Pr(we.transless||Na,o):o()},vip:Yd,async:function(o){return function(){try{var u=Zd(o.apply(this,arguments));return!u||typeof u.then!="function"?fe.resolve(u):u}catch(d){return xn(d)}}},spawn:function(o,u,d){try{var h=Zd(o.apply(d,u||[]));return!h||typeof h.then!="function"?fe.resolve(h):h}catch(p){return xn(p)}},currentTransaction:{get:function(){return we.trans||null}},waitFor:function(o,u){var d=fe.resolve(typeof o=="function"?Gr.ignoreTransaction(o):o).timeout(u||6e4);return we.trans?we.trans.waitFor(d):d},Promise:fe,debug:{get:function(){return Te},set:function(o){Rn(o)}},derive:M,extend:m,props:w,override:K,Events:as,on:Ja,liveQuery:xp,extendObservabilitySet:Jo,getByKeyPath:me,setByKeyPath:ce,delByKeyPath:Ze,shallowClone:ln,deepClone:de,getObjectDiff:Xd,cmp:Pe,asap:J,minKey:Cd,addons:[],connections:{get:os.toArray},errnames:hn,dependencies:au,cache:Vr,semVer:K0,version:K0.split(".").map(function(o){return parseInt(o)}).reduce(function(o,u,d){return o+u/Math.pow(10,d*2)})})),Gr.maxKey=ls(Gr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(Ja(Vo,function(o){if(!er){var u;u=new CustomEvent(Dd,{detail:o}),er=!0,dispatchEvent(u),er=!1}}),addEventListener(Dd,function(o){var u=o.detail;er||Jd(u)}));function Jd(o){var u=er;try{er=!0,Ja.storagemutated.fire(o),Qd(o,!0)}finally{er=u}}var er=!1,nr,ef=function(){};typeof BroadcastChannel<"u"&&(ef=function(){nr=new BroadcastChannel(Dd),nr.onmessage=function(o){return o.data&&Jd(o.data)}},ef(),typeof nr.unref=="function"&&nr.unref(),Ja(Vo,function(o){er||nr.postMessage(o)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(o){if(!_a.disableBfCache&&o.persisted){Te&&console.debug("Dexie: handling persisted pagehide"),nr==null||nr.close();for(var u=0,d=os.toArray();u<d.length;u++){var h=d[u];h.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(o){!_a.disableBfCache&&o.persisted&&(Te&&console.debug("Dexie: handling persisted pageshow"),ef(),Jd({all:new Wn(-1/0,[[]])}))}));function TS(o){return new ts({add:o})}function ES(o){return new ts({remove:o})}function zS(o,u){return new ts({replacePrefix:[o,u]})}fe.rejectionMapper=Ga,Rn(Te);var jS=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:G0,Dexie:_a,Entity:Z0,PropModification:ts,RangeSet:Wn,add:TS,cmp:Pe,default:_a,liveQuery:xp,mergeRanges:cs,rangesOverlap:up,remove:ES,replacePrefix:zS});return r(_a,jS,{default:_a}),_a})})(Cb);var _z=Cb.exports;const om=OS(_z),py=Symbol.for("Dexie"),Uc=globalThis[py]||(globalThis[py]=om);if(om.semVer!==Uc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${om.semVer} and ${Uc.semVer}`);const{liveQuery:M5,mergeRanges:D5,rangesOverlap:R5,RangeSet:k5,cmp:B5,Entity:U5,PropModification:H5,replacePrefix:L5,add:$5,remove:q5,DexieYProvider:Y5}=Uc;class Oz extends Uc{constructor(){super("bpc");qi(this,"plans");qi(this,"videos");qi(this,"scriptOverrides");qi(this,"settings");qi(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const je=new Oz;function yi(){return new Date().toISOString()}function _b(e,n=""){const t=yi();return{id:e,createdAt:t,updatedAt:t,name:n,values:{},scenarios:[],tutorialProgress:{}}}const Ob="course-intro",Ab=e=>`module:${e}`,Vs=e=>`handout:${e}`,Wu="brand-logo",Ju=e=>`topic:${e}:doc`,ec=e=>`topic:${e}:video`,nc=e=>`guide:${e}`,Cs=e=>`lesson:${e}:video`,um=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function pd(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function ct(e){return je.videos.get(e)}async function hl(e,n){await je.videos.put({unitId:e,url:n})}async function ys(e,n){await je.videos.put({unitId:e,blob:n})}async function zu(e){await je.videos.delete(e)}async function Mb(e){var n;return(n=await je.scriptOverrides.get(e))==null?void 0:n.markdown}async function Az(e,n){await je.scriptOverrides.put({unitId:e,markdown:n})}async function vy(e){await je.scriptOverrides.delete(e)}async function Yl(e){var n;return(n=await je.settings.get(e))==null?void 0:n.value}async function Hc(e,n){await je.settings.put({key:e,value:n})}async function yy(e){await je.settings.delete(e)}let cm=Promise.resolve();function Co(e){const n=cm.then(e,e);return cm=n.then(()=>{},()=>{}),n}function Lc(){return cm.then(()=>{})}async function Mz(e,n){await Co(async()=>{const a={...await je.plans.get(e)??_b(e),values:{...n},updatedAt:yi()};await je.plans.put(a)})}async function ha(){return(await je.plans.toArray()).sort((n,t)=>t.updatedAt.localeCompare(n.updatedAt))}async function tc(e){return je.plans.get(e)}async function Uf(e,n,t,a={}){const r=Rb(),i={..._b(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...n!==void 0?{owner:n}:{},...t!==void 0?{company:t}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:yi()}:{}};return await Co(()=>je.plans.put(i)),i}function Db(e,n){const t=e??"",a=/^(\d+)\.(\d+)$/.exec(t);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return n==="major"?`${r+1}.0`:`${r}.${i+1}`}async function Dz(e,n){return Co(async()=>{const t=await je.plans.get(e.id)??e,a=Rb(),r={...t,id:a,createdAt:yi(),updatedAt:yi(),name:n.name,version:Db(t.version,n.kind),versionKind:n.kind,versionNote:n.note,versionFamilyId:t.versionFamilyId??t.id,savedAt:yi(),...n.preparedByName!==void 0?{preparedByName:n.preparedByName}:{},...n.preparedByTitle!==void 0?{preparedByTitle:n.preparedByTitle}:{}};return await je.plans.put(r),r})}async function N0(e,n){return Co(async()=>{const t=await je.plans.get(e);if(t===void 0)return;const a={...t,...n,updatedAt:yi()};return await je.plans.put(a),a})}async function Rz(e){await Co(()=>je.plans.delete(e))}const gy="savedat-migration-v1",by="savedat-strict-v2",kz="2026-12-23T10:06:29Z";async function Bz(){if(await Yl(gy)===void 0){const a=await ha();for(const r of a)r.savedAt===void 0&&await je.plans.update(r.id,{savedAt:r.updatedAt});await Hc(gy,"done")}if(await Yl(by)===void 0){const a=Date.parse(kz),r=await ha();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await je.plans.update(i.id,{savedAt:void 0});await Hc(by,"done")}const t=await ha();for(const a of t)a.savedAt===void 0&&await je.plans.delete(a.id)}function Uz(){const e={};for(const n of md){const t=n.default;e[n.id]=Array.isArray(t)?t[0]??0:t}return e}function Rb(){return crypto.randomUUID()}const Hz="zh",kb="v53";function v(e,n){return e[n]}function Bb(e){if(e!==null&&typeof e=="object")for(const n of Object.values(e))Bb(n);return Object.freeze(e)}const b=Bb({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"}},gtm:{chartsPlaceholder:{zh:"圖表將於下一輪建置",en:"Charts arrive in the next round"},channelMixHeading:{zh:"你的通路組合是什麼？",en:"What is your channel mix?"},channelMixEmpty:{zh:"先勾選你要用的通路，下面的欄位會一一出現。",en:"Tick the channels you will use, and their fields appear one by one."},networkRentHeading:{zh:"門市租金（只算自有店）",en:"Store rent (own stores only)"},staffingMarketMain:{zh:"主市場",en:"Main market"},staffingMarketOverseas:{zh:"海外",en:"Overseas"},marketingStaffHeading:{zh:"行銷人員",en:"Marketing staff"},marketingBudgetHeading:{zh:"行銷預算",en:"Marketing budget"},colRole:{zh:"職位",en:"Role"},salesSubtotal:{zh:"銷售人員小計",en:"Sales staff subtotal"},marketingSubtotal:{zh:"行銷人員小計",en:"Marketing staff subtotal"},staffingStrategyTitle:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},staffingStrategyAsk:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},marketingStrategyTitle:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},marketingStrategyAsk:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},chartSalesStaff:{zh:"銷售人員人數",en:"Sales Staff Headcount"},chartMarketingStaff:{zh:"行銷人員人數",en:"Marketing Staff Headcount"},budgetHeading:{zh:"年度行銷預算",en:"Annual Marketing Budget"}},devteam:{pending:{zh:"人數規劃等收入預測確定後顯示",en:"Headcount plan pending on revenue finalization"},yAxis:{zh:"人數",en:"Headcount"},xAxis:{zh:"期別",en:"Period"},groupY1:{zh:"Y1（四季）",en:"Y1 (quarterly)"},sectionMgmt:{zh:"管理層",en:"Management"},sectionStaff:{zh:"專業人員",en:"Professional staff"},colName:{zh:"名稱",en:"Role name"},colSalary:{zh:"月薪",en:"Monthly salary"},colSpan:{zh:"管理幅度",en:"Span of control"},colPct:{zh:"收入%",en:"% of revenue"},colMode:{zh:"人數來源",en:"Headcount source"},modeManual:{zh:"自己填（手動輸入）",en:"Manual input"},modeAuto:{zh:"系統算（系統輸入）",en:"System input"},legendMS:{zh:"M = 手動輸入（自己填）　S = 系統輸入（系統算）",en:"M = Manual input · S = System input"},chartMgmt:{zh:"管理層人數",en:"Management Headcount"},chartStaff:{zh:"專業人員人數",en:"Professional Staff Headcount"},incomplete:{zh:"人數規劃不完整：系統算的部分等收入預測確定後顯示",en:"Incomplete Headcount plan pending on revenue finalization"},staffSubtotal:{zh:"專業人員小計",en:"Professional staff subtotal"},strategyTitle:{zh:"發展團隊資源策略",en:"Development Team Resources Strategy"},strategyAsk:{zh:"請用少於 200 字說明你的發展團隊資源策略。",en:"Explain your Development Team Resources Strategy in less than 200 words."},strategyTitleSupport:{zh:"支援服務資源策略",en:"Support & Service Resources Strategy"},strategyAskSupport:{zh:"請用少於 200 字說明你的支援服務資源策略。",en:"Explain your Support & Service Resources Strategy in less than 200 words."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"sales-network":{zh:"網絡",en:"Network"},"sales-staffing":{zh:"團隊",en:"Staffing"},"marketing-resources":{zh:"行銷",en:"Mktg"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function _s(){return je.users.toArray()}async function Os(e){return je.users.get(e)}async function xy(e,n,t,a){return await je.users.get(e)!==void 0?"exists":(await je.users.put({username:e,password:n,...t!==void 0?{company:t}:{},...a!==void 0?{role:a}:{}}),"ok")}async function Lz(){(await je.users.toArray()).some(n=>n.role==="admin")||await je.users.put({username:"Admin",password:"123456",role:"admin"})}async function $z(e,n){await je.users.update(e,{lang:n})}async function Ub(e,n){const t=await Os(e);return t!==void 0&&t.password===n}async function qz(e,n){await je.users.update(e,{password:n})}async function Yz(e,n){await je.users.update(e,{company:n})}function Pz({lang:e,onSignedIn:n,logoUrl:t}){const[a,r]=H.useState(""),[i,s]=H.useState(""),[c,f]=H.useState(!1),[m,y]=H.useState(!1);H.useEffect(()=>{let g=!1;return(async()=>(await Lz(),g||await _s()))(),()=>{g=!0}},[]);const T=()=>{(async()=>await Ub(a.trim(),i)?n(a.trim()):f(!0))()};return l.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[l.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:l.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[t!==void 0&&l.jsx("img",{"data-brand-logo":!0,src:t,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),l.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:v(b.brand,e)}),l.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:v(b.home.designedBy,e)}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.startup.name,e),l.jsx("input",{"data-su-user":!0,value:a,onChange:g=>{r(g.currentTarget.value),f(!1)},autoComplete:"username",style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.startup.password,e),l.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:g=>{s(g.currentTarget.value),f(!1)},autoComplete:"current-password",onKeyDown:g=>{g.key==="Enter"&&T()},style:{marginTop:2}})]}),c&&l.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:v(b.startup.wrong,e)}),l.jsx("button",{type:"button","data-su-enter":!0,onClick:T,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:v(b.startup.signIn,e)}),l.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>y(g=>!g),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:v(b.startup.forgot,e)}),m&&l.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:v(b.startup.forgotHint,e)})]})}),l.jsxs("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:[l.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:v(b.home.copyright,e)}),l.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280",marginLeft:12},children:kb})]})]})}const Hb="bpc.lang";function Iz(e=Lb()){const n=(e==null?void 0:e.getItem(Hb))??"";return n==="zh"||n==="en"?n:Hz}function Sy(e,n=Lb()){try{n==null||n.setItem(Hb,e)}catch{}}function Lb(){return typeof localStorage>"u"?void 0:localStorage}const ki=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援服務資源",en:"Support & Service Resources"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"sales-network",title:{zh:"銷售網絡",en:"Sales Network"},lessons:["s2.01-channel-is-a-promise","s2.02-capacity-not-demand","s2.04-channel-discount","s2.05-own-vs-third-party","s2.07-store-rent-only-own"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"sales-staffing",title:{zh:"業務團隊",en:"Sales Staffing"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.salesStaffing.mainMarket.salesDirector.salary"]},{id:"marketing-resources",title:{zh:"行銷資源",en:"Marketing Resources"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],$b="bpc-backup",qb=1;function Kz(e){let n="";for(let a=0;a<e.length;a+=32768)n+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(n)}function Vz(e){const n=atob(e),t=new Uint8Array(n.length);for(let a=0;a<n.length;a+=1)t[a]=n.charCodeAt(a);return t}function Gz(e){const n=t=>String(t).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${n(e.getMonth()+1)}${n(e.getDate())}-${n(e.getHours())}${n(e.getMinutes())}.json`}async function Qz(){const[e,n,t,a,r]=await Promise.all([je.users.toArray(),je.plans.toArray(),je.settings.toArray(),je.scriptOverrides.toArray(),je.videos.toArray()]),i={users:e,plans:n,settings:t,scriptOverrides:a,videos:[]};for(const c of r)if(c.blob!==void 0){const f=new Uint8Array(await c.blob.arrayBuffer());i.videos.push({unitId:c.unitId,blobBase64:Kz(f),blobType:c.blob.type})}else i.videos.push({unitId:c.unitId,...c.url!==void 0?{url:c.url}:{}});const s={kind:$b,backupVersion:qb,exportedAt:new Date().toISOString(),data:i};return{filename:Gz(new Date),json:JSON.stringify(s)}}async function Zz(e){var r,i,s,c;const n=JSON.parse(e);if((n==null?void 0:n.kind)!==$b||typeof n.backupVersion!="number"||n.backupVersion>qb)throw new Error("unsupported-backup");const t=n.data,a=(t.videos??[]).map(f=>{if(f.blobBase64!==void 0){const m=Vz(f.blobBase64),y=new Blob([m.buffer],{type:f.blobType??"application/octet-stream"});return{unitId:f.unitId,blob:y}}return{unitId:f.unitId,...f.url!==void 0?{url:f.url}:{}}});return await je.transaction("rw",je.users,je.plans,je.settings,je.scriptOverrides,je.videos,async()=>{await Promise.all([je.users.clear(),je.plans.clear(),je.settings.clear(),je.scriptOverrides.clear(),je.videos.clear()]),await Promise.all([je.users.bulkAdd(t.users),je.plans.bulkAdd(t.plans),je.settings.bulkAdd(t.settings),je.scriptOverrides.bulkAdd(t.scriptOverrides),je.videos.bulkAdd(a)])}),{users:((r=t.users)==null?void 0:r.length)??0,plans:((i=t.plans)==null?void 0:i.length)??0,settings:((s=t.settings)==null?void 0:s.length)??0,scriptOverrides:((c=t.scriptOverrides)==null?void 0:c.length)??0,videos:a.length}}const Xz="@session",Yb="bp-session-v1",gs=b.handouts.titles,fo=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:gs[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:gs[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:gs[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:gs[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:gs[4]}];function _o({companyName:e,userName:n,size:t=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),s=(n??"").trim();return s===""?null:l.jsxs("span",{"data-identity-line":!0,style:{fontSize:t,fontWeight:a,color:r},children:[i!==""&&l.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",l.jsx("span",{"data-identity-user":!0,children:s})]})}const Fz=`---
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
`,Wz=`---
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
`,Jz=`---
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
`,ej=`---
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
`,nj=`---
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
`,tj=`---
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
`,aj=`---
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
`,rj=`---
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
`,ij=`---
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
`,lj=`---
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
`,sj=`---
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
`,oj=`---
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
`,uj=`---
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
`,cj=`---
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
`,dj=`---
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
`,fj=`---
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
`,hj=`---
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
`,mj=`---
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
`,pj=`---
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
`,vj=`---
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
`,yj=`---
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
`,gj=`---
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
`,bj=`---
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
`,xj=`---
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
`,Sj=`---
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
`,wj=`---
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
`,Tj=`---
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
`;function Ej(e){return e.split(`
`).map(n=>({indent:n.length-n.trimStart().length,text:n.trim()})).filter(n=>n.text.length>0&&!n.text.startsWith("#"))}function ac(e){const n=e[0];return(n==='"'||n==="'")&&e.length>1&&e.endsWith(n)?e.slice(1,-1):e}const dm=/^([^:]+):\s*(.*)$/;function Pb(e,n,t){return e[n].text.startsWith("- ")?jj(e,n,t):zj(e,n,t)}function zj(e,n,t){const a={};let r=n;for(;r<e.length&&e[r].indent===t&&!e[r].text.startsWith("- ");){const i=dm.exec(e[r].text);if(!i)break;const s=i[1].trim();if(i[2]!==""){a[s]=ac(i[2]),r+=1;continue}const c=e[r+1];if(c&&c.indent>t){const[f,m]=Pb(e,r+1,c.indent);a[s]=f,r=m}else a[s]="",r+=1}return[a,r]}function jj(e,n,t){const a=[];let r=n;for(;r<e.length&&e[r].indent===t&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),s=dm.exec(i);if(!s){a.push(ac(i)),r+=1;continue}const c={[s[1].trim()]:ac(s[2])};r+=1;const f=t+2;for(;r<e.length&&e[r].indent===f&&!e[r].text.startsWith("- ");){const m=dm.exec(e[r].text);if(!m)break;c[m[1].trim()]=ac(m[2]),r+=1}a.push(c)}return[a,r]}function Nj(e){const n=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!n)throw new Error("tutorial unit has no frontmatter block");const[t]=Pb(Ej(n[1]),0,0),a=c=>typeof c=="string"?c:"",r=c=>{const f=c??{};return{zh:a(f.zh),en:a(f.en)}},i=c=>{const f=a(c),m=Number(f);return f!==""&&Number.isFinite(m)?m:0},s=c=>Array.isArray(c)?c.map(a):[];return{id:a(t.id),session:i(t.session),order:i(t.order),title:r(t.title),drivers:s(t.drivers),runtimeMinutes:i(t.runtimeMinutes),learningOutcome:r(t.learningOutcome),body:n[2].trim()}}const Cj=Object.assign({"../../content/s1-product/s1.02-bundling.mdx":Fz,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":Wz,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":Jz,"../../content/s1-product/s1.05-net-realization.mdx":ej,"../../content/s1-product/s1.06-renewal-math.mdx":nj,"../../content/s1-product/s1.07-renewal-leverage.mdx":tj,"../../content/s1-product/s1.08-rd-investment.mdx":aj,"../../content/s1-product/s1.09-team-and-span.mdx":rj,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":ij,"../../content/s1-product/s1.11-opportunity-analysis.mdx":lj,"../../content/s1-product/s1.12-pricing-model.mdx":sj,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":oj,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":uj,"../../content/s2-gtm/s2.03-sales-ramp.mdx":cj,"../../content/s2-gtm/s2.04-channel-discount.mdx":dj,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":fj,"../../content/s2-gtm/s2.06-marketing-floor.mdx":hj,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":mj,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":pj,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":vj,"../../content/s3-mgmt/s3.02-span-of-control.mdx":yj,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":gj,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":bj,"../../content/s3-mgmt/s3.05-depreciation.mdx":xj,"../../content/s3-mgmt/s3.06-discount-rate.mdx":Sj,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":wj,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":Tj}),Hr=Object.values(Cj).map(Nj).sort((e,n)=>e.session-n.session||e.order-n.order);function rc(e){return Hr.filter(n=>n.session===e)}const _j=new Map(Hr.map(e=>[e.id,e.session]));function Oj(e,n){const t=e[n];return t==="read"||t==="done"}const $c={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},Aj={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function qc(e,n){const t=Aj[e];return t?v(t,n):e}const Mj=(()=>{const e=new Map;for(const n of Hr)for(const t of n.drivers){const a=e.get(t)??[];a.includes(n.id)||a.push(n.id),e.set(t,a)}return e})();function Dj(e){return Mj.get(e)??[]}function C0(e){const n=_j.get(e);if(n!==1&&n!==2&&n!==3)return;const a=rc(n).findIndex(r=>r.id===e);if(!(a<0))return{session:n,unitIndex:a}}function Rj(e,n){var c;const t=e.fields.length,a=e.fields.filter(f=>n.values[f]!==void 0).length,r=(((c=e.plannedLessons)==null?void 0:c.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:t,planned:r};const i=e.lessons.every(f=>Oj(n.progress,f));return{status:i&&a===t?"done":a>0||i?"partial":"todo",filled:a,total:t,planned:r}}function wy(e){const n=e.filter(t=>!t.progress.planned&&t.item.reserved!==!0).map(t=>t.progress.status);return n.length===0?"todo":n.every(t=>t==="done")?"done":n.some(t=>t!=="todo")?"partial":"todo"}function Ty(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function _0(e,n){const t=e.map(f=>{const m=f.items.map(T=>({item:T,progress:Rj(T,n),target:T.lessons.length>0?C0(T.lessons[0]):void 0})),y=m.filter(Ty);return{section:f,rows:m,done:y.filter(T=>T.progress.status==="done").length,total:y.length}}),a=t.flatMap(f=>f.rows).filter(Ty),r=a.filter(f=>f.progress.status==="done").length,i=a.length,s=i===0?0:Math.round(r/i*100),c=a.find(f=>f.progress.status!=="done"&&f.target!==void 0)??null;return{sections:t,overallDone:r,overallTotal:i,overallPct:s,next:c}}function Ey(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${n.getFullYear()}-${t(n.getMonth()+1)}-${t(n.getDate())} ${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}const Ib={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},kj=["kpi","projection","investment","customers","funding"],Ii={...Ib,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},bs={...Ib,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},ju={display:"flex",flexDirection:"column",gap:6,marginTop:6},Bj={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function Uj({progress:e,values:n,onOpenItem:t,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:s,plansList:c,planOpened:f=!1,onSwitchPlan:m,onDeletePlan:y,onNewPlan:T,onLogout:g,mediaHasVideo:w,mediaHasHandout:x,onPlayVideo:_,onOpenHandout:M,onOpenAdmin:j,isAdmin:z=!1,logoUrl:A,onOpenReport:D,companyName:K,userName:Z,disclaimer:J}){const ae=_0(ki,{progress:e,values:n}),me=v(b.brand,a),[ce,Ze]=H.useState({}),[ln,vn]=H.useState(!1),[en,Me]=H.useState(""),[ne,he]=H.useState(""),[F,de]=H.useState(""),[I,re]=H.useState("0.0"),[ge,Ie]=H.useState(null),[qe,nn]=H.useState(null),$n=H.useRef(null),fn=()=>{(async()=>{try{const{filename:ee,json:Re}=await Qz(),hn=URL.createObjectURL(new Blob([Re],{type:"application/json"})),Nn=document.createElement("a");Nn.href=hn,Nn.download=ee,document.body.appendChild(Nn),Nn.click(),Nn.remove(),URL.revokeObjectURL(hn),nn(`${v(b.menu.backup.done,a)}：${ee}`)}catch(ee){nn(`${v(b.menu.backup.failed,a)}：${String(ee)}`)}})()},at=ee=>{(async()=>{try{const Re=await ee.text();if(!window.confirm(v(b.menu.backup.confirm,a)))return;const hn=await Zz(Re);nn(`${v(b.menu.backup.restored,a)}：${hn.users} ${v(b.menu.backup.accounts,a)} · ${hn.plans} ${v(b.menu.backup.plans,a)}`),window.sessionStorage.removeItem(Yb),window.location.reload()}catch(Re){nn(`${v(b.menu.backup.failed,a)}：${String(Re)}`)}})()},[te,Tn]=H.useState(""),[Et,pe]=H.useState(!1),ye=ee=>ce[ee]===!0,ke=ee=>{Ze(Re=>({...Re,[ee]:!(Re[ee]??!1)}))};return l.jsxs("div",{className:"shell menu-shell",children:[l.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[l.jsx(_o,{companyName:K,userName:Z,size:16,weight:600,color:"#111827"}),A!==void 0&&l.jsx("img",{"data-brand-logo":!0,src:A,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),l.jsx("span",{className:"header-spacer"}),l.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[v(b.language,a),l.jsxs("select",{id:"menu-lang",value:a,onChange:ee=>r==null?void 0:r(ee.currentTarget.value),children:[l.jsx("option",{value:"zh",children:"中文"}),l.jsx("option",{value:"en",children:"English"})]})]}),l.jsx("button",{type:"button","data-logout":!0,onClick:g,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(b.home.logout,a)})]}),l.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":me,children:[ae.sections.map(ee=>{const Re=`course:${ee.section.id}`,hn=ye(Re);return l.jsxs("div",{"data-nav-id":Re,"data-nav-expanded":hn?"true":"false",children:[l.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>ke(Re),style:Ii,children:[l.jsx("span",{style:{fontWeight:700},children:v(ee.section.title,a)}),l.jsx("span",{"data-section-status":!0,style:{...Bj,background:$c[wy(ee.rows)]??"#cbd5e1",color:"#ffffff"},children:qc(wy(ee.rows),a)}),l.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",ee.done," / ",ee.total,"）"]})]}),hn&&l.jsx("div",{"data-nav-children":!0,style:ju,children:ee.rows.map(Nn=>l.jsx(Hj,{row:Nn,lang:a,onOpenItem:t},Nn.item.id))})]},Re)}),l.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Ii,children:v(b.tools.simulation,a)}),l.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ye("reporting")?"true":"false",children:[l.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("reporting"),style:Ii,children:l.jsx("span",{style:{fontWeight:700},children:v(b.tools.reporting,a)})}),ye("reporting")&&l.jsx("div",{"data-nav-children":!0,style:ju,children:kj.map(ee=>l.jsx("button",{type:"button","data-nav-id":`report:${ee}`,onClick:()=>D==null?void 0:D(ee),style:bs,children:v(b.reports[ee],a)},ee))})]}),l.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ye("videos")?"true":"false",children:[l.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("videos"),style:Ii,children:l.jsx("span",{style:{fontWeight:700},children:v(b.downloads.videoHeading,a)})}),ye("videos")&&l.jsxs("div",{"data-nav-children":!0,style:ju,children:[l.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":w!=null&&w.intro?void 0:"true",disabled:!(w!=null&&w.intro),onClick:()=>_==null?void 0:_("course-intro"),style:{...bs,opacity:w!=null&&w.intro?1:.55},children:v(b.teaching.videoTemplate,a)}),fo.map((ee,Re)=>{var Nn;const hn=((Nn=w==null?void 0:w.modules)==null?void 0:Nn[ee.id])??!1;return l.jsx("button",{type:"button","data-nav-id":`video:module:${ee.id}`,"data-video-module-slot":ee.id,"data-nav-dim":hn?void 0:"true",disabled:!hn,onClick:()=>_==null?void 0:_(`module:${ee.id}`),style:{...bs,opacity:hn?1:.55},children:v(b.downloads.videoSlot,a).replace("{n}",String(Re+1))},ee.id)})]})]}),l.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ye("scripts")?"true":"false",children:[l.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>ke("scripts"),style:Ii,children:l.jsx("span",{style:{fontWeight:700},children:v(b.downloads.scriptHeading,a)})}),ye("scripts")&&l.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:ju,children:fo.map((ee,Re)=>x!=null&&x[ee.id]?l.jsxs("button",{type:"button","data-handout-override":ee.id,onClick:()=>M==null?void 0:M(ee.id),style:{...bs},children:[Re+1,". ",v(ee.title,a)]},ee.id):l.jsxs("a",{"data-handout-id":ee.id,href:`./handouts/${ee.file}`,download:!0,style:{...bs,textDecoration:"none"},children:[Re+1,". ",v(ee.title,a)]},ee.id))})]}),z&&l.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>j==null?void 0:j(),style:Ii,children:v(b.admin.entry,a)})]}),l.jsxs("main",{className:"shell-main menu-main",children:[l.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:l.jsx("h1",{style:{margin:0},children:me})}),l.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:v(b.home.designedBy,a)}),s!==void 0&&l.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[l.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:s.name!==""?s.name:v(b.reporting.notFilled,a)}),l.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[v(b.version.label,a)," ",s.version??"—"]}),s.updatedAt!==void 0&&l.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[v(b.version.loaded,a)," ",Ey(s.updatedAt)]}),l.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[v(b.home.totalProgress,a)," ",ae.overallPct,"%"]})]}),c!==void 0&&l.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":v(b.version.plansHeading,a),children:[l.jsx("h2",{style:{fontSize:16},children:v(b.version.plansHeading,a)}),l.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[l.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[l.jsx("span",{children:v(b.version.nameCol,a)}),l.jsx("span",{children:v(b.version.usage,a)}),l.jsx("span",{children:v(b.version.completedBy,a)}),l.jsx("span",{children:v(b.version.label,a)}),l.jsx("span",{children:v(b.version.lastUsed,a)}),l.jsx("span",{})]}),c.map(ee=>l.jsxs("div",{"data-plan-row":!0,"data-plan-current":ee.id===(s==null?void 0:s.id)?"true":void 0,"data-plan-highlight":f&&ee.id===(s==null?void 0:s.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:f&&ee.id===(s==null?void 0:s.id)?"#ecfdf5":"#ffffff",boxShadow:f&&ee.id===(s==null?void 0:s.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[l.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:f&&ee.id===(s==null?void 0:s.id)?700:void 0},children:[ee.name!==""?ee.name:v(b.reporting.notFilled,a),ee.id===(s==null?void 0:s.id)&&l.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:v(b.version.current,a)})]}),l.jsx("span",{"data-plan-usage":!0,children:ee.versionNote!==void 0&&ee.versionNote!==""?ee.versionNote:v(b.reporting.notFilled,a)}),l.jsx("span",{"data-plan-completedby":!0,children:ee.preparedByName!==void 0&&ee.preparedByName!==""?ee.preparedByName:v(b.reporting.notFilled,a)}),l.jsx("span",{"data-plan-cell-version":!0,children:ee.version??"—"}),l.jsx("span",{"data-plan-lastused":!0,children:ee.updatedAt!==void 0?Ey(ee.updatedAt):"—"}),l.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[l.jsx("button",{type:"button","data-plan-open":ee.id,"aria-label":v(b.version.open,a),title:v(b.version.open,a),onClick:()=>m==null?void 0:m(ee.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:l.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:l.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),l.jsx("button",{type:"button","data-plan-delete":ee.id,"aria-label":v(b.version.delete,a),title:v(b.version.delete,a),onClick:()=>{Ie(ee),Tn(""),pe(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:l.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[l.jsx("path",{d:"M3 6h18"}),l.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),l.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),l.jsx("path",{d:"M10 11v6"}),l.jsx("path",{d:"M14 11v6"})]})})]})]},ee.id))]}),ge!==null&&l.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":v(b.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[l.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[v(b.version.deleteHeading,a),ge.name!==""?ge.name:v(b.reporting.notFilled,a)]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.startup.password,a),l.jsx("input",{type:"password","data-delete-password":!0,value:te,onChange:ee=>Tn(ee.currentTarget.value),style:{marginTop:2}})]}),Et&&l.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:v(b.version.deleteWrong,a)}),l.jsxs("div",{style:{display:"flex",gap:8},children:[l.jsx("button",{type:"button","data-delete-confirm":!0,disabled:te==="",onClick:()=>{(async()=>await(y==null?void 0:y(ge.id,te))?(Ie(null),Tn(""),pe(!1)):pe(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:v(b.version.delete,a)}),l.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ie(null),Tn(""),pe(!1)},style:{fontSize:12,padding:"4px 10px"},children:v(b.version.cancel,a)})]})]}),l.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{vn(!0),Me(""),he(""),de(""),re("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:v(b.version.newPlan,a)}),ln&&l.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":v(b.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.planName,a),l.jsx("input",{"data-newplan-name":!0,value:en,onChange:ee=>Me(ee.currentTarget.value),placeholder:v(b.version.planName,a),style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.usage,a),l.jsx("input",{"data-newplan-usage":!0,value:ne,onChange:ee=>he(ee.currentTarget.value),style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.completedBy,a),l.jsx("input",{"data-newplan-completedby":!0,value:F,onChange:ee=>de(ee.currentTarget.value),style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.label,a),l.jsx("input",{"data-newplan-version":!0,value:I,onChange:ee=>re(ee.currentTarget.value),style:{marginTop:2}})]}),l.jsxs("div",{style:{display:"flex",gap:8},children:[l.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:en.trim()==="",onClick:()=>{T==null||T({name:en.trim(),usage:ne.trim(),completedBy:F.trim(),version:I.trim()!==""?I.trim():"0.0"}),vn(!1),Me(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(b.version.create,a)}),l.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{vn(!1),Me(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(b.version.cancel,a)})]})]})]}),l.jsxs("p",{style:{marginTop:16},children:[v(b.home.totalProgress,a)," ",l.jsxs("strong",{children:[ae.overallPct,"%"]}),v(b.home.doneOf,a).replace("{done}",String(ae.overallDone)).replace("{total}",String(ae.overallTotal))]}),l.jsx("div",{role:"progressbar","aria-label":v(b.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ae.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:l.jsx("div",{style:{width:`${ae.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),l.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[l.jsx("h2",{style:{fontSize:16},children:v(b.disclaimer.heading,a)}),l.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:J??um})]})]}),l.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[l.jsx("span",{children:v(b.home.footer,a)}),l.jsx("button",{type:"button","data-backup-export":!0,onClick:fn,style:{fontSize:12,padding:"2px 8px"},children:v(b.menu.backup.export,a)}),l.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var ee;return(ee=$n.current)==null?void 0:ee.click()},style:{fontSize:12,padding:"2px 8px"},children:v(b.menu.backup.import,a)}),l.jsx("input",{ref:$n,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:ee=>{var hn;const Re=(hn=ee.currentTarget.files)==null?void 0:hn[0];ee.currentTarget.value="",Re!==void 0&&at(Re)}}),qe!==null&&l.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:qe}),l.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:v(b.home.copyright,a)}),l.jsx("span",{"data-app-version":!0,style:{fontSize:12,color:"#6b7280"},children:kb})]})]})}function Hj({row:e,lang:n,onOpenItem:t}){const{item:a,progress:r,target:i}=e,s=r.planned||a.reserved===!0||i===void 0,c=r.planned?v(b.menu.planned,n):a.reserved===!0?v(b.menu.reserved,n):r.total>0?v(b.home.fieldsOf,n).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return l.jsxs("button",{type:"button","data-item-row":!0,disabled:s,"aria-label":`${v(a.title,n)}：${qc(r.status,n)}`,onClick:()=>{i!==void 0&&t(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:s?.55:1},children:[l.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:$c[r.status]??"#cbd5e1",flex:"none"}}),l.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:v(a.title,n)}),c!==""&&l.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:c})]})}const Kb={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},Lj={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},fm={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},Hf=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],$j={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function qj(){return Hr.map(e=>({unitId:e.id,title:e.title}))}const zy=qj(),jy=["s1.11-opportunity-analysis","s1.12-pricing-model"],Ny=fo.map(e=>e.id);function Yj({lang:e,onBack:n,onChanged:t,onLogout:a,userName:r,companyName:i}){const[s,c]=H.useState(!1),[f,m]=H.useState(!1),[y,T]=H.useState({}),[g,w]=H.useState(null),[x,_]=H.useState({}),[M,j]=H.useState([]),[z,A]=H.useState(""),[D,K]=H.useState(""),[Z,J]=H.useState(""),[ae,me]=H.useState("user"),[ce,Ze]=H.useState(null),[ln,vn]=H.useState(null),[en,Me]=H.useState(()=>Object.fromEntries(Hf.map(Y=>[Y,fm[Y]!==void 0?"default":"none"]))),[ne,he]=H.useState({}),[F,de]=H.useState({}),[I,re]=H.useState({});H.useEffect(()=>{let Y=!1;return(async()=>{m(await ct(Wu)!==void 0),c(!0);const le={};for(const _n of zy){const ja=await Mb(_n.unitId);ja!==void 0&&(le[_n.unitId]=ja)}Y||T(le);const Te={};for(const _n of Ny)Te[_n]=await ct(Vs(_n))!==void 0;Y||_(Te);const Rn={},Yn={},rt={};for(const _n of Hf){const ja=await ct(Ju(_n));Rn[_n]=(ja==null?void 0:ja.url)===""?"cleared":ja!==void 0?"uploaded":fm[_n]!==void 0?"default":"none",Yn[_n]=await ct(ec(_n))!==void 0;const Ao=await Yl(nc(_n));if(Ao!==void 0)try{const oa=JSON.parse(Ao);rt[_n]={zh:oa.zh??"",en:oa.en??""}}catch{}}Y||(Me(Rn),he(Yn),de(rt));const Qa={};for(const _n of jy)Qa[_n]=await ct(Cs(_n))!==void 0;Y||re(Qa);const $r=await Yl("disclaimer");Y||w($r??um),Y||j(await _s())})(),()=>{Y=!0}},[]);const ge=()=>{t==null||t()},Ie=(Y,le)=>{le!==""&&(async()=>(await hl(Y,le),ge()))()},qe=(Y,le)=>{(async()=>(await ys(Y,le),ge()))()},nn=(Y,le)=>{(async()=>(le===""?await vy(Y):await Az(Y,le),T(Te=>({...Te,[Y]:le})),ge()))()},$n=Y=>{(async()=>(await vy(Y),T(le=>{const Te={...le};return delete Te[Y],Te}),ge()))()},fn=()=>{g===null||g===""||(async()=>(await Hc("disclaimer",g),ge()))()},at=()=>{(async()=>(await yy("disclaimer"),w(um),ge()))()},te=(Y,le)=>{(async()=>(await ys(Vs(Y),le),_(Te=>({...Te,[Y]:!0})),ge()))()},Tn=Y=>{(async()=>(await zu(Vs(Y)),_(le=>({...le,[Y]:!1})),ge()))()},Et=(Y,le)=>{(async()=>(await ys(Ju(Y),le),Me(Te=>({...Te,[Y]:"uploaded"})),ge()))()},pe=Y=>{(async()=>(await hl(Ju(Y),""),Me(le=>({...le,[Y]:"cleared"})),ge()))()},ye=(Y,le)=>{(async()=>(await hl(ec(Y),le),he(Te=>({...Te,[Y]:!0})),ge()))()},ke=Y=>{(async()=>(await zu(ec(Y)),he(le=>({...le,[Y]:!1})),ge()))()},ee=(Y,le)=>{le!==""&&(async()=>(await hl(Cs(Y),le),re(Te=>({...Te,[Y]:!0})),ge()))()},Re=Y=>{(async()=>(await zu(Cs(Y)),re(le=>({...le,[Y]:!1})),ge()))()},hn=(Y,le)=>{(async()=>(await ys(Cs(Y),le),re(Te=>({...Te,[Y]:!0})),ge()))()},Nn=Y=>{const le=F[Y]??{zh:"",en:""};(async()=>(await Hc(nc(Y),JSON.stringify({zh:le.zh,en:le.en})),ge()))()},be=Y=>{(async()=>(await yy(nc(Y)),de(le=>({...le,[Y]:{zh:"",en:""}})),ge()))()},Lr=(Y,le)=>{(async()=>(await qz(Y,le),ge()))()},Ga=()=>{z===""||D===""||(Ze(null),(async()=>{if(await xy(z,D,Z===""?void 0:Z,ae==="admin"?"admin":void 0)==="exists"){Ze(v(b.admin.userExists,e));return}j(await _s()),A(""),K(""),J(""),me("user")})())},[ht,Ye]=H.useState(""),[Ht,ve]=H.useState(""),Ne=()=>{ht===""||Ht===""||(vn(null),(async()=>{if(await xy(ht.trim(),Ht,void 0,"admin")==="exists"){vn(v(b.admin.userExists,e));return}j(await _s()),Ye(""),ve("")})())},qn=Y=>{(async()=>(await ys(Wu,Y),m(!0),ge()))()},Cn=()=>{(async()=>(await zu(Wu),m(!1),ge()))()},Wt=(Y,le)=>{(async()=>(await Yz(Y,le),j(await _s())))()};return l.jsx("div",{className:"shell",children:l.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[l.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[l.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[l.jsx("h1",{style:{margin:0},children:v(b.admin.title,e)}),l.jsx(_o,{companyName:i,userName:r})]}),l.jsx("button",{type:"button","data-admin-back":!0,onClick:n,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.backToMenu,e)}),l.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.logout,e)})]}),s&&l.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[l.jsxs("section",{"data-admin-logo-section":!0,children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.logoHeading,e)}),l.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.logoHint,e)}),l.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[l.jsxs("label",{style:{fontSize:12},children:[v(b.admin.logoUpload,e),l.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:Y=>{var Te;const le=(Te=Y.currentTarget.files)==null?void 0:Te[0];le!==void 0&&qn(le),Y.currentTarget.value=""},style:{marginLeft:6}})]}),f&&l.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:Cn,style:{fontSize:12,padding:"4px 10px"},children:v(b.admin.logoClear,e)})]})]}),l.jsxs("section",{"data-admin-disclaimer-section":!0,children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.disclaimerHeading,e)}),l.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.disclaimerHint,e)}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[l.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:g??"",onChange:Y=>w(Y.currentTarget.value),style:{fontSize:12}}),l.jsxs("div",{style:{display:"flex",gap:8},children:[l.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:g===null||g==="",onClick:fn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(b.admin.saveDisclaimer,e)}),l.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:at,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(b.admin.resetDisclaimer,e)})]})]})]}),l.jsxs("section",{"data-admin-intro-row":!0,children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.courseIntro,e)}),l.jsx(Kj,{lang:e,onSaved:ge})]}),l.jsxs("section",{children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.moduleVideos,e)}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Ny.map((Y,le)=>l.jsx(Vj,{handoutId:Y,index:le+1,lang:e,hasPdf:x[Y]??!1,onPdf:Te=>te(Y,Te),onClearPdf:()=>Tn(Y),onSaved:ge},Y))})]}),l.jsxs("section",{children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.lessonVideos,e)}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:zy.map(Y=>l.jsx(Qj,{lesson:Y,lang:e,override:y[Y.unitId]??"",onUrl:le=>Ie(Y.unitId,le),onUpload:le=>qe(Y.unitId,le),onSaveOverride:le=>nn(Y.unitId,le),onClearOverride:()=>$n(Y.unitId)},Y.unitId))})]}),l.jsxs("section",{"data-admin-topics":!0,children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.topics.topicsHeading,e)}),l.jsx("p",{className:"hint",children:v(b.admin.topics.topicsHint,e)}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Hf.map(Y=>l.jsx(Pj,{topicId:Y,lang:e,docState:en[Y]??"none",hasVideo:ne[Y]??!1,guide:F[Y]??{zh:"",en:""},onGuide:le=>de(Te=>{var Rn,Yn;return{...Te,[Y]:{zh:((Rn=Te[Y])==null?void 0:Rn.zh)??"",en:((Yn=Te[Y])==null?void 0:Yn.en)??"",...le}}}),onDoc:le=>Et(Y,le),onClearDoc:()=>pe(Y),onVideo:le=>ye(Y,le),onClearVideo:()=>ke(Y),onSaveGuide:()=>Nn(Y),onResetGuide:()=>be(Y)},Y))})]}),l.jsxs("section",{"data-admin-lessons":!0,children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.lessonsHeading,e)}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:jy.map(Y=>l.jsx(Ij,{unitId:Y,lang:e,hasVideo:I[Y]??!1,onUrl:le=>ee(Y,le),onClear:()=>Re(Y),onUpload:le=>hn(Y,le)},Y))})]}),l.jsxs("section",{"data-admin-users":!0,children:[l.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(b.admin.usersHeading,e)}),l.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.usersHint,e)}),l.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(b.admin.userResetHint,e)}),l.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[l.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[v(b.admin.userNewName,e),l.jsx("input",{"data-admin-user-new-name":!0,value:z,placeholder:v(b.admin.userNewName,e),onChange:Y=>A(Y.currentTarget.value)})]}),l.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[v(b.admin.userNewPassword,e),l.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:D,placeholder:v(b.admin.userNewPassword,e),onChange:Y=>K(Y.currentTarget.value)})]}),l.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[v(b.admin.userNewCompany,e),l.jsx("input",{"data-admin-user-new-company":!0,value:Z,placeholder:v(b.admin.userNewCompany,e),onChange:Y=>J(Y.currentTarget.value)})]}),l.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[l.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ae==="admin",onChange:Y=>me(Y.currentTarget.checked?"admin":"user")}),v(b.admin.roleAdmin,e)]}),l.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:z===""||D==="",onClick:Ga,style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.userNewCreate,e)})]}),ce!==null&&l.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),l.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[l.jsx("span",{style:{fontWeight:700},children:v(b.admin.backupHeading,e)}),l.jsx("input",{"data-admin-backup-name":!0,value:ht,placeholder:v(b.admin.backupId,e),onChange:Y=>Ye(Y.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),l.jsx("input",{"data-admin-backup-password":!0,type:"password",value:Ht,placeholder:v(b.admin.backupPassword,e),onChange:Y=>ve(Y.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),l.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:ht===""||Ht==="",onClick:Ne,style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.backupCreate,e)})]}),ln!==null&&l.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ln}),l.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:M.map(Y=>l.jsx(Gj,{username:Y.username,company:Y.company??"",role:Y.role,lang:e,onReset:Lr,onCompany:Wt},Y.username))})]})]})]})})}function Pj({topicId:e,lang:n,docState:t,hasVideo:a,guide:r,onGuide:i,onDoc:s,onClearDoc:c,onVideo:f,onClearVideo:m,onSaveGuide:y,onResetGuide:T}){const[g,w]=H.useState(""),x=b.admin.topics;return l.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[l.jsx("strong",{children:v(Kb[e],n)}),l.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[l.jsx("span",{children:v(x.docLabel,n)}),t==="default"&&l.jsx("span",{children:v(x.docDefault,n)}),t==="uploaded"&&l.jsx("span",{children:v(x.docUploaded,n)}),t==="cleared"&&l.jsx("span",{children:v(x.docCleared,n)}),l.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:_=>{var j;const M=(j=_.target.files)==null?void 0:j[0];M!==void 0&&s(M),_.target.value=""}}),t!=="none"&&l.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:c,children:v(x.docClear,n)})]}),l.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[l.jsx("span",{children:v(x.videoLabel,n)}),l.jsx("input",{type:"text","data-topic-video-url":e,value:g,placeholder:v(b.admin.videoUrl,n),onChange:_=>w(_.currentTarget.value)}),l.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{g!==""&&(f(g),w(""))},children:v(b.admin.saveUrl,n)}),a&&l.jsx("button",{type:"button","data-topic-video-clear":e,onClick:m,children:v(b.admin.clear,n)})]}),l.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[l.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(x.guideLabel,n),l.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:_=>i({zh:_.currentTarget.value})})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(x.guideLabelEn,n),l.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:_=>i({en:_.currentTarget.value})})]}),l.jsxs("div",{style:{display:"flex",gap:6},children:[l.jsx("button",{type:"button","data-topic-guide-save":e,onClick:y,children:v(x.guideSave,n)}),l.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:T,children:v(x.guideReset,n)})]})]})]})}function Ij({unitId:e,lang:n,hasVideo:t,onUrl:a,onClear:r,onUpload:i}){var m;const[s,c]=H.useState(""),f=(m=Hr.find(y=>y.id===e))==null?void 0:m.title;return l.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[l.jsx("strong",{children:f!==void 0?v(f,n):e}),l.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[l.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:s,placeholder:v(b.admin.videoUrl,n),onChange:y=>c(y.currentTarget.value)}),l.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{s!==""&&(a(s),c(""))},children:v(b.admin.saveUrl,n)}),l.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:y=>{var g;const T=(g=y.target.files)==null?void 0:g[0];T!==void 0&&i(T),y.target.value=""}}),t&&l.jsxs(l.Fragment,{children:[l.jsx("span",{children:v(b.admin.topics.docUploaded,n)}),l.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:v(b.admin.clear,n)})]})]})]})}function Kj({lang:e,onSaved:n}){const[t,a]=H.useState("");return l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[v(b.admin.videoUrl,e),l.jsx("input",{"data-admin-intro-url":!0,value:t,onChange:r=>a(r.currentTarget.value)}),l.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{t!==""&&(async()=>(await hl(Ob,t),a(""),n()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:v(b.admin.saveUrl,e)})]})}function Vj({handoutId:e,index:n,lang:t,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:s}){const[c,f]=H.useState("");return l.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[l.jsxs("span",{style:{flex:"none"},children:[n,". ",v(b.downloads.videoSlot,t).replace("{n}",String(n))]}),l.jsx("input",{"data-admin-module-url":e,value:c,placeholder:v(b.admin.videoUrl,t),onChange:m=>f(m.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),l.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{c!==""&&(async()=>(await hl(Ab(e),c),f(""),s()))()},style:{fontSize:12,padding:"4px 10px"},children:v(b.admin.saveUrl,t)}),l.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[v(b.admin.uploadPdf,t),l.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:m=>{var T;const y=(T=m.currentTarget.files)==null?void 0:T[0];y!==void 0&&r(y)}})]}),a&&l.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.clear,t)})]})}function Gj({username:e,company:n,role:t,lang:a,onReset:r,onCompany:i}){const[s,c]=H.useState(""),[f,m]=H.useState(n);return l.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[l.jsx("span",{style:{flex:"none",minWidth:120},children:e}),t==="admin"&&l.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:v(b.admin.roleAdmin,a)}),l.jsx("input",{"data-admin-user-company":e,value:f,placeholder:v(b.admin.userNewCompany,a),onChange:y=>m(y.currentTarget.value),onBlur:()=>i(e,f),style:{flex:"1 1 160px",minWidth:160}}),l.jsx("input",{type:"password","data-admin-user-password":e,value:s,placeholder:v(b.admin.newPassword,a),onChange:y=>c(y.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),l.jsx("button",{type:"button","data-admin-user-reset":e,disabled:s==="",onClick:()=>{r(e,s),c("")},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.resetPassword,a)})]})}function Qj({lesson:e,lang:n,override:t,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:s}){const[c,f]=H.useState(""),[m,y]=H.useState(null),T=m??t,g=m!==null&&m!==t;return l.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[l.jsx("strong",{style:{fontSize:12},children:v(e.title,n)}),l.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[l.jsx("span",{style:{flex:"none"},children:v(b.admin.videoUrl,n)}),l.jsx("input",{"data-admin-lesson-url":e.unitId,value:c,onChange:w=>f(w.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),l.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{c!==""&&(a(c),f(""))},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.saveUrl,n)}),l.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[v(b.admin.upload,n),l.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:w=>{var _;const x=(_=w.currentTarget.files)==null?void 0:_[0];x!==void 0&&r(x)}})]})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[v(b.admin.scriptOverride,n),l.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:v(b.admin.overrideHint,n)}),l.jsx("textarea",{"data-admin-override":e.unitId,value:T,rows:3,onChange:w=>y(w.currentTarget.value),style:{fontSize:12}})]}),l.jsxs("div",{style:{display:"flex",gap:6},children:[l.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!g,onClick:()=>{i(T),y(null)},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.saveOverride,n)}),t!==""&&l.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{s(),y(null)},style:{fontSize:12,padding:"4px 8px"},children:v(b.admin.clear,n)})]})]})}const Zj="modulepreload",Xj=function(e,n){return new URL(e,n).href},Cy={},Fj=function(n,t,a){let r=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(t.map(m=>{if(m=Xj(m,a),m in Cy)return;Cy[m]=!0;const y=m.endsWith(".css"),T=y?'[rel="stylesheet"]':"";if(!!a)for(let x=s.length-1;x>=0;x--){const _=s[x];if(_.href===m&&(!y||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${T}`))return;const w=document.createElement("link");if(w.rel=y?"stylesheet":Zj,y||(w.as="script"),w.crossOrigin="",w.href=m,f&&w.setAttribute("nonce",f),document.head.appendChild(w),y)return new Promise((x,_)=>{w.addEventListener("load",x),w.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${m}`)))})}))}function i(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return r.then(s=>{for(const c of s||[])c.status==="rejected"&&i(c.reason);return n().catch(i)})},Wj=()=>new Worker(new URL(""+new URL("engine.worker-BbcQu0Q5.js",import.meta.url).href,import.meta.url),{type:"module"}),Jj=async e=>(await Fj(()=>import("./engine-ChmclnS-.js"),[],import.meta.url)).runProjection(e);function eN(e=Wj,n=Jj){let t=null,a=!1,r=!1,i=0,s=0;const c=new Map,f=w=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${w}); falling back to main-thread computation. The UI may stall on large projections.`))},m=w=>{a=!0,f(w)},y=()=>{if(a)return null;if(t!==null)return t;try{const w=e();return w.onmessage=x=>{const _=x.data;if(typeof(_==null?void 0:_.id)!="number")return;const M=c.get(_.id);M&&(c.delete(_.id),_.ok&&_.result!==void 0?M.resolve(_.result):M.reject(new Error(_.error??"engine.worker: unknown failure")))},w.onerror=x=>{m(typeof x=="object"&&x!==null&&"message"in x?String(x.message):"onerror");const _=[...c.values()];c.clear(),t=null;for(const M of _)M.reject(new Error("engine.worker: worker terminated during computation"))},t=w,w}catch(w){return m(w instanceof Error?w.message:String(w)),null}};return{computeProjection:w=>{const x=++i,M=(async()=>{const j=y();return j!==null?new Promise((z,A)=>{c.set(x,{resolve:z,reject:A}),j.postMessage({id:x,inputs:w})}):n(w)})();return Object.defineProperty(M,"requestId",{value:x,enumerable:!1}),M},terminateWorker(){const w=t;t=null;const x=[...c.values()];c.clear();for(const _ of x)_.reject(new Error("engine.worker: client terminated"));try{w==null||w.terminate()}catch{}},get usingFallback(){return a},tryApply:w=>w<=s?!1:(s=w,!0)}}let Lf=null;function nN(){return Lf===null&&(Lf=eN()),Lf}const tN=250;function aN(e){const n=e.delayMs??tN;let t=null,a=0,r=0,i=!1;const s=()=>{t!==null&&(clearTimeout(t),t=null);const c=++a;r=c,Promise.resolve().then(()=>e.run(c)).then(f=>{!i&&r===c&&e.publish(f,c)},f=>{!i&&r===c&&e.fail(f,c)})};return{schedule(){i=!1,t!==null&&clearTimeout(t),t=setTimeout(s,n)},flush(){t!==null&&s()},cancel(){i=!0,t!==null&&(clearTimeout(t),t=null)},get pending(){return t!==null},get current(){return a}}}const rN={result:null,loading:!1,error:null};function iN(e,n=nN()){let t=rN;const a=new Set;let r=null;const i=f=>{t=f;for(const m of a)m()},s=n,c=aN({delayMs:e,run:async()=>{const f=r;if(f===null)throw new Error("useProjection: scheduled with no inputs queued");const m=s.computeProjection(f);try{const y=await m;return s.tryApply(m.requestId)?y:null}catch(y){throw i({...t,loading:!1,error:lN(y)}),y}},publish:f=>{i(f===null?{...t,loading:!1}:{result:f,loading:!1,error:null})},fail:()=>{i({...t,loading:!1})}});return{subscribe(f){return a.add(f),()=>a.delete(f)},getSnapshot(){return t},push(f){r=f,t.result===null&&i({...t,loading:!0}),c.schedule()},flush(){c.flush()},dispose(){c.cancel(),a.clear()}}}function lN(e){return e instanceof Error?e.message:String(e)}function O0(e){const n=H.useMemo(()=>iN(),[]);H.useEffect(()=>()=>n.dispose(),[n]);const t=H.useMemo(()=>JSON.stringify(e),[e]);H.useEffect(()=>{n.push(JSON.parse(t))},[n,t]);const a=H.useCallback(i=>n.subscribe(i),[n]),r=H.useSyncExternalStore(a,n.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Ci({children:e,onClick:n,type:t="button",disabled:a=!1,describedBy:r,className:i,hint:s}){const c=[a?r:void 0,s!==void 0?`${String(e)}-hint`:void 0].filter(f=>typeof f=="string").join(" ");return l.jsxs(l.Fragment,{children:[l.jsx("button",{type:t,className:["touch-target",i].filter(Boolean).join(" "),onClick:n,disabled:a,"aria-disabled":a||void 0,"aria-describedby":c===""?void 0:c,children:e}),s!==void 0&&l.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:s})]})}const sN={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},oN={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},uN={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},cN={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function dN({sectionId:e,rows:n,current:t,lang:a,onJump:r}){var s;const i=c=>l.jsx("span",{"data-status-dot":!0,"aria-label":qc(c,a),style:{background:$c[c]??$c.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return l.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[l.jsx("div",{style:{display:"flex"},children:l.jsx("span",{style:cN,children:v(((s=ki.find(c=>c.id===e))==null?void 0:s.title)??{zh:"",en:""},a)})}),l.jsx("div",{"data-product-nav-row":!0,style:sN,children:n.map(c=>{const f=c.item.lessons.length>0&&c.item.reserved!==!0?c.target:void 0,m=c.progress.planned||c.item.reserved===!0||f===void 0,y=t!==void 0&&f!==void 0&&f.session===t.session&&f.unitIndex===t.unitIndex;return l.jsxs("button",{type:"button",disabled:m,"aria-current":y?"true":void 0,"aria-label":`${v(c.item.title,a)}：${qc(c.progress.status,a)}`,onClick:()=>{f!==void 0&&r(f)},style:{...oN,...y?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:m?.55:1},children:[i(c.progress.status),l.jsxs("span",{style:uN,children:[v(c.item.title,a),c.item.reserved===!0?l.jsxs("span",{className:"menu-planned",children:[" ",v(b.menu.reserved,a)]}):null]})]},c.item.id)})})]})}function fN(e){const n=new Date(e);if(Number.isNaN(n.getTime()))return e;const t=a=>String(a).padStart(2,"0");return`${t(n.getHours())}:${t(n.getMinutes())}:${t(n.getSeconds())}`}function hN({lang:e="zh",name:n,version:t,compact:a=!1,progressPct:r,completion:i,onSave:s,onSaveAs:c,saveError:f,lastSavedAt:m,filledCount:y}){const[T,g]=H.useState(!1),[w,x]=H.useState(!1),[_,M]=H.useState(""),[j,z]=H.useState("minor"),[A,D]=H.useState(""),[K,Z]=H.useState(!1),[J,ae]=H.useState(""),[me,ce]=H.useState(""),Ze=((i==null?void 0:i.preparedByName)??"")==="",ln=()=>{M(n),z("minor"),D(""),ae((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),x(!0)},vn=()=>{if(Ze){ae((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),Z(!0);return}s==null||s(),g(!0)},en=a?"2px 8px":"4px 10px",Me=a?6:8;return l.jsxs(l.Fragment,{children:[l.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Me,flexWrap:"wrap",marginTop:a?0:12},children:[l.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:n!==""?n:v(b.reporting.notFilled,e)}),l.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[v(b.version.label,e)," ",t??"—"]}),r!==void 0&&l.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[v(b.home.totalProgress,e)," ",r,"%"]}),l.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Me,flexWrap:"nowrap",flex:"none"},children:[l.jsx("button",{type:"button","data-save-button":!0,onClick:vn,style:{fontSize:12,padding:en},children:v(b.version.save,e)}),l.jsx("button",{type:"button","data-saveas-button":!0,onClick:ln,style:{fontSize:12,padding:en},children:v(b.version.saveAs,e)}),m!=null&&m!==""&&l.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[v(b.version.lastSaved,e)," ",fN(m),y!=null?` · ${String(y)} ${v(b.version.filledUnit,e)}`:""]}),T&&!f&&l.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:v(b.version.saved,e)})]}),f!=null&&f!==""&&l.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[v(b.version.saveFailed,e),"：",f]})]}),w&&l.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":v(b.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.planName,e),l.jsx("input",{"data-saveas-name":!0,value:_,onChange:ne=>M(ne.currentTarget.value),placeholder:v(b.version.planName,e),style:{marginTop:2}})]}),l.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[l.jsx("legend",{children:v(b.version.revisionKind,e)}),l.jsxs("label",{style:{marginRight:12},children:[l.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:j==="minor",onChange:()=>z("minor")})," ",v(b.version.minor,e)]}),l.jsxs("label",{children:[l.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:j==="major",onChange:()=>z("major")})," ",v(b.version.major,e)]})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.version.note,e),l.jsx("input",{"data-saveas-note":!0,value:A,onChange:ne=>D(ne.currentTarget.value),placeholder:v(b.version.notePlaceholder,e),style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.reporting.preparedBy,e),l.jsx("input",{"data-saveas-person-name":!0,value:J,onChange:ne=>ae(ne.currentTarget.value),placeholder:v(b.reporting.preparedBy,e),style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.planInfo.personTitle,e),l.jsx("input",{"data-saveas-person-title":!0,value:me,onChange:ne=>ce(ne.currentTarget.value),placeholder:v(b.planInfo.personTitle,e),style:{marginTop:2}})]}),l.jsxs("p",{style:{fontSize:12,margin:0},children:[v(b.version.nextVersion,e),":"," ",l.jsx("strong",{"data-saveas-preview":!0,children:Db(t,j)})]}),l.jsxs("div",{style:{display:"flex",gap:8},children:[l.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{c==null||c({name:_,kind:j,note:A,preparedByName:J,preparedByTitle:me}),x(!1)},style:{fontSize:12,padding:en},children:v(b.version.confirm,e)}),l.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>x(!1),style:{fontSize:12,padding:en},children:v(b.version.cancel,e)})]})]}),K&&l.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":v(b.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[l.jsx("strong",{style:{fontSize:13},children:v(b.saveinfo.heading,e)}),l.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:v(b.saveinfo.hint,e)}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.reporting.preparedBy,e),l.jsx("input",{"data-saveinfo-person-name":!0,value:J,onChange:ne=>ae(ne.currentTarget.value),placeholder:v(b.reporting.preparedBy,e),style:{marginTop:2}})]}),l.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(b.planInfo.personTitle,e),l.jsx("input",{"data-saveinfo-person-title":!0,value:me,onChange:ne=>ce(ne.currentTarget.value),placeholder:v(b.planInfo.personTitle,e),style:{marginTop:2}})]}),l.jsxs("div",{style:{display:"flex",gap:8},children:[l.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{s==null||s({preparedByName:J,preparedByTitle:me}),Z(!1),g(!0)},style:{fontSize:12,padding:en},children:v(b.version.confirm,e)}),l.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>Z(!1),style:{fontSize:12,padding:en},children:v(b.version.cancel,e)})]})]})]})}const gi=1,ka=3,fa="s1.11-opportunity-analysis",Ma="s1.12-pricing-model",_y={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},mN=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],Vb=["renewalRate"],Dr=["mainProduct","service","thirdParty"],Gb=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],pN=[...new Set(Gb.flatMap(e=>[...e.elementFields]))],vN=[...new Set(Gb.flatMap(e=>[...e.streamFields??[]]))];function yN(e){return e.startsWith("product.stream.")}function Yt(e){return e!==null&&typeof e=="object"?e:{}}function yt(e){return typeof e=="string"?e:void 0}function gN(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function Yc(){return[{category:"mainProduct"}]}function bN(e){const n=Yt(e),t=gN(n.category)?n.category:"mainProduct",a=yt(n.name),r=yt(n.why);return a===void 0&&r===void 0?{category:t}:{category:t,name:a,why:r}}function xN(e){const n=[];for(const t of Dr){const a=Yt(e[t]);if(a.used===!1)continue;const r=yt(a.name),i=yt(a.why);n.push(r===void 0&&i===void 0?{category:t}:{category:t,name:r,why:i})}return n.length>0?n:Yc()}function $f(e){const n=Yt(e),t=typeof n.streamCount=="number"&&Number.isInteger(n.streamCount)?Math.min(ka,Math.max(gi,n.streamCount)):gi,a=Yt(n.streamWhy),r={1:"",2:"",3:""};for(const x of["1","2","3"]){const _=yt(a[x]);_!==void 0&&(r[x]=_)}const i=Yt(n.elements),s=["1","2","3"].some(x=>i[x]!==void 0),f=Dr.some(x=>i[x]!==void 0)&&!s?xN(i):void 0,m={};for(const x of["1","2","3"]){const _=i[x];if(Array.isArray(_)){const M=_.slice(0,ka).map(bN);m[x]=M.length>0?M:Yc()}else f!==void 0?m[x]=f.map(M=>({...M})):m[x]=Yc()}const y=Yt(n.pricingWhy);let T;for(const x of["1","2","3"]){const _=Yt(y[x]),M={};for(const j of Dr){const z=Yt(_[j]),A=yt(z.positioning),D=yt(z.priceWhy)??A,K=yt(z.changeStrategy),Z=yt(z.marginWhy),J=yt(z.channelWhy),ae=yt(z.modelWhy);D===void 0&&K===void 0&&Z===void 0&&J===void 0&&ae===void 0||(M[j]={...D!==void 0?{priceWhy:D}:{},...K!==void 0?{changeStrategy:K}:{},...Z!==void 0?{marginWhy:Z}:{},...J!==void 0?{channelWhy:J}:{},...ae!==void 0?{modelWhy:ae}:{}})}Object.keys(M).length>0&&(T={...T??{},[x]:M})}const g=Yt(n.pricingWhyRs);let w;for(const x of["1","2","3"]){const _=Number(x),M=SN({elements:m},_),j=Yt(y[x]),z=Z=>{for(const J of M){const ae=yt(Yt(j[J])[Z]);if(ae!==void 0&&ae.trim()!=="")return ae}},A=Yt(g[x]),D=yt(A.priceWhy)??z("priceWhy"),K=yt(A.changeStrategy)??z("changeStrategy");(D!==void 0||K!==void 0)&&(w={...w??{},[x]:{...D!==void 0?{priceWhy:D}:{},...K!==void 0?{changeStrategy:K}:{}}})}return{streamCount:t,streamWhy:r,elements:m,...T!==void 0?{pricingWhy:T}:{},...w!==void 0?{pricingWhyRs:w}:{}}}function Wl(e,n){return e.elements[String(n)]??Yc()}function SN(e,n){const t=[];for(const a of Wl(e,n))t.includes(a.category)||t.push(a.category);return t}function Oo(e,n){return Wl(e,n).map((t,a)=>Dr[Math.min(a,Dr.length-1)])}function wN(e,n){const t=Math.min(ka,Math.max(gi,Math.floor(n))),a=e.slice(0,t);for(;a.length<t;){const r=new Set(a.map(s=>s.category)),i=Dr.find(s=>!r.has(s))??"mainProduct";a.push({category:i})}return a}function TN(e,n,t){const a=Wl(n,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Oo(n,e);if(r.length===0)return!1;for(const i of vN){const s=`product.stream.${String(e)}.${i}`;if(t[s]===void 0)return!1}for(const i of r)for(const s of pN){const c=`product.stream.${String(e)}.element.${i}.${s}`;if(t[c]===void 0)return!1}return!0}function Qb(e){const[n,t]=H.useState(()=>$f(void 0)),[a,r]=H.useState(!0),[i,s]=H.useState(null);H.useEffect(()=>{let f=!0;return r(!0),Lc().then(()=>tc(e)).then(m=>{f&&(t($f(m==null?void 0:m.bundling)),r(!1),s(null))}).catch(m=>{f&&(r(!1),s(m instanceof Error?m.message:String(m)))}),()=>{f=!1}},[e]);const c=H.useCallback(f=>{const m=$f(f);t(m),N0(e,{bundling:m}).then(()=>s(null)).catch(y=>s(y instanceof Error?y.message:String(y)))},[e]);return{bundling:n,loading:a,error:i,update:c}}function _i({children:e,labelledBy:n,className:t,as:a="section"}){const r=a;return l.jsx(r,{className:["card",t].filter(Boolean).join(" "),...n!==void 0?{"aria-labelledby":n}:{},children:e})}const Oy=e=>{let n;const t=new Set,a=(m,y)=>{const T=typeof m=="function"?m(n):m;if(!Object.is(T,n)){const g=n;n=y??(typeof T!="object"||T===null)?T:Object.assign({},n,T),t.forEach(w=>w(n,g))}},r=()=>n,c={setState:a,getState:r,getInitialState:()=>f,subscribe:m=>(t.add(m),()=>t.delete(m))},f=n=e(a,r,c);return c},EN=e=>e?Oy(e):Oy;function zN(e,n){for(const t of Object.keys(e))if(!(t in n)||e[t]!==n[t])return!0;for(const t of Object.keys(n))if(!(t in e))return!0;return!1}function ic(e){return zN(e.values,e.saved)}function jN(e){const n=[["online",["onlineOwn","onlineThird"]],["store",["storeOwn","storeThird"]]];for(const t of[1,2,3])for(const[a,[r,i]]of n){const s=`gtm.stream.${t}.channelMix.${a}`,c=`gtm.stream.${t}.channelMix.${r}`,f=`gtm.stream.${t}.channelMix.${i}`;e[s]===!0&&!(c in e)&&!(f in e)&&(e[c]=!0,e[f]=!0)}}function NN(e){return EN()((t,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},s=()=>{i(),r=setTimeout(()=>{r=null;const c=a();!c.loading&&ic(c)&&c.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(c,f){const m={...a().values,[c]:f};t({values:m}),s()},reset(c){const{values:f,saved:m}=a();if(!(c in f))return;const y={...f};c in m?y[c]=m[c]:delete y[c],t({values:y})},async load(){try{await Lc();const c=await je.plans.get(e),f={...(c==null?void 0:c.values)??{}};jN(f);const m={...f,...a().values};t({values:m,saved:f,loading:!1,error:null,lastSavedAt:(c==null?void 0:c.updatedAt)??null})}catch(c){t({loading:!1,error:c instanceof Error?c.message:String(c)})}},async save(){const{planId:c,loading:f}=a();if(!f){i();try{let m=0;for(;ic(a())&&m<50;){const y=a().values;await Mz(c,y),t({saved:{...y},error:null,lastSavedAt:new Date().toISOString()}),m+=1}}catch(m){throw t({error:m instanceof Error?m.message:String(m)}),m}}},flushPending(){i();const c=a();!c.loading&&ic(c)&&c.save().catch(()=>{})}}})}function CN(e){const n=H.useMemo(()=>NN(e),[e]);H.useEffect(()=>{n.getState().load()},[n]);const t=H.useSyncExternalStore(n.subscribe,n.getState);return{values:t.values,setValue:t.setValue,reset:t.reset,save:t.save,flushPending:n.getState().flushPending,dirty:ic(t),loading:t.loading,error:t.error,lastSavedAt:t.lastSavedAt}}function _N({id:e,min:n,max:t,step:a,value:r,onChange:i,minLabel:s,maxLabel:c,disabled:f=!1}){return l.jsxs("div",{className:"slider-row",children:[l.jsx("input",{id:e,type:"range",className:"slider",min:n,max:t,step:a,value:Number.isFinite(r)?r:n,disabled:f,onChange:m=>i(Number(m.currentTarget.value)),"aria-valuetext":String(r)}),l.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[s,l.jsx("span",{className:"slider-bounds-sep",children:" → "}),c]})]})}function ON(e,n,t){const a=t-n;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return AN(a/100);default:return 1}}function AN(e){if(!(e>0))return 1;const n=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/n)*n)}function Rr(e){e.currentTarget.select()}const MN=[1,3,6,12,24];function Zb(e){var n;return((n=e.sanityRules)==null?void 0:n.some(t=>t.id==="termInteger"))??!1}function DN(e,n){return Zb(e)?`${n}-input-term1`:`${n}-input`}function ho({driver:e,value:n,lang:t,violations:a,onChange:r,displayLabel:i,noSlider:s=!1,dense:c=!1}){const f=H.useId(),m=DN(e,f),y=`${f}-hint`,T=`${f}-error`,g=a.filter(j=>j.level==="error"),w=a.filter(j=>j.level==="warning"),[x,_]=e.validRange??[void 0,void 0],M=x!==void 0&&_!==void 0&&typeof n=="number";return l.jsxs("div",{"data-driver-id":e.id,className:["field",c?"field-dense":"",g.length>0?"field-error":""].filter(Boolean).join(" "),children:[l.jsx("div",{className:"field-head",children:l.jsx("label",{className:"field-label",htmlFor:m,children:i??v(e.label,t)})}),l.jsx("p",{className:"field-question",children:v(e.question,t)}),l.jsx(RN,{driver:e,inputId:m,uid:f,value:n,lang:t,onChange:r,describedBy:[x!==void 0?y:"",g.length>0?T:""].filter(Boolean).join(" ")}),M&&!s&&l.jsx(_N,{id:`${f}-slider`,min:x,max:_,step:ON(e.unit,x,_),value:typeof n=="number"?n:x,onChange:r,minLabel:pr(x,e,t),maxLabel:pr(_,e,t)}),x!==void 0&&_!==void 0&&l.jsxs("p",{id:y,className:"hint",children:[v(b.form.range,t),": ",pr(x,e,t)," –"," ",pr(_,e,t)]}),l.jsxs("div",{id:T,className:"field-messages",role:"status","aria-live":"polite",children:[g.map(j=>l.jsx("p",{className:"msg-error",children:v(j.message,t)},j.ruleId)),w.map(j=>l.jsx("p",{className:"msg-warning",children:v(j.message,t)},j.ruleId))]})]})}function RN({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:s}){var c,f,m,y;if(Zb(e))return l.jsx(kN,{driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:s});switch(e.unit){case"enum":return l.jsx("select",{id:n,value:String(a),"aria-describedby":s||void 0,onChange:T=>i(T.currentTarget.value),children:(e.enumValues??[]).map(T=>l.jsx("option",{value:T,children:T},T))});case"boolean":return l.jsx("input",{id:n,type:"checkbox",checked:a===!0,"aria-describedby":s||void 0,onChange:T=>i(T.currentTarget.checked)});case"text":return l.jsx("input",{id:n,type:"text",value:typeof a=="string"?a:"","aria-describedby":s||void 0,onChange:T=>i(T.currentTarget.value)});default:{if(e.unit==="percent"){const T=typeof a=="number"?a:Number.NaN,g=Number.isFinite(T)?String(Math.round(T*1e8)/1e6):"",w=x=>x===void 0?void 0:Math.round(x*1e8)/1e6;return l.jsxs("span",{className:"pct-input",children:[l.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Rr,value:g,min:w((c=e.validRange)==null?void 0:c[0]),max:w((f=e.validRange)==null?void 0:f[1]),step:1,"aria-describedby":s||void 0,onChange:x=>{const _=x.currentTarget.valueAsNumber;i(Number.isNaN(_)?_:_/100)}}),l.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return l.jsx("input",{id:n,type:"number",inputMode:"decimal",onFocus:Rr,value:typeof a=="number"?a:"",min:(m=e.validRange)==null?void 0:m[0],max:(y=e.validRange)==null?void 0:y[1],step:e.unit==="ratio"?.01:1,"aria-describedby":s||void 0,onChange:T=>i(T.currentTarget.valueAsNumber)})}}}function kN({driver:e,inputId:n,uid:t,value:a,lang:r,onChange:i,describedBy:s}){const[c,f]=e.validRange??[1,60],m=typeof a=="number"?a:Number(a),y=Number.isFinite(m)?m:c,T=MN.filter(z=>z>=c&&z<=f),g=T.includes(y),w=`${t}-term`,x=`${t}-term-other`,[_,M]=H.useState(!1),j=_||!g;return l.jsxs("div",{className:"term-control",children:[l.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":v(e.label,r),children:T.map((z,A)=>l.jsxs("label",{className:"term-choice",htmlFor:A===0?n:`${t}-term${z}`,children:[l.jsx("input",{id:A===0?n:`${t}-term${z}`,type:"radio",name:w,value:z,checked:!j&&y===z,onChange:()=>{M(!1),i(z)}}),l.jsx("span",{className:"term-choice-text",children:z})]},z))}),l.jsxs("div",{className:"term-escape",children:[l.jsxs("label",{className:"term-escape-label",htmlFor:x,children:[l.jsx("input",{id:x,type:"radio",name:w,checked:j,onChange:()=>M(!0)}),l.jsx("span",{children:v(b.form.other,r)})]}),l.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:Rr,min:c,max:f,step:1,value:j?y:"",disabled:!j,"aria-label":`${v(b.form.other,r)} — ${v(b.form.range,r)} ${c}–${f}`,"aria-describedby":s||void 0,onChange:z=>i(z.currentTarget.valueAsNumber)}),l.jsx("span",{className:"hint","aria-hidden":"true",children:v(b.form.monthsSuffix,r)})]})]})}function pr(e,n,t){if(!Number.isFinite(e))return String(e);const a=t==="zh"?"zh-TW":"en-US";return n.unit==="percent"||n.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):n.unit==="currency"||n.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function xs(e,n){const t=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const s=`${n}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){t.push(l.jsx("code",{className:"md-code",children:r.slice(1,-1)},s));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){t.push(l.jsx("strong",{children:r.slice(2,-2)},s));return}r!==""&&t.push(r)}),t}function Ay(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(n=>n.trim())}function BN(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function UN({source:e}){const n=e.split(`
`),t=[];let a=0;for(;a<n.length;){const i=n[a].trim();if(i===""){a+=1;continue}const s=/^(#{1,6})\s+(.*)$/.exec(i);if(s!==null){const m=Math.min(s[1].length+1,6),y=`h-${String(a)}`,T=xs(s[2],y);t.push(m===2?l.jsx("h3",{children:T},y):m===3?l.jsx("h4",{children:T},y):l.jsx("h5",{children:T},y)),a+=1;continue}if(i.startsWith("|")&&a+1<n.length&&BN(n[a+1].trim())){const m=Ay(i);a+=2;const y=[];for(;a<n.length&&n[a].trim().startsWith("|");)y.push(Ay(n[a].trim())),a+=1;const T=`t-${String(a)}`;t.push(l.jsx("div",{className:"wide-scroll",children:l.jsxs("table",{className:"md-table",children:[l.jsx("thead",{children:l.jsx("tr",{children:m.map((g,w)=>l.jsx("th",{scope:"col",children:xs(g,`${T}-h${String(w)}`)},`${T}-h${String(w)}`))})}),l.jsx("tbody",{children:y.map((g,w)=>l.jsx("tr",{children:g.map((x,_)=>l.jsx("td",{children:xs(x,`${T}-r${String(w)}c${String(_)}`)},`${T}-r${String(w)}c${String(_)}`))},`${T}-r${String(w)}`))})]})},T));continue}if(/^[-*]\s+/.test(i)){const m=[];for(;a<n.length&&/^[-*]\s+/.test(n[a].trim());)m.push(n[a].trim().replace(/^[-*]\s+/,"")),a+=1;const y=`l-${String(a)}`;t.push(l.jsx("ul",{children:m.map((T,g)=>l.jsx("li",{children:xs(T,`${y}-${String(g)}`)},`${y}-${String(g)}`))},y));continue}const c=[i];for(a+=1;a<n.length&&n[a].trim()!==""&&!/^#{1,6}\s/.test(n[a].trim())&&!/^[-*]\s+/.test(n[a].trim())&&!n[a].trim().startsWith("|");)c.push(n[a].trim()),a+=1;const f=`p-${String(a)}`;t.push(l.jsx("p",{children:xs(c.join(" "),f)},f))}return l.jsx("div",{className:"prose",children:t})}function Xb({lessons:e,progress:n,lang:t,onMark:a}){const[r,i]=H.useState(!1),[s,c]=H.useState({}),[f,m]=H.useState({});return H.useEffect(()=>{if(!r){c({}),m({});return}let y=!1;return(async()=>{const T={},g={};for(const w of e){const x=await Mb(w.id);x!==void 0&&(T[w.id]=x);const _=await ct(w.id);_!==void 0&&(g[w.id]=_)}y||(c(T),m(g))})(),()=>{y=!0}},[r,e.map(y=>y.id).join("|")]),H.useEffect(()=>{if(!r)return;const y=T=>{T.key==="Escape"&&i(!1)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[r]),e.length===0?null:l.jsxs("span",{className:"lesson-balloon",children:[l.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(y=>!y),children:v(b.teaching.button,t)}),r&&l.jsxs("div",{role:"dialog","aria-label":v(b.teaching.balloonAria,t),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[l.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":v(b.teaching.close,t),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:v(b.teaching.closeGlyph,t)}),e.map(y=>{const T=n[y.id]??"todo";return l.jsxs("section",{"data-lesson-id":y.id,children:[l.jsx("h3",{children:v(y.title,t)}),l.jsxs("p",{className:"hint",children:[y.runtimeMinutes," ",v(b.unit.runtime,t)," ·"," ",v(b.unit.outcome,t)]}),l.jsx("p",{children:v(y.learningOutcome,t)}),l.jsx(UN,{source:s[y.id]??y.body}),l.jsxs("div",{className:"mark-row",children:[l.jsx(Ci,{onClick:()=>a(y.id,"read"),children:v(b.unit.markRead,t)}),l.jsx(Ci,{onClick:()=>a(y.id,"done"),children:v(b.unit.markDone,t)}),(T==="read"||T==="done")&&l.jsx("span",{className:"hint",children:v(T==="done"?b.unit.done:b.unit.read,t)})]})]},y.id)}),l.jsx("div",{className:"mark-row",children:(()=>{const y=e.map(T=>f[T.id]).find(T=>T!==void 0);return l.jsx("button",{type:"button","data-video-slot":!0,disabled:y===void 0,onClick:()=>{y!==void 0&&pd(y)},children:v(b.teaching.videoSlot,t)})})()})]})]})}function kr(e){const n=e.slice(e.lastIndexOf(".")+1),t=/^q(\d+)$/.exec(n);if(t!==null)return{kind:"quarter",n:Number(t[1])};const a=/^(?:y?)(\d+)$/.exec(n);if(a!==null)return{kind:"year",n:Number(a[1])}}function hm(e){const n=e.lastIndexOf(".");return n>0?e.slice(0,n):e}function HN(e){const n=[];let t=[],a=Number.NaN;for(const r of e.drivers){const i=kr(r.id),s=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;s!==a&&(t.length>0&&n.push(t),t=[],a=s),t.push(r)}return t.length>0&&n.push(t),n}function LN(e,n){let t=0;const a=Math.min(e.length,n.length);for(;t<a&&e[t]===n[t];)t+=1;return e.slice(0,t)}function Fb(e,n){if(e.length===0)return"";const t=e.map(f=>v(f.label,n));let a=t.reduce((f,m)=>LN(f,m),t[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const s=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));s>0&&(a=a.slice(0,s));const c=a.lastIndexOf(" ");return c>0&&(a=a.slice(0,c)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:t[0]}function $N({values:e,width:n=96,height:t=28}){const a=e.filter(w=>typeof w=="number"&&Number.isFinite(w));if(a.length===0)return null;const r=Math.min(0,...a),s=Math.max(0,...a)-r||1,c=2,f=t-3,m=f-c,y=f-(0-r)/s*m,T=n/e.length,g=T*.6;return l.jsx("svg",{className:"sparkline",width:n,height:t,"aria-hidden":"true","data-testid":"sparkline",children:e.map((w,x)=>{if(typeof w!="number"||!Number.isFinite(w))return null;const _=f-(w-r)/s*m,M=Math.min(_,y),j=Math.abs(y-_);return l.jsx("rect",{x:Number((x*T+(T-g)/2).toFixed(1)),y:Number(M.toFixed(1)),width:Number(g.toFixed(1)),height:Number(j.toFixed(1)),fill:"currentColor"},x)})})}function A0({series:e,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:s,teaching:c}){const f=s??Fb(e.drivers,a),m=HN(e),y=e.drivers[0].question,T=e.drivers.map(w=>{const x=t==null?void 0:t[w.id];return typeof x=="number"&&Number.isFinite(x)?x:void 0}),g=(c==null?void 0:c.lessonsFor(e.drivers.map(w=>w.id)))??[];return l.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[l.jsxs("div",{className:"field-head",children:[l.jsx("span",{className:"field-label",children:f}),g.length>0&&c!==void 0&&l.jsx(Xb,{lessons:g,progress:c.progress,lang:a,onMark:c.onMark})]}),l.jsx("p",{className:"field-question",children:v(y,a)}),l.jsx($N,{values:T}),l.jsx("div",{className:"series-cells",children:m.map((w,x)=>{const _=w[0],M=kr(_.id),j=(M==null?void 0:M.kind)==="quarter"?1:(M==null?void 0:M.n)??1;return l.jsxs("div",{className:"series-group",children:[l.jsx("span",{className:"series-year",children:v(b.summary.yearN,a).replace("{n}",String(j))}),l.jsx("div",{className:"series-cells-row",children:w.map(z=>l.jsx(YN,{driver:z,value:n[z.id]??qN(z),lang:a,violations:r.filter(A=>A.driverId===z.id),onChange:A=>i(z.id,A)},z.id))})]},`group-${String(x)}`)})})]})}function qN(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function YN({driver:e,value:n,lang:t,violations:a,onChange:r}){const s=`${H.useId()}-error`,[c,f]=e.validRange??[void 0,void 0],m=a.filter(x=>x.level==="error"),y=a.filter(x=>x.level==="warning"),T=kr(e.id),g=(T==null?void 0:T.kind)==="quarter"?v(b.form.quarterCol,t).replace("{n}",String(T.n)):void 0,w=c!==void 0&&f!==void 0?`${v(b.form.range,t)}: ${pr(c,e,t)} – ${pr(f,e,t)}`:void 0;return l.jsxs("div",{"data-driver-id":e.id,className:["series-cell",m.length>0?"field-error":""].filter(Boolean).join(" "),children:[g!==void 0&&l.jsx("span",{className:"series-sub","aria-hidden":"true",children:g}),e.unit==="percent"?l.jsxs("span",{className:"pct-input",children:[l.jsx("input",{type:"number",inputMode:"decimal",onFocus:Rr,value:typeof n=="number"?String(Math.round(n*1e8)/1e6):"","aria-label":v(e.label,t),"aria-describedby":m.length>0||y.length>0?s:void 0,title:w,min:c===void 0?void 0:Math.round(c*1e8)/1e6,max:f===void 0?void 0:Math.round(f*1e8)/1e6,step:1,onChange:x=>{const _=x.currentTarget.valueAsNumber;r(Number.isNaN(_)?_:_/100)}}),l.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):l.jsx("input",{type:"number",inputMode:"decimal",onFocus:Rr,value:typeof n=="number"?n:"","aria-label":v(e.label,t),"aria-describedby":m.length>0||y.length>0?s:void 0,title:w,min:c,max:f,step:e.unit==="ratio"?.01:1,onChange:x=>r(x.currentTarget.valueAsNumber)}),l.jsxs("div",{id:s,className:"field-messages",role:"status","aria-live":"polite",children:[m.map(x=>l.jsx("p",{className:"msg-error",children:v(x.message,t)},x.ruleId)),y.map(x=>l.jsx("p",{className:"msg-warning",children:v(x.message,t)},x.ruleId))]})]})}function oi({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i,labelFor:s,teaching:c,dense:f=!1}){return e.length===0?null:l.jsx(l.Fragment,{children:e.map(m=>m.kind==="series"?l.jsx(A0,{series:m.series,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:s==null?void 0:s(m.series.drivers[0].id),teaching:c},m.series.base):l.jsxs("div",{className:"field-row",children:[l.jsx(ho,{driver:m.driver,value:n[m.driver.id]??PN(m.driver),lang:a,violations:r.filter(y=>y.driverId===m.driver.id),onChange:y=>i(m.driver.id,y),displayLabel:s==null?void 0:s(m.driver.id),dense:f}),!f&&c!==void 0&&(()=>{const y=c.lessonsFor([m.driver.id]);return y.length>0?l.jsx(Xb,{lessons:y,progress:c.progress,lang:a,onMark:c.onMark}):null})()]},m.driver.id))})}function PN(e){const n=e.default;return Array.isArray(n)?n[0]??0:n}function mo(e,n){const t=new Map;for(const i of n){const s=hm(i.id),c=t.get(s);c!==void 0?c.push(i):t.set(s,[i])}const a=[],r=new Set;for(const i of e){const s=hm(i.id);if(r.has(s))continue;const c=t.get(s);c!==void 0&&c.length>=2&&kr(i.id)!==void 0?(r.add(s),a.push({kind:"series",series:{base:s,drivers:[...c].sort((f,m)=>{const y=T=>{const g=kr(T);return g===void 0?0:g.kind==="quarter"?g.n:1e3+g.n};return y(f.id)-y(m.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function IN(e,n,t){return n.filter(a=>a.session===e&&!t.has(a.id))}function My({drivers:e,values:n,lang:t,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const s="advanced-heading",c=e.map(f=>({kind:"single",driver:f}));return l.jsxs("details",{className:"advanced",children:[l.jsxs("summary",{id:s,className:"advanced-summary",children:[v(b.form.advanced,t),l.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),l.jsx("p",{className:"hint",children:v(b.form.advancedHint,t)}),l.jsx(oi,{rows:c,values:n,lang:t,violations:a,onChange:r,labelFor:i,dense:!0})]})}function Ss(e){return`product.stream.${e}.name`}const Dy=[{category:"mainProduct"}];function qf(e,n){var t;return e.length<=gi?!0:((t=e[n])==null?void 0:t.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function KN(e,n){const t=[];return e.every(a=>a.category!=="mainProduct")&&t.push(v(b.revenue.validationCoreTech,n)),e.some(a=>(a.why??"").trim().length===0)&&t.push(v(b.revenue.validationWhy,n)),t}function Nu({lang:e,title:n,hint:t,children:a}){const[r,i]=H.useState(!1);return l.jsxs("div",{className:"question",children:[l.jsxs("div",{className:"question-head",children:[l.jsx("p",{className:"question-title",children:n}),l.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(s=>!s),children:v(b.teaching.button,e)})]}),l.jsx("p",{className:"hint","data-hint":!0,children:t}),r&&l.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[l.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":v(b.teaching.close,e),onClick:()=>i(!1),children:v(b.teaching.closeGlyph,e)}),l.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:v(b.teaching.videoSlot,e)}),l.jsx("p",{className:"hint",children:v(b.revenue.tutorialPlaceholder,e)})]}),a]})}function VN({planId:e,lang:n,values:t,onChange:a,bundlingState:r,unfilledStreams:i}){const s=Qb(e),{bundling:c,loading:f,update:m}=r??s,[y,T]=H.useState(1),[g,w]=H.useState(0),[x,_]=H.useState(null),[M,j]=H.useState({}),z=c.streamCount,A=Array.from({length:z},(F,de)=>de+1),D=Math.min(y,z),K=Wl(c,D),Z=Math.min(g,K.length-1),J=K[Z],ae=F=>{m({...c,streamWhy:{...c.streamWhy,[String(D)]:F}})},me=F=>{m({...c,elements:{...c.elements,[String(D)]:F}})},ce=(F,de)=>{me(K.map((I,re)=>re===F?{...I,...de}:I))},Ze=()=>{if(z>=ka)return;_(null);const F=z+1,de=String(F);m({...c,streamCount:F,streamWhy:{...c.streamWhy,[de]:""},elements:{...c.elements,[de]:Dy.map(re=>({...re}))}});const I=Ss(F);j(re=>({...re,[I]:""})),a(I,""),T(F),w(0)},ln=F=>{if(z<=gi)return;const de=z-1,I=String(F);m({...c,streamCount:de,streamWhy:{...c.streamWhy,[I]:""},elements:{...c.elements,[I]:Dy.map(ge=>({...ge}))}});const re=Ss(F);j(ge=>({...ge,[re]:""})),a(re,""),T(ge=>Math.min(ge,de)),w(0),_(null)},vn=()=>{K.length>=ka||(_(null),me(wN(K,K.length+1)),w(K.length))},en=F=>{qf(K,F)||(me(K.filter((de,I)=>I!==F)),w(de=>Math.max(0,Math.min(de,K.length-2))),_(null))},Me=KN(K,n),ne=F=>{const de=Ss(F);if(de in M)return M[de]??"";const I=t[de];return typeof I=="string"?I:""},he=ne(D).trim();return l.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":fa,"data-ready":f?"false":"true",children:[l.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:l.jsx(Nu,{lang:n,title:v(b.revenue.createTitle,n),hint:v(b.revenue.createHint,n),children:l.jsxs("div",{className:"rs-actions",children:[l.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:z>=ka,onClick:Ze,children:v(b.revenue.addRS,n)}),l.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:A.map(F=>{const de=v(b.bundling.streamTab,n).replace("{n}",String(F)),I=ne(F).trim(),re=(x==null?void 0:x.kind)==="stream"&&x.slot===F;return l.jsxs("span",{className:"rs-tab-wrap",children:[l.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":F,"aria-selected":F===D,onClick:()=>{T(F),w(0),_(null)},children:[(i==null?void 0:i[F])===!0&&l.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),I.length>0?I:de]}),l.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":F,"aria-label":v(b.revenue.deleteRS,n),title:v(b.revenue.deleteRS,n),disabled:z<=gi,onClick:()=>{z>gi&&_({kind:"stream",slot:F})},children:"×"}),re&&l.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":F,children:[l.jsx("span",{className:"rs-bubble-msg",children:v(b.revenue.deleteRS,n)}),l.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>ln(F),children:v(b.revenue.confirmDelete,n)}),l.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>_(null),children:v(b.version.cancel,n)})]})]},F)})})]})})}),l.jsxs("fieldset",{className:"bundling-stream","data-stream-section":D,children:[l.jsx("legend",{children:he.length>0?he:v(b.bundling.streamTab,n).replace("{n}",String(D))}),l.jsx("div",{"data-stream-name-question":!0,children:l.jsx(Nu,{lang:n,title:v(b.bundling.streamName,n),hint:v(b.revenue.nameHint,n),children:l.jsx("input",{type:"text","data-driver-id":Ss(D),"data-stream-field":"name",value:ne(D),placeholder:v(b.bundling.streamNamePlaceholder,n),onChange:F=>{const de=Ss(D);j(I=>({...I,[de]:F.target.value})),a(de,F.target.value)}})})}),l.jsx("div",{"data-stream-why-question":!0,children:l.jsx(Nu,{lang:n,title:v(b.revenue.valueProp,n),hint:v(b.revenue.whyHint,n),children:l.jsx("textarea",{"data-stream-field":"why",value:c.streamWhy[String(D)]??"",placeholder:v(b.revenue.valuePropPlaceholder,n),onChange:F=>ae(F.target.value)})})}),l.jsx("div",{"data-component-question":!0,children:l.jsx(Nu,{lang:n,title:v(b.revenue.componentHeading,n),hint:v(b.revenue.componentHint,n),children:l.jsxs("div",{className:"rs-actions",children:[l.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:K.length>=ka,onClick:vn,children:v(b.revenue.addComponent,n)}),l.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:K.map((F,de)=>l.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${D}.${de+1}`,"aria-selected":de===Z,onClick:()=>{w(de),_(null)},children:[l.jsx("span",{className:"cat-dot","data-cat-dot":F.category,"aria-hidden":"true"}),v(b.revenue.componentTab,n).replace("{i}",String(de+1))]},de))})]})})}),J!==void 0&&l.jsxs("div",{className:"bundling-entry","data-component-entry":`${D}.${Z+1}`,children:[l.jsxs("div",{className:"bundling-entry-head",children:[l.jsx("span",{className:"bundling-entry-no",children:Z+1}),l.jsx("select",{"data-component-category":!0,value:J.category,onChange:F=>ce(Z,{category:F.target.value}),children:Dr.map(F=>l.jsx("option",{value:F,children:v(b.bundling.elements[F],n)},F))}),l.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":v(b.revenue.deleteComponent,n),title:v(b.revenue.deleteComponent,n),disabled:qf(K,Z),onClick:()=>{qf(K,Z)||_({kind:"component",slot:Z})},children:"×"}),(x==null?void 0:x.kind)==="component"&&x.slot===Z&&l.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[l.jsx("span",{className:"rs-bubble-msg",children:v(b.revenue.deleteComponent,n)}),l.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>en(Z),children:v(b.revenue.confirmDelete,n)}),l.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>_(null),children:v(b.version.cancel,n)})]})]}),l.jsxs("label",{className:"bundling-field",children:[l.jsx("span",{children:v(b.revenue.entryName,n)}),l.jsx("input",{type:"text","data-component-name":!0,value:J.name??"",placeholder:v(b.bundling.elementNamePlaceholder,n),onChange:F=>ce(Z,{name:F.target.value})})]}),l.jsxs("label",{className:"bundling-field",children:[l.jsx("span",{children:v(b.revenue.entryWhy,n)}),l.jsx("textarea",{"data-component-why":!0,value:J.why??"",placeholder:v(b.revenue.entryWhyPlaceholder,n),onChange:F=>ce(Z,{why:F.target.value})})]})]}),l.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:Me.map(F=>l.jsx("p",{className:"validation",children:F},F))})]})]})}const Wr="product.capex.method",GN="product.capex.pctOfRevenue",QN="product.capex.floor",ZN="product.capex.manual";function XN({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const s=new Map;let c;for(const x of e)x.kind==="single"?s.set(x.driver.id,x.driver):x.series.base===ZN&&(c=x.series);const f=s.get(Wr),m=s.get(GN),y=s.get(QN),T=String(n[Wr]??"N")!=="Y",g=r.filter(x=>x.driverId===Wr&&x.level==="error"),w=r.filter(x=>x.driverId===Wr&&x.level==="warning");return l.jsxs("div",{"data-capex-form":!0,children:[f!==void 0&&l.jsxs("div",{className:"field","data-driver-id":Wr,"data-capex-method":!0,children:[l.jsx("div",{className:"field-head",children:l.jsx("span",{className:"field-label",children:v(f.label,a)})}),l.jsx("p",{className:"field-question",children:v(f.question,a)}),l.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":v(f.label,a),children:[l.jsxs("label",{className:"capex-choice",children:[l.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:T,onChange:()=>i(Wr,"N")}),l.jsx("span",{children:v(b.capex.yes,a)})]}),l.jsxs("label",{className:"capex-choice",children:[l.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!T,onChange:()=>i(Wr,"Y")}),l.jsx("span",{children:v(b.capex.no,a)})]})]}),l.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[g.map(x=>l.jsx("p",{className:"msg-error",children:v(x.message,a)},x.ruleId)),w.map(x=>l.jsx("p",{className:"msg-warning",children:v(x.message,a)},x.ruleId))]})]}),T?l.jsxs(l.Fragment,{children:[m!==void 0&&l.jsx(ho,{driver:m,value:n[m.id]??m.default,lang:a,violations:r.filter(x=>x.driverId===m.id),onChange:x=>i(m.id,x),noSlider:!0}),y!==void 0&&l.jsx(ho,{driver:y,value:n[y.id]??y.default,lang:a,violations:r.filter(x=>x.driverId===y.id),onChange:x=>i(y.id,x),noSlider:!0})]}):c!==void 0&&l.jsx(A0,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:v(b.capex.budgetHeading,a)})]})}function FN(e){return`product.stream.${e}.name`}function WN(e,n,t){const a=n[FN(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:v(b.bundling.streamTab,t).replace("{n}",String(e))}function JN(e,n){const t=typeof e.name=="string"?e.name.trim():"";return t.length>0?t:v(b.bundling.elements[e.category],n)}function eC({bundling:e,values:n,lang:t}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return l.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":v(b.tree.ariaLabel,t),children:[l.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:v(b.tree.root,t)}),l.jsx("div",{className:"revenue-tree-card",children:l.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const s=(e==null?void 0:e.elements[String(i)])??[];return l.jsxs("li",{"data-tree-stream":i,children:[l.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:WN(i,n,t)}),l.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:s.map((c,f)=>l.jsx("li",{"data-tree-element":c.category,children:l.jsx("span",{className:"revenue-tree-node",children:JN(c,t)})},`${c.category}-${f}`))})]},i)})})}),l.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Dr.map(i=>l.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[l.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),v(b.bundling.elements[i],t)]},i))})]})}function Wb({streams:e,active:n,names:t,lang:a,onSelect:r,unfilled:i}){return l.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":v(b.bundling.streamTablistAria,a),children:e.map(s=>{var c;return l.jsxs("button",{type:"button",role:"tab","data-stream-tab":s.index,"aria-selected":s.index===n,disabled:s.locked===!0,title:s.locked===!0?v(b.bundling.streamLocked,a):void 0,onClick:()=>r(s.index),style:{opacity:s.locked===!0?.55:1},children:[(i==null?void 0:i[s.index])===!0&&l.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((c=t==null?void 0:t[s.index])==null?void 0:c.trim())||v(b.bundling.streamTab,a).replace("{n}",String(s.index))]},s.index)})})}const Ry=[1,2,3,4,5];function ky(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function nC(e,n){const t=kr(e.id),a=kr(n.id);return((t==null?void 0:t.n)??0)-((a==null?void 0:a.n)??0)}function tC(e){var a;const n=new Map;for(const r of e){if(((a=kr(r.id))==null?void 0:a.kind)!=="year")continue;const i=hm(r.id),s=n.get(i);s!==void 0?s.push(r):n.set(i,[r])}const t=[];for(const[r,i]of n)i.length>=2&&t.push({base:r,drivers:[...i].sort(nC)});return t}function aC(e,n=md){const t=Ry.map(()=>{});for(const a of tC(n)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=ky(e[r]);if(i===void 0)continue;let s=1;return Ry.map(c=>{if(c>=2){const f=ky(e[`${a.base}.${String(c)}`]);f!==void 0&&(s*=1+f)}return i*s})}return t}const By={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Ki=300,Jr=150,mt={left:42,right:12,top:10,bottom:36},Uy=[1,2,3,4,5];function Jl(e){const n=e>0?e:1;return[0,.25,.5,.75,1].map(t=>t*n)}const rC=e=>`${Math.round(e*100)}%`;function Jb(e,n,t){return e.map((a,r)=>a===void 0?null:`${n(r).toFixed(1)},${t(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function iC({kind:e,lines:n,lang:t,yTitle:a,yTick:r}){const i=n.filter(x=>x.points.some(_=>_!==void 0)),s=Math.max(...i.flatMap(x=>x.points.filter(_=>_!==void 0)),0),c=s>0?s:1,f=r??(x=>String(Math.round(x))),m=Ki-mt.left-mt.right,y=Jr-mt.top-mt.bottom,T=mt.top+y,g=x=>mt.left+x*m/(Uy.length-1),w=x=>T-x/c*y;return l.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":v(b.bundling.chartAria,t),children:i.length===0?l.jsx("p",{className:"hint","data-chart-empty":!0,children:v(b.bundling.chartEmpty,t)}):l.jsxs(l.Fragment,{children:[l.jsxs("svg",{viewBox:`0 0 ${Ki} ${Jr}`,width:Ki,height:Jr,role:"img",children:[Jl(s).map((x,_)=>l.jsxs("g",{children:[l.jsx("line",{x1:mt.left,x2:Ki-mt.right,y1:w(x),y2:w(x),stroke:"#e5e7eb",strokeWidth:1}),l.jsx("text",{x:mt.left-6,y:w(x)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:f(x)})]},_)),l.jsx("line",{x1:mt.left,x2:Ki-mt.right,y1:T,y2:T,stroke:"#d1d5db",strokeWidth:1}),i.map(x=>l.jsx("polyline",{"data-chart-line":x.elementKey,...e==="grossMargin"?{"data-gm-line":x.elementKey}:{},fill:"none",stroke:By[x.elementKey]??"#64748b",strokeWidth:2,points:Jb(x.points,g,w)},x.elementKey)),Uy.map((x,_)=>l.jsx("text",{x:g(_),y:Jr-mt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${x}`},x)),l.jsx("text",{x:Ki/2,y:Jr-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.pricing.axisYear,t)}),a!==void 0&&l.jsx("text",{transform:`rotate(-90 ${mt.left-32} ${Jr/2})`,x:mt.left-32,y:Jr/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),l.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(x=>l.jsxs("li",{"data-legend-item":x.elementKey,children:[l.jsx("span",{className:"chart-swatch","data-gm-swatch":x.elementKey,...x.elementKey.startsWith("stream-")?{}:{style:{background:By[x.elementKey]??"#64748b"}},"aria-hidden":"true"}),x.label]},x.elementKey))})]})})}const lC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],sC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],oC=["resellerDiscount","onlineCommission","storeCommission"],uC=["contractTerm"],cC=["price","margin","channel","model"],dC={price:b.pricing.groupPrice,margin:b.pricing.groupMargin,channel:b.pricing.groupChannel,model:b.pricing.groupModel};function fC({lang:e,values:n,filled:t,violations:a,onChange:r,bundlingState:i,activeStream:s,onSelectStream:c,sessionDrivers:f,unfilledStreams:m}){var te,Tn,Et;const y=i.bundling,T=t??{},g=H.useMemo(()=>{const pe=[];for(let ye=1;ye<=ka;ye+=1){const ke=ye;pe.push({index:ke,complete:TN(ke,y,T),locked:ke>y.streamCount})}return pe},[y,T]),w=Math.min(s,y.streamCount),x=H.useMemo(()=>{const pe={};for(let ye=1;ye<=ka;ye+=1){const ke=n[`product.stream.${String(ye)}.name`];typeof ke=="string"&&ke.trim().length>0&&(pe[ye]=ke)}return pe},[n]),_=Wl(y,w),M=Oo(y,w),[j,z]=H.useState(0),A=Math.min(j,Math.max(0,_.length-1)),D=M[A]??"mainProduct",[K,Z]=H.useState("price"),J=H.useMemo(()=>new Map(f.map(pe=>[pe.id,pe])),[f]),ae=`product.stream.${String(w)}.element.${D}.`,me=`product.stream.${String(w)}.`,ce=pe=>{var ye;return((ye=pe.name)==null?void 0:ye.trim())||v(b.bundling.elements[pe.category],e)},Ze=pe=>{const ye=n[`product.stream.${String(pe)}.name`];return typeof ye=="string"&&ye.trim().length>0?ye.trim():v(b.bundling.streamTab,e).replace("{n}",String(pe))},ln=pe=>{const ye=M.indexOf(pe),ke=ye>=0?_[ye]:void 0;return ke!==void 0?ce(ke):v(b.bundling.elements[pe],e)},vn=pe=>{if(pe===`${me}renewalRate`)return Ze(w);const ye=".element.",ke=pe.indexOf(ye);if(ke<0)return;const ee=pe.slice(ke+ye.length),Re=ee.slice(0,ee.indexOf("."));if(Re!=="")return`${Ze(w)}-${ln(Re)}`},en=pe=>mo(pe.map(ye=>J.get(`${ae}${ye}`)).filter(ye=>ye!==void 0),f),Me=en(lC),ne=en(sC),he=en(oC),F=M[0]??"mainProduct",de=`product.stream.${String(w)}.element.${F}.`,I=mo([`${de}${uC[0]}`,`${me}${Vb[0]}`].map(pe=>J.get(pe)).filter(pe=>pe!==void 0),f),re=(pe,ye)=>{if(r(pe,ye),pe===`${de}contractTerm`)for(const ke of M)ke!==F&&r(`product.stream.${String(w)}.element.${ke}.contractTerm`,ye)},ge=((Tn=(te=y.pricingWhy)==null?void 0:te[String(w)])==null?void 0:Tn[D])??{},Ie=(pe,ye)=>{const ke=String(w),ee=y.pricingWhy??{},Re=ee[ke]??{};i.update({...y,pricingWhy:{...ee,[ke]:{...Re,[D]:{...Re[D],[pe]:ye}}}})},qe=(pe,ye)=>l.jsxs("label",{className:"pricing-why",children:[l.jsx("span",{children:v(ye,e)}),l.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":`${String(w)}.${D}`,value:ge[pe]??"",onChange:ke=>Ie(pe,ke.currentTarget.value)})]}),nn=((Et=y.pricingWhyRs)==null?void 0:Et[String(w)])??{},$n=(pe,ye)=>{const ke=String(w),ee=y.pricingWhyRs??{};i.update({...y,pricingWhyRs:{...ee,[ke]:{...ee[ke],[pe]:ye}}})},fn=(pe,ye)=>l.jsxs("label",{className:"pricing-why",children:[l.jsx("span",{children:v(ye,e)}),l.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":String(w),value:nn[pe]??"",onChange:ke=>$n(pe,ke.currentTarget.value)})]}),at={values:n,filled:T,lang:e,violations:a,labelFor:vn};return l.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[l.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:v(b.pricing.levelStreams,e)}),l.jsx(Wb,{streams:g,active:w,names:x,lang:e,onSelect:c,unfilled:m}),l.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:v(b.pricing.levelComponents,e)}),l.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":v(b.pricing.componentTablistAria,e),children:_.map((pe,ye)=>l.jsxs("button",{type:"button",role:"tab","data-component-tab":String(ye),"data-component-tab-category":pe.category,"aria-selected":ye===A,disabled:K==="model",title:K==="model"?v(b.pricing.sharedNote,e):void 0,onClick:()=>z(ye),children:[l.jsx("span",{className:"cat-dot","data-cat-dot":pe.category,"aria-hidden":"true"}),ce(pe)]},`${pe.category}-${String(ye)}`))}),l.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:v(b.pricing.levelPricing,e)}),l.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":v(b.pricing.groupTablistAria,e),children:cC.map(pe=>l.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":pe,"aria-selected":pe===K,onClick:()=>Z(pe),children:v(dC[pe],e)},pe))}),l.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":D,"data-pricing-group":K,role:"tabpanel",children:[K==="price"&&l.jsxs(l.Fragment,{children:[l.jsx(oi,{rows:Me,onChange:r,...at}),fn("priceWhy",b.pricing.whyPrice),fn("changeStrategy",b.pricing.whyChange)]}),K==="margin"&&l.jsxs(l.Fragment,{children:[l.jsx(oi,{rows:ne,onChange:r,...at}),qe("marginWhy",b.pricing.whyMargin)]}),K==="channel"&&l.jsxs(l.Fragment,{children:[l.jsx(oi,{rows:he,onChange:r,...at}),qe("channelWhy",b.pricing.whyChannel)]}),K==="model"&&l.jsxs(l.Fragment,{children:[l.jsx(oi,{rows:I,onChange:re,...at}),l.jsx("p",{"data-shared-note":!0,className:"hint",children:v(b.pricing.sharedNote,e)}),qe("modelWhy",b.pricing.whyModel)]})]})]})}const lc=[1,2,3,4,5];function hC(e,n,t){const a=Oo(n,t);return lc.map(r=>{const i=[];for(const s of a){const c=e[`product.stream.${String(t)}.element.${s}.grossMargin.${String(r)}`];typeof c=="number"&&Number.isFinite(c)&&i.push(c)}return i.length>0?i.reduce((s,c)=>s+c,0)/i.length:void 0})}const Vi=340,ei=190,pt={left:44,right:12,top:12,bottom:40},mC=e=>Math.round(e).toLocaleString("en-US");function pC({series:e,lang:n}){const t=Math.max(...lc.flatMap((m,y)=>e.map(T=>T.points[y]??0)),0),a=t>0?t:1,r=Vi-pt.left-pt.right,i=ei-pt.top-pt.bottom,s=pt.top+i,c=m=>pt.left+m*r/(lc.length-1),f=m=>s-m/a*i;return l.jsxs("svg",{viewBox:`0 0 ${Vi} ${ei}`,width:Vi,height:ei,"data-price-lines-chart":!0,role:"img","aria-label":v(b.pricing.priceChartTitle,n),children:[Jl(t).map((m,y)=>l.jsxs("g",{children:[l.jsx("line",{x1:pt.left,x2:Vi-pt.right,y1:f(m),y2:f(m),stroke:"#e5e7eb",strokeWidth:1}),l.jsx("text",{x:pt.left-6,y:f(m)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:mC(m)})]},y)),l.jsx("line",{x1:pt.left,x2:Vi-pt.right,y1:s,y2:s,stroke:"#d1d5db",strokeWidth:1}),e.filter(m=>m.points.some(y=>y!==void 0)).map(m=>l.jsx("polyline",{"data-price-line":m.key,fill:"none",points:Jb(m.points,c,f)},m.key)),lc.map((m,y)=>l.jsx("text",{x:c(y),y:ei-pt.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${m}`},m)),l.jsx("text",{x:Vi/2,y:ei-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.pricing.axisYear,n)}),l.jsx("text",{transform:`rotate(-90 ${pt.left-34} ${ei/2})`,x:pt.left-34,y:ei/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.pricing.axisPrice,n)})]})}function vC({lang:e,values:n,filled:t,bundling:a,sessionDrivers:r,activeStream:i}){const s=t??{},c=Math.min(i,a.streamCount),f=_=>{const M=n[`product.stream.${String(_)}.name`];return typeof M=="string"&&M.trim().length>0?M.trim():v(b.bundling.streamTab,e).replace("{n}",String(_))},m=Wl(a,c),y=Oo(a,c),T=_=>{var M;return((M=_.name)==null?void 0:M.trim())||v(b.bundling.elements[_.category],e)},g=y.map(_=>({key:_,points:aC(s,r.filter(M=>M.id.startsWith(`product.stream.${String(c)}.element.${_}.`)))})),w=g.some(_=>_.points.some(M=>M!==void 0)),x=[];for(let _=1;_<=a.streamCount;_+=1){const M=_;x.push({elementKey:`stream-${String(M)}`,label:f(M),points:hC(s,a,M)})}return l.jsxs("div",{className:"pricing-charts",children:[l.jsxs("section",{"data-price-chart-card":!0,children:[l.jsxs("h4",{children:[l.jsx("span",{"data-price-chart-stream":!0,children:f(c)})," ·"," ",v(b.pricing.priceChartTitle,e)]}),l.jsx(pC,{series:g,lang:e}),!w&&l.jsx("p",{className:"hint","data-chart-empty":!0,children:v(b.bundling.chartEmpty,e)}),l.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:m.map((_,M)=>l.jsxs("li",{"data-price-legend-item":String(M),"data-price-legend-category":_.category,children:[l.jsx("span",{className:"chart-swatch","data-legend-swatch":y[M],"aria-hidden":"true"}),T(_)]},`${_.category}-${String(M)}`))})]}),l.jsxs("section",{"data-gm-average-card":!0,children:[l.jsx("h4",{children:v(b.pricing.gmChartTitle,e)}),l.jsx(iC,{kind:"grossMargin",lines:x,lang:e,yTitle:v(b.pricing.axisGrossMargin,e),yTick:rC})]})]})}function yC(e){const n=[];for(let t=1;t<=e.streamCount;t+=1){for(const a of Oo(e,t))for(const r of mN)n.push(`product.stream.${String(t)}.element.${a}.${r}`);for(const a of Vb)n.push(`product.stream.${String(t)}.${a}`)}return n}const ws=360,Gi=210,jt={left:60,right:16,top:16,bottom:56};function gC({lang:e,series:n,labels:t,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const s=n.filter(j=>j!==void 0),c=Math.max(...s,0),f=c>0?c:1,m=j=>String(Math.round(j)),y=ws-jt.left-jt.right,T=Gi-jt.top-jt.bottom,g=jt.top+T,w=j=>g-j/f*T,x=y/n.length,_=x*.55,M=j=>jt.left+j*x+(x-_)/2;return l.jsx("div",{className:"tir-chart","aria-label":v(b.bundling.chartAria,e),children:l.jsxs("svg",{viewBox:`0 0 ${ws} ${Gi}`,role:"img",children:[Jl(f).map((j,z)=>l.jsxs("g",{children:[l.jsx("line",{x1:jt.left,x2:ws-jt.right,y1:w(j),y2:w(j),stroke:"#e5e7eb",strokeWidth:1}),l.jsx("text",{x:jt.left-8,y:w(j)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:m(j)})]},z)),l.jsx("line",{x1:jt.left,x2:ws-jt.right,y1:g,y2:g,stroke:"#d1d5db",strokeWidth:1}),n.map((j,z)=>j===void 0?null:l.jsx("rect",{...a(z),x:M(z),y:w(j),width:_,height:Math.max(g-w(j),0),fill:"#4f46e5"},z)),n.map((j,z)=>l.jsx("text",{x:jt.left+z*x+x/2,y:Gi-jt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:t[z]},z)),r!==void 0&&l.jsx("text",{x:ws/2,y:Gi-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&l.jsx("text",{x:16,y:Gi/2,transform:`rotate(-90 16 ${Gi/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function bC({lang:e,values:n,filled:t,projection:a}){var T,g;const r=String(n["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(w=>{const x=t==null?void 0:t[`product.capex.manual.${String(w)}`];return typeof x=="number"&&Number.isFinite(x)?x:void 0}),s=(((T=a==null?void 0:a.result)==null?void 0:T.annual.revenue)??[]).some(w=>w>0),c=((g=a==null?void 0:a.result)==null?void 0:g.annual.capex.slice(0,5))??[],f=(a==null?void 0:a.result)!=null&&s&&c.length>0,m=r?i:c,y=m.some(w=>w!==void 0);return l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:v(b.tir.capexChartTitle,e)}),!r&&!f?l.jsx("p",{className:"hint","data-chart-pending":!0,children:v(b.tir.capexPending,e)}):y?l.jsx(gC,{lang:e,series:m,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:w=>({"data-capex-bar":String(w+1)}),axisTitle:v(b.pricing.axisYear,e),yAxisTitle:v(b.tir.capexYAxis,e)}):l.jsx("p",{className:"hint","data-chart-empty":!0,children:v(b.bundling.chartEmpty,e)})]})}const Pc=60,Hy=12;function M0(e){if(!Number.isInteger(e)||e<1||e>5)throw new RangeError(`monthRangeOfYear: year must be 1..5, got ${e}`);return[(e-1)*Hy+1,e*Hy]}function Xn(){return new Array(Pc).fill(0)}function xC(e){if(!Array.isArray(e)||e.length!==4)throw new TypeError("expandQuarterly: expected exactly 4 quarterly values (Q1..Q4)");const n=Xn();let t=0;for(let a=1;a<=Pc;a++)a<=12&&(a-1)%3===0&&(t=e[(a-1)/3]),n[a-1]=t;return n}function D0(e,n=[]){if(n.length>4)throw new RangeError(`expandPeriods: annual covers Y2..Y5, got ${n.length} values`);const t=xC(e);for(let a=2;a<=5;a++){const r=a-2<n.length?n[a-2]:0,[i,s]=M0(a);for(let c=i;c<=s;c++)t[c-1]=r}return t}function P5(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[a,r]=M0(t);let i=0;for(let s=a;s<=r;s++)i+=e[s-1];n[`y${t}`]=i}return n}function I5(e){const n={y1:0,y2:0,y3:0,y4:0,y5:0};for(let t=1;t<=5;t=t+1){const[,a]=M0(t);n[`y${t}`]=e[a-1]}return n}const Pl=[1,2,3],mm=["mainProduct","service","thirdParty"],R0=["renewal","direct","online","store","channel"],vd=["direct","ownSite","3rdSite","ownStore","3rdStore","reseller"],SC={direct:"direct",ownSite:"online","3rdSite":"online",ownStore:"store","3rdStore":"store",reseller:"channel"};function Ke(e,n){const t=e[n];if(t==null||t==="")return 0;if(typeof t=="number"){if(!Number.isFinite(t))throw new TypeError(`driver "${n}": expected a finite number, got ${t}`);return t}if(typeof t=="boolean")throw new TypeError(`driver "${n}": expected a number, got boolean ${t}`);const a=Number(t);if(!Number.isFinite(a))throw new TypeError(`driver "${n}": expected a number, got "${t}"`);return a}function Qi(...e){if(e.length===0)return Xn();const[n,...t]=e;return t.reduce((a,r)=>a.map((i,s)=>i*r[s]),[...n])}function Ly(...e){return e.reduce((n,t)=>n.map((a,r)=>a+t[r]),Xn())}function ot(e,n){return D0([Ke(e,`${n}.q1`),Ke(e,`${n}.q2`),Ke(e,`${n}.q3`),Ke(e,`${n}.q4`)],[Ke(e,`${n}.y2`),Ke(e,`${n}.y3`),Ke(e,`${n}.y4`),Ke(e,`${n}.y5`)])}function ex(e,n){const t=s=>`gtm.stream.${e}.${s}`,a=Qi(ot(n,t("direct.local.salesHC")),ot(n,t("direct.local.unitsPerHC"))),r=Qi(ot(n,t("direct.overseas.cities")),ot(n,t("direct.overseas.hcPerCity")),ot(n,t("direct.overseas.unitsPerHC"))),i={direct:Ly(a,r),ownSite:ot(n,t("online.ownUnitsPerMonth")),"3rdSite":Qi(ot(n,t("online.thirdPartyChannels")),ot(n,t("online.unitsPerChannel"))),ownStore:Qi(ot(n,t("store.ownCount")),ot(n,t("store.ownUnitsPerStore"))),"3rdStore":Qi(ot(n,t("store.thirdPartyCount")),ot(n,t("store.thirdPartyUnitsPerStore"))),reseller:Qi(ot(n,t("reseller.cities")),ot(n,t("reseller.perCity")),ot(n,t("reseller.unitsPerReseller")))};return{bySub:i,total:Ly(...vd.map(s=>i[s]))}}const $y=1,qy=60,wC=12;function nx(e,n){if(!Number.isInteger(n)||n<$y||n>qy)throw new RangeError(`${e}: contract term must be a whole number of months from ${$y} to ${qy} (1 = one-off sale, 12 = a one-year contract), got ${n}`);return n}function k0(e,n){let t=0,a=mm[0];for(const r of mm){const i=`product.stream.${e}.element.${r}.contractTerm`,s=n[i];if(s==null||s==="")continue;const c=nx(i,Ke(n,i));if(c!==1){if(t===0){t=c,a=r;continue}if(c!==t)throw new RangeError(`product.stream.${e}: element.${a} has contractTerm ${t} but element.${r} has contractTerm ${c}. One revenue stream renews as a single line, so its contract products must share one term. Make them equal, or keep one-off sales at 1.`)}}return t===0?wC:t}function yd(e,n,t){const a=Ke(t,`product.stream.${e}.renewalRate`),r=k0(e,t),i=Xn();for(let s=r+1;s<=60;s++)i[s-1]=(n.total[s-r-1]+i[s-r-1])*a;return i}function TC(e,n,t){const a=yd(e,n,t),r=k0(e,t),i=Xn();let s=0;for(let c=1;c<=60;c++){const f=c>r?a[c-r-1]:0;s=a[c-1]+s-f,i[c-1]=s}return i}function EC(e,n){const t=Ke(n,`product.stream.${e}.churnRate`);if(t<0||t>=1)throw new RangeError(`churnMonthly: product.stream.${e}.churnRate must be in [0, 1), got ${t}`);return t===0?0:1-Math.pow(1-t,1/12)}function zC(e,n,t,a){const r=1-EC(e,a),i=k0(e,a),s=Math.pow(r,i),c={};for(const f of vd){const m=Xn();let y=0;for(let T=1;T<=60;T++){const g=T>i?n.bySub[f][T-i-1]*s:0;y=y*r+n.bySub[f][T-1]-g,m[T-1]=y}c[f]=m}return c}function B0(e,n,t){const a=`product.stream.${e}.element.${n}.contractTerm`;return nx(a,Ke(t,a))}function jC(e,n,t,a){const r=t==="3rdSite"?"onlineCommission":t==="3rdStore"?"storeCommission":t==="reseller"?"resellerDiscount":null;return r===null?0:Ke(a,`product.stream.${e}.element.${n}.${r}`)}function NC(e,n,t,a,r){const s=B0(e,n,r)===1?a.bySub:t,c={};for(const f of vd)c[f]=[...s[f]];return c}function CC(e,n,t){const a=Ke(t,`product.stream.${e}.element.${n}.price`),r=Xn();let i=1,s=1;for(let c=1;c<=60;c++){const f=Math.ceil(c/12);for(;s<f;s++)i*=1+Ke(t,`product.stream.${e}.element.${n}.priceChange.${s+1}`);r[c-1]=a*i}return r}function _C(e,n,t,a,r){const i=NC(e,n,t,a,r),s={};for(const c of R0)s[c]=Xn();for(const c of vd){const f=1-jC(e,n,c,r),m=SC[c];s[m]=s[m].map((y,T)=>y+i[c][T]*f)}return s.renewal=B0(e,n,r)===1?yd(e,a,r):TC(e,a,r),s}function OC(e,n,t,a,r){const i=B0(e,n,r),s={};for(const c of R0)s[c]=t[c].map((f,m)=>f*a[m]/i);return s}function tx(e,n){const t=ex(e,n),a=yd(e,t,n),r=zC(e,t,a,n),i=Xn();for(const s of mm){const c=_C(e,s,r,t,n),f=OC(e,s,c,CC(e,s,n),n);for(const m of R0){const y=f[m];for(let T=0;T<60;T++)i[T]+=y[T]}}return i}const jl=["q1","q2","q3","q4","y2","y3","y4","y5"],AC={q1:1,q2:4,q3:7,q4:10,y2:13,y3:25,y4:37,y5:49},ml=e=>Math.ceil(e);function ax(e,n){const t=e[n];return t==null?"":String(t)}function K5(e){return e==="product.dev.management"?"product.dev.managementSalary":e==="product.support.management"?"product.support.managementSalary":`${e}.salary`}function MC(e,n){return Math.pow(1+Ke(e,"hr.salaryAdjustmentPct"),n-1)}function DC(e,n,t,a,r){const i=n*(1+a)*r;return i===0?1:ml(Math.max(1,e*t/i))}function gd(e){const n=[e.q1,e.q2,e.q3,e.q4],t=[e.y2,e.y3,e.y4,e.y5];return D0(n,t)}const RC=[1,2,3,4,5,6,7];function kC(e,n){const t=Xn();for(const a of RC){const r=`hq.role.${a}`,i={};for(const c of jl)i[c]=Ke(e,`${r}.headcount.${c}`);const s=gd(i);n[r]=s;for(let c=0;c<60;c++)t[c]+=s[c]}return t}const BC=[1,2,3,4];function Yy(e,n,t,a){const r=Ke(e,"hr.benefitOverheadPct"),i=Xn();for(const m of BC){const y=`product.${n}.role.${m}`,T=ax(e,`${y}.manualFlag`)==="Y",g={};for(const x of jl){const _=Ke(e,`${y}.headcount.${x}`);if(T){g[x]=_;continue}const M=Ke(e,`${y}.pctOfRevenue`),j=Ke(e,`${y}.salary`);if(M===0){g[x]=1;continue}const z=AC[x],A=Math.ceil(z/12);g[x]=DC(t()[z-1],j,M,r,MC(e,A))}const w=gd(g);a[y]=w;for(let x=0;x<60;x++)i[x]+=w[x]}const s=Ke(e,`product.${n}.spanOfControl`),c=i.map(m=>s===0?0:ml(m/s));a[`product.${n}.management`]=c;const f=Xn();for(let m=0;m<60;m++)f[m]=i[m]+c[m];return f}const UC=[{market:"mainMarket",role:"salesDirector"},{market:"mainMarket",role:"accountManager"},{market:"mainMarket",role:"channelManager"},{market:"mainMarket",role:"insideSales"},{market:"overseas",role:"salesDirector"},{market:"overseas",role:"accountManager"},{market:"overseas",role:"other1"},{market:"overseas",role:"other2"}];function HC(e,n,t){const a=(s,c)=>`gtm.salesStaffing.${s}.${c}`,r={};for(const s of jl)r[s]={};for(const s of jl){let c=0,f=0,m=0;for(const x of Pl)c+=Ke(e,`gtm.stream.${x}.direct.local.salesHC.${s}`),f+=Ke(e,`gtm.stream.${x}.reseller.cities.${s}`)*Ke(e,`gtm.stream.${x}.reseller.perCity.${s}`),m+=Ke(e,`gtm.stream.${x}.direct.overseas.cities.${s}`)*Ke(e,`gtm.stream.${x}.direct.overseas.hcPerCity.${s}`);const y=r[s];y["mainMarket.accountManager"]=ml(c);const T=Ke(e,"gtm.salesStaffing.mainMarket.channelManager.spanOfControl");y["mainMarket.channelManager"]=T===0?0:ml(Math.max(1,f/T));const g=Ke(e,"gtm.salesStaffing.mainMarket.salesDirector.spanOfControl");y["mainMarket.salesDirector"]=g===0?0:ml(Math.max(1,(y["mainMarket.accountManager"]+y["mainMarket.channelManager"])/g)),y["overseas.accountManager"]=m;const w=Ke(e,"gtm.salesStaffing.overseas.salesDirector.spanOfControl");y["overseas.salesDirector"]=w===0?0:ml(y["overseas.accountManager"]/w)}const i=Xn();for(const{market:s,role:c}of UC){const f=a(s,c),m=ax(e,`${f}.manualFlag`)==="Y";if(s==="mainMarket"&&c==="insideSales"&&!m){n[f]=[...t];for(let g=0;g<60;g++)i[g]+=t[g];continue}const y={};for(const g of jl)m?y[g]=Ke(e,`${f}.headcount.${g}`):c==="other1"||c==="other2"?y[g]=0:y[g]=r[g][`${s}.${c}`];const T=gd(y);n[f]=T;for(let g=0;g<60;g++)i[g]+=T[g]}return i}const LC=["marketingDirector","marketingManager"];function $C(e,n){const t=Xn();for(const a of LC){const r=`gtm.marketing.staff.${a}`,i={};for(const c of jl)i[c]=Ke(e,`${r}.headcount.${c}`);const s=gd(i);n[r]=s;for(let c=0;c<60;c++)t[c]+=s[c]}return t}function rx(e,n){const t={},a=n??Xn();if(!Array.isArray(a)||a.length!==60){const f=Array.isArray(a)?`length ${a.length}`:typeof a;throw new TypeError(`headcount: insideSales must be a 60-month Series, got ${f}`)}let r;const i=()=>{if(r===void 0){const f=Xn();for(const m of Pl){const y=tx(m,e);for(let T=0;T<60;T++)f[T]+=y[T]}r=f}return r},s={headquarter:kC(e,t),development:Yy(e,"dev",i,t),support:Yy(e,"support",i,t),sales:HC(e,t,a),marketing:$C(e,t)},c=Xn();for(const f of Object.keys(s)){const m=s[f];for(let y=0;y<60;y++)c[y]+=m[y]}return{byRole:t,byGroup:s,total:c}}function U0(e,n){const t=e[n];return t==null?"":String(t)}function pl(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}function ix(e){var a;const n=((a=e.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g))==null?void 0:a.length)??0,t=e.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g," ").split(/\s+/).filter(Boolean).length;return n+t}const et=["q1","q2","q3","q4","y2","y3","y4","y5"],qC={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},H0={key:"dev",roles:[1,2,3,4].map(e=>`product.dev.role.${e}`),mgmtKey:"product.dev.management",mgmtNameId:"product.dev.managementName",mgmtSalaryId:"product.dev.managementSalary",spanId:"product.dev.spanOfControl",strategyId:"product.dev.strategyNote",strategyTitle:b.devteam.strategyTitle,strategyAsk:b.devteam.strategyAsk},Py={key:"support",roles:[1,2,3,4].map(e=>`product.support.role.${e}`),mgmtKey:"product.support.management",mgmtNameId:"product.support.managementName",mgmtSalaryId:"product.support.managementSalary",spanId:"product.support.spanOfControl",strategyId:"product.support.strategyNote",strategyTitle:b.devteam.strategyTitleSupport,strategyAsk:b.devteam.strategyAskSupport},Iy=200,Yf=()=>et.map(()=>0);function lx(e,n=H0){const t=n.roles.map(s=>U0(e,`${s}.manualFlag`)==="Y"),a=n.roles.map((s,c)=>!t[c]&&pl(e,`${s}.pctOfRevenue`)>0),r=s=>et.map(c=>pl(e,`${s}.headcount.${c}`));let i=!1;try{for(const s of Pl)if(tx(s,e).some(c=>c>0)){i=!0;break}}catch{i=!1}try{const s=rx(e),c=g=>et.map(w=>g[qC[w]]),f=n.roles.map((g,w)=>({id:g,manual:t[w],chartReady:t[w]||!a[w]||i,periods:t[w]?r(g):c(s.byRole[g]??[])})),m=et.map((g,w)=>f.reduce((x,_)=>x+(_.periods[w]??0),0)),y=c(s.byRole[n.mgmtKey]??[]);return{ok:!(a.some(Boolean)&&!i),revenueReady:i,roles:f,staff:m,management:y}}catch{return{ok:!1,revenueReady:i,roles:n.roles.map((s,c)=>({id:s,manual:t[c],chartReady:t[c],periods:t[c]?r(s):Yf()})),staff:Yf(),management:Yf()}}}function ni({driver:e,value:n,lang:t,violations:a,onChange:r,percent:i,disabled:s}){const c=(e==null?void 0:e.id)??"",f=a.filter(g=>g.driverId===c),m=(e==null?void 0:e.unit)==="text",y=!m&&(e==null?void 0:e.validRange)!==void 0?i?[Math.round(e.validRange[0]*1e8)/1e6,Math.round(e.validRange[1]*1e8)/1e6]:e.validRange:void 0,T=i?typeof n=="number"&&Number.isFinite(n)?String(Math.round(n*1e8)/1e6):"":String(typeof n=="number"?n:n??"");return l.jsxs("span",{className:"devteam-cell","data-driver-id":c,children:[l.jsx("input",{type:m?"text":"number",inputMode:m?void 0:"decimal",onFocus:Rr,value:T,disabled:s===!0,"aria-label":e===void 0?c:v(e.label,t),min:y==null?void 0:y[0],max:y==null?void 0:y[1],step:m?void 0:1,onChange:g=>{if(m){r(c,g.currentTarget.value);return}const w=g.currentTarget.valueAsNumber;r(c,Number.isNaN(w)?w:i?w/100:w)}}),i&&l.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"}),f.length>0&&l.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:f.map(g=>l.jsx("p",{className:g.level==="error"?"msg-error":"msg-warning",children:v(g.message,t)},g.ruleId))})]})}function Pf({tag:e,value:n,pending:t}){return t?l.jsx("span",{className:"devteam-sys-pending","data-dev-hc":e,"data-pending":!0,children:"—"}):l.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),"data-dev-hc":e,tabIndex:-1,"aria-hidden":"true"})}function Ky({group:e,rows:n,values:t,filled:a,lang:r,violations:i,onChange:s}){const c=new Map;for(const x of n)if(x.kind==="single")c.set(x.driver.id,x.driver);else for(const _ of x.series.drivers)c.set(_.id,_);const f=e??H0,m=lx(t,f),y=!m.ok,T=String((a==null?void 0:a[f.strategyId])??""),g=ix(T),w=et.map(x=>l.jsx("span",{className:"devteam-colhead",children:x.toUpperCase()},x));return l.jsxs("div",{"data-devteam-panel":!0,children:[l.jsxs("section",{className:"devteam-section","data-devteam-section":"management",children:[l.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:v(b.devteam.sectionMgmt,r)}),l.jsxs("div",{className:"devteam-scroll",children:[l.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:v(b.devteam.groupY1,r)})]}),l.jsxs("div",{className:"devteam-row devteam-head",children:[l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colName,r)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSalary,r)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSpan,r)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colMode,r)}),w]}),l.jsxs("div",{className:"devteam-row","data-devteam-management":!0,children:[l.jsx(ni,{driver:c.get(f.mgmtNameId),value:t[f.mgmtNameId]??"",lang:r,violations:i,onChange:s}),l.jsx(ni,{driver:c.get(f.mgmtSalaryId),value:pl(t,f.mgmtSalaryId),lang:r,violations:i,onChange:s}),l.jsx(ni,{driver:c.get(f.spanId),value:pl(t,f.spanId),lang:r,violations:i,onChange:s}),l.jsx("span",{className:"devteam-cell devteam-source-s","data-devteam-source-s":!0,children:"S"}),et.map(x=>l.jsx(Pf,{tag:`management-${x}`,value:m.management[et.indexOf(x)],pending:y},x))]})]})]}),l.jsxs("section",{className:"devteam-section","data-devteam-section":"staff",children:[l.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:v(b.devteam.sectionStaff,r)}),l.jsxs("div",{className:"devteam-scroll",children:[l.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:v(b.devteam.groupY1,r)})]}),l.jsxs("div",{className:"devteam-row devteam-head",children:[l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colName,r)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSalary,r)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colPct,r)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colMode,r)}),w]}),f.roles.map((x,_)=>{const M=`${x}.manualFlag`,j=U0(t,M)==="Y",z=m.roles[_];return l.jsxs("div",{className:"devteam-row","data-devteam-role":x,children:[l.jsx(ni,{driver:c.get(`${x}.name`),value:t[`${x}.name`]??"",lang:r,violations:i,onChange:s}),l.jsx(ni,{driver:c.get(`${x}.salary`),value:pl(t,`${x}.salary`),lang:r,violations:i,onChange:s}),l.jsx(ni,{driver:c.get(`${x}.pctOfRevenue`),value:t[`${x}.pctOfRevenue`],lang:r,violations:i,onChange:s,percent:!0,disabled:j}),l.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":M,"data-dev-mode":M,role:"radiogroup",children:[l.jsxs("label",{className:"devteam-mode-choice",children:[l.jsx("input",{type:"radio",name:M,value:"Y",checked:j,"aria-label":v(b.devteam.modeManual,r),onChange:()=>s(M,"Y")}),l.jsx("span",{"aria-hidden":"true",children:"M"})]}),l.jsxs("label",{className:"devteam-mode-choice",children:[l.jsx("input",{type:"radio",name:M,value:"N",checked:!j,"aria-label":v(b.devteam.modeAuto,r),onChange:()=>s(M,"N")}),l.jsx("span",{"aria-hidden":"true",children:"S"})]})]}),et.map(A=>j?l.jsx(ni,{driver:c.get(`${x}.headcount.${A}`),value:pl(t,`${x}.headcount.${A}`),lang:r,violations:i,onChange:s},A):l.jsx(Pf,{tag:`role-${_+1}-${A}`,value:z.periods[et.indexOf(A)],pending:y},A))]},x)}),l.jsxs("div",{className:"devteam-row","data-devteam-subtotal":!0,children:[l.jsx("span",{className:"devteam-subtotal-label",children:v(b.devteam.staffSubtotal,r)}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),et.map(x=>l.jsx(Pf,{tag:`staff-${x}`,value:m.staff[et.indexOf(x)],pending:y},x))]})]}),l.jsx("p",{className:"devteam-legend-ms","data-dev-legend":!0,children:v(b.devteam.legendMS,r)})]}),l.jsxs("section",{className:"devteam-section","data-devteam-strategy":!0,children:[l.jsx("h5",{className:"devteam-section-title","data-devteam-strategy-title":!0,children:v(f.strategyTitle,r)}),l.jsxs("label",{className:"devteam-strategy",children:[l.jsx("span",{className:"devteam-strategy-ask",children:v(f.strategyAsk,r)}),l.jsx("textarea",{rows:5,"data-dev-strategy-input":!0,"data-driver-id":f.strategyId,value:T,onChange:x=>s(f.strategyId,x.currentTarget.value)}),l.jsxs("span",{"data-dev-strategy-count":!0,className:g>Iy?"devteam-wordcount over":"devteam-wordcount",children:[g," / ",Iy]})]})]})]})}const vr=360,Vt=210,Sn={left:60,right:16,top:16,bottom:56};function YC({title:e,series:n,color:t,lang:a,pending:r}){if(r)return l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:e}),l.jsx("p",{className:"hint","data-chart-pending":!0,children:v(b.devteam.pending,a)})]});const i=et.map(y=>y.toUpperCase()),s=Math.max(1,...n),c=y=>Sn.top+(1-y/s)*(Vt-Sn.top-Sn.bottom),f=y=>Sn.left+y*(vr-Sn.left-Sn.right)/(i.length-1),m=n.map((y,T)=>`${f(T)},${c(y)}`).join(" ");return l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:e}),l.jsx("div",{className:"tir-chart","data-dev-chart":"management","aria-label":e,children:l.jsxs("svg",{viewBox:`0 0 ${vr} ${Vt}`,role:"img",children:[Jl(s).map((y,T)=>l.jsxs("g",{children:[l.jsx("line",{x1:Sn.left,x2:vr-Sn.right,y1:c(y),y2:c(y),stroke:"#e5e7eb",strokeWidth:1}),l.jsx("text",{x:Sn.left-8,y:c(y)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(y))})]},T)),i.map((y,T)=>l.jsx("text",{x:f(T),y:Vt-Sn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:y},y)),l.jsx("text",{x:vr/2,y:Vt-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.devteam.xAxis,a)}),l.jsx("text",{x:16,y:Vt/2,transform:`rotate(-90 16 ${Vt/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.devteam.yAxis,a)}),l.jsx("polyline",{points:m,fill:"none",stroke:t,strokeWidth:2,"data-dev-line":"management"})]})})]})}const Cu=["#1d4ed8","#0d9488","#b45309","#6d28d9"];function PC({title:e,roles:n,incomplete:t,lang:a}){const r=et.map(g=>g.toUpperCase()),i=et.map((g,w)=>n.reduce((x,_)=>x+(_.chartReady?_.periods[w]??0:0),0)),s=Math.max(1,...i),c=g=>Sn.top+(1-g/s)*(Vt-Sn.top-Sn.bottom),f=(vr-Sn.left-Sn.right)/r.length,m=22,y=g=>Sn.left+g*f+(f-m)/2,T=[];for(let g=0;g<et.length;g++){let w=0;n.forEach((x,_)=>{if(!x.chartReady)return;const M=x.periods[g]??0;M>0&&(T.push({key:`${x.id}-${et[g]}`,x:y(g),y:c(w+M),h:c(w)-c(w+M),fill:Cu[_%Cu.length],role:x.id,label:`${x.name} ${r[g]} ${Math.round(M)}`}),w+=M)})}return l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:e}),l.jsxs("div",{className:"tir-chart","data-dev-chart":"staff","aria-label":e,children:[l.jsxs("svg",{viewBox:`0 0 ${vr} ${Vt}`,role:"img",children:[Jl(s).map((g,w)=>l.jsxs("g",{children:[l.jsx("line",{x1:Sn.left,x2:vr-Sn.right,y1:c(g),y2:c(g),stroke:"#e5e7eb",strokeWidth:1}),l.jsx("text",{x:Sn.left-8,y:c(g)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(g))})]},w)),r.map((g,w)=>l.jsx("text",{x:Sn.left+w*f+f/2,y:Vt-Sn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:g},g)),l.jsx("text",{x:vr/2,y:Vt-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.devteam.xAxis,a)}),l.jsx("text",{x:16,y:Vt/2,transform:`rotate(-90 16 ${Vt/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.devteam.yAxis,a)}),T.map(g=>l.jsx("rect",{x:g.x,y:g.y,width:m,height:g.h,fill:g.fill,"data-dev-seg":!0,"data-dev-seg-role":g.role,"aria-label":g.label},g.key))]}),l.jsx("div",{className:"dev-stack-legend","data-dev-stack-legend":!0,children:n.map((g,w)=>l.jsxs("span",{"data-dev-stack-chip":g.id,className:g.chartReady?"dev-stack-chip":"dev-stack-chip dim",children:[l.jsx("span",{className:"dev-stack-swatch",style:{background:Cu[w%Cu.length]},"aria-hidden":"true"}),g.name]},g.id))}),t&&l.jsx("p",{className:"dev-chart-note","data-dev-chart-incomplete":!0,children:v(b.devteam.incomplete,a)})]})]})}function IC({lang:e,values:n,group:t}){const a=lx(n,t??H0),r=!a.ok,i=a.roles.map(c=>({id:c.id,name:U0(n,`${c.id}.name`)||c.id,chartReady:c.chartReady,periods:c.periods})),s=a.roles.filter(c=>c.chartReady).length;return l.jsxs(l.Fragment,{children:[l.jsx(YC,{chartKey:"management",title:v(b.devteam.chartMgmt,e),series:a.management,color:"#2563eb",lang:e,pending:r}),s>0?l.jsx(PC,{title:v(b.devteam.chartStaff,e),roles:i,incomplete:s<a.roles.length,lang:e}):l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:v(b.devteam.chartStaff,e)}),l.jsx("p",{className:"hint","data-chart-pending":!0,children:v(b.devteam.pending,e)})]})]})}const KC=["q1","q2","q3","q4","y2","y3","y4","y5"],VC={q1:2,q2:5,q3:8,q4:11,y2:18,y3:30,y4:42,y5:54};function GC(e){return e<0?-Math.round(-e):Math.round(e)}function QC(e,n){for(const a of Pl){const r=n[a];if(!Array.isArray(r)||r.length!==Pc){const i=r===void 0?"undefined":`length ${r.length}`;throw new TypeError(`insideSalesHeadcount: renewals[${a}] must be a ${Pc}-month Series, got ${i}`)}}const t={};for(const a of KC){const r=VC[a];let i=0;for(const s of Pl){const c=Ke(e,`gtm.stream.${s}.insideSales.renewalsPerHC.${a}`);c!==0&&(i+=n[s][r-1]/c)}t[a]=GC(i)}return D0([t.q1,t.q2,t.q3,t.q4],[t.y2,t.y3,t.y4,t.y5])}function ZC(e,n){const t=e[n];return t==null?"":String(t)}function XC(e,n){const t=e[n];return typeof t=="number"&&Number.isFinite(t)?t:0}const ui=["q1","q2","q3","q4","y2","y3","y4","y5"],FC={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},If=()=>ui.map(()=>0),Kf=co.map(e=>`gtm.salesStaffing.${e.market}.${e.role}`),Vy=fd.map(e=>`gtm.marketing.staff.${e.role}`);function L0(e){const n=Kf.map(a=>ZC(e,`${a}.manualFlag`)==="Y"),t=a=>ui.map(r=>XC(e,`${a}.headcount.${r}`));try{const a={};for(const s of Pl){const c=e;a[s]=yd(s,ex(s,c),c)}const r=rx(e,QC(e,a)),i=s=>ui.map(c=>s[FC[c]]??0);return{ok:!0,roles:Kf.map((s,c)=>({key:s,manual:n[c],periods:n[c]?t(s):i(r.byRole[s]??[])})),salesTotal:i(r.byGroup.sales??[]),marketingRoles:Vy.map(s=>({key:s,manual:!0,periods:t(s)})),marketingTotal:i(r.byGroup.marketing??[])}}catch{return{ok:!1,roles:Kf.map((a,r)=>({key:a,manual:n[r],periods:n[r]?t(a):If()})),salesTotal:If(),marketingRoles:Vy.map(a=>({key:a,manual:!0,periods:t(a)})),marketingTotal:If()}}}const _u=360,Zi=210,ta={left:60,right:16,top:16,bottom:56},WC=["#1d4ed8","#0d9488","#b45309","#6d28d9","#be185d","#15803d","#b91c1c","#4b5563"],JC=["#1d4ed8","#0d9488"];function Gy({title:e,chartKey:n,roles:t,colors:a,lang:r}){const i=ui.map(_=>_.toUpperCase()),s=t.filter(_=>_.ready).length;if(s===0)return l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:e}),l.jsx("p",{className:"hint","data-gtm-chart-pending":!0,children:v(b.devteam.pending,r)})]});const c=n==="staff"?{"data-gtm-chart-staff":""}:{"data-gtm-chart-marketing":""},f=ui.map((_,M)=>t.reduce((j,z)=>j+(z.ready?z.periods[M]??0:0),0)),m=Math.max(1,...f),y=_=>ta.top+(1-_/m)*(Zi-ta.top-ta.bottom),T=(_u-ta.left-ta.right)/i.length,g=22,w=_=>ta.left+_*T+(T-g)/2,x=[];for(let _=0;_<ui.length;_++){let M=0;t.forEach((j,z)=>{if(!j.ready)return;const A=j.periods[_]??0;A>0&&(x.push({key:`${j.key}-${ui[_]}`,x:w(_),y:y(M+A),h:y(M)-y(M+A),fill:a[z%a.length],role:j.key,label:`${j.name} ${i[_]} ${Math.round(A)}`}),M+=A)})}return l.jsxs("section",{"data-tir-chart-card":!0,children:[l.jsx("h4",{children:e}),l.jsxs("div",{className:"tir-chart",...c,"aria-label":e,children:[l.jsxs("svg",{viewBox:`0 0 ${_u} ${Zi}`,role:"img",children:[Jl(m).map((_,M)=>l.jsxs("g",{children:[l.jsx("line",{x1:ta.left,x2:_u-ta.right,y1:y(_),y2:y(_),stroke:"#e5e7eb",strokeWidth:1}),l.jsx("text",{x:ta.left-8,y:y(_)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(_))})]},M)),i.map((_,M)=>l.jsx("text",{x:ta.left+M*T+T/2,y:Zi-ta.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:_},_)),l.jsx("text",{x:_u/2,y:Zi-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(b.devteam.xAxis,r)}),l.jsx("text",{x:16,y:Zi/2,transform:`rotate(-90 16 ${Zi/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(b.devteam.yAxis,r)}),x.map(_=>l.jsx("rect",{x:_.x,y:_.y,width:g,height:_.h,fill:_.fill,"data-gtm-seg":!0,"data-gtm-seg-role":_.role,"aria-label":_.label},_.key))]}),l.jsx("div",{className:"dev-stack-legend","data-gtm-stack-legend":!0,children:t.map((_,M)=>l.jsxs("span",{"data-gtm-stack-chip":_.key,className:_.ready?"dev-stack-chip":"dev-stack-chip dim",children:[l.jsx("span",{className:"dev-stack-swatch",style:{background:a[M%a.length]},"aria-hidden":"true"}),_.name]},_.key))}),s<t.length&&l.jsx("p",{className:"dev-chart-note","data-gtm-chart-incomplete":!0,children:v(b.devteam.incomplete,r)})]})]})}function Qy({kind:e,lang:n,values:t}){const a=L0(t);return e==="marketing"?l.jsx(Gy,{title:v(b.gtm.chartMarketingStaff,n),chartKey:"marketing",roles:a.marketingRoles.map(r=>{const i=fd.find(s=>`gtm.marketing.staff.${s.role}`===r.key);return{key:r.key,name:i?n==="en"?i.roleEn:i.roleZh:r.key,ready:a.ok,periods:r.periods}}),colors:JC,lang:n}):l.jsx(Gy,{title:v(b.gtm.chartSalesStaff,n),chartKey:"staff",roles:a.roles.map(r=>{const i=co.find(s=>`gtm.salesStaffing.${s.market}.${s.role}`===r.key);return{key:r.key,name:i?n==="en"?i.roleEn:i.roleZh:r.key,ready:a.ok,periods:r.periods}}),colors:WC,lang:n})}const pm={"s2.01-channel-is-a-promise":"network","s2.02-capacity-not-demand":"network","s2.04-channel-discount":"network","s2.05-own-vs-third-party":"network","s2.07-store-rent-only-own":"network","s2.03-sales-ramp":"staffing","s2.08-flat-output-rising-headcount":"staffing","s2.06-marketing-floor":"marketing"},Vf={network:"sales-network",staffing:"sales-staffing",marketing:"marketing-resources"};function e5(e){var t;const n=(t=ki.find(a=>a.id==="gtm"))==null?void 0:t.items.find(a=>a.id===Vf[e]);return(n==null?void 0:n.title)??{zh:Vf[e],en:Vf[e]}}function n5({tab:e,lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:s,streamCount:c,activeStream:f,onSelectStream:m,onChange:y}){const T=H.useMemo(()=>Hr.filter(g=>pm[g.id]===e),[e]);return l.jsxs("div",{className:"rs-layout rs-layout--pricing","data-rs-layout":!0,"data-gtm-layout":!0,"data-gtm-tab":e,children:[l.jsxs("div",{className:"wizard-form",children:[l.jsx("div",{className:"unit-slim rs-col-head","data-gtm-head":!0,children:l.jsx("h2",{children:v(e5(e),n)})}),l.jsxs(_i,{className:"wizard-card",children:[e==="network"&&l.jsx(t5,{lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:s,streamCount:c,activeStream:f,onSelectStream:m,onChange:y}),e==="staffing"&&l.jsx(r5,{lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:s,onChange:y}),e==="marketing"&&l.jsx(i5,{lang:n,values:t,filled:a,violations:r,teaching:i,sessionDrivers:s,onChange:y})]})]}),l.jsxs("div",{className:"rs-charts-col","data-gtm-charts":!0,children:[l.jsx("div",{className:"rs-col-head","data-gtm-charts-head":!0,children:v(b.tir.chartsHeading,n)}),l.jsxs(_i,{className:"wizard-card",children:[e==="network"&&l.jsx("p",{className:"hint","data-gtm-charts-placeholder":!0,children:v(b.gtm.chartsPlaceholder,n)}),e==="staffing"&&l.jsx(Qy,{kind:"staff",lang:n,values:t}),e==="marketing"&&l.jsx(Qy,{kind:"marketing",lang:n,values:t})]})]}),l.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[l.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(b.tree.tutorialHeading,n)}),T.map(g=>l.jsx(o5,{unit:g,lang:n},g.id))]})]})}const Nr=["q1","q2","q3","q4","y2","y3","y4","y5"];function Zy({driver:e,value:n,lang:t,violations:a,onChange:r}){const s=`${H.useId()}-msg`,[c,f]=e.validRange??[void 0,void 0],m=a.filter(g=>g.driverId===e.id&&g.level==="error"),y=a.filter(g=>g.driverId===e.id&&g.level==="warning"),T=c!==void 0&&f!==void 0?`${v(b.form.range,t)}: ${pr(c,e,t)} – ${pr(f,e,t)}`:void 0;return l.jsxs("span",{"data-driver-id":e.id,className:["gtm-net-cell",m.length>0?"field-error":""].filter(Boolean).join(" "),children:[l.jsx("input",{type:"number",inputMode:"decimal",onFocus:Rr,value:typeof n=="number"?n:"","aria-label":v(e.label,t),"aria-describedby":m.length>0||y.length>0?s:void 0,title:T,min:c,max:f,step:1,onChange:g=>r(e.id,g.currentTarget.valueAsNumber)}),l.jsxs("div",{id:s,className:"field-messages",role:"status","aria-live":"polite",children:[m.map(g=>l.jsx("p",{className:"msg-error",children:v(g.message,t)},g.ruleId)),y.map(g=>l.jsx("p",{className:"msg-warning",children:v(g.message,t)},g.ruleId))]})]})}function t5({lang:e,values:n,violations:t,sessionDrivers:a,streamCount:r,activeStream:i,onSelectStream:s,onChange:c}){const{byId:f}=H.useMemo(()=>{const M=new Map;for(const j of a)M.set(j.id,j);return{byId:M}},[a]),m=H.useMemo(()=>{const M={};for(let j=1;j<=3;j+=1){const z=n[`product.stream.${String(j)}.name`];typeof z=="string"&&z.trim().length>0&&(M[j]=z)}return M},[n]),y=H.useMemo(()=>{const M=[];for(let j=1;j<=r;j+=1)M.push({index:j,complete:!0});return M},[r]),T=H.useMemo(()=>sm.map(M=>f.get(`gtm.stream.${i}.channelMix.${M.slug}`)).filter(M=>M!==void 0),[f,i]),g=H.useMemo(()=>sm.filter(M=>n[`gtm.stream.${i}.channelMix.${M.slug}`]===!0),[n,i]),w=f.get("gtm.store.rentPerStorePerMonth"),x=H.useMemo(()=>g.map(M=>({def:M,rows:M.bases.map(j=>({base:j,drivers:Nr.map(z=>f.get(`gtm.stream.${i}.${j}.${z}`)).filter(z=>z!==void 0)})).filter(j=>j.drivers.length>0)})).filter(M=>M.rows.length>0),[g,f,i]),_=M=>n[M.id]??(Array.isArray(M.default)?M.default[0]??0:M.default);return l.jsxs("div",{"data-gtm-network":!0,children:[l.jsx(Wb,{streams:y,active:i,names:m,lang:e,onSelect:s}),l.jsxs("div",{"data-gtm-channel-mix":!0,children:[l.jsx("h4",{className:"gtm-section-heading",children:v(b.gtm.channelMixHeading,e)}),T.map(M=>l.jsxs("label",{className:"gtm-tick","data-driver-id":M.id,title:v(M.question,e),children:[l.jsx("span",{className:"gtm-tick-label",children:v(M.label,e)}),l.jsx("input",{type:"checkbox",checked:n[M.id]===!0,onChange:j=>c(M.id,j.currentTarget.checked)})]},M.id))]}),g.length===0&&l.jsx("p",{className:"hint","data-gtm-channel-empty":!0,children:v(b.gtm.channelMixEmpty,e)}),x.map(({def:M,rows:j})=>l.jsxs("div",{"data-gtm-channel-section":M.slug,children:[l.jsx("h4",{className:"gtm-section-heading",children:v(M.label,e)}),l.jsxs("div",{className:"gtm-net-scroll",children:[l.jsxs("div",{className:"gtm-net-row gtm-net-band","aria-hidden":"true","data-gtm-net-band":!0,children:[l.jsx("span",{}),l.jsx("span",{className:"gtm-net-group-y1",children:v(b.devteam.groupY1,e)})]}),l.jsxs("div",{className:"gtm-net-row gtm-net-head","data-gtm-net-head":!0,children:[l.jsx("span",{className:"gtm-net-rowlabel",children:v(M.label,e)}),Nr.map(z=>l.jsx("span",{className:"gtm-net-colhead",children:z.toUpperCase()},z))]}),j.map(({base:z,drivers:A})=>l.jsxs("div",{className:"gtm-net-row","data-series-base":`gtm.stream.${i}.${z}`,children:[l.jsx("span",{className:"gtm-net-rowlabel",children:Fb(A,e)}),A.map(D=>l.jsx(Zy,{driver:D,value:_(D),lang:e,violations:t,onChange:c},D.id))]},z))]}),M.slug==="storeOwn"&&w!==void 0&&l.jsxs("div",{className:"gtm-net-rentline","data-gtm-rent-section":!0,children:[l.jsx("span",{className:"gtm-net-rowlabel",children:v(b.gtm.networkRentHeading,e)}),l.jsx(Zy,{driver:w,value:_(w),lang:e,violations:t,onChange:c})]})]},M.slug))]})}function Gs({driver:e,value:n,lang:t,violations:a,onChange:r}){const i=(e==null?void 0:e.id)??"",s=a.filter(y=>y.driverId===i),[c,f]=(e==null?void 0:e.validRange)??[void 0,void 0],m=String(typeof n=="number"?n:n??"");return l.jsxs("span",{className:"devteam-cell","data-driver-id":i,children:[l.jsx("input",{type:"number",inputMode:"decimal",onFocus:Rr,value:m,"aria-label":e===void 0?i:v(e.label,t),min:c,max:f,step:1,onChange:y=>{const T=y.currentTarget.valueAsNumber;r(i,T)}}),s.length>0&&l.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:s.map(y=>l.jsx("p",{className:y.level==="error"?"msg-error":"msg-warning",children:v(y.message,t)},y.ruleId))})]})}function vm({attrs:e,value:n,pending:t}){return t?l.jsx("span",{className:"devteam-sys-pending",...e,"data-pending":!0,children:"—"}):l.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(n),...e,tabIndex:-1,"aria-hidden":"true"})}const Xy=200;function sx({strategyId:e,title:n,ask:t,filled:a,lang:r,onChange:i}){const s=String(a[e]??""),c=ix(s);return l.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[l.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:n}),l.jsxs("label",{className:"devteam-strategy",children:[l.jsx("span",{className:"devteam-strategy-ask",children:t}),l.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":e,value:s,onChange:f=>i(e,f.currentTarget.value)}),l.jsxs("span",{"data-gtm-strategy-count":!0,className:c>Xy?"devteam-wordcount over":"devteam-wordcount",children:[c," / ",Xy]})]})]})}function a5({flagId:e,manual:n,lang:t,onChange:a}){return l.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":e,role:"radiogroup",children:[l.jsxs("label",{className:"devteam-mode-choice",children:[l.jsx("input",{type:"radio",name:e,value:"Y",checked:n,"aria-label":v(b.devteam.modeManual,t),onChange:()=>a(e,"Y")}),l.jsx("span",{"aria-hidden":"true",children:"M"})]}),l.jsxs("label",{className:"devteam-mode-choice",children:[l.jsx("input",{type:"radio",name:e,value:"N",checked:!n,"aria-label":v(b.devteam.modeAuto,t),onChange:()=>a(e,"N")}),l.jsx("span",{"aria-hidden":"true",children:"S"})]})]})}function r5({lang:e,values:n,filled:t,violations:a,sessionDrivers:r,onChange:i}){const{byId:s}=H.useMemo(()=>{const m=new Map;for(const y of r)m.set(y.id,y);return{byId:m}},[r]),c=L0(n),f=["mainMarket","overseas"].map(m=>{const y=co.filter(T=>T.market===m);return l.jsxs("div",{"data-gtm-section":m,children:[l.jsx("h4",{className:"gtm-section-heading",children:v(m==="mainMarket"?b.gtm.staffingMarketMain:b.gtm.staffingMarketOverseas,e)}),l.jsxs("div",{className:"devteam-scroll",children:[l.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{className:"devteam-group-y1",children:v(b.devteam.groupY1,e)})]}),l.jsxs("div",{className:"devteam-row devteam-head",children:[l.jsx("span",{className:"devteam-colhead",children:v(b.gtm.colRole,e)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSalary,e)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSpan,e)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colMode,e)}),Nr.map(T=>l.jsx("span",{className:"devteam-colhead",children:T.toUpperCase()},T))]}),y.map(T=>{const g=`gtm.salesStaffing.${m}.${T.role}`,w=`${g}.manualFlag`,x=String(n[w]??T.flagDefault)==="Y",_=c.roles[co.indexOf(T)];return l.jsxs("div",{className:"devteam-row","data-gtm-role":`${m}.${T.role}`,children:[l.jsx("span",{className:"gtm-net-rowlabel",children:e==="en"?T.roleEn:T.roleZh}),l.jsx(Gs,{driver:s.get(`${g}.salary`),value:n[`${g}.salary`],lang:e,violations:a,onChange:i}),T.spanRow!==void 0?l.jsx(Gs,{driver:s.get(`${g}.spanOfControl`),value:n[`${g}.spanOfControl`],lang:e,violations:a,onChange:i}):l.jsx("span",{className:"devteam-cell","data-gtm-nospan":!0,children:"—"}),l.jsx(a5,{flagId:w,manual:x,lang:e,onChange:i}),Nr.map((M,j)=>x?l.jsx(Gs,{driver:s.get(`${g}.headcount.${M}`),value:n[`${g}.headcount.${M}`],lang:e,violations:a,onChange:i},M):l.jsx(vm,{attrs:{"data-gtm-hc":`${g}.headcount.${M}`},value:(_==null?void 0:_.periods[j])??0,pending:!c.ok},M))]},T.role)})]})]},m)});return l.jsxs("div",{"data-gtm-staffing":!0,children:[f,l.jsx("div",{className:"devteam-scroll",children:l.jsxs("div",{className:"devteam-row","data-gtm-subtotal":!0,children:[l.jsx("span",{className:"devteam-subtotal-label",children:v(b.gtm.salesSubtotal,e)}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),Nr.map((m,y)=>l.jsx(vm,{attrs:{"data-gtm-subtotal-cell":m},value:c.salesTotal[y]??0,pending:!c.ok},m))]})}),l.jsx("p",{className:"devteam-legend-ms","data-gtm-legend":!0,children:v(b.devteam.legendMS,e)}),l.jsx(sx,{strategyId:"gtm.salesStaffing.strategyNote",title:v(b.gtm.staffingStrategyTitle,e),ask:v(b.gtm.staffingStrategyAsk,e),filled:t,lang:e,onChange:i})]})}function i5({lang:e,values:n,filled:t,violations:a,sessionDrivers:r,onChange:i}){const{byId:s,budgetRows:c}=H.useMemo(()=>{const m=new Map;for(const g of r)m.set(g.id,g);const T=mo((g=>g.map(w=>m.get(w)).filter(w=>w!==void 0))(["gtm.marketing.budget.method","gtm.marketing.budget.floor","gtm.marketing.budget.pctOfRevenue","gtm.marketing.budget.manual.1"]),r);return{byId:m,budgetRows:T}},[r]),f=L0(n);return l.jsxs("div",{"data-gtm-marketing":!0,children:[l.jsxs("div",{"data-gtm-section":"marketingStaff",children:[l.jsx("h4",{className:"gtm-section-heading",children:v(b.gtm.marketingStaffHeading,e)}),l.jsxs("div",{className:"devteam-scroll",children:[l.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-band","aria-hidden":"true",children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{className:"devteam-group-y1",children:v(b.devteam.groupY1,e)})]}),l.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-head",children:[l.jsx("span",{className:"devteam-colhead",children:v(b.gtm.colRole,e)}),l.jsx("span",{className:"devteam-colhead",children:v(b.devteam.colSalary,e)}),Nr.map(m=>l.jsx("span",{className:"devteam-colhead",children:m.toUpperCase()},m))]}),fd.map(m=>{const y=`gtm.marketing.staff.${m.role}`;return l.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-role":y,children:[l.jsx("span",{className:"gtm-net-rowlabel",children:e==="en"?m.roleEn:m.roleZh}),l.jsx(Gs,{driver:s.get(`${y}.salary`),value:n[`${y}.salary`],lang:e,violations:a,onChange:i}),Nr.map(T=>l.jsx(Gs,{driver:s.get(`${y}.headcount.${T}`),value:n[`${y}.headcount.${T}`],lang:e,violations:a,onChange:i},T))]},m.role)}),l.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-marketing-subtotal":!0,children:[l.jsx("span",{className:"devteam-subtotal-label",children:v(b.gtm.marketingSubtotal,e)}),l.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),Nr.map((m,y)=>l.jsx(vm,{attrs:{"data-gtm-subtotal-cell":m},value:f.marketingTotal[y]??0,pending:!f.ok},m))]})]})]}),l.jsxs("div",{"data-gtm-section":"marketingBudget",children:[l.jsx("h4",{className:"gtm-section-heading",children:v(b.gtm.marketingBudgetHeading,e)}),l.jsx(s5,{rows:c,values:n,filled:t,lang:e,violations:a,onChange:i})]}),l.jsx(sx,{strategyId:"gtm.marketing.strategyNote",title:v(b.gtm.marketingStrategyTitle,e),ask:v(b.gtm.marketingStrategyAsk,e),filled:t,lang:e,onChange:i})]})}const ti="gtm.marketing.budget.method",l5="gtm.marketing.budget.manual";function s5({rows:e,values:n,filled:t,lang:a,violations:r,onChange:i}){const s=new Map;let c;for(const x of e)x.kind==="single"?s.set(x.driver.id,x.driver):x.series.base===l5&&(c=x.series);const f=s.get(ti),m=s.get("gtm.marketing.budget.pctOfRevenue"),y=s.get("gtm.marketing.budget.floor"),T=String(n[ti]??"N")!=="Y",g=r.filter(x=>x.driverId===ti&&x.level==="error"),w=r.filter(x=>x.driverId===ti&&x.level==="warning");return l.jsxs("div",{"data-gtm-budget-form":!0,children:[f!==void 0&&l.jsxs("div",{className:"field","data-driver-id":ti,"data-gtm-budget-method":!0,children:[l.jsx("div",{className:"field-head",children:l.jsx("span",{className:"field-label",children:v(f.label,a)})}),l.jsx("p",{className:"field-question",children:v(f.question,a)}),l.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":v(f.label,a),children:[l.jsxs("label",{className:"capex-choice",children:[l.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"system",checked:T,onChange:()=>i(ti,"N")}),l.jsx("span",{children:v(b.capex.yes,a)})]}),l.jsxs("label",{className:"capex-choice",children:[l.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"manual",checked:!T,onChange:()=>i(ti,"Y")}),l.jsx("span",{children:v(b.capex.no,a)})]})]}),l.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[g.map(x=>l.jsx("p",{className:"msg-error",children:v(x.message,a)},x.ruleId)),w.map(x=>l.jsx("p",{className:"msg-warning",children:v(x.message,a)},x.ruleId))]})]}),T?l.jsxs(l.Fragment,{children:[m!==void 0&&l.jsx(ho,{driver:m,value:n[m.id]??m.default,lang:a,violations:r.filter(x=>x.driverId===m.id),onChange:x=>i(m.id,x),noSlider:!0}),y!==void 0&&l.jsx(ho,{driver:y,value:n[y.id]??y.default,lang:a,violations:r.filter(x=>x.driverId===y.id),onChange:x=>i(y.id,x),noSlider:!0})]}):c!==void 0&&l.jsx(A0,{series:c,values:n,filled:t,lang:a,violations:r,onChange:i,displayLabel:v(b.gtm.budgetHeading,a)})]})}function o5({unit:e,lang:n}){return l.jsx(_i,{className:"wizard-card gtm-guide",children:l.jsxs("div",{"data-gtm-guide":!0,"data-gtm-guide-unit":e.id,children:[l.jsx("h4",{children:v(e.title,n)}),l.jsxs("p",{className:"hint",children:[e.runtimeMinutes," ",v(b.unit.runtime,n)]}),l.jsx("p",{children:v(e.learningOutcome,n)})]})})}function u5(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function c5({topicId:e,lang:n}){const[t,a]=H.useState(null);H.useEffect(()=>{let i=!1;const s=[];return(async()=>{const c=await Yl(nc(e));let f=Lj[e][n];if(c!==void 0)try{const g=JSON.parse(c),w=n==="zh"?g.zh:g.en;typeof w=="string"&&w.length>0&&(f=w)}catch{}const m={guide:f},y=await ct(Ju(e));if((y==null?void 0:y.blob)!==void 0){const g=u5(y.blob);g!==""&&s.push(g),m.doc={href:g}}else if((y==null?void 0:y.url)!==void 0)y.url!==""&&(m.doc={href:y.url});else{const g=fm[e];g!==void 0&&(m.doc={href:g})}const T=await ct(ec(e));if(T!==void 0&&(m.video=T),!i)a(m);else for(const g of s)URL.revokeObjectURL(g)})(),()=>{i=!0}},[e,n]);const r=Kb[e];return l.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":t!==null,children:[l.jsx("h3",{children:v(r,n)}),l.jsxs("div",{"data-topic-guide":!0,children:[l.jsx("p",{className:"tutorial-label",children:v(b.tutorial.guideHeading,n)}),l.jsx("p",{className:"tutorial-guide-text",children:(t==null?void 0:t.guide)??""})]}),(t==null?void 0:t.doc)!==void 0&&l.jsxs("div",{"data-topic-doc-slot":!0,children:[l.jsx("p",{className:"tutorial-label",children:v(b.tutorial.docHeading,n)}),l.jsx("a",{"data-topic-doc":!0,href:t.doc.href,target:"_blank",rel:"noreferrer",children:v(b.tutorial.openDoc,n)})]}),(t==null?void 0:t.video)!==void 0&&l.jsxs("div",{"data-topic-video-slot":!0,children:[l.jsx("p",{className:"tutorial-label",children:v(b.tutorial.videoHeading,n)}),l.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>pd(t.video),children:v(b.tutorial.playVideo,n)})]})]})}const ox=[1,2,3],d5={1:b.sessions.s1,2:b.sessions.s2,3:b.sessions.s3};function f5({current:e,lang:n,blocked:t,onGo:a}){const r=t.has(e);return l.jsxs("nav",{className:"session-nav","aria-label":v(b.a11y.mainNav,n),children:[l.jsx("ol",{className:"session-list",children:ox.map(i=>l.jsx("li",{children:l.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",t.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[v(d5[i],n),t.has(i)&&l.jsxs("span",{className:"session-flag",children:[" · ",v(b.nav.blocked,n)]})]})},i))}),l.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?v(b.nav.blocked,n):""})]})}const Fy=new Map;function h5(e){const n=Fy.get(e.test);if(n!==void 0)return n;const t=new Function("value","plan",`return (${e.test});`);return Fy.set(e.test,t),t}function m5(e,n,t,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let s;try{s=h5(i)(n,t)}catch(c){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${c instanceof Error?c.message:String(c)}`,en:`Validation rule ${i.id} could not run: ${c instanceof Error?c.message:String(c)}`}});continue}s===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function p5(e,n,t){const a=[];for(const r of e)a.push(...m5(r,n[r],n,t.get(r)));return a}function v5(e){return e.some(n=>n.level==="error")}const Wy={1:"product",2:"gtm",3:"operation"},y5=new Set(["s1.08-rd-investment","s1.09-team-and-span","s1.10-service-cost-to-serve"]),Ou="s1.08-rd-investment",g5="s1.09-team-and-span",Jy="s1.10-service-cost-to-serve",b5=new Set(["s3.02-span-of-control"]),x5={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"},"s3.02-span-of-control":{zh:"支援服務對你生意的角色",en:"The Role of Support & Service to Your Business"}};function eg(e){const n=new Set;for(const t of ki)for(const a of t.items)if(a.lessons.includes(e))for(const r of a.lessons)n.add(r);return[...n]}function ng({tabs:e,activeUnitId:n,lang:t,onPick:a}){return e.length<2?null:l.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var c;const i=x5[r]??((c=Hr.find(f=>f.id===r))==null?void 0:c.title)??{zh:r,en:r},s=b5.has(r)&&r!==n;return l.jsx("button",{type:"button",className:s?"unit-tab unit-tab--reserved":"unit-tab","data-unit-tab":r,"aria-current":r===n?"true":void 0,"aria-disabled":s?"true":void 0,onClick:s?void 0:()=>a(r),children:v(i,t)},r)})})}const S5=(()=>{var t;const e={1:"product",2:"gtm",3:"operation"},n={};for(const a of ox){const r=ki.find(c=>c.id===e[a]),i=(t=r==null?void 0:r.items[0])==null?void 0:t.lessons[0],s=i!==void 0?C0(i):void 0;n[a]=(s==null?void 0:s.unitIndex)??0}return n})(),w5={zh:"回選單",en:"Back to menu"};function Au(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Gf(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function T5({planId:e,initialProgress:n={},initialSession:t=1,initialUnit:a=0,onExit:r,onJump:i,lang:s="zh",onLangChange:c=()=>{},onLogout:f,planInfo:m,companyName:y,userName:T,onSave:g,onSaveAs:w}){const[x,_]=H.useState(t),[M,j]=H.useState(n),[z,A]=H.useState(!1),[D,K]=H.useState(()=>{const ve=rc(t).length;return ve===0?0:Math.min(Math.max(a,0),ve-1)}),Z=CN(e),J=Qb(e),[ae,me]=H.useState(1),ce=Math.min(ae,J.bundling.streamCount),[Ze,ln]=H.useState(1),vn=Math.min(Ze,J.bundling.streamCount),en=H.useMemo(()=>{var ve;return((ve=_0(ki,{progress:M,values:Z.values}).sections.find(Ne=>Ne.section.id===Wy[x]))==null?void 0:ve.rows)??[]},[M,Z.values,x]),Me=H.useMemo(()=>({...Uz(),...Z.values}),[Z.values]),ne=H.useMemo(()=>rc(x),[x]),he=H.useMemo(()=>my(x),[x]),{rowsFor:F,memberIds:de,advanced:I}=H.useMemo(()=>{const ve=new Map;for(const Cn of he)ve.set(Cn.id,Cn);const Ne=new Set,qn=new Map;for(const Cn of ne){const Wt=[];for(const Te of Cn.drivers){const Rn=ve.get(Te);Rn!==void 0&&(Wt.some(Yn=>Yn.id===Te)||Wt.push(Rn))}const Y=_y[Cn.id];if(Y!==void 0)for(const Te of he)Te.id.startsWith(Y)&&!Wt.some(Rn=>Rn.id===Te.id)&&Wt.push(Te);const le=mo(Wt,he);qn.set(Cn.id,le);for(const Te of le){const Rn=Te.kind==="series"?Te.series.drivers:[Te.driver];for(const Yn of Rn)Ne.add(Yn.id)}}return{rowsFor:qn,memberIds:[...Ne],advanced:IN(x,he,new Set([...Ne,...he.filter(Cn=>yN(Cn.id)).map(Cn=>Cn.id)]))}},[ne,he,x]),re=H.useMemo(()=>yC(J.bundling),[J.bundling]),ge=H.useMemo(()=>{const ve=Z.values,Ne=le=>{const Te=ve[le];return Te===void 0||Te===""},qn=new Set,Cn=my(1),Wt=new Map(Cn.map(le=>[le.id,le]));for(const le of rc(1)){const Te=new Set(le.drivers),Rn=new Set(le.drivers),Yn=le.drivers.map(rt=>Wt.get(rt)).filter(rt=>rt!==void 0);for(const rt of mo(Yn,Cn)){const Qa=rt.kind==="series"?rt.series.drivers:[rt.driver];for(const $r of Qa)Te.has($r.id)||Rn.add($r.id)}for(const rt of Rn)qn.add(rt)}for(const le of re)qn.add(le);const Y={};for(const le of qn){const Te=/^product\.stream\.([123])\./.exec(le);Te!==null&&Ne(le)&&(Y[Number(Te[1])]=!0)}return Y},[Z.values,re]),Ie=H.useMemo(()=>{const ve=new Map;for(const Ne of he)ve.set(Ne.id,Ne.sanityRules);return ve},[he]),qe=H.useMemo(()=>p5([...new Set([...de,...I.map(ve=>ve.id),...re])],Me,Ie),[de,I,re,Me,Ie]),nn=H.useMemo(()=>v5(qe)?new Set([x]):new Set,[qe,x]),$n=H.useMemo(()=>({values:Me}),[Me]),fn=O0($n),at=H.useRef(x);H.useEffect(()=>{at.current!==x&&(at.current=x,K(S5[x]??0))},[x]);const te=ne[D],Tn=(te!==void 0?F.get(te.id):void 0)??[],Et=(()=>{const ve=te!==void 0?M[te.id]??"todo":"todo";return ve in Qf?ve:"todo"})(),{dirty:pe,save:ye}=Z;H.useEffect(()=>{pe&&ye().catch(()=>{})},[pe,ye]);const ke=Z.flushPending;H.useEffect(()=>()=>{ke()},[ke]);const ee=H.useCallback(ve=>{(async()=>{try{await Z.save()}catch{}ve()})()},[Z]),Re=H.useCallback(ve=>{j(Ne=>{const qn={...Ne,...ve};return N0(e,{tutorialProgress:qn}),qn})},[e]),hn=H.useCallback((ve,Ne)=>Re({[ve]:Ne}),[Re]),Nn=H.useMemo(()=>({lessonsFor(ve){const Ne=new Set;for(const qn of ve)for(const Cn of Dj(qn))Ne.add(Cn);return Hr.filter(qn=>Ne.has(qn.id))},progress:M,onMark:hn}),[M,hn]),be=H.useCallback(ve=>{A(!1),_(ve),Re({[Xz]:String(ve)})},[Re]),Lr=H.useCallback(ve=>{const Ne=C0(ve);Ne!==void 0&&(i??(()=>{}))(Ne)},[i]),Ga=te!==void 0&&(te.id===fa||te.id===Ma||te.id in _y),ht=te!==void 0&&y5.has(te.id),Ye=x===2&&te!==void 0&&pm[te.id]!==void 0,Ht=Ga&&te!==void 0?$j[te.id]??[]:[];return l.jsxs("div",{className:Ga||Ye?"shell shell--full":"shell",children:[l.jsxs("header",{className:"shell-header",children:[l.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[l.jsx("span",{className:"shell-brand",children:v(b.brand,s)}),l.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:v(b.home.designedBy,s)}),l.jsx(_o,{companyName:y,userName:T})]}),l.jsx("span",{className:"header-spacer"}),r!==void 0&&l.jsx(Ci,{onClick:r,children:v(w5,s)}),m!==void 0&&l.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:l.jsx(hN,{lang:s,name:m.name,version:m.version,compact:!0,completion:{preparedByName:m.preparedByName,preparedByTitle:m.preparedByTitle},onSave:g!==void 0?ve=>ee(()=>g(ve)):void 0,onSaveAs:w!==void 0?ve=>ee(()=>w(ve)):void 0,saveError:Z.error??J.error??null,lastSavedAt:Z.lastSavedAt,filledCount:Object.keys(Z.values).length})}),l.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[v(b.language,s),l.jsxs("select",{id:"wizard-lang",value:s,onChange:ve=>c(ve.currentTarget.value),children:[l.jsx("option",{value:"zh",children:"中文"}),l.jsx("option",{value:"en",children:"English"})]})]}),l.jsx("button",{type:"button","data-wizard-logout":!0,onClick:f,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(b.home.logout,s)})]}),m!==void 0&&l.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[m.name,m.version!==void 0?` · v${m.version}`:""]}),l.jsx(f5,{current:x,lang:s,blocked:nn,onGo:be}),en.length>0&&l.jsx(dN,{sectionId:Wy[x],rows:en,current:{session:x,unitIndex:D},lang:s,onJump:i??(()=>{})}),l.jsxs("main",{className:"shell-main wizard-main",children:[z?l.jsx(j5,{lang:s,projection:fn,onRestart:()=>be(1)}):Ye?l.jsx(n5,{tab:pm[te.id]??"network",lang:s,values:Me,filled:Z.values,violations:qe,teaching:Nn,sessionDrivers:he,streamCount:J.bundling.streamCount,activeStream:vn,onSelectStream:ln,onChange:(ve,Ne)=>Z.setValue(ve,Ne)}):Ga?l.jsxs(l.Fragment,{children:[te!==void 0&&l.jsx(ng,{tabs:eg(te.id),activeUnitId:te.id,lang:s,onPick:Lr}),l.jsxs("div",{className:(te==null?void 0:te.id)===fa?"rs-layout rs-layout--tree":(te==null?void 0:te.id)===Ma||ht?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[l.jsxs("div",{className:"wizard-form",children:[te!==void 0&&l.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":te.id,children:[l.jsx("h2",{children:v(te.title,s)}),te.id===fa||te.id===Ma||te.id===Ou?l.jsx(E5,{unitId:te.id,lang:s,...te.id===Ou?{label:b.tir.lessonRnD}:{}}):l.jsxs("p",{className:"hint",children:[te.runtimeMinutes," ",v(b.unit.runtime,s)," ·"," ",v(Qf[Et],s)]})]}),l.jsxs(_i,{className:"wizard-card",children:[(te==null?void 0:te.id)===Ou?l.jsx(XN,{rows:Tn,values:Me,filled:Z.values,lang:s,violations:qe,onChange:(ve,Ne)=>Z.setValue(ve,Ne)}):(te==null?void 0:te.id)===g5?l.jsx(Ky,{rows:Tn,values:Me,filled:Z.values,lang:s,violations:qe,onChange:(ve,Ne)=>Z.setValue(ve,Ne)}):(te==null?void 0:te.id)===Jy?l.jsx(Ky,{group:Py,rows:Tn,values:Me,filled:Z.values,lang:s,violations:qe,onChange:(ve,Ne)=>Z.setValue(ve,Ne)}):(te==null?void 0:te.id)===Ma?l.jsx(fC,{planId:e,lang:s,values:Me,filled:Z.values,violations:qe,onChange:(ve,Ne)=>Z.setValue(ve,Ne),bundlingState:J,activeStream:ce,onSelectStream:me,sessionDrivers:he,unfilledStreams:ge}):(te==null?void 0:te.id)===fa?l.jsx(VN,{planId:e,lang:s,values:Me,onChange:(ve,Ne)=>Z.setValue(ve,Ne),bundlingState:J,unfilledStreams:ge}):l.jsx(oi,{rows:Tn,values:Me,filled:Z.values,lang:s,violations:qe,teaching:Nn,onChange:(ve,Ne)=>Z.setValue(ve,Ne)}),Tn.length===0&&(te==null?void 0:te.id)!==fa&&(te==null?void 0:te.id)!==Ma&&l.jsx("p",{className:"hint",children:v(b.form.noUnitDrivers,s)})]}),l.jsx(My,{drivers:I,values:Me,lang:s,violations:qe,onChange:(ve,Ne)=>Z.setValue(ve,Ne)})]}),(te==null?void 0:te.id)===fa&&l.jsx(eC,{bundling:J.bundling,values:Me,lang:s}),(te==null?void 0:te.id)===Ma&&l.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[l.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:v(b.pricing.chartsHeading,s)}),l.jsx(vC,{lang:s,values:Me,filled:Z.values,bundling:J.bundling,sessionDrivers:he,activeStream:ce})]}),ht&&l.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[l.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:v(b.tir.chartsHeading,s)}),(te==null?void 0:te.id)===Ou?l.jsx(bC,{lang:s,values:Me,filled:Z.values,projection:fn}):l.jsx(IC,{lang:s,values:Me,group:(te==null?void 0:te.id)===Jy?Py:void 0})]}),l.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((te==null?void 0:te.id)===fa||(te==null?void 0:te.id)===Ma||ht)&&l.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(b.tree.tutorialHeading,s)}),Ht.map(ve=>l.jsx(c5,{topicId:ve,lang:s},ve)),te!==void 0&&!ht&&te.id!==fa&&te.id!==Ma&&l.jsx(po,{lang:s,projection:fn})]})]})]}):l.jsxs("div",{className:"wizard-form",children:[te!==void 0&&l.jsx(ng,{tabs:eg(te.id),activeUnitId:te.id,lang:s,onPick:Lr}),te!==void 0&&l.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":te.id,children:[l.jsx("h2",{children:v(te.title,s)}),l.jsxs("p",{className:"hint",children:[te.runtimeMinutes," ",v(b.unit.runtime,s)," ·"," ",v(Qf[Et],s)]})]}),l.jsxs(_i,{className:"wizard-card",children:[l.jsx(oi,{rows:Tn,values:Me,filled:Z.values,lang:s,violations:qe,teaching:Nn,onChange:(ve,Ne)=>Z.setValue(ve,Ne)}),Tn.length===0&&(te==null?void 0:te.id)!==fa&&(te==null?void 0:te.id)!==Ma&&l.jsx("p",{className:"hint",children:v(b.form.noUnitDrivers,s)})]}),l.jsx(My,{drivers:I,values:Me,lang:s,violations:qe,onChange:(ve,Ne)=>Z.setValue(ve,Ne)})]}),l.jsx("aside",{className:"wizard-summary","aria-label":v(b.a11y.summaryRegion,s),children:!Ga&&!Ye&&l.jsx(po,{lang:s,projection:fn})})]}),l.jsx("footer",{className:"shell-footer",children:l.jsx("span",{children:v(b.localFirst,s)})})]})}const Qf={todo:b.unit.todo,read:b.unit.read,done:b.unit.done};function E5({unitId:e,lang:n,label:t}){const[a,r]=H.useState(void 0);return H.useEffect(()=>{let i=!1;return(async()=>{const s=await ct(Cs(e));i||r(c=>(c==null?void 0:c.url)===(s==null?void 0:s.url)&&(c==null?void 0:c.blob)===(s==null?void 0:s.blob)?c:s)})(),()=>{i=!0}}),l.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&pd(a)},style:{fontSize:12,padding:"2px 10px"},children:v(t??b.unit.lessonVideo,n)})}function po({lang:e,projection:n}){const{result:t,loading:a,error:r}=n;return l.jsxs(_i,{className:"summary-card",children:[l.jsx("h2",{children:v(b.summary.title,e)}),r!==null&&l.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[v(b.summary.error,e),": ",r]}),r===null&&t===null&&a&&l.jsx("p",{role:"status","aria-live":"polite",children:v(b.summary.computing,e)}),r===null&&t===null&&!a&&l.jsx("p",{role:"status","aria-live":"polite",children:v(b.summary.waiting,e)}),t!==null&&l.jsx(z5,{lang:e,result:t})]})}function z5({lang:e,result:n}){const t=Math.min(...n.annual.cumCashflow),a=n.metrics.runwayMonths,r=[{label:v(b.summary.revenue,e),value:Au(n.annual.revenue[0]??0,e)},{label:v(b.summary.grossProfit,e),value:Au(n.annual.grossProfit[0]??0,e)},{label:v(b.summary.ebitda,e),value:Au(n.annual.ebitda[0]??0,e)},{label:v(b.summary.cashTrough,e),value:Au(t,e)},{label:v(b.summary.runway,e),value:a>0?v(b.summary.months,e).replace("{n}",String(a)):v(b.summary.never,e)}];return l.jsx("dl",{className:"summary-rows",children:r.map(i=>l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:i.label}),l.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function j5({lang:e,projection:n,onRestart:t}){const a="finish-title",r=n.result;return l.jsxs(_i,{labelledBy:a,className:"wizard-card finish-card",children:[l.jsx("h2",{id:a,children:v(b.finish.title,e)}),l.jsx("p",{children:v(b.finish.lede,e)}),r!==null&&l.jsx("div",{className:"wide-scroll",children:l.jsxs("table",{className:"md-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{scope:"col",children:v(b.summary.year,e)}),l.jsx("th",{scope:"col",children:v(b.summary.revenue,e)}),l.jsx("th",{scope:"col",children:v(b.summary.grossProfit,e)}),l.jsx("th",{scope:"col",children:v(b.summary.ebitda,e)})]})}),l.jsx("tbody",{children:r.annual.revenue.map((i,s)=>l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(b.summary.yearN,e).replace("{n}",String(s+1))}),l.jsx("td",{className:"tabular",children:Gf(r.annual.revenue[s]??0,e)}),l.jsx("td",{className:"tabular",children:Gf(r.annual.grossProfit[s]??0,e)}),l.jsx("td",{className:"tabular",children:Gf(r.annual.ebitda[s]??0,e)})]},s))})]})}),l.jsx("h3",{children:v(b.finish.nextSteps,e)}),l.jsxs("ul",{children:[l.jsx("li",{children:v(b.finish.step1,e)}),l.jsx("li",{children:v(b.finish.step2,e)}),l.jsx("li",{children:v(b.finish.step3,e)})]}),l.jsx(Ci,{disabled:!0,hint:v(b.finish.exportPlaceholder,e),children:v(b.finish.exportPlaceholder,e)}),l.jsx(Ci,{onClick:t,children:v(b.finish.restart,e)})]})}function el(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function ci(e,n){return new Intl.NumberFormat(n==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function N5({values:e,lang:n,onBack:t,onLogout:a,companyName:r,userName:i}){const s=O0({values:e}),c=s.result;return l.jsxs("div",{className:"shell",children:[l.jsxs("main",{className:"shell-main",children:[l.jsxs("header",{className:"shell-header",children:[l.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[l.jsx("h1",{style:{margin:0},children:v(b.tools.simulation,n)}),l.jsx(_o,{companyName:r,userName:i})]}),l.jsx("span",{className:"header-spacer"}),l.jsx(Ci,{onClick:t,children:v(b.home.backToMenu,n)}),a&&l.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.logout,n)})]}),l.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(b.simulation.hint,n)}),l.jsx(po,{lang:n,projection:s}),s.error!==null&&l.jsxs("p",{className:"msg-error",role:"alert",children:[v(b.summary.error,n),": ",s.error]}),l.jsx("h2",{style:{marginTop:20},children:v(b.simulation.tableHeading,n)}),c!==null&&l.jsx(ux,{lang:n,result:c}),c===null&&l.jsx("p",{role:"status","aria-live":"polite",children:s.loading?v(b.summary.computing,n):v(b.summary.waiting,n)}),l.jsx("h2",{style:{marginTop:20},children:v(b.simulation.curves,n)}),c!==null&&l.jsx(cx,{lang:n,result:c})]}),l.jsx("footer",{className:"shell-footer",children:l.jsx("span",{children:v(b.home.footer,n)})})]})}function ux({lang:e,result:n}){const t=a=>n.annual.cumCashflow[a]??0;return l.jsxs("div",{className:"wide-scroll",children:[l.jsxs("table",{className:"md-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{scope:"col",children:v(b.summary.year,e)}),l.jsx("th",{scope:"col",children:v(b.summary.revenue,e)}),l.jsx("th",{scope:"col",children:v(b.summary.grossProfit,e)}),l.jsx("th",{scope:"col",children:v(b.summary.ebitda,e)}),l.jsx("th",{scope:"col",children:v(b.simulation.cumCash,e)})]})}),l.jsx("tbody",{children:n.annual.revenue.map((a,r)=>l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(b.summary.yearN,e).replace("{n}",String(r+1))}),l.jsx("td",{className:"tabular",children:ci(n.annual.revenue[r]??0,e)}),l.jsx("td",{className:"tabular",children:ci(n.annual.grossProfit[r]??0,e)}),l.jsx("td",{className:"tabular",children:ci(n.annual.ebitda[r]??0,e)}),l.jsx("td",{className:"tabular",children:ci(t(r),e)})]},r))})]}),l.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[v(b.summary.cashTrough,e),"：",el(Math.min(...n.annual.cumCashflow),e)]})]})}function cx({lang:e,result:n}){const t=[{label:v(b.summary.revenue,e),color:"#4f46e5",points:[...n.annual.revenue]},{label:v(b.summary.grossProfit,e),color:"#0f766e",points:[...n.annual.grossProfit]},{label:v(b.summary.ebitda,e),color:"#b45309",points:[...n.annual.ebitda]},{label:v(b.simulation.cumCash,e),color:"#dc2626",points:[...n.annual.cumCashflow]}],a=480,r=120,i=8,s=t.flatMap(g=>g.points),c=Math.min(...s),m=Math.max(...s)-c||1,y=(g,w)=>i+g/Math.max(1,w-1)*(a-2*i),T=g=>r-i-(g-c)/m*(r-2*i);return l.jsxs("div",{"data-curve-chart":!0,children:[l.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:t.map(g=>l.jsx("polyline",{points:g.points.map((w,x)=>`${y(x,g.points.length)},${T(w)}`).join(" "),fill:"none",stroke:g.color,strokeWidth:2},g.label))}),l.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:t.map(g=>l.jsx("span",{style:{color:g.color},children:g.label},g.label))})]})}const Mu=["l1","l2","l3"];function C5({plan:e,lang:n,onBack:t,section:a,onLogout:r,companyName:i,userName:s}){const c=_0(ki,{progress:e.tutorialProgress,values:e.values}),f=O0({values:e.values}),m=md.filter(x=>e.values[x.id]!==void 0),y=f.result,T=a===void 0,g=v(a===void 0?b.tools.reporting:b.reports[a],n),w=l.jsx("p",{role:"status","aria-live":"polite",children:f.loading?v(b.summary.computing,n):v(b.summary.waiting,n)});return l.jsxs("div",{className:"shell",children:[l.jsxs("main",{className:"shell-main",children:[l.jsxs("header",{className:"shell-header",children:[l.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[l.jsx("h1",{style:{margin:0},children:g}),l.jsx(_o,{companyName:i,userName:s})]}),l.jsx("span",{className:"header-spacer"}),l.jsx(Ci,{onClick:t,children:v(b.home.backToMenu,n)}),r&&l.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:v(b.home.logout,n)})]}),T&&l.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[l.jsx("h2",{children:v(b.reporting.infoHeading,n)}),l.jsxs("dl",{className:"summary-rows",children:[l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reporting.planName,n)}),l.jsx("dd",{children:e.name!==""?e.name:v(b.reporting.notFilled,n)})]}),l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reporting.company,n)}),l.jsx("dd",{children:e.company?e.company:v(b.reporting.notFilled,n)})]}),l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reporting.preparedBy,n)}),l.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:v(b.reporting.notFilled,n)})]}),e.version!==void 0&&l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.version.label,n)}),l.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&l.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[l.jsx(po,{lang:n,projection:f}),f.error!==null&&l.jsxs("p",{className:"msg-error",role:"alert",children:[v(b.summary.error,n),": ",f.error]})]}),(T||a==="kpi")&&l.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[l.jsx("h2",{children:v(b.reporting.progressHeading,n)}),l.jsxs("p",{children:[v(b.home.totalProgress,n)," ",l.jsxs("strong",{children:[c.overallDone," / ",c.overallTotal]}),"（",c.overallPct,"%）"]})]}),T&&l.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[l.jsx("h2",{children:v(b.reporting.figuresHeading,n)}),l.jsx(po,{lang:n,projection:f}),f.error!==null&&l.jsxs("p",{className:"msg-error",role:"alert",children:[v(b.summary.error,n),": ",f.error]})]}),a==="projection"&&l.jsxs(l.Fragment,{children:[l.jsx("h2",{style:{marginTop:20},children:v(b.simulation.tableHeading,n)}),y!==null?l.jsx(ux,{lang:n,result:y}):w,l.jsx("h2",{style:{marginTop:20},children:v(b.simulation.curves,n)}),y!==null&&l.jsx(cx,{lang:n,result:y})]}),a==="investment"&&l.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:y===null?w:l.jsxs(l.Fragment,{children:[l.jsxs("dl",{className:"summary-rows",children:[l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reportMetrics.irr,n)}),l.jsx("dd",{className:"tabular",children:y.metrics.irr===null?"—":`${(y.metrics.irr*100).toFixed(1)}%`})]}),l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reportMetrics.payback,n)}),l.jsx("dd",{className:"tabular",children:v(b.summary.months,n).replace("{n}",ci(y.metrics.paybackMonths,n))})]})]}),l.jsx("div",{className:"wide-scroll",children:l.jsxs("table",{className:"md-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{scope:"col","aria-hidden":"true"}),Mu.map(x=>l.jsx("th",{scope:"col",children:x.toUpperCase()},x))]})}),l.jsxs("tbody",{children:[l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(b.reportMetrics.npv,n)}),Mu.map(x=>l.jsx("td",{className:"tabular",children:el(y.metrics.npv[x],n)},x))]}),l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(b.reportMetrics.ev,n)}),Mu.map(x=>l.jsx("td",{className:"tabular",children:el(y.metrics.enterpriseValue[x],n)},x))]}),l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(b.reportMetrics.tvs,n)}),Mu.map(x=>l.jsx("td",{className:"tabular",children:`${(y.metrics.terminalValueShare[x]*100).toFixed(1)}%`},x))]})]})]})}),l.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(b.reportMetrics.tiersHint,n)})]})}),a==="customers"&&l.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:y===null?w:l.jsxs(l.Fragment,{children:[l.jsx("div",{className:"wide-scroll",children:l.jsxs("table",{className:"md-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{scope:"col","aria-hidden":"true"}),y.metrics.cac.map((x,_)=>l.jsx("th",{scope:"col",children:v(b.summary.yearN,n).replace("{n}",String(_+1))},_))]})}),l.jsx("tbody",{children:l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(b.reportMetrics.cac,n)}),y.metrics.cac.map((x,_)=>l.jsx("td",{className:"tabular",children:Number.isNaN(x)?"—":el(x,n)},_))]})})]})}),l.jsxs("dl",{className:"summary-rows",children:[l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reportMetrics.ltv,n)}),l.jsx("dd",{className:"tabular",children:y.metrics.ltv===null?"—":el(y.metrics.ltv,n)})]}),l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reportMetrics.ltvToCac,n)}),l.jsx("dd",{className:"tabular",children:y.metrics.ltvToCac===null?"—":y.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&l.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:y===null?w:l.jsxs("dl",{className:"summary-rows",children:[l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.summary.runway,n)}),l.jsx("dd",{className:"tabular",children:y.metrics.runwayMonths>0?v(b.summary.months,n).replace("{n}",ci(y.metrics.runwayMonths,n)):v(b.summary.never,n)})]}),l.jsxs("div",{className:"summary-row",children:[l.jsx("dt",{children:v(b.reportMetrics.peakFunding,n)}),l.jsx("dd",{className:"tabular",children:el(y.metrics.peakFunding,n)})]})]})}),T&&l.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[l.jsx("h2",{children:v(b.reporting.driversHeading,n)}),m.length===0?l.jsx("p",{children:v(b.reporting.noDrivers,n)}):l.jsx("div",{className:"wide-scroll",children:l.jsxs("table",{className:"md-table",children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{scope:"col",children:v(b.form.driverLabel,n)}),l.jsx("th",{scope:"col",children:v(b.summary.year,n)})]})}),l.jsx("tbody",{children:m.map(x=>l.jsxs("tr",{children:[l.jsx("th",{scope:"row",children:v(x.label,n)}),l.jsx("td",{className:"tabular",children:_5(e.values[x.id],n)})]},x.id))})]})})]})]}),l.jsx("footer",{className:"shell-footer",children:l.jsx("span",{children:v(b.home.footer,n)})})]})}function _5(e,n){return typeof e=="number"?ci(e,n):String(e)}function O5(){const[e,n]=H.useState(null),[t,a]=H.useState(null),[r,i]=H.useState(null),[s,c]=H.useState(null),[f,m]=H.useState(void 0),y=()=>{(async()=>{const I=await ct(Wu);(I==null?void 0:I.blob)!==void 0&&typeof URL.createObjectURL=="function"?m(URL.createObjectURL(I.blob)):m(void 0)})()},[T,g]=H.useState(void 0),[w,x]=H.useState([]),[_,M]=H.useState(!1),[j,z]=H.useState(()=>Iz()),A=I=>{z(I),Sy(I),r!==null&&$z(r,I)},D=Yb,K=I=>(async()=>{try{i(I),M(!1);const re=await Os(I),ge=(re==null?void 0:re.role)==="admin";c(ge?"admin":"user"),g(re==null?void 0:re.company),(re==null?void 0:re.lang)!==void 0&&re.lang!==j&&(z(re.lang),Sy(re.lang)),await Bz();const qe=(await ha()).filter(nn=>nn.savedAt!==void 0&&(!nn.owner||nn.owner===I))[0]??await Uf(v(b.brand,(re==null?void 0:re.lang)??j),I,(re==null?void 0:re.company)!==void 0?re.company:void 0);n(qe),x(await ha()),vn(),y(),me(ge?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(D,JSON.stringify({username:I}))}catch(re){a(re instanceof Error?re.message:String(re))}})(),Z=H.useRef(!1);H.useEffect(()=>{Z.current||(Z.current=!0,(async()=>{const I=localStorage.getItem(D);if(I===null)return;let re="";try{re=JSON.parse(I).username??""}catch{localStorage.removeItem(D);return}if(re===""){localStorage.removeItem(D);return}if(await Os(re)===void 0){localStorage.removeItem(D);return}await K(re)})())},[]);const J=()=>{localStorage.removeItem(D),i(null),c(null),me({kind:"menu"})},[ae,me]=H.useState({kind:"menu"}),[ce,Ze]=H.useState({intro:!1,modules:{},handouts:{}}),ln=async()=>{const I=await ct(Ob)!==void 0,re={};for(const Ie of fo)re[Ie.id]=await ct(Ab(Ie.id))!==void 0;const ge={};for(const Ie of fo)ge[Ie.id]=await ct(Vs(Ie.id))!==void 0;return{intro:I,modules:re,handouts:ge}},vn=()=>{ln().then(Ze)},[en,Me]=H.useState(void 0),ne=()=>{Yl("disclaimer").then(Me)},he=I=>{(async()=>{const re=await ct(I);re!==void 0&&pd(re)})()},F=I=>{(async()=>{const re=await ct(Vs(I));if((re==null?void 0:re.blob)!==void 0&&typeof URL.createObjectURL=="function"){const ge=URL.createObjectURL(re.blob),Ie=document.createElement("a");Ie.href=ge,Ie.download=`${I}.pdf`,document.body.appendChild(Ie),Ie.click(),Ie.remove(),URL.revokeObjectURL(ge)}})()},de=()=>{vn(),ne(),y(),(async()=>{if(r!==null){const I=await Os(r);g(I==null?void 0:I.company)}})()};return H.useEffect(()=>{vn(),ne(),y()},[]),ae.kind==="admin"?l.jsx(Yj,{lang:j,onBack:()=>me({kind:"menu"}),onChanged:de,onLogout:J,userName:r??"",companyName:T}):r===null?l.jsx(Pz,{lang:j,logoUrl:f,onSignedIn:I=>{K(I)}}):t!==null?l.jsxs("div",{className:"shell",children:[l.jsx("main",{className:"shell-main",children:l.jsx("p",{className:"msg-error",role:"alert",children:t})}),l.jsx("footer",{className:"shell-footer",children:l.jsx("span",{children:b.localFirst.zh})})]}):e===null?l.jsx("div",{className:"shell",children:l.jsx("main",{className:"shell-main",children:l.jsx("p",{role:"status","aria-live":"polite",children:b.summary.computing.zh})})}):ae.kind==="wizard"?l.jsx(T5,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ae.target.session,initialUnit:ae.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:T,userName:r??"",onSave:I=>{(async()=>{const re=await N0(e.id,I!==void 0?{preparedByName:I.preparedByName,preparedByTitle:I.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});re!==void 0&&n(re),x(await ha())})()},onSaveAs:I=>{(async()=>{const re=await Dz(e,I);x(await ha()),n(re)})()},onExit:()=>{(async()=>{await Lc();const I=await tc(e.id);I!==void 0&&n(I),x(await ha()),me({kind:"menu"})})()},onJump:I=>{(async()=>{await Lc();const re=await tc(e.id);re!==void 0&&n(re),me({kind:"wizard",target:I})})()},lang:j,onLangChange:A,onLogout:J},`${String(e.id)}:${String(ae.target.session)}:${String(ae.target.unitIndex)}`):ae.kind==="simulation"||ae.kind==="reporting"?ae.kind==="simulation"?l.jsx(N5,{values:e.values,lang:j,onBack:()=>me({kind:"menu"}),onLogout:J,companyName:T,userName:r??""}):l.jsx(C5,{plan:e,lang:j,section:ae.section,onBack:()=>me({kind:"menu"}),onLogout:J,companyName:T,userName:r??""}):l.jsx(Uj,{progress:e.tutorialProgress,values:e.values,lang:j,onLangChange:A,companyName:T,userName:r??"",planOpened:_,isAdmin:s==="admin",logoUrl:f,onOpenItem:I=>me({kind:"wizard",target:I}),onOpenTool:I=>me({kind:I}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:w.filter(I=>I.savedAt!==void 0&&(!I.owner||I.owner===r)).map(I=>({id:I.id,name:I.name,version:I.version,updatedAt:I.updatedAt,versionFamilyId:I.versionFamilyId,versionNote:I.versionNote,preparedByName:I.preparedByName})),onLogout:J,onSwitchPlan:I=>{(async()=>{const re=await tc(I);re!==void 0&&(n(re),M(!0))})()},onNewPlan:I=>{(async()=>{const re=r!==null?await Os(r):void 0,ge=await Uf(I.name,r??void 0,re==null?void 0:re.company,{version:I.version.trim()!==""?I.version.trim():"0.0",versionNote:I.usage,preparedByName:I.completedBy,saved:!0});x(await ha()),n(ge),M(!0)})()},onDeletePlan:(I,re)=>(async()=>{if(!await Ub(r??"",re))return!1;const Ie=(e==null?void 0:e.id)===I;await Rz(I);const qe=await ha();if(x(qe),Ie){const $n=qe.filter(fn=>fn.savedAt!==void 0&&(!fn.owner||fn.owner===r))[0]??await Uf(v(b.brand,j),r??void 0,T!==void 0&&T!==""?T:void 0);n($n)}return!0})(),mediaHasVideo:ce,onPlayVideo:he,mediaHasHandout:ce.handouts,onOpenHandout:F,onOpenAdmin:()=>me({kind:"admin"}),onOpenReport:I=>me({kind:"reporting",section:I}),disclaimer:en})}typeof document<"u"&&dE(sE,document);const dx=document.getElementById("root");if(dx===null)throw new Error("main: #root is missing from index.html");lE.createRoot(dx).render(l.jsx(H.StrictMode,{children:l.jsx(O5,{})}));export{R0 as C,mm as E,Pc as M,Pl as S,P5 as a,I5 as b,EC as c,ex as d,D0 as e,zC as f,OC as g,rx as h,QC as i,vd as j,jC as k,Ke as n,CC as p,yd as r,K5 as s,_C as u,Xn as z};
