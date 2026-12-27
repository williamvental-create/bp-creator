var IS=Object.defineProperty;var KS=(e,t,n)=>t in e?IS(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var Qi=(e,t,n)=>KS(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();var Up=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function GS(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var bg={exports:{}},rd={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var VS=Symbol.for("react.transitional.element"),QS=Symbol.for("react.fragment");function xg(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var r in t)r!=="key"&&(n[r]=t[r])}else n=t;return t=n.ref,{$$typeof:VS,type:e,key:a,ref:t!==void 0?t:null,props:n}}rd.Fragment=QS;rd.jsx=xg;rd.jsxs=xg;bg.exports=rd;var s=bg.exports,Sg={exports:{}},Ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m=Symbol.for("react.transitional.element"),ZS=Symbol.for("react.portal"),XS=Symbol.for("react.fragment"),FS=Symbol.for("react.strict_mode"),WS=Symbol.for("react.profiler"),JS=Symbol.for("react.consumer"),ew=Symbol.for("react.context"),tw=Symbol.for("react.forward_ref"),nw=Symbol.for("react.suspense"),aw=Symbol.for("react.memo"),wg=Symbol.for("react.lazy"),rw=Symbol.for("react.activity"),iw=Symbol.for("react.view_transition"),Bp=Symbol.iterator;function sw(e){return e===null||typeof e!="object"?null:(e=Bp&&e[Bp]||e["@@iterator"],typeof e=="function"?e:null)}var Tg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zg=Object.assign,Eg={};function el(e,t,n){this.props=e,this.context=t,this.refs=Eg,this.updater=n||Tg}el.prototype.isReactComponent={};el.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};el.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function jg(){}jg.prototype=el.prototype;function Am(e,t,n){this.props=e,this.context=t,this.refs=Eg,this.updater=n||Tg}var Mm=Am.prototype=new jg;Mm.constructor=Am;zg(Mm,el.prototype);Mm.isPureReactComponent=!0;var Hp=Array.isArray;function oh(){}var ut={H:null,A:null,T:null,S:null},Ng=Object.prototype.hasOwnProperty;function Rm(e,t,n){var a=n.ref;return{$$typeof:_m,type:e,key:t,ref:a!==void 0?a:null,props:n}}function lw(e,t){return Rm(e.type,t,e.props)}function Dm(e){return typeof e=="object"&&e!==null&&e.$$typeof===_m}function ow(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Lp=/\/+/g;function pf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?ow(""+e.key):t.toString(36)}function uw(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(oh,oh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function ns(e,t,n,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case _m:case ZS:l=!0;break;case wg:return l=e._init,ns(l(e._payload),t,n,a,r)}}if(l)return r=r(e),l=a===""?"."+pf(e,0):a,Hp(r)?(n="",l!=null&&(n=l.replace(Lp,"$&/")+"/"),ns(r,t,n,"",function(p){return p})):r!=null&&(Dm(r)&&(r=lw(r,n+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Lp,"$&/")+"/")+l)),t.push(r)),1;l=0;var c=a===""?".":a+":";if(Hp(e))for(var f=0;f<e.length;f++)a=e[f],i=c+pf(a,f),l+=ns(a,t,n,i,r);else if(f=sw(e),typeof f=="function")for(e=f.call(e),f=0;!(a=e.next()).done;)a=a.value,i=c+pf(a,f++),l+=ns(a,t,n,i,r);else if(i==="object"){if(typeof e.then=="function")return ns(uw(e),t,n,a,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return l}function pu(e,t,n){if(e==null)return e;var a=[],r=0;return ns(e,a,"","",function(i){return t.call(n,i,r++)}),a}function cw(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var $p=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Cg(e){var t=ut.T,n={};n.types=t!==null?t.types:null,ut.T=n;try{var a=e(),r=ut.S;r!==null&&r(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(oh,$p)}catch(i){$p(i)}finally{t!==null&&n.types!==null&&(t.types=n.types),ut.T=t}}function Og(e){var t=ut.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Cg(Og.bind(null,e))}var dw={map:pu,forEach:function(e,t,n){pu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return pu(e,function(){t++}),t},toArray:function(e){return pu(e,function(t){return t})||[]},only:function(e){if(!Dm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ae.Activity=rw;Ae.Children=dw;Ae.Component=el;Ae.Fragment=XS;Ae.Profiler=WS;Ae.PureComponent=Am;Ae.StrictMode=FS;Ae.Suspense=nw;Ae.ViewTransition=iw;Ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ut;Ae.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ut.H.useMemoCache(e)}};Ae.addTransitionType=Og;Ae.cache=function(e){return function(){return e.apply(null,arguments)}};Ae.cacheSignal=function(){return null};Ae.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=zg({},e.props),r=e.key;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)!Ng.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(a[i]=t[i]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var l=Array(i),c=0;c<i;c++)l[c]=arguments[c+2];a.children=l}return Rm(e.type,r,a)};Ae.createContext=function(e){return e={$$typeof:ew,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:JS,_context:e},e};Ae.createElement=function(e,t,n){var a,r={},i=null;if(t!=null)for(a in t.key!==void 0&&(i=""+t.key),t)Ng.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=t[a]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),f=0;f<l;f++)c[f]=arguments[f+2];r.children=c}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)r[a]===void 0&&(r[a]=l[a]);return Rm(e,i,r)};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(e){return{$$typeof:tw,render:e}};Ae.isValidElement=Dm;Ae.lazy=function(e){return{$$typeof:wg,_payload:{_status:-1,_result:e},_init:cw}};Ae.memo=function(e,t){return{$$typeof:aw,type:e,compare:t===void 0?null:t}};Ae.startTransition=Cg;Ae.unstable_useCacheRefresh=function(){return ut.H.useCacheRefresh()};Ae.use=function(e){return ut.H.use(e)};Ae.useActionState=function(e,t,n){return ut.H.useActionState(e,t,n)};Ae.useCallback=function(e,t){return ut.H.useCallback(e,t)};Ae.useContext=function(e){return ut.H.useContext(e)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(e,t){return ut.H.useDeferredValue(e,t)};Ae.useEffect=function(e,t){return ut.H.useEffect(e,t)};Ae.useEffectEvent=function(e){return ut.H.useEffectEvent(e)};Ae.useId=function(){return ut.H.useId()};Ae.useImperativeHandle=function(e,t,n){return ut.H.useImperativeHandle(e,t,n)};Ae.useInsertionEffect=function(e,t){return ut.H.useInsertionEffect(e,t)};Ae.useLayoutEffect=function(e,t){return ut.H.useLayoutEffect(e,t)};Ae.useMemo=function(e,t){return ut.H.useMemo(e,t)};Ae.useOptimistic=function(e,t){return ut.H.useOptimistic(e,t)};Ae.useReducer=function(e,t,n){return ut.H.useReducer(e,t,n)};Ae.useRef=function(e){return ut.H.useRef(e)};Ae.useState=function(e){return ut.H.useState(e)};Ae.useSyncExternalStore=function(e,t,n){return ut.H.useSyncExternalStore(e,t,n)};Ae.useTransition=function(){return ut.H.useTransition()};Ae.version="19.3.1";Sg.exports=Ae;var H=Sg.exports,_g={exports:{}},id={},Ag={exports:{}},Mg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(ne,he){var W=ne.length;ne.push(he);e:for(;0<W;){var de=W-1>>>1,K=ne[de];if(0<r(K,he))ne[de]=he,ne[W]=K,W=de;else break e}}function n(ne){return ne.length===0?null:ne[0]}function a(ne){if(ne.length===0)return null;var he=ne[0],W=ne.pop();if(W!==he){ne[0]=W;e:for(var de=0,K=ne.length,re=K>>>1;de<re;){var be=2*(de+1)-1,Ie=ne[be],qe=be+1,tt=ne[qe];if(0>r(Ie,W))qe<K&&0>r(tt,Ie)?(ne[de]=tt,ne[qe]=W,de=qe):(ne[de]=Ie,ne[be]=W,de=be);else if(qe<K&&0>r(tt,W))ne[de]=tt,ne[qe]=W,de=qe;else break e}}return he}function r(ne,he){var W=ne.sortIndex-he.sortIndex;return W!==0?W:ne.id-he.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var l=Date,c=l.now();e.unstable_now=function(){return l.now()-c}}var f=[],p=[],y=1,x=null,v=3,S=!1,w=!1,N=!1,R=!1,E=typeof setTimeout=="function"?setTimeout:null,j=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function _(ne){for(var he=n(p);he!==null;){if(he.callback===null)a(p);else if(he.startTime<=ne)a(p),he.sortIndex=he.expirationTime,t(f,he);else break;he=n(p)}}function q(ne){if(N=!1,_(ne),!w)if(n(f)!==null)w=!0,G||(G=!0,it());else{var he=n(p);he!==null&&Me(q,he.startTime-ne)}}var G=!1,F=-1,ee=5,me=-1;function ce(){return R?!0:!(e.unstable_now()-me<ee)}function Ze(){if(R=!1,G){var ne=e.unstable_now();me=ne;var he=!0;try{e:{w=!1,N&&(N=!1,j(F),F=-1),S=!0;var W=v;try{t:{for(_(ne),x=n(f);x!==null&&!(x.expirationTime>ne&&ce());){var de=x.callback;if(typeof de=="function"){x.callback=null,v=x.priorityLevel;var K=de(x.expirationTime<=ne);if(ne=e.unstable_now(),typeof K=="function"){x.callback=K,_(ne),he=!0;break t}x===n(f)&&a(f),_(ne)}else a(f);x=n(f)}if(x!==null)he=!0;else{var re=n(p);re!==null&&Me(q,re.startTime-ne),he=!1}}break e}finally{x=null,v=W,S=!1}he=void 0}}finally{he?it():G=!1}}}var it;if(typeof M=="function")it=function(){M(Ze)};else if(typeof MessageChannel<"u"){var pt=new MessageChannel,et=pt.port2;pt.port1.onmessage=Ze,it=function(){et.postMessage(null)}}else it=function(){E(Ze,0)};function Me(ne,he){F=E(function(){ne(e.unstable_now())},he)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ne){ne.callback=null},e.unstable_forceFrameRate=function(ne){0>ne||125<ne?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ee=0<ne?Math.floor(1e3/ne):5},e.unstable_getCurrentPriorityLevel=function(){return v},e.unstable_next=function(ne){switch(v){case 1:case 2:case 3:var he=3;break;default:he=v}var W=v;v=he;try{return ne()}finally{v=W}},e.unstable_requestPaint=function(){R=!0},e.unstable_runWithPriority=function(ne,he){switch(ne){case 1:case 2:case 3:case 4:case 5:break;default:ne=3}var W=v;v=ne;try{return he()}finally{v=W}},e.unstable_scheduleCallback=function(ne,he,W){var de=e.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?de+W:de):W=de,ne){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=W+K,ne={id:y++,callback:he,priorityLevel:ne,startTime:W,expirationTime:K,sortIndex:-1},W>de?(ne.sortIndex=W,t(p,ne),n(f)===null&&ne===n(p)&&(N?(j(F),F=-1):N=!0,Me(q,W-de))):(ne.sortIndex=K,t(f,ne),w||S||(w=!0,G||(G=!0,it()))),ne},e.unstable_shouldYield=ce,e.unstable_wrapCallback=function(ne){var he=v;return function(){var W=v;v=he;try{return ne.apply(this,arguments)}finally{v=W}}}})(Mg);Ag.exports=Mg;var fw=Ag.exports,Rg={exports:{}},an={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hw=H;function Dg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function lr(){}var fn={d:{f:lr,r:function(){throw Error(Dg(522))},D:lr,C:lr,L:lr,m:lr,X:lr,S:lr,M:lr},p:0,findDOMNode:null},mw=Symbol.for("react.portal"),pw=Symbol.for("react.recoverable"),qp=Symbol.for("react.optimistic_key");function vw(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:mw,key:a==null?null:a===qp?qp:""+a,children:e,containerInfo:t,implementation:n}}var $l=hw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function sd(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}an.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=fn;an.browser=function(e){return{$$typeof:pw,_reason:e}};an.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Dg(299));return vw(e,t,null,n)};an.flushSync=function(e){var t=$l.T,n=fn.p;try{if($l.T=null,fn.p=2,e)return e()}finally{$l.T=t,fn.p=n,fn.d.f()}};an.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,fn.d.C(e,t))};an.prefetchDNS=function(e){typeof e=="string"&&fn.d.D(e)};an.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=sd(n,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?fn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):n==="script"&&fn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};an.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=sd(t.as,t.crossOrigin);fn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&fn.d.M(e)};an.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=sd(n,t.crossOrigin);fn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};an.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=sd(t.as,t.crossOrigin);fn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else fn.d.m(e)};an.requestFormReset=function(e){fn.d.r(e)};an.unstable_batchedUpdates=function(e,t){return e(t)};an.useFormState=function(e,t,n){return $l.H.useFormState(e,t,n)};an.useFormStatus=function(){return $l.H.useHostTransitionStatus()};an.version="19.3.1";function kg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kg)}catch(e){console.error(e)}}kg(),Rg.exports=an;var yw=Rg.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dt=fw,Ug=H,gw=yw;function V(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Bg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function zo(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Hg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Lg(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Yp(e){if(zo(e)!==e)throw Error(V(188))}function bw(e){var t=e.alternate;if(!t){if(t=zo(e),t===null)throw Error(V(188));return t!==e?null:e}for(var n=e,a=t;;){var r=n.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){n=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===n)return Yp(r),e;if(i===a)return Yp(r),t;i=i.sibling}throw Error(V(188))}if(n.return!==a.return)n=r,a=i;else{for(var l=!1,c=r.child;c;){if(c===n){l=!0,n=r,a=i;break}if(c===a){l=!0,a=r,n=i;break}c=c.sibling}if(!l){for(c=i.child;c;){if(c===n){l=!0,n=i,a=r;break}if(c===a){l=!0,a=i,n=r;break}c=c.sibling}if(!l)throw Error(V(189))}}if(n.alternate!==a)throw Error(V(190))}if(n.tag!==3)throw Error(V(188));return n.stateNode.current===n?e:t}function $g(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=$g(e),t!==null)return t;e=e.sibling}return null}function Tn(e,t,n,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Tn(e.child,t,n,a,r,i))return!0;e=e.sibling}return!1}function Bi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Pp(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function qg(e){var t=[null,null],n=Bi(e);return n===null||Yg(t,e,n.child,{foundSelf:!1}),t}function Yg(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Yg(e,t,n.child,a))return!0;n=n.sibling}return!1}function Rt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(V(559))}}var ls=null,uh=null;function xw(e,t,n){return e===n?!0:e===t?(ls=e,!0):!1}function Sw(e,t,n){return e===n?(uh=e,!1):e===t?(uh!==null&&(ls=e),!0):!1}function Ip(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function ch(e,t,n){for(var a=0,r=e;r;r=n(r))a++;r=0;for(var i=t;i;i=n(i))r++;for(;0<a-r;)e=n(e),a--;for(;0<r-a;)t=n(t),r--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var rt=Object.assign,ww=Symbol.for("react.element"),vu=Symbol.for("react.transitional.element"),Ml=Symbol.for("react.portal"),os=Symbol.for("react.fragment"),Pg=Symbol.for("react.strict_mode"),dh=Symbol.for("react.profiler"),Ig=Symbol.for("react.consumer"),xa=Symbol.for("react.context"),km=Symbol.for("react.forward_ref"),fh=Symbol.for("react.suspense"),hh=Symbol.for("react.suspense_list"),Um=Symbol.for("react.memo"),dr=Symbol.for("react.lazy"),mh=Symbol.for("react.activity"),Tw=Symbol.for("react.legacy_hidden"),zw=Symbol.for("react.memo_cache_sentinel"),ph=Symbol.for("react.view_transition"),Ew=Symbol.for("react.recoverable"),Kp=Symbol.iterator;function xl(e){return e===null||typeof e!="object"?null:(e=Kp&&e[Kp]||e["@@iterator"],typeof e=="function"?e:null)}var jw=Symbol.for("react.client.reference");function vh(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===jw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case os:return"Fragment";case dh:return"Profiler";case Pg:return"StrictMode";case fh:return"Suspense";case hh:return"SuspenseList";case mh:return"Activity";case ph:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ml:return"Portal";case xa:return e.displayName||"Context";case Ig:return(e._context.displayName||"Context")+".Consumer";case km:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Um:return t=e.displayName||null,t!==null?t:vh(e.type)||"Memo";case dr:t=e._payload,e=e._init;try{return vh(e(t))}catch{}}return null}var Rl=Array.isArray,Oe=Ug.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Qe=gw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yi={pending:!1,data:null,method:null,action:null},yh=[],us=-1;function Na(e){return{current:e}}function Qt(e){0>us||(e.current=yh[us],yh[us]=null,us--)}function ct(e,t){us++,yh[us]=e.current,e.current=t}var za=Na(null),ao=Na(null),Tr=Na(null),gc=Na(null);function bc(e,t){switch(ct(Tr,t),ct(ao,e),ct(za,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?ry(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=ry(t),e=fx(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Qt(za),ct(za,e)}function Hs(){Qt(za),Qt(ao),Qt(Tr)}function gh(e){var t=e.memoizedState;t!==null&&(Qs._currentValue=t.memoizedState,ct(gc,e)),t=za.current;var n=fx(t,e.type);t!==n&&(ct(ao,e),ct(za,n))}function xc(e){ao.current===e&&(Qt(za),Qt(ao)),gc.current===e&&(Qt(gc),Qs._currentValue=yi)}var vf,Gp;function ur(e){if(vf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);vf=t&&t[1]||"",Gp=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vf+e+Gp}var yf=!1;function gf(e,t){if(!e||yf)return"";yf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var x=function(){throw Error()};if(Object.defineProperty(x.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(x,[])}catch(w){var v=w}Reflect.construct(e,[],x)}else{try{x.call()}catch(w){v=w}x=!1;try{var S=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),x=!0,new e}finally{x&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(w){v=w}(x=e())&&typeof x.catch=="function"&&x.catch(function(){})}}catch(w){if(w&&v&&typeof w.stack=="string")return[w.stack,v.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),l=i[0],c=i[1];if(l&&c){var f=l.split(`
`),p=c.split(`
`);for(r=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;r<p.length&&!p[r].includes("DetermineComponentFrameRoot");)r++;if(a===f.length||r===p.length)for(a=f.length-1,r=p.length-1;1<=a&&0<=r&&f[a]!==p[r];)r--;for(;1<=a&&0<=r;a--,r--)if(f[a]!==p[r]){if(a!==1||r!==1)do if(a--,r--,0>r||f[a]!==p[r]){var y=`
`+f[a].replace(" at new "," at ");return e.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",e.displayName)),y}while(1<=a&&0<=r);break}}}finally{yf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ur(n):""}function Nw(e,t){switch(e.tag){case 26:case 27:case 5:return ur(e.type);case 16:return ur("Lazy");case 13:return e.child!==t&&t!==null?ur("Suspense Fallback"):ur("Suspense");case 19:return ur("SuspenseList");case 0:case 15:return gf(e.type,!1);case 11:return gf(e.type.render,!1);case 1:return gf(e.type,!0);case 31:return ur("Activity");case 30:return ur("ViewTransition");default:return""}}function Vp(e){try{var t="",n=null;do t+=Nw(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var bh=Object.prototype.hasOwnProperty,Bm=Dt.unstable_scheduleCallback,bf=Dt.unstable_cancelCallback,Cw=Dt.unstable_shouldYield,Ow=Dt.unstable_requestPaint,Rn=Dt.unstable_now,_w=Dt.unstable_getCurrentPriorityLevel,Kg=Dt.unstable_ImmediatePriority,Gg=Dt.unstable_UserBlockingPriority,Sc=Dt.unstable_NormalPriority,Aw=Dt.unstable_LowPriority,Vg=Dt.unstable_IdlePriority,Mw=Dt.log,Rw=Dt.unstable_setDisableYieldValue,Eo=null,Dn=null;function pr(e){if(typeof Mw=="function"&&Rw(e),Dn&&typeof Dn.setStrictMode=="function")try{Dn.setStrictMode(Eo,e)}catch{}}var kn=Math.clz32?Math.clz32:Uw,Dw=Math.log,kw=Math.LN2;function Uw(e){return e>>>=0,e===0?32:31-(Dw(e)/kw|0)|0}var yu=256,gu=262144,bu=4194304;function ui(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function ld(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?r=ui(a):(l&=c,l!==0?r=ui(l):n||(n=c&~e,n!==0&&(r=ui(n))))):(c=a&~i,c!==0?r=ui(c):l!==0?r=ui(l):n||(n=a&~e,n!==0&&(r=ui(n)))),r===0?0:t!==0&&t!==r&&!(t&i)&&(i=r&-r,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:r}function jo(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Qg(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-kn(n),r=1<<a;t|=e[a],n&=~r}return t}function Bw(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Zg(){var e=bu;return bu<<=1,!(bu&62914560)&&(bu=4194304),e}function xf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function No(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Hw(e,t,n,a,r,i){var l=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,f=e.expirationTimes,p=e.hiddenUpdates;for(n=l&~n;0<n;){var y=31-kn(n),x=1<<y;c[y]=0,f[y]=-1;var v=p[y];if(v!==null)for(p[y]=null,y=0;y<v.length;y++){var S=v[y];S!==null&&(S.lane&=-536870913)}n&=~x}a!==0&&Xg(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(l&~t))}function Xg(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-kn(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Fg(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-kn(n),r=1<<a;r&t|e[a]&t&&(e[a]|=t),n&=~r}}function Wg(e,t){var n=t&-t;return n=n&42?1:Hm(n),n&(e.suspendedLanes|t)?0:n}function Hm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Lm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Jg(){var e=Qe.p;return e!==0?e:(e=window.event,e===void 0?32:Rx(e.type))}function Qp(e,t){var n=Qe.p;try{return Qe.p=e,t()}finally{Qe.p=n}}var Za=Math.random().toString(36).slice(2),Gt="__reactFiber$"+Za,zn="__reactProps$"+Za,tl="__reactContainer$"+Za,Zp="__reactEvents$"+Za,Lw="__reactListeners$"+Za,$w="__reactHandles$"+Za,Xp="__reactResources$"+Za,Co="__reactMarker$"+Za,wc="__reactLoad$"+Za;function od(e){delete e[Gt],delete e[zn],delete e[Lw],delete e[$w]}function fi(e){var t;if(t=e[Gt])return t;for(var n=e.parentNode;n;){if(t=n[tl]||n[Gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fy(e);e!==null;){if(n=e[Gt])return n;e=fy(e)}return t}e=n,n=e.parentNode}return null}function nl(e){if(e=e[Gt]||e[tl]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Dl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(V(33))}function Ts(e){var t=e[Xp];return t||(t=e[Xp]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Lt(e){e[Co]=!0}function e1(e){e[wc]=void 0}var t1=new Set,n1={};function Hi(e,t){Ls(e,t),Ls(e+"Capture",t)}function Ls(e,t){for(n1[e]=t,e=0;e<t.length;e++)t1.add(t[e])}var qw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Fp={},Wp={};function Yw(e){return bh.call(Wp,e)?!0:bh.call(Fp,e)?!1:qw.test(e)?Wp[e]=!0:(Fp[e]=!0,!1)}var Ge=!1;function Jp(){var e=Ge;return Ge=!1,e}function Iu(e,t,n){if(Yw(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function xu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ra(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function On(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function a1(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Pw(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(l){n=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function xh(e){if(!e._valueTracker){var t=a1(e)?"checked":"value";e._valueTracker=Pw(e,t,""+e[t])}}function r1(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=a1(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var Iw=/[\n"\\]/g;function Qn(e){return e.replace(Iw,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Sh(e,t,n,a,r,i,l,c){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),t!=null?l==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+On(t)):e.value!==""+On(t)&&(e.value=""+On(t)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),t!=null?l==="number"&&e.value==t?Sf(e,On(e.value)):Sf(e,On(t)):n!=null?Sf(e,On(n)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+On(c):e.removeAttribute("name")}function i1(e,t,n,a,r,i,l,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){xh(e);return}n=n!=null?""+On(n):"",t=t!=null?""+On(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),xh(e)}function Sf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function zs(e,t,n,a){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&a&&(e[n].defaultSelected=!0)}else{for(n=""+On(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function s1(e,t,n){if(t!=null&&(t=""+On(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+On(n):""}function l1(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(V(92));if(Rl(a)){if(1<a.length)throw Error(V(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=On(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),xh(e)}function $s(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Kw=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ev(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||Kw.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function o1(e,t,n){if(t!=null&&typeof t!="object")throw Error(V(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Ge=!0);for(var r in t)a=t[r],t.hasOwnProperty(r)&&n[r]!==a&&(ev(e,r,a),Ge=!0)}else for(var i in t)t.hasOwnProperty(i)&&ev(e,i,t[i])}function $m(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Vw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ku(e){return Vw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Sa(){}var wh=null;function qm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var cs=null,Es=null;function tv(e){var t=nl(e);if(t&&(e=t.stateNode)){var n=e[zn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Sh(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var r=a[zn]||null;if(!r)throw Error(V(90));Sh(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&r1(a)}break e;case"textarea":s1(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&zs(e,!!n.multiple,t,!1)}}}var wf=!1;function u1(e,t,n){if(wf)return e(t,n);wf=!0;try{var a=e(t);return a}finally{if(wf=!1,(cs!==null||Es!==null)&&(wd(),cs&&(t=cs,e=Es,Es=cs=null,tv(t),e)))for(t=0;t<e.length;t++)tv(e[t])}}function ro(e,t){var n=e.stateNode;if(n===null)return null;var a=n[zn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(V(231,t,typeof n));return n}var Pa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Th=!1;if(Pa)try{var Sl={};Object.defineProperty(Sl,"passive",{get:function(){Th=!0}}),window.addEventListener("test",Sl,Sl),window.removeEventListener("test",Sl,Sl)}catch{Th=!1}var vr=null,Ym=null,Gu=null;function c1(){if(Gu)return Gu;var e,t=Ym,n=t.length,a,r="value"in vr?vr.value:vr.textContent,i=r.length;for(e=0;e<n&&t[e]===r[e];e++);var l=n-e;for(a=1;a<=l&&t[n-a]===r[i-a];a++);return Gu=r.slice(e,1<a?1-a:void 0)}function Vu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Su(){return!0}function nv(){return!1}function hn(e){function t(n,a,r,i,l){this._reactName=n,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Su:nv,this.isPropagationStopped=nv,this}return rt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Su)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Su)},persist:function(){},isPersistent:Su}),t}var qr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ud=hn(qr),Oo=rt({},qr,{view:0,detail:0}),Qw=hn(Oo),Tf,zf,wl,cd=rt({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Pm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wl&&(wl&&e.type==="mousemove"?(Tf=e.screenX-wl.screenX,zf=e.screenY-wl.screenY):zf=Tf=0,wl=e),Tf)},movementY:function(e){return"movementY"in e?e.movementY:zf}}),av=hn(cd),Zw=rt({},cd,{dataTransfer:0}),Xw=hn(Zw),Fw=rt({},Oo,{relatedTarget:0}),Ef=hn(Fw),Ww=rt({},qr,{animationName:0,elapsedTime:0,pseudoElement:0}),Jw=hn(Ww),eT=rt({},qr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tT=hn(eT),nT=rt({},qr,{data:0}),rv=hn(nT),aT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=iT[e])?!!t[e]:!1}function Pm(){return sT}var lT=rt({},Oo,{key:function(e){if(e.key){var t=aT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Vu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?rT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Pm,charCode:function(e){return e.type==="keypress"?Vu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),oT=hn(lT),uT=rt({},cd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),iv=hn(uT),cT=rt({},qr,{submitter:0}),dT=hn(cT),fT=rt({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Pm}),hT=hn(fT),mT=rt({},qr,{propertyName:0,elapsedTime:0,pseudoElement:0}),pT=hn(mT),vT=rt({},cd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),yT=hn(vT),gT=rt({},qr,{newState:0,oldState:0,source:0}),bT=hn(gT),xT=[9,13,27,32],Im=Pa&&"CompositionEvent"in window,ql=null;Pa&&"documentMode"in document&&(ql=document.documentMode);var ST=Pa&&"TextEvent"in window&&!ql,d1=Pa&&(!Im||ql&&8<ql&&11>=ql),sv=" ",lv=!1;function f1(e,t){switch(e){case"keyup":return xT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function h1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ds=!1;function wT(e,t){switch(e){case"compositionend":return h1(t);case"keypress":return t.which!==32?null:(lv=!0,sv);case"textInput":return e=t.data,e===sv&&lv?null:e;default:return null}}function TT(e,t){if(ds)return e==="compositionend"||!Im&&f1(e,t)?(e=c1(),Gu=Ym=vr=null,ds=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return d1&&t.locale!=="ko"?null:t.data;default:return null}}var zT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ov(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!zT[e.type]:t==="textarea"}function m1(e,t,n,a){cs?Es?Es.push(a):Es=[a]:cs=a,t=Ic(t,"onChange"),0<t.length&&(n=new ud("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Yl=null,io=null;function ET(e){ux(e,0)}function dd(e){var t=Dl(e);if(r1(t))return e}function uv(e,t){if(e==="change")return t}var p1=!1;if(Pa){var jf;if(Pa){var Nf="oninput"in document;if(!Nf){var cv=document.createElement("div");cv.setAttribute("oninput","return;"),Nf=typeof cv.oninput=="function"}jf=Nf}else jf=!1;p1=jf&&(!document.documentMode||9<document.documentMode)}function dv(){Yl&&(Yl.detachEvent("onpropertychange",v1),io=Yl=null)}function v1(e){if(e.propertyName==="value"&&dd(io)){var t=[];m1(t,io,e,qm(e)),u1(ET,t)}}function jT(e,t,n){e==="focusin"?(dv(),Yl=t,io=n,Yl.attachEvent("onpropertychange",v1)):e==="focusout"&&dv()}function NT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return dd(io)}function CT(e,t){if(e==="click")return dd(t)}function OT(e,t){if(e==="input"||e==="change")return dd(t)}function _T(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Bn=typeof Object.is=="function"?Object.is:_T;function so(e,t){if(Bn(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var r=n[a];if(!bh.call(t,r)||!Bn(e[r],t[r]))return!1}return!0}function zh(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function hv(e,t){var n=fv(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=fv(n)}}function y1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?y1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function g1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=zh(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=zh(e.document)}return t}function Km(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var AT=Pa&&"documentMode"in document&&11>=document.documentMode,fs=null,Eh=null,Pl=null,jh=!1;function mv(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;jh||fs==null||fs!==zh(a)||(a=fs,"selectionStart"in a&&Km(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Pl&&so(Pl,a)||(Pl=a,a=Ic(Eh,"onSelect"),0<a.length&&(t=new ud("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=fs)))}function ni(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var hs={animationend:ni("Animation","AnimationEnd"),animationiteration:ni("Animation","AnimationIteration"),animationstart:ni("Animation","AnimationStart"),transitionrun:ni("Transition","TransitionRun"),transitionstart:ni("Transition","TransitionStart"),transitioncancel:ni("Transition","TransitionCancel"),transitionend:ni("Transition","TransitionEnd")},Cf={},b1={};Pa&&(b1=document.createElement("div").style,"AnimationEvent"in window||(delete hs.animationend.animation,delete hs.animationiteration.animation,delete hs.animationstart.animation),"TransitionEvent"in window||delete hs.transitionend.transition);function Li(e){if(Cf[e])return Cf[e];if(!hs[e])return e;var t=hs[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in b1)return Cf[e]=t[n];return e}var x1=Li("animationend"),S1=Li("animationiteration"),w1=Li("animationstart"),MT=Li("transitionrun"),RT=Li("transitionstart"),DT=Li("transitioncancel"),T1=Li("transitionend"),z1=new Map,Nh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nh.push("scrollEnd");function ua(e,t){z1.set(e,t),Hi(t,[e])}var kT=0;function Ia(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=oa.identifierPrefix;var n=kT++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function pv(e){if(e==null||typeof e=="string")return e;var t=null,n=Ms;if(n!==null)for(var a=0;a<n.length;a++){var r=e[n[a]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Xa(e,t){return e=pv(e),t=pv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Tc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},In=[],ms=0,Gm=0;function fd(){for(var e=ms,t=Gm=ms=0;t<e;){var n=In[t];In[t++]=null;var a=In[t];In[t++]=null;var r=In[t];In[t++]=null;var i=In[t];if(In[t++]=null,a!==null&&r!==null){var l=a.pending;l===null?r.next=r:(r.next=l.next,l.next=r),a.pending=r}i!==0&&E1(n,r,i)}}function hd(e,t,n,a){In[ms++]=e,In[ms++]=t,In[ms++]=n,In[ms++]=a,Gm|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function Vm(e,t,n,a){return hd(e,t,n,a),zc(e)}function $i(e,t){return hd(e,null,null,t),zc(e)}function E1(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var r=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&t!==null&&(r=31-kn(n),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[t]:a.push(t),t.lane=n|536870912),i):null}function zc(e){if(50<Jl)throw Jl=0,ac=null,Error(V(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ps={};function UT(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Sn(e,t,n,a){return new UT(e,t,n,a)}function Qm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function $a(e,t){var n=e.alternate;return n===null?(n=Sn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function j1(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Qu(e,t,n,a,r,i){var l=0;if(a=e,typeof a=="function")Qm(a)&&(l=1);else if(typeof a=="string")l=cz(e,n,za.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case mh:return e=Sn(31,n,t,r),e.elementType=mh,e.lanes=i,e;case os:return gi(n.children,r,i,t);case Pg:l=8,r|=24;break;case dh:return e=Sn(12,n,t,r|2),e.elementType=dh,e.lanes=i,e;case fh:return e=Sn(13,n,t,r),e.elementType=fh,e.lanes=i,e;case hh:return e=Sn(19,n,t,r),e.elementType=hh,e.lanes=i,e;case Tw:case ph:return e=r|32,e=Sn(30,n,t,e),e.elementType=ph,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case xa:l=10;break e;case Ig:l=9;break e;case km:l=11;break e;case Um:l=14;break e;case dr:l=16,a=null;break e}l=29,n=Error(V(130,e===null?"null":typeof e,"")),a=null}return t=Sn(l,n,t,r),t.elementType=e,t.type=a,t.lanes=i,t}function gi(e,t,n,a){return e=Sn(7,e,a,t),e.lanes=n,e}function Of(e,t,n){return e=Sn(6,e,null,t),e.lanes=n,e}function N1(e){var t=Sn(18,null,null,0);return t.stateNode=e,t}function _f(e,t,n){return t=Sn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var vv=new WeakMap;function Zn(e,t){if(typeof e=="object"&&e!==null){var n=vv.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Vp(t)},vv.set(e,t),t)}return{value:e,source:t,stack:Vp(t)}}var vs=[],ys=0,Ec=null,lo=0,Kn=[],Gn=0,Rr=null,wa=1,Ta="";function Ba(e,t){vs[ys++]=lo,vs[ys++]=Ec,Ec=e,lo=t}function C1(e,t,n){Kn[Gn++]=wa,Kn[Gn++]=Ta,Kn[Gn++]=Rr,Rr=e;var a=wa;e=Ta;var r=32-kn(a)-1;a&=~(1<<r),n+=1;var i=32-kn(t)+r;if(30<i){var l=r-r%5;i=(a&(1<<l)-1).toString(32),a>>=l,r-=l,wa=1<<32-kn(t)+r|n<<r|a,Ta=i+e}else wa=1<<i|n<<r|a,Ta=e}function md(e){e.return!==null&&(Ba(e,1),C1(e,1,0))}function Zm(e){for(;e===Ec;)Ec=vs[--ys],vs[ys]=null,lo=vs[--ys],vs[ys]=null;for(;e===Rr;)Rr=Kn[--Gn],Kn[Gn]=null,Ta=Kn[--Gn],Kn[Gn]=null,wa=Kn[--Gn],Kn[Gn]=null}function O1(e,t){Kn[Gn++]=wa,Kn[Gn++]=Ta,Kn[Gn++]=Rr,wa=t.id,Ta=t.overflow,Rr=e}var $t=null,ot=null,Ue=!1,zr=null,Xn=!1,Ch=Error(V(519));function Dr(e){var t=Error(V(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw oo(Zn(t,e)),Ch}function yv(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Gt]=e,t[zn]=a,n){case"dialog":Be("cancel",t),Be("close",t);break;case"iframe":case"object":case"embed":Be("load",t);break;case"video":case"audio":for(n=0;n<ho.length;n++)Be(ho[n],t);break;case"source":Be("error",t);break;case"img":case"image":case"link":Be("error",t),Be("load",t);break;case"details":Be("toggle",t);break;case"input":Be("invalid",t),i1(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":Be("invalid",t);break;case"textarea":Be("invalid",t),l1(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||dx(t.textContent,n)?(a.popover!=null&&(Be("beforetoggle",t),Be("toggle",t)),a.onScroll!=null&&Be("scroll",t),a.onScrollEnd!=null&&Be("scrollend",t),a.onClick!=null&&(t.onclick=Sa),t=!0):t=!1,t||Dr(e,!0)}function jc(e){for($t=e.return;$t;)switch($t.tag){case 5:case 31:case 13:Xn=!1;return;case 27:case 3:Xn=!0;return;default:$t=$t.return}}function Zi(e){if(e!==$t)return!1;if(!Ue)return jc(e),Ue=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||fm(e.type,e.memoizedProps)),n=!n),n&&ot&&Dr(e),jc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));ot=dy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(317));ot=dy(e)}else t===27?(t=ot,Yr(e.type)?(e=vm,vm=null,ot=e):ot=t):ot=$t?Fn(e.stateNode.nextSibling):null;return!0}function Ei(){ot=$t=null,Ue=!1}function Af(){var e=zr;return e!==null&&(bn===null?bn=e:bn.push.apply(bn,e),zr=null),e}function oo(e){zr===null?zr=[e]:zr.push(e)}var Oh=Na(null),qi=null,Ha=null;function yr(e,t,n){ct(Oh,t._currentValue),t._currentValue=n}function qa(e){e._currentValue=Oh.current,Qt(Oh)}function Zu(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function _h(e,t,n,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var l=r.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=r;for(var f=0;f<t.length;f++)if(c.context===t[f]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Zu(i.return,n,e),a||(l=null);break e}i=c.next}}else if(r.tag===18){if(l=r.return,l===null)throw Error(V(341));l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),Zu(l,n,e),l=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),Zu(r.return,n,e),l=r.child,l=l!==null?l.sibling:null):l=r.child;if(l!==null)l.return=r;else for(l=r;l!==null;){if(l===e){l=null;break}if(r=l.sibling,r!==null){r.return=l.return,l=r;break}l=l.return}r=l}}function ji(e,t,n,a){e=null;for(var r=t,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var l=r.alternate;if(l===null)throw Error(V(387));if(l=l.memoizedProps,l!==null){var c=r.type;Bn(r.pendingProps.value,l.value)||(e!==null?e.push(c):e=[c])}}else if(r===gc.current){if(l=r.alternate,l===null)throw Error(V(387));l.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Qs):e=[Qs])}r=r.return}return e!==null&&_h(t,e,n,a),t.flags|=262144,e!==null}function Nc(e){for(e=e.firstContext;e!==null;){if(!Bn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ni(e){qi=e,Ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Vt(e){return _1(qi,e)}function wu(e,t){return qi===null&&Ni(e),_1(e,t)}function _1(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ha===null){if(e===null)throw Error(V(308));Ha=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ha=Ha.next=t;return n}var BT=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},HT=Dt.unstable_scheduleCallback,LT=Dt.unstable_NormalPriority,jt={$$typeof:xa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Xm(){return{controller:new BT,data:new Map,refCount:0}}function _o(e){e.refCount--,e.refCount===0&&HT(LT,function(){e.controller.abort()})}function gv(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var kl=null;function $T(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Il=null,Ah=0,Ci=0,js=null;function qT(e,t){if(Il===null){var n=Il=[];Ah=0,Ci=z0(),js={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Ah++,t.then(bv,bv),t}function bv(){if(--Ah===0&&(kl=null,Il!==null)){js!==null&&(js.status="fulfilled");var e=Il;Il=null,Ci=0,js=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function YT(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(a.status="rejected",a.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),a}var xv=Oe.S;Oe.S=function(e,t){if(Qb=Rn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&qT(e,t),kl!==null)for(var n=Ks;n!==null;)gv(n,kl),n=n.next;if(n=e.types,n!==null){for(var a=Ks;a!==null;)gv(a,n),a=a.next;if(Ci!==0){a=kl,a===null&&(a=kl=[]);for(var r=0;r<n.length;r++){var i=n[r];a.indexOf(i)===-1&&a.push(i)}}}xv!==null&&xv(e,t)};var bi=Na(null);function Fm(){var e=bi.current;return e!==null?e:at.pooledCache}function Xu(e,t){t===null?ct(bi,bi.current):ct(bi,t.pool)}function A1(){var e=Fm();return e===null?null:{parent:jt._currentValue,pool:e}}var al=Error(V(460)),Wm=Error(V(474)),pd=Error(V(542)),Cc={then:function(){}};function Sv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function M1(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sa,Sa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Tv(e),e===void 0&&!("reason"in t)?Error(V(600)):e;default:if(typeof t.status=="string")t.then(Sa,Sa);else{if(e=at,e!==null&&100<e.shellSuspendCounter)throw Error(V(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=a}},function(a){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Tv(e),e}throw xi=t,al}}function ci(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xi=n,al):n}}var xi=null;function wv(){if(xi===null)throw Error(V(459));var e=xi;return xi=null,e}function Tv(e){if(e===al||e===pd)throw Error(V(483))}var Ns=null,uo=0;function Tu(e){var t=uo;return uo+=1,Ns===null&&(Ns=[]),M1(Ns,e,t)}function or(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function zu(e,t){throw t.$$typeof===ww?Error(V(525)):(e=Object.prototype.toString.call(t),Error(V(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function R1(e){function t(E,j){if(e){var M=E.deletions;M===null?(E.deletions=[j],E.flags|=16):M.push(j)}}function n(E,j){if(!e)return null;for(;j!==null;)t(E,j),j=j.sibling;return null}function a(E){for(var j=new Map;E!==null;)E.key===null?j.set(E.index,E):j.set(E.key,E),E=E.sibling;return j}function r(E,j){return E=$a(E,j),E.index=0,E.sibling=null,E}function i(E,j,M){return E.index=M,e?(M=E.alternate,M!==null?(M=M.index,M<j?(E.flags|=2,j):M):(E.flags|=134217730,j)):(E.flags|=1048576,j)}function l(E){return e&&E.alternate===null&&(E.flags|=134217730),E}function c(E,j,M,_){return j===null||j.tag!==6?(j=Of(M,E.mode,_),j.return=E,j):(j=r(j,M),j.return=E,j)}function f(E,j,M,_){var q=M.type;return q===os?(E=y(E,j,M.props.children,_,M.key),or(E,M),E):j!==null&&(j.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===dr&&ci(q)===j.type)?(j=r(j,M.props),or(j,M),j.return=E,j):(j=Qu(M.type,M.key,M.props,null,E.mode,_),or(j,M),j.return=E,j)}function p(E,j,M,_){return j===null||j.tag!==4||j.stateNode.containerInfo!==M.containerInfo||j.stateNode.implementation!==M.implementation?(j=_f(M,E.mode,_),j.return=E,j):(j=r(j,M.children||[]),j.return=E,j)}function y(E,j,M,_,q){return j===null||j.tag!==7?(j=gi(M,E.mode,_,q),j.return=E,j):(j=r(j,M),j.return=E,j)}function x(E,j,M){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Of(""+j,E.mode,M),j.return=E,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case vu:return M=Qu(j.type,j.key,j.props,null,E.mode,M),or(M,j),M.return=E,M;case Ml:return j=_f(j,E.mode,M),j.return=E,j;case dr:return j=ci(j),x(E,j,M)}if(Rl(j)||xl(j))return j=gi(j,E.mode,M,null),j.return=E,j;if(typeof j.then=="function")return x(E,Tu(j),M);if(j.$$typeof===xa)return x(E,wu(E,j),M);zu(E,j)}return null}function v(E,j,M,_){var q=j!==null?j.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return q!==null?null:c(E,j,""+M,_);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case vu:return M.key===q?f(E,j,M,_):null;case Ml:return M.key===q?p(E,j,M,_):null;case dr:return M=ci(M),v(E,j,M,_)}if(Rl(M)||xl(M))return q!==null?null:y(E,j,M,_,null);if(typeof M.then=="function")return v(E,j,Tu(M),_);if(M.$$typeof===xa)return v(E,j,wu(E,M),_);zu(E,M)}return null}function S(E,j,M,_,q){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return E=E.get(M)||null,c(j,E,""+_,q);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case vu:return E=E.get(_.key===null?M:_.key)||null,f(j,E,_,q);case Ml:return E=E.get(_.key===null?M:_.key)||null,p(j,E,_,q);case dr:return _=ci(_),S(E,j,M,_,q)}if(Rl(_)||xl(_))return E=E.get(M)||null,y(j,E,_,q,null);if(typeof _.then=="function")return S(E,j,M,Tu(_),q);if(_.$$typeof===xa)return S(E,j,M,wu(j,_),q);zu(j,_)}return null}function w(E,j,M,_){for(var q=null,G=null,F=j,ee=j=0,me=null;F!==null&&ee<M.length;ee++){F.index>ee?(me=F,F=null):me=F.sibling;var ce=v(E,F,M[ee],_);if(ce===null){F===null&&(F=me);break}e&&F&&ce.alternate===null&&t(E,F),j=i(ce,j,ee),G===null?q=ce:G.sibling=ce,G=ce,F=me}if(ee===M.length)return n(E,F),Ue&&Ba(E,ee),q;if(F===null){for(;ee<M.length;ee++)F=x(E,M[ee],_),F!==null&&(j=i(F,j,ee),G===null?q=F:G.sibling=F,G=F);return Ue&&Ba(E,ee),q}for(F=a(F);ee<M.length;ee++)me=S(F,E,ee,M[ee],_),me!==null&&(e&&(ce=me.alternate,ce!==null&&F.delete(ce.key===null?ee:ce.key)),j=i(me,j,ee),G===null?q=me:G.sibling=me,G=me);return e&&F.forEach(function(Ze){return t(E,Ze)}),Ue&&Ba(E,ee),q}function N(E,j,M,_){if(M==null)throw Error(V(151));for(var q=null,G=null,F=j,ee=j=0,me=null,ce=M.next();F!==null&&!ce.done;ee++,ce=M.next()){F.index>ee?(me=F,F=null):me=F.sibling;var Ze=v(E,F,ce.value,_);if(Ze===null){F===null&&(F=me);break}e&&F&&Ze.alternate===null&&t(E,F),j=i(Ze,j,ee),G===null?q=Ze:G.sibling=Ze,G=Ze,F=me}if(ce.done)return n(E,F),Ue&&Ba(E,ee),q;if(F===null){for(;!ce.done;ee++,ce=M.next())ce=x(E,ce.value,_),ce!==null&&(j=i(ce,j,ee),G===null?q=ce:G.sibling=ce,G=ce);return Ue&&Ba(E,ee),q}for(F=a(F);!ce.done;ee++,ce=M.next())ce=S(F,E,ee,ce.value,_),ce!==null&&(e&&(me=ce.alternate,me!==null&&F.delete(me.key===null?ee:me.key)),j=i(ce,j,ee),G===null?q=ce:G.sibling=ce,G=ce);return e&&F.forEach(function(it){return t(E,it)}),Ue&&Ba(E,ee),q}function R(E,j,M,_){if(typeof M=="object"&&M!==null&&M.type===os&&M.key===null&&M.props.ref===void 0&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case vu:e:{for(var q=M.key;j!==null;){if(j.key===q){if(q=M.type,q===os){if(j.tag===7){n(E,j.sibling),_=r(j,M.props.children),or(_,M),_.return=E,E=_;break e}}else if(j.elementType===q||typeof q=="object"&&q!==null&&q.$$typeof===dr&&ci(q)===j.type){n(E,j.sibling),_=r(j,M.props),or(_,M),_.return=E,E=_;break e}n(E,j);break}else t(E,j);j=j.sibling}M.type===os?(_=gi(M.props.children,E.mode,_,M.key),or(_,M),_.return=E,E=_):(_=Qu(M.type,M.key,M.props,null,E.mode,_),or(_,M),_.return=E,E=_)}return l(E);case Ml:e:{for(q=M.key;j!==null;){if(j.key===q)if(j.tag===4&&j.stateNode.containerInfo===M.containerInfo&&j.stateNode.implementation===M.implementation){n(E,j.sibling),_=r(j,M.children||[]),_.return=E,E=_;break e}else{n(E,j);break}else t(E,j);j=j.sibling}_=_f(M,E.mode,_),_.return=E,E=_}return l(E);case dr:return M=ci(M),R(E,j,M,_)}if(Rl(M))return w(E,j,M,_);if(xl(M)){if(q=xl(M),typeof q!="function")throw Error(V(150));return M=q.call(M),N(E,j,M,_)}if(typeof M.then=="function")return R(E,j,Tu(M),_);if(M.$$typeof===xa)return R(E,j,wu(E,M),_);zu(E,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,j!==null&&j.tag===6?(n(E,j.sibling),_=r(j,M),_.return=E,E=_):(n(E,j),_=Of(M,E.mode,_),_.return=E,E=_),l(E)):n(E,j)}return function(E,j,M,_){try{uo=0;var q=R(E,j,M,_);return Ns=null,q}catch(F){if(F===al||F===pd)throw F;var G=Sn(29,F,null,E.mode);return G.lanes=_,G.return=E,G}finally{}}}var Oi=R1(!0),D1=R1(!1),fr=!1;function Jm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mh(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Er(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function jr(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ve&2){var r=a.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t,t=zc(e),E1(e,null,n),t}return hd(e,a,t,n),zc(e)}function Kl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Fg(e,n)}}function Mf(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var r=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?r=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?r=i=t:i=i.next=t}else r=i=t;n={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Rh=!1;function Gl(){if(Rh){var e=js;if(e!==null)throw e}}function Vl(e,t,n,a){Rh=!1;var r=e.updateQueue;fr=!1;var i=r.firstBaseUpdate,l=r.lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var f=c,p=f.next;f.next=null,l===null?i=p:l.next=p,l=f;var y=e.alternate;y!==null&&(y=y.updateQueue,c=y.lastBaseUpdate,c!==l&&(c===null?y.firstBaseUpdate=p:c.next=p,y.lastBaseUpdate=f))}if(i!==null){var x=r.baseState;l=0,y=p=f=null,c=i;do{var v=c.lane&-536870913,S=v!==c.lane;if(S?($e&v)===v:(a&v)===v){v!==0&&v===Ci&&(Rh=!0),y!==null&&(y=y.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var w=e,N=c;v=t;var R=n;switch(N.tag){case 1:if(w=N.payload,typeof w=="function"){x=w.call(R,x,v);break e}x=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=N.payload,v=typeof w=="function"?w.call(R,x,v):w,v==null)break e;x=rt({},x,v);break e;case 2:fr=!0}}v=c.callback,v!==null&&(e.flags|=64,S&&(e.flags|=8192),S=r.callbacks,S===null?r.callbacks=[v]:S.push(v))}else S={lane:v,tag:c.tag,payload:c.payload,callback:c.callback,next:null},y===null?(p=y=S,f=x):y=y.next=S,l|=v;if(c=c.next,c===null){if(c=r.shared.pending,c===null)break;S=c,c=S.next,S.next=null,r.lastBaseUpdate=S,r.shared.pending=null}}while(!0);y===null&&(f=x),r.baseState=f,r.firstBaseUpdate=p,r.lastBaseUpdate=y,i===null&&(r.shared.lanes=0),Br|=l,e.lanes=l,e.memoizedState=x}}function k1(e,t){if(typeof e!="function")throw Error(V(191,e));e.call(t)}function U1(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)k1(n[e],t)}var kr=Na(null),Oc=Na(0);function zv(e,t){e=Qa,ct(Oc,e),ct(kr,t),Qa=e|t.baseLanes}function Dh(){ct(Oc,Qa),ct(kr,kr.current)}function e0(){Qa=Oc.current,Qt(kr),Qt(Oc)}var Wt=Na(null),nn=null;function Nr(e){var t=e.alternate;ct(Zt,Zt.current&1),ct(Wt,e),nn===null&&(t===null||kr.current!==null||t.memoizedState!==null)&&(nn=e)}function kh(e){ct(Zt,Zt.current),ct(Wt,e),nn===null&&(nn=e)}function B1(e){e.tag===22?(ct(Zt,Zt.current),ct(Wt,e),nn===null&&(nn=e)):Cr()}function Cr(){ct(Zt,Zt.current),ct(Wt,Wt.current)}function _n(e){Qt(Wt),nn===e&&(nn=null),Qt(Zt)}var Zt=Na(0);function co(e,t){ct(Wt,Wt.current),ct(Zt,t)}function t0(e){Qt(Zt),Qt(Wt),nn===e&&(nn=null)}function _c(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||pm(n)||C0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ka=0,Re=null,nt=null,Et=null,Ac=!1,Cs=!1,_i=!1,Mc=0,fo=0,Os=null,PT=0;function bt(){throw Error(V(321))}function n0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Bn(e[n],t[n]))return!1;return!0}function a0(e,t,n,a,r,i){return Ka=i,Re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Oe.H=e===null||e.memoizedState===null?mb:pb,_i=!1,i=n(a,r),_i=!1,Cs&&(i=L1(t,n,a,r)),H1(e),i}function H1(e){Oe.H=Rc;var t=nt!==null&&nt.next!==null;if(Ka=0,Et=nt=Re=null,Ac=!1,fo=0,Os=null,t)throw Error(V(300));e===null||Nt||(e=e.dependencies,e!==null&&Nc(e)&&(Nt=!0))}function L1(e,t,n,a){Re=e;var r=0;do{if(Cs&&(Os=null),fo=0,Cs=!1,25<=r)throw Error(V(301));if(r+=1,Et=nt=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Oe.H=FT,i=t(n,a)}while(Cs);return i}function IT(){var e=Oe.H,t=e.useState()[0];return t=typeof t.then=="function"?Ao(t):t,e=e.useState()[0],(nt!==null?nt.memoizedState:null)!==e&&(Re.flags|=1024),t}function r0(){var e=Mc!==0;return Mc=0,e}function i0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function s0(e){if(Ac){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ac=!1}Ka=0,Et=nt=Re=null,Cs=!1,fo=Mc=0,Os=null}function cn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Et===null?Re.memoizedState=Et=e:Et=Et.next=e,Et}function Tt(){if(nt===null){var e=Re.alternate;e=e!==null?e.memoizedState:null}else e=nt.next;var t=Et===null?Re.memoizedState:Et.next;if(t!==null)Et=t,nt=e;else{if(e===null)throw Re.alternate===null?Error(V(467)):Error(V(310));nt=e,e={memoizedState:nt.memoizedState,baseState:nt.baseState,baseQueue:nt.baseQueue,queue:nt.queue,next:null},Et===null?Re.memoizedState=Et=e:Et=Et.next=e}return Et}function vd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ao(e){var t=fo;return fo+=1,Os===null&&(Os=[]),e=M1(Os,e,t),t=Re,(Et===null?t.memoizedState:Et.next)===null&&(t=t.alternate,Oe.H=t===null||t.memoizedState===null?mb:pb),e}function yd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ao(e);if(e.$$typeof===Ew)return;if(e.$$typeof===xa)return Vt(e)}throw Error(V(438,String(e)))}function l0(e){var t=null,n=Re.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=Re.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=vd(),Re.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=zw;return t.index++,n}function Ga(e,t){return typeof t=="function"?t(e):t}function Fu(e){var t=Tt();return o0(t,nt,e)}function o0(e,t,n){var a=e.queue;if(a===null)throw Error(V(311));a.lastRenderedReducer=n;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var l=r.next;r.next=i.next,i.next=l}t.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{t=r.next;var c=l=null,f=null,p=t,y=!1;do{var x=p.lane&-536870913;if(x!==p.lane?($e&x)===x:(Ka&x)===x){var v=p.revertLane;if(v===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),x===Ci&&(y=!0);else if((Ka&v)===v){p=p.next,v===Ci&&(y=!0);continue}else x={lane:0,revertLane:p.revertLane,gesture:null,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},f===null?(c=f=x,l=i):f=f.next=x,Re.lanes|=v,Br|=v;x=p.action,_i&&n(i,x),i=p.hasEagerState?p.eagerState:n(i,x)}else v={lane:x,revertLane:p.revertLane,gesture:p.gesture,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null},f===null?(c=f=v,l=i):f=f.next=v,Re.lanes|=x,Br|=x;p=p.next}while(p!==null&&p!==t);if(f===null?l=i:f.next=c,!Bn(i,e.memoizedState)&&(Nt=!0,y&&(n=js,n!==null)))throw n;e.memoizedState=i,e.baseState=l,e.baseQueue=f,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Rf(e){var t=Tt(),n=t.queue;if(n===null)throw Error(V(311));n.lastRenderedReducer=e;var a=n.dispatch,r=n.pending,i=t.memoizedState;if(r!==null){n.pending=null;var l=r=r.next;do i=e(i,l.action),l=l.next;while(l!==r);Bn(i,t.memoizedState)||(Nt=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function $1(e,t,n){var a=Re,r=Tt(),i=Ue;if(i){if(n===void 0)throw Error(V(407));n=n()}else n=t();var l=!Bn((nt||r).memoizedState,n);if(l&&(r.memoizedState=n,Nt=!0),r=r.queue,u0(P1.bind(null,a,r,e),[e]),e=r.getSnapshot!==t||l||Et!==null&&(Et.memoizedState.tag&1)!==0,qs(e?9:8,{destroy:void 0},Y1.bind(null,a,r,n,t),null),e){if(a.flags|=2048,at===null)throw Error(V(349));i||Ka&127||q1(a,t,n)}return n}function q1(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Re.updateQueue,t===null?(t=vd(),Re.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Y1(e,t,n,a){t.value=n,t.getSnapshot=a,I1(t)&&K1(e)}function P1(e,t,n){return n(function(){I1(t)&&K1(e)})}function I1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Bn(e,n)}catch{return!0}}function K1(e){var t=$i(e,2);t!==null&&wn(t,e,2)}function Uh(e){var t=cn();if(typeof e=="function"){var n=e;if(e=n(),_i){pr(!0);try{n()}finally{pr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:e},t}function G1(e,t,n,a){return e.baseState=n,o0(e,nt,typeof a=="function"?a:Ga)}function KT(e,t,n,a,r){if(bd(e))throw Error(V(485));if(e=t.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){i.listeners.push(l)}};Oe.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,V1(t,i)):(i.next=n.next,t.pending=n.next=i)}}function V1(e,t){var n=t.action,a=t.payload,r=e.state;if(t.isTransition){var i=Oe.T,l={};l.types=i!==null?i.types:null,Oe.T=l;try{var c=n(r,a),f=Oe.S;f!==null&&f(l,c),Ev(e,t,c)}catch(p){Bh(e,t,p)}finally{i!==null&&l.types!==null&&(i.types=l.types),Oe.T=i}}else try{i=n(r,a),Ev(e,t,i)}catch(p){Bh(e,t,p)}}function Ev(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){jv(e,t,a)},function(a){return Bh(e,t,a)}):jv(e,t,n)}function jv(e,t,n){t.status="fulfilled",t.value=n,Q1(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,V1(e,n)))}function Bh(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Q1(t),t=t.next;while(t!==a)}e.action=null}function Q1(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Z1(e,t){return t}function Nv(e,t){if(Ue){var n=at.formState;if(n!==null){e:{var a=Re;if(Ue){if(ot){t:{for(var r=ot,i=Xn;r.nodeType!==8;){if(!i){r=null;break t}if(r=Fn(r.nextSibling),r===null){r=null;break t}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){ot=Fn(r.nextSibling),a=r.data==="F!";break e}}Dr(a)}a=!1}a&&(t=n[0])}}return n=cn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Z1,lastRenderedState:t},n.queue=a,n=db.bind(null,Re,a),a.dispatch=n,a=Uh(!1),i=h0.bind(null,Re,!1,a.queue),a=cn(),r={state:t,dispatch:null,action:e,pending:null},a.queue=r,n=KT.bind(null,Re,r,i,n),r.dispatch=n,a.memoizedState=e,[t,n,!1]}function Cv(e){var t=Tt();return X1(t,nt,e)}function X1(e,t,n){if(t=o0(e,t,Z1)[0],e=Fu(Ga)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ao(t)}catch(l){throw l===al?pd:l}else a=t;t=Tt();var r=t.queue,i=r.dispatch;return n!==t.memoizedState&&(Re.flags|=2048,qs(9,{destroy:void 0},GT.bind(null,r,n),null)),[a,i,e]}function GT(e,t){e.action=t}function Ov(e){var t=Tt(),n=nt;if(n!==null)return X1(t,n,e);Tt(),t=t.memoizedState,n=Tt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function qs(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=Re.updateQueue,t===null&&(t=vd(),Re.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function F1(){return Tt().memoizedState}function Wu(e,t,n,a){var r=cn();Re.flags|=e,r.memoizedState=qs(1|t,{destroy:void 0},n,a===void 0?null:a)}function gd(e,t,n,a){var r=Tt();a=a===void 0?null:a;var i=r.memoizedState.inst;nt!==null&&a!==null&&n0(a,nt.memoizedState.deps)?r.memoizedState=qs(t,i,n,a):(Re.flags|=e,r.memoizedState=qs(1|t,i,n,a))}function _v(e,t){Wu(8390656,8,e,t)}function u0(e,t){gd(2048,8,e,t)}function VT(e){Re.flags|=4;var t=Re.updateQueue;if(t===null)t=vd(),Re.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function W1(e){var t=Tt().memoizedState;return VT({ref:t,nextImpl:e}),function(){if(Ve&2)throw Error(V(440));return t.impl.apply(void 0,arguments)}}function J1(e,t){return gd(4,2,e,t)}function eb(e,t){return gd(4,4,e,t)}function tb(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function nb(e,t,n){n=n!=null?n.concat([e]):null,gd(4,4,tb.bind(null,t,e),n)}function c0(){}function ab(e,t){var n=Tt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&n0(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function rb(e,t){var n=Tt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&n0(t,a[1]))return a[0];if(a=e(),_i){pr(!0);try{e()}finally{pr(!1)}}return n.memoizedState=[a,t],a}function d0(e,t,n){return n===void 0||Ka&1073741824&&!($e&261930)?e.memoizedState=t:(e.memoizedState=n,e=Xb(),Re.lanes|=e,Br|=e,n)}function ib(e,t,n,a){return Bn(n,t)?n:kr.current!==null?(e=d0(e,n,a),Bn(e,t)||(Nt=!0),e):!(Ka&106)||Ka&1073741824&&!($e&261930)?(Nt=!0,e.memoizedState=n):(e=Xb(),Re.lanes|=e,Br|=e,t)}function sb(e,t,n,a,r){var i=Qe.p;Qe.p=i!==0&&8>i?i:8;var l=Oe.T,c={};c.types=l!==null?l.types:null,Oe.T=c,h0(e,!1,t,n);try{var f=r(),p=Oe.S;if(p!==null&&p(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var y=YT(f,a);Ql(e,t,y,Un(e))}else Ql(e,t,a,Un(e))}catch(x){Ql(e,t,{then:function(){},status:"rejected",reason:x},Un())}finally{Qe.p=i,l!==null&&c.types!==null&&(l.types=c.types),Oe.T=l}}function QT(){}function Hh(e,t,n,a){if(e.tag!==5)throw Error(V(476));var r=lb(e).queue;sb(e,r,t,yi,n===null?QT:function(){return ob(e),n(a)})}function lb(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:yi,baseState:yi,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:yi},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ob(e){var t=lb(e);t.next===null&&(t=e.alternate.memoizedState),Ql(e,t.next.queue,{},Un())}function f0(){return Vt(Qs)}function ub(){return Tt().memoizedState}function cb(){return Tt().memoizedState}function ZT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Un();e=Er(n);var a=jr(t,e,n);a!==null&&(wn(a,t,n),Kl(a,t,n)),t={cache:Xm()},e.payload=t;return}t=t.return}}function XT(e,t,n){var a=Un();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},bd(e)?fb(t,n):(n=Vm(e,t,n,a),n!==null&&(wn(n,e,a),hb(n,t,a)))}function db(e,t,n){var a=Un();Ql(e,t,n,a)}function Ql(e,t,n,a){var r={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(bd(e))fb(t,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,c=i(l,n);if(r.hasEagerState=!0,r.eagerState=c,Bn(c,l))return hd(e,t,r,0),at===null&&fd(),!1}catch{}finally{}if(n=Vm(e,t,r,a),n!==null)return wn(n,e,a),hb(n,t,a),!0}return!1}function h0(e,t,n,a){if(a={lane:2,revertLane:z0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},bd(e)){if(t)throw Error(V(479))}else t=Vm(e,n,a,2),t!==null&&wn(t,e,2)}function bd(e){var t=e.alternate;return e===Re||t!==null&&t===Re}function fb(e,t){Cs=Ac=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hb(e,t,n){if(n&4194048){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Fg(e,n)}}var Rc={readContext:Vt,use:yd,useCallback:bt,useContext:bt,useEffect:bt,useImperativeHandle:bt,useLayoutEffect:bt,useInsertionEffect:bt,useMemo:bt,useReducer:bt,useRef:bt,useState:bt,useDebugValue:bt,useDeferredValue:bt,useTransition:bt,useSyncExternalStore:bt,useId:bt,useHostTransitionStatus:bt,useFormState:bt,useActionState:bt,useOptimistic:bt,useMemoCache:bt,useCacheRefresh:bt,useEffectEvent:bt},mb={readContext:Vt,use:yd,useCallback:function(e,t){return cn().memoizedState=[e,t===void 0?null:t],e},useContext:Vt,useEffect:_v,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Wu(4194308,4,tb.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Wu(4194308,4,e,t)},useInsertionEffect:function(e,t){Wu(4,2,e,t)},useMemo:function(e,t){var n=cn();t=t===void 0?null:t;var a=e();if(_i){pr(!0);try{e()}finally{pr(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=cn();if(n!==void 0){var r=n(t);if(_i){pr(!0);try{n(t)}finally{pr(!1)}}}else r=t;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=XT.bind(null,Re,e),[a.memoizedState,e]},useRef:function(e){var t=cn();return e={current:e},t.memoizedState=e},useState:function(e){e=Uh(e);var t=e.queue,n=db.bind(null,Re,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:c0,useDeferredValue:function(e,t){var n=cn();return d0(n,e,t)},useTransition:function(){var e=Uh(!1);return e=sb.bind(null,Re,e.queue,!0,!1),cn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=Re,r=cn();if(Ue){if(n===void 0)throw Error(V(407));n=n()}else{if(n=t(),at===null)throw Error(V(349));$e&127||q1(a,t,n)}r.memoizedState=n;var i={value:n,getSnapshot:t};return r.queue=i,_v(P1.bind(null,a,i,e),[e]),a.flags|=2048,qs(9,{destroy:void 0},Y1.bind(null,a,i,n,t),null),n},useId:function(){var e=cn(),t=at.identifierPrefix;if(Ue){var n=Ta,a=wa;n=(a&~(1<<32-kn(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Mc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=PT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:f0,useFormState:Nv,useActionState:Nv,useOptimistic:function(e){var t=cn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=h0.bind(null,Re,!0,n),n.dispatch=t,[e,t]},useMemoCache:l0,useCacheRefresh:function(){return cn().memoizedState=ZT.bind(null,Re)},useEffectEvent:function(e){var t=cn(),n={impl:e};return t.memoizedState=n,function(){if(Ve&2)throw Error(V(440));return n.impl.apply(void 0,arguments)}}},pb={readContext:Vt,use:yd,useCallback:ab,useContext:Vt,useEffect:u0,useImperativeHandle:nb,useInsertionEffect:J1,useLayoutEffect:eb,useMemo:rb,useReducer:Fu,useRef:F1,useState:function(){return Fu(Ga)},useDebugValue:c0,useDeferredValue:function(e,t){var n=Tt();return ib(n,nt.memoizedState,e,t)},useTransition:function(){var e=Fu(Ga)[0],t=Tt().memoizedState;return[typeof e=="boolean"?e:Ao(e),t]},useSyncExternalStore:$1,useId:ub,useHostTransitionStatus:f0,useFormState:Cv,useActionState:Cv,useOptimistic:function(e,t){var n=Tt();return G1(n,nt,e,t)},useMemoCache:l0,useCacheRefresh:cb,useEffectEvent:W1},FT={readContext:Vt,use:yd,useCallback:ab,useContext:Vt,useEffect:u0,useImperativeHandle:nb,useInsertionEffect:J1,useLayoutEffect:eb,useMemo:rb,useReducer:Rf,useRef:F1,useState:function(){return Rf(Ga)},useDebugValue:c0,useDeferredValue:function(e,t){var n=Tt();return nt===null?d0(n,e,t):ib(n,nt.memoizedState,e,t)},useTransition:function(){var e=Rf(Ga)[0],t=Tt().memoizedState;return[typeof e=="boolean"?e:Ao(e),t]},useSyncExternalStore:$1,useId:ub,useHostTransitionStatus:f0,useFormState:Ov,useActionState:Ov,useOptimistic:function(e,t){var n=Tt();return nt!==null?G1(n,nt,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:l0,useCacheRefresh:cb,useEffectEvent:W1};function Df(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:rt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Lh={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Un(),r=Er(a);r.payload=t,n!=null&&(r.callback=n),t=jr(e,r,a),t!==null&&(wn(t,e,a),Kl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Un(),r=Er(a);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=jr(e,r,a),t!==null&&(wn(t,e,a),Kl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Un(),a=Er(n);a.tag=2,t!=null&&(a.callback=t),t=jr(e,a,n),t!==null&&(wn(t,e,n),Kl(t,e,n))}};function Av(e,t,n,a,r,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,l):t.prototype&&t.prototype.isPureReactComponent?!so(n,a)||!so(r,i):!0}function Mv(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Lh.enqueueReplaceState(t,t.state,null)}function Ai(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=rt({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function vb(e){Tc(e)}function yb(e){console.error(e)}function gb(e){Tc(e)}function Dc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Rv(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function $h(e,t,n){return n=Er(n),n.tag=3,n.payload={element:null},n.callback=function(){Dc(e,t)},n}function bb(e){return e=Er(e),e.tag=3,e}function xb(e,t,n,a){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){Rv(t,n,a)}}var l=n.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){Rv(t,n,a),typeof r!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function WT(e,t,n,a,r){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&ji(t,n,r,!0),n=Wt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return nn===null?Yc():n.alternate===null&&xt===0&&(xt=3),n.flags&=-257,n.flags|=65536,n.lanes=r,a===Cc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),qf(e,a,r)),!1;case 22:return n.flags|=65536,a===Cc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),qf(e,a,r)),!1}throw Error(V(435,n.tag))}return qf(e,a,r),Yc(),!1}if(Ue)return t=Wt.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=r,a!==Ch&&(e=Error(V(422),{cause:a}),oo(Zn(e,n)))):(a!==Ch&&(t=Error(V(423),{cause:a}),oo(Zn(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Zn(a,n),r=$h(e.stateNode,a,r),Mf(e,r),xt!==4&&(xt=2)),!1;var i=Error(V(520),{cause:a});if(i=Zn(i,n),Wl===null?Wl=[i]:Wl.push(i),xt!==4&&(xt=2),t===null)return!0;a=Zn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=$h(n.stateNode,a,e),Mf(n,e),!1;case 1:if(t=n.type,i=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))))return n.flags|=65536,r&=-r,n.lanes|=r,r=bb(r),xb(r,e,n,a),Mf(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var m0=Error(V(461)),Nt=!1;function Mt(e,t,n,a){t.child=e===null?D1(t,null,n,a):Oi(t,e.child,n,a)}function Dv(e,t,n,a,r){n=n.render;var i=t.ref;if("ref"in a){var l={};for(var c in a)c!=="ref"&&(l[c]=a[c])}else l=a;return Ni(t),a=a0(e,t,n,l,i,r),c=r0(),e!==null&&!Nt?(i0(e,t,r),Va(e,t,r)):(Ue&&c&&md(t),t.flags|=1,Mt(e,t,a,r),t.child)}function kv(e,t,n,a,r){if(e===null){var i=n.type;return typeof i=="function"&&!Qm(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,Sb(e,t,i,a,r)):(e=Qu(n.type,null,a,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!v0(e,r)){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:so,n(l,a)&&e.ref===t.ref)return Va(e,t,r)}return t.flags|=1,e=$a(i,a),e.ref=t.ref,e.return=t,t.child=e}function Sb(e,t,n,a,r){if(e!==null){var i=e.memoizedProps;if(so(i,a)&&e.ref===t.ref)if(Nt=!1,t.pendingProps=a=i,v0(e,r))e.flags&131072&&(Nt=!0);else return t.lanes=e.lanes,Va(e,t,r)}return qh(e,t,n,a,r)}function wb(e,t,n,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(t.flags&128){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,t.child=null;return Uv(e,t,i,n,a)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Xu(t,i!==null?i.cachePool:null),i!==null?zv(t,i):Dh(),B1(t);else return a=t.lanes=536870912,Uv(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(Xu(t,i.cachePool),zv(t,i),Cr(),t.memoizedState=null):(e!==null&&Xu(t,null),Dh(),Cr());return Mt(e,t,r,n),t.child}function Zl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uv(e,t,n,a,r){var i=Fm();return i=i===null?null:{parent:jt._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&Xu(t,null),Dh(),B1(t),e!==null&&ji(e,t,a,!0),t.childLanes=r,null}function Ju(e,t){return t=xd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Bv(e,t,n){return Oi(t,e.child,null,n),e=Ju(t,t.pendingProps),e.flags|=2,_n(t),t.memoizedState=null,e}function JT(e,t,n){var a=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Ue){if(a.mode==="hidden")return e=Ju(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Zl(null,e);if(kh(t),(e=ot)?(e=Sx(e,Xn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Rr!==null?{id:wa,overflow:Ta}:null,retryLane:536870912,hydrationErrors:null},n=N1(e),n.return=t,t.child=n,$t=t,ot=null)):e=null,e===null)throw Dr(t);return t.lanes=536870912,null}return Ju(t,a)}var i=e.memoizedState;if(i!==null){var l=i.dehydrated;if(kh(t),r)if(t.flags&256)t.flags&=-257,t=Bv(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(V(558));else if(Nt||ji(e,t,n,!1),r=(n&e.childLanes)!==0,Nt||r){if(kr.current===null){if(a=at,a!==null&&(l=Wg(a,n),l!==0&&l!==i.retryLane))throw i.retryLane=l,$i(e,l),wn(a,e,l),m0;Yc()}t=Bv(e,t,n)}else e=i.treeContext,ot=Fn(l.nextSibling),$t=t,Ue=!0,zr=null,Xn=!1,e!==null&&O1(t,e),t=Ju(t,a),t.flags|=134221824;return t}return e=$a(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function as(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(V(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qh(e,t,n,a,r){return Ni(t),n=a0(e,t,n,a,void 0,r),a=r0(),e!==null&&!Nt?(i0(e,t,r),Va(e,t,r)):(Ue&&a&&md(t),t.flags|=1,Mt(e,t,n,r),t.child)}function Hv(e,t,n,a,r,i){return Ni(t),t.updateQueue=null,n=L1(t,a,n,r),H1(e),a=r0(),e!==null&&!Nt?(i0(e,t,i),Va(e,t,i)):(Ue&&a&&md(t),t.flags|=1,Mt(e,t,n,i),t.child)}function Lv(e,t,n,a,r){if(Ni(t),t.stateNode===null){var i=ps,l=n.contextType;typeof l=="object"&&l!==null&&(i=Vt(l)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Lh,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},Jm(t),l=n.contextType,i.context=typeof l=="object"&&l!==null?Vt(l):ps,i.state=t.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(Df(t,n,l,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(l=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),l!==i.state&&Lh.enqueueReplaceState(i,i.state,null),Vl(t,a,i,r),Gl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,f=Ai(n,c);i.props=f;var p=i.context,y=n.contextType;l=ps,typeof y=="object"&&y!==null&&(l=Vt(y));var x=n.getDerivedStateFromProps;y=typeof x=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,y||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||p!==l)&&Mv(t,i,a,l),fr=!1;var v=t.memoizedState;i.state=v,Vl(t,a,i,r),Gl(),p=t.memoizedState,c||v!==p||fr?(typeof x=="function"&&(Df(t,n,x,a),p=t.memoizedState),(f=fr||Av(t,n,f,a,v,p,l))?(y||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=p),i.props=a,i.state=p,i.context=l,a=f):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,Mh(e,t),l=t.memoizedProps,y=Ai(n,l),i.props=y,x=t.pendingProps,v=i.context,p=n.contextType,f=ps,typeof p=="object"&&p!==null&&(f=Vt(p)),c=n.getDerivedStateFromProps,(p=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==x||v!==f)&&Mv(t,i,a,f),fr=!1,v=t.memoizedState,i.state=v,Vl(t,a,i,r),Gl();var S=t.memoizedState;l!==x||v!==S||fr||e!==null&&e.dependencies!==null&&Nc(e.dependencies)?(typeof c=="function"&&(Df(t,n,c,a),S=t.memoizedState),(y=fr||Av(t,n,y,a,v,S,f)||e!==null&&e.dependencies!==null&&Nc(e.dependencies))?(p||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,S,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,S,f)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=S),i.props=a,i.state=S,i.context=f,a=y):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&v===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,as(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Oi(t,e.child,null,r),t.child=Oi(t,null,n,r)):Mt(e,t,n,r),t.memoizedState=i.state,e=t.child):e=Va(e,t,r),e}function $v(e,t,n,a){return Ei(),t.flags|=256,Mt(e,t,n,a),t.child}var Yh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ph(e){return{baseLanes:e,cachePool:A1()}}function Ih(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Mn),e}function Tb(e,t,n){var a=t.pendingProps,r=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(Zt.current&2)!==0),l&&(r=!0,t.flags&=-129),l=(t.flags&32)!==0,t.flags&=-33,e===null){if(Ue){if(r?Nr(t):Cr(),(e=ot)?(e=Sx(e,Xn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Rr!==null?{id:wa,overflow:Ta}:null,retryLane:536870912,hydrationErrors:null},n=N1(e),n.return=t,t.child=n,$t=t,ot=null)):e=null,e===null)throw Dr(t);return C0(e)?t.lanes=32:t.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Cr(),r=t.mode,i=xd({mode:"hidden",children:i},r),a=gi(a,r,n,null),i.return=t,a.return=t,i.sibling=a,t.child=i,a=t.child,a.memoizedState=Ph(n),a.childLanes=Ih(e,l,n),t.memoizedState=Yh,Zl(null,a)):(Nr(t),p0(t,i))}var c=e.memoizedState;if(c!==null){var f=c.dehydrated;if(f!==null)return e3(e,t,i,l,a,f,c,n)}return r?(Cr(),r=a.fallback,i=t.mode,c=e.child,f=c.sibling,a=$a(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,f!==null?r=$a(f,r):(r=gi(r,i,n,null),r.flags|=2),r.return=t,a.return=t,a.sibling=r,t.child=a,Zl(null,a),a=t.child,r=e.child.memoizedState,r===null?r=Ph(n):(i=r.cachePool,i!==null?(c=jt._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=A1(),r={baseLanes:r.baseLanes|n,cachePool:i}),a.memoizedState=r,a.childLanes=Ih(e,l,n),t.memoizedState=Yh,Zl(e.child,a)):(Nr(t),n=e.child,e=n.sibling,n=$a(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=n,t.memoizedState=null,n)}function p0(e,t){return t=xd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function xd(e,t){return e=Sn(22,e,null,t),e.lanes=0,e}function Eu(e,t,n){return Oi(t,e.child,null,n),e=p0(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function e3(e,t,n,a,r,i,l,c){if(n)return t.flags&256?(Nr(t),t.flags&=-257,Eu(e,t,c)):t.memoizedState!==null?(Cr(),t.child=e.child,t.flags|=128,null):(Cr(),i=r.fallback,l=t.mode,r=xd({mode:"visible",children:r.children},l),i=gi(i,l,c,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,Oi(t,e.child,null,c),r=t.child,r.memoizedState=Ph(c),r.childLanes=Ih(e,a,c),t.memoizedState=Yh,Zl(null,r));if(Nr(t),C0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var f=a.dgst;return a=f,a!==""&&(r=Error(V(419)),r.stack="",r.digest=a,oo({value:r,source:null,stack:null})),Eu(e,t,c)}if(Nt||ji(e,t,c,!1),a=(c&e.childLanes)!==0,Nt||a){if(kr.current!==null)return Eu(e,t,c);if(a=at,a!==null&&(r=Wg(a,c),r!==0&&r!==l.retryLane))throw l.retryLane=r,$i(e,r),wn(a,e,r),m0;return pm(i)||Yc(),Eu(e,t,c)}return pm(i)?(t.flags|=192,t.child=e.child,null):(e=l.treeContext,ot=Fn(i.nextSibling),$t=t,Ue=!0,zr=null,Xn=!1,e!==null&&O1(t,e),t=p0(t,r.children),t.flags|=134221824,t)}function qv(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Zu(e.return,t,n)}function Yv(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&_c(n)===null&&(t=e),e=e.sibling}return t}function ju(e,t,n,a,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:r,treeForkCount:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=a,l.tail=n,l.tailMode=r,l.treeForkCount=i)}function kf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Kh(e,t,n){var a=t.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var l=Zt.current;if(t.flags&128)return co(t,l),null;var c=(l&2)!==0;if(c?(l=l&1|2,t.flags|=128):l&=1,co(t,l),r==="backwards"&&e!==null?(kf(e),Mt(e,t,a,n),kf(e)):Mt(e,t,a,n),a=Ue?lo:0,!c&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qv(e,n,t);else if(e.tag===19)qv(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":n=Yv(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null,kf(t)),ju(t,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&_c(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}ju(t,!0,n,null,i,a);break;case"together":ju(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Yv(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),ju(t,!1,r,n,i,a)}return t.child}function Pv(e,t,n){var a=t.pendingProps;return yr(t,t.type,a.value),Mt(e,t,a.children,n),t.child}function Va(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Br|=t.lanes,!(n&t.childLanes))if(e!==null){if(ji(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(V(153));if(t.child!==null){for(e=t.child,n=$a(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=$a(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function v0(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Nc(e)))}function t3(e,t,n){switch(t.tag){case 3:bc(t,t.stateNode.containerInfo),yr(t,jt,e.memoizedState.cache),Ei();break;case 27:case 5:gh(t);break;case 4:bc(t,t.stateNode.containerInfo);break;case 10:yr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,kh(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Nr(t),t.flags|=128,null;a=ji(e,t,n,!1);var r=t.child.childLanes;return a||n&r?Tb(e,t,n):(Nr(t),e=Va(e,t,n),e!==null?e.sibling:null)}Nr(t);break;case 19:if(t.flags&128)return Kh(e,t,n);if(r=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(ji(e,t,n,!1),a=(n&t.childLanes)!==0),r){if(a)return Kh(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),co(t,Zt.current),a)break;return null;case 22:return t.lanes=0,wb(e,t,n,t.pendingProps);case 24:yr(t,jt,e.memoizedState.cache)}return Va(e,t,n)}function zb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Nt=!0;else{if(!v0(e,n)&&!(t.flags&128))return Nt=!1,t3(e,t,n);Nt=!!(e.flags&131072)}else Nt=!1,Ue&&t.flags&1048576&&C1(t,lo,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=ci(t.elementType),t.type=e,typeof e=="function")Qm(e)?(a=Ai(e,a),t.tag=1,t=Lv(null,t,e,a,n)):(t.tag=0,t=qh(null,t,e,a,n));else{if(e!=null){var r=e.$$typeof;if(r===km){t.tag=11,t=Dv(null,t,e,a,n);break e}else if(r===Um){t.tag=14,t=kv(null,t,e,a,n);break e}else if(r===xa){t.tag=10,t.type=e,t=Pv(null,t,n);break e}}throw t=vh(e)||e,Error(V(306,t,""))}}return t;case 0:return qh(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,r=Ai(a,t.pendingProps),Lv(e,t,a,r,n);case 3:e:{if(bc(t,t.stateNode.containerInfo),e===null)throw Error(V(387));a=t.pendingProps;var i=t.memoizedState;r=i.element,Mh(e,t),Vl(t,a,null,n);var l=t.memoizedState;if(a=l.cache,yr(t,jt,a),a!==i.cache&&_h(t,[jt],n,!0),Gl(),a=l.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=$v(e,t,a,n);break e}else if(a!==r){r=Zn(Error(V(424)),t),oo(r),t=$v(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ot=Fn(e.firstChild),$t=t,Ue=!0,zr=null,Xn=!0,n=D1(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Ei(),a===r){t=Va(e,t,n);break e}Mt(e,t,a,n)}t=t.child}return t;case 26:return as(e,t),e===null?(n=my(t.type,null,t.pendingProps,null))?t.memoizedState=n:Ue||(t.stateNode=hx(t.type,t.pendingProps,Tr.current,t)):t.memoizedState=my(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return gh(t),e===null&&Ue&&(a=t.stateNode=wx(t.type,t.pendingProps,Tr.current),$t=t,Xn=!0,r=ot,Yr(t.type)?(vm=r,ot=Fn(a.firstChild)):ot=r),Mt(e,t,t.pendingProps.children,n),as(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Ue&&((r=a=ot)&&(a=Z3(a,t.type,t.pendingProps,Xn),a!==null?(t.stateNode=a,$t=t,ot=Fn(a.firstChild),Xn=!1,r=!0):r=!1),r||Dr(t)),gh(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,a=i.children,fm(r,i)?a=null:l!==null&&fm(r,l)&&(t.flags|=32),t.memoizedState!==null&&(r=a0(e,t,IT,null,null,n),Qs._currentValue=r),as(e,t),Mt(e,t,a,n),t.child;case 6:return e===null&&Ue&&((e=n=ot)&&(n=X3(n,t.pendingProps,Xn),n!==null?(t.stateNode=n,$t=t,ot=null,e=!0):e=!1),e||Dr(t)),null;case 13:return Tb(e,t,n);case 4:return bc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Oi(t,null,a,n):Mt(e,t,a,n),t.child;case 11:return Dv(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,as(e,t),Mt(e,t,a,n),t.child;case 8:return Mt(e,t,t.pendingProps.children,n),t.child;case 12:return Mt(e,t,t.pendingProps.children,n),t.child;case 10:return Pv(e,t,n);case 9:return r=t.type._context,a=t.pendingProps.children,Ni(t),r=Vt(r),a=a(r),t.flags|=1,Mt(e,t,a,n),t.child;case 14:return kv(e,t,t.type,t.pendingProps,n);case 15:return Sb(e,t,t.type,t.pendingProps,n);case 19:return Kh(e,t,n);case 31:return JT(e,t,n);case 22:return wb(e,t,n,t.pendingProps);case 24:return Ni(t),a=Vt(jt),e===null?(r=Fm(),r===null&&(r=at,i=Xm(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=n),r=i),t.memoizedState={parent:a,cache:r},Jm(t),yr(t,jt,r)):(e.lanes&n&&(Mh(e,t),Vl(t,null,null,n),Gl()),r=e.memoizedState,i=t.memoizedState,r.parent!==a?(r={parent:a,cache:a},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),yr(t,jt,a)):(a=i.cache,yr(t,jt,a),a!==r.cache&&_h(t,[jt],n,!0))),Mt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:Ue&&md(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:as(e,t),Mt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(V(156,t.tag))}function Da(e){e.flags|=4}function Uf(e,t,n,a,r){var i;if((i=(e.mode&32)!==0)&&(i=n===null?yy(t,a):yy(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(Jb())e.flags|=8192;else throw xi=Cc,Wm}else e.flags&=-16777217}function Iv(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!jx(t))if(Jb())e.flags|=8192;else throw xi=Cc,Wm}function Nu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Zg():536870912,e.lanes|=t,Ys|=t)}function Tl(e,t){if(!Ue)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function lt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function n3(e,t,n){var a=t.pendingProps;switch(Zm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return lt(t),null;case 1:return lt(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),qa(jt),Hs(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Zi(t)?Da(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Af())),lt(t),null;case 26:var r=t.type,i=t.memoizedState;return e===null?(Da(t),i!==null?(lt(t),Iv(t,i)):(lt(t),Uf(t,r,null,a,n))):i?i!==e.memoizedState?(Da(t),lt(t),Iv(t,i)):(lt(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&Da(t),lt(t),Uf(t,r,e,a,n)),null;case 27:if(xc(t),n=Tr.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Da(t);else{if(!a){if(t.stateNode===null)throw Error(V(166));return lt(t),t.subtreeFlags&=-33554433,null}e=za.current,Zi(t)?yv(t):(e=wx(r,a,n),t.stateNode=e,Da(t))}return lt(t),t.subtreeFlags&=-33554433,null;case 5:if(xc(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&Da(t);else{if(!a){if(t.stateNode===null)throw Error(V(166));return lt(t),t.subtreeFlags&=-33554433,null}if(i=za.current,Zi(t))yv(t);else{var l=po(Tr.current);switch(i){case 1:i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=l.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?l.createElement(r,{is:a.is}):l.createElement(r)}}i[Gt]=t,i[zn]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=i;e:switch(Xt(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&Da(t)}}return lt(t),t.subtreeFlags&=-33554433,Uf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&Da(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(V(166));if(e=Tr.current,Zi(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,r=$t,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Gt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||dx(e.nodeValue,n)),e||Dr(t,!0)}else e=po(e).createTextNode(a),e[Gt]=t,t.stateNode=e}return lt(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=Zi(t),n!==null){if(e===null){if(!a)throw Error(V(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(V(557));e[Gt]=t}else Ei(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;lt(t),e=!1}else n=Af(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(_n(t),t):(_n(t),null);if(t.flags&128)throw Error(V(558))}return lt(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=Zi(t),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(V(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(V(317));r[Gt]=t}else Ei(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;lt(t),r=!1}else r=Af(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(_n(t),t):(_n(t),null)}return _n(t),t.flags&128?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Nu(t,t.updateQueue),lt(t),null);case 4:return Hs(),e===null&&E0(t.stateNode.containerInfo),t.flags|=67108864,lt(t),null;case 10:return qa(t.type),lt(t),null;case 19:if(t0(t),a=t.memoizedState,a===null)return lt(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)Tl(a,!1);else{if(xt!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=_c(e),i!==null){for(t.flags|=128,Tl(a,!1),e=i.updateQueue,t.updateQueue=e,Nu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)j1(n,e),n=n.sibling;return co(t,Zt.current&1|2),Ue&&Ba(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&Rn()>$c&&(t.flags|=128,r=!0,Tl(a,!1),t.lanes=4194304)}else{if(!r)if(e=_c(i),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,Nu(t,e),Tl(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!Ue)return lt(t),null}else 2*Rn()-a.renderingStartTime>$c&&n!==536870912&&(t.flags|=128,r=!0,Tl(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=Rn(),e.sibling=null,i=Zt.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||Ue?co(t,i):(n=i,ct(Wt,t),ct(Zt,n),nn===null&&(nn=t)),Ue&&Ba(t,a.treeForkCount),e}return lt(t),null;case 22:case 23:return _n(t),e0(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?n&536870912&&!(t.flags&128)&&(lt(t),t.subtreeFlags&6&&(t.flags|=8192)):lt(t),n=t.updateQueue,n!==null&&Nu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Qt(bi),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),qa(jt),lt(t),null;case 25:return null;case 30:return t.flags|=33554432,lt(t),null}throw Error(V(156,t.tag))}function a3(e,t){switch(Zm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return qa(jt),Hs(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xc(t),null;case 31:if(t.memoizedState!==null){if(_n(t),t.alternate===null)throw Error(V(340));Ei()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(_n(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(V(340));Ei()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return t0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Hs(),null;case 10:return qa(t.type),null;case 22:case 23:return _n(t),e0(),e!==null&&Qt(bi),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return qa(jt),null;case 25:return null;default:return null}}function Eb(e,t){switch(Zm(t),t.tag){case 3:qa(jt),Hs();break;case 26:case 27:case 5:xc(t);break;case 4:Hs();break;case 31:t.memoizedState!==null&&_n(t);break;case 13:_n(t);break;case 19:t0(t);break;case 10:qa(t.type);break;case 22:case 23:_n(t),e0(),e!==null&&Qt(bi);break;case 24:qa(jt)}}function Mo(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var r=a.next;n=r;do{if((n.tag&e)===e){a=void 0;var i=n.create,l=n.inst;a=i(),l.destroy=a}n=n.next}while(n!==r)}}catch(c){Je(t,t.return,c)}}function Ur(e,t,n){try{var a=t.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var l=a.inst,c=l.destroy;if(c!==void 0){l.destroy=void 0,r=t;var f=n,p=c;try{p()}catch(y){Je(r,f,y)}}}a=a.next}while(a!==i)}}catch(y){Je(t,t.return,y)}}function jb(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{U1(t,n)}catch(a){Je(e,e.return,a)}}}function Nb(e,t,n){n.props=Ai(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){Je(e,t,a)}}function va(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Ia(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=vx(i)),a=r.ref;break;case 7:if(e.stateNode===null){var l=new Hn(e);Tn(e.child,!1,V3,l,void 0,void 0),e.stateNode=l}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(c){Je(e,t,c)}}function Kt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(r){Je(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){Je(e,t,r)}else n.current=null}function kc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)xx(e.stateNode,t[n])}function Kv(e){for(var t=e.return;t!==null&&(g0(t)&&xx(e.stateNode,t.stateNode),!y0(t));)t=t.return}function Xl(e){for(var t=e.return;t!==null&&(g0(t)&&Q3(e.stateNode,t.stateNode),!y0(t));)t=t.return}function y0(e){return e.tag===5||e.tag===3||e.tag===27}function g0(e){return e&&e.tag===7&&e.stateNode!==null}function Gh(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(r){Je(e,e.return,r)}}function Bf(e,t,n){try{var a=e.stateNode;O3(a,e.type,n,t),a[zn]=t}catch(r){Je(e,e.return,r)}}function Cb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Yr(e.type)||e.tag===4}function Hf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Yr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Vh(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(r),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sa)),kc(e,a),Ge=!0;else if(r!==4&&(r===27&&(kc(e,a),a=null,Yr(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Vh(e,t,n,a),e=e.sibling;e!==null;)Vh(e,t,n,a),e=e.sibling}function Uc(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?n.insertBefore(r,t):n.appendChild(r),kc(e,a),Ge=!0;else if(r!==4&&(r===27&&(kc(e,a),a=null,Yr(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Uc(e,t,n,a),e=e.sibling;e!==null;)Uc(e,t,n,a),e=e.sibling}function Ob(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Xt(t,a,n),t[Gt]=e,t[zn]=n}catch(i){Je(e,e.return,i)}}var Bc=!1,An=null;function Gv(e){(e.tag===30||e.subtreeFlags&33554432)&&(Bc=!0)}var ga=null;function Vv(){var e=ga;return ga=null,e}var xn=0;function rl(e,t,n,a,r){return xn=0,_b(e.child,t,n,a,r)}function _b(e,t,n,a,r){for(var i=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(a!==null){var c=hm(l);a.push(c),c.view&&(i=!0)}else i||hm(l).view&&(i=!0);Bc=!0,mx(l,xn===0?t:t+"_"+xn,n),xn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||_b(e.child,t,n,a,r)&&(i=!0));e=e.sibling}return i}function ja(e,t){for(;e!==null;)e.tag===5?px(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ja(e.child,t)),e=e.sibling}function ec(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ec(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(V(544));var n=t.name;t=Xa(t.default,t.share),t!=="none"&&(rl(e,n,t,null,!1)||ja(e.child,!1))}e=e.sibling}}function Qh(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,r=Ia(a,n),i=Xa(a.default,n.paired?a.share:a.enter);i!=="none"?rl(e,r,i,null,!1)?(ec(e),n.paired||t||Ps(e,a.onEnter)):ja(e.child,!1):ec(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Qh(e,t),e=e.sibling;else ec(e)}function Zh(e){if(An!==null&&An.size!==0){var t=An;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var r=t.get(a);if(r!==void 0){var i=Xa(n.default,n.share);if(i!=="none"&&(rl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,Ps(e,n.onShare)):ja(e.child,!1)),t.delete(a),t.size===0)break}}}Zh(e)}e=e.sibling}}}function Xh(e){if(e.tag===30){var t=e.memoizedProps,n=Ia(t,e.stateNode),a=An!==null?An.get(n):void 0,r=Xa(t.default,a!==void 0?t.share:t.exit);r!=="none"&&(rl(e,n,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,An.delete(n),Ps(e,t.onShare)):Ps(e,t.onExit):ja(e.child,!1)),An!==null&&Zh(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Xh(e),e=e.sibling;else An!==null&&Zh(e)}function Ab(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ia(t,e.stateNode);t=Xa(t.default,t.update),e.flags&=-5,t!=="none"&&rl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Ab(e);e=e.sibling}}function Fh(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,ja(e.child,!1))}Fh(e)}e=e.sibling}}function tc(e){if(e.tag===30)e.stateNode.paired=null,ja(e.child,!1),Fh(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tc(e),e=e.sibling;else Fh(e)}function Mb(e){for(e=e.child;e!==null;)e.tag===30?ja(e.child,!1):e.subtreeFlags&33554432&&Mb(e),e=e.sibling}function b0(e,t,n,a,r,i,l){for(var c=!1;t!==null;){if(t.tag===5){var f=t.stateNode;if(i!==null&&xn<i.length){var p=i[xn],y=hm(f);(p.view||y.view)&&(c=!0);var x;if(x=(e.flags&4)===0)if(y.clip)x=!0;else{x=p.rect;var v=y.rect;x=x.y!==v.y||x.x!==v.x||x.height!==v.height||x.width!==v.width}x&&(e.flags|=4),y.abs?y=!p.abs:(p=p.rect,y=y.rect,y=p.height!==y.height||p.width!==y.width),y&&(e.flags|=32)}else e.flags|=32;e.flags&4&&mx(f,xn===0?n:n+"_"+xn,r),c&&e.flags&4||(ga===null&&(ga=[]),ga.push(f,xn===0?a:a+"_"+xn,t.memoizedProps)),xn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l?e.flags|=t.flags&32:b0(e,t.child,n,a,r,i,l)&&(c=!0));t=t.sibling}return c}function Rb(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,r=Ia(n,a),i=Xa(n.default,n.update),l;l=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;xn=0,r=b0(a,c,r,r,i,l,!1),e.flags&4&&r&&Ps(e,n.onUpdate)}else e.subtreeFlags&33554432&&Rb(e);e=e.sibling}}var Bt=!1,Xe=!1,da=!1,Lf=!1,Qv=typeof WeakSet=="function"?WeakSet:Set,Ht=null,fa=!1,Ul=!1,Hc=!1,Wh=!1;function r3(e,t,n){if(e=e.containerInfo,cm=Zs,e=g1(e),Km(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var c=0,f=-1,p=-1,y=0,x=0,v=e,S=null;t:for(;;){for(var w;v!==a||i!==0&&v.nodeType!==3||(f=c+i),v!==l||r!==0&&v.nodeType!==3||(p=c+r),v.nodeType===3&&(c+=v.nodeValue.length),(w=v.firstChild)!==null;)S=v,v=w;for(;;){if(v===e)break t;if(S===a&&++y===i&&(f=c),S===l&&++x===r&&(p=c),(w=v.nextSibling)!==null)break;v=S,S=v.parentNode}v=w}a=f===-1||p===-1?null:{start:f,end:p}}else a=null}a=a||{start:0,end:0}}else a=null;for(dm={focusedElem:e,selectionRange:a},Zs=!1,n=(n&335544064)===n,Ht=t,t=n?9270:1024;Ht!==null;){if(e=Ht,n&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)n&&Xh(a[i]);if(e.alternate===null&&e.flags&2)n&&Gv(e),Cu(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&Xh(a),Cu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&Gv(e),Cu(n);continue}}a=e.child,e.subtreeFlags&t&&a!==null?(a.return=e,Ht=a):(n&&Ab(e),Cu(n))}}An=null}function Cu(e){for(;Ht!==null;){var t=Ht,n=e,a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){n=void 0,r=a.memoizedProps,a=a.memoizedState;var i=t.stateNode;try{var l=Ai(t.type,r);n=i.getSnapshotBeforeUpdate(l,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){Je(t,t.return,c)}}break;case 3:if(r&1024){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)mm(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":mm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Ia(a.memoizedProps,a.stateNode),r=t.memoizedProps,r=Xa(r.default,r.update),r!=="none"&&rl(a,n,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(V(163))}if(a=t.sibling,a!==null){a.return=t.return,Ht=a;break}Ht=t.return}}function Db(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:ha(e,n),a&4&&Mo(5,n);break;case 1:if(ha(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(l){Je(n,n.return,l)}else{var r=Ai(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Je(n,n.return,l)}}a&64&&jb(n),a&512&&va(n,n.return);break;case 3:if(ha(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{U1(e,t)}catch(l){Je(n,n.return,l)}}break;case 27:t===null&&a&4&&Ob(n);case 26:case 5:ha(e,n),t===null&&a&4&&Gh(n),a&512&&va(n,n.return);break;case 12:ha(e,n);break;case 31:ha(e,n),a&4&&Hb(e,n);break;case 13:ha(e,n),a&4&&Lb(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=v3.bind(null,n),F3(e,n))));break;case 22:if(a=n.memoizedState!==null||Bt,!a){var i=t!==null&&t.memoizedState!==null||Xe;t=Bt,r=Xe,Bt=a,(Xe=i)&&!r?(a=2,n.subtreeFlags&8772&&(a|=1),ia(e,n,a)):ha(e,n),Bt=t,Xe=r}break;case 30:ha(e,n),a&512&&va(n,n.return);break;case 7:a&512&&va(n,n.return);default:ha(e,n)}}function Jh(e,t){for(e=e.child;e!==null;)kb(e,t),e=e.sibling}function kb(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,l=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(f){Je(e,e.return,f)}em(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Ge=!0}catch(f){Je(e,e.return,f)}break;case 18:try{var c=e.stateNode;t?oy(c,!0):oy(e.stateNode,!1)}catch(f){Je(e,e.return,f)}break;case 22:case 23:e.memoizedState===null&&Jh(e,t);break;default:Jh(e,t)}}function em(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:kb(n,a);break e;case 22:n.memoizedState===null&&em(n,a);break e;default:em(n,a)}}e=e.sibling}}function Ub(e){var t=e.alternate;t!==null&&(e.alternate=null,Ub(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&od(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mt=null,yn=!1;function na(e,t,n){for(n=n.child;n!==null;)Bb(e,t,n),n=n.sibling}function Bb(e,t,n){if(Dn&&typeof Dn.onCommitFiberUnmount=="function")try{Dn.onCommitFiberUnmount(Eo,n)}catch{}switch(n.tag){case 26:Xe||Kt(n,t),na(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Xe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Xe||Kt(n,t),Xl(n);var a=mt,r=yn;Yr(n.type)&&(mt=n.stateNode,yn=!1),na(e,t,n),Tx(n.stateNode,n.type,n.memoizedProps),mt=a,yn=r;break;case 5:Xe||Kt(n,t),Xl(n);case 6:if(n.tag===6&&Xl(n),a=mt,r=yn,mt=null,na(e,t,n),mt=a,yn=r,mt!==null)if(yn)try{(mt.nodeType===9?mt.body:mt.nodeName==="HTML"?mt.ownerDocument.body:mt).removeChild(n.stateNode),Ge=!0}catch(i){Je(n,t,i)}else try{mt.removeChild(n.stateNode),Ge=!0}catch(i){Je(n,t,i)}break;case 18:mt!==null&&(yn?(e=mt,ly(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Xs(e)):ly(mt,n.stateNode));break;case 4:a=mt,r=yn,mt=n.stateNode.containerInfo,yn=!0,na(e,t,n),mt=a,yn=r;break;case 0:case 11:case 14:case 15:Ur(2,n,t),Xe||Ur(4,n,t),na(e,t,n);break;case 1:Xe||(Kt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Nb(n,t,a)),na(e,t,n);break;case 21:na(e,t,n);break;case 22:Xe=(a=Xe)||n.memoizedState!==null,na(e,t,n),Xe=a;break;case 30:Kt(n,t),na(e,t,n);break;case 7:Xe||Kt(n,t),na(e,t,n);break;default:na(e,t,n)}}function Hb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Xs(e)}catch(n){Je(t,t.return,n)}}}function Lb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Xs(e)}catch(n){Je(t,t.return,n)}}function i3(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Qv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Qv),t;default:throw Error(V(435,e.tag))}}function Ou(e,t){var n=i3(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var r=y3.bind(null,e,a);a.then(r,r)}})}function on(e,t,n){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],l=e,c=t,f=c;e:for(;f!==null;){switch(f.tag){case 27:if(Yr(f.type)){mt=f.stateNode,yn=!1;break e}break;case 5:mt=f.stateNode,yn=!1;break e;case 3:case 4:mt=f.stateNode.containerInfo,yn=!0;break e}f=f.return}if(mt===null)throw Error(V(160));Bb(l,c,i),mt=null,yn=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)$b(t,e,n),t=t.sibling}var sa=null;function $b(e,t,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var l=a[i];l.ref.impl=l.nextImpl}on(t,e,n),un(e),r&4&&(Ur(3,e,e.return),Mo(3,e),Ur(5,e,e.return));break;case 1:on(t,e,n),un(e),r&512&&(Xe||a===null||Kt(a,a.return)),r&64&&Bt&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=sa,on(t,e,n),un(e),r&512&&(Xe||a===null||Kt(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if(Bt)e.stateNode=hx(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,r=i.ownerDocument||i;t:switch(t){case"title":a=r.getElementsByTagName("title")[0],(!a||a[Co]||a[Gt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(t),r.head.insertBefore(a,r.querySelector("head > title"))),Xt(a,t,n),a[Gt]=e,Lt(a),t=a;break e;case"link":if(i=vy("link","href",r).get(t+(n.href||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(l,1);break t}}a=r.createElement(t),Xt(a,t,n),r.head.appendChild(a);break;case"meta":if(i=vy("meta","content",r).get(t+(n.content||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(l,1);break t}}a=r.createElement(t),Xt(a,t,n),r.head.appendChild(a);break;default:throw Error(V(468,t))}a[Gt]=e,Lt(a),t=a}e.stateNode=t}else Bt||ym(i,e.type,e.stateNode);else e.stateNode=py(i,n,e.memoizedProps);else r!==n?(r===null?(t=a.stateNode,t===null||Xe||t.parentNode.removeChild(t)):r.count--,n===null?Bt||ym(i,e.type,e.stateNode):py(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Bf(e,e.memoizedProps,a.memoizedProps);break;case 27:on(t,e,n),un(e),r&512&&(Xe||a===null||Kt(a,a.return)),a!==null&&r&4&&Bf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=da,da=!1,on(t,e,n),da=i,un(e),r&512&&(Xe||a===null||Kt(a,a.return)),e.flags&32){t=e.stateNode;try{$s(t,""),Ge=!0}catch(y){Je(e,e.return,y)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,Bf(e,t,a!==null?a.memoizedProps:t)),r&1024&&(Lf=!0);break;case 6:if(on(t,e,n),un(e),r&4){if(e.stateNode===null)throw Error(V(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Ge=!0}catch(y){Je(e,e.return,y)}}break;case 3:if(Ge=!1,ic=null,i=sa,sa=vo(t.containerInfo),on(t,e,n),sa=i,un(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{Xs(t.containerInfo)}catch(y){Je(e,e.return,y)}Lf&&(Lf=!1,qb(e)),Ge=!1;break;case 4:r=da,da=Bt,a=Jp(),i=sa,sa=vo(e.stateNode.containerInfo),on(t,e,n),un(e),sa=i,Ge&&Ul&&(Hc=!0),Ge=a,da=r;break;case 12:on(t,e,n),un(e);break;case 31:on(t,e,n),un(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:on(t,e,n),un(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Sd=Rn()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:i=e.memoizedState!==null,l=a!==null&&a.memoizedState!==null;var c=Bt,f=Xe,p=da;Bt=c||i,da=p||i,Xe=f||l,on(t,e,n),Xe=f,da=p,Bt=c,un(e),r&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||a===null||l||Bt||Xe||(t=l||Xe,n=Bt,a=Xe,Bt=i||Bt,Xe=t,cr(e,2),Bt=n,Xe=a),!i&&da||Jh(e,i)),r&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:on(t,e,n),un(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:r&512&&(Xe||a===null||Kt(a,a.return)),r=Jp(),i=Ul,l=(n&335544064)===n,c=e.memoizedProps,Ul=l&&Xa(c.default,c.update)!=="none",on(t,e,n),un(e),l&&a!==null&&Ge&&(e.flags|=4),Ul=i,Ge=r;break;case 21:break;case 7:r&512&&(Xe||a===null||Kt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:on(t,e,n),un(e)}}function un(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(Cb(a)){n=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(g0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(y0(r))break;r=r.return}var l=a;if(n==null)throw Error(V(160));switch(n.tag){case 27:var c=n.stateNode,f=Hf(e);Uc(e,f,c,l);break;case 5:var p=n.stateNode;n.flags&32&&($s(p,""),n.flags&=-33);var y=Hf(e);Uc(e,y,p,l);break;case 3:case 4:var x=n.stateNode.containerInfo,v=Hf(e);Vh(e,v,x,l);break;default:throw Error(V(161))}}catch(S){Je(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function qb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;qb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Zs=!0,t.reset(),Zs=!1),e=e.sibling}}function Xi(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Yb(t,e),t=t.sibling;else Rb(t)}function Yb(e,t){var n=e.alternate;if(n===null)Qh(e,!1);else switch(e.tag){case 3:if(Wh=fa=!1,Vv(),Xi(t,e),!fa&&!Hc){if(e=ga,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var r=e[a+1];px(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wh=!0}ga=null;break;case 5:Xi(t,e);break;case 4:a=fa,fa=!1,Xi(t,e),fa&&(Hc=!0),fa=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Qh(e,!1):Xi(t,e));break;case 30:a=fa,r=Vv(),fa=!1,Xi(t,e),fa&&(e.flags|=4);var i=e.memoizedProps,l=e.stateNode;t=Ia(i,l),l=Ia(n.memoizedProps,l);var c=Xa(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,xn=0,t=b0(e,n,t,l,c,i,!0),xn!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&t?(Ps(e,e.memoizedProps.onUpdate),ga=r):r!==null&&(r.push.apply(r,ga),ga=r),fa=e.flags&32?!0:a;break;default:Xi(t,e)}}function ha(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Db(e,t.alternate,t),t=t.sibling}function cr(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:Ur(4,n,n.return),cr(n,a);break;case 1:Kt(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&Nb(n,n.return,r),cr(n,a);break;case 27:a&2&&Tx(n.stateNode,n.type,n.memoizedProps);case 5:Kt(n,n.return),n.tag!==5&&n.tag!==27||Xl(n),cr(n,a);break;case 6:Xl(n);break;case 26:Kt(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||Xe||r.parentNode.removeChild(r),cr(n,a);break;case 22:n.memoizedState===null&&cr(n,a);break;case 30:Kt(n,n.return),cr(n,a);break;case 7:Kt(n,n.return);default:cr(n,a)}e=e.sibling}}function ia(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var a=t.alternate,r=e,i=t,l=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:ia(r,i,n),Mo(4,i);break;case 1:if(ia(r,i,n),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(y){Je(a,a.return,y)}if(a=i,r=a.updateQueue,r!==null){var f=a.stateNode;try{var p=r.shared.hiddenCallbacks;if(p!==null)for(r.shared.hiddenCallbacks=null,r=0;r<p.length;r++)k1(p[r],f)}catch(y){Je(a,a.return,y)}}c&&l&64&&jb(i),va(i,i.return);break;case 27:n&2&&Ob(i);case 5:i.tag!==5&&i.tag!==27||Kv(i),ia(r,i,n),c&&a===null&&l&4&&Gh(i),va(i,i.return);break;case 6:Kv(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||Bt||ym(vo(f.ownerDocument),i.type,f),ia(r,i,n),c&&a===null&&l&4&&Gh(i),va(i,i.return);break;case 12:ia(r,i,n);break;case 31:ia(r,i,n),c&&l&4&&Hb(r,i);break;case 13:ia(r,i,n),c&&l&4&&Lb(r,i);break;case 22:i.memoizedState===null&&ia(r,i,n),va(i,i.return);break;case 30:ia(r,i,n),va(i,i.return);break;case 7:va(i,i.return);default:ia(r,i,n)}t=t.sibling}}function x0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&_o(n))}function S0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&_o(e))}function Yn(e,t,n,a){var r=(n&335544064)===n;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)Pb(e,t,n,a),t=t.sibling;else r&&Mb(t)}function Pb(e,t,n,a){var r=(n&335544064)===n;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&tc(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:Yn(e,t,n,a),i&2048&&Mo(9,t);break;case 1:Yn(e,t,n,a);break;case 3:Yn(e,t,n,a),r&&Wh&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&_o(i)));break;case 12:if(i&2048){Yn(e,t,n,a),i=t.stateNode;try{var l=t.memoizedProps,c=l.id,f=l.onPostCommit;typeof f=="function"&&f(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(p){Je(t,t.return,p)}}else Yn(e,t,n,a);break;case 31:Yn(e,t,n,a);break;case 13:Yn(e,t,n,a);break;case 23:break;case 22:l=t.stateNode,c=t.alternate,t.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&tc(c),l._visibility&2?Yn(e,t,n,a):Fl(e,t)):(r&&c!==null&&c.memoizedState!==null&&tc(t),l._visibility&2?Yn(e,t,n,a):(l._visibility|=2,rs(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),i&2048&&x0(c,t);break;case 24:Yn(e,t,n,a),i&2048&&S0(t.alternate,t);break;case 30:r&&(i=t.alternate,i!==null&&(ja(i.child,!0),ja(t.child,!0))),Yn(e,t,n,a);break;default:Yn(e,t,n,a)}}function rs(e,t,n,a,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,l=t,c=n,f=a,p=l.flags;switch(l.tag){case 0:case 11:case 15:rs(i,l,c,f,r),Mo(8,l);break;case 23:break;case 22:var y=l.stateNode;l.memoizedState!==null?y._visibility&2?rs(i,l,c,f,r):Fl(i,l):(y._visibility|=2,rs(i,l,c,f,r)),r&&p&2048&&x0(l.alternate,l);break;case 24:rs(i,l,c,f,r),r&&p&2048&&S0(l.alternate,l);break;default:rs(i,l,c,f,r)}t=t.sibling}}function Fl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,r=a.flags;switch(a.tag){case 22:Fl(n,a),r&2048&&x0(a.alternate,a);break;case 24:Fl(n,a),r&2048&&S0(a.alternate,a);break;default:Fl(n,a)}t=t.sibling}}var di=8192;function ai(e,t,n){if(e.subtreeFlags&di)for(e=e.child;e!==null;)Ib(e,t,n),e=e.sibling}function Ib(e,t,n){switch(e.tag){case 26:ai(e,t,n),e.flags&di&&(e.memoizedState!==null?dz(n,sa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&gy(n,e)));break;case 5:ai(e,t,n),e.flags&di&&(e=e.stateNode,(t&335544128)===t&&gy(n,e));break;case 3:case 4:var a=sa;sa=vo(e.stateNode.containerInfo),ai(e,t,n),sa=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=di,di=16777216,ai(e,t,n),di=a):ai(e,t,n));break;case 30:if(e.flags&di&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,An===null&&(An=new Map),An.set(a,r)}ai(e,t,n);break;default:ai(e,t,n)}}function Kb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function zl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Ht=a,Vb(a,e)}Kb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Gb(e),e=e.sibling}function Gb(e){switch(e.tag){case 0:case 11:case 15:zl(e),e.flags&2048&&Ur(9,e,e.return);break;case 3:zl(e);break;case 12:zl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,nc(e)):zl(e);break;default:zl(e)}}function nc(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Ht=a,Vb(a,e)}Kb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ur(8,t,t.return),nc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,nc(t));break;default:nc(t)}e=e.sibling}}function Vb(e,t){for(;Ht!==null;){var n=Ht;switch(n.tag){case 0:case 11:case 15:Ur(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:_o(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Ht=a;else e:for(n=e;Ht!==null;){a=Ht;var r=a.sibling,i=a.return;if(Ub(a),a===n){Ht=null;break e}if(r!==null){r.return=i,Ht=r;break e}Ht=i}}}var s3={getCacheForType:function(e){var t=Vt(jt),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Vt(jt).controller.signal}},l3=typeof WeakMap=="function"?WeakMap:Map,Ve=0,at=null,He=null,$e=0,Fe=0,Cn=null,gr=!1,il=!1,w0=!1,Qa=0,xt=0,Br=0,Si=0,Lc=0,Mn=0,Ys=0,Wl=null,bn=null,tm=!1,Sd=0,Qb=0,$c=1/0,qc=null,Or=null,gt=0,oa=null,Mi=null,Ea=0,nm=0,am=null,Zb=null,_s=null,As=null,Ms=null,Jl=0,ac=null;function Un(){return Ve&2&&$e!==0?$e&-$e:Oe.T!==null?z0():Jg()}function Xb(){if(Mn===0)if(!($e&536870912)||Ue){var e=gu;gu<<=1,!(gu&3932160)&&(gu=262144),Mn=e}else Mn=536870912;return e=Wt.current,e!==null&&(e.flags|=32),Mn}function Ps(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=vx(Ia(e.memoizedProps,n))),As===null&&(As=[]),As.push(t.bind(null,a))}}function wn(e,t,n){(e===at&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)&&(Is(e,0),br(e,$e,Mn,!1)),No(e,n),(!(Ve&2)||e!==at)&&(e===at&&(!(Ve&2)&&(Si|=n),xt===4&&br(e,$e,Mn,!1)),Ca(e))}function Fb(e,t,n){if(Ve&6)throw Error(V(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||jo(e,t),r=a?c3(e,t):$f(e,t,!0),i=a;do{if(r===0){il&&!a&&br(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!o3(n)){r=$f(e,t,!1),i=!1;continue}if(r===2){if(i=t,e.errorRecoveryDisabledLanes&i)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){t=l;e:{var c=e;r=Wl;var f=c.current.memoizedState.isDehydrated;if(f&&(Is(c,l).flags|=256),l=$f(c,l,!1),l!==2&&l!==6){if(w0&&!f){c.errorRecoveryDisabledLanes|=i,Si|=i,r=4;break e}i=bn,bn=r,i!==null&&(bn===null?bn=i:bn.push.apply(bn,i))}r=l}if(i=!1,r!==2)continue}}if(r===1){Is(e,0),br(e,t,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(V(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:br(a,t,Mn,!gr);break e;case 2:bn=null;break;case 3:case 5:break;default:throw Error(V(329))}if((t&62914560)===t&&(r=Sd+300-Rn(),10<r)){if(br(a,t,Mn,!gr),ld(a,0,!0)!==0)break e;Ea=t,a.timeoutHandle=j0(Zv.bind(null,a,n,bn,qc,tm,t,Mn,Si,Ys,gr,i,"Throttled",-0,0),r);break e}Zv(a,n,bn,qc,tm,t,Mn,Si,Ys,gr,i,null,-0,0)}}break}while(!0);Ca(e)}function Zv(e,t,n,a,r,i,l,c,f,p,y,x,v,S){e.timeoutHandle=-1;var w=t.subtreeFlags,N=(i&335544064)===i;if(x=null,(N||w&8192||(w&16785408)===16785408)&&(x={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sa},An=null,Ib(t,i,x),N&&(w=x,N=e.containerInfo,N=(N.nodeType===9?N:N.ownerDocument).__reactViewTransition,N!=null&&(w.count++,w.waitingForViewTransition=!0,w=yo.bind(w),N.finished.then(w,w))),w=(i&62914560)===i?Sd-Rn():(i&4194048)===i?Qb-Rn():0,w=fz(x,w),w!==null)){Ea=i,e.cancelPendingCommit=w(Fv.bind(null,e,t,i,n,a,r,l,c,f,p,y,x,null,v,S)),br(e,i,l,!p);return}Fv(e,t,i,n,a,r,l,c,f,p,y,x)}function o3(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var r=n[a],i=r.getSnapshot;r=r.value;try{if(!Bn(i(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function br(e,t,n,a){t=Qg(e,t),t&=~Lc,t&=~Si,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var r=t;0<r;){var i=31-kn(r),l=1<<i;a[i]=-1,r&=~l}n!==0&&Xg(e,n,t)}function wd(){return Ve&6?!0:(Ro(0),!1)}function T0(){if(He!==null){if(Fe===0)var e=He.return;else e=He,Ha=qi=null,s0(e),Ns=null,uo=0,e=He;for(;e!==null;)Eb(e.alternate,e),e=e.return;He=null}}function Is(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,M3(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ea=0,T0(),at=e,He=n=$a(e.current,null),$e=t,Fe=0,Cn=null,gr=!1,il=jo(e,t),w0=!1,Ys=Mn=Lc=Si=Br=xt=0,bn=Wl=null,tm=!1,Qa=Qg(e,t),fd(),n}function Wb(e,t){Re=null,Oe.H=Rc,t===al||t===pd?(t=wv(),Fe=3):t===Wm?(t=wv(),Fe=4):Fe=t===m0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Cn=t,He===null&&(xt=1,Dc(e,Zn(t,e.current)))}function Jb(){var e=Wt.current;return e===null?!0:($e&4194048)===$e?nn===null:($e&62914560)===$e||$e&536870912?e===nn:!1}function ex(){var e=Oe.H;return Oe.H=Rc,e===null?Rc:e}function tx(){var e=Oe.A;return Oe.A=s3,e}function Yc(){xt=4,gr||($e&4194048)!==$e&&Wt.current!==null||(il=!0),!(Br&134217727)&&!(Si&134217727)||at===null||br(at,$e,Mn,!1)}function $f(e,t,n){var a=Ve;Ve|=2;var r=ex(),i=tx();(at!==e||$e!==t)&&(qc=null,Is(e,t)),t=!1;var l=xt;e:do try{if(Fe!==0&&He!==null){var c=He,f=Cn;switch(Fe){case 8:T0(),l=6;break e;case 3:case 2:case 9:case 6:Wt.current===null&&(t=!0);var p=Fe;if(Fe=0,Cn=null,gs(e,c,f,p),n&&il){l=0;break e}break;default:p=Fe,Fe=0,Cn=null,gs(e,c,f,p)}}u3(),l=xt;break}catch(y){Wb(e,y)}while(!0);return t&&e.shellSuspendCounter++,Ha=qi=null,Ve=a,Oe.H=r,Oe.A=i,He===null&&(at=null,$e=0,fd()),l}function u3(){for(;He!==null;)nx(He)}function c3(e,t){var n=Ve;Ve|=2;var a=ex(),r=tx();at!==e||$e!==t?(qc=null,$c=Rn()+500,Is(e,t)):il=jo(e,t);e:do try{if(Fe!==0&&He!==null){t=He;var i=Cn;t:switch(Fe){case 1:Fe=0,Cn=null,gs(e,t,i,1);break;case 2:case 9:if(Sv(i)){Fe=0,Cn=null,Xv(t);break}t=function(){Fe!==2&&Fe!==9||at!==e||(Fe=7),Ca(e)},i.then(t,t);break e;case 3:Fe=7;break e;case 4:Fe=5;break e;case 7:Sv(i)?(Fe=0,Cn=null,Xv(t)):(Fe=0,Cn=null,gs(e,t,i,7));break;case 5:var l=null;switch(He.tag){case 26:l=He.memoizedState;case 5:case 27:var c=He;if(l?jx(l):c.stateNode.complete){Fe=0,Cn=null;var f=c.sibling;if(f!==null)He=f;else{var p=c.return;p!==null?(He=p,Td(p)):He=null}break t}}Fe=0,Cn=null,gs(e,t,i,5);break;case 6:Fe=0,Cn=null,gs(e,t,i,6);break;case 8:T0(),xt=6;break e;default:throw Error(V(462))}}d3();break}catch(y){Wb(e,y)}while(!0);return Ha=qi=null,Oe.H=a,Oe.A=r,Ve=n,He!==null?0:(at=null,$e=0,fd(),xt)}function d3(){for(;He!==null&&!Cw();)nx(He)}function nx(e){var t=zb(e.alternate,e,Qa);e.memoizedProps=e.pendingProps,t===null?Td(e):He=t}function Xv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Hv(n,t,t.pendingProps,t.type,void 0,$e);break;case 11:t=Hv(n,t,t.pendingProps,t.type.render,t.ref,$e);break;case 5:s0(t);var a=t;a===$t&&(Ue?(jc(a),a.tag===5&&a.stateNode!=null&&(ot=a.stateNode)):(jc(a),Ue=!0));default:Eb(n,t),t=He=j1(t,Qa),t=zb(n,t,Qa)}e.memoizedProps=e.pendingProps,t===null?Td(e):He=t}function gs(e,t,n,a){Ha=qi=null,s0(t),Ns=null,uo=0;var r=t.return;try{if(WT(e,r,t,n,$e)){xt=1,Dc(e,Zn(n,e.current)),He=null;return}}catch(i){if(r!==null)throw He=r,i;xt=1,Dc(e,Zn(n,e.current)),He=null;return}t.flags&32768?(Ue||a===1?e=!0:il||$e&536870912?e=!1:(gr=e=!0,(a===2||a===9||a===3||a===6)&&(a=Wt.current,a!==null&&a.tag===13&&(a.flags|=16384))),ax(t,e)):Td(t)}function Td(e){var t=e;do{if(t.flags&32768){ax(t,gr);return}e=t.return;var n=n3(t.alternate,t,Qa);if(n!==null){He=n;return}if(t=t.sibling,t!==null){He=t;return}He=t=e}while(t!==null);xt===0&&(xt=5)}function ax(e,t){do{var n=a3(e.alternate,e);if(n!==null){n.flags&=32767,He=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){He=e;return}He=e=n}while(e!==null);xt=6,He=null}function Fv(e,t,n,a,r,i,l,c,f,p,y,x){e.cancelPendingCommit=null;do zd();while(gt!==0);if(Ve&6)throw Error(V(327));if(t!==null){if(t===e.current)throw Error(V(177));e===at&&(He=at=null,$e=0),Mi=t,oa=e,Ea=n,am=r,Zb=a,f3(e,t,n,l,c,f,x)}}function f3(e,t,n,a,r,i,l){var c=t.lanes|t.childLanes;if(nm=c,c|=Gm,Hw(e,n,c,a,r,i),As=null,(n&335544064)===n?(Ms=$T(e),a=10262):(Ms=null,a=10256),t.subtreeFlags&a||t.flags&a?(e.callbackNode=null,e.callbackPriority=0,g3(Sc,function(){return lm(),null})):(e.callbackNode=null,e.callbackPriority=0),Bc=!1,a=(t.flags&13878)!==0,t.subtreeFlags&13878||a){a=Oe.T,Oe.T=null,r=Qe.p,Qe.p=2,i=Ve,Ve|=4;try{r3(e,t,n)}finally{Ve=i,Qe.p=r,Oe.T=a}}gt=1,Bc?_s=H3(l,e.containerInfo,Ms,rm,im,m3,sm,lm,h3):(rm(),im(),sm())}function h3(e){if(gt!==0){var t=oa.onRecoverableError;t(e,{componentStack:null})}}function m3(){gt===3&&(gt=0,Yb(Mi,oa),gt=4)}function rm(){if(gt===1){gt=0;var e=oa,t=Mi,n=Ea,a=(t.flags&13878)!==0;if(t.subtreeFlags&13878||a){a=Oe.T,Oe.T=null;var r=Qe.p;Qe.p=2;var i=Ve;Ve|=4;try{Ul=Hc=!1,$b(t,e,n),n=dm;var l=g1(e.containerInfo),c=n.focusedElem,f=n.selectionRange;if(l!==c&&c&&c.ownerDocument&&y1(c.ownerDocument.documentElement,c)){if(f!==null&&Km(c)){var p=f.start,y=f.end;if(y===void 0&&(y=p),"selectionStart"in c)c.selectionStart=p,c.selectionEnd=Math.min(y,c.value.length);else{var x=c.ownerDocument||document,v=x&&x.defaultView||window;if(v.getSelection){var S=v.getSelection(),w=c.textContent.length,N=Math.min(f.start,w),R=f.end===void 0?N:Math.min(f.end,w);!S.extend&&N>R&&(l=R,R=N,N=l);var E=hv(c,N),j=hv(c,R);if(E&&j&&(S.rangeCount!==1||S.anchorNode!==E.node||S.anchorOffset!==E.offset||S.focusNode!==j.node||S.focusOffset!==j.offset)){var M=x.createRange();M.setStart(E.node,E.offset),S.removeAllRanges(),N>R?(S.addRange(M),S.extend(j.node,j.offset)):(M.setEnd(j.node,j.offset),S.addRange(M))}}}}for(x=[],S=c;S=S.parentNode;)S.nodeType===1&&x.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<x.length;c++){var _=x[c];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}Zs=!!cm,dm=cm=null}finally{Ve=i,Qe.p=r,Oe.T=a}}e.current=t,gt=2}}function im(){if(gt===2){gt=0;var e=oa,t=Mi,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Oe.T,Oe.T=null;var a=Qe.p;Qe.p=2;var r=Ve;Ve|=4;try{Db(e,t.alternate,t)}finally{Ve=r,Qe.p=a,Oe.T=n}}gt=3}}function sm(){if(gt===4||gt===3){gt=0;var e=_s;_s=null,Ow();var t=oa,n=Mi,a=Ea,r=Zb,i=(a&335544064)===a?10262:10256;if(n.subtreeFlags&i||n.flags&i?gt=5:(gt=0,Mi=oa=null,rx(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Or=null),Lm(a),n=n.stateNode,Dn&&typeof Dn.onCommitFiberRoot=="function")try{Dn.onCommitFiberRoot(Eo,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=Oe.T,i=Qe.p,Qe.p=2,Oe.T=null;try{for(var l=t.onRecoverableError,c=0;c<r.length;c++){var f=r[c];l(f.value,{componentStack:f.stack})}}finally{Oe.T=n,Qe.p=i}}if(r=As,l=Ms,Ms=null,r!==null&&(As=null,l===null&&(l=[]),e!==null))for(f=0;f<r.length;f++)n=(0,r[f])(l),n!==void 0&&e.finished.finally(n);Ea&3&&zd(),Ca(t),i=t.pendingLanes,a&261930&&i&42?t===ac?Jl++:(Jl=0,ac=t):(Jl=0,ac=null),Ro(0)}}function rx(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,_o(t)))}function zd(){return _s!==null&&(_s.skipTransition(),_s=null),rm(),im(),sm(),lm()}function lm(){if(gt!==5)return!1;var e=oa,t=nm;nm=0;var n=Lm(Ea),a=Oe.T,r=Qe.p;try{Qe.p=32>n?32:n,Oe.T=null,n=am,am=null;var i=oa,l=Ea;if(gt=0,Mi=oa=null,Ea=0,Ve&6)throw Error(V(331));var c=Ve;if(Ve|=4,Gb(i.current),Pb(i,i.current,l,n),Ve=c,Ro(0,!1),Dn&&typeof Dn.onPostCommitFiberRoot=="function")try{Dn.onPostCommitFiberRoot(Eo,i)}catch{}return!0}finally{Qe.p=r,Oe.T=a,rx(e,t)}}function Wv(e,t,n){t=Zn(n,t),t=$h(e.stateNode,t,2),e=jr(e,t,2),e!==null&&(No(e,2),Ca(e))}function Je(e,t,n){if(e.tag===3)Wv(e,e,n);else for(;t!==null;){if(t.tag===3){Wv(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Or===null||!Or.has(a))){e=Zn(n,e),n=bb(2),a=jr(t,n,2),a!==null&&(xb(n,a,t,e),No(a,2),Ca(a));break}}t=t.return}}function qf(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new l3;var r=new Set;a.set(t,r)}else r=a.get(t),r===void 0&&(r=new Set,a.set(t,r));r.has(n)||(w0=!0,r.add(n),e=p3.bind(null,e,t,n),t.then(e,e))}function p3(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,at===e&&($e&n)===n&&(xt===4||xt===3&&($e&62914560)===$e&&300>Rn()-Sd?Ve&2?Lc|=n:Is(e,0):Lc|=n,Ys===$e&&(Ys=0)),Ca(e)}function ix(e,t){t===0&&(t=Zg()),e=$i(e,t),e!==null&&(No(e,t),Ca(e))}function v3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ix(e,n)}function y3(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(V(314))}a!==null&&a.delete(t),ix(e,n)}function g3(e,t){return Bm(e,t)}var Ks=null,is=null,om=!1,Pc=!1,Yf=!1,xr=0;function Ca(e){e!==is&&e.next===null&&(is===null?Ks=is=e:is=is.next=e),Pc=!0,om||(om=!0,x3())}function Ro(e,t){if(!Yf&&Pc){Yf=!0;do for(var n=!1,a=Ks;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var l=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-kn(42|e)+1)-1,i&=r&~(l&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Jv(a,i))}else i=$e,i=ld(a,a===at?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||jo(a,i)||(n=!0,Jv(a,i));a=a.next}while(n);Yf=!1}}function b3(){sx()}function sx(){Pc=om=!1;var e=0;xr!==0&&A3()&&(e=xr);for(var t=Rn(),n=null,a=Ks;a!==null;){var r=a.next,i=lx(a,t);i===0?(a.next=null,n===null?Ks=r:n.next=r,r===null&&(is=n)):(n=a,(e!==0||i&3)&&(Pc=!0)),a=r}gt!==0&&gt!==5||Ro(e),xr!==0&&(xr=0)}function lx(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var l=31-kn(i),c=1<<l,f=r[l];f===-1?(!(c&n)||c&a)&&(r[l]=Bw(c,t)):f<=t&&(e.expiredLanes|=c),i&=~c}if(t=at,n=$e,n=ld(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(Fe===2||Fe===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&bf(a),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||jo(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&bf(a),Lm(n)){case 2:case 8:n=Gg;break;case 32:n=Sc;break;case 268435456:n=Vg;break;default:n=Sc}return a=ox.bind(null,e),n=Bm(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&bf(a),e.callbackPriority=2,e.callbackNode=null,2}function ox(e,t){if(gt!==0&&gt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(zd()&&e.callbackNode!==n)return null;var a=$e;return a=ld(e,e===at?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(Fb(e,a,t),lx(e,Rn()),e.callbackNode!=null&&e.callbackNode===n?ox.bind(null,e):null)}function Jv(e,t){if(zd())return null;Fb(e,t,!0)}function x3(){R3(function(){Ve&6?Bm(Kg,b3):sx()})}function z0(){if(xr===0){var e=Ci;e===0&&(e=yu,yu<<=1,!(yu&261888)&&(yu=256)),xr=e}return xr}function ey(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ku(e)}function S3(e,t,n,a,r){if(t==="submit"&&n&&n.stateNode===r){var i=ey((r[zn]||null).action),l=a.submitter;l&&(t=(t=l[zn]||null)?ey(t.formAction):l.getAttribute("formAction"),t!==null&&(i=t,l=null));var c=new ud("action","action",null,a,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(xr!==0){var f=new FormData(r,l);Hh(n,{pending:!0,data:f,method:r.method,action:i},null,f)}}else typeof i=="function"&&(c.preventDefault(),f=new FormData(r,l),Hh(n,{pending:!0,data:f,method:r.method,action:i},i,f))},currentTarget:r}]})}}for(var Pf=0;Pf<Nh.length;Pf++){var If=Nh[Pf],w3=If.toLowerCase(),T3=If[0].toUpperCase()+If.slice(1);ua(w3,"on"+T3)}ua(x1,"onAnimationEnd");ua(S1,"onAnimationIteration");ua(w1,"onAnimationStart");ua("dblclick","onDoubleClick");ua("focusin","onFocus");ua("focusout","onBlur");ua(MT,"onTransitionRun");ua(RT,"onTransitionStart");ua(DT,"onTransitionCancel");ua(T1,"onTransitionEnd");Ls("onMouseEnter",["mouseout","mouseover"]);Ls("onMouseLeave",["mouseout","mouseover"]);Ls("onPointerEnter",["pointerout","pointerover"]);Ls("onPointerLeave",["pointerout","pointerover"]);Hi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Hi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Hi("onBeforeInput",["compositionend","keypress","textInput","paste"]);Hi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Hi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Hi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),z3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function ux(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],r=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var l=a.length-1;0<=l;l--){var c=a[l],f=c.instance,p=c.currentTarget;if(c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=p;try{i(r)}catch(y){Tc(y)}r.currentTarget=null,i=f}else for(l=0;l<a.length;l++){if(c=a[l],f=c.instance,p=c.currentTarget,c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=p;try{i(r)}catch(y){Tc(y)}r.currentTarget=null,i=f}}}}function Be(e,t){var n=t[Zp];n===void 0&&(n=t[Zp]=new Set);var a=e+"__bubble";n.has(a)||(cx(t,e,2,!1),n.add(a))}function Kf(e,t,n){var a=0;t&&(a|=4),cx(n,e,a,t)}var _u="_reactListening"+Math.random().toString(36).slice(2);function E0(e){if(!e[_u]){e[_u]=!0,t1.forEach(function(n){n!=="selectionchange"&&(z3.has(n)||Kf(n,!1,e),Kf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[_u]||(t[_u]=!0,Kf("selectionchange",!1,t))}}function cx(e,t,n,a){switch(Rx(t)){case 2:var r=vz;break;case 8:r=yz;break;default:r=M0}n=r.bind(null,t,n,e),r=void 0,!Th||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Gf(e,t,n,a,r){var i=a;if(!(t&1)&&!(t&2)&&a!==null)e:for(;;){if(a===null)return;var l=a.tag;if(l===3||l===4){var c=a.stateNode.containerInfo;if(c===r)break;if(l===4)for(l=a.return;l!==null;){var f=l.tag;if((f===3||f===4)&&l.stateNode.containerInfo===r)return;l=l.return}for(;c!==null;){if(l=fi(c),l===null)return;if(f=l.tag,f===5||f===6||f===26||f===27){a=i=l;continue e}c=c.parentNode}}a=a.return}u1(function(){var p=i,y=qm(n),x=[];e:{var v=z1.get(e);if(v!==void 0){var S=ud,w=e;switch(e){case"keypress":if(Vu(n)===0)break e;case"keydown":case"keyup":S=oT;break;case"focusin":w="focus",S=Ef;break;case"focusout":w="blur",S=Ef;break;case"beforeblur":case"afterblur":S=Ef;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=av;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=Xw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=hT;break;case x1:case S1:case w1:S=Jw;break;case T1:S=pT;break;case"scroll":case"scrollend":S=Qw;break;case"wheel":S=yT;break;case"copy":case"cut":case"paste":S=tT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=iv;break;case"submit":S=dT;break;case"toggle":case"beforetoggle":S=bT}var N=(t&4)!==0,R=!N&&(e==="scroll"||e==="scrollend"),E=N?v!==null?v+"Capture":null:v;N=[];for(var j=p,M;j!==null;){var _=j;if(M=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||M===null||E===null||(_=ro(j,E),_!=null&&N.push(mo(j,_,M))),R)break;j=j.return}0<N.length&&(v=new S(v,w,null,n,y),x.push({event:v,listeners:N}))}}if(!(t&7)){e:{if(S=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",S&&n!==wh&&(w=n.relatedTarget||n.fromElement)&&(fi(w)||w[tl]))break e;(v||S)&&(w=y.window===y?y:(S=y.ownerDocument)?S.defaultView||S.parentWindow:window,v?(S=n.relatedTarget||n.toElement,v=p,S=S?fi(S):null,S!==null&&(R=zo(S),N=S.tag,S!==R||N!==5&&N!==27&&N!==6)&&(S=null)):(v=null,S=p),v!==S&&(N=av,_="onMouseLeave",E="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(N=iv,_="onPointerLeave",E="onPointerEnter",j="pointer"),R=v==null?w:Dl(v),M=S==null?w:Dl(S),w=new N(_,j+"leave",v,n,y),w.target=R,w.relatedTarget=M,_=null,fi(y)===p&&(N=new N(E,j+"enter",S,n,y),N.target=M,N.relatedTarget=R,_=N),R=_,N=v&&S?ch(v,S,E3):null,v!==null&&ty(x,w,v,N,!1),S!==null&&R!==null&&ty(x,R,S,N,!0)))}e:{if(v=p?Dl(p):window,S=v.nodeName&&v.nodeName.toLowerCase(),S==="select"||S==="input"&&v.type==="file")var q=uv;else if(ov(v))if(p1)q=OT;else{q=NT;var G=jT}else S=v.nodeName,!S||S.toLowerCase()!=="input"||v.type!=="checkbox"&&v.type!=="radio"?p&&$m(p.elementType)&&(q=uv):q=CT;if(q&&(q=q(e,p))){m1(x,q,n,y);break e}G&&G(e,v,p)}switch(G=p?Dl(p):window,e){case"focusin":(ov(G)||G.contentEditable==="true")&&(fs=G,Eh=p,Pl=null);break;case"focusout":Pl=Eh=fs=null;break;case"mousedown":jh=!0;break;case"contextmenu":case"mouseup":case"dragend":jh=!1,mv(x,n,y);break;case"selectionchange":if(AT)break;case"keydown":case"keyup":mv(x,n,y)}var F;if(Im)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else ds?f1(e,n)&&(ee="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ee="onCompositionStart");ee&&(d1&&n.locale!=="ko"&&(ds||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&ds&&(F=c1()):(vr=y,Ym="value"in vr?vr.value:vr.textContent,ds=!0)),G=Ic(p,ee),0<G.length&&(ee=new rv(ee,e,null,n,y),x.push({event:ee,listeners:G}),F?ee.data=F:(F=h1(n),F!==null&&(ee.data=F)))),(F=ST?wT(e,n):TT(e,n))&&(ee=Ic(p,"onBeforeInput"),0<ee.length&&(G=new rv("onBeforeInput","beforeinput",null,n,y),x.push({event:G,listeners:ee}),G.data=F)),S3(x,e,p,n,y)}ux(x,t)})}function mo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ic(e,t){for(var n=t+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=ro(e,n),r!=null&&a.unshift(mo(e,r,i)),r=ro(e,t),r!=null&&a.push(mo(e,r,i))),e.tag===3)return a;e=e.return}return[]}function E3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function ty(e,t,n,a,r){for(var i=t._reactName,l=[];n!==null&&n!==a;){var c=n,f=c.alternate,p=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||p===null||(f=p,r?(p=ro(n,i),p!=null&&l.unshift(mo(n,p,f))):r||(p=ro(n,i),p!=null&&l.push(mo(n,p,f)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var j3=/\r\n?/g,N3=/\u0000|\uFFFD/g;function ny(e){return(typeof e=="string"?e:""+e).replace(j3,`
`).replace(N3,"")}function dx(e,t){return t=ny(t),ny(e)===t}function We(e,t,n,a,r,i){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||$s(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&$s(e,""+a);else return;break;case"className":xu(e,"class",a);break;case"tabIndex":xu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":xu(e,n,a);break;case"style":o1(e,a,i);return;case"data":if(t!=="object"){xu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ku(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&We(e,t,"name",r.name,r,null),We(e,t,"formEncType",r.formEncType,r,null),We(e,t,"formMethod",r.formMethod,r,null),We(e,t,"formTarget",r.formTarget,r,null)):(We(e,t,"encType",r.encType,r,null),We(e,t,"method",r.method,r,null),We(e,t,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Ku(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=Sa);return;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Ku(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":Be("beforetoggle",e),Be("toggle",e),Iu(e,"popover",a);break;case"xlinkActuate":Ra(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Ra(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Ra(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Ra(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Ra(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Ra(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Ra(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Iu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Gw.get(n)||n,Iu(e,n,a);else return}Ge=!0}function um(e,t,n,a,r,i){switch(n){case"style":o1(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(V(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(V(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")$s(e,a);else if(typeof a=="number"||typeof a=="bigint")$s(e,""+a);else return;break;case"onScroll":a!=null&&Be("scroll",e);return;case"onScrollEnd":a!=null&&Be("scrollend",e);return;case"onClick":a!=null&&(e.onclick=Sa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!n1.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),i=n.slice(2,r?n.length-7:void 0),t=e[zn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,r),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,a,r);break e}Ge=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Iu(e,n,a)}return}Ge=!0}function Xt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Be("error",e),Be("load",e);var a=!1,r=!1,i;for(i in n)if(n.hasOwnProperty(i)){var l=n[i];if(l!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(V(137,t));default:We(e,t,i,l,n,null)}}r&&We(e,t,"srcSet",n.srcSet,n,null),a&&We(e,t,"src",n.src,n,null);return;case"input":Be("invalid",e);var c=i=l=r=null,f=null,p=null;for(a in n)if(n.hasOwnProperty(a)){var y=n[a];if(y!=null)switch(a){case"name":r=y;break;case"type":l=y;break;case"checked":f=y;break;case"defaultChecked":p=y;break;case"value":i=y;break;case"defaultValue":c=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(V(137,t));break;default:We(e,t,a,y,n,null)}}i1(e,i,c,f,p,l,r,!1);return;case"select":Be("invalid",e),a=l=i=null;for(r in n)if(n.hasOwnProperty(r)&&(c=n[r],c!=null))switch(r){case"value":i=c;break;case"defaultValue":l=c;break;case"multiple":a=c;default:We(e,t,r,c,n,null)}t=i,n=l,e.multiple=!!a,t!=null?zs(e,!!a,t,!1):n!=null&&zs(e,!!a,n,!0);return;case"textarea":Be("invalid",e),i=r=a=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":a=c;break;case"defaultValue":r=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(V(91));break;default:We(e,t,l,c,n,null)}l1(e,a,r,i);return;case"option":for(f in n)if(n.hasOwnProperty(f)&&(a=n[f],a!=null))switch(f){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:We(e,t,f,a,n,null)}return;case"dialog":Be("beforetoggle",e),Be("toggle",e),Be("cancel",e),Be("close",e);break;case"iframe":case"object":Be("load",e);break;case"video":case"audio":for(a=0;a<ho.length;a++)Be(ho[a],e);break;case"image":Be("error",e),Be("load",e);break;case"details":Be("toggle",e);break;case"embed":case"source":case"link":Be("error",e),Be("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(p in n)if(n.hasOwnProperty(p)&&(a=n[p],a!=null))switch(p){case"children":case"dangerouslySetInnerHTML":throw Error(V(137,t));default:We(e,t,p,a,n,null)}return;default:if($m(t)){for(y in n)n.hasOwnProperty(y)&&(a=n[y],a!==void 0&&um(e,t,y,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&We(e,t,c,a,n,null))}var C3={};function O3(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,l=null,c=null,f=null,p=null,y=null;for(S in n){var x=n[S];if(n.hasOwnProperty(S)&&x!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":f=x;default:a.hasOwnProperty(S)||We(e,t,S,null,a,x)}}for(var v in a){var S=a[v];if(x=n[v],a.hasOwnProperty(v)&&(S!=null||x!=null))switch(v){case"type":S!==x&&(Ge=!0),i=S;break;case"name":S!==x&&(Ge=!0),r=S;break;case"checked":S!==x&&(Ge=!0),p=S;break;case"defaultChecked":S!==x&&(Ge=!0),y=S;break;case"value":S!==x&&(Ge=!0),l=S;break;case"defaultValue":S!==x&&(Ge=!0),c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(V(137,t));break;default:S!==x&&We(e,t,v,S,a,x)}}Sh(e,l,c,f,p,y,i,r);return;case"select":S=l=c=v=null;for(i in n)if(f=n[i],n.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":S=f;default:a.hasOwnProperty(i)||We(e,t,i,null,a,f)}for(r in a)if(i=a[r],f=n[r],a.hasOwnProperty(r)&&(i!=null||f!=null))switch(r){case"value":i!==f&&(Ge=!0),v=i;break;case"defaultValue":i!==f&&(Ge=!0),c=i;break;case"multiple":i!==f&&(Ge=!0),l=i;default:i!==f&&We(e,t,r,i,a,f)}t=c,n=l,a=S,v!=null?zs(e,!!n,v,!1):!!a!=!!n&&(t!=null?zs(e,!!n,t,!0):zs(e,!!n,n?[]:"",!1));return;case"textarea":S=v=null;for(c in n)if(r=n[c],n.hasOwnProperty(c)&&r!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:We(e,t,c,null,a,r)}for(l in a)if(r=a[l],i=n[l],a.hasOwnProperty(l)&&(r!=null||i!=null))switch(l){case"value":r!==i&&(Ge=!0),v=r;break;case"defaultValue":r!==i&&(Ge=!0),S=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(V(91));break;default:r!==i&&We(e,t,l,r,a,i)}s1(e,v,S);return;case"option":for(var w in n)if(v=n[w],n.hasOwnProperty(w)&&v!=null&&!a.hasOwnProperty(w))switch(w){case"selected":e.selected=!1;break;default:We(e,t,w,null,a,v)}for(f in a)if(v=a[f],S=n[f],a.hasOwnProperty(f)&&v!==S&&(v!=null||S!=null))switch(f){case"selected":v!==S&&(Ge=!0),e.selected=v&&typeof v!="function"&&typeof v!="symbol";break;default:We(e,t,f,v,a,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var N in n)v=n[N],n.hasOwnProperty(N)&&v!=null&&!a.hasOwnProperty(N)&&We(e,t,N,null,a,v);for(p in a)if(v=a[p],S=n[p],a.hasOwnProperty(p)&&v!==S&&(v!=null||S!=null))switch(p){case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(V(137,t));break;default:We(e,t,p,v,a,S)}return;default:if($m(t)){for(var R in n)v=n[R],n.hasOwnProperty(R)&&v!==void 0&&!a.hasOwnProperty(R)&&um(e,t,R,void 0,a,v);for(y in a)v=a[y],S=n[y],!a.hasOwnProperty(y)||v===S||v===void 0&&S===void 0||um(e,t,y,v,a,S);return}}for(var E in n)v=n[E],n.hasOwnProperty(E)&&v!=null&&!a.hasOwnProperty(E)&&We(e,t,E,null,a,v);for(x in a)v=a[x],S=n[x],!a.hasOwnProperty(x)||v===S||v==null&&S==null||We(e,t,x,v,a,S)}function ay(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var r=n[a],i=r.transferSize,l=r.initiatorType,c=r.duration;if(i&&c&&ay(l)){for(l=0,c=r.responseEnd,a+=1;a<n.length;a++){var f=n[a],p=f.startTime;if(p>c)break;var y=f.transferSize,x=f.initiatorType;y&&ay(x)&&(f=f.responseEnd,l+=y*(f<c?1:(c-p)/(f-p)))}if(--a,t+=8*(i+l)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var cm=null,dm=null;function po(e){return e.nodeType===9?e:e.ownerDocument}function ry(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function fx(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function hx(e,t,n,a){return n=po(n).createElement(e),n[Gt]=a,n[zn]=t,Xt(n,e,t),Lt(n),n}function fm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Vf=null;function A3(){var e=window.event;return e&&e.type==="popstate"?e===Vf?!1:(Vf=e,!0):(Vf=null,!1)}var j0=typeof setTimeout=="function"?setTimeout:void 0,M3=typeof clearTimeout=="function"?clearTimeout:void 0,iy=typeof Promise=="function"?Promise:void 0,sy=typeof requestAnimationFrame=="function"?requestAnimationFrame:j0,R3=typeof queueMicrotask=="function"?queueMicrotask:typeof iy<"u"?function(e){return iy.resolve(null).then(e).catch(D3)}:j0;function D3(e){setTimeout(function(){throw e})}function Yr(e){return e==="head"}function ly(e,t){var n=t,a=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(r),Xs(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")Zf(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Zf(n);for(var i=n.firstChild;i;){var l=i.nextSibling,c=i.nodeName;i[Co]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=l}}else n==="body"&&Zf(e.ownerDocument.body);n=r}while(n);Xs(t)}function oy(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function mx(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var r=a=0;r<t.length;r++){var i=t[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function px(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function k3(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function hm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return k3(t,n,e)}function U3(e){return e.documentElement.clientHeight}function B3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function H3(e,t,n,a,r,i,l,c,f){var p=t.nodeType===9?t:t.ownerDocument;try{var y=p.startViewTransition({update:function(){var v=p.defaultView,S=v.navigation&&v.navigation.transition,w=p.fonts.status;a();var N=[];if(w==="loaded"&&(U3(p),p.fonts.status==="loading"&&N.push(p.fonts.ready)),w=N.length,e!==null)for(var R=e.suspenseyImages,E=0,j=0;j<R.length;j++){var M=R[j];if(!M.complete){var _=M.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<v.innerHeight&&_.left<v.innerWidth){if(E+=Nx(M),E>sc){N.length=w;break}M=new Promise(B3.bind(M)),N.push(M)}}}if(0<N.length)return v=Promise.race([Promise.all(N),new Promise(function(q){return setTimeout(q,500)})]).then(r,r),(S?Promise.allSettled([S.finished,v]):v).then(i,i);if(r(),S)return S.finished.then(i,i);i()},types:n});p.__reactViewTransition=y;var x=[];return y.ready.then(function(){for(var v=p.documentElement.getAnimations({subtree:!0}),S=0;S<v.length;S++){var w=v[S],N=w.effect,R=N.pseudoElement;if(R!=null&&R.startsWith("::view-transition")){x.push(w),w=N.getKeyframes();for(var E=R=void 0,j=!0,M=0;M<w.length;M++){var _=w[M],q=_.width;if(R===void 0)R=q;else if(R!==q){j=!1;break}if(q=_.height,E===void 0)E=q;else if(E!==q){j=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}j&&R!==void 0&&E!==void 0&&(N.setKeyframes(w),j=getComputedStyle(N.target,N.pseudoElement),j.width!==R||j.height!==E)&&(j=w[0],j.width=R,j.height=E,j=w[w.length-1],j.width=R,j.height=E,N.setKeyframes(w))}}l()},function(v){p.__reactViewTransition===y&&(p.__reactViewTransition=null);try{if(typeof v=="object"&&v!==null)switch(v.name){case"InvalidStateError":(v.message==="View transition was skipped because document visibility state is hidden."||v.message==="Skipping view transition because document visibility state has become hidden."||v.message==="Skipping view transition because viewport size changed."||v.message==="Transition was aborted because of invalid state")&&(v=null)}v!==null&&f(v)}finally{a(),r(),l()}}),y.finished.finally(function(){for(var v=0;v<x.length;v++)x[v].cancel();p.__reactViewTransition===y&&(p.__reactViewTransition=null),c()}),y}catch{return a(),r(),l(),null}}function hi(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}hi.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:rt({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};hi.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],r=0;r<n.length;r++){var i=n[r].effect;i!==null&&i.target===e&&i.pseudoElement===t&&a.push(n[r])}return a};hi.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function vx(e){return{name:e,group:new hi("group",e),imagePair:new hi("image-pair",e),old:new hi("old",e),new:new hi("new",e)}}function Hn(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Hn.prototype.addEventListener=function(e,t,n){var a=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(yx(i,e,t,n)===-1){var l=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(f){l.removeEventListener(e,t,n),typeof t=="function"?t.call(this,f):t.handleEvent(f)}),a!==null&&(r=l.removeEventListener.bind(l,e,t,n),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Gs(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:r}),Tn(this._fragmentFiber.child,!1,L3,e,c,a)}this._eventListeners=i}};function L3(e,t,n,a){return Rt(e).addEventListener(t,n,a),!1}Hn.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=yx(a,e,t,n),t!==-1)){var r=a[t];n=r.attachedListener;var i=r.cleanup;r=Gs(r.optionsOrUseCapture),Tn(this._fragmentFiber.child,!1,$3,e,n,r),a.splice(t,1),i!==null&&i()}};function $3(e,t,n,a){return Rt(e).removeEventListener(t,n,a),!1}function Gs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function uy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function yx(e,t,n,a){if(e.length===0)return-1;a=uy(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===t&&i.listener===n&&uy(i.optionsOrUseCapture)===a)return r}return-1}Hn.prototype.dispatchEvent=function(e){var t=Bi(this._fragmentFiber);if(t===null)return!0;t=Rt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var i=n[r];a.addEventListener(i.type,i.attachedListener,Gs(i.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(r=0;r<n.length;r++)i=n[r],a.removeEventListener(i.type,i.attachedListener,Gs(i.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Hn.prototype.focus=function(e){Tn(this._fragmentFiber.child,!0,gx,e,void 0,void 0)};function gx(e,t){return e.tag===6?!1:(e=Rt(e),W3(e,t))}Hn.prototype.focusLast=function(e){var t=[];Tn(this._fragmentFiber.child,!0,N0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!gx(t[n],e);n--);};function N0(e,t){return t.push(e),!1}Hn.prototype.blur=function(){var e=Bi(this._fragmentFiber);e!==null&&(e=Rt(e),e=po(e).activeElement,e!==null&&Tn(this._fragmentFiber.child,!1,q3,e,void 0,void 0))};function q3(e,t){return e.tag===6?!1:(e=Rt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Hn.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Tn(this._fragmentFiber.child,!1,Y3,e,void 0,void 0)};function Y3(e,t){return e.tag===6||(e=Rt(e),t.observe(e)),!1}Hn.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Tn(this._fragmentFiber.child,!1,P3,e,void 0,void 0);for(var n=t=0;n<la.length;n++){var a=la[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):la[t++]=a}la.length=t}};function P3(e,t){return e.tag===6||(e=Rt(e),t.unobserve(e)),!1}var la=[],Qf=!1;function I3(e,t,n){la.push({fragmentInstance:e,observer:t,instance:n}),Qf||(Qf=!0,J3(function(){Qf=!1;var a=la;la=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Hn.prototype.getClientRects=function(){var e=[];return Tn(this._fragmentFiber.child,!1,K3,e,void 0,void 0),e};function K3(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Rt(e),t.push.apply(t,e.getClientRects());return!1}Hn.prototype.getRootNode=function(e){var t=Bi(this._fragmentFiber);return t===null?this:Rt(t).getRootNode(e)};Hn.prototype.compareDocumentPosition=function(e){var t=Bi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Tn(this._fragmentFiber.child,!1,N0,n,void 0,void 0);var a=Rt(t);if(n.length===0){if(n=a,Pp(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var r=a=n.compareDocumentPosition(e);return n===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=qg(t)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=Rt(n).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Rt(n[0]),r=Rt(n[n.length-1]);var i=Pp(this._fragmentFiber)?t.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=t.compareDocumentPosition(e),c=r.compareDocumentPosition(e),f=l&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&l&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||i&&r===e||f||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||G3(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function G3(e,t,n,a,r){var i=fi(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=t,t=Bi(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=ch(n,i,Ip),t===null?t=!1:(Tn(t,!0,xw,i,n),i=ls,ls=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===a)&&(t=ch(a,i,Ip),t===null?t=!1:(Tn(t,!0,Sw,i,a),i=ls,uh=ls=null,t=i!==null)),t):!1}function cy(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Hn.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(V(566));var t=[];Tn(this._fragmentFiber.child,!1,N0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=qg(this._fragmentFiber);if(a=n?a[1]||a[0]||Bi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=Rt(a),cy(e,n);return}if(a=Rt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var r=t[a];r.tag===6?(r=Rt(r),cy(r,n)):Rt(r).scrollIntoView(e),a+=n?-1:1}};function V3(e,t){return e=Rt(e),bx(e,t),!1}function bx(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function xx(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.addEventListener(r.type,r.attachedListener,Gs(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var l=0,c=0;c<la.length;c++){var f=la[c];(f.fragmentInstance!==t||f.observer!==i||f.instance!==e)&&(la[l++]=f)}la.length=l,i.observe(e)}),bx(e,t))}function Q3(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.removeEventListener(r.type,r.attachedListener,Gs(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?I3(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function mm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":mm(n),od(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Z3(e,t,n,a){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Co])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Fn(e.nextSibling),e===null)break}return null}function X3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Fn(e.nextSibling),e===null))return null;return e}function Sx(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Fn(e.nextSibling),e===null))return null;return e}function pm(e){return e.data==="$?"||e.data==="$~"}function C0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function F3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Fn(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var vm=null;function dy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Fn(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function fy(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function W3(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function J3(e){sy(function(){sy(function(t){return e(t)})})}function wx(e,t,n){switch(t=po(n),e){case"html":if(e=t.documentElement,!e)throw Error(V(452));return e;case"head":if(e=t.head,!e)throw Error(V(453));return e;case"body":if(e=t.body,!e)throw Error(V(454));return e;default:throw Error(V(451))}}function Tx(e,t,n){for(var a in n){var r=n[a];n.hasOwnProperty(a)&&r!=null&&We(e,t,a,null,C3,r)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Sa&&(e.onclick=null),od(e)}function Zf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);od(e)}var Wn=new Map,hy=new Set;function vo(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Fa=Qe.d;Qe.d={f:ez,r:tz,D:nz,C:az,L:rz,m:iz,X:lz,S:sz,M:oz};function ez(){var e=Fa.f(),t=wd();return e||t}function tz(e){var t=nl(e);t!==null&&t.tag===5&&t.type==="form"?ob(t):Fa.r(e)}var sl=typeof document>"u"?null:document;function zx(e,t,n){var a=sl;if(a&&typeof t=="string"&&t){var r=Qn(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),hy.has(r)||(hy.add(r),e={rel:e,crossOrigin:n,href:t},a.querySelector(r)===null&&(t=a.createElement("link"),Xt(t,"link",e),Lt(t),a.head.appendChild(t)))}}function nz(e){Fa.D(e),zx("dns-prefetch",e,null)}function az(e,t){Fa.C(e,t),zx("preconnect",e,t)}function rz(e,t,n){Fa.L(e,t,n);var a=sl;if(a&&e&&t){var r='link[rel="preload"][as="'+Qn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+Qn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+Qn(n.imageSizes)+'"]')):r+='[href="'+Qn(e)+'"]';var i=r;switch(t){case"style":i=Vs(e);break;case"script":i=ll(e)}if(!(Wn.has(i)||(e=rt({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Wn.set(i,e),a.querySelector(r)!==null||t==="style"&&a.querySelector(Do(i))||t==="script"&&a.querySelector(ko(i))))){var l=a.createElement("link");Xt(l,"link",e),t==="style"&&(l[wc]=!0,l.onload=l.onerror=function(){e1(l)}),Lt(l),a.head.appendChild(l)}}}function iz(e,t){Fa.m(e,t);var n=sl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+Qn(a)+'"][href="'+Qn(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=ll(e)}if(!Wn.has(i)&&(e=rt({rel:"modulepreload",href:e},t),Wn.set(i,e),n.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ko(i)))return}a=n.createElement("link"),Xt(a,"link",e),Lt(a),n.head.appendChild(a)}}}function sz(e,t,n){Fa.S(e,t,n);var a=sl;if(a&&e){var r=Ts(a).hoistableStyles,i=Vs(e);t=t||"default";var l=r.get(i);if(!l){var c={loading:0,preload:null};if(l=a.querySelector(Do(i)))c.loading=5;else{e=rt({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Wn.get(i))&&O0(e,n);var f=l=a.createElement("link");Lt(f),Xt(f,"link",e),f._p=new Promise(function(p,y){f.onload=p,f.onerror=y}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,rc(l,t,a)}l={type:"stylesheet",instance:l,count:1,state:c},r.set(i,l)}}}function lz(e,t){Fa.X(e,t);var n=sl;if(n&&e){var a=Ts(n).hoistableScripts,r=ll(e),i=a.get(r);i||(i=n.querySelector(ko(r)),i||(e=rt({src:e,async:!0},t),(t=Wn.get(r))&&_0(e,t),i=n.createElement("script"),Lt(i),Xt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function oz(e,t){Fa.M(e,t);var n=sl;if(n&&e){var a=Ts(n).hoistableScripts,r=ll(e),i=a.get(r);i||(i=n.querySelector(ko(r)),i||(e=rt({src:e,async:!0,type:"module"},t),(t=Wn.get(r))&&_0(e,t),i=n.createElement("script"),Lt(i),Xt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function my(e,t,n,a){var r=(r=Tr.current)?vo(r):null;if(!r)throw Error(V(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Vs(n.href),t=Ts(r).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Vs(n.href);var i=Ts(r).hoistableStyles,l=i.get(e);if(l||(r=r.ownerDocument||r,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,l),(i=r.querySelector(Do(e)))?i._p||(l.instance=i,l.state.loading=5):(i=Wn.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Wn.set(e,i)),uz(r,e,i,l.state))),t&&a===null)throw Error(V(528,""));return l}if(t&&a!==null)throw Error(V(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=ll(n),t=Ts(r).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(V(444,e))}}function Vs(e){return'href="'+Qn(e)+'"'}function Do(e){return'link[rel="stylesheet"]['+e+"]"}function Ex(e){return rt({},e,{"data-precedence":e.precedence,precedence:null})}function uz(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[wc]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[wc]=!0,t.onload=t.onerror=e1.bind(null,t),Xt(t,"link",n),Lt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function ll(e){return'[src="'+Qn(e)+'"]'}function ko(e){return"script[async]"+e}function py(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Qn(n.href)+'"]');if(a)return t.instance=a,Lt(a),a;var r=rt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),Lt(a),Xt(a,"style",r),rc(a,n.precedence,e),t.instance=a;case"stylesheet":r=Vs(n.href);var i=e.querySelector(Do(r));if(i)return t.state.loading|=4,t.instance=i,Lt(i),i;a=Ex(n),(r=Wn.get(r))&&O0(a,r),i=(e.ownerDocument||e).createElement("link"),Lt(i);var l=i;return l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Xt(i,"link",a),t.state.loading|=4,rc(i,n.precedence,e),t.instance=i;case"script":return i=ll(n.src),(r=e.querySelector(ko(i)))?(t.instance=r,Lt(r),r):(a=n,(r=Wn.get(i))&&(a=rt({},n),_0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),Lt(r),Xt(r,"link",a),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(V(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(a=t.instance,t.state.loading|=4,rc(a,n.precedence,e));return t.instance}function rc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,l=0;l<a.length;l++){var c=a[l];if(c.dataset.precedence===t)i=c;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function O0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function _0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ic=null;function vy(e,t,n){if(ic===null){var a=new Map,r=ic=new Map;r.set(n,a)}else r=ic,a=r.get(n),a||(a=new Map,r.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var i=n[r];if(!(i[Co]||i[Gt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var l=i.getAttribute(t)||"";l=e+l;var c=a.get(l);c?c.push(i):a.set(l,[i])}}return a}function ym(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function cz(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function yy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function jx(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function Nx(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function gy(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Nx(t),e.suspenseyImages.push(t)),e=hz.bind(e),t.decode().then(e,e))}function dz(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var r=Vs(a.href),i=t.querySelector(Do(r));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=yo.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,Lt(i);return}i=t.ownerDocument||t,a=Ex(a),(r=Wn.get(r))&&O0(a,r),i=i.createElement("link"),Lt(i);var l=i;l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Xt(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=yo.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var sc=0;function fz(e,t){return e.stylesheets&&e.count===0&&lc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&lc(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&sc===0&&(sc=62500*_3());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lc(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>sc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function Cx(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function yo(){this.count--,Cx(this)}function hz(){this.imgCount--,Cx(this)}var Kc=null;function lc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Kc=new Map,t.forEach(mz,e),Kc=null,yo.call(e))}function mz(e,t){if(!(t.state.loading&4)){var n=Kc.get(e);if(n)var a=n.get(null);else{n=new Map,Kc.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var l=r[i];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(n.set(l.dataset.precedence,l),a=l)}a&&n.set(null,a)}r=t.instance,l=r.getAttribute("data-precedence"),i=n.get(l)||a,i===a&&n.set(null,r),n.set(l,r),this.count++,a=yo.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Qs={$$typeof:xa,Provider:null,Consumer:null,_currentValue:yi,_currentValue2:yi,_threadCount:0};function pz(e,t,n,a,r,i,l,c,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xf(0),this.hiddenUpdates=xf(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function Ox(e,t,n,a,r,i,l,c,f,p,y,x){return e=new pz(e,t,n,l,f,p,y,x,c),t=1,i===!0&&(t|=24),i=Sn(3,null,null,t),e.current=i,i.stateNode=e,t=Xm(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},Jm(i),e}function _x(e){return e?(e=ps,e):ps}function Ax(e,t,n,a,r,i){r=_x(r),a.context===null?a.context=r:a.pendingContext=r,a=Er(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=jr(e,a,t),n!==null&&(wn(n,e,t),Kl(n,e,t))}function by(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function A0(e,t){by(e,t),(e=e.alternate)&&by(e,t)}function Mx(e){if(e.tag===13||e.tag===31){var t=$i(e,67108864);t!==null&&wn(t,e,67108864),A0(e,67108864)}}function xy(e){if(e.tag===13||e.tag===31){var t=Un();t=Hm(t);var n=$i(e,t);n!==null&&wn(n,e,t),A0(e,t)}}var Zs=!0;function vz(e,t,n,a){var r=Oe.T;Oe.T=null;var i=Qe.p;try{Qe.p=2,M0(e,t,n,a)}finally{Qe.p=i,Oe.T=r}}function yz(e,t,n,a){var r=Oe.T;Oe.T=null;var i=Qe.p;try{Qe.p=8,M0(e,t,n,a)}finally{Qe.p=i,Oe.T=r}}function M0(e,t,n,a){if(Zs){var r=gm(a);if(r===null)Gf(e,t,a,Gc,n),Sy(e,a);else if(bz(r,e,t,n,a))a.stopPropagation();else if(Sy(e,a),t&4&&-1<gz.indexOf(e)){for(;r!==null;){var i=nl(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var l=ui(i.pendingLanes);if(l!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;l;){var f=1<<31-kn(l);c.entanglements[1]|=f,l&=~f}Ca(i),!(Ve&6)&&($c=Rn()+500,Ro(0))}}break;case 31:case 13:c=$i(i,2),c!==null&&wn(c,i,2),wd(),A0(i,2)}if(i=gm(a),i===null&&Gf(e,t,a,Gc,n),i===r)break;r=i}r!==null&&a.stopPropagation()}else Gf(e,t,a,null,n)}}function gm(e){return e=qm(e),R0(e)}var Gc=null;function R0(e){if(Gc=null,e=fi(e),e!==null){var t=zo(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Hg(t),e!==null)return e;e=null}else if(n===31){if(e=Lg(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Gc=e,null}function Rx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_w()){case Kg:return 2;case Gg:return 8;case Sc:case Aw:return 32;case Vg:return 268435456;default:return 32}default:return 32}}var bm=!1,_r=null,Ar=null,Mr=null,go=new Map,bo=new Map,mr=[],gz="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Sy(e,t){switch(e){case"focusin":case"focusout":_r=null;break;case"dragenter":case"dragleave":Ar=null;break;case"mouseover":case"mouseout":Mr=null;break;case"pointerover":case"pointerout":go.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":bo.delete(t.pointerId)}}function El(e,t,n,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},t!==null&&(t=nl(t),t!==null&&Mx(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function bz(e,t,n,a,r){switch(t){case"focusin":return _r=El(_r,e,t,n,a,r),!0;case"dragenter":return Ar=El(Ar,e,t,n,a,r),!0;case"mouseover":return Mr=El(Mr,e,t,n,a,r),!0;case"pointerover":var i=r.pointerId;return go.set(i,El(go.get(i)||null,e,t,n,a,r)),!0;case"gotpointercapture":return i=r.pointerId,bo.set(i,El(bo.get(i)||null,e,t,n,a,r)),!0}return!1}function Dx(e){var t=fi(e.target);if(t!==null){var n=zo(t);if(n!==null){if(t=n.tag,t===13){if(t=Hg(n),t!==null){e.blockedOn=t,Qp(e.priority,function(){xy(n)});return}}else if(t===31){if(t=Lg(n),t!==null){e.blockedOn=t,Qp(e.priority,function(){xy(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function oc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=gm(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);wh=a,n.target.dispatchEvent(a),wh=null}else return t=nl(n),t!==null&&Mx(t),e.blockedOn=n,!1;t.shift()}return!0}function wy(e,t,n){oc(e)&&n.delete(t)}function xz(){bm=!1,_r!==null&&oc(_r)&&(_r=null),Ar!==null&&oc(Ar)&&(Ar=null),Mr!==null&&oc(Mr)&&(Mr=null),go.forEach(wy),bo.forEach(wy)}function Au(e,t){e.blockedOn===t&&(e.blockedOn=null,bm||(bm=!0,Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority,xz)))}var Mu=null;function Ty(e){Mu!==e&&(Mu=e,Dt.unstable_scheduleCallback(Dt.unstable_NormalPriority,function(){Mu===e&&(Mu=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],r=e[t+2];if(typeof a!="function"){if(R0(a||n)===null)continue;break}var i=nl(n);i!==null&&(e.splice(t,3),t-=3,Hh(i,{pending:!0,data:r,method:n.method,action:a},a,r))}}))}function Xs(e){function t(f){return Au(f,e)}_r!==null&&Au(_r,e),Ar!==null&&Au(Ar,e),Mr!==null&&Au(Mr,e),go.forEach(t),bo.forEach(t);for(var n=0;n<mr.length;n++){var a=mr[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<mr.length&&(n=mr[0],n.blockedOn===null);)Dx(n),n.blockedOn===null&&mr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var r=n[a],i=n[a+1],l=r[zn]||null;if(typeof i=="function")l||Ty(n);else if(l){var c=null;if(i&&i.hasAttribute("formAction")){if(r=i,l=i[zn]||null)c=l.formAction;else if(R0(r)!==null)continue}else c=l.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),Ty(n)}}}function kx(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(l){return r=l})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function D0(e){this._internalRoot=e}Ed.prototype.render=D0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(V(409));var n=t.current,a=Un();Ax(n,a,e,t,null,null)};Ed.prototype.unmount=D0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Ax(e.current,2,null,e,null,null),wd(),t[tl]=null}};function Ed(e){this._internalRoot=e}Ed.prototype.unstable_scheduleHydration=function(e){if(e){var t=Jg();e={blockedOn:null,target:e,priority:t};for(var n=0;n<mr.length&&t!==0&&t<mr[n].priority;n++);mr.splice(n,0,e),n===0&&Dx(e)}};var zy=Ug.version;if(zy!=="19.3.1")throw Error(V(527,zy,"19.3.1"));Qe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(V(188)):(e=Object.keys(e).join(","),Error(V(268,e)));return e=bw(t),e=e!==null?$g(e):null,e=e===null?null:e.stateNode,e};var Sz={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Oe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ru=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ru.isDisabled&&Ru.supportsFiber)try{Eo=Ru.inject(Sz),Dn=Ru}catch{}}id.createRoot=function(e,t){if(!Bg(e))throw Error(V(299));var n=!1,a="",r=vb,i=yb,l=gb;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=Ox(e,1,!1,null,null,n,a,null,r,i,l,kx),e[tl]=t.current,E0(e),new D0(t)};id.hydrateRoot=function(e,t,n){if(!Bg(e))throw Error(V(299));var a=!1,r="",i=vb,l=yb,c=gb,f=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(f=n.formState)),t=Ox(e,1,!0,t,n??null,a,r,f,i,l,c,kx),t.context=_x(null),n=t.current,a=Un(),a=Hm(a),r=Er(a),r.callback=null,jr(n,r,a),n=a,t.current.lanes=n,No(t,n),Ca(t),e[tl]=t.current,E0(e),new Ed(t)};id.version="19.3.1";function Ux(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ux)}catch(e){console.error(e)}}Ux(),_g.exports=id;var wz=_g.exports;const Tz={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},zz="--accent",Ez=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function jz(e){return typeof e=="string"&&Ez.test(e.trim())}function Nz(e,t){var a;const n="documentElement"in t?t.documentElement:t;jz(e.accentColor)&&n.style.setProperty(zz,e.accentColor.trim()),(a=n.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const ie=(e,t)=>({zh:e,en:t}),Cz=[1,2,3],Oz=["mainProduct","service","thirdParty"],_z=[2,3,4,5],Az=[1,2,3,4,5],Mz=[1,2,3,4,5],Rz=["q1","q2","q3","q4","y2","y3","y4","y5"],Ey={mainProduct:ie("主產品","Main product"),service:ie("服務","Service"),thirdParty:ie("第三方產品","Third-party product")},Dz=[-.5,.5],kz=[0,.6],Vc=[0,1],Bx=[0,1e6],jy=[0,1e8],Uz=[0,1e5],Bz=1,Hz=10,Lz=[1,50],$z=0,qz=.5,Yz=.1,Hx={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},Lx={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},Pz=["E","F","G","H"],Iz=["I","J","K","L","M"],Kz=["H","I","J","K","L"],Gz=["H","I","J","K","L","M","N","O"],Du={q1:ie("第 1 年 Q1","Y1 Q1"),q2:ie("第 1 年 Q2","Y1 Q2"),q3:ie("第 1 年 Q3","Y1 Q3"),q4:ie("第 1 年 Q4","Y1 Q4"),y2:ie("第 2 年","Year 2"),y3:ie("第 3 年","Year 3"),y4:ie("第 4 年","Year 4"),y5:ie("第 5 年","Year 5")},Vz={"product.stream.1.name":"s1.11-opportunity-analysis","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function Qz(e){const t=Vz[e.id];return t===void 0?e:{...e,anchor:t}}const wi=()=>({id:"range01",level:"error",message:ie("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),Zz=()=>({id:"priceChangeRange",level:"error",message:ie("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),Xz=()=>({id:"termInteger",level:"error",message:ie("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),Fz=e=>({id:"renewalVsPrice",level:"warning",message:ie("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${qz} && plan[${JSON.stringify(e)}] > ${Yz}`}),Wz=e=>({id:"marginJump",level:"warning",message:ie("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),eo={source:"待補來源",asOf:"unverified"},Jz=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...eo},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...eo},{segment:"消費硬體回購",range:[.15,.4],...eo}],eE=e=>{const t={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},n={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:t[e],range:[...n[e]],...eo}]},tE=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...eo}],Fs=e=>ie(`收入流 ${e}`,`Stream ${e}`),nE=(e,t)=>ie(`收入流 ${e}：${Ey[t].zh}`,`Stream ${e}: ${Ey[t].en}`);function aE(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:ie(`${Fs(e).zh}名稱`,`${Fs(e).en} name`),question:ie("這條收入流叫什麼名字？","What is this revenue stream called?"),why:ie("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Hx[e].name}`,repeat:"stream"}}function rE(e,t,n){const a=`product.stream.${e}.element.${t}`,r=nE(e,t),i={id:`${a}.price`,session:1,unit:"currency",label:ie(`${r.zh}單價`,`${r.en} price`),question:ie("一份合約賣多少錢？","What does one contract sell for?"),why:ie("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${n}`,repeat:"element"},l=_z.map((x,v)=>({id:`${a}.priceChange.${x}`,session:1,unit:"percent",label:ie(`${r.zh} 第 ${x} 年調價`,`${r.en} price change, year ${x}`),question:ie(`第 ${x} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${x}, up or down?`),why:ie("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:Dz,...x===2?{benchmarks:tE()}:{},sanityRules:[Zz()],leverage:"low",source:`T1!${Pz[v]}${n}`,repeat:"year"})),c=Az.map((x,v)=>{const S=`${a}.grossMargin.${x}`,w=x>1?`${a}.grossMargin.${x-1}`:void 0;return{id:S,session:1,unit:"percent",label:ie(`${r.zh} 第 ${x} 年毛利率`,`${r.en} gross margin, year ${x}`),question:ie(`第 ${x} 年，每賣 100 元能留下幾元毛利？`,`In year ${x}, of every 100 you sell, how much is gross profit?`),why:ie("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:Vc,...x===1?{benchmarks:eE(t)}:{},sanityRules:w===void 0?[wi()]:[wi(),Wz(w)],leverage:"high",source:`T1!${Iz[v]}${n}`,repeat:"year"}}),f=(x,v,S,w,N,R)=>({id:`${a}.${x}`,session:1,unit:"percent",label:ie(`${r.zh} ${S}`,`${r.en} ${w}`),question:N,why:R,affects:["revenue","grossProfit"],default:0,validRange:Vc,sanityRules:[wi()],leverage:"medium",source:`T1!${v}${n}`,repeat:"element"}),p={id:`${a}.contractTerm`,session:1,unit:"months",label:ie(`${r.zh} 合約期`,`${r.en} contract term`),question:ie("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:ie("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:Bz,sanityRules:[Xz()],leverage:"high",source:`T1!Q${n}`,repeat:"element"};function y(){return[f("resellerDiscount","N","經銷商折扣","reseller discount",ie("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),ie("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),f("onlineCommission","O","線上平台抽成","online platform commission",ie("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),ie("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),f("storeCommission","P","門市抽成","store commission",ie("門市賣你的產品，抽多少比例？","What share does a store take?"),ie("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...l,...c,p,...y()]}function iE(e,t){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:ie(`${Fs(e).zh} 回購率`,`${Fs(e).en} renewal rate`),question:ie("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:ie("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:$z,benchmarks:Jz(),sanityRules:[wi(),Fz(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${t}`,repeat:"stream"}}function sE(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:ie(`${Fs(e).zh} 流失率`,`${Fs(e).en} churn rate`),question:ie("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:ie("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:kz,sanityRules:[wi()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function lE(e){const t=Hx[e];return[aE(e),...Oz.flatMap(n=>rE(e,n,t.elements[n])),iE(e,t.elements.mainProduct),sE(e)]}function oE(){const e={id:"product.capex.method",session:1,unit:"enum",label:ie("資本支出算法","Capex method"),question:ie("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:ie("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},t={id:"product.capex.floor",session:1,unit:"currency",label:ie("資本支出最低金額","Capex floor"),question:ie("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:ie("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:jy,leverage:"low",source:"T1!E36"},n={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:ie("資本支出佔營收比例","Capex share of revenue"),question:ie("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:ie("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:Vc,sanityRules:[wi()],leverage:"low",source:"T1!F36"},a=Mz.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:ie(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:ie("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:ie("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:jy,leverage:"low",source:`T1!${Kz[i]}37`,repeat:"year"}));return[e,t,n,...a]}function uE(e,t,n){const a=Lx[e],r=`product.${e}.role.${t}`,i=ie(`${a.zh}角色 ${t}`,`${a.en} role ${t}`),l={id:`${r}.name`,session:1,unit:"text",label:ie(`${i.zh}名稱`,`${i.en} name`),question:ie("這個職位叫什麼名字？","What is this role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:t===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${n}`,repeat:"role"},c={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:ie(`${i.zh}月薪`,`${i.en} monthly salary`),question:ie("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:ie("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Bx,leverage:"low",source:`T1!D${n}`,repeat:"role"},f={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:ie(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:ie("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:ie("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Vc,sanityRules:[wi()],leverage:"low",source:`T1!F${n}`,repeat:"role"},p={id:`${r}.manualFlag`,session:1,unit:"enum",label:ie(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:ie("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:ie("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:t===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${n}`,repeat:"role"},y=Rz.map((x,v)=>({id:`${r}.headcount.${x}`,session:1,unit:"count",label:ie(`${i.zh}人數（${Du[x].zh}）`,`${i.en} headcount (${Du[x].en})`),question:ie(`${Du[x].zh}這一期的起始人數是多少？`,`How many people do you start ${Du[x].en} with?`),why:ie("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:Uz,leverage:"low",source:`T1!${Gz[v]}${n}`,repeat:"period"}));return[l,c,f,p,...y]}function Ny(e){const t=Lx[e],n=[{id:`product.${e}.managementName`,session:1,unit:"text",label:ie(`${t.zh}主管職位名稱`,`${t.en} management role name`),question:ie("管理層的職位叫什麼名字？","What is the management role called?"),why:ie("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:"Management",leverage:"low",source:`T1!B${t.managementRow}`},{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:ie(`${t.zh}主管月薪`,`${t.en} manager monthly salary`),question:ie("主管每一個月要付多少錢？","What does a manager cost per month?"),why:ie("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Bx,leverage:"low",source:`T1!D${t.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:ie(`${t.zh}管理幅度`,`${t.en} ${t.en.toLowerCase()} span of control`),question:ie("一個主管最多帶多少人？","How many people can one manager lead?"),why:ie("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:Hz,validRange:Lz,leverage:"low",source:`T1!E${t.managementRow}`}],a=Array.from({length:t.roleCount},(r,i)=>uE(e,i+1,t.roleFirstRow+i)).flat();return[...n,...a]}function cE(){return{id:"product.dev.strategyNote",session:1,unit:"text",label:ie("發展團隊資源策略","Development team resources strategy"),question:ie("請用少於 200 字說明你的發展團隊資源策略。","Explain your Development Team Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.6"}}function dE(){return{id:"product.support.strategyNote",session:1,unit:"text",label:ie("支援服務資源策略","Support & Service resources strategy"),question:ie("請用少於 200 字說明你的支援服務資源策略。","Explain your Support & Service Resources Strategy in less than 200 words."),why:ie("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.7"}}const fE=[...Cz.flatMap(lE),...oE(),...Ny("dev"),cE(),...Ny("support"),dE()].map(Qz),k0=["q1","q2","q3","q4","y2","y3","y4","y5"],hE={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},$x={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},U0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},B0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},mE={1:0,2:25,3:50},ya={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},pE={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function vE(e,t){const n=t==="y2"?"q1":`y${Number(t.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${n}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const yE={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},H0=[0,1e4],gE=[0,1e3],qx=[0,1e6],bE=[0,1e5],Cy=[0,1e8],xE=[1,100],SE=[0,1],wE=10,TE=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],zE=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:TE},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數（含本地市場）",labelEn:"Number of reseller cities (include local market)",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],EE="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function jE(){const e=[];for(const t of[1,2,3])for(const n of zE)for(const a of k0){const r=n.id==="direct.local.unitsPerHC",i=[ya];(n.id==="direct.local.unitsPerHC"||n.id==="direct.overseas.unitsPerHC"||n.id==="reseller.unitsPerReseller")&&i.push(pE),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(vE(t,a)),e.push({id:`gtm.stream.${t}.${n.id}.${a}`,session:2,unit:n.unit,label:{zh:`${n.labelZh}（${U0[a]}）`,en:`${n.labelEn} (${B0[a]})`},question:{zh:n.qZh,en:n.qEn},why:{zh:n.whyZh,en:n.whyEn},anchor:n.anchor,affects:["installedBase"],default:0,validRange:n.unit==="count"?H0:gE,benchmarks:n.benchmarks,sanityRules:i,leverage:n.leverage,source:`T2!${hE[a]}${n.row+mE[t]}`,repeat:EE})}return e}const xm=[{slug:"directLocal",label:{zh:"直接銷售 — 本地市場",en:"Direct Sales — Local Market"},question:{zh:"你會用業務親自拜訪客戶（本地市場）來賣嗎？",en:"Do you sell through in-person direct sales in your local market?"},why:{zh:"勾了才會出現本地業務人數與每人產能的欄位。",en:"Tick it to reveal the local sales headcount and productivity fields."},bases:["direct.local.salesHC","direct.local.unitsPerHC"]},{slug:"directOverseas",label:{zh:"直接銷售 — 海外市場",en:"Direct Sales — Overseas Market"},question:{zh:"你會在海外市場設點、派業務親自銷售嗎？",en:"Will you post salespeople to overseas markets?"},why:{zh:"勾了才會出現海外城市、每城人數與每人產能的欄位。",en:"Tick it to reveal overseas cities, headcount per city, and productivity."},bases:["direct.overseas.cities","direct.overseas.hcPerCity","direct.overseas.unitsPerHC"]},{slug:"insideSales",label:{zh:"內勤銷售 — 續約與回購",en:"Inside Sales — for renewal or repurchase sales"},question:{zh:"你會用內勤團隊（電話或線上）做續約與回購嗎？",en:"Do you run an inside-sales team for renewals and repurchases?"},why:{zh:"勾了才會出現每位內勤每月續約件的欄位。",en:"Tick it to reveal renewals per inside salesperson per month."},bases:["insideSales.renewalsPerHC"]},{slug:"onlineOwn",label:{zh:"線上通路 — 自有官網",en:"Online — self-owned"},question:{zh:"你會用自己的官網賣嗎？",en:"Do you sell through your own website?"},why:{zh:"勾了才會出現官網月銷量的欄位。",en:"Tick it to reveal own-site monthly units."},bases:["online.ownUnitsPerMonth"]},{slug:"onlineThird",label:{zh:"線上通路 — 第三方平台",en:"Online — third party"},question:{zh:"你會透過第三方平台（蝦皮、淘寶、Amazon 等）賣嗎？",en:"Do you sell through third-party platforms?"},why:{zh:"勾了才會出現平台數與每平台月銷量的欄位。",en:"Tick it to reveal platform count and units per platform."},bases:["online.thirdPartyChannels","online.unitsPerChannel"]},{slug:"storeOwn",label:{zh:"零售門市 — 自有店",en:"Retail Stores — self-owned"},question:{zh:"你會開自己的實體門市嗎？",en:"Do you run your own physical stores?"},why:{zh:"勾了才會出現自有門市數與每店月銷量，店租也跟著出現。",en:"Tick it to reveal own store counts, units per store, and store rent."},bases:["store.ownCount","store.ownUnitsPerStore"]},{slug:"storeThird",label:{zh:"零售門市 — 第三方店",en:"Retail Stores — third party"},question:{zh:"你的商品會放在別人的門市寄賣嗎？",en:"Will your goods sit in other people's stores?"},why:{zh:"勾了才會出現第三方門市數與每店月銷量的欄位。",en:"Tick it to reveal third-party store counts and units per store."},bases:["store.thirdPartyCount","store.thirdPartyUnitsPerStore"]},{slug:"reseller",label:{zh:"經銷通路",en:"Reseller channel"},question:{zh:"你會透過經銷商鋪貨賣嗎？",en:"Will you sell through resellers?"},why:{zh:"勾了才會出現經銷城市、每城家數與每家月銷量的欄位。",en:"Tick it to reveal reseller cities, resellers per city, and units per reseller."},bases:["reseller.cities","reseller.perCity","reseller.unitsPerReseller"]}];function NE(){const e=[];for(const t of[1,2,3])for(const n of xm)e.push({id:`gtm.stream.${t}.channelMix.${n.slug}`,session:2,unit:"boolean",label:n.label,question:n.question,why:n.why,affects:[],leverage:"low",default:!1,source:"NEW:R1.8",repeat:"<s> in 1|2|3"});return e}const Rs=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,roleZh:"其他人員（第一欄）",roleEn:"Others (slot 1)"},{market:"overseas",role:"other2",row:98,roleZh:"其他人員（第二欄）",roleEn:"Others (slot 2)"}],Yx="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function CE(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:Yx}}function OE(){const e=[];let t=12;for(const n of Rs){const a=CE();if(e.push({id:`gtm.salesStaffing.${n.market}.${n.role}.title`,session:2,unit:"text",label:{zh:`${n.roleZh}顯示名稱`,en:`${n.roleEn} display title`},question:{zh:"表格上這一列要顯示什麼名稱？（留空白就用內建名稱）",en:"What should this row display? (Leave empty for the built-in title.)"},why:{zh:"每家公司對同一個職位的叫法不同；這裡改名字不影響任何計算。",en:"Companies name the same role differently; renaming the row changes no calculation."},affects:[],default:"—",leverage:"low",source:`NEW:R1.${t++}`}),e.push({...a,id:`gtm.salesStaffing.${n.market}.${n.role}.salary`,unit:"currencyPerMonth",label:{zh:`${n.roleZh}月薪`,en:`${n.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:qx,sanityRules:[ya],source:`T2!D${n.row}`}),n.spanRow!==void 0&&e.push({...a,id:`gtm.salesStaffing.${n.market}.${n.role}.spanOfControl`,unit:"ratio",label:{zh:`${n.roleZh}的管理幅度`,en:`${n.roleEn} span of control`},question:{zh:`一位${n.roleZh}帶幾個人？`,en:`How many people does one ${n.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:wE,validRange:xE,sanityRules:[ya],source:`T2!E${n.spanRow}`}),n.role==="other1"||n.role==="other2")for(const r of k0)e.push({...a,id:`gtm.salesStaffing.${n.market}.${n.role}.headcount.${r}`,unit:"count",label:{zh:`${n.roleZh}人數（${U0[r]}）`,en:`${n.roleEn} headcount (${B0[r]})`},question:{zh:`這段時間，${n.roleZh}有幾個人？`,en:`In this period, how many ${n.roleEn} do you have?`},why:{zh:"其他人員的人數由你自己填；其餘職位的人數由銷售網絡頁的輸入推算。",en:"Others headcount is yours to enter; every other role is derived from the Sales Network page."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:H0,sanityRules:[ya],source:`T2!${$x[r]}${n.row}`,repeat:Yx})}for(const[n,a]of[["other1","NEW:R1.20"],["other2","NEW:R1.21"]]){const r=Rs.find(i=>i.role===n);e.push({id:`gtm.salesStaffing.overseas.${n}.market`,session:2,unit:"text",label:{zh:`${r.roleZh}市場歸屬`,en:`${r.roleEn} market`},question:{zh:"這一列的人數要算進主市場還是海外市場的小計與圖表？",en:"Should this row count toward the Main Market or the Overseas Market subtotal and charts?"},why:{zh:"其他人員屬於哪個市場由你決定；小計和圖表會照這個分類歸邊。引擎計算不受影響。",en:"You decide which market an Others row belongs to; the subtotals and charts route by it. The engine ignores this field."},affects:[],default:"overseas",leverage:"low",source:a})}return e}const jd=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"}],_E={1:"K",2:"L",3:"M",4:"N",5:"O"};function AE(){const e=[];for(const t of jd){e.push({session:2,id:`gtm.marketing.staff.${t.role}.salary`,unit:"currencyPerMonth",label:{zh:`${t.roleZh}月薪`,en:`${t.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:qx,sanityRules:[ya],source:`T2!D${t.row}`});for(const n of k0)e.push({session:2,id:`gtm.marketing.staff.${t.role}.headcount.${n}`,unit:"count",label:{zh:`${t.roleZh}人數（${U0[n]}）`,en:`${t.roleEn} headcount (${B0[n]})`},question:{zh:`這段時間，${t.roleZh}有幾個人？`,en:`In this period, how many ${t.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:H0,sanityRules:[ya],source:`T2!${$x[n]}${t.row}`,repeat:"<role> in marketingDirector|marketingManager, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:Cy,sanityRules:[ya],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,validRange:SE,sanityRules:[ya,yE],source:"T2!F111"});for(const t of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${t}`,unit:"currency",label:{zh:`第 ${t} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${t} (manual, per year)`},question:{zh:`第 ${t} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${t}, entered by hand?`},why:{zh:"只有編列方式選 Y 時才會用到。選 N 時這格會被忽略。",en:"Used only when the budget mode is Y. In mode N this is ignored."},affects:["opex"],leverage:"low",default:0,validRange:Cy,sanityRules:[ya],source:`T2!${_E[t]}112`,repeat:"year"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:bE,sanityRules:[ya],source:"T2!D117"}),e}function ME(){return[{id:"gtm.network.strategyNote",session:2,unit:"text",label:{zh:"銷售網絡策略",en:"Sales Network Strategy"},question:{zh:"請用少於 200 字說明你的銷售網絡策略。",en:"Explain your Sales Network Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣部署銷售網絡。",en:"The strategy note tells report readers why the sales network is deployed this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.11"},{id:"gtm.salesStaffing.strategyNote",session:2,unit:"text",label:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},question:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排業務人數。",en:"The strategy note tells report readers why the sales headcount is arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.9"},{id:"gtm.marketing.strategyNote",session:2,unit:"text",label:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},question:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排行銷資源。",en:"The strategy note tells report readers why the marketing resources are arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.10"}]}const RE=[...jE(),...NE(),...OE(),...ME(),...AE()],Ws=[0,1],Ri=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),DE="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",kE=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:DE}),UE=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:Ws,sanityRules:[Ri()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:Ws,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Ri(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],BE=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],HE=BE.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:Ws,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Ri(),kE()],leverage:"high",source:`T3!${e.cell}`})),Px=[1,2,3,4,5],Ix=["D","E","F","G","H"],LE=Px.map((e,t)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:Ws,sanityRules:[Ri()],leverage:"low",source:`T3!${Ix[t]}18`,repeat:"y=1..5"})),$E=Px.map((e,t)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:Ws,sanityRules:[Ri(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${Ix[t]}19`,repeat:"y=1..5"})),qE=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:Ws,sanityRules:[Ri()],leverage:"high",source:"T3!D13"},...HE,...LE,...$E],L0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],YE=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Nd=[];L0.forEach((e,t)=>{const{row:n,title:a}=e,r=t+1;Nd.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${n}`,repeat:"i=1..7"})});L0.forEach(({row:e},t)=>{const n=t+1;Nd.push({id:`hq.role.${n}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${n} 月薪`,en:`HQ role ${n} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});L0.forEach(({row:e},t)=>{const n=t+1;YE.forEach(a=>{Nd.push({id:`hq.role.${n}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${n} — ${a.zh}人數`,en:`HQ role ${n} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const PE=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Ri()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],IE=[...UE,...qE,...Nd,...PE],Uo=[...fE,...RE,...IE];function Oy(e){return Uo.filter(t=>t.session===e)}var Kx={exports:{}};(function(e,t){(function(n,a){e.exports=a()})(Up,function(){var n=function(o,u){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,h){d.__proto__=h}||function(d,h){for(var g in h)Object.prototype.hasOwnProperty.call(h,g)&&(d[g]=h[g])},n(o,u)};function a(o,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");n(o,u);function d(){this.constructor=o}o.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var r=function(){return r=Object.assign||function(u){for(var d,h=1,g=arguments.length;h<g;h++){d=arguments[h];for(var T in d)Object.prototype.hasOwnProperty.call(d,T)&&(u[T]=d[T])}return u},r.apply(this,arguments)};function i(o,u,d){for(var h=0,g=u.length,T;h<g;h++)(T||!(h in u))&&(T||(T=Array.prototype.slice.call(u,0,h)),T[h]=u[h]);return o.concat(T||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var l=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Up,c=Object.keys,f=Array.isArray;typeof Promise<"u"&&!l.Promise&&(l.Promise=Promise);function p(o,u){return typeof u!="object"||c(u).forEach(function(d){o[d]=u[d]}),o}var y=Object.getPrototypeOf,x={}.hasOwnProperty;function v(o,u){return x.call(o,u)}function S(o,u){typeof u=="function"&&(u=u(y(o))),(typeof Reflect>"u"?c:Reflect.ownKeys)(u).forEach(function(d){N(o,d,u[d])})}var w=Object.defineProperty;function N(o,u,d,h){w(o,u,p(d&&v(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},h))}function R(o){return{from:function(u){return o.prototype=Object.create(u.prototype),N(o.prototype,"constructor",o),{extend:S.bind(null,o.prototype)}}}}var E=Object.getOwnPropertyDescriptor;function j(o,u){var d=E(o,u),h;return d||(h=y(o))&&j(h,u)}var M=[].slice;function _(o,u,d){return M.call(o,u,d)}function q(o,u){return u(o)}function G(o){if(!o)throw new Error("Assertion Failed")}function F(o){l.setImmediate?setImmediate(o):setTimeout(o,0)}function ee(o,u){return o.reduce(function(d,h,g){var T=u(h,g);return T&&(d[T[0]]=T[1]),d},{})}function me(o,u){if(typeof u=="string"&&v(o,u))return o[u];if(!u)return o;if(typeof u!="string"){for(var d=[],h=0,g=u.length;h<g;++h){var T=me(o,u[h]);d.push(T)}return d}var z=u.indexOf(".");if(z!==-1){var C=o[u.substr(0,z)];return C==null?void 0:me(C,u.substr(z+1))}}function ce(o,u,d){if(!(!o||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(o)))if(typeof u!="string"&&"length"in u){G(typeof d!="string"&&"length"in d);for(var h=0,g=u.length;h<g;++h)ce(o,u[h],d[h])}else{var T=u.indexOf(".");if(T!==-1){var z=u.substr(0,T),C=u.substr(T+1);if(C==="")d===void 0?f(o)&&!isNaN(parseInt(z))?o.splice(z,1):delete o[z]:o[z]=d;else{var O=o[z];if(!O||!v(o,z)){if(d===void 0)return;O=o[z]={}}ce(O,C,d)}}else d===void 0?f(o)&&!isNaN(parseInt(u))?o.splice(u,1):delete o[u]:o[u]=d}}function Ze(o,u){typeof u=="string"?ce(o,u,void 0):"length"in u&&[].map.call(u,function(d){ce(o,d,void 0)})}function it(o){var u={};for(var d in o)v(o,d)&&(u[d]=o[d]);return u}var pt=[].concat;function et(o){return pt.apply([],o)}var Me="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(et([8,16,32,64].map(function(o){return["Int","Uint","Float"].map(function(u){return u+o+"Array"})}))).filter(function(o){return l[o]}),ne=new Set(Me.map(function(o){return l[o]}));function he(o){var u={};for(var d in o)if(v(o,d)){var h=o[d];u[d]=!h||typeof h!="object"||ne.has(h.constructor)?h:he(h)}return u}var W=null;function de(o){W=new WeakMap;var u=K(o);return W=null,u}function K(o){if(!o||typeof o!="object")return o;var u=W.get(o);if(u)return u;if(f(o)){u=[],W.set(o,u);for(var d=0,h=o.length;d<h;++d)u.push(K(o[d]))}else if(ne.has(o.constructor))u=o;else{var g=y(o);u=g===Object.prototype?{}:Object.create(g),W.set(o,u);for(var T in o)v(o,T)&&(u[T]=K(o[T]))}return u}var re={}.toString;function be(o){return re.call(o).slice(8,-1)}var Ie=typeof Symbol<"u"?Symbol.iterator:"@@iterator",qe=typeof Ie=="symbol"?function(o){var u;return o!=null&&(u=o[Ie])&&u.apply(o)}:function(){return null};function tt(o,u){var d=o.indexOf(u);return d>=0&&o.splice(d,1),d>=0}var qt={};function dt(o){var u,d,h,g;if(arguments.length===1){if(f(o))return o.slice();if(this===qt&&typeof o=="string")return[o];if(g=qe(o)){for(d=[];h=g.next(),!h.done;)d.push(h.value);return d}if(o==null)return[o];if(u=o.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=o[u];return d}return[o]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var rn=typeof Symbol<"u"?function(o){return o[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},ae=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],zt=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],En=ae.concat(zt),pe={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ye(o,u){this.name=o,this.message=u}R(ye).from(Error).extend({toString:function(){return this.name+": "+this.message}});function ke(o,u){return o+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,h,g){return g.indexOf(d)===h}).join(`
`)}function te(o,u,d,h){this.failures=u,this.failedKeys=h,this.successCount=d,this.message=ke(o,u)}R(te).from(ye);function De(o,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=ke(o,this.failures)}R(De).from(ye);var ft=En.reduce(function(o,u){return o[u]=u+"Error",o},{}),Ct=ye,xe=En.reduce(function(o,u){var d=u+"Error";function h(g,T){this.name=d,g?typeof g=="string"?(this.message="".concat(g).concat(T?`
 `+T:""),this.inner=T||null):typeof g=="object"&&(this.message="".concat(g.name," ").concat(g.message),this.inner=g):(this.message=pe[u]||d,this.inner=null)}return R(h).from(Ct),o[u]=h,o},{});xe.Syntax=SyntaxError,xe.Type=TypeError,xe.Range=RangeError;var Kr=zt.reduce(function(o,u){return o[u+"Error"]=xe[u],o},{});function Wa(o,u){if(!o||o instanceof ye||o instanceof TypeError||o instanceof SyntaxError||!o.name||!Kr[o.name])return o;var d=new Kr[o.name](u||o.message,o);return"stack"in o&&N(d,"stack",{get:function(){return this.inner.stack}}),d}var mn=En.reduce(function(o,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(o[u+"Error"]=xe[u]),o},{});mn.ModifyError=te,mn.DexieError=ye,mn.BulkError=De;function Ye(){}function Ln(o){return o}function ve(o,u){return o==null||o===Ln?u:function(d){return u(o(d))}}function Ne(o,u){return function(){o.apply(this,arguments),u.apply(this,arguments)}}function Yt(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);d!==void 0&&(arguments[0]=d);var h=this.onsuccess,g=this.onerror;this.onsuccess=null,this.onerror=null;var T=u.apply(this,arguments);return h&&(this.onsuccess=this.onsuccess?Ne(h,this.onsuccess):h),g&&(this.onerror=this.onerror?Ne(g,this.onerror):g),T!==void 0?T:d}}function Ot(o,u){return o===Ye?u:function(){o.apply(this,arguments);var d=this.onsuccess,h=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?Ne(d,this.onsuccess):d),h&&(this.onerror=this.onerror?Ne(h,this.onerror):h)}}function Jn(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments),h=arguments[0];p(h,d);var g=this.onsuccess,T=this.onerror;this.onsuccess=null,this.onerror=null;var z=u.apply(this,arguments);return g&&(this.onsuccess=this.onsuccess?Ne(g,this.onsuccess):g),T&&(this.onerror=this.onerror?Ne(T,this.onerror):T),d===void 0?z===void 0?void 0:z:p(d,z)}}function P(o,u){return o===Ye?u:function(){return u.apply(this,arguments)===!1?!1:o.apply(this,arguments)}}function se(o,u){return o===Ye?u:function(){var d=o.apply(this,arguments);if(d&&typeof d.then=="function"){for(var h=this,g=arguments.length,T=new Array(g);g--;)T[g]=arguments[g];return d.then(function(){return u.apply(h,T)})}return u.apply(this,arguments)}}var ze=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function kt(o,u){ze=o}var Pt={},sn=100,Ja=typeof Promise>"u"?[]:function(){var o=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[o,y(o),o];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,y(u),o]}(),Gr=Ja[0],_t=Ja[1],Oa=Ja[2],qo=_t&&_t.then,ca=Gr&&Gr.constructor,Md=!!Oa;function C2(){queueMicrotask(_2)}var ul=function(o,u){cl.push([o,u]),Yo&&(C2(),Yo=!1)},Rd=!0,Yo=!0,Vr=[],Po=[],Dd=Ln,_a={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Ye,pgp:!1,env:{},finalize:Ye},Te=_a,cl=[],Qr=0,Io=[];function fe(o){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=Te;if(typeof o!="function"){if(o!==Pt)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Ud(this,this._value);return}this._state=null,this._value=null,++u.ref,np(this,o)}var kd={get:function(){var o=Te,u=Qo;function d(h,g){var T=this,z=!o.global&&(o!==Te||u!==Qo),C=z&&!tr(),O=new fe(function(A,D){Bd(T,new tp(ip(h,o,z,C),ip(g,o,z,C),A,D,o))});return this._consoleTask&&(O._consoleTask=this._consoleTask),O}return d.prototype=Pt,d},set:function(o){N(this,"then",o&&o.prototype===Pt?kd:{get:function(){return o},set:kd.set})}};S(fe.prototype,{then:kd,_then:function(o,u){Bd(this,new tp(null,null,o,u,Te))},catch:function(o){if(arguments.length===1)return this.then(null,o);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(h){return h instanceof u?d(h):Ko(h)}):this.then(null,function(h){return h&&h.name===u?d(h):Ko(h)})},finally:function(o){return this.then(function(u){return fe.resolve(o()).then(function(){return u})},function(u){return fe.resolve(o()).then(function(){return Ko(u)})})},timeout:function(o,u){var d=this;return o<1/0?new fe(function(h,g){var T=setTimeout(function(){return g(new xe.Timeout(u))},o);d.then(h,g).finally(clearTimeout.bind(null,T))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&N(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),_a.env=rp();function tp(o,u,d,h,g){this.onFulfilled=typeof o=="function"?o:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=h,this.psd=g}S(fe,{all:function(){var o=dt.apply(null,arguments).map(Zo);return new fe(function(u,d){o.length===0&&u([]);var h=o.length;o.forEach(function(g,T){return fe.resolve(g).then(function(z){o[T]=z,--h||u(o)},d)})})},resolve:function(o){if(o instanceof fe)return o;if(o&&typeof o.then=="function")return new fe(function(d,h){o.then(d,h)});var u=new fe(Pt,!0,o);return u},reject:Ko,race:function(){var o=dt.apply(null,arguments).map(Zo);return new fe(function(u,d){o.map(function(h){return fe.resolve(h).then(u,d)})})},PSD:{get:function(){return Te},set:function(o){return Te=o}},totalEchoes:{get:function(){return Qo}},newPSD:er,usePSD:Zr,scheduler:{get:function(){return ul},set:function(o){ul=o}},rejectionMapper:{get:function(){return Dd},set:function(o){Dd=o}},follow:function(o,u){return new fe(function(d,h){return er(function(g,T){var z=Te;z.unhandleds=[],z.onunhandled=T,z.finalize=Ne(function(){var C=this;A2(function(){C.unhandleds.length===0?g():T(C.unhandleds[0])})},z.finalize),o()},u,d,h)})}}),ca&&(ca.allSettled&&N(fe,"allSettled",function(){var o=dt.apply(null,arguments).map(Zo);return new fe(function(u){o.length===0&&u([]);var d=o.length,h=new Array(d);o.forEach(function(g,T){return fe.resolve(g).then(function(z){return h[T]={status:"fulfilled",value:z}},function(z){return h[T]={status:"rejected",reason:z}}).then(function(){return--d||u(h)})})})}),ca.any&&typeof AggregateError<"u"&&N(fe,"any",function(){var o=dt.apply(null,arguments).map(Zo);return new fe(function(u,d){o.length===0&&d(new AggregateError([]));var h=o.length,g=new Array(h);o.forEach(function(T,z){return fe.resolve(T).then(function(C){return u(C)},function(C){g[z]=C,--h||d(new AggregateError(g))})})})}),ca.withResolvers&&(fe.withResolvers=ca.withResolvers));function np(o,u){try{u(function(d){if(o._state===null){if(d===o)throw new TypeError("A promise cannot be resolved with itself.");var h=o._lib&&Pi();d&&typeof d.then=="function"?np(o,function(g,T){d instanceof fe?d._then(g,T):d.then(g,T)}):(o._state=!0,o._value=d,ap(o)),h&&Ii()}},Ud.bind(null,o))}catch(d){Ud(o,d)}}function Ud(o,u){if(Po.push(u),o._state===null){var d=o._lib&&Pi();u=Dd(u),o._state=!1,o._value=u,M2(o),ap(o),d&&Ii()}}function ap(o){var u=o._listeners;o._listeners=[];for(var d=0,h=u.length;d<h;++d)Bd(o,u[d]);var g=o._PSD;--g.ref||g.finalize(),Qr===0&&(++Qr,ul(function(){--Qr===0&&Hd()},[]))}function Bd(o,u){if(o._state===null){o._listeners.push(u);return}var d=o._state?u.onFulfilled:u.onRejected;if(d===null)return(o._state?u.resolve:u.reject)(o._value);++u.psd.ref,++Qr,ul(O2,[d,o,u])}function O2(o,u,d){try{var h,g=u._value;!u._state&&Po.length&&(Po=[]),h=ze&&u._consoleTask?u._consoleTask.run(function(){return o(g)}):o(g),!u._state&&Po.indexOf(g)===-1&&R2(u),d.resolve(h)}catch(T){d.reject(T)}finally{--Qr===0&&Hd(),--d.psd.ref||d.psd.finalize()}}function _2(){Zr(_a,function(){Pi()&&Ii()})}function Pi(){var o=Rd;return Rd=!1,Yo=!1,o}function Ii(){var o,u,d;do for(;cl.length>0;)for(o=cl,cl=[],d=o.length,u=0;u<d;++u){var h=o[u];h[0].apply(null,h[1])}while(cl.length>0);Rd=!0,Yo=!0}function Hd(){var o=Vr;Vr=[],o.forEach(function(h){h._PSD.onunhandled.call(null,h._value,h)});for(var u=Io.slice(0),d=u.length;d;)u[--d]()}function A2(o){function u(){o(),Io.splice(Io.indexOf(u),1)}Io.push(u),++Qr,ul(function(){--Qr===0&&Hd()},[])}function M2(o){Vr.some(function(u){return u._value===o._value})||Vr.push(o)}function R2(o){for(var u=Vr.length;u;)if(Vr[--u]._value===o._value){Vr.splice(u,1);return}}function Ko(o){return new fe(Pt,!1,o)}function ht(o,u){var d=Te;return function(){var h=Pi(),g=Te;try{return nr(d,!0),o.apply(this,arguments)}catch(T){u&&u(T)}finally{nr(g,!1),h&&Ii()}}}var Ut={awaits:0,echoes:0,id:0},D2=0,Go=[],Vo=0,Qo=0,k2=0;function er(o,u,d,h){var g=Te,T=Object.create(g);T.parent=g,T.ref=0,T.global=!1,T.id=++k2,_a.env,T.env=Md?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},u&&p(T,u),++g.ref,T.finalize=function(){--this.parent.ref||this.parent.finalize()};var z=Zr(T,o,d,h);return T.ref===0&&T.finalize(),z}function Ki(){return Ut.id||(Ut.id=++D2),++Ut.awaits,Ut.echoes+=sn,Ut.id}function tr(){return Ut.awaits?(--Ut.awaits===0&&(Ut.id=0),Ut.echoes=Ut.awaits*sn,!0):!1}(""+qo).indexOf("[native code]")===-1&&(Ki=tr=Ye);function Zo(o){return Ut.echoes&&o&&o.constructor===ca?(Ki(),o.then(function(u){return tr(),u},function(u){return tr(),St(u)})):o}function U2(o){++Qo,(!Ut.echoes||--Ut.echoes===0)&&(Ut.echoes=Ut.awaits=Ut.id=0),Go.push(Te),nr(o,!0)}function B2(){var o=Go[Go.length-1];Go.pop(),nr(o,!1)}function nr(o,u){var d=Te;if((u?Ut.echoes&&(!Vo++||o!==Te):Vo&&(!--Vo||o!==Te))&&queueMicrotask(u?U2.bind(null,o):B2),o!==Te&&(Te=o,d===_a&&(_a.env=rp()),Md)){var h=_a.env.Promise,g=o.env;(d.global||o.global)&&(Object.defineProperty(l,"Promise",g.PromiseProp),h.all=g.all,h.race=g.race,h.resolve=g.resolve,h.reject=g.reject,g.allSettled&&(h.allSettled=g.allSettled),g.any&&(h.any=g.any))}}function rp(){var o=l.Promise;return Md?{Promise:o,PromiseProp:Object.getOwnPropertyDescriptor(l,"Promise"),all:o.all,race:o.race,allSettled:o.allSettled,any:o.any,resolve:o.resolve,reject:o.reject}:{}}function Zr(o,u,d,h,g){var T=Te;try{return nr(o,!0),u(d,h,g)}finally{nr(T,!1)}}function ip(o,u,d,h){return typeof o!="function"?o:function(){var g=Te;d&&Ki(),nr(u,!0);try{return o.apply(this,arguments)}finally{nr(g,!1),h&&queueMicrotask(tr)}}}function Ld(o){Promise===ca&&Ut.echoes===0?Vo===0?o():enqueueNativeMicroTask(o):setTimeout(o,0)}var St=fe.reject;function $d(o,u,d,h){if(!o.idbdb||!o._state.openComplete&&!Te.letThrough&&!o._vip){if(o._state.openComplete)return St(new xe.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen)return St(new xe.DatabaseClosed);o.open().catch(Ye)}return o._state.dbReadyPromise.then(function(){return $d(o,u,d,h)})}else{var g=o._createTransaction(u,d,o._dbSchema);try{g.create(),o._state.PR1398_maxLoop=3}catch(T){return T.name===ft.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return $d(o,u,d,h)})):St(T)}return g._promise(u,function(T,z){return er(function(){return Te.trans=g,h(T,z,g)})}).then(function(T){if(u==="readwrite")try{g.idbtrans.commit()}catch{}return u==="readonly"?T:g._completion.then(function(){return T})})}}var sp="4.4.7",Xr="￿",qd=-1/0,Aa="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",lp="String expected.",op=1e3,Xo="__dbnames",Yd="readonly",Pd="readwrite";function Fr(o,u){return o?u?function(){return o.apply(this,arguments)&&u.apply(this,arguments)}:o:u}var up={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function Fo(o){return typeof o=="string"&&!/\./.test(o)?function(u){return u[o]===void 0&&o in u&&(u=de(u),delete u[o]),u}:function(u){return u}}function cp(){throw xe.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Pe(o,u){try{var d=dp(o),h=dp(u);if(d!==h)return d==="Array"?1:h==="Array"?-1:d==="binary"?1:h==="binary"?-1:d==="string"?1:h==="string"?-1:d==="Date"?1:h!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return o>u?1:o<u?-1:0;case"binary":return L2(fp(o),fp(u));case"Array":return H2(o,u)}}catch{}return NaN}function H2(o,u){for(var d=o.length,h=u.length,g=d<h?d:h,T=0;T<g;++T){var z=Pe(o[T],u[T]);if(z!==0)return z}return d===h?0:d<h?-1:1}function L2(o,u){for(var d=o.length,h=u.length,g=d<h?d:h,T=0;T<g;++T)if(o[T]!==u[T])return o[T]<u[T]?-1:1;return d===h?0:d<h?-1:1}function dp(o){var u=typeof o;if(u!=="object")return u;if(ArrayBuffer.isView(o))return"binary";var d=be(o);return d==="ArrayBuffer"?"binary":d}function fp(o){return o instanceof Uint8Array?o:ArrayBuffer.isView(o)?new Uint8Array(o.buffer,o.byteOffset,o.byteLength):new Uint8Array(o)}function Wo(o,u,d){var h=o.schema.yProps;return h?(u&&d.numFailures>0&&(u=u.filter(function(g,T){return!d.failures[T]})),Promise.all(h.map(function(g){var T=g.updatesTable;return u?o.db.table(T).where("k").anyOf(u).delete():o.db.table(T).clear()})).then(function(){return d})):d}var dl=function(){function o(u){this["@@propmod"]=u}return o.prototype.execute=function(u){var d,h=this["@@propmod"];if(h.add!==void 0){var g=h.add;if(f(g))return i(i([],f(u)?u:[],!0),g).sort();if(typeof g=="number")return(Number(u)||0)+g;if(typeof g=="bigint")try{return BigInt(u)+g}catch{return BigInt(0)+g}throw new TypeError("Invalid term ".concat(g))}if(h.remove!==void 0){var T=h.remove;if(f(T))return f(u)?u.filter(function(C){return!T.includes(C)}).sort():[];if(typeof T=="number")return Number(u)-T;if(typeof T=="bigint")try{return BigInt(u)-T}catch{return BigInt(0)-T}throw new TypeError("Invalid subtrahend ".concat(T))}var z=(d=h.replacePrefix)===null||d===void 0?void 0:d[0];return z&&typeof u=="string"&&u.startsWith(z)?h.replacePrefix[1]+u.substring(z.length):u},o}();function hp(o,u){for(var d=c(u),h=d.length,g=!1,T=0;T<h;++T){var z=d[T],C=u[z],O=me(o,z);C instanceof dl?(ce(o,z,C.execute(O)),g=!0):O!==C&&(ce(o,z,C),g=!0)}return g}var mp=function(){function o(){}return o.prototype._trans=function(u,d,h){var g=this._tx||Te.trans,T=this.name,z=ze&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function C(D,B,L){if(!L.schema[T])throw new xe.NotFound("Table "+T+" not part of transaction");return d(L.idbtrans,L)}var O=Pi();try{var A=g&&g.db._novip===this.db._novip?g===Te.trans?g._promise(u,C,h):er(function(){return g._promise(u,C,h)},{trans:g,transless:Te.transless||Te}):$d(this.db,u,[this.name],C);return z&&(A._consoleTask=z,A=A.catch(function(D){return console.trace(D),St(D)})),A}finally{O&&Ii()}},o.prototype.get=function(u,d){var h=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?St(new xe.Type("Invalid argument to Table.get()")):this._trans("readonly",function(g){return h.core.get({trans:g,key:u}).then(function(T){return h.hook.reading.fire(T)})}).then(d)},o.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(f(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=c(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var h=this.schema.indexes.concat(this.schema.primKey).filter(function(D){if(D.compound&&d.every(function(L){return D.keyPath.indexOf(L)>=0})){for(var B=0;B<d.length;++B)if(d.indexOf(D.keyPath[B])===-1)return!1;return!0}return!1}).sort(function(D,B){return D.keyPath.length-B.keyPath.length})[0];if(h&&this.db._maxKey!==Xr){var g=h.keyPath.slice(0,d.length);return this.where(g).equals(g.map(function(D){return u[D]}))}!h&&ze&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var T=this.schema.idxByName;function z(D,B){return Pe(D,B)===0}var C=d.reduce(function(D,B){var L=D[0],Z=D[1],k=T[B],U=u[B];return[L||k,L||!k?Fr(Z,k&&k.multi?function(Y){var $=me(Y,B);return f($)&&$.some(function(J){return z(U,J)})}:function(Y){return z(U,me(Y,B))}):Z]},[null,null]),O=C[0],A=C[1];return O?this.where(O.name).equals(u[O.keyPath]).filter(A):h?this.filter(A):this.where(d).equals("")},o.prototype.filter=function(u){return this.toCollection().and(u)},o.prototype.count=function(u){return this.toCollection().count(u)},o.prototype.offset=function(u){return this.toCollection().offset(u)},o.prototype.limit=function(u){return this.toCollection().limit(u)},o.prototype.each=function(u){return this.toCollection().each(u)},o.prototype.toArray=function(u){return this.toCollection().toArray(u)},o.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},o.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,f(u)?"[".concat(u.join("+"),"]"):u))},o.prototype.reverse=function(){return this.toCollection().reverse()},o.prototype.mapToClass=function(u){var d=this,h=d.db,g=d.name;this.schema.mappedClass=u,u.prototype instanceof cp&&(u=function(O){a(A,O);function A(){return O!==null&&O.apply(this,arguments)||this}return Object.defineProperty(A.prototype,"db",{get:function(){return h},enumerable:!1,configurable:!0}),A.prototype.table=function(){return g},A}(u));for(var T=new Set,z=u.prototype;z;z=y(z))Object.getOwnPropertyNames(z).forEach(function(O){return T.add(O)});var C=function(O){if(!O)return O;var A=Object.create(u.prototype);for(var D in O)if(!T.has(D))try{A[D]=O[D]}catch{}return A};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=C,this.hook("reading",C),u},o.prototype.defineClass=function(){function u(d){p(this,d)}return this.mapToClass(u)},o.prototype.add=function(u,d){var h=this,g=this.schema.primKey,T=g.auto,z=g.keyPath,C=u;return z&&T&&(C=Fo(z)(u)),this._trans("readwrite",function(O){return h.core.mutate({trans:O,type:"add",keys:d!=null?[d]:null,values:[C]})}).then(function(O){return O.numFailures?fe.reject(O.failures[0]):O.lastResult}).then(function(O){if(z)try{ce(u,z,O)}catch{}return O})},o.prototype.upsert=function(u,d){var h=this,g=this.schema.primKey.keyPath;return this._trans("readwrite",function(T){return h.core.get({trans:T,key:u}).then(function(z){var C=z??{};return hp(C,d),g&&ce(C,g,u),h.core.mutate({trans:T,type:"put",values:[C],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(O){return O.numFailures?fe.reject(O.failures[0]):!!z})})})},o.prototype.update=function(u,d){if(typeof u=="object"&&!f(u)){var h=me(u,this.schema.primKey.keyPath);return h===void 0?St(new xe.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(h).modify(d)}else return this.where(":id").equals(u).modify(d)},o.prototype.put=function(u,d){var h=this,g=this.schema.primKey,T=g.auto,z=g.keyPath,C=u;return z&&T&&(C=Fo(z)(u)),this._trans("readwrite",function(O){return h.core.mutate({trans:O,type:"put",values:[C],keys:d!=null?[d]:null})}).then(function(O){return O.numFailures?fe.reject(O.failures[0]):O.lastResult}).then(function(O){if(z)try{ce(u,z,O)}catch{}return O})},o.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(h){return d.core.mutate({trans:h,type:"delete",keys:[u]}).then(function(g){return Wo(d,[u],g)}).then(function(g){return g.numFailures?fe.reject(g.failures[0]):void 0})})},o.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:up}).then(function(h){return Wo(u,null,h)})}).then(function(d){return d.numFailures?fe.reject(d.failures[0]):void 0})},o.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(h){return d.core.getMany({keys:u,trans:h}).then(function(g){return g.map(function(T){return d.hook.reading.fire(T)})})})},o.prototype.bulkAdd=function(u,d,h){var g=this,T=Array.isArray(d)?d:void 0;h=h||(T?void 0:d);var z=h?h.allKeys:void 0;return this._trans("readwrite",function(C){var O=g.schema.primKey,A=O.auto,D=O.keyPath;if(D&&T)throw new xe.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var B=u.length,L=D&&A?u.map(Fo(D)):u;return g.core.mutate({trans:C,type:"add",keys:T,values:L,wantResults:z}).then(function(Z){var k=Z.numFailures,U=Z.results,Y=Z.lastResult,$=Z.failures,J=z?U:Y;if(k===0)return J;throw new De("".concat(g.name,".bulkAdd(): ").concat(k," of ").concat(B," operations failed"),$)})})},o.prototype.bulkPut=function(u,d,h){var g=this,T=Array.isArray(d)?d:void 0;h=h||(T?void 0:d);var z=h?h.allKeys:void 0;return this._trans("readwrite",function(C){var O=g.schema.primKey,A=O.auto,D=O.keyPath;if(D&&T)throw new xe.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new xe.InvalidArgument("Arguments objects and keys must have the same length");var B=u.length,L=D&&A?u.map(Fo(D)):u;return g.core.mutate({trans:C,type:"put",keys:T,values:L,wantResults:z}).then(function(Z){var k=Z.numFailures,U=Z.results,Y=Z.lastResult,$=Z.failures,J=z?U:Y;if(k===0)return J;throw new De("".concat(g.name,".bulkPut(): ").concat(k," of ").concat(B," operations failed"),$)})})},o.prototype.bulkUpdate=function(u){var d=this,h=u.map(function(z){return z.key}),g=u.map(function(z){return z.changes}),T=[];return this._trans("readwrite",function(z){var C=d.core;return C.getMany({trans:z,keys:h,cache:"clone"}).then(function(O){var A=C.schema.primaryKey,D=A.outbound,B=A.extractKey,L=[],Z=[];u.forEach(function(U,Y){var $=U.key,J=U.changes,X=O[Y];if(X){for(var I=0,Q=Object.keys(J);I<Q.length;I++){var ue=Q[I];ce(X,ue,J[ue])}if(!D&&Pe(B(X),$)!==0)throw new xe.Constraint("Cannot update primary key in bulkUpdate()");T.push(Y),L.push($),Z.push(X)}});var k=L.length;return C.mutate({trans:z,type:"put",keys:L,values:Z,updates:{keys:h,changeSpecs:g}}).then(function(U){var Y=U.numFailures,$=U.failures;if(Y===0)return k;for(var J=0,X=Object.keys($);J<X.length;J++){var I=X[J],Q=T[Number(I)];if(Q!=null){var ue=$[I];delete $[I],$[Q]=ue}}throw new De("".concat(d.name,".bulkUpdate(): ").concat(Y," of ").concat(k," operations failed"),$)})})})},o.prototype.bulkDelete=function(u){var d=this,h=u.length;return this._trans("readwrite",function(g){return d.core.mutate({trans:g,type:"delete",keys:u}).then(function(T){return Wo(d,u,T)})}).then(function(g){var T=g.numFailures,z=g.lastResult,C=g.failures;if(T===0)return z;throw new De("".concat(d.name,".bulkDelete(): ").concat(T," of ").concat(h," operations failed"),C)})},o}();function fl(o){var u={},d=function(C,O){if(O){for(var A=arguments.length,D=new Array(A-1);--A;)D[A-1]=arguments[A];return u[C].subscribe.apply(null,D),o}else if(typeof C=="string")return u[C]};d.addEventType=T;for(var h=1,g=arguments.length;h<g;++h)T(arguments[h]);return d;function T(C,O,A){if(typeof C=="object")return z(C);O||(O=P),A||(A=Ye);var D={subscribers:[],fire:A,subscribe:function(B){D.subscribers.indexOf(B)===-1&&(D.subscribers.push(B),D.fire=O(D.fire,B))},unsubscribe:function(B){D.subscribers=D.subscribers.filter(function(L){return L!==B}),D.fire=D.subscribers.reduce(O,A)}};return u[C]=d[C]=D,D}function z(C){c(C).forEach(function(O){var A=C[O];if(f(A))T(O,C[O][0],C[O][1]);else if(A==="asap")var D=T(O,Ln,function(){for(var L=arguments.length,Z=new Array(L);L--;)Z[L]=arguments[L];D.subscribers.forEach(function(k){F(function(){k.apply(null,Z)})})});else throw new xe.InvalidArgument("Invalid event config")})}}function hl(o,u){return R(u).from({prototype:o}),u}function $2(o){return hl(mp.prototype,function(d,h,g){this.db=o,this._tx=g,this.name=d,this.schema=h,this.hook=o._allTables[d]?o._allTables[d].hook:fl(null,{creating:[Yt,Ye],reading:[ve,Ln],updating:[Jn,Ye],deleting:[Ot,Ye]})})}function Gi(o,u){return!(o.filter||o.algorithm||o.or)&&(u?o.justLimit:!o.replayFilter)}function Id(o,u){o.filter=Fr(o.filter,u)}function Kd(o,u,d){var h=o.replayFilter;o.replayFilter=h?function(){return Fr(h(),u())}:u,o.justLimit=d&&!h}function q2(o,u){o.isMatch=Fr(o.isMatch,u)}function Jo(o,u){if(o.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(o.index);if(!d)throw new xe.Schema("KeyPath "+o.index+" on object store "+u.name+" is not indexed");return d}function pp(o,u,d){var h=Jo(o,u.schema);return u.openCursor({trans:d,values:!o.keysOnly,reverse:o.dir==="prev",unique:!!o.unique,query:{index:h,range:o.range}})}function eu(o,u,d,h){var g=o.replayFilter?Fr(o.filter,o.replayFilter()):o.filter;if(o.or){var T={},z=function(C,O,A){if(!g||g(O,A,function(L){return O.stop(L)},function(L){return O.fail(L)})){var D=O.primaryKey,B=""+D;B==="[object ArrayBuffer]"&&(B=""+new Uint8Array(D)),v(T,B)||(T[B]=!0,u(C,O,A))}};return Promise.all([o.or._iterate(z,d),vp(pp(o,h,d),o.algorithm,z,!o.keysOnly&&o.valueMapper)])}else return vp(pp(o,h,d),Fr(o.algorithm,g),u,!o.keysOnly&&o.valueMapper)}function vp(o,u,d,h){var g=h?function(z,C,O){return d(h(z),C,O)}:d,T=ht(g);return o.then(function(z){if(z)return z.start(function(){var C=function(){return z.continue()};(!u||u(z,function(O){return C=O},function(O){z.stop(O),C=Ye},function(O){z.fail(O),C=Ye}))&&T(z.value,z,function(O){return C=O}),C()})})}var Y2=function(){function o(){}return o.prototype._read=function(u,d){var h=this._ctx;return h.error?h.table._trans(null,St.bind(null,h.error)):h.table._trans("readonly",u).then(d)},o.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,St.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},o.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=Fr(d.algorithm,u)},o.prototype._iterate=function(u,d){return eu(this._ctx,u,d,this._ctx.table.core)},o.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),h=Object.create(this._ctx);return u&&p(h,u),d._ctx=h,d},o.prototype.raw=function(){return this._ctx.valueMapper=null,this},o.prototype.each=function(u){var d=this._ctx;return this._read(function(h){return eu(d,u,h,d.table.core)})},o.prototype.count=function(u){var d=this;return this._read(function(h){var g=d._ctx,T=g.table.core;if(Gi(g,!0))return T.count({trans:h,query:{index:Jo(g,T.schema),range:g.range}}).then(function(C){return Math.min(C,g.limit)});var z=0;return eu(g,function(){return++z,!1},h,T).then(function(){return z})}).then(u)},o.prototype.sortBy=function(u,d){var h=u.split(".").reverse(),g=h[0],T=h.length-1;function z(A,D){return D?z(A[h[D]],D-1):A[g]}var C=this._ctx.dir==="next"?1:-1;function O(A,D){var B=z(A,T),L=z(D,T);return Pe(B,L)*C}return this.toArray(function(A){return A.slice().sort(O)}).then(d)},o.prototype.toArray=function(u){var d=this;return this._read(function(h){var g=d._ctx;if(Gi(g,!0)&&g.limit>0){var T=g.valueMapper,z=Jo(g,g.table.core.schema);return g.table.core.query({trans:h,limit:g.limit,values:!0,direction:g.dir==="prev"?"prev":void 0,query:{index:z,range:g.range}}).then(function(O){var A=O.result;return T?A.map(T):A})}else{var C=[];return eu(g,function(O){return C.push(O)},h,g.table.core).then(function(){return C})}},u)},o.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,Gi(d)?Kd(d,function(){var h=u;return function(g,T){return h===0?!0:h===1?(--h,!1):(T(function(){g.advance(h),h=0}),!1)}}):Kd(d,function(){var h=u;return function(){return--h<0}}),this)},o.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),Kd(this._ctx,function(){var d=u;return function(h,g,T){return--d<=0&&g(T),d>=0}},!0),this},o.prototype.until=function(u,d){return Id(this._ctx,function(h,g,T){return u(h.value)?(g(T),d):!0}),this},o.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},o.prototype.last=function(u){return this.reverse().first(u)},o.prototype.filter=function(u){return Id(this._ctx,function(d){return u(d.value)}),q2(this._ctx,u),this},o.prototype.and=function(u){return this.filter(u)},o.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},o.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},o.prototype.desc=function(){return this.reverse()},o.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,g){u(g.key,g)})},o.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},o.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(h,g){u(g.primaryKey,g)})},o.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var h=[];return this.each(function(g,T){h.push(T.key)}).then(function(){return h}).then(u)},o.prototype.primaryKeys=function(u){var d=this._ctx;if(Gi(d,!0)&&d.limit>0)return this._read(function(g){var T=Jo(d,d.table.core.schema);return d.table.core.query({trans:g,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:T,range:d.range}})}).then(function(g){var T=g.result;return T}).then(u);d.keysOnly=!d.isMatch;var h=[];return this.each(function(g,T){h.push(T.primaryKey)}).then(function(){return h}).then(u)},o.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},o.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},o.prototype.lastKey=function(u){return this.reverse().firstKey(u)},o.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var h={};return Id(this._ctx,function(g){var T=g.primaryKey.toString(),z=v(h,T);return h[T]=!0,!z}),this},o.prototype.modify=function(u){var d=this,h=this._ctx;return this._write(function(g){var T;typeof u=="function"?T=u:T=function($){return hp($,u)};var z=h.table.core,C=z.schema.primaryKey,O=C.outbound,A=C.extractKey,D=200,B=d.db._options.modifyChunkSize;B&&(typeof B=="object"?D=B[z.name]||B["*"]||200:D=B);var L=[],Z=0,k=[],U=function($,J){var X=J.failures,I=J.numFailures;Z+=$-I;for(var Q=0,ue=c(X);Q<ue.length;Q++){var le=ue[Q];L.push(X[le])}},Y=u===yp;return d.clone().primaryKeys().then(function($){var J=Gi(h)&&h.limit===1/0&&(typeof u!="function"||Y)&&{index:h.index,range:h.range},X=function(I){var Q=Math.min(D,$.length-I),ue=$.slice(I,I+Q);return(Y?Promise.resolve([]):z.getMany({trans:g,keys:ue,cache:"immutable"})).then(function(le){var oe=[],Se=[],Le=O?[]:null,Ee=Y?ue:[];if(!Y)for(var we=0;we<Q;++we){var Ce=le[we],_e={value:de(Ce),primKey:$[I+we]};T.call(_e,_e.value,_e)!==!1&&(_e.value==null?Ee.push($[I+we]):!O&&Pe(A(Ce),A(_e.value))!==0?(Ee.push($[I+we]),oe.push(_e.value)):(Se.push(_e.value),O&&Le.push($[I+we])))}return Promise.resolve(oe.length>0&&z.mutate({trans:g,type:"add",values:oe}).then(function(st){for(var je in st.failures)Ee.splice(parseInt(je),1);U(oe.length,st)})).then(function(){return(Se.length>0||J&&typeof u=="object")&&z.mutate({trans:g,type:"put",keys:Le,values:Se,criteria:J,changeSpec:typeof u!="function"&&u,isAdditionalChunk:I>0}).then(function(st){return U(Se.length,st)})}).then(function(){return(Ee.length>0||J&&Y)&&z.mutate({trans:g,type:"delete",keys:Ee,criteria:J,isAdditionalChunk:I>0}).then(function(st){return Wo(h.table,Ee,st)}).then(function(st){return U(Ee.length,st)})}).then(function(){return $.length>I+Q&&X(I+D)})})};return X(0).then(function(){if(L.length>0)throw new te("Error modifying one or more objects",L,Z,k);return $.length})})})},o.prototype.delete=function(){var u=this._ctx,d=u.range;return Gi(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(h){var g=u.table.core.schema.primaryKey,T=d;return u.table.core.count({trans:h,query:{index:g,range:T}}).then(function(z){return u.table.core.mutate({trans:h,type:"deleteRange",range:T}).then(function(C){var O=C.failures,A=C.numFailures;if(A)throw new te("Could not delete some values",Object.keys(O).map(function(D){return O[D]}),z-A);return z-A})})}):this.modify(yp)},o}(),yp=function(o,u){return u.value=null};function P2(o){return hl(Y2.prototype,function(d,h){this.db=o;var g=up,T=null;if(h)try{g=h()}catch(A){T=A}var z=d._ctx,C=z.table,O=C.hook.reading.fire;this._ctx={table:C,index:z.index,isPrimKey:!z.index||C.schema.primKey.keyPath&&z.index===C.schema.primKey.name,range:g,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:T,or:z.or,valueMapper:O!==Ln?O:null}})}function I2(o,u){return o<u?-1:o===u?0:1}function K2(o,u){return o>u?-1:o===u?0:1}function jn(o,u,d){var h=o instanceof bp?new o.Collection(o):o;return h._ctx.error=d?new d(u):new TypeError(u),h}function Vi(o){var u=new o.Collection(o,function(){return gp("")});return u._addAlgorithm(function(){return!1}),u}function G2(o){return o==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function V2(o){return o==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function Q2(o,u,d,h,g,T){for(var z=Math.min(o.length,h.length),C=-1,O=0;O<z;++O){var A=u[O];if(A!==h[O])return g(o[O],d[O])<0?o.substr(0,O)+d[O]+d.substr(O+1):g(o[O],h[O])<0?o.substr(0,O)+h[O]+d.substr(O+1):C>=0?o.substr(0,C)+u[C]+d.substr(C+1):null;g(o[O],A)<0&&(C=O)}return z<h.length&&T==="next"?o+d.substr(o.length):z<o.length&&T==="prev"?o.substr(0,d.length):C<0?null:o.substr(0,C)+h[C]+d.substr(C+1)}function tu(o,u,d,h){var g,T,z,C,O,A,D,B=d.length;if(!d.every(function(U){return typeof U=="string"}))return jn(o,lp);function L(U){g=G2(U),T=V2(U),z=U==="next"?I2:K2;var Y=d.map(function($){return{lower:T($),upper:g($)}}).sort(function($,J){return z($.lower,J.lower)});C=Y.map(function($){return $.upper}),O=Y.map(function($){return $.lower}),A=U,D=U==="next"?"":h}L("next");var Z=new o.Collection(o,function(){return ar(C[0],O[B-1]+h)});Z._ondirectionchange=function(U){L(U)};var k=0;return Z._addAlgorithm(function(U,Y,$){var J=U.key;if(typeof J!="string")return!1;var X=T(J);if(u(X,O,k))return!0;for(var I=null,Q=k;Q<B;++Q){var ue=Q2(J,X,C[Q],O[Q],z,A);ue===null&&I===null?k=Q+1:(I===null||z(I,ue)>0)&&(I=ue)}return Y(I!==null?function(){U.continue(I+D)}:$),!1}),Z}function ar(o,u,d,h){return{type:2,lower:o,upper:u,lowerOpen:d,upperOpen:h}}function gp(o){return{type:1,lower:o,upper:o}}var bp=function(){function o(){}return Object.defineProperty(o.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),o.prototype.between=function(u,d,h,g){h=h!==!1,g=g===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(h||g)&&!(h&&g)?Vi(this):new this.Collection(this,function(){return ar(u,d,!h,!g)})}catch{return jn(this,Aa)}},o.prototype.equals=function(u){return u==null?jn(this,Aa):new this.Collection(this,function(){return gp(u)})},o.prototype.above=function(u){return u==null?jn(this,Aa):new this.Collection(this,function(){return ar(u,void 0,!0)})},o.prototype.aboveOrEqual=function(u){return u==null?jn(this,Aa):new this.Collection(this,function(){return ar(u,void 0,!1)})},o.prototype.below=function(u){return u==null?jn(this,Aa):new this.Collection(this,function(){return ar(void 0,u,!1,!0)})},o.prototype.belowOrEqual=function(u){return u==null?jn(this,Aa):new this.Collection(this,function(){return ar(void 0,u)})},o.prototype.startsWith=function(u){return typeof u!="string"?jn(this,lp):this.between(u,u+Xr,!0,!0)},o.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):tu(this,function(d,h){return d.indexOf(h[0])===0},[u],Xr)},o.prototype.equalsIgnoreCase=function(u){return tu(this,function(d,h){return d===h[0]},[u],"")},o.prototype.anyOfIgnoreCase=function(){var u=dt.apply(qt,arguments);return u.length===0?Vi(this):tu(this,function(d,h){return h.indexOf(d)!==-1},u,"")},o.prototype.startsWithAnyOfIgnoreCase=function(){var u=dt.apply(qt,arguments);return u.length===0?Vi(this):tu(this,function(d,h){return h.some(function(g){return d.indexOf(g)===0})},u,Xr)},o.prototype.anyOf=function(){var u=this,d=dt.apply(qt,arguments),h=this._cmp;try{d.sort(h)}catch{return jn(this,Aa)}if(d.length===0)return Vi(this);var g=new this.Collection(this,function(){return ar(d[0],d[d.length-1])});g._ondirectionchange=function(z){h=z==="next"?u._ascending:u._descending,d.sort(h)};var T=0;return g._addAlgorithm(function(z,C,O){for(var A=z.key;h(A,d[T])>0;)if(++T,T===d.length)return C(O),!1;return h(A,d[T])===0?!0:(C(function(){z.continue(d[T])}),!1)}),g},o.prototype.notEqual=function(u){return this.inAnyRange([[qd,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},o.prototype.noneOf=function(){var u=dt.apply(qt,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return jn(this,Aa)}var d=u.reduce(function(h,g){return h?h.concat([[h[h.length-1][1],g]]):[[qd,g]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},o.prototype.inAnyRange=function(u,d){var h=this,g=this._cmp,T=this._ascending,z=this._descending,C=this._min,O=this._max;if(u.length===0)return Vi(this);if(!u.every(function(Q){return Q[0]!==void 0&&Q[1]!==void 0&&T(Q[0],Q[1])<=0}))return jn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",xe.InvalidArgument);var A=!d||d.includeLowers!==!1,D=d&&d.includeUppers===!0;function B(Q,ue){for(var le=0,oe=Q.length;le<oe;++le){var Se=Q[le];if(g(ue[0],Se[1])<0&&g(ue[1],Se[0])>0){Se[0]=C(Se[0],ue[0]),Se[1]=O(Se[1],ue[1]);break}}return le===oe&&Q.push(ue),Q}var L=T;function Z(Q,ue){return L(Q[0],ue[0])}var k;try{k=u.reduce(B,[]),k.sort(Z)}catch{return jn(this,Aa)}var U=0,Y=D?function(Q){return T(Q,k[U][1])>0}:function(Q){return T(Q,k[U][1])>=0},$=A?function(Q){return z(Q,k[U][0])>0}:function(Q){return z(Q,k[U][0])>=0};function J(Q){return!Y(Q)&&!$(Q)}var X=Y,I=new this.Collection(this,function(){return ar(k[0][0],k[k.length-1][1],!A,!D)});return I._ondirectionchange=function(Q){Q==="next"?(X=Y,L=T):(X=$,L=z),k.sort(Z)},I._addAlgorithm(function(Q,ue,le){for(var oe=Q.key;X(oe);)if(++U,U===k.length)return ue(le),!1;return J(oe)?!0:(h._cmp(oe,k[U][1])===0||h._cmp(oe,k[U][0])===0||ue(function(){L===T?Q.continue(k[U][0]):Q.continue(k[U][1])}),!1)}),I},o.prototype.startsWithAnyOf=function(){var u=dt.apply(qt,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?Vi(this):this.inAnyRange(u.map(function(d){return[d,d+Xr]})):jn(this,"startsWithAnyOf() only works with strings")},o}();function Z2(o){return hl(bp.prototype,function(d,h,g){if(this.db=o,this._ctx={table:d,index:h===":id"?null:h,or:g},this._cmp=this._ascending=Pe,this._descending=function(T,z){return Pe(z,T)},this._max=function(T,z){return Pe(T,z)>0?T:z},this._min=function(T,z){return Pe(T,z)<0?T:z},this._IDBKeyRange=o._deps.IDBKeyRange,!this._IDBKeyRange)throw new xe.MissingAPI})}function ea(o){return ht(function(u){return ml(u),o(u.target.error),!1})}function ml(o){o.stopPropagation&&o.stopPropagation(),o.preventDefault&&o.preventDefault()}var nu="storagemutated",Gd="x-storagemutated-1",rr=fl(null,nu),X2=function(){function o(){}return o.prototype._lock=function(){return G(!Te.global),++this._reculock,this._reculock===1&&!Te.global&&(Te.lockOwnerFor=this),this},o.prototype._unlock=function(){if(G(!Te.global),--this._reculock===0)for(Te.global||(Te.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{Zr(u[1],u[0])}catch{}}return this},o.prototype._locked=function(){return this._reculock&&Te.lockOwnerFor!==this},o.prototype.create=function(u){var d=this;if(!this.mode)return this;var h=this.db.idbdb,g=this.db._state.dbOpenError;if(G(!this.idbtrans),!u&&!h)switch(g&&g.name){case"DatabaseClosedError":throw new xe.DatabaseClosed(g);case"MissingAPIError":throw new xe.MissingAPI(g.message,g);default:throw new xe.OpenFailed(g)}if(!this.active)throw new xe.TransactionInactive;return G(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):h.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=ht(function(T){ml(T),d._reject(u.error)}),u.onabort=ht(function(T){ml(T),d.active&&d._reject(new xe.Abort(u.error)),d.active=!1,d.on("abort").fire(T)}),u.oncomplete=ht(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&rr.storagemutated.fire(u.mutatedParts)}),this},o.prototype._promise=function(u,d,h){var g=this;if(u==="readwrite"&&this.mode!=="readwrite")return St(new xe.ReadOnly("Transaction is readonly"));if(!this.active)return St(new xe.TransactionInactive);if(this._locked())return new fe(function(z,C){g._blockedFuncs.push([function(){g._promise(u,d,h).then(z,C)},Te])});if(h)return er(function(){var z=new fe(function(C,O){g._lock();var A=d(C,O,g);A&&A.then&&A.then(C,O)});return z.finally(function(){return g._unlock()}),z._lib=!0,z});var T=new fe(function(z,C){var O=d(z,C,g);O&&O.then&&O.then(z,C)});return T._lib=!0,T},o.prototype._root=function(){return this.parent?this.parent._root():this},o.prototype.waitFor=function(u){var d=this._root(),h=fe.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return h});else{d._waitingFor=h,d._waitingQueue=[];var g=d.idbtrans.objectStore(d.storeNames[0]);(function z(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(g.get(-1/0).onsuccess=z)})()}var T=d._waitingFor;return new fe(function(z,C){h.then(function(O){return d._waitingQueue.push(ht(z.bind(null,O)))},function(O){return d._waitingQueue.push(ht(C.bind(null,O)))}).finally(function(){d._waitingFor===T&&(d._waitingFor=null)})})},o.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new xe.Abort))},o.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(v(d,u))return d[u];var h=this.schema[u];if(!h)throw new xe.NotFound("Table "+u+" not part of transaction");var g=new this.db.Table(u,h,this);return g.core=this.db.core.table(u),d[u]=g,g},o}();function F2(o){return hl(X2.prototype,function(d,h,g,T,z){var C=this;d!=="readonly"&&h.forEach(function(O){var A,D=(A=g[O])===null||A===void 0?void 0:A.yProps;D&&(h=h.concat(D.map(function(B){return B.updatesTable})))}),this.db=o,this.mode=d,this.storeNames=h,this.schema=g,this.chromeTransactionDurability=T,this.idbtrans=null,this.on=fl(this,"complete","error","abort"),this.parent=z||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(O,A){C._resolve=O,C._reject=A}),this._completion.then(function(){C.active=!1,C.on.complete.fire()},function(O){var A=C.active;return C.active=!1,C.on.error.fire(O),C.parent?C.parent._reject(O):A&&C.idbtrans&&C.idbtrans.abort(),St(O)})})}function Vd(o,u,d,h,g,T,z,C){return{name:o,keyPath:u,unique:d,multi:h,auto:g,compound:T,src:(d&&!z?"&":"")+(h?"*":"")+(g?"++":"")+xp(u),type:C}}function xp(o){return typeof o=="string"?o:o?"["+[].join.call(o,"+")+"]":""}function Qd(o,u,d){return{name:o,primKey:u,indexes:d,mappedClass:null,idxByName:ee(d,function(h){return[h.name,h]})}}function W2(o){return o.length===1?o[0]:o}var pl=function(o){try{return o.only([[]]),pl=function(){return[[]]},[[]]}catch{return pl=function(){return Xr},Xr}};function Zd(o){return o==null?function(){}:typeof o=="string"?J2(o):function(u){return me(u,o)}}function J2(o){var u=o.split(".");return u.length===1?function(d){return d[o]}:function(d){return me(d,o)}}function Sp(o){return[].slice.call(o)}var eS=0;function vl(o){return o==null?":id":typeof o=="string"?o:"[".concat(o.join("+"),"]")}function tS(o,u,d){function h(L,Z){var k=Sp(L.objectStoreNames),U=k.length>0?Z.objectStore(k[0]):{};return{schema:{name:L.name,tables:k.map(function(Y){return Z.objectStore(Y)}).map(function(Y){var $=Y.keyPath,J=Y.autoIncrement,X=f($),I=$==null,Q={},ue={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:I,compound:X,keyPath:$,autoIncrement:J,unique:!0,extractKey:Zd($)},indexes:Sp(Y.indexNames).map(function(le){return Y.index(le)}).map(function(le){var oe=le.name,Se=le.unique,Le=le.multiEntry,Ee=le.keyPath,we=f(Ee),Ce={name:oe,compound:we,keyPath:Ee,unique:Se,multiEntry:Le,extractKey:Zd(Ee)};return Q[vl(Ee)]=Ce,Ce}),getIndexByKeyPath:function(le){return Q[vl(le)]}};return Q[":id"]=ue.primaryKey,$!=null&&(Q[vl($)]=ue.primaryKey),ue})},hasGetAll:k.length>0&&"getAll"in U&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in U}}function g(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var Z=L.lower,k=L.upper,U=L.lowerOpen,Y=L.upperOpen,$=Z===void 0?k===void 0?null:u.upperBound(k,!!Y):k===void 0?u.lowerBound(Z,!!U):u.bound(Z,k,!!U,!!Y);return $}function T(L){var Z=L.name;function k($){var J=$.trans,X=$.type,I=$.keys,Q=$.values,ue=$.range;return new Promise(function(le,oe){le=ht(le);var Se=J.objectStore(Z),Le=Se.keyPath==null,Ee=X==="put"||X==="add";if(!Ee&&X!=="delete"&&X!=="deleteRange")throw new Error("Invalid operation type: "+X);var we=(I||Q||{length:1}).length;if(I&&Q&&I.length!==Q.length)throw new Error("Given keys array must have same length as given values array.");if(we===0)return le({numFailures:0,failures:{},results:[],lastResult:void 0});var Ce,_e=[],st=[],je=0,At=function(It){++je,ml(It)};if(X==="deleteRange"){if(ue.type===4)return le({numFailures:je,failures:st,results:[],lastResult:void 0});ue.type===3?_e.push(Ce=Se.clear()):_e.push(Ce=Se.delete(g(ue)))}else{var $n=Ee?Le?[Q,I]:[Q,null]:[I,null],ln=$n[0],ei=$n[1];if(Ee)for(var en=0;en<we;++en)_e.push(Ce=ei&&ei[en]!==void 0?Se[X](ln[en],ei[en]):Se[X](ln[en])),Ce.onerror=At;else for(var en=0;en<we;++en)_e.push(Ce=Se[X](ln[en])),Ce.onerror=At}var qn=function(It){var ti=It.target.result;_e.forEach(function(ta,mu){return ta.error!=null&&(st[mu]=ta.error)}),le({numFailures:je,failures:st,results:X==="delete"?I:_e.map(function(ta){return ta.result}),lastResult:ti})};Ce.onerror=function(It){At(It),qn(It)},Ce.onsuccess=qn})}function U($){var J=$.trans,X=$.values,I=$.query,Q=$.reverse,ue=$.unique;return new Promise(function(le,oe){le=ht(le);var Se=I.index,Le=I.range,Ee=J.objectStore(Z),we=Se.isPrimaryKey?Ee:Ee.index(Se.name),Ce=Q?ue?"prevunique":"prev":ue?"nextunique":"next",_e=X||!("openKeyCursor"in we)?we.openCursor(g(Le),Ce):we.openKeyCursor(g(Le),Ce);_e.onerror=ea(oe),_e.onsuccess=ht(function(st){var je=_e.result;if(!je){le(null);return}je.___id=++eS,je.done=!1;var At=je.continue.bind(je),$n=je.continuePrimaryKey;$n&&($n=$n.bind(je));var ln=je.advance.bind(je),ei=function(){throw new Error("Cursor not started")},en=function(){throw new Error("Cursor not stopped")};je.trans=J,je.stop=je.continue=je.continuePrimaryKey=je.advance=ei,je.fail=ht(oe),je.next=function(){var qn=this,It=1;return this.start(function(){return It--?qn.continue():qn.stop()}).then(function(){return qn})},je.start=function(qn){var It=new Promise(function(ta,mu){ta=ht(ta),_e.onerror=ea(mu),je.fail=mu,je.stop=function(PS){je.stop=je.continue=je.continuePrimaryKey=je.advance=en,ta(PS)}}),ti=function(){if(_e.result)try{qn()}catch(ta){je.fail(ta)}else je.done=!0,je.start=function(){throw new Error("Cursor behind last entry")},je.stop()};return _e.onsuccess=ht(function(ta){_e.onsuccess=ti,ti()}),je.continue=At,je.continuePrimaryKey=$n,je.advance=ln,ti(),It},le(je)},oe)})}function Y($,J){return function(X){return new Promise(function(I,Q){var ue;I=ht(I);var le=X.trans,oe=X.values,Se=X.limit,Le=X.query,Ee=(ue=X.direction)!==null&&ue!==void 0?ue:"next",we=Se===1/0?void 0:Se,Ce=Le.index,_e=Le.range,st=le.objectStore(Z),je=Ce.isPrimaryKey?st:st.index(Ce.name),At=g(_e);if(Se===0)return I({result:[]});if(J){var $n={query:At,count:we,direction:Ee},ln=oe?je.getAll($n):je.getAllKeys($n);ln.onsuccess=function(It){return I({result:It.target.result})},ln.onerror=ea(Q)}else if($&&Ee==="next"){var ln=oe?je.getAll(At,we):je.getAllKeys(At,we);ln.onsuccess=function(ti){return I({result:ti.target.result})},ln.onerror=ea(Q)}else{var ei=0,en=oe||!("openKeyCursor"in je)?je.openCursor(At,Ee):je.openKeyCursor(At,Ee),qn=[];en.onsuccess=function(){var It=en.result;if(!It)return I({result:qn});if(qn.push(oe?It.value:It.primaryKey),++ei===Se)return I({result:qn});It.continue()},en.onerror=ea(Q)}})}}return{name:Z,schema:L,mutate:k,getMany:function($){var J=$.trans,X=$.keys;return new Promise(function(I,Q){I=ht(I);for(var ue=J.objectStore(Z),le=X.length,oe=new Array(le),Se=0,Le=0,Ee,we=function(je){var At=je.target;(oe[At._pos]=At.result)!=null,++Le===Se&&I(oe)},Ce=ea(Q),_e=0;_e<le;++_e){var st=X[_e];st!=null&&(Ee=ue.get(X[_e]),Ee._pos=_e,Ee.onsuccess=we,Ee.onerror=Ce,++Se)}Se===0&&I(oe)})},get:function($){var J=$.trans,X=$.key;return new Promise(function(I,Q){I=ht(I);var ue=J.objectStore(Z),le=ue.get(X);le.onsuccess=function(oe){return I(oe.target.result)},le.onerror=ea(Q)})},query:Y(O,A),openCursor:U,count:function($){var J=$.query,X=$.trans,I=J.index,Q=J.range;return new Promise(function(ue,le){var oe=X.objectStore(Z),Se=I.isPrimaryKey?oe:oe.index(I.name),Le=g(Q),Ee=Le?Se.count(Le):Se.count();Ee.onsuccess=ht(function(we){return ue(we.target.result)}),Ee.onerror=ea(le)})}}}var z=h(o,d),C=z.schema,O=z.hasGetAll,A=z.hasIdb3Features,D=C.tables.map(function(L){return T(L)}),B={};return D.forEach(function(L){return B[L.name]=L}),{stack:"dbcore",transaction:o.transaction.bind(o),table:function(L){var Z=B[L];if(!Z)throw new Error("Table '".concat(L,"' not found"));return B[L]},MIN_KEY:-1/0,MAX_KEY:pl(u),schema:C}}function nS(o,u){return u.reduce(function(d,h){var g=h.create;return r(r({},d),g(d))},o)}function aS(o,u,d,h){var g=d.IDBKeyRange;d.indexedDB;var T=nS(tS(u,g,h),o.dbcore);return{dbcore:T}}function au(o,u){var d=u.db,h=aS(o._middlewares,d,o._deps,u);o.core=h.dbcore,o.tables.forEach(function(g){var T=g.name;o.core.schema.tables.some(function(z){return z.name===T})&&(g.core=o.core.table(T),o[T]instanceof o.Table&&(o[T].core=g.core))})}function ru(o,u,d,h){d.forEach(function(g){var T=h[g];u.forEach(function(z){var C=j(z,g);(!C||"value"in C&&C.value===void 0)&&(z===o.Transaction.prototype||z instanceof o.Transaction?N(z,g,{get:function(){return this.table(g)},set:function(O){w(this,g,{value:O,writable:!0,configurable:!0,enumerable:!0})}}):z[g]=new o.Table(g,T))})})}function Xd(o,u){u.forEach(function(d){for(var h in d)d[h]instanceof o.Table&&delete d[h]})}function rS(o,u){return o._cfg.version-u._cfg.version}function iS(o,u,d,h){var g=o._dbSchema;d.objectStoreNames.contains("$meta")&&!g.$meta&&(g.$meta=Qd("$meta",Tp("")[0],[]),o._storeNames.push("$meta"));var T=o._createTransaction("readwrite",o._storeNames,g);T.create(d),T._completion.catch(h);var z=T._reject.bind(T),C=Te.transless||Te;er(function(){if(Te.trans=T,Te.transless=C,u===0)c(g).forEach(function(O){Wd(d,O,g[O].primKey,g[O].indexes)}),au(o,d),fe.follow(function(){return o.on.populate.fire(T)}).catch(z);else return au(o,d),lS(o,T,u).then(function(O){return oS(o,O,T,d)}).catch(z)})}function sS(o,u){wp(o._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=su(o,o.idbdb,u);lu(o,o._dbSchema,u);for(var h=Fd(d,o._dbSchema),g=function(A){if(A.change.length||A.recreate)return console.warn("Unable to patch indexes of table ".concat(A.name," because it has changes on the type of index or primary key.")),{value:void 0};var D=u.objectStore(A.name);A.add.forEach(function(B){ze&&console.debug("Dexie upgrade patch: Creating missing index ".concat(A.name,".").concat(B.src)),iu(D,B)})},T=0,z=h.change;T<z.length;T++){var C=z[T],O=g(C);if(typeof O=="object")return O.value}}function lS(o,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(h){return h??d}):fe.resolve(d)}function oS(o,u,d,h){var g=[],T=o._versions,z=o._dbSchema=su(o,o.idbdb,h),C=T.filter(function(A){return A._cfg.version>=u});if(C.length===0)return fe.resolve();C.forEach(function(A){g.push(function(){var D=z,B=A._cfg.dbschema;lu(o,D,h),lu(o,B,h),z=o._dbSchema=B;var L=Fd(D,B);L.add.forEach(function(J){Wd(h,J[0],J[1].primKey,J[1].indexes)}),L.change.forEach(function(J){if(J.recreate)throw new xe.Upgrade("Not yet support for changing primary key");var X=h.objectStore(J.name);J.add.forEach(function(I){return iu(X,I)}),J.change.forEach(function(I){X.deleteIndex(I.name),iu(X,I)}),J.del.forEach(function(I){return X.deleteIndex(I)})});var Z=A._cfg.contentUpgrade;if(Z&&A._cfg.version>u){au(o,h),d._memoizedTables={};var k=it(B);L.del.forEach(function(J){k[J]=D[J]}),Xd(o,[o.Transaction.prototype]),ru(o,[o.Transaction.prototype],c(k),k),d.schema=k;var U=rn(Z);U&&Ki();var Y,$=fe.follow(function(){if(Y=Z(d),Y&&U){var J=tr.bind(null,null);Y.then(J,J)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):$.then(function(){return Y})}}),g.push(function(D){var B=A._cfg.dbschema;uS(B,D),Xd(o,[o.Transaction.prototype]),ru(o,[o.Transaction.prototype],o._storeNames,o._dbSchema),d.schema=o._dbSchema}),g.push(function(D){o.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(o.idbdb.version/10)===A._cfg.version?(o.idbdb.deleteObjectStore("$meta"),delete o._dbSchema.$meta,o._storeNames=o._storeNames.filter(function(B){return B!=="$meta"})):D.objectStore("$meta").put(A._cfg.version,"version"))})});function O(){return g.length?fe.resolve(g.shift()(d.idbtrans)).then(O):fe.resolve()}return O().then(function(){wp(z,h)})}function Fd(o,u){var d={del:[],add:[],change:[]},h;for(h in o)u[h]||d.del.push(h);for(h in u){var g=o[h],T=u[h];if(!g)d.add.push([h,T]);else{var z={name:h,def:T,recreate:!1,del:[],add:[],change:[]};if(""+(g.primKey.keyPath||"")!=""+(T.primKey.keyPath||"")||g.primKey.auto!==T.primKey.auto)z.recreate=!0,d.change.push(z);else{var C=g.idxByName,O=T.idxByName,A=void 0;for(A in C)O[A]||z.del.push(A);for(A in O){var D=C[A],B=O[A];D?D.src!==B.src&&z.change.push(B):z.add.push(B)}(z.del.length>0||z.add.length>0||z.change.length>0)&&d.change.push(z)}}}return d}function Wd(o,u,d,h){var g=o.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return h.forEach(function(T){return iu(g,T)}),g}function wp(o,u){c(o).forEach(function(d){u.db.objectStoreNames.contains(d)||(ze&&console.debug("Dexie: Creating missing table",d),Wd(u,d,o[d].primKey,o[d].indexes))})}function uS(o,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return o[d]==null&&u.db.deleteObjectStore(d)})}function iu(o,u){o.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function su(o,u,d){var h={},g=_(u.objectStoreNames,0);return g.forEach(function(T){for(var z=d.objectStore(T),C=z.keyPath,O=Vd(xp(C),C||"",!0,!1,!!z.autoIncrement,C&&typeof C!="string",!0),A=[],D=0;D<z.indexNames.length;++D){var B=z.index(z.indexNames[D]);C=B.keyPath;var L=Vd(B.name,C,!!B.unique,!!B.multiEntry,!1,C&&typeof C!="string",!1);A.push(L)}h[T]=Qd(T,O,A)}),h}function cS(o,u,d){o.verno=u.version/10;var h=o._dbSchema=su(o,u,d);o._storeNames=_(u.objectStoreNames,0),ru(o,[o._allTables],c(h),h)}function dS(o,u){var d=su(o,o.idbdb,u),h=Fd(d,o._dbSchema);return!(h.add.length||h.change.some(function(g){return g.add.length||g.change.length}))}function lu(o,u,d){for(var h=d.db.objectStoreNames,g=0;g<h.length;++g){var T=h[g],z=d.objectStore(T);o._hasGetAll="getAll"in z;for(var C=0;C<z.indexNames.length;++C){var O=z.indexNames[C],A=z.index(O).keyPath,D=typeof A=="string"?A:"["+_(A).join("+")+"]";if(u[T]){var B=u[T].idxByName[D];B&&(B.name=O,delete u[T].idxByName[D],u[T].idxByName[O]=B)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&l.WorkerGlobalScope&&l instanceof l.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(o._hasGetAll=!1)}function Tp(o){return o.split(",").map(function(u,d){var h,g=u.split(":"),T=(h=g[1])===null||h===void 0?void 0:h.trim();u=g[0].trim();var z=u.replace(/([&*]|\+\+)/g,""),C=/^\[/.test(z)?z.match(/^\[(.*)\]$/)[1].split("+"):z;return Vd(z,C||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),f(C),d===0,T)})}var fS=function(){function o(){}return o.prototype._createTableSchema=function(u,d,h){return Qd(u,d,h)},o.prototype._parseIndexSyntax=function(u){return Tp(u)},o.prototype._parseStoresSpec=function(u,d){var h=this;c(u).forEach(function(g){if(u[g]!==null){var T=h._parseIndexSyntax(u[g]),z=T.shift();if(!z)throw new xe.Schema("Invalid schema for table "+g+": "+u[g]);if(z.unique=!0,z.multi)throw new xe.Schema("Primary key cannot be multiEntry*");T.forEach(function(O){if(O.auto)throw new xe.Schema("Only primary key can be marked as autoIncrement (++)");if(!O.keyPath)throw new xe.Schema("Index must have a name and cannot be an empty string")});var C=h._createTableSchema(g,z,T);d[g]=C}})},o.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?p(this._cfg.storesSource,u):u;var h=d._versions,g={},T={};return h.forEach(function(z){p(g,z._cfg.storesSource),T=z._cfg.dbschema={},z._parseStoresSpec(g,T)}),d._dbSchema=T,Xd(d,[d._allTables,d,d.Transaction.prototype]),ru(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],c(T),T),d._storeNames=c(T),this},o.prototype.upgrade=function(u){return this._cfg.contentUpgrade=se(this._cfg.contentUpgrade||Ye,u),this},o}();function hS(o){return hl(fS.prototype,function(d){this.db=o,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var yl=mS();function mS(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var o=new Set,u=new FinalizationRegistry(function(z){o.delete(z)}),d=function(){return Array.from(o).map(function(z){return z.deref()}).filter(function(z){return z!==void 0})},h=function(z){var C=new WeakRef(z._novip);if(o.add(C),u.register(z._novip,C,C),o.size>z._options.maxConnections){var O=o.values().next().value;o.delete(O),u.unregister(O)}},g=function(z){if(z)for(var C=o.values(),O=C.next();!O.done;){var A=O.value;if(A.deref()===z._novip){o.delete(A),u.unregister(A);return}O=C.next()}};return{toArray:d,add:h,remove:g}}else{var T=[],d=function(){return T},h=function(A){T.push(A._novip)},g=function(A){if(A){var D=T.indexOf(A._novip);D!==-1&&T.splice(D,1)}};return{toArray:d,add:h,remove:g}}}function Jd(o,u){var d=o._dbNamesDB;return d||(d=o._dbNamesDB=new Ma(Xo,{addons:[],indexedDB:o,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function ef(o){return o&&typeof o.databases=="function"}function pS(o){var u=o.indexedDB,d=o.IDBKeyRange;return ef(u)?Promise.resolve(u.databases()).then(function(h){return h.map(function(g){return g.name}).filter(function(g){return g!==Xo})}):Jd(u,d).toCollection().primaryKeys()}function vS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!ef(d)&&u!==Xo&&Jd(d,h).put({name:u}).catch(Ye)}function yS(o,u){var d=o.indexedDB,h=o.IDBKeyRange;!ef(d)&&u!==Xo&&Jd(d,h).delete(u).catch(Ye)}function tf(o){return er(function(){return Te.letThrough=!0,o()})}function gS(){var o=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!o||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var h=function(){return indexedDB.databases().finally(d)};u=setInterval(h,100),h()}).finally(function(){return clearInterval(u)})}var nf;function af(o){return!("from"in o)}var Jt=function(o,u){if(this)p(this,arguments.length?{d:1,from:o,to:arguments.length>1?u:o}:{d:0});else{var d=new Jt;return o&&"d"in o&&p(d,o),d}};S(Jt.prototype,(nf={add:function(o){return bl(this,o),this},addKey:function(o){return gl(this,o,o),this},addKeys:function(o){var u=this;return o.forEach(function(d){return gl(u,d,d)}),this},hasKey:function(o){var u=ou(this).next(o).value;return u&&Pe(u.from,o)<=0&&Pe(u.to,o)>=0}},nf[Ie]=function(){return ou(this)},nf));function gl(o,u,d){var h=Pe(u,d);if(!isNaN(h)){if(h>0)throw RangeError();if(af(o))return p(o,{from:u,to:d,d:1});var g=o.l,T=o.r;if(Pe(d,o.from)<0)return g?gl(g,u,d):o.l={from:u,to:d,d:1,l:null,r:null},Ep(o);if(Pe(u,o.to)>0)return T?gl(T,u,d):o.r={from:u,to:d,d:1,l:null,r:null},Ep(o);Pe(u,o.from)<0&&(o.from=u,o.l=null,o.d=T?T.d+1:1),Pe(d,o.to)>0&&(o.to=d,o.r=null,o.d=o.l?o.l.d+1:1);var z=!o.r;g&&!o.l&&bl(o,g),T&&z&&bl(o,T)}}function bl(o,u){function d(h,g){var T=g.from,z=g.to,C=g.l,O=g.r;gl(h,T,z),C&&d(h,C),O&&d(h,O)}af(u)||d(o,u)}function zp(o,u){var d=ou(u),h=d.next();if(h.done)return!1;for(var g=h.value,T=ou(o),z=T.next(g.from),C=z.value;!h.done&&!z.done;){if(Pe(C.from,g.to)<=0&&Pe(C.to,g.from)>=0)return!0;Pe(g.from,C.from)<0?g=(h=d.next(C.from)).value:C=(z=T.next(g.from)).value}return!1}function ou(o){var u=af(o)?null:{s:0,n:o};return{next:function(d){for(var h=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,h)for(;u.n.l&&Pe(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!h||Pe(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Ep(o){var u,d,h=(((u=o.r)===null||u===void 0?void 0:u.d)||0)-(((d=o.l)===null||d===void 0?void 0:d.d)||0),g=h>1?"r":h<-1?"l":"";if(g){var T=g==="r"?"l":"r",z=r({},o),C=o[g];o.from=C.from,o.to=C.to,o[g]=C[g],z[g]=C[T],o[T]=z,z.d=jp(z)}o.d=jp(o)}function jp(o){var u=o.r,d=o.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function uu(o,u){return c(u).forEach(function(d){o[d]?bl(o[d],u[d]):o[d]=he(u[d])}),o}function rf(o,u){return o.all||u.all||Object.keys(o).some(function(d){return u[d]&&zp(u[d],o[d])})}var Wr={},sf={},lf=!1;function cu(o,u){uu(sf,o),lf||(lf=!0,setTimeout(function(){lf=!1;var d=sf;sf={},of(d,!1)},0))}function of(o,u){u===void 0&&(u=!1);var d=new Set;if(o.all)for(var h=0,g=Object.values(Wr);h<g.length;h++){var T=g[h];Np(T,o,d,u)}else for(var z in o){var C=/^idb\:\/\/(.*)\/(.*)\//.exec(z);if(C){var O=C[1],A=C[2],T=Wr["idb://".concat(O,"/").concat(A)];T&&Np(T,o,d,u)}}d.forEach(function(D){return D()})}function Np(o,u,d,h){for(var g=[],T=0,z=Object.entries(o.queries.query);T<z.length;T++){for(var C=z[T],O=C[0],A=C[1],D=[],B=0,L=A;B<L.length;B++){var Z=L[B];rf(u,Z.obsSet)?Z.subscribers.forEach(function($){return d.add($)}):h&&D.push(Z)}h&&g.push([O,D])}if(h)for(var k=0,U=g;k<U.length;k++){var Y=U[k],O=Y[0],D=Y[1];o.queries.query[O]=D}}function bS(o){var u=o._state,d=o._deps.indexedDB;if(u.isBeingOpened||o.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?St(u.dbOpenError):o});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var h=u.openCanceller,g=Math.round(o.verno*10),T=!1;function z(){if(u.openCanceller!==h)throw new xe.DatabaseClosed("db.open() was cancelled")}var C=u.dbReadyResolve,O=null,A=!1,D=function(){return new fe(function(L,Z){if(z(),!d)throw new xe.MissingAPI;var k=o.name,U=u.autoSchema||!g?d.open(k):d.open(k,g);if(!U)throw new xe.MissingAPI;U.onerror=ea(Z),U.onblocked=ht(o._fireOnBlocked),U.onupgradeneeded=ht(function(Y){if(O=U.transaction,u.autoSchema&&!o._options.allowEmptyDB){U.onerror=ml,O.abort(),U.result.close();var $=d.deleteDatabase(k);$.onsuccess=$.onerror=ht(function(){Z(new xe.NoSuchDatabase("Database ".concat(k," doesnt exist")))})}else{O.onerror=ea(Z);var J=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;A=J<1,o.idbdb=U.result,T&&sS(o,O),iS(o,J/10,O,Z)}},Z),U.onsuccess=ht(function(){O=null;var Y=o.idbdb=U.result,$=_(Y.objectStoreNames);if($.length>0)try{var J=Y.transaction(W2($),"readonly");if(u.autoSchema)cS(o,Y,J);else if(lu(o,o._dbSchema,J),!dS(o,J)&&!T)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),g=Y.version+1,T=!0,L(D());au(o,J)}catch{}yl.add(o),Y.onversionchange=ht(function(X){u.vcFired=!0,o.on("versionchange").fire(X)}),Y.onclose=ht(function(){o.close({disableAutoOpen:!1})}),A&&vS(o._deps,k),L()},Z)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),D();break;case"VersionError":if(g>0)return g=0,D();break}return fe.reject(L)})},B=typeof navigator<"u"&&!!d&&d===l.indexedDB;return fe.race([h,(B?gS():fe.resolve()).then(D)]).then(function(){return z(),u.onReadyBeingFired=[],fe.resolve(tf(function(){return o.on.ready.fire(o.vip)})).then(function L(){if(u.onReadyBeingFired.length>0){var Z=u.onReadyBeingFired.reduce(se,Ye);return u.onReadyBeingFired=[],fe.resolve(tf(function(){return Z(o.vip)})).then(L)}})}).finally(function(){u.openCanceller===h&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(L){u.dbOpenError=L;try{O&&O.abort()}catch{}return h===u.openCanceller&&o._close(),St(L)}).finally(function(){u.openComplete=!0,C()}).then(function(){if(A){var L={};o.tables.forEach(function(Z){Z.schema.indexes.forEach(function(k){k.name&&(L["idb://".concat(o.name,"/").concat(Z.name,"/").concat(k.name)]=new Jt(-1/0,[[[]]]))}),L["idb://".concat(o.name,"/").concat(Z.name,"/")]=L["idb://".concat(o.name,"/").concat(Z.name,"/:dels")]=new Jt(-1/0,[[[]]])}),rr(nu).fire(L),of(L,!0)}return o})}function uf(o){var u=function(z){return o.next(z)},d=function(z){return o.throw(z)},h=T(u),g=T(d);function T(z){return function(C){var O=z(C),A=O.value;return O.done?A:!A||typeof A.then!="function"?f(A)?Promise.all(A).then(h,g):h(A):A.then(h,g)}}return T(u)()}function xS(o,u,d){var h=arguments.length;if(h<2)throw new xe.InvalidArgument("Too few arguments");for(var g=new Array(h-1);--h;)g[h-1]=arguments[h];d=g.pop();var T=et(g);return[o,T,d]}function Cp(o,u,d,h,g){return fe.resolve().then(function(){var T=Te.transless||Te,z=o._createTransaction(u,d,o._dbSchema,h);z.explicit=!0;var C={trans:z,transless:T};if(h)z.idbtrans=h.idbtrans;else try{z.create(),z.idbtrans._explicit=!0,o._state.PR1398_maxLoop=3}catch(B){return B.name===ft.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return Cp(o,u,d,null,g)})):St(B)}var O=rn(g);O&&Ki();var A,D=fe.follow(function(){if(A=g.call(z,z),A)if(O){var B=tr.bind(null,null);A.then(B,B)}else typeof A.next=="function"&&typeof A.throw=="function"&&(A=uf(A))},C);return(A&&typeof A.then=="function"?fe.resolve(A).then(function(B){return z.active?B:St(new xe.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):D.then(function(){return A})).then(function(B){return h&&z._resolve(),z._completion.then(function(){return B})}).catch(function(B){return z._reject(B),St(B)})})}function du(o,u,d){for(var h=f(o)?o.slice():[o],g=0;g<d;++g)h.push(u);return h}function SS(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema,g=Object.create(null),T=[];function z(U,Y,$){var J=vl(U),X=g[J]=g[J]||[],I=U==null?0:typeof U=="string"?1:U.length,Q=Y>0,ue=r(r({},$),{name:Q?"".concat(J,"(virtual-from:").concat($.name,")"):$.name,lowLevelIndex:$,isVirtual:Q,keyTail:Y,keyLength:I,extractKey:Zd(U),unique:!Q&&$.unique});if(X.push(ue),ue.isPrimaryKey||T.push(ue),I>1){var le=I===2?U[0]:U.slice(0,I-1);z(le,Y+1,$)}return X.sort(function(oe,Se){return oe.keyTail-Se.keyTail}),ue}var C=z(h.primaryKey.keyPath,0,h.primaryKey);g[":id"]=[C];for(var O=0,A=h.indexes;O<A.length;O++){var D=A[O];z(D.keyPath,0,D)}function B(U){var Y=g[vl(U)];return Y&&Y[0]}function L(U,Y){return{type:U.type===1?2:U.type,lower:du(U.lower,U.lowerOpen?o.MAX_KEY:o.MIN_KEY,Y),lowerOpen:!0,upper:du(U.upper,U.upperOpen?o.MIN_KEY:o.MAX_KEY,Y),upperOpen:!0}}function Z(U){var Y=U.query.index;return Y.isVirtual?r(r({},U),{query:{index:Y.lowLevelIndex,range:L(U.query.range,Y.keyTail)}}):U}var k=r(r({},d),{schema:r(r({},h),{primaryKey:C,indexes:T,getIndexByKeyPath:B}),count:function(U){return d.count(Z(U))},query:function(U){return d.query(Z(U))},openCursor:function(U){var Y=U.query.index,$=Y.keyTail,J=Y.isVirtual,X=Y.keyLength;if(!J)return d.openCursor(U);function I(Q){function ue(oe){oe!=null?Q.continue(du(oe,U.reverse?o.MAX_KEY:o.MIN_KEY,$)):U.unique?Q.continue(Q.key.slice(0,X).concat(U.reverse?o.MIN_KEY:o.MAX_KEY,$)):Q.continue()}var le=Object.create(Q,{continue:{value:ue},continuePrimaryKey:{value:function(oe,Se){Q.continuePrimaryKey(du(oe,o.MAX_KEY,$),Se)}},primaryKey:{get:function(){return Q.primaryKey}},key:{get:function(){var oe=Q.key;return X===1?oe[0]:oe.slice(0,X)}},value:{get:function(){return Q.value}}});return le}return d.openCursor(Z(U)).then(function(Q){return Q&&I(Q)})}});return k}})}var wS={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:SS};function cf(o,u,d,h){return d=d||{},h=h||"",c(o).forEach(function(g){if(!v(u,g))d[h+g]=void 0;else{var T=o[g],z=u[g];if(typeof T=="object"&&typeof z=="object"&&T&&z){var C=be(T),O=be(z);C!==O?d[h+g]=u[g]:C==="Object"?cf(T,z,d,h+g+"."):T!==z&&(d[h+g]=u[g])}else T!==z&&(d[h+g]=u[g])}}),c(u).forEach(function(g){v(o,g)||(d[h+g]=u[g])}),d}function df(o,u){return u.type==="delete"?u.keys:u.keys||u.values.map(o.extractKey)}var TS={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(o){return r(r({},o),{table:function(u){var d=o.table(u),h=d.schema.primaryKey,g=r(r({},d),{mutate:function(T){var z=Te.trans,C=z.table(u).hook,O=C.deleting,A=C.creating,D=C.updating;switch(T.type){case"add":if(A.fire===Ye)break;return z._promise("readwrite",function(){return B(T)},!0);case"put":if(A.fire===Ye&&D.fire===Ye)break;return z._promise("readwrite",function(){return B(T)},!0);case"delete":if(O.fire===Ye)break;return z._promise("readwrite",function(){return B(T)},!0);case"deleteRange":if(O.fire===Ye)break;return z._promise("readwrite",function(){return L(T)},!0)}return d.mutate(T);function B(k){var U=Te.trans,Y=k.keys||df(h,k);if(!Y)throw new Error("Keys missing");return k=k.type==="add"||k.type==="put"?r(r({},k),{keys:Y}):r({},k),k.type!=="delete"&&(k.values=i([],k.values)),k.keys&&(k.keys=i([],k.keys)),zS(d,k,Y).then(function($){var J=Y.map(function(X,I){var Q=$[I],ue={onerror:null,onsuccess:null};if(k.type==="delete")O.fire.call(ue,X,Q,U);else if(k.type==="add"||Q===void 0){var le=A.fire.call(ue,X,k.values[I],U);X==null&&le!=null&&(X=le,k.keys[I]=X,h.outbound||ce(k.values[I],h.keyPath,X))}else{var oe=cf(Q,k.values[I]),Se=D.fire.call(ue,oe,X,Q,U);if(Se){var Le=k.values[I];Object.keys(Se).forEach(function(Ee){v(Le,Ee)?Le[Ee]=Se[Ee]:ce(Le,Ee,Se[Ee])})}}return ue});return d.mutate(k).then(function(X){for(var I=X.failures,Q=X.results,ue=X.numFailures,le=X.lastResult,oe=0;oe<Y.length;++oe){var Se=Q?Q[oe]:Y[oe],Le=J[oe];Se==null?Le.onerror&&Le.onerror(I[oe]):Le.onsuccess&&Le.onsuccess(k.type==="put"&&$[oe]?k.values[oe]:Se)}return{failures:I,results:Q,numFailures:ue,lastResult:le}}).catch(function(X){return J.forEach(function(I){return I.onerror&&I.onerror(X)}),Promise.reject(X)})})}function L(k){return Z(k.trans,k.range,1e4)}function Z(k,U,Y){return d.query({trans:k,values:!1,query:{index:h,range:U},limit:Y}).then(function($){var J=$.result;return B({type:"delete",keys:J,trans:k}).then(function(X){return X.numFailures>0?Promise.reject(X.failures[0]):J.length<Y?{failures:[],numFailures:0,lastResult:void 0}:Z(k,r(r({},U),{lower:J[J.length-1],lowerOpen:!0}),Y)})})}}});return g}})}};function zS(o,u,d){return u.type==="add"?Promise.resolve([]):o.getMany({trans:u.trans,keys:d,cache:"immutable"})}function Op(o,u,d){try{if(!u||u.keys.length<o.length)return null;for(var h=[],g=0,T=0;g<u.keys.length&&T<o.length;++g)Pe(u.keys[g],o[T])===0&&(h.push(d?de(u.values[g]):u.values[g]),++T);return h.length===o.length?h:null}catch{return null}}var ES={stack:"dbcore",level:-1,create:function(o){return{table:function(u){var d=o.table(u);return r(r({},d),{getMany:function(h){if(!h.cache)return d.getMany(h);var g=Op(h.keys,h.trans._cache,h.cache==="clone");return g?fe.resolve(g):d.getMany(h).then(function(T){return h.trans._cache={keys:h.keys,values:h.cache==="clone"?de(T):T},T})},mutate:function(h){return h.type!=="add"&&(h.trans._cache=null),d.mutate(h)}})}}}};function _p(o,u){return o.trans.mode==="readonly"&&!!o.subscr&&!o.trans.explicit&&o.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Ap(o,u){switch(o){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var jS={stack:"dbcore",level:0,name:"Observability",create:function(o){var u=o.schema.name,d=new Jt(o.MIN_KEY,o.MAX_KEY);return r(r({},o),{transaction:function(h,g,T){if(Te.subscr&&g!=="readonly")throw new xe.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Te.querier));return o.transaction(h,g,T)},table:function(h){var g=o.table(h),T=g.schema,z=T.primaryKey,C=T.indexes,O=z.extractKey,A=z.outbound,D=z.autoIncrement&&C.filter(function(k){return k.compound&&k.keyPath.includes(z.keyPath)}),B=r(r({},g),{mutate:function(k){var U,Y,$=k.trans,J=k.mutatedParts||(k.mutatedParts={}),X=function(Ce){var _e="idb://".concat(u,"/").concat(h,"/").concat(Ce);return J[_e]||(J[_e]=new Jt)},I=X(""),Q=X(":dels"),ue=k.type,le=k.type==="deleteRange"?[k.range]:k.type==="delete"?[k.keys]:k.values.length<50?[df(z,k).filter(function(Ce){return Ce!=null}),k.values]:[],oe=le[0],Se=le[1],Le=k.trans._cache;if(f(oe)){I.addKeys(oe);var Ee=ue==="delete"||oe.length===Se.length?Op(oe,Le):null;Ee||Q.addKeys(oe),(Ee||Se)&&NS(X,T,Ee,Se)}else if(oe){var we={from:(U=oe.lower)!==null&&U!==void 0?U:o.MIN_KEY,to:(Y=oe.upper)!==null&&Y!==void 0?Y:o.MAX_KEY};Q.add(we),I.add(we)}else I.add(d),Q.add(d),T.indexes.forEach(function(Ce){return X(Ce.name).add(d)});return g.mutate(k).then(function(Ce){return oe&&(k.type==="add"||k.type==="put")&&(I.addKeys(Ce.results),D&&D.forEach(function(_e){for(var st=k.values.map(function(ln){return _e.extractKey(ln)}),je=_e.keyPath.findIndex(function(ln){return ln===z.keyPath}),At=0,$n=Ce.results.length;At<$n;++At)st[At][je]=Ce.results[At];X(_e.name).addKeys(st)})),$.mutatedParts=uu($.mutatedParts||{},J),Ce})}}),L=function(k){var U,Y,$=k.query,J=$.index,X=$.range;return[J,new Jt((U=X.lower)!==null&&U!==void 0?U:o.MIN_KEY,(Y=X.upper)!==null&&Y!==void 0?Y:o.MAX_KEY)]},Z={get:function(k){return[z,new Jt(k.key)]},getMany:function(k){return[z,new Jt().addKeys(k.keys)]},count:L,query:L,openCursor:L};return c(Z).forEach(function(k){B[k]=function(U){var Y=Te.subscr,$=!!Y,J=_p(Te,g)&&Ap(k,U),X=J?U.obsSet={}:Y;if($){var I=function(Ee){var we="idb://".concat(u,"/").concat(h,"/").concat(Ee);return X[we]||(X[we]=new Jt)},Q=I(""),ue=I(":dels"),le=Z[k](U),oe=le[0],Se=le[1];if(k==="query"&&oe.isPrimaryKey&&!U.values?ue.add(Se):I(oe.name||"").add(Se),!oe.isPrimaryKey)if(k==="count")ue.add(d);else{var Le=k==="query"&&A&&U.values&&g.query(r(r({},U),{values:!1}));return g[k].apply(this,arguments).then(function(Ee){if(k==="query"){if(A&&U.values)return Le.then(function(st){var je=st.result;return Q.addKeys(je),Ee});var we=U.values?Ee.result.map(O):Ee.result;U.values?Q.addKeys(we):ue.addKeys(we)}else if(k==="openCursor"){var Ce=Ee,_e=U.values;return Ce&&Object.create(Ce,{key:{get:function(){return ue.addKey(Ce.primaryKey),Ce.key}},primaryKey:{get:function(){var st=Ce.primaryKey;return ue.addKey(st),st}},value:{get:function(){return _e&&Q.addKey(Ce.primaryKey),Ce.value}}})}return Ee})}}return g[k].apply(this,arguments)}}),B}})}};function NS(o,u,d,h){function g(T){var z=o(T.name||"");function C(A){return A!=null?T.extractKey(A):null}var O=function(A){return T.multiEntry&&f(A)?A.forEach(function(D){return z.addKey(D)}):z.addKey(A)};(d||h).forEach(function(A,D){var B=d&&C(d[D]),L=h&&C(h[D]);Pe(B,L)!==0&&(B!=null&&O(B),L!=null&&O(L))})}u.indexes.forEach(g)}function Mp(o,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var h=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===h)return null;var g=r({},u);return f(g.keys)&&(g.keys=g.keys.filter(function(T,z){return!(z in d.failures)})),"values"in g&&f(g.values)&&(g.values=g.values.filter(function(T,z){return!(z in d.failures)})),g}function CS(o,u){return u.lower===void 0?!0:u.lowerOpen?Pe(o,u.lower)>0:Pe(o,u.lower)>=0}function OS(o,u){return u.upper===void 0?!0:u.upperOpen?Pe(o,u.upper)<0:Pe(o,u.upper)<=0}function ff(o,u){return CS(o,u)&&OS(o,u)}function Rp(o,u,d,h,g,T){if(!d||d.length===0)return o;var z=u.query.index,C=z.multiEntry,O=u.query.range,A=h.schema.primaryKey,D=A.extractKey,B=z.extractKey,L=(z.lowLevelIndex||z).extractKey,Z=d.reduce(function(U,Y){var $=U,J=[];if(Y.type==="add"||Y.type==="put")for(var X=new Jt,I=Y.values.length-1;I>=0;--I){var Q=Y.values[I],ue=D(Q);if(!X.hasKey(ue)){var le=B(Q);(C&&f(le)?le.some(function(we){return ff(we,O)}):ff(le,O))&&(X.addKey(ue),J.push(Q))}}switch(Y.type){case"add":{var oe=new Jt().addKeys(u.values?U.map(function(we){return D(we)}):U);$=U.concat(u.values?J.filter(function(we){var Ce=D(we);return oe.hasKey(Ce)?!1:(oe.addKey(Ce),!0)}):J.map(function(we){return D(we)}).filter(function(we){return oe.hasKey(we)?!1:(oe.addKey(we),!0)}));break}case"put":{var Se=new Jt().addKeys(Y.values.map(function(we){return D(we)}));$=U.filter(function(we){return!Se.hasKey(u.values?D(we):we)}).concat(u.values?J:J.map(function(we){return D(we)}));break}case"delete":var Le=new Jt().addKeys(Y.keys);$=U.filter(function(we){return!Le.hasKey(u.values?D(we):we)});break;case"deleteRange":var Ee=Y.range;$=U.filter(function(we){return!ff(D(we),Ee)});break}return $},o);if(Z===o)return o;var k=function(U,Y){return Pe(L(U),L(Y))||Pe(D(U),D(Y))};return Z.sort(u.direction==="prev"||u.direction==="prevunique"?function(U,Y){return k(Y,U)}:k),u.limit&&u.limit<1/0&&(Z.length>u.limit?Z.length=u.limit:o.length===u.limit&&Z.length<u.limit&&(g.dirty=!0)),T?Object.freeze(Z):Z}function Dp(o,u){return Pe(o.lower,u.lower)===0&&Pe(o.upper,u.upper)===0&&!!o.lowerOpen==!!u.lowerOpen&&!!o.upperOpen==!!u.upperOpen}function _S(o,u,d,h){if(o===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var g=Pe(o,u);if(g===0){if(d&&h)return 0;if(d)return 1;if(h)return-1}return g}function AS(o,u,d,h){if(o===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var g=Pe(o,u);if(g===0){if(d&&h)return 0;if(d)return-1;if(h)return 1}return g}function MS(o,u){return _S(o.lower,u.lower,o.lowerOpen,u.lowerOpen)<=0&&AS(o.upper,u.upper,o.upperOpen,u.upperOpen)>=0}function RS(o,u,d,h){var g,T=Wr["idb://".concat(o,"/").concat(u)];if(!T)return[];var z=T.queries[d];if(!z)return[null,!1,T,null];var C=h.query?h.query.index.name:null,O=z[C||""];if(!O)return[null,!1,T,null];switch(d){case"query":var A=(g=h.direction)!==null&&g!==void 0?g:"next",D=O.find(function(Z){var k;return Z.req.limit===h.limit&&Z.req.values===h.values&&((k=Z.req.direction)!==null&&k!==void 0?k:"next")===A&&Dp(Z.req.query.range,h.query.range)});if(D)return[D,!0,T,O];var B=O.find(function(Z){var k,U="limit"in Z.req?Z.req.limit:1/0;return U>=h.limit&&((k=Z.req.direction)!==null&&k!==void 0?k:"next")===A&&(h.values?Z.req.values:!0)&&MS(Z.req.query.range,h.query.range)});return[B,!1,T,O];case"count":var L=O.find(function(Z){return Dp(Z.req.query.range,h.query.range)});return[L,!!L,T,O]}}function DS(o,u,d,h){o.subscribers.add(d),h.addEventListener("abort",function(){o.subscribers.delete(d),o.subscribers.size===0&&kS(o,u)})}function kS(o,u){setTimeout(function(){o.subscribers.size===0&&tt(u,o)},3e3)}var US={stack:"dbcore",level:0,name:"Cache",create:function(o){var u=o.schema.name,d=r(r({},o),{transaction:function(h,g,T){var z=o.transaction(h,g,T);if(g==="readwrite"){var C=new AbortController,O=C.signal,A=function(D){return function(){if(C.abort(),g==="readwrite"){for(var B=new Set,L=0,Z=h;L<Z.length;L++){var k=Z[L],U=Wr["idb://".concat(u,"/").concat(k)];if(U){var Y=o.table(k),$=U.optimisticOps.filter(function(_e){return _e.trans===z});if(z._explicit&&D&&z.mutatedParts)for(var J=0,X=Object.values(U.queries.query);J<X.length;J++)for(var I=X[J],Q=0,ue=I.slice();Q<ue.length;Q++){var le=ue[Q];rf(le.obsSet,z.mutatedParts)&&(tt(I,le),le.subscribers.forEach(function(_e){return B.add(_e)}))}else if($.length>0){U.optimisticOps=U.optimisticOps.filter(function(_e){return _e.trans!==z});for(var oe=0,Se=Object.values(U.queries.query);oe<Se.length;oe++)for(var I=Se[oe],Le=0,Ee=I.slice();Le<Ee.length;Le++){var le=Ee[Le];if(le.res!=null&&z.mutatedParts)if(D&&!le.dirty){var we=Object.isFrozen(le.res),Ce=Rp(le.res,le.req,$,Y,le,we);le.dirty?(tt(I,le),le.subscribers.forEach(function(je){return B.add(je)})):Ce!==le.res&&(le.res=Ce,le.promise=fe.resolve({result:Ce}))}else le.dirty&&tt(I,le),le.subscribers.forEach(function(je){return B.add(je)})}}}}B.forEach(function(_e){return _e()})}}};z.addEventListener("abort",A(!1),{signal:O}),z.addEventListener("error",A(!1),{signal:O}),z.addEventListener("complete",A(!0),{signal:O})}return z},table:function(h){var g=o.table(h),T=g.schema.primaryKey,z=r(r({},g),{mutate:function(C){var O=Te.trans;if(T.outbound||O.db._options.cache==="disabled"||O.explicit||O.idbtrans.mode!=="readwrite")return g.mutate(C);var A=Wr["idb://".concat(u,"/").concat(h)];if(!A)return g.mutate(C);var D=g.mutate(C);return(C.type==="add"||C.type==="put")&&(C.values.length>=50||df(T,C).some(function(B){return B==null}))?D.then(function(B){var L=r(r({},C),{values:C.values.map(function(k,U){var Y;if(B.failures[U])return k;var $=!((Y=T.keyPath)===null||Y===void 0)&&Y.includes(".")?de(k):r({},k);return ce($,T.keyPath,B.results[U]),$})}),Z=Mp(A,L,B);A.optimisticOps.push(Z),queueMicrotask(function(){return C.mutatedParts&&cu(C.mutatedParts)})}):(A.optimisticOps.push(C),C.mutatedParts&&cu(C.mutatedParts),D.then(function(B){if(B.numFailures>0){tt(A.optimisticOps,C);var L=Mp(A,C,B);L&&A.optimisticOps.push(L),C.mutatedParts&&cu(C.mutatedParts)}}),D.catch(function(){tt(A.optimisticOps,C),C.mutatedParts&&cu(C.mutatedParts)})),D},query:function(C){var O;if(!_p(Te,g)||!Ap("query",C))return g.query(C);var A=((O=Te.trans)===null||O===void 0?void 0:O.db._options.cache)==="immutable",D=Te,B=D.requery,L=D.signal,Z=RS(u,h,"query",C),k=Z[0],U=Z[1],Y=Z[2],$=Z[3];if(k&&U)k.obsSet=C.obsSet;else{var J=g.query(C).then(function(X){var I=X.result;if(k&&(k.res=I),A){for(var Q=0,ue=I.length;Q<ue;++Q)Object.freeze(I[Q]);Object.freeze(I)}return X}).catch(function(X){return $&&k&&tt($,k),Promise.reject(X)});k={obsSet:C.obsSet,promise:J,subscribers:new Set,type:"query",req:C,dirty:!1},$?$.push(k):($=[k],Y||(Y=Wr["idb://".concat(u,"/").concat(h)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[C.query.index.name||""]=$)}return DS(k,$,B,L),k.promise.then(function(X){var I=Rp(X.result,C,Y==null?void 0:Y.optimisticOps,g,k,A);return{result:A?I:de(I)}})}});return z}});return d}};function fu(o,u){return new Proxy(o,{get:function(d,h,g){return h==="db"?u:Reflect.get(d,h,g)}})}var Ma=function(){function o(u,d){var h=this;this._middlewares={},this.verno=0;var g=o.dependencies;this._options=d=r({addons:o.addons,autoOpen:!0,indexedDB:g.indexedDB,IDBKeyRange:g.IDBKeyRange,cache:"cloned",maxConnections:op},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var T=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var z={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Ye,dbReadyPromise:null,cancelOpen:Ye,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};z.dbReadyPromise=new fe(function(O){z.dbReadyResolve=O}),z.openCanceller=new fe(function(O,A){z.cancelOpen=A}),this._state=z,this.name=u,this.on=fl(this,"populate","blocked","versionchange","close",{ready:[se,Ye]}),this.once=function(O,A){var D=function(){for(var B=[],L=0;L<arguments.length;L++)B[L]=arguments[L];h.on(O).unsubscribe(D),A.apply(h,B)};return h.on(O,D)},this.on.ready.subscribe=q(this.on.ready.subscribe,function(O){return function(A,D){o.vip(function(){var B=h._state;if(B.openComplete)B.dbOpenError||fe.resolve().then(A),D&&O(A);else if(B.onReadyBeingFired)B.onReadyBeingFired.push(A),D&&O(A);else{O(A);var L=h;D||O(function Z(){L.on.ready.unsubscribe(A),L.on.ready.unsubscribe(Z)})}})}}),this.Collection=P2(this),this.Table=$2(this),this.Transaction=F2(this),this.Version=hS(this),this.WhereClause=Z2(this),this.on("versionchange",function(O){O.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(h.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(h.name,"'. Closing db now to resume the delete request.")),h.close({disableAutoOpen:!1})}),this.on("blocked",function(O){!O.newVersion||O.newVersion<O.oldVersion?console.warn("Dexie.delete('".concat(h.name,"') was blocked")):console.warn("Upgrade '".concat(h.name,"' blocked by other connection holding version ").concat(O.oldVersion/10))}),this._maxKey=pl(d.IDBKeyRange),this._createTransaction=function(O,A,D,B){return new h.Transaction(O,A,D,h._options.chromeTransactionDurability,B)},this._fireOnBlocked=function(O){h.on("blocked").fire(O),yl.toArray().filter(function(A){return A.name===h.name&&A!==h&&!A._state.vcFired}).map(function(A){return A.on("versionchange").fire(O)})},this.use(ES),this.use(US),this.use(jS),this.use(wS),this.use(TS);var C=new Proxy(this,{get:function(O,A,D){if(A==="_vip")return!0;if(A==="table")return function(L){return fu(h.table(L),C)};var B=Reflect.get(O,A,D);return B instanceof mp?fu(B,C):A==="tables"?B.map(function(L){return fu(L,C)}):A==="_createTransaction"?function(){var L=B.apply(this,arguments);return fu(L,C)}:B}});this.vip=C,T.forEach(function(O){return O(h)})}return o.prototype.version=function(u){if(isNaN(u)||u<.1)throw new xe.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new xe.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,h=d.filter(function(g){return g._cfg.version===u})[0];return h||(h=new this.Version(u),d.push(h),d.sort(rS),h.stores({}),this._state.autoSchema=!1,h)},o.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||Te.letThrough||this._vip)?u():new fe(function(h,g){if(d._state.openComplete)return g(new xe.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){g(new xe.DatabaseClosed);return}d.open().catch(Ye)}d._state.dbReadyPromise.then(h,g)}).then(u)},o.prototype.use=function(u){var d=u.stack,h=u.create,g=u.level,T=u.name;T&&this.unuse({stack:d,name:T});var z=this._middlewares[d]||(this._middlewares[d]=[]);return z.push({stack:d,create:h,level:g??10,name:T}),z.sort(function(C,O){return C.level-O.level}),this},o.prototype.unuse=function(u){var d=u.stack,h=u.name,g=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(T){return g?T.create!==g:h?T.name!==h:!1})),this},o.prototype.open=function(){var u=this;return Zr(_a,function(){return bS(u)})},o.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(yl.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new fe(function(d){u.dbReadyResolve=d}),u.openCanceller=new fe(function(d,h){u.cancelOpen=h}))},o.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,h=d.disableAutoOpen,g=this._state;h?(g.isBeingOpened&&g.cancelOpen(new xe.DatabaseClosed),this._close(),g.autoOpen=!1,g.dbOpenError=new xe.DatabaseClosed):(this._close(),g.autoOpen=this._options.autoOpen||g.isBeingOpened,g.openComplete=!1,g.dbOpenError=null)},o.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var h=arguments.length>0&&typeof arguments[0]!="object",g=this._state;return new fe(function(T,z){var C=function(){d.close(u);var O=d._deps.indexedDB.deleteDatabase(d.name);O.onsuccess=ht(function(){yS(d._deps,d.name),T()}),O.onerror=ea(z),O.onblocked=d._fireOnBlocked};if(h)throw new xe.InvalidArgument("Invalid closeOptions argument to db.delete()");g.isBeingOpened?g.dbReadyPromise.then(C):C()})},o.prototype.backendDB=function(){return this.idbdb},o.prototype.isOpen=function(){return this.idbdb!==null},o.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},o.prototype.hasFailed=function(){return this._state.dbOpenError!==null},o.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(o.prototype,"tables",{get:function(){var u=this;return c(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),o.prototype.transaction=function(){var u=xS.apply(this,arguments);return this._transaction.apply(this,u)},o.prototype._transaction=function(u,d,h){var g=this,T=Te.trans;(!T||T.db!==this||u.indexOf("!")!==-1)&&(T=null);var z=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var C,O;try{if(O=d.map(function(D){var B=D instanceof g.Table?D.name:D;if(typeof B!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return B}),u=="r"||u===Yd)C=Yd;else if(u=="rw"||u==Pd)C=Pd;else throw new xe.InvalidArgument("Invalid transaction mode: "+u);if(T){if(T.mode===Yd&&C===Pd)if(z)T=null;else throw new xe.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");T&&O.forEach(function(D){if(T&&T.storeNames.indexOf(D)===-1)if(z)T=null;else throw new xe.SubTransaction("Table "+D+" not included in parent transaction.")}),z&&T&&!T.active&&(T=null)}}catch(D){return T?T._promise(null,function(B,L){L(D)}):St(D)}var A=Cp.bind(null,this,C,O,T,h);return T?T._promise(C,A,"lock"):Te.trans?Zr(Te.transless,function(){return g._whenReady(A)}):this._whenReady(A)},o.prototype.table=function(u){if(!v(this._allTables,u))throw new xe.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},o}(),BS=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",HS=function(){function o(u){this._subscribe=u}return o.prototype.subscribe=function(u,d,h){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:h}:u)},o.prototype[BS]=function(){return this},o}(),hu;try{hu={indexedDB:l.indexedDB||l.mozIndexedDB||l.webkitIndexedDB||l.msIndexedDB,IDBKeyRange:l.IDBKeyRange||l.webkitIDBKeyRange}}catch{hu={indexedDB:null,IDBKeyRange:null}}function kp(o){var u=!1,d,h=new HS(function(g){var T=rn(o);function z($){var J=Pi();try{T&&Ki();var X=er(o,$);return T&&(X=X.finally(tr)),X}finally{J&&Ii()}}var C=!1,O,A={},D={},B={get closed(){return C},unsubscribe:function(){C||(C=!0,O&&O.abort(),L&&rr.storagemutated.unsubscribe(U))}};g.start&&g.start(B);var L=!1,Z=function(){return Ld(Y)};function k(){return rf(D,A)}var U=function($){uu(A,$),k()&&Z()},Y=function(){if(!(C||!hu.indexedDB)){A={};var $={};O&&O.abort(),O=new AbortController;var J={subscr:$,signal:O.signal,requery:Z,querier:o,trans:null},X=z(J);L||(rr.storagemutated.subscribe(U),L=!0),Promise.resolve(X).then(function(I){u=!0,d=I,!(C||J.signal.aborted)&&(k()?Z():(D=$,k()?Z():(A={},Ld(function(){return!C&&g.next&&g.next(I)}))))},function(I){C||J.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(I==null?void 0:I.name)||C||Ld(function(){C||g.error&&g.error(I)}))})}};return setTimeout(Z,0),B});return h.hasValue=function(){return u},h.getValue=function(){return d},h}var Jr=Ma;S(Jr,r(r({},mn),{delete:function(o){var u=new Jr(o,{addons:[]});return u.delete()},exists:function(o){return new Jr(o,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(o){try{return pS(Jr.dependencies).then(o)}catch{return St(new xe.MissingAPI)}},defineClass:function(){function o(u){p(this,u)}return o},ignoreTransaction:function(o){return Te.trans?Zr(Te.transless||_a,o):o()},vip:tf,async:function(o){return function(){try{var u=uf(o.apply(this,arguments));return!u||typeof u.then!="function"?fe.resolve(u):u}catch(d){return St(d)}}},spawn:function(o,u,d){try{var h=uf(o.apply(d,u||[]));return!h||typeof h.then!="function"?fe.resolve(h):h}catch(g){return St(g)}},currentTransaction:{get:function(){return Te.trans||null}},waitFor:function(o,u){var d=fe.resolve(typeof o=="function"?Jr.ignoreTransaction(o):o).timeout(u||6e4);return Te.trans?Te.trans.waitFor(d):d},Promise:fe,debug:{get:function(){return ze},set:function(o){kt(o)}},derive:R,extend:p,props:S,override:q,Events:fl,on:rr,liveQuery:kp,extendObservabilitySet:uu,getByKeyPath:me,setByKeyPath:ce,delByKeyPath:Ze,shallowClone:it,deepClone:de,getObjectDiff:cf,cmp:Pe,asap:F,minKey:qd,addons:[],connections:{get:yl.toArray},errnames:ft,dependencies:hu,cache:Wr,semVer:sp,version:sp.split(".").map(function(o){return parseInt(o)}).reduce(function(o,u,d){return o+u/Math.pow(10,d*2)})})),Jr.maxKey=pl(Jr.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(rr(nu,function(o){if(!ir){var u;u=new CustomEvent(Gd,{detail:o}),ir=!0,dispatchEvent(u),ir=!1}}),addEventListener(Gd,function(o){var u=o.detail;ir||hf(u)}));function hf(o){var u=ir;try{ir=!0,rr.storagemutated.fire(o),of(o,!0)}finally{ir=u}}var ir=!1,sr,mf=function(){};typeof BroadcastChannel<"u"&&(mf=function(){sr=new BroadcastChannel(Gd),sr.onmessage=function(o){return o.data&&hf(o.data)}},mf(),typeof sr.unref=="function"&&sr.unref(),rr(nu,function(o){ir||sr.postMessage(o)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(o){if(!Ma.disableBfCache&&o.persisted){ze&&console.debug("Dexie: handling persisted pagehide"),sr==null||sr.close();for(var u=0,d=yl.toArray();u<d.length;u++){var h=d[u];h.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(o){!Ma.disableBfCache&&o.persisted&&(ze&&console.debug("Dexie: handling persisted pageshow"),mf(),hf({all:new Jt(-1/0,[[]])}))}));function LS(o){return new dl({add:o})}function $S(o){return new dl({remove:o})}function qS(o,u){return new dl({replacePrefix:[o,u]})}fe.rejectionMapper=Wa,kt(ze);var YS=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:op,Dexie:Ma,Entity:cp,PropModification:dl,RangeSet:Jt,add:LS,cmp:Pe,default:Ma,liveQuery:kp,mergeRanges:bl,rangesOverlap:zp,remove:$S,replacePrefix:qS});return r(Ma,YS,{default:Ma}),Ma})})(Kx);var KE=Kx.exports;const Sm=GS(KE),_y=Symbol.for("Dexie"),Qc=globalThis[_y]||(globalThis[_y]=Sm);if(Sm.semVer!==Qc.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Sm.semVer} and ${Qc.semVer}`);const{liveQuery:g4,mergeRanges:b4,rangesOverlap:x4,RangeSet:S4,cmp:w4,Entity:T4,PropModification:z4,replacePrefix:E4,add:j4,remove:N4,DexieYProvider:C4}=Qc;class GE extends Qc{constructor(){super("bpc");Qi(this,"plans");Qi(this,"videos");Qi(this,"scriptOverrides");Qi(this,"settings");Qi(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const ge=new GE;function Ti(){return new Date().toISOString()}function Gx(e,t=""){const n=Ti();return{id:e,createdAt:n,updatedAt:n,name:t,values:{},scenarios:[],tutorialProgress:{}}}const Vx="course-intro",Qx=e=>`module:${e}`,to=e=>`handout:${e}`,uc="brand-logo",cc=e=>`topic:${e}:doc`,dc=e=>`topic:${e}:video`,fc=e=>`guide:${e}`,Bl=e=>`lesson:${e}:video`,$0=(e,t)=>`strategy:${e}:${t}`;async function Zx(e,t){const n=$0(e,t),a=await ge.videos.get(n);if(a!==void 0)return a;if(t!=="network")return;const r=`strategy:${e}`,i=await ge.videos.get(r);if(i!==void 0)return await ge.videos.put({...i,unitId:n}),await ge.videos.delete(r),ge.videos.get(n)}async function VE(e,t,n,a){await ge.videos.put({unitId:$0(e,a),blob:t,name:n})}async function QE(e,t){await ge.videos.delete($0(e,t))}const wm=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function Cd(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function dn(e){return ge.videos.get(e)}async function bs(e,t){await ge.videos.put({unitId:e,url:t})}async function jl(e,t){await ge.videos.put({unitId:e,blob:t})}async function ku(e){await ge.videos.delete(e)}async function Xx(e){var t;return(t=await ge.scriptOverrides.get(e))==null?void 0:t.markdown}async function ZE(e,t){await ge.scriptOverrides.put({unitId:e,markdown:t})}async function Ay(e){await ge.scriptOverrides.delete(e)}async function Js(e){var t;return(t=await ge.settings.get(e))==null?void 0:t.value}async function Zc(e,t){await ge.settings.put({key:e,value:t})}async function My(e){await ge.settings.delete(e)}let Tm=Promise.resolve();function Bo(e){const t=Tm.then(e,e);return Tm=t.then(()=>{},()=>{}),t}function Xc(){return Tm.then(()=>{})}async function XE(e,t){await Bo(async()=>{const a={...await ge.plans.get(e)??Gx(e),values:{...t},updatedAt:Ti()};await ge.plans.put(a)})}async function pa(){return(await ge.plans.toArray()).sort((t,n)=>n.updatedAt.localeCompare(t.updatedAt))}async function hc(e){return ge.plans.get(e)}async function Xf(e,t,n,a={}){const r=Wx(),i={...Gx(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...t!==void 0?{owner:t}:{},...n!==void 0?{company:n}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:Ti()}:{}};return await Bo(()=>ge.plans.put(i)),i}function Fx(e,t){const n=e??"",a=/^(\d+)\.(\d+)$/.exec(n);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return t==="major"?`${r+1}.0`:`${r}.${i+1}`}async function FE(e,t){return Bo(async()=>{const n=await ge.plans.get(e.id)??e,a=Wx(),r={...n,id:a,createdAt:Ti(),updatedAt:Ti(),name:t.name,version:Fx(n.version,t.kind),versionKind:t.kind,versionNote:t.note,versionFamilyId:n.versionFamilyId??n.id,savedAt:Ti(),...t.preparedByName!==void 0?{preparedByName:t.preparedByName}:{},...t.preparedByTitle!==void 0?{preparedByTitle:t.preparedByTitle}:{}};return await ge.plans.put(r),r})}async function q0(e,t){return Bo(async()=>{const n=await ge.plans.get(e);if(n===void 0)return;const a={...n,...t,updatedAt:Ti()};return await ge.plans.put(a),a})}async function WE(e){await Bo(()=>ge.plans.delete(e))}const Ry="savedat-migration-v1",Dy="savedat-strict-v2",JE="2026-12-23T10:06:29Z";async function ej(){if(await Js(Ry)===void 0){const a=await pa();for(const r of a)r.savedAt===void 0&&await ge.plans.update(r.id,{savedAt:r.updatedAt});await Zc(Ry,"done")}if(await Js(Dy)===void 0){const a=Date.parse(JE),r=await pa();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await ge.plans.update(i.id,{savedAt:void 0});await Zc(Dy,"done")}const n=await pa();for(const a of n)a.savedAt===void 0&&await ge.plans.delete(a.id)}function tj(){const e={};for(const t of Uo){const n=t.default;e[t.id]=Array.isArray(n)?n[0]??0:n}return e}function Wx(){return crypto.randomUUID()}const nj="zh";function m(e,t){return e[t]}function Jx(e){if(e!==null&&typeof e=="object")for(const t of Object.values(e))Jx(t);return Object.freeze(e)}const b=Jx({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"}},gtm:{channelMixHeading:{zh:"你的通路組合是什麼？",en:"What is your channel mix?"},channelMixEmpty:{zh:"先勾選你要用的通路，下面的欄位會一一出現。",en:"Tick the channels you will use, and their fields appear one by one."},networkRentHeading:{zh:"門市租金（只算自有店）",en:"Store rent (own stores only)"},staffingMarketMain:{zh:"主市場",en:"Main market"},staffingMarketOverseas:{zh:"海外",en:"Overseas"},marketingStaffHeading:{zh:"行銷人員",en:"Marketing staff"},marketingBudgetHeading:{zh:"行銷預算",en:"Marketing budget"},colRole:{zh:"職位",en:"Role"},salesSubtotalMain:{zh:"主市場業務小計",en:"Main market sales subtotal"},salesSubtotalOverseas:{zh:"海外業務小計",en:"Overseas sales subtotal"},salesSubtotalTotal:{zh:"業務人數總計",en:"Total sales staff"},marketingSubtotal:{zh:"行銷人員小計",en:"Marketing staff subtotal"},staffingStrategyTitle:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},staffingStrategyAsk:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},marketingStrategyTitle:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},marketingStrategyAsk:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},chartStaffOverall:{zh:"整體業務人數",en:"Overall sales headcount"},chartStaffMgmt:{zh:"管理人數",en:"Management headcount"},chartStaffNonMgmt:{zh:"非管理人數",en:"Non-management headcount"},staffTabTotal:{zh:"總計",en:"Total"},staffTabMain:{zh:"主市場",en:"Main Market"},staffTabOverseas:{zh:"海外市場",en:"Overseas Market"},staffTabAria:{zh:"切換整體業務人數圖檢視",en:"Switch the overall headcount chart view"},staffingMarketOthers:{zh:"其他人員",en:"Others"},othersMarketCol:{zh:"市場",en:"Market"},othersLocal:{zh:"本地",en:"Local"},othersOverseas:{zh:"海外",en:"Overseas"},othersMarketLegend:{zh:"L＝本地・O＝海外",en:"L = Local · O = Overseas"},staffingDerivedHint:{zh:"各職位人數由銷售網絡頁的輸入自動計算；只有其他人員需在此填寫。",en:"Role headcounts are computed from the Sales Network page; only the Others rows are entered here."},chartMarketingStaff:{zh:"行銷人員人數",en:"Marketing Staff Headcount"},budgetHeading:{zh:"年度行銷預算",en:"Annual Marketing Budget"},productivityHeading:{zh:"產能",en:"Productivity"},resourcesHeading:{zh:"通路資源",en:"Channel Resources"},viewResources:{zh:"資源數",en:"Resources"},viewProductivity:{zh:"產能",en:"Productivity"},viewUnits:{zh:"賣出件數",en:"Units sold"},viewAria:{zh:"切換通路圖表檢視",en:"Switch the channel chart view"},periodAria:{zh:"選擇期間",en:"Choose a period"},netPending:{zh:"系統計算的數字等引擎算好後顯示",en:"Engine-derived numbers appear once the model computes"},netYAxis:{zh:"數量",en:"Quantity"},chartDirect:{zh:"直接銷售",en:"Direct Sales"},chartOnline:{zh:"線上",en:"Online"},chartRetail:{zh:"零售門市",en:"Retail Stores"},chartReseller:{zh:"經銷通路",en:"Reseller Channel"},chartInside:{zh:"內勤銷售",en:"Inside Sales"},chartTotalSales:{zh:"總銷售件數",en:"Total Sales Quantity"},netProdYAxis:{zh:"每月賣出件數",en:"Units sold per month"},netProdEmpty:{zh:"先勾選要部署的通路，產能圖會跟著出現。",en:"Tick the channels you will deploy, and their productivity bars appear."},networkStrategyTitle:{zh:"銷售網絡策略",en:"Sales Network Strategy"},networkStrategyAsk:{zh:"請用少於 200 字說明你的銷售網絡策略。",en:"Explain your Sales Network Strategy in less than 200 words."},fileUpload:{zh:"上傳檔案",en:"Upload file"},fileReplace:{zh:"重新上傳",en:"Replace file"},fileRemove:{zh:"移除",en:"Remove"},fileEmpty:{zh:"尚未上傳檔案",en:"No file uploaded"},bpHeading:{zh:"BP 策略內容",en:"BP Strategy content"},bpHint:{zh:"這頁自動收集這份計畫（此版本）散在各頁的策略說明與已上傳的策略檔案，每段都標上公司、使用者、計畫版本與策略名稱。",en:"This page collects the strategy notes and uploaded files scattered across this plan (this version), each auto-labeled with the company, user, plan version, and strategy name."},bpPreparedBy:{zh:"填寫人",en:"Prepared by"},bpSavedAt:{zh:"儲存時間",en:"Saved at"},bpUnfilled:{zh:"未填",en:"Not filled in yet"}},devteam:{pending:{zh:"人數規劃等收入預測確定後顯示",en:"Headcount plan pending on revenue finalization"},yAxis:{zh:"人數",en:"Headcount"},xAxis:{zh:"期別",en:"Period"},groupY1:{zh:"Y1（四季）",en:"Y1 (quarterly)"},sectionMgmt:{zh:"管理層",en:"Management"},sectionStaff:{zh:"專業人員",en:"Professional staff"},colName:{zh:"名稱",en:"Role name"},colSalary:{zh:"月薪",en:"Monthly salary"},colSpan:{zh:"管理幅度",en:"Span of control"},colPct:{zh:"收入%",en:"% of revenue"},colMode:{zh:"人數來源",en:"Headcount source"},modeManual:{zh:"自己填（手動輸入）",en:"Manual input"},modeAuto:{zh:"系統算（系統輸入）",en:"System input"},legendMS:{zh:"M = 手動輸入（自己填）　S = 系統輸入（系統算）",en:"M = Manual input · S = System input"},chartMgmt:{zh:"管理層人數",en:"Management Headcount"},chartStaff:{zh:"專業人員人數",en:"Professional Staff Headcount"},incomplete:{zh:"人數規劃不完整：系統算的部分等收入預測確定後顯示",en:"Incomplete Headcount plan pending on revenue finalization"},staffSubtotal:{zh:"專業人員小計",en:"Professional staff subtotal"},strategyTitle:{zh:"發展團隊資源策略",en:"Development Team Resources Strategy"},strategyAsk:{zh:"請用少於 200 字說明你的發展團隊資源策略。",en:"Explain your Development Team Resources Strategy in less than 200 words."},strategyTitleSupport:{zh:"支援服務資源策略",en:"Support & Service Resources Strategy"},strategyAskSupport:{zh:"請用少於 200 字說明你的支援服務資源策略。",en:"Explain your Support & Service Resources Strategy in less than 200 words."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"},strategy:{zh:"BP 策略內容",en:"BP Strategy content"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"sales-network":{zh:"網絡",en:"Network"},"sales-staffing":{zh:"團隊",en:"Staffing"},"marketing-resources":{zh:"行銷",en:"Mktg"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Hl(){return ge.users.toArray()}async function Ll(e){return ge.users.get(e)}async function ky(e,t,n,a){return await ge.users.get(e)!==void 0?"exists":(await ge.users.put({username:e,password:t,...n!==void 0?{company:n}:{},...a!==void 0?{role:a}:{}}),"ok")}async function aj(){(await ge.users.toArray()).some(t=>t.role==="admin")||await ge.users.put({username:"Admin",password:"123456",role:"admin"})}async function rj(e,t){await ge.users.update(e,{lang:t})}async function e2(e,t){const n=await Ll(e);return n!==void 0&&n.password===t}async function ij(e,t){await ge.users.update(e,{password:t})}async function sj(e,t){await ge.users.update(e,{company:t})}function lj({lang:e,onSignedIn:t,logoUrl:n}){const[a,r]=H.useState(""),[i,l]=H.useState(""),[c,f]=H.useState(!1),[p,y]=H.useState(!1);H.useEffect(()=>{let v=!1;return(async()=>(await aj(),v||await Hl()))(),()=>{v=!0}},[]);const x=()=>{(async()=>await e2(a.trim(),i)?t(a.trim()):f(!0))()};return s.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[s.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:s.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[n!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:n,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),s.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:m(b.brand,e)}),s.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:m(b.home.designedBy,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.startup.name,e),s.jsx("input",{"data-su-user":!0,value:a,onChange:v=>{r(v.currentTarget.value),f(!1)},autoComplete:"username",style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.startup.password,e),s.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:v=>{l(v.currentTarget.value),f(!1)},autoComplete:"current-password",onKeyDown:v=>{v.key==="Enter"&&x()},style:{marginTop:2}})]}),c&&s.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:m(b.startup.wrong,e)}),s.jsx("button",{type:"button","data-su-enter":!0,onClick:x,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:m(b.startup.signIn,e)}),s.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>y(v=>!v),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:m(b.startup.forgot,e)}),p&&s.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:m(b.startup.forgotHint,e)})]})}),s.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:s.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:m(b.home.copyright,e)})})]})}const t2="bpc.lang";function oj(e=n2()){const t=(e==null?void 0:e.getItem(t2))??"";return t==="zh"||t==="en"?t:nj}function Uy(e,t=n2()){try{t==null||t.setItem(t2,e)}catch{}}function n2(){return typeof localStorage>"u"?void 0:localStorage}const Yi=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援服務資源",en:"Support & Service Resources"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"sales-network",title:{zh:"銷售網絡",en:"Sales Network"},lessons:["s2.01-channel-is-a-promise","s2.02-capacity-not-demand","s2.04-channel-discount","s2.05-own-vs-third-party","s2.07-store-rent-only-own"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"sales-staffing",title:{zh:"業務團隊",en:"Sales Staffing"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.salesStaffing.mainMarket.salesDirector.salary"]},{id:"marketing-resources",title:{zh:"行銷資源",en:"Marketing Resources"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],a2="bpc-backup",r2=1;function uj(e){let t="";for(let a=0;a<e.length;a+=32768)t+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(t)}function cj(e){const t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a+=1)n[a]=t.charCodeAt(a);return n}function dj(e){const t=n=>String(n).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}.json`}async function fj(){const[e,t,n,a,r]=await Promise.all([ge.users.toArray(),ge.plans.toArray(),ge.settings.toArray(),ge.scriptOverrides.toArray(),ge.videos.toArray()]),i={users:e,plans:t,settings:n,scriptOverrides:a,videos:[]};for(const c of r)if(c.blob!==void 0){const f=new Uint8Array(await c.blob.arrayBuffer());i.videos.push({unitId:c.unitId,blobBase64:uj(f),blobType:c.blob.type,...c.name!==void 0?{name:c.name}:{}})}else i.videos.push({unitId:c.unitId,...c.url!==void 0?{url:c.url}:{},...c.name!==void 0?{name:c.name}:{}});const l={kind:a2,backupVersion:r2,exportedAt:new Date().toISOString(),data:i};return{filename:dj(new Date),json:JSON.stringify(l)}}async function hj(e){var r,i,l,c;const t=JSON.parse(e);if((t==null?void 0:t.kind)!==a2||typeof t.backupVersion!="number"||t.backupVersion>r2)throw new Error("unsupported-backup");const n=t.data,a=(n.videos??[]).map(f=>{if(f.blobBase64!==void 0){const p=cj(f.blobBase64),y=new Blob([p.buffer],{type:f.blobType??"application/octet-stream"});return{unitId:f.unitId,blob:y,...f.name!==void 0?{name:f.name}:{}}}return{unitId:f.unitId,...f.url!==void 0?{url:f.url}:{},...f.name!==void 0?{name:f.name}:{}}});return await ge.transaction("rw",ge.users,ge.plans,ge.settings,ge.scriptOverrides,ge.videos,async()=>{await Promise.all([ge.users.clear(),ge.plans.clear(),ge.settings.clear(),ge.scriptOverrides.clear(),ge.videos.clear()]),await Promise.all([ge.users.bulkAdd(n.users),ge.plans.bulkAdd(n.plans),ge.settings.bulkAdd(n.settings),ge.scriptOverrides.bulkAdd(n.scriptOverrides),ge.videos.bulkAdd(a)])}),{users:((r=n.users)==null?void 0:r.length)??0,plans:((i=n.plans)==null?void 0:i.length)??0,settings:((l=n.settings)==null?void 0:l.length)??0,scriptOverrides:((c=n.scriptOverrides)==null?void 0:c.length)??0,videos:a.length}}const mj="@session",i2="bp-session-v1",Nl=b.handouts.titles,xo=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:Nl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:Nl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:Nl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:Nl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:Nl[4]}];function Ho({companyName:e,userName:t,size:n=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),l=(t??"").trim();return l===""?null:s.jsxs("span",{"data-identity-line":!0,style:{fontSize:n,fontWeight:a,color:r},children:[i!==""&&s.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",s.jsx("span",{"data-identity-user":!0,children:l})]})}const pj=`---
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
`,vj=`---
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
`,yj=`---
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
`,gj=`---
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
`,bj=`---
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
`,xj=`---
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
`,Sj=`---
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
`,wj=`---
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
`,Tj=`---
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
`,zj=`---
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
`,Ej=`---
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
`,jj=`---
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
`,Nj=`---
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
`,Cj=`---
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
`,Oj=`---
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
`,_j=`---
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
`,Aj=`---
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
`,Mj=`---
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
`,Rj=`---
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
`,Dj=`---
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
`,kj=`---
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
`,Uj=`---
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
`,Bj=`---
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
`,Hj=`---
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
`,Lj=`---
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
`,$j=`---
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
`,qj=`---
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
`;function Yj(e){return e.split(`
`).map(t=>({indent:t.length-t.trimStart().length,text:t.trim()})).filter(t=>t.text.length>0&&!t.text.startsWith("#"))}function mc(e){const t=e[0];return(t==='"'||t==="'")&&e.length>1&&e.endsWith(t)?e.slice(1,-1):e}const zm=/^([^:]+):\s*(.*)$/;function s2(e,t,n){return e[t].text.startsWith("- ")?Ij(e,t,n):Pj(e,t,n)}function Pj(e,t,n){const a={};let r=t;for(;r<e.length&&e[r].indent===n&&!e[r].text.startsWith("- ");){const i=zm.exec(e[r].text);if(!i)break;const l=i[1].trim();if(i[2]!==""){a[l]=mc(i[2]),r+=1;continue}const c=e[r+1];if(c&&c.indent>n){const[f,p]=s2(e,r+1,c.indent);a[l]=f,r=p}else a[l]="",r+=1}return[a,r]}function Ij(e,t,n){const a=[];let r=t;for(;r<e.length&&e[r].indent===n&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),l=zm.exec(i);if(!l){a.push(mc(i)),r+=1;continue}const c={[l[1].trim()]:mc(l[2])};r+=1;const f=n+2;for(;r<e.length&&e[r].indent===f&&!e[r].text.startsWith("- ");){const p=zm.exec(e[r].text);if(!p)break;c[p[1].trim()]=mc(p[2]),r+=1}a.push(c)}return[a,r]}function Kj(e){const t=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!t)throw new Error("tutorial unit has no frontmatter block");const[n]=s2(Yj(t[1]),0,0),a=c=>typeof c=="string"?c:"",r=c=>{const f=c??{};return{zh:a(f.zh),en:a(f.en)}},i=c=>{const f=a(c),p=Number(f);return f!==""&&Number.isFinite(p)?p:0},l=c=>Array.isArray(c)?c.map(a):[];return{id:a(n.id),session:i(n.session),order:i(n.order),title:r(n.title),drivers:l(n.drivers),runtimeMinutes:i(n.runtimeMinutes),learningOutcome:r(n.learningOutcome),body:t[2].trim()}}const Gj=Object.assign({"../../content/s1-product/s1.02-bundling.mdx":pj,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":vj,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":yj,"../../content/s1-product/s1.05-net-realization.mdx":gj,"../../content/s1-product/s1.06-renewal-math.mdx":bj,"../../content/s1-product/s1.07-renewal-leverage.mdx":xj,"../../content/s1-product/s1.08-rd-investment.mdx":Sj,"../../content/s1-product/s1.09-team-and-span.mdx":wj,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":Tj,"../../content/s1-product/s1.11-opportunity-analysis.mdx":zj,"../../content/s1-product/s1.12-pricing-model.mdx":Ej,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":jj,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":Nj,"../../content/s2-gtm/s2.03-sales-ramp.mdx":Cj,"../../content/s2-gtm/s2.04-channel-discount.mdx":Oj,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":_j,"../../content/s2-gtm/s2.06-marketing-floor.mdx":Aj,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":Mj,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":Rj,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":Dj,"../../content/s3-mgmt/s3.02-span-of-control.mdx":kj,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":Uj,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":Bj,"../../content/s3-mgmt/s3.05-depreciation.mdx":Hj,"../../content/s3-mgmt/s3.06-discount-rate.mdx":Lj,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":$j,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":qj}),Pr=Object.values(Gj).map(Kj).sort((e,t)=>e.session-t.session||e.order-t.order);function pc(e){return Pr.filter(t=>t.session===e)}const Vj=new Map(Pr.map(e=>[e.id,e.session]));function Qj(e,t){const n=e[t];return n==="read"||n==="done"}const Fc={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},Zj={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function Wc(e,t){const n=Zj[e];return n?m(n,t):e}const Xj=(()=>{const e=new Map;for(const t of Pr)for(const n of t.drivers){const a=e.get(n)??[];a.includes(t.id)||a.push(t.id),e.set(n,a)}return e})();function Fj(e){return Xj.get(e)??[]}function Y0(e){const t=Vj.get(e);if(t!==1&&t!==2&&t!==3)return;const a=pc(t).findIndex(r=>r.id===e);if(!(a<0))return{session:t,unitIndex:a}}function Wj(e,t){var c;const n=e.fields.length,a=e.fields.filter(f=>t.values[f]!==void 0).length,r=(((c=e.plannedLessons)==null?void 0:c.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:n,planned:r};const i=e.lessons.every(f=>Qj(t.progress,f));return{status:i&&a===n?"done":a>0||i?"partial":"todo",filled:a,total:n,planned:r}}function By(e){const t=e.filter(n=>!n.progress.planned&&n.item.reserved!==!0).map(n=>n.progress.status);return t.length===0?"todo":t.every(n=>n==="done")?"done":t.some(n=>n!=="todo")?"partial":"todo"}function Hy(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function P0(e,t){const n=e.map(f=>{const p=f.items.map(x=>({item:x,progress:Wj(x,t),target:x.lessons.length>0?Y0(x.lessons[0]):void 0})),y=p.filter(Hy);return{section:f,rows:p,done:y.filter(x=>x.progress.status==="done").length,total:y.length}}),a=n.flatMap(f=>f.rows).filter(Hy),r=a.filter(f=>f.progress.status==="done").length,i=a.length,l=i===0?0:Math.round(r/i*100),c=a.find(f=>f.progress.status!=="done"&&f.target!==void 0)??null;return{sections:n,overallDone:r,overallTotal:i,overallPct:l,next:c}}function Ly(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return e;const n=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}const l2={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},Jj=["kpi","projection","investment","customers","funding","strategy"],Fi={...l2,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},Cl={...l2,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},Uu={display:"flex",flexDirection:"column",gap:6,marginTop:6},eN={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function tN({progress:e,values:t,onOpenItem:n,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:l,plansList:c,planOpened:f=!1,onSwitchPlan:p,onDeletePlan:y,onNewPlan:x,onLogout:v,mediaHasVideo:S,mediaHasHandout:w,onPlayVideo:N,onOpenHandout:R,onOpenAdmin:E,isAdmin:j=!1,logoUrl:M,onOpenReport:_,companyName:q,userName:G,disclaimer:F}){const ee=P0(Yi,{progress:e,values:t}),me=m(b.brand,a),[ce,Ze]=H.useState({}),[it,pt]=H.useState(!1),[et,Me]=H.useState(""),[ne,he]=H.useState(""),[W,de]=H.useState(""),[K,re]=H.useState("0.0"),[be,Ie]=H.useState(null),[qe,tt]=H.useState(null),qt=H.useRef(null),dt=()=>{(async()=>{try{const{filename:te,json:De}=await fj(),ft=URL.createObjectURL(new Blob([De],{type:"application/json"})),Ct=document.createElement("a");Ct.href=ft,Ct.download=te,document.body.appendChild(Ct),Ct.click(),Ct.remove(),URL.revokeObjectURL(ft),tt(`${m(b.menu.backup.done,a)}：${te}`)}catch(te){tt(`${m(b.menu.backup.failed,a)}：${String(te)}`)}})()},rn=te=>{(async()=>{try{const De=await te.text();if(!window.confirm(m(b.menu.backup.confirm,a)))return;const ft=await hj(De);tt(`${m(b.menu.backup.restored,a)}：${ft.users} ${m(b.menu.backup.accounts,a)} · ${ft.plans} ${m(b.menu.backup.plans,a)}`),window.sessionStorage.removeItem(i2),window.location.reload()}catch(De){tt(`${m(b.menu.backup.failed,a)}：${String(De)}`)}})()},[ae,zt]=H.useState(""),[En,pe]=H.useState(!1),ye=te=>ce[te]===!0,ke=te=>{Ze(De=>({...De,[te]:!(De[te]??!1)}))};return s.jsxs("div",{className:"shell menu-shell",children:[s.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[s.jsx(Ho,{companyName:q,userName:G,size:16,weight:600,color:"#111827"}),M!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:M,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),s.jsx("span",{className:"header-spacer"}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[m(b.language,a),s.jsxs("select",{id:"menu-lang",value:a,onChange:te=>r==null?void 0:r(te.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-logout":!0,onClick:v,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:m(b.home.logout,a)})]}),s.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":me,children:[ee.sections.map(te=>{const De=`course:${te.section.id}`,ft=ye(De);return s.jsxs("div",{"data-nav-id":De,"data-nav-expanded":ft?"true":"false",children:[s.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>ke(De),style:Fi,children:[s.jsx("span",{style:{fontWeight:700},children:m(te.section.title,a)}),s.jsx("span",{"data-section-status":!0,style:{...eN,background:Fc[By(te.rows)]??"#cbd5e1",color:"#ffffff"},children:Wc(By(te.rows),a)}),s.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",te.done," / ",te.total,"）"]})]}),ft&&s.jsx("div",{"data-nav-children":!0,style:Uu,children:te.rows.map(Ct=>s.jsx(nN,{row:Ct,lang:a,onOpenItem:n},Ct.item.id))})]},De)}),s.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:Fi,children:m(b.tools.simulation,a)}),s.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ye("reporting")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("reporting"),style:Fi,children:s.jsx("span",{style:{fontWeight:700},children:m(b.tools.reporting,a)})}),ye("reporting")&&s.jsx("div",{"data-nav-children":!0,style:Uu,children:Jj.map(te=>s.jsx("button",{type:"button","data-nav-id":`report:${te}`,onClick:()=>_==null?void 0:_(te),style:Cl,children:m(b.reports[te],a)},te))})]}),s.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ye("videos")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>ke("videos"),style:Fi,children:s.jsx("span",{style:{fontWeight:700},children:m(b.downloads.videoHeading,a)})}),ye("videos")&&s.jsxs("div",{"data-nav-children":!0,style:Uu,children:[s.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":S!=null&&S.intro?void 0:"true",disabled:!(S!=null&&S.intro),onClick:()=>N==null?void 0:N("course-intro"),style:{...Cl,opacity:S!=null&&S.intro?1:.55},children:m(b.teaching.videoTemplate,a)}),xo.map((te,De)=>{var Ct;const ft=((Ct=S==null?void 0:S.modules)==null?void 0:Ct[te.id])??!1;return s.jsx("button",{type:"button","data-nav-id":`video:module:${te.id}`,"data-video-module-slot":te.id,"data-nav-dim":ft?void 0:"true",disabled:!ft,onClick:()=>N==null?void 0:N(`module:${te.id}`),style:{...Cl,opacity:ft?1:.55},children:m(b.downloads.videoSlot,a).replace("{n}",String(De+1))},te.id)})]})]}),s.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ye("scripts")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>ke("scripts"),style:Fi,children:s.jsx("span",{style:{fontWeight:700},children:m(b.downloads.scriptHeading,a)})}),ye("scripts")&&s.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:Uu,children:xo.map((te,De)=>w!=null&&w[te.id]?s.jsxs("button",{type:"button","data-handout-override":te.id,onClick:()=>R==null?void 0:R(te.id),style:{...Cl},children:[De+1,". ",m(te.title,a)]},te.id):s.jsxs("a",{"data-handout-id":te.id,href:`./handouts/${te.file}`,download:!0,style:{...Cl,textDecoration:"none"},children:[De+1,". ",m(te.title,a)]},te.id))})]}),j&&s.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>E==null?void 0:E(),style:Fi,children:m(b.admin.entry,a)})]}),s.jsxs("main",{className:"shell-main menu-main",children:[s.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:s.jsx("h1",{style:{margin:0},children:me})}),s.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:m(b.home.designedBy,a)}),l!==void 0&&s.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[s.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:l.name!==""?l.name:m(b.reporting.notFilled,a)}),s.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[m(b.version.label,a)," ",l.version??"—"]}),l.updatedAt!==void 0&&s.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[m(b.version.loaded,a)," ",Ly(l.updatedAt)]}),s.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[m(b.home.totalProgress,a)," ",ee.overallPct,"%"]})]}),c!==void 0&&s.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":m(b.version.plansHeading,a),children:[s.jsx("h2",{style:{fontSize:16},children:m(b.version.plansHeading,a)}),s.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[s.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[s.jsx("span",{children:m(b.version.nameCol,a)}),s.jsx("span",{children:m(b.version.usage,a)}),s.jsx("span",{children:m(b.version.completedBy,a)}),s.jsx("span",{children:m(b.version.label,a)}),s.jsx("span",{children:m(b.version.lastUsed,a)}),s.jsx("span",{})]}),c.map(te=>s.jsxs("div",{"data-plan-row":!0,"data-plan-current":te.id===(l==null?void 0:l.id)?"true":void 0,"data-plan-highlight":f&&te.id===(l==null?void 0:l.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:f&&te.id===(l==null?void 0:l.id)?"#ecfdf5":"#ffffff",boxShadow:f&&te.id===(l==null?void 0:l.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[s.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:f&&te.id===(l==null?void 0:l.id)?700:void 0},children:[te.name!==""?te.name:m(b.reporting.notFilled,a),te.id===(l==null?void 0:l.id)&&s.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:m(b.version.current,a)})]}),s.jsx("span",{"data-plan-usage":!0,children:te.versionNote!==void 0&&te.versionNote!==""?te.versionNote:m(b.reporting.notFilled,a)}),s.jsx("span",{"data-plan-completedby":!0,children:te.preparedByName!==void 0&&te.preparedByName!==""?te.preparedByName:m(b.reporting.notFilled,a)}),s.jsx("span",{"data-plan-cell-version":!0,children:te.version??"—"}),s.jsx("span",{"data-plan-lastused":!0,children:te.updatedAt!==void 0?Ly(te.updatedAt):"—"}),s.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[s.jsx("button",{type:"button","data-plan-open":te.id,"aria-label":m(b.version.open,a),title:m(b.version.open,a),onClick:()=>p==null?void 0:p(te.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:s.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),s.jsx("button",{type:"button","data-plan-delete":te.id,"aria-label":m(b.version.delete,a),title:m(b.version.delete,a),onClick:()=>{Ie(te),zt(""),pe(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:s.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),s.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),s.jsx("path",{d:"M10 11v6"}),s.jsx("path",{d:"M14 11v6"})]})})]})]},te.id))]}),be!==null&&s.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":m(b.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[m(b.version.deleteHeading,a),be.name!==""?be.name:m(b.reporting.notFilled,a)]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.startup.password,a),s.jsx("input",{type:"password","data-delete-password":!0,value:ae,onChange:te=>zt(te.currentTarget.value),style:{marginTop:2}})]}),En&&s.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:m(b.version.deleteWrong,a)}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-delete-confirm":!0,disabled:ae==="",onClick:()=>{(async()=>await(y==null?void 0:y(be.id,ae))?(Ie(null),zt(""),pe(!1)):pe(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:m(b.version.delete,a)}),s.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ie(null),zt(""),pe(!1)},style:{fontSize:12,padding:"4px 10px"},children:m(b.version.cancel,a)})]})]}),s.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{pt(!0),Me(""),he(""),de(""),re("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:m(b.version.newPlan,a)}),it&&s.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":m(b.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.version.planName,a),s.jsx("input",{"data-newplan-name":!0,value:et,onChange:te=>Me(te.currentTarget.value),placeholder:m(b.version.planName,a),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.version.usage,a),s.jsx("input",{"data-newplan-usage":!0,value:ne,onChange:te=>he(te.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.version.completedBy,a),s.jsx("input",{"data-newplan-completedby":!0,value:W,onChange:te=>de(te.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.version.label,a),s.jsx("input",{"data-newplan-version":!0,value:K,onChange:te=>re(te.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:et.trim()==="",onClick:()=>{x==null||x({name:et.trim(),usage:ne.trim(),completedBy:W.trim(),version:K.trim()!==""?K.trim():"0.0"}),pt(!1),Me(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:m(b.version.create,a)}),s.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{pt(!1),Me(""),he(""),de(""),re("0.0")},style:{fontSize:12,padding:"4px 10px"},children:m(b.version.cancel,a)})]})]})]}),s.jsxs("p",{style:{marginTop:16},children:[m(b.home.totalProgress,a)," ",s.jsxs("strong",{children:[ee.overallPct,"%"]}),m(b.home.doneOf,a).replace("{done}",String(ee.overallDone)).replace("{total}",String(ee.overallTotal))]}),s.jsx("div",{role:"progressbar","aria-label":m(b.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ee.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:s.jsx("div",{style:{width:`${ee.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),s.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[s.jsx("h2",{style:{fontSize:16},children:m(b.disclaimer.heading,a)}),s.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:F??wm})]})]}),s.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[s.jsx("span",{children:m(b.home.footer,a)}),s.jsx("button",{type:"button","data-backup-export":!0,onClick:dt,style:{fontSize:12,padding:"2px 8px"},children:m(b.menu.backup.export,a)}),s.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var te;return(te=qt.current)==null?void 0:te.click()},style:{fontSize:12,padding:"2px 8px"},children:m(b.menu.backup.import,a)}),s.jsx("input",{ref:qt,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:te=>{var ft;const De=(ft=te.currentTarget.files)==null?void 0:ft[0];te.currentTarget.value="",De!==void 0&&rn(De)}}),qe!==null&&s.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:qe}),s.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:m(b.home.copyright,a)})]})]})}function nN({row:e,lang:t,onOpenItem:n}){const{item:a,progress:r,target:i}=e,l=r.planned||a.reserved===!0||i===void 0,c=r.planned?m(b.menu.planned,t):a.reserved===!0?m(b.menu.reserved,t):r.total>0?m(b.home.fieldsOf,t).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return s.jsxs("button",{type:"button","data-item-row":!0,disabled:l,"aria-label":`${m(a.title,t)}：${Wc(r.status,t)}`,onClick:()=>{i!==void 0&&n(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:l?.55:1},children:[s.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:Fc[r.status]??"#cbd5e1",flex:"none"}}),s.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:m(a.title,t)}),c!==""&&s.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:c})]})}const o2={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},aN={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},Em={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},Ff=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],rN={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function iN(){return Pr.map(e=>({unitId:e.id,title:e.title}))}const $y=iN(),qy=["s1.11-opportunity-analysis","s1.12-pricing-model"],Yy=xo.map(e=>e.id);function sN({lang:e,onBack:t,onChanged:n,onLogout:a,userName:r,companyName:i}){const[l,c]=H.useState(!1),[f,p]=H.useState(!1),[y,x]=H.useState({}),[v,S]=H.useState(null),[w,N]=H.useState({}),[R,E]=H.useState([]),[j,M]=H.useState(""),[_,q]=H.useState(""),[G,F]=H.useState(""),[ee,me]=H.useState("user"),[ce,Ze]=H.useState(null),[it,pt]=H.useState(null),[et,Me]=H.useState(()=>Object.fromEntries(Ff.map(P=>[P,Em[P]!==void 0?"default":"none"]))),[ne,he]=H.useState({}),[W,de]=H.useState({}),[K,re]=H.useState({});H.useEffect(()=>{let P=!1;return(async()=>{p(await dn(uc)!==void 0),c(!0);const se={};for(const _t of $y){const Oa=await Xx(_t.unitId);Oa!==void 0&&(se[_t.unitId]=Oa)}P||x(se);const ze={};for(const _t of Yy)ze[_t]=await dn(to(_t))!==void 0;P||N(ze);const kt={},Pt={},sn={};for(const _t of Ff){const Oa=await dn(cc(_t));kt[_t]=(Oa==null?void 0:Oa.url)===""?"cleared":Oa!==void 0?"uploaded":Em[_t]!==void 0?"default":"none",Pt[_t]=await dn(dc(_t))!==void 0;const qo=await Js(fc(_t));if(qo!==void 0)try{const ca=JSON.parse(qo);sn[_t]={zh:ca.zh??"",en:ca.en??""}}catch{}}P||(Me(kt),he(Pt),de(sn));const Ja={};for(const _t of qy)Ja[_t]=await dn(Bl(_t))!==void 0;P||re(Ja);const Gr=await Js("disclaimer");P||S(Gr??wm),P||E(await Hl())})(),()=>{P=!0}},[]);const be=()=>{n==null||n()},Ie=(P,se)=>{se!==""&&(async()=>(await bs(P,se),be()))()},qe=(P,se)=>{(async()=>(await jl(P,se),be()))()},tt=(P,se)=>{(async()=>(se===""?await Ay(P):await ZE(P,se),x(ze=>({...ze,[P]:se})),be()))()},qt=P=>{(async()=>(await Ay(P),x(se=>{const ze={...se};return delete ze[P],ze}),be()))()},dt=()=>{v===null||v===""||(async()=>(await Zc("disclaimer",v),be()))()},rn=()=>{(async()=>(await My("disclaimer"),S(wm),be()))()},ae=(P,se)=>{(async()=>(await jl(to(P),se),N(ze=>({...ze,[P]:!0})),be()))()},zt=P=>{(async()=>(await ku(to(P)),N(se=>({...se,[P]:!1})),be()))()},En=(P,se)=>{(async()=>(await jl(cc(P),se),Me(ze=>({...ze,[P]:"uploaded"})),be()))()},pe=P=>{(async()=>(await bs(cc(P),""),Me(se=>({...se,[P]:"cleared"})),be()))()},ye=(P,se)=>{(async()=>(await bs(dc(P),se),he(ze=>({...ze,[P]:!0})),be()))()},ke=P=>{(async()=>(await ku(dc(P)),he(se=>({...se,[P]:!1})),be()))()},te=(P,se)=>{se!==""&&(async()=>(await bs(Bl(P),se),re(ze=>({...ze,[P]:!0})),be()))()},De=P=>{(async()=>(await ku(Bl(P)),re(se=>({...se,[P]:!1})),be()))()},ft=(P,se)=>{(async()=>(await jl(Bl(P),se),re(ze=>({...ze,[P]:!0})),be()))()},Ct=P=>{const se=W[P]??{zh:"",en:""};(async()=>(await Zc(fc(P),JSON.stringify({zh:se.zh,en:se.en})),be()))()},xe=P=>{(async()=>(await My(fc(P)),de(se=>({...se,[P]:{zh:"",en:""}})),be()))()},Kr=(P,se)=>{(async()=>(await ij(P,se),be()))()},Wa=()=>{j===""||_===""||(Ze(null),(async()=>{if(await ky(j,_,G===""?void 0:G,ee==="admin"?"admin":void 0)==="exists"){Ze(m(b.admin.userExists,e));return}E(await Hl()),M(""),q(""),F(""),me("user")})())},[mn,Ye]=H.useState(""),[Ln,ve]=H.useState(""),Ne=()=>{mn===""||Ln===""||(pt(null),(async()=>{if(await ky(mn.trim(),Ln,void 0,"admin")==="exists"){pt(m(b.admin.userExists,e));return}E(await Hl()),Ye(""),ve("")})())},Yt=P=>{(async()=>(await jl(uc,P),p(!0),be()))()},Ot=()=>{(async()=>(await ku(uc),p(!1),be()))()},Jn=(P,se)=>{(async()=>(await sj(P,se),E(await Hl())))()};return s.jsx("div",{className:"shell",children:s.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[s.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:m(b.admin.title,e)}),s.jsx(Ho,{companyName:i,userName:r})]}),s.jsx("button",{type:"button","data-admin-back":!0,onClick:t,style:{fontSize:12,padding:"4px 10px"},children:m(b.home.backToMenu,e)}),s.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:m(b.home.logout,e)})]}),l&&s.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{"data-admin-logo-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.logoHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:m(b.admin.logoHint,e)}),s.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[s.jsxs("label",{style:{fontSize:12},children:[m(b.admin.logoUpload,e),s.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:P=>{var ze;const se=(ze=P.currentTarget.files)==null?void 0:ze[0];se!==void 0&&Yt(se),P.currentTarget.value=""},style:{marginLeft:6}})]}),f&&s.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:Ot,style:{fontSize:12,padding:"4px 10px"},children:m(b.admin.logoClear,e)})]})]}),s.jsxs("section",{"data-admin-disclaimer-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.disclaimerHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:m(b.admin.disclaimerHint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[s.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:v??"",onChange:P=>S(P.currentTarget.value),style:{fontSize:12}}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:v===null||v==="",onClick:dt,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:m(b.admin.saveDisclaimer,e)}),s.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:rn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:m(b.admin.resetDisclaimer,e)})]})]})]}),s.jsxs("section",{"data-admin-intro-row":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.courseIntro,e)}),s.jsx(uN,{lang:e,onSaved:be})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.moduleVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Yy.map((P,se)=>s.jsx(cN,{handoutId:P,index:se+1,lang:e,hasPdf:w[P]??!1,onPdf:ze=>ae(P,ze),onClearPdf:()=>zt(P),onSaved:be},P))})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.lessonVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:$y.map(P=>s.jsx(fN,{lesson:P,lang:e,override:y[P.unitId]??"",onUrl:se=>Ie(P.unitId,se),onUpload:se=>qe(P.unitId,se),onSaveOverride:se=>tt(P.unitId,se),onClearOverride:()=>qt(P.unitId)},P.unitId))})]}),s.jsxs("section",{"data-admin-topics":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.topics.topicsHeading,e)}),s.jsx("p",{className:"hint",children:m(b.admin.topics.topicsHint,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Ff.map(P=>s.jsx(lN,{topicId:P,lang:e,docState:et[P]??"none",hasVideo:ne[P]??!1,guide:W[P]??{zh:"",en:""},onGuide:se=>de(ze=>{var kt,Pt;return{...ze,[P]:{zh:((kt=ze[P])==null?void 0:kt.zh)??"",en:((Pt=ze[P])==null?void 0:Pt.en)??"",...se}}}),onDoc:se=>En(P,se),onClearDoc:()=>pe(P),onVideo:se=>ye(P,se),onClearVideo:()=>ke(P),onSaveGuide:()=>Ct(P),onResetGuide:()=>xe(P)},P))})]}),s.jsxs("section",{"data-admin-lessons":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.lessonsHeading,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:qy.map(P=>s.jsx(oN,{unitId:P,lang:e,hasVideo:K[P]??!1,onUrl:se=>te(P,se),onClear:()=>De(P),onUpload:se=>ft(P,se)},P))})]}),s.jsxs("section",{"data-admin-users":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:m(b.admin.usersHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:m(b.admin.usersHint,e)}),s.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:m(b.admin.userResetHint,e)}),s.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[s.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[m(b.admin.userNewName,e),s.jsx("input",{"data-admin-user-new-name":!0,value:j,placeholder:m(b.admin.userNewName,e),onChange:P=>M(P.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[m(b.admin.userNewPassword,e),s.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:_,placeholder:m(b.admin.userNewPassword,e),onChange:P=>q(P.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[m(b.admin.userNewCompany,e),s.jsx("input",{"data-admin-user-new-company":!0,value:G,placeholder:m(b.admin.userNewCompany,e),onChange:P=>F(P.currentTarget.value)})]}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[s.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ee==="admin",onChange:P=>me(P.currentTarget.checked?"admin":"user")}),m(b.admin.roleAdmin,e)]}),s.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:j===""||_==="",onClick:Wa,style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.userNewCreate,e)})]}),ce!==null&&s.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:ce}),s.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[s.jsx("span",{style:{fontWeight:700},children:m(b.admin.backupHeading,e)}),s.jsx("input",{"data-admin-backup-name":!0,value:mn,placeholder:m(b.admin.backupId,e),onChange:P=>Ye(P.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),s.jsx("input",{"data-admin-backup-password":!0,type:"password",value:Ln,placeholder:m(b.admin.backupPassword,e),onChange:P=>ve(P.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:mn===""||Ln==="",onClick:Ne,style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.backupCreate,e)})]}),it!==null&&s.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:it}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:R.map(P=>s.jsx(dN,{username:P.username,company:P.company??"",role:P.role,lang:e,onReset:Kr,onCompany:Jn},P.username))})]})]})]})})}function lN({topicId:e,lang:t,docState:n,hasVideo:a,guide:r,onGuide:i,onDoc:l,onClearDoc:c,onVideo:f,onClearVideo:p,onSaveGuide:y,onResetGuide:x}){const[v,S]=H.useState(""),w=b.admin.topics;return s.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:m(o2[e],t)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:m(w.docLabel,t)}),n==="default"&&s.jsx("span",{children:m(w.docDefault,t)}),n==="uploaded"&&s.jsx("span",{children:m(w.docUploaded,t)}),n==="cleared"&&s.jsx("span",{children:m(w.docCleared,t)}),s.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:N=>{var E;const R=(E=N.target.files)==null?void 0:E[0];R!==void 0&&l(R),N.target.value=""}}),n!=="none"&&s.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:c,children:m(w.docClear,t)})]}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:m(w.videoLabel,t)}),s.jsx("input",{type:"text","data-topic-video-url":e,value:v,placeholder:m(b.admin.videoUrl,t),onChange:N=>S(N.currentTarget.value)}),s.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{v!==""&&(f(v),S(""))},children:m(b.admin.saveUrl,t)}),a&&s.jsx("button",{type:"button","data-topic-video-clear":e,onClick:p,children:m(b.admin.clear,t)})]}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[m(w.guideLabel,t),s.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:N=>i({zh:N.currentTarget.value})})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[m(w.guideLabelEn,t),s.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:N=>i({en:N.currentTarget.value})})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-topic-guide-save":e,onClick:y,children:m(w.guideSave,t)}),s.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:x,children:m(w.guideReset,t)})]})]})]})}function oN({unitId:e,lang:t,hasVideo:n,onUrl:a,onClear:r,onUpload:i}){var p;const[l,c]=H.useState(""),f=(p=Pr.find(y=>y.id===e))==null?void 0:p.title;return s.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:f!==void 0?m(f,t):e}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:l,placeholder:m(b.admin.videoUrl,t),onChange:y=>c(y.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{l!==""&&(a(l),c(""))},children:m(b.admin.saveUrl,t)}),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:y=>{var v;const x=(v=y.target.files)==null?void 0:v[0];x!==void 0&&i(x),y.target.value=""}}),n&&s.jsxs(s.Fragment,{children:[s.jsx("span",{children:m(b.admin.topics.docUploaded,t)}),s.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:m(b.admin.clear,t)})]})]})]})}function uN({lang:e,onSaved:t}){const[n,a]=H.useState("");return s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[m(b.admin.videoUrl,e),s.jsx("input",{"data-admin-intro-url":!0,value:n,onChange:r=>a(r.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{n!==""&&(async()=>(await bs(Vx,n),a(""),t()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:m(b.admin.saveUrl,e)})]})}function cN({handoutId:e,index:t,lang:n,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:l}){const[c,f]=H.useState("");return s.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsxs("span",{style:{flex:"none"},children:[t,". ",m(b.downloads.videoSlot,n).replace("{n}",String(t))]}),s.jsx("input",{"data-admin-module-url":e,value:c,placeholder:m(b.admin.videoUrl,n),onChange:p=>f(p.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),s.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{c!==""&&(async()=>(await bs(Qx(e),c),f(""),l()))()},style:{fontSize:12,padding:"4px 10px"},children:m(b.admin.saveUrl,n)}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[m(b.admin.uploadPdf,n),s.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:p=>{var x;const y=(x=p.currentTarget.files)==null?void 0:x[0];y!==void 0&&r(y)}})]}),a&&s.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.clear,n)})]})}function dN({username:e,company:t,role:n,lang:a,onReset:r,onCompany:i}){const[l,c]=H.useState(""),[f,p]=H.useState(t);return s.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{style:{flex:"none",minWidth:120},children:e}),n==="admin"&&s.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:m(b.admin.roleAdmin,a)}),s.jsx("input",{"data-admin-user-company":e,value:f,placeholder:m(b.admin.userNewCompany,a),onChange:y=>p(y.currentTarget.value),onBlur:()=>i(e,f),style:{flex:"1 1 160px",minWidth:160}}),s.jsx("input",{type:"password","data-admin-user-password":e,value:l,placeholder:m(b.admin.newPassword,a),onChange:y=>c(y.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-user-reset":e,disabled:l==="",onClick:()=>{r(e,l),c("")},style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.resetPassword,a)})]})}function fN({lesson:e,lang:t,override:n,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:l}){const[c,f]=H.useState(""),[p,y]=H.useState(null),x=p??n,v=p!==null&&p!==n;return s.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[s.jsx("strong",{style:{fontSize:12},children:m(e.title,t)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[s.jsx("span",{style:{flex:"none"},children:m(b.admin.videoUrl,t)}),s.jsx("input",{"data-admin-lesson-url":e.unitId,value:c,onChange:S=>f(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{c!==""&&(a(c),f(""))},style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.saveUrl,t)}),s.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[m(b.admin.upload,t),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:S=>{var N;const w=(N=S.currentTarget.files)==null?void 0:N[0];w!==void 0&&r(w)}})]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[m(b.admin.scriptOverride,t),s.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:m(b.admin.overrideHint,t)}),s.jsx("textarea",{"data-admin-override":e.unitId,value:x,rows:3,onChange:S=>y(S.currentTarget.value),style:{fontSize:12}})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!v,onClick:()=>{i(x),y(null)},style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.saveOverride,t)}),n!==""&&s.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{l(),y(null)},style:{fontSize:12,padding:"4px 8px"},children:m(b.admin.clear,t)})]})]})}const hN="modulepreload",mN=function(e,t){return new URL(e,t).href},Py={},pN=function(t,n,a){let r=Promise.resolve();if(n&&n.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(n.map(p=>{if(p=mN(p,a),p in Py)return;Py[p]=!0;const y=p.endsWith(".css"),x=y?'[rel="stylesheet"]':"";if(!!a)for(let w=l.length-1;w>=0;w--){const N=l[w];if(N.href===p&&(!y||N.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${x}`))return;const S=document.createElement("link");if(S.rel=y?"stylesheet":hN,y||(S.as="script"),S.crossOrigin="",S.href=p,f&&S.setAttribute("nonce",f),document.head.appendChild(S),y)return new Promise((w,N)=>{S.addEventListener("load",w),S.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${p}`)))})}))}function i(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return r.then(l=>{for(const c of l||[])c.status==="rejected"&&i(c.reason);return t().catch(i)})},vN=()=>new Worker(new URL(""+new URL("engine.worker-DTKOfbc5.js",import.meta.url).href,import.meta.url),{type:"module"}),yN=async e=>(await pN(()=>import("./engine-_1AhHIMM.js"),[],import.meta.url)).runProjection(e);function gN(e=vN,t=yN){let n=null,a=!1,r=!1,i=0,l=0;const c=new Map,f=S=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${S}); falling back to main-thread computation. The UI may stall on large projections.`))},p=S=>{a=!0,f(S)},y=()=>{if(a)return null;if(n!==null)return n;try{const S=e();return S.onmessage=w=>{const N=w.data;if(typeof(N==null?void 0:N.id)!="number")return;const R=c.get(N.id);R&&(c.delete(N.id),N.ok&&N.result!==void 0?R.resolve(N.result):R.reject(new Error(N.error??"engine.worker: unknown failure")))},S.onerror=w=>{p(typeof w=="object"&&w!==null&&"message"in w?String(w.message):"onerror");const N=[...c.values()];c.clear(),n=null;for(const R of N)R.reject(new Error("engine.worker: worker terminated during computation"))},n=S,S}catch(S){return p(S instanceof Error?S.message:String(S)),null}};return{computeProjection:S=>{const w=++i,R=(async()=>{const E=y();return E!==null?new Promise((j,M)=>{c.set(w,{resolve:j,reject:M}),E.postMessage({id:w,inputs:S})}):t(S)})();return Object.defineProperty(R,"requestId",{value:w,enumerable:!1}),R},terminateWorker(){const S=n;n=null;const w=[...c.values()];c.clear();for(const N of w)N.reject(new Error("engine.worker: client terminated"));try{S==null||S.terminate()}catch{}},get usingFallback(){return a},tryApply:S=>S<=l?!1:(l=S,!0)}}let Wf=null;function bN(){return Wf===null&&(Wf=gN()),Wf}const xN=250;function SN(e){const t=e.delayMs??xN;let n=null,a=0,r=0,i=!1;const l=()=>{n!==null&&(clearTimeout(n),n=null);const c=++a;r=c,Promise.resolve().then(()=>e.run(c)).then(f=>{!i&&r===c&&e.publish(f,c)},f=>{!i&&r===c&&e.fail(f,c)})};return{schedule(){i=!1,n!==null&&clearTimeout(n),n=setTimeout(l,t)},flush(){n!==null&&l()},cancel(){i=!0,n!==null&&(clearTimeout(n),n=null)},get pending(){return n!==null},get current(){return a}}}const wN={result:null,loading:!1,error:null};function TN(e,t=bN()){let n=wN;const a=new Set;let r=null;const i=f=>{n=f;for(const p of a)p()},l=t,c=SN({delayMs:e,run:async()=>{const f=r;if(f===null)throw new Error("useProjection: scheduled with no inputs queued");const p=l.computeProjection(f);try{const y=await p;return l.tryApply(p.requestId)?y:null}catch(y){throw i({...n,loading:!1,error:zN(y)}),y}},publish:f=>{i(f===null?{...n,loading:!1}:{result:f,loading:!1,error:null})},fail:()=>{i({...n,loading:!1})}});return{subscribe(f){return a.add(f),()=>a.delete(f)},getSnapshot(){return n},push(f){r=f,n.result===null&&i({...n,loading:!0}),c.schedule()},flush(){c.flush()},dispose(){c.cancel(),a.clear()}}}function zN(e){return e instanceof Error?e.message:String(e)}function I0(e){const t=H.useMemo(()=>TN(),[]);H.useEffect(()=>()=>t.dispose(),[t]);const n=H.useMemo(()=>JSON.stringify(e),[e]);H.useEffect(()=>{t.push(JSON.parse(n))},[t,n]);const a=H.useCallback(i=>t.subscribe(i),[t]),r=H.useSyncExternalStore(a,t.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function Di({children:e,onClick:t,type:n="button",disabled:a=!1,describedBy:r,className:i,hint:l}){const c=[a?r:void 0,l!==void 0?`${String(e)}-hint`:void 0].filter(f=>typeof f=="string").join(" ");return s.jsxs(s.Fragment,{children:[s.jsx("button",{type:n,className:["touch-target",i].filter(Boolean).join(" "),onClick:t,disabled:a,"aria-disabled":a||void 0,"aria-describedby":c===""?void 0:c,children:e}),l!==void 0&&s.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:l})]})}const EN={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},jN={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},NN={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},CN={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function ON({sectionId:e,rows:t,current:n,lang:a,onJump:r}){var l;const i=c=>s.jsx("span",{"data-status-dot":!0,"aria-label":Wc(c,a),style:{background:Fc[c]??Fc.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return s.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[s.jsx("div",{style:{display:"flex"},children:s.jsx("span",{style:CN,children:m(((l=Yi.find(c=>c.id===e))==null?void 0:l.title)??{zh:"",en:""},a)})}),s.jsx("div",{"data-product-nav-row":!0,style:EN,children:t.map(c=>{const f=c.item.lessons.length>0&&c.item.reserved!==!0?c.target:void 0,p=c.progress.planned||c.item.reserved===!0||f===void 0,y=n!==void 0&&f!==void 0&&f.session===n.session&&f.unitIndex===n.unitIndex;return s.jsxs("button",{type:"button",disabled:p,"aria-current":y?"true":void 0,"aria-label":`${m(c.item.title,a)}：${Wc(c.progress.status,a)}`,onClick:()=>{f!==void 0&&r(f)},style:{...jN,...y?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:p?.55:1},children:[i(c.progress.status),s.jsxs("span",{style:NN,children:[m(c.item.title,a),c.item.reserved===!0?s.jsxs("span",{className:"menu-planned",children:[" ",m(b.menu.reserved,a)]}):null]})]},c.item.id)})})]})}function _N(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return e;const n=a=>String(a).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function AN({lang:e="zh",name:t,version:n,compact:a=!1,progressPct:r,completion:i,onSave:l,onSaveAs:c,saveError:f,lastSavedAt:p,filledCount:y}){const[x,v]=H.useState(!1),[S,w]=H.useState(!1),[N,R]=H.useState(""),[E,j]=H.useState("minor"),[M,_]=H.useState(""),[q,G]=H.useState(!1),[F,ee]=H.useState(""),[me,ce]=H.useState(""),Ze=((i==null?void 0:i.preparedByName)??"")==="",it=()=>{R(t),j("minor"),_(""),ee((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),w(!0)},pt=()=>{if(Ze){ee((i==null?void 0:i.preparedByName)??""),ce((i==null?void 0:i.preparedByTitle)??""),G(!0);return}l==null||l(),v(!0)},et=a?"2px 8px":"4px 10px",Me=a?6:8;return s.jsxs(s.Fragment,{children:[s.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:Me,flexWrap:"wrap",marginTop:a?0:12},children:[s.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:t!==""?t:m(b.reporting.notFilled,e)}),s.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[m(b.version.label,e)," ",n??"—"]}),r!==void 0&&s.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[m(b.home.totalProgress,e)," ",r,"%"]}),s.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:Me,flexWrap:"nowrap",flex:"none"},children:[s.jsx("button",{type:"button","data-save-button":!0,onClick:pt,style:{fontSize:12,padding:et},children:m(b.version.save,e)}),s.jsx("button",{type:"button","data-saveas-button":!0,onClick:it,style:{fontSize:12,padding:et},children:m(b.version.saveAs,e)}),p!=null&&p!==""&&s.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[m(b.version.lastSaved,e)," ",_N(p),y!=null?` · ${String(y)} ${m(b.version.filledUnit,e)}`:""]}),x&&!f&&s.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:m(b.version.saved,e)})]}),f!=null&&f!==""&&s.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[m(b.version.saveFailed,e),"：",f]})]}),S&&s.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":m(b.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.version.planName,e),s.jsx("input",{"data-saveas-name":!0,value:N,onChange:ne=>R(ne.currentTarget.value),placeholder:m(b.version.planName,e),style:{marginTop:2}})]}),s.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[s.jsx("legend",{children:m(b.version.revisionKind,e)}),s.jsxs("label",{style:{marginRight:12},children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:E==="minor",onChange:()=>j("minor")})," ",m(b.version.minor,e)]}),s.jsxs("label",{children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:E==="major",onChange:()=>j("major")})," ",m(b.version.major,e)]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.version.note,e),s.jsx("input",{"data-saveas-note":!0,value:M,onChange:ne=>_(ne.currentTarget.value),placeholder:m(b.version.notePlaceholder,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.reporting.preparedBy,e),s.jsx("input",{"data-saveas-person-name":!0,value:F,onChange:ne=>ee(ne.currentTarget.value),placeholder:m(b.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.planInfo.personTitle,e),s.jsx("input",{"data-saveas-person-title":!0,value:me,onChange:ne=>ce(ne.currentTarget.value),placeholder:m(b.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("p",{style:{fontSize:12,margin:0},children:[m(b.version.nextVersion,e),":"," ",s.jsx("strong",{"data-saveas-preview":!0,children:Fx(n,E)})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{c==null||c({name:N,kind:E,note:M,preparedByName:F,preparedByTitle:me}),w(!1)},style:{fontSize:12,padding:et},children:m(b.version.confirm,e)}),s.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>w(!1),style:{fontSize:12,padding:et},children:m(b.version.cancel,e)})]})]}),q&&s.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":m(b.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsx("strong",{style:{fontSize:13},children:m(b.saveinfo.heading,e)}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:m(b.saveinfo.hint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.reporting.preparedBy,e),s.jsx("input",{"data-saveinfo-person-name":!0,value:F,onChange:ne=>ee(ne.currentTarget.value),placeholder:m(b.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[m(b.planInfo.personTitle,e),s.jsx("input",{"data-saveinfo-person-title":!0,value:me,onChange:ne=>ce(ne.currentTarget.value),placeholder:m(b.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{l==null||l({preparedByName:F,preparedByTitle:me}),G(!1),v(!0)},style:{fontSize:12,padding:et},children:m(b.version.confirm,e)}),s.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>G(!1),style:{fontSize:12,padding:et},children:m(b.version.cancel,e)})]})]})]})}const zi=1,La=3,ma="s1.11-opportunity-analysis",ka="s1.12-pricing-model",Iy={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},MN=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],u2=["renewalRate"],Hr=["mainProduct","service","thirdParty"],c2=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],RN=[...new Set(c2.flatMap(e=>[...e.elementFields]))],DN=[...new Set(c2.flatMap(e=>[...e.streamFields??[]]))];function kN(e){return e.startsWith("product.stream.")}function Pn(e){return e!==null&&typeof e=="object"?e:{}}function gn(e){return typeof e=="string"?e:void 0}function UN(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function Jc(){return[{category:"mainProduct"}]}function BN(e){const t=Pn(e),n=UN(t.category)?t.category:"mainProduct",a=gn(t.name),r=gn(t.why);return a===void 0&&r===void 0?{category:n}:{category:n,name:a,why:r}}function HN(e){const t=[];for(const n of Hr){const a=Pn(e[n]);if(a.used===!1)continue;const r=gn(a.name),i=gn(a.why);t.push(r===void 0&&i===void 0?{category:n}:{category:n,name:r,why:i})}return t.length>0?t:Jc()}function Jf(e){const t=Pn(e),n=typeof t.streamCount=="number"&&Number.isInteger(t.streamCount)?Math.min(La,Math.max(zi,t.streamCount)):zi,a=Pn(t.streamWhy),r={1:"",2:"",3:""};for(const w of["1","2","3"]){const N=gn(a[w]);N!==void 0&&(r[w]=N)}const i=Pn(t.elements),l=["1","2","3"].some(w=>i[w]!==void 0),f=Hr.some(w=>i[w]!==void 0)&&!l?HN(i):void 0,p={};for(const w of["1","2","3"]){const N=i[w];if(Array.isArray(N)){const R=N.slice(0,La).map(BN);p[w]=R.length>0?R:Jc()}else f!==void 0?p[w]=f.map(R=>({...R})):p[w]=Jc()}const y=Pn(t.pricingWhy);let x;for(const w of["1","2","3"]){const N=Pn(y[w]),R={};for(const E of Hr){const j=Pn(N[E]),M=gn(j.positioning),_=gn(j.priceWhy)??M,q=gn(j.changeStrategy),G=gn(j.marginWhy),F=gn(j.channelWhy),ee=gn(j.modelWhy);_===void 0&&q===void 0&&G===void 0&&F===void 0&&ee===void 0||(R[E]={..._!==void 0?{priceWhy:_}:{},...q!==void 0?{changeStrategy:q}:{},...G!==void 0?{marginWhy:G}:{},...F!==void 0?{channelWhy:F}:{},...ee!==void 0?{modelWhy:ee}:{}})}Object.keys(R).length>0&&(x={...x??{},[w]:R})}const v=Pn(t.pricingWhyRs);let S;for(const w of["1","2","3"]){const N=Number(w),R=LN({elements:p},N),E=Pn(y[w]),j=G=>{for(const F of R){const ee=gn(Pn(E[F])[G]);if(ee!==void 0&&ee.trim()!=="")return ee}},M=Pn(v[w]),_=gn(M.priceWhy)??j("priceWhy"),q=gn(M.changeStrategy)??j("changeStrategy");(_!==void 0||q!==void 0)&&(S={...S??{},[w]:{..._!==void 0?{priceWhy:_}:{},...q!==void 0?{changeStrategy:q}:{}}})}return{streamCount:n,streamWhy:r,elements:p,...x!==void 0?{pricingWhy:x}:{},...S!==void 0?{pricingWhyRs:S}:{}}}function ol(e,t){return e.elements[String(t)]??Jc()}function LN(e,t){const n=[];for(const a of ol(e,t))n.includes(a.category)||n.push(a.category);return n}function Lo(e,t){return ol(e,t).map((n,a)=>Hr[Math.min(a,Hr.length-1)])}function $N(e,t){const n=Math.min(La,Math.max(zi,Math.floor(t))),a=e.slice(0,n);for(;a.length<n;){const r=new Set(a.map(l=>l.category)),i=Hr.find(l=>!r.has(l))??"mainProduct";a.push({category:i})}return a}function qN(e,t,n){const a=ol(t,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Lo(t,e);if(r.length===0)return!1;for(const i of DN){const l=`product.stream.${String(e)}.${i}`;if(n[l]===void 0)return!1}for(const i of r)for(const l of RN){const c=`product.stream.${String(e)}.element.${i}.${l}`;if(n[c]===void 0)return!1}return!0}function d2(e){const[t,n]=H.useState(()=>Jf(void 0)),[a,r]=H.useState(!0),[i,l]=H.useState(null);H.useEffect(()=>{let f=!0;return r(!0),Xc().then(()=>hc(e)).then(p=>{f&&(n(Jf(p==null?void 0:p.bundling)),r(!1),l(null))}).catch(p=>{f&&(r(!1),l(p instanceof Error?p.message:String(p)))}),()=>{f=!1}},[e]);const c=H.useCallback(f=>{const p=Jf(f);n(p),q0(e,{bundling:p}).then(()=>l(null)).catch(y=>l(y instanceof Error?y.message:String(y)))},[e]);return{bundling:t,loading:a,error:i,update:c}}function ki({children:e,labelledBy:t,className:n,as:a="section"}){const r=a;return s.jsx(r,{className:["card",n].filter(Boolean).join(" "),...t!==void 0?{"aria-labelledby":t}:{},children:e})}const Ky=e=>{let t;const n=new Set,a=(p,y)=>{const x=typeof p=="function"?p(t):p;if(!Object.is(x,t)){const v=t;t=y??(typeof x!="object"||x===null)?x:Object.assign({},t,x),n.forEach(S=>S(t,v))}},r=()=>t,c={setState:a,getState:r,getInitialState:()=>f,subscribe:p=>(n.add(p),()=>n.delete(p))},f=t=e(a,r,c);return c},YN=e=>e?Ky(e):Ky;function PN(e,t){for(const n of Object.keys(e))if(!(n in t)||e[n]!==t[n])return!0;for(const n of Object.keys(t))if(!(n in e))return!0;return!1}function vc(e){return PN(e.values,e.saved)}function IN(e){const t=[["online",["onlineOwn","onlineThird"]],["store",["storeOwn","storeThird"]]];for(const n of[1,2,3])for(const[a,[r,i]]of t){const l=`gtm.stream.${n}.channelMix.${a}`,c=`gtm.stream.${n}.channelMix.${r}`,f=`gtm.stream.${n}.channelMix.${i}`;e[l]===!0&&!(c in e)&&!(f in e)&&(e[c]=!0,e[f]=!0)}}function KN(e){return YN()((n,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},l=()=>{i(),r=setTimeout(()=>{r=null;const c=a();!c.loading&&vc(c)&&c.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(c,f){const p={...a().values,[c]:f};n({values:p}),l()},reset(c){const{values:f,saved:p}=a();if(!(c in f))return;const y={...f};c in p?y[c]=p[c]:delete y[c],n({values:y})},async load(){try{await Xc();const c=await ge.plans.get(e),f={...(c==null?void 0:c.values)??{}};IN(f);const p={...f,...a().values};n({values:p,saved:f,loading:!1,error:null,lastSavedAt:(c==null?void 0:c.updatedAt)??null})}catch(c){n({loading:!1,error:c instanceof Error?c.message:String(c)})}},async save(){const{planId:c,loading:f}=a();if(!f){i();try{let p=0;for(;vc(a())&&p<50;){const y=a().values;await XE(c,y),n({saved:{...y},error:null,lastSavedAt:new Date().toISOString()}),p+=1}}catch(p){throw n({error:p instanceof Error?p.message:String(p)}),p}}},flushPending(){i();const c=a();!c.loading&&vc(c)&&c.save().catch(()=>{})}}})}function GN(e){const t=H.useMemo(()=>KN(e),[e]);H.useEffect(()=>{t.getState().load()},[t]);const n=H.useSyncExternalStore(t.subscribe,t.getState);return{values:n.values,setValue:n.setValue,reset:n.reset,save:n.save,flushPending:t.getState().flushPending,dirty:vc(n),loading:n.loading,error:n.error,lastSavedAt:n.lastSavedAt}}function VN({id:e,min:t,max:n,step:a,value:r,onChange:i,minLabel:l,maxLabel:c,disabled:f=!1}){return s.jsxs("div",{className:"slider-row",children:[s.jsx("input",{id:e,type:"range",className:"slider",min:t,max:n,step:a,value:Number.isFinite(r)?r:t,disabled:f,onChange:p=>i(Number(p.currentTarget.value)),"aria-valuetext":String(r)}),s.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[l,s.jsx("span",{className:"slider-bounds-sep",children:" → "}),c]})]})}function QN(e,t,n){const a=n-t;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return ZN(a/100);default:return 1}}function ZN(e){if(!(e>0))return 1;const t=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/t)*t)}function Lr(e){e.currentTarget.select()}const XN=[1,3,6,12,24];function f2(e){var t;return((t=e.sanityRules)==null?void 0:t.some(n=>n.id==="termInteger"))??!1}function FN(e,t){return f2(e)?`${t}-input-term1`:`${t}-input`}function So({driver:e,value:t,lang:n,violations:a,onChange:r,displayLabel:i,noSlider:l=!1,dense:c=!1}){const f=H.useId(),p=FN(e,f),y=`${f}-hint`,x=`${f}-error`,v=a.filter(E=>E.level==="error"),S=a.filter(E=>E.level==="warning"),[w,N]=e.validRange??[void 0,void 0],R=w!==void 0&&N!==void 0&&typeof t=="number";return s.jsxs("div",{"data-driver-id":e.id,className:["field",c?"field-dense":"",v.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("div",{className:"field-head",children:s.jsx("label",{className:"field-label",htmlFor:p,children:i??m(e.label,n)})}),s.jsx("p",{className:"field-question",children:m(e.question,n)}),s.jsx(WN,{driver:e,inputId:p,uid:f,value:t,lang:n,onChange:r,describedBy:[w!==void 0?y:"",v.length>0?x:""].filter(Boolean).join(" ")}),R&&!l&&s.jsx(VN,{id:`${f}-slider`,min:w,max:N,step:QN(e.unit,w,N),value:typeof t=="number"?t:w,onChange:r,minLabel:Sr(w,e,n),maxLabel:Sr(N,e,n)}),w!==void 0&&N!==void 0&&s.jsxs("p",{id:y,className:"hint",children:[m(b.form.range,n),": ",Sr(w,e,n)," –"," ",Sr(N,e,n)]}),s.jsxs("div",{id:x,className:"field-messages",role:"status","aria-live":"polite",children:[v.map(E=>s.jsx("p",{className:"msg-error",children:m(E.message,n)},E.ruleId)),S.map(E=>s.jsx("p",{className:"msg-warning",children:m(E.message,n)},E.ruleId))]})]})}function WN({driver:e,inputId:t,uid:n,value:a,lang:r,onChange:i,describedBy:l}){var c,f,p,y;if(f2(e))return s.jsx(JN,{driver:e,inputId:t,uid:n,value:a,lang:r,onChange:i,describedBy:l});switch(e.unit){case"enum":return s.jsx("select",{id:t,value:String(a),"aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.value),children:(e.enumValues??[]).map(x=>s.jsx("option",{value:x,children:x},x))});case"boolean":return s.jsx("input",{id:t,type:"checkbox",checked:a===!0,"aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.checked)});case"text":return s.jsx("input",{id:t,type:"text",value:typeof a=="string"?a:"","aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.value)});default:{if(e.unit==="percent"){const x=typeof a=="number"?a:Number.NaN,v=Number.isFinite(x)?String(Math.round(x*1e8)/1e6):"",S=w=>w===void 0?void 0:Math.round(w*1e8)/1e6;return s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{id:t,type:"number",inputMode:"decimal",onFocus:Lr,value:v,min:S((c=e.validRange)==null?void 0:c[0]),max:S((f=e.validRange)==null?void 0:f[1]),step:1,"aria-describedby":l||void 0,onChange:w=>{const N=w.currentTarget.valueAsNumber;i(Number.isNaN(N)?N:N/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return s.jsx("input",{id:t,type:"number",inputMode:"decimal",onFocus:Lr,value:typeof a=="number"?a:"",min:(p=e.validRange)==null?void 0:p[0],max:(y=e.validRange)==null?void 0:y[1],step:e.unit==="ratio"?.01:1,"aria-describedby":l||void 0,onChange:x=>i(x.currentTarget.valueAsNumber)})}}}function JN({driver:e,inputId:t,uid:n,value:a,lang:r,onChange:i,describedBy:l}){const[c,f]=e.validRange??[1,60],p=typeof a=="number"?a:Number(a),y=Number.isFinite(p)?p:c,x=XN.filter(j=>j>=c&&j<=f),v=x.includes(y),S=`${n}-term`,w=`${n}-term-other`,[N,R]=H.useState(!1),E=N||!v;return s.jsxs("div",{className:"term-control",children:[s.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":m(e.label,r),children:x.map((j,M)=>s.jsxs("label",{className:"term-choice",htmlFor:M===0?t:`${n}-term${j}`,children:[s.jsx("input",{id:M===0?t:`${n}-term${j}`,type:"radio",name:S,value:j,checked:!E&&y===j,onChange:()=>{R(!1),i(j)}}),s.jsx("span",{className:"term-choice-text",children:j})]},j))}),s.jsxs("div",{className:"term-escape",children:[s.jsxs("label",{className:"term-escape-label",htmlFor:w,children:[s.jsx("input",{id:w,type:"radio",name:S,checked:E,onChange:()=>R(!0)}),s.jsx("span",{children:m(b.form.other,r)})]}),s.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:Lr,min:c,max:f,step:1,value:E?y:"",disabled:!E,"aria-label":`${m(b.form.other,r)} — ${m(b.form.range,r)} ${c}–${f}`,"aria-describedby":l||void 0,onChange:j=>i(j.currentTarget.valueAsNumber)}),s.jsx("span",{className:"hint","aria-hidden":"true",children:m(b.form.monthsSuffix,r)})]})]})}function Sr(e,t,n){if(!Number.isFinite(e))return String(e);const a=n==="zh"?"zh-TW":"en-US";return t.unit==="percent"||t.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):t.unit==="currency"||t.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function Ol(e,t){const n=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const l=`${t}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){n.push(s.jsx("code",{className:"md-code",children:r.slice(1,-1)},l));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){n.push(s.jsx("strong",{children:r.slice(2,-2)},l));return}r!==""&&n.push(r)}),n}function Gy(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(t=>t.trim())}function eC(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function tC({source:e}){const t=e.split(`
`),n=[];let a=0;for(;a<t.length;){const i=t[a].trim();if(i===""){a+=1;continue}const l=/^(#{1,6})\s+(.*)$/.exec(i);if(l!==null){const p=Math.min(l[1].length+1,6),y=`h-${String(a)}`,x=Ol(l[2],y);n.push(p===2?s.jsx("h3",{children:x},y):p===3?s.jsx("h4",{children:x},y):s.jsx("h5",{children:x},y)),a+=1;continue}if(i.startsWith("|")&&a+1<t.length&&eC(t[a+1].trim())){const p=Gy(i);a+=2;const y=[];for(;a<t.length&&t[a].trim().startsWith("|");)y.push(Gy(t[a].trim())),a+=1;const x=`t-${String(a)}`;n.push(s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsx("tr",{children:p.map((v,S)=>s.jsx("th",{scope:"col",children:Ol(v,`${x}-h${String(S)}`)},`${x}-h${String(S)}`))})}),s.jsx("tbody",{children:y.map((v,S)=>s.jsx("tr",{children:v.map((w,N)=>s.jsx("td",{children:Ol(w,`${x}-r${String(S)}c${String(N)}`)},`${x}-r${String(S)}c${String(N)}`))},`${x}-r${String(S)}`))})]})},x));continue}if(/^[-*]\s+/.test(i)){const p=[];for(;a<t.length&&/^[-*]\s+/.test(t[a].trim());)p.push(t[a].trim().replace(/^[-*]\s+/,"")),a+=1;const y=`l-${String(a)}`;n.push(s.jsx("ul",{children:p.map((x,v)=>s.jsx("li",{children:Ol(x,`${y}-${String(v)}`)},`${y}-${String(v)}`))},y));continue}const c=[i];for(a+=1;a<t.length&&t[a].trim()!==""&&!/^#{1,6}\s/.test(t[a].trim())&&!/^[-*]\s+/.test(t[a].trim())&&!t[a].trim().startsWith("|");)c.push(t[a].trim()),a+=1;const f=`p-${String(a)}`;n.push(s.jsx("p",{children:Ol(c.join(" "),f)},f))}return s.jsx("div",{className:"prose",children:n})}function h2({lessons:e,progress:t,lang:n,onMark:a}){const[r,i]=H.useState(!1),[l,c]=H.useState({}),[f,p]=H.useState({});return H.useEffect(()=>{if(!r){c({}),p({});return}let y=!1;return(async()=>{const x={},v={};for(const S of e){const w=await Xx(S.id);w!==void 0&&(x[S.id]=w);const N=await dn(S.id);N!==void 0&&(v[S.id]=N)}y||(c(x),p(v))})(),()=>{y=!0}},[r,e.map(y=>y.id).join("|")]),H.useEffect(()=>{if(!r)return;const y=x=>{x.key==="Escape"&&i(!1)};return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[r]),e.length===0?null:s.jsxs("span",{className:"lesson-balloon",children:[s.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(y=>!y),children:m(b.teaching.button,n)}),r&&s.jsxs("div",{role:"dialog","aria-label":m(b.teaching.balloonAria,n),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[s.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":m(b.teaching.close,n),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:m(b.teaching.closeGlyph,n)}),e.map(y=>{const x=t[y.id]??"todo";return s.jsxs("section",{"data-lesson-id":y.id,children:[s.jsx("h3",{children:m(y.title,n)}),s.jsxs("p",{className:"hint",children:[y.runtimeMinutes," ",m(b.unit.runtime,n)," ·"," ",m(b.unit.outcome,n)]}),s.jsx("p",{children:m(y.learningOutcome,n)}),s.jsx(tC,{source:l[y.id]??y.body}),s.jsxs("div",{className:"mark-row",children:[s.jsx(Di,{onClick:()=>a(y.id,"read"),children:m(b.unit.markRead,n)}),s.jsx(Di,{onClick:()=>a(y.id,"done"),children:m(b.unit.markDone,n)}),(x==="read"||x==="done")&&s.jsx("span",{className:"hint",children:m(x==="done"?b.unit.done:b.unit.read,n)})]})]},y.id)}),s.jsx("div",{className:"mark-row",children:(()=>{const y=e.map(x=>f[x.id]).find(x=>x!==void 0);return s.jsx("button",{type:"button","data-video-slot":!0,disabled:y===void 0,onClick:()=>{y!==void 0&&Cd(y)},children:m(b.teaching.videoSlot,n)})})()})]})]})}function $r(e){const t=e.slice(e.lastIndexOf(".")+1),n=/^q(\d+)$/.exec(t);if(n!==null)return{kind:"quarter",n:Number(n[1])};const a=/^(?:y?)(\d+)$/.exec(t);if(a!==null)return{kind:"year",n:Number(a[1])}}function jm(e){const t=e.lastIndexOf(".");return t>0?e.slice(0,t):e}function nC(e){const t=[];let n=[],a=Number.NaN;for(const r of e.drivers){const i=$r(r.id),l=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;l!==a&&(n.length>0&&t.push(n),n=[],a=l),n.push(r)}return n.length>0&&t.push(n),t}function aC(e,t){let n=0;const a=Math.min(e.length,t.length);for(;n<a&&e[n]===t[n];)n+=1;return e.slice(0,n)}function m2(e,t){if(e.length===0)return"";const n=e.map(f=>m(f.label,t));let a=n.reduce((f,p)=>aC(f,p),n[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const l=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));l>0&&(a=a.slice(0,l));const c=a.lastIndexOf(" ");return c>0&&(a=a.slice(0,c)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:n[0]}function rC({values:e,width:t=96,height:n=28}){const a=e.filter(S=>typeof S=="number"&&Number.isFinite(S));if(a.length===0)return null;const r=Math.min(0,...a),l=Math.max(0,...a)-r||1,c=2,f=n-3,p=f-c,y=f-(0-r)/l*p,x=t/e.length,v=x*.6;return s.jsx("svg",{className:"sparkline",width:t,height:n,"aria-hidden":"true","data-testid":"sparkline",children:e.map((S,w)=>{if(typeof S!="number"||!Number.isFinite(S))return null;const N=f-(S-r)/l*p,R=Math.min(N,y),E=Math.abs(y-N);return s.jsx("rect",{x:Number((w*x+(x-v)/2).toFixed(1)),y:Number(R.toFixed(1)),width:Number(v.toFixed(1)),height:Number(E.toFixed(1)),fill:"currentColor"},w)})})}function K0({series:e,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:l,teaching:c}){const f=l??m2(e.drivers,a),p=nC(e),y=e.drivers[0].question,x=e.drivers.map(S=>{const w=n==null?void 0:n[S.id];return typeof w=="number"&&Number.isFinite(w)?w:void 0}),v=(c==null?void 0:c.lessonsFor(e.drivers.map(S=>S.id)))??[];return s.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[s.jsxs("div",{className:"field-head",children:[s.jsx("span",{className:"field-label",children:f}),v.length>0&&c!==void 0&&s.jsx(h2,{lessons:v,progress:c.progress,lang:a,onMark:c.onMark})]}),s.jsx("p",{className:"field-question",children:m(y,a)}),s.jsx(rC,{values:x}),s.jsx("div",{className:"series-cells",children:p.map((S,w)=>{const N=S[0],R=$r(N.id),E=(R==null?void 0:R.kind)==="quarter"?1:(R==null?void 0:R.n)??1;return s.jsxs("div",{className:"series-group",children:[s.jsx("span",{className:"series-year",children:m(b.summary.yearN,a).replace("{n}",String(E))}),s.jsx("div",{className:"series-cells-row",children:S.map(j=>s.jsx(sC,{driver:j,value:t[j.id]??iC(j),lang:a,violations:r.filter(M=>M.driverId===j.id),onChange:M=>i(j.id,M)},j.id))})]},`group-${String(w)}`)})})]})}function iC(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function sC({driver:e,value:t,lang:n,violations:a,onChange:r}){const l=`${H.useId()}-error`,[c,f]=e.validRange??[void 0,void 0],p=a.filter(w=>w.level==="error"),y=a.filter(w=>w.level==="warning"),x=$r(e.id),v=(x==null?void 0:x.kind)==="quarter"?m(b.form.quarterCol,n).replace("{n}",String(x.n)):void 0,S=c!==void 0&&f!==void 0?`${m(b.form.range,n)}: ${Sr(c,e,n)} – ${Sr(f,e,n)}`:void 0;return s.jsxs("div",{"data-driver-id":e.id,className:["series-cell",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[v!==void 0&&s.jsx("span",{className:"series-sub","aria-hidden":"true",children:v}),e.unit==="percent"?s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Lr,value:typeof t=="number"?String(Math.round(t*1e8)/1e6):"","aria-label":m(e.label,n),"aria-describedby":p.length>0||y.length>0?l:void 0,title:S,min:c===void 0?void 0:Math.round(c*1e8)/1e6,max:f===void 0?void 0:Math.round(f*1e8)/1e6,step:1,onChange:w=>{const N=w.currentTarget.valueAsNumber;r(Number.isNaN(N)?N:N/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Lr,value:typeof t=="number"?t:"","aria-label":m(e.label,n),"aria-describedby":p.length>0||y.length>0?l:void 0,title:S,min:c,max:f,step:e.unit==="ratio"?.01:1,onChange:w=>r(w.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(w=>s.jsx("p",{className:"msg-error",children:m(w.message,n)},w.ruleId)),y.map(w=>s.jsx("p",{className:"msg-warning",children:m(w.message,n)},w.ruleId))]})]})}function mi({rows:e,values:t,filled:n,lang:a,violations:r,onChange:i,labelFor:l,teaching:c,dense:f=!1}){return e.length===0?null:s.jsx(s.Fragment,{children:e.map(p=>p.kind==="series"?s.jsx(K0,{series:p.series,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:l==null?void 0:l(p.series.drivers[0].id),teaching:c},p.series.base):s.jsxs("div",{className:"field-row",children:[s.jsx(So,{driver:p.driver,value:t[p.driver.id]??lC(p.driver),lang:a,violations:r.filter(y=>y.driverId===p.driver.id),onChange:y=>i(p.driver.id,y),displayLabel:l==null?void 0:l(p.driver.id),dense:f}),!f&&c!==void 0&&(()=>{const y=c.lessonsFor([p.driver.id]);return y.length>0?s.jsx(h2,{lessons:y,progress:c.progress,lang:a,onMark:c.onMark}):null})()]},p.driver.id))})}function lC(e){const t=e.default;return Array.isArray(t)?t[0]??0:t}function wo(e,t){const n=new Map;for(const i of t){const l=jm(i.id),c=n.get(l);c!==void 0?c.push(i):n.set(l,[i])}const a=[],r=new Set;for(const i of e){const l=jm(i.id);if(r.has(l))continue;const c=n.get(l);c!==void 0&&c.length>=2&&$r(i.id)!==void 0?(r.add(l),a.push({kind:"series",series:{base:l,drivers:[...c].sort((f,p)=>{const y=x=>{const v=$r(x);return v===void 0?0:v.kind==="quarter"?v.n:1e3+v.n};return y(f.id)-y(p.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function oC(e,t,n){return t.filter(a=>a.session===e&&!n.has(a.id))}function Vy({drivers:e,values:t,lang:n,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const l="advanced-heading",c=e.map(f=>({kind:"single",driver:f}));return s.jsxs("details",{className:"advanced",children:[s.jsxs("summary",{id:l,className:"advanced-summary",children:[m(b.form.advanced,n),s.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),s.jsx("p",{className:"hint",children:m(b.form.advancedHint,n)}),s.jsx(mi,{rows:c,values:t,lang:n,violations:a,onChange:r,labelFor:i,dense:!0})]})}function _l(e){return`product.stream.${e}.name`}const Qy=[{category:"mainProduct"}];function eh(e,t){var n;return e.length<=zi?!0:((n=e[t])==null?void 0:n.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function uC(e,t){const n=[];return e.every(a=>a.category!=="mainProduct")&&n.push(m(b.revenue.validationCoreTech,t)),e.some(a=>(a.why??"").trim().length===0)&&n.push(m(b.revenue.validationWhy,t)),n}function Bu({lang:e,title:t,hint:n,children:a}){const[r,i]=H.useState(!1);return s.jsxs("div",{className:"question",children:[s.jsxs("div",{className:"question-head",children:[s.jsx("p",{className:"question-title",children:t}),s.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(l=>!l),children:m(b.teaching.button,e)})]}),s.jsx("p",{className:"hint","data-hint":!0,children:n}),r&&s.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[s.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":m(b.teaching.close,e),onClick:()=>i(!1),children:m(b.teaching.closeGlyph,e)}),s.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:m(b.teaching.videoSlot,e)}),s.jsx("p",{className:"hint",children:m(b.revenue.tutorialPlaceholder,e)})]}),a]})}function cC({planId:e,lang:t,values:n,onChange:a,bundlingState:r,unfilledStreams:i}){const l=d2(e),{bundling:c,loading:f,update:p}=r??l,[y,x]=H.useState(1),[v,S]=H.useState(0),[w,N]=H.useState(null),[R,E]=H.useState({}),j=c.streamCount,M=Array.from({length:j},(W,de)=>de+1),_=Math.min(y,j),q=ol(c,_),G=Math.min(v,q.length-1),F=q[G],ee=W=>{p({...c,streamWhy:{...c.streamWhy,[String(_)]:W}})},me=W=>{p({...c,elements:{...c.elements,[String(_)]:W}})},ce=(W,de)=>{me(q.map((K,re)=>re===W?{...K,...de}:K))},Ze=()=>{if(j>=La)return;N(null);const W=j+1,de=String(W);p({...c,streamCount:W,streamWhy:{...c.streamWhy,[de]:""},elements:{...c.elements,[de]:Qy.map(re=>({...re}))}});const K=_l(W);E(re=>({...re,[K]:""})),a(K,""),x(W),S(0)},it=W=>{if(j<=zi)return;const de=j-1,K=String(W);p({...c,streamCount:de,streamWhy:{...c.streamWhy,[K]:""},elements:{...c.elements,[K]:Qy.map(be=>({...be}))}});const re=_l(W);E(be=>({...be,[re]:""})),a(re,""),x(be=>Math.min(be,de)),S(0),N(null)},pt=()=>{q.length>=La||(N(null),me($N(q,q.length+1)),S(q.length))},et=W=>{eh(q,W)||(me(q.filter((de,K)=>K!==W)),S(de=>Math.max(0,Math.min(de,q.length-2))),N(null))},Me=uC(q,t),ne=W=>{const de=_l(W);if(de in R)return R[de]??"";const K=n[de];return typeof K=="string"?K:""},he=ne(_).trim();return s.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":ma,"data-ready":f?"false":"true",children:[s.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:s.jsx(Bu,{lang:t,title:m(b.revenue.createTitle,t),hint:m(b.revenue.createHint,t),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:j>=La,onClick:Ze,children:m(b.revenue.addRS,t)}),s.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:M.map(W=>{const de=m(b.bundling.streamTab,t).replace("{n}",String(W)),K=ne(W).trim(),re=(w==null?void 0:w.kind)==="stream"&&w.slot===W;return s.jsxs("span",{className:"rs-tab-wrap",children:[s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":W,"aria-selected":W===_,onClick:()=>{x(W),S(0),N(null)},children:[(i==null?void 0:i[W])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),K.length>0?K:de]}),s.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":W,"aria-label":m(b.revenue.deleteRS,t),title:m(b.revenue.deleteRS,t),disabled:j<=zi,onClick:()=>{j>zi&&N({kind:"stream",slot:W})},children:"×"}),re&&s.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":W,children:[s.jsx("span",{className:"rs-bubble-msg",children:m(b.revenue.deleteRS,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>it(W),children:m(b.revenue.confirmDelete,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>N(null),children:m(b.version.cancel,t)})]})]},W)})})]})})}),s.jsxs("fieldset",{className:"bundling-stream","data-stream-section":_,children:[s.jsx("legend",{children:he.length>0?he:m(b.bundling.streamTab,t).replace("{n}",String(_))}),s.jsx("div",{"data-stream-name-question":!0,children:s.jsx(Bu,{lang:t,title:m(b.bundling.streamName,t),hint:m(b.revenue.nameHint,t),children:s.jsx("input",{type:"text","data-driver-id":_l(_),"data-stream-field":"name",value:ne(_),placeholder:m(b.bundling.streamNamePlaceholder,t),onChange:W=>{const de=_l(_);E(K=>({...K,[de]:W.target.value})),a(de,W.target.value)}})})}),s.jsx("div",{"data-stream-why-question":!0,children:s.jsx(Bu,{lang:t,title:m(b.revenue.valueProp,t),hint:m(b.revenue.whyHint,t),children:s.jsx("textarea",{"data-stream-field":"why",value:c.streamWhy[String(_)]??"",placeholder:m(b.revenue.valuePropPlaceholder,t),onChange:W=>ee(W.target.value)})})}),s.jsx("div",{"data-component-question":!0,children:s.jsx(Bu,{lang:t,title:m(b.revenue.componentHeading,t),hint:m(b.revenue.componentHint,t),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:q.length>=La,onClick:pt,children:m(b.revenue.addComponent,t)}),s.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:q.map((W,de)=>s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${_}.${de+1}`,"aria-selected":de===G,onClick:()=>{S(de),N(null)},children:[s.jsx("span",{className:"cat-dot","data-cat-dot":W.category,"aria-hidden":"true"}),m(b.revenue.componentTab,t).replace("{i}",String(de+1))]},de))})]})})}),F!==void 0&&s.jsxs("div",{className:"bundling-entry","data-component-entry":`${_}.${G+1}`,children:[s.jsxs("div",{className:"bundling-entry-head",children:[s.jsx("span",{className:"bundling-entry-no",children:G+1}),s.jsx("select",{"data-component-category":!0,value:F.category,onChange:W=>ce(G,{category:W.target.value}),children:Hr.map(W=>s.jsx("option",{value:W,children:m(b.bundling.elements[W],t)},W))}),s.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":m(b.revenue.deleteComponent,t),title:m(b.revenue.deleteComponent,t),disabled:eh(q,G),onClick:()=>{eh(q,G)||N({kind:"component",slot:G})},children:"×"}),(w==null?void 0:w.kind)==="component"&&w.slot===G&&s.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[s.jsx("span",{className:"rs-bubble-msg",children:m(b.revenue.deleteComponent,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>et(G),children:m(b.revenue.confirmDelete,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>N(null),children:m(b.version.cancel,t)})]})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:m(b.revenue.entryName,t)}),s.jsx("input",{type:"text","data-component-name":!0,value:F.name??"",placeholder:m(b.bundling.elementNamePlaceholder,t),onChange:W=>ce(G,{name:W.target.value})})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:m(b.revenue.entryWhy,t)}),s.jsx("textarea",{"data-component-why":!0,value:F.why??"",placeholder:m(b.revenue.entryWhyPlaceholder,t),onChange:W=>ce(G,{why:W.target.value})})]})]}),s.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:Me.map(W=>s.jsx("p",{className:"validation",children:W},W))})]})]})}const ri="product.capex.method",dC="product.capex.pctOfRevenue",fC="product.capex.floor",hC="product.capex.manual";function mC({rows:e,values:t,filled:n,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const w of e)w.kind==="single"?l.set(w.driver.id,w.driver):w.series.base===hC&&(c=w.series);const f=l.get(ri),p=l.get(dC),y=l.get(fC),x=String(t[ri]??"N")!=="Y",v=r.filter(w=>w.driverId===ri&&w.level==="error"),S=r.filter(w=>w.driverId===ri&&w.level==="warning");return s.jsxs("div",{"data-capex-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":ri,"data-capex-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:m(f.label,a)})}),s.jsx("p",{className:"field-question",children:m(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":m(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:x,onChange:()=>i(ri,"N")}),s.jsx("span",{children:m(b.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!x,onChange:()=>i(ri,"Y")}),s.jsx("span",{children:m(b.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[v.map(w=>s.jsx("p",{className:"msg-error",children:m(w.message,a)},w.ruleId)),S.map(w=>s.jsx("p",{className:"msg-warning",children:m(w.message,a)},w.ruleId))]})]}),x?s.jsxs(s.Fragment,{children:[p!==void 0&&s.jsx(So,{driver:p,value:t[p.id]??p.default,lang:a,violations:r.filter(w=>w.driverId===p.id),onChange:w=>i(p.id,w),noSlider:!0}),y!==void 0&&s.jsx(So,{driver:y,value:t[y.id]??y.default,lang:a,violations:r.filter(w=>w.driverId===y.id),onChange:w=>i(y.id,w),noSlider:!0})]}):c!==void 0&&s.jsx(K0,{series:c,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:m(b.capex.budgetHeading,a)})]})}function pC(e){return`product.stream.${e}.name`}function vC(e,t,n){const a=t[pC(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:m(b.bundling.streamTab,n).replace("{n}",String(e))}function yC(e,t){const n=typeof e.name=="string"?e.name.trim():"";return n.length>0?n:m(b.bundling.elements[e.category],t)}function gC({bundling:e,values:t,lang:n}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return s.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":m(b.tree.ariaLabel,n),children:[s.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:m(b.tree.root,n)}),s.jsx("div",{className:"revenue-tree-card",children:s.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const l=(e==null?void 0:e.elements[String(i)])??[];return s.jsxs("li",{"data-tree-stream":i,children:[s.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:vC(i,t,n)}),s.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:l.map((c,f)=>s.jsx("li",{"data-tree-element":c.category,children:s.jsx("span",{className:"revenue-tree-node",children:yC(c,n)})},`${c.category}-${f}`))})]},i)})})}),s.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Hr.map(i=>s.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[s.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),m(b.bundling.elements[i],n)]},i))})]})}function p2({streams:e,active:t,names:n,lang:a,onSelect:r,unfilled:i}){return s.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":m(b.bundling.streamTablistAria,a),children:e.map(l=>{var c;return s.jsxs("button",{type:"button",role:"tab","data-stream-tab":l.index,"aria-selected":l.index===t,disabled:l.locked===!0,title:l.locked===!0?m(b.bundling.streamLocked,a):void 0,onClick:()=>r(l.index),style:{opacity:l.locked===!0?.55:1},children:[(i==null?void 0:i[l.index])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((c=n==null?void 0:n[l.index])==null?void 0:c.trim())||m(b.bundling.streamTab,a).replace("{n}",String(l.index))]},l.index)})})}const Zy=[1,2,3,4,5];function Xy(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function bC(e,t){const n=$r(e.id),a=$r(t.id);return((n==null?void 0:n.n)??0)-((a==null?void 0:a.n)??0)}function xC(e){var a;const t=new Map;for(const r of e){if(((a=$r(r.id))==null?void 0:a.kind)!=="year")continue;const i=jm(r.id),l=t.get(i);l!==void 0?l.push(r):t.set(i,[r])}const n=[];for(const[r,i]of t)i.length>=2&&n.push({base:r,drivers:[...i].sort(bC)});return n}function SC(e,t=Uo){const n=Zy.map(()=>{});for(const a of xC(t)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=Xy(e[r]);if(i===void 0)continue;let l=1;return Zy.map(c=>{if(c>=2){const f=Xy(e[`${a.base}.${String(c)}`]);f!==void 0&&(l*=1+f)}return i*l})}return n}const Fy={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},Wi=300,ii=150,pn={left:42,right:12,top:10,bottom:36},Wy=[1,2,3,4,5];function Ir(e){const t=e>0?e:1;return[0,.25,.5,.75,1].map(n=>n*t)}const wC=e=>`${Math.round(e*100)}%`;function v2(e,t,n){return e.map((a,r)=>a===void 0?null:`${t(r).toFixed(1)},${n(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function TC({kind:e,lines:t,lang:n,yTitle:a,yTick:r}){const i=t.filter(w=>w.points.some(N=>N!==void 0)),l=Math.max(...i.flatMap(w=>w.points.filter(N=>N!==void 0)),0),c=l>0?l:1,f=r??(w=>String(Math.round(w))),p=Wi-pn.left-pn.right,y=ii-pn.top-pn.bottom,x=pn.top+y,v=w=>pn.left+w*p/(Wy.length-1),S=w=>x-w/c*y;return s.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":m(b.bundling.chartAria,n),children:i.length===0?s.jsx("p",{className:"hint","data-chart-empty":!0,children:m(b.bundling.chartEmpty,n)}):s.jsxs(s.Fragment,{children:[s.jsxs("svg",{viewBox:`0 0 ${Wi} ${ii}`,width:Wi,height:ii,role:"img",children:[Ir(l).map((w,N)=>s.jsxs("g",{children:[s.jsx("line",{x1:pn.left,x2:Wi-pn.right,y1:S(w),y2:S(w),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:pn.left-6,y:S(w)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:f(w)})]},N)),s.jsx("line",{x1:pn.left,x2:Wi-pn.right,y1:x,y2:x,stroke:"#d1d5db",strokeWidth:1}),i.map(w=>s.jsx("polyline",{"data-chart-line":w.elementKey,...e==="grossMargin"?{"data-gm-line":w.elementKey}:{},fill:"none",stroke:Fy[w.elementKey]??"#64748b",strokeWidth:2,points:v2(w.points,v,S)},w.elementKey)),Wy.map((w,N)=>s.jsx("text",{x:v(N),y:ii-pn.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${w}`},w)),s.jsx("text",{x:Wi/2,y:ii-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:m(b.pricing.axisYear,n)}),a!==void 0&&s.jsx("text",{transform:`rotate(-90 ${pn.left-32} ${ii/2})`,x:pn.left-32,y:ii/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),s.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(w=>s.jsxs("li",{"data-legend-item":w.elementKey,children:[s.jsx("span",{className:"chart-swatch","data-gm-swatch":w.elementKey,...w.elementKey.startsWith("stream-")?{}:{style:{background:Fy[w.elementKey]??"#64748b"}},"aria-hidden":"true"}),w.label]},w.elementKey))})]})})}const zC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],EC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],jC=["resellerDiscount","onlineCommission","storeCommission"],NC=["contractTerm"],CC=["price","margin","channel","model"],OC={price:b.pricing.groupPrice,margin:b.pricing.groupMargin,channel:b.pricing.groupChannel,model:b.pricing.groupModel};function _C({lang:e,values:t,filled:n,violations:a,onChange:r,bundlingState:i,activeStream:l,onSelectStream:c,sessionDrivers:f,unfilledStreams:p}){var ae,zt,En;const y=i.bundling,x=n??{},v=H.useMemo(()=>{const pe=[];for(let ye=1;ye<=La;ye+=1){const ke=ye;pe.push({index:ke,complete:qN(ke,y,x),locked:ke>y.streamCount})}return pe},[y,x]),S=Math.min(l,y.streamCount),w=H.useMemo(()=>{const pe={};for(let ye=1;ye<=La;ye+=1){const ke=t[`product.stream.${String(ye)}.name`];typeof ke=="string"&&ke.trim().length>0&&(pe[ye]=ke)}return pe},[t]),N=ol(y,S),R=Lo(y,S),[E,j]=H.useState(0),M=Math.min(E,Math.max(0,N.length-1)),_=R[M]??"mainProduct",[q,G]=H.useState("price"),F=H.useMemo(()=>new Map(f.map(pe=>[pe.id,pe])),[f]),ee=`product.stream.${String(S)}.element.${_}.`,me=`product.stream.${String(S)}.`,ce=pe=>{var ye;return((ye=pe.name)==null?void 0:ye.trim())||m(b.bundling.elements[pe.category],e)},Ze=pe=>{const ye=t[`product.stream.${String(pe)}.name`];return typeof ye=="string"&&ye.trim().length>0?ye.trim():m(b.bundling.streamTab,e).replace("{n}",String(pe))},it=pe=>{const ye=R.indexOf(pe),ke=ye>=0?N[ye]:void 0;return ke!==void 0?ce(ke):m(b.bundling.elements[pe],e)},pt=pe=>{if(pe===`${me}renewalRate`)return Ze(S);const ye=".element.",ke=pe.indexOf(ye);if(ke<0)return;const te=pe.slice(ke+ye.length),De=te.slice(0,te.indexOf("."));if(De!=="")return`${Ze(S)}-${it(De)}`},et=pe=>wo(pe.map(ye=>F.get(`${ee}${ye}`)).filter(ye=>ye!==void 0),f),Me=et(zC),ne=et(EC),he=et(jC),W=R[0]??"mainProduct",de=`product.stream.${String(S)}.element.${W}.`,K=wo([`${de}${NC[0]}`,`${me}${u2[0]}`].map(pe=>F.get(pe)).filter(pe=>pe!==void 0),f),re=(pe,ye)=>{if(r(pe,ye),pe===`${de}contractTerm`)for(const ke of R)ke!==W&&r(`product.stream.${String(S)}.element.${ke}.contractTerm`,ye)},be=((zt=(ae=y.pricingWhy)==null?void 0:ae[String(S)])==null?void 0:zt[_])??{},Ie=(pe,ye)=>{const ke=String(S),te=y.pricingWhy??{},De=te[ke]??{};i.update({...y,pricingWhy:{...te,[ke]:{...De,[_]:{...De[_],[pe]:ye}}}})},qe=(pe,ye)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:m(ye,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":`${String(S)}.${_}`,value:be[pe]??"",onChange:ke=>Ie(pe,ke.currentTarget.value)})]}),tt=((En=y.pricingWhyRs)==null?void 0:En[String(S)])??{},qt=(pe,ye)=>{const ke=String(S),te=y.pricingWhyRs??{};i.update({...y,pricingWhyRs:{...te,[ke]:{...te[ke],[pe]:ye}}})},dt=(pe,ye)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:m(ye,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":pe,"data-pricing-why-for":String(S),value:tt[pe]??"",onChange:ke=>qt(pe,ke.currentTarget.value)})]}),rn={values:t,filled:x,lang:e,violations:a,labelFor:pt};return s.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:m(b.pricing.levelStreams,e)}),s.jsx(p2,{streams:v,active:S,names:w,lang:e,onSelect:c,unfilled:p}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:m(b.pricing.levelComponents,e)}),s.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":m(b.pricing.componentTablistAria,e),children:N.map((pe,ye)=>s.jsxs("button",{type:"button",role:"tab","data-component-tab":String(ye),"data-component-tab-category":pe.category,"aria-selected":ye===M,disabled:q==="model",title:q==="model"?m(b.pricing.sharedNote,e):void 0,onClick:()=>j(ye),children:[s.jsx("span",{className:"cat-dot","data-cat-dot":pe.category,"aria-hidden":"true"}),ce(pe)]},`${pe.category}-${String(ye)}`))}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:m(b.pricing.levelPricing,e)}),s.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":m(b.pricing.groupTablistAria,e),children:CC.map(pe=>s.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":pe,"aria-selected":pe===q,onClick:()=>G(pe),children:m(OC[pe],e)},pe))}),s.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":_,"data-pricing-group":q,role:"tabpanel",children:[q==="price"&&s.jsxs(s.Fragment,{children:[s.jsx(mi,{rows:Me,onChange:r,...rn}),dt("priceWhy",b.pricing.whyPrice),dt("changeStrategy",b.pricing.whyChange)]}),q==="margin"&&s.jsxs(s.Fragment,{children:[s.jsx(mi,{rows:ne,onChange:r,...rn}),qe("marginWhy",b.pricing.whyMargin)]}),q==="channel"&&s.jsxs(s.Fragment,{children:[s.jsx(mi,{rows:he,onChange:r,...rn}),qe("channelWhy",b.pricing.whyChannel)]}),q==="model"&&s.jsxs(s.Fragment,{children:[s.jsx(mi,{rows:K,onChange:re,...rn}),s.jsx("p",{"data-shared-note":!0,className:"hint",children:m(b.pricing.sharedNote,e)}),qe("modelWhy",b.pricing.whyModel)]})]})]})}const yc=[1,2,3,4,5];function AC(e,t,n){const a=Lo(t,n);return yc.map(r=>{const i=[];for(const l of a){const c=e[`product.stream.${String(n)}.element.${l}.grossMargin.${String(r)}`];typeof c=="number"&&Number.isFinite(c)&&i.push(c)}return i.length>0?i.reduce((l,c)=>l+c,0)/i.length:void 0})}const Ji=340,si=190,vn={left:44,right:12,top:12,bottom:40},MC=e=>Math.round(e).toLocaleString("en-US");function RC({series:e,lang:t}){const n=Math.max(...yc.flatMap((p,y)=>e.map(x=>x.points[y]??0)),0),a=n>0?n:1,r=Ji-vn.left-vn.right,i=si-vn.top-vn.bottom,l=vn.top+i,c=p=>vn.left+p*r/(yc.length-1),f=p=>l-p/a*i;return s.jsxs("svg",{viewBox:`0 0 ${Ji} ${si}`,width:Ji,height:si,"data-price-lines-chart":!0,role:"img","aria-label":m(b.pricing.priceChartTitle,t),children:[Ir(n).map((p,y)=>s.jsxs("g",{children:[s.jsx("line",{x1:vn.left,x2:Ji-vn.right,y1:f(p),y2:f(p),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:vn.left-6,y:f(p)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:MC(p)})]},y)),s.jsx("line",{x1:vn.left,x2:Ji-vn.right,y1:l,y2:l,stroke:"#d1d5db",strokeWidth:1}),e.filter(p=>p.points.some(y=>y!==void 0)).map(p=>s.jsx("polyline",{"data-price-line":p.key,fill:"none",points:v2(p.points,c,f)},p.key)),yc.map((p,y)=>s.jsx("text",{x:c(y),y:si-vn.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${p}`},p)),s.jsx("text",{x:Ji/2,y:si-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:m(b.pricing.axisYear,t)}),s.jsx("text",{transform:`rotate(-90 ${vn.left-34} ${si/2})`,x:vn.left-34,y:si/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:m(b.pricing.axisPrice,t)})]})}function DC({lang:e,values:t,filled:n,bundling:a,sessionDrivers:r,activeStream:i}){const l=n??{},c=Math.min(i,a.streamCount),f=N=>{const R=t[`product.stream.${String(N)}.name`];return typeof R=="string"&&R.trim().length>0?R.trim():m(b.bundling.streamTab,e).replace("{n}",String(N))},p=ol(a,c),y=Lo(a,c),x=N=>{var R;return((R=N.name)==null?void 0:R.trim())||m(b.bundling.elements[N.category],e)},v=y.map(N=>({key:N,points:SC(l,r.filter(R=>R.id.startsWith(`product.stream.${String(c)}.element.${N}.`)))})),S=v.some(N=>N.points.some(R=>R!==void 0)),w=[];for(let N=1;N<=a.streamCount;N+=1){const R=N;w.push({elementKey:`stream-${String(R)}`,label:f(R),points:AC(l,a,R)})}return s.jsxs("div",{className:"pricing-charts",children:[s.jsxs("section",{"data-price-chart-card":!0,children:[s.jsxs("h4",{children:[s.jsx("span",{"data-price-chart-stream":!0,children:f(c)})," ·"," ",m(b.pricing.priceChartTitle,e)]}),s.jsx(RC,{series:v,lang:e}),!S&&s.jsx("p",{className:"hint","data-chart-empty":!0,children:m(b.bundling.chartEmpty,e)}),s.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:p.map((N,R)=>s.jsxs("li",{"data-price-legend-item":String(R),"data-price-legend-category":N.category,children:[s.jsx("span",{className:"chart-swatch","data-legend-swatch":y[R],"aria-hidden":"true"}),x(N)]},`${N.category}-${String(R)}`))})]}),s.jsxs("section",{"data-gm-average-card":!0,children:[s.jsx("h4",{children:m(b.pricing.gmChartTitle,e)}),s.jsx(TC,{kind:"grossMargin",lines:w,lang:e,yTitle:m(b.pricing.axisGrossMargin,e),yTick:wC})]})]})}function kC(e){const t=[];for(let n=1;n<=e.streamCount;n+=1){for(const a of Lo(e,n))for(const r of MN)t.push(`product.stream.${String(n)}.element.${a}.${r}`);for(const a of u2)t.push(`product.stream.${String(n)}.${a}`)}return t}const Al=360,es=210,Nn={left:60,right:16,top:16,bottom:56};function UC({lang:e,series:t,labels:n,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const l=t.filter(E=>E!==void 0),c=Math.max(...l,0),f=c>0?c:1,p=E=>String(Math.round(E)),y=Al-Nn.left-Nn.right,x=es-Nn.top-Nn.bottom,v=Nn.top+x,S=E=>v-E/f*x,w=y/t.length,N=w*.55,R=E=>Nn.left+E*w+(w-N)/2;return s.jsx("div",{className:"tir-chart","aria-label":m(b.bundling.chartAria,e),children:s.jsxs("svg",{viewBox:`0 0 ${Al} ${es}`,role:"img",children:[Ir(f).map((E,j)=>s.jsxs("g",{children:[s.jsx("line",{x1:Nn.left,x2:Al-Nn.right,y1:S(E),y2:S(E),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:Nn.left-8,y:S(E)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:p(E)})]},j)),s.jsx("line",{x1:Nn.left,x2:Al-Nn.right,y1:v,y2:v,stroke:"#d1d5db",strokeWidth:1}),t.map((E,j)=>E===void 0?null:s.jsx("rect",{...a(j),x:R(j),y:S(E),width:N,height:Math.max(v-S(E),0),fill:"#4f46e5"},j)),t.map((E,j)=>s.jsx("text",{x:Nn.left+j*w+w/2,y:es-Nn.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:n[j]},j)),r!==void 0&&s.jsx("text",{x:Al/2,y:es-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&s.jsx("text",{x:16,y:es/2,transform:`rotate(-90 16 ${es/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function BC({lang:e,values:t,filled:n,projection:a}){var x,v;const r=String(t["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(S=>{const w=n==null?void 0:n[`product.capex.manual.${String(S)}`];return typeof w=="number"&&Number.isFinite(w)?w:void 0}),l=(((x=a==null?void 0:a.result)==null?void 0:x.annual.revenue)??[]).some(S=>S>0),c=((v=a==null?void 0:a.result)==null?void 0:v.annual.capex.slice(0,5))??[],f=(a==null?void 0:a.result)!=null&&l&&c.length>0,p=r?i:c,y=p.some(S=>S!==void 0);return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:m(b.tir.capexChartTitle,e)}),!r&&!f?s.jsx("p",{className:"hint","data-chart-pending":!0,children:m(b.tir.capexPending,e)}):y?s.jsx(UC,{lang:e,series:p,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:S=>({"data-capex-bar":String(S+1)}),axisTitle:m(b.pricing.axisYear,e),yAxisTitle:m(b.tir.capexYAxis,e)}):s.jsx("p",{className:"hint","data-chart-empty":!0,children:m(b.bundling.chartEmpty,e)})]})}const ed=60,Jy=12;function G0(e){if(!Number.isInteger(e)||e<1||e>5)throw new RangeError(`monthRangeOfYear: year must be 1..5, got ${e}`);return[(e-1)*Jy+1,e*Jy]}function Ft(){return new Array(ed).fill(0)}function HC(e){if(!Array.isArray(e)||e.length!==4)throw new TypeError("expandQuarterly: expected exactly 4 quarterly values (Q1..Q4)");const t=Ft();let n=0;for(let a=1;a<=ed;a++)a<=12&&(a-1)%3===0&&(n=e[(a-1)/3]),t[a-1]=n;return t}function V0(e,t=[]){if(t.length>4)throw new RangeError(`expandPeriods: annual covers Y2..Y5, got ${t.length} values`);const n=HC(e);for(let a=2;a<=5;a++){const r=a-2<t.length?t[a-2]:0,[i,l]=G0(a);for(let c=i;c<=l;c++)n[c-1]=r}return n}function O4(e){const t={y1:0,y2:0,y3:0,y4:0,y5:0};for(let n=1;n<=5;n=n+1){const[a,r]=G0(n);let i=0;for(let l=a;l<=r;l++)i+=e[l-1];t[`y${n}`]=i}return t}function _4(e){const t={y1:0,y2:0,y3:0,y4:0,y5:0};for(let n=1;n<=5;n=n+1){const[,a]=G0(n);t[`y${n}`]=e[a-1]}return t}const Ui=[1,2,3],Nm=["mainProduct","service","thirdParty"],Q0=["renewal","direct","online","store","channel"],Od=["direct","ownSite","3rdSite","ownStore","3rdStore","reseller"],LC={direct:"direct",ownSite:"online","3rdSite":"online",ownStore:"store","3rdStore":"store",reseller:"channel"};function Ke(e,t){const n=e[t];if(n==null||n==="")return 0;if(typeof n=="number"){if(!Number.isFinite(n))throw new TypeError(`driver "${t}": expected a finite number, got ${n}`);return n}if(typeof n=="boolean")throw new TypeError(`driver "${t}": expected a number, got boolean ${n}`);const a=Number(n);if(!Number.isFinite(a))throw new TypeError(`driver "${t}": expected a number, got "${n}"`);return a}function hr(...e){if(e.length===0)return Ft();const[t,...n]=e;return n.reduce((a,r)=>a.map((i,l)=>i*r[l]),[...t])}function eg(...e){return e.reduce((t,n)=>t.map((a,r)=>a+n[r]),Ft())}function vt(e,t){return V0([Ke(e,`${t}.q1`),Ke(e,`${t}.q2`),Ke(e,`${t}.q3`),Ke(e,`${t}.q4`)],[Ke(e,`${t}.y2`),Ke(e,`${t}.y3`),Ke(e,`${t}.y4`),Ke(e,`${t}.y5`)])}function td(e,t){const n=l=>`gtm.stream.${e}.${l}`,a=hr(vt(t,n("direct.local.salesHC")),vt(t,n("direct.local.unitsPerHC"))),r=hr(vt(t,n("direct.overseas.cities")),vt(t,n("direct.overseas.hcPerCity")),vt(t,n("direct.overseas.unitsPerHC"))),i={direct:eg(a,r),ownSite:vt(t,n("online.ownUnitsPerMonth")),"3rdSite":hr(vt(t,n("online.thirdPartyChannels")),vt(t,n("online.unitsPerChannel"))),ownStore:hr(vt(t,n("store.ownCount")),vt(t,n("store.ownUnitsPerStore"))),"3rdStore":hr(vt(t,n("store.thirdPartyCount")),vt(t,n("store.thirdPartyUnitsPerStore"))),reseller:hr(vt(t,n("reseller.cities")),vt(t,n("reseller.perCity")),vt(t,n("reseller.unitsPerReseller")))};return{bySub:i,directLocal:a,directOverseas:r,total:eg(...Od.map(l=>i[l]))}}function $C(e,t){const n=a=>`gtm.stream.${e}.${a}`;return{directLocalHC:vt(t,n("direct.local.salesHC")),directOverseasHC:hr(vt(t,n("direct.overseas.cities")),vt(t,n("direct.overseas.hcPerCity"))),thirdSiteChannels:vt(t,n("online.thirdPartyChannels")),ownStores:vt(t,n("store.ownCount")),thirdStores:vt(t,n("store.thirdPartyCount")),resellerCount:hr(vt(t,n("reseller.cities")),vt(t,n("reseller.perCity")))}}const tg=1,ng=60,qC=12;function y2(e,t){if(!Number.isInteger(t)||t<tg||t>ng)throw new RangeError(`${e}: contract term must be a whole number of months from ${tg} to ${ng} (1 = one-off sale, 12 = a one-year contract), got ${t}`);return t}function Z0(e,t){let n=0,a=Nm[0];for(const r of Nm){const i=`product.stream.${e}.element.${r}.contractTerm`,l=t[i];if(l==null||l==="")continue;const c=y2(i,Ke(t,i));if(c!==1){if(n===0){n=c,a=r;continue}if(c!==n)throw new RangeError(`product.stream.${e}: element.${a} has contractTerm ${n} but element.${r} has contractTerm ${c}. One revenue stream renews as a single line, so its contract products must share one term. Make them equal, or keep one-off sales at 1.`)}}return n===0?qC:n}function $o(e,t,n){const a=Ke(n,`product.stream.${e}.renewalRate`),r=Z0(e,n),i=Ft();for(let l=r+1;l<=60;l++)i[l-1]=(t.total[l-r-1]+i[l-r-1])*a;return i}function YC(e,t,n){const a=$o(e,t,n),r=Z0(e,n),i=Ft();let l=0;for(let c=1;c<=60;c++){const f=c>r?a[c-r-1]:0;l=a[c-1]+l-f,i[c-1]=l}return i}function PC(e,t){const n=Ke(t,`product.stream.${e}.churnRate`);if(n<0||n>=1)throw new RangeError(`churnMonthly: product.stream.${e}.churnRate must be in [0, 1), got ${n}`);return n===0?0:1-Math.pow(1-n,1/12)}function IC(e,t,n,a){const r=1-PC(e,a),i=Z0(e,a),l=Math.pow(r,i),c={};for(const f of Od){const p=Ft();let y=0;for(let x=1;x<=60;x++){const v=x>i?t.bySub[f][x-i-1]*l:0;y=y*r+t.bySub[f][x-1]-v,p[x-1]=y}c[f]=p}return c}function X0(e,t,n){const a=`product.stream.${e}.element.${t}.contractTerm`;return y2(a,Ke(n,a))}function KC(e,t,n,a){const r=n==="3rdSite"?"onlineCommission":n==="3rdStore"?"storeCommission":n==="reseller"?"resellerDiscount":null;return r===null?0:Ke(a,`product.stream.${e}.element.${t}.${r}`)}function GC(e,t,n,a,r){const l=X0(e,t,r)===1?a.bySub:n,c={};for(const f of Od)c[f]=[...l[f]];return c}function VC(e,t,n){const a=Ke(n,`product.stream.${e}.element.${t}.price`),r=Ft();let i=1,l=1;for(let c=1;c<=60;c++){const f=Math.ceil(c/12);for(;l<f;l++)i*=1+Ke(n,`product.stream.${e}.element.${t}.priceChange.${l+1}`);r[c-1]=a*i}return r}function QC(e,t,n,a,r){const i=GC(e,t,n,a,r),l={};for(const c of Q0)l[c]=Ft();for(const c of Od){const f=1-KC(e,t,c,r),p=LC[c];l[p]=l[p].map((y,x)=>y+i[c][x]*f)}return l.renewal=X0(e,t,r)===1?$o(e,a,r):YC(e,a,r),l}function ZC(e,t,n,a,r){const i=X0(e,t,r),l={};for(const c of Q0)l[c]=n[c].map((f,p)=>f*a[p]/i);return l}function g2(e,t){const n=td(e,t),a=$o(e,n,t),r=IC(e,n,a,t),i=Ft();for(const l of Nm){const c=QC(e,l,r,n,t),f=ZC(e,l,c,VC(e,l,t),t);for(const p of Q0){const y=f[p];for(let x=0;x<60;x++)i[x]+=y[x]}}return i}const Ds=["q1","q2","q3","q4","y2","y3","y4","y5"],XC={q1:1,q2:4,q3:7,q4:10,y2:13,y3:25,y4:37,y5:49},xs=e=>Math.ceil(e);function FC(e,t){const n=e[t];return n==null?"":String(n)}function A4(e){return e==="product.dev.management"?"product.dev.managementSalary":e==="product.support.management"?"product.support.managementSalary":`${e}.salary`}function WC(e,t){return Math.pow(1+Ke(e,"hr.salaryAdjustmentPct"),t-1)}function JC(e,t,n,a,r){const i=t*(1+a)*r;return i===0?1:xs(Math.max(1,e*n/i))}function _d(e){const t=[e.q1,e.q2,e.q3,e.q4],n=[e.y2,e.y3,e.y4,e.y5];return V0(t,n)}const e5=[1,2,3,4,5,6,7];function t5(e,t){const n=Ft();for(const a of e5){const r=`hq.role.${a}`,i={};for(const c of Ds)i[c]=Ke(e,`${r}.headcount.${c}`);const l=_d(i);t[r]=l;for(let c=0;c<60;c++)n[c]+=l[c]}return n}const n5=[1,2,3,4];function ag(e,t,n,a){const r=Ke(e,"hr.benefitOverheadPct"),i=Ft();for(const p of n5){const y=`product.${t}.role.${p}`,x=FC(e,`${y}.manualFlag`)==="Y",v={};for(const w of Ds){const N=Ke(e,`${y}.headcount.${w}`);if(x){v[w]=N;continue}const R=Ke(e,`${y}.pctOfRevenue`),E=Ke(e,`${y}.salary`);if(R===0){v[w]=1;continue}const j=XC[w],M=Math.ceil(j/12);v[w]=JC(n()[j-1],E,R,r,WC(e,M))}const S=_d(v);a[y]=S;for(let w=0;w<60;w++)i[w]+=S[w]}const l=Ke(e,`product.${t}.spanOfControl`),c=i.map(p=>l===0?0:xs(p/l));a[`product.${t}.management`]=c;const f=Ft();for(let p=0;p<60;p++)f[p]=i[p]+c[p];return f}const a5=[{market:"mainMarket",role:"salesDirector"},{market:"mainMarket",role:"accountManager"},{market:"mainMarket",role:"channelManager"},{market:"mainMarket",role:"insideSales"},{market:"overseas",role:"salesDirector"},{market:"overseas",role:"accountManager"},{market:"overseas",role:"other1"},{market:"overseas",role:"other2"}];function r5(e,t,n){const a=(l,c)=>`gtm.salesStaffing.${l}.${c}`,r={};for(const l of Ds)r[l]={};for(const l of Ds){let c=0,f=0,p=0;for(const w of Ui)c+=Ke(e,`gtm.stream.${w}.direct.local.salesHC.${l}`),f+=Ke(e,`gtm.stream.${w}.reseller.cities.${l}`)*Ke(e,`gtm.stream.${w}.reseller.perCity.${l}`),p+=Ke(e,`gtm.stream.${w}.direct.overseas.cities.${l}`)*Ke(e,`gtm.stream.${w}.direct.overseas.hcPerCity.${l}`);const y=r[l];y["mainMarket.accountManager"]=xs(c);const x=Ke(e,"gtm.salesStaffing.mainMarket.channelManager.spanOfControl");y["mainMarket.channelManager"]=x===0?0:xs(Math.max(1,f/x));const v=Ke(e,"gtm.salesStaffing.mainMarket.salesDirector.spanOfControl");y["mainMarket.salesDirector"]=v===0?0:xs(Math.max(1,(y["mainMarket.accountManager"]+y["mainMarket.channelManager"])/v)),y["overseas.accountManager"]=p;const S=Ke(e,"gtm.salesStaffing.overseas.salesDirector.spanOfControl");y["overseas.salesDirector"]=S===0?0:xs(y["overseas.accountManager"]/S)}const i=Ft();for(const{market:l,role:c}of a5){const f=a(l,c);if(l==="mainMarket"&&c==="insideSales"){t[f]=[...n];for(let x=0;x<60;x++)i[x]+=n[x];continue}const p={};for(const x of Ds)c==="other1"||c==="other2"?p[x]=Ke(e,`${f}.headcount.${x}`):p[x]=r[x][`${l}.${c}`];const y=_d(p);t[f]=y;for(let x=0;x<60;x++)i[x]+=y[x]}return i}const i5=["marketingDirector","marketingManager"];function s5(e,t){const n=Ft();for(const a of i5){const r=`gtm.marketing.staff.${a}`,i={};for(const c of Ds)i[c]=Ke(e,`${r}.headcount.${c}`);const l=_d(i);t[r]=l;for(let c=0;c<60;c++)n[c]+=l[c]}return n}function b2(e,t){const n={},a=t??Ft();if(!Array.isArray(a)||a.length!==60){const f=Array.isArray(a)?`length ${a.length}`:typeof a;throw new TypeError(`headcount: insideSales must be a 60-month Series, got ${f}`)}let r;const i=()=>{if(r===void 0){const f=Ft();for(const p of Ui){const y=g2(p,e);for(let x=0;x<60;x++)f[x]+=y[x]}r=f}return r},l={headquarter:t5(e,n),development:ag(e,"dev",i,n),support:ag(e,"support",i,n),sales:r5(e,n,a),marketing:s5(e,n)},c=Ft();for(const f of Object.keys(l)){const p=l[f];for(let y=0;y<60;y++)c[y]+=p[y]}return{byRole:n,byGroup:l,total:c}}function F0({planId:e,slot:t,prefix:n,lang:a}){const[r,i]=H.useState(null),l=H.useRef(null),c=S=>typeof URL.createObjectURL=="function"?URL.createObjectURL(S):"",f=S=>{S&&typeof URL.revokeObjectURL=="function"&&URL.revokeObjectURL(S)};H.useEffect(()=>{let S=!0;return Zx(e,t).then(w=>{if(!S||(w==null?void 0:w.blob)===void 0)return;const N=c(w.blob);l.current=N,i({name:w.name??"",url:N})}),()=>{S=!1,f(l.current),l.current=null}},[e,t]);const p={[`data-${n}-strategy-file`]:""},y={[`data-${n}-strategy-file-empty`]:""},x={[`data-${n}-strategy-file-link`]:""},v={[`data-${n}-strategy-file-remove`]:""};return s.jsxs("div",{className:"gtm-strategy-file",children:[r===null?s.jsx("span",{className:"hint",...y,children:m(b.gtm.fileEmpty,a)}):s.jsxs(s.Fragment,{children:[s.jsx("a",{...x,href:r.url,download:r.name,children:r.name}),s.jsx("button",{type:"button",className:"gtm-strategy-file-remove",...v,onClick:()=>{QE(e,t).then(()=>{f(l.current),l.current=null,i(null)})},children:m(b.gtm.fileRemove,a)})]}),s.jsxs("label",{className:"gtm-strategy-file-upload",children:[s.jsx("span",{children:m(r===null?b.gtm.fileUpload:b.gtm.fileReplace,a)}),s.jsx("input",{type:"file",...p,onChange:S=>{var N;const w=(N=S.target.files)==null?void 0:N[0];w!==void 0&&VE(e,w,w.name,t).then(()=>{f(l.current);const R=c(w);l.current=R,i({name:w.name,url:R})}),S.target.value=""}})]})]})}function W0(e,t){const n=e[t];return n==null?"":String(n)}function Ss(e,t){const n=e[t];return typeof n=="number"&&Number.isFinite(n)?n:0}function J0(e){var a;const t=((a=e.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g))==null?void 0:a.length)??0,n=e.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g," ").split(/\s+/).filter(Boolean).length;return t+n}const tn=["q1","q2","q3","q4","y2","y3","y4","y5"],l5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},ep={key:"dev",roles:[1,2,3,4].map(e=>`product.dev.role.${e}`),mgmtKey:"product.dev.management",mgmtNameId:"product.dev.managementName",mgmtSalaryId:"product.dev.managementSalary",spanId:"product.dev.spanOfControl",strategyId:"product.dev.strategyNote",strategyTitle:b.devteam.strategyTitle,strategyAsk:b.devteam.strategyAsk},rg={key:"support",roles:[1,2,3,4].map(e=>`product.support.role.${e}`),mgmtKey:"product.support.management",mgmtNameId:"product.support.managementName",mgmtSalaryId:"product.support.managementSalary",spanId:"product.support.spanOfControl",strategyId:"product.support.strategyNote",strategyTitle:b.devteam.strategyTitleSupport,strategyAsk:b.devteam.strategyAskSupport},ig=200,th=()=>tn.map(()=>0);function x2(e,t=ep){const n=t.roles.map(l=>W0(e,`${l}.manualFlag`)==="Y"),a=t.roles.map((l,c)=>!n[c]&&Ss(e,`${l}.pctOfRevenue`)>0),r=l=>tn.map(c=>Ss(e,`${l}.headcount.${c}`));let i=!1;try{for(const l of Ui)if(g2(l,e).some(c=>c>0)){i=!0;break}}catch{i=!1}try{const l=b2(e),c=v=>tn.map(S=>v[l5[S]]),f=t.roles.map((v,S)=>({id:v,manual:n[S],chartReady:n[S]||!a[S]||i,periods:n[S]?r(v):c(l.byRole[v]??[])})),p=tn.map((v,S)=>f.reduce((w,N)=>w+(N.periods[S]??0),0)),y=c(l.byRole[t.mgmtKey]??[]);return{ok:!(a.some(Boolean)&&!i),revenueReady:i,roles:f,staff:p,management:y}}catch{return{ok:!1,revenueReady:i,roles:t.roles.map((l,c)=>({id:l,manual:n[c],chartReady:n[c],periods:n[c]?r(l):th()})),staff:th(),management:th()}}}function li({driver:e,value:t,lang:n,violations:a,onChange:r,percent:i,disabled:l}){const c=(e==null?void 0:e.id)??"",f=a.filter(v=>v.driverId===c),p=(e==null?void 0:e.unit)==="text",y=!p&&(e==null?void 0:e.validRange)!==void 0?i?[Math.round(e.validRange[0]*1e8)/1e6,Math.round(e.validRange[1]*1e8)/1e6]:e.validRange:void 0,x=i?typeof t=="number"&&Number.isFinite(t)?String(Math.round(t*1e8)/1e6):"":String(typeof t=="number"?t:t??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":c,children:[s.jsx("input",{type:p?"text":"number",inputMode:p?void 0:"decimal",onFocus:Lr,value:x,disabled:l===!0,"aria-label":e===void 0?c:m(e.label,n),min:y==null?void 0:y[0],max:y==null?void 0:y[1],step:p?void 0:1,onChange:v=>{if(p){r(c,v.currentTarget.value);return}const S=v.currentTarget.valueAsNumber;r(c,Number.isNaN(S)?S:i?S/100:S)}}),i&&s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"}),f.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:f.map(v=>s.jsx("p",{className:v.level==="error"?"msg-error":"msg-warning",children:m(v.message,n)},v.ruleId))})]})}function nh({tag:e,value:t,pending:n}){return n?s.jsx("span",{className:"devteam-sys-pending","data-dev-hc":e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(t),"data-dev-hc":e,tabIndex:-1,"aria-hidden":"true"})}function sg({group:e,planId:t,rows:n,values:a,filled:r,lang:i,violations:l,onChange:c}){const f=new Map;for(const N of n)if(N.kind==="single")f.set(N.driver.id,N.driver);else for(const R of N.series.drivers)f.set(R.id,R);const p=e??ep,y=x2(a,p),x=!y.ok,v=String((r==null?void 0:r[p.strategyId])??""),S=J0(v),w=tn.map(N=>s.jsx("span",{className:"devteam-colhead",children:N.toUpperCase()},N));return s.jsxs("div",{"data-devteam-panel":!0,children:[s.jsxs("section",{className:"devteam-section","data-devteam-section":"management",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:m(b.devteam.sectionMgmt,i)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:m(b.devteam.groupY1,i)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colName,i)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSalary,i)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSpan,i)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colMode,i)}),w]}),s.jsxs("div",{className:"devteam-row","data-devteam-management":!0,children:[s.jsx(li,{driver:f.get(p.mgmtNameId),value:a[p.mgmtNameId]??"",lang:i,violations:l,onChange:c}),s.jsx(li,{driver:f.get(p.mgmtSalaryId),value:Ss(a,p.mgmtSalaryId),lang:i,violations:l,onChange:c}),s.jsx(li,{driver:f.get(p.spanId),value:Ss(a,p.spanId),lang:i,violations:l,onChange:c}),s.jsx("span",{className:"devteam-cell devteam-source-s","data-devteam-source-s":!0,children:"S"}),tn.map(N=>s.jsx(nh,{tag:`management-${N}`,value:y.management[tn.indexOf(N)],pending:x},N))]})]})]}),s.jsxs("section",{className:"devteam-section","data-devteam-section":"staff",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:m(b.devteam.sectionStaff,i)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:m(b.devteam.groupY1,i)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colName,i)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSalary,i)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colPct,i)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colMode,i)}),w]}),p.roles.map((N,R)=>{const E=`${N}.manualFlag`,j=W0(a,E)==="Y",M=y.roles[R];return s.jsxs("div",{className:"devteam-row","data-devteam-role":N,children:[s.jsx(li,{driver:f.get(`${N}.name`),value:a[`${N}.name`]??"",lang:i,violations:l,onChange:c}),s.jsx(li,{driver:f.get(`${N}.salary`),value:Ss(a,`${N}.salary`),lang:i,violations:l,onChange:c}),s.jsx(li,{driver:f.get(`${N}.pctOfRevenue`),value:a[`${N}.pctOfRevenue`],lang:i,violations:l,onChange:c,percent:!0,disabled:j}),s.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":E,"data-dev-mode":E,role:"radiogroup",children:[s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:E,value:"Y",checked:j,"aria-label":m(b.devteam.modeManual,i),onChange:()=>c(E,"Y")}),s.jsx("span",{"aria-hidden":"true",children:"M"})]}),s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:E,value:"N",checked:!j,"aria-label":m(b.devteam.modeAuto,i),onChange:()=>c(E,"N")}),s.jsx("span",{"aria-hidden":"true",children:"S"})]})]}),tn.map(_=>j?s.jsx(li,{driver:f.get(`${N}.headcount.${_}`),value:Ss(a,`${N}.headcount.${_}`),lang:i,violations:l,onChange:c},_):s.jsx(nh,{tag:`role-${R+1}-${_}`,value:M.periods[tn.indexOf(_)],pending:x},_))]},N)}),s.jsxs("div",{className:"devteam-row","data-devteam-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:m(b.devteam.staffSubtotal,i)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),tn.map(N=>s.jsx(nh,{tag:`staff-${N}`,value:y.staff[tn.indexOf(N)],pending:x},N))]})]}),s.jsx("p",{className:"devteam-legend-ms","data-dev-legend":!0,children:m(b.devteam.legendMS,i)})]}),s.jsxs("section",{className:"devteam-section","data-devteam-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-strategy-title":!0,children:m(p.strategyTitle,i)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:m(p.strategyAsk,i)}),s.jsx("textarea",{rows:5,"data-dev-strategy-input":!0,"data-driver-id":p.strategyId,value:v,onChange:N=>c(p.strategyId,N.currentTarget.value)}),s.jsxs("span",{"data-dev-strategy-count":!0,className:S>ig?"devteam-wordcount over":"devteam-wordcount",children:[S," / ",ig]})]}),s.jsx(F0,{planId:t,slot:p.key,prefix:"dev",lang:i})]})]})}const wr=360,Vn=210,wt={left:60,right:16,top:16,bottom:56};function o5({title:e,series:t,color:n,lang:a,pending:r}){if(r)return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:m(b.devteam.pending,a)})]});const i=tn.map(y=>y.toUpperCase()),l=Math.max(1,...t),c=y=>wt.top+(1-y/l)*(Vn-wt.top-wt.bottom),f=y=>wt.left+y*(wr-wt.left-wt.right)/(i.length-1),p=t.map((y,x)=>`${f(x)},${c(y)}`).join(" ");return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("div",{className:"tir-chart","data-dev-chart":"management","aria-label":e,children:s.jsxs("svg",{viewBox:`0 0 ${wr} ${Vn}`,role:"img",children:[Ir(l).map((y,x)=>s.jsxs("g",{children:[s.jsx("line",{x1:wt.left,x2:wr-wt.right,y1:c(y),y2:c(y),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:wt.left-8,y:c(y)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(y))})]},x)),i.map((y,x)=>s.jsx("text",{x:f(x),y:Vn-wt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:y},y)),s.jsx("text",{x:wr/2,y:Vn-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:m(b.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Vn/2,transform:`rotate(-90 16 ${Vn/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:m(b.devteam.yAxis,a)}),s.jsx("polyline",{points:p,fill:"none",stroke:n,strokeWidth:2,"data-dev-line":"management"})]})})]})}const Hu=["#1d4ed8","#0d9488","#b45309","#6d28d9"];function u5({title:e,roles:t,incomplete:n,lang:a}){const r=tn.map(v=>v.toUpperCase()),i=tn.map((v,S)=>t.reduce((w,N)=>w+(N.chartReady?N.periods[S]??0:0),0)),l=Math.max(1,...i),c=v=>wt.top+(1-v/l)*(Vn-wt.top-wt.bottom),f=(wr-wt.left-wt.right)/r.length,p=22,y=v=>wt.left+v*f+(f-p)/2,x=[];for(let v=0;v<tn.length;v++){let S=0;t.forEach((w,N)=>{if(!w.chartReady)return;const R=w.periods[v]??0;R>0&&(x.push({key:`${w.id}-${tn[v]}`,x:y(v),y:c(S+R),h:c(S)-c(S+R),fill:Hu[N%Hu.length],role:w.id,label:`${w.name} ${r[v]} ${Math.round(R)}`}),S+=R)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart","data-dev-chart":"staff","aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${wr} ${Vn}`,role:"img",children:[Ir(l).map((v,S)=>s.jsxs("g",{children:[s.jsx("line",{x1:wt.left,x2:wr-wt.right,y1:c(v),y2:c(v),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:wt.left-8,y:c(v)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(v))})]},S)),r.map((v,S)=>s.jsx("text",{x:wt.left+S*f+f/2,y:Vn-wt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:v},v)),s.jsx("text",{x:wr/2,y:Vn-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:m(b.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Vn/2,transform:`rotate(-90 16 ${Vn/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:m(b.devteam.yAxis,a)}),x.map(v=>s.jsx("rect",{x:v.x,y:v.y,width:p,height:v.h,fill:v.fill,"data-dev-seg":!0,"data-dev-seg-role":v.role,"aria-label":v.label},v.key))]}),s.jsx("div",{className:"dev-stack-legend","data-dev-stack-legend":!0,children:t.map((v,S)=>s.jsxs("span",{"data-dev-stack-chip":v.id,className:v.chartReady?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:Hu[S%Hu.length]},"aria-hidden":"true"}),v.name]},v.id))}),n&&s.jsx("p",{className:"dev-chart-note","data-dev-chart-incomplete":!0,children:m(b.devteam.incomplete,a)})]})]})}function c5({lang:e,values:t,group:n}){const a=x2(t,n??ep),r=!a.ok,i=a.roles.map(c=>({id:c.id,name:W0(t,`${c.id}.name`)||c.id,chartReady:c.chartReady,periods:c.periods})),l=a.roles.filter(c=>c.chartReady).length;return s.jsxs(s.Fragment,{children:[s.jsx(o5,{chartKey:"management",title:m(b.devteam.chartMgmt,e),series:a.management,color:"#2563eb",lang:e,pending:r}),l>0?s.jsx(u5,{title:m(b.devteam.chartStaff,e),roles:i,incomplete:l<a.roles.length,lang:e}):s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:m(b.devteam.chartStaff,e)}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:m(b.devteam.pending,e)})]})]})}const d5=["q1","q2","q3","q4","y2","y3","y4","y5"],f5={q1:2,q2:5,q3:8,q4:11,y2:18,y3:30,y4:42,y5:54};function h5(e){return e<0?-Math.round(-e):Math.round(e)}function S2(e,t){for(const a of Ui){const r=t[a];if(!Array.isArray(r)||r.length!==ed){const i=r===void 0?"undefined":`length ${r.length}`;throw new TypeError(`insideSalesHeadcount: renewals[${a}] must be a ${ed}-month Series, got ${i}`)}}const n={};for(const a of d5){const r=f5[a];let i=0;for(const l of Ui){const c=Ke(e,`gtm.stream.${l}.insideSales.renewalsPerHC.${a}`);c!==0&&(i+=t[l][r-1]/c)}n[a]=h5(i)}return V0([n.q1,n.q2,n.q3,n.q4],[n.y2,n.y3,n.y4,n.y5])}function m5(e,t){const n=e[t];return n==null?"":String(n)}function p5(e,t){const n=e[t];return typeof n=="number"&&Number.isFinite(n)?n:0}const pi=["q1","q2","q3","q4","y2","y3","y4","y5"],v5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},aa=()=>pi.map(()=>0),Lu=Rs.map(e=>`gtm.salesStaffing.${e.market}.${e.role}`),lg=jd.map(e=>`gtm.marketing.staff.${e.role}`),y5=e=>e.endsWith(".other1")||e.endsWith(".other2"),g5=(e,t)=>m5(e,`gtm.salesStaffing.overseas.${t}.market`)==="local"?"mainMarket":"overseas",Ua=(e,t)=>{if(t)for(let n=0;n<e.length;n++)e[n]+=t[n]??0};function Ad(e){const t=Lu.map(y5),n=a=>pi.map(r=>p5(e,`${a}.headcount.${r}`));try{const a={};for(const x of Ui){const v=e;a[x]=$o(x,td(x,v),v)}const r=b2(e,S2(e,a)),i=x=>pi.map(v=>x[v5[v]]??0),l={};for(const x of Lu)l[x]=i(r.byRole[x]??[]);const c=aa(),f=aa(),p=aa(),y=aa();for(const x of["gtm.salesStaffing.mainMarket.salesDirector","gtm.salesStaffing.mainMarket.accountManager","gtm.salesStaffing.mainMarket.channelManager","gtm.salesStaffing.mainMarket.insideSales"])Ua(c,l[x]);for(const x of["gtm.salesStaffing.overseas.salesDirector","gtm.salesStaffing.overseas.accountManager"])Ua(f,l[x]);for(const x of["other1","other2"])Ua(g5(e,x)==="mainMarket"?c:f,l[`gtm.salesStaffing.overseas.${x}`]),Ua(y,l[`gtm.salesStaffing.overseas.${x}`]);for(const x of["gtm.salesStaffing.mainMarket.salesDirector","gtm.salesStaffing.mainMarket.channelManager"])Ua(p,l[x]);return Ua(p,l["gtm.salesStaffing.overseas.salesDirector"]),Ua(y,l["gtm.salesStaffing.mainMarket.accountManager"]),Ua(y,l["gtm.salesStaffing.mainMarket.insideSales"]),Ua(y,l["gtm.salesStaffing.overseas.accountManager"]),{ok:!0,roles:Lu.map((x,v)=>({key:x,manual:t[v],periods:t[v]?n(x):l[x]})),salesTotal:i(r.byGroup.sales??[]),mainTotal:c,overseasTotal:f,mgmtTotal:p,nonMgmtTotal:y,marketingRoles:lg.map(x=>({key:x,manual:!0,periods:n(x)})),marketingTotal:i(r.byGroup.marketing??[])}}catch{return{ok:!1,roles:Lu.map((a,r)=>({key:a,manual:t[r],periods:t[r]?n(a):aa()})),salesTotal:aa(),mainTotal:aa(),overseasTotal:aa(),mgmtTotal:aa(),nonMgmtTotal:aa(),marketingRoles:lg.map(a=>({key:a,manual:!0,periods:n(a)})),marketingTotal:aa()}}}const $u=360,ts=210,ra={left:60,right:16,top:16,bottom:56},b5=["#1d4ed8","#0d9488"];function no({title:e,chartKey:t,roles:n,colors:a,lang:r,attrs:i,pendingText:l,incompleteText:c,yAxisText:f,header:p}){const y=pi.map(_=>_.toUpperCase()),x=n.filter(_=>_.ready).length;if(x===0)return s.jsxs("section",{"data-tir-chart-card":!0,children:[p??s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-gtm-chart-pending":!0,children:l??m(b.devteam.pending,r)})]});const v=i??(t==="staff"?{"data-gtm-chart-staff":""}:{"data-gtm-chart-marketing":""}),S=pi.map((_,q)=>n.reduce((G,F)=>G+(F.ready?F.periods[q]??0:0),0)),w=Math.max(1,...S),N=_=>ra.top+(1-_/w)*(ts-ra.top-ra.bottom),R=($u-ra.left-ra.right)/y.length,E=22,j=_=>ra.left+_*R+(R-E)/2,M=[];for(let _=0;_<pi.length;_++){let q=0;n.forEach((G,F)=>{if(!G.ready)return;const ee=G.periods[_]??0;ee>0&&(M.push({key:`${G.key}-${pi[_]}`,x:j(_),y:N(q+ee),h:N(q)-N(q+ee),fill:a[F%a.length],role:G.key,label:`${G.name} ${y[_]} ${Math.round(ee)}`}),q+=ee)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[p??s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart",...v,"aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${$u} ${ts}`,role:"img",children:[Ir(w).map((_,q)=>s.jsxs("g",{children:[s.jsx("line",{x1:ra.left,x2:$u-ra.right,y1:N(_),y2:N(_),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:ra.left-8,y:N(_)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(_))})]},q)),y.map((_,q)=>s.jsx("text",{x:ra.left+q*R+R/2,y:ts-ra.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:_},_)),s.jsx("text",{x:$u/2,y:ts-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:m(b.devteam.xAxis,r)}),s.jsx("text",{x:16,y:ts/2,transform:`rotate(-90 16 ${ts/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:f??m(b.devteam.yAxis,r)}),M.map(_=>s.jsx("rect",{x:_.x,y:_.y,width:E,height:_.h,fill:_.fill,"data-gtm-seg":!0,"data-gtm-seg-role":_.role,"aria-label":_.label},_.key))]}),s.jsx("div",{className:"dev-stack-legend","data-gtm-stack-legend":!0,children:n.map((_,q)=>s.jsxs("span",{"data-gtm-stack-chip":_.key,className:_.ready?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:a[q%a.length]},"aria-hidden":"true"}),_.name]},_.key))}),x<n.length&&s.jsx("p",{className:"dev-chart-note","data-gtm-chart-incomplete":!0,children:c??m(b.devteam.incomplete,r)})]})]})}const x5=["total","main","overseas"],S5={total:b.gtm.staffTabTotal,main:b.gtm.staffTabMain,overseas:b.gtm.staffTabOverseas},w5="#2563eb",og="#ea580c",T5="#1d4ed8",z5="#0d9488";function E5({lang:e,values:t}){const[n,a]=H.useState("total"),r=Ad(t),i=m(b.gtm.netPending,e),l=m(b.gtm.staffTabMain,e),c=m(b.gtm.staffTabOverseas,e),f=n==="overseas"?[{key:"overseas",name:c,ready:r.ok,periods:r.overseasTotal}]:[{key:"mainMarket",name:l,ready:r.ok,periods:r.mainTotal},...n==="total"?[{key:"overseas",name:c,ready:r.ok,periods:r.overseasTotal}]:[]],p=s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:m(b.gtm.chartStaffOverall,e)}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":m(b.gtm.staffTabAria,e),children:x5.map(y=>s.jsx("button",{type:"button","data-gtm-stafftab":y,className:n===y?"gtm-net-pill active":"gtm-net-pill","aria-pressed":n===y,onClick:()=>a(y),children:m(S5[y],e)},y))})]});return s.jsxs(s.Fragment,{children:[s.jsx(no,{title:m(b.gtm.chartStaffOverall,e),chartKey:"staff",attrs:{"data-gtm-chart-staff-total":""},roles:f,colors:n==="overseas"?[og]:[w5,og],lang:e,header:p,pendingText:i,incompleteText:i}),s.jsx(no,{title:m(b.gtm.chartStaffMgmt,e),chartKey:"staff",attrs:{"data-gtm-chart-staff-mgmt":""},roles:[{key:"management",name:m(b.gtm.chartStaffMgmt,e),ready:r.ok,periods:r.mgmtTotal}],colors:[T5],lang:e,pendingText:i,incompleteText:i}),s.jsx(no,{title:m(b.gtm.chartStaffNonMgmt,e),chartKey:"staff",attrs:{"data-gtm-chart-staff-nonmgmt":""},roles:[{key:"nonManagement",name:m(b.gtm.chartStaffNonMgmt,e),ready:r.ok,periods:r.nonMgmtTotal}],colors:[z5],lang:e,pendingText:i,incompleteText:i})]})}function j5({lang:e,values:t}){const n=Ad(t);return s.jsx(no,{title:m(b.gtm.chartMarketingStaff,e),chartKey:"marketing",roles:n.marketingRoles.map(a=>{const r=jd.find(i=>`gtm.marketing.staff.${i.role}`===a.key);return{key:a.key,name:r?e==="en"?r.roleEn:r.roleZh:a.key,ready:n.ok,periods:a.periods}}),colors:b5,lang:e})}const Ya=["q1","q2","q3","q4","y2","y3","y4","y5"],N5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48};function C5(e,t){const n=e[t];return typeof n=="number"&&Number.isFinite(n)?n:0}const ah=()=>Ya.map(()=>0),O5=()=>Ya.map(()=>1),_5={prodLocal:"directLocal",prodOverseas:"directOverseas",prodOwnSite:"onlineOwn",prodThirdSite:"onlineThird",prodOwnStore:"storeOwn",prodThirdStore:"storeThird",prodReseller:"reseller",prodInside:"insideSales"},ug={localHC:{zh:"本地業務人數",en:"Local sales HC"},overseasHC:{zh:"海外業務人數",en:"Overseas sales HC"},ownSiteHC:{zh:"自有官網",en:"Own site"},localProd:{zh:"本地每人每月成交",en:"Local units per HC·month"},overseasProd:{zh:"海外每人每月成交",en:"Overseas units per HC·month"},localUnits:{zh:"本地成交件數",en:"Local units sold"},overseasUnits:{zh:"海外成交件數",en:"Overseas units sold"},thirdChannels:{zh:"第三方平台數",en:"3rd-party channels"},ownSiteProd:{zh:"自有官網每月件數",en:"Own-site units per month"},thirdSiteProd:{zh:"第三方每平台每月件數",en:"Units per 3rd-party channel"},ownSiteUnits:{zh:"自有官網成交",en:"Own-site units sold"},thirdSiteUnits:{zh:"第三方平台成交",en:"3rd-party units sold"},ownStores:{zh:"自有店數",en:"Own stores"},thirdStores:{zh:"第三方店數",en:"3rd-party stores"},ownStoreProd:{zh:"自有店每月件數",en:"Own-store units per month"},thirdStoreProd:{zh:"第三方店每月件數",en:"3rd-party store units per month"},ownStoreUnits:{zh:"自有店成交",en:"Own-store units sold"},thirdStoreUnits:{zh:"第三方店成交",en:"3rd-party store units sold"},resellerCount:{zh:"經銷商數",en:"Resellers"},resellerProd:{zh:"每經銷商每月件數",en:"Units per reseller·month"},resellerUnits:{zh:"經銷成交件數",en:"Reseller units sold"},insideHC:{zh:"內勤人數",en:"Inside sales HC"},insideProd:{zh:"每人每月續約件數",en:"Renewals per HC·month"},renewUnits:{zh:"續約成交件數",en:"Renewal units sold"}},w2=["prodLocal","prodOverseas","prodOwnSite","prodThirdSite","prodOwnStore","prodThirdStore","prodReseller","prodInside"],A5={prodLocal:{zh:"直接—本地",en:"Direct·Local"},prodOverseas:{zh:"直接—海外",en:"Direct·Overseas"},prodOwnSite:{zh:"官網",en:"Own site"},prodThirdSite:{zh:"第三方平台",en:"3rd party"},prodOwnStore:{zh:"自有店",en:"Own store"},prodThirdStore:{zh:"第三方店",en:"3rd store"},prodReseller:{zh:"經銷",en:"Reseller"},prodInside:{zh:"內勤",en:"Inside"}},M5=["resources","productivity","units"],R5={resources:{zh:"資源數",en:"Resources"},productivity:{zh:"產能",en:"Productivity"},units:{zh:"賣出件數",en:"Units sold"}},cg={direct:["#2563eb","#ea580c"],online:["#16a34a","#ca8a04"],retail:["#dc2626","#0d9488"],reseller:["#7c3aed"],inside:["#1d4ed8"]};function dg(e,t){const n=a=>Ya.map(r=>C5(e,`gtm.stream.${t}.${a}.${r}`));return{prodLocal:n("direct.local.unitsPerHC"),prodOverseas:n("direct.overseas.unitsPerHC"),prodOwnSite:n("online.ownUnitsPerMonth"),prodThirdSite:n("online.unitsPerChannel"),prodOwnStore:n("store.ownUnitsPerStore"),prodThirdStore:n("store.thirdPartyUnitsPerStore"),prodReseller:n("reseller.unitsPerReseller"),prodInside:n("insideSales.renewalsPerHC")}}function D5(e,t){const n=l=>Ya.map(c=>l[N5[c]]??0),a=(l,c,f)=>({key:l,ready:c,periods:f}),r={};for(const l of w2)r[l]=e[`gtm.stream.${t}.channelMix.${_5[l]}`]===!0;const i=a("ownSiteHC",!0,r.prodOwnSite?O5():ah());try{const l=e,c={};for(const v of Ui)c[v]=$o(v,td(v,l),l);const f=td(t,l),p=$C(t,l),y=S2(l,c),x=dg(e,t);return{ok:!0,productivity:x,total:n(f.total),deployed:r,channels:{direct:{resources:{roles:[a("localHC",!0,n(p.directLocalHC)),a("overseasHC",!0,n(p.directOverseasHC))]},productivity:{roles:[a("localProd",!0,x.prodLocal),a("overseasProd",!0,x.prodOverseas)]},units:{roles:[a("localUnits",!0,n(f.directLocal)),a("overseasUnits",!0,n(f.directOverseas))]}},online:{resources:{roles:[i,a("thirdChannels",!0,n(p.thirdSiteChannels))]},productivity:{roles:[a("ownSiteProd",!0,x.prodOwnSite),a("thirdSiteProd",!0,x.prodThirdSite)]},units:{roles:[a("ownSiteUnits",!0,n(f.bySub.ownSite)),a("thirdSiteUnits",!0,n(f.bySub["3rdSite"]))]}},retail:{resources:{roles:[a("ownStores",!0,n(p.ownStores)),a("thirdStores",!0,n(p.thirdStores))]},productivity:{roles:[a("ownStoreProd",!0,x.prodOwnStore),a("thirdStoreProd",!0,x.prodThirdStore)]},units:{roles:[a("ownStoreUnits",!0,n(f.bySub.ownStore)),a("thirdStoreUnits",!0,n(f.bySub["3rdStore"]))]}},reseller:{resources:{roles:[a("resellerCount",!0,n(p.resellerCount))]},productivity:{roles:[a("resellerProd",!0,x.prodReseller)]},units:{roles:[a("resellerUnits",!0,n(f.bySub.reseller))]}},inside:{resources:{roles:[a("insideHC",!0,n(y))]},productivity:{roles:[a("insideProd",!0,x.prodInside)]},units:{roles:[a("renewUnits",!0,n(c[t]))]}}}}}catch{const c=p=>({key:p,ready:!1,periods:ah()}),f=dg(e,t);return{ok:!1,productivity:f,total:ah(),deployed:r,channels:{direct:{resources:{roles:[c("localHC"),c("overseasHC")]},productivity:{roles:[a("localProd",!0,f.prodLocal),a("overseasProd",!0,f.prodOverseas)]},units:{roles:[c("localUnits"),c("overseasUnits")]}},online:{resources:{roles:[i,c("thirdChannels")]},productivity:{roles:[a("ownSiteProd",!0,f.prodOwnSite),a("thirdSiteProd",!0,f.prodThirdSite)]},units:{roles:[c("ownSiteUnits"),c("thirdSiteUnits")]}},retail:{resources:{roles:[c("ownStores"),c("thirdStores")]},productivity:{roles:[a("ownStoreProd",!0,f.prodOwnStore),a("thirdStoreProd",!0,f.prodThirdStore)]},units:{roles:[c("ownStoreUnits"),c("thirdStoreUnits")]}},reseller:{resources:{roles:[c("resellerCount")]},productivity:{roles:[a("resellerProd",!0,f.prodReseller)]},units:{roles:[c("resellerUnits")]}},inside:{resources:{roles:[c("insideHC")]},productivity:{roles:[a("insideProd",!0,f.prodInside)]},units:{roles:[c("renewUnits")]}}}}}}const ks=360,Us=210,yt={left:40,right:12,top:18,bottom:56},Bs=26,nd=e=>e.toFixed(2);function k5({computed:e,lang:t}){const n=e.total,a=Math.max(1,...n),r=c=>yt.top+(1-c/a)*(Us-yt.top-yt.bottom),i=(ks-yt.left-yt.right)/Ya.length,l=c=>yt.left+c*i+(i-Bs)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-total":!0,children:[s.jsx("div",{className:"gtm-net-chart-head",children:s.jsx("h4",{children:m(b.gtm.chartTotalSales,t)})}),e.ok?s.jsx("div",{className:"tir-chart","aria-label":m(b.gtm.chartTotalSales,t),children:s.jsxs("svg",{viewBox:`0 0 ${ks} ${Us}`,role:"img",children:[Ir(a).map((c,f)=>s.jsxs("g",{children:[s.jsx("line",{x1:yt.left,x2:ks-yt.right,y1:r(c),y2:r(c),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:yt.left-6,y:r(c)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:nd(c)})]},f)),Ya.map((c,f)=>{const p=n[f]??0;return s.jsxs("g",{"data-gtm-net-total-bar":c,children:[s.jsx("rect",{x:l(f),y:r(p),width:Bs,height:r(0)-r(p),fill:"#0f766e"}),s.jsx("text",{x:l(f)+Bs/2,y:r(p)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:nd(p)})]},c)}),Ya.map((c,f)=>s.jsx("text",{x:yt.left+f*i+i/2,y:Us-yt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:c.toUpperCase()},c))]})}):s.jsx("p",{className:"hint",children:m(b.gtm.netPending,t)})]})}function U5({computed:e,lang:t}){const[n,a]=H.useState("q1"),r=Ya.indexOf(n),i=w2.filter(x=>e.deployed[x]===!0),l=i.map(x=>{var v;return((v=e.productivity[x])==null?void 0:v[r])??0}),c=Math.max(1,...l),f=x=>yt.top+(1-x/c)*(Us-yt.top-yt.bottom),p=(ks-yt.left-yt.right)/Math.max(1,i.length),y=x=>yt.left+x*p+(p-Bs)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-productivity":!0,children:[s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:m(b.gtm.productivityHeading,t)}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":m(b.gtm.periodAria,t),children:Ya.map(x=>s.jsx("button",{type:"button","data-gtm-net-period-pill":x,className:n===x?"gtm-net-pill active":"gtm-net-pill","aria-pressed":n===x,onClick:()=>a(x),children:x.toUpperCase()},x))})]}),i.length===0?s.jsx("p",{className:"hint","data-gtm-net-prod-empty":!0,children:m(b.gtm.netProdEmpty,t)}):s.jsx("div",{className:"tir-chart","data-gtm-net-productivity-chart":!0,"aria-label":m(b.gtm.productivityHeading,t),children:s.jsxs("svg",{viewBox:`0 0 ${ks} ${Us}`,role:"img",children:[s.jsx("text",{x:yt.left,y:12,textAnchor:"start",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:m(b.gtm.netProdYAxis,t)}),Ir(c).map((x,v)=>s.jsxs("g",{children:[s.jsx("line",{x1:yt.left,x2:ks-yt.right,y1:f(x),y2:f(x),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:yt.left-6,y:f(x)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:nd(x)})]},v)),i.map((x,v)=>{const S=l[v]??0;return s.jsxs("g",{"data-gtm-net-prod-bar":x,children:[s.jsx("rect",{x:y(v),y:f(S),width:Bs,height:f(0)-f(S),fill:"#0284c7"}),s.jsx("text",{x:y(v)+Bs/2,y:f(S)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:nd(S)})]},x)}),i.map((x,v)=>s.jsx("text",{x:yt.left+v*p+p/2,y:Us-yt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:m(A5[x],t)},x))]})})]})}function B5({channelKey:e,title:t,channel:n,lang:a}){const[r,i]=H.useState("resources"),l=n[r],c=m(b.gtm.netPending,a),f=m(b.gtm.netYAxis,a),p=l.roles.map(x=>{var v,S;return{key:x.key,name:a==="en"?((v=ug[x.key])==null?void 0:v.en)??x.key:((S=ug[x.key])==null?void 0:S.zh)??x.key,ready:x.ready,periods:x.periods}}),y=s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:t}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":m(b.gtm.viewAria,a),children:M5.map(x=>s.jsx("button",{type:"button","data-gtm-net-view-pill":x,className:r===x?"gtm-net-pill active":"gtm-net-pill","aria-pressed":r===x,onClick:()=>i(x),children:m(R5[x],a)},x))})]});return s.jsx("section",{className:"gtm-net-chart-card","data-gtm-net-channel-card":e,children:s.jsx(no,{title:"",chartKey:"staff",attrs:{"data-gtm-chart-network":e},roles:p,colors:cg[e]??cg.direct,lang:a,header:y,pendingText:c,incompleteText:c,yAxisText:f})})}function H5({lang:e,values:t,stream:n}){const a=H.useMemo(()=>D5(t,n),[t,n]),r={direct:b.gtm.chartDirect,online:b.gtm.chartOnline,retail:b.gtm.chartRetail,reseller:b.gtm.chartReseller,inside:b.gtm.chartInside};return s.jsxs("div",{"data-gtm-net-charts":!0,children:[s.jsx(k5,{computed:a,lang:e}),s.jsx(U5,{computed:a,lang:e}),s.jsxs("div",{className:"gtm-net-charts-resources","data-gtm-net-resources":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:m(b.gtm.resourcesHeading,e)}),["direct","online","retail","reseller","inside"].map(i=>s.jsx(B5,{channelKey:i,title:e==="en"?r[i].en:r[i].zh,channel:a.channels[i],lang:e},i))]})]})}const Cm={"s2.01-channel-is-a-promise":"network","s2.02-capacity-not-demand":"network","s2.04-channel-discount":"network","s2.05-own-vs-third-party":"network","s2.07-store-rent-only-own":"network","s2.03-sales-ramp":"staffing","s2.08-flat-output-rising-headcount":"staffing","s2.06-marketing-floor":"marketing"},rh={network:"sales-network",staffing:"sales-staffing",marketing:"marketing-resources"};function L5(e){var n;const t=(n=Yi.find(a=>a.id==="gtm"))==null?void 0:n.items.find(a=>a.id===rh[e]);return(t==null?void 0:t.title)??{zh:rh[e],en:rh[e]}}function $5({planId:e,tab:t,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,streamCount:f,activeStream:p,onSelectStream:y,onChange:x}){const v=H.useMemo(()=>Pr.filter(N=>Cm[N.id]===t),[t]),S=H.useMemo(()=>{const N={};for(let R=1;R<=3;R+=1){const E=a[`product.stream.${String(R)}.name`];typeof E=="string"&&E.trim().length>0&&(N[R]=E)}return N},[a]),w=H.useMemo(()=>{const N=[];for(let R=1;R<=f;R+=1)N.push({index:R,complete:!0});return N},[f]);return s.jsxs(s.Fragment,{children:[t!=="staffing"&&s.jsx(p2,{streams:w,active:p,names:S,lang:n,onSelect:y}),s.jsxs("div",{className:"rs-layout rs-layout--pricing","data-rs-layout":!0,"data-gtm-layout":!0,"data-gtm-tab":t,children:[s.jsxs("div",{className:"wizard-form",children:[s.jsx("div",{className:"unit-slim rs-col-head","data-gtm-head":!0,children:s.jsx("h2",{children:m(L5(t),n)})}),s.jsxs(ki,{className:"wizard-card",children:[t==="network"&&s.jsx(q5,{planId:e,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,activeStream:p,onChange:x}),t==="staffing"&&s.jsx(P5,{planId:e,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,onChange:x}),t==="marketing"&&s.jsx(I5,{planId:e,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,onChange:x})]}),t==="network"&&s.jsx(Y5,{planId:e,filled:r,lang:n,onChange:x})]}),s.jsxs("div",{className:"rs-charts-col","data-gtm-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-gtm-charts-head":!0,children:m(b.tir.chartsHeading,n)}),s.jsxs(ki,{className:"wizard-card",children:[t==="network"&&s.jsx(H5,{lang:n,values:a,stream:p}),t==="staffing"&&s.jsx(E5,{lang:n,values:a}),t==="marketing"&&s.jsx(j5,{lang:n,values:a})]})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:m(b.tree.tutorialHeading,n)}),v.map(N=>s.jsx(V5,{unit:N,lang:n},N.id))]})]})]})}const ba=["q1","q2","q3","q4","y2","y3","y4","y5"];function fg({driver:e,value:t,lang:n,violations:a,onChange:r}){const l=`${H.useId()}-msg`,[c,f]=e.validRange??[void 0,void 0],p=a.filter(v=>v.driverId===e.id&&v.level==="error"),y=a.filter(v=>v.driverId===e.id&&v.level==="warning"),x=c!==void 0&&f!==void 0?`${m(b.form.range,n)}: ${Sr(c,e,n)} – ${Sr(f,e,n)}`:void 0;return s.jsxs("span",{"data-driver-id":e.id,className:["gtm-net-cell",p.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Lr,value:typeof t=="number"?t:"","aria-label":m(e.label,n),"aria-describedby":p.length>0||y.length>0?l:void 0,title:x,min:c,max:f,step:1,onChange:v=>r(e.id,v.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[p.map(v=>s.jsx("p",{className:"msg-error",children:m(v.message,n)},v.ruleId)),y.map(v=>s.jsx("p",{className:"msg-warning",children:m(v.message,n)},v.ruleId))]})]})}function q5({lang:e,values:t,violations:n,sessionDrivers:a,activeStream:r,onChange:i}){const{byId:l}=H.useMemo(()=>{const v=new Map;for(const S of a)v.set(S.id,S);return{byId:v}},[a]),c=H.useMemo(()=>xm.map(v=>l.get(`gtm.stream.${r}.channelMix.${v.slug}`)).filter(v=>v!==void 0),[l,r]),f=H.useMemo(()=>xm.filter(v=>t[`gtm.stream.${r}.channelMix.${v.slug}`]===!0),[t,r]),p=l.get("gtm.store.rentPerStorePerMonth"),y=H.useMemo(()=>f.map(v=>({def:v,rows:v.bases.map(S=>({base:S,drivers:ba.map(w=>l.get(`gtm.stream.${r}.${S}.${w}`)).filter(w=>w!==void 0)})).filter(S=>S.drivers.length>0)})).filter(v=>v.rows.length>0),[f,l,r]),x=v=>t[v.id]??(Array.isArray(v.default)?v.default[0]??0:v.default);return s.jsxs("div",{"data-gtm-network":!0,children:[s.jsxs("div",{"data-gtm-channel-mix":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:m(b.gtm.channelMixHeading,e)}),c.map(v=>s.jsxs("label",{className:"gtm-tick","data-driver-id":v.id,title:m(v.question,e),children:[s.jsx("span",{className:"gtm-tick-label",children:m(v.label,e)}),s.jsx("input",{type:"checkbox",checked:t[v.id]===!0,onChange:S=>i(v.id,S.currentTarget.checked)})]},v.id))]}),f.length===0&&s.jsx("p",{className:"hint","data-gtm-channel-empty":!0,children:m(b.gtm.channelMixEmpty,e)}),y.map(({def:v,rows:S})=>s.jsxs("div",{"data-gtm-channel-section":v.slug,children:[s.jsx("h4",{className:"gtm-section-heading",children:m(v.label,e)}),s.jsxs("div",{className:"gtm-net-scroll",children:[s.jsxs("div",{className:"gtm-net-row gtm-net-band","aria-hidden":"true","data-gtm-net-band":!0,children:[s.jsx("span",{}),s.jsx("span",{className:"gtm-net-group-y1",children:m(b.devteam.groupY1,e)})]}),s.jsxs("div",{className:"gtm-net-row gtm-net-head","data-gtm-net-head":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:m(v.label,e)}),ba.map(w=>s.jsx("span",{className:"gtm-net-colhead",children:w.toUpperCase()},w))]}),S.map(({base:w,drivers:N})=>s.jsxs("div",{className:"gtm-net-row","data-series-base":`gtm.stream.${r}.${w}`,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:m2(N,e)}),N.map(R=>s.jsx(fg,{driver:R,value:x(R),lang:e,violations:n,onChange:i},R.id))]},w))]}),v.slug==="storeOwn"&&p!==void 0&&s.jsxs("div",{className:"gtm-net-rentline","data-gtm-rent-section":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:m(b.gtm.networkRentHeading,e)}),s.jsx(fg,{driver:p,value:x(p),lang:e,violations:n,onChange:i})]})]},v.slug))]})}function ws({driver:e,value:t,lang:n,violations:a,onChange:r}){const i=(e==null?void 0:e.id)??"",l=a.filter(y=>y.driverId===i),[c,f]=(e==null?void 0:e.validRange)??[void 0,void 0],p=String(typeof t=="number"?t:t??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":i,children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Lr,value:p,"aria-label":e===void 0?i:m(e.label,n),min:c,max:f,step:1,onChange:y=>{const x=y.currentTarget.valueAsNumber;r(i,x)}}),l.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:l.map(y=>s.jsx("p",{className:y.level==="error"?"msg-error":"msg-warning",children:m(y.message,n)},y.ruleId))})]})}function Om({attrs:e,value:t,pending:n}){return n?s.jsx("span",{className:"devteam-sys-pending",...e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(t),...e,tabIndex:-1,"aria-hidden":"true"})}const ad=200,ih="gtm.network.strategyNote";function Y5({planId:e,filled:t,lang:n,onChange:a}){const r=String(t[ih]??""),i=J0(r);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:m(b.gtm.networkStrategyTitle,n)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:m(b.gtm.networkStrategyAsk,n)}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":ih,value:r,onChange:l=>a(ih,l.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:i>ad?"devteam-wordcount over":"devteam-wordcount",children:[i," / ",ad]})]}),s.jsx(F0,{planId:e,slot:"network",prefix:"gtm",lang:n})]})}function T2({planId:e,slot:t,strategyId:n,title:a,ask:r,filled:i,lang:l,onChange:c}){const f=String(i[n]??""),p=J0(f);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:a}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:r}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":n,value:f,onChange:y=>c(n,y.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:p>ad?"devteam-wordcount over":"devteam-wordcount",children:[p," / ",ad]})]}),s.jsx(F0,{planId:e,slot:t,prefix:"gtm",lang:l})]})}function P5({planId:e,lang:t,values:n,filled:a,violations:r,sessionDrivers:i,onChange:l}){const{byId:c}=H.useMemo(()=>{const v=new Map;for(const S of i)v.set(S.id,S);return{byId:v}},[i]),f=Ad(n),p=(v,S)=>{const w=n[`${v}.title`],N=c.get(`${v}.title`),R=t==="en"?S.roleEn:S.roleZh;return s.jsx("span",{className:"gtm-net-rowlabel gtm-staff-titlecell",children:s.jsx("input",{type:"text",className:"gtm-role-title-input","data-gtm-role-title":`${S.market}.${S.role}`,value:typeof w=="string"&&w!=="—"?w:"",placeholder:R,"aria-label":N?m(N.label,t):R,onChange:E=>l(`${v}.title`,E.currentTarget.value)})})},y=v=>{const S=Rs.filter(R=>R.market===v&&R.role!=="other1"&&R.role!=="other2"),w=v==="mainMarket"?b.gtm.salesSubtotalMain:b.gtm.salesSubtotalOverseas,N=v==="mainMarket"?f.mainTotal:f.overseasTotal;return s.jsxs("div",{"data-gtm-section":v,children:[s.jsx("h4",{className:"gtm-section-heading",children:m(v==="mainMarket"?b.gtm.staffingMarketMain:b.gtm.staffingMarketOverseas,t)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"gtm-staff-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:m(b.devteam.groupY1,t)})]}),s.jsxs("div",{className:"gtm-staff-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:m(b.gtm.colRole,t)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSalary,t)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSpan,t)}),ba.map(R=>s.jsx("span",{className:"devteam-colhead",children:R.toUpperCase()},R))]}),S.map(R=>{const E=`gtm.salesStaffing.${v}.${R.role}`,j=f.roles[Rs.indexOf(R)];return s.jsxs("div",{className:"gtm-staff-row","data-gtm-role":`${v}.${R.role}`,children:[p(E,R),s.jsx(ws,{driver:c.get(`${E}.salary`),value:n[`${E}.salary`],lang:t,violations:r,onChange:l}),R.spanRow!==void 0?s.jsx(ws,{driver:c.get(`${E}.spanOfControl`),value:n[`${E}.spanOfControl`],lang:t,violations:r,onChange:l}):s.jsx("span",{className:"devteam-cell","data-gtm-nospan":!0,children:"—"}),ba.map((M,_)=>s.jsx(Om,{attrs:{"data-gtm-hc":`${E}.headcount.${M}`},value:(j==null?void 0:j.periods[_])??0,pending:!f.ok},M))]},R.role)}),x(v,w,N)]})]},v)},x=(v,S,w)=>s.jsxs("div",{className:"gtm-staff-row","data-gtm-subtotal":v,children:[s.jsx("span",{className:"devteam-subtotal-label",children:m(S,t)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),ba.map((N,R)=>s.jsx(Om,{attrs:{"data-gtm-subtotal-cell":`${v}:${N}`},value:w[R]??0,pending:!f.ok},N))]});return s.jsxs("div",{"data-gtm-staffing":!0,children:[y("mainMarket"),y("overseas"),s.jsxs("div",{"data-gtm-section":"others",children:[s.jsx("h4",{className:"gtm-section-heading",children:m(b.gtm.staffingMarketOthers,t)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"gtm-staff-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:m(b.devteam.groupY1,t)})]}),s.jsxs("div",{className:"gtm-staff-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:m(b.gtm.colRole,t)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSalary,t)}),s.jsxs("span",{className:"devteam-colhead gtm-others-market-head",children:[s.jsx("span",{children:m(b.gtm.othersMarketCol,t)}),s.jsx("span",{className:"gtm-others-legend","data-gtm-others-legend":!0,children:m(b.gtm.othersMarketLegend,t)})]}),ba.map(v=>s.jsx("span",{className:"devteam-colhead",children:v.toUpperCase()},v))]}),["other1","other2"].map(v=>{const S=`gtm.salesStaffing.overseas.${v}`,w=Rs.find(E=>E.role===v),N=String(n[`${S}.market`]??"")==="local"?"local":"overseas",R=c.get(`${S}.market`);return s.jsxs("div",{className:"gtm-staff-row","data-gtm-role":`overseas.${v}`,children:[p(S,w),s.jsx(ws,{driver:c.get(`${S}.salary`),value:n[`${S}.salary`],lang:t,violations:r,onChange:l}),s.jsxs("span",{className:"gtm-others-market","data-gtm-others-market":v,role:"radiogroup","aria-label":R?m(R.label,t):"",children:[s.jsxs("label",{className:"gtm-others-choice",children:[s.jsx("input",{type:"radio",name:`${S}.market`,value:"local","data-gtm-others-choice":`${v}:local`,checked:N==="local","aria-label":m(b.gtm.othersLocal,t),onChange:()=>l(`${S}.market`,"local")}),s.jsx("span",{"aria-hidden":"true",children:"L"})]}),s.jsxs("label",{className:"gtm-others-choice",children:[s.jsx("input",{type:"radio",name:`${S}.market`,value:"overseas","data-gtm-others-choice":`${v}:overseas`,checked:N==="overseas","aria-label":m(b.gtm.othersOverseas,t),onChange:()=>l(`${S}.market`,"overseas")}),s.jsx("span",{"aria-hidden":"true",children:"O"})]})]}),ba.map(E=>s.jsx(ws,{driver:c.get(`${S}.headcount.${E}`),value:n[`${S}.headcount.${E}`],lang:t,violations:r,onChange:l},E))]},v)}),x("total",b.gtm.salesSubtotalTotal,f.salesTotal)]})]}),s.jsx("p",{className:"hint","data-gtm-derived-hint":!0,children:m(b.gtm.staffingDerivedHint,t)}),s.jsx(T2,{planId:e,slot:"staffing",strategyId:"gtm.salesStaffing.strategyNote",title:m(b.gtm.staffingStrategyTitle,t),ask:m(b.gtm.staffingStrategyAsk,t),filled:a,lang:t,onChange:l})]})}function I5({planId:e,lang:t,values:n,filled:a,violations:r,sessionDrivers:i,onChange:l}){const{byId:c,budgetRows:f}=H.useMemo(()=>{const y=new Map;for(const S of i)y.set(S.id,S);const v=wo((S=>S.map(w=>y.get(w)).filter(w=>w!==void 0))(["gtm.marketing.budget.method","gtm.marketing.budget.floor","gtm.marketing.budget.pctOfRevenue","gtm.marketing.budget.manual.1"]),i);return{byId:y,budgetRows:v}},[i]),p=Ad(n);return s.jsxs("div",{"data-gtm-marketing":!0,children:[s.jsxs("div",{"data-gtm-section":"marketingStaff",children:[s.jsx("h4",{className:"gtm-section-heading",children:m(b.gtm.marketingStaffHeading,t)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:m(b.devteam.groupY1,t)})]}),s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:m(b.gtm.colRole,t)}),s.jsx("span",{className:"devteam-colhead",children:m(b.devteam.colSalary,t)}),ba.map(y=>s.jsx("span",{className:"devteam-colhead",children:y.toUpperCase()},y))]}),jd.map(y=>{const x=`gtm.marketing.staff.${y.role}`;return s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-role":x,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:t==="en"?y.roleEn:y.roleZh}),s.jsx(ws,{driver:c.get(`${x}.salary`),value:n[`${x}.salary`],lang:t,violations:r,onChange:l}),ba.map(v=>s.jsx(ws,{driver:c.get(`${x}.headcount.${v}`),value:n[`${x}.headcount.${v}`],lang:t,violations:r,onChange:l},v))]},y.role)}),s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-marketing-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:m(b.gtm.marketingSubtotal,t)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),ba.map((y,x)=>s.jsx(Om,{attrs:{"data-gtm-subtotal-cell":y},value:p.marketingTotal[x]??0,pending:!p.ok},y))]})]})]}),s.jsxs("div",{"data-gtm-section":"marketingBudget",children:[s.jsx("h4",{className:"gtm-section-heading",children:m(b.gtm.marketingBudgetHeading,t)}),s.jsx(G5,{rows:f,values:n,filled:a,lang:t,violations:r,onChange:l})]}),s.jsx(T2,{planId:e,slot:"marketing",strategyId:"gtm.marketing.strategyNote",title:m(b.gtm.marketingStrategyTitle,t),ask:m(b.gtm.marketingStrategyAsk,t),filled:a,lang:t,onChange:l})]})}const oi="gtm.marketing.budget.method",K5="gtm.marketing.budget.manual";function G5({rows:e,values:t,filled:n,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const w of e)w.kind==="single"?l.set(w.driver.id,w.driver):w.series.base===K5&&(c=w.series);const f=l.get(oi),p=l.get("gtm.marketing.budget.pctOfRevenue"),y=l.get("gtm.marketing.budget.floor"),x=String(t[oi]??"N")!=="Y",v=r.filter(w=>w.driverId===oi&&w.level==="error"),S=r.filter(w=>w.driverId===oi&&w.level==="warning");return s.jsxs("div",{"data-gtm-budget-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":oi,"data-gtm-budget-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:m(f.label,a)})}),s.jsx("p",{className:"field-question",children:m(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":m(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"system",checked:x,onChange:()=>i(oi,"N")}),s.jsx("span",{children:m(b.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"manual",checked:!x,onChange:()=>i(oi,"Y")}),s.jsx("span",{children:m(b.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[v.map(w=>s.jsx("p",{className:"msg-error",children:m(w.message,a)},w.ruleId)),S.map(w=>s.jsx("p",{className:"msg-warning",children:m(w.message,a)},w.ruleId))]})]}),x?s.jsxs(s.Fragment,{children:[p!==void 0&&s.jsx(So,{driver:p,value:t[p.id]??p.default,lang:a,violations:r.filter(w=>w.driverId===p.id),onChange:w=>i(p.id,w),noSlider:!0}),y!==void 0&&s.jsx(So,{driver:y,value:t[y.id]??y.default,lang:a,violations:r.filter(w=>w.driverId===y.id),onChange:w=>i(y.id,w),noSlider:!0})]}):c!==void 0&&s.jsx(K0,{series:c,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:m(b.gtm.budgetHeading,a)})]})}function V5({unit:e,lang:t}){return s.jsx(ki,{className:"wizard-card gtm-guide",children:s.jsxs("div",{"data-gtm-guide":!0,"data-gtm-guide-unit":e.id,children:[s.jsx("h4",{children:m(e.title,t)}),s.jsxs("p",{className:"hint",children:[e.runtimeMinutes," ",m(b.unit.runtime,t)]}),s.jsx("p",{children:m(e.learningOutcome,t)})]})})}function Q5(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function Z5({topicId:e,lang:t}){const[n,a]=H.useState(null);H.useEffect(()=>{let i=!1;const l=[];return(async()=>{const c=await Js(fc(e));let f=aN[e][t];if(c!==void 0)try{const v=JSON.parse(c),S=t==="zh"?v.zh:v.en;typeof S=="string"&&S.length>0&&(f=S)}catch{}const p={guide:f},y=await dn(cc(e));if((y==null?void 0:y.blob)!==void 0){const v=Q5(y.blob);v!==""&&l.push(v),p.doc={href:v}}else if((y==null?void 0:y.url)!==void 0)y.url!==""&&(p.doc={href:y.url});else{const v=Em[e];v!==void 0&&(p.doc={href:v})}const x=await dn(dc(e));if(x!==void 0&&(p.video=x),!i)a(p);else for(const v of l)URL.revokeObjectURL(v)})(),()=>{i=!0}},[e,t]);const r=o2[e];return s.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":n!==null,children:[s.jsx("h3",{children:m(r,t)}),s.jsxs("div",{"data-topic-guide":!0,children:[s.jsx("p",{className:"tutorial-label",children:m(b.tutorial.guideHeading,t)}),s.jsx("p",{className:"tutorial-guide-text",children:(n==null?void 0:n.guide)??""})]}),(n==null?void 0:n.doc)!==void 0&&s.jsxs("div",{"data-topic-doc-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:m(b.tutorial.docHeading,t)}),s.jsx("a",{"data-topic-doc":!0,href:n.doc.href,target:"_blank",rel:"noreferrer",children:m(b.tutorial.openDoc,t)})]}),(n==null?void 0:n.video)!==void 0&&s.jsxs("div",{"data-topic-video-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:m(b.tutorial.videoHeading,t)}),s.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>Cd(n.video),children:m(b.tutorial.playVideo,t)})]})]})}const z2=[1,2,3],X5={1:b.sessions.s1,2:b.sessions.s2,3:b.sessions.s3};function F5({current:e,lang:t,blocked:n,onGo:a}){const r=n.has(e);return s.jsxs("nav",{className:"session-nav","aria-label":m(b.a11y.mainNav,t),children:[s.jsx("ol",{className:"session-list",children:z2.map(i=>s.jsx("li",{children:s.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",n.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[m(X5[i],t),n.has(i)&&s.jsxs("span",{className:"session-flag",children:[" · ",m(b.nav.blocked,t)]})]})},i))}),s.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?m(b.nav.blocked,t):""})]})}const hg=new Map;function W5(e){const t=hg.get(e.test);if(t!==void 0)return t;const n=new Function("value","plan",`return (${e.test});`);return hg.set(e.test,n),n}function J5(e,t,n,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let l;try{l=W5(i)(t,n)}catch(c){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${c instanceof Error?c.message:String(c)}`,en:`Validation rule ${i.id} could not run: ${c instanceof Error?c.message:String(c)}`}});continue}l===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function e4(e,t,n){const a=[];for(const r of e)a.push(...J5(r,t[r],t,n.get(r)));return a}function t4(e){return e.some(t=>t.level==="error")}const mg={1:"product",2:"gtm",3:"operation"},n4=new Set(["s1.08-rd-investment","s1.09-team-and-span","s1.10-service-cost-to-serve"]),qu="s1.08-rd-investment",a4="s1.09-team-and-span",pg="s1.10-service-cost-to-serve",r4=new Set(["s3.02-span-of-control"]),i4={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"},"s3.02-span-of-control":{zh:"支援服務對你生意的角色",en:"The Role of Support & Service to Your Business"}};function vg(e){const t=new Set;for(const n of Yi)for(const a of n.items)if(a.lessons.includes(e))for(const r of a.lessons)t.add(r);return[...t]}function yg({tabs:e,activeUnitId:t,lang:n,onPick:a}){return e.length<2?null:s.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var c;const i=i4[r]??((c=Pr.find(f=>f.id===r))==null?void 0:c.title)??{zh:r,en:r},l=r4.has(r)&&r!==t;return s.jsx("button",{type:"button",className:l?"unit-tab unit-tab--reserved":"unit-tab","data-unit-tab":r,"aria-current":r===t?"true":void 0,"aria-disabled":l?"true":void 0,onClick:l?void 0:()=>a(r),children:m(i,n)},r)})})}const s4=(()=>{var n;const e={1:"product",2:"gtm",3:"operation"},t={};for(const a of z2){const r=Yi.find(c=>c.id===e[a]),i=(n=r==null?void 0:r.items[0])==null?void 0:n.lessons[0],l=i!==void 0?Y0(i):void 0;t[a]=(l==null?void 0:l.unitIndex)??0}return t})(),l4={zh:"回選單",en:"Back to menu"};function Yu(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function sh(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function o4({planId:e,initialProgress:t={},initialSession:n=1,initialUnit:a=0,onExit:r,onJump:i,lang:l="zh",onLangChange:c=()=>{},onLogout:f,planInfo:p,companyName:y,userName:x,onSave:v,onSaveAs:S}){const[w,N]=H.useState(n),[R,E]=H.useState(t),[j,M]=H.useState(!1),[_,q]=H.useState(()=>{const ve=pc(n).length;return ve===0?0:Math.min(Math.max(a,0),ve-1)}),G=GN(e),F=d2(e),[ee,me]=H.useState(1),ce=Math.min(ee,F.bundling.streamCount),[Ze,it]=H.useState(1),pt=Math.min(Ze,F.bundling.streamCount),et=H.useMemo(()=>{var ve;return((ve=P0(Yi,{progress:R,values:G.values}).sections.find(Ne=>Ne.section.id===mg[w]))==null?void 0:ve.rows)??[]},[R,G.values,w]),Me=H.useMemo(()=>({...tj(),...G.values}),[G.values]),ne=H.useMemo(()=>pc(w),[w]),he=H.useMemo(()=>Oy(w),[w]),{rowsFor:W,memberIds:de,advanced:K}=H.useMemo(()=>{const ve=new Map;for(const Ot of he)ve.set(Ot.id,Ot);const Ne=new Set,Yt=new Map;for(const Ot of ne){const Jn=[];for(const ze of Ot.drivers){const kt=ve.get(ze);kt!==void 0&&(Jn.some(Pt=>Pt.id===ze)||Jn.push(kt))}const P=Iy[Ot.id];if(P!==void 0)for(const ze of he)ze.id.startsWith(P)&&!Jn.some(kt=>kt.id===ze.id)&&Jn.push(ze);const se=wo(Jn,he);Yt.set(Ot.id,se);for(const ze of se){const kt=ze.kind==="series"?ze.series.drivers:[ze.driver];for(const Pt of kt)Ne.add(Pt.id)}}return{rowsFor:Yt,memberIds:[...Ne],advanced:oC(w,he,new Set([...Ne,...he.filter(Ot=>kN(Ot.id)).map(Ot=>Ot.id)]))}},[ne,he,w]),re=H.useMemo(()=>kC(F.bundling),[F.bundling]),be=H.useMemo(()=>{const ve=G.values,Ne=se=>{const ze=ve[se];return ze===void 0||ze===""},Yt=new Set,Ot=Oy(1),Jn=new Map(Ot.map(se=>[se.id,se]));for(const se of pc(1)){const ze=new Set(se.drivers),kt=new Set(se.drivers),Pt=se.drivers.map(sn=>Jn.get(sn)).filter(sn=>sn!==void 0);for(const sn of wo(Pt,Ot)){const Ja=sn.kind==="series"?sn.series.drivers:[sn.driver];for(const Gr of Ja)ze.has(Gr.id)||kt.add(Gr.id)}for(const sn of kt)Yt.add(sn)}for(const se of re)Yt.add(se);const P={};for(const se of Yt){const ze=/^product\.stream\.([123])\./.exec(se);ze!==null&&Ne(se)&&(P[Number(ze[1])]=!0)}return P},[G.values,re]),Ie=H.useMemo(()=>{const ve=new Map;for(const Ne of he)ve.set(Ne.id,Ne.sanityRules);return ve},[he]),qe=H.useMemo(()=>e4([...new Set([...de,...K.map(ve=>ve.id),...re])],Me,Ie),[de,K,re,Me,Ie]),tt=H.useMemo(()=>t4(qe)?new Set([w]):new Set,[qe,w]),qt=H.useMemo(()=>({values:Me}),[Me]),dt=I0(qt),rn=H.useRef(w);H.useEffect(()=>{rn.current!==w&&(rn.current=w,q(s4[w]??0))},[w]);const ae=ne[_],zt=(ae!==void 0?W.get(ae.id):void 0)??[],En=(()=>{const ve=ae!==void 0?R[ae.id]??"todo":"todo";return ve in lh?ve:"todo"})(),{dirty:pe,save:ye}=G;H.useEffect(()=>{pe&&ye().catch(()=>{})},[pe,ye]);const ke=G.flushPending;H.useEffect(()=>()=>{ke()},[ke]);const te=H.useCallback(ve=>{(async()=>{try{await G.save()}catch{}ve()})()},[G]),De=H.useCallback(ve=>{E(Ne=>{const Yt={...Ne,...ve};return q0(e,{tutorialProgress:Yt}),Yt})},[e]),ft=H.useCallback((ve,Ne)=>De({[ve]:Ne}),[De]),Ct=H.useMemo(()=>({lessonsFor(ve){const Ne=new Set;for(const Yt of ve)for(const Ot of Fj(Yt))Ne.add(Ot);return Pr.filter(Yt=>Ne.has(Yt.id))},progress:R,onMark:ft}),[R,ft]),xe=H.useCallback(ve=>{M(!1),N(ve),De({[mj]:String(ve)})},[De]),Kr=H.useCallback(ve=>{const Ne=Y0(ve);Ne!==void 0&&(i??(()=>{}))(Ne)},[i]),Wa=ae!==void 0&&(ae.id===ma||ae.id===ka||ae.id in Iy),mn=ae!==void 0&&n4.has(ae.id),Ye=w===2&&ae!==void 0&&Cm[ae.id]!==void 0,Ln=Wa&&ae!==void 0?rN[ae.id]??[]:[];return s.jsxs("div",{className:Wa||Ye?"shell shell--full":"shell",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("span",{className:"shell-brand",children:m(b.brand,l)}),s.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:m(b.home.designedBy,l)}),s.jsx(Ho,{companyName:y,userName:x})]}),s.jsx("span",{className:"header-spacer"}),r!==void 0&&s.jsx(Di,{onClick:r,children:m(l4,l)}),p!==void 0&&s.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:s.jsx(AN,{lang:l,name:p.name,version:p.version,compact:!0,completion:{preparedByName:p.preparedByName,preparedByTitle:p.preparedByTitle},onSave:v!==void 0?ve=>te(()=>v(ve)):void 0,onSaveAs:S!==void 0?ve=>te(()=>S(ve)):void 0,saveError:G.error??F.error??null,lastSavedAt:G.lastSavedAt,filledCount:Object.keys(G.values).length})}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[m(b.language,l),s.jsxs("select",{id:"wizard-lang",value:l,onChange:ve=>c(ve.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-wizard-logout":!0,onClick:f,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:m(b.home.logout,l)})]}),p!==void 0&&s.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[p.name,p.version!==void 0?` · v${p.version}`:""]}),s.jsx(F5,{current:w,lang:l,blocked:tt,onGo:xe}),et.length>0&&s.jsx(ON,{sectionId:mg[w],rows:et,current:{session:w,unitIndex:_},lang:l,onJump:i??(()=>{})}),s.jsxs("main",{className:"shell-main wizard-main",children:[j?s.jsx(d4,{lang:l,projection:dt,onRestart:()=>xe(1)}):Ye?s.jsx($5,{planId:e,tab:Cm[ae.id]??"network",lang:l,values:Me,filled:G.values,violations:qe,teaching:Ct,sessionDrivers:he,streamCount:F.bundling.streamCount,activeStream:pt,onSelectStream:it,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):Wa?s.jsxs(s.Fragment,{children:[ae!==void 0&&s.jsx(yg,{tabs:vg(ae.id),activeUnitId:ae.id,lang:l,onPick:Kr}),s.jsxs("div",{className:(ae==null?void 0:ae.id)===ma?"rs-layout rs-layout--tree":(ae==null?void 0:ae.id)===ka||mn?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:m(ae.title,l)}),ae.id===ma||ae.id===ka||ae.id===qu?s.jsx(u4,{unitId:ae.id,lang:l,...ae.id===qu?{label:b.tir.lessonRnD}:{}}):s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",m(b.unit.runtime,l)," ·"," ",m(lh[En],l)]})]}),s.jsxs(ki,{className:"wizard-card",children:[(ae==null?void 0:ae.id)===qu?s.jsx(mC,{rows:zt,values:Me,filled:G.values,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):(ae==null?void 0:ae.id)===a4?s.jsx(sg,{planId:e,rows:zt,values:Me,filled:G.values,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):(ae==null?void 0:ae.id)===pg?s.jsx(sg,{group:rg,planId:e,rows:zt,values:Me,filled:G.values,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)}):(ae==null?void 0:ae.id)===ka?s.jsx(_C,{planId:e,lang:l,values:Me,filled:G.values,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne),bundlingState:F,activeStream:ce,onSelectStream:me,sessionDrivers:he,unfilledStreams:be}):(ae==null?void 0:ae.id)===ma?s.jsx(cC,{planId:e,lang:l,values:Me,onChange:(ve,Ne)=>G.setValue(ve,Ne),bundlingState:F,unfilledStreams:be}):s.jsx(mi,{rows:zt,values:Me,filled:G.values,lang:l,violations:qe,teaching:Ct,onChange:(ve,Ne)=>G.setValue(ve,Ne)}),zt.length===0&&(ae==null?void 0:ae.id)!==ma&&(ae==null?void 0:ae.id)!==ka&&s.jsx("p",{className:"hint",children:m(b.form.noUnitDrivers,l)})]}),s.jsx(Vy,{drivers:K,values:Me,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)})]}),(ae==null?void 0:ae.id)===ma&&s.jsx(gC,{bundling:F.bundling,values:Me,lang:l}),(ae==null?void 0:ae.id)===ka&&s.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:m(b.pricing.chartsHeading,l)}),s.jsx(DC,{lang:l,values:Me,filled:G.values,bundling:F.bundling,sessionDrivers:he,activeStream:ce})]}),mn&&s.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:m(b.tir.chartsHeading,l)}),(ae==null?void 0:ae.id)===qu?s.jsx(BC,{lang:l,values:Me,filled:G.values,projection:dt}):s.jsx(c5,{lang:l,values:Me,group:(ae==null?void 0:ae.id)===pg?rg:void 0})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((ae==null?void 0:ae.id)===ma||(ae==null?void 0:ae.id)===ka||mn)&&s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:m(b.tree.tutorialHeading,l)}),Ln.map(ve=>s.jsx(Z5,{topicId:ve,lang:l},ve)),ae!==void 0&&!mn&&ae.id!==ma&&ae.id!==ka&&s.jsx(To,{lang:l,projection:dt})]})]})]}):s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsx(yg,{tabs:vg(ae.id),activeUnitId:ae.id,lang:l,onPick:Kr}),ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:m(ae.title,l)}),s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",m(b.unit.runtime,l)," ·"," ",m(lh[En],l)]})]}),s.jsxs(ki,{className:"wizard-card",children:[s.jsx(mi,{rows:zt,values:Me,filled:G.values,lang:l,violations:qe,teaching:Ct,onChange:(ve,Ne)=>G.setValue(ve,Ne)}),zt.length===0&&(ae==null?void 0:ae.id)!==ma&&(ae==null?void 0:ae.id)!==ka&&s.jsx("p",{className:"hint",children:m(b.form.noUnitDrivers,l)})]}),s.jsx(Vy,{drivers:K,values:Me,lang:l,violations:qe,onChange:(ve,Ne)=>G.setValue(ve,Ne)})]}),s.jsx("aside",{className:"wizard-summary","aria-label":m(b.a11y.summaryRegion,l),children:!Wa&&!Ye&&s.jsx(To,{lang:l,projection:dt})})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:m(b.localFirst,l)})})]})}const lh={todo:b.unit.todo,read:b.unit.read,done:b.unit.done};function u4({unitId:e,lang:t,label:n}){const[a,r]=H.useState(void 0);return H.useEffect(()=>{let i=!1;return(async()=>{const l=await dn(Bl(e));i||r(c=>(c==null?void 0:c.url)===(l==null?void 0:l.url)&&(c==null?void 0:c.blob)===(l==null?void 0:l.blob)?c:l)})(),()=>{i=!0}}),s.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&Cd(a)},style:{fontSize:12,padding:"2px 10px"},children:m(n??b.unit.lessonVideo,t)})}function To({lang:e,projection:t}){const{result:n,loading:a,error:r}=t;return s.jsxs(ki,{className:"summary-card",children:[s.jsx("h2",{children:m(b.summary.title,e)}),r!==null&&s.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[m(b.summary.error,e),": ",r]}),r===null&&n===null&&a&&s.jsx("p",{role:"status","aria-live":"polite",children:m(b.summary.computing,e)}),r===null&&n===null&&!a&&s.jsx("p",{role:"status","aria-live":"polite",children:m(b.summary.waiting,e)}),n!==null&&s.jsx(c4,{lang:e,result:n})]})}function c4({lang:e,result:t}){const n=Math.min(...t.annual.cumCashflow),a=t.metrics.runwayMonths,r=[{label:m(b.summary.revenue,e),value:Yu(t.annual.revenue[0]??0,e)},{label:m(b.summary.grossProfit,e),value:Yu(t.annual.grossProfit[0]??0,e)},{label:m(b.summary.ebitda,e),value:Yu(t.annual.ebitda[0]??0,e)},{label:m(b.summary.cashTrough,e),value:Yu(n,e)},{label:m(b.summary.runway,e),value:a>0?m(b.summary.months,e).replace("{n}",String(a)):m(b.summary.never,e)}];return s.jsx("dl",{className:"summary-rows",children:r.map(i=>s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:i.label}),s.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function d4({lang:e,projection:t,onRestart:n}){const a="finish-title",r=t.result;return s.jsxs(ki,{labelledBy:a,className:"wizard-card finish-card",children:[s.jsx("h2",{id:a,children:m(b.finish.title,e)}),s.jsx("p",{children:m(b.finish.lede,e)}),r!==null&&s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:m(b.summary.year,e)}),s.jsx("th",{scope:"col",children:m(b.summary.revenue,e)}),s.jsx("th",{scope:"col",children:m(b.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:m(b.summary.ebitda,e)})]})}),s.jsx("tbody",{children:r.annual.revenue.map((i,l)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(b.summary.yearN,e).replace("{n}",String(l+1))}),s.jsx("td",{className:"tabular",children:sh(r.annual.revenue[l]??0,e)}),s.jsx("td",{className:"tabular",children:sh(r.annual.grossProfit[l]??0,e)}),s.jsx("td",{className:"tabular",children:sh(r.annual.ebitda[l]??0,e)})]},l))})]})}),s.jsx("h3",{children:m(b.finish.nextSteps,e)}),s.jsxs("ul",{children:[s.jsx("li",{children:m(b.finish.step1,e)}),s.jsx("li",{children:m(b.finish.step2,e)}),s.jsx("li",{children:m(b.finish.step3,e)})]}),s.jsx(Di,{disabled:!0,hint:m(b.finish.exportPlaceholder,e),children:m(b.finish.exportPlaceholder,e)}),s.jsx(Di,{onClick:n,children:m(b.finish.restart,e)})]})}function ss(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function vi(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function f4({values:e,lang:t,onBack:n,onLogout:a,companyName:r,userName:i}){const l=I0({values:e}),c=l.result;return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:m(b.tools.simulation,t)}),s.jsx(Ho,{companyName:r,userName:i})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(Di,{onClick:n,children:m(b.home.backToMenu,t)}),a&&s.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:m(b.home.logout,t)})]}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:m(b.simulation.hint,t)}),s.jsx(To,{lang:t,projection:l}),l.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[m(b.summary.error,t),": ",l.error]}),s.jsx("h2",{style:{marginTop:20},children:m(b.simulation.tableHeading,t)}),c!==null&&s.jsx(E2,{lang:t,result:c}),c===null&&s.jsx("p",{role:"status","aria-live":"polite",children:l.loading?m(b.summary.computing,t):m(b.summary.waiting,t)}),s.jsx("h2",{style:{marginTop:20},children:m(b.simulation.curves,t)}),c!==null&&s.jsx(j2,{lang:t,result:c})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:m(b.home.footer,t)})})]})}function E2({lang:e,result:t}){const n=a=>t.annual.cumCashflow[a]??0;return s.jsxs("div",{className:"wide-scroll",children:[s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:m(b.summary.year,e)}),s.jsx("th",{scope:"col",children:m(b.summary.revenue,e)}),s.jsx("th",{scope:"col",children:m(b.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:m(b.summary.ebitda,e)}),s.jsx("th",{scope:"col",children:m(b.simulation.cumCash,e)})]})}),s.jsx("tbody",{children:t.annual.revenue.map((a,r)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(b.summary.yearN,e).replace("{n}",String(r+1))}),s.jsx("td",{className:"tabular",children:vi(t.annual.revenue[r]??0,e)}),s.jsx("td",{className:"tabular",children:vi(t.annual.grossProfit[r]??0,e)}),s.jsx("td",{className:"tabular",children:vi(t.annual.ebitda[r]??0,e)}),s.jsx("td",{className:"tabular",children:vi(n(r),e)})]},r))})]}),s.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[m(b.summary.cashTrough,e),"：",ss(Math.min(...t.annual.cumCashflow),e)]})]})}function j2({lang:e,result:t}){const n=[{label:m(b.summary.revenue,e),color:"#4f46e5",points:[...t.annual.revenue]},{label:m(b.summary.grossProfit,e),color:"#0f766e",points:[...t.annual.grossProfit]},{label:m(b.summary.ebitda,e),color:"#b45309",points:[...t.annual.ebitda]},{label:m(b.simulation.cumCash,e),color:"#dc2626",points:[...t.annual.cumCashflow]}],a=480,r=120,i=8,l=n.flatMap(v=>v.points),c=Math.min(...l),p=Math.max(...l)-c||1,y=(v,S)=>i+v/Math.max(1,S-1)*(a-2*i),x=v=>r-i-(v-c)/p*(r-2*i);return s.jsxs("div",{"data-curve-chart":!0,children:[s.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:n.map(v=>s.jsx("polyline",{points:v.points.map((S,w)=>`${y(w,v.points.length)},${x(S)}`).join(" "),fill:"none",stroke:v.color,strokeWidth:2},v.label))}),s.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:n.map(v=>s.jsx("span",{style:{color:v.color},children:v.label},v.label))})]})}const Pu=["l1","l2","l3"],gg=[{slot:"dev",id:"product.dev.strategyNote"},{slot:"support",id:"product.support.strategyNote"},{slot:"network",id:"gtm.network.strategyNote"},{slot:"staffing",id:"gtm.salesStaffing.strategyNote"},{slot:"marketing",id:"gtm.marketing.strategyNote"}];function h4({plan:e,lang:t,companyName:n,userName:a}){const[r,i]=H.useState({});H.useEffect(()=>{let p=!0;const y=x=>typeof URL.createObjectURL=="function"?URL.createObjectURL(x):"";for(const{slot:x}of gg)Zx(e.id,x).then(v=>{!p||(v==null?void 0:v.blob)===void 0||v.name===void 0||i(S=>({...S,[x]:{name:v.name??"",url:y(v.blob)}}))});return()=>{p=!1}},[e.id]);const l=e.company?e.company:n,c=e.owner?e.owner:a,f=e.savedAt??e.updatedAt;return s.jsxs("section",{"data-bp-strategy":!0,style:{marginTop:12},children:[s.jsx("p",{className:"hint",children:m(b.gtm.bpHint,t)}),s.jsxs("section",{"data-bp-strategy-identity":!0,children:[s.jsx("h2",{children:m(b.reporting.infoHeading,t)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reporting.planName,t)}),s.jsxs("dd",{children:[e.name,e.version!==void 0&&e.version!==""?s.jsxs(s.Fragment,{children:[" ","— ",m(b.version.label,t)," ",e.version,e.versionNote!==void 0&&e.versionNote!==""?`（${e.versionNote}）`:""]}):null]})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reporting.company,t)}),s.jsx("dd",{children:l??m(b.reporting.notFilled,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.startup.name,t)}),s.jsx("dd",{children:c??m(b.reporting.notFilled,t)})]}),e.preparedByName?s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.gtm.bpPreparedBy,t)}),s.jsx("dd",{children:e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName})]}):null,f?s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.gtm.bpSavedAt,t)}),s.jsx("dd",{children:new Date(f).toLocaleString()})]}):null]})]}),gg.map(({slot:p,id:y})=>{const x=Uo.find(w=>w.id===y),v=e.values[y],S=r[p];return s.jsxs("section",{"data-bp-strategy-item":p,style:{marginTop:16},children:[s.jsx("h3",{children:x!==void 0?m(x.label,t):y}),typeof v=="string"&&v!==""&&v!=="—"?s.jsx("p",{"data-bp-strategy-note":p,style:{whiteSpace:"pre-wrap"},children:v}):s.jsx("p",{"data-bp-strategy-empty":!0,className:"hint",children:m(b.gtm.bpUnfilled,t)}),S!==void 0?s.jsx("p",{children:s.jsx("a",{"data-bp-strategy-file-link":!0,href:S.url,download:S.name,children:S.name})}):s.jsx("p",{className:"hint","data-bp-strategy-file-empty":!0,children:m(b.gtm.fileEmpty,t)})]},p)})]})}function m4({plan:e,lang:t,onBack:n,section:a,onLogout:r,companyName:i,userName:l}){const c=P0(Yi,{progress:e.tutorialProgress,values:e.values}),f=I0({values:e.values}),p=Uo.filter(w=>e.values[w.id]!==void 0),y=f.result,x=a===void 0,v=m(a===void 0?b.tools.reporting:b.reports[a],t),S=s.jsx("p",{role:"status","aria-live":"polite",children:f.loading?m(b.summary.computing,t):m(b.summary.waiting,t)});return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:v}),s.jsx(Ho,{companyName:i,userName:l})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(Di,{onClick:n,children:m(b.home.backToMenu,t)}),r&&s.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:m(b.home.logout,t)})]}),x&&s.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[s.jsx("h2",{children:m(b.reporting.infoHeading,t)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reporting.planName,t)}),s.jsx("dd",{children:e.name!==""?e.name:m(b.reporting.notFilled,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reporting.company,t)}),s.jsx("dd",{children:e.company?e.company:m(b.reporting.notFilled,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reporting.preparedBy,t)}),s.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:m(b.reporting.notFilled,t)})]}),e.version!==void 0&&s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.version.label,t)}),s.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[s.jsx(To,{lang:t,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[m(b.summary.error,t),": ",f.error]})]}),(x||a==="kpi")&&s.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[s.jsx("h2",{children:m(b.reporting.progressHeading,t)}),s.jsxs("p",{children:[m(b.home.totalProgress,t)," ",s.jsxs("strong",{children:[c.overallDone," / ",c.overallTotal]}),"（",c.overallPct,"%）"]})]}),x&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[s.jsx("h2",{children:m(b.reporting.figuresHeading,t)}),s.jsx(To,{lang:t,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[m(b.summary.error,t),": ",f.error]})]}),a==="projection"&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{style:{marginTop:20},children:m(b.simulation.tableHeading,t)}),y!==null?s.jsx(E2,{lang:t,result:y}):S,s.jsx("h2",{style:{marginTop:20},children:m(b.simulation.curves,t)}),y!==null&&s.jsx(j2,{lang:t,result:y})]}),a==="investment"&&s.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:y===null?S:s.jsxs(s.Fragment,{children:[s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reportMetrics.irr,t)}),s.jsx("dd",{className:"tabular",children:y.metrics.irr===null?"—":`${(y.metrics.irr*100).toFixed(1)}%`})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reportMetrics.payback,t)}),s.jsx("dd",{className:"tabular",children:m(b.summary.months,t).replace("{n}",vi(y.metrics.paybackMonths,t))})]})]}),s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),Pu.map(w=>s.jsx("th",{scope:"col",children:w.toUpperCase()},w))]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(b.reportMetrics.npv,t)}),Pu.map(w=>s.jsx("td",{className:"tabular",children:ss(y.metrics.npv[w],t)},w))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(b.reportMetrics.ev,t)}),Pu.map(w=>s.jsx("td",{className:"tabular",children:ss(y.metrics.enterpriseValue[w],t)},w))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(b.reportMetrics.tvs,t)}),Pu.map(w=>s.jsx("td",{className:"tabular",children:`${(y.metrics.terminalValueShare[w]*100).toFixed(1)}%`},w))]})]})]})}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:m(b.reportMetrics.tiersHint,t)})]})}),a==="customers"&&s.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:y===null?S:s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),y.metrics.cac.map((w,N)=>s.jsx("th",{scope:"col",children:m(b.summary.yearN,t).replace("{n}",String(N+1))},N))]})}),s.jsx("tbody",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(b.reportMetrics.cac,t)}),y.metrics.cac.map((w,N)=>s.jsx("td",{className:"tabular",children:Number.isNaN(w)?"—":ss(w,t)},N))]})})]})}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reportMetrics.ltv,t)}),s.jsx("dd",{className:"tabular",children:y.metrics.ltv===null?"—":ss(y.metrics.ltv,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reportMetrics.ltvToCac,t)}),s.jsx("dd",{className:"tabular",children:y.metrics.ltvToCac===null?"—":y.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&s.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:y===null?S:s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.summary.runway,t)}),s.jsx("dd",{className:"tabular",children:y.metrics.runwayMonths>0?m(b.summary.months,t).replace("{n}",vi(y.metrics.runwayMonths,t)):m(b.summary.never,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:m(b.reportMetrics.peakFunding,t)}),s.jsx("dd",{className:"tabular",children:ss(y.metrics.peakFunding,t)})]})]})}),a==="strategy"&&s.jsx(h4,{plan:e,lang:t,companyName:i,userName:l}),x&&s.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[s.jsx("h2",{children:m(b.reporting.driversHeading,t)}),p.length===0?s.jsx("p",{children:m(b.reporting.noDrivers,t)}):s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:m(b.form.driverLabel,t)}),s.jsx("th",{scope:"col",children:m(b.summary.year,t)})]})}),s.jsx("tbody",{children:p.map(w=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:m(w.label,t)}),s.jsx("td",{className:"tabular",children:p4(e.values[w.id],t)})]},w.id))})]})})]})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:m(b.home.footer,t)})})]})}function p4(e,t){return typeof e=="number"?vi(e,t):String(e)}function v4(){const[e,t]=H.useState(null),[n,a]=H.useState(null),[r,i]=H.useState(null),[l,c]=H.useState(null),[f,p]=H.useState(void 0),y=()=>{(async()=>{const K=await dn(uc);(K==null?void 0:K.blob)!==void 0&&typeof URL.createObjectURL=="function"?p(URL.createObjectURL(K.blob)):p(void 0)})()},[x,v]=H.useState(void 0),[S,w]=H.useState([]),[N,R]=H.useState(!1),[E,j]=H.useState(()=>oj()),M=K=>{j(K),Uy(K),r!==null&&rj(r,K)},_=i2,q=K=>(async()=>{try{i(K),R(!1);const re=await Ll(K),be=(re==null?void 0:re.role)==="admin";c(be?"admin":"user"),v(re==null?void 0:re.company),(re==null?void 0:re.lang)!==void 0&&re.lang!==E&&(j(re.lang),Uy(re.lang)),await ej();const qe=(await pa()).filter(tt=>tt.savedAt!==void 0&&(!tt.owner||tt.owner===K))[0]??await Xf(m(b.brand,(re==null?void 0:re.lang)??E),K,(re==null?void 0:re.company)!==void 0?re.company:void 0);t(qe),w(await pa()),pt(),y(),me(be?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(_,JSON.stringify({username:K}))}catch(re){a(re instanceof Error?re.message:String(re))}})(),G=H.useRef(!1);H.useEffect(()=>{G.current||(G.current=!0,(async()=>{const K=localStorage.getItem(_);if(K===null)return;let re="";try{re=JSON.parse(K).username??""}catch{localStorage.removeItem(_);return}if(re===""){localStorage.removeItem(_);return}if(await Ll(re)===void 0){localStorage.removeItem(_);return}await q(re)})())},[]);const F=()=>{localStorage.removeItem(_),i(null),c(null),me({kind:"menu"})},[ee,me]=H.useState({kind:"menu"}),[ce,Ze]=H.useState({intro:!1,modules:{},handouts:{}}),it=async()=>{const K=await dn(Vx)!==void 0,re={};for(const Ie of xo)re[Ie.id]=await dn(Qx(Ie.id))!==void 0;const be={};for(const Ie of xo)be[Ie.id]=await dn(to(Ie.id))!==void 0;return{intro:K,modules:re,handouts:be}},pt=()=>{it().then(Ze)},[et,Me]=H.useState(void 0),ne=()=>{Js("disclaimer").then(Me)},he=K=>{(async()=>{const re=await dn(K);re!==void 0&&Cd(re)})()},W=K=>{(async()=>{const re=await dn(to(K));if((re==null?void 0:re.blob)!==void 0&&typeof URL.createObjectURL=="function"){const be=URL.createObjectURL(re.blob),Ie=document.createElement("a");Ie.href=be,Ie.download=`${K}.pdf`,document.body.appendChild(Ie),Ie.click(),Ie.remove(),URL.revokeObjectURL(be)}})()},de=()=>{pt(),ne(),y(),(async()=>{if(r!==null){const K=await Ll(r);v(K==null?void 0:K.company)}})()};return H.useEffect(()=>{pt(),ne(),y()},[]),ee.kind==="admin"?s.jsx(sN,{lang:E,onBack:()=>me({kind:"menu"}),onChanged:de,onLogout:F,userName:r??"",companyName:x}):r===null?s.jsx(lj,{lang:E,logoUrl:f,onSignedIn:K=>{q(K)}}):n!==null?s.jsxs("div",{className:"shell",children:[s.jsx("main",{className:"shell-main",children:s.jsx("p",{className:"msg-error",role:"alert",children:n})}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:b.localFirst.zh})})]}):e===null?s.jsx("div",{className:"shell",children:s.jsx("main",{className:"shell-main",children:s.jsx("p",{role:"status","aria-live":"polite",children:b.summary.computing.zh})})}):ee.kind==="wizard"?s.jsx(o4,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ee.target.session,initialUnit:ee.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:x,userName:r??"",onSave:K=>{(async()=>{const re=await q0(e.id,K!==void 0?{preparedByName:K.preparedByName,preparedByTitle:K.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});re!==void 0&&t(re),w(await pa())})()},onSaveAs:K=>{(async()=>{const re=await FE(e,K);w(await pa()),t(re)})()},onExit:()=>{(async()=>{await Xc();const K=await hc(e.id);K!==void 0&&t(K),w(await pa()),me({kind:"menu"})})()},onJump:K=>{(async()=>{await Xc();const re=await hc(e.id);re!==void 0&&t(re),me({kind:"wizard",target:K})})()},lang:E,onLangChange:M,onLogout:F},`${String(e.id)}:${String(ee.target.session)}:${String(ee.target.unitIndex)}`):ee.kind==="simulation"||ee.kind==="reporting"?ee.kind==="simulation"?s.jsx(f4,{values:e.values,lang:E,onBack:()=>me({kind:"menu"}),onLogout:F,companyName:x,userName:r??""}):s.jsx(m4,{plan:e,lang:E,section:ee.section,onBack:()=>me({kind:"menu"}),onLogout:F,companyName:x,userName:r??""}):s.jsx(tN,{progress:e.tutorialProgress,values:e.values,lang:E,onLangChange:M,companyName:x,userName:r??"",planOpened:N,isAdmin:l==="admin",logoUrl:f,onOpenItem:K=>me({kind:"wizard",target:K}),onOpenTool:K=>me({kind:K}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:S.filter(K=>K.savedAt!==void 0&&(!K.owner||K.owner===r)).map(K=>({id:K.id,name:K.name,version:K.version,updatedAt:K.updatedAt,versionFamilyId:K.versionFamilyId,versionNote:K.versionNote,preparedByName:K.preparedByName})),onLogout:F,onSwitchPlan:K=>{(async()=>{const re=await hc(K);re!==void 0&&(t(re),R(!0))})()},onNewPlan:K=>{(async()=>{const re=r!==null?await Ll(r):void 0,be=await Xf(K.name,r??void 0,re==null?void 0:re.company,{version:K.version.trim()!==""?K.version.trim():"0.0",versionNote:K.usage,preparedByName:K.completedBy,saved:!0});w(await pa()),t(be),R(!0)})()},onDeletePlan:(K,re)=>(async()=>{if(!await e2(r??"",re))return!1;const Ie=(e==null?void 0:e.id)===K;await WE(K);const qe=await pa();if(w(qe),Ie){const qt=qe.filter(dt=>dt.savedAt!==void 0&&(!dt.owner||dt.owner===r))[0]??await Xf(m(b.brand,E),r??void 0,x!==void 0&&x!==""?x:void 0);t(qt)}return!0})(),mediaHasVideo:ce,onPlayVideo:he,mediaHasHandout:ce.handouts,onOpenHandout:W,onOpenAdmin:()=>me({kind:"admin"}),onOpenReport:K=>me({kind:"reporting",section:K}),disclaimer:et})}typeof document<"u"&&Nz(Tz,document);const N2=document.getElementById("root");if(N2===null)throw new Error("main: #root is missing from index.html");wz.createRoot(N2).render(s.jsx(H.StrictMode,{children:s.jsx(v4,{})}));export{Q0 as C,Nm as E,ed as M,Ui as S,O4 as a,_4 as b,PC as c,td as d,V0 as e,IC as f,ZC as g,b2 as h,S2 as i,Od as j,KC as k,Ke as n,VC as p,$o as r,A4 as s,QC as u,Ft as z};
