var lw=Object.defineProperty;var ow=(e,t,n)=>t in e?lw(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n;var ts=(e,t,n)=>ow(e,typeof t!="symbol"?t+"":t,n);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();var Vp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function uw(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var _g={exports:{}},dd={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cw=Symbol.for("react.transitional.element"),dw=Symbol.for("react.fragment");function Ag(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var r in t)r!=="key"&&(n[r]=t[r])}else n=t;return t=n.ref,{$$typeof:cw,type:e,key:a,ref:t!==void 0?t:null,props:n}}dd.Fragment=dw;dd.jsx=Ag;dd.jsxs=Ag;_g.exports=dd;var s=_g.exports,Mg={exports:{}},Re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $m=Symbol.for("react.transitional.element"),fw=Symbol.for("react.portal"),hw=Symbol.for("react.fragment"),mw=Symbol.for("react.strict_mode"),pw=Symbol.for("react.profiler"),yw=Symbol.for("react.consumer"),vw=Symbol.for("react.context"),gw=Symbol.for("react.forward_ref"),bw=Symbol.for("react.suspense"),xw=Symbol.for("react.memo"),Rg=Symbol.for("react.lazy"),Sw=Symbol.for("react.activity"),ww=Symbol.for("react.view_transition"),Qp=Symbol.iterator;function Tw(e){return e===null||typeof e!="object"?null:(e=Qp&&e[Qp]||e["@@iterator"],typeof e=="function"?e:null)}var Dg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},kg=Object.assign,Bg={};function sl(e,t,n){this.props=e,this.context=t,this.refs=Bg,this.updater=n||Dg}sl.prototype.isReactComponent={};sl.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};sl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ug(){}Ug.prototype=sl.prototype;function Lm(e,t,n){this.props=e,this.context=t,this.refs=Bg,this.updater=n||Dg}var qm=Lm.prototype=new Ug;qm.constructor=Lm;kg(qm,sl.prototype);qm.isPureReactComponent=!0;var Zp=Array.isArray;function ph(){}var ct={H:null,A:null,T:null,S:null},Hg=Object.prototype.hasOwnProperty;function Ym(e,t,n){var a=n.ref;return{$$typeof:$m,type:e,key:t,ref:a!==void 0?a:null,props:n}}function Ew(e,t){return Ym(e.type,t,e.props)}function Pm(e){return typeof e=="object"&&e!==null&&e.$$typeof===$m}function zw(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Xp=/\/+/g;function wf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?zw(""+e.key):t.toString(36)}function jw(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ph,ph):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function os(e,t,n,a,r){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case $m:case fw:l=!0;break;case Rg:return l=e._init,os(l(e._payload),t,n,a,r)}}if(l)return r=r(e),l=a===""?"."+wf(e,0):a,Zp(r)?(n="",l!=null&&(n=l.replace(Xp,"$&/")+"/"),os(r,t,n,"",function(h){return h})):r!=null&&(Pm(r)&&(r=Ew(r,n+(r.key==null||e&&e.key===r.key?"":(""+r.key).replace(Xp,"$&/")+"/")+l)),t.push(r)),1;l=0;var c=a===""?".":a+":";if(Zp(e))for(var f=0;f<e.length;f++)a=e[f],i=c+wf(a,f),l+=os(a,t,n,i,r);else if(f=Tw(e),typeof f=="function")for(e=f.call(e),f=0;!(a=e.next()).done;)a=a.value,i=c+wf(a,f++),l+=os(a,t,n,i,r);else if(i==="object"){if(typeof e.then=="function")return os(jw(e),t,n,a,r);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return l}function Tu(e,t,n){if(e==null)return e;var a=[],r=0;return os(e,a,"","",function(i){return t.call(n,i,r++)}),a}function Nw(e){if(e._status===-1){var t=e._result,n=t();n.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a,n.status===void 0&&(n.status="fulfilled",n.value=a))},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a,n.status===void 0&&(n.status="rejected",n.reason=a))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Fp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function $g(e){var t=ct.T,n={};n.types=t!==null?t.types:null,ct.T=n;try{var a=e(),r=ct.S;r!==null&&r(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(ph,Fp)}catch(i){Fp(i)}finally{t!==null&&n.types!==null&&(t.types=n.types),ct.T=t}}function Lg(e){var t=ct.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else $g(Lg.bind(null,e))}var Cw={map:Tu,forEach:function(e,t,n){Tu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Tu(e,function(){t++}),t},toArray:function(e){return Tu(e,function(t){return t})||[]},only:function(e){if(!Pm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Re.Activity=Sw;Re.Children=Cw;Re.Component=sl;Re.Fragment=hw;Re.Profiler=pw;Re.PureComponent=Lm;Re.StrictMode=mw;Re.Suspense=bw;Re.ViewTransition=ww;Re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=ct;Re.__COMPILER_RUNTIME={__proto__:null,c:function(e){return ct.H.useMemoCache(e)}};Re.addTransitionType=Lg;Re.cache=function(e){return function(){return e.apply(null,arguments)}};Re.cacheSignal=function(){return null};Re.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=kg({},e.props),r=e.key;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)!Hg.call(t,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&t.ref===void 0||(a[i]=t[i]);var i=arguments.length-2;if(i===1)a.children=n;else if(1<i){for(var l=Array(i),c=0;c<i;c++)l[c]=arguments[c+2];a.children=l}return Ym(e.type,r,a)};Re.createContext=function(e){return e={$$typeof:vw,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:yw,_context:e},e};Re.createElement=function(e,t,n){var a,r={},i=null;if(t!=null)for(a in t.key!==void 0&&(i=""+t.key),t)Hg.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(r[a]=t[a]);var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){for(var c=Array(l),f=0;f<l;f++)c[f]=arguments[f+2];r.children=c}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)r[a]===void 0&&(r[a]=l[a]);return Ym(e,i,r)};Re.createRef=function(){return{current:null}};Re.forwardRef=function(e){return{$$typeof:gw,render:e}};Re.isValidElement=Pm;Re.lazy=function(e){return{$$typeof:Rg,_payload:{_status:-1,_result:e},_init:Nw}};Re.memo=function(e,t){return{$$typeof:xw,type:e,compare:t===void 0?null:t}};Re.startTransition=$g;Re.unstable_useCacheRefresh=function(){return ct.H.useCacheRefresh()};Re.use=function(e){return ct.H.use(e)};Re.useActionState=function(e,t,n){return ct.H.useActionState(e,t,n)};Re.useCallback=function(e,t){return ct.H.useCallback(e,t)};Re.useContext=function(e){return ct.H.useContext(e)};Re.useDebugValue=function(){};Re.useDeferredValue=function(e,t){return ct.H.useDeferredValue(e,t)};Re.useEffect=function(e,t){return ct.H.useEffect(e,t)};Re.useEffectEvent=function(e){return ct.H.useEffectEvent(e)};Re.useId=function(){return ct.H.useId()};Re.useImperativeHandle=function(e,t,n){return ct.H.useImperativeHandle(e,t,n)};Re.useInsertionEffect=function(e,t){return ct.H.useInsertionEffect(e,t)};Re.useLayoutEffect=function(e,t){return ct.H.useLayoutEffect(e,t)};Re.useMemo=function(e,t){return ct.H.useMemo(e,t)};Re.useOptimistic=function(e,t){return ct.H.useOptimistic(e,t)};Re.useReducer=function(e,t,n){return ct.H.useReducer(e,t,n)};Re.useRef=function(e){return ct.H.useRef(e)};Re.useState=function(e){return ct.H.useState(e)};Re.useSyncExternalStore=function(e,t,n){return ct.H.useSyncExternalStore(e,t,n)};Re.useTransition=function(){return ct.H.useTransition()};Re.version="19.3.1";Mg.exports=Re;var H=Mg.exports,qg={exports:{}},fd={},Yg={exports:{}},Pg={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(ne,pe){var W=ne.length;ne.push(pe);e:for(;0<W;){var de=W-1>>>1,V=ne[de];if(0<r(V,pe))ne[de]=pe,ne[W]=V,W=de;else break e}}function n(ne){return ne.length===0?null:ne[0]}function a(ne){if(ne.length===0)return null;var pe=ne[0],W=ne.pop();if(W!==pe){ne[0]=W;e:for(var de=0,V=ne.length,ie=V>>>1;de<ie;){var xe=2*(de+1)-1,Ve=ne[xe],Pe=xe+1,nt=ne[Pe];if(0>r(Ve,W))Pe<V&&0>r(nt,Ve)?(ne[de]=nt,ne[Pe]=W,de=Pe):(ne[de]=Ve,ne[xe]=W,de=xe);else if(Pe<V&&0>r(nt,W))ne[de]=nt,ne[Pe]=W,de=Pe;else break e}}return pe}function r(ne,pe){var W=ne.sortIndex-pe.sortIndex;return W!==0?W:ne.id-pe.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var l=Date,c=l.now();e.unstable_now=function(){return l.now()-c}}var f=[],h=[],p=1,g=null,y=3,S=!1,w=!1,z=!1,R=!1,N=typeof setTimeout=="function"?setTimeout:null,j=typeof clearTimeout=="function"?clearTimeout:null,M=typeof setImmediate<"u"?setImmediate:null;function _(ne){for(var pe=n(h);pe!==null;){if(pe.callback===null)a(h);else if(pe.startTime<=ne)a(h),pe.sortIndex=pe.expirationTime,t(f,pe);else break;pe=n(h)}}function $(ne){if(z=!1,_(ne),!w)if(n(f)!==null)w=!0,P||(P=!0,st());else{var pe=n(h);pe!==null&&De($,pe.startTime-ne)}}var P=!1,I=-1,ee=5,he=-1;function re(){return R?!0:!(e.unstable_now()-he<ee)}function Ce(){if(R=!1,P){var ne=e.unstable_now();he=ne;var pe=!0;try{e:{w=!1,z&&(z=!1,j(I),I=-1),S=!0;var W=y;try{t:{for(_(ne),g=n(f);g!==null&&!(g.expirationTime>ne&&re());){var de=g.callback;if(typeof de=="function"){g.callback=null,y=g.priorityLevel;var V=de(g.expirationTime<=ne);if(ne=e.unstable_now(),typeof V=="function"){g.callback=V,_(ne),pe=!0;break t}g===n(f)&&a(f),_(ne)}else a(f);g=n(f)}if(g!==null)pe=!0;else{var ie=n(h);ie!==null&&De($,ie.startTime-ne),pe=!1}}break e}finally{g=null,y=W,S=!1}pe=void 0}}finally{pe?st():P=!1}}}var st;if(typeof M=="function")st=function(){M(Ce)};else if(typeof MessageChannel<"u"){var yt=new MessageChannel,tt=yt.port2;yt.port1.onmessage=Ce,st=function(){tt.postMessage(null)}}else st=function(){N(Ce,0)};function De(ne,pe){I=N(function(){ne(e.unstable_now())},pe)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(ne){ne.callback=null},e.unstable_forceFrameRate=function(ne){0>ne||125<ne?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ee=0<ne?Math.floor(1e3/ne):5},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_next=function(ne){switch(y){case 1:case 2:case 3:var pe=3;break;default:pe=y}var W=y;y=pe;try{return ne()}finally{y=W}},e.unstable_requestPaint=function(){R=!0},e.unstable_runWithPriority=function(ne,pe){switch(ne){case 1:case 2:case 3:case 4:case 5:break;default:ne=3}var W=y;y=ne;try{return pe()}finally{y=W}},e.unstable_scheduleCallback=function(ne,pe,W){var de=e.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?de+W:de):W=de,ne){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=W+V,ne={id:p++,callback:pe,priorityLevel:ne,startTime:W,expirationTime:V,sortIndex:-1},W>de?(ne.sortIndex=W,t(h,ne),n(f)===null&&ne===n(h)&&(z?(j(I),I=-1):z=!0,De($,W-de))):(ne.sortIndex=V,t(f,ne),w||S||(w=!0,P||(P=!0,st()))),ne},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(ne){var pe=y;return function(){var W=y;y=pe;try{return ne.apply(this,arguments)}finally{y=W}}}})(Pg);Yg.exports=Pg;var Ow=Yg.exports,Ig={exports:{}},rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _w=H;function Kg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function cr(){}var hn={d:{f:cr,r:function(){throw Error(Kg(522))},D:cr,C:cr,L:cr,m:cr,X:cr,S:cr,M:cr},p:0,findDOMNode:null},Aw=Symbol.for("react.portal"),Mw=Symbol.for("react.recoverable"),Wp=Symbol.for("react.optimistic_key");function Rw(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Aw,key:a==null?null:a===Wp?Wp:""+a,children:e,containerInfo:t,implementation:n}}var Gl=_w.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function hd(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=hn;rn.browser=function(e){return{$$typeof:Mw,_reason:e}};rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Kg(299));return Rw(e,t,null,n)};rn.flushSync=function(e){var t=Gl.T,n=hn.p;try{if(Gl.T=null,hn.p=2,e)return e()}finally{Gl.T=t,hn.p=n,hn.d.f()}};rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,hn.d.C(e,t))};rn.prefetchDNS=function(e){typeof e=="string"&&hn.d.D(e)};rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=hd(n,t.crossOrigin),r=typeof t.integrity=="string"?t.integrity:void 0,i=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?hn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:r,fetchPriority:i}):n==="script"&&hn.d.X(e,{crossOrigin:a,integrity:r,fetchPriority:i,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=hd(t.as,t.crossOrigin);hn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&hn.d.M(e)};rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=hd(n,t.crossOrigin);hn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=hd(t.as,t.crossOrigin);hn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else hn.d.m(e)};rn.requestFormReset=function(e){hn.d.r(e)};rn.unstable_batchedUpdates=function(e,t){return e(t)};rn.useFormState=function(e,t,n){return Gl.H.useFormState(e,t,n)};rn.useFormStatus=function(){return Gl.H.useHostTransitionStatus()};rn.version="19.3.1";function Gg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gg)}catch(e){console.error(e)}}Gg(),Ig.exports=rn;var Dw=Ig.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bt=Ow,Vg=H,kw=Dw;function Q(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qg(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ao(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Zg(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Xg(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Jp(e){if(Ao(e)!==e)throw Error(Q(188))}function Bw(e){var t=e.alternate;if(!t){if(t=Ao(e),t===null)throw Error(Q(188));return t!==e?null:e}for(var n=e,a=t;;){var r=n.return;if(r===null)break;var i=r.alternate;if(i===null){if(a=r.return,a!==null){n=a;continue}break}if(r.child===i.child){for(i=r.child;i;){if(i===n)return Jp(r),e;if(i===a)return Jp(r),t;i=i.sibling}throw Error(Q(188))}if(n.return!==a.return)n=r,a=i;else{for(var l=!1,c=r.child;c;){if(c===n){l=!0,n=r,a=i;break}if(c===a){l=!0,a=r,n=i;break}c=c.sibling}if(!l){for(c=i.child;c;){if(c===n){l=!0,n=i,a=r;break}if(c===a){l=!0,a=i,n=r;break}c=c.sibling}if(!l)throw Error(Q(189))}}if(n.alternate!==a)throw Error(Q(190))}if(n.tag!==3)throw Error(Q(188));return n.stateNode.current===n?e:t}function Fg(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Fg(e),t!==null)return t;e=e.sibling}return null}function zn(e,t,n,a,r,i){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,a,r,i)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&zn(e.child,t,n,a,r,i))return!0;e=e.sibling}return!1}function Pi(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function ey(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Wg(e){var t=[null,null],n=Pi(e);return n===null||Jg(t,e,n.child,{foundSelf:!1}),t}function Jg(e,t,n,a){for(;n!==null;){if(n===t)a.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(a.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Jg(e,t,n.child,a))return!0;n=n.sibling}return!1}function kt(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(Q(559))}}var hs=null,yh=null;function Uw(e,t,n){return e===n?!0:e===t?(hs=e,!0):!1}function Hw(e,t,n){return e===n?(yh=e,!1):e===t?(yh!==null&&(hs=e),!0):!1}function ty(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function vh(e,t,n){for(var a=0,r=e;r;r=n(r))a++;r=0;for(var i=t;i;i=n(i))r++;for(;0<a-r;)e=n(e),a--;for(;0<r-a;)t=n(t),r--;for(;a--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var it=Object.assign,$w=Symbol.for("react.element"),Eu=Symbol.for("react.transitional.element"),Hl=Symbol.for("react.portal"),ms=Symbol.for("react.fragment"),e1=Symbol.for("react.strict_mode"),gh=Symbol.for("react.profiler"),t1=Symbol.for("react.consumer"),Sa=Symbol.for("react.context"),Im=Symbol.for("react.forward_ref"),bh=Symbol.for("react.suspense"),xh=Symbol.for("react.suspense_list"),Km=Symbol.for("react.memo"),yr=Symbol.for("react.lazy"),Sh=Symbol.for("react.activity"),Lw=Symbol.for("react.legacy_hidden"),qw=Symbol.for("react.memo_cache_sentinel"),wh=Symbol.for("react.view_transition"),Yw=Symbol.for("react.recoverable"),ny=Symbol.iterator;function jl(e){return e===null||typeof e!="object"?null:(e=ny&&e[ny]||e["@@iterator"],typeof e=="function"?e:null)}var Pw=Symbol.for("react.client.reference");function Th(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Pw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ms:return"Fragment";case gh:return"Profiler";case e1:return"StrictMode";case bh:return"Suspense";case xh:return"SuspenseList";case Sh:return"Activity";case wh:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Hl:return"Portal";case Sa:return e.displayName||"Context";case t1:return(e._context.displayName||"Context")+".Consumer";case Im:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Km:return t=e.displayName||null,t!==null?t:Th(e.type)||"Memo";case yr:t=e._payload,e=e._init;try{return Th(e(t))}catch{}}return null}var $l=Array.isArray,Ae=Vg.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Xe=kw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ei={pending:!1,data:null,method:null,action:null},Eh=[],ps=-1;function Ca(e){return{current:e}}function Xt(e){0>ps||(e.current=Eh[ps],Eh[ps]=null,ps--)}function dt(e,t){ps++,Eh[ps]=e.current,e.current=t}var za=Ca(null),uo=Ca(null),Cr=Ca(null),jc=Ca(null);function Nc(e,t){switch(dt(Cr,t),dt(uo,e),dt(za,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?pv(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=pv(t),e=T2(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Xt(za),dt(za,e)}function Ps(){Xt(za),Xt(uo),Xt(Cr)}function zh(e){var t=e.memoizedState;t!==null&&(Js._currentValue=t.memoizedState,dt(jc,e)),t=za.current;var n=T2(t,e.type);t!==n&&(dt(uo,e),dt(za,n))}function Cc(e){uo.current===e&&(Xt(za),Xt(uo)),jc.current===e&&(Xt(jc),Js._currentValue=Ei)}var Tf,ay;function hr(e){if(Tf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Tf=t&&t[1]||"",ay=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tf+e+ay}var Ef=!1;function zf(e,t){if(!e||Ef)return"";Ef=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(w){var y=w}Reflect.construct(e,[],g)}else{try{g.call()}catch(w){y=w}g=!1;try{var S=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new e}finally{g&&(S!==void 0?Object.defineProperty(e.prototype,"props",S):delete e.prototype.props)}}}else{try{throw Error()}catch(w){y=w}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(w){if(w&&y&&typeof w.stack=="string")return[w.stack,y.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var r=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");r&&r.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=a.DetermineComponentFrameRoot(),l=i[0],c=i[1];if(l&&c){var f=l.split(`
`),h=c.split(`
`);for(r=a=0;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;for(;r<h.length&&!h[r].includes("DetermineComponentFrameRoot");)r++;if(a===f.length||r===h.length)for(a=f.length-1,r=h.length-1;1<=a&&0<=r&&f[a]!==h[r];)r--;for(;1<=a&&0<=r;a--,r--)if(f[a]!==h[r]){if(a!==1||r!==1)do if(a--,r--,0>r||f[a]!==h[r]){var p=`
`+f[a].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=a&&0<=r);break}}}finally{Ef=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?hr(n):""}function Iw(e,t){switch(e.tag){case 26:case 27:case 5:return hr(e.type);case 16:return hr("Lazy");case 13:return e.child!==t&&t!==null?hr("Suspense Fallback"):hr("Suspense");case 19:return hr("SuspenseList");case 0:case 15:return zf(e.type,!1);case 11:return zf(e.type.render,!1);case 1:return zf(e.type,!0);case 31:return hr("Activity");case 30:return hr("ViewTransition");default:return""}}function ry(e){try{var t="",n=null;do t+=Iw(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var jh=Object.prototype.hasOwnProperty,Gm=Bt.unstable_scheduleCallback,jf=Bt.unstable_cancelCallback,Kw=Bt.unstable_shouldYield,Gw=Bt.unstable_requestPaint,kn=Bt.unstable_now,Vw=Bt.unstable_getCurrentPriorityLevel,n1=Bt.unstable_ImmediatePriority,a1=Bt.unstable_UserBlockingPriority,Oc=Bt.unstable_NormalPriority,Qw=Bt.unstable_LowPriority,r1=Bt.unstable_IdlePriority,Zw=Bt.log,Xw=Bt.unstable_setDisableYieldValue,Mo=null,Bn=null;function xr(e){if(typeof Zw=="function"&&Xw(e),Bn&&typeof Bn.setStrictMode=="function")try{Bn.setStrictMode(Mo,e)}catch{}}var Un=Math.clz32?Math.clz32:Jw,Fw=Math.log,Ww=Math.LN2;function Jw(e){return e>>>=0,e===0?32:31-(Fw(e)/Ww|0)|0}var zu=256,ju=262144,Nu=4194304;function mi(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function md(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var r=0,i=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var c=a&134217727;return c!==0?(a=c&~i,a!==0?r=mi(a):(l&=c,l!==0?r=mi(l):n||(n=c&~e,n!==0&&(r=mi(n))))):(c=a&~i,c!==0?r=mi(c):l!==0?r=mi(l):n||(n=a&~e,n!==0&&(r=mi(n)))),r===0?0:t!==0&&t!==r&&!(t&i)&&(i=r&-r,n=t&-t,i>=n||i===32&&(n&4194048)!==0)?t:r}function Ro(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function i1(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var a=31-Un(n),r=1<<a;t|=e[a],n&=~r}return t}function e3(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function s1(){var e=Nu;return Nu<<=1,!(Nu&62914560)&&(Nu=4194304),e}function Nf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Do(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function t3(e,t,n,a,r,i){var l=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var c=e.entanglements,f=e.expirationTimes,h=e.hiddenUpdates;for(n=l&~n;0<n;){var p=31-Un(n),g=1<<p;c[p]=0,f[p]=-1;var y=h[p];if(y!==null)for(h[p]=null,p=0;p<y.length;p++){var S=y[p];S!==null&&(S.lane&=-536870913)}n&=~g}a!==0&&l1(e,a,0),i!==0&&r===0&&e.tag!==0&&(e.suspendedLanes|=i&~(l&~t))}function l1(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-Un(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function o1(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-Un(n),r=1<<a;r&t|e[a]&t&&(e[a]|=t),n&=~r}}function u1(e,t){var n=t&-t;return n=n&42?1:Vm(n),n&(e.suspendedLanes|t)?0:n}function Vm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Qm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function c1(){var e=Xe.p;return e!==0?e:(e=window.event,e===void 0?32:I2(e.type))}function iy(e,t){var n=Xe.p;try{return Xe.p=e,t()}finally{Xe.p=n}}var Fa=Math.random().toString(36).slice(2),Qt="__reactFiber$"+Fa,jn="__reactProps$"+Fa,ll="__reactContainer$"+Fa,sy="__reactEvents$"+Fa,n3="__reactListeners$"+Fa,a3="__reactHandles$"+Fa,ly="__reactResources$"+Fa,ko="__reactMarker$"+Fa,_c="__reactLoad$"+Fa;function pd(e){delete e[Qt],delete e[jn],delete e[n3],delete e[a3]}function gi(e){var t;if(t=e[Qt])return t;for(var n=e.parentNode;n;){if(t=n[ll]||n[Qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Tv(e);e!==null;){if(n=e[Qt])return n;e=Tv(e)}return t}e=n,n=e.parentNode}return null}function ol(e){if(e=e[Qt]||e[ll]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ll(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(Q(33))}function Cs(e){var t=e[ly];return t||(t=e[ly]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function qt(e){e[ko]=!0}function d1(e){e[_c]=void 0}var f1=new Set,h1={};function Ii(e,t){Is(e,t),Is(e+"Capture",t)}function Is(e,t){for(h1[e]=t,e=0;e<t.length;e++)f1.add(t[e])}var r3=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),oy={},uy={};function i3(e){return jh.call(uy,e)?!0:jh.call(oy,e)?!1:r3.test(e)?uy[e]=!0:(oy[e]=!0,!1)}var Qe=!1;function cy(){var e=Qe;return Qe=!1,e}function Fu(e,t,n){if(i3(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Cu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Da(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,a)}}function An(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function m1(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function s3(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var r=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(l){n=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Nh(e){if(!e._valueTracker){var t=m1(e)?"checked":"value";e._valueTracker=s3(e,t,""+e[t])}}function p1(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=m1(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}var l3=/[\n"\\]/g;function Fn(e){return e.replace(l3,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Ch(e,t,n,a,r,i,l,c){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),t!=null?l==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+An(t)):e.value!==""+An(t)&&(e.value=""+An(t)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),t!=null?l==="number"&&e.value==t?Cf(e,An(e.value)):Cf(e,An(t)):n!=null?Cf(e,An(n)):a!=null&&e.removeAttribute("value"),r==null&&i!=null&&(e.defaultChecked=!!i),r!=null&&(e.checked=r&&typeof r!="function"&&typeof r!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?e.name=""+An(c):e.removeAttribute("name")}function y1(e,t,n,a,r,i,l,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||t!=null)){Nh(e);return}n=n!=null?""+An(n):"",t=t!=null?""+An(t):n,c||t===e.value||(e.value=t),e.defaultValue=t}a=a??r,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=c?e.checked:!!a,e.defaultChecked=!!a,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),Nh(e)}function Cf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Os(e,t,n,a){if(e=e.options,t){t={};for(var r=0;r<n.length;r++)t["$"+n[r]]=!0;for(n=0;n<e.length;n++)r=t.hasOwnProperty("$"+e[n].value),e[n].selected!==r&&(e[n].selected=r),r&&a&&(e[n].defaultSelected=!0)}else{for(n=""+An(n),t=null,r=0;r<e.length;r++){if(e[r].value===n){e[r].selected=!0,a&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function v1(e,t,n){if(t!=null&&(t=""+An(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+An(n):""}function g1(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(Q(92));if($l(a)){if(1<a.length)throw Error(Q(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=An(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),Nh(e)}function Ks(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var o3=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dy(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||o3.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function b1(e,t,n){if(t!=null&&typeof t!="object")throw Error(Q(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="",Qe=!0);for(var r in t)a=t[r],t.hasOwnProperty(r)&&n[r]!==a&&(dy(e,r,a),Qe=!0)}else for(var i in t)t.hasOwnProperty(i)&&dy(e,i,t[i])}function Zm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var u3=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),c3=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wu(e){return c3.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function wa(){}var Oh=null;function Xm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ys=null,_s=null;function fy(e){var t=ol(e);if(t&&(e=t.stateNode)){var n=e[jn]||null;e:switch(e=t.stateNode,t.type){case"input":if(Ch(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Fn(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var r=a[jn]||null;if(!r)throw Error(Q(90));Ch(a,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&p1(a)}break e;case"textarea":v1(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Os(e,!!n.multiple,t,!1)}}}var Of=!1;function x1(e,t,n){if(Of)return e(t,n);Of=!0;try{var a=e(t);return a}finally{if(Of=!1,(ys!==null||_s!==null)&&(Od(),ys&&(t=ys,e=_s,_s=ys=null,fy(t),e)))for(t=0;t<e.length;t++)fy(e[t])}}function co(e,t){var n=e.stateNode;if(n===null)return null;var a=n[jn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(Q(231,t,typeof n));return n}var Ka=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_h=!1;if(Ka)try{var Nl={};Object.defineProperty(Nl,"passive",{get:function(){_h=!0}}),window.addEventListener("test",Nl,Nl),window.removeEventListener("test",Nl,Nl)}catch{_h=!1}var Sr=null,Fm=null,Ju=null;function S1(){if(Ju)return Ju;var e,t=Fm,n=t.length,a,r="value"in Sr?Sr.value:Sr.textContent,i=r.length;for(e=0;e<n&&t[e]===r[e];e++);var l=n-e;for(a=1;a<=l&&t[n-a]===r[i-a];a++);return Ju=r.slice(e,1<a?1-a:void 0)}function ec(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ou(){return!0}function hy(){return!1}function pn(e){function t(n,a,r,i,l){this._reactName=n,this._targetInst=r,this.type=a,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ou:hy,this.isPropagationStopped=hy,this}return it(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ou)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ou)},persist:function(){},isPersistent:Ou}),t}var Vr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yd=pn(Vr),Bo=it({},Vr,{view:0,detail:0}),d3=pn(Bo),_f,Af,Cl,vd=it({},Bo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Wm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Cl&&(Cl&&e.type==="mousemove"?(_f=e.screenX-Cl.screenX,Af=e.screenY-Cl.screenY):Af=_f=0,Cl=e),_f)},movementY:function(e){return"movementY"in e?e.movementY:Af}}),my=pn(vd),f3=it({},vd,{dataTransfer:0}),h3=pn(f3),m3=it({},Bo,{relatedTarget:0}),Mf=pn(m3),p3=it({},Vr,{animationName:0,elapsedTime:0,pseudoElement:0}),y3=pn(p3),v3=it({},Vr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),g3=pn(v3),b3=it({},Vr,{data:0}),py=pn(b3),x3={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},S3={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},w3={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function T3(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=w3[e])?!!t[e]:!1}function Wm(){return T3}var E3=it({},Bo,{key:function(e){if(e.key){var t=x3[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ec(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?S3[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Wm,charCode:function(e){return e.type==="keypress"?ec(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ec(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),z3=pn(E3),j3=it({},vd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),yy=pn(j3),N3=it({},Vr,{submitter:0}),C3=pn(N3),O3=it({},Bo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Wm}),_3=pn(O3),A3=it({},Vr,{propertyName:0,elapsedTime:0,pseudoElement:0}),M3=pn(A3),R3=it({},vd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),D3=pn(R3),k3=it({},Vr,{newState:0,oldState:0,source:0}),B3=pn(k3),U3=[9,13,27,32],Jm=Ka&&"CompositionEvent"in window,Vl=null;Ka&&"documentMode"in document&&(Vl=document.documentMode);var H3=Ka&&"TextEvent"in window&&!Vl,w1=Ka&&(!Jm||Vl&&8<Vl&&11>=Vl),vy=" ",gy=!1;function T1(e,t){switch(e){case"keyup":return U3.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function E1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vs=!1;function $3(e,t){switch(e){case"compositionend":return E1(t);case"keypress":return t.which!==32?null:(gy=!0,vy);case"textInput":return e=t.data,e===vy&&gy?null:e;default:return null}}function L3(e,t){if(vs)return e==="compositionend"||!Jm&&T1(e,t)?(e=S1(),Ju=Fm=Sr=null,vs=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return w1&&t.locale!=="ko"?null:t.data;default:return null}}var q3={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function by(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!q3[e.type]:t==="textarea"}function z1(e,t,n,a){ys?_s?_s.push(a):_s=[a]:ys=a,t=Wc(t,"onChange"),0<t.length&&(n=new yd("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Ql=null,fo=null;function Y3(e){x2(e,0)}function gd(e){var t=Ll(e);if(p1(t))return e}function xy(e,t){if(e==="change")return t}var j1=!1;if(Ka){var Rf;if(Ka){var Df="oninput"in document;if(!Df){var Sy=document.createElement("div");Sy.setAttribute("oninput","return;"),Df=typeof Sy.oninput=="function"}Rf=Df}else Rf=!1;j1=Rf&&(!document.documentMode||9<document.documentMode)}function wy(){Ql&&(Ql.detachEvent("onpropertychange",N1),fo=Ql=null)}function N1(e){if(e.propertyName==="value"&&gd(fo)){var t=[];z1(t,fo,e,Xm(e)),x1(Y3,t)}}function P3(e,t,n){e==="focusin"?(wy(),Ql=t,fo=n,Ql.attachEvent("onpropertychange",N1)):e==="focusout"&&wy()}function I3(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gd(fo)}function K3(e,t){if(e==="click")return gd(t)}function G3(e,t){if(e==="input"||e==="change")return gd(t)}function V3(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var $n=typeof Object.is=="function"?Object.is:V3;function ho(e,t){if($n(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var r=n[a];if(!jh.call(t,r)||!$n(e[r],t[r]))return!1}return!0}function Ah(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Ty(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ey(e,t){var n=Ty(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ty(n)}}function C1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?C1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function O1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Ah(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Ah(e.document)}return t}function e0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Q3=Ka&&"documentMode"in document&&11>=document.documentMode,gs=null,Mh=null,Zl=null,Rh=!1;function zy(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rh||gs==null||gs!==Ah(a)||(a=gs,"selectionStart"in a&&e0(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Zl&&ho(Zl,a)||(Zl=a,a=Wc(Mh,"onSelect"),0<a.length&&(t=new yd("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=gs)))}function li(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var bs={animationend:li("Animation","AnimationEnd"),animationiteration:li("Animation","AnimationIteration"),animationstart:li("Animation","AnimationStart"),transitionrun:li("Transition","TransitionRun"),transitionstart:li("Transition","TransitionStart"),transitioncancel:li("Transition","TransitionCancel"),transitionend:li("Transition","TransitionEnd")},kf={},_1={};Ka&&(_1=document.createElement("div").style,"AnimationEvent"in window||(delete bs.animationend.animation,delete bs.animationiteration.animation,delete bs.animationstart.animation),"TransitionEvent"in window||delete bs.transitionend.transition);function Ki(e){if(kf[e])return kf[e];if(!bs[e])return e;var t=bs[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in _1)return kf[e]=t[n];return e}var A1=Ki("animationend"),M1=Ki("animationiteration"),R1=Ki("animationstart"),Z3=Ki("transitionrun"),X3=Ki("transitionstart"),F3=Ki("transitioncancel"),D1=Ki("transitionend"),k1=new Map,Dh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dh.push("scrollEnd");function da(e,t){k1.set(e,t),Ii(t,[e])}var W3=0;function Ga(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ca.identifierPrefix;var n=W3++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function jy(e){if(e==null||typeof e=="string")return e;var t=null,n=Us;if(n!==null)for(var a=0;a<n.length;a++){var r=e[n[a]];if(r!=null){if(r==="none")return"none";t=t==null?r:t+(" "+r)}}return t??e.default}function Wa(e,t){return e=jy(e),t=jy(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Ac=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Gn=[],xs=0,t0=0;function bd(){for(var e=xs,t=t0=xs=0;t<e;){var n=Gn[t];Gn[t++]=null;var a=Gn[t];Gn[t++]=null;var r=Gn[t];Gn[t++]=null;var i=Gn[t];if(Gn[t++]=null,a!==null&&r!==null){var l=a.pending;l===null?r.next=r:(r.next=l.next,l.next=r),a.pending=r}i!==0&&B1(n,r,i)}}function xd(e,t,n,a){Gn[xs++]=e,Gn[xs++]=t,Gn[xs++]=n,Gn[xs++]=a,t0|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function n0(e,t,n,a){return xd(e,t,n,a),Mc(e)}function Gi(e,t){return xd(e,null,null,t),Mc(e)}function B1(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var r=!1,i=e.return;i!==null;)i.childLanes|=n,a=i.alternate,a!==null&&(a.childLanes|=n),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(r=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,r&&t!==null&&(r=31-Un(n),e=i.hiddenUpdates,a=e[r],a===null?e[r]=[t]:a.push(t),t.lane=n|536870912),i):null}function Mc(e){if(50<io)throw io=0,cc=null,Error(Q(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ss={};function J3(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Tn(e,t,n,a){return new J3(e,t,n,a)}function a0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ya(e,t){var n=e.alternate;return n===null?(n=Tn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function U1(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function tc(e,t,n,a,r,i){var l=0;if(a=e,typeof a=="function")a0(a)&&(l=1);else if(typeof a=="string")l=NE(e,n,za.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(a){case Sh:return e=Tn(31,n,t,r),e.elementType=Sh,e.lanes=i,e;case ms:return zi(n.children,r,i,t);case e1:l=8,r|=24;break;case gh:return e=Tn(12,n,t,r|2),e.elementType=gh,e.lanes=i,e;case bh:return e=Tn(13,n,t,r),e.elementType=bh,e.lanes=i,e;case xh:return e=Tn(19,n,t,r),e.elementType=xh,e.lanes=i,e;case Lw:case wh:return e=r|32,e=Tn(30,n,t,e),e.elementType=wh,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Sa:l=10;break e;case t1:l=9;break e;case Im:l=11;break e;case Km:l=14;break e;case yr:l=16,a=null;break e}l=29,n=Error(Q(130,e===null?"null":typeof e,"")),a=null}return t=Tn(l,n,t,r),t.elementType=e,t.type=a,t.lanes=i,t}function zi(e,t,n,a){return e=Tn(7,e,a,t),e.lanes=n,e}function Bf(e,t,n){return e=Tn(6,e,null,t),e.lanes=n,e}function H1(e){var t=Tn(18,null,null,0);return t.stateNode=e,t}function Uf(e,t,n){return t=Tn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ny=new WeakMap;function Wn(e,t){if(typeof e=="object"&&e!==null){var n=Ny.get(e);return n!==void 0?n:(t={value:e,source:t,stack:ry(t)},Ny.set(e,t),t)}return{value:e,source:t,stack:ry(t)}}var ws=[],Ts=0,Rc=null,mo=0,Vn=[],Qn=0,Hr=null,Ta=1,Ea="";function Ua(e,t){ws[Ts++]=mo,ws[Ts++]=Rc,Rc=e,mo=t}function $1(e,t,n){Vn[Qn++]=Ta,Vn[Qn++]=Ea,Vn[Qn++]=Hr,Hr=e;var a=Ta;e=Ea;var r=32-Un(a)-1;a&=~(1<<r),n+=1;var i=32-Un(t)+r;if(30<i){var l=r-r%5;i=(a&(1<<l)-1).toString(32),a>>=l,r-=l,Ta=1<<32-Un(t)+r|n<<r|a,Ea=i+e}else Ta=1<<i|n<<r|a,Ea=e}function Sd(e){e.return!==null&&(Ua(e,1),$1(e,1,0))}function r0(e){for(;e===Rc;)Rc=ws[--Ts],ws[Ts]=null,mo=ws[--Ts],ws[Ts]=null;for(;e===Hr;)Hr=Vn[--Qn],Vn[Qn]=null,Ea=Vn[--Qn],Vn[Qn]=null,Ta=Vn[--Qn],Vn[Qn]=null}function L1(e,t){Vn[Qn++]=Ta,Vn[Qn++]=Ea,Vn[Qn++]=Hr,Ta=t.id,Ea=t.overflow,Hr=e}var Yt=null,ut=null,He=!1,Or=null,Jn=!1,kh=Error(Q(519));function $r(e){var t=Error(Q(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw po(Wn(t,e)),kh}function Cy(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Qt]=e,t[jn]=a,n){case"dialog":$e("cancel",t),$e("close",t);break;case"iframe":case"object":case"embed":$e("load",t);break;case"video":case"audio":for(n=0;n<bo.length;n++)$e(bo[n],t);break;case"source":$e("error",t);break;case"img":case"image":case"link":$e("error",t),$e("load",t);break;case"details":$e("toggle",t);break;case"input":$e("invalid",t),y1(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":$e("invalid",t);break;case"textarea":$e("invalid",t),g1(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||w2(t.textContent,n)?(a.popover!=null&&($e("beforetoggle",t),$e("toggle",t)),a.onScroll!=null&&$e("scroll",t),a.onScrollEnd!=null&&$e("scrollend",t),a.onClick!=null&&(t.onclick=wa),t=!0):t=!1,t||$r(e,!0)}function Dc(e){for(Yt=e.return;Yt;)switch(Yt.tag){case 5:case 31:case 13:Jn=!1;return;case 27:case 3:Jn=!0;return;default:Yt=Yt.return}}function ns(e){if(e!==Yt)return!1;if(!He)return Dc(e),He=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||bm(e.type,e.memoizedProps)),n=!n),n&&ut&&$r(e),Dc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(317));ut=wv(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(317));ut=wv(e)}else t===27?(t=ut,Qr(e.type)?(e=Tm,Tm=null,ut=e):ut=t):ut=Yt?ea(e.stateNode.nextSibling):null;return!0}function Mi(){ut=Yt=null,He=!1}function Hf(){var e=Or;return e!==null&&(Sn===null?Sn=e:Sn.push.apply(Sn,e),Or=null),e}function po(e){Or===null?Or=[e]:Or.push(e)}var Bh=Ca(null),Vi=null,$a=null;function wr(e,t,n){dt(Bh,t._currentValue),t._currentValue=n}function Pa(e){e._currentValue=Bh.current,Xt(Bh)}function nc(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function Uh(e,t,n,a){var r=e.child;for(r!==null&&(r.return=e);r!==null;){var i=r.dependencies;if(i!==null){var l=r.child;i=i.firstContext;e:for(;i!==null;){var c=i;i=r;for(var f=0;f<t.length;f++)if(c.context===t[f]){i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),nc(i.return,n,e),a||(l=null);break e}i=c.next}}else if(r.tag===18){if(l=r.return,l===null)throw Error(Q(341));l.lanes|=n,i=l.alternate,i!==null&&(i.lanes|=n),nc(l,n,e),l=null}else r.tag===13&&r.memoizedState!==null&&r.memoizedState.dehydrated===null?(r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),nc(r.return,n,e),l=r.child,l=l!==null?l.sibling:null):l=r.child;if(l!==null)l.return=r;else for(l=r;l!==null;){if(l===e){l=null;break}if(r=l.sibling,r!==null){r.return=l.return,l=r;break}l=l.return}r=l}}function Ri(e,t,n,a){e=null;for(var r=t,i=!1;r!==null;){if(!i){if(r.flags&524288)i=!0;else if(r.flags&262144)break}if(r.tag===10){var l=r.alternate;if(l===null)throw Error(Q(387));if(l=l.memoizedProps,l!==null){var c=r.type;$n(r.pendingProps.value,l.value)||(e!==null?e.push(c):e=[c])}}else if(r===jc.current){if(l=r.alternate,l===null)throw Error(Q(387));l.memoizedState.memoizedState!==r.memoizedState.memoizedState&&(e!==null?e.push(Js):e=[Js])}r=r.return}return e!==null&&Uh(t,e,n,a),t.flags|=262144,e!==null}function kc(e){for(e=e.firstContext;e!==null;){if(!$n(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Di(e){Vi=e,$a=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Zt(e){return q1(Vi,e)}function _u(e,t){return Vi===null&&Di(e),q1(e,t)}function q1(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},$a===null){if(e===null)throw Error(Q(308));$a=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else $a=$a.next=t;return n}var eT=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},tT=Bt.unstable_scheduleCallback,nT=Bt.unstable_NormalPriority,Ct={$$typeof:Sa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function i0(){return{controller:new eT,data:new Map,refCount:0}}function Uo(e){e.refCount--,e.refCount===0&&tT(nT,function(){e.controller.abort()})}function Oy(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var a=t[e];n.indexOf(a)===-1&&n.push(a)}}}var ql=null;function aT(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Xl=null,Hh=0,ki=0,As=null;function rT(e,t){if(Xl===null){var n=Xl=[];Hh=0,ki=R0(),As={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Hh++,t.then(_y,_y),t}function _y(){if(--Hh===0&&(ql=null,Xl!==null)){As!==null&&(As.status="fulfilled");var e=Xl;Xl=null,ki=0,As=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function iT(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(r){n.push(r)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var r=0;r<n.length;r++)(0,n[r])(t)},function(r){for(a.status="rejected",a.reason=r,r=0;r<n.length;r++)(0,n[r])(void 0)}),a}var Ay=Ae.S;Ae.S=function(e,t){if(i2=kn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&rT(e,t),ql!==null)for(var n=Xs;n!==null;)Oy(n,ql),n=n.next;if(n=e.types,n!==null){for(var a=Xs;a!==null;)Oy(a,n),a=a.next;if(ki!==0){a=ql,a===null&&(a=ql=[]);for(var r=0;r<n.length;r++){var i=n[r];a.indexOf(i)===-1&&a.push(i)}}}Ay!==null&&Ay(e,t)};var ji=Ca(null);function s0(){var e=ji.current;return e!==null?e:rt.pooledCache}function ac(e,t){t===null?dt(ji,ji.current):dt(ji,t.pool)}function Y1(){var e=s0();return e===null?null:{parent:Ct._currentValue,pool:e}}var ul=Error(Q(460)),l0=Error(Q(474)),wd=Error(Q(542)),Bc={then:function(){}};function My(e){return e=e.status,e==="fulfilled"||e==="rejected"}function P1(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(wa,wa),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Dy(e),e===void 0&&!("reason"in t)?Error(Q(600)):e;default:if(typeof t.status=="string")t.then(wa,wa);else{if(e=rt,e!==null&&100<e.shellSuspendCounter)throw Error(Q(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var r=t;r.status="fulfilled",r.value=a}},function(a){if(t.status==="pending"){var r=t;r.status="rejected",r.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Dy(e),e}throw Ni=t,ul}}function pi(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ni=n,ul):n}}var Ni=null;function Ry(){if(Ni===null)throw Error(Q(459));var e=Ni;return Ni=null,e}function Dy(e){if(e===ul||e===wd)throw Error(Q(483))}var Ms=null,yo=0;function Au(e){var t=yo;return yo+=1,Ms===null&&(Ms=[]),P1(Ms,e,t)}function dr(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Mu(e,t){throw t.$$typeof===$w?Error(Q(525)):(e=Object.prototype.toString.call(t),Error(Q(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function I1(e){function t(N,j){if(e){var M=N.deletions;M===null?(N.deletions=[j],N.flags|=16):M.push(j)}}function n(N,j){if(!e)return null;for(;j!==null;)t(N,j),j=j.sibling;return null}function a(N){for(var j=new Map;N!==null;)N.key===null?j.set(N.index,N):j.set(N.key,N),N=N.sibling;return j}function r(N,j){return N=Ya(N,j),N.index=0,N.sibling=null,N}function i(N,j,M){return N.index=M,e?(M=N.alternate,M!==null?(M=M.index,M<j?(N.flags|=2,j):M):(N.flags|=134217730,j)):(N.flags|=1048576,j)}function l(N){return e&&N.alternate===null&&(N.flags|=134217730),N}function c(N,j,M,_){return j===null||j.tag!==6?(j=Bf(M,N.mode,_),j.return=N,j):(j=r(j,M),j.return=N,j)}function f(N,j,M,_){var $=M.type;return $===ms?(N=p(N,j,M.props.children,_,M.key),dr(N,M),N):j!==null&&(j.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===yr&&pi($)===j.type)?(j=r(j,M.props),dr(j,M),j.return=N,j):(j=tc(M.type,M.key,M.props,null,N.mode,_),dr(j,M),j.return=N,j)}function h(N,j,M,_){return j===null||j.tag!==4||j.stateNode.containerInfo!==M.containerInfo||j.stateNode.implementation!==M.implementation?(j=Uf(M,N.mode,_),j.return=N,j):(j=r(j,M.children||[]),j.return=N,j)}function p(N,j,M,_,$){return j===null||j.tag!==7?(j=zi(M,N.mode,_,$),j.return=N,j):(j=r(j,M),j.return=N,j)}function g(N,j,M){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=Bf(""+j,N.mode,M),j.return=N,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Eu:return M=tc(j.type,j.key,j.props,null,N.mode,M),dr(M,j),M.return=N,M;case Hl:return j=Uf(j,N.mode,M),j.return=N,j;case yr:return j=pi(j),g(N,j,M)}if($l(j)||jl(j))return j=zi(j,N.mode,M,null),j.return=N,j;if(typeof j.then=="function")return g(N,Au(j),M);if(j.$$typeof===Sa)return g(N,_u(N,j),M);Mu(N,j)}return null}function y(N,j,M,_){var $=j!==null?j.key:null;if(typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint")return $!==null?null:c(N,j,""+M,_);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Eu:return M.key===$?f(N,j,M,_):null;case Hl:return M.key===$?h(N,j,M,_):null;case yr:return M=pi(M),y(N,j,M,_)}if($l(M)||jl(M))return $!==null?null:p(N,j,M,_,null);if(typeof M.then=="function")return y(N,j,Au(M),_);if(M.$$typeof===Sa)return y(N,j,_u(N,M),_);Mu(N,M)}return null}function S(N,j,M,_,$){if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return N=N.get(M)||null,c(j,N,""+_,$);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Eu:return N=N.get(_.key===null?M:_.key)||null,f(j,N,_,$);case Hl:return N=N.get(_.key===null?M:_.key)||null,h(j,N,_,$);case yr:return _=pi(_),S(N,j,M,_,$)}if($l(_)||jl(_))return N=N.get(M)||null,p(j,N,_,$,null);if(typeof _.then=="function")return S(N,j,M,Au(_),$);if(_.$$typeof===Sa)return S(N,j,M,_u(j,_),$);Mu(j,_)}return null}function w(N,j,M,_){for(var $=null,P=null,I=j,ee=j=0,he=null;I!==null&&ee<M.length;ee++){I.index>ee?(he=I,I=null):he=I.sibling;var re=y(N,I,M[ee],_);if(re===null){I===null&&(I=he);break}e&&I&&re.alternate===null&&t(N,I),j=i(re,j,ee),P===null?$=re:P.sibling=re,P=re,I=he}if(ee===M.length)return n(N,I),He&&Ua(N,ee),$;if(I===null){for(;ee<M.length;ee++)I=g(N,M[ee],_),I!==null&&(j=i(I,j,ee),P===null?$=I:P.sibling=I,P=I);return He&&Ua(N,ee),$}for(I=a(I);ee<M.length;ee++)he=S(I,N,ee,M[ee],_),he!==null&&(e&&(re=he.alternate,re!==null&&I.delete(re.key===null?ee:re.key)),j=i(he,j,ee),P===null?$=he:P.sibling=he,P=he);return e&&I.forEach(function(Ce){return t(N,Ce)}),He&&Ua(N,ee),$}function z(N,j,M,_){if(M==null)throw Error(Q(151));for(var $=null,P=null,I=j,ee=j=0,he=null,re=M.next();I!==null&&!re.done;ee++,re=M.next()){I.index>ee?(he=I,I=null):he=I.sibling;var Ce=y(N,I,re.value,_);if(Ce===null){I===null&&(I=he);break}e&&I&&Ce.alternate===null&&t(N,I),j=i(Ce,j,ee),P===null?$=Ce:P.sibling=Ce,P=Ce,I=he}if(re.done)return n(N,I),He&&Ua(N,ee),$;if(I===null){for(;!re.done;ee++,re=M.next())re=g(N,re.value,_),re!==null&&(j=i(re,j,ee),P===null?$=re:P.sibling=re,P=re);return He&&Ua(N,ee),$}for(I=a(I);!re.done;ee++,re=M.next())re=S(I,N,ee,re.value,_),re!==null&&(e&&(he=re.alternate,he!==null&&I.delete(he.key===null?ee:he.key)),j=i(re,j,ee),P===null?$=re:P.sibling=re,P=re);return e&&I.forEach(function(st){return t(N,st)}),He&&Ua(N,ee),$}function R(N,j,M,_){if(typeof M=="object"&&M!==null&&M.type===ms&&M.key===null&&M.props.ref===void 0&&(M=M.props.children),typeof M=="object"&&M!==null){switch(M.$$typeof){case Eu:e:{for(var $=M.key;j!==null;){if(j.key===$){if($=M.type,$===ms){if(j.tag===7){n(N,j.sibling),_=r(j,M.props.children),dr(_,M),_.return=N,N=_;break e}}else if(j.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===yr&&pi($)===j.type){n(N,j.sibling),_=r(j,M.props),dr(_,M),_.return=N,N=_;break e}n(N,j);break}else t(N,j);j=j.sibling}M.type===ms?(_=zi(M.props.children,N.mode,_,M.key),dr(_,M),_.return=N,N=_):(_=tc(M.type,M.key,M.props,null,N.mode,_),dr(_,M),_.return=N,N=_)}return l(N);case Hl:e:{for($=M.key;j!==null;){if(j.key===$)if(j.tag===4&&j.stateNode.containerInfo===M.containerInfo&&j.stateNode.implementation===M.implementation){n(N,j.sibling),_=r(j,M.children||[]),_.return=N,N=_;break e}else{n(N,j);break}else t(N,j);j=j.sibling}_=Uf(M,N.mode,_),_.return=N,N=_}return l(N);case yr:return M=pi(M),R(N,j,M,_)}if($l(M))return w(N,j,M,_);if(jl(M)){if($=jl(M),typeof $!="function")throw Error(Q(150));return M=$.call(M),z(N,j,M,_)}if(typeof M.then=="function")return R(N,j,Au(M),_);if(M.$$typeof===Sa)return R(N,j,_u(N,M),_);Mu(N,M)}return typeof M=="string"&&M!==""||typeof M=="number"||typeof M=="bigint"?(M=""+M,j!==null&&j.tag===6?(n(N,j.sibling),_=r(j,M),_.return=N,N=_):(n(N,j),_=Bf(M,N.mode,_),_.return=N,N=_),l(N)):n(N,j)}return function(N,j,M,_){try{yo=0;var $=R(N,j,M,_);return Ms=null,$}catch(I){if(I===ul||I===wd)throw I;var P=Tn(29,I,null,N.mode);return P.lanes=_,P.return=N,P}finally{}}}var Bi=I1(!0),K1=I1(!1),vr=!1;function o0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $h(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _r(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ar(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,Ze&2){var r=a.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),a.pending=t,t=Mc(e),B1(e,null,n),t}return xd(e,a,t,n),Mc(e)}function Fl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,o1(e,n)}}function $f(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var r=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?r=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?r=i=t:i=i.next=t}else r=i=t;n={baseState:a.baseState,firstBaseUpdate:r,lastBaseUpdate:i,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Lh=!1;function Wl(){if(Lh){var e=As;if(e!==null)throw e}}function Jl(e,t,n,a){Lh=!1;var r=e.updateQueue;vr=!1;var i=r.firstBaseUpdate,l=r.lastBaseUpdate,c=r.shared.pending;if(c!==null){r.shared.pending=null;var f=c,h=f.next;f.next=null,l===null?i=h:l.next=h,l=f;var p=e.alternate;p!==null&&(p=p.updateQueue,c=p.lastBaseUpdate,c!==l&&(c===null?p.firstBaseUpdate=h:c.next=h,p.lastBaseUpdate=f))}if(i!==null){var g=r.baseState;l=0,p=h=f=null,c=i;do{var y=c.lane&-536870913,S=y!==c.lane;if(S?(Ye&y)===y:(a&y)===y){y!==0&&y===ki&&(Lh=!0),p!==null&&(p=p.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});e:{var w=e,z=c;y=t;var R=n;switch(z.tag){case 1:if(w=z.payload,typeof w=="function"){g=w.call(R,g,y);break e}g=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=z.payload,y=typeof w=="function"?w.call(R,g,y):w,y==null)break e;g=it({},g,y);break e;case 2:vr=!0}}y=c.callback,y!==null&&(e.flags|=64,S&&(e.flags|=8192),S=r.callbacks,S===null?r.callbacks=[y]:S.push(y))}else S={lane:y,tag:c.tag,payload:c.payload,callback:c.callback,next:null},p===null?(h=p=S,f=g):p=p.next=S,l|=y;if(c=c.next,c===null){if(c=r.shared.pending,c===null)break;S=c,c=S.next,S.next=null,r.lastBaseUpdate=S,r.shared.pending=null}}while(!0);p===null&&(f=g),r.baseState=f,r.firstBaseUpdate=h,r.lastBaseUpdate=p,i===null&&(r.shared.lanes=0),Yr|=l,e.lanes=l,e.memoizedState=g}}function G1(e,t){if(typeof e!="function")throw Error(Q(191,e));e.call(t)}function V1(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)G1(n[e],t)}var Lr=Ca(null),Uc=Ca(0);function ky(e,t){e=Xa,dt(Uc,e),dt(Lr,t),Xa=e|t.baseLanes}function qh(){dt(Uc,Xa),dt(Lr,Lr.current)}function u0(){Xa=Uc.current,Xt(Lr),Xt(Uc)}var Jt=Ca(null),an=null;function Mr(e){var t=e.alternate;dt(Ft,Ft.current&1),dt(Jt,e),an===null&&(t===null||Lr.current!==null||t.memoizedState!==null)&&(an=e)}function Yh(e){dt(Ft,Ft.current),dt(Jt,e),an===null&&(an=e)}function Q1(e){e.tag===22?(dt(Ft,Ft.current),dt(Jt,e),an===null&&(an=e)):Rr()}function Rr(){dt(Ft,Ft.current),dt(Jt,Jt.current)}function Mn(e){Xt(Jt),an===e&&(an=null),Xt(Ft)}var Ft=Ca(0);function vo(e,t){dt(Jt,Jt.current),dt(Ft,t)}function c0(e){Xt(Ft),Xt(Jt),an===e&&(an=null)}function Hc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||wm(n)||U0(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Va=0,ke=null,at=null,Nt=null,$c=!1,Rs=!1,Ui=!1,Lc=0,go=0,Ds=null,sT=0;function xt(){throw Error(Q(321))}function d0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!$n(e[n],t[n]))return!1;return!0}function f0(e,t,n,a,r,i){return Va=i,ke=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ae.H=e===null||e.memoizedState===null?zb:jb,Ui=!1,i=n(a,r),Ui=!1,Rs&&(i=X1(t,n,a,r)),Z1(e),i}function Z1(e){Ae.H=qc;var t=at!==null&&at.next!==null;if(Va=0,Nt=at=ke=null,$c=!1,go=0,Ds=null,t)throw Error(Q(300));e===null||Ot||(e=e.dependencies,e!==null&&kc(e)&&(Ot=!0))}function X1(e,t,n,a){ke=e;var r=0;do{if(Rs&&(Ds=null),go=0,Rs=!1,25<=r)throw Error(Q(301));if(r+=1,Nt=at=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}Ae.H=mT,i=t(n,a)}while(Rs);return i}function lT(){var e=Ae.H,t=e.useState()[0];return t=typeof t.then=="function"?Ho(t):t,e=e.useState()[0],(at!==null?at.memoizedState:null)!==e&&(ke.flags|=1024),t}function h0(){var e=Lc!==0;return Lc=0,e}function m0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function p0(e){if($c){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}$c=!1}Va=0,Nt=at=ke=null,Rs=!1,go=Lc=0,Ds=null}function dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Nt===null?ke.memoizedState=Nt=e:Nt=Nt.next=e,Nt}function zt(){if(at===null){var e=ke.alternate;e=e!==null?e.memoizedState:null}else e=at.next;var t=Nt===null?ke.memoizedState:Nt.next;if(t!==null)Nt=t,at=e;else{if(e===null)throw ke.alternate===null?Error(Q(467)):Error(Q(310));at=e,e={memoizedState:at.memoizedState,baseState:at.baseState,baseQueue:at.baseQueue,queue:at.queue,next:null},Nt===null?ke.memoizedState=Nt=e:Nt=Nt.next=e}return Nt}function Td(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Ho(e){var t=go;return go+=1,Ds===null&&(Ds=[]),e=P1(Ds,e,t),t=ke,(Nt===null?t.memoizedState:Nt.next)===null&&(t=t.alternate,Ae.H=t===null||t.memoizedState===null?zb:jb),e}function Ed(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Ho(e);if(e.$$typeof===Yw)return;if(e.$$typeof===Sa)return Zt(e)}throw Error(Q(438,String(e)))}function y0(e){var t=null,n=ke.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=ke.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(r){return r.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Td(),ke.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=qw;return t.index++,n}function Qa(e,t){return typeof t=="function"?t(e):t}function rc(e){var t=zt();return v0(t,at,e)}function v0(e,t,n){var a=e.queue;if(a===null)throw Error(Q(311));a.lastRenderedReducer=n;var r=e.baseQueue,i=a.pending;if(i!==null){if(r!==null){var l=r.next;r.next=i.next,i.next=l}t.baseQueue=r=i,a.pending=null}if(i=e.baseState,r===null)e.memoizedState=i;else{t=r.next;var c=l=null,f=null,h=t,p=!1;do{var g=h.lane&-536870913;if(g!==h.lane?(Ye&g)===g:(Va&g)===g){var y=h.revertLane;if(y===0)f!==null&&(f=f.next={lane:0,revertLane:0,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),g===ki&&(p=!0);else if((Va&y)===y){h=h.next,y===ki&&(p=!0);continue}else g={lane:0,revertLane:h.revertLane,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},f===null?(c=f=g,l=i):f=f.next=g,ke.lanes|=y,Yr|=y;g=h.action,Ui&&n(i,g),i=h.hasEagerState?h.eagerState:n(i,g)}else y={lane:g,revertLane:h.revertLane,gesture:h.gesture,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},f===null?(c=f=y,l=i):f=f.next=y,ke.lanes|=g,Yr|=g;h=h.next}while(h!==null&&h!==t);if(f===null?l=i:f.next=c,!$n(i,e.memoizedState)&&(Ot=!0,p&&(n=As,n!==null)))throw n;e.memoizedState=i,e.baseState=l,e.baseQueue=f,a.lastRenderedState=i}return r===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function Lf(e){var t=zt(),n=t.queue;if(n===null)throw Error(Q(311));n.lastRenderedReducer=e;var a=n.dispatch,r=n.pending,i=t.memoizedState;if(r!==null){n.pending=null;var l=r=r.next;do i=e(i,l.action),l=l.next;while(l!==r);$n(i,t.memoizedState)||(Ot=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,a]}function F1(e,t,n){var a=ke,r=zt(),i=He;if(i){if(n===void 0)throw Error(Q(407));n=n()}else n=t();var l=!$n((at||r).memoizedState,n);if(l&&(r.memoizedState=n,Ot=!0),r=r.queue,g0(eb.bind(null,a,r,e),[e]),e=r.getSnapshot!==t||l||Nt!==null&&(Nt.memoizedState.tag&1)!==0,Gs(e?9:8,{destroy:void 0},J1.bind(null,a,r,n,t),null),e){if(a.flags|=2048,rt===null)throw Error(Q(349));i||Va&127||W1(a,t,n)}return n}function W1(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ke.updateQueue,t===null?(t=Td(),ke.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function J1(e,t,n,a){t.value=n,t.getSnapshot=a,tb(t)&&nb(e)}function eb(e,t,n){return n(function(){tb(t)&&nb(e)})}function tb(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!$n(e,n)}catch{return!0}}function nb(e){var t=Gi(e,2);t!==null&&En(t,e,2)}function Ph(e){var t=dn();if(typeof e=="function"){var n=e;if(e=n(),Ui){xr(!0);try{n()}finally{xr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:e},t}function ab(e,t,n,a){return e.baseState=n,v0(e,at,typeof a=="function"?a:Qa)}function oT(e,t,n,a,r){if(jd(e))throw Error(Q(485));if(e=t.action,e!==null){var i={payload:r,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){i.listeners.push(l)}};Ae.T!==null?n(!0):i.isTransition=!1,a(i),n=t.pending,n===null?(i.next=t.pending=i,rb(t,i)):(i.next=n.next,t.pending=n.next=i)}}function rb(e,t){var n=t.action,a=t.payload,r=e.state;if(t.isTransition){var i=Ae.T,l={};l.types=i!==null?i.types:null,Ae.T=l;try{var c=n(r,a),f=Ae.S;f!==null&&f(l,c),By(e,t,c)}catch(h){Ih(e,t,h)}finally{i!==null&&l.types!==null&&(i.types=l.types),Ae.T=i}}else try{i=n(r,a),By(e,t,i)}catch(h){Ih(e,t,h)}}function By(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Uy(e,t,a)},function(a){return Ih(e,t,a)}):Uy(e,t,n)}function Uy(e,t,n){t.status="fulfilled",t.value=n,ib(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,rb(e,n)))}function Ih(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,ib(t),t=t.next;while(t!==a)}e.action=null}function ib(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function sb(e,t){return t}function Hy(e,t){if(He){var n=rt.formState;if(n!==null){e:{var a=ke;if(He){if(ut){t:{for(var r=ut,i=Jn;r.nodeType!==8;){if(!i){r=null;break t}if(r=ea(r.nextSibling),r===null){r=null;break t}}i=r.data,r=i==="F!"||i==="F"?r:null}if(r){ut=ea(r.nextSibling),a=r.data==="F!";break e}}$r(a)}a=!1}a&&(t=n[0])}}return n=dn(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sb,lastRenderedState:t},n.queue=a,n=wb.bind(null,ke,a),a.dispatch=n,a=Ph(!1),i=w0.bind(null,ke,!1,a.queue),a=dn(),r={state:t,dispatch:null,action:e,pending:null},a.queue=r,n=oT.bind(null,ke,r,i,n),r.dispatch=n,a.memoizedState=e,[t,n,!1]}function $y(e){var t=zt();return lb(t,at,e)}function lb(e,t,n){if(t=v0(e,t,sb)[0],e=rc(Qa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=Ho(t)}catch(l){throw l===ul?wd:l}else a=t;t=zt();var r=t.queue,i=r.dispatch;return n!==t.memoizedState&&(ke.flags|=2048,Gs(9,{destroy:void 0},uT.bind(null,r,n),null)),[a,i,e]}function uT(e,t){e.action=t}function Ly(e){var t=zt(),n=at;if(n!==null)return lb(t,n,e);zt(),t=t.memoizedState,n=zt();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Gs(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=ke.updateQueue,t===null&&(t=Td(),ke.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function ob(){return zt().memoizedState}function ic(e,t,n,a){var r=dn();ke.flags|=e,r.memoizedState=Gs(1|t,{destroy:void 0},n,a===void 0?null:a)}function zd(e,t,n,a){var r=zt();a=a===void 0?null:a;var i=r.memoizedState.inst;at!==null&&a!==null&&d0(a,at.memoizedState.deps)?r.memoizedState=Gs(t,i,n,a):(ke.flags|=e,r.memoizedState=Gs(1|t,i,n,a))}function qy(e,t){ic(8390656,8,e,t)}function g0(e,t){zd(2048,8,e,t)}function cT(e){ke.flags|=4;var t=ke.updateQueue;if(t===null)t=Td(),ke.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ub(e){var t=zt().memoizedState;return cT({ref:t,nextImpl:e}),function(){if(Ze&2)throw Error(Q(440));return t.impl.apply(void 0,arguments)}}function cb(e,t){return zd(4,2,e,t)}function db(e,t){return zd(4,4,e,t)}function fb(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hb(e,t,n){n=n!=null?n.concat([e]):null,zd(4,4,fb.bind(null,t,e),n)}function b0(){}function mb(e,t){var n=zt();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&d0(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function pb(e,t){var n=zt();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&d0(t,a[1]))return a[0];if(a=e(),Ui){xr(!0);try{e()}finally{xr(!1)}}return n.memoizedState=[a,t],a}function x0(e,t,n){return n===void 0||Va&1073741824&&!(Ye&261930)?e.memoizedState=t:(e.memoizedState=n,e=l2(),ke.lanes|=e,Yr|=e,n)}function yb(e,t,n,a){return $n(n,t)?n:Lr.current!==null?(e=x0(e,n,a),$n(e,t)||(Ot=!0),e):!(Va&106)||Va&1073741824&&!(Ye&261930)?(Ot=!0,e.memoizedState=n):(e=l2(),ke.lanes|=e,Yr|=e,t)}function vb(e,t,n,a,r){var i=Xe.p;Xe.p=i!==0&&8>i?i:8;var l=Ae.T,c={};c.types=l!==null?l.types:null,Ae.T=c,w0(e,!1,t,n);try{var f=r(),h=Ae.S;if(h!==null&&h(c,f),f!==null&&typeof f=="object"&&typeof f.then=="function"){var p=iT(f,a);eo(e,t,p,Hn(e))}else eo(e,t,a,Hn(e))}catch(g){eo(e,t,{then:function(){},status:"rejected",reason:g},Hn())}finally{Xe.p=i,l!==null&&c.types!==null&&(l.types=c.types),Ae.T=l}}function dT(){}function Kh(e,t,n,a){if(e.tag!==5)throw Error(Q(476));var r=gb(e).queue;vb(e,r,t,Ei,n===null?dT:function(){return bb(e),n(a)})}function gb(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ei,baseState:Ei,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:Ei},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function bb(e){var t=gb(e);t.next===null&&(t=e.alternate.memoizedState),eo(e,t.next.queue,{},Hn())}function S0(){return Zt(Js)}function xb(){return zt().memoizedState}function Sb(){return zt().memoizedState}function fT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Hn();e=_r(n);var a=Ar(t,e,n);a!==null&&(En(a,t,n),Fl(a,t,n)),t={cache:i0()},e.payload=t;return}t=t.return}}function hT(e,t,n){var a=Hn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},jd(e)?Tb(t,n):(n=n0(e,t,n,a),n!==null&&(En(n,e,a),Eb(n,t,a)))}function wb(e,t,n){var a=Hn();eo(e,t,n,a)}function eo(e,t,n,a){var r={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(jd(e))Tb(t,r);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,c=i(l,n);if(r.hasEagerState=!0,r.eagerState=c,$n(c,l))return xd(e,t,r,0),rt===null&&bd(),!1}catch{}finally{}if(n=n0(e,t,r,a),n!==null)return En(n,e,a),Eb(n,t,a),!0}return!1}function w0(e,t,n,a){if(a={lane:2,revertLane:R0(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},jd(e)){if(t)throw Error(Q(479))}else t=n0(e,n,a,2),t!==null&&En(t,e,2)}function jd(e){var t=e.alternate;return e===ke||t!==null&&t===ke}function Tb(e,t){Rs=$c=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Eb(e,t,n){if(n&4194048){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,o1(e,n)}}var qc={readContext:Zt,use:Ed,useCallback:xt,useContext:xt,useEffect:xt,useImperativeHandle:xt,useLayoutEffect:xt,useInsertionEffect:xt,useMemo:xt,useReducer:xt,useRef:xt,useState:xt,useDebugValue:xt,useDeferredValue:xt,useTransition:xt,useSyncExternalStore:xt,useId:xt,useHostTransitionStatus:xt,useFormState:xt,useActionState:xt,useOptimistic:xt,useMemoCache:xt,useCacheRefresh:xt,useEffectEvent:xt},zb={readContext:Zt,use:Ed,useCallback:function(e,t){return dn().memoizedState=[e,t===void 0?null:t],e},useContext:Zt,useEffect:qy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ic(4194308,4,fb.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ic(4194308,4,e,t)},useInsertionEffect:function(e,t){ic(4,2,e,t)},useMemo:function(e,t){var n=dn();t=t===void 0?null:t;var a=e();if(Ui){xr(!0);try{e()}finally{xr(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=dn();if(n!==void 0){var r=n(t);if(Ui){xr(!0);try{n(t)}finally{xr(!1)}}}else r=t;return a.memoizedState=a.baseState=r,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:r},a.queue=e,e=e.dispatch=hT.bind(null,ke,e),[a.memoizedState,e]},useRef:function(e){var t=dn();return e={current:e},t.memoizedState=e},useState:function(e){e=Ph(e);var t=e.queue,n=wb.bind(null,ke,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:b0,useDeferredValue:function(e,t){var n=dn();return x0(n,e,t)},useTransition:function(){var e=Ph(!1);return e=vb.bind(null,ke,e.queue,!0,!1),dn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=ke,r=dn();if(He){if(n===void 0)throw Error(Q(407));n=n()}else{if(n=t(),rt===null)throw Error(Q(349));Ye&127||W1(a,t,n)}r.memoizedState=n;var i={value:n,getSnapshot:t};return r.queue=i,qy(eb.bind(null,a,i,e),[e]),a.flags|=2048,Gs(9,{destroy:void 0},J1.bind(null,a,i,n,t),null),n},useId:function(){var e=dn(),t=rt.identifierPrefix;if(He){var n=Ea,a=Ta;n=(a&~(1<<32-Un(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Lc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=sT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:S0,useFormState:Hy,useActionState:Hy,useOptimistic:function(e){var t=dn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=w0.bind(null,ke,!0,n),n.dispatch=t,[e,t]},useMemoCache:y0,useCacheRefresh:function(){return dn().memoizedState=fT.bind(null,ke)},useEffectEvent:function(e){var t=dn(),n={impl:e};return t.memoizedState=n,function(){if(Ze&2)throw Error(Q(440));return n.impl.apply(void 0,arguments)}}},jb={readContext:Zt,use:Ed,useCallback:mb,useContext:Zt,useEffect:g0,useImperativeHandle:hb,useInsertionEffect:cb,useLayoutEffect:db,useMemo:pb,useReducer:rc,useRef:ob,useState:function(){return rc(Qa)},useDebugValue:b0,useDeferredValue:function(e,t){var n=zt();return yb(n,at.memoizedState,e,t)},useTransition:function(){var e=rc(Qa)[0],t=zt().memoizedState;return[typeof e=="boolean"?e:Ho(e),t]},useSyncExternalStore:F1,useId:xb,useHostTransitionStatus:S0,useFormState:$y,useActionState:$y,useOptimistic:function(e,t){var n=zt();return ab(n,at,e,t)},useMemoCache:y0,useCacheRefresh:Sb,useEffectEvent:ub},mT={readContext:Zt,use:Ed,useCallback:mb,useContext:Zt,useEffect:g0,useImperativeHandle:hb,useInsertionEffect:cb,useLayoutEffect:db,useMemo:pb,useReducer:Lf,useRef:ob,useState:function(){return Lf(Qa)},useDebugValue:b0,useDeferredValue:function(e,t){var n=zt();return at===null?x0(n,e,t):yb(n,at.memoizedState,e,t)},useTransition:function(){var e=Lf(Qa)[0],t=zt().memoizedState;return[typeof e=="boolean"?e:Ho(e),t]},useSyncExternalStore:F1,useId:xb,useHostTransitionStatus:S0,useFormState:Ly,useActionState:Ly,useOptimistic:function(e,t){var n=zt();return at!==null?ab(n,at,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:y0,useCacheRefresh:Sb,useEffectEvent:ub};function qf(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:it({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Gh={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=Hn(),r=_r(a);r.payload=t,n!=null&&(r.callback=n),t=Ar(e,r,a),t!==null&&(En(t,e,a),Fl(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=Hn(),r=_r(a);r.tag=1,r.payload=t,n!=null&&(r.callback=n),t=Ar(e,r,a),t!==null&&(En(t,e,a),Fl(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Hn(),a=_r(n);a.tag=2,t!=null&&(a.callback=t),t=Ar(e,a,n),t!==null&&(En(t,e,n),Fl(t,e,n))}};function Yy(e,t,n,a,r,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,i,l):t.prototype&&t.prototype.isPureReactComponent?!ho(n,a)||!ho(r,i):!0}function Py(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Gh.enqueueReplaceState(t,t.state,null)}function Hi(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=it({},n));for(var r in e)n[r]===void 0&&(n[r]=e[r])}return n}function Nb(e){Ac(e)}function Cb(e){console.error(e)}function Ob(e){Ac(e)}function Yc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Iy(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function Vh(e,t,n){return n=_r(n),n.tag=3,n.payload={element:null},n.callback=function(){Yc(e,t)},n}function _b(e){return e=_r(e),e.tag=3,e}function Ab(e,t,n,a){var r=n.type.getDerivedStateFromError;if(typeof r=="function"){var i=a.value;e.payload=function(){return r(i)},e.callback=function(){Iy(t,n,a)}}var l=n.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){Iy(t,n,a),typeof r!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var c=a.stack;this.componentDidCatch(a.value,{componentStack:c!==null?c:""})})}function pT(e,t,n,a,r){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&Ri(t,n,r,!0),n=Jt.current,n!==null){switch(n.tag){case 31:case 13:case 19:return an===null?Xc():n.alternate===null&&wt===0&&(wt=3),n.flags&=-257,n.flags|=65536,n.lanes=r,a===Bc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Qf(e,a,r)),!1;case 22:return n.flags|=65536,a===Bc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Qf(e,a,r)),!1}throw Error(Q(435,n.tag))}return Qf(e,a,r),Xc(),!1}if(He)return t=Jt.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=r,a!==kh&&(e=Error(Q(422),{cause:a}),po(Wn(e,n)))):(a!==kh&&(t=Error(Q(423),{cause:a}),po(Wn(t,n))),e=e.current.alternate,e.flags|=65536,r&=-r,e.lanes|=r,a=Wn(a,n),r=Vh(e.stateNode,a,r),$f(e,r),wt!==4&&(wt=2)),!1;var i=Error(Q(520),{cause:a});if(i=Wn(i,n),ro===null?ro=[i]:ro.push(i),wt!==4&&(wt=2),t===null)return!0;a=Wn(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=r&-r,n.lanes|=e,e=Vh(n.stateNode,a,e),$f(n,e),!1;case 1:if(t=n.type,i=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Dr===null||!Dr.has(i))))return n.flags|=65536,r&=-r,n.lanes|=r,r=_b(r),Ab(r,e,n,a),$f(n,r),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var T0=Error(Q(461)),Ot=!1;function Dt(e,t,n,a){t.child=e===null?K1(t,null,n,a):Bi(t,e.child,n,a)}function Ky(e,t,n,a,r){n=n.render;var i=t.ref;if("ref"in a){var l={};for(var c in a)c!=="ref"&&(l[c]=a[c])}else l=a;return Di(t),a=f0(e,t,n,l,i,r),c=h0(),e!==null&&!Ot?(m0(e,t,r),Za(e,t,r)):(He&&c&&Sd(t),t.flags|=1,Dt(e,t,a,r),t.child)}function Gy(e,t,n,a,r){if(e===null){var i=n.type;return typeof i=="function"&&!a0(i)&&i.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=i,Mb(e,t,i,a,r)):(e=tc(n.type,null,a,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!z0(e,r)){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:ho,n(l,a)&&e.ref===t.ref)return Za(e,t,r)}return t.flags|=1,e=Ya(i,a),e.ref=t.ref,e.return=t,t.child=e}function Mb(e,t,n,a,r){if(e!==null){var i=e.memoizedProps;if(ho(i,a)&&e.ref===t.ref)if(Ot=!1,t.pendingProps=a=i,z0(e,r))e.flags&131072&&(Ot=!0);else return t.lanes=e.lanes,Za(e,t,r)}return Qh(e,t,n,a,r)}function Rb(e,t,n,a){var r=a.children,i=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if(t.flags&128){if(i=i!==null?i.baseLanes|n:n,e!==null){for(a=t.child=e.child,r=0;a!==null;)r=r|a.lanes|a.childLanes,a=a.sibling;a=r&~i}else a=0,t.child=null;return Vy(e,t,i,n,a)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&ac(t,i!==null?i.cachePool:null),i!==null?ky(t,i):qh(),Q1(t);else return a=t.lanes=536870912,Vy(e,t,i!==null?i.baseLanes|n:n,n,a)}else i!==null?(ac(t,i.cachePool),ky(t,i),Rr(),t.memoizedState=null):(e!==null&&ac(t,null),qh(),Rr());return Dt(e,t,r,n),t.child}function to(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Vy(e,t,n,a,r){var i=s0();return i=i===null?null:{parent:Ct._currentValue,pool:i},t.memoizedState={baseLanes:n,cachePool:i},e!==null&&ac(t,null),qh(),Q1(t),e!==null&&Ri(e,t,a,!0),t.childLanes=r,null}function sc(e,t){return t=Nd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Qy(e,t,n){return Bi(t,e.child,null,n),e=sc(t,t.pendingProps),e.flags|=2,Mn(t),t.memoizedState=null,e}function yT(e,t,n){var a=t.pendingProps,r=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(He){if(a.mode==="hidden")return e=sc(t,a),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},to(null,e);if(Yh(t),(e=ut)?(e=M2(e,Jn),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Hr!==null?{id:Ta,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},n=H1(e),n.return=t,t.child=n,Yt=t,ut=null)):e=null,e===null)throw $r(t);return t.lanes=536870912,null}return sc(t,a)}var i=e.memoizedState;if(i!==null){var l=i.dehydrated;if(Yh(t),r)if(t.flags&256)t.flags&=-257,t=Qy(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(Q(558));else if(Ot||Ri(e,t,n,!1),r=(n&e.childLanes)!==0,Ot||r){if(Lr.current===null){if(a=rt,a!==null&&(l=u1(a,n),l!==0&&l!==i.retryLane))throw i.retryLane=l,Gi(e,l),En(a,e,l),T0;Xc()}t=Qy(e,t,n)}else e=i.treeContext,ut=ea(l.nextSibling),Yt=t,He=!0,Or=null,Jn=!1,e!==null&&L1(t,e),t=sc(t,a),t.flags|=134221824;return t}return e=Ya(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function us(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(Q(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Qh(e,t,n,a,r){return Di(t),n=f0(e,t,n,a,void 0,r),a=h0(),e!==null&&!Ot?(m0(e,t,r),Za(e,t,r)):(He&&a&&Sd(t),t.flags|=1,Dt(e,t,n,r),t.child)}function Zy(e,t,n,a,r,i){return Di(t),t.updateQueue=null,n=X1(t,a,n,r),Z1(e),a=h0(),e!==null&&!Ot?(m0(e,t,i),Za(e,t,i)):(He&&a&&Sd(t),t.flags|=1,Dt(e,t,n,i),t.child)}function Xy(e,t,n,a,r){if(Di(t),t.stateNode===null){var i=Ss,l=n.contextType;typeof l=="object"&&l!==null&&(i=Zt(l)),i=new n(a,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Gh,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=a,i.state=t.memoizedState,i.refs={},o0(t),l=n.contextType,i.context=typeof l=="object"&&l!==null?Zt(l):Ss,i.state=t.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(qf(t,n,l,a),i.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(l=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),l!==i.state&&Gh.enqueueReplaceState(i,i.state,null),Jl(t,a,i,r),Wl(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){i=t.stateNode;var c=t.memoizedProps,f=Hi(n,c);i.props=f;var h=i.context,p=n.contextType;l=Ss,typeof p=="object"&&p!==null&&(l=Zt(p));var g=n.getDerivedStateFromProps;p=typeof g=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,p||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||h!==l)&&Py(t,i,a,l),vr=!1;var y=t.memoizedState;i.state=y,Jl(t,a,i,r),Wl(),h=t.memoizedState,c||y!==h||vr?(typeof g=="function"&&(qf(t,n,g,a),h=t.memoizedState),(f=vr||Yy(t,n,f,a,y,h,l))?(p||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=h),i.props=a,i.state=h,i.context=l,a=f):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{i=t.stateNode,$h(e,t),l=t.memoizedProps,p=Hi(n,l),i.props=p,g=t.pendingProps,y=i.context,h=n.contextType,f=Ss,typeof h=="object"&&h!==null&&(f=Zt(h)),c=n.getDerivedStateFromProps,(h=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(l!==g||y!==f)&&Py(t,i,a,f),vr=!1,y=t.memoizedState,i.state=y,Jl(t,a,i,r),Wl();var S=t.memoizedState;l!==g||y!==S||vr||e!==null&&e.dependencies!==null&&kc(e.dependencies)?(typeof c=="function"&&(qf(t,n,c,a),S=t.memoizedState),(p=vr||Yy(t,n,p,a,y,S,f)||e!==null&&e.dependencies!==null&&kc(e.dependencies))?(h||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(a,S,f),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(a,S,f)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=S),i.props=a,i.state=S,i.context=f,a=p):(typeof i.componentDidUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),a=!1)}return i=a,us(e,t),a=(t.flags&128)!==0,i||a?(i=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&a?(t.child=Bi(t,e.child,null,r),t.child=Bi(t,null,n,r)):Dt(e,t,n,r),t.memoizedState=i.state,e=t.child):e=Za(e,t,r),e}function Fy(e,t,n,a){return Mi(),t.flags|=256,Dt(e,t,n,a),t.child}var Zh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Xh(e){return{baseLanes:e,cachePool:Y1()}}function Fh(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Dn),e}function Db(e,t,n){var a=t.pendingProps,r=!1,i=(t.flags&128)!==0,l;if((l=i)||(l=e!==null&&e.memoizedState===null?!1:(Ft.current&2)!==0),l&&(r=!0,t.flags&=-129),l=(t.flags&32)!==0,t.flags&=-33,e===null){if(He){if(r?Mr(t):Rr(),(e=ut)?(e=M2(e,Jn),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Hr!==null?{id:Ta,overflow:Ea}:null,retryLane:536870912,hydrationErrors:null},n=H1(e),n.return=t,t.child=n,Yt=t,ut=null)):e=null,e===null)throw $r(t);return U0(e)?t.lanes=32:t.lanes=536870912,null}return i=a.children,a=a.fallback,r?(Rr(),r=t.mode,i=Nd({mode:"hidden",children:i},r),a=zi(a,r,n,null),i.return=t,a.return=t,i.sibling=a,t.child=i,a=t.child,a.memoizedState=Xh(n),a.childLanes=Fh(e,l,n),t.memoizedState=Zh,to(null,a)):(Mr(t),E0(t,i))}var c=e.memoizedState;if(c!==null){var f=c.dehydrated;if(f!==null)return vT(e,t,i,l,a,f,c,n)}return r?(Rr(),r=a.fallback,i=t.mode,c=e.child,f=c.sibling,a=Ya(c,{mode:"hidden",children:a.children}),a.subtreeFlags=c.subtreeFlags&1206910976,f!==null?r=Ya(f,r):(r=zi(r,i,n,null),r.flags|=2),r.return=t,a.return=t,a.sibling=r,t.child=a,to(null,a),a=t.child,r=e.child.memoizedState,r===null?r=Xh(n):(i=r.cachePool,i!==null?(c=Ct._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=Y1(),r={baseLanes:r.baseLanes|n,cachePool:i}),a.memoizedState=r,a.childLanes=Fh(e,l,n),t.memoizedState=Zh,to(e.child,a)):(Mr(t),n=e.child,e=n.sibling,n=Ya(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=n,t.memoizedState=null,n)}function E0(e,t){return t=Nd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Nd(e,t){return e=Tn(22,e,null,t),e.lanes=0,e}function Ru(e,t,n){return Bi(t,e.child,null,n),e=E0(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function vT(e,t,n,a,r,i,l,c){if(n)return t.flags&256?(Mr(t),t.flags&=-257,Ru(e,t,c)):t.memoizedState!==null?(Rr(),t.child=e.child,t.flags|=128,null):(Rr(),i=r.fallback,l=t.mode,r=Nd({mode:"visible",children:r.children},l),i=zi(i,l,c,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,Bi(t,e.child,null,c),r=t.child,r.memoizedState=Xh(c),r.childLanes=Fh(e,a,c),t.memoizedState=Zh,to(null,r));if(Mr(t),U0(i)){if(a=i.nextSibling&&i.nextSibling.dataset,a)var f=a.dgst;return a=f,a!==""&&(r=Error(Q(419)),r.stack="",r.digest=a,po({value:r,source:null,stack:null})),Ru(e,t,c)}if(Ot||Ri(e,t,c,!1),a=(c&e.childLanes)!==0,Ot||a){if(Lr.current!==null)return Ru(e,t,c);if(a=rt,a!==null&&(r=u1(a,c),r!==0&&r!==l.retryLane))throw l.retryLane=r,Gi(e,r),En(a,e,r),T0;return wm(i)||Xc(),Ru(e,t,c)}return wm(i)?(t.flags|=192,t.child=e.child,null):(e=l.treeContext,ut=ea(i.nextSibling),Yt=t,He=!0,Or=null,Jn=!1,e!==null&&L1(t,e),t=E0(t,r.children),t.flags|=134221824,t)}function Wy(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),nc(e.return,t,n)}function Jy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Hc(n)===null&&(t=e),e=e.sibling}return t}function Du(e,t,n,a,r,i){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:r,treeForkCount:i}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=a,l.tail=n,l.tailMode=r,l.treeForkCount=i)}function Yf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Wh(e,t,n){var a=t.pendingProps,r=a.revealOrder,i=a.tail;a=a.children;var l=Ft.current;if(t.flags&128)return vo(t,l),null;var c=(l&2)!==0;if(c?(l=l&1|2,t.flags|=128):l&=1,vo(t,l),r==="backwards"&&e!==null?(Yf(e),Dt(e,t,a,n),Yf(e)):Dt(e,t,a,n),a=He?mo:0,!c&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Wy(e,n,t);else if(e.tag===19)Wy(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(r){case"backwards":n=Jy(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null,Yf(t)),Du(t,!0,r,null,i,a);break;case"unstable_legacy-backwards":for(n=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&Hc(e)===null){t.child=r;break}e=r.sibling,r.sibling=n,n=r,r=e}Du(t,!0,n,null,i,a);break;case"together":Du(t,!1,null,null,void 0,a);break;case"independent":t.memoizedState=null;break;default:n=Jy(t.child),n===null?(r=t.child,t.child=null):(r=n.sibling,n.sibling=null),Du(t,!1,r,n,i,a)}return t.child}function ev(e,t,n){var a=t.pendingProps;return wr(t,t.type,a.value),Dt(e,t,a.children,n),t.child}function Za(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Yr|=t.lanes,!(n&t.childLanes))if(e!==null){if(Ri(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(Q(153));if(t.child!==null){for(e=t.child,n=Ya(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ya(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function z0(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&kc(e)))}function gT(e,t,n){switch(t.tag){case 3:Nc(t,t.stateNode.containerInfo),wr(t,Ct,e.memoizedState.cache),Mi();break;case 27:case 5:zh(t);break;case 4:Nc(t,t.stateNode.containerInfo);break;case 10:wr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Yh(t),null;break;case 13:var a=t.memoizedState;if(a!==null){if(a.dehydrated!==null)return Mr(t),t.flags|=128,null;a=Ri(e,t,n,!1);var r=t.child.childLanes;return a||n&r?Db(e,t,n):(Mr(t),e=Za(e,t,n),e!==null?e.sibling:null)}Mr(t);break;case 19:if(t.flags&128)return Wh(e,t,n);if(r=(e.flags&128)!==0,a=(n&t.childLanes)!==0,a||(Ri(e,t,n,!1),a=(n&t.childLanes)!==0),r){if(a)return Wh(e,t,n);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),vo(t,Ft.current),a)break;return null;case 22:return t.lanes=0,Rb(e,t,n,t.pendingProps);case 24:wr(t,Ct,e.memoizedState.cache)}return Za(e,t,n)}function kb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ot=!0;else{if(!z0(e,n)&&!(t.flags&128))return Ot=!1,gT(e,t,n);Ot=!!(e.flags&131072)}else Ot=!1,He&&t.flags&1048576&&$1(t,mo,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=pi(t.elementType),t.type=e,typeof e=="function")a0(e)?(a=Hi(e,a),t.tag=1,t=Xy(null,t,e,a,n)):(t.tag=0,t=Qh(null,t,e,a,n));else{if(e!=null){var r=e.$$typeof;if(r===Im){t.tag=11,t=Ky(null,t,e,a,n);break e}else if(r===Km){t.tag=14,t=Gy(null,t,e,a,n);break e}else if(r===Sa){t.tag=10,t.type=e,t=ev(null,t,n);break e}}throw t=Th(e)||e,Error(Q(306,t,""))}}return t;case 0:return Qh(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,r=Hi(a,t.pendingProps),Xy(e,t,a,r,n);case 3:e:{if(Nc(t,t.stateNode.containerInfo),e===null)throw Error(Q(387));a=t.pendingProps;var i=t.memoizedState;r=i.element,$h(e,t),Jl(t,a,null,n);var l=t.memoizedState;if(a=l.cache,wr(t,Ct,a),a!==i.cache&&Uh(t,[Ct],n,!0),Wl(),a=l.element,i.isDehydrated)if(i={element:a,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Fy(e,t,a,n);break e}else if(a!==r){r=Wn(Error(Q(424)),t),po(r),t=Fy(e,t,a,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ut=ea(e.firstChild),Yt=t,He=!0,Or=null,Jn=!0,n=K1(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Mi(),a===r){t=Za(e,t,n);break e}Dt(e,t,a,n)}t=t.child}return t;case 26:return us(e,t),e===null?(n=zv(t.type,null,t.pendingProps,null))?t.memoizedState=n:He||(t.stateNode=E2(t.type,t.pendingProps,Cr.current,t)):t.memoizedState=zv(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return zh(t),e===null&&He&&(a=t.stateNode=R2(t.type,t.pendingProps,Cr.current),Yt=t,Jn=!0,r=ut,Qr(t.type)?(Tm=r,ut=ea(a.firstChild)):ut=r),Dt(e,t,t.pendingProps.children,n),us(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&He&&((r=a=ut)&&(a=fE(a,t.type,t.pendingProps,Jn),a!==null?(t.stateNode=a,Yt=t,ut=ea(a.firstChild),Jn=!1,r=!0):r=!1),r||$r(t)),zh(t),r=t.type,i=t.pendingProps,l=e!==null?e.memoizedProps:null,a=i.children,bm(r,i)?a=null:l!==null&&bm(r,l)&&(t.flags|=32),t.memoizedState!==null&&(r=f0(e,t,lT,null,null,n),Js._currentValue=r),us(e,t),Dt(e,t,a,n),t.child;case 6:return e===null&&He&&((e=n=ut)&&(n=hE(n,t.pendingProps,Jn),n!==null?(t.stateNode=n,Yt=t,ut=null,e=!0):e=!1),e||$r(t)),null;case 13:return Db(e,t,n);case 4:return Nc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Bi(t,null,a,n):Dt(e,t,a,n),t.child;case 11:return Ky(e,t,t.type,t.pendingProps,n);case 7:return a=t.pendingProps,us(e,t),Dt(e,t,a,n),t.child;case 8:return Dt(e,t,t.pendingProps.children,n),t.child;case 12:return Dt(e,t,t.pendingProps.children,n),t.child;case 10:return ev(e,t,n);case 9:return r=t.type._context,a=t.pendingProps.children,Di(t),r=Zt(r),a=a(r),t.flags|=1,Dt(e,t,a,n),t.child;case 14:return Gy(e,t,t.type,t.pendingProps,n);case 15:return Mb(e,t,t.type,t.pendingProps,n);case 19:return Wh(e,t,n);case 31:return yT(e,t,n);case 22:return Rb(e,t,n,t.pendingProps);case 24:return Di(t),a=Zt(Ct),e===null?(r=s0(),r===null&&(r=rt,i=i0(),r.pooledCache=i,i.refCount++,i!==null&&(r.pooledCacheLanes|=n),r=i),t.memoizedState={parent:a,cache:r},o0(t),wr(t,Ct,r)):(e.lanes&n&&($h(e,t),Jl(t,null,null,n),Wl()),r=e.memoizedState,i=t.memoizedState,r.parent!==a?(r={parent:a,cache:a},t.memoizedState=r,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=r),wr(t,Ct,a)):(a=i.cache,wr(t,Ct,a),a!==r.cache&&Uh(t,[Ct],n,!0))),Dt(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),a=t.pendingProps,a.name!=null&&a.name!=="auto"?t.flags|=e===null?18882560:18874368:He&&Sd(t),e!==null&&e.memoizedProps.name!==a.name?t.flags|=4194816:us(e,t),Dt(e,t,a.children,n),t.child;case 29:throw t.pendingProps}throw Error(Q(156,t.tag))}function ka(e){e.flags|=4}function Pf(e,t,n,a,r){var i;if((i=(e.mode&32)!==0)&&(i=n===null?Cv(t,a):Cv(t,a)&&(a.src!==n.src||a.srcSet!==n.srcSet)),i){if(e.flags|=16777216,(r&335544128)===r)if(e.stateNode.complete)e.flags|=8192;else if(c2())e.flags|=8192;else throw Ni=Bc,l0}else e.flags&=-16777217}function tv(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!U2(t))if(c2())e.flags|=8192;else throw Ni=Bc,l0}function ku(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?s1():536870912,e.lanes|=t,Vs|=t)}function Ol(e,t){if(!He)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ot(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags&1206910976,a|=r.flags&1206910976,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)n|=r.lanes|r.childLanes,a|=r.subtreeFlags,a|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function bT(e,t,n){var a=t.pendingProps;switch(r0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ot(t),null;case 1:return ot(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),Pa(Ct),Ps(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ns(t)?ka(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Hf())),ot(t),null;case 26:var r=t.type,i=t.memoizedState;return e===null?(ka(t),i!==null?(ot(t),tv(t,i)):(ot(t),Pf(t,r,null,a,n))):i?i!==e.memoizedState?(ka(t),ot(t),tv(t,i)):(ot(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&ka(t),ot(t),Pf(t,r,e,a,n)),null;case 27:if(Cc(t),n=Cr.current,r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&ka(t);else{if(!a){if(t.stateNode===null)throw Error(Q(166));return ot(t),t.subtreeFlags&=-33554433,null}e=za.current,ns(t)?Cy(t):(e=R2(r,a,n),t.stateNode=e,ka(t))}return ot(t),t.subtreeFlags&=-33554433,null;case 5:if(Cc(t),r=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&ka(t);else{if(!a){if(t.stateNode===null)throw Error(Q(166));return ot(t),t.subtreeFlags&=-33554433,null}if(i=za.current,ns(t))Cy(t);else{var l=So(Cr.current);switch(i){case 1:i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":i=l.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":i=l.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":i=l.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof a.is=="string"?l.createElement("select",{is:a.is}):l.createElement("select"),a.multiple?i.multiple=!0:a.size&&(i.size=a.size);break;default:i=typeof a.is=="string"?l.createElement(r,{is:a.is}):l.createElement(r)}}i[Qt]=t,i[jn]=a;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=i;e:switch(Wt(i,r,a),r){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&ka(t)}}return ot(t),t.subtreeFlags&=-33554433,Pf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&ka(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(Q(166));if(e=Cr.current,ns(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,r=Yt,r!==null)switch(r.tag){case 27:case 5:a=r.memoizedProps}e[Qt]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||w2(e.nodeValue,n)),e||$r(t,!0)}else e=So(e).createTextNode(a),e[Qt]=t,t.stateNode=e}return ot(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=ns(t),n!==null){if(e===null){if(!a)throw Error(Q(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Q(557));e[Qt]=t}else Mi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ot(t),e=!1}else n=Hf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Mn(t),t):(Mn(t),null);if(t.flags&128)throw Error(Q(558))}return ot(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(r=ns(t),a!==null&&a.dehydrated!==null){if(e===null){if(!r)throw Error(Q(318));if(r=t.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(Q(317));r[Qt]=t}else Mi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ot(t),r=!1}else r=Hf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=r),r=!0;if(!r)return t.flags&256?(Mn(t),t):(Mn(t),null)}return Mn(t),t.flags&128?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,r=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(r=a.alternate.memoizedState.cachePool.pool),i=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(i=a.memoizedState.cachePool.pool),i!==r&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ku(t,t.updateQueue),ot(t),null);case 4:return Ps(),e===null&&D0(t.stateNode.containerInfo),t.flags|=67108864,ot(t),null;case 10:return Pa(t.type),ot(t),null;case 19:if(c0(t),a=t.memoizedState,a===null)return ot(t),null;if(r=(t.flags&128)!==0,i=a.rendering,i===null)if(r)Ol(a,!1);else{if(wt!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(i=Hc(e),i!==null){for(t.flags|=128,Ol(a,!1),e=i.updateQueue,t.updateQueue=e,ku(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)U1(n,e),n=n.sibling;return vo(t,Ft.current&1|2),He&&Ua(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&kn()>Qc&&(t.flags|=128,r=!0,Ol(a,!1),t.lanes=4194304)}else{if(!r)if(e=Hc(i),e!==null){if(t.flags|=128,r=!0,e=e.updateQueue,t.updateQueue=e,ku(t,e),Ol(a,!0),a.tail===null&&a.tailMode!=="collapsed"&&a.tailMode!=="visible"&&!i.alternate&&!He)return ot(t),null}else 2*kn()-a.renderingStartTime>Qc&&n!==536870912&&(t.flags|=128,r=!0,Ol(a,!1),t.lanes=4194304);a.isBackwards?(i.sibling=t.child,t.child=i):(e=a.last,e!==null?e.sibling=i:t.child=i,a.last=i)}if(a.tail!==null){e=a.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return a.rendering=e,a.tail=e.sibling,a.renderingStartTime=kn(),e.sibling=null,i=Ft.current,i=r?i&1|2:i&1,a.tailMode==="visible"||a.tailMode==="collapsed"||!n||He?vo(t,i):(n=i,dt(Jt,t),dt(Ft,n),an===null&&(an=t)),He&&Ua(t,a.treeForkCount),e}return ot(t),null;case 22:case 23:return Mn(t),u0(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?n&536870912&&!(t.flags&128)&&(ot(t),t.subtreeFlags&6&&(t.flags|=8192)):ot(t),n=t.updateQueue,n!==null&&ku(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&Xt(ji),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Pa(Ct),ot(t),null;case 25:return null;case 30:return t.flags|=33554432,ot(t),null}throw Error(Q(156,t.tag))}function xT(e,t){switch(r0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Pa(Ct),Ps(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Cc(t),null;case 31:if(t.memoizedState!==null){if(Mn(t),t.alternate===null)throw Error(Q(340));Mi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Mn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(Q(340));Mi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return c0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Ps(),null;case 10:return Pa(t.type),null;case 22:case 23:return Mn(t),u0(),e!==null&&Xt(ji),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Pa(Ct),null;case 25:return null;default:return null}}function Bb(e,t){switch(r0(t),t.tag){case 3:Pa(Ct),Ps();break;case 26:case 27:case 5:Cc(t);break;case 4:Ps();break;case 31:t.memoizedState!==null&&Mn(t);break;case 13:Mn(t);break;case 19:c0(t);break;case 10:Pa(t.type);break;case 22:case 23:Mn(t),u0(),e!==null&&Xt(ji);break;case 24:Pa(Ct)}}function $o(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var r=a.next;n=r;do{if((n.tag&e)===e){a=void 0;var i=n.create,l=n.inst;a=i(),l.destroy=a}n=n.next}while(n!==r)}}catch(c){et(t,t.return,c)}}function qr(e,t,n){try{var a=t.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var i=r.next;a=i;do{if((a.tag&e)===e){var l=a.inst,c=l.destroy;if(c!==void 0){l.destroy=void 0,r=t;var f=n,h=c;try{h()}catch(p){et(r,f,p)}}}a=a.next}while(a!==i)}}catch(p){et(t,t.return,p)}}function Ub(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{V1(t,n)}catch(a){et(e,e.return,a)}}}function Hb(e,t,n){n.props=Hi(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){et(e,t,a)}}function ga(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:var r=e.stateNode,i=Ga(e.memoizedProps,r);(r.ref===null||r.ref.name!==i)&&(r.ref=N2(i)),a=r.ref;break;case 7:if(e.stateNode===null){var l=new Ln(e);zn(e.child,!1,cE,l,void 0,void 0),e.stateNode=l}a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(c){et(e,t,c)}}function Vt(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(r){et(e,t,r)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(r){et(e,t,r)}else n.current=null}function Pc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)A2(e.stateNode,t[n])}function nv(e){for(var t=e.return;t!==null&&(N0(t)&&A2(e.stateNode,t.stateNode),!j0(t));)t=t.return}function no(e){for(var t=e.return;t!==null&&(N0(t)&&dE(e.stateNode,t.stateNode),!j0(t));)t=t.return}function j0(e){return e.tag===5||e.tag===3||e.tag===27}function N0(e){return e&&e.tag===7&&e.stateNode!==null}function Jh(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(r){et(e,e.return,r)}}function If(e,t,n){try{var a=e.stateNode;GT(a,e.type,n,t),a[jn]=t}catch(r){et(e,e.return,r)}}function $b(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Qr(e.type)||e.tag===4}function Kf(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||$b(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Qr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function em(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(r,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(r),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=wa)),Pc(e,a),Qe=!0;else if(r!==4&&(r===27&&(Pc(e,a),a=null,Qr(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(em(e,t,n,a),e=e.sibling;e!==null;)em(e,t,n,a),e=e.sibling}function Ic(e,t,n,a){var r=e.tag;if(r===5||r===6)r=e.stateNode,t?n.insertBefore(r,t):n.appendChild(r),Pc(e,a),Qe=!0;else if(r!==4&&(r===27&&(Pc(e,a),a=null,Qr(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Ic(e,t,n,a),e=e.sibling;e!==null;)Ic(e,t,n,a),e=e.sibling}function Lb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,r=t.attributes;r.length;)t.removeAttributeNode(r[0]);Wt(t,a,n),t[Qt]=e,t[jn]=n}catch(i){et(e,e.return,i)}}var Kc=!1,Rn=null;function av(e){(e.tag===30||e.subtreeFlags&33554432)&&(Kc=!0)}var xa=null;function rv(){var e=xa;return xa=null,e}var wn=0;function cl(e,t,n,a,r){return wn=0,qb(e.child,t,n,a,r)}function qb(e,t,n,a,r){for(var i=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(a!==null){var c=xm(l);a.push(c),c.view&&(i=!0)}else i||xm(l).view&&(i=!0);Kc=!0,z2(l,wn===0?t:t+"_"+wn,n),wn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r||qb(e.child,t,n,a,r)&&(i=!0));e=e.sibling}return i}function Na(e,t){for(;e!==null;)e.tag===5?j2(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Na(e.child,t)),e=e.sibling}function lc(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(lc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(Q(544));var n=t.name;t=Wa(t.default,t.share),t!=="none"&&(cl(e,n,t,null,!1)||Na(e.child,!1))}e=e.sibling}}function tm(e,t){if(e.tag===30){var n=e.stateNode,a=e.memoizedProps,r=Ga(a,n),i=Wa(a.default,n.paired?a.share:a.enter);i!=="none"?cl(e,r,i,null,!1)?(lc(e),n.paired||t||Qs(e,a.onEnter)):Na(e.child,!1):lc(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)tm(e,t),e=e.sibling;else lc(e)}function nm(e){if(Rn!==null&&Rn.size!==0){var t=Rn;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,a=n.name;if(a!=null&&a!=="auto"){var r=t.get(a);if(r!==void 0){var i=Wa(n.default,n.share);if(i!=="none"&&(cl(e,a,i,null,!1)?(i=e.stateNode,r.paired=i,i.paired=r,Qs(e,n.onShare)):Na(e.child,!1)),t.delete(a),t.size===0)break}}}nm(e)}e=e.sibling}}}function am(e){if(e.tag===30){var t=e.memoizedProps,n=Ga(t,e.stateNode),a=Rn!==null?Rn.get(n):void 0,r=Wa(t.default,a!==void 0?t.share:t.exit);r!=="none"&&(cl(e,n,r,null,!1)?a!==void 0?(r=e.stateNode,a.paired=r,r.paired=a,Rn.delete(n),Qs(e,t.onShare)):Qs(e,t.onExit):Na(e.child,!1)),Rn!==null&&nm(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)am(e),e=e.sibling;else Rn!==null&&nm(e)}function Yb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ga(t,e.stateNode);t=Wa(t.default,t.update),e.flags&=-5,t!=="none"&&cl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Yb(e);e=e.sibling}}function rm(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Na(e.child,!1))}rm(e)}e=e.sibling}}function oc(e){if(e.tag===30)e.stateNode.paired=null,Na(e.child,!1),rm(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)oc(e),e=e.sibling;else rm(e)}function Pb(e){for(e=e.child;e!==null;)e.tag===30?Na(e.child,!1):e.subtreeFlags&33554432&&Pb(e),e=e.sibling}function C0(e,t,n,a,r,i,l){for(var c=!1;t!==null;){if(t.tag===5){var f=t.stateNode;if(i!==null&&wn<i.length){var h=i[wn],p=xm(f);(h.view||p.view)&&(c=!0);var g;if(g=(e.flags&4)===0)if(p.clip)g=!0;else{g=h.rect;var y=p.rect;g=g.y!==y.y||g.x!==y.x||g.height!==y.height||g.width!==y.width}g&&(e.flags|=4),p.abs?p=!h.abs:(h=h.rect,p=p.rect,p=h.height!==p.height||h.width!==p.width),p&&(e.flags|=32)}else e.flags|=32;e.flags&4&&z2(f,wn===0?n:n+"_"+wn,r),c&&e.flags&4||(xa===null&&(xa=[]),xa.push(f,wn===0?a:a+"_"+wn,t.memoizedProps)),wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l?e.flags|=t.flags&32:C0(e,t.child,n,a,r,i,l)&&(c=!0));t=t.sibling}return c}function Ib(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=e.stateNode,r=Ga(n,a),i=Wa(n.default,n.update),l;l=e.memoizedState,e.memoizedState=null,a=e;var c=e.child;wn=0,r=C0(a,c,r,r,i,l,!1),e.flags&4&&r&&Qs(e,n.onUpdate)}else e.subtreeFlags&33554432&&Ib(e);e=e.sibling}}var $t=!1,Fe=!1,ha=!1,Gf=!1,iv=typeof WeakSet=="function"?WeakSet:Set,Lt=null,ma=!1,Yl=!1,Gc=!1,im=!1;function ST(e,t,n){if(e=e.containerInfo,vm=el,e=O1(e),e0(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var i=r.anchorOffset,l=r.focusNode;r=r.focusOffset;try{a.nodeType,l.nodeType}catch{a=null;break e}var c=0,f=-1,h=-1,p=0,g=0,y=e,S=null;t:for(;;){for(var w;y!==a||i!==0&&y.nodeType!==3||(f=c+i),y!==l||r!==0&&y.nodeType!==3||(h=c+r),y.nodeType===3&&(c+=y.nodeValue.length),(w=y.firstChild)!==null;)S=y,y=w;for(;;){if(y===e)break t;if(S===a&&++p===i&&(f=c),S===l&&++g===r&&(h=c),(w=y.nextSibling)!==null)break;y=S,S=y.parentNode}y=w}a=f===-1||h===-1?null:{start:f,end:h}}else a=null}a=a||{start:0,end:0}}else a=null;for(gm={focusedElem:e,selectionRange:a},el=!1,n=(n&335544064)===n,Lt=t,t=n?9270:1024;Lt!==null;){if(e=Lt,n&&(a=e.deletions,a!==null))for(i=0;i<a.length;i++)n&&am(a[i]);if(e.alternate===null&&e.flags&2)n&&av(e),Bu(n);else{if(e.tag===22){if(a=e.alternate,e.memoizedState!==null){a!==null&&a.memoizedState===null&&n&&am(a),Bu(n);continue}else if(a!==null&&a.memoizedState!==null){n&&av(e),Bu(n);continue}}a=e.child,e.subtreeFlags&t&&a!==null?(a.return=e,Lt=a):(n&&Yb(e),Bu(n))}}Rn=null}function Bu(e){for(;Lt!==null;){var t=Lt,n=e,a=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(r&1024&&a!==null){n=void 0,r=a.memoizedProps,a=a.memoizedState;var i=t.stateNode;try{var l=Hi(t.type,r);n=i.getSnapshotBeforeUpdate(l,a),i.__reactInternalSnapshotBeforeUpdate=n}catch(c){et(t,t.return,c)}}break;case 3:if(r&1024){if(a=t.stateNode.containerInfo,n=a.nodeType,n===9)Sm(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Sm(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&a!==null&&(n=Ga(a.memoizedProps,a.stateNode),r=t.memoizedProps,r=Wa(r.default,r.update),r!=="none"&&cl(a,n,r,a.memoizedState=[],!0));break;default:if(r&1024)throw Error(Q(163))}if(a=t.sibling,a!==null){a.return=t.return,Lt=a;break}Lt=t.return}}function Kb(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:pa(e,n),a&4&&$o(5,n);break;case 1:if(pa(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(l){et(n,n.return,l)}else{var r=Hi(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(r,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){et(n,n.return,l)}}a&64&&Ub(n),a&512&&ga(n,n.return);break;case 3:if(pa(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{V1(e,t)}catch(l){et(n,n.return,l)}}break;case 27:t===null&&a&4&&Lb(n);case 26:case 5:pa(e,n),t===null&&a&4&&Jh(n),a&512&&ga(n,n.return);break;case 12:pa(e,n);break;case 31:pa(e,n),a&4&&Zb(e,n);break;case 13:pa(e,n),a&4&&Xb(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=RT.bind(null,n),mE(e,n))));break;case 22:if(a=n.memoizedState!==null||$t,!a){var i=t!==null&&t.memoizedState!==null||Fe;t=$t,r=Fe,$t=a,(Fe=i)&&!r?(a=2,n.subtreeFlags&8772&&(a|=1),la(e,n,a)):pa(e,n),$t=t,Fe=r}break;case 30:pa(e,n),a&512&&ga(n,n.return);break;case 7:a&512&&ga(n,n.return);default:pa(e,n)}}function sm(e,t){for(e=e.child;e!==null;)Gb(e,t),e=e.sibling}function Gb(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var a=n.style;typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"}else{var r=e.stateNode,i=e.memoizedProps.style,l=i!=null&&i.hasOwnProperty("display")?i.display:null;r.style.display=l==null||typeof l=="boolean"?"":(""+l).trim()}}catch(f){et(e,e.return,f)}lm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Qe=!0}catch(f){et(e,e.return,f)}break;case 18:try{var c=e.stateNode;t?bv(c,!0):bv(e.stateNode,!1)}catch(f){et(e,e.return,f)}break;case 22:case 23:e.memoizedState===null&&sm(e,t);break;default:sm(e,t)}}function lm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,a=t;switch(n.tag){case 4:Gb(n,a);break e;case 22:n.memoizedState===null&&lm(n,a);break e;default:lm(n,a)}}e=e.sibling}}function Vb(e){var t=e.alternate;t!==null&&(e.alternate=null,Vb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&pd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var pt=null,bn=!1;function ia(e,t,n){for(n=n.child;n!==null;)Qb(e,t,n),n=n.sibling}function Qb(e,t,n){if(Bn&&typeof Bn.onCommitFiberUnmount=="function")try{Bn.onCommitFiberUnmount(Mo,n)}catch{}switch(n.tag){case 26:Fe||Vt(n,t),ia(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Fe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Fe||Vt(n,t),no(n);var a=pt,r=bn;Qr(n.type)&&(pt=n.stateNode,bn=!1),ia(e,t,n),D2(n.stateNode,n.type,n.memoizedProps),pt=a,bn=r;break;case 5:Fe||Vt(n,t),no(n);case 6:if(n.tag===6&&no(n),a=pt,r=bn,pt=null,ia(e,t,n),pt=a,bn=r,pt!==null)if(bn)try{(pt.nodeType===9?pt.body:pt.nodeName==="HTML"?pt.ownerDocument.body:pt).removeChild(n.stateNode),Qe=!0}catch(i){et(n,t,i)}else try{pt.removeChild(n.stateNode),Qe=!0}catch(i){et(n,t,i)}break;case 18:pt!==null&&(bn?(e=pt,gv(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),tl(e)):gv(pt,n.stateNode));break;case 4:a=pt,r=bn,pt=n.stateNode.containerInfo,bn=!0,ia(e,t,n),pt=a,bn=r;break;case 0:case 11:case 14:case 15:qr(2,n,t),Fe||qr(4,n,t),ia(e,t,n);break;case 1:Fe||(Vt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Hb(n,t,a)),ia(e,t,n);break;case 21:ia(e,t,n);break;case 22:Fe=(a=Fe)||n.memoizedState!==null,ia(e,t,n),Fe=a;break;case 30:Vt(n,t),ia(e,t,n);break;case 7:Fe||Vt(n,t),ia(e,t,n);break;default:ia(e,t,n)}}function Zb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{tl(e)}catch(n){et(t,t.return,n)}}}function Xb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{tl(e)}catch(n){et(t,t.return,n)}}function wT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new iv),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new iv),t;default:throw Error(Q(435,e.tag))}}function Uu(e,t){var n=wT(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var r=DT.bind(null,e,a);a.then(r,r)}})}function un(e,t,n){var a=t.deletions;if(a!==null)for(var r=0;r<a.length;r++){var i=a[r],l=e,c=t,f=c;e:for(;f!==null;){switch(f.tag){case 27:if(Qr(f.type)){pt=f.stateNode,bn=!1;break e}break;case 5:pt=f.stateNode,bn=!1;break e;case 3:case 4:pt=f.stateNode.containerInfo,bn=!0;break e}f=f.return}if(pt===null)throw Error(Q(160));Qb(l,c,i),pt=null,bn=!1,l=i.alternate,l!==null&&(l.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Fb(t,e,n),t=t.sibling}var oa=null;function Fb(e,t,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(r&4&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(var i=0;i<a.length;i++){var l=a[i];l.ref.impl=l.nextImpl}un(t,e,n),cn(e),r&4&&(qr(3,e,e.return),$o(3,e),qr(5,e,e.return));break;case 1:un(t,e,n),cn(e),r&512&&(Fe||a===null||Vt(a,a.return)),r&64&&$t&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(i=oa,un(t,e,n),cn(e),r&512&&(Fe||a===null||Vt(a,a.return)),r&4)if(r=a!==null?a.memoizedState:null,n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null)if($t)e.stateNode=E2(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,r=i.ownerDocument||i;t:switch(t){case"title":a=r.getElementsByTagName("title")[0],(!a||a[ko]||a[Qt]||a.namespaceURI==="http://www.w3.org/2000/svg"||a.hasAttribute("itemprop"))&&(a=r.createElement(t),r.head.insertBefore(a,r.querySelector("head > title"))),Wt(a,t,n),a[Qt]=e,qt(a),t=a;break e;case"link":if(i=Nv("link","href",r).get(t+(n.href||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&a.getAttribute("rel")===(n.rel==null?null:n.rel)&&a.getAttribute("title")===(n.title==null?null:n.title)&&a.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(l,1);break t}}a=r.createElement(t),Wt(a,t,n),r.head.appendChild(a);break;case"meta":if(i=Nv("meta","content",r).get(t+(n.content||""))){for(l=0;l<i.length;l++)if(a=i[l],a.getAttribute("content")===(n.content==null?null:""+n.content)&&a.getAttribute("name")===(n.name==null?null:n.name)&&a.getAttribute("property")===(n.property==null?null:n.property)&&a.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&a.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(l,1);break t}}a=r.createElement(t),Wt(a,t,n),r.head.appendChild(a);break;default:throw Error(Q(468,t))}a[Qt]=e,qt(a),t=a}e.stateNode=t}else $t||Em(i,e.type,e.stateNode);else e.stateNode=jv(i,n,e.memoizedProps);else r!==n?(r===null?(t=a.stateNode,t===null||Fe||t.parentNode.removeChild(t)):r.count--,n===null?$t||Em(i,e.type,e.stateNode):jv(i,n,e.memoizedProps)):n===null&&e.stateNode!==null&&If(e,e.memoizedProps,a.memoizedProps);break;case 27:un(t,e,n),cn(e),r&512&&(Fe||a===null||Vt(a,a.return)),a!==null&&r&4&&If(e,e.memoizedProps,a.memoizedProps);break;case 5:if(i=ha,ha=!1,un(t,e,n),ha=i,cn(e),r&512&&(Fe||a===null||Vt(a,a.return)),e.flags&32){t=e.stateNode;try{Ks(t,""),Qe=!0}catch(p){et(e,e.return,p)}}r&4&&e.stateNode!=null&&(t=e.memoizedProps,If(e,t,a!==null?a.memoizedProps:t)),r&1024&&(Gf=!0);break;case 6:if(un(t,e,n),cn(e),r&4){if(e.stateNode===null)throw Error(Q(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Qe=!0}catch(p){et(e,e.return,p)}}break;case 3:if(Qe=!1,fc=null,i=oa,oa=wo(t.containerInfo),un(t,e,n),oa=i,cn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{tl(t.containerInfo)}catch(p){et(e,e.return,p)}Gf&&(Gf=!1,Wb(e)),Qe=!1;break;case 4:r=ha,ha=$t,a=cy(),i=oa,oa=wo(e.stateNode.containerInfo),un(t,e,n),cn(e),oa=i,Qe&&Yl&&(Gc=!0),Qe=a,ha=r;break;case 12:un(t,e,n),cn(e);break;case 31:un(t,e,n),cn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Uu(e,t)));break;case 13:un(t,e,n),cn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Cd=kn()),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Uu(e,t)));break;case 22:i=e.memoizedState!==null,l=a!==null&&a.memoizedState!==null;var c=$t,f=Fe,h=ha;$t=c||i,ha=h||i,Fe=f||l,un(t,e,n),Fe=f,ha=h,$t=c,cn(e),r&8192&&(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,!i||a===null||l||$t||Fe||(t=l||Fe,n=$t,a=Fe,$t=i||$t,Fe=t,mr(e,2),$t=n,Fe=a),!i&&ha||sm(e,i)),r&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Uu(e,n))));break;case 19:un(t,e,n),cn(e),r&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Uu(e,t)));break;case 30:r&512&&(Fe||a===null||Vt(a,a.return)),r=cy(),i=Yl,l=(n&335544064)===n,c=e.memoizedProps,Yl=l&&Wa(c.default,c.update)!=="none",un(t,e,n),cn(e),l&&a!==null&&Qe&&(e.flags|=4),Yl=i,Qe=r;break;case 21:break;case 7:r&512&&(Fe||a===null||Vt(a,a.return)),a&&a.stateNode!==null&&(a.stateNode._fragmentFiber=e);default:un(t,e,n),cn(e)}}function cn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if($b(a)){n=a;break}a=a.return}a=null;for(var r=e.return;r!==null;){if(N0(r)){var i=r.stateNode;a===null?a=[i]:a.push(i)}if(j0(r))break;r=r.return}var l=a;if(n==null)throw Error(Q(160));switch(n.tag){case 27:var c=n.stateNode,f=Kf(e);Ic(e,f,c,l);break;case 5:var h=n.stateNode;n.flags&32&&(Ks(h,""),n.flags&=-33);var p=Kf(e);Ic(e,p,h,l);break;case 3:case 4:var g=n.stateNode.containerInfo,y=Kf(e);em(e,y,g,l);break;default:throw Error(Q(161))}}catch(S){et(e,e.return,S)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Wb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Wb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,el=!0,t.reset(),el=!1),e=e.sibling}}function as(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Jb(t,e),t=t.sibling;else Ib(t)}function Jb(e,t){var n=e.alternate;if(n===null)tm(e,!1);else switch(e.tag){case 3:if(im=ma=!1,rv(),as(t,e),!ma&&!Gc){if(e=xa,e!==null)for(var a=0;a<e.length;a+=3){n=e[a];var r=e[a+1];j2(n,e[a+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+r+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),im=!0}xa=null;break;case 5:as(t,e);break;case 4:a=ma,ma=!1,as(t,e),ma&&(Gc=!0),ma=a;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?tm(e,!1):as(t,e));break;case 30:a=ma,r=rv(),ma=!1,as(t,e),ma&&(e.flags|=4);var i=e.memoizedProps,l=e.stateNode;t=Ga(i,l),l=Ga(n.memoizedProps,l);var c=Wa(i.default,i.update);c==="none"?t=!1:(i=n.memoizedState,n.memoizedState=null,n=e.child,wn=0,t=C0(e,n,t,l,c,i,!0),wn!==(i===null?0:i.length)&&(e.flags|=32)),e.flags&4&&t?(Qs(e,e.memoizedProps.onUpdate),xa=r):r!==null&&(r.push.apply(r,xa),xa=r),ma=e.flags&32?!0:a;break;default:as(t,e)}}function pa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Kb(e,t.alternate,t),t=t.sibling}function mr(e,t){for(e=e.child;e!==null;){var n=e,a=t;switch(n.tag){case 0:case 11:case 14:case 15:qr(4,n,n.return),mr(n,a);break;case 1:Vt(n,n.return);var r=n.stateNode;typeof r.componentWillUnmount=="function"&&Hb(n,n.return,r),mr(n,a);break;case 27:a&2&&D2(n.stateNode,n.type,n.memoizedProps);case 5:Vt(n,n.return),n.tag!==5&&n.tag!==27||no(n),mr(n,a);break;case 6:no(n);break;case 26:Vt(n,n.return),r=n.stateNode,n.memoizedState!==null||r===null||Fe||r.parentNode.removeChild(r),mr(n,a);break;case 22:n.memoizedState===null&&mr(n,a);break;case 30:Vt(n,n.return),mr(n,a);break;case 7:Vt(n,n.return);default:mr(n,a)}e=e.sibling}}function la(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var a=t.alternate,r=e,i=t,l=i.flags,c=(n&1)!==0;switch(i.tag){case 0:case 11:case 15:la(r,i,n),$o(4,i);break;case 1:if(la(r,i,n),a=i,r=a.stateNode,typeof r.componentDidMount=="function")try{r.componentDidMount()}catch(p){et(a,a.return,p)}if(a=i,r=a.updateQueue,r!==null){var f=a.stateNode;try{var h=r.shared.hiddenCallbacks;if(h!==null)for(r.shared.hiddenCallbacks=null,r=0;r<h.length;r++)G1(h[r],f)}catch(p){et(a,a.return,p)}}c&&l&64&&Ub(i),ga(i,i.return);break;case 27:n&2&&Lb(i);case 5:i.tag!==5&&i.tag!==27||nv(i),la(r,i,n),c&&a===null&&l&4&&Jh(i),ga(i,i.return);break;case 6:nv(i);break;case 26:f=i.stateNode,i.memoizedState!==null||f===null||$t||Em(wo(f.ownerDocument),i.type,f),la(r,i,n),c&&a===null&&l&4&&Jh(i),ga(i,i.return);break;case 12:la(r,i,n);break;case 31:la(r,i,n),c&&l&4&&Zb(r,i);break;case 13:la(r,i,n),c&&l&4&&Xb(r,i);break;case 22:i.memoizedState===null&&la(r,i,n),ga(i,i.return);break;case 30:la(r,i,n),ga(i,i.return);break;case 7:ga(i,i.return);default:la(r,i,n)}t=t.sibling}}function O0(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Uo(n))}function _0(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Uo(e))}function In(e,t,n,a){var r=(n&335544064)===n;if(t.subtreeFlags&(r?10262:10256))for(t=t.child;t!==null;)e2(e,t,n,a),t=t.sibling;else r&&Pb(t)}function e2(e,t,n,a){var r=(n&335544064)===n;r&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&oc(t);var i=t.flags;switch(t.tag){case 0:case 11:case 15:In(e,t,n,a),i&2048&&$o(9,t);break;case 1:In(e,t,n,a);break;case 3:In(e,t,n,a),r&&im&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),i&2048&&(i=null,t.alternate!==null&&(i=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==i&&(t.refCount++,i!=null&&Uo(i)));break;case 12:if(i&2048){In(e,t,n,a),i=t.stateNode;try{var l=t.memoizedProps,c=l.id,f=l.onPostCommit;typeof f=="function"&&f(c,t.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(h){et(t,t.return,h)}}else In(e,t,n,a);break;case 31:In(e,t,n,a);break;case 13:In(e,t,n,a);break;case 23:break;case 22:l=t.stateNode,c=t.alternate,t.memoizedState!==null?(r&&c!==null&&c.memoizedState===null&&oc(c),l._visibility&2?In(e,t,n,a):ao(e,t)):(r&&c!==null&&c.memoizedState!==null&&oc(t),l._visibility&2?In(e,t,n,a):(l._visibility|=2,cs(e,t,n,a,(t.subtreeFlags&10256)!==0||!1))),i&2048&&O0(c,t);break;case 24:In(e,t,n,a),i&2048&&_0(t.alternate,t);break;case 30:r&&(i=t.alternate,i!==null&&(Na(i.child,!0),Na(t.child,!0))),In(e,t,n,a);break;default:In(e,t,n,a)}}function cs(e,t,n,a,r){for(r=r&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var i=e,l=t,c=n,f=a,h=l.flags;switch(l.tag){case 0:case 11:case 15:cs(i,l,c,f,r),$o(8,l);break;case 23:break;case 22:var p=l.stateNode;l.memoizedState!==null?p._visibility&2?cs(i,l,c,f,r):ao(i,l):(p._visibility|=2,cs(i,l,c,f,r)),r&&h&2048&&O0(l.alternate,l);break;case 24:cs(i,l,c,f,r),r&&h&2048&&_0(l.alternate,l);break;default:cs(i,l,c,f,r)}t=t.sibling}}function ao(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,r=a.flags;switch(a.tag){case 22:ao(n,a),r&2048&&O0(a.alternate,a);break;case 24:ao(n,a),r&2048&&_0(a.alternate,a);break;default:ao(n,a)}t=t.sibling}}var yi=8192;function oi(e,t,n){if(e.subtreeFlags&yi)for(e=e.child;e!==null;)t2(e,t,n),e=e.sibling}function t2(e,t,n){switch(e.tag){case 26:oi(e,t,n),e.flags&yi&&(e.memoizedState!==null?CE(n,oa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Ov(n,e)));break;case 5:oi(e,t,n),e.flags&yi&&(e=e.stateNode,(t&335544128)===t&&Ov(n,e));break;case 3:case 4:var a=oa;oa=wo(e.stateNode.containerInfo),oi(e,t,n),oa=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=yi,yi=16777216,oi(e,t,n),yi=a):oi(e,t,n));break;case 30:if(e.flags&yi&&(a=e.memoizedProps.name,a!=null&&a!=="auto")){var r=e.stateNode;r.paired=null,Rn===null&&(Rn=new Map),Rn.set(a,r)}oi(e,t,n);break;default:oi(e,t,n)}}function n2(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function _l(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Lt=a,r2(a,e)}n2(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)a2(e),e=e.sibling}function a2(e){switch(e.tag){case 0:case 11:case 15:_l(e),e.flags&2048&&qr(9,e,e.return);break;case 3:_l(e);break;case 12:_l(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,uc(e)):_l(e);break;default:_l(e)}}function uc(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];Lt=a,r2(a,e)}n2(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:qr(8,t,t.return),uc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,uc(t));break;default:uc(t)}e=e.sibling}}function r2(e,t){for(;Lt!==null;){var n=Lt;switch(n.tag){case 0:case 11:case 15:qr(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Uo(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,Lt=a;else e:for(n=e;Lt!==null;){a=Lt;var r=a.sibling,i=a.return;if(Vb(a),a===n){Lt=null;break e}if(r!==null){r.return=i,Lt=r;break e}Lt=i}}}var TT={getCacheForType:function(e){var t=Zt(Ct),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Zt(Ct).controller.signal}},ET=typeof WeakMap=="function"?WeakMap:Map,Ze=0,rt=null,Le=null,Ye=0,We=0,_n=null,Tr=!1,dl=!1,A0=!1,Xa=0,wt=0,Yr=0,Ci=0,Vc=0,Dn=0,Vs=0,ro=null,Sn=null,om=!1,Cd=0,i2=0,Qc=1/0,Zc=null,Dr=null,bt=0,ca=null,$i=null,ja=0,um=0,cm=null,s2=null,ks=null,Bs=null,Us=null,io=0,cc=null;function Hn(){return Ze&2&&Ye!==0?Ye&-Ye:Ae.T!==null?R0():c1()}function l2(){if(Dn===0)if(!(Ye&536870912)||He){var e=ju;ju<<=1,!(ju&3932160)&&(ju=262144),Dn=e}else Dn=536870912;return e=Jt.current,e!==null&&(e.flags|=32),Dn}function Qs(e,t){if(t!=null){var n=e.stateNode,a=n.ref;a===null&&(a=n.ref=N2(Ga(e.memoizedProps,n))),Bs===null&&(Bs=[]),Bs.push(t.bind(null,a))}}function En(e,t,n){(e===rt&&(We===2||We===9)||e.cancelPendingCommit!==null)&&(Zs(e,0),Er(e,Ye,Dn,!1)),Do(e,n),(!(Ze&2)||e!==rt)&&(e===rt&&(!(Ze&2)&&(Ci|=n),wt===4&&Er(e,Ye,Dn,!1)),Oa(e))}function o2(e,t,n){if(Ze&6)throw Error(Q(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ro(e,t),r=a?NT(e,t):Vf(e,t,!0),i=a;do{if(r===0){dl&&!a&&Er(e,t,0,!1);break}else{if(n=e.current.alternate,i&&!zT(n)){r=Vf(e,t,!1),i=!1;continue}if(r===2){if(i=t,e.errorRecoveryDisabledLanes&i)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){t=l;e:{var c=e;r=ro;var f=c.current.memoizedState.isDehydrated;if(f&&(Zs(c,l).flags|=256),l=Vf(c,l,!1),l!==2&&l!==6){if(A0&&!f){c.errorRecoveryDisabledLanes|=i,Ci|=i,r=4;break e}i=Sn,Sn=r,i!==null&&(Sn===null?Sn=i:Sn.push.apply(Sn,i))}r=l}if(i=!1,r!==2)continue}}if(r===1){Zs(e,0),Er(e,t,0,!0);break}e:{switch(a=e,i=r,i){case 0:case 1:throw Error(Q(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Er(a,t,Dn,!Tr);break e;case 2:Sn=null;break;case 3:case 5:break;default:throw Error(Q(329))}if((t&62914560)===t&&(r=Cd+300-kn(),10<r)){if(Er(a,t,Dn,!Tr),md(a,0,!0)!==0)break e;ja=t,a.timeoutHandle=k0(sv.bind(null,a,n,Sn,Zc,om,t,Dn,Ci,Vs,Tr,i,"Throttled",-0,0),r);break e}sv(a,n,Sn,Zc,om,t,Dn,Ci,Vs,Tr,i,null,-0,0)}}break}while(!0);Oa(e)}function sv(e,t,n,a,r,i,l,c,f,h,p,g,y,S){e.timeoutHandle=-1;var w=t.subtreeFlags,z=(i&335544064)===i;if(g=null,(z||w&8192||(w&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:wa},Rn=null,t2(t,i,g),z&&(w=g,z=e.containerInfo,z=(z.nodeType===9?z:z.ownerDocument).__reactViewTransition,z!=null&&(w.count++,w.waitingForViewTransition=!0,w=To.bind(w),z.finished.then(w,w))),w=(i&62914560)===i?Cd-kn():(i&4194048)===i?i2-kn():0,w=OE(g,w),w!==null)){ja=i,e.cancelPendingCommit=w(ov.bind(null,e,t,i,n,a,r,l,c,f,h,p,g,null,y,S)),Er(e,i,l,!h);return}ov(e,t,i,n,a,r,l,c,f,h,p,g)}function zT(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var r=n[a],i=r.getSnapshot;r=r.value;try{if(!$n(i(),r))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Er(e,t,n,a){t=i1(e,t),t&=~Vc,t&=~Ci,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var r=t;0<r;){var i=31-Un(r),l=1<<i;a[i]=-1,r&=~l}n!==0&&l1(e,n,t)}function Od(){return Ze&6?!0:(Lo(0),!1)}function M0(){if(Le!==null){if(We===0)var e=Le.return;else e=Le,$a=Vi=null,p0(e),Ms=null,yo=0,e=Le;for(;e!==null;)Bb(e.alternate,e),e=e.return;Le=null}}function Zs(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ZT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ja=0,M0(),rt=e,Le=n=Ya(e.current,null),Ye=t,We=0,_n=null,Tr=!1,dl=Ro(e,t),A0=!1,Vs=Dn=Vc=Ci=Yr=wt=0,Sn=ro=null,om=!1,Xa=i1(e,t),bd(),n}function u2(e,t){ke=null,Ae.H=qc,t===ul||t===wd?(t=Ry(),We=3):t===l0?(t=Ry(),We=4):We=t===T0?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,_n=t,Le===null&&(wt=1,Yc(e,Wn(t,e.current)))}function c2(){var e=Jt.current;return e===null?!0:(Ye&4194048)===Ye?an===null:(Ye&62914560)===Ye||Ye&536870912?e===an:!1}function d2(){var e=Ae.H;return Ae.H=qc,e===null?qc:e}function f2(){var e=Ae.A;return Ae.A=TT,e}function Xc(){wt=4,Tr||(Ye&4194048)!==Ye&&Jt.current!==null||(dl=!0),!(Yr&134217727)&&!(Ci&134217727)||rt===null||Er(rt,Ye,Dn,!1)}function Vf(e,t,n){var a=Ze;Ze|=2;var r=d2(),i=f2();(rt!==e||Ye!==t)&&(Zc=null,Zs(e,t)),t=!1;var l=wt;e:do try{if(We!==0&&Le!==null){var c=Le,f=_n;switch(We){case 8:M0(),l=6;break e;case 3:case 2:case 9:case 6:Jt.current===null&&(t=!0);var h=We;if(We=0,_n=null,Es(e,c,f,h),n&&dl){l=0;break e}break;default:h=We,We=0,_n=null,Es(e,c,f,h)}}jT(),l=wt;break}catch(p){u2(e,p)}while(!0);return t&&e.shellSuspendCounter++,$a=Vi=null,Ze=a,Ae.H=r,Ae.A=i,Le===null&&(rt=null,Ye=0,bd()),l}function jT(){for(;Le!==null;)h2(Le)}function NT(e,t){var n=Ze;Ze|=2;var a=d2(),r=f2();rt!==e||Ye!==t?(Zc=null,Qc=kn()+500,Zs(e,t)):dl=Ro(e,t);e:do try{if(We!==0&&Le!==null){t=Le;var i=_n;t:switch(We){case 1:We=0,_n=null,Es(e,t,i,1);break;case 2:case 9:if(My(i)){We=0,_n=null,lv(t);break}t=function(){We!==2&&We!==9||rt!==e||(We=7),Oa(e)},i.then(t,t);break e;case 3:We=7;break e;case 4:We=5;break e;case 7:My(i)?(We=0,_n=null,lv(t)):(We=0,_n=null,Es(e,t,i,7));break;case 5:var l=null;switch(Le.tag){case 26:l=Le.memoizedState;case 5:case 27:var c=Le;if(l?U2(l):c.stateNode.complete){We=0,_n=null;var f=c.sibling;if(f!==null)Le=f;else{var h=c.return;h!==null?(Le=h,_d(h)):Le=null}break t}}We=0,_n=null,Es(e,t,i,5);break;case 6:We=0,_n=null,Es(e,t,i,6);break;case 8:M0(),wt=6;break e;default:throw Error(Q(462))}}CT();break}catch(p){u2(e,p)}while(!0);return $a=Vi=null,Ae.H=a,Ae.A=r,Ze=n,Le!==null?0:(rt=null,Ye=0,bd(),wt)}function CT(){for(;Le!==null&&!Kw();)h2(Le)}function h2(e){var t=kb(e.alternate,e,Xa);e.memoizedProps=e.pendingProps,t===null?_d(e):Le=t}function lv(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Zy(n,t,t.pendingProps,t.type,void 0,Ye);break;case 11:t=Zy(n,t,t.pendingProps,t.type.render,t.ref,Ye);break;case 5:p0(t);var a=t;a===Yt&&(He?(Dc(a),a.tag===5&&a.stateNode!=null&&(ut=a.stateNode)):(Dc(a),He=!0));default:Bb(n,t),t=Le=U1(t,Xa),t=kb(n,t,Xa)}e.memoizedProps=e.pendingProps,t===null?_d(e):Le=t}function Es(e,t,n,a){$a=Vi=null,p0(t),Ms=null,yo=0;var r=t.return;try{if(pT(e,r,t,n,Ye)){wt=1,Yc(e,Wn(n,e.current)),Le=null;return}}catch(i){if(r!==null)throw Le=r,i;wt=1,Yc(e,Wn(n,e.current)),Le=null;return}t.flags&32768?(He||a===1?e=!0:dl||Ye&536870912?e=!1:(Tr=e=!0,(a===2||a===9||a===3||a===6)&&(a=Jt.current,a!==null&&a.tag===13&&(a.flags|=16384))),m2(t,e)):_d(t)}function _d(e){var t=e;do{if(t.flags&32768){m2(t,Tr);return}e=t.return;var n=bT(t.alternate,t,Xa);if(n!==null){Le=n;return}if(t=t.sibling,t!==null){Le=t;return}Le=t=e}while(t!==null);wt===0&&(wt=5)}function m2(e,t){do{var n=xT(e.alternate,e);if(n!==null){n.flags&=32767,Le=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Le=e;return}Le=e=n}while(e!==null);wt=6,Le=null}function ov(e,t,n,a,r,i,l,c,f,h,p,g){e.cancelPendingCommit=null;do Ad();while(bt!==0);if(Ze&6)throw Error(Q(327));if(t!==null){if(t===e.current)throw Error(Q(177));e===rt&&(Le=rt=null,Ye=0),$i=t,ca=e,ja=n,cm=r,s2=a,OT(e,t,n,l,c,f,g)}}function OT(e,t,n,a,r,i,l){var c=t.lanes|t.childLanes;if(um=c,c|=t0,t3(e,n,c,a,r,i),Bs=null,(n&335544064)===n?(Us=aT(e),a=10262):(Us=null,a=10256),t.subtreeFlags&a||t.flags&a?(e.callbackNode=null,e.callbackPriority=0,kT(Oc,function(){return mm(),null})):(e.callbackNode=null,e.callbackPriority=0),Kc=!1,a=(t.flags&13878)!==0,t.subtreeFlags&13878||a){a=Ae.T,Ae.T=null,r=Xe.p,Xe.p=2,i=Ze,Ze|=4;try{ST(e,t,n)}finally{Ze=i,Xe.p=r,Ae.T=a}}bt=1,Kc?ks=tE(l,e.containerInfo,Us,dm,fm,AT,hm,mm,_T):(dm(),fm(),hm())}function _T(e){if(bt!==0){var t=ca.onRecoverableError;t(e,{componentStack:null})}}function AT(){bt===3&&(bt=0,Jb($i,ca),bt=4)}function dm(){if(bt===1){bt=0;var e=ca,t=$i,n=ja,a=(t.flags&13878)!==0;if(t.subtreeFlags&13878||a){a=Ae.T,Ae.T=null;var r=Xe.p;Xe.p=2;var i=Ze;Ze|=4;try{Yl=Gc=!1,Fb(t,e,n),n=gm;var l=O1(e.containerInfo),c=n.focusedElem,f=n.selectionRange;if(l!==c&&c&&c.ownerDocument&&C1(c.ownerDocument.documentElement,c)){if(f!==null&&e0(c)){var h=f.start,p=f.end;if(p===void 0&&(p=h),"selectionStart"in c)c.selectionStart=h,c.selectionEnd=Math.min(p,c.value.length);else{var g=c.ownerDocument||document,y=g&&g.defaultView||window;if(y.getSelection){var S=y.getSelection(),w=c.textContent.length,z=Math.min(f.start,w),R=f.end===void 0?z:Math.min(f.end,w);!S.extend&&z>R&&(l=R,R=z,z=l);var N=Ey(c,z),j=Ey(c,R);if(N&&j&&(S.rangeCount!==1||S.anchorNode!==N.node||S.anchorOffset!==N.offset||S.focusNode!==j.node||S.focusOffset!==j.offset)){var M=g.createRange();M.setStart(N.node,N.offset),S.removeAllRanges(),z>R?(S.addRange(M),S.extend(j.node,j.offset)):(M.setEnd(j.node,j.offset),S.addRange(M))}}}}for(g=[],S=c;S=S.parentNode;)S.nodeType===1&&g.push({element:S,left:S.scrollLeft,top:S.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<g.length;c++){var _=g[c];_.element.scrollLeft=_.left,_.element.scrollTop=_.top}}el=!!vm,gm=vm=null}finally{Ze=i,Xe.p=r,Ae.T=a}}e.current=t,bt=2}}function fm(){if(bt===2){bt=0;var e=ca,t=$i,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Ae.T,Ae.T=null;var a=Xe.p;Xe.p=2;var r=Ze;Ze|=4;try{Kb(e,t.alternate,t)}finally{Ze=r,Xe.p=a,Ae.T=n}}bt=3}}function hm(){if(bt===4||bt===3){bt=0;var e=ks;ks=null,Gw();var t=ca,n=$i,a=ja,r=s2,i=(a&335544064)===a?10262:10256;if(n.subtreeFlags&i||n.flags&i?bt=5:(bt=0,$i=ca=null,p2(t,t.pendingLanes)),i=t.pendingLanes,i===0&&(Dr=null),Qm(a),n=n.stateNode,Bn&&typeof Bn.onCommitFiberRoot=="function")try{Bn.onCommitFiberRoot(Mo,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=Ae.T,i=Xe.p,Xe.p=2,Ae.T=null;try{for(var l=t.onRecoverableError,c=0;c<r.length;c++){var f=r[c];l(f.value,{componentStack:f.stack})}}finally{Ae.T=n,Xe.p=i}}if(r=Bs,l=Us,Us=null,r!==null&&(Bs=null,l===null&&(l=[]),e!==null))for(f=0;f<r.length;f++)n=(0,r[f])(l),n!==void 0&&e.finished.finally(n);ja&3&&Ad(),Oa(t),i=t.pendingLanes,a&261930&&i&42?t===cc?io++:(io=0,cc=t):(io=0,cc=null),Lo(0)}}function p2(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Uo(t)))}function Ad(){return ks!==null&&(ks.skipTransition(),ks=null),dm(),fm(),hm(),mm()}function mm(){if(bt!==5)return!1;var e=ca,t=um;um=0;var n=Qm(ja),a=Ae.T,r=Xe.p;try{Xe.p=32>n?32:n,Ae.T=null,n=cm,cm=null;var i=ca,l=ja;if(bt=0,$i=ca=null,ja=0,Ze&6)throw Error(Q(331));var c=Ze;if(Ze|=4,a2(i.current),e2(i,i.current,l,n),Ze=c,Lo(0,!1),Bn&&typeof Bn.onPostCommitFiberRoot=="function")try{Bn.onPostCommitFiberRoot(Mo,i)}catch{}return!0}finally{Xe.p=r,Ae.T=a,p2(e,t)}}function uv(e,t,n){t=Wn(n,t),t=Vh(e.stateNode,t,2),e=Ar(e,t,2),e!==null&&(Do(e,2),Oa(e))}function et(e,t,n){if(e.tag===3)uv(e,e,n);else for(;t!==null;){if(t.tag===3){uv(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(Dr===null||!Dr.has(a))){e=Wn(n,e),n=_b(2),a=Ar(t,n,2),a!==null&&(Ab(n,a,t,e),Do(a,2),Oa(a));break}}t=t.return}}function Qf(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new ET;var r=new Set;a.set(t,r)}else r=a.get(t),r===void 0&&(r=new Set,a.set(t,r));r.has(n)||(A0=!0,r.add(n),e=MT.bind(null,e,t,n),t.then(e,e))}function MT(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,rt===e&&(Ye&n)===n&&(wt===4||wt===3&&(Ye&62914560)===Ye&&300>kn()-Cd?Ze&2?Vc|=n:Zs(e,0):Vc|=n,Vs===Ye&&(Vs=0)),Oa(e)}function y2(e,t){t===0&&(t=s1()),e=Gi(e,t),e!==null&&(Do(e,t),Oa(e))}function RT(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),y2(e,n)}function DT(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,r=e.memoizedState;r!==null&&(n=r.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(Q(314))}a!==null&&a.delete(t),y2(e,n)}function kT(e,t){return Gm(e,t)}var Xs=null,ds=null,pm=!1,Fc=!1,Zf=!1,zr=0;function Oa(e){e!==ds&&e.next===null&&(ds===null?Xs=ds=e:ds=ds.next=e),Fc=!0,pm||(pm=!0,UT())}function Lo(e,t){if(!Zf&&Fc){Zf=!0;do for(var n=!1,a=Xs;a!==null;){if(e!==0){var r=a.pendingLanes;if(r===0)var i=0;else{var l=a.suspendedLanes,c=a.pingedLanes;i=(1<<31-Un(42|e)+1)-1,i&=r&~(l&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,cv(a,i))}else i=Ye,i=md(a,a===rt?i:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),!(i&3)||Ro(a,i)||(n=!0,cv(a,i));a=a.next}while(n);Zf=!1}}function BT(){v2()}function v2(){Fc=pm=!1;var e=0;zr!==0&&QT()&&(e=zr);for(var t=kn(),n=null,a=Xs;a!==null;){var r=a.next,i=g2(a,t);i===0?(a.next=null,n===null?Xs=r:n.next=r,r===null&&(ds=n)):(n=a,(e!==0||i&3)&&(Fc=!0)),a=r}bt!==0&&bt!==5||Lo(e),zr!==0&&(zr=0)}function g2(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,r=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var l=31-Un(i),c=1<<l,f=r[l];f===-1?(!(c&n)||c&a)&&(r[l]=e3(c,t)):f<=t&&(e.expiredLanes|=c),i&=~c}if(t=rt,n=Ye,n=md(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(We===2||We===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&jf(a),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Ro(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&jf(a),Qm(n)){case 2:case 8:n=a1;break;case 32:n=Oc;break;case 268435456:n=r1;break;default:n=Oc}return a=b2.bind(null,e),n=Gm(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&jf(a),e.callbackPriority=2,e.callbackNode=null,2}function b2(e,t){if(bt!==0&&bt!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ad()&&e.callbackNode!==n)return null;var a=Ye;return a=md(e,e===rt?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(o2(e,a,t),g2(e,kn()),e.callbackNode!=null&&e.callbackNode===n?b2.bind(null,e):null)}function cv(e,t){if(Ad())return null;o2(e,t,!0)}function UT(){XT(function(){Ze&6?Gm(n1,BT):v2()})}function R0(){if(zr===0){var e=ki;e===0&&(e=zu,zu<<=1,!(zu&261888)&&(zu=256)),zr=e}return zr}function dv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Wu(e)}function HT(e,t,n,a,r){if(t==="submit"&&n&&n.stateNode===r){var i=dv((r[jn]||null).action),l=a.submitter;l&&(t=(t=l[jn]||null)?dv(t.formAction):l.getAttribute("formAction"),t!==null&&(i=t,l=null));var c=new yd("action","action",null,a,r);e.push({event:c,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(zr!==0){var f=new FormData(r,l);Kh(n,{pending:!0,data:f,method:r.method,action:i},null,f)}}else typeof i=="function"&&(c.preventDefault(),f=new FormData(r,l),Kh(n,{pending:!0,data:f,method:r.method,action:i},i,f))},currentTarget:r}]})}}for(var Xf=0;Xf<Dh.length;Xf++){var Ff=Dh[Xf],$T=Ff.toLowerCase(),LT=Ff[0].toUpperCase()+Ff.slice(1);da($T,"on"+LT)}da(A1,"onAnimationEnd");da(M1,"onAnimationIteration");da(R1,"onAnimationStart");da("dblclick","onDoubleClick");da("focusin","onFocus");da("focusout","onBlur");da(Z3,"onTransitionRun");da(X3,"onTransitionStart");da(F3,"onTransitionCancel");da(D1,"onTransitionEnd");Is("onMouseEnter",["mouseout","mouseover"]);Is("onMouseLeave",["mouseout","mouseover"]);Is("onPointerEnter",["pointerout","pointerover"]);Is("onPointerLeave",["pointerout","pointerover"]);Ii("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ii("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ii("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ii("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ii("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ii("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),qT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bo));function x2(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],r=a.event;a=a.listeners;e:{var i=void 0;if(t)for(var l=a.length-1;0<=l;l--){var c=a[l],f=c.instance,h=c.currentTarget;if(c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=h;try{i(r)}catch(p){Ac(p)}r.currentTarget=null,i=f}else for(l=0;l<a.length;l++){if(c=a[l],f=c.instance,h=c.currentTarget,c=c.listener,f!==i&&r.isPropagationStopped())break e;i=c,r.currentTarget=h;try{i(r)}catch(p){Ac(p)}r.currentTarget=null,i=f}}}}function $e(e,t){var n=t[sy];n===void 0&&(n=t[sy]=new Set);var a=e+"__bubble";n.has(a)||(S2(t,e,2,!1),n.add(a))}function Wf(e,t,n){var a=0;t&&(a|=4),S2(n,e,a,t)}var Hu="_reactListening"+Math.random().toString(36).slice(2);function D0(e){if(!e[Hu]){e[Hu]=!0,f1.forEach(function(n){n!=="selectionchange"&&(qT.has(n)||Wf(n,!1,e),Wf(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hu]||(t[Hu]=!0,Wf("selectionchange",!1,t))}}function S2(e,t,n,a){switch(I2(t)){case 2:var r=RE;break;case 8:r=DE;break;default:r=q0}n=r.bind(null,t,n,e),r=void 0,!_h||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),a?r!==void 0?e.addEventListener(t,n,{capture:!0,passive:r}):e.addEventListener(t,n,!0):r!==void 0?e.addEventListener(t,n,{passive:r}):e.addEventListener(t,n,!1)}function Jf(e,t,n,a,r){var i=a;if(!(t&1)&&!(t&2)&&a!==null)e:for(;;){if(a===null)return;var l=a.tag;if(l===3||l===4){var c=a.stateNode.containerInfo;if(c===r)break;if(l===4)for(l=a.return;l!==null;){var f=l.tag;if((f===3||f===4)&&l.stateNode.containerInfo===r)return;l=l.return}for(;c!==null;){if(l=gi(c),l===null)return;if(f=l.tag,f===5||f===6||f===26||f===27){a=i=l;continue e}c=c.parentNode}}a=a.return}x1(function(){var h=i,p=Xm(n),g=[];e:{var y=k1.get(e);if(y!==void 0){var S=yd,w=e;switch(e){case"keypress":if(ec(n)===0)break e;case"keydown":case"keyup":S=z3;break;case"focusin":w="focus",S=Mf;break;case"focusout":w="blur",S=Mf;break;case"beforeblur":case"afterblur":S=Mf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=my;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=h3;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=_3;break;case A1:case M1:case R1:S=y3;break;case D1:S=M3;break;case"scroll":case"scrollend":S=d3;break;case"wheel":S=D3;break;case"copy":case"cut":case"paste":S=g3;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=yy;break;case"submit":S=C3;break;case"toggle":case"beforetoggle":S=B3}var z=(t&4)!==0,R=!z&&(e==="scroll"||e==="scrollend"),N=z?y!==null?y+"Capture":null:y;z=[];for(var j=h,M;j!==null;){var _=j;if(M=_.stateNode,_=_.tag,_!==5&&_!==26&&_!==27||M===null||N===null||(_=co(j,N),_!=null&&z.push(xo(j,_,M))),R)break;j=j.return}0<z.length&&(y=new S(y,w,null,n,p),g.push({event:y,listeners:z}))}}if(!(t&7)){e:{if(S=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",S&&n!==Oh&&(w=n.relatedTarget||n.fromElement)&&(gi(w)||w[ll]))break e;(y||S)&&(w=p.window===p?p:(S=p.ownerDocument)?S.defaultView||S.parentWindow:window,y?(S=n.relatedTarget||n.toElement,y=h,S=S?gi(S):null,S!==null&&(R=Ao(S),z=S.tag,S!==R||z!==5&&z!==27&&z!==6)&&(S=null)):(y=null,S=h),y!==S&&(z=my,_="onMouseLeave",N="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(z=yy,_="onPointerLeave",N="onPointerEnter",j="pointer"),R=y==null?w:Ll(y),M=S==null?w:Ll(S),w=new z(_,j+"leave",y,n,p),w.target=R,w.relatedTarget=M,_=null,gi(p)===h&&(z=new z(N,j+"enter",S,n,p),z.target=M,z.relatedTarget=R,_=z),R=_,z=y&&S?vh(y,S,YT):null,y!==null&&fv(g,w,y,z,!1),S!==null&&R!==null&&fv(g,R,S,z,!0)))}e:{if(y=h?Ll(h):window,S=y.nodeName&&y.nodeName.toLowerCase(),S==="select"||S==="input"&&y.type==="file")var $=xy;else if(by(y))if(j1)$=G3;else{$=I3;var P=P3}else S=y.nodeName,!S||S.toLowerCase()!=="input"||y.type!=="checkbox"&&y.type!=="radio"?h&&Zm(h.elementType)&&($=xy):$=K3;if($&&($=$(e,h))){z1(g,$,n,p);break e}P&&P(e,y,h)}switch(P=h?Ll(h):window,e){case"focusin":(by(P)||P.contentEditable==="true")&&(gs=P,Mh=h,Zl=null);break;case"focusout":Zl=Mh=gs=null;break;case"mousedown":Rh=!0;break;case"contextmenu":case"mouseup":case"dragend":Rh=!1,zy(g,n,p);break;case"selectionchange":if(Q3)break;case"keydown":case"keyup":zy(g,n,p)}var I;if(Jm)e:{switch(e){case"compositionstart":var ee="onCompositionStart";break e;case"compositionend":ee="onCompositionEnd";break e;case"compositionupdate":ee="onCompositionUpdate";break e}ee=void 0}else vs?T1(e,n)&&(ee="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(ee="onCompositionStart");ee&&(w1&&n.locale!=="ko"&&(vs||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&vs&&(I=S1()):(Sr=p,Fm="value"in Sr?Sr.value:Sr.textContent,vs=!0)),P=Wc(h,ee),0<P.length&&(ee=new py(ee,e,null,n,p),g.push({event:ee,listeners:P}),I?ee.data=I:(I=E1(n),I!==null&&(ee.data=I)))),(I=H3?$3(e,n):L3(e,n))&&(ee=Wc(h,"onBeforeInput"),0<ee.length&&(P=new py("onBeforeInput","beforeinput",null,n,p),g.push({event:P,listeners:ee}),P.data=I)),HT(g,e,h,n,p)}x2(g,t)})}function xo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Wc(e,t){for(var n=t+"Capture",a=[];e!==null;){var r=e,i=r.stateNode;if(r=r.tag,r!==5&&r!==26&&r!==27||i===null||(r=co(e,n),r!=null&&a.unshift(xo(e,r,i)),r=co(e,t),r!=null&&a.push(xo(e,r,i))),e.tag===3)return a;e=e.return}return[]}function YT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function fv(e,t,n,a,r){for(var i=t._reactName,l=[];n!==null&&n!==a;){var c=n,f=c.alternate,h=c.stateNode;if(c=c.tag,f!==null&&f===a)break;c!==5&&c!==26&&c!==27||h===null||(f=h,r?(h=co(n,i),h!=null&&l.unshift(xo(n,h,f))):r||(h=co(n,i),h!=null&&l.push(xo(n,h,f)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var PT=/\r\n?/g,IT=/\u0000|\uFFFD/g;function hv(e){return(typeof e=="string"?e:""+e).replace(PT,`
`).replace(IT,"")}function w2(e,t){return t=hv(t),hv(e)===t}function Je(e,t,n,a,r,i){switch(n){case"children":if(typeof a=="string")t==="body"||t==="textarea"&&a===""||Ks(e,a);else if(typeof a=="number"||typeof a=="bigint")t!=="body"&&Ks(e,""+a);else return;break;case"className":Cu(e,"class",a);break;case"tabIndex":Cu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Cu(e,n,a);break;case"style":b1(e,a,i);return;case"data":if(t!=="object"){Cu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Wu(a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(t!=="input"&&Je(e,t,"name",r.name,r,null),Je(e,t,"formEncType",r.formEncType,r,null),Je(e,t,"formMethod",r.formMethod,r,null),Je(e,t,"formTarget",r.formTarget,r,null)):(Je(e,t,"encType",r.encType,r,null),Je(e,t,"method",r.method,r,null),Je(e,t,"target",r.target,r,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Wu(a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=wa);return;case"onScroll":a!=null&&$e("scroll",e);return;case"onScrollEnd":a!=null&&$e("scrollend",e);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Q(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(Q(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Wu(a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":$e("beforetoggle",e),$e("toggle",e),Fu(e,"popover",a);break;case"xlinkActuate":Da(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Da(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Da(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Da(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Da(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Da(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Da(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Da(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Da(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Fu(e,"is",a);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=u3.get(n)||n,Fu(e,n,a);else return}Qe=!0}function ym(e,t,n,a,r,i){switch(n){case"style":b1(e,a,i);return;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Q(61));if(n=a.__html,n!=null){if(r.children!=null)throw Error(Q(60));(i!=null?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof a=="string")Ks(e,a);else if(typeof a=="number"||typeof a=="bigint")Ks(e,""+a);else return;break;case"onScroll":a!=null&&$e("scroll",e);return;case"onScrollEnd":a!=null&&$e("scrollend",e);return;case"onClick":a!=null&&(e.onclick=wa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!h1.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(r=n.endsWith("Capture"),i=n.slice(2,r?n.length-7:void 0),t=e[jn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(i,t,r),typeof a=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,a,r);break e}Qe=!0,n in e?e[n]=a:a===!0?e.setAttribute(n,""):Fu(e,n,a)}return}Qe=!0}function Wt(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$e("error",e),$e("load",e);var a=!1,r=!1,i;for(i in n)if(n.hasOwnProperty(i)){var l=n[i];if(l!=null)switch(i){case"src":a=!0;break;case"srcSet":r=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,t));default:Je(e,t,i,l,n,null)}}r&&Je(e,t,"srcSet",n.srcSet,n,null),a&&Je(e,t,"src",n.src,n,null);return;case"input":$e("invalid",e);var c=i=l=r=null,f=null,h=null;for(a in n)if(n.hasOwnProperty(a)){var p=n[a];if(p!=null)switch(a){case"name":r=p;break;case"type":l=p;break;case"checked":f=p;break;case"defaultChecked":h=p;break;case"value":i=p;break;case"defaultValue":c=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Q(137,t));break;default:Je(e,t,a,p,n,null)}}y1(e,i,c,f,h,l,r,!1);return;case"select":$e("invalid",e),a=l=i=null;for(r in n)if(n.hasOwnProperty(r)&&(c=n[r],c!=null))switch(r){case"value":i=c;break;case"defaultValue":l=c;break;case"multiple":a=c;default:Je(e,t,r,c,n,null)}t=i,n=l,e.multiple=!!a,t!=null?Os(e,!!a,t,!1):n!=null&&Os(e,!!a,n,!0);return;case"textarea":$e("invalid",e),i=r=a=null;for(l in n)if(n.hasOwnProperty(l)&&(c=n[l],c!=null))switch(l){case"value":a=c;break;case"defaultValue":r=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(Q(91));break;default:Je(e,t,l,c,n,null)}g1(e,a,r,i);return;case"option":for(f in n)if(n.hasOwnProperty(f)&&(a=n[f],a!=null))switch(f){case"selected":e.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:Je(e,t,f,a,n,null)}return;case"dialog":$e("beforetoggle",e),$e("toggle",e),$e("cancel",e),$e("close",e);break;case"iframe":case"object":$e("load",e);break;case"video":case"audio":for(a=0;a<bo.length;a++)$e(bo[a],e);break;case"image":$e("error",e),$e("load",e);break;case"details":$e("toggle",e);break;case"embed":case"source":case"link":$e("error",e),$e("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(h in n)if(n.hasOwnProperty(h)&&(a=n[h],a!=null))switch(h){case"children":case"dangerouslySetInnerHTML":throw Error(Q(137,t));default:Je(e,t,h,a,n,null)}return;default:if(Zm(t)){for(p in n)n.hasOwnProperty(p)&&(a=n[p],a!==void 0&&ym(e,t,p,a,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(a=n[c],a!=null&&Je(e,t,c,a,n,null))}var KT={};function GT(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var r=null,i=null,l=null,c=null,f=null,h=null,p=null;for(S in n){var g=n[S];if(n.hasOwnProperty(S)&&g!=null)switch(S){case"checked":break;case"value":break;case"defaultValue":f=g;default:a.hasOwnProperty(S)||Je(e,t,S,null,a,g)}}for(var y in a){var S=a[y];if(g=n[y],a.hasOwnProperty(y)&&(S!=null||g!=null))switch(y){case"type":S!==g&&(Qe=!0),i=S;break;case"name":S!==g&&(Qe=!0),r=S;break;case"checked":S!==g&&(Qe=!0),h=S;break;case"defaultChecked":S!==g&&(Qe=!0),p=S;break;case"value":S!==g&&(Qe=!0),l=S;break;case"defaultValue":S!==g&&(Qe=!0),c=S;break;case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(Q(137,t));break;default:S!==g&&Je(e,t,y,S,a,g)}}Ch(e,l,c,f,h,p,i,r);return;case"select":S=l=c=y=null;for(i in n)if(f=n[i],n.hasOwnProperty(i)&&f!=null)switch(i){case"value":break;case"multiple":S=f;default:a.hasOwnProperty(i)||Je(e,t,i,null,a,f)}for(r in a)if(i=a[r],f=n[r],a.hasOwnProperty(r)&&(i!=null||f!=null))switch(r){case"value":i!==f&&(Qe=!0),y=i;break;case"defaultValue":i!==f&&(Qe=!0),c=i;break;case"multiple":i!==f&&(Qe=!0),l=i;default:i!==f&&Je(e,t,r,i,a,f)}t=c,n=l,a=S,y!=null?Os(e,!!n,y,!1):!!a!=!!n&&(t!=null?Os(e,!!n,t,!0):Os(e,!!n,n?[]:"",!1));return;case"textarea":S=y=null;for(c in n)if(r=n[c],n.hasOwnProperty(c)&&r!=null&&!a.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Je(e,t,c,null,a,r)}for(l in a)if(r=a[l],i=n[l],a.hasOwnProperty(l)&&(r!=null||i!=null))switch(l){case"value":r!==i&&(Qe=!0),y=r;break;case"defaultValue":r!==i&&(Qe=!0),S=r;break;case"children":break;case"dangerouslySetInnerHTML":if(r!=null)throw Error(Q(91));break;default:r!==i&&Je(e,t,l,r,a,i)}v1(e,y,S);return;case"option":for(var w in n)if(y=n[w],n.hasOwnProperty(w)&&y!=null&&!a.hasOwnProperty(w))switch(w){case"selected":e.selected=!1;break;default:Je(e,t,w,null,a,y)}for(f in a)if(y=a[f],S=n[f],a.hasOwnProperty(f)&&y!==S&&(y!=null||S!=null))switch(f){case"selected":y!==S&&(Qe=!0),e.selected=y&&typeof y!="function"&&typeof y!="symbol";break;default:Je(e,t,f,y,a,S)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var z in n)y=n[z],n.hasOwnProperty(z)&&y!=null&&!a.hasOwnProperty(z)&&Je(e,t,z,null,a,y);for(h in a)if(y=a[h],S=n[h],a.hasOwnProperty(h)&&y!==S&&(y!=null||S!=null))switch(h){case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(Q(137,t));break;default:Je(e,t,h,y,a,S)}return;default:if(Zm(t)){for(var R in n)y=n[R],n.hasOwnProperty(R)&&y!==void 0&&!a.hasOwnProperty(R)&&ym(e,t,R,void 0,a,y);for(p in a)y=a[p],S=n[p],!a.hasOwnProperty(p)||y===S||y===void 0&&S===void 0||ym(e,t,p,y,a,S);return}}for(var N in n)y=n[N],n.hasOwnProperty(N)&&y!=null&&!a.hasOwnProperty(N)&&Je(e,t,N,null,a,y);for(g in a)y=a[g],S=n[g],!a.hasOwnProperty(g)||y===S||y==null&&S==null||Je(e,t,g,y,a,S)}function mv(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function VT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var r=n[a],i=r.transferSize,l=r.initiatorType,c=r.duration;if(i&&c&&mv(l)){for(l=0,c=r.responseEnd,a+=1;a<n.length;a++){var f=n[a],h=f.startTime;if(h>c)break;var p=f.transferSize,g=f.initiatorType;p&&mv(g)&&(f=f.responseEnd,l+=p*(f<c?1:(c-h)/(f-h)))}if(--a,t+=8*(i+l)/(r.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var vm=null,gm=null;function So(e){return e.nodeType===9?e:e.ownerDocument}function pv(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function T2(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function E2(e,t,n,a){return n=So(n).createElement(e),n[Qt]=a,n[jn]=t,Wt(n,e,t),qt(n),n}function bm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var eh=null;function QT(){var e=window.event;return e&&e.type==="popstate"?e===eh?!1:(eh=e,!0):(eh=null,!1)}var k0=typeof setTimeout=="function"?setTimeout:void 0,ZT=typeof clearTimeout=="function"?clearTimeout:void 0,yv=typeof Promise=="function"?Promise:void 0,vv=typeof requestAnimationFrame=="function"?requestAnimationFrame:k0,XT=typeof queueMicrotask=="function"?queueMicrotask:typeof yv<"u"?function(e){return yv.resolve(null).then(e).catch(FT)}:k0;function FT(e){setTimeout(function(){throw e})}function Qr(e){return e==="head"}function gv(e,t){var n=t,a=0;do{var r=n.nextSibling;if(e.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(r),tl(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")nh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,nh(n);for(var i=n.firstChild;i;){var l=i.nextSibling,c=i.nodeName;i[ko]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=l}}else n==="body"&&nh(e.ownerDocument.body);n=r}while(n);tl(t)}function bv(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function z2(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var a=1;else for(var r=a=0;r<t.length;r++){var i=t[r];0<i.width&&0<i.height&&a++}a===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function j2(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function WT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function xm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return WT(t,n,e)}function JT(e){return e.documentElement.clientHeight}function eE(e){this.addEventListener("load",e),this.addEventListener("error",e)}function tE(e,t,n,a,r,i,l,c,f){var h=t.nodeType===9?t:t.ownerDocument;try{var p=h.startViewTransition({update:function(){var y=h.defaultView,S=y.navigation&&y.navigation.transition,w=h.fonts.status;a();var z=[];if(w==="loaded"&&(JT(h),h.fonts.status==="loading"&&z.push(h.fonts.ready)),w=z.length,e!==null)for(var R=e.suspenseyImages,N=0,j=0;j<R.length;j++){var M=R[j];if(!M.complete){var _=M.getBoundingClientRect();if(0<_.bottom&&0<_.right&&_.top<y.innerHeight&&_.left<y.innerWidth){if(N+=H2(M),N>hc){z.length=w;break}M=new Promise(eE.bind(M)),z.push(M)}}}if(0<z.length)return y=Promise.race([Promise.all(z),new Promise(function($){return setTimeout($,500)})]).then(r,r),(S?Promise.allSettled([S.finished,y]):y).then(i,i);if(r(),S)return S.finished.then(i,i);i()},types:n});h.__reactViewTransition=p;var g=[];return p.ready.then(function(){for(var y=h.documentElement.getAnimations({subtree:!0}),S=0;S<y.length;S++){var w=y[S],z=w.effect,R=z.pseudoElement;if(R!=null&&R.startsWith("::view-transition")){g.push(w),w=z.getKeyframes();for(var N=R=void 0,j=!0,M=0;M<w.length;M++){var _=w[M],$=_.width;if(R===void 0)R=$;else if(R!==$){j=!1;break}if($=_.height,N===void 0)N=$;else if(N!==$){j=!1;break}delete _.width,delete _.height,_.transform==="none"&&delete _.transform}j&&R!==void 0&&N!==void 0&&(z.setKeyframes(w),j=getComputedStyle(z.target,z.pseudoElement),j.width!==R||j.height!==N)&&(j=w[0],j.width=R,j.height=N,j=w[w.length-1],j.width=R,j.height=N,z.setKeyframes(w))}}l()},function(y){h.__reactViewTransition===p&&(h.__reactViewTransition=null);try{if(typeof y=="object"&&y!==null)switch(y.name){case"InvalidStateError":(y.message==="View transition was skipped because document visibility state is hidden."||y.message==="Skipping view transition because document visibility state has become hidden."||y.message==="Skipping view transition because viewport size changed."||y.message==="Transition was aborted because of invalid state")&&(y=null)}y!==null&&f(y)}finally{a(),r(),l()}}),p.finished.finally(function(){for(var y=0;y<g.length;y++)g[y].cancel();h.__reactViewTransition===p&&(h.__reactViewTransition=null),c()}),p}catch{return a(),r(),l(),null}}function bi(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}bi.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:it({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};bi.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),a=[],r=0;r<n.length;r++){var i=n[r].effect;i!==null&&i.target===e&&i.pseudoElement===t&&a.push(n[r])}return a};bi.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function N2(e){return{name:e,group:new bi("group",e),imagePair:new bi("image-pair",e),old:new bi("old",e),new:new bi("new",e)}}function Ln(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ln.prototype.addEventListener=function(e,t,n){var a=null,r=null;if(!(n!=null&&typeof n!="boolean"&&(a=n.signal||null,a!==null&&a.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(C2(i,e,t,n)===-1){var l=this,c=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(c=function(f){l.removeEventListener(e,t,n),typeof t=="function"?t.call(this,f):t.handleEvent(f)}),a!==null&&(r=l.removeEventListener.bind(l,e,t,n),a.addEventListener("abort",r,{once:!0}),r=a.removeEventListener.bind(a,"abort",r)),a=Fs(n),i.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:c,cleanup:r}),zn(this._fragmentFiber.child,!1,nE,e,c,a)}this._eventListeners=i}};function nE(e,t,n,a){return kt(e).addEventListener(t,n,a),!1}Ln.prototype.removeEventListener=function(e,t,n){var a=this._eventListeners;if(a!==null&&(t=C2(a,e,t,n),t!==-1)){var r=a[t];n=r.attachedListener;var i=r.cleanup;r=Fs(r.optionsOrUseCapture),zn(this._fragmentFiber.child,!1,aE,e,n,r),a.splice(t,1),i!==null&&i()}};function aE(e,t,n,a){return kt(e).removeEventListener(t,n,a),!1}function Fs(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function xv(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function C2(e,t,n,a){if(e.length===0)return-1;a=xv(a);for(var r=0;r<e.length;r++){var i=e[r];if(i.type===t&&i.listener===n&&xv(i.optionsOrUseCapture)===a)return r}return-1}Ln.prototype.dispatchEvent=function(e){var t=Pi(this._fragmentFiber);if(t===null)return!0;t=kt(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var a=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var r=0;r<n.length;r++){var i=n[r];a.addEventListener(i.type,i.attachedListener,Fs(i.optionsOrUseCapture))}if(t.appendChild(a),e=a.dispatchEvent(e),n)for(r=0;r<n.length;r++)i=n[r],a.removeEventListener(i.type,i.attachedListener,Fs(i.optionsOrUseCapture));return t.removeChild(a),e}return t.dispatchEvent(e)};Ln.prototype.focus=function(e){zn(this._fragmentFiber.child,!0,O2,e,void 0,void 0)};function O2(e,t){return e.tag===6?!1:(e=kt(e),pE(e,t))}Ln.prototype.focusLast=function(e){var t=[];zn(this._fragmentFiber.child,!0,B0,t,void 0,void 0);for(var n=t.length-1;0<=n&&!O2(t[n],e);n--);};function B0(e,t){return t.push(e),!1}Ln.prototype.blur=function(){var e=Pi(this._fragmentFiber);e!==null&&(e=kt(e),e=So(e).activeElement,e!==null&&zn(this._fragmentFiber.child,!1,rE,e,void 0,void 0))};function rE(e,t){return e.tag===6?!1:(e=kt(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ln.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),zn(this._fragmentFiber.child,!1,iE,e,void 0,void 0)};function iE(e,t){return e.tag===6||(e=kt(e),t.observe(e)),!1}Ln.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),zn(this._fragmentFiber.child,!1,sE,e,void 0,void 0);for(var n=t=0;n<ua.length;n++){var a=ua[n];a.fragmentInstance===this&&a.observer===e?e.unobserve(a.instance):ua[t++]=a}ua.length=t}};function sE(e,t){return e.tag===6||(e=kt(e),t.unobserve(e)),!1}var ua=[],th=!1;function lE(e,t,n){ua.push({fragmentInstance:e,observer:t,instance:n}),th||(th=!0,yE(function(){th=!1;var a=ua;ua=[];for(var r=0;r<a.length;r++){var i=a[r];i.observer.unobserve(i.instance)}}))}Ln.prototype.getClientRects=function(){var e=[];return zn(this._fragmentFiber.child,!1,oE,e,void 0,void 0),e};function oE(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=kt(e),t.push.apply(t,e.getClientRects());return!1}Ln.prototype.getRootNode=function(e){var t=Pi(this._fragmentFiber);return t===null?this:kt(t).getRootNode(e)};Ln.prototype.compareDocumentPosition=function(e){var t=Pi(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];zn(this._fragmentFiber.child,!1,B0,n,void 0,void 0);var a=kt(t);if(n.length===0){if(n=a,ey(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var r=a=n.compareDocumentPosition(e);return n===e?r=Node.DOCUMENT_POSITION_CONTAINS:a&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Wg(t)[1],n===null?r=Node.DOCUMENT_POSITION_PRECEDING:(e=kt(n).compareDocumentPosition(e),r=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),r|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=kt(n[0]),r=kt(n[n.length-1]);var i=ey(this._fragmentFiber)?t.parentElement:a;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;a=i.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(r)&Node.DOCUMENT_POSITION_CONTAINED_BY;var l=t.compareDocumentPosition(e),c=r.compareDocumentPosition(e),f=l&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=a&&i&&l&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=a&&t===e||i&&r===e||f||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!a&&t===e||!i&&r===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:l,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||uE(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function uE(e,t,n,a,r){var i=gi(r);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!i)e:{for(;i!==null;){if(i.tag===7&&(i===t||i.alternate===t)){n=!0;break e}i=i.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=r.ownerDocument,r===i||r===i.documentElement||r===i.body;e:{for(i=t,t=Pi(t);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==t&&i.alternate!==t)){i=!0;break e}i=i.return}i=!1}return i}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!i)&&!(t=i===n)&&(t=vh(n,i,ty),t===null?t=!1:(zn(t,!0,Uw,i,n),i=hs,hs=null,t=i!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!i)&&!(t=i===a)&&(t=vh(a,i,ty),t===null?t=!1:(zn(t,!0,Hw,i,a),i=hs,yh=hs=null,t=i!==null)),t):!1}function Sv(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ln.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(Q(566));var t=[];zn(this._fragmentFiber.child,!1,B0,t,void 0,void 0);var n=e!==!1;if(t.length===0){var a=Wg(this._fragmentFiber);if(a=n?a[1]||a[0]||Pi(this._fragmentFiber):a[0]||a[1],a===null)return;if(a.tag===6){e=kt(a),Sv(e,n);return}if(a=kt(a),a.nodeType!==9){if(a.nodeType===11){n="host"in a?a.host:null,n!==null&&n.scrollIntoView(e);return}a.scrollIntoView(e)}}for(a=n?t.length-1:0;a!==(n?-1:t.length);){var r=t[a];r.tag===6?(r=kt(r),Sv(r,n)):kt(r).scrollIntoView(e),a+=n?-1:1}};function cE(e,t){return e=kt(e),_2(e,t),!1}function _2(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function A2(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.addEventListener(r.type,r.attachedListener,Fs(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){for(var l=0,c=0;c<ua.length;c++){var f=ua[c];(f.fragmentInstance!==t||f.observer!==i||f.instance!==e)&&(ua[l++]=f)}ua.length=l,i.observe(e)}),_2(e,t))}function dE(e,t){var n=t._eventListeners;if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];e.removeEventListener(r.type,r.attachedListener,Fs(r.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(i){typeof i.rootMargin=="string"?lE(t,i,e):i.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Sm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Sm(n),pd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function fE(e,t,n,a){for(;e.nodeType===1;){var r=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[ko])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==r.rel||e.getAttribute("href")!==(r.href==null||r.href===""?null:r.href)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin)||e.getAttribute("title")!==(r.title==null?null:r.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(r.src==null?null:r.src)||e.getAttribute("type")!==(r.type==null?null:r.type)||e.getAttribute("crossorigin")!==(r.crossOrigin==null?null:r.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=r.name==null?null:""+r.name;if(r.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=ea(e.nextSibling),e===null)break}return null}function hE(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ea(e.nextSibling),e===null))return null;return e}function M2(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ea(e.nextSibling),e===null))return null;return e}function wm(e){return e.data==="$?"||e.data==="$~"}function U0(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function mE(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function ea(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Tm=null;function wv(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return ea(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Tv(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function pE(e,t){function n(){a=!0}if(e.ownerDocument.activeElement===e)return!0;var a=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return a}function yE(e){vv(function(){vv(function(t){return e(t)})})}function R2(e,t,n){switch(t=So(n),e){case"html":if(e=t.documentElement,!e)throw Error(Q(452));return e;case"head":if(e=t.head,!e)throw Error(Q(453));return e;case"body":if(e=t.body,!e)throw Error(Q(454));return e;default:throw Error(Q(451))}}function D2(e,t,n){for(var a in n){var r=n[a];n.hasOwnProperty(a)&&r!=null&&Je(e,t,a,null,KT,r)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===wa&&(e.onclick=null),pd(e)}function nh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);pd(e)}var ta=new Map,Ev=new Set;function wo(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ja=Xe.d;Xe.d={f:vE,r:gE,D:bE,C:xE,L:SE,m:wE,X:EE,S:TE,M:zE};function vE(){var e=Ja.f(),t=Od();return e||t}function gE(e){var t=ol(e);t!==null&&t.tag===5&&t.type==="form"?bb(t):Ja.r(e)}var fl=typeof document>"u"?null:document;function k2(e,t,n){var a=fl;if(a&&typeof t=="string"&&t){var r=Fn(t);r='link[rel="'+e+'"][href="'+r+'"]',typeof n=="string"&&(r+='[crossorigin="'+n+'"]'),Ev.has(r)||(Ev.add(r),e={rel:e,crossOrigin:n,href:t},a.querySelector(r)===null&&(t=a.createElement("link"),Wt(t,"link",e),qt(t),a.head.appendChild(t)))}}function bE(e){Ja.D(e),k2("dns-prefetch",e,null)}function xE(e,t){Ja.C(e,t),k2("preconnect",e,t)}function SE(e,t,n){Ja.L(e,t,n);var a=fl;if(a&&e&&t){var r='link[rel="preload"][as="'+Fn(t)+'"]';t==="image"&&n&&n.imageSrcSet?(r+='[imagesrcset="'+Fn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(r+='[imagesizes="'+Fn(n.imageSizes)+'"]')):r+='[href="'+Fn(e)+'"]';var i=r;switch(t){case"style":i=Ws(e);break;case"script":i=hl(e)}if(!(ta.has(i)||(e=it({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),ta.set(i,e),a.querySelector(r)!==null||t==="style"&&a.querySelector(qo(i))||t==="script"&&a.querySelector(Yo(i))))){var l=a.createElement("link");Wt(l,"link",e),t==="style"&&(l[_c]=!0,l.onload=l.onerror=function(){d1(l)}),qt(l),a.head.appendChild(l)}}}function wE(e,t){Ja.m(e,t);var n=fl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",r='link[rel="modulepreload"][as="'+Fn(a)+'"][href="'+Fn(e)+'"]',i=r;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=hl(e)}if(!ta.has(i)&&(e=it({rel:"modulepreload",href:e},t),ta.set(i,e),n.querySelector(r)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Yo(i)))return}a=n.createElement("link"),Wt(a,"link",e),qt(a),n.head.appendChild(a)}}}function TE(e,t,n){Ja.S(e,t,n);var a=fl;if(a&&e){var r=Cs(a).hoistableStyles,i=Ws(e);t=t||"default";var l=r.get(i);if(!l){var c={loading:0,preload:null};if(l=a.querySelector(qo(i)))c.loading=5;else{e=it({rel:"stylesheet",href:e,"data-precedence":t},n),(n=ta.get(i))&&H0(e,n);var f=l=a.createElement("link");qt(f),Wt(f,"link",e),f._p=new Promise(function(h,p){f.onload=h,f.onerror=p}),f.addEventListener("load",function(){c.loading|=1}),f.addEventListener("error",function(){c.loading|=2}),c.loading|=4,dc(l,t,a)}l={type:"stylesheet",instance:l,count:1,state:c},r.set(i,l)}}}function EE(e,t){Ja.X(e,t);var n=fl;if(n&&e){var a=Cs(n).hoistableScripts,r=hl(e),i=a.get(r);i||(i=n.querySelector(Yo(r)),i||(e=it({src:e,async:!0},t),(t=ta.get(r))&&$0(e,t),i=n.createElement("script"),qt(i),Wt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function zE(e,t){Ja.M(e,t);var n=fl;if(n&&e){var a=Cs(n).hoistableScripts,r=hl(e),i=a.get(r);i||(i=n.querySelector(Yo(r)),i||(e=it({src:e,async:!0,type:"module"},t),(t=ta.get(r))&&$0(e,t),i=n.createElement("script"),qt(i),Wt(i,"link",e),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},a.set(r,i))}}function zv(e,t,n,a){var r=(r=Cr.current)?wo(r):null;if(!r)throw Error(Q(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ws(n.href),t=Cs(r).hoistableStyles,a=t.get(n),a||(a={type:"style",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ws(n.href);var i=Cs(r).hoistableStyles,l=i.get(e);if(l||(r=r.ownerDocument||r,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,l),(i=r.querySelector(qo(e)))?i._p||(l.instance=i,l.state.loading=5):(i=ta.get(e),i||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ta.set(e,i)),jE(r,e,i,l.state))),t&&a===null)throw Error(Q(528,""));return l}if(t&&a!==null)throw Error(Q(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=hl(n),t=Cs(r).hoistableScripts,a=t.get(n),a||(a={type:"script",instance:null,count:0,state:null},t.set(n,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(Q(444,e))}}function Ws(e){return'href="'+Fn(e)+'"'}function qo(e){return'link[rel="stylesheet"]['+e+"]"}function B2(e){return it({},e,{"data-precedence":e.precedence,precedence:null})}function jE(e,t,n,a){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[_c]!==!0){a.loading=1;return}}else t=e.createElement("link"),t[_c]=!0,t.onload=t.onerror=d1.bind(null,t),Wt(t,"link",n),qt(t),e.head.appendChild(t);a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2})}function hl(e){return'[src="'+Fn(e)+'"]'}function Yo(e){return"script[async]"+e}function jv(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Fn(n.href)+'"]');if(a)return t.instance=a,qt(a),a;var r=it({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),qt(a),Wt(a,"style",r),dc(a,n.precedence,e),t.instance=a;case"stylesheet":r=Ws(n.href);var i=e.querySelector(qo(r));if(i)return t.state.loading|=4,t.instance=i,qt(i),i;a=B2(n),(r=ta.get(r))&&H0(a,r),i=(e.ownerDocument||e).createElement("link"),qt(i);var l=i;return l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Wt(i,"link",a),t.state.loading|=4,dc(i,n.precedence,e),t.instance=i;case"script":return i=hl(n.src),(r=e.querySelector(Yo(i)))?(t.instance=r,qt(r),r):(a=n,(r=ta.get(i))&&(a=it({},n),$0(a,r)),e=e.ownerDocument||e,r=e.createElement("script"),qt(r),Wt(r,"link",a),e.head.appendChild(r),t.instance=r);case"void":return null;default:throw Error(Q(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(a=t.instance,t.state.loading|=4,dc(a,n.precedence,e));return t.instance}function dc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),r=a.length?a[a.length-1]:null,i=r,l=0;l<a.length;l++){var c=a[l];if(c.dataset.precedence===t)i=c;else if(i!==r)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function H0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function $0(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var fc=null;function Nv(e,t,n){if(fc===null){var a=new Map,r=fc=new Map;r.set(n,a)}else r=fc,a=r.get(n),a||(a=new Map,r.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),r=0;r<n.length;r++){var i=n[r];if(!(i[ko]||i[Qt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var l=i.getAttribute(t)||"";l=e+l;var c=a.get(l);c?c.push(i):a.set(l,[i])}}return a}function Em(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function NE(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Cv(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function U2(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function H2(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Ov(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=H2(t),e.suspenseyImages.push(t)),e=_E.bind(e),t.decode().then(e,e))}function CE(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var r=Ws(a.href),i=t.querySelector(qo(r));if(i){t=i._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=To.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=i,qt(i);return}i=t.ownerDocument||t,a=B2(a),(r=ta.get(r))&&H0(a,r),i=i.createElement("link"),qt(i);var l=i;l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),Wt(i,"link",a),n.instance=i}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=To.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hc=0;function OE(e,t){return e.stylesheets&&e.count===0&&mc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&mc(e,e.stylesheets),e.unsuspend){var i=e.unsuspend;e.unsuspend=null,i()}},6e4+t);0<e.imgBytes&&hc===0&&(hc=62500*VT());var r=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&mc(e,e.stylesheets),e.unsuspend)){var i=e.unsuspend;e.unsuspend=null,i()}},(e.imgBytes>hc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(r)}}:null}function $2(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)mc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function To(){this.count--,$2(this)}function _E(){this.imgCount--,$2(this)}var Jc=null;function mc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Jc=new Map,t.forEach(AE,e),Jc=null,To.call(e))}function AE(e,t){if(!(t.state.loading&4)){var n=Jc.get(e);if(n)var a=n.get(null);else{n=new Map,Jc.set(e,n);for(var r=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<r.length;i++){var l=r[i];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(n.set(l.dataset.precedence,l),a=l)}a&&n.set(null,a)}r=t.instance,l=r.getAttribute("data-precedence"),i=n.get(l)||a,i===a&&n.set(null,r),n.set(l,r),this.count++,a=To.bind(this),r.addEventListener("load",a),r.addEventListener("error",a),i?i.parentNode.insertBefore(r,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(r,e.firstChild)),t.state.loading|=4}}var Js={$$typeof:Sa,Provider:null,Consumer:null,_currentValue:Ei,_currentValue2:Ei,_threadCount:0};function ME(e,t,n,a,r,i,l,c,f){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Nf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nf(0),this.hiddenUpdates=Nf(null),this.identifierPrefix=a,this.onUncaughtError=r,this.onCaughtError=i,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=f,this.transitionTypes=null,this.incompleteTransitions=new Map}function L2(e,t,n,a,r,i,l,c,f,h,p,g){return e=new ME(e,t,n,l,f,h,p,g,c),t=1,i===!0&&(t|=24),i=Tn(3,null,null,t),e.current=i,i.stateNode=e,t=i0(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:a,isDehydrated:n,cache:t},o0(i),e}function q2(e){return e?(e=Ss,e):Ss}function Y2(e,t,n,a,r,i){r=q2(r),a.context===null?a.context=r:a.pendingContext=r,a=_r(t),a.payload={element:n},i=i===void 0?null:i,i!==null&&(a.callback=i),n=Ar(e,a,t),n!==null&&(En(n,e,t),Fl(n,e,t))}function _v(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function L0(e,t){_v(e,t),(e=e.alternate)&&_v(e,t)}function P2(e){if(e.tag===13||e.tag===31){var t=Gi(e,67108864);t!==null&&En(t,e,67108864),L0(e,67108864)}}function Av(e){if(e.tag===13||e.tag===31){var t=Hn();t=Vm(t);var n=Gi(e,t);n!==null&&En(n,e,t),L0(e,t)}}var el=!0;function RE(e,t,n,a){var r=Ae.T;Ae.T=null;var i=Xe.p;try{Xe.p=2,q0(e,t,n,a)}finally{Xe.p=i,Ae.T=r}}function DE(e,t,n,a){var r=Ae.T;Ae.T=null;var i=Xe.p;try{Xe.p=8,q0(e,t,n,a)}finally{Xe.p=i,Ae.T=r}}function q0(e,t,n,a){if(el){var r=zm(a);if(r===null)Jf(e,t,a,ed,n),Mv(e,a);else if(BE(r,e,t,n,a))a.stopPropagation();else if(Mv(e,a),t&4&&-1<kE.indexOf(e)){for(;r!==null;){var i=ol(r);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var l=mi(i.pendingLanes);if(l!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;l;){var f=1<<31-Un(l);c.entanglements[1]|=f,l&=~f}Oa(i),!(Ze&6)&&(Qc=kn()+500,Lo(0))}}break;case 31:case 13:c=Gi(i,2),c!==null&&En(c,i,2),Od(),L0(i,2)}if(i=zm(a),i===null&&Jf(e,t,a,ed,n),i===r)break;r=i}r!==null&&a.stopPropagation()}else Jf(e,t,a,null,n)}}function zm(e){return e=Xm(e),Y0(e)}var ed=null;function Y0(e){if(ed=null,e=gi(e),e!==null){var t=Ao(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Zg(t),e!==null)return e;e=null}else if(n===31){if(e=Xg(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return ed=e,null}function I2(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vw()){case n1:return 2;case a1:return 8;case Oc:case Qw:return 32;case r1:return 268435456;default:return 32}default:return 32}}var jm=!1,kr=null,Br=null,Ur=null,Eo=new Map,zo=new Map,br=[],kE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Mv(e,t){switch(e){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":Ur=null;break;case"pointerover":case"pointerout":Eo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":zo.delete(t.pointerId)}}function Al(e,t,n,a,r,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:i,targetContainers:[r]},t!==null&&(t=ol(t),t!==null&&P2(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function BE(e,t,n,a,r){switch(t){case"focusin":return kr=Al(kr,e,t,n,a,r),!0;case"dragenter":return Br=Al(Br,e,t,n,a,r),!0;case"mouseover":return Ur=Al(Ur,e,t,n,a,r),!0;case"pointerover":var i=r.pointerId;return Eo.set(i,Al(Eo.get(i)||null,e,t,n,a,r)),!0;case"gotpointercapture":return i=r.pointerId,zo.set(i,Al(zo.get(i)||null,e,t,n,a,r)),!0}return!1}function K2(e){var t=gi(e.target);if(t!==null){var n=Ao(t);if(n!==null){if(t=n.tag,t===13){if(t=Zg(n),t!==null){e.blockedOn=t,iy(e.priority,function(){Av(n)});return}}else if(t===31){if(t=Xg(n),t!==null){e.blockedOn=t,iy(e.priority,function(){Av(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=zm(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);Oh=a,n.target.dispatchEvent(a),Oh=null}else return t=ol(n),t!==null&&P2(t),e.blockedOn=n,!1;t.shift()}return!0}function Rv(e,t,n){pc(e)&&n.delete(t)}function UE(){jm=!1,kr!==null&&pc(kr)&&(kr=null),Br!==null&&pc(Br)&&(Br=null),Ur!==null&&pc(Ur)&&(Ur=null),Eo.forEach(Rv),zo.forEach(Rv)}function $u(e,t){e.blockedOn===t&&(e.blockedOn=null,jm||(jm=!0,Bt.unstable_scheduleCallback(Bt.unstable_NormalPriority,UE)))}var Lu=null;function Dv(e){Lu!==e&&(Lu=e,Bt.unstable_scheduleCallback(Bt.unstable_NormalPriority,function(){Lu===e&&(Lu=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],r=e[t+2];if(typeof a!="function"){if(Y0(a||n)===null)continue;break}var i=ol(n);i!==null&&(e.splice(t,3),t-=3,Kh(i,{pending:!0,data:r,method:n.method,action:a},a,r))}}))}function tl(e){function t(f){return $u(f,e)}kr!==null&&$u(kr,e),Br!==null&&$u(Br,e),Ur!==null&&$u(Ur,e),Eo.forEach(t),zo.forEach(t);for(var n=0;n<br.length;n++){var a=br[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<br.length&&(n=br[0],n.blockedOn===null);)K2(n),n.blockedOn===null&&br.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var r=n[a],i=n[a+1],l=r[jn]||null;if(typeof i=="function")l||Dv(n);else if(l){var c=null;if(i&&i.hasAttribute("formAction")){if(r=i,l=i[jn]||null)c=l.formAction;else if(Y0(r)!==null)continue}else c=l.action;typeof c=="function"?n[a+1]=c:(n.splice(a,3),a-=3),Dv(n)}}}function G2(){function e(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(l){return r=l})},focusReset:"manual",scroll:"manual"})}function t(){r!==null&&(r(),r=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,r=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),r!==null&&(r(),r=null)}}}function P0(e){this._internalRoot=e}Md.prototype.render=P0.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(Q(409));var n=t.current,a=Hn();Y2(n,a,e,t,null,null)};Md.prototype.unmount=P0.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Y2(e.current,2,null,e,null,null),Od(),t[ll]=null}};function Md(e){this._internalRoot=e}Md.prototype.unstable_scheduleHydration=function(e){if(e){var t=c1();e={blockedOn:null,target:e,priority:t};for(var n=0;n<br.length&&t!==0&&t<br[n].priority;n++);br.splice(n,0,e),n===0&&K2(e)}};var kv=Vg.version;if(kv!=="19.3.1")throw Error(Q(527,kv,"19.3.1"));Xe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(Q(188)):(e=Object.keys(e).join(","),Error(Q(268,e)));return e=Bw(t),e=e!==null?Fg(e):null,e=e===null?null:e.stateNode,e};var HE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ae,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!qu.isDisabled&&qu.supportsFiber)try{Mo=qu.inject(HE),Bn=qu}catch{}}fd.createRoot=function(e,t){if(!Qg(e))throw Error(Q(299));var n=!1,a="",r=Nb,i=Cb,l=Ob;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(r=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=L2(e,1,!1,null,null,n,a,null,r,i,l,G2),e[ll]=t.current,D0(e),new P0(t)};fd.hydrateRoot=function(e,t,n){if(!Qg(e))throw Error(Q(299));var a=!1,r="",i=Nb,l=Cb,c=Ob,f=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(c=n.onRecoverableError),n.formState!==void 0&&(f=n.formState)),t=L2(e,1,!0,t,n??null,a,r,f,i,l,c,G2),t.context=q2(null),n=t.current,a=Hn(),a=Vm(a),r=_r(a),r.callback=null,Ar(n,r,a),n=a,t.current.lanes=n,Do(t,n),Oa(t),e[ll]=t.current,D0(e),new Md(t)};fd.version="19.3.1";function V2(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(V2)}catch(e){console.error(e)}}V2(),qg.exports=fd;var $E=qg.exports;const LE={name:{zh:"商業計畫產生器",en:"Business Plan Creator"},accentColor:"#0f62fe"},qE="--accent",YE=/^(#[0-9a-fA-F]{3,8}|rgba?\([^()]*\)|hsla?\([^()]*\)|[a-z]+)$/;function PE(e){return typeof e=="string"&&YE.test(e.trim())}function IE(e,t){var a;const n="documentElement"in t?t.documentElement:t;PE(e.accentColor)&&n.style.setProperty(qE,e.accentColor.trim()),(a=n.querySelector("title"))==null||a.replaceChildren(e.name.en||e.name.zh)}const se=(e,t)=>({zh:e,en:t}),KE=[1,2,3],GE=["mainProduct","service","thirdParty"],VE=[2,3,4,5],QE=[1,2,3,4,5],ZE=[1,2,3,4,5],XE=["q1","q2","q3","q4","y2","y3","y4","y5"],Bv={mainProduct:se("主產品","Main product"),service:se("服務","Service"),thirdParty:se("第三方產品","Third-party product")},FE=[-.5,.5],WE=[0,.6],td=[0,1],Q2=[0,1e6],Uv=[0,1e8],JE=[0,1e5],ez=1,tz=10,nz=[1,50],az=0,rz=.5,iz=.1,Z2={1:{name:10,elements:{mainProduct:11,service:12,thirdParty:13}},2:{name:17,elements:{mainProduct:18,service:19,thirdParty:20}},3:{name:24,elements:{mainProduct:25,service:26,thirdParty:27}}},X2={dev:{zh:"研發",en:"Development",managementRow:46,roleFirstRow:48,roleCount:4,firstRoleName:"Engineer"},support:{zh:"服務團隊",en:"Support",managementRow:59,roleFirstRow:61,roleCount:4,firstRoleName:"Service Support"}},sz=["E","F","G","H"],lz=["I","J","K","L","M"],oz=["H","I","J","K","L"],uz=["H","I","J","K","L","M","N","O"],Yu={q1:se("第 1 年 Q1","Y1 Q1"),q2:se("第 1 年 Q2","Y1 Q2"),q3:se("第 1 年 Q3","Y1 Q3"),q4:se("第 1 年 Q4","Y1 Q4"),y2:se("第 2 年","Year 2"),y3:se("第 3 年","Year 3"),y4:se("第 4 年","Year 4"),y5:se("第 5 年","Year 5")},cz={"product.stream.1.name":"s1.11-opportunity-analysis","product.stream.1.element.mainProduct.price":"s1.02-bundling","product.stream.1.element.mainProduct.grossMargin.1":"s1.03-margin-is-a-choice","product.stream.1.element.mainProduct.priceChange.2":"s1.04-price-level-vs-trajectory","product.stream.1.element.mainProduct.onlineCommission":"s1.05-net-realization","product.stream.1.renewalRate":"s1.06-renewal-math","product.capex.method":"s1.08-rd-investment","product.dev.spanOfControl":"s1.09-team-and-span","product.support.role.1.headcount.q1":"s1.10-service-cost-to-serve"};function dz(e){const t=cz[e.id];return t===void 0?e:{...e,anchor:t}}const Oi=()=>({id:"range01",level:"error",message:se("這個比例要在 0 到 1 之間，也就是 0% 到 100%。","This share must be between 0 and 1 (0% to 100%)."),test:"value < 0 || value > 1"}),fz=()=>({id:"priceChangeRange",level:"error",message:se("一次調價的幅度只能在 -50% 到 50% 之間。","A single price change must be between -50% and +50%."),test:"value < -0.5 || value > 0.5"}),hz=()=>({id:"termInteger",level:"error",message:se("合約期要用「幾個月」來填：1 到 60 的整數。0、負數、1.5 這種半個月、61 以上都不行。","Enter the contract length in whole months: a whole number from 1 to 60. Zero, negatives, half months like 1.5, and anything above 60 do not work."),test:"!Number.isInteger(value) || value < 1 || value > 60"}),mz=e=>({id:"renewalVsPrice",level:"warning",message:se("你假設很多客戶會回來，同時又大幅漲價。這兩件事通常不會同時成立。","You expect most customers to come back and a big price increase at the same time. Those two rarely hold together."),test:`value > ${rz} && plan[${JSON.stringify(e)}] > ${iz}`}),pz=e=>({id:"marginJump",level:"warning",message:se("這一年的毛利率跟上一年差超過 20%。請確認這是刻意的決定。","This year gross margin moves more than 20% from last year. Check that you meant to do that."),test:`Math.abs(value - plan[${JSON.stringify(e)}]) > 0.2`}),so={source:"待補來源",asOf:"unverified"},yz=()=>[{segment:"B2B SaaS（中小企業）",range:[.6,.85],...so},{segment:"B2B SaaS（大型企業）",range:[.85,.97],...so},{segment:"消費硬體回購",range:[.15,.4],...so}],vz=e=>{const t={mainProduct:"軟體",service:"服務",thirdParty:"轉售"},n={mainProduct:[.7,.9],service:[.3,.55],thirdParty:[.05,.2]};return[{segment:t[e],range:[...n[e]],...so}]},gz=()=>[{segment:"常見年度調價幅度",range:[-.05,.1],...so}],nl=e=>se(`收入流 ${e}`,`Stream ${e}`),bz=(e,t)=>se(`收入流 ${e}：${Bv[t].zh}`,`Stream ${e}: ${Bv[t].en}`);function xz(e){return{id:`product.stream.${e}.name`,session:1,unit:"text",label:se(`${nl(e).zh}名稱`,`${nl(e).en} name`),question:se("這條收入流叫什麼名字？","What is this revenue stream called?"),why:se("名字不會改變計算結果。它讓你之後分得清錢從哪裡來。","The name does not change the math. It keeps each source of money easy to tell apart."),affects:[],default:`收入流 ${e}`,leverage:"low",source:`T1!C${Z2[e].name}`,repeat:"stream"}}function Sz(e,t,n){const a=`product.stream.${e}.element.${t}`,r=bz(e,t),i={id:`${a}.price`,session:1,unit:"currency",label:se(`${r.zh}單價`,`${r.en} price`),question:se("一份合約賣多少錢？","What does one contract sell for?"),why:se("單價決定每一筆生意值多少。這是影響最大的數字之一。","Price decides what one sale is worth. It is one of your strongest levers."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,leverage:"high",source:`T1!D${n}`,repeat:"element"},l=VE.map((g,y)=>({id:`${a}.priceChange.${g}`,session:1,unit:"percent",label:se(`${r.zh} 第 ${g} 年調價`,`${r.en} price change, year ${g}`),question:se(`第 ${g} 年的價格，比上一年漲或跌多少？`,`How much does the price move in year ${g}, up or down?`),why:se("負數代表降價。這一年的漲跌幅會一路累乘到第 5 年。","A negative number is a price cut. Each year change multiplies on the next, up to year 5."),affects:["revenue","grossProfit","cashflow","valuation"],default:0,validRange:FE,...g===2?{benchmarks:gz()}:{},sanityRules:[fz()],leverage:"low",source:`T1!${sz[y]}${n}`,repeat:"year"})),c=QE.map((g,y)=>{const S=`${a}.grossMargin.${g}`,w=g>1?`${a}.grossMargin.${g-1}`:void 0;return{id:S,session:1,unit:"percent",label:se(`${r.zh} 第 ${g} 年毛利率`,`${r.en} gross margin, year ${g}`),question:se(`第 ${g} 年，每賣 100 元能留下幾元毛利？`,`In year ${g}, of every 100 you sell, how much is gross profit?`),why:se("賣得多不等於賺得多。毛利率才決定你留下多少。","Selling more is not earning more. The margin decides what you keep."),affects:["grossProfit","cashflow","valuation"],default:0,validRange:td,...g===1?{benchmarks:vz(t)}:{},sanityRules:w===void 0?[Oi()]:[Oi(),pz(w)],leverage:"high",source:`T1!${lz[y]}${n}`,repeat:"year"}}),f=(g,y,S,w,z,R)=>({id:`${a}.${g}`,session:1,unit:"percent",label:se(`${r.zh} ${S}`,`${r.en} ${w}`),question:z,why:R,affects:["revenue","grossProfit"],default:0,validRange:td,sanityRules:[Oi()],leverage:"medium",source:`T1!${y}${n}`,repeat:"element"}),h={id:`${a}.contractTerm`,session:1,unit:"months",label:se(`${r.zh} 合約期`,`${r.en} contract term`),question:se("客戶一次買多久？填幾個月。1、3、6、12、24 最常見。","How long does one purchase last? Enter the number of months. 1, 3, 6, 12 and 24 cover most businesses."),why:se("填 1 是一次性銷售，錢在賣掉的那個月全部認列。填 12 是一年合約，系統會把這筆錢拆成 12 個月認列。合約期越長，每個月認列的錢越少，客戶下次回來也越晚。同一條收入流裡的合約產品要填一樣的合約期；一次性銷售填 1，不受這條限制。","Use 1 for a one-time sale: the money is booked in the month you sell it. Use 12 for a one-year contract: the system spreads that fee over 12 months. A longer term books less money each month, and the customer comes back later. Contract products in the same revenue stream must use the same term; one-off sales (1) are exempt."),affects:["installedBase","revenue","grossProfit"],default:ez,sanityRules:[hz()],leverage:"high",source:`T1!Q${n}`,repeat:"element"};function p(){return[f("resellerDiscount","N","經銷商折扣","reseller discount",se("經銷商賣你的產品，你要讓多少比例的價？","What share of the price do you give resellers?"),se("折扣直接從你的收入扣掉。它只算在經銷商賣出的那部分。","A discount comes straight out of your revenue. It applies only to the units resellers sell.")),f("onlineCommission","O","線上平台抽成","online platform commission",se("線上平台賣你的產品，抽多少比例？","What share does an online platform take?"),se("抽成只扣在第三方平台賣出的數量上。你自己的官網不用付。","Commission applies only to units sold on third-party sites. Your own site pays nothing.")),f("storeCommission","P","門市抽成","store commission",se("門市賣你的產品，抽多少比例？","What share does a store take?"),se("抽成只扣在第三方門市賣出的數量上。你自己的門市不用付。","Commission applies only to units sold in third-party stores. Your own stores pay nothing."))]}return[i,...l,...c,h,...p()]}function wz(e,t){return{id:`product.stream.${e}.renewalRate`,session:1,unit:"percent",label:se(`${nl(e).zh} 回購率`,`${nl(e).en} renewal rate`),question:se("今年買過的客戶，明年還會再買的比例是多少？","What share of this year's buyers purchase again next year?"),why:se("留住老客戶比找新客戶便宜。這個數字會影響後面每一年的收入。","Keeping a customer costs less than finding one. This number shapes revenue in every later year."),affects:["renewal","installedBase","revenue","grossProfit","cashflow","valuation"],default:az,benchmarks:yz(),sanityRules:[Oi(),mz(`product.stream.${e}.element.mainProduct.priceChange.2`)],leverage:"high",source:`T1!S${t}`,repeat:"stream"}}function Tz(e){return{id:`product.stream.${e}.churnRate`,session:1,unit:"percent",label:se(`${nl(e).zh} 流失率`,`${nl(e).en} churn rate`),question:se("每年有多少比例的既有客戶會停止使用？","What share of existing customers stops using it each year?"),why:se("客戶不會永遠留在名單上。沒有這個數字，第 5 年的收入代表不了一個可能發生的未來。填 0 代表假設客戶永不流失。","Customers do not stay forever. Without this number, year 5 revenue cannot describe a realistic future. Use 0 to assume nobody ever leaves."),affects:["installedBase","revenue","cashflow","valuation"],default:0,validRange:WE,sanityRules:[Oi()],leverage:"high",source:"NEW:R1.1",repeat:"stream"}}function Ez(e){const t=Z2[e];return[xz(e),...GE.flatMap(n=>Sz(e,n,t.elements[n])),wz(e,t.elements.mainProduct),Tz(e)]}function zz(){const e={id:"product.capex.method",session:1,unit:"enum",label:se("資本支出算法","Capex method"),question:se("你的每年資本支出預算，要系統幫你算嗎？","Should the system work out your annual capex budget from revenue?"),why:se("選「是」：系統用營收百分比算，不會低於地板值（系統裡 stored as N）。選「否」：你自己填每年預算（系統裡 stored as Y）。","Yes: the system works the budget out from the revenue share and the floor (stored as N). No: you type each year yourself (stored as Y)."),affects:["cashflow","valuation"],default:"N",enumValues:["N","Y"],leverage:"low",source:"T1!G37"},t={id:"product.capex.floor",session:1,unit:"currency",label:se("資本支出最低金額","Capex floor"),question:se("不管賺多少，一年你至少會花多少資本支出？","However much you earn, what is the minimum amount you will spend on capex in a year?"),why:se("收入為 0 時，投資不會自動變成 0。這個金額代表你就算沒賺錢也要花的錢。","Investment does not fall to zero when revenue does. This is the money you spend even in a loss year."),affects:["cashflow","valuation"],default:0,validRange:Uv,leverage:"low",source:"T1!E36"},n={id:"product.capex.pctOfRevenue",session:1,unit:"percent",label:se("資本支出佔營收比例","Capex share of revenue"),question:se("你要拿出多少比例的營收做資本支出？","What share of revenue goes to capex?"),why:se("系統會拿這個結果跟地板值比，取較大的一個。","The system compares this with the floor and keeps the larger amount."),affects:["cashflow","valuation"],default:0,validRange:td,sanityRules:[Oi()],leverage:"low",source:"T1!F36"},a=ZE.map((r,i)=>({id:`product.capex.manual.${r}`,session:1,unit:"currency",label:se(`第 ${r} 年資本支出預算`,`Annual capex budget, year ${r}`),question:se("每一年你打算花多少資本支出？","How much capex do you plan to spend each year?"),why:se("只有你在第一題選「否」（自己填）時，才會用到這個數字。","This number is used only when you answer No (you enter the numbers yourself)."),affects:["cashflow","valuation"],default:0,validRange:Uv,leverage:"low",source:`T1!${oz[i]}37`,repeat:"year"}));return[e,t,n,...a]}function jz(e,t,n){const a=X2[e],r=`product.${e}.role.${t}`,i=se(`${a.zh}角色 ${t}`,`${a.en} role ${t}`),l={id:`${r}.name`,session:1,unit:"text",label:se(`${i.zh}名稱`,`${i.en} name`),question:se("這個職位叫什麼名字？","What is this role called?"),why:se("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:t===1?a.firstRoleName:"Others",leverage:"low",source:`T1!B${n}`,repeat:"role"},c={id:`${r}.salary`,session:1,unit:"currencyPerMonth",label:se(`${i.zh}月薪`,`${i.en} monthly salary`),question:se("這個職位每一個月要付多少錢？","What does this role cost per month?"),why:se("薪資是固定成本。人進來了，沒有收入也要付。","Salary is a fixed cost. Once the person is in, you pay it with or without revenue."),affects:["opex","cashflow","valuation"],default:0,validRange:Q2,leverage:"low",source:`T1!D${n}`,repeat:"role"},f={id:`${r}.pctOfRevenue`,session:1,unit:"percent",label:se(`${i.zh}薪資佔營收比例`,`${i.en} salary share of revenue`),question:se("這個職位的薪資，要佔營收多少比例？","What share of revenue should this role salary use?"),why:se("填這個，人數會跟著營收自動增減，最少 1 人。想自己控制人數，就把下面的手動輸入選成 Y。","With this, headcount grows and shrinks with revenue, and never drops below 1. Set the manual flag below to Y to control it yourself."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:td,sanityRules:[Oi()],leverage:"low",source:`T1!F${n}`,repeat:"role"},h={id:`${r}.manualFlag`,session:1,unit:"enum",label:se(`${i.zh}人數自己填`,`${i.en} manual headcount`),question:se("這個職位的人數，你要自己填嗎？","Will you enter this role headcount yourself?"),why:se("選 N：人數依營收百分比自動算。選 Y：你自己填每一期的人數。","Choose N: headcount follows the percent of revenue. Choose Y: you enter each period yourself."),affects:["headcount","opex"],default:t===1?"N":"Y",enumValues:["N","Y"],leverage:"low",source:`T1!G${n}`,repeat:"role"},p=XE.map((g,y)=>({id:`${r}.headcount.${g}`,session:1,unit:"count",label:se(`${i.zh}人數（${Yu[g].zh}）`,`${i.en} headcount (${Yu[g].en})`),question:se(`${Yu[g].zh}這一期的起始人數是多少？`,`How many people do you start ${Yu[g].en} with?`),why:se("只有上面的人數自己填選成 Y 時，才會用到這個數字。","This number is used only when the manual flag above is set to Y."),affects:["headcount","opex","cashflow","valuation"],default:0,validRange:JE,leverage:"low",source:`T1!${uz[y]}${n}`,repeat:"period"}));return[l,c,f,h,...p]}function Hv(e){const t=X2[e],n=[{id:`product.${e}.managementName`,session:1,unit:"text",label:se(`${t.zh}主管職位名稱`,`${t.en} management role name`),question:se("管理層的職位叫什麼名字？","What is the management role called?"),why:se("名字不會改變計算結果，只讓報表看得懂。","The name does not change the math. It just keeps the report readable."),affects:[],default:"Management",leverage:"low",source:`T1!B${t.managementRow}`},{id:`product.${e}.managementSalary`,session:1,unit:"currencyPerMonth",label:se(`${t.zh}主管月薪`,`${t.en} manager monthly salary`),question:se("主管每一個月要付多少錢？","What does a manager cost per month?"),why:se("主管人數由團隊人數決定。團隊越大，你要越多主管，每一個人都有成本。","Manager count follows team size. A bigger team needs more managers, and each one costs money."),affects:["opex","cashflow","valuation"],default:0,validRange:Q2,leverage:"low",source:`T1!D${t.managementRow}`},{id:`product.${e}.spanOfControl`,session:1,unit:"ratio",label:se(`${t.zh}管理幅度`,`${t.en} ${t.en.toLowerCase()} span of control`),question:se("一個主管最多帶多少人？","How many people can one manager lead?"),why:se("這個數字決定你要養多少主管。數字越小，主管越多，成本越高。","This decides how many managers you need. A smaller number means more managers and more cost."),affects:["headcount","opex","cashflow","valuation"],default:tz,validRange:nz,leverage:"low",source:`T1!E${t.managementRow}`}],a=Array.from({length:t.roleCount},(r,i)=>jz(e,i+1,t.roleFirstRow+i)).flat();return[...n,...a]}function Nz(){return{id:"product.dev.strategyNote",session:1,unit:"text",label:se("發展團隊資源策略","Development team resources strategy"),question:se("請用少於 200 字說明你的發展團隊資源策略。","Explain your Development Team Resources Strategy in less than 200 words."),why:se("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.6"}}function Cz(){return{id:"product.support.strategyNote",session:1,unit:"text",label:se("支援服務資源策略","Support & Service resources strategy"),question:se("請用少於 200 字說明你的支援服務資源策略。","Explain your Support & Service Resources Strategy in less than 200 words."),why:se("策略說明讓報告讀者懂你為什麼這樣編排人數。","The strategy note tells report readers why the headcount is arranged this way."),affects:[],default:"—",leverage:"low",source:"NEW:R1.7"}}const Oz=[...KE.flatMap(Ez),...zz(),...Hv("dev"),Nz(),...Hv("support"),Cz()].map(dz),I0=["q1","q2","q3","q4","y2","y3","y4","y5"],_z={q1:"D",q2:"E",q3:"F",q4:"G",y2:"H",y3:"I",y4:"J",y5:"K"},F2={q1:"H",q2:"I",q3:"J",q4:"K",y2:"L",y3:"M",y4:"N",y5:"O"},K0={q1:"第 1 季",q2:"第 2 季",q3:"第 3 季",q4:"第 4 季",y2:"第 2 年",y3:"第 3 年",y4:"第 4 年",y5:"第 5 年"},G0={q1:"Q1",q2:"Q2",q3:"Q3",q4:"Q4",y2:"Year 2",y3:"Year 3",y4:"Year 4",y5:"Year 5"},Az={1:0,2:25,3:50},ba={id:"nonNegative",level:"error",message:{zh:"不能小於 0。銷售量、人數、費用都不會是負的。",en:"Cannot be negative. Volumes, headcount and costs are never below zero."},test:"value < 0"},Mz={id:"productivityOutlier",level:"warning",message:{zh:"每人每月賣超過 200 件，幾乎不可能。請再確認這個數字。",en:"More than 200 units per person per month is almost impossible. Please double-check."},test:"value > 200"};function Rz(e,t){const n=t==="y2"?"q1":`y${Number(t.slice(1))-1}`,a=`plan['gtm.stream.${e}.direct.local.salesHC.${t}']`,r=`plan['gtm.stream.${e}.direct.local.salesHC.${n}']`,i=`plan['gtm.stream.${e}.direct.local.unitsPerHC.${n}']`;return{id:"flatProductivityRisingHC",level:"warning",message:{zh:"業務人數一年增加超過 3 倍，但每人產能完全沒變。請確認市場真的能吃下這麼多人賣出的量。",en:"Sales headcount grew more than 3x in a year while output per person did not change. Check that the market can really absorb that much."},test:`${r} > 0 && ${a} > 3 * ${r} && ${i} === value`}}const Dz={id:"budgetCircular",level:"warning",message:{zh:"行銷預算超過收入的 30%，而且預算是用「收入 × 比例」算出來的。請注意循環：行銷做出收入，收入又決定行銷預算，模型會把假設放大。先用現金想清楚你能燒多少，再回頭調這個比例。",en:"Marketing is over 30% of revenue, and the budget is computed from that same revenue. Mind the loop: marketing spend creates revenue, and revenue sets the budget, so the model amplifies your own assumption. Decide from cash how much you can burn, then set this percentage."},test:"plan['gtm.marketing.budget.method'] === 'N' && value > 0.30"},V0=[0,1e4],kz=[0,1e3],W2=[0,1e6],Bz=[0,1e5],Uz=[0,1e8],Hz=[1,100],$z=10,Lz=[{segment:"低價高量 B2B (high-volume, low-price B2B)",range:[3,15],source:"待補來源",asOf:"unverified"},{segment:"高價低量 B2B (low-volume, high-price B2B)",range:[.2,1.5],source:"待補來源",asOf:"unverified"},{segment:"零售門市 (retail stores)",range:[20,120],source:"待補來源",asOf:"unverified"}],qz=[{id:"direct.local.salesHC",unit:"count",row:12,leverage:"medium",labelZh:"本地業務人數",labelEn:"Local sales headcount",qZh:"這段時間，直接拜訪客戶、當面成交的業務，你有幾個人？",qEn:"In this period, how many salespeople do you have selling in person?",whyZh:"業務人數乘上每人產能，就是你每個月的直接銷售量。這是整個模型的收入起點。",whyEn:"Salespeople times output per person is your monthly direct sales. The whole model starts here.",anchor:"s2.03-sales-ramp"},{id:"direct.local.unitsPerHC",unit:"unitsPerMonth",row:13,leverage:"high",labelZh:"本地業務每人每月成交件數",labelEn:"Units sold per local salesperson per month",qZh:"一個本地業務，一個月平均能成交幾件產品？",qEn:"On average, how many units does one local salesperson close per month?",whyZh:"這是全模型最關鍵的產能假設。多數創辦人在這裡高估 3 倍以上。估保守一點，計畫才站得住。",whyEn:"This is the most argued number in the whole model. Most founders overestimate it by 3x or more. Stay conservative so the plan holds up.",anchor:"s2.02-capacity-not-demand",benchmarks:Lz},{id:"direct.overseas.cities",unit:"count",row:15,leverage:"medium",labelZh:"海外銷售城市數",labelEn:"Number of overseas sales cities",qZh:"這段時間，你會在幾個海外城市設點銷售？",qEn:"In this period, how many overseas cities will you sell from?",whyZh:"每個城市都要派人、都要花錢。城市數乘上每城人數，就是海外團隊的規模。",whyEn:"Each city needs people and money. Cities times people per city is the size of your overseas team."},{id:"direct.overseas.hcPerCity",unit:"count",row:16,leverage:"medium",labelZh:"每個海外城市的業務人數",labelEn:"Salespeople per overseas city",qZh:"每個海外城市，你打算派幾個業務？",qEn:"How many salespeople will you post to each overseas city?",whyZh:"城市數乘上這個數字，就是海外業務總人數，也是海外人事成本的來源。",whyEn:"Cities times this number is your total overseas headcount, and the source of overseas payroll cost."},{id:"direct.overseas.unitsPerHC",unit:"unitsPerMonth",row:17,leverage:"high",labelZh:"海外業務每人每月成交件數",labelEn:"Units sold per overseas salesperson per month",qZh:"一個海外業務，一個月平均能成交幾件？",qEn:"On average, how many units does one overseas salesperson close per month?",whyZh:"新市場通常比本地難賣。這個數字多半比本地低，不要直接照抄本地的產能。",whyEn:"New markets are usually harder than your home market. This number is usually lower. Do not copy the local figure."},{id:"insideSales.renewalsPerHC",unit:"unitsPerMonth",row:19,leverage:"high",labelZh:"內勤銷售每人每月續約件數",labelEn:"Renewals per inside salesperson per month",qZh:"一位內勤銷售（用電話或線上跟單），一個月能完成幾筆續約或回購？",qEn:"How many renewals or repurchases can one inside salesperson (phone or online) close per month?",whyZh:"舊客戶續約是穩定的收入來源。這個數字愈高，需要的內勤人數就愈少。",whyEn:"Renewals are steady revenue. The higher this number, the fewer inside salespeople you need."},{id:"online.ownUnitsPerMonth",unit:"unitsPerMonth",row:21,leverage:"high",labelZh:"自有官網每月銷售件數",labelEn:"Units sold on your own site per month",qZh:"你自己的網站或 App，一個月能賣出幾件？",qEn:"How many units per month can your own website or app sell?",whyZh:"官網賣貨不用業務，但要流量，流量是要花錢買的。這個數字請保守估。",whyEn:"Your own site needs no salespeople, but it needs traffic, and traffic costs money. Stay conservative."},{id:"online.thirdPartyChannels",unit:"count",row:23,leverage:"medium",labelZh:"第三方電商平台數",labelEn:"Number of third-party online channels",qZh:"你會在幾個第三方平台或商城上架？",qEn:"On how many third-party platforms or marketplaces will you list?",whyZh:"每多一個平台，就多一份抽成成本。抽成只扣第三方通路的量，自有官網不受影響。",whyEn:"Every extra platform adds a commission cost. Commissions apply only to third-party volume, not to your own site.",anchor:"s2.05-own-vs-third-party"},{id:"online.unitsPerChannel",unit:"unitsPerMonth",row:24,leverage:"high",labelZh:"每個第三方平台每月銷售件數",labelEn:"Units sold per third-party channel per month",qZh:"每個第三方平台，一個月平均幫你賣出幾件？",qEn:"On average, how many units does each third-party platform sell for you per month?",whyZh:"平台數乘上這個數字，就是第三方電商的總銷量。",whyEn:"Channels times this number is your total third-party online volume."},{id:"store.ownCount",unit:"count",row:26,leverage:"medium",labelZh:"自有門市數",labelEn:"Number of self-owned stores",qZh:"這段時間，你自己開的門市有幾間？",qEn:"In this period, how many stores do you run yourself?",whyZh:"每間門市都是固定成本：租金、人事、裝潢。合約一簽就是承諾，要收也不容易。",whyEn:"Every store is fixed cost: rent, staff, fit-out. A signed lease is a commitment that is hard to unwind.",anchor:"s2.01-channel-is-a-promise"},{id:"store.ownUnitsPerStore",unit:"unitsPerMonth",row:27,leverage:"high",labelZh:"每間自有門市每月銷售件數",labelEn:"Units sold per own store per month",qZh:"一間自有門市，一個月平均賣出幾件？",qEn:"On average, how many units does one own store sell per month?",whyZh:"這是門市收入的核心假設。先想每天進幾組客人、幾成交單，再換算成每月件數。",whyEn:"This is the core store revenue assumption. Think visitors per day and closing rate, then convert to monthly units.",anchor:"s2.02-capacity-not-demand"},{id:"store.thirdPartyCount",unit:"count",row:28,leverage:"medium",labelZh:"第三方門市數",labelEn:"Number of third-party stores",qZh:"幫你賣貨的別家門市（寄賣、經銷店）有幾間？",qEn:"How many other stores (consignment, dealer shops) will carry your product?",whyZh:"別人的店幫你賣，但要抽成。這些店的租金你不用付，模型也不會算進店租。",whyEn:"Their shops sell for you, but they take a commission. You pay no rent for them, and the model charges none.",anchor:"s2.01-channel-is-a-promise"},{id:"store.thirdPartyUnitsPerStore",unit:"unitsPerMonth",row:29,leverage:"high",labelZh:"每間第三方門市每月銷售件數",labelEn:"Units sold per third-party store per month",qZh:"每間第三方門市，一個月平均賣出幾件？",qEn:"On average, how many units does one third-party store sell per month?",whyZh:"件數乘上抽成比例，就是這條通路的實際成本。",whyEn:"Units times commission rate is the real cost of this channel.",anchor:"s2.02-capacity-not-demand"},{id:"reseller.cities",unit:"count",row:31,leverage:"medium",labelZh:"經銷城市數（含本地市場）",labelEn:"Number of reseller cities (include local market)",qZh:"這段時間，你透過經銷商覆蓋幾個城市？",qEn:"In this period, how many cities do your resellers cover?",whyZh:"經銷是進新市場最快的路，但你要讓經銷商賺到錢，他們才會認真推你的貨。",whyEn:"Resellers are the fastest way into a new market, but they only push your product if they make money."},{id:"reseller.perCity",unit:"count",row:32,leverage:"medium",labelZh:"每個城市的經銷商家數",labelEn:"Resellers per city",qZh:"每個城市，你打算簽幾家經銷商？",qEn:"How many resellers will you sign in each city?",whyZh:"每家經銷商都是一條銷售線，也是一個要花時間管理的對象。",whyEn:"Every reseller is a sales line, and also a relationship you have to manage."},{id:"reseller.unitsPerReseller",unit:"unitsPerMonth",row:33,leverage:"high",labelZh:"每家經銷商每月銷售件數",labelEn:"Units sold per reseller per month",qZh:"一家經銷商，一個月平均幫你賣出幾件？",qEn:"On average, how many units does one reseller sell for you per month?",whyZh:"經銷商同時賣別家的貨，能給你的版面有限。這個數字請保守估。",whyEn:"Resellers also carry other brands and give you limited space. Stay conservative."}],Yz="<s> in 1|2|3, <p> in q1|q2|q3|q4|y2|y3|y4|y5 (8 period columns, row 8)";function Pz(){const e=[];for(const t of[1,2,3])for(const n of qz)for(const a of I0){const r=n.id==="direct.local.unitsPerHC",i=[ba];(n.id==="direct.local.unitsPerHC"||n.id==="direct.overseas.unitsPerHC"||n.id==="reseller.unitsPerReseller")&&i.push(Mz),r&&(a==="y2"||a==="y3"||a==="y4"||a==="y5")&&i.push(Rz(t,a)),e.push({id:`gtm.stream.${t}.${n.id}.${a}`,session:2,unit:n.unit,label:{zh:`${n.labelZh}（${K0[a]}）`,en:`${n.labelEn} (${G0[a]})`},question:{zh:n.qZh,en:n.qEn},why:{zh:n.whyZh,en:n.whyEn},anchor:n.anchor,affects:["installedBase"],default:0,validRange:n.unit==="count"?V0:kz,benchmarks:n.benchmarks,sanityRules:i,leverage:n.leverage,source:`T2!${_z[a]}${n.row+Az[t]}`,repeat:Yz})}return e}const Nm=[{slug:"directLocal",label:{zh:"直接銷售 — 本地市場",en:"Direct Sales — Local Market"},question:{zh:"你會用業務親自拜訪客戶（本地市場）來賣嗎？",en:"Do you sell through in-person direct sales in your local market?"},why:{zh:"勾了才會出現本地業務人數與每人產能的欄位。",en:"Tick it to reveal the local sales headcount and productivity fields."},bases:["direct.local.salesHC","direct.local.unitsPerHC"]},{slug:"directOverseas",label:{zh:"直接銷售 — 海外市場",en:"Direct Sales — Overseas Market"},question:{zh:"你會在海外市場設點、派業務親自銷售嗎？",en:"Will you post salespeople to overseas markets?"},why:{zh:"勾了才會出現海外城市、每城人數與每人產能的欄位。",en:"Tick it to reveal overseas cities, headcount per city, and productivity."},bases:["direct.overseas.cities","direct.overseas.hcPerCity","direct.overseas.unitsPerHC"]},{slug:"insideSales",label:{zh:"內勤銷售 — 續約與回購",en:"Inside Sales — for renewal or repurchase sales"},question:{zh:"你會用內勤團隊（電話或線上）做續約與回購嗎？",en:"Do you run an inside-sales team for renewals and repurchases?"},why:{zh:"勾了才會出現每位內勤每月續約件的欄位。",en:"Tick it to reveal renewals per inside salesperson per month."},bases:["insideSales.renewalsPerHC"]},{slug:"onlineOwn",label:{zh:"線上通路 — 自有官網",en:"Online — self-owned"},question:{zh:"你會用自己的官網賣嗎？",en:"Do you sell through your own website?"},why:{zh:"勾了才會出現官網月銷量的欄位。",en:"Tick it to reveal own-site monthly units."},bases:["online.ownUnitsPerMonth"]},{slug:"onlineThird",label:{zh:"線上通路 — 第三方平台",en:"Online — third party"},question:{zh:"你會透過第三方平台（蝦皮、淘寶、Amazon 等）賣嗎？",en:"Do you sell through third-party platforms?"},why:{zh:"勾了才會出現平台數與每平台月銷量的欄位。",en:"Tick it to reveal platform count and units per platform."},bases:["online.thirdPartyChannels","online.unitsPerChannel"]},{slug:"storeOwn",label:{zh:"零售門市 — 自有店",en:"Retail Stores — self-owned"},question:{zh:"你會開自己的實體門市嗎？",en:"Do you run your own physical stores?"},why:{zh:"勾了才會出現自有門市數與每店月銷量，店租也跟著出現。",en:"Tick it to reveal own store counts, units per store, and store rent."},bases:["store.ownCount","store.ownUnitsPerStore"]},{slug:"storeThird",label:{zh:"零售門市 — 第三方店",en:"Retail Stores — third party"},question:{zh:"你的商品會放在別人的門市寄賣嗎？",en:"Will your goods sit in other people's stores?"},why:{zh:"勾了才會出現第三方門市數與每店月銷量的欄位。",en:"Tick it to reveal third-party store counts and units per store."},bases:["store.thirdPartyCount","store.thirdPartyUnitsPerStore"]},{slug:"reseller",label:{zh:"經銷通路",en:"Reseller channel"},question:{zh:"你會透過經銷商鋪貨賣嗎？",en:"Will you sell through resellers?"},why:{zh:"勾了才會出現經銷城市、每城家數與每家月銷量的欄位。",en:"Tick it to reveal reseller cities, resellers per city, and units per reseller."},bases:["reseller.cities","reseller.perCity","reseller.unitsPerReseller"]}];function Iz(){const e=[];for(const t of[1,2,3])for(const n of Nm)e.push({id:`gtm.stream.${t}.channelMix.${n.slug}`,session:2,unit:"boolean",label:n.label,question:n.question,why:n.why,affects:[],leverage:"low",default:!1,source:"NEW:R1.8",repeat:"<s> in 1|2|3"});return e}const nd=[{market:"mainMarket",role:"salesDirector",row:90,spanRow:90,titleSource:"NEW:R1.12",roleZh:"銷售總監",roleEn:"Sales Director"},{market:"mainMarket",role:"accountManager",row:91,titleSource:"NEW:R1.13",roleZh:"客戶經理",roleEn:"Account Manager"},{market:"mainMarket",role:"channelManager",row:92,spanRow:92,titleSource:"NEW:R1.14",roleZh:"通路經理",roleEn:"Channel Manager"},{market:"mainMarket",role:"insideSales",row:93,titleSource:"NEW:R1.15",roleZh:"內勤銷售（續約）",roleEn:"Inside sales (renewals)"},{market:"mainMarket",role:"other1",appSource:"NEW:R1.22",titleSource:"NEW:R1.22",roleZh:"其他人員（第一欄）",roleEn:"Others (slot 1)"},{market:"mainMarket",role:"other2",appSource:"NEW:R1.23",titleSource:"NEW:R1.23",roleZh:"其他人員（第二欄）",roleEn:"Others (slot 2)"},{market:"overseas",role:"salesDirector",row:95,spanRow:95,titleSource:"NEW:R1.16",roleZh:"海外銷售總監",roleEn:"Overseas Sales Director"},{market:"overseas",role:"accountManager",row:96,titleSource:"NEW:R1.17",roleZh:"海外客戶經理",roleEn:"Overseas Account Manager"},{market:"overseas",role:"other1",row:97,titleSource:"NEW:R1.18",roleZh:"其他人員（第一欄）",roleEn:"Others (slot 1)"},{market:"overseas",role:"other2",row:98,titleSource:"NEW:R1.19",roleZh:"其他人員（第二欄）",roleEn:"Others (slot 2)"}],J2="<market> in mainMarket|overseas, <role> per spec, <p> in q1..q4|y2..y5 (columns H..O, row 88)";function Kz(e){return{session:2,affects:["headcount","opex"],leverage:"low",repeat:J2}}function Gz(){const e=[];for(const t of nd){const n=Kz();e.push({id:`gtm.salesStaffing.${t.market}.${t.role}.title`,session:2,unit:"text",label:{zh:`${t.roleZh}顯示名稱`,en:`${t.roleEn} display title`},question:{zh:"表格上這一列要顯示什麼名稱？（留空白就用內建名稱）",en:"What should this row display? (Leave empty for the built-in title.)"},why:{zh:"每家公司對同一個職位的叫法不同；這裡改名字不影響任何計算。",en:"Companies name the same role differently; renaming the row changes no calculation."},affects:[],default:"—",leverage:"low",source:t.titleSource});const a=r=>t.appSource!==void 0?t.appSource:r===void 0?`T2!D${t.row}`:`T2!${F2[r]}${t.row}`;if(e.push({...n,id:`gtm.salesStaffing.${t.market}.${t.role}.salary`,unit:"currencyPerMonth",label:{zh:`${t.roleZh}月薪`,en:`${t.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},default:0,validRange:W2,sanityRules:[ba],source:a()}),t.spanRow!==void 0&&e.push({...n,id:`gtm.salesStaffing.${t.market}.${t.role}.spanOfControl`,unit:"ratio",label:{zh:`${t.roleZh}的管理幅度`,en:`${t.roleEn} span of control`},question:{zh:`一位${t.roleZh}帶幾個人？`,en:`How many people does one ${t.roleEn} manage?`},why:{zh:"系統用「這個職位下面的人數 ÷ 管理幅度」算出需要幾位主管。空白範本用的是 10。",en:"The engine divides the headcount below by this number to get managers. The blank template uses 10."},default:$z,validRange:Hz,sanityRules:[ba],source:`T2!E${t.spanRow}`}),t.role==="other1"||t.role==="other2")for(const r of I0)e.push({...n,id:`gtm.salesStaffing.${t.market}.${t.role}.headcount.${r}`,unit:"count",label:{zh:`${t.roleZh}人數（${K0[r]}）`,en:`${t.roleEn} headcount (${G0[r]})`},question:{zh:`這段時間，${t.roleZh}有幾個人？`,en:`In this period, how many ${t.roleEn} do you have?`},why:{zh:"其他人員的人數由你自己填；其餘職位的人數由銷售網絡頁的輸入推算。",en:"Others headcount is yours to enter; every other role is derived from the Sales Network page."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:V0,sanityRules:[ba],source:a(r),repeat:J2})}return e}const Rd=[{role:"marketingDirector",row:104,roleZh:"行銷總監",roleEn:"Marketing Director"},{role:"marketingManager",row:105,roleZh:"行銷經理",roleEn:"Marketing Manager"},{role:"other1",appSource:"NEW:R1.24",titleSource:"NEW:R1.24",roleZh:"其他人員（第一欄）",roleEn:"Others (slot 1)"},{role:"other2",appSource:"NEW:R1.25",titleSource:"NEW:R1.25",roleZh:"其他人員（第二欄）",roleEn:"Others (slot 2)"}],Vz={1:"K",2:"L",3:"M",4:"N",5:"O"};function Qz(){const e=[];for(const t of Rd){t.titleSource!==void 0&&e.push({id:`gtm.marketing.staff.${t.role}.title`,session:2,unit:"text",label:{zh:`${t.roleZh}顯示名稱`,en:`${t.roleEn} display title`},question:{zh:"表格上這一列要顯示什麼名稱？（留空白就用內建名稱）",en:"What should this row display? (Leave empty for the built-in title.)"},why:{zh:"每家公司對同一個職位的叫法不同；這裡改名字不影響任何計算。",en:"Companies name the same role differently; renaming the row changes no calculation."},affects:[],default:"—",leverage:"low",source:t.titleSource});const n=a=>t.appSource!==void 0?t.appSource:a===void 0?`T2!D${t.row}`:`T2!${F2[a]}${t.row}`;e.push({session:2,id:`gtm.marketing.staff.${t.role}.salary`,unit:"currencyPerMonth",label:{zh:`${t.roleZh}月薪`,en:`${t.roleEn} monthly salary`},question:{zh:"這個職位一個月的薪水是多少？（未含勞健保等福利負擔）",en:"What is the monthly salary for this role (before benefits and insurance)?"},why:{zh:"每月人力成本＝人數×月薪×（1＋福利負擔率）。福利負擔率在 Session 3 設定。",en:"Monthly payroll = headcount x salary x (1 + benefit overhead). The overhead rate is set in Session 3."},affects:["headcount","opex"],leverage:"low",default:0,validRange:W2,sanityRules:[ba],source:n()});for(const a of I0)e.push({session:2,id:`gtm.marketing.staff.${t.role}.headcount.${a}`,unit:"count",label:{zh:`${t.roleZh}人數（${K0[a]}）`,en:`${t.roleEn} headcount (${G0[a]})`},question:{zh:`這段時間，${t.roleZh}有幾個人？`,en:`In this period, how many ${t.roleEn} do you have?`},why:{zh:"行銷人數直接進入每月人事成本。先用最少能運作的人數起步，不夠再加。",en:"Marketing headcount goes straight into monthly payroll. Start with the smallest team that can work, then add."},affects:["headcount","opex"],leverage:"medium",default:0,validRange:V0,sanityRules:[ba],source:n(a),repeat:"<role> in marketingDirector|marketingManager|other1|other2, <p> in q1..q4|y2..y5 (columns H..O)"})}e.push({session:2,id:"gtm.marketing.budget.method",unit:"enum",label:{zh:"行銷預算編列方式",en:"Marketing budget mode"},question:{zh:"行銷預算要按收入的百分比自動算，還是每年自己填一個金額？選 N：自動算。選 Y：自己填。",en:"Should the marketing budget be computed from revenue (N), or entered by hand for each year (Y)?"},why:{zh:"自動算的方式是：每年取「地板值」和「收入×比例」兩者中較大的那個。",en:"In auto mode the budget is the larger of the floor and revenue times your percentage."},affects:["opex"],leverage:"low",default:"N",enumValues:["N","Y"],source:"T2!G112"}),e.push({session:2,id:"gtm.marketing.budget.floor",unit:"currency",label:{zh:"行銷預算地板值（每年）",en:"Marketing budget floor (per year)"},question:{zh:"就算一個月都賣不掉，你一年至少願意花多少錢在行銷上？",en:"Even if you sell nothing for a month, what is the minimum you will spend on marketing in a year?"},why:{zh:"這是每年金額。系統取「地板值」和「收入×比例」較大者，再除以 12 當每月預算。所以收入是 0 時，行銷預算不會變成 0。",en:"This is an annual amount. The engine takes the larger of floor and revenue times percentage, then divides by 12. So a zero-revenue month still gets a budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,sanityRules:[ba],source:"T2!E111"}),e.push({session:2,id:"gtm.marketing.budget.pctOfRevenue",unit:"percent",label:{zh:"行銷預算佔收入比例",en:"Marketing budget as share of revenue"},question:{zh:"行銷預算要抓年度收入的多少比例？（10% 就輸入 0.1）",en:"What share of yearly revenue goes to marketing? (enter 0.1 for 10%)"},why:{zh:"模型用「收入×這個比例」算行銷預算，再和地板值比大小。請注意：預算會做出收入，收入又決定預算，這是循環。想清楚現金能撐多久再調。",en:"The budget is revenue times this share, floored at your minimum. Mind the loop: the budget creates the revenue that sets the budget."},anchor:"s2.06-marketing-floor",affects:["opex"],leverage:"low",default:0,sanityRules:[ba,Dz],source:"T2!F111"});for(const t of[1,2,3,4,5])e.push({session:2,id:`gtm.marketing.budget.manual.${t}`,unit:"currency",label:{zh:`第 ${t} 年行銷預算（自訂，每年）`,en:`Marketing budget year ${t} (manual, per year)`},question:{zh:`第 ${t} 年，你打算自己訂多少行銷預算（每年）？`,en:`What is your marketing budget for year ${t}, entered by hand?`},why:{zh:"這格永遠會被加進預算：自動模式（N）是「自動算出的預算＋這格」，自訂模式（Y）就只用這格。",en:"This row is ALWAYS added to the budget: in automatic mode (N) the budget is the computed amount plus this row; in manual mode (Y) it is this row alone."},affects:["opex"],leverage:"low",default:0,validRange:Uz,sanityRules:[ba],source:`T2!${Vz[t]}112`,repeat:"year"});return e.push({session:2,id:"gtm.store.rentPerStorePerMonth",unit:"currencyPerMonth",label:{zh:"每間自有門市每月租金",en:"Monthly rent per own store"},question:{zh:"一間自有門市，每個月租金大約多少？",en:"What is the monthly rent for one own store?"},why:{zh:"店租＝租金×自有門市數。第三方門市不算租金，它們的成本是抽成。",en:"Store cost = rent x own store count. Third-party stores carry no rent in the model; their cost is the commission."},anchor:"s2.07-store-rent-only-own",affects:["opex"],leverage:"low",default:0,validRange:Bz,sanityRules:[ba],source:"T2!D117"}),e}function Zz(){return[{id:"gtm.network.strategyNote",session:2,unit:"text",label:{zh:"銷售網絡策略",en:"Sales Network Strategy"},question:{zh:"請用少於 200 字說明你的銷售網絡策略。",en:"Explain your Sales Network Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣部署銷售網絡。",en:"The strategy note tells report readers why the sales network is deployed this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.11"},{id:"gtm.salesStaffing.strategyNote",session:2,unit:"text",label:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},question:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排業務人數。",en:"The strategy note tells report readers why the sales headcount is arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.9"},{id:"gtm.marketing.strategyNote",session:2,unit:"text",label:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},question:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},why:{zh:"策略說明讓報告讀者懂你為什麼這樣編排行銷資源。",en:"The strategy note tells report readers why the marketing resources are arranged this way."},affects:[],default:"—",leverage:"low",source:"NEW:R1.10"}]}const Xz=[...Pz(),...Iz(),...Gz(),...Zz(),...Qz()],al=[0,1],Li=()=>({id:"range01",level:"error",message:{zh:"百分比請填小數。20% 要填 0.2，不要填 20。",en:"Use a decimal for percent. Enter 0.2 for 20%, not 20."},test:"value < 0 || value > 1"}),Fz="plan['finance.discountRate.l1'] >= plan['finance.discountRate.l2'] || plan['finance.discountRate.l2'] >= plan['finance.discountRate.l3']",Wz=()=>({id:"discountOrder",level:"warning",message:{zh:"三檔折現率應該由低到高：L1 < L2 < L3。風險越高，你要求的報酬就要越高。",en:"The three rates should run low to high: L1 < L2 < L3. More risk means a higher required return."},test:Fz}),Jz=[{id:"hr.salaryAdjustmentPct",session:3,unit:"percent",label:{zh:"每年調薪幅度",en:"Annual raise"},question:{zh:"你每年幫員工調薪幾％？",en:"How much do you raise salaries each year?"},why:{zh:"薪資不會五年都一樣。每年調一點，最後一年的人事成本會比第一年高很多。",en:"Salaries do not stay flat. Small raises each year make the last year much dearer than the first."},affects:["opex","headcount"],default:0,validRange:al,sanityRules:[Li()],leverage:"low",source:"T3!D6"},{id:"hr.benefitOverheadPct",session:3,unit:"percent",label:{zh:"勞健保與福利負擔",en:"Benefits and payroll overhead"},question:{zh:"除了薪資，公司每個月還要多付幾％？（勞保、健保、退休金）",en:"On top of salary, what extra percent do you pay each month? (insurance, pension)"},why:{zh:"請一個人不只付薪資。勞健保、退休金都是真的成本。填 0 會讓你嚴重低估人事費用。",en:"Hiring costs more than the payslip. Insurance and pension are real cost. Zero badly understates payroll."},affects:["opex","headcount"],default:0,validRange:al,benchmarks:[{segment:"軟體業全負擔成本 / software payroll overhead",range:[.2,.45],asOf:"unverified"}],sanityRules:[Li(),{id:"benefitOverheadLow",level:"warning",message:{zh:"全負擔成本通常是薪資的 1.25 到 1.45 倍。低於 15% 很可能漏了勞健保或退休金。",en:"Loaded cost is usually 1.25 to 1.45 times salary. Below 15% you probably missed insurance or pension."},test:"value < 0.15"}],leverage:"medium",source:"T3!D7"}],ej=[{key:"l1",cell:"D15",default:.1,zh:"折現率 L1（保守）",en:"Discount rate L1 (safe)"},{key:"l2",cell:"E15",default:.2,zh:"折現率 L2（一般）",en:"Discount rate L2 (normal)"},{key:"l3",cell:"F15",default:.5,zh:"折現率 L3（高風險）",en:"Discount rate L3 (risky)"}],tj=ej.map(e=>({id:`finance.discountRate.${e.key}`,session:3,unit:"percent",label:{zh:e.zh,en:e.en},question:{zh:"這筆投資一年至少要賺幾％，你才覺得值得？",en:"What yearly return makes this investment worth it to you?"},why:{zh:"同樣的錢，現在拿到比未來拿到好。折現率越高，未來的錢在今天看起來越少。這會直接改變你算出的公司價值。",en:"Money today beats the same money later. A higher rate makes future cash worth less now, and it moves your company value directly."},affects:["valuation"],default:e.default,validRange:al,...e.key==="l2"?{benchmarks:[{segment:"初創常用折現率 / typical startup discount rate",range:[.25,.6],asOf:"unverified"}]}:{},sanityRules:[Li(),Wz()],leverage:"high",source:`T3!${e.cell}`})),ex=[1,2,3,4,5],tx=["D","E","F","G","H"],nj=ex.map((e,t)=>({id:`finance.badDebtPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年呆帳率`,en:`Year ${e} bad debt`},question:{zh:`第 ${e} 年賣出去的錢，估計有幾％收不回來？`,en:`In year ${e}, what percent of sales never gets paid?`},why:{zh:"賣出去不等於收到錢。有些客戶會倒閉或不付帳。這欄先把那部分從獲利扣掉。",en:"A sale is not cash. Some customers fold or refuse to pay. This subtracts that from profit up front."},affects:["opex"],default:0,validRange:al,sanityRules:[Li()],leverage:"low",source:`T3!${tx[t]}18`,repeat:"y=1..5"})),aj=ex.map((e,t)=>({id:`finance.gnaPct.${e}`,session:3,unit:"percent",label:{zh:`第 ${e} 年管理費用佔營收比`,en:`Year ${e} G&A as % of revenue`},question:{zh:`第 ${e} 年的水電、租金、帳務等管理費用，抓營收的幾％？`,en:`In year ${e}, what percent of revenue goes to rent, utilities and admin?`},why:{zh:"注意：這裡是用營收的百分比來編。但辦公室租金不會因為你多賣一點就變貴，它是固定成本。",en:"Careful: this is a percent of revenue. Office rent does not grow just because you sell more. It is a fixed cost."},affects:["opex"],default:0,validRange:al,sanityRules:[Li(),{id:"gnaFixedCostWarning",level:"warning",message:{zh:"把管理費用編成營收的百分比，等於假設辦公室成本會跟著收入一起成長。但租金、行政人力是固定成本，收入掉下去時它們不會跟著掉。",en:"Costing G&A as a percent of revenue assumes office cost grows with sales. Rent and admin staff are fixed; they do not fall when sales fall."},test:"value > 0"}],leverage:"low",source:`T3!${tx[t]}19`,repeat:"y=1..5"})),rj=[{id:"finance.depreciationYears",session:3,unit:"years",label:{zh:"設備折舊年數",en:"Depreciation years"},question:{zh:"你買的設備（電腦、伺服器）分幾年折舊？",en:"Over how many years do you write off equipment (computers, servers)?"},why:{zh:"買伺服器的錢一次花掉，但帳上要分年攤。攤越久，每年的獲利看起來越高。填 0 會讓計算壞掉。",en:"You pay for servers once but spread the cost over years. Longer spread makes each year look better. Zero breaks the maths."},affects:["ebit","tax"],default:0,validRange:[0,40],sanityRules:[{id:"depreciationZero",level:"error",message:{zh:"折舊年數必須大於 0。填 0 會造成除以零，整張報表算不出來。",en:"Depreciation years must be above 0. Zero causes a divide-by-zero and breaks the whole statement."},test:"value <= 0"}],leverage:"low",source:"T3!D12"},{id:"finance.taxRate",session:3,unit:"percent",label:{zh:"營所稅率",en:"Corporate tax rate"},question:{zh:"你的公司獲利要繳幾％的所得稅？",en:"What percent tax do you pay on company profit?"},why:{zh:"賺錢就要繳稅。這會直接改變你最後手上留下多少現金。不確定就問你的會計。",en:"Profit is taxed. This changes the cash you actually keep. Ask your accountant if unsure."},affects:["tax","cashflow"],default:0,validRange:al,sanityRules:[Li()],leverage:"high",source:"T3!D13"},...tj,...nj,...aj],Q0=[{row:25,title:"CEO"},{row:26,title:"CFO"},{row:27,title:"CTO"},{row:28,title:"HR"},{row:29,title:"Others"},{row:30,title:"Others"},{row:31,title:"Others"}],ij=[{key:"q1",col:"D",zh:"第 1 季",en:"Q1"},{key:"q2",col:"E",zh:"第 2 季",en:"Q2"},{key:"q3",col:"F",zh:"第 3 季",en:"Q3"},{key:"q4",col:"G",zh:"第 4 季",en:"Q4"},{key:"y2",col:"H",zh:"第 2 年",en:"Year 2"},{key:"y3",col:"I",zh:"第 3 年",en:"Year 3"},{key:"y4",col:"J",zh:"第 4 年",en:"Year 4"},{key:"y5",col:"K",zh:"第 5 年",en:"Year 5"}],Dd=[];Q0.forEach((e,t)=>{const{row:n,title:a}=e,r=t+1;Dd.push({id:`hq.role.${r}.name`,session:3,unit:"text",label:{zh:`總部職位 ${r} 名稱`,en:`HQ role ${r} name`},question:{zh:`總部第 ${r} 個職位叫什麼？例如執行長、財務主管。`,en:`What is HQ role ${r} called? For example CEO or Finance Director.`},why:{zh:"總部的人不直接賣東西，但薪水照樣要付。先把職位列出來，才算得出這塊成本。",en:"HQ staff do not sell anything, but you still pay them. Name the roles so the cost shows up."},affects:["headcount","opex"],default:a,leverage:"low",source:`T3!B${n}`,repeat:"i=1..7"})});Q0.forEach(({row:e},t)=>{const n=t+1;Dd.push({id:`hq.role.${n}.salary`,session:3,unit:"currencyPerMonth",label:{zh:`總部職位 ${n} 月薪`,en:`HQ role ${n} monthly salary`},question:{zh:"這個職位每個月薪資本數？請填月薪，不要填年薪。",en:"What is the monthly salary for this role? Monthly, not annual."},why:{zh:"這裡要用月薪。填成年薪會差 12 倍，整份計畫就不準了。",en:"Use a monthly figure. Entering an annual salary is off by 12 times and wrecks the plan."},affects:["headcount","opex"],default:0,validRange:[0,1e6],leverage:"low",source:`T3!C${e}`,repeat:"i=1..7"})});Q0.forEach(({row:e},t)=>{const n=t+1;ij.forEach(a=>{Dd.push({id:`hq.role.${n}.headcount.${a.key}`,session:3,unit:"count",label:{zh:`總部職位 ${n} — ${a.zh}人數`,en:`HQ role ${n} — ${a.en} headcount`},question:{zh:`${a.zh}這個職位要幾個人？`,en:`How many people hold this role in ${a.en}?`},why:{zh:"人是一個一個進來的。先決定什麼時候要請人，才看得出現金什麼時候會不夠。",en:"People join one at a time. Deciding when shows you when cash runs short."},affects:["headcount","opex"],default:0,validRange:[0,1e3],leverage:"low",source:`T3!${a.col}${e}`,repeat:"i=1..7,p=q1|q2|q3|q4|y2|y3|y4|y5"})})});const sj=[{id:"finance.dsoDays",session:3,unit:"count",label:{zh:"應收天數",en:"Days to get paid"},question:{zh:"客戶平均要幾天才會付錢給你？不知道的話填 0。",en:"How many days do customers take to pay you? Enter 0 if unsure."},why:{zh:"賣出去不等於收到錢。這欄決定你帳上壓了多少收不到的錢。填 0 代表假設客戶馬上付現，跟舊版模型一樣。",en:"A sale is not cash. This decides how much unpaid money sits on your books. Zero assumes customers pay at once, like the old model."},affects:["cashflow"],default:0,validRange:[0,180],sanityRules:[{id:"dsoHigh",level:"warning",message:{zh:"應收天數超過 120 天。這代表客戶要四個月才付錢，你的現金會被壓很久，請確認是否合理。",en:"Over 120 days to collect. That is four months of unpaid invoices tying up your cash. Check it is real."},test:"value > 120"}],leverage:"medium",source:"NEW:R1.4"},{id:"finance.dpoDays",session:3,unit:"count",label:{zh:"應付天數",en:"Days you take to pay"},question:{zh:"你平均幾天才付錢給供應商？不知道的話填 0。",en:"How many days do you take to pay suppliers? Enter 0 if unsure."},why:{zh:"晚一點付錢，現金就留在你手上久一點。這會影響你什麼時候錢不夠。填 0 代表假設馬上付清。",en:"Paying later keeps cash in your hand longer. This changes when you run short. Zero assumes you pay at once."},affects:["cashflow"],default:0,validRange:[0,180],leverage:"medium",source:"NEW:R1.4"},{id:"finance.inventoryDays",session:3,unit:"count",label:{zh:"庫存天數",en:"Days of inventory"},question:{zh:"貨進來了，平均幾天才賣出去？不做實體商品就填 0。",en:"Once stock arrives, how many days until it sells? Enter 0 if you sell no physical goods."},why:{zh:"壓在倉庫的貨都是動不了的錢。賣得越慢，你要先準備的現金就越多。",en:"Stock in the warehouse is money you cannot move. The slower it sells, the more cash you must raise first."},affects:["cashflow"],default:0,validRange:[0,365],leverage:"low",source:"NEW:R1.4"},{id:"finance.nolExpiryYears",session:3,unit:"years",label:{zh:"虧損扣抵年數",en:"Loss carryforward expiry"},question:{zh:"前面的虧損可以往後抵稅幾年？不知道就填 0，代表永不過期。",en:"For how many years can an early loss offset later tax? Enter 0 for never expiring."},why:{zh:"虧損可以抵後來的稅。但很多國家會設期限，過期就作廢。填 0 假設永不過期，會低估你後面的稅。",en:"A loss can offset later tax. Many countries set a deadline and the credit then lapses. Zero assumes it never expires, which understates later tax."},affects:["tax","cashflow"],default:0,validRange:[0,20],leverage:"low",source:"NEW:R1.5"},{id:"valuation.terminalGrowth",session:3,unit:"percent",label:{zh:"第 6 年後的成長率",en:"Growth after year 5"},question:{zh:"第 5 年之後，你假設公司每年成長幾％？不知道就留 2%。",en:"After year 5, what yearly growth do you assume? Leave 2% if unsure."},why:{zh:"這個數字原本藏在模型裡，你看不到也改不了。它決定第 6 到 10 年的現金流，而那個假設常常佔公司價值的一大半。",en:"This number was buried in the model where you could neither see nor change it. It drives years 6 to 10, and that guess is often most of the value."},affects:["valuation"],default:.02,validRange:[0,.05],sanityRules:[Li()],leverage:"high",source:"BP!H298"},{id:"valuation.includeTerminalValue",session:3,unit:"boolean",label:{zh:"計入第 6 年後的價值",en:"Include terminal value"},question:{zh:"算公司價值時，要不要把第 6 年以後的假設也算進去？",en:"When valuing the company, should the years 6+ assumptions count?"},why:{zh:"新公司的估值常常有六到八成來自第 6 年以後的猜測。關掉它，你只看得到前 5 年真的現金流。",en:"For a startup, 60 to 80% of the value is often a guess about years 6+. Switch it off to see only the first five years of real cash."},affects:["valuation"],default:!0,leverage:"high",source:"NEW:R1.4"},{id:"meta.currency",session:0,unit:"text",label:{zh:"貨幣",en:"Currency"},question:{zh:"這份計畫用什麼貨幣？",en:"What currency does this plan use?"},why:{zh:"模型不做匯率換算。選一個貨幣，整份計畫都用它，之後不要混著改。",en:"The model does no currency conversion. Pick one currency and keep the whole plan in it."},affects:[],default:"USD",leverage:"low",source:"NEW:R1.4"},{id:"meta.locale",session:0,unit:"text",label:{zh:"介面語言",en:"Interface language"},question:{zh:"計畫書要用哪種語言顯示？",en:"Which language should the plan display in?"},why:{zh:"這決定欄位名稱和報表的語言，不影響任何計算。",en:"This sets the language of labels and reports. It changes no calculation."},affects:[],default:"zh-Hant",leverage:"low",source:"NEW:R1.4"}],lj=[...Jz,...rj,...Dd,...sj],Po=[...Oz,...Xz,...lj];function $v(e){return Po.filter(t=>t.session===e)}var nx={exports:{}};(function(e,t){(function(n,a){e.exports=a()})(Vp,function(){var n=function(o,u){return n=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(d,m){d.__proto__=m}||function(d,m){for(var b in m)Object.prototype.hasOwnProperty.call(m,b)&&(d[b]=m[b])},n(o,u)};function a(o,u){if(typeof u!="function"&&u!==null)throw new TypeError("Class extends value "+String(u)+" is not a constructor or null");n(o,u);function d(){this.constructor=o}o.prototype=u===null?Object.create(u):(d.prototype=u.prototype,new d)}var r=function(){return r=Object.assign||function(u){for(var d,m=1,b=arguments.length;m<b;m++){d=arguments[m];for(var T in d)Object.prototype.hasOwnProperty.call(d,T)&&(u[T]=d[T])}return u},r.apply(this,arguments)};function i(o,u,d){for(var m=0,b=u.length,T;m<b;m++)(T||!(m in u))&&(T||(T=Array.prototype.slice.call(u,0,m)),T[m]=u[m]);return o.concat(T||Array.prototype.slice.call(u))}typeof SuppressedError=="function"&&SuppressedError;var l=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:Vp,c=Object.keys,f=Array.isArray;typeof Promise<"u"&&!l.Promise&&(l.Promise=Promise);function h(o,u){return typeof u!="object"||c(u).forEach(function(d){o[d]=u[d]}),o}var p=Object.getPrototypeOf,g={}.hasOwnProperty;function y(o,u){return g.call(o,u)}function S(o,u){typeof u=="function"&&(u=u(p(o))),(typeof Reflect>"u"?c:Reflect.ownKeys)(u).forEach(function(d){z(o,d,u[d])})}var w=Object.defineProperty;function z(o,u,d,m){w(o,u,h(d&&y(d,"get")&&typeof d.get=="function"?{get:d.get,set:d.set,configurable:!0}:{value:d,configurable:!0,writable:!0},m))}function R(o){return{from:function(u){return o.prototype=Object.create(u.prototype),z(o.prototype,"constructor",o),{extend:S.bind(null,o.prototype)}}}}var N=Object.getOwnPropertyDescriptor;function j(o,u){var d=N(o,u),m;return d||(m=p(o))&&j(m,u)}var M=[].slice;function _(o,u,d){return M.call(o,u,d)}function $(o,u){return u(o)}function P(o){if(!o)throw new Error("Assertion Failed")}function I(o){l.setImmediate?setImmediate(o):setTimeout(o,0)}function ee(o,u){return o.reduce(function(d,m,b){var T=u(m,b);return T&&(d[T[0]]=T[1]),d},{})}function he(o,u){if(typeof u=="string"&&y(o,u))return o[u];if(!u)return o;if(typeof u!="string"){for(var d=[],m=0,b=u.length;m<b;++m){var T=he(o,u[m]);d.push(T)}return d}var E=u.indexOf(".");if(E!==-1){var C=o[u.substr(0,E)];return C==null?void 0:he(C,u.substr(E+1))}}function re(o,u,d){if(!(!o||u===void 0)&&!("isFrozen"in Object&&Object.isFrozen(o)))if(typeof u!="string"&&"length"in u){P(typeof d!="string"&&"length"in d);for(var m=0,b=u.length;m<b;++m)re(o,u[m],d[m])}else{var T=u.indexOf(".");if(T!==-1){var E=u.substr(0,T),C=u.substr(T+1);if(C==="")d===void 0?f(o)&&!isNaN(parseInt(E))?o.splice(E,1):delete o[E]:o[E]=d;else{var O=o[E];if(!O||!y(o,E)){if(d===void 0)return;O=o[E]={}}re(O,C,d)}}else d===void 0?f(o)&&!isNaN(parseInt(u))?o.splice(u,1):delete o[u]:o[u]=d}}function Ce(o,u){typeof u=="string"?re(o,u,void 0):"length"in u&&[].map.call(u,function(d){re(o,d,void 0)})}function st(o){var u={};for(var d in o)y(o,d)&&(u[d]=o[d]);return u}var yt=[].concat;function tt(o){return yt.apply([],o)}var De="BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey".split(",").concat(tt([8,16,32,64].map(function(o){return["Int","Uint","Float"].map(function(u){return u+o+"Array"})}))).filter(function(o){return l[o]}),ne=new Set(De.map(function(o){return l[o]}));function pe(o){var u={};for(var d in o)if(y(o,d)){var m=o[d];u[d]=!m||typeof m!="object"||ne.has(m.constructor)?m:pe(m)}return u}var W=null;function de(o){W=new WeakMap;var u=V(o);return W=null,u}function V(o){if(!o||typeof o!="object")return o;var u=W.get(o);if(u)return u;if(f(o)){u=[],W.set(o,u);for(var d=0,m=o.length;d<m;++d)u.push(V(o[d]))}else if(ne.has(o.constructor))u=o;else{var b=p(o);u=b===Object.prototype?{}:Object.create(b),W.set(o,u);for(var T in o)y(o,T)&&(u[T]=V(o[T]))}return u}var ie={}.toString;function xe(o){return ie.call(o).slice(8,-1)}var Ve=typeof Symbol<"u"?Symbol.iterator:"@@iterator",Pe=typeof Ve=="symbol"?function(o){var u;return o!=null&&(u=o[Ve])&&u.apply(o)}:function(){return null};function nt(o,u){var d=o.indexOf(u);return d>=0&&o.splice(d,1),d>=0}var Pt={};function ft(o){var u,d,m,b;if(arguments.length===1){if(f(o))return o.slice();if(this===Pt&&typeof o=="string")return[o];if(b=Pe(o)){for(d=[];m=b.next(),!m.done;)d.push(m.value);return d}if(o==null)return[o];if(u=o.length,typeof u=="number"){for(d=new Array(u);u--;)d[u]=o[u];return d}return[o]}for(u=arguments.length,d=new Array(u);u--;)d[u]=arguments[u];return d}var sn=typeof Symbol<"u"?function(o){return o[Symbol.toStringTag]==="AsyncFunction"}:function(){return!1},ae=["Modify","Bulk","OpenFailed","VersionChange","Schema","Upgrade","InvalidTable","MissingAPI","NoSuchDatabase","InvalidArgument","SubTransaction","Unsupported","Internal","DatabaseClosed","PrematureCommit","ForeignAwait"],jt=["Unknown","Constraint","Data","TransactionInactive","ReadOnly","Version","NotFound","InvalidState","InvalidAccess","Abort","Timeout","QuotaExceeded","Syntax","DataClone"],Nn=ae.concat(jt),ye={VersionChanged:"Database version changed by other database connection",DatabaseClosed:"Database has been closed",Abort:"Transaction aborted",TransactionInactive:"Transaction has already completed or failed",MissingAPI:"IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb"};function ge(o,u){this.name=o,this.message=u}R(ge).from(Error).extend({toString:function(){return this.name+": "+this.message}});function Ue(o,u){return o+". Errors: "+Object.keys(u).map(function(d){return u[d].toString()}).filter(function(d,m,b){return b.indexOf(d)===m}).join(`
`)}function te(o,u,d,m){this.failures=u,this.failedKeys=m,this.successCount=d,this.message=Ue(o,u)}R(te).from(ge);function Be(o,u){this.name="BulkError",this.failures=Object.keys(u).map(function(d){return u[d]}),this.failuresByPos=u,this.message=Ue(o,this.failures)}R(Be).from(ge);var ht=Nn.reduce(function(o,u){return o[u]=u+"Error",o},{}),_t=ge,Se=Nn.reduce(function(o,u){var d=u+"Error";function m(b,T){this.name=d,b?typeof b=="string"?(this.message="".concat(b).concat(T?`
 `+T:""),this.inner=T||null):typeof b=="object"&&(this.message="".concat(b.name," ").concat(b.message),this.inner=b):(this.message=ye[u]||d,this.inner=null)}return R(m).from(_t),o[u]=m,o},{});Se.Syntax=SyntaxError,Se.Type=TypeError,Se.Range=RangeError;var Xr=jt.reduce(function(o,u){return o[u+"Error"]=Se[u],o},{});function tr(o,u){if(!o||o instanceof ge||o instanceof TypeError||o instanceof SyntaxError||!o.name||!Xr[o.name])return o;var d=new Xr[o.name](u||o.message,o);return"stack"in o&&z(d,"stack",{get:function(){return this.inner.stack}}),d}var yn=Nn.reduce(function(o,u){return["Syntax","Type","Range"].indexOf(u)===-1&&(o[u+"Error"]=Se[u]),o},{});yn.ModifyError=te,yn.DexieError=ge,yn.BulkError=Be;function Ie(){}function qn(o){return o}function ve(o,u){return o==null||o===qn?u:function(d){return u(o(d))}}function Oe(o,u){return function(){o.apply(this,arguments),u.apply(this,arguments)}}function It(o,u){return o===Ie?u:function(){var d=o.apply(this,arguments);d!==void 0&&(arguments[0]=d);var m=this.onsuccess,b=this.onerror;this.onsuccess=null,this.onerror=null;var T=u.apply(this,arguments);return m&&(this.onsuccess=this.onsuccess?Oe(m,this.onsuccess):m),b&&(this.onerror=this.onerror?Oe(b,this.onerror):b),T!==void 0?T:d}}function At(o,u){return o===Ie?u:function(){o.apply(this,arguments);var d=this.onsuccess,m=this.onerror;this.onsuccess=this.onerror=null,u.apply(this,arguments),d&&(this.onsuccess=this.onsuccess?Oe(d,this.onsuccess):d),m&&(this.onerror=this.onerror?Oe(m,this.onerror):m)}}function na(o,u){return o===Ie?u:function(){var d=o.apply(this,arguments),m=arguments[0];h(m,d);var b=this.onsuccess,T=this.onerror;this.onsuccess=null,this.onerror=null;var E=u.apply(this,arguments);return b&&(this.onsuccess=this.onsuccess?Oe(b,this.onsuccess):b),T&&(this.onerror=this.onerror?Oe(T,this.onerror):T),d===void 0?E===void 0?void 0:E:h(d,E)}}function K(o,u){return o===Ie?u:function(){return u.apply(this,arguments)===!1?!1:o.apply(this,arguments)}}function le(o,u){return o===Ie?u:function(){var d=o.apply(this,arguments);if(d&&typeof d.then=="function"){for(var m=this,b=arguments.length,T=new Array(b);b--;)T[b]=arguments[b];return d.then(function(){return u.apply(m,T)})}return u.apply(this,arguments)}}var ze=typeof location<"u"&&/^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);function Ut(o,u){ze=o}var Kt={},ln=100,nr=typeof Promise>"u"?[]:function(){var o=Promise.resolve();if(typeof crypto>"u"||!crypto.subtle)return[o,p(o),o];var u=crypto.subtle.digest("SHA-512",new Uint8Array([0]));return[u,p(u),o]}(),Fr=nr[0],Mt=nr[1],_a=nr[2],Zo=Mt&&Mt.then,fa=Fr&&Fr.constructor,$d=!!_a;function Kx(){queueMicrotask(Vx)}var pl=function(o,u){yl.push([o,u]),Xo&&(Kx(),Xo=!1)},Ld=!0,Xo=!0,Wr=[],Fo=[],qd=qn,Aa={id:"global",global:!0,ref:0,unhandleds:[],onunhandled:Ie,pgp:!1,env:{},finalize:Ie},Ee=Aa,yl=[],Jr=0,Wo=[];function fe(o){if(typeof this!="object")throw new TypeError("Promises must be constructed via new");this._listeners=[],this._lib=!1;var u=this._PSD=Ee;if(typeof o!="function"){if(o!==Kt)throw new TypeError("Not a function");this._state=arguments[1],this._value=arguments[2],this._state===!1&&Pd(this,this._value);return}this._state=null,this._value=null,++u.ref,hp(this,o)}var Yd={get:function(){var o=Ee,u=nu;function d(m,b){var T=this,E=!o.global&&(o!==Ee||u!==nu),C=E&&!rr(),O=new fe(function(A,D){Id(T,new fp(yp(m,o,E,C),yp(b,o,E,C),A,D,o))});return this._consoleTask&&(O._consoleTask=this._consoleTask),O}return d.prototype=Kt,d},set:function(o){z(this,"then",o&&o.prototype===Kt?Yd:{get:function(){return o},set:Yd.set})}};S(fe.prototype,{then:Yd,_then:function(o,u){Id(this,new fp(null,null,o,u,Ee))},catch:function(o){if(arguments.length===1)return this.then(null,o);var u=arguments[0],d=arguments[1];return typeof u=="function"?this.then(null,function(m){return m instanceof u?d(m):Jo(m)}):this.then(null,function(m){return m&&m.name===u?d(m):Jo(m)})},finally:function(o){return this.then(function(u){return fe.resolve(o()).then(function(){return u})},function(u){return fe.resolve(o()).then(function(){return Jo(u)})})},timeout:function(o,u){var d=this;return o<1/0?new fe(function(m,b){var T=setTimeout(function(){return b(new Se.Timeout(u))},o);d.then(m,b).finally(clearTimeout.bind(null,T))}):this}}),typeof Symbol<"u"&&Symbol.toStringTag&&z(fe.prototype,Symbol.toStringTag,"Dexie.Promise"),Aa.env=pp();function fp(o,u,d,m,b){this.onFulfilled=typeof o=="function"?o:null,this.onRejected=typeof u=="function"?u:null,this.resolve=d,this.reject=m,this.psd=b}S(fe,{all:function(){var o=ft.apply(null,arguments).map(au);return new fe(function(u,d){o.length===0&&u([]);var m=o.length;o.forEach(function(b,T){return fe.resolve(b).then(function(E){o[T]=E,--m||u(o)},d)})})},resolve:function(o){if(o instanceof fe)return o;if(o&&typeof o.then=="function")return new fe(function(d,m){o.then(d,m)});var u=new fe(Kt,!0,o);return u},reject:Jo,race:function(){var o=ft.apply(null,arguments).map(au);return new fe(function(u,d){o.map(function(m){return fe.resolve(m).then(u,d)})})},PSD:{get:function(){return Ee},set:function(o){return Ee=o}},totalEchoes:{get:function(){return nu}},newPSD:ar,usePSD:ei,scheduler:{get:function(){return pl},set:function(o){pl=o}},rejectionMapper:{get:function(){return qd},set:function(o){qd=o}},follow:function(o,u){return new fe(function(d,m){return ar(function(b,T){var E=Ee;E.unhandleds=[],E.onunhandled=T,E.finalize=Oe(function(){var C=this;Qx(function(){C.unhandleds.length===0?b():T(C.unhandleds[0])})},E.finalize),o()},u,d,m)})}}),fa&&(fa.allSettled&&z(fe,"allSettled",function(){var o=ft.apply(null,arguments).map(au);return new fe(function(u){o.length===0&&u([]);var d=o.length,m=new Array(d);o.forEach(function(b,T){return fe.resolve(b).then(function(E){return m[T]={status:"fulfilled",value:E}},function(E){return m[T]={status:"rejected",reason:E}}).then(function(){return--d||u(m)})})})}),fa.any&&typeof AggregateError<"u"&&z(fe,"any",function(){var o=ft.apply(null,arguments).map(au);return new fe(function(u,d){o.length===0&&d(new AggregateError([]));var m=o.length,b=new Array(m);o.forEach(function(T,E){return fe.resolve(T).then(function(C){return u(C)},function(C){b[E]=C,--m||d(new AggregateError(b))})})})}),fa.withResolvers&&(fe.withResolvers=fa.withResolvers));function hp(o,u){try{u(function(d){if(o._state===null){if(d===o)throw new TypeError("A promise cannot be resolved with itself.");var m=o._lib&&Xi();d&&typeof d.then=="function"?hp(o,function(b,T){d instanceof fe?d._then(b,T):d.then(b,T)}):(o._state=!0,o._value=d,mp(o)),m&&Fi()}},Pd.bind(null,o))}catch(d){Pd(o,d)}}function Pd(o,u){if(Fo.push(u),o._state===null){var d=o._lib&&Xi();u=qd(u),o._state=!1,o._value=u,Zx(o),mp(o),d&&Fi()}}function mp(o){var u=o._listeners;o._listeners=[];for(var d=0,m=u.length;d<m;++d)Id(o,u[d]);var b=o._PSD;--b.ref||b.finalize(),Jr===0&&(++Jr,pl(function(){--Jr===0&&Kd()},[]))}function Id(o,u){if(o._state===null){o._listeners.push(u);return}var d=o._state?u.onFulfilled:u.onRejected;if(d===null)return(o._state?u.resolve:u.reject)(o._value);++u.psd.ref,++Jr,pl(Gx,[d,o,u])}function Gx(o,u,d){try{var m,b=u._value;!u._state&&Fo.length&&(Fo=[]),m=ze&&u._consoleTask?u._consoleTask.run(function(){return o(b)}):o(b),!u._state&&Fo.indexOf(b)===-1&&Xx(u),d.resolve(m)}catch(T){d.reject(T)}finally{--Jr===0&&Kd(),--d.psd.ref||d.psd.finalize()}}function Vx(){ei(Aa,function(){Xi()&&Fi()})}function Xi(){var o=Ld;return Ld=!1,Xo=!1,o}function Fi(){var o,u,d;do for(;yl.length>0;)for(o=yl,yl=[],d=o.length,u=0;u<d;++u){var m=o[u];m[0].apply(null,m[1])}while(yl.length>0);Ld=!0,Xo=!0}function Kd(){var o=Wr;Wr=[],o.forEach(function(m){m._PSD.onunhandled.call(null,m._value,m)});for(var u=Wo.slice(0),d=u.length;d;)u[--d]()}function Qx(o){function u(){o(),Wo.splice(Wo.indexOf(u),1)}Wo.push(u),++Jr,pl(function(){--Jr===0&&Kd()},[])}function Zx(o){Wr.some(function(u){return u._value===o._value})||Wr.push(o)}function Xx(o){for(var u=Wr.length;u;)if(Wr[--u]._value===o._value){Wr.splice(u,1);return}}function Jo(o){return new fe(Kt,!1,o)}function mt(o,u){var d=Ee;return function(){var m=Xi(),b=Ee;try{return ir(d,!0),o.apply(this,arguments)}catch(T){u&&u(T)}finally{ir(b,!1),m&&Fi()}}}var Ht={awaits:0,echoes:0,id:0},Fx=0,eu=[],tu=0,nu=0,Wx=0;function ar(o,u,d,m){var b=Ee,T=Object.create(b);T.parent=b,T.ref=0,T.global=!1,T.id=++Wx,Aa.env,T.env=$d?{Promise:fe,PromiseProp:{value:fe,configurable:!0,writable:!0},all:fe.all,race:fe.race,allSettled:fe.allSettled,any:fe.any,resolve:fe.resolve,reject:fe.reject}:{},u&&h(T,u),++b.ref,T.finalize=function(){--this.parent.ref||this.parent.finalize()};var E=ei(T,o,d,m);return T.ref===0&&T.finalize(),E}function Wi(){return Ht.id||(Ht.id=++Fx),++Ht.awaits,Ht.echoes+=ln,Ht.id}function rr(){return Ht.awaits?(--Ht.awaits===0&&(Ht.id=0),Ht.echoes=Ht.awaits*ln,!0):!1}(""+Zo).indexOf("[native code]")===-1&&(Wi=rr=Ie);function au(o){return Ht.echoes&&o&&o.constructor===fa?(Wi(),o.then(function(u){return rr(),u},function(u){return rr(),Tt(u)})):o}function Jx(o){++nu,(!Ht.echoes||--Ht.echoes===0)&&(Ht.echoes=Ht.awaits=Ht.id=0),eu.push(Ee),ir(o,!0)}function eS(){var o=eu[eu.length-1];eu.pop(),ir(o,!1)}function ir(o,u){var d=Ee;if((u?Ht.echoes&&(!tu++||o!==Ee):tu&&(!--tu||o!==Ee))&&queueMicrotask(u?Jx.bind(null,o):eS),o!==Ee&&(Ee=o,d===Aa&&(Aa.env=pp()),$d)){var m=Aa.env.Promise,b=o.env;(d.global||o.global)&&(Object.defineProperty(l,"Promise",b.PromiseProp),m.all=b.all,m.race=b.race,m.resolve=b.resolve,m.reject=b.reject,b.allSettled&&(m.allSettled=b.allSettled),b.any&&(m.any=b.any))}}function pp(){var o=l.Promise;return $d?{Promise:o,PromiseProp:Object.getOwnPropertyDescriptor(l,"Promise"),all:o.all,race:o.race,allSettled:o.allSettled,any:o.any,resolve:o.resolve,reject:o.reject}:{}}function ei(o,u,d,m,b){var T=Ee;try{return ir(o,!0),u(d,m,b)}finally{ir(T,!1)}}function yp(o,u,d,m){return typeof o!="function"?o:function(){var b=Ee;d&&Wi(),ir(u,!0);try{return o.apply(this,arguments)}finally{ir(b,!1),m&&queueMicrotask(rr)}}}function Gd(o){Promise===fa&&Ht.echoes===0?tu===0?o():enqueueNativeMicroTask(o):setTimeout(o,0)}var Tt=fe.reject;function Vd(o,u,d,m){if(!o.idbdb||!o._state.openComplete&&!Ee.letThrough&&!o._vip){if(o._state.openComplete)return Tt(new Se.DatabaseClosed(o._state.dbOpenError));if(!o._state.isBeingOpened){if(!o._state.autoOpen)return Tt(new Se.DatabaseClosed);o.open().catch(Ie)}return o._state.dbReadyPromise.then(function(){return Vd(o,u,d,m)})}else{var b=o._createTransaction(u,d,o._dbSchema);try{b.create(),o._state.PR1398_maxLoop=3}catch(T){return T.name===ht.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return Vd(o,u,d,m)})):Tt(T)}return b._promise(u,function(T,E){return ar(function(){return Ee.trans=b,m(T,E,b)})}).then(function(T){if(u==="readwrite")try{b.idbtrans.commit()}catch{}return u==="readonly"?T:b._completion.then(function(){return T})})}}var vp="4.4.7",ti="￿",Qd=-1/0,Ma="Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.",gp="String expected.",bp=1e3,ru="__dbnames",Zd="readonly",Xd="readwrite";function ni(o,u){return o?u?function(){return o.apply(this,arguments)&&u.apply(this,arguments)}:o:u}var xp={type:3,lower:-1/0,lowerOpen:!1,upper:[[]],upperOpen:!1};function iu(o){return typeof o=="string"&&!/\./.test(o)?function(u){return u[o]===void 0&&o in u&&(u=de(u),delete u[o]),u}:function(u){return u}}function Sp(){throw Se.Type("Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.")}function Ke(o,u){try{var d=wp(o),m=wp(u);if(d!==m)return d==="Array"?1:m==="Array"?-1:d==="binary"?1:m==="binary"?-1:d==="string"?1:m==="string"?-1:d==="Date"?1:m!=="Date"?NaN:-1;switch(d){case"number":case"Date":case"string":return o>u?1:o<u?-1:0;case"binary":return nS(Tp(o),Tp(u));case"Array":return tS(o,u)}}catch{}return NaN}function tS(o,u){for(var d=o.length,m=u.length,b=d<m?d:m,T=0;T<b;++T){var E=Ke(o[T],u[T]);if(E!==0)return E}return d===m?0:d<m?-1:1}function nS(o,u){for(var d=o.length,m=u.length,b=d<m?d:m,T=0;T<b;++T)if(o[T]!==u[T])return o[T]<u[T]?-1:1;return d===m?0:d<m?-1:1}function wp(o){var u=typeof o;if(u!=="object")return u;if(ArrayBuffer.isView(o))return"binary";var d=xe(o);return d==="ArrayBuffer"?"binary":d}function Tp(o){return o instanceof Uint8Array?o:ArrayBuffer.isView(o)?new Uint8Array(o.buffer,o.byteOffset,o.byteLength):new Uint8Array(o)}function su(o,u,d){var m=o.schema.yProps;return m?(u&&d.numFailures>0&&(u=u.filter(function(b,T){return!d.failures[T]})),Promise.all(m.map(function(b){var T=b.updatesTable;return u?o.db.table(T).where("k").anyOf(u).delete():o.db.table(T).clear()})).then(function(){return d})):d}var vl=function(){function o(u){this["@@propmod"]=u}return o.prototype.execute=function(u){var d,m=this["@@propmod"];if(m.add!==void 0){var b=m.add;if(f(b))return i(i([],f(u)?u:[],!0),b).sort();if(typeof b=="number")return(Number(u)||0)+b;if(typeof b=="bigint")try{return BigInt(u)+b}catch{return BigInt(0)+b}throw new TypeError("Invalid term ".concat(b))}if(m.remove!==void 0){var T=m.remove;if(f(T))return f(u)?u.filter(function(C){return!T.includes(C)}).sort():[];if(typeof T=="number")return Number(u)-T;if(typeof T=="bigint")try{return BigInt(u)-T}catch{return BigInt(0)-T}throw new TypeError("Invalid subtrahend ".concat(T))}var E=(d=m.replacePrefix)===null||d===void 0?void 0:d[0];return E&&typeof u=="string"&&u.startsWith(E)?m.replacePrefix[1]+u.substring(E.length):u},o}();function Ep(o,u){for(var d=c(u),m=d.length,b=!1,T=0;T<m;++T){var E=d[T],C=u[E],O=he(o,E);C instanceof vl?(re(o,E,C.execute(O)),b=!0):O!==C&&(re(o,E,C),b=!0)}return b}var zp=function(){function o(){}return o.prototype._trans=function(u,d,m){var b=this._tx||Ee.trans,T=this.name,E=ze&&typeof console<"u"&&console.createTask&&console.createTask("Dexie: ".concat(u==="readonly"?"read":"write"," ").concat(this.name));function C(D,U,L){if(!L.schema[T])throw new Se.NotFound("Table "+T+" not part of transaction");return d(L.idbtrans,L)}var O=Xi();try{var A=b&&b.db._novip===this.db._novip?b===Ee.trans?b._promise(u,C,m):ar(function(){return b._promise(u,C,m)},{trans:b,transless:Ee.transless||Ee}):Vd(this.db,u,[this.name],C);return E&&(A._consoleTask=E,A=A.catch(function(D){return console.trace(D),Tt(D)})),A}finally{O&&Fi()}},o.prototype.get=function(u,d){var m=this;return u&&u.constructor===Object?this.where(u).first(d):u==null?Tt(new Se.Type("Invalid argument to Table.get()")):this._trans("readonly",function(b){return m.core.get({trans:b,key:u}).then(function(T){return m.hook.reading.fire(T)})}).then(d)},o.prototype.where=function(u){if(typeof u=="string")return new this.db.WhereClause(this,u);if(f(u))return new this.db.WhereClause(this,"[".concat(u.join("+"),"]"));var d=c(u);if(d.length===1)return this.where(d[0]).equals(u[d[0]]);var m=this.schema.indexes.concat(this.schema.primKey).filter(function(D){if(D.compound&&d.every(function(L){return D.keyPath.indexOf(L)>=0})){for(var U=0;U<d.length;++U)if(d.indexOf(D.keyPath[U])===-1)return!1;return!0}return!1}).sort(function(D,U){return D.keyPath.length-U.keyPath.length})[0];if(m&&this.db._maxKey!==ti){var b=m.keyPath.slice(0,d.length);return this.where(b).equals(b.map(function(D){return u[D]}))}!m&&ze&&console.warn("The query ".concat(JSON.stringify(u)," on ").concat(this.name," would benefit from a ")+"compound index [".concat(d.join("+"),"]"));var T=this.schema.idxByName;function E(D,U){return Ke(D,U)===0}var C=d.reduce(function(D,U){var L=D[0],X=D[1],k=T[U],B=u[U];return[L||k,L||!k?ni(X,k&&k.multi?function(Y){var q=he(Y,U);return f(q)&&q.some(function(J){return E(B,J)})}:function(Y){return E(B,he(Y,U))}):X]},[null,null]),O=C[0],A=C[1];return O?this.where(O.name).equals(u[O.keyPath]).filter(A):m?this.filter(A):this.where(d).equals("")},o.prototype.filter=function(u){return this.toCollection().and(u)},o.prototype.count=function(u){return this.toCollection().count(u)},o.prototype.offset=function(u){return this.toCollection().offset(u)},o.prototype.limit=function(u){return this.toCollection().limit(u)},o.prototype.each=function(u){return this.toCollection().each(u)},o.prototype.toArray=function(u){return this.toCollection().toArray(u)},o.prototype.toCollection=function(){return new this.db.Collection(new this.db.WhereClause(this))},o.prototype.orderBy=function(u){return new this.db.Collection(new this.db.WhereClause(this,f(u)?"[".concat(u.join("+"),"]"):u))},o.prototype.reverse=function(){return this.toCollection().reverse()},o.prototype.mapToClass=function(u){var d=this,m=d.db,b=d.name;this.schema.mappedClass=u,u.prototype instanceof Sp&&(u=function(O){a(A,O);function A(){return O!==null&&O.apply(this,arguments)||this}return Object.defineProperty(A.prototype,"db",{get:function(){return m},enumerable:!1,configurable:!0}),A.prototype.table=function(){return b},A}(u));for(var T=new Set,E=u.prototype;E;E=p(E))Object.getOwnPropertyNames(E).forEach(function(O){return T.add(O)});var C=function(O){if(!O)return O;var A=Object.create(u.prototype);for(var D in O)if(!T.has(D))try{A[D]=O[D]}catch{}return A};return this.schema.readHook&&this.hook.reading.unsubscribe(this.schema.readHook),this.schema.readHook=C,this.hook("reading",C),u},o.prototype.defineClass=function(){function u(d){h(this,d)}return this.mapToClass(u)},o.prototype.add=function(u,d){var m=this,b=this.schema.primKey,T=b.auto,E=b.keyPath,C=u;return E&&T&&(C=iu(E)(u)),this._trans("readwrite",function(O){return m.core.mutate({trans:O,type:"add",keys:d!=null?[d]:null,values:[C]})}).then(function(O){return O.numFailures?fe.reject(O.failures[0]):O.lastResult}).then(function(O){if(E)try{re(u,E,O)}catch{}return O})},o.prototype.upsert=function(u,d){var m=this,b=this.schema.primKey.keyPath;return this._trans("readwrite",function(T){return m.core.get({trans:T,key:u}).then(function(E){var C=E??{};return Ep(C,d),b&&re(C,b,u),m.core.mutate({trans:T,type:"put",values:[C],keys:[u],upsert:!0,updates:{keys:[u],changeSpecs:[d]}}).then(function(O){return O.numFailures?fe.reject(O.failures[0]):!!E})})})},o.prototype.update=function(u,d){if(typeof u=="object"&&!f(u)){var m=he(u,this.schema.primKey.keyPath);return m===void 0?Tt(new Se.InvalidArgument("Given object does not contain its primary key")):this.where(":id").equals(m).modify(d)}else return this.where(":id").equals(u).modify(d)},o.prototype.put=function(u,d){var m=this,b=this.schema.primKey,T=b.auto,E=b.keyPath,C=u;return E&&T&&(C=iu(E)(u)),this._trans("readwrite",function(O){return m.core.mutate({trans:O,type:"put",values:[C],keys:d!=null?[d]:null})}).then(function(O){return O.numFailures?fe.reject(O.failures[0]):O.lastResult}).then(function(O){if(E)try{re(u,E,O)}catch{}return O})},o.prototype.delete=function(u){var d=this;return this._trans("readwrite",function(m){return d.core.mutate({trans:m,type:"delete",keys:[u]}).then(function(b){return su(d,[u],b)}).then(function(b){return b.numFailures?fe.reject(b.failures[0]):void 0})})},o.prototype.clear=function(){var u=this;return this._trans("readwrite",function(d){return u.core.mutate({trans:d,type:"deleteRange",range:xp}).then(function(m){return su(u,null,m)})}).then(function(d){return d.numFailures?fe.reject(d.failures[0]):void 0})},o.prototype.bulkGet=function(u){var d=this;return this._trans("readonly",function(m){return d.core.getMany({keys:u,trans:m}).then(function(b){return b.map(function(T){return d.hook.reading.fire(T)})})})},o.prototype.bulkAdd=function(u,d,m){var b=this,T=Array.isArray(d)?d:void 0;m=m||(T?void 0:d);var E=m?m.allKeys:void 0;return this._trans("readwrite",function(C){var O=b.schema.primKey,A=O.auto,D=O.keyPath;if(D&&T)throw new Se.InvalidArgument("bulkAdd(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new Se.InvalidArgument("Arguments objects and keys must have the same length");var U=u.length,L=D&&A?u.map(iu(D)):u;return b.core.mutate({trans:C,type:"add",keys:T,values:L,wantResults:E}).then(function(X){var k=X.numFailures,B=X.results,Y=X.lastResult,q=X.failures,J=E?B:Y;if(k===0)return J;throw new Be("".concat(b.name,".bulkAdd(): ").concat(k," of ").concat(U," operations failed"),q)})})},o.prototype.bulkPut=function(u,d,m){var b=this,T=Array.isArray(d)?d:void 0;m=m||(T?void 0:d);var E=m?m.allKeys:void 0;return this._trans("readwrite",function(C){var O=b.schema.primKey,A=O.auto,D=O.keyPath;if(D&&T)throw new Se.InvalidArgument("bulkPut(): keys argument invalid on tables with inbound keys");if(T&&T.length!==u.length)throw new Se.InvalidArgument("Arguments objects and keys must have the same length");var U=u.length,L=D&&A?u.map(iu(D)):u;return b.core.mutate({trans:C,type:"put",keys:T,values:L,wantResults:E}).then(function(X){var k=X.numFailures,B=X.results,Y=X.lastResult,q=X.failures,J=E?B:Y;if(k===0)return J;throw new Be("".concat(b.name,".bulkPut(): ").concat(k," of ").concat(U," operations failed"),q)})})},o.prototype.bulkUpdate=function(u){var d=this,m=u.map(function(E){return E.key}),b=u.map(function(E){return E.changes}),T=[];return this._trans("readwrite",function(E){var C=d.core;return C.getMany({trans:E,keys:m,cache:"clone"}).then(function(O){var A=C.schema.primaryKey,D=A.outbound,U=A.extractKey,L=[],X=[];u.forEach(function(B,Y){var q=B.key,J=B.changes,F=O[Y];if(F){for(var G=0,Z=Object.keys(J);G<Z.length;G++){var ce=Z[G];re(F,ce,J[ce])}if(!D&&Ke(U(F),q)!==0)throw new Se.Constraint("Cannot update primary key in bulkUpdate()");T.push(Y),L.push(q),X.push(F)}});var k=L.length;return C.mutate({trans:E,type:"put",keys:L,values:X,updates:{keys:m,changeSpecs:b}}).then(function(B){var Y=B.numFailures,q=B.failures;if(Y===0)return k;for(var J=0,F=Object.keys(q);J<F.length;J++){var G=F[J],Z=T[Number(G)];if(Z!=null){var ce=q[G];delete q[G],q[Z]=ce}}throw new Be("".concat(d.name,".bulkUpdate(): ").concat(Y," of ").concat(k," operations failed"),q)})})})},o.prototype.bulkDelete=function(u){var d=this,m=u.length;return this._trans("readwrite",function(b){return d.core.mutate({trans:b,type:"delete",keys:u}).then(function(T){return su(d,u,T)})}).then(function(b){var T=b.numFailures,E=b.lastResult,C=b.failures;if(T===0)return E;throw new Be("".concat(d.name,".bulkDelete(): ").concat(T," of ").concat(m," operations failed"),C)})},o}();function gl(o){var u={},d=function(C,O){if(O){for(var A=arguments.length,D=new Array(A-1);--A;)D[A-1]=arguments[A];return u[C].subscribe.apply(null,D),o}else if(typeof C=="string")return u[C]};d.addEventType=T;for(var m=1,b=arguments.length;m<b;++m)T(arguments[m]);return d;function T(C,O,A){if(typeof C=="object")return E(C);O||(O=K),A||(A=Ie);var D={subscribers:[],fire:A,subscribe:function(U){D.subscribers.indexOf(U)===-1&&(D.subscribers.push(U),D.fire=O(D.fire,U))},unsubscribe:function(U){D.subscribers=D.subscribers.filter(function(L){return L!==U}),D.fire=D.subscribers.reduce(O,A)}};return u[C]=d[C]=D,D}function E(C){c(C).forEach(function(O){var A=C[O];if(f(A))T(O,C[O][0],C[O][1]);else if(A==="asap")var D=T(O,qn,function(){for(var L=arguments.length,X=new Array(L);L--;)X[L]=arguments[L];D.subscribers.forEach(function(k){I(function(){k.apply(null,X)})})});else throw new Se.InvalidArgument("Invalid event config")})}}function bl(o,u){return R(u).from({prototype:o}),u}function aS(o){return bl(zp.prototype,function(d,m,b){this.db=o,this._tx=b,this.name=d,this.schema=m,this.hook=o._allTables[d]?o._allTables[d].hook:gl(null,{creating:[It,Ie],reading:[ve,qn],updating:[na,Ie],deleting:[At,Ie]})})}function Ji(o,u){return!(o.filter||o.algorithm||o.or)&&(u?o.justLimit:!o.replayFilter)}function Fd(o,u){o.filter=ni(o.filter,u)}function Wd(o,u,d){var m=o.replayFilter;o.replayFilter=m?function(){return ni(m(),u())}:u,o.justLimit=d&&!m}function rS(o,u){o.isMatch=ni(o.isMatch,u)}function lu(o,u){if(o.isPrimKey)return u.primaryKey;var d=u.getIndexByKeyPath(o.index);if(!d)throw new Se.Schema("KeyPath "+o.index+" on object store "+u.name+" is not indexed");return d}function jp(o,u,d){var m=lu(o,u.schema);return u.openCursor({trans:d,values:!o.keysOnly,reverse:o.dir==="prev",unique:!!o.unique,query:{index:m,range:o.range}})}function ou(o,u,d,m){var b=o.replayFilter?ni(o.filter,o.replayFilter()):o.filter;if(o.or){var T={},E=function(C,O,A){if(!b||b(O,A,function(L){return O.stop(L)},function(L){return O.fail(L)})){var D=O.primaryKey,U=""+D;U==="[object ArrayBuffer]"&&(U=""+new Uint8Array(D)),y(T,U)||(T[U]=!0,u(C,O,A))}};return Promise.all([o.or._iterate(E,d),Np(jp(o,m,d),o.algorithm,E,!o.keysOnly&&o.valueMapper)])}else return Np(jp(o,m,d),ni(o.algorithm,b),u,!o.keysOnly&&o.valueMapper)}function Np(o,u,d,m){var b=m?function(E,C,O){return d(m(E),C,O)}:d,T=mt(b);return o.then(function(E){if(E)return E.start(function(){var C=function(){return E.continue()};(!u||u(E,function(O){return C=O},function(O){E.stop(O),C=Ie},function(O){E.fail(O),C=Ie}))&&T(E.value,E,function(O){return C=O}),C()})})}var iS=function(){function o(){}return o.prototype._read=function(u,d){var m=this._ctx;return m.error?m.table._trans(null,Tt.bind(null,m.error)):m.table._trans("readonly",u).then(d)},o.prototype._write=function(u){var d=this._ctx;return d.error?d.table._trans(null,Tt.bind(null,d.error)):d.table._trans("readwrite",u,"locked")},o.prototype._addAlgorithm=function(u){var d=this._ctx;d.algorithm=ni(d.algorithm,u)},o.prototype._iterate=function(u,d){return ou(this._ctx,u,d,this._ctx.table.core)},o.prototype.clone=function(u){var d=Object.create(this.constructor.prototype),m=Object.create(this._ctx);return u&&h(m,u),d._ctx=m,d},o.prototype.raw=function(){return this._ctx.valueMapper=null,this},o.prototype.each=function(u){var d=this._ctx;return this._read(function(m){return ou(d,u,m,d.table.core)})},o.prototype.count=function(u){var d=this;return this._read(function(m){var b=d._ctx,T=b.table.core;if(Ji(b,!0))return T.count({trans:m,query:{index:lu(b,T.schema),range:b.range}}).then(function(C){return Math.min(C,b.limit)});var E=0;return ou(b,function(){return++E,!1},m,T).then(function(){return E})}).then(u)},o.prototype.sortBy=function(u,d){var m=u.split(".").reverse(),b=m[0],T=m.length-1;function E(A,D){return D?E(A[m[D]],D-1):A[b]}var C=this._ctx.dir==="next"?1:-1;function O(A,D){var U=E(A,T),L=E(D,T);return Ke(U,L)*C}return this.toArray(function(A){return A.slice().sort(O)}).then(d)},o.prototype.toArray=function(u){var d=this;return this._read(function(m){var b=d._ctx;if(Ji(b,!0)&&b.limit>0){var T=b.valueMapper,E=lu(b,b.table.core.schema);return b.table.core.query({trans:m,limit:b.limit,values:!0,direction:b.dir==="prev"?"prev":void 0,query:{index:E,range:b.range}}).then(function(O){var A=O.result;return T?A.map(T):A})}else{var C=[];return ou(b,function(O){return C.push(O)},m,b.table.core).then(function(){return C})}},u)},o.prototype.offset=function(u){var d=this._ctx;return u<=0?this:(d.offset+=u,Ji(d)?Wd(d,function(){var m=u;return function(b,T){return m===0?!0:m===1?(--m,!1):(T(function(){b.advance(m),m=0}),!1)}}):Wd(d,function(){var m=u;return function(){return--m<0}}),this)},o.prototype.limit=function(u){return this._ctx.limit=Math.min(this._ctx.limit,u),Wd(this._ctx,function(){var d=u;return function(m,b,T){return--d<=0&&b(T),d>=0}},!0),this},o.prototype.until=function(u,d){return Fd(this._ctx,function(m,b,T){return u(m.value)?(b(T),d):!0}),this},o.prototype.first=function(u){return this.limit(1).toArray(function(d){return d[0]}).then(u)},o.prototype.last=function(u){return this.reverse().first(u)},o.prototype.filter=function(u){return Fd(this._ctx,function(d){return u(d.value)}),rS(this._ctx,u),this},o.prototype.and=function(u){return this.filter(u)},o.prototype.or=function(u){return new this.db.WhereClause(this._ctx.table,u,this)},o.prototype.reverse=function(){return this._ctx.dir=this._ctx.dir==="prev"?"next":"prev",this._ondirectionchange&&this._ondirectionchange(this._ctx.dir),this},o.prototype.desc=function(){return this.reverse()},o.prototype.eachKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(m,b){u(b.key,b)})},o.prototype.eachUniqueKey=function(u){return this._ctx.unique="unique",this.eachKey(u)},o.prototype.eachPrimaryKey=function(u){var d=this._ctx;return d.keysOnly=!d.isMatch,this.each(function(m,b){u(b.primaryKey,b)})},o.prototype.keys=function(u){var d=this._ctx;d.keysOnly=!d.isMatch;var m=[];return this.each(function(b,T){m.push(T.key)}).then(function(){return m}).then(u)},o.prototype.primaryKeys=function(u){var d=this._ctx;if(Ji(d,!0)&&d.limit>0)return this._read(function(b){var T=lu(d,d.table.core.schema);return d.table.core.query({trans:b,values:!1,limit:d.limit,direction:d.dir==="prev"?"prev":void 0,query:{index:T,range:d.range}})}).then(function(b){var T=b.result;return T}).then(u);d.keysOnly=!d.isMatch;var m=[];return this.each(function(b,T){m.push(T.primaryKey)}).then(function(){return m}).then(u)},o.prototype.uniqueKeys=function(u){return this._ctx.unique="unique",this.keys(u)},o.prototype.firstKey=function(u){return this.limit(1).keys(function(d){return d[0]}).then(u)},o.prototype.lastKey=function(u){return this.reverse().firstKey(u)},o.prototype.distinct=function(){var u=this._ctx,d=u.index&&u.table.schema.idxByName[u.index];if(!d||!d.multi)return this;var m={};return Fd(this._ctx,function(b){var T=b.primaryKey.toString(),E=y(m,T);return m[T]=!0,!E}),this},o.prototype.modify=function(u){var d=this,m=this._ctx;return this._write(function(b){var T;typeof u=="function"?T=u:T=function(q){return Ep(q,u)};var E=m.table.core,C=E.schema.primaryKey,O=C.outbound,A=C.extractKey,D=200,U=d.db._options.modifyChunkSize;U&&(typeof U=="object"?D=U[E.name]||U["*"]||200:D=U);var L=[],X=0,k=[],B=function(q,J){var F=J.failures,G=J.numFailures;X+=q-G;for(var Z=0,ce=c(F);Z<ce.length;Z++){var oe=ce[Z];L.push(F[oe])}},Y=u===Cp;return d.clone().primaryKeys().then(function(q){var J=Ji(m)&&m.limit===1/0&&(typeof u!="function"||Y)&&{index:m.index,range:m.range},F=function(G){var Z=Math.min(D,q.length-G),ce=q.slice(G,G+Z);return(Y?Promise.resolve([]):E.getMany({trans:b,keys:ce,cache:"immutable"})).then(function(oe){var ue=[],we=[],qe=O?[]:null,je=Y?ce:[];if(!Y)for(var Te=0;Te<Z;++Te){var _e=oe[Te],Me={value:de(_e),primKey:q[G+Te]};T.call(Me,Me.value,Me)!==!1&&(Me.value==null?je.push(q[G+Te]):!O&&Ke(A(_e),A(Me.value))!==0?(je.push(q[G+Te]),ue.push(Me.value)):(we.push(Me.value),O&&qe.push(q[G+Te])))}return Promise.resolve(ue.length>0&&E.mutate({trans:b,type:"add",values:ue}).then(function(lt){for(var Ne in lt.failures)je.splice(parseInt(Ne),1);B(ue.length,lt)})).then(function(){return(we.length>0||J&&typeof u=="object")&&E.mutate({trans:b,type:"put",keys:qe,values:we,criteria:J,changeSpec:typeof u!="function"&&u,isAdditionalChunk:G>0}).then(function(lt){return B(we.length,lt)})}).then(function(){return(je.length>0||J&&Y)&&E.mutate({trans:b,type:"delete",keys:je,criteria:J,isAdditionalChunk:G>0}).then(function(lt){return su(m.table,je,lt)}).then(function(lt){return B(je.length,lt)})}).then(function(){return q.length>G+Z&&F(G+D)})})};return F(0).then(function(){if(L.length>0)throw new te("Error modifying one or more objects",L,X,k);return q.length})})})},o.prototype.delete=function(){var u=this._ctx,d=u.range;return Ji(u)&&!u.table.schema.yProps&&(u.isPrimKey||d.type===3)?this._write(function(m){var b=u.table.core.schema.primaryKey,T=d;return u.table.core.count({trans:m,query:{index:b,range:T}}).then(function(E){return u.table.core.mutate({trans:m,type:"deleteRange",range:T}).then(function(C){var O=C.failures,A=C.numFailures;if(A)throw new te("Could not delete some values",Object.keys(O).map(function(D){return O[D]}),E-A);return E-A})})}):this.modify(Cp)},o}(),Cp=function(o,u){return u.value=null};function sS(o){return bl(iS.prototype,function(d,m){this.db=o;var b=xp,T=null;if(m)try{b=m()}catch(A){T=A}var E=d._ctx,C=E.table,O=C.hook.reading.fire;this._ctx={table:C,index:E.index,isPrimKey:!E.index||C.schema.primKey.keyPath&&E.index===C.schema.primKey.name,range:b,keysOnly:!1,dir:"next",unique:"",algorithm:null,filter:null,replayFilter:null,justLimit:!0,isMatch:null,offset:0,limit:1/0,error:T,or:E.or,valueMapper:O!==qn?O:null}})}function lS(o,u){return o<u?-1:o===u?0:1}function oS(o,u){return o>u?-1:o===u?0:1}function Cn(o,u,d){var m=o instanceof _p?new o.Collection(o):o;return m._ctx.error=d?new d(u):new TypeError(u),m}function es(o){var u=new o.Collection(o,function(){return Op("")});return u._addAlgorithm(function(){return!1}),u}function uS(o){return o==="next"?function(u){return u.toUpperCase()}:function(u){return u.toLowerCase()}}function cS(o){return o==="next"?function(u){return u.toLowerCase()}:function(u){return u.toUpperCase()}}function dS(o,u,d,m,b,T){for(var E=Math.min(o.length,m.length),C=-1,O=0;O<E;++O){var A=u[O];if(A!==m[O])return b(o[O],d[O])<0?o.substr(0,O)+d[O]+d.substr(O+1):b(o[O],m[O])<0?o.substr(0,O)+m[O]+d.substr(O+1):C>=0?o.substr(0,C)+u[C]+d.substr(C+1):null;b(o[O],A)<0&&(C=O)}return E<m.length&&T==="next"?o+d.substr(o.length):E<o.length&&T==="prev"?o.substr(0,d.length):C<0?null:o.substr(0,C)+m[C]+d.substr(C+1)}function uu(o,u,d,m){var b,T,E,C,O,A,D,U=d.length;if(!d.every(function(B){return typeof B=="string"}))return Cn(o,gp);function L(B){b=uS(B),T=cS(B),E=B==="next"?lS:oS;var Y=d.map(function(q){return{lower:T(q),upper:b(q)}}).sort(function(q,J){return E(q.lower,J.lower)});C=Y.map(function(q){return q.upper}),O=Y.map(function(q){return q.lower}),A=B,D=B==="next"?"":m}L("next");var X=new o.Collection(o,function(){return sr(C[0],O[U-1]+m)});X._ondirectionchange=function(B){L(B)};var k=0;return X._addAlgorithm(function(B,Y,q){var J=B.key;if(typeof J!="string")return!1;var F=T(J);if(u(F,O,k))return!0;for(var G=null,Z=k;Z<U;++Z){var ce=dS(J,F,C[Z],O[Z],E,A);ce===null&&G===null?k=Z+1:(G===null||E(G,ce)>0)&&(G=ce)}return Y(G!==null?function(){B.continue(G+D)}:q),!1}),X}function sr(o,u,d,m){return{type:2,lower:o,upper:u,lowerOpen:d,upperOpen:m}}function Op(o){return{type:1,lower:o,upper:o}}var _p=function(){function o(){}return Object.defineProperty(o.prototype,"Collection",{get:function(){return this._ctx.table.db.Collection},enumerable:!1,configurable:!0}),o.prototype.between=function(u,d,m,b){m=m!==!1,b=b===!0;try{return this._cmp(u,d)>0||this._cmp(u,d)===0&&(m||b)&&!(m&&b)?es(this):new this.Collection(this,function(){return sr(u,d,!m,!b)})}catch{return Cn(this,Ma)}},o.prototype.equals=function(u){return u==null?Cn(this,Ma):new this.Collection(this,function(){return Op(u)})},o.prototype.above=function(u){return u==null?Cn(this,Ma):new this.Collection(this,function(){return sr(u,void 0,!0)})},o.prototype.aboveOrEqual=function(u){return u==null?Cn(this,Ma):new this.Collection(this,function(){return sr(u,void 0,!1)})},o.prototype.below=function(u){return u==null?Cn(this,Ma):new this.Collection(this,function(){return sr(void 0,u,!1,!0)})},o.prototype.belowOrEqual=function(u){return u==null?Cn(this,Ma):new this.Collection(this,function(){return sr(void 0,u)})},o.prototype.startsWith=function(u){return typeof u!="string"?Cn(this,gp):this.between(u,u+ti,!0,!0)},o.prototype.startsWithIgnoreCase=function(u){return u===""?this.startsWith(u):uu(this,function(d,m){return d.indexOf(m[0])===0},[u],ti)},o.prototype.equalsIgnoreCase=function(u){return uu(this,function(d,m){return d===m[0]},[u],"")},o.prototype.anyOfIgnoreCase=function(){var u=ft.apply(Pt,arguments);return u.length===0?es(this):uu(this,function(d,m){return m.indexOf(d)!==-1},u,"")},o.prototype.startsWithAnyOfIgnoreCase=function(){var u=ft.apply(Pt,arguments);return u.length===0?es(this):uu(this,function(d,m){return m.some(function(b){return d.indexOf(b)===0})},u,ti)},o.prototype.anyOf=function(){var u=this,d=ft.apply(Pt,arguments),m=this._cmp;try{d.sort(m)}catch{return Cn(this,Ma)}if(d.length===0)return es(this);var b=new this.Collection(this,function(){return sr(d[0],d[d.length-1])});b._ondirectionchange=function(E){m=E==="next"?u._ascending:u._descending,d.sort(m)};var T=0;return b._addAlgorithm(function(E,C,O){for(var A=E.key;m(A,d[T])>0;)if(++T,T===d.length)return C(O),!1;return m(A,d[T])===0?!0:(C(function(){E.continue(d[T])}),!1)}),b},o.prototype.notEqual=function(u){return this.inAnyRange([[Qd,u],[u,this.db._maxKey]],{includeLowers:!1,includeUppers:!1})},o.prototype.noneOf=function(){var u=ft.apply(Pt,arguments);if(u.length===0)return new this.Collection(this);try{u.sort(this._ascending)}catch{return Cn(this,Ma)}var d=u.reduce(function(m,b){return m?m.concat([[m[m.length-1][1],b]]):[[Qd,b]]},null);return d.push([u[u.length-1],this.db._maxKey]),this.inAnyRange(d,{includeLowers:!1,includeUppers:!1})},o.prototype.inAnyRange=function(u,d){var m=this,b=this._cmp,T=this._ascending,E=this._descending,C=this._min,O=this._max;if(u.length===0)return es(this);if(!u.every(function(Z){return Z[0]!==void 0&&Z[1]!==void 0&&T(Z[0],Z[1])<=0}))return Cn(this,"First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower",Se.InvalidArgument);var A=!d||d.includeLowers!==!1,D=d&&d.includeUppers===!0;function U(Z,ce){for(var oe=0,ue=Z.length;oe<ue;++oe){var we=Z[oe];if(b(ce[0],we[1])<0&&b(ce[1],we[0])>0){we[0]=C(we[0],ce[0]),we[1]=O(we[1],ce[1]);break}}return oe===ue&&Z.push(ce),Z}var L=T;function X(Z,ce){return L(Z[0],ce[0])}var k;try{k=u.reduce(U,[]),k.sort(X)}catch{return Cn(this,Ma)}var B=0,Y=D?function(Z){return T(Z,k[B][1])>0}:function(Z){return T(Z,k[B][1])>=0},q=A?function(Z){return E(Z,k[B][0])>0}:function(Z){return E(Z,k[B][0])>=0};function J(Z){return!Y(Z)&&!q(Z)}var F=Y,G=new this.Collection(this,function(){return sr(k[0][0],k[k.length-1][1],!A,!D)});return G._ondirectionchange=function(Z){Z==="next"?(F=Y,L=T):(F=q,L=E),k.sort(X)},G._addAlgorithm(function(Z,ce,oe){for(var ue=Z.key;F(ue);)if(++B,B===k.length)return ce(oe),!1;return J(ue)?!0:(m._cmp(ue,k[B][1])===0||m._cmp(ue,k[B][0])===0||ce(function(){L===T?Z.continue(k[B][0]):Z.continue(k[B][1])}),!1)}),G},o.prototype.startsWithAnyOf=function(){var u=ft.apply(Pt,arguments);return u.every(function(d){return typeof d=="string"})?u.length===0?es(this):this.inAnyRange(u.map(function(d){return[d,d+ti]})):Cn(this,"startsWithAnyOf() only works with strings")},o}();function fS(o){return bl(_p.prototype,function(d,m,b){if(this.db=o,this._ctx={table:d,index:m===":id"?null:m,or:b},this._cmp=this._ascending=Ke,this._descending=function(T,E){return Ke(E,T)},this._max=function(T,E){return Ke(T,E)>0?T:E},this._min=function(T,E){return Ke(T,E)<0?T:E},this._IDBKeyRange=o._deps.IDBKeyRange,!this._IDBKeyRange)throw new Se.MissingAPI})}function aa(o){return mt(function(u){return xl(u),o(u.target.error),!1})}function xl(o){o.stopPropagation&&o.stopPropagation(),o.preventDefault&&o.preventDefault()}var cu="storagemutated",Jd="x-storagemutated-1",lr=gl(null,cu),hS=function(){function o(){}return o.prototype._lock=function(){return P(!Ee.global),++this._reculock,this._reculock===1&&!Ee.global&&(Ee.lockOwnerFor=this),this},o.prototype._unlock=function(){if(P(!Ee.global),--this._reculock===0)for(Ee.global||(Ee.lockOwnerFor=null);this._blockedFuncs.length>0&&!this._locked();){var u=this._blockedFuncs.shift();try{ei(u[1],u[0])}catch{}}return this},o.prototype._locked=function(){return this._reculock&&Ee.lockOwnerFor!==this},o.prototype.create=function(u){var d=this;if(!this.mode)return this;var m=this.db.idbdb,b=this.db._state.dbOpenError;if(P(!this.idbtrans),!u&&!m)switch(b&&b.name){case"DatabaseClosedError":throw new Se.DatabaseClosed(b);case"MissingAPIError":throw new Se.MissingAPI(b.message,b);default:throw new Se.OpenFailed(b)}if(!this.active)throw new Se.TransactionInactive;return P(this._completion._state===null),u=this.idbtrans=u||(this.db.core?this.db.core.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability}):m.transaction(this.storeNames,this.mode,{durability:this.chromeTransactionDurability})),u.onerror=mt(function(T){xl(T),d._reject(u.error)}),u.onabort=mt(function(T){xl(T),d.active&&d._reject(new Se.Abort(u.error)),d.active=!1,d.on("abort").fire(T)}),u.oncomplete=mt(function(){d.active=!1,d._resolve(),"mutatedParts"in u&&lr.storagemutated.fire(u.mutatedParts)}),this},o.prototype._promise=function(u,d,m){var b=this;if(u==="readwrite"&&this.mode!=="readwrite")return Tt(new Se.ReadOnly("Transaction is readonly"));if(!this.active)return Tt(new Se.TransactionInactive);if(this._locked())return new fe(function(E,C){b._blockedFuncs.push([function(){b._promise(u,d,m).then(E,C)},Ee])});if(m)return ar(function(){var E=new fe(function(C,O){b._lock();var A=d(C,O,b);A&&A.then&&A.then(C,O)});return E.finally(function(){return b._unlock()}),E._lib=!0,E});var T=new fe(function(E,C){var O=d(E,C,b);O&&O.then&&O.then(E,C)});return T._lib=!0,T},o.prototype._root=function(){return this.parent?this.parent._root():this},o.prototype.waitFor=function(u){var d=this._root(),m=fe.resolve(u);if(d._waitingFor)d._waitingFor=d._waitingFor.then(function(){return m});else{d._waitingFor=m,d._waitingQueue=[];var b=d.idbtrans.objectStore(d.storeNames[0]);(function E(){for(++d._spinCount;d._waitingQueue.length;)d._waitingQueue.shift()();d._waitingFor&&(b.get(-1/0).onsuccess=E)})()}var T=d._waitingFor;return new fe(function(E,C){m.then(function(O){return d._waitingQueue.push(mt(E.bind(null,O)))},function(O){return d._waitingQueue.push(mt(C.bind(null,O)))}).finally(function(){d._waitingFor===T&&(d._waitingFor=null)})})},o.prototype.abort=function(){this.active&&(this.active=!1,this.idbtrans&&this.idbtrans.abort(),this._reject(new Se.Abort))},o.prototype.table=function(u){var d=this._memoizedTables||(this._memoizedTables={});if(y(d,u))return d[u];var m=this.schema[u];if(!m)throw new Se.NotFound("Table "+u+" not part of transaction");var b=new this.db.Table(u,m,this);return b.core=this.db.core.table(u),d[u]=b,b},o}();function mS(o){return bl(hS.prototype,function(d,m,b,T,E){var C=this;d!=="readonly"&&m.forEach(function(O){var A,D=(A=b[O])===null||A===void 0?void 0:A.yProps;D&&(m=m.concat(D.map(function(U){return U.updatesTable})))}),this.db=o,this.mode=d,this.storeNames=m,this.schema=b,this.chromeTransactionDurability=T,this.idbtrans=null,this.on=gl(this,"complete","error","abort"),this.parent=E||null,this.active=!0,this._reculock=0,this._blockedFuncs=[],this._resolve=null,this._reject=null,this._waitingFor=null,this._waitingQueue=null,this._spinCount=0,this._completion=new fe(function(O,A){C._resolve=O,C._reject=A}),this._completion.then(function(){C.active=!1,C.on.complete.fire()},function(O){var A=C.active;return C.active=!1,C.on.error.fire(O),C.parent?C.parent._reject(O):A&&C.idbtrans&&C.idbtrans.abort(),Tt(O)})})}function ef(o,u,d,m,b,T,E,C){return{name:o,keyPath:u,unique:d,multi:m,auto:b,compound:T,src:(d&&!E?"&":"")+(m?"*":"")+(b?"++":"")+Ap(u),type:C}}function Ap(o){return typeof o=="string"?o:o?"["+[].join.call(o,"+")+"]":""}function tf(o,u,d){return{name:o,primKey:u,indexes:d,mappedClass:null,idxByName:ee(d,function(m){return[m.name,m]})}}function pS(o){return o.length===1?o[0]:o}var Sl=function(o){try{return o.only([[]]),Sl=function(){return[[]]},[[]]}catch{return Sl=function(){return ti},ti}};function nf(o){return o==null?function(){}:typeof o=="string"?yS(o):function(u){return he(u,o)}}function yS(o){var u=o.split(".");return u.length===1?function(d){return d[o]}:function(d){return he(d,o)}}function Mp(o){return[].slice.call(o)}var vS=0;function wl(o){return o==null?":id":typeof o=="string"?o:"[".concat(o.join("+"),"]")}function gS(o,u,d){function m(L,X){var k=Mp(L.objectStoreNames),B=k.length>0?X.objectStore(k[0]):{};return{schema:{name:L.name,tables:k.map(function(Y){return X.objectStore(Y)}).map(function(Y){var q=Y.keyPath,J=Y.autoIncrement,F=f(q),G=q==null,Z={},ce={name:Y.name,primaryKey:{name:null,isPrimaryKey:!0,outbound:G,compound:F,keyPath:q,autoIncrement:J,unique:!0,extractKey:nf(q)},indexes:Mp(Y.indexNames).map(function(oe){return Y.index(oe)}).map(function(oe){var ue=oe.name,we=oe.unique,qe=oe.multiEntry,je=oe.keyPath,Te=f(je),_e={name:ue,compound:Te,keyPath:je,unique:we,multiEntry:qe,extractKey:nf(je)};return Z[wl(je)]=_e,_e}),getIndexByKeyPath:function(oe){return Z[wl(oe)]}};return Z[":id"]=ce.primaryKey,q!=null&&(Z[wl(q)]=ce.primaryKey),ce})},hasGetAll:k.length>0&&"getAll"in B&&!(typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604),hasIdb3Features:"getAllRecords"in B}}function b(L){if(L.type===3)return null;if(L.type===4)throw new Error("Cannot convert never type to IDBKeyRange");var X=L.lower,k=L.upper,B=L.lowerOpen,Y=L.upperOpen,q=X===void 0?k===void 0?null:u.upperBound(k,!!Y):k===void 0?u.lowerBound(X,!!B):u.bound(X,k,!!B,!!Y);return q}function T(L){var X=L.name;function k(q){var J=q.trans,F=q.type,G=q.keys,Z=q.values,ce=q.range;return new Promise(function(oe,ue){oe=mt(oe);var we=J.objectStore(X),qe=we.keyPath==null,je=F==="put"||F==="add";if(!je&&F!=="delete"&&F!=="deleteRange")throw new Error("Invalid operation type: "+F);var Te=(G||Z||{length:1}).length;if(G&&Z&&G.length!==Z.length)throw new Error("Given keys array must have same length as given values array.");if(Te===0)return oe({numFailures:0,failures:{},results:[],lastResult:void 0});var _e,Me=[],lt=[],Ne=0,Rt=function(Gt){++Ne,xl(Gt)};if(F==="deleteRange"){if(ce.type===4)return oe({numFailures:Ne,failures:lt,results:[],lastResult:void 0});ce.type===3?Me.push(_e=we.clear()):Me.push(_e=we.delete(b(ce)))}else{var Yn=je?qe?[Z,G]:[Z,null]:[G,null],on=Yn[0],ii=Yn[1];if(je)for(var tn=0;tn<Te;++tn)Me.push(_e=ii&&ii[tn]!==void 0?we[F](on[tn],ii[tn]):we[F](on[tn])),_e.onerror=Rt;else for(var tn=0;tn<Te;++tn)Me.push(_e=we[F](on[tn])),_e.onerror=Rt}var Pn=function(Gt){var si=Gt.target.result;Me.forEach(function(ra,wu){return ra.error!=null&&(lt[wu]=ra.error)}),oe({numFailures:Ne,failures:lt,results:F==="delete"?G:Me.map(function(ra){return ra.result}),lastResult:si})};_e.onerror=function(Gt){Rt(Gt),Pn(Gt)},_e.onsuccess=Pn})}function B(q){var J=q.trans,F=q.values,G=q.query,Z=q.reverse,ce=q.unique;return new Promise(function(oe,ue){oe=mt(oe);var we=G.index,qe=G.range,je=J.objectStore(X),Te=we.isPrimaryKey?je:je.index(we.name),_e=Z?ce?"prevunique":"prev":ce?"nextunique":"next",Me=F||!("openKeyCursor"in Te)?Te.openCursor(b(qe),_e):Te.openKeyCursor(b(qe),_e);Me.onerror=aa(ue),Me.onsuccess=mt(function(lt){var Ne=Me.result;if(!Ne){oe(null);return}Ne.___id=++vS,Ne.done=!1;var Rt=Ne.continue.bind(Ne),Yn=Ne.continuePrimaryKey;Yn&&(Yn=Yn.bind(Ne));var on=Ne.advance.bind(Ne),ii=function(){throw new Error("Cursor not started")},tn=function(){throw new Error("Cursor not stopped")};Ne.trans=J,Ne.stop=Ne.continue=Ne.continuePrimaryKey=Ne.advance=ii,Ne.fail=mt(ue),Ne.next=function(){var Pn=this,Gt=1;return this.start(function(){return Gt--?Pn.continue():Pn.stop()}).then(function(){return Pn})},Ne.start=function(Pn){var Gt=new Promise(function(ra,wu){ra=mt(ra),Me.onerror=aa(wu),Ne.fail=wu,Ne.stop=function(sw){Ne.stop=Ne.continue=Ne.continuePrimaryKey=Ne.advance=tn,ra(sw)}}),si=function(){if(Me.result)try{Pn()}catch(ra){Ne.fail(ra)}else Ne.done=!0,Ne.start=function(){throw new Error("Cursor behind last entry")},Ne.stop()};return Me.onsuccess=mt(function(ra){Me.onsuccess=si,si()}),Ne.continue=Rt,Ne.continuePrimaryKey=Yn,Ne.advance=on,si(),Gt},oe(Ne)},ue)})}function Y(q,J){return function(F){return new Promise(function(G,Z){var ce;G=mt(G);var oe=F.trans,ue=F.values,we=F.limit,qe=F.query,je=(ce=F.direction)!==null&&ce!==void 0?ce:"next",Te=we===1/0?void 0:we,_e=qe.index,Me=qe.range,lt=oe.objectStore(X),Ne=_e.isPrimaryKey?lt:lt.index(_e.name),Rt=b(Me);if(we===0)return G({result:[]});if(J){var Yn={query:Rt,count:Te,direction:je},on=ue?Ne.getAll(Yn):Ne.getAllKeys(Yn);on.onsuccess=function(Gt){return G({result:Gt.target.result})},on.onerror=aa(Z)}else if(q&&je==="next"){var on=ue?Ne.getAll(Rt,Te):Ne.getAllKeys(Rt,Te);on.onsuccess=function(si){return G({result:si.target.result})},on.onerror=aa(Z)}else{var ii=0,tn=ue||!("openKeyCursor"in Ne)?Ne.openCursor(Rt,je):Ne.openKeyCursor(Rt,je),Pn=[];tn.onsuccess=function(){var Gt=tn.result;if(!Gt)return G({result:Pn});if(Pn.push(ue?Gt.value:Gt.primaryKey),++ii===we)return G({result:Pn});Gt.continue()},tn.onerror=aa(Z)}})}}return{name:X,schema:L,mutate:k,getMany:function(q){var J=q.trans,F=q.keys;return new Promise(function(G,Z){G=mt(G);for(var ce=J.objectStore(X),oe=F.length,ue=new Array(oe),we=0,qe=0,je,Te=function(Ne){var Rt=Ne.target;(ue[Rt._pos]=Rt.result)!=null,++qe===we&&G(ue)},_e=aa(Z),Me=0;Me<oe;++Me){var lt=F[Me];lt!=null&&(je=ce.get(F[Me]),je._pos=Me,je.onsuccess=Te,je.onerror=_e,++we)}we===0&&G(ue)})},get:function(q){var J=q.trans,F=q.key;return new Promise(function(G,Z){G=mt(G);var ce=J.objectStore(X),oe=ce.get(F);oe.onsuccess=function(ue){return G(ue.target.result)},oe.onerror=aa(Z)})},query:Y(O,A),openCursor:B,count:function(q){var J=q.query,F=q.trans,G=J.index,Z=J.range;return new Promise(function(ce,oe){var ue=F.objectStore(X),we=G.isPrimaryKey?ue:ue.index(G.name),qe=b(Z),je=qe?we.count(qe):we.count();je.onsuccess=mt(function(Te){return ce(Te.target.result)}),je.onerror=aa(oe)})}}}var E=m(o,d),C=E.schema,O=E.hasGetAll,A=E.hasIdb3Features,D=C.tables.map(function(L){return T(L)}),U={};return D.forEach(function(L){return U[L.name]=L}),{stack:"dbcore",transaction:o.transaction.bind(o),table:function(L){var X=U[L];if(!X)throw new Error("Table '".concat(L,"' not found"));return U[L]},MIN_KEY:-1/0,MAX_KEY:Sl(u),schema:C}}function bS(o,u){return u.reduce(function(d,m){var b=m.create;return r(r({},d),b(d))},o)}function xS(o,u,d,m){var b=d.IDBKeyRange;d.indexedDB;var T=bS(gS(u,b,m),o.dbcore);return{dbcore:T}}function du(o,u){var d=u.db,m=xS(o._middlewares,d,o._deps,u);o.core=m.dbcore,o.tables.forEach(function(b){var T=b.name;o.core.schema.tables.some(function(E){return E.name===T})&&(b.core=o.core.table(T),o[T]instanceof o.Table&&(o[T].core=b.core))})}function fu(o,u,d,m){d.forEach(function(b){var T=m[b];u.forEach(function(E){var C=j(E,b);(!C||"value"in C&&C.value===void 0)&&(E===o.Transaction.prototype||E instanceof o.Transaction?z(E,b,{get:function(){return this.table(b)},set:function(O){w(this,b,{value:O,writable:!0,configurable:!0,enumerable:!0})}}):E[b]=new o.Table(b,T))})})}function af(o,u){u.forEach(function(d){for(var m in d)d[m]instanceof o.Table&&delete d[m]})}function SS(o,u){return o._cfg.version-u._cfg.version}function wS(o,u,d,m){var b=o._dbSchema;d.objectStoreNames.contains("$meta")&&!b.$meta&&(b.$meta=tf("$meta",Dp("")[0],[]),o._storeNames.push("$meta"));var T=o._createTransaction("readwrite",o._storeNames,b);T.create(d),T._completion.catch(m);var E=T._reject.bind(T),C=Ee.transless||Ee;ar(function(){if(Ee.trans=T,Ee.transless=C,u===0)c(b).forEach(function(O){sf(d,O,b[O].primKey,b[O].indexes)}),du(o,d),fe.follow(function(){return o.on.populate.fire(T)}).catch(E);else return du(o,d),ES(o,T,u).then(function(O){return zS(o,O,T,d)}).catch(E)})}function TS(o,u){Rp(o._dbSchema,u),u.db.version%10===0&&!u.objectStoreNames.contains("$meta")&&u.db.createObjectStore("$meta").add(Math.ceil(u.db.version/10-1),"version");var d=mu(o,o.idbdb,u);pu(o,o._dbSchema,u);for(var m=rf(d,o._dbSchema),b=function(A){if(A.change.length||A.recreate)return console.warn("Unable to patch indexes of table ".concat(A.name," because it has changes on the type of index or primary key.")),{value:void 0};var D=u.objectStore(A.name);A.add.forEach(function(U){ze&&console.debug("Dexie upgrade patch: Creating missing index ".concat(A.name,".").concat(U.src)),hu(D,U)})},T=0,E=m.change;T<E.length;T++){var C=E[T],O=b(C);if(typeof O=="object")return O.value}}function ES(o,u,d){return u.storeNames.includes("$meta")?u.table("$meta").get("version").then(function(m){return m??d}):fe.resolve(d)}function zS(o,u,d,m){var b=[],T=o._versions,E=o._dbSchema=mu(o,o.idbdb,m),C=T.filter(function(A){return A._cfg.version>=u});if(C.length===0)return fe.resolve();C.forEach(function(A){b.push(function(){var D=E,U=A._cfg.dbschema;pu(o,D,m),pu(o,U,m),E=o._dbSchema=U;var L=rf(D,U);L.add.forEach(function(J){sf(m,J[0],J[1].primKey,J[1].indexes)}),L.change.forEach(function(J){if(J.recreate)throw new Se.Upgrade("Not yet support for changing primary key");var F=m.objectStore(J.name);J.add.forEach(function(G){return hu(F,G)}),J.change.forEach(function(G){F.deleteIndex(G.name),hu(F,G)}),J.del.forEach(function(G){return F.deleteIndex(G)})});var X=A._cfg.contentUpgrade;if(X&&A._cfg.version>u){du(o,m),d._memoizedTables={};var k=st(U);L.del.forEach(function(J){k[J]=D[J]}),af(o,[o.Transaction.prototype]),fu(o,[o.Transaction.prototype],c(k),k),d.schema=k;var B=sn(X);B&&Wi();var Y,q=fe.follow(function(){if(Y=X(d),Y&&B){var J=rr.bind(null,null);Y.then(J,J)}});return Y&&typeof Y.then=="function"?fe.resolve(Y):q.then(function(){return Y})}}),b.push(function(D){var U=A._cfg.dbschema;jS(U,D),af(o,[o.Transaction.prototype]),fu(o,[o.Transaction.prototype],o._storeNames,o._dbSchema),d.schema=o._dbSchema}),b.push(function(D){o.idbdb.objectStoreNames.contains("$meta")&&(Math.ceil(o.idbdb.version/10)===A._cfg.version?(o.idbdb.deleteObjectStore("$meta"),delete o._dbSchema.$meta,o._storeNames=o._storeNames.filter(function(U){return U!=="$meta"})):D.objectStore("$meta").put(A._cfg.version,"version"))})});function O(){return b.length?fe.resolve(b.shift()(d.idbtrans)).then(O):fe.resolve()}return O().then(function(){Rp(E,m)})}function rf(o,u){var d={del:[],add:[],change:[]},m;for(m in o)u[m]||d.del.push(m);for(m in u){var b=o[m],T=u[m];if(!b)d.add.push([m,T]);else{var E={name:m,def:T,recreate:!1,del:[],add:[],change:[]};if(""+(b.primKey.keyPath||"")!=""+(T.primKey.keyPath||"")||b.primKey.auto!==T.primKey.auto)E.recreate=!0,d.change.push(E);else{var C=b.idxByName,O=T.idxByName,A=void 0;for(A in C)O[A]||E.del.push(A);for(A in O){var D=C[A],U=O[A];D?D.src!==U.src&&E.change.push(U):E.add.push(U)}(E.del.length>0||E.add.length>0||E.change.length>0)&&d.change.push(E)}}}return d}function sf(o,u,d,m){var b=o.db.createObjectStore(u,d.keyPath?{keyPath:d.keyPath,autoIncrement:d.auto}:{autoIncrement:d.auto});return m.forEach(function(T){return hu(b,T)}),b}function Rp(o,u){c(o).forEach(function(d){u.db.objectStoreNames.contains(d)||(ze&&console.debug("Dexie: Creating missing table",d),sf(u,d,o[d].primKey,o[d].indexes))})}function jS(o,u){[].slice.call(u.db.objectStoreNames).forEach(function(d){return o[d]==null&&u.db.deleteObjectStore(d)})}function hu(o,u){o.createIndex(u.name,u.keyPath,{unique:u.unique,multiEntry:u.multi})}function mu(o,u,d){var m={},b=_(u.objectStoreNames,0);return b.forEach(function(T){for(var E=d.objectStore(T),C=E.keyPath,O=ef(Ap(C),C||"",!0,!1,!!E.autoIncrement,C&&typeof C!="string",!0),A=[],D=0;D<E.indexNames.length;++D){var U=E.index(E.indexNames[D]);C=U.keyPath;var L=ef(U.name,C,!!U.unique,!!U.multiEntry,!1,C&&typeof C!="string",!1);A.push(L)}m[T]=tf(T,O,A)}),m}function NS(o,u,d){o.verno=u.version/10;var m=o._dbSchema=mu(o,u,d);o._storeNames=_(u.objectStoreNames,0),fu(o,[o._allTables],c(m),m)}function CS(o,u){var d=mu(o,o.idbdb,u),m=rf(d,o._dbSchema);return!(m.add.length||m.change.some(function(b){return b.add.length||b.change.length}))}function pu(o,u,d){for(var m=d.db.objectStoreNames,b=0;b<m.length;++b){var T=m[b],E=d.objectStore(T);o._hasGetAll="getAll"in E;for(var C=0;C<E.indexNames.length;++C){var O=E.indexNames[C],A=E.index(O).keyPath,D=typeof A=="string"?A:"["+_(A).join("+")+"]";if(u[T]){var U=u[T].idxByName[D];U&&(U.name=O,delete u[T].idxByName[D],u[T].idxByName[O]=U)}}}typeof navigator<"u"&&/Safari/.test(navigator.userAgent)&&!/(Chrome\/|Edge\/)/.test(navigator.userAgent)&&l.WorkerGlobalScope&&l instanceof l.WorkerGlobalScope&&[].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1]<604&&(o._hasGetAll=!1)}function Dp(o){return o.split(",").map(function(u,d){var m,b=u.split(":"),T=(m=b[1])===null||m===void 0?void 0:m.trim();u=b[0].trim();var E=u.replace(/([&*]|\+\+)/g,""),C=/^\[/.test(E)?E.match(/^\[(.*)\]$/)[1].split("+"):E;return ef(E,C||null,/\&/.test(u),/\*/.test(u),/\+\+/.test(u),f(C),d===0,T)})}var OS=function(){function o(){}return o.prototype._createTableSchema=function(u,d,m){return tf(u,d,m)},o.prototype._parseIndexSyntax=function(u){return Dp(u)},o.prototype._parseStoresSpec=function(u,d){var m=this;c(u).forEach(function(b){if(u[b]!==null){var T=m._parseIndexSyntax(u[b]),E=T.shift();if(!E)throw new Se.Schema("Invalid schema for table "+b+": "+u[b]);if(E.unique=!0,E.multi)throw new Se.Schema("Primary key cannot be multiEntry*");T.forEach(function(O){if(O.auto)throw new Se.Schema("Only primary key can be marked as autoIncrement (++)");if(!O.keyPath)throw new Se.Schema("Index must have a name and cannot be an empty string")});var C=m._createTableSchema(b,E,T);d[b]=C}})},o.prototype.stores=function(u){var d=this.db;this._cfg.storesSource=this._cfg.storesSource?h(this._cfg.storesSource,u):u;var m=d._versions,b={},T={};return m.forEach(function(E){h(b,E._cfg.storesSource),T=E._cfg.dbschema={},E._parseStoresSpec(b,T)}),d._dbSchema=T,af(d,[d._allTables,d,d.Transaction.prototype]),fu(d,[d._allTables,d,d.Transaction.prototype,this._cfg.tables],c(T),T),d._storeNames=c(T),this},o.prototype.upgrade=function(u){return this._cfg.contentUpgrade=le(this._cfg.contentUpgrade||Ie,u),this},o}();function _S(o){return bl(OS.prototype,function(d){this.db=o,this._cfg={version:d,storesSource:null,dbschema:{},tables:{},contentUpgrade:null}})}var Tl=AS();function AS(){if(typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"){var o=new Set,u=new FinalizationRegistry(function(E){o.delete(E)}),d=function(){return Array.from(o).map(function(E){return E.deref()}).filter(function(E){return E!==void 0})},m=function(E){var C=new WeakRef(E._novip);if(o.add(C),u.register(E._novip,C,C),o.size>E._options.maxConnections){var O=o.values().next().value;o.delete(O),u.unregister(O)}},b=function(E){if(E)for(var C=o.values(),O=C.next();!O.done;){var A=O.value;if(A.deref()===E._novip){o.delete(A),u.unregister(A);return}O=C.next()}};return{toArray:d,add:m,remove:b}}else{var T=[],d=function(){return T},m=function(A){T.push(A._novip)},b=function(A){if(A){var D=T.indexOf(A._novip);D!==-1&&T.splice(D,1)}};return{toArray:d,add:m,remove:b}}}function lf(o,u){var d=o._dbNamesDB;return d||(d=o._dbNamesDB=new Ra(ru,{addons:[],indexedDB:o,IDBKeyRange:u}),d.version(1).stores({dbnames:"name"})),d.table("dbnames")}function of(o){return o&&typeof o.databases=="function"}function MS(o){var u=o.indexedDB,d=o.IDBKeyRange;return of(u)?Promise.resolve(u.databases()).then(function(m){return m.map(function(b){return b.name}).filter(function(b){return b!==ru})}):lf(u,d).toCollection().primaryKeys()}function RS(o,u){var d=o.indexedDB,m=o.IDBKeyRange;!of(d)&&u!==ru&&lf(d,m).put({name:u}).catch(Ie)}function DS(o,u){var d=o.indexedDB,m=o.IDBKeyRange;!of(d)&&u!==ru&&lf(d,m).delete(u).catch(Ie)}function uf(o){return ar(function(){return Ee.letThrough=!0,o()})}function kS(){var o=!navigator.userAgentData&&/Safari\//.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);if(!o||!indexedDB.databases)return Promise.resolve();var u;return new Promise(function(d){var m=function(){return indexedDB.databases().finally(d)};u=setInterval(m,100),m()}).finally(function(){return clearInterval(u)})}var cf;function df(o){return!("from"in o)}var en=function(o,u){if(this)h(this,arguments.length?{d:1,from:o,to:arguments.length>1?u:o}:{d:0});else{var d=new en;return o&&"d"in o&&h(d,o),d}};S(en.prototype,(cf={add:function(o){return zl(this,o),this},addKey:function(o){return El(this,o,o),this},addKeys:function(o){var u=this;return o.forEach(function(d){return El(u,d,d)}),this},hasKey:function(o){var u=yu(this).next(o).value;return u&&Ke(u.from,o)<=0&&Ke(u.to,o)>=0}},cf[Ve]=function(){return yu(this)},cf));function El(o,u,d){var m=Ke(u,d);if(!isNaN(m)){if(m>0)throw RangeError();if(df(o))return h(o,{from:u,to:d,d:1});var b=o.l,T=o.r;if(Ke(d,o.from)<0)return b?El(b,u,d):o.l={from:u,to:d,d:1,l:null,r:null},Bp(o);if(Ke(u,o.to)>0)return T?El(T,u,d):o.r={from:u,to:d,d:1,l:null,r:null},Bp(o);Ke(u,o.from)<0&&(o.from=u,o.l=null,o.d=T?T.d+1:1),Ke(d,o.to)>0&&(o.to=d,o.r=null,o.d=o.l?o.l.d+1:1);var E=!o.r;b&&!o.l&&zl(o,b),T&&E&&zl(o,T)}}function zl(o,u){function d(m,b){var T=b.from,E=b.to,C=b.l,O=b.r;El(m,T,E),C&&d(m,C),O&&d(m,O)}df(u)||d(o,u)}function kp(o,u){var d=yu(u),m=d.next();if(m.done)return!1;for(var b=m.value,T=yu(o),E=T.next(b.from),C=E.value;!m.done&&!E.done;){if(Ke(C.from,b.to)<=0&&Ke(C.to,b.from)>=0)return!0;Ke(b.from,C.from)<0?b=(m=d.next(C.from)).value:C=(E=T.next(b.from)).value}return!1}function yu(o){var u=df(o)?null:{s:0,n:o};return{next:function(d){for(var m=arguments.length>0;u;)switch(u.s){case 0:if(u.s=1,m)for(;u.n.l&&Ke(d,u.n.from)<0;)u={up:u,n:u.n.l,s:1};else for(;u.n.l;)u={up:u,n:u.n.l,s:1};case 1:if(u.s=2,!m||Ke(d,u.n.to)<=0)return{value:u.n,done:!1};case 2:if(u.n.r){u.s=3,u={up:u,n:u.n.r,s:0};continue}case 3:u=u.up}return{done:!0}}}}function Bp(o){var u,d,m=(((u=o.r)===null||u===void 0?void 0:u.d)||0)-(((d=o.l)===null||d===void 0?void 0:d.d)||0),b=m>1?"r":m<-1?"l":"";if(b){var T=b==="r"?"l":"r",E=r({},o),C=o[b];o.from=C.from,o.to=C.to,o[b]=C[b],E[b]=C[T],o[T]=E,E.d=Up(E)}o.d=Up(o)}function Up(o){var u=o.r,d=o.l;return(u?d?Math.max(u.d,d.d):u.d:d?d.d:0)+1}function vu(o,u){return c(u).forEach(function(d){o[d]?zl(o[d],u[d]):o[d]=pe(u[d])}),o}function ff(o,u){return o.all||u.all||Object.keys(o).some(function(d){return u[d]&&kp(u[d],o[d])})}var ai={},hf={},mf=!1;function gu(o,u){vu(hf,o),mf||(mf=!0,setTimeout(function(){mf=!1;var d=hf;hf={},pf(d,!1)},0))}function pf(o,u){u===void 0&&(u=!1);var d=new Set;if(o.all)for(var m=0,b=Object.values(ai);m<b.length;m++){var T=b[m];Hp(T,o,d,u)}else for(var E in o){var C=/^idb\:\/\/(.*)\/(.*)\//.exec(E);if(C){var O=C[1],A=C[2],T=ai["idb://".concat(O,"/").concat(A)];T&&Hp(T,o,d,u)}}d.forEach(function(D){return D()})}function Hp(o,u,d,m){for(var b=[],T=0,E=Object.entries(o.queries.query);T<E.length;T++){for(var C=E[T],O=C[0],A=C[1],D=[],U=0,L=A;U<L.length;U++){var X=L[U];ff(u,X.obsSet)?X.subscribers.forEach(function(q){return d.add(q)}):m&&D.push(X)}m&&b.push([O,D])}if(m)for(var k=0,B=b;k<B.length;k++){var Y=B[k],O=Y[0],D=Y[1];o.queries.query[O]=D}}function BS(o){var u=o._state,d=o._deps.indexedDB;if(u.isBeingOpened||o.idbdb)return u.dbReadyPromise.then(function(){return u.dbOpenError?Tt(u.dbOpenError):o});u.isBeingOpened=!0,u.dbOpenError=null,u.openComplete=!1;var m=u.openCanceller,b=Math.round(o.verno*10),T=!1;function E(){if(u.openCanceller!==m)throw new Se.DatabaseClosed("db.open() was cancelled")}var C=u.dbReadyResolve,O=null,A=!1,D=function(){return new fe(function(L,X){if(E(),!d)throw new Se.MissingAPI;var k=o.name,B=u.autoSchema||!b?d.open(k):d.open(k,b);if(!B)throw new Se.MissingAPI;B.onerror=aa(X),B.onblocked=mt(o._fireOnBlocked),B.onupgradeneeded=mt(function(Y){if(O=B.transaction,u.autoSchema&&!o._options.allowEmptyDB){B.onerror=xl,O.abort(),B.result.close();var q=d.deleteDatabase(k);q.onsuccess=q.onerror=mt(function(){X(new Se.NoSuchDatabase("Database ".concat(k," doesnt exist")))})}else{O.onerror=aa(X);var J=Y.oldVersion>Math.pow(2,62)?0:Y.oldVersion;A=J<1,o.idbdb=B.result,T&&TS(o,O),wS(o,J/10,O,X)}},X),B.onsuccess=mt(function(){O=null;var Y=o.idbdb=B.result,q=_(Y.objectStoreNames);if(q.length>0)try{var J=Y.transaction(pS(q),"readonly");if(u.autoSchema)NS(o,Y,J);else if(pu(o,o._dbSchema,J),!CS(o,J)&&!T)return console.warn("Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this."),Y.close(),b=Y.version+1,T=!0,L(D());du(o,J)}catch{}Tl.add(o),Y.onversionchange=mt(function(F){u.vcFired=!0,o.on("versionchange").fire(F)}),Y.onclose=mt(function(){o.close({disableAutoOpen:!1})}),A&&RS(o._deps,k),L()},X)}).catch(function(L){switch(L==null?void 0:L.name){case"UnknownError":if(u.PR1398_maxLoop>0)return u.PR1398_maxLoop--,console.warn("Dexie: Workaround for Chrome UnknownError on open()"),D();break;case"VersionError":if(b>0)return b=0,D();break}return fe.reject(L)})},U=typeof navigator<"u"&&!!d&&d===l.indexedDB;return fe.race([m,(U?kS():fe.resolve()).then(D)]).then(function(){return E(),u.onReadyBeingFired=[],fe.resolve(uf(function(){return o.on.ready.fire(o.vip)})).then(function L(){if(u.onReadyBeingFired.length>0){var X=u.onReadyBeingFired.reduce(le,Ie);return u.onReadyBeingFired=[],fe.resolve(uf(function(){return X(o.vip)})).then(L)}})}).finally(function(){u.openCanceller===m&&(u.onReadyBeingFired=null,u.isBeingOpened=!1)}).catch(function(L){u.dbOpenError=L;try{O&&O.abort()}catch{}return m===u.openCanceller&&o._close(),Tt(L)}).finally(function(){u.openComplete=!0,C()}).then(function(){if(A){var L={};o.tables.forEach(function(X){X.schema.indexes.forEach(function(k){k.name&&(L["idb://".concat(o.name,"/").concat(X.name,"/").concat(k.name)]=new en(-1/0,[[[]]]))}),L["idb://".concat(o.name,"/").concat(X.name,"/")]=L["idb://".concat(o.name,"/").concat(X.name,"/:dels")]=new en(-1/0,[[[]]])}),lr(cu).fire(L),pf(L,!0)}return o})}function yf(o){var u=function(E){return o.next(E)},d=function(E){return o.throw(E)},m=T(u),b=T(d);function T(E){return function(C){var O=E(C),A=O.value;return O.done?A:!A||typeof A.then!="function"?f(A)?Promise.all(A).then(m,b):m(A):A.then(m,b)}}return T(u)()}function US(o,u,d){var m=arguments.length;if(m<2)throw new Se.InvalidArgument("Too few arguments");for(var b=new Array(m-1);--m;)b[m-1]=arguments[m];d=b.pop();var T=tt(b);return[o,T,d]}function $p(o,u,d,m,b){return fe.resolve().then(function(){var T=Ee.transless||Ee,E=o._createTransaction(u,d,o._dbSchema,m);E.explicit=!0;var C={trans:E,transless:T};if(m)E.idbtrans=m.idbtrans;else try{E.create(),E.idbtrans._explicit=!0,o._state.PR1398_maxLoop=3}catch(U){return U.name===ht.InvalidState&&o.isOpen()&&--o._state.PR1398_maxLoop>0?(console.warn("Dexie: Need to reopen db"),o.close({disableAutoOpen:!1}),o.open().then(function(){return $p(o,u,d,null,b)})):Tt(U)}var O=sn(b);O&&Wi();var A,D=fe.follow(function(){if(A=b.call(E,E),A)if(O){var U=rr.bind(null,null);A.then(U,U)}else typeof A.next=="function"&&typeof A.throw=="function"&&(A=yf(A))},C);return(A&&typeof A.then=="function"?fe.resolve(A).then(function(U){return E.active?U:Tt(new Se.PrematureCommit("Transaction committed too early. See http://bit.ly/2kdckMn"))}):D.then(function(){return A})).then(function(U){return m&&E._resolve(),E._completion.then(function(){return U})}).catch(function(U){return E._reject(U),Tt(U)})})}function bu(o,u,d){for(var m=f(o)?o.slice():[o],b=0;b<d;++b)m.push(u);return m}function HS(o){return r(r({},o),{table:function(u){var d=o.table(u),m=d.schema,b=Object.create(null),T=[];function E(B,Y,q){var J=wl(B),F=b[J]=b[J]||[],G=B==null?0:typeof B=="string"?1:B.length,Z=Y>0,ce=r(r({},q),{name:Z?"".concat(J,"(virtual-from:").concat(q.name,")"):q.name,lowLevelIndex:q,isVirtual:Z,keyTail:Y,keyLength:G,extractKey:nf(B),unique:!Z&&q.unique});if(F.push(ce),ce.isPrimaryKey||T.push(ce),G>1){var oe=G===2?B[0]:B.slice(0,G-1);E(oe,Y+1,q)}return F.sort(function(ue,we){return ue.keyTail-we.keyTail}),ce}var C=E(m.primaryKey.keyPath,0,m.primaryKey);b[":id"]=[C];for(var O=0,A=m.indexes;O<A.length;O++){var D=A[O];E(D.keyPath,0,D)}function U(B){var Y=b[wl(B)];return Y&&Y[0]}function L(B,Y){return{type:B.type===1?2:B.type,lower:bu(B.lower,B.lowerOpen?o.MAX_KEY:o.MIN_KEY,Y),lowerOpen:!0,upper:bu(B.upper,B.upperOpen?o.MIN_KEY:o.MAX_KEY,Y),upperOpen:!0}}function X(B){var Y=B.query.index;return Y.isVirtual?r(r({},B),{query:{index:Y.lowLevelIndex,range:L(B.query.range,Y.keyTail)}}):B}var k=r(r({},d),{schema:r(r({},m),{primaryKey:C,indexes:T,getIndexByKeyPath:U}),count:function(B){return d.count(X(B))},query:function(B){return d.query(X(B))},openCursor:function(B){var Y=B.query.index,q=Y.keyTail,J=Y.isVirtual,F=Y.keyLength;if(!J)return d.openCursor(B);function G(Z){function ce(ue){ue!=null?Z.continue(bu(ue,B.reverse?o.MAX_KEY:o.MIN_KEY,q)):B.unique?Z.continue(Z.key.slice(0,F).concat(B.reverse?o.MIN_KEY:o.MAX_KEY,q)):Z.continue()}var oe=Object.create(Z,{continue:{value:ce},continuePrimaryKey:{value:function(ue,we){Z.continuePrimaryKey(bu(ue,o.MAX_KEY,q),we)}},primaryKey:{get:function(){return Z.primaryKey}},key:{get:function(){var ue=Z.key;return F===1?ue[0]:ue.slice(0,F)}},value:{get:function(){return Z.value}}});return oe}return d.openCursor(X(B)).then(function(Z){return Z&&G(Z)})}});return k}})}var $S={stack:"dbcore",name:"VirtualIndexMiddleware",level:1,create:HS};function vf(o,u,d,m){return d=d||{},m=m||"",c(o).forEach(function(b){if(!y(u,b))d[m+b]=void 0;else{var T=o[b],E=u[b];if(typeof T=="object"&&typeof E=="object"&&T&&E){var C=xe(T),O=xe(E);C!==O?d[m+b]=u[b]:C==="Object"?vf(T,E,d,m+b+"."):T!==E&&(d[m+b]=u[b])}else T!==E&&(d[m+b]=u[b])}}),c(u).forEach(function(b){y(o,b)||(d[m+b]=u[b])}),d}function gf(o,u){return u.type==="delete"?u.keys:u.keys||u.values.map(o.extractKey)}var LS={stack:"dbcore",name:"HooksMiddleware",level:2,create:function(o){return r(r({},o),{table:function(u){var d=o.table(u),m=d.schema.primaryKey,b=r(r({},d),{mutate:function(T){var E=Ee.trans,C=E.table(u).hook,O=C.deleting,A=C.creating,D=C.updating;switch(T.type){case"add":if(A.fire===Ie)break;return E._promise("readwrite",function(){return U(T)},!0);case"put":if(A.fire===Ie&&D.fire===Ie)break;return E._promise("readwrite",function(){return U(T)},!0);case"delete":if(O.fire===Ie)break;return E._promise("readwrite",function(){return U(T)},!0);case"deleteRange":if(O.fire===Ie)break;return E._promise("readwrite",function(){return L(T)},!0)}return d.mutate(T);function U(k){var B=Ee.trans,Y=k.keys||gf(m,k);if(!Y)throw new Error("Keys missing");return k=k.type==="add"||k.type==="put"?r(r({},k),{keys:Y}):r({},k),k.type!=="delete"&&(k.values=i([],k.values)),k.keys&&(k.keys=i([],k.keys)),qS(d,k,Y).then(function(q){var J=Y.map(function(F,G){var Z=q[G],ce={onerror:null,onsuccess:null};if(k.type==="delete")O.fire.call(ce,F,Z,B);else if(k.type==="add"||Z===void 0){var oe=A.fire.call(ce,F,k.values[G],B);F==null&&oe!=null&&(F=oe,k.keys[G]=F,m.outbound||re(k.values[G],m.keyPath,F))}else{var ue=vf(Z,k.values[G]),we=D.fire.call(ce,ue,F,Z,B);if(we){var qe=k.values[G];Object.keys(we).forEach(function(je){y(qe,je)?qe[je]=we[je]:re(qe,je,we[je])})}}return ce});return d.mutate(k).then(function(F){for(var G=F.failures,Z=F.results,ce=F.numFailures,oe=F.lastResult,ue=0;ue<Y.length;++ue){var we=Z?Z[ue]:Y[ue],qe=J[ue];we==null?qe.onerror&&qe.onerror(G[ue]):qe.onsuccess&&qe.onsuccess(k.type==="put"&&q[ue]?k.values[ue]:we)}return{failures:G,results:Z,numFailures:ce,lastResult:oe}}).catch(function(F){return J.forEach(function(G){return G.onerror&&G.onerror(F)}),Promise.reject(F)})})}function L(k){return X(k.trans,k.range,1e4)}function X(k,B,Y){return d.query({trans:k,values:!1,query:{index:m,range:B},limit:Y}).then(function(q){var J=q.result;return U({type:"delete",keys:J,trans:k}).then(function(F){return F.numFailures>0?Promise.reject(F.failures[0]):J.length<Y?{failures:[],numFailures:0,lastResult:void 0}:X(k,r(r({},B),{lower:J[J.length-1],lowerOpen:!0}),Y)})})}}});return b}})}};function qS(o,u,d){return u.type==="add"?Promise.resolve([]):o.getMany({trans:u.trans,keys:d,cache:"immutable"})}function Lp(o,u,d){try{if(!u||u.keys.length<o.length)return null;for(var m=[],b=0,T=0;b<u.keys.length&&T<o.length;++b)Ke(u.keys[b],o[T])===0&&(m.push(d?de(u.values[b]):u.values[b]),++T);return m.length===o.length?m:null}catch{return null}}var YS={stack:"dbcore",level:-1,create:function(o){return{table:function(u){var d=o.table(u);return r(r({},d),{getMany:function(m){if(!m.cache)return d.getMany(m);var b=Lp(m.keys,m.trans._cache,m.cache==="clone");return b?fe.resolve(b):d.getMany(m).then(function(T){return m.trans._cache={keys:m.keys,values:m.cache==="clone"?de(T):T},T})},mutate:function(m){return m.type!=="add"&&(m.trans._cache=null),d.mutate(m)}})}}}};function qp(o,u){return o.trans.mode==="readonly"&&!!o.subscr&&!o.trans.explicit&&o.trans.db._options.cache!=="disabled"&&!u.schema.primaryKey.outbound}function Yp(o,u){switch(o){case"query":return u.values&&!u.unique;case"get":return!1;case"getMany":return!1;case"count":return!1;case"openCursor":return!1}}var PS={stack:"dbcore",level:0,name:"Observability",create:function(o){var u=o.schema.name,d=new en(o.MIN_KEY,o.MAX_KEY);return r(r({},o),{transaction:function(m,b,T){if(Ee.subscr&&b!=="readonly")throw new Se.ReadOnly("Readwrite transaction in liveQuery context. Querier source: ".concat(Ee.querier));return o.transaction(m,b,T)},table:function(m){var b=o.table(m),T=b.schema,E=T.primaryKey,C=T.indexes,O=E.extractKey,A=E.outbound,D=E.autoIncrement&&C.filter(function(k){return k.compound&&k.keyPath.includes(E.keyPath)}),U=r(r({},b),{mutate:function(k){var B,Y,q=k.trans,J=k.mutatedParts||(k.mutatedParts={}),F=function(_e){var Me="idb://".concat(u,"/").concat(m,"/").concat(_e);return J[Me]||(J[Me]=new en)},G=F(""),Z=F(":dels"),ce=k.type,oe=k.type==="deleteRange"?[k.range]:k.type==="delete"?[k.keys]:k.values.length<50?[gf(E,k).filter(function(_e){return _e!=null}),k.values]:[],ue=oe[0],we=oe[1],qe=k.trans._cache;if(f(ue)){G.addKeys(ue);var je=ce==="delete"||ue.length===we.length?Lp(ue,qe):null;je||Z.addKeys(ue),(je||we)&&IS(F,T,je,we)}else if(ue){var Te={from:(B=ue.lower)!==null&&B!==void 0?B:o.MIN_KEY,to:(Y=ue.upper)!==null&&Y!==void 0?Y:o.MAX_KEY};Z.add(Te),G.add(Te)}else G.add(d),Z.add(d),T.indexes.forEach(function(_e){return F(_e.name).add(d)});return b.mutate(k).then(function(_e){return ue&&(k.type==="add"||k.type==="put")&&(G.addKeys(_e.results),D&&D.forEach(function(Me){for(var lt=k.values.map(function(on){return Me.extractKey(on)}),Ne=Me.keyPath.findIndex(function(on){return on===E.keyPath}),Rt=0,Yn=_e.results.length;Rt<Yn;++Rt)lt[Rt][Ne]=_e.results[Rt];F(Me.name).addKeys(lt)})),q.mutatedParts=vu(q.mutatedParts||{},J),_e})}}),L=function(k){var B,Y,q=k.query,J=q.index,F=q.range;return[J,new en((B=F.lower)!==null&&B!==void 0?B:o.MIN_KEY,(Y=F.upper)!==null&&Y!==void 0?Y:o.MAX_KEY)]},X={get:function(k){return[E,new en(k.key)]},getMany:function(k){return[E,new en().addKeys(k.keys)]},count:L,query:L,openCursor:L};return c(X).forEach(function(k){U[k]=function(B){var Y=Ee.subscr,q=!!Y,J=qp(Ee,b)&&Yp(k,B),F=J?B.obsSet={}:Y;if(q){var G=function(je){var Te="idb://".concat(u,"/").concat(m,"/").concat(je);return F[Te]||(F[Te]=new en)},Z=G(""),ce=G(":dels"),oe=X[k](B),ue=oe[0],we=oe[1];if(k==="query"&&ue.isPrimaryKey&&!B.values?ce.add(we):G(ue.name||"").add(we),!ue.isPrimaryKey)if(k==="count")ce.add(d);else{var qe=k==="query"&&A&&B.values&&b.query(r(r({},B),{values:!1}));return b[k].apply(this,arguments).then(function(je){if(k==="query"){if(A&&B.values)return qe.then(function(lt){var Ne=lt.result;return Z.addKeys(Ne),je});var Te=B.values?je.result.map(O):je.result;B.values?Z.addKeys(Te):ce.addKeys(Te)}else if(k==="openCursor"){var _e=je,Me=B.values;return _e&&Object.create(_e,{key:{get:function(){return ce.addKey(_e.primaryKey),_e.key}},primaryKey:{get:function(){var lt=_e.primaryKey;return ce.addKey(lt),lt}},value:{get:function(){return Me&&Z.addKey(_e.primaryKey),_e.value}}})}return je})}}return b[k].apply(this,arguments)}}),U}})}};function IS(o,u,d,m){function b(T){var E=o(T.name||"");function C(A){return A!=null?T.extractKey(A):null}var O=function(A){return T.multiEntry&&f(A)?A.forEach(function(D){return E.addKey(D)}):E.addKey(A)};(d||m).forEach(function(A,D){var U=d&&C(d[D]),L=m&&C(m[D]);Ke(U,L)!==0&&(U!=null&&O(U),L!=null&&O(L))})}u.indexes.forEach(b)}function Pp(o,u,d){if(d.numFailures===0)return u;if(u.type==="deleteRange")return null;var m=u.keys?u.keys.length:"values"in u&&u.values?u.values.length:1;if(d.numFailures===m)return null;var b=r({},u);return f(b.keys)&&(b.keys=b.keys.filter(function(T,E){return!(E in d.failures)})),"values"in b&&f(b.values)&&(b.values=b.values.filter(function(T,E){return!(E in d.failures)})),b}function KS(o,u){return u.lower===void 0?!0:u.lowerOpen?Ke(o,u.lower)>0:Ke(o,u.lower)>=0}function GS(o,u){return u.upper===void 0?!0:u.upperOpen?Ke(o,u.upper)<0:Ke(o,u.upper)<=0}function bf(o,u){return KS(o,u)&&GS(o,u)}function Ip(o,u,d,m,b,T){if(!d||d.length===0)return o;var E=u.query.index,C=E.multiEntry,O=u.query.range,A=m.schema.primaryKey,D=A.extractKey,U=E.extractKey,L=(E.lowLevelIndex||E).extractKey,X=d.reduce(function(B,Y){var q=B,J=[];if(Y.type==="add"||Y.type==="put")for(var F=new en,G=Y.values.length-1;G>=0;--G){var Z=Y.values[G],ce=D(Z);if(!F.hasKey(ce)){var oe=U(Z);(C&&f(oe)?oe.some(function(Te){return bf(Te,O)}):bf(oe,O))&&(F.addKey(ce),J.push(Z))}}switch(Y.type){case"add":{var ue=new en().addKeys(u.values?B.map(function(Te){return D(Te)}):B);q=B.concat(u.values?J.filter(function(Te){var _e=D(Te);return ue.hasKey(_e)?!1:(ue.addKey(_e),!0)}):J.map(function(Te){return D(Te)}).filter(function(Te){return ue.hasKey(Te)?!1:(ue.addKey(Te),!0)}));break}case"put":{var we=new en().addKeys(Y.values.map(function(Te){return D(Te)}));q=B.filter(function(Te){return!we.hasKey(u.values?D(Te):Te)}).concat(u.values?J:J.map(function(Te){return D(Te)}));break}case"delete":var qe=new en().addKeys(Y.keys);q=B.filter(function(Te){return!qe.hasKey(u.values?D(Te):Te)});break;case"deleteRange":var je=Y.range;q=B.filter(function(Te){return!bf(D(Te),je)});break}return q},o);if(X===o)return o;var k=function(B,Y){return Ke(L(B),L(Y))||Ke(D(B),D(Y))};return X.sort(u.direction==="prev"||u.direction==="prevunique"?function(B,Y){return k(Y,B)}:k),u.limit&&u.limit<1/0&&(X.length>u.limit?X.length=u.limit:o.length===u.limit&&X.length<u.limit&&(b.dirty=!0)),T?Object.freeze(X):X}function Kp(o,u){return Ke(o.lower,u.lower)===0&&Ke(o.upper,u.upper)===0&&!!o.lowerOpen==!!u.lowerOpen&&!!o.upperOpen==!!u.upperOpen}function VS(o,u,d,m){if(o===void 0)return u!==void 0?-1:0;if(u===void 0)return 1;var b=Ke(o,u);if(b===0){if(d&&m)return 0;if(d)return 1;if(m)return-1}return b}function QS(o,u,d,m){if(o===void 0)return u!==void 0?1:0;if(u===void 0)return-1;var b=Ke(o,u);if(b===0){if(d&&m)return 0;if(d)return-1;if(m)return 1}return b}function ZS(o,u){return VS(o.lower,u.lower,o.lowerOpen,u.lowerOpen)<=0&&QS(o.upper,u.upper,o.upperOpen,u.upperOpen)>=0}function XS(o,u,d,m){var b,T=ai["idb://".concat(o,"/").concat(u)];if(!T)return[];var E=T.queries[d];if(!E)return[null,!1,T,null];var C=m.query?m.query.index.name:null,O=E[C||""];if(!O)return[null,!1,T,null];switch(d){case"query":var A=(b=m.direction)!==null&&b!==void 0?b:"next",D=O.find(function(X){var k;return X.req.limit===m.limit&&X.req.values===m.values&&((k=X.req.direction)!==null&&k!==void 0?k:"next")===A&&Kp(X.req.query.range,m.query.range)});if(D)return[D,!0,T,O];var U=O.find(function(X){var k,B="limit"in X.req?X.req.limit:1/0;return B>=m.limit&&((k=X.req.direction)!==null&&k!==void 0?k:"next")===A&&(m.values?X.req.values:!0)&&ZS(X.req.query.range,m.query.range)});return[U,!1,T,O];case"count":var L=O.find(function(X){return Kp(X.req.query.range,m.query.range)});return[L,!!L,T,O]}}function FS(o,u,d,m){o.subscribers.add(d),m.addEventListener("abort",function(){o.subscribers.delete(d),o.subscribers.size===0&&WS(o,u)})}function WS(o,u){setTimeout(function(){o.subscribers.size===0&&nt(u,o)},3e3)}var JS={stack:"dbcore",level:0,name:"Cache",create:function(o){var u=o.schema.name,d=r(r({},o),{transaction:function(m,b,T){var E=o.transaction(m,b,T);if(b==="readwrite"){var C=new AbortController,O=C.signal,A=function(D){return function(){if(C.abort(),b==="readwrite"){for(var U=new Set,L=0,X=m;L<X.length;L++){var k=X[L],B=ai["idb://".concat(u,"/").concat(k)];if(B){var Y=o.table(k),q=B.optimisticOps.filter(function(Me){return Me.trans===E});if(E._explicit&&D&&E.mutatedParts)for(var J=0,F=Object.values(B.queries.query);J<F.length;J++)for(var G=F[J],Z=0,ce=G.slice();Z<ce.length;Z++){var oe=ce[Z];ff(oe.obsSet,E.mutatedParts)&&(nt(G,oe),oe.subscribers.forEach(function(Me){return U.add(Me)}))}else if(q.length>0){B.optimisticOps=B.optimisticOps.filter(function(Me){return Me.trans!==E});for(var ue=0,we=Object.values(B.queries.query);ue<we.length;ue++)for(var G=we[ue],qe=0,je=G.slice();qe<je.length;qe++){var oe=je[qe];if(oe.res!=null&&E.mutatedParts)if(D&&!oe.dirty){var Te=Object.isFrozen(oe.res),_e=Ip(oe.res,oe.req,q,Y,oe,Te);oe.dirty?(nt(G,oe),oe.subscribers.forEach(function(Ne){return U.add(Ne)})):_e!==oe.res&&(oe.res=_e,oe.promise=fe.resolve({result:_e}))}else oe.dirty&&nt(G,oe),oe.subscribers.forEach(function(Ne){return U.add(Ne)})}}}}U.forEach(function(Me){return Me()})}}};E.addEventListener("abort",A(!1),{signal:O}),E.addEventListener("error",A(!1),{signal:O}),E.addEventListener("complete",A(!0),{signal:O})}return E},table:function(m){var b=o.table(m),T=b.schema.primaryKey,E=r(r({},b),{mutate:function(C){var O=Ee.trans;if(T.outbound||O.db._options.cache==="disabled"||O.explicit||O.idbtrans.mode!=="readwrite")return b.mutate(C);var A=ai["idb://".concat(u,"/").concat(m)];if(!A)return b.mutate(C);var D=b.mutate(C);return(C.type==="add"||C.type==="put")&&(C.values.length>=50||gf(T,C).some(function(U){return U==null}))?D.then(function(U){var L=r(r({},C),{values:C.values.map(function(k,B){var Y;if(U.failures[B])return k;var q=!((Y=T.keyPath)===null||Y===void 0)&&Y.includes(".")?de(k):r({},k);return re(q,T.keyPath,U.results[B]),q})}),X=Pp(A,L,U);A.optimisticOps.push(X),queueMicrotask(function(){return C.mutatedParts&&gu(C.mutatedParts)})}):(A.optimisticOps.push(C),C.mutatedParts&&gu(C.mutatedParts),D.then(function(U){if(U.numFailures>0){nt(A.optimisticOps,C);var L=Pp(A,C,U);L&&A.optimisticOps.push(L),C.mutatedParts&&gu(C.mutatedParts)}}),D.catch(function(){nt(A.optimisticOps,C),C.mutatedParts&&gu(C.mutatedParts)})),D},query:function(C){var O;if(!qp(Ee,b)||!Yp("query",C))return b.query(C);var A=((O=Ee.trans)===null||O===void 0?void 0:O.db._options.cache)==="immutable",D=Ee,U=D.requery,L=D.signal,X=XS(u,m,"query",C),k=X[0],B=X[1],Y=X[2],q=X[3];if(k&&B)k.obsSet=C.obsSet;else{var J=b.query(C).then(function(F){var G=F.result;if(k&&(k.res=G),A){for(var Z=0,ce=G.length;Z<ce;++Z)Object.freeze(G[Z]);Object.freeze(G)}return F}).catch(function(F){return q&&k&&nt(q,k),Promise.reject(F)});k={obsSet:C.obsSet,promise:J,subscribers:new Set,type:"query",req:C,dirty:!1},q?q.push(k):(q=[k],Y||(Y=ai["idb://".concat(u,"/").concat(m)]={queries:{query:{},count:{}},objs:new Map,optimisticOps:[],unsignaledParts:{}}),Y.queries.query[C.query.index.name||""]=q)}return FS(k,q,U,L),k.promise.then(function(F){var G=Ip(F.result,C,Y==null?void 0:Y.optimisticOps,b,k,A);return{result:A?G:de(G)}})}});return E}});return d}};function xu(o,u){return new Proxy(o,{get:function(d,m,b){return m==="db"?u:Reflect.get(d,m,b)}})}var Ra=function(){function o(u,d){var m=this;this._middlewares={},this.verno=0;var b=o.dependencies;this._options=d=r({addons:o.addons,autoOpen:!0,indexedDB:b.indexedDB,IDBKeyRange:b.IDBKeyRange,cache:"cloned",maxConnections:bp},d),this._deps={indexedDB:d.indexedDB,IDBKeyRange:d.IDBKeyRange};var T=d.addons;this._dbSchema={},this._versions=[],this._storeNames=[],this._allTables={},this.idbdb=null,this._novip=this;var E={dbOpenError:null,isBeingOpened:!1,onReadyBeingFired:null,openComplete:!1,dbReadyResolve:Ie,dbReadyPromise:null,cancelOpen:Ie,openCanceller:null,autoSchema:!0,PR1398_maxLoop:3,autoOpen:d.autoOpen};E.dbReadyPromise=new fe(function(O){E.dbReadyResolve=O}),E.openCanceller=new fe(function(O,A){E.cancelOpen=A}),this._state=E,this.name=u,this.on=gl(this,"populate","blocked","versionchange","close",{ready:[le,Ie]}),this.once=function(O,A){var D=function(){for(var U=[],L=0;L<arguments.length;L++)U[L]=arguments[L];m.on(O).unsubscribe(D),A.apply(m,U)};return m.on(O,D)},this.on.ready.subscribe=$(this.on.ready.subscribe,function(O){return function(A,D){o.vip(function(){var U=m._state;if(U.openComplete)U.dbOpenError||fe.resolve().then(A),D&&O(A);else if(U.onReadyBeingFired)U.onReadyBeingFired.push(A),D&&O(A);else{O(A);var L=m;D||O(function X(){L.on.ready.unsubscribe(A),L.on.ready.unsubscribe(X)})}})}}),this.Collection=sS(this),this.Table=aS(this),this.Transaction=mS(this),this.Version=_S(this),this.WhereClause=fS(this),this.on("versionchange",function(O){O.newVersion>0?console.warn("Another connection wants to upgrade database '".concat(m.name,"'. Closing db now to resume the upgrade.")):console.warn("Another connection wants to delete database '".concat(m.name,"'. Closing db now to resume the delete request.")),m.close({disableAutoOpen:!1})}),this.on("blocked",function(O){!O.newVersion||O.newVersion<O.oldVersion?console.warn("Dexie.delete('".concat(m.name,"') was blocked")):console.warn("Upgrade '".concat(m.name,"' blocked by other connection holding version ").concat(O.oldVersion/10))}),this._maxKey=Sl(d.IDBKeyRange),this._createTransaction=function(O,A,D,U){return new m.Transaction(O,A,D,m._options.chromeTransactionDurability,U)},this._fireOnBlocked=function(O){m.on("blocked").fire(O),Tl.toArray().filter(function(A){return A.name===m.name&&A!==m&&!A._state.vcFired}).map(function(A){return A.on("versionchange").fire(O)})},this.use(YS),this.use(JS),this.use(PS),this.use($S),this.use(LS);var C=new Proxy(this,{get:function(O,A,D){if(A==="_vip")return!0;if(A==="table")return function(L){return xu(m.table(L),C)};var U=Reflect.get(O,A,D);return U instanceof zp?xu(U,C):A==="tables"?U.map(function(L){return xu(L,C)}):A==="_createTransaction"?function(){var L=U.apply(this,arguments);return xu(L,C)}:U}});this.vip=C,T.forEach(function(O){return O(m)})}return o.prototype.version=function(u){if(isNaN(u)||u<.1)throw new Se.Type("Given version is not a positive number");if(u=Math.round(u*10)/10,this.idbdb||this._state.isBeingOpened)throw new Se.Schema("Cannot add version when database is open");this.verno=Math.max(this.verno,u);var d=this._versions,m=d.filter(function(b){return b._cfg.version===u})[0];return m||(m=new this.Version(u),d.push(m),d.sort(SS),m.stores({}),this._state.autoSchema=!1,m)},o.prototype._whenReady=function(u){var d=this;return this.idbdb&&(this._state.openComplete||Ee.letThrough||this._vip)?u():new fe(function(m,b){if(d._state.openComplete)return b(new Se.DatabaseClosed(d._state.dbOpenError));if(!d._state.isBeingOpened){if(!d._state.autoOpen){b(new Se.DatabaseClosed);return}d.open().catch(Ie)}d._state.dbReadyPromise.then(m,b)}).then(u)},o.prototype.use=function(u){var d=u.stack,m=u.create,b=u.level,T=u.name;T&&this.unuse({stack:d,name:T});var E=this._middlewares[d]||(this._middlewares[d]=[]);return E.push({stack:d,create:m,level:b??10,name:T}),E.sort(function(C,O){return C.level-O.level}),this},o.prototype.unuse=function(u){var d=u.stack,m=u.name,b=u.create;return d&&this._middlewares[d]&&(this._middlewares[d]=this._middlewares[d].filter(function(T){return b?T.create!==b:m?T.name!==m:!1})),this},o.prototype.open=function(){var u=this;return ei(Aa,function(){return BS(u)})},o.prototype._close=function(){this.on.close.fire(new CustomEvent("close"));var u=this._state;if(Tl.remove(this),this.idbdb){try{this.idbdb.close()}catch{}this.idbdb=null}u.isBeingOpened||(u.dbReadyPromise=new fe(function(d){u.dbReadyResolve=d}),u.openCanceller=new fe(function(d,m){u.cancelOpen=m}))},o.prototype.close=function(u){var d=u===void 0?{disableAutoOpen:!0}:u,m=d.disableAutoOpen,b=this._state;m?(b.isBeingOpened&&b.cancelOpen(new Se.DatabaseClosed),this._close(),b.autoOpen=!1,b.dbOpenError=new Se.DatabaseClosed):(this._close(),b.autoOpen=this._options.autoOpen||b.isBeingOpened,b.openComplete=!1,b.dbOpenError=null)},o.prototype.delete=function(u){var d=this;u===void 0&&(u={disableAutoOpen:!0});var m=arguments.length>0&&typeof arguments[0]!="object",b=this._state;return new fe(function(T,E){var C=function(){d.close(u);var O=d._deps.indexedDB.deleteDatabase(d.name);O.onsuccess=mt(function(){DS(d._deps,d.name),T()}),O.onerror=aa(E),O.onblocked=d._fireOnBlocked};if(m)throw new Se.InvalidArgument("Invalid closeOptions argument to db.delete()");b.isBeingOpened?b.dbReadyPromise.then(C):C()})},o.prototype.backendDB=function(){return this.idbdb},o.prototype.isOpen=function(){return this.idbdb!==null},o.prototype.hasBeenClosed=function(){var u=this._state.dbOpenError;return u&&u.name==="DatabaseClosedError"},o.prototype.hasFailed=function(){return this._state.dbOpenError!==null},o.prototype.dynamicallyOpened=function(){return this._state.autoSchema},Object.defineProperty(o.prototype,"tables",{get:function(){var u=this;return c(this._allTables).map(function(d){return u._allTables[d]})},enumerable:!1,configurable:!0}),o.prototype.transaction=function(){var u=US.apply(this,arguments);return this._transaction.apply(this,u)},o.prototype._transaction=function(u,d,m){var b=this,T=Ee.trans;(!T||T.db!==this||u.indexOf("!")!==-1)&&(T=null);var E=u.indexOf("?")!==-1;u=u.replace("!","").replace("?","");var C,O;try{if(O=d.map(function(D){var U=D instanceof b.Table?D.name:D;if(typeof U!="string")throw new TypeError("Invalid table argument to Dexie.transaction(). Only Table or String are allowed");return U}),u=="r"||u===Zd)C=Zd;else if(u=="rw"||u==Xd)C=Xd;else throw new Se.InvalidArgument("Invalid transaction mode: "+u);if(T){if(T.mode===Zd&&C===Xd)if(E)T=null;else throw new Se.SubTransaction("Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY");T&&O.forEach(function(D){if(T&&T.storeNames.indexOf(D)===-1)if(E)T=null;else throw new Se.SubTransaction("Table "+D+" not included in parent transaction.")}),E&&T&&!T.active&&(T=null)}}catch(D){return T?T._promise(null,function(U,L){L(D)}):Tt(D)}var A=$p.bind(null,this,C,O,T,m);return T?T._promise(C,A,"lock"):Ee.trans?ei(Ee.transless,function(){return b._whenReady(A)}):this._whenReady(A)},o.prototype.table=function(u){if(!y(this._allTables,u))throw new Se.InvalidTable("Table ".concat(u," does not exist"));return this._allTables[u]},o}(),ew=typeof Symbol<"u"&&"observable"in Symbol?Symbol.observable:"@@observable",tw=function(){function o(u){this._subscribe=u}return o.prototype.subscribe=function(u,d,m){return this._subscribe(!u||typeof u=="function"?{next:u,error:d,complete:m}:u)},o.prototype[ew]=function(){return this},o}(),Su;try{Su={indexedDB:l.indexedDB||l.mozIndexedDB||l.webkitIndexedDB||l.msIndexedDB,IDBKeyRange:l.IDBKeyRange||l.webkitIDBKeyRange}}catch{Su={indexedDB:null,IDBKeyRange:null}}function Gp(o){var u=!1,d,m=new tw(function(b){var T=sn(o);function E(q){var J=Xi();try{T&&Wi();var F=ar(o,q);return T&&(F=F.finally(rr)),F}finally{J&&Fi()}}var C=!1,O,A={},D={},U={get closed(){return C},unsubscribe:function(){C||(C=!0,O&&O.abort(),L&&lr.storagemutated.unsubscribe(B))}};b.start&&b.start(U);var L=!1,X=function(){return Gd(Y)};function k(){return ff(D,A)}var B=function(q){vu(A,q),k()&&X()},Y=function(){if(!(C||!Su.indexedDB)){A={};var q={};O&&O.abort(),O=new AbortController;var J={subscr:q,signal:O.signal,requery:X,querier:o,trans:null},F=E(J);L||(lr.storagemutated.subscribe(B),L=!0),Promise.resolve(F).then(function(G){u=!0,d=G,!(C||J.signal.aborted)&&(k()?X():(D=q,k()?X():(A={},Gd(function(){return!C&&b.next&&b.next(G)}))))},function(G){C||J.signal.aborted||(u=!1,["DatabaseClosedError","AbortError"].includes(G==null?void 0:G.name)||C||Gd(function(){C||b.error&&b.error(G)}))})}};return setTimeout(X,0),U});return m.hasValue=function(){return u},m.getValue=function(){return d},m}var ri=Ra;S(ri,r(r({},yn),{delete:function(o){var u=new ri(o,{addons:[]});return u.delete()},exists:function(o){return new ri(o,{addons:[]}).open().then(function(u){return u.close(),!0}).catch("NoSuchDatabaseError",function(){return!1})},getDatabaseNames:function(o){try{return MS(ri.dependencies).then(o)}catch{return Tt(new Se.MissingAPI)}},defineClass:function(){function o(u){h(this,u)}return o},ignoreTransaction:function(o){return Ee.trans?ei(Ee.transless||Aa,o):o()},vip:uf,async:function(o){return function(){try{var u=yf(o.apply(this,arguments));return!u||typeof u.then!="function"?fe.resolve(u):u}catch(d){return Tt(d)}}},spawn:function(o,u,d){try{var m=yf(o.apply(d,u||[]));return!m||typeof m.then!="function"?fe.resolve(m):m}catch(b){return Tt(b)}},currentTransaction:{get:function(){return Ee.trans||null}},waitFor:function(o,u){var d=fe.resolve(typeof o=="function"?ri.ignoreTransaction(o):o).timeout(u||6e4);return Ee.trans?Ee.trans.waitFor(d):d},Promise:fe,debug:{get:function(){return ze},set:function(o){Ut(o)}},derive:R,extend:h,props:S,override:$,Events:gl,on:lr,liveQuery:Gp,extendObservabilitySet:vu,getByKeyPath:he,setByKeyPath:re,delByKeyPath:Ce,shallowClone:st,deepClone:de,getObjectDiff:vf,cmp:Ke,asap:I,minKey:Qd,addons:[],connections:{get:Tl.toArray},errnames:ht,dependencies:Su,cache:ai,semVer:vp,version:vp.split(".").map(function(o){return parseInt(o)}).reduce(function(o,u,d){return o+u/Math.pow(10,d*2)})})),ri.maxKey=Sl(ri.dependencies.IDBKeyRange),typeof dispatchEvent<"u"&&typeof addEventListener<"u"&&(lr(cu,function(o){if(!or){var u;u=new CustomEvent(Jd,{detail:o}),or=!0,dispatchEvent(u),or=!1}}),addEventListener(Jd,function(o){var u=o.detail;or||xf(u)}));function xf(o){var u=or;try{or=!0,lr.storagemutated.fire(o),pf(o,!0)}finally{or=u}}var or=!1,ur,Sf=function(){};typeof BroadcastChannel<"u"&&(Sf=function(){ur=new BroadcastChannel(Jd),ur.onmessage=function(o){return o.data&&xf(o.data)}},Sf(),typeof ur.unref=="function"&&ur.unref(),lr(cu,function(o){or||ur.postMessage(o)})),typeof addEventListener<"u"&&(addEventListener("pagehide",function(o){if(!Ra.disableBfCache&&o.persisted){ze&&console.debug("Dexie: handling persisted pagehide"),ur==null||ur.close();for(var u=0,d=Tl.toArray();u<d.length;u++){var m=d[u];m.close({disableAutoOpen:!1})}}}),addEventListener("pageshow",function(o){!Ra.disableBfCache&&o.persisted&&(ze&&console.debug("Dexie: handling persisted pageshow"),Sf(),xf({all:new en(-1/0,[[]])}))}));function nw(o){return new vl({add:o})}function aw(o){return new vl({remove:o})}function rw(o,u){return new vl({replacePrefix:[o,u]})}fe.rejectionMapper=tr,Ut(ze);var iw=Object.freeze({__proto__:null,DEFAULT_MAX_CONNECTIONS:bp,Dexie:Ra,Entity:Sp,PropModification:vl,RangeSet:en,add:nw,cmp:Ke,default:Ra,liveQuery:Gp,mergeRanges:zl,rangesOverlap:kp,remove:aw,replacePrefix:rw});return r(Ra,iw,{default:Ra}),Ra})})(nx);var oj=nx.exports;const Cm=uw(oj),Lv=Symbol.for("Dexie"),ad=globalThis[Lv]||(globalThis[Lv]=Cm);if(Cm.semVer!==ad.semVer)throw new Error(`Two different versions of Dexie loaded in the same app: ${Cm.semVer} and ${ad.semVer}`);const{liveQuery:oO,mergeRanges:uO,rangesOverlap:cO,RangeSet:dO,cmp:fO,Entity:hO,PropModification:mO,replacePrefix:pO,add:yO,remove:vO,DexieYProvider:gO}=ad;class uj extends ad{constructor(){super("bpc");ts(this,"plans");ts(this,"videos");ts(this,"scriptOverrides");ts(this,"settings");ts(this,"users");this.version(1).stores({plans:"id, updatedAt"}),this.version(2).stores({videos:"unitId",scriptOverrides:"unitId",settings:"key"}),this.version(3).stores({users:"username"})}}const be=new uj;function _i(){return new Date().toISOString()}function ax(e,t=""){const n=_i();return{id:e,createdAt:n,updatedAt:n,name:t,values:{},scenarios:[],tutorialProgress:{}}}const rx="course-intro",ix=e=>`module:${e}`,lo=e=>`handout:${e}`,yc="brand-logo",vc=e=>`topic:${e}:doc`,gc=e=>`topic:${e}:video`,bc=e=>`guide:${e}`,Pl=e=>`lesson:${e}:video`,Z0=(e,t)=>`strategy:${e}:${t}`;async function sx(e,t){const n=Z0(e,t),a=await be.videos.get(n);if(a!==void 0)return a;if(t!=="network")return;const r=`strategy:${e}`,i=await be.videos.get(r);if(i!==void 0)return await be.videos.put({...i,unitId:n}),await be.videos.delete(r),be.videos.get(n)}async function cj(e,t,n,a){await be.videos.put({unitId:Z0(e,a),blob:t,name:n})}async function dj(e,t){await be.videos.delete(Z0(e,t))}const Om=["Confidential — The business model contains information, methodology or approach that is proprietary and confidential. The receipent, user or reader agrees not to copy, use, distribute or disclose the confidential material for his, her or others benefits other than through formal commercial agreement between the parties.","Disclaimer — The author makes no guarantee on the accuracy of the model or the relevance of the model to the user environment. The user agrees to use the model at his/her own risks.","Created by William Kwan, 6/29/22"].join(`
`);function kd(e){if(e.url!==void 0){window.open(e.url,"_blank");return}e.blob!==void 0&&typeof URL.createObjectURL=="function"&&window.open(URL.createObjectURL(e.blob),"_blank")}async function fn(e){return be.videos.get(e)}async function zs(e,t){await be.videos.put({unitId:e,url:t})}async function Ml(e,t){await be.videos.put({unitId:e,blob:t})}async function Pu(e){await be.videos.delete(e)}async function lx(e){var t;return(t=await be.scriptOverrides.get(e))==null?void 0:t.markdown}async function fj(e,t){await be.scriptOverrides.put({unitId:e,markdown:t})}async function qv(e){await be.scriptOverrides.delete(e)}async function rl(e){var t;return(t=await be.settings.get(e))==null?void 0:t.value}async function rd(e,t){await be.settings.put({key:e,value:t})}async function Yv(e){await be.settings.delete(e)}let _m=Promise.resolve();function Io(e){const t=_m.then(e,e);return _m=t.then(()=>{},()=>{}),t}function id(){return _m.then(()=>{})}async function hj(e,t){await Io(async()=>{const a={...await be.plans.get(e)??ax(e),values:{...t},updatedAt:_i()};await be.plans.put(a)})}async function va(){return(await be.plans.toArray()).sort((t,n)=>n.updatedAt.localeCompare(t.updatedAt))}async function xc(e){return be.plans.get(e)}async function ah(e,t,n,a={}){const r=ux(),i={...ax(r,e),version:a.version!==void 0&&a.version!==""?a.version:"1.0",versionFamilyId:r,...t!==void 0?{owner:t}:{},...n!==void 0?{company:n}:{},...a.versionNote!==void 0&&a.versionNote!==""?{versionNote:a.versionNote}:{},...a.preparedByName!==void 0&&a.preparedByName!==""?{preparedByName:a.preparedByName}:{},...a.saved===!0?{savedAt:_i()}:{}};return await Io(()=>be.plans.put(i)),i}function ox(e,t){const n=e??"",a=/^(\d+)\.(\d+)$/.exec(n);if(a===null)return"1.0";const r=Number(a[1]),i=Number(a[2]);return t==="major"?`${r+1}.0`:`${r}.${i+1}`}async function mj(e,t){return Io(async()=>{const n=await be.plans.get(e.id)??e,a=ux(),r={...n,id:a,createdAt:_i(),updatedAt:_i(),name:t.name,version:ox(n.version,t.kind),versionKind:t.kind,versionNote:t.note,versionFamilyId:n.versionFamilyId??n.id,savedAt:_i(),...t.preparedByName!==void 0?{preparedByName:t.preparedByName}:{},...t.preparedByTitle!==void 0?{preparedByTitle:t.preparedByTitle}:{}};return await be.plans.put(r),r})}async function X0(e,t){return Io(async()=>{const n=await be.plans.get(e);if(n===void 0)return;const a={...n,...t,updatedAt:_i()};return await be.plans.put(a),a})}async function pj(e){await Io(()=>be.plans.delete(e))}const Pv="savedat-migration-v1",Iv="savedat-strict-v2",yj="2026-12-23T10:06:29Z";async function vj(){if(await rl(Pv)===void 0){const a=await va();for(const r of a)r.savedAt===void 0&&await be.plans.update(r.id,{savedAt:r.updatedAt});await rd(Pv,"done")}if(await rl(Iv)===void 0){const a=Date.parse(yj),r=await va();for(const i of r)i.savedAt!==void 0&&i.savedAt===i.updatedAt&&Date.parse(i.updatedAt)<a&&await be.plans.update(i.id,{savedAt:void 0});await rd(Iv,"done")}const n=await va();for(const a of n)a.savedAt===void 0&&await be.plans.delete(a.id)}function gj(){const e={};for(const t of Po){const n=t.default;e[t.id]=Array.isArray(n)?n[0]??0:n}return e}function ux(){return crypto.randomUUID()}const bj="zh";function v(e,t){return e[t]}function cx(e){if(e!==null&&typeof e=="object")for(const t of Object.values(e))cx(t);return Object.freeze(e)}const x=cx({brand:{zh:"商業計畫產生器",en:"Business Plan Creator"},brandNote:{zh:"從關鍵驅動因子產生 60 個月財務預測",en:"A 60-month forecast from the drivers that matter"},localFirst:{zh:"資料存在這台裝置上，不會上傳。",en:"Your data stays on this device. Nothing is uploaded."},language:{zh:"語言",en:"Language"},sessions:{s1:{zh:"第一場：產品",en:"Session 1: Product"},s2:{zh:"第二場：市場",en:"Session 2: Market"},s3:{zh:"第三場：管理",en:"Session 3: Management"}},nav:{unitBack:{zh:"回本場單元列表",en:"Back to this session’s units"},blocked:{zh:"這一場還有錯誤沒改，先修好才能進下一場。",en:"This session still has errors. Fix them before moving on."},warningOnly:{zh:"有提醒，但不擋你繼續。",en:"There are warnings. They do not block you."}},unit:{runtime:{zh:"分鐘",en:"min"},lessonVideo:{zh:"課程影片",en:"Lesson video"},outcome:{zh:"學完你會",en:"What you will be able to do"},markRead:{zh:"標為已讀",en:"Mark as read"},markDone:{zh:"標為完成",en:"Mark as done"},marked:{zh:"已記錄",en:"Recorded"},todo:{zh:"未讀",en:"Not read"},read:{zh:"已讀",en:"Read"},done:{zh:"完成",en:"Done"}},form:{advanced:{zh:"進階輸入",en:"Advanced inputs"},driverLabel:{zh:"驅動因子",en:"Driver"},advancedHint:{zh:"這一場其餘的驅動因子。留空就用預設值，不必全部填。",en:"The rest of this session’s drivers. Leave them alone to keep the defaults."},range:{zh:"可填範圍",en:"Allowed range"},defaults:{zh:"預設",en:"Default"},other:{zh:"其他月數",en:"Other term"},monthsSuffix:{zh:"個月",en:"months"},errors:{zh:"錯誤",en:"Errors"},warnings:{zh:"提醒",en:"Warnings"},noUnitDrivers:{zh:"這一節只有說明，沒有要填的欄位。",en:"This unit is reading only. Nothing to fill in."},quarterCol:{zh:"第 {n} 季",en:"Q{n}"}},bundling:{streamCountLabel:{zh:"收入流數量：{n}",en:"Revenue streams: {n}"},addStream:{zh:"增加收入流",en:"Add a revenue stream"},removeStream:{zh:"減少收入流",en:"Remove a revenue stream"},streamTab:{zh:"收入流 {n}",en:"RS{n}"},streamName:{zh:"收入流名稱",en:"Stream name"},streamNamePlaceholder:{zh:"例如：一站式辦公套組",en:"e.g. All-in-one office suite"},streamWhy:{zh:"為什麼這是一條獨立的收入流？",en:"Why is this a separate stream?"},streamWhyPlaceholder:{zh:"一句話說明客戶為什麼買這一條。",en:"One line on why customers buy this one."},elementsTitle:{zh:"你的產品組合",en:"Your product bundling"},elementsHint:{zh:"這三個位置是固定的。用不到的先略過，之後可以再打開。",en:"These three slots are fixed. Skip the ones you do not need; you can turn them back on later."},elementUsed:{zh:"要賣",en:"Sell this"},elementSkipped:{zh:"已略過",en:"Skipped"},elementName:{zh:"自訂名稱",en:"Custom name"},elementNamePlaceholder:{zh:"想一個客戶聽得懂的名字。",en:"A name your customers understand."},elementWhy:{zh:"為什麼客戶要買",en:"Why customers buy it"},elementWhyPlaceholder:{zh:"一句話的價值主張。",en:"A one-line value proposition."},streamTablistAria:{zh:"收入流分頁",en:"Revenue stream tabs"},streamLocked:{zh:"完成上一個收入流後解鎖",en:"Locked until the previous stream is complete"},steps:{a:{zh:"單價與調價",en:"Price & changes"},b:{zh:"毛利率",en:"Gross margin"},c:{zh:"通路折扣",en:"Channel discounts"},d:{zh:"合約與續約",en:"Contract & renewal"}},nextStep:{zh:"儲存，下一步",en:"Save, next"},chartAria:{zh:"這個收入流的趨勢圖",en:"Trend lines for this stream"},chartEmpty:{zh:"開始填數字，線就會長出來。",en:"Lines grow as you fill values."},elements:{mainProduct:{zh:"主產品",en:"Main product"},service:{zh:"服務",en:"Service"},thirdParty:{zh:"第三方產品",en:"Third-party product"}}},revenue:{countQuestion:{zh:"你的生意會有幾個收入流？",en:"How many revenue streams does your business have?"},countHint:{zh:"每一條獨立收費、獨立交付的產品線，就是一條收入流。",en:"Each product line that is priced and delivered on its own is one revenue stream."},nameHint:{zh:"用客戶聽得懂的名字幫每條收入流命名。",en:"Name each stream in words your customers understand."},valueProp:{zh:"目標價值主張",en:"Target value proposition"},valuePropPlaceholder:{zh:"客戶買這一條，想達成什麼？",en:"What do customers achieve by buying this stream?"},whyHint:{zh:"一句話寫下客戶買這條收入流想達成的目標。",en:"One line on the goal customers buy this stream for."},componentCountQuestion:{zh:"這個收入流由幾個組合元件組成？",en:"How many bundling components make up this stream?"},componentCountHint:{zh:"一起定價、一起交付的就是一個元件；之後可以再調整。",en:"Whatever is priced and delivered together is one component; adjust any time."},entryName:{zh:"元件名稱",en:"Component name"},entryWhy:{zh:"為什麼組進來",en:"Why it is bundled"},entryWhyPlaceholder:{zh:"說明這個元件如何撐起上面的價值主張。",en:"How this component serves the value proposition above."},tutorialPlaceholder:{zh:"教學內容稍後加入",en:"Tutorial content coming soon"},createTitle:{zh:"建立你的收入流（這個模型最多可以建立 3 個收入流）",en:"Create your revenue streams (this model supports up to 3)"},createHint:{zh:"按「新增收入流」開一條新的；每一條都可以切換、填寫、刪除（至少保留一條）。",en:'Press "Add revenue stream" to start one; switch between, fill and delete streams (at least one stays).'},addRS:{zh:"新增收入流",en:"Add revenue stream"},deleteRS:{zh:"刪除這條收入流",en:"Delete this revenue stream"},addComponent:{zh:"新增元件",en:"Add bundle component"},deleteComponent:{zh:"刪除這個元件",en:"Delete this component"},componentTab:{zh:"元件 {i}",en:"Component {i}"},componentHeading:{zh:"這個收入流由哪些元件組成？",en:"Which components make up this stream?"},componentHint:{zh:"一起定價、一起交付的就是一個元件；每一個都要寫下為什麼組進來。",en:"Whatever is priced and delivered together is one component; write why each one is bundled."},validationWhy:{zh:"每個元件都要填寫為什麼組進來",en:"Every component needs a reason for being bundled"},validationCoreTech:{zh:"每個收入流至少要有一個核心技術元件",en:"Every revenue stream needs at least one core-technology component"},confirmDelete:{zh:"確認刪除",en:"Confirm delete"}},tree:{ariaLabel:{zh:"收入組合樹",en:"Revenue tree"},root:{zh:"公司收入組合",en:"Company Revenue Portfolio"},tutorialHeading:{zh:"教學與輸入指南",en:"Tutorial and Input Guide"}},tutorial:{guideHeading:{zh:"輸入指南",en:"Input guide"},docHeading:{zh:"教學文件",en:"Teaching document"},videoHeading:{zh:"教學影片",en:"Teaching video"},openDoc:{zh:"開啟文件",en:"Open document"},playVideo:{zh:"播放影片",en:"Play video"}},pricing:{componentTablistAria:{zh:"組合元件分頁",en:"Bundle component tabs"},levelStreams:{zh:"收入流",en:"Revenue streams"},levelComponents:{zh:"組合元件",en:"Bundling components"},levelPricing:{zh:"定價決策",en:"Pricing decisions"},sharedNote:{zh:"全部元件沿用收入流的收費模式。",en:"All components follow the stream's pricing model."},groupPrice:{zh:"定價",en:"Pricing"},groupMargin:{zh:"毛利率",en:"Gross margin"},groupChannel:{zh:"通路折扣",en:"Channel discounts"},groupModel:{zh:"收費模式",en:"Pricing model"},groupTablistAria:{zh:"定價子分頁",en:"Pricing sub-tabs"},chartsHeading:{zh:"定價圖表",en:"Pricing charts"},priceChartTitle:{zh:"各元件年度價格",en:"Yearly price by component"},gmChartTitle:{zh:"各收入流平均毛利率",en:"Average gross margin by stream"},axisYear:{zh:"年度",en:"Year"},axisPrice:{zh:"價格",en:"Price"},axisGrossMargin:{zh:"毛利率",en:"Gross margin"},whyPrice:{zh:"定價策略",en:"Pricing strategy"},whyChange:{zh:"調價策略",en:"Price change strategy"},whyMargin:{zh:"毛利率考量",en:"Gross margin considerations"},whyChannel:{zh:"通路折扣考量",en:"Channel discount considerations"},whyModel:{zh:"收費模式考量",en:"Pricing model considerations"}},capex:{yes:{zh:"是",en:"Yes"},no:{zh:"否",en:"No"},budgetHeading:{zh:"每年資本支出預算",en:"Annual Capex Budget"}},tir:{chartsHeading:{zh:"趨勢圖",en:"Trend"},capexChartTitle:{zh:"每年資本支出",en:"Capital Expenditure by Year"},capexPending:{zh:"研發預算等收入預測出來後顯示",en:"R&D Budget pending on revenue projection"},capexYAxis:{zh:"金額",en:"Amount"},lessonRnD:{zh:"研發投資的產品價值",en:"Product Value Through R&D Investment"}},gtm:{channelMixHeading:{zh:"你的通路組合是什麼？",en:"What is your channel mix?"},channelMixEmpty:{zh:"先勾選你要用的通路，下面的欄位會一一出現。",en:"Tick the channels you will use, and their fields appear one by one."},networkRentHeading:{zh:"門市租金（只算自有店）",en:"Store rent (own stores only)"},staffingMarketMain:{zh:"主市場",en:"Main market"},staffingMarketOverseas:{zh:"海外",en:"Overseas"},marketingStaffHeading:{zh:"行銷人員",en:"Marketing staff"},marketingBudgetHeading:{zh:"行銷預算",en:"Marketing budget"},colRole:{zh:"職位",en:"Role"},salesSubtotalMain:{zh:"主市場業務小計",en:"Main market sales subtotal"},salesSubtotalOverseas:{zh:"海外業務小計",en:"Overseas sales subtotal"},salesSubtotalTotal:{zh:"業務人數總計",en:"Total sales staff"},marketingSubtotal:{zh:"行銷人員小計",en:"Marketing staff subtotal"},staffingStrategyTitle:{zh:"業務團隊資源策略",en:"Sales Staffing Resources Strategy"},staffingStrategyAsk:{zh:"請用少於 200 字說明你的業務團隊資源策略。",en:"Explain your Sales Staffing Resources Strategy in less than 200 words."},marketingStrategyTitle:{zh:"行銷資源策略",en:"Marketing Resources Strategy"},marketingStrategyAsk:{zh:"請用少於 200 字說明你的行銷資源策略。",en:"Explain your Marketing Resources Strategy in less than 200 words."},chartStaffOverall:{zh:"整體業務人數",en:"Overall sales headcount"},chartStaffMgmt:{zh:"管理人數",en:"Management headcount"},chartStaffNonMgmt:{zh:"非管理人數",en:"Non-management headcount"},staffTabTotal:{zh:"總計",en:"Total"},staffTabMain:{zh:"主市場",en:"Main Market"},staffTabOverseas:{zh:"海外市場",en:"Overseas Market"},staffTabAria:{zh:"切換整體業務人數圖檢視",en:"Switch the overall headcount chart view"},staffingDerivedHint:{zh:"各職位人數由銷售網絡頁的輸入自動計算；只有其他人員需在此填寫。",en:"Role headcounts are computed from the Sales Network page; only the Others rows are entered here."},chartMarketingStaff:{zh:"行銷人員人數",en:"Marketing Staff Headcount"},chartBudgetTrend:{zh:"年度行銷預算趨勢",en:"Annual marketing budget trend"},budgetHeading:{zh:"年度行銷預算",en:"Annual Marketing Budget"},productivityHeading:{zh:"產能",en:"Productivity"},resourcesHeading:{zh:"通路資源",en:"Channel Resources"},viewResources:{zh:"資源數",en:"Resources"},viewProductivity:{zh:"產能",en:"Productivity"},viewUnits:{zh:"賣出件數",en:"Units sold"},viewAria:{zh:"切換通路圖表檢視",en:"Switch the channel chart view"},periodAria:{zh:"選擇期間",en:"Choose a period"},netPending:{zh:"系統計算的數字等引擎算好後顯示",en:"Engine-derived numbers appear once the model computes"},netYAxis:{zh:"數量",en:"Quantity"},chartDirect:{zh:"直接銷售",en:"Direct Sales"},chartOnline:{zh:"線上",en:"Online"},chartRetail:{zh:"零售門市",en:"Retail Stores"},chartReseller:{zh:"經銷通路",en:"Reseller Channel"},chartInside:{zh:"內勤銷售",en:"Inside Sales"},chartTotalSales:{zh:"總銷售件數",en:"Total Sales Quantity"},netProdYAxis:{zh:"每月賣出件數",en:"Units sold per month"},netProdEmpty:{zh:"先勾選要部署的通路，產能圖會跟著出現。",en:"Tick the channels you will deploy, and their productivity bars appear."},networkStrategyTitle:{zh:"銷售網絡策略",en:"Sales Network Strategy"},networkStrategyAsk:{zh:"請用少於 200 字說明你的銷售網絡策略。",en:"Explain your Sales Network Strategy in less than 200 words."},fileUpload:{zh:"上傳檔案",en:"Upload file"},fileReplace:{zh:"重新上傳",en:"Replace file"},fileRemove:{zh:"移除",en:"Remove"},fileEmpty:{zh:"尚未上傳檔案",en:"No file uploaded"},bpHeading:{zh:"BP 策略內容",en:"BP Strategy content"},bpHint:{zh:"這頁自動收集這份計畫（此版本）散在各頁的策略說明與已上傳的策略檔案，每段都標上公司、使用者、計畫版本與策略名稱。",en:"This page collects the strategy notes and uploaded files scattered across this plan (this version), each auto-labeled with the company, user, plan version, and strategy name."},bpPreparedBy:{zh:"填寫人",en:"Prepared by"},bpSavedAt:{zh:"儲存時間",en:"Saved at"},bpUnfilled:{zh:"未填",en:"Not filled in yet"}},devteam:{pending:{zh:"人數規劃等收入預測確定後顯示",en:"Headcount plan pending on revenue finalization"},yAxis:{zh:"人數",en:"Headcount"},xAxis:{zh:"期別",en:"Period"},groupY1:{zh:"Y1（四季）",en:"Y1 (quarterly)"},sectionMgmt:{zh:"管理層",en:"Management"},sectionStaff:{zh:"專業人員",en:"Professional staff"},colName:{zh:"名稱",en:"Role name"},colSalary:{zh:"月薪",en:"Monthly salary"},colSpan:{zh:"管理幅度",en:"Span of control"},colPct:{zh:"收入%",en:"% of revenue"},colMode:{zh:"人數來源",en:"Headcount source"},modeManual:{zh:"自己填（手動輸入）",en:"Manual input"},modeAuto:{zh:"系統算（系統輸入）",en:"System input"},legendMS:{zh:"M = 手動輸入（自己填）　S = 系統輸入（系統算）",en:"M = Manual input · S = System input"},chartMgmt:{zh:"管理層人數",en:"Management Headcount"},chartStaff:{zh:"專業人員人數",en:"Professional Staff Headcount"},incomplete:{zh:"人數規劃不完整：系統算的部分等收入預測確定後顯示",en:"Incomplete Headcount plan pending on revenue finalization"},staffSubtotal:{zh:"專業人員小計",en:"Professional staff subtotal"},strategyTitle:{zh:"發展團隊資源策略",en:"Development Team Resources Strategy"},strategyAsk:{zh:"請用少於 200 字說明你的發展團隊資源策略。",en:"Explain your Development Team Resources Strategy in less than 200 words."},strategyTitleSupport:{zh:"支援服務資源策略",en:"Support & Service Resources Strategy"},strategyAskSupport:{zh:"請用少於 200 字說明你的支援服務資源策略。",en:"Explain your Support & Service Resources Strategy in less than 200 words."}},summary:{title:{zh:"這樣改會怎樣",en:"What this does to your numbers"},computing:{zh:"計算中…",en:"Computing…"},waiting:{zh:"尚未計算",en:"Not computed yet"},error:{zh:"計算失敗",en:"Computation failed"},revenue:{zh:"收入",en:"Revenue"},grossProfit:{zh:"毛利",en:"Gross profit"},ebitda:{zh:"EBITDA",en:"EBITDA"},cashTrough:{zh:"現金最低點",en:"Cash trough"},runway:{zh:"跑道月數",en:"Runway"},year:{zh:"年",en:"Year"},yearN:{zh:"第 {n} 年",en:"Year {n}"},months:{zh:"{n} 個月",en:"{n} months"},never:{zh:"5 年內不會轉正",en:"Not positive within 5 years"}},finish:{title:{zh:"三場跑完了",en:"All three sessions done"},lede:{zh:"下面是五年的損益、現金最低點，與下一步該做什麼。",en:"Below is the five-year P&L, the cash trough, and what to do next."},nextSteps:{zh:"下一步該做什麼",en:"What to do next"},step1:{zh:"把每一場的「高槓桿」數字拿去跟一個真的客戶或供應商對過。",en:"Take every high-leverage number and check it against one real customer or supplier."},step2:{zh:"現金最低點就是你至少要準備的錢。拿這個數字去談融資。",en:"The cash trough is the minimum you must have raised. Take that number into the fundraise."},step3:{zh:"匯出檔案給會計與投資人（匯出在下一個節點開放）。",en:"Export the file for your accountant and investors (export opens in the next node)."},exportPlaceholder:{zh:"匯出（即將開放）",en:"Export (coming soon)"},restart:{zh:"從第一場重看",en:"Start again from session 1"}},home:{title:{zh:"商業計畫課程",en:"Business Plan Course"},designedBy:{zh:"由 Vental Development Limited 設計",en:"Designed by Vental Development Limited"},totalProgress:{zh:"總進度",en:"Total progress"},doneOf:{zh:"（{done} / {total} 項完成）",en:"({done} / {total} done)"},fieldsOf:{zh:"欄位 {done} / {total}",en:"Fields {done} / {total}"},backToMenu:{zh:"回選單",en:"Back to menu"},logout:{zh:"登出",en:"Log out"},footer:{zh:"本機為主：你的資料只存在這台裝置。",en:"Local-first: your data stays on this device."},copyright:{zh:"Copyright Vental 2027",en:"Copyright Vental 2027"},welcomeBack:{zh:"歡迎回來，",en:"Welcome back, "}},tools:{simulation:{zh:"計畫模擬",en:"Plan Simulation"},reporting:{zh:"報告",en:"Reporting"}},reports:{kpi:{zh:"關鍵指標總覽",en:"KPI overview"},projection:{zh:"五年財務預測",en:"Five-year projection"},investment:{zh:"投資報酬指標",en:"Investment returns"},customers:{zh:"客戶與通路經濟",en:"Customer and channel economics"},funding:{zh:"資金需求與跑道",en:"Funding needs and runway"},strategy:{zh:"BP 策略內容",en:"BP Strategy content"}},reportMetrics:{irr:{zh:"IRR（內部報酬率）",en:"IRR"},payback:{zh:"回收月數",en:"Payback"},npv:{zh:"淨現值（NPV）",en:"NPV"},ev:{zh:"企業價值",en:"Enterprise value"},tvs:{zh:"終值占比",en:"Terminal value share"},cac:{zh:"獲客成本（CAC）",en:"CAC"},ltv:{zh:"客戶終身價值（LTV）",en:"LTV"},ltvToCac:{zh:"LTV / CAC",en:"LTV / CAC"},peakFunding:{zh:"高峰資金需求",en:"Peak funding need"},tiersHint:{zh:"L1 / L2 / L3 是工作簿的三個折現情境。",en:"L1 / L2 / L3 are the workbook discount tiers."}},disclaimer:{heading:{zh:"免責聲明",en:"Disclaimer"}},downloads:{heading:{zh:"課程下載",en:"Downloads"},scriptHeading:{zh:"課程腳本（PDF）",en:"Course scripts (PDF)"},videoHeading:{zh:"教學影片",en:"Teaching videos"},videoHint:{zh:"影片由管理員上傳後即可播放；本機為主，不上傳。",en:"Videos play once an admin uploads them. Local-first, nothing uploads."},videoSlot:{zh:"▶ 第 {n} 模組影片",en:"▶ Module {n} video"}},admin:{title:{zh:"管理後台",en:"Admin portal"},entry:{zh:"管理員",en:"Administrator"},roleAdmin:{zh:"管理員",en:"Administrator"},roleUser:{zh:"一般使用者",en:"Normal user"},logoHeading:{zh:"Vental 標誌",en:"Vental logo"},logoHint:{zh:"上傳後會顯示在登入頁與主選單上方。",en:"Uploaded, it shows on the sign-in page and above the main menu."},logoUpload:{zh:"上傳標誌",en:"Upload logo"},logoClear:{zh:"清除標誌",en:"Remove logo"},courseIntro:{zh:"課程介紹影片",en:"Course intro video"},moduleVideos:{zh:"模組影片",en:"Module videos"},lessonVideos:{zh:"課程影片與腳本",en:"Lesson videos and scripts"},lessonsHeading:{zh:"課程影片",en:"Lesson videos"},videoUrl:{zh:"影片網址",en:"Video URL"},saveUrl:{zh:"存網址",en:"Save URL"},upload:{zh:"上傳影片",en:"Upload video"},scriptOverride:{zh:"腳本覆寫",en:"Script override"},overrideHint:{zh:"覆寫這一課的腳本；留空就用內建課文。",en:"Override this lesson's script; empty keeps the bundled text."},saveOverride:{zh:"存腳本",en:"Save script"},clear:{zh:"清除",en:"Clear"},topics:{topicsHeading:{zh:"教學教材",en:"Teaching materials"},topicsHint:{zh:"每一列對應主畫面的一個問題：換教學文件、放教學影片、改寫輸入指南。",en:"Each row maps to one question in the app: swap the teaching doc, add a teaching video, rewrite the input guide."},docLabel:{zh:"教學文件",en:"Teaching document"},docDefault:{zh:"預設：機會分析",en:"Default: opportunity analysis"},docUploaded:{zh:"已上傳",en:"Uploaded"},docCleared:{zh:"已清除",en:"Cleared"},docUpload:{zh:"上傳文件",en:"Upload document"},docClear:{zh:"清除文件",en:"Clear document"},videoLabel:{zh:"教學影片",en:"Teaching video"},guideLabel:{zh:"輸入指南（中文）",en:"Input guide (Chinese)"},guideLabelEn:{zh:"輸入指南（英文）",en:"Input guide (English)"},guideSave:{zh:"存指南",en:"Save guide"},guideReset:{zh:"回復預設",en:"Reset to default"}},disclaimerHeading:{zh:"免責聲明編輯",en:"Disclaimer editor"},disclaimerHint:{zh:"編輯選單頁最下方的免責聲明；回復預設會刪除覆寫。",en:"Edit the disclaimer at the bottom of the menu page; restore default deletes the override."},saveDisclaimer:{zh:"存免責聲明",en:"Save disclaimer"},resetDisclaimer:{zh:"回復預設",en:"Restore default"},uploadPdf:{zh:"上傳腳本 PDF",en:"Upload script PDF"},usersHeading:{zh:"使用者帳號",en:"User accounts"},usersHint:{zh:"這台裝置上的本機帳號。",en:"Local accounts on this device."},newPassword:{zh:"新密碼",en:"New password"},resetPassword:{zh:"重設密碼",en:"Reset password"},userExists:{zh:"此帳號已存在。要找回它，請在下方該帳號那一列輸入新密碼後按「重設密碼」。",en:"This username already exists. To recover it, type a new password on that account's row below and press Reset password."},userResetHint:{zh:"每個帳號一列：在該列右側「新密碼」欄位輸入新密碼，按「重設密碼」即可改密。",en:"One row per account: type a new password in the New password field on the right of the row, then press Reset password."},userNewName:{zh:"使用者名稱",en:"Username"},userNewPassword:{zh:"密碼",en:"Password"},userNewCompany:{zh:"公司名稱",en:"Company name"},userNewCreate:{zh:"建立帳號",en:"Create account"},backupHeading:{zh:"備援管理員",en:"Backup admin"},backupId:{zh:"帳號（Email 或使用者名稱）",en:"Account (email or username)"},backupPassword:{zh:"密碼",en:"Password"},backupCreate:{zh:"建立備援管理員",en:"Create backup admin"}},simulation:{hint:{zh:"這些數字來自你填的驅動因子；回課程改數字，這裡即時重算。",en:"These numbers come from your inputs; change them in the course and this page recomputes."},tableHeading:{zh:"五年預測",en:"Five-year projection"},cumCash:{zh:"累積現金",en:"Cumulative cash"},curves:{zh:"關鍵曲線",en:"Key curves"}},reporting:{infoHeading:{zh:"計畫資訊",en:"Plan info"},planName:{zh:"計畫名稱",en:"Plan name"},company:{zh:"公司名稱",en:"Company"},preparedBy:{zh:"完成人",en:"Completed by"},notFilled:{zh:"尚未填寫",en:"Not filled in yet"},progressHeading:{zh:"課程進度",en:"Course progress"},figuresHeading:{zh:"關鍵數值",en:"Key figures"},driversHeading:{zh:"已填驅動因子",en:"Filled drivers"},noDrivers:{zh:"還沒有填任何數字；回課程開始填。",en:"No numbers yet; start filling in the course."}},planInfo:{personTitle:{zh:"職稱",en:"Title"}},startup:{signIn:{zh:"登入",en:"Sign in"},forgot:{zh:"忘記密碼？",en:"Forgot password?"},forgotHint:{zh:"請聯絡管理員重設密碼。",en:"Please ask the administrator to reset your password."},chooseUser:{zh:"選擇使用者",en:"Choose a user"},name:{zh:"使用者名稱",en:"Username"},password:{zh:"密碼",en:"Password"},wrong:{zh:"密碼不符，再試一次。",en:"Wrong password; try again."}},version:{label:{zh:"版本",en:"Version"},save:{zh:"儲存",en:"Save"},saved:{zh:"已儲存",en:"Saved"},saveFailed:{zh:"儲存失敗",en:"Save failed"},lastSaved:{zh:"上次儲存",en:"Last saved"},filledUnit:{zh:"欄有值",en:"fields"},loaded:{zh:"載入",en:"Loaded"},saveAs:{zh:"另存新版本",en:"Save as new version"},planName:{zh:"計畫名稱",en:"Plan name"},revisionKind:{zh:"版本類型",en:"Revision kind"},major:{zh:"大改版（1.0 → 2.0）",en:"Major (1.0 → 2.0)"},minor:{zh:"小修改（1.0 → 1.1）",en:"Minor (1.0 → 1.1)"},note:{zh:"用途說明",en:"Intended usage"},notePlaceholder:{zh:"這個版本要做什麼用？",en:"What is this version for?"},nextVersion:{zh:"新版本號",en:"New version"},confirm:{zh:"存成新版本",en:"Create version"},cancel:{zh:"取消",en:"Cancel"},plansHeading:{zh:"選擇計畫／版本",en:"Select your plan/version"},open:{zh:"開啟",en:"Open"},delete:{zh:"刪除",en:"Delete"},deleteHeading:{zh:"刪除計畫：",en:"Delete plan: "},deleteWrong:{zh:"密碼不正確，沒有刪除。",en:"Incorrect password — nothing was deleted."},current:{zh:"目前",en:"Current"},usage:{zh:"用途",en:"Usage"},completedBy:{zh:"完成人",en:"Completed by"},nameCol:{zh:"名稱",en:"Name"},lastUsed:{zh:"最後使用",en:"Last used"},newPlan:{zh:"新增計畫",en:"New Plan"},create:{zh:"建立",en:"Create"}},saveinfo:{heading:{zh:"完成人資訊",en:"Completed by"},hint:{zh:"首次儲存時請填寫完成人與職稱。",en:"Fill in who completed the plan and their title on the first save."}},menu:{navAria:{zh:"課程選單",en:"Course menu"},backup:{export:{zh:"備份資料",en:"Back up data"},import:{zh:"還原資料",en:"Restore data"},confirm:{zh:"還原會把現在的全部資料（帳號、計畫、教學教材）換成備份檔的內容。確定嗎？",en:"Restoring replaces ALL current data (accounts, plans, teaching materials) with the backup file contents. Continue?"},done:{zh:"備份完成",en:"Backup created"},restored:{zh:"還原完成",en:"Restore complete"},accounts:{zh:"帳號",en:"accounts"},plans:{zh:"計畫",en:"plans"},failed:{zh:"失敗",en:"failed"}},planned:{zh:"施工中",en:"In the works"},reserved:{zh:"規劃中",en:"Reserved"},layers:{template:{zh:"範本",en:"Plan"},course:{zh:"課程",en:"Course"},stream:{zh:"收入流",en:"Streams"}},abbr:{"revenue-stream-definition":{zh:"收入流",en:"Revenue"},"pricing-decision":{zh:"定價",en:"Pricing"},"tech-investment":{zh:"技術",en:"Tech"},"support-service":{zh:"支援",en:"Support"},"sales-network":{zh:"網絡",en:"Network"},"sales-staffing":{zh:"團隊",en:"Staffing"},"marketing-resources":{zh:"行銷",en:"Mktg"},"loaded-cost":{zh:"人力",en:"People"},"team-and-span":{zh:"團隊",en:"Team"},"rd-capex-vs-opex":{zh:"研發",en:"R&D"},"service-cost-or-retention":{zh:"服務留存",en:"Retention"},"cash-not-profit":{zh:"現金",en:"Cash"},"tax-and-nol":{zh:"稅損",en:"Tax"},depreciation:{zh:"折舊",en:"Depr."},"discount-rate":{zh:"折現率",en:"Rate"},"terminal-value-trap":{zh:"估值",en:"Guess"},runway:{zh:"跑道",en:"Runway"}}},teaching:{button:{zh:"教學",en:"Lesson"},balloonAria:{zh:"課程內容",en:"Lesson content"},close:{zh:"關閉",en:"Close"},closeGlyph:{zh:"×",en:"×"},videoSlot:{zh:"▶ 播放教學影片（Phase 2 啟用）",en:"▶ Play the lesson video (Phase 2)"},videoTemplate:{zh:"▶ 播放課程介紹影片（Phase 2 啟用）",en:"▶ Play the course intro video (Phase 2)"}},handouts:{heading:{zh:"課程講義下載",en:"Download course handouts"},hint:{zh:"每個模組一份 PDF 講義，點一下就存到這台裝置（不上傳）。",en:"One PDF handout per module. Tap to save it on this device (nothing uploads)."},titles:[{zh:"機會分析",en:"Opportunity Analysis"},{zh:"收入流設計",en:"Revenue Stream Design"},{zh:"價格規劃",en:"Price Planning"},{zh:"毛利管理",en:"Profitability Management"},{zh:"資源預算",en:"Resource Budgeting"}]},trajectory:{title:{zh:"你的計畫軌跡",en:"Your plan trajectory"},hint:{zh:"只畫你已填的年份。售價軌跡＝第一年售價乘上每年調價的累積。",en:"Only the years you filled are drawn. The price line is year-1 price compounded by each yearly change."},priceLine:{zh:"售價軌跡",en:"Price trajectory"},empty:{zh:"先在上面填一個年度數字，這裡就會開始畫出你的軌跡。",en:"Fill any yearly number above and your trajectory starts drawing here."}},a11y:{summaryRegion:{zh:"即時運算摘要",en:"Live computation summary"},errorRegion:{zh:"驗證錯誤",en:"Validation errors"},mainNav:{zh:"場次導覽",en:"Session navigation"}}});async function Il(){return be.users.toArray()}async function Kl(e){return be.users.get(e)}async function Kv(e,t,n,a){return await be.users.get(e)!==void 0?"exists":(await be.users.put({username:e,password:t,...n!==void 0?{company:n}:{},...a!==void 0?{role:a}:{}}),"ok")}async function xj(){(await be.users.toArray()).some(t=>t.role==="admin")||await be.users.put({username:"Admin",password:"123456",role:"admin"})}async function Sj(e,t){await be.users.update(e,{lang:t})}async function dx(e,t){const n=await Kl(e);return n!==void 0&&n.password===t}async function wj(e,t){await be.users.update(e,{password:t})}async function Tj(e,t){await be.users.update(e,{company:t})}function Ej({lang:e,onSignedIn:t,logoUrl:n}){const[a,r]=H.useState(""),[i,l]=H.useState(""),[c,f]=H.useState(!1),[h,p]=H.useState(!1);H.useEffect(()=>{let y=!1;return(async()=>(await xj(),y||await Il()))(),()=>{y=!0}},[]);const g=()=>{(async()=>await dx(a.trim(),i)?t(a.trim()):f(!0))()};return s.jsxs("div",{className:"shell shell--login","data-su-shell":!0,style:{minHeight:"100vh",display:"flex",flexDirection:"column"},children:[s.jsx("main",{className:"shell-main",style:{alignItems:"center",justifyContent:"center",flex:1,display:"flex"},children:s.jsxs("div",{"data-su-card":!0,style:{width:"100%",maxWidth:360,border:"1px solid #e2e8f0",borderRadius:12,padding:24,display:"flex",flexDirection:"column",gap:10,background:"#ffffff"},children:[n!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:n,alt:"Vental",style:{maxHeight:56,maxWidth:200,objectFit:"contain",alignSelf:"center"}}),s.jsx("h1",{"data-su-brand":!0,style:{margin:0,fontSize:24,textAlign:"center"},children:v(x.brand,e)}),s.jsx("p",{"data-su-designed-by":!0,style:{margin:0,fontSize:13,color:"#6b7280",textAlign:"center"},children:v(x.home.designedBy,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.startup.name,e),s.jsx("input",{"data-su-user":!0,value:a,onChange:y=>{r(y.currentTarget.value),f(!1)},autoComplete:"username",style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.startup.password,e),s.jsx("input",{"data-su-password":!0,type:"password",value:i,onChange:y=>{l(y.currentTarget.value),f(!1)},autoComplete:"current-password",onKeyDown:y=>{y.key==="Enter"&&g()},style:{marginTop:2}})]}),c&&s.jsx("p",{"data-su-wrong":!0,role:"alert",style:{fontSize:12,color:"#dc2626",margin:0},children:v(x.startup.wrong,e)}),s.jsx("button",{type:"button","data-su-enter":!0,onClick:g,style:{fontSize:13,padding:"8px 10px",marginTop:4},children:v(x.startup.signIn,e)}),s.jsx("button",{type:"button","data-su-forgot":!0,onClick:()=>p(y=>!y),style:{alignSelf:"flex-start",border:"none",background:"none",color:"#2563eb",fontSize:12,padding:0,cursor:"pointer"},children:v(x.startup.forgot,e)}),h&&s.jsx("p",{"data-su-forgot-hint":!0,style:{fontSize:12,color:"#6b7280",margin:0},children:v(x.startup.forgotHint,e)})]})}),s.jsx("footer",{style:{display:"flex",justifyContent:"flex-end",padding:"8px 16px"},children:s.jsx("span",{"data-su-copyright":!0,style:{fontSize:12,color:"#6b7280"},children:v(x.home.copyright,e)})})]})}const fx="bpc.lang";function zj(e=hx()){const t=(e==null?void 0:e.getItem(fx))??"";return t==="zh"||t==="en"?t:bj}function Gv(e,t=hx()){try{t==null||t.setItem(fx,e)}catch{}}function hx(){return typeof localStorage>"u"?void 0:localStorage}const Qi=[{id:"product",title:{zh:"① 產品",en:"Product"},items:[{id:"revenue-stream-definition",title:{zh:"收入流",en:"Revenue Stream"},lessons:["s1.11-opportunity-analysis"],fields:["product.stream.1.name"]},{id:"pricing-decision",title:{zh:"定價決策",en:"Pricing Decision"},lessons:["s1.12-pricing-model"],fields:["product.stream.1.element.mainProduct.price","product.stream.1.element.mainProduct.priceChange.2","product.stream.1.element.mainProduct.grossMargin.1","product.stream.1.element.mainProduct.resellerDiscount","product.stream.1.element.mainProduct.onlineCommission","product.stream.1.element.mainProduct.storeCommission","product.stream.1.element.mainProduct.contractTerm","product.stream.1.renewalRate"]},{id:"tech-investment",title:{zh:"產品技術投資資源",en:"Technology Investment Resources"},lessons:["s1.08-rd-investment","s1.09-team-and-span"],fields:["product.capex.method","product.dev.spanOfControl"]},{id:"support-service",title:{zh:"支援服務資源",en:"Support & Service Resources"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]}]},{id:"gtm",title:{zh:"② 上市",en:"Go-to-Market"},items:[{id:"sales-network",title:{zh:"銷售網絡",en:"Sales Network"},lessons:["s2.01-channel-is-a-promise","s2.02-capacity-not-demand","s2.04-channel-discount","s2.05-own-vs-third-party","s2.07-store-rent-only-own"],fields:["gtm.stream.1.store.ownCount.q1"]},{id:"sales-staffing",title:{zh:"業務團隊",en:"Sales Staffing"},lessons:["s2.03-sales-ramp","s2.08-flat-output-rising-headcount"],fields:["gtm.salesStaffing.mainMarket.salesDirector.salary"]},{id:"marketing-resources",title:{zh:"行銷資源",en:"Marketing Resources"},lessons:["s2.06-marketing-floor"],fields:["gtm.marketing.budget.floor"]}]},{id:"operation",title:{zh:"③ 營運",en:"Operation"},items:[{id:"loaded-cost",title:{zh:"人力真成本",en:"Loaded People Cost"},lessons:["s3.01-loaded-cost"],fields:["hr.benefitOverheadPct"]},{id:"team-and-span",title:{zh:"團隊規模與管理幅度",en:"Team Size and Span of Control"},lessons:["s1.09-team-and-span","s3.02-span-of-control"],fields:["product.dev.spanOfControl"]},{id:"rd-capex-vs-opex",title:{zh:"研發投入：資本 vs 費用",en:"R&D: Capitalize vs Expense"},lessons:["s1.08-rd-investment"],fields:["product.capex.method"]},{id:"service-cost-or-retention",title:{zh:"服務是成本還是留存",en:"Service: Cost or Retention"},lessons:["s1.10-service-cost-to-serve"],fields:["product.support.role.1.headcount.q1"]},{id:"cash-not-profit",title:{zh:"有獲利不代表有現金",en:"Profit Is Not Cash"},lessons:["s3.04-cash-is-not-profit"],fields:["finance.dsoDays"]},{id:"tax-and-nol",title:{zh:"稅與虧損結轉",en:"Tax and Loss Carryforward"},lessons:["s3.03-tax-and-loss-carryforward"],fields:["finance.taxRate"]},{id:"depreciation",title:{zh:"折舊",en:"Depreciation"},lessons:["s3.05-depreciation"],fields:["finance.depreciationYears"]},{id:"discount-rate",title:{zh:"折現率",en:"Discount Rate"},lessons:["s3.06-discount-rate"],fields:["finance.discountRate.l1"]},{id:"terminal-value-trap",title:{zh:"企業價值裡有多少是猜的",en:"How Much of Enterprise Value Is a Guess"},lessons:["s3.07-terminal-value-trap"],fields:["valuation.includeTerminalValue"]},{id:"runway",title:{zh:"跑道與資金缺口",en:"Runway and the Funding Gap"},lessons:["s3.08-runway-and-peak"],fields:["finance.dpoDays"]}]}],mx="bpc-backup",px=1;function jj(e){let t="";for(let a=0;a<e.length;a+=32768)t+=String.fromCharCode(...e.subarray(a,a+32768));return btoa(t)}function Nj(e){const t=atob(e),n=new Uint8Array(t.length);for(let a=0;a<t.length;a+=1)n[a]=t.charCodeAt(a);return n}function Cj(e){const t=n=>String(n).padStart(2,"0");return`bpc-backup-${e.getFullYear()}${t(e.getMonth()+1)}${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}.json`}async function Oj(){const[e,t,n,a,r]=await Promise.all([be.users.toArray(),be.plans.toArray(),be.settings.toArray(),be.scriptOverrides.toArray(),be.videos.toArray()]),i={users:e,plans:t,settings:n,scriptOverrides:a,videos:[]};for(const c of r)if(c.blob!==void 0){const f=new Uint8Array(await c.blob.arrayBuffer());i.videos.push({unitId:c.unitId,blobBase64:jj(f),blobType:c.blob.type,...c.name!==void 0?{name:c.name}:{}})}else i.videos.push({unitId:c.unitId,...c.url!==void 0?{url:c.url}:{},...c.name!==void 0?{name:c.name}:{}});const l={kind:mx,backupVersion:px,exportedAt:new Date().toISOString(),data:i};return{filename:Cj(new Date),json:JSON.stringify(l)}}async function _j(e){var r,i,l,c;const t=JSON.parse(e);if((t==null?void 0:t.kind)!==mx||typeof t.backupVersion!="number"||t.backupVersion>px)throw new Error("unsupported-backup");const n=t.data,a=(n.videos??[]).map(f=>{if(f.blobBase64!==void 0){const h=Nj(f.blobBase64),p=new Blob([h.buffer],{type:f.blobType??"application/octet-stream"});return{unitId:f.unitId,blob:p,...f.name!==void 0?{name:f.name}:{}}}return{unitId:f.unitId,...f.url!==void 0?{url:f.url}:{},...f.name!==void 0?{name:f.name}:{}}});return await be.transaction("rw",be.users,be.plans,be.settings,be.scriptOverrides,be.videos,async()=>{await Promise.all([be.users.clear(),be.plans.clear(),be.settings.clear(),be.scriptOverrides.clear(),be.videos.clear()]),await Promise.all([be.users.bulkAdd(n.users),be.plans.bulkAdd(n.plans),be.settings.bulkAdd(n.settings),be.scriptOverrides.bulkAdd(n.scriptOverrides),be.videos.bulkAdd(a)])}),{users:((r=n.users)==null?void 0:r.length)??0,plans:((i=n.plans)==null?void 0:i.length)??0,settings:((l=n.settings)==null?void 0:l.length)??0,scriptOverrides:((c=n.scriptOverrides)==null?void 0:c.length)??0,videos:a.length}}const Aj="@session",yx="bp-session-v1",Rl=x.handouts.titles,jo=[{id:"handout-1-opportunity-analysis",file:"handout-1-opportunity-analysis.pdf",title:Rl[0]},{id:"handout-2-revenue-stream-design",file:"handout-2-revenue-stream-design.pdf",title:Rl[1]},{id:"handout-3-price-planning",file:"handout-3-price-planning.pdf",title:Rl[2]},{id:"handout-4-profitability",file:"handout-4-profitability.pdf",title:Rl[3]},{id:"handout-5-resource-budgeting",file:"handout-5-resource-budgeting.pdf",title:Rl[4]}];function Ko({companyName:e,userName:t,size:n=12,weight:a=400,color:r="#6b7280"}){const i=(e??"").trim(),l=(t??"").trim();return l===""?null:s.jsxs("span",{"data-identity-line":!0,style:{fontSize:n,fontWeight:a,color:r},children:[i!==""&&s.jsx("span",{"data-identity-company":!0,children:i}),i!==""&&" · ",s.jsx("span",{"data-identity-user":!0,children:l})]})}const Mj=`---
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
`,Rj=`---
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
`,Dj=`---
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
`,kj=`---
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
`,Bj=`---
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
`,Uj=`---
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
`,Hj=`---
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
`,$j=`---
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
`,Lj=`---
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
`,qj=`---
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
`,Yj=`---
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
`,Pj=`---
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
`,Ij=`---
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
`,Kj=`---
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
`,Gj=`---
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
`,Vj=`---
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
`,Qj=`---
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
`,Zj=`---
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
`,Xj=`---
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
`,Fj=`---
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
`,Wj=`---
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
`,Jj=`---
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
`,eN=`---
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
`,tN=`---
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
`,nN=`---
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
`,aN=`---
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
`,rN=`---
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
`;function iN(e){return e.split(`
`).map(t=>({indent:t.length-t.trimStart().length,text:t.trim()})).filter(t=>t.text.length>0&&!t.text.startsWith("#"))}function Sc(e){const t=e[0];return(t==='"'||t==="'")&&e.length>1&&e.endsWith(t)?e.slice(1,-1):e}const Am=/^([^:]+):\s*(.*)$/;function vx(e,t,n){return e[t].text.startsWith("- ")?lN(e,t,n):sN(e,t,n)}function sN(e,t,n){const a={};let r=t;for(;r<e.length&&e[r].indent===n&&!e[r].text.startsWith("- ");){const i=Am.exec(e[r].text);if(!i)break;const l=i[1].trim();if(i[2]!==""){a[l]=Sc(i[2]),r+=1;continue}const c=e[r+1];if(c&&c.indent>n){const[f,h]=vx(e,r+1,c.indent);a[l]=f,r=h}else a[l]="",r+=1}return[a,r]}function lN(e,t,n){const a=[];let r=t;for(;r<e.length&&e[r].indent===n&&e[r].text.startsWith("- ");){const i=e[r].text.slice(2).trim(),l=Am.exec(i);if(!l){a.push(Sc(i)),r+=1;continue}const c={[l[1].trim()]:Sc(l[2])};r+=1;const f=n+2;for(;r<e.length&&e[r].indent===f&&!e[r].text.startsWith("- ");){const h=Am.exec(e[r].text);if(!h)break;c[h[1].trim()]=Sc(h[2]),r+=1}a.push(c)}return[a,r]}function oN(e){const t=/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(e);if(!t)throw new Error("tutorial unit has no frontmatter block");const[n]=vx(iN(t[1]),0,0),a=c=>typeof c=="string"?c:"",r=c=>{const f=c??{};return{zh:a(f.zh),en:a(f.en)}},i=c=>{const f=a(c),h=Number(f);return f!==""&&Number.isFinite(h)?h:0},l=c=>Array.isArray(c)?c.map(a):[];return{id:a(n.id),session:i(n.session),order:i(n.order),title:r(n.title),drivers:l(n.drivers),runtimeMinutes:i(n.runtimeMinutes),learningOutcome:r(n.learningOutcome),body:t[2].trim()}}const uN=Object.assign({"../../content/s1-product/s1.02-bundling.mdx":Mj,"../../content/s1-product/s1.03-margin-is-a-choice.mdx":Rj,"../../content/s1-product/s1.04-price-level-vs-trajectory.mdx":Dj,"../../content/s1-product/s1.05-net-realization.mdx":kj,"../../content/s1-product/s1.06-renewal-math.mdx":Bj,"../../content/s1-product/s1.07-renewal-leverage.mdx":Uj,"../../content/s1-product/s1.08-rd-investment.mdx":Hj,"../../content/s1-product/s1.09-team-and-span.mdx":$j,"../../content/s1-product/s1.10-service-cost-to-serve.mdx":Lj,"../../content/s1-product/s1.11-opportunity-analysis.mdx":qj,"../../content/s1-product/s1.12-pricing-model.mdx":Yj,"../../content/s2-gtm/s2.01-channel-is-a-promise.mdx":Pj,"../../content/s2-gtm/s2.02-capacity-not-demand.mdx":Ij,"../../content/s2-gtm/s2.03-sales-ramp.mdx":Kj,"../../content/s2-gtm/s2.04-channel-discount.mdx":Gj,"../../content/s2-gtm/s2.05-own-vs-third-party.mdx":Vj,"../../content/s2-gtm/s2.06-marketing-floor.mdx":Qj,"../../content/s2-gtm/s2.07-store-rent-only-own.mdx":Zj,"../../content/s2-gtm/s2.08-flat-output-rising-headcount.mdx":Xj,"../../content/s3-mgmt/s3.01-loaded-cost.mdx":Fj,"../../content/s3-mgmt/s3.02-span-of-control.mdx":Wj,"../../content/s3-mgmt/s3.03-tax-and-loss-carryforward.mdx":Jj,"../../content/s3-mgmt/s3.04-cash-is-not-profit.mdx":eN,"../../content/s3-mgmt/s3.05-depreciation.mdx":tN,"../../content/s3-mgmt/s3.06-discount-rate.mdx":nN,"../../content/s3-mgmt/s3.07-terminal-value-trap.mdx":aN,"../../content/s3-mgmt/s3.08-runway-and-peak.mdx":rN}),Zr=Object.values(uN).map(oN).sort((e,t)=>e.session-t.session||e.order-t.order);function wc(e){return Zr.filter(t=>t.session===e)}const cN=new Map(Zr.map(e=>[e.id,e.session]));function dN(e,t){const n=e[t];return n==="read"||n==="done"}const sd={done:"#16a34a",partial:"#d97706",todo:"#cbd5e1"},fN={done:{zh:"已完成",en:"Done"},partial:{zh:"進行中",en:"In progress"},todo:{zh:"未開始",en:"Not started"}};function ld(e,t){const n=fN[e];return n?v(n,t):e}const hN=(()=>{const e=new Map;for(const t of Zr)for(const n of t.drivers){const a=e.get(n)??[];a.includes(t.id)||a.push(t.id),e.set(n,a)}return e})();function mN(e){return hN.get(e)??[]}function F0(e){const t=cN.get(e);if(t!==1&&t!==2&&t!==3)return;const a=wc(t).findIndex(r=>r.id===e);if(!(a<0))return{session:t,unitIndex:a}}function pN(e,t){var c;const n=e.fields.length,a=e.fields.filter(f=>t.values[f]!==void 0).length,r=(((c=e.plannedLessons)==null?void 0:c.length)??0)>0;if(e.lessons.length===0)return{status:"todo",filled:a,total:n,planned:r};const i=e.lessons.every(f=>dN(t.progress,f));return{status:i&&a===n?"done":a>0||i?"partial":"todo",filled:a,total:n,planned:r}}function Vv(e){const t=e.filter(n=>!n.progress.planned&&n.item.reserved!==!0).map(n=>n.progress.status);return t.length===0?"todo":t.every(n=>n==="done")?"done":t.some(n=>n!=="todo")?"partial":"todo"}function Qv(e){return!e.progress.planned&&e.item.reserved!==!0&&e.item.crossListedWith===void 0}function W0(e,t){const n=e.map(f=>{const h=f.items.map(g=>({item:g,progress:pN(g,t),target:g.lessons.length>0?F0(g.lessons[0]):void 0})),p=h.filter(Qv);return{section:f,rows:h,done:p.filter(g=>g.progress.status==="done").length,total:p.length}}),a=n.flatMap(f=>f.rows).filter(Qv),r=a.filter(f=>f.progress.status==="done").length,i=a.length,l=i===0?0:Math.round(r/i*100),c=a.find(f=>f.progress.status!=="done"&&f.target!==void 0)??null;return{sections:n,overallDone:r,overallTotal:i,overallPct:l,next:c}}function Zv(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return e;const n=a=>String(a).padStart(2,"0");return`${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())} ${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}const gx={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},yN=["kpi","projection","investment","customers","funding","strategy"],rs={...gx,width:"100%",textAlign:"left",height:"auto",padding:"8px 10px",display:"flex",alignItems:"center",gap:8},Dl={...gx,width:"100%",textAlign:"left",height:"auto",padding:"6px 10px",whiteSpace:"normal"},Iu={display:"flex",flexDirection:"column",gap:6,marginTop:6},vN={fontSize:12,padding:"2px 8px",borderRadius:9999,flex:"none"};function gN({progress:e,values:t,onOpenItem:n,lang:a="zh",onLangChange:r,onOpenTool:i,planInfo:l,plansList:c,planOpened:f=!1,onSwitchPlan:h,onDeletePlan:p,onNewPlan:g,onLogout:y,mediaHasVideo:S,mediaHasHandout:w,onPlayVideo:z,onOpenHandout:R,onOpenAdmin:N,isAdmin:j=!1,logoUrl:M,onOpenReport:_,companyName:$,userName:P,disclaimer:I}){const ee=W0(Qi,{progress:e,values:t}),he=v(x.brand,a),[re,Ce]=H.useState({}),[st,yt]=H.useState(!1),[tt,De]=H.useState(""),[ne,pe]=H.useState(""),[W,de]=H.useState(""),[V,ie]=H.useState("0.0"),[xe,Ve]=H.useState(null),[Pe,nt]=H.useState(null),Pt=H.useRef(null),ft=()=>{(async()=>{try{const{filename:te,json:Be}=await Oj(),ht=URL.createObjectURL(new Blob([Be],{type:"application/json"})),_t=document.createElement("a");_t.href=ht,_t.download=te,document.body.appendChild(_t),_t.click(),_t.remove(),URL.revokeObjectURL(ht),nt(`${v(x.menu.backup.done,a)}：${te}`)}catch(te){nt(`${v(x.menu.backup.failed,a)}：${String(te)}`)}})()},sn=te=>{(async()=>{try{const Be=await te.text();if(!window.confirm(v(x.menu.backup.confirm,a)))return;const ht=await _j(Be);nt(`${v(x.menu.backup.restored,a)}：${ht.users} ${v(x.menu.backup.accounts,a)} · ${ht.plans} ${v(x.menu.backup.plans,a)}`),window.sessionStorage.removeItem(yx),window.location.reload()}catch(Be){nt(`${v(x.menu.backup.failed,a)}：${String(Be)}`)}})()},[ae,jt]=H.useState(""),[Nn,ye]=H.useState(!1),ge=te=>re[te]===!0,Ue=te=>{Ce(Be=>({...Be,[te]:!(Be[te]??!1)}))};return s.jsxs("div",{className:"shell menu-shell",children:[s.jsxs("header",{className:"shell-header menu-topbar","data-menu-topbar":!0,children:[s.jsx(Ko,{companyName:$,userName:P,size:16,weight:600,color:"#111827"}),M!==void 0&&s.jsx("img",{"data-brand-logo":!0,src:M,alt:"Vental",style:{maxHeight:28,maxWidth:140,objectFit:"contain"}}),s.jsx("span",{className:"header-spacer"}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"menu-lang",children:[v(x.language,a),s.jsxs("select",{id:"menu-lang",value:a,onChange:te=>r==null?void 0:r(te.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-logout":!0,onClick:y,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(x.home.logout,a)})]}),s.jsxs("nav",{className:"menu-nav","data-side-nav":!0,"aria-label":he,children:[ee.sections.map(te=>{const Be=`course:${te.section.id}`,ht=ge(Be);return s.jsxs("div",{"data-nav-id":Be,"data-nav-expanded":ht?"true":"false",children:[s.jsxs("button",{type:"button","data-nav-toggle":!0,"data-section-header":!0,onClick:()=>Ue(Be),style:rs,children:[s.jsx("span",{style:{fontWeight:700},children:v(te.section.title,a)}),s.jsx("span",{"data-section-status":!0,style:{...vN,background:sd[Vv(te.rows)]??"#cbd5e1",color:"#ffffff"},children:ld(Vv(te.rows),a)}),s.jsxs("span",{style:{marginLeft:"auto",flex:"none",fontSize:12},children:["（",te.done," / ",te.total,"）"]})]}),ht&&s.jsx("div",{"data-nav-children":!0,style:Iu,children:te.rows.map(_t=>s.jsx(bN,{row:_t,lang:a,onOpenItem:n},_t.item.id))})]},Be)}),s.jsx("button",{type:"button","data-nav-id":"simulation",onClick:()=>i==null?void 0:i("simulation"),style:rs,children:v(x.tools.simulation,a)}),s.jsxs("div",{"data-nav-id":"reporting","data-nav-expanded":ge("reporting")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Ue("reporting"),style:rs,children:s.jsx("span",{style:{fontWeight:700},children:v(x.tools.reporting,a)})}),ge("reporting")&&s.jsx("div",{"data-nav-children":!0,style:Iu,children:yN.map(te=>s.jsx("button",{type:"button","data-nav-id":`report:${te}`,onClick:()=>_==null?void 0:_(te),style:Dl,children:v(x.reports[te],a)},te))})]}),s.jsxs("div",{"data-nav-id":"videos","data-nav-expanded":ge("videos")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,onClick:()=>Ue("videos"),style:rs,children:s.jsx("span",{style:{fontWeight:700},children:v(x.downloads.videoHeading,a)})}),ge("videos")&&s.jsxs("div",{"data-nav-children":!0,style:Iu,children:[s.jsx("button",{type:"button","data-nav-id":"video:course-intro","data-video-template-slot":!0,"data-nav-dim":S!=null&&S.intro?void 0:"true",disabled:!(S!=null&&S.intro),onClick:()=>z==null?void 0:z("course-intro"),style:{...Dl,opacity:S!=null&&S.intro?1:.55},children:v(x.teaching.videoTemplate,a)}),jo.map((te,Be)=>{var _t;const ht=((_t=S==null?void 0:S.modules)==null?void 0:_t[te.id])??!1;return s.jsx("button",{type:"button","data-nav-id":`video:module:${te.id}`,"data-video-module-slot":te.id,"data-nav-dim":ht?void 0:"true",disabled:!ht,onClick:()=>z==null?void 0:z(`module:${te.id}`),style:{...Dl,opacity:ht?1:.55},children:v(x.downloads.videoSlot,a).replace("{n}",String(Be+1))},te.id)})]})]}),s.jsxs("div",{"data-nav-id":"scripts","data-nav-expanded":ge("scripts")?"true":"false",children:[s.jsx("button",{type:"button","data-nav-toggle":!0,"data-handouts-heading":!0,onClick:()=>Ue("scripts"),style:rs,children:s.jsx("span",{style:{fontWeight:700},children:v(x.downloads.scriptHeading,a)})}),ge("scripts")&&s.jsx("div",{"data-nav-children":!0,"data-handouts":!0,style:Iu,children:jo.map((te,Be)=>w!=null&&w[te.id]?s.jsxs("button",{type:"button","data-handout-override":te.id,onClick:()=>R==null?void 0:R(te.id),style:{...Dl},children:[Be+1,". ",v(te.title,a)]},te.id):s.jsxs("a",{"data-handout-id":te.id,href:`./handouts/${te.file}`,download:!0,style:{...Dl,textDecoration:"none"},children:[Be+1,". ",v(te.title,a)]},te.id))})]}),j&&s.jsx("button",{type:"button","data-nav-id":"admin",onClick:()=>N==null?void 0:N(),style:rs,children:v(x.admin.entry,a)})]}),s.jsxs("main",{className:"shell-main menu-main",children:[s.jsx("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:s.jsx("h1",{style:{margin:0},children:he})}),s.jsx("p",{"data-designed-by":!0,style:{margin:"2px 0 0",fontSize:13,color:"#6b7280"},children:v(x.home.designedBy,a)}),l!==void 0&&s.jsxs("div",{"data-plan-identity":!0,style:{display:"flex",alignItems:"baseline",gap:8,flexWrap:"wrap",marginTop:8},children:[s.jsx("span",{"data-plan-bar-name":!0,style:{fontWeight:700,fontSize:14},children:l.name!==""?l.name:v(x.reporting.notFilled,a)}),s.jsxs("span",{"data-plan-bar-version":!0,style:{fontSize:12,color:"#16a34a"},children:[v(x.version.label,a)," ",l.version??"—"]}),l.updatedAt!==void 0&&s.jsxs("span",{"data-plan-loaded-updated":!0,style:{fontSize:12,color:"#6b7280"},children:[v(x.version.loaded,a)," ",Zv(l.updatedAt)]}),s.jsxs("span",{"data-plan-progress":!0,style:{marginLeft:"auto",fontSize:12,color:"#6b7280"},children:[v(x.home.totalProgress,a)," ",ee.overallPct,"%"]})]}),c!==void 0&&s.jsxs("section",{"data-plans-section":!0,style:{marginTop:16},"aria-label":v(x.version.plansHeading,a),children:[s.jsx("h2",{style:{fontSize:16},children:v(x.version.plansHeading,a)}),s.jsxs("div",{"data-plan-table":!0,style:{width:"100%",border:"1px solid #e2e8f0",borderRadius:8,overflow:"hidden"},children:[s.jsxs("div",{"data-plan-head":!0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 70px",gap:8,padding:"6px 10px",background:"#f1f5f9",fontSize:12,fontWeight:700},children:[s.jsx("span",{children:v(x.version.nameCol,a)}),s.jsx("span",{children:v(x.version.usage,a)}),s.jsx("span",{children:v(x.version.completedBy,a)}),s.jsx("span",{children:v(x.version.label,a)}),s.jsx("span",{children:v(x.version.lastUsed,a)}),s.jsx("span",{})]}),c.map(te=>s.jsxs("div",{"data-plan-row":!0,"data-plan-current":te.id===(l==null?void 0:l.id)?"true":void 0,"data-plan-highlight":f&&te.id===(l==null?void 0:l.id)?"true":void 0,style:{display:"grid",gridTemplateColumns:"minmax(140px, 2fr) minmax(120px, 1.5fr) minmax(90px, 1fr) 70px minmax(90px, 1fr) 64px",gap:8,alignItems:"center",padding:"6px 10px",borderTop:"1px solid #e2e8f0",background:f&&te.id===(l==null?void 0:l.id)?"#ecfdf5":"#ffffff",boxShadow:f&&te.id===(l==null?void 0:l.id)?"inset 3px 0 0 #16a34a":void 0,fontSize:12},children:[s.jsxs("span",{"data-plan-cell-name":!0,style:{whiteSpace:"normal",fontWeight:f&&te.id===(l==null?void 0:l.id)?700:void 0},children:[te.name!==""?te.name:v(x.reporting.notFilled,a),te.id===(l==null?void 0:l.id)&&s.jsx("span",{"data-plan-current-chip":!0,style:{fontSize:12,color:"#16a34a",marginLeft:6},children:v(x.version.current,a)})]}),s.jsx("span",{"data-plan-usage":!0,children:te.versionNote!==void 0&&te.versionNote!==""?te.versionNote:v(x.reporting.notFilled,a)}),s.jsx("span",{"data-plan-completedby":!0,children:te.preparedByName!==void 0&&te.preparedByName!==""?te.preparedByName:v(x.reporting.notFilled,a)}),s.jsx("span",{"data-plan-cell-version":!0,children:te.version??"—"}),s.jsx("span",{"data-plan-lastused":!0,children:te.updatedAt!==void 0?Zv(te.updatedAt):"—"}),s.jsxs("span",{style:{display:"flex",gap:6,justifyContent:"center"},children:[s.jsx("button",{type:"button","data-plan-open":te.id,"aria-label":v(x.version.open,a),title:v(x.version.open,a),onClick:()=>h==null?void 0:h(te.id),style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #e2e8f0",borderRadius:6,background:"#ffffff",color:"#334155",cursor:"pointer"},children:s.jsx("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:s.jsx("path",{d:"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"})})}),s.jsx("button",{type:"button","data-plan-delete":te.id,"aria-label":v(x.version.delete,a),title:v(x.version.delete,a),onClick:()=>{Ve(te),jt(""),ye(!1)},style:{width:28,height:26,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:0,border:"1px solid #fecaca",borderRadius:6,background:"#ffffff",color:"#dc2626",cursor:"pointer"},children:s.jsxs("svg",{viewBox:"0 0 24 24",width:15,height:15,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[s.jsx("path",{d:"M3 6h18"}),s.jsx("path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}),s.jsx("path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}),s.jsx("path",{d:"M10 11v6"}),s.jsx("path",{d:"M14 11v6"})]})})]})]},te.id))]}),xe!==null&&s.jsxs("div",{"data-delete-dialog":!0,role:"dialog","aria-label":v(x.version.delete,a),style:{marginTop:10,border:"1px solid #fca5a5",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("p",{style:{margin:0,fontSize:12,fontWeight:700},children:[v(x.version.deleteHeading,a),xe.name!==""?xe.name:v(x.reporting.notFilled,a)]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.startup.password,a),s.jsx("input",{type:"password","data-delete-password":!0,value:ae,onChange:te=>jt(te.currentTarget.value),style:{marginTop:2}})]}),Nn&&s.jsx("p",{"data-delete-error":!0,style:{margin:0,fontSize:12,color:"#dc2626"},children:v(x.version.deleteWrong,a)}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-delete-confirm":!0,disabled:ae==="",onClick:()=>{(async()=>await(p==null?void 0:p(xe.id,ae))?(Ve(null),jt(""),ye(!1)):ye(!0))()},style:{fontSize:12,padding:"4px 10px",color:"#dc2626"},children:v(x.version.delete,a)}),s.jsx("button",{type:"button","data-delete-cancel":!0,onClick:()=>{Ve(null),jt(""),ye(!1)},style:{fontSize:12,padding:"4px 10px"},children:v(x.version.cancel,a)})]})]}),s.jsx("button",{type:"button","data-plan-new":!0,onClick:()=>{yt(!0),De(""),pe(""),de(""),ie("0.0")},style:{marginTop:8,fontSize:12,padding:"4px 10px"},children:v(x.version.newPlan,a)}),st&&s.jsxs("div",{"data-newplan-dialog":!0,role:"dialog","aria-label":v(x.version.newPlan,a),style:{marginTop:10,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.version.planName,a),s.jsx("input",{"data-newplan-name":!0,value:tt,onChange:te=>De(te.currentTarget.value),placeholder:v(x.version.planName,a),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.version.usage,a),s.jsx("input",{"data-newplan-usage":!0,value:ne,onChange:te=>pe(te.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.version.completedBy,a),s.jsx("input",{"data-newplan-completedby":!0,value:W,onChange:te=>de(te.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.version.label,a),s.jsx("input",{"data-newplan-version":!0,value:V,onChange:te=>ie(te.currentTarget.value),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-newplan-confirm":!0,disabled:tt.trim()==="",onClick:()=>{g==null||g({name:tt.trim(),usage:ne.trim(),completedBy:W.trim(),version:V.trim()!==""?V.trim():"0.0"}),yt(!1),De(""),pe(""),de(""),ie("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(x.version.create,a)}),s.jsx("button",{type:"button","data-newplan-cancel":!0,onClick:()=>{yt(!1),De(""),pe(""),de(""),ie("0.0")},style:{fontSize:12,padding:"4px 10px"},children:v(x.version.cancel,a)})]})]})]}),s.jsxs("p",{style:{marginTop:16},children:[v(x.home.totalProgress,a)," ",s.jsxs("strong",{children:[ee.overallPct,"%"]}),v(x.home.doneOf,a).replace("{done}",String(ee.overallDone)).replace("{total}",String(ee.overallTotal))]}),s.jsx("div",{role:"progressbar","aria-label":v(x.home.totalProgress,a),"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":ee.overallPct,style:{background:"#e2e8f0",borderRadius:9999,height:10,maxWidth:480},children:s.jsx("div",{style:{width:`${ee.overallPct}%`,background:"#16a34a",height:10,borderRadius:9999}})}),s.jsxs("section",{"data-disclaimer":!0,style:{marginTop:24},children:[s.jsx("h2",{style:{fontSize:16},children:v(x.disclaimer.heading,a)}),s.jsx("p",{className:"hint",style:{whiteSpace:"pre-wrap",fontSize:12},children:I??Om})]})]}),s.jsxs("footer",{className:"shell-footer",style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"baseline"},children:[s.jsx("span",{children:v(x.home.footer,a)}),s.jsx("button",{type:"button","data-backup-export":!0,onClick:ft,style:{fontSize:12,padding:"2px 8px"},children:v(x.menu.backup.export,a)}),s.jsx("button",{type:"button","data-backup-import":!0,onClick:()=>{var te;return(te=Pt.current)==null?void 0:te.click()},style:{fontSize:12,padding:"2px 8px"},children:v(x.menu.backup.import,a)}),s.jsx("input",{ref:Pt,type:"file",accept:"application/json,.json","data-backup-file":!0,style:{display:"none"},onChange:te=>{var ht;const Be=(ht=te.currentTarget.files)==null?void 0:ht[0];te.currentTarget.value="",Be!==void 0&&sn(Be)}}),Pe!==null&&s.jsx("span",{"data-backup-status":!0,style:{fontSize:12,color:"#2563eb"},children:Pe}),s.jsx("span",{"data-footer-copyright":!0,style:{marginLeft:"auto"},children:v(x.home.copyright,a)})]})]})}function bN({row:e,lang:t,onOpenItem:n}){const{item:a,progress:r,target:i}=e,l=r.planned||a.reserved===!0||i===void 0,c=r.planned?v(x.menu.planned,t):a.reserved===!0?v(x.menu.reserved,t):r.total>0?v(x.home.fieldsOf,t).replace("{done}",String(r.filled)).replace("{total}",String(r.total)):"";return s.jsxs("button",{type:"button","data-item-row":!0,disabled:l,"aria-label":`${v(a.title,t)}：${ld(r.status,t)}`,onClick:()=>{i!==void 0&&n(i)},style:{display:"flex",alignItems:"center",gap:8,width:"100%",padding:"8px 10px",border:"1px solid #e2e8f0",borderRadius:8,background:"#ffffff",textAlign:"left",whiteSpace:"normal",opacity:l?.55:1},children:[s.jsx("span",{"aria-hidden":!0,style:{width:10,height:10,borderRadius:"50%",background:sd[r.status]??"#cbd5e1",flex:"none"}}),s.jsx("span",{style:{flex:"1 1 auto",whiteSpace:"normal"},children:v(a.title,t)}),c!==""&&s.jsx("span",{style:{flex:"none",whiteSpace:"nowrap",fontSize:12},children:c})]})}const bx={"rs-create":{zh:"建立收入流",en:"Create a revenue stream"},"rs-name":{zh:"幫收入流命名",en:"Name the revenue stream"},"rs-value-prop":{zh:"目標價值主張",en:"Target value proposition"},"rs-component":{zh:"組合元件",en:"Bundle components"},"tech-capex":{zh:"資本支出",en:"Capital expenditure"},"tech-dev":{zh:"研發團隊",en:"Development team"},"support-service":{zh:"支援與服務團隊",en:"Support and service team"},"pricing-guide":{zh:"定價決策",en:"Pricing decisions"}},xN={"rs-create":{zh:"一條收入流就是一組獨立收費、獨立交付的產品線。先想清楚客戶買的到底是什麼，再按下新增。這個模型最多支援三條收入流；留一條也夠開始。",en:"A revenue stream is one product line that is priced and delivered on its own. Be clear about what the customer actually buys, then add the stream. The model supports up to three; one is enough to start."},"rs-name":{zh:"用客戶聽得懂的名字命名，不要用內部專案代號。名字會出現在選單、定價頁與報告裡，之後隨時可以改。",en:"Name the revenue stream in words your customers understand, not internal project codes. The name appears in the menu, the pricing tab and the report; you can change it any time."},"rs-value-prop":{zh:"一句話寫下：客戶買這條收入流，想達成什麼目標。寫不清楚，後面的定價與元件取捨就沒有依據。",en:"Write one line: what does the customer achieve by buying this stream? If this is unclear, every later pricing and component trade-off loses its anchor."},"rs-component":{zh:"一起定價、一起交付的東西就是一個元件。每條收入流至少要有一個核心技術元件；每個元件都要寫下為什麼組進來，說不出理由的元件就先不要放。",en:"Whatever is priced and delivered together is one component. Each stream needs at least one core-technology component, and every component needs a written reason for being bundled; if you cannot say why, leave it out."},"tech-capex":{zh:"資本支出是買下去可以用很多年的東西，例如設備。用方法選單決定怎麼算，也可以自己逐填每年金額。這裡的選擇影響折舊與現金流，不影響收入。",en:"Capital expenditure is something you buy once and use for years, like equipment. Pick a method or fill the yearly amounts yourself. This choice affects depreciation and cash flow, not revenue."},"tech-dev":{zh:"研發團隊是做出產品的人。先填主管月薪與管理幅度，再列各個角色的人數與薪資；人數可以按季填，也可以讓模型自己推。",en:"The development team builds the product. Start with the manager salary and span of control, then list each role's headcount and salary. Headcount can be filled per quarter or derived by the model."},"support-service":{zh:"支援與服務團隊讓客戶真的用得起來。它通常是成本，但好的服務會拉高回購率；先照實填人數與薪資，之後在定價頁回頭看服務要不要收費。",en:"The support and service team makes customers successful. It is usually a cost, but good service lifts renewal rates. Fill the headcount and salaries honestly first; revisit pricing for service later."},"pricing-guide":{zh:"定價決策決定公司能不能活下來。先替每個元件填起始價格與每年調價，再逐項填五年毛利率；通路折扣與收費模式（合約年數、續約率）會直接進模型算出收入與毛利。每個子分頁都有說明欄，寫下你這樣定價的理由。",en:"Pricing decides whether the company survives. Start with each component's initial price and yearly changes, then fill the five-year gross margins; channel discounts and the pricing model (contract term, renewal rate) feed the model directly. Every sub-tab has a notes area — write down why you priced it this way."}},Mm={"rs-create":"handouts/handout-1-opportunity-analysis.pdf","pricing-guide":"handouts/handout-3-price-planning.pdf"},rh=["rs-create","rs-name","rs-value-prop","rs-component","pricing-guide","tech-capex","tech-dev","support-service"],SN={"s1.08-rd-investment":["tech-capex"],"s1.09-team-and-span":["tech-dev"],"s1.10-service-cost-to-serve":["support-service"],"s1.11-opportunity-analysis":["rs-create","rs-name","rs-value-prop","rs-component"],"s1.12-pricing-model":["pricing-guide"]};function wN(){return Zr.map(e=>({unitId:e.id,title:e.title}))}const Xv=wN(),Fv=["s1.11-opportunity-analysis","s1.12-pricing-model"],Wv=jo.map(e=>e.id);function TN({lang:e,onBack:t,onChanged:n,onLogout:a,userName:r,companyName:i}){const[l,c]=H.useState(!1),[f,h]=H.useState(!1),[p,g]=H.useState({}),[y,S]=H.useState(null),[w,z]=H.useState({}),[R,N]=H.useState([]),[j,M]=H.useState(""),[_,$]=H.useState(""),[P,I]=H.useState(""),[ee,he]=H.useState("user"),[re,Ce]=H.useState(null),[st,yt]=H.useState(null),[tt,De]=H.useState(()=>Object.fromEntries(rh.map(K=>[K,Mm[K]!==void 0?"default":"none"]))),[ne,pe]=H.useState({}),[W,de]=H.useState({}),[V,ie]=H.useState({});H.useEffect(()=>{let K=!1;return(async()=>{h(await fn(yc)!==void 0),c(!0);const le={};for(const Mt of Xv){const _a=await lx(Mt.unitId);_a!==void 0&&(le[Mt.unitId]=_a)}K||g(le);const ze={};for(const Mt of Wv)ze[Mt]=await fn(lo(Mt))!==void 0;K||z(ze);const Ut={},Kt={},ln={};for(const Mt of rh){const _a=await fn(vc(Mt));Ut[Mt]=(_a==null?void 0:_a.url)===""?"cleared":_a!==void 0?"uploaded":Mm[Mt]!==void 0?"default":"none",Kt[Mt]=await fn(gc(Mt))!==void 0;const Zo=await rl(bc(Mt));if(Zo!==void 0)try{const fa=JSON.parse(Zo);ln[Mt]={zh:fa.zh??"",en:fa.en??""}}catch{}}K||(De(Ut),pe(Kt),de(ln));const nr={};for(const Mt of Fv)nr[Mt]=await fn(Pl(Mt))!==void 0;K||ie(nr);const Fr=await rl("disclaimer");K||S(Fr??Om),K||N(await Il())})(),()=>{K=!0}},[]);const xe=()=>{n==null||n()},Ve=(K,le)=>{le!==""&&(async()=>(await zs(K,le),xe()))()},Pe=(K,le)=>{(async()=>(await Ml(K,le),xe()))()},nt=(K,le)=>{(async()=>(le===""?await qv(K):await fj(K,le),g(ze=>({...ze,[K]:le})),xe()))()},Pt=K=>{(async()=>(await qv(K),g(le=>{const ze={...le};return delete ze[K],ze}),xe()))()},ft=()=>{y===null||y===""||(async()=>(await rd("disclaimer",y),xe()))()},sn=()=>{(async()=>(await Yv("disclaimer"),S(Om),xe()))()},ae=(K,le)=>{(async()=>(await Ml(lo(K),le),z(ze=>({...ze,[K]:!0})),xe()))()},jt=K=>{(async()=>(await Pu(lo(K)),z(le=>({...le,[K]:!1})),xe()))()},Nn=(K,le)=>{(async()=>(await Ml(vc(K),le),De(ze=>({...ze,[K]:"uploaded"})),xe()))()},ye=K=>{(async()=>(await zs(vc(K),""),De(le=>({...le,[K]:"cleared"})),xe()))()},ge=(K,le)=>{(async()=>(await zs(gc(K),le),pe(ze=>({...ze,[K]:!0})),xe()))()},Ue=K=>{(async()=>(await Pu(gc(K)),pe(le=>({...le,[K]:!1})),xe()))()},te=(K,le)=>{le!==""&&(async()=>(await zs(Pl(K),le),ie(ze=>({...ze,[K]:!0})),xe()))()},Be=K=>{(async()=>(await Pu(Pl(K)),ie(le=>({...le,[K]:!1})),xe()))()},ht=(K,le)=>{(async()=>(await Ml(Pl(K),le),ie(ze=>({...ze,[K]:!0})),xe()))()},_t=K=>{const le=W[K]??{zh:"",en:""};(async()=>(await rd(bc(K),JSON.stringify({zh:le.zh,en:le.en})),xe()))()},Se=K=>{(async()=>(await Yv(bc(K)),de(le=>({...le,[K]:{zh:"",en:""}})),xe()))()},Xr=(K,le)=>{(async()=>(await wj(K,le),xe()))()},tr=()=>{j===""||_===""||(Ce(null),(async()=>{if(await Kv(j,_,P===""?void 0:P,ee==="admin"?"admin":void 0)==="exists"){Ce(v(x.admin.userExists,e));return}N(await Il()),M(""),$(""),I(""),he("user")})())},[yn,Ie]=H.useState(""),[qn,ve]=H.useState(""),Oe=()=>{yn===""||qn===""||(yt(null),(async()=>{if(await Kv(yn.trim(),qn,void 0,"admin")==="exists"){yt(v(x.admin.userExists,e));return}N(await Il()),Ie(""),ve("")})())},It=K=>{(async()=>(await Ml(yc,K),h(!0),xe()))()},At=()=>{(async()=>(await Pu(yc),h(!1),xe()))()},na=(K,le)=>{(async()=>(await Tj(K,le),N(await Il())))()};return s.jsx("div",{className:"shell",children:s.jsxs("main",{className:"shell-main","data-admin-screen":!0,children:[s.jsxs("header",{style:{display:"flex",alignItems:"baseline",gap:12,flexWrap:"wrap"},children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:v(x.admin.title,e)}),s.jsx(Ko,{companyName:i,userName:r})]}),s.jsx("button",{type:"button","data-admin-back":!0,onClick:t,style:{fontSize:12,padding:"4px 10px"},children:v(x.home.backToMenu,e)}),s.jsx("button",{type:"button","data-admin-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(x.home.logout,e)})]}),l&&s.jsxs("div",{"data-admin-panel":!0,style:{marginTop:12,display:"flex",flexDirection:"column",gap:16},children:[s.jsxs("section",{"data-admin-logo-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.logoHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(x.admin.logoHint,e)}),s.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"},children:[s.jsxs("label",{style:{fontSize:12},children:[v(x.admin.logoUpload,e),s.jsx("input",{"data-admin-logo":!0,type:"file",accept:"image/*",onChange:K=>{var ze;const le=(ze=K.currentTarget.files)==null?void 0:ze[0];le!==void 0&&It(le),K.currentTarget.value=""},style:{marginLeft:6}})]}),f&&s.jsx("button",{type:"button","data-admin-logo-clear":!0,onClick:At,style:{fontSize:12,padding:"4px 10px"},children:v(x.admin.logoClear,e)})]})]}),s.jsxs("section",{"data-admin-disclaimer-section":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.disclaimerHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(x.admin.disclaimerHint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:4,maxWidth:720},children:[s.jsx("textarea",{"data-admin-disclaimer":!0,rows:5,value:y??"",onChange:K=>S(K.currentTarget.value),style:{fontSize:12}}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-admin-disclaimer-save":!0,disabled:y===null||y==="",onClick:ft,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(x.admin.saveDisclaimer,e)}),s.jsx("button",{type:"button","data-admin-disclaimer-clear":!0,onClick:sn,style:{fontSize:12,padding:"4px 10px",alignSelf:"flex-start"},children:v(x.admin.resetDisclaimer,e)})]})]})]}),s.jsxs("section",{"data-admin-intro-row":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.courseIntro,e)}),s.jsx(jN,{lang:e,onSaved:xe})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.moduleVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:8},children:Wv.map((K,le)=>s.jsx(NN,{handoutId:K,index:le+1,lang:e,hasPdf:w[K]??!1,onPdf:ze=>ae(K,ze),onClearPdf:()=>jt(K),onSaved:xe},K))})]}),s.jsxs("section",{children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.lessonVideos,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Xv.map(K=>s.jsx(ON,{lesson:K,lang:e,override:p[K.unitId]??"",onUrl:le=>Ve(K.unitId,le),onUpload:le=>Pe(K.unitId,le),onSaveOverride:le=>nt(K.unitId,le),onClearOverride:()=>Pt(K.unitId)},K.unitId))})]}),s.jsxs("section",{"data-admin-topics":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.topics.topicsHeading,e)}),s.jsx("p",{className:"hint",children:v(x.admin.topics.topicsHint,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:rh.map(K=>s.jsx(EN,{topicId:K,lang:e,docState:tt[K]??"none",hasVideo:ne[K]??!1,guide:W[K]??{zh:"",en:""},onGuide:le=>de(ze=>{var Ut,Kt;return{...ze,[K]:{zh:((Ut=ze[K])==null?void 0:Ut.zh)??"",en:((Kt=ze[K])==null?void 0:Kt.en)??"",...le}}}),onDoc:le=>Nn(K,le),onClearDoc:()=>ye(K),onVideo:le=>ge(K,le),onClearVideo:()=>Ue(K),onSaveGuide:()=>_t(K),onResetGuide:()=>Se(K)},K))})]}),s.jsxs("section",{"data-admin-lessons":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.lessonsHeading,e)}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:Fv.map(K=>s.jsx(zN,{unitId:K,lang:e,hasVideo:V[K]??!1,onUrl:le=>te(K,le),onClear:()=>Be(K),onUpload:le=>ht(K,le)},K))})]}),s.jsxs("section",{"data-admin-users":!0,children:[s.jsx("h2",{style:{fontSize:14,margin:"0 0 6px"},children:v(x.admin.usersHeading,e)}),s.jsx("p",{className:"hint",style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(x.admin.usersHint,e)}),s.jsx("p",{"data-admin-user-hint":!0,style:{fontSize:11,color:"#6b7280",margin:"0 0 6px"},children:v(x.admin.userResetHint,e)}),s.jsxs("div",{"data-admin-user-new":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",marginBottom:8},children:[s.jsxs("label",{"data-admin-field":"name",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 120px",minWidth:120},children:[v(x.admin.userNewName,e),s.jsx("input",{"data-admin-user-new-name":!0,value:j,placeholder:v(x.admin.userNewName,e),onChange:K=>M(K.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"password",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 140px",minWidth:140},children:[v(x.admin.userNewPassword,e),s.jsx("input",{"data-admin-user-new-password":!0,type:"password",value:_,placeholder:v(x.admin.userNewPassword,e),onChange:K=>$(K.currentTarget.value)})]}),s.jsxs("label",{"data-admin-field":"company",style:{display:"flex",flexDirection:"column",gap:2,flex:"1 1 160px",minWidth:160},children:[v(x.admin.userNewCompany,e),s.jsx("input",{"data-admin-user-new-company":!0,value:P,placeholder:v(x.admin.userNewCompany,e),onChange:K=>I(K.currentTarget.value)})]}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center",fontSize:12},children:[s.jsx("input",{type:"checkbox","data-admin-user-new-role":!0,checked:ee==="admin",onChange:K=>he(K.currentTarget.checked?"admin":"user")}),v(x.admin.roleAdmin,e)]}),s.jsx("button",{type:"button","data-admin-user-new-create":!0,disabled:j===""||_==="",onClick:tr,style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.userNewCreate,e)})]}),re!==null&&s.jsx("p",{"data-admin-user-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:re}),s.jsxs("div",{"data-admin-backup":!0,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",border:"1px dashed #cbd5e1",borderRadius:8,padding:"6px 8px",marginBottom:8},children:[s.jsx("span",{style:{fontWeight:700},children:v(x.admin.backupHeading,e)}),s.jsx("input",{"data-admin-backup-name":!0,value:yn,placeholder:v(x.admin.backupId,e),onChange:K=>Ie(K.currentTarget.value),style:{flex:"1 1 180px",minWidth:180}}),s.jsx("input",{"data-admin-backup-password":!0,type:"password",value:qn,placeholder:v(x.admin.backupPassword,e),onChange:K=>ve(K.currentTarget.value),style:{flex:"1 1 140px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-backup-create":!0,disabled:yn===""||qn==="",onClick:Oe,style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.backupCreate,e)})]}),st!==null&&s.jsx("p",{"data-admin-backup-error":!0,role:"alert",style:{color:"#dc2626",fontSize:12,margin:"4px 0 0"},children:st}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:R.map(K=>s.jsx(CN,{username:K.username,company:K.company??"",role:K.role,lang:e,onReset:Xr,onCompany:na},K.username))})]})]})]})})}function EN({topicId:e,lang:t,docState:n,hasVideo:a,guide:r,onGuide:i,onDoc:l,onClearDoc:c,onVideo:f,onClearVideo:h,onSaveGuide:p,onResetGuide:g}){const[y,S]=H.useState(""),w=x.admin.topics;return s.jsxs("div",{"data-admin-topic-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:v(bx[e],t)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:v(w.docLabel,t)}),n==="default"&&s.jsx("span",{children:v(w.docDefault,t)}),n==="uploaded"&&s.jsx("span",{children:v(w.docUploaded,t)}),n==="cleared"&&s.jsx("span",{children:v(w.docCleared,t)}),s.jsx("input",{type:"file",accept:"application/pdf","data-topic-doc-upload":e,onChange:z=>{var N;const R=(N=z.target.files)==null?void 0:N[0];R!==void 0&&l(R),z.target.value=""}}),n!=="none"&&s.jsx("button",{type:"button","data-topic-doc-clear":e,onClick:c,children:v(w.docClear,t)})]}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{children:v(w.videoLabel,t)}),s.jsx("input",{type:"text","data-topic-video-url":e,value:y,placeholder:v(x.admin.videoUrl,t),onChange:z=>S(z.currentTarget.value)}),s.jsx("button",{type:"button","data-topic-video-save":e,onClick:()=>{y!==""&&(f(y),S(""))},children:v(x.admin.saveUrl,t)}),a&&s.jsx("button",{type:"button","data-topic-video-clear":e,onClick:h,children:v(x.admin.clear,t)})]}),s.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:4},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(w.guideLabel,t),s.jsx("textarea",{"data-topic-guide-zh":e,value:r.zh,onChange:z=>i({zh:z.currentTarget.value})})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",gap:2},children:[v(w.guideLabelEn,t),s.jsx("textarea",{"data-topic-guide-en":e,value:r.en,onChange:z=>i({en:z.currentTarget.value})})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-topic-guide-save":e,onClick:p,children:v(w.guideSave,t)}),s.jsx("button",{type:"button","data-topic-guide-reset":e,onClick:g,children:v(w.guideReset,t)})]})]})]})}function zN({unitId:e,lang:t,hasVideo:n,onUrl:a,onClear:r,onUpload:i}){var h;const[l,c]=H.useState(""),f=(h=Zr.find(p=>p.id===e))==null?void 0:h.title;return s.jsxs("div",{"data-admin-lesson-slot-row":e,style:{fontSize:12,display:"flex",flexDirection:"column",gap:6,borderTop:"1px solid #e5e7eb",paddingTop:8},children:[s.jsx("strong",{children:f!==void 0?v(f,t):e}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("input",{type:"text","data-admin-lesson-slot-url":e,value:l,placeholder:v(x.admin.videoUrl,t),onChange:p=>c(p.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-lesson-slot-save":e,onClick:()=>{l!==""&&(a(l),c(""))},children:v(x.admin.saveUrl,t)}),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-slot-upload":e,onChange:p=>{var y;const g=(y=p.target.files)==null?void 0:y[0];g!==void 0&&i(g),p.target.value=""}}),n&&s.jsxs(s.Fragment,{children:[s.jsx("span",{children:v(x.admin.topics.docUploaded,t)}),s.jsx("button",{type:"button","data-admin-lesson-slot-clear":e,onClick:r,children:v(x.admin.clear,t)})]})]})]})}function jN({lang:e,onSaved:t}){const[n,a]=H.useState("");return s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,maxWidth:420,gap:4},children:[v(x.admin.videoUrl,e),s.jsx("input",{"data-admin-intro-url":!0,value:n,onChange:r=>a(r.currentTarget.value)}),s.jsx("button",{type:"button","data-admin-intro-save":!0,onClick:()=>{n!==""&&(async()=>(await zs(rx,n),a(""),t()))()},style:{alignSelf:"flex-start",fontSize:12,padding:"4px 10px"},children:v(x.admin.saveUrl,e)})]})}function NN({handoutId:e,index:t,lang:n,hasPdf:a,onPdf:r,onClearPdf:i,onSaved:l}){const[c,f]=H.useState("");return s.jsxs("div",{"data-admin-module-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsxs("span",{style:{flex:"none"},children:[t,". ",v(x.downloads.videoSlot,n).replace("{n}",String(t))]}),s.jsx("input",{"data-admin-module-url":e,value:c,placeholder:v(x.admin.videoUrl,n),onChange:h=>f(h.currentTarget.value),style:{flex:"1 1 200px",minWidth:160}}),s.jsx("button",{type:"button","data-admin-module-save":e,onClick:()=>{c!==""&&(async()=>(await zs(ix(e),c),f(""),l()))()},style:{fontSize:12,padding:"4px 10px"},children:v(x.admin.saveUrl,n)}),s.jsxs("label",{style:{display:"flex",gap:4,alignItems:"center"},children:[v(x.admin.uploadPdf,n),s.jsx("input",{type:"file",accept:"application/pdf","data-admin-module-pdf":e,onChange:h=>{var g;const p=(g=h.currentTarget.files)==null?void 0:g[0];p!==void 0&&r(p)}})]}),a&&s.jsx("button",{type:"button","data-admin-module-pdf-clear":e,onClick:i,style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.clear,n)})]})}function CN({username:e,company:t,role:n,lang:a,onReset:r,onCompany:i}){const[l,c]=H.useState(""),[f,h]=H.useState(t);return s.jsxs("div",{"data-admin-user-row":e,style:{fontSize:12,display:"flex",gap:6,flexWrap:"wrap",alignItems:"center"},children:[s.jsx("span",{style:{flex:"none",minWidth:120},children:e}),n==="admin"&&s.jsx("span",{"data-admin-user-role":e,style:{flex:"none",fontSize:11,color:"#2563eb"},children:v(x.admin.roleAdmin,a)}),s.jsx("input",{"data-admin-user-company":e,value:f,placeholder:v(x.admin.userNewCompany,a),onChange:p=>h(p.currentTarget.value),onBlur:()=>i(e,f),style:{flex:"1 1 160px",minWidth:160}}),s.jsx("input",{type:"password","data-admin-user-password":e,value:l,placeholder:v(x.admin.newPassword,a),onChange:p=>c(p.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-user-reset":e,disabled:l==="",onClick:()=>{r(e,l),c("")},style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.resetPassword,a)})]})}function ON({lesson:e,lang:t,override:n,onUrl:a,onUpload:r,onSaveOverride:i,onClearOverride:l}){const[c,f]=H.useState(""),[h,p]=H.useState(null),g=h??n,y=h!==null&&h!==n;return s.jsxs("div",{"data-admin-lesson-row":e.unitId,style:{border:"1px solid #e2e8f0",borderRadius:8,padding:10,display:"flex",flexDirection:"column",gap:6},children:[s.jsx("strong",{style:{fontSize:12},children:v(e.title,t)}),s.jsxs("div",{style:{display:"flex",gap:6,flexWrap:"wrap",alignItems:"center",fontSize:12},children:[s.jsx("span",{style:{flex:"none"},children:v(x.admin.videoUrl,t)}),s.jsx("input",{"data-admin-lesson-url":e.unitId,value:c,onChange:S=>f(S.currentTarget.value),style:{flex:"1 1 160px",minWidth:140}}),s.jsx("button",{type:"button","data-admin-lesson-save-url":e.unitId,onClick:()=>{c!==""&&(a(c),f(""))},style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.saveUrl,t)}),s.jsxs("label",{style:{fontSize:12,display:"flex",gap:4,alignItems:"center"},children:[v(x.admin.upload,t),s.jsx("input",{type:"file",accept:"video/*","data-admin-lesson-upload":e.unitId,onChange:S=>{var z;const w=(z=S.currentTarget.files)==null?void 0:z[0];w!==void 0&&r(w)}})]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12,gap:2},children:[v(x.admin.scriptOverride,t),s.jsx("span",{className:"hint",style:{fontSize:11,color:"#6b7280"},children:v(x.admin.overrideHint,t)}),s.jsx("textarea",{"data-admin-override":e.unitId,value:g,rows:3,onChange:S=>p(S.currentTarget.value),style:{fontSize:12}})]}),s.jsxs("div",{style:{display:"flex",gap:6},children:[s.jsx("button",{type:"button","data-admin-override-save":e.unitId,disabled:!y,onClick:()=>{i(g),p(null)},style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.saveOverride,t)}),n!==""&&s.jsx("button",{type:"button","data-admin-override-clear":e.unitId,onClick:()=>{l(),p(null)},style:{fontSize:12,padding:"4px 8px"},children:v(x.admin.clear,t)})]})]})}const _N="modulepreload",AN=function(e,t){return new URL(e,t).href},Jv={},MN=function(t,n,a){let r=Promise.resolve();if(n&&n.length>0){const l=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),f=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));r=Promise.allSettled(n.map(h=>{if(h=AN(h,a),h in Jv)return;Jv[h]=!0;const p=h.endsWith(".css"),g=p?'[rel="stylesheet"]':"";if(!!a)for(let w=l.length-1;w>=0;w--){const z=l[w];if(z.href===h&&(!p||z.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${g}`))return;const S=document.createElement("link");if(S.rel=p?"stylesheet":_N,p||(S.as="script"),S.crossOrigin="",S.href=h,f&&S.setAttribute("nonce",f),document.head.appendChild(S),p)return new Promise((w,z)=>{S.addEventListener("load",w),S.addEventListener("error",()=>z(new Error(`Unable to preload CSS for ${h}`)))})}))}function i(l){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=l,window.dispatchEvent(c),!c.defaultPrevented)throw l}return r.then(l=>{for(const c of l||[])c.status==="rejected"&&i(c.reason);return t().catch(i)})},RN=()=>new Worker(new URL(""+new URL("engine.worker-CiwxitLx.js",import.meta.url).href,import.meta.url),{type:"module"}),DN=async e=>(await MN(()=>Promise.resolve().then(()=>a4),void 0,import.meta.url)).runProjection(e);function kN(e=RN,t=DN){let n=null,a=!1,r=!1,i=0,l=0;const c=new Map,f=S=>{r||(r=!0,console.warn(`[app/worker] engine worker unavailable (${S}); falling back to main-thread computation. The UI may stall on large projections.`))},h=S=>{a=!0,f(S)},p=()=>{if(a)return null;if(n!==null)return n;try{const S=e();return S.onmessage=w=>{const z=w.data;if(typeof(z==null?void 0:z.id)!="number")return;const R=c.get(z.id);R&&(c.delete(z.id),z.ok&&z.result!==void 0?R.resolve(z.result):R.reject(new Error(z.error??"engine.worker: unknown failure")))},S.onerror=w=>{h(typeof w=="object"&&w!==null&&"message"in w?String(w.message):"onerror");const z=[...c.values()];c.clear(),n=null;for(const R of z)R.reject(new Error("engine.worker: worker terminated during computation"))},n=S,S}catch(S){return h(S instanceof Error?S.message:String(S)),null}};return{computeProjection:S=>{const w=++i,R=(async()=>{const N=p();return N!==null?new Promise((j,M)=>{c.set(w,{resolve:j,reject:M}),N.postMessage({id:w,inputs:S})}):t(S)})();return Object.defineProperty(R,"requestId",{value:w,enumerable:!1}),R},terminateWorker(){const S=n;n=null;const w=[...c.values()];c.clear();for(const z of w)z.reject(new Error("engine.worker: client terminated"));try{S==null||S.terminate()}catch{}},get usingFallback(){return a},tryApply:S=>S<=l?!1:(l=S,!0)}}let ih=null;function BN(){return ih===null&&(ih=kN()),ih}const UN=250;function HN(e){const t=e.delayMs??UN;let n=null,a=0,r=0,i=!1;const l=()=>{n!==null&&(clearTimeout(n),n=null);const c=++a;r=c,Promise.resolve().then(()=>e.run(c)).then(f=>{!i&&r===c&&e.publish(f,c)},f=>{!i&&r===c&&e.fail(f,c)})};return{schedule(){i=!1,n!==null&&clearTimeout(n),n=setTimeout(l,t)},flush(){n!==null&&l()},cancel(){i=!0,n!==null&&(clearTimeout(n),n=null)},get pending(){return n!==null},get current(){return a}}}const $N={result:null,loading:!1,error:null};function LN(e,t=BN()){let n=$N;const a=new Set;let r=null;const i=f=>{n=f;for(const h of a)h()},l=t,c=HN({delayMs:e,run:async()=>{const f=r;if(f===null)throw new Error("useProjection: scheduled with no inputs queued");const h=l.computeProjection(f);try{const p=await h;return l.tryApply(h.requestId)?p:null}catch(p){throw i({...n,loading:!1,error:qN(p)}),p}},publish:f=>{i(f===null?{...n,loading:!1}:{result:f,loading:!1,error:null})},fail:()=>{i({...n,loading:!1})}});return{subscribe(f){return a.add(f),()=>a.delete(f)},getSnapshot(){return n},push(f){r=f,n.result===null&&i({...n,loading:!0}),c.schedule()},flush(){c.flush()},dispose(){c.cancel(),a.clear()}}}function qN(e){return e instanceof Error?e.message:String(e)}function J0(e){const t=H.useMemo(()=>LN(),[]);H.useEffect(()=>()=>t.dispose(),[t]);const n=H.useMemo(()=>JSON.stringify(e),[e]);H.useEffect(()=>{t.push(JSON.parse(n))},[t,n]);const a=H.useCallback(i=>t.subscribe(i),[t]),r=H.useSyncExternalStore(a,t.getSnapshot);return{result:r.result,loading:r.loading,error:r.error}}function qi({children:e,onClick:t,type:n="button",disabled:a=!1,describedBy:r,className:i,hint:l}){const c=[a?r:void 0,l!==void 0?`${String(e)}-hint`:void 0].filter(f=>typeof f=="string").join(" ");return s.jsxs(s.Fragment,{children:[s.jsx("button",{type:n,className:["touch-target",i].filter(Boolean).join(" "),onClick:t,disabled:a,"aria-disabled":a||void 0,"aria-describedby":c===""?void 0:c,children:e}),l!==void 0&&s.jsx("span",{id:`${String(e)}-hint`,className:"hint",children:l})]})}const YN={display:"flex",flexDirection:"row",flexWrap:"nowrap",alignItems:"stretch",gap:4,height:44,overflowX:"auto",overflowY:"hidden"},PN={flex:"1 1 0%",minWidth:0,display:"flex",alignItems:"center",justifyContent:"flex-start",gap:5,padding:"4px 6px",textAlign:"left",fontSize:12,overflow:"hidden"},IN={overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},KN={display:"inline-flex",alignItems:"center",alignSelf:"flex-start",padding:"2px 10px",borderRadius:8,background:"#0f766e",color:"#ffffff",fontSize:12,fontWeight:600,whiteSpace:"nowrap"};function GN({sectionId:e,rows:t,current:n,lang:a,onJump:r}){var l;const i=c=>s.jsx("span",{"data-status-dot":!0,"aria-label":ld(c,a),style:{background:sd[c]??sd.todo,width:10,height:10,borderRadius:9999,display:"inline-block",flex:"none"}});return s.jsxs("nav",{className:"product-nav","data-product-nav":!0,"data-section-id":e,children:[s.jsx("div",{style:{display:"flex"},children:s.jsx("span",{style:KN,children:v(((l=Qi.find(c=>c.id===e))==null?void 0:l.title)??{zh:"",en:""},a)})}),s.jsx("div",{"data-product-nav-row":!0,style:YN,children:t.map(c=>{const f=c.item.lessons.length>0&&c.item.reserved!==!0?c.target:void 0,h=c.progress.planned||c.item.reserved===!0||f===void 0,p=n!==void 0&&f!==void 0&&f.session===n.session&&f.unitIndex===n.unitIndex;return s.jsxs("button",{type:"button",disabled:h,"aria-current":p?"true":void 0,"aria-label":`${v(c.item.title,a)}：${ld(c.progress.status,a)}`,onClick:()=>{f!==void 0&&r(f)},style:{...PN,...p?{background:"#dcfce7",borderColor:"#16a34a"}:{},opacity:h?.55:1},children:[i(c.progress.status),s.jsxs("span",{style:IN,children:[v(c.item.title,a),c.item.reserved===!0?s.jsxs("span",{className:"menu-planned",children:[" ",v(x.menu.reserved,a)]}):null]})]},c.item.id)})})]})}function VN(e){const t=new Date(e);if(Number.isNaN(t.getTime()))return e;const n=a=>String(a).padStart(2,"0");return`${n(t.getHours())}:${n(t.getMinutes())}:${n(t.getSeconds())}`}function QN({lang:e="zh",name:t,version:n,compact:a=!1,progressPct:r,completion:i,onSave:l,onSaveAs:c,saveError:f,lastSavedAt:h,filledCount:p}){const[g,y]=H.useState(!1),[S,w]=H.useState(!1),[z,R]=H.useState(""),[N,j]=H.useState("minor"),[M,_]=H.useState(""),[$,P]=H.useState(!1),[I,ee]=H.useState(""),[he,re]=H.useState(""),Ce=((i==null?void 0:i.preparedByName)??"")==="",st=()=>{R(t),j("minor"),_(""),ee((i==null?void 0:i.preparedByName)??""),re((i==null?void 0:i.preparedByTitle)??""),w(!0)},yt=()=>{if(Ce){ee((i==null?void 0:i.preparedByName)??""),re((i==null?void 0:i.preparedByTitle)??""),P(!0);return}l==null||l(),y(!0)},tt=a?"2px 8px":"4px 10px",De=a?6:8;return s.jsxs(s.Fragment,{children:[s.jsxs("div",{"data-plan-bar":!0,style:{display:"flex",alignItems:"center",gap:De,flexWrap:"wrap",marginTop:a?0:12},children:[s.jsx("strong",{"data-plan-name":!0,style:a?{fontSize:12}:void 0,children:t!==""?t:v(x.reporting.notFilled,e)}),s.jsxs("span",{"data-plan-version":!0,style:{fontSize:12,padding:"2px 8px",borderRadius:9999,background:"#e2e8f0",flex:"none"},children:[v(x.version.label,e)," ",n??"—"]}),r!==void 0&&s.jsxs("span",{"data-plan-progress":!0,style:{fontSize:12,color:"#6b7280",flex:"none"},children:[v(x.home.totalProgress,e)," ",r,"%"]}),s.jsxs("span",{"data-plan-actions":!0,style:{display:"flex",alignItems:"center",gap:De,flexWrap:"nowrap",flex:"none"},children:[s.jsx("button",{type:"button","data-save-button":!0,onClick:yt,style:{fontSize:12,padding:tt},children:v(x.version.save,e)}),s.jsx("button",{type:"button","data-saveas-button":!0,onClick:st,style:{fontSize:12,padding:tt},children:v(x.version.saveAs,e)}),h!=null&&h!==""&&s.jsxs("span",{"data-last-saved":!0,style:{fontSize:11,color:"#64748b"},children:[v(x.version.lastSaved,e)," ",VN(h),p!=null?` · ${String(p)} ${v(x.version.filledUnit,e)}`:""]}),g&&!f&&s.jsx("span",{"data-save-feedback":!0,style:{fontSize:12,color:"#16a34a"},children:v(x.version.saved,e)})]}),f!=null&&f!==""&&s.jsxs("span",{"data-save-error":!0,role:"alert",style:{fontSize:12,color:"#dc2626",flex:"none"},children:[v(x.version.saveFailed,e),"：",f]})]}),S&&s.jsxs("div",{"data-saveas-dialog":!0,role:"dialog","aria-label":v(x.version.saveAs,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.version.planName,e),s.jsx("input",{"data-saveas-name":!0,value:z,onChange:ne=>R(ne.currentTarget.value),placeholder:v(x.version.planName,e),style:{marginTop:2}})]}),s.jsxs("fieldset",{style:{border:"none",margin:0,padding:0,fontSize:12},children:[s.jsx("legend",{children:v(x.version.revisionKind,e)}),s.jsxs("label",{style:{marginRight:12},children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"minor",checked:N==="minor",onChange:()=>j("minor")})," ",v(x.version.minor,e)]}),s.jsxs("label",{children:[s.jsx("input",{type:"radio",name:"saveas-kind","data-saveas-kind":"major",checked:N==="major",onChange:()=>j("major")})," ",v(x.version.major,e)]})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.version.note,e),s.jsx("input",{"data-saveas-note":!0,value:M,onChange:ne=>_(ne.currentTarget.value),placeholder:v(x.version.notePlaceholder,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.reporting.preparedBy,e),s.jsx("input",{"data-saveas-person-name":!0,value:I,onChange:ne=>ee(ne.currentTarget.value),placeholder:v(x.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.planInfo.personTitle,e),s.jsx("input",{"data-saveas-person-title":!0,value:he,onChange:ne=>re(ne.currentTarget.value),placeholder:v(x.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("p",{style:{fontSize:12,margin:0},children:[v(x.version.nextVersion,e),":"," ",s.jsx("strong",{"data-saveas-preview":!0,children:ox(n,N)})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveas-confirm":!0,onClick:()=>{c==null||c({name:z,kind:N,note:M,preparedByName:I,preparedByTitle:he}),w(!1)},style:{fontSize:12,padding:tt},children:v(x.version.confirm,e)}),s.jsx("button",{type:"button","data-saveas-cancel":!0,onClick:()=>w(!1),style:{fontSize:12,padding:tt},children:v(x.version.cancel,e)})]})]}),$&&s.jsxs("div",{"data-saveinfo-dialog":!0,role:"dialog","aria-label":v(x.saveinfo.heading,e),style:{marginTop:12,border:"1px solid #e2e8f0",borderRadius:8,padding:12,maxWidth:480,display:"flex",flexDirection:"column",gap:8},children:[s.jsx("strong",{style:{fontSize:13},children:v(x.saveinfo.heading,e)}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280",margin:0},children:v(x.saveinfo.hint,e)}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.reporting.preparedBy,e),s.jsx("input",{"data-saveinfo-person-name":!0,value:I,onChange:ne=>ee(ne.currentTarget.value),placeholder:v(x.reporting.preparedBy,e),style:{marginTop:2}})]}),s.jsxs("label",{style:{display:"flex",flexDirection:"column",fontSize:12},children:[v(x.planInfo.personTitle,e),s.jsx("input",{"data-saveinfo-person-title":!0,value:he,onChange:ne=>re(ne.currentTarget.value),placeholder:v(x.planInfo.personTitle,e),style:{marginTop:2}})]}),s.jsxs("div",{style:{display:"flex",gap:8},children:[s.jsx("button",{type:"button","data-saveinfo-confirm":!0,onClick:()=>{l==null||l({preparedByName:I,preparedByTitle:he}),P(!1),y(!0)},style:{fontSize:12,padding:tt},children:v(x.version.confirm,e)}),s.jsx("button",{type:"button","data-saveinfo-cancel":!0,onClick:()=>P(!1),style:{fontSize:12,padding:tt},children:v(x.version.cancel,e)})]})]})]})}const Ai=1,La=3,ya="s1.11-opportunity-analysis",Ba="s1.12-pricing-model",eg={"s1.08-rd-investment":"product.capex.","s1.09-team-and-span":"product.dev.","s1.10-service-cost-to-serve":"product.support."},ZN=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5","grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5","resellerDiscount","onlineCommission","storeCommission","contractTerm"],xx=["renewalRate"],Pr=["mainProduct","service","thirdParty"],Sx=[{id:"a",elementFields:["price","priceChange.2"]},{id:"b",elementFields:["grossMargin.1"]},{id:"c",elementFields:["resellerDiscount","onlineCommission","storeCommission"]},{id:"d",elementFields:["contractTerm"],streamFields:["renewalRate"]}],XN=[...new Set(Sx.flatMap(e=>[...e.elementFields]))],FN=[...new Set(Sx.flatMap(e=>[...e.streamFields??[]]))];function WN(e){return e.startsWith("product.stream.")}function Kn(e){return e!==null&&typeof e=="object"?e:{}}function xn(e){return typeof e=="string"?e:void 0}function JN(e){return e==="mainProduct"||e==="service"||e==="thirdParty"}function od(){return[{category:"mainProduct"}]}function eC(e){const t=Kn(e),n=JN(t.category)?t.category:"mainProduct",a=xn(t.name),r=xn(t.why);return a===void 0&&r===void 0?{category:n}:{category:n,name:a,why:r}}function tC(e){const t=[];for(const n of Pr){const a=Kn(e[n]);if(a.used===!1)continue;const r=xn(a.name),i=xn(a.why);t.push(r===void 0&&i===void 0?{category:n}:{category:n,name:r,why:i})}return t.length>0?t:od()}function sh(e){const t=Kn(e),n=typeof t.streamCount=="number"&&Number.isInteger(t.streamCount)?Math.min(La,Math.max(Ai,t.streamCount)):Ai,a=Kn(t.streamWhy),r={1:"",2:"",3:""};for(const w of["1","2","3"]){const z=xn(a[w]);z!==void 0&&(r[w]=z)}const i=Kn(t.elements),l=["1","2","3"].some(w=>i[w]!==void 0),f=Pr.some(w=>i[w]!==void 0)&&!l?tC(i):void 0,h={};for(const w of["1","2","3"]){const z=i[w];if(Array.isArray(z)){const R=z.slice(0,La).map(eC);h[w]=R.length>0?R:od()}else f!==void 0?h[w]=f.map(R=>({...R})):h[w]=od()}const p=Kn(t.pricingWhy);let g;for(const w of["1","2","3"]){const z=Kn(p[w]),R={};for(const N of Pr){const j=Kn(z[N]),M=xn(j.positioning),_=xn(j.priceWhy)??M,$=xn(j.changeStrategy),P=xn(j.marginWhy),I=xn(j.channelWhy),ee=xn(j.modelWhy);_===void 0&&$===void 0&&P===void 0&&I===void 0&&ee===void 0||(R[N]={..._!==void 0?{priceWhy:_}:{},...$!==void 0?{changeStrategy:$}:{},...P!==void 0?{marginWhy:P}:{},...I!==void 0?{channelWhy:I}:{},...ee!==void 0?{modelWhy:ee}:{}})}Object.keys(R).length>0&&(g={...g??{},[w]:R})}const y=Kn(t.pricingWhyRs);let S;for(const w of["1","2","3"]){const z=Number(w),R=nC({elements:h},z),N=Kn(p[w]),j=P=>{for(const I of R){const ee=xn(Kn(N[I])[P]);if(ee!==void 0&&ee.trim()!=="")return ee}},M=Kn(y[w]),_=xn(M.priceWhy)??j("priceWhy"),$=xn(M.changeStrategy)??j("changeStrategy");(_!==void 0||$!==void 0)&&(S={...S??{},[w]:{..._!==void 0?{priceWhy:_}:{},...$!==void 0?{changeStrategy:$}:{}}})}return{streamCount:n,streamWhy:r,elements:h,...g!==void 0?{pricingWhy:g}:{},...S!==void 0?{pricingWhyRs:S}:{}}}function ml(e,t){return e.elements[String(t)]??od()}function nC(e,t){const n=[];for(const a of ml(e,t))n.includes(a.category)||n.push(a.category);return n}function Go(e,t){return ml(e,t).map((n,a)=>Pr[Math.min(a,Pr.length-1)])}function aC(e,t){const n=Math.min(La,Math.max(Ai,Math.floor(t))),a=e.slice(0,n);for(;a.length<n;){const r=new Set(a.map(l=>l.category)),i=Pr.find(l=>!r.has(l))??"mainProduct";a.push({category:i})}return a}function rC(e,t,n){const a=ml(t,e);if(a.length===0||!a.some(i=>i.category==="mainProduct")||a.some(i=>(i.why??"").trim().length===0))return!1;const r=Go(t,e);if(r.length===0)return!1;for(const i of FN){const l=`product.stream.${String(e)}.${i}`;if(n[l]===void 0)return!1}for(const i of r)for(const l of XN){const c=`product.stream.${String(e)}.element.${i}.${l}`;if(n[c]===void 0)return!1}return!0}function wx(e){const[t,n]=H.useState(()=>sh(void 0)),[a,r]=H.useState(!0),[i,l]=H.useState(null);H.useEffect(()=>{let f=!0;return r(!0),id().then(()=>xc(e)).then(h=>{f&&(n(sh(h==null?void 0:h.bundling)),r(!1),l(null))}).catch(h=>{f&&(r(!1),l(h instanceof Error?h.message:String(h)))}),()=>{f=!1}},[e]);const c=H.useCallback(f=>{const h=sh(f);n(h),X0(e,{bundling:h}).then(()=>l(null)).catch(p=>l(p instanceof Error?p.message:String(p)))},[e]);return{bundling:t,loading:a,error:i,update:c}}function Yi({children:e,labelledBy:t,className:n,as:a="section"}){const r=a;return s.jsx(r,{className:["card",n].filter(Boolean).join(" "),...t!==void 0?{"aria-labelledby":t}:{},children:e})}const tg=e=>{let t;const n=new Set,a=(h,p)=>{const g=typeof h=="function"?h(t):h;if(!Object.is(g,t)){const y=t;t=p??(typeof g!="object"||g===null)?g:Object.assign({},t,g),n.forEach(S=>S(t,y))}},r=()=>t,c={setState:a,getState:r,getInitialState:()=>f,subscribe:h=>(n.add(h),()=>n.delete(h))},f=t=e(a,r,c);return c},iC=e=>e?tg(e):tg;function sC(e,t){for(const n of Object.keys(e))if(!(n in t)||e[n]!==t[n])return!0;for(const n of Object.keys(t))if(!(n in e))return!0;return!1}function Tc(e){return sC(e.values,e.saved)}function lC(e){const t=[["online",["onlineOwn","onlineThird"]],["store",["storeOwn","storeThird"]]];for(const n of[1,2,3])for(const[a,[r,i]]of t){const l=`gtm.stream.${n}.channelMix.${a}`,c=`gtm.stream.${n}.channelMix.${r}`,f=`gtm.stream.${n}.channelMix.${i}`;e[l]===!0&&!(c in e)&&!(f in e)&&(e[c]=!0,e[f]=!0)}}function oC(e){return iC()((n,a)=>{let r=null;const i=()=>{r!==null&&(clearTimeout(r),r=null)},l=()=>{i(),r=setTimeout(()=>{r=null;const c=a();!c.loading&&Tc(c)&&c.save().catch(()=>{})},600)};return{planId:e,values:{},saved:{},loading:!0,error:null,lastSavedAt:null,setValue(c,f){const h={...a().values,[c]:f};n({values:h}),l()},reset(c){const{values:f,saved:h}=a();if(!(c in f))return;const p={...f};c in h?p[c]=h[c]:delete p[c],n({values:p})},async load(){try{await id();const c=await be.plans.get(e),f={...(c==null?void 0:c.values)??{}};lC(f);const h={...f,...a().values};n({values:h,saved:f,loading:!1,error:null,lastSavedAt:(c==null?void 0:c.updatedAt)??null})}catch(c){n({loading:!1,error:c instanceof Error?c.message:String(c)})}},async save(){const{planId:c,loading:f}=a();if(!f){i();try{let h=0;for(;Tc(a())&&h<50;){const p=a().values;await hj(c,p),n({saved:{...p},error:null,lastSavedAt:new Date().toISOString()}),h+=1}}catch(h){throw n({error:h instanceof Error?h.message:String(h)}),h}}},flushPending(){i();const c=a();!c.loading&&Tc(c)&&c.save().catch(()=>{})}}})}function uC(e){const t=H.useMemo(()=>oC(e),[e]);H.useEffect(()=>{t.getState().load()},[t]);const n=H.useSyncExternalStore(t.subscribe,t.getState);return{values:n.values,setValue:n.setValue,reset:n.reset,save:n.save,flushPending:t.getState().flushPending,dirty:Tc(n),loading:n.loading,error:n.error,lastSavedAt:n.lastSavedAt}}function cC({id:e,min:t,max:n,step:a,value:r,onChange:i,minLabel:l,maxLabel:c,disabled:f=!1}){return s.jsxs("div",{className:"slider-row",children:[s.jsx("input",{id:e,type:"range",className:"slider",min:t,max:n,step:a,value:Number.isFinite(r)?r:t,disabled:f,onChange:h=>i(Number(h.currentTarget.value)),"aria-valuetext":String(r)}),s.jsxs("span",{className:"slider-bounds","aria-hidden":"true",children:[l,s.jsx("span",{className:"slider-bounds-sep",children:" → "}),c]})]})}function dC(e,t,n){const a=n-t;if(!(a>0))return 1;switch(e){case"percent":case"ratio":return .01;case"months":case"years":case"count":case"unitsPerMonth":return 1;case"currency":case"currencyPerMonth":return fC(a/100);default:return 1}}function fC(e){if(!(e>0))return 1;const t=10**Math.floor(Math.log10(e));return Math.max(1,Math.round(e/t)*t)}function Ir(e){e.currentTarget.select()}const hC=[1,3,6,12,24];function Tx(e){var t;return((t=e.sanityRules)==null?void 0:t.some(n=>n.id==="termInteger"))??!1}function mC(e,t){return Tx(e)?`${t}-input-term1`:`${t}-input`}function No({driver:e,value:t,lang:n,violations:a,onChange:r,displayLabel:i,noSlider:l=!1,dense:c=!1}){const f=H.useId(),h=mC(e,f),p=`${f}-hint`,g=`${f}-error`,y=a.filter(N=>N.level==="error"),S=a.filter(N=>N.level==="warning"),[w,z]=e.validRange??[void 0,void 0],R=w!==void 0&&z!==void 0&&typeof t=="number";return s.jsxs("div",{"data-driver-id":e.id,className:["field",c?"field-dense":"",y.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("div",{className:"field-head",children:s.jsx("label",{className:"field-label",htmlFor:h,children:i??v(e.label,n)})}),s.jsx("p",{className:"field-question",children:v(e.question,n)}),s.jsx(pC,{driver:e,inputId:h,uid:f,value:t,lang:n,onChange:r,describedBy:[w!==void 0?p:"",y.length>0?g:""].filter(Boolean).join(" ")}),R&&!l&&s.jsx(cC,{id:`${f}-slider`,min:w,max:z,step:dC(e.unit,w,z),value:typeof t=="number"?t:w,onChange:r,minLabel:jr(w,e,n),maxLabel:jr(z,e,n)}),w!==void 0&&z!==void 0&&s.jsxs("p",{id:p,className:"hint",children:[v(x.form.range,n),": ",jr(w,e,n)," –"," ",jr(z,e,n)]}),s.jsxs("div",{id:g,className:"field-messages",role:"status","aria-live":"polite",children:[y.map(N=>s.jsx("p",{className:"msg-error",children:v(N.message,n)},N.ruleId)),S.map(N=>s.jsx("p",{className:"msg-warning",children:v(N.message,n)},N.ruleId))]})]})}function pC({driver:e,inputId:t,uid:n,value:a,lang:r,onChange:i,describedBy:l}){var c,f,h,p;if(Tx(e))return s.jsx(yC,{driver:e,inputId:t,uid:n,value:a,lang:r,onChange:i,describedBy:l});switch(e.unit){case"enum":return s.jsx("select",{id:t,value:String(a),"aria-describedby":l||void 0,onChange:g=>i(g.currentTarget.value),children:(e.enumValues??[]).map(g=>s.jsx("option",{value:g,children:g},g))});case"boolean":return s.jsx("input",{id:t,type:"checkbox",checked:a===!0,"aria-describedby":l||void 0,onChange:g=>i(g.currentTarget.checked)});case"text":return s.jsx("input",{id:t,type:"text",value:typeof a=="string"?a:"","aria-describedby":l||void 0,onChange:g=>i(g.currentTarget.value)});default:{if(e.unit==="percent"){const g=typeof a=="number"?a:Number.NaN,y=Number.isFinite(g)?String(Math.round(g*1e8)/1e6):"",S=w=>w===void 0?void 0:Math.round(w*1e8)/1e6;return s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{id:t,type:"number",inputMode:"decimal",onFocus:Ir,value:y,min:S((c=e.validRange)==null?void 0:c[0]),max:S((f=e.validRange)==null?void 0:f[1]),step:1,"aria-describedby":l||void 0,onChange:w=>{const z=w.currentTarget.valueAsNumber;i(Number.isNaN(z)?z:z/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]})}return s.jsx("input",{id:t,type:"number",inputMode:"decimal",onFocus:Ir,value:typeof a=="number"?a:"",min:(h=e.validRange)==null?void 0:h[0],max:(p=e.validRange)==null?void 0:p[1],step:e.unit==="ratio"?.01:1,"aria-describedby":l||void 0,onChange:g=>i(g.currentTarget.valueAsNumber)})}}}function yC({driver:e,inputId:t,uid:n,value:a,lang:r,onChange:i,describedBy:l}){const[c,f]=e.validRange??[1,60],h=typeof a=="number"?a:Number(a),p=Number.isFinite(h)?h:c,g=hC.filter(j=>j>=c&&j<=f),y=g.includes(p),S=`${n}-term`,w=`${n}-term-other`,[z,R]=H.useState(!1),N=z||!y;return s.jsxs("div",{className:"term-control",children:[s.jsx("div",{className:"term-segment",role:"radiogroup","aria-label":v(e.label,r),children:g.map((j,M)=>s.jsxs("label",{className:"term-choice",htmlFor:M===0?t:`${n}-term${j}`,children:[s.jsx("input",{id:M===0?t:`${n}-term${j}`,type:"radio",name:S,value:j,checked:!N&&p===j,onChange:()=>{R(!1),i(j)}}),s.jsx("span",{className:"term-choice-text",children:j})]},j))}),s.jsxs("div",{className:"term-escape",children:[s.jsxs("label",{className:"term-escape-label",htmlFor:w,children:[s.jsx("input",{id:w,type:"radio",name:S,checked:N,onChange:()=>R(!0)}),s.jsx("span",{children:v(x.form.other,r)})]}),s.jsx("input",{className:"term-escape-input",type:"number",inputMode:"numeric",onFocus:Ir,min:c,max:f,step:1,value:N?p:"",disabled:!N,"aria-label":`${v(x.form.other,r)} — ${v(x.form.range,r)} ${c}–${f}`,"aria-describedby":l||void 0,onChange:j=>i(j.currentTarget.valueAsNumber)}),s.jsx("span",{className:"hint","aria-hidden":"true",children:v(x.form.monthsSuffix,r)})]})]})}function jr(e,t,n){if(!Number.isFinite(e))return String(e);const a=n==="zh"?"zh-TW":"en-US";return t.unit==="percent"||t.unit==="ratio"?new Intl.NumberFormat(a,{style:"percent",maximumFractionDigits:2}).format(e):t.unit==="currency"||t.unit==="currencyPerMonth"?new Intl.NumberFormat(a,{maximumFractionDigits:0}).format(e):new Intl.NumberFormat(a,{maximumFractionDigits:2}).format(e)}function kl(e,t){const n=[];return e.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).forEach((r,i)=>{const l=`${t}-${String(i)}`;if(r.startsWith("`")&&r.endsWith("`")&&r.length>2){n.push(s.jsx("code",{className:"md-code",children:r.slice(1,-1)},l));return}if(r.startsWith("**")&&r.endsWith("**")&&r.length>4){n.push(s.jsx("strong",{children:r.slice(2,-2)},l));return}r!==""&&n.push(r)}),n}function ng(e){return e.trim().replace(/^\|/,"").replace(/\|$/,"").split("|").map(t=>t.trim())}function vC(e){return/^\|?[\s:|-]+\|?$/.test(e)&&e.includes("-")}function gC({source:e}){const t=e.split(`
`),n=[];let a=0;for(;a<t.length;){const i=t[a].trim();if(i===""){a+=1;continue}const l=/^(#{1,6})\s+(.*)$/.exec(i);if(l!==null){const h=Math.min(l[1].length+1,6),p=`h-${String(a)}`,g=kl(l[2],p);n.push(h===2?s.jsx("h3",{children:g},p):h===3?s.jsx("h4",{children:g},p):s.jsx("h5",{children:g},p)),a+=1;continue}if(i.startsWith("|")&&a+1<t.length&&vC(t[a+1].trim())){const h=ng(i);a+=2;const p=[];for(;a<t.length&&t[a].trim().startsWith("|");)p.push(ng(t[a].trim())),a+=1;const g=`t-${String(a)}`;n.push(s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsx("tr",{children:h.map((y,S)=>s.jsx("th",{scope:"col",children:kl(y,`${g}-h${String(S)}`)},`${g}-h${String(S)}`))})}),s.jsx("tbody",{children:p.map((y,S)=>s.jsx("tr",{children:y.map((w,z)=>s.jsx("td",{children:kl(w,`${g}-r${String(S)}c${String(z)}`)},`${g}-r${String(S)}c${String(z)}`))},`${g}-r${String(S)}`))})]})},g));continue}if(/^[-*]\s+/.test(i)){const h=[];for(;a<t.length&&/^[-*]\s+/.test(t[a].trim());)h.push(t[a].trim().replace(/^[-*]\s+/,"")),a+=1;const p=`l-${String(a)}`;n.push(s.jsx("ul",{children:h.map((g,y)=>s.jsx("li",{children:kl(g,`${p}-${String(y)}`)},`${p}-${String(y)}`))},p));continue}const c=[i];for(a+=1;a<t.length&&t[a].trim()!==""&&!/^#{1,6}\s/.test(t[a].trim())&&!/^[-*]\s+/.test(t[a].trim())&&!t[a].trim().startsWith("|");)c.push(t[a].trim()),a+=1;const f=`p-${String(a)}`;n.push(s.jsx("p",{children:kl(c.join(" "),f)},f))}return s.jsx("div",{className:"prose",children:n})}function Ex({lessons:e,progress:t,lang:n,onMark:a}){const[r,i]=H.useState(!1),[l,c]=H.useState({}),[f,h]=H.useState({});return H.useEffect(()=>{if(!r){c({}),h({});return}let p=!1;return(async()=>{const g={},y={};for(const S of e){const w=await lx(S.id);w!==void 0&&(g[S.id]=w);const z=await fn(S.id);z!==void 0&&(y[S.id]=z)}p||(c(g),h(y))})(),()=>{p=!0}},[r,e.map(p=>p.id).join("|")]),H.useEffect(()=>{if(!r)return;const p=g=>{g.key==="Escape"&&i(!1)};return document.addEventListener("keydown",p),()=>document.removeEventListener("keydown",p)},[r]),e.length===0?null:s.jsxs("span",{className:"lesson-balloon",children:[s.jsx("button",{type:"button",className:"lesson-toggle","aria-haspopup":"dialog","aria-expanded":r,onClick:()=>i(p=>!p),children:v(x.teaching.button,n)}),r&&s.jsxs("div",{role:"dialog","aria-label":v(x.teaching.balloonAria,n),className:"lesson-dialog",style:{position:"absolute",bottom:"calc(100% + 4px)",left:0,zIndex:30,width:"min(520px, 92vw)",maxHeight:"60vh",overflowY:"auto",background:"var(--paper, #fff)",color:"var(--ink, #1f2937)",border:"1px solid var(--line, #cbd5e1)",borderRadius:8,padding:"var(--space-3, 16px)",boxShadow:"0 8px 24px rgba(15, 23, 42, 0.18)"},children:[s.jsx("button",{type:"button","data-balloon-close":!0,"aria-label":v(x.teaching.close,n),onClick:()=>i(!1),style:{position:"absolute",top:6,right:8,background:"transparent",border:"none",color:"inherit",fontSize:16,lineHeight:1,cursor:"pointer"},children:v(x.teaching.closeGlyph,n)}),e.map(p=>{const g=t[p.id]??"todo";return s.jsxs("section",{"data-lesson-id":p.id,children:[s.jsx("h3",{children:v(p.title,n)}),s.jsxs("p",{className:"hint",children:[p.runtimeMinutes," ",v(x.unit.runtime,n)," ·"," ",v(x.unit.outcome,n)]}),s.jsx("p",{children:v(p.learningOutcome,n)}),s.jsx(gC,{source:l[p.id]??p.body}),s.jsxs("div",{className:"mark-row",children:[s.jsx(qi,{onClick:()=>a(p.id,"read"),children:v(x.unit.markRead,n)}),s.jsx(qi,{onClick:()=>a(p.id,"done"),children:v(x.unit.markDone,n)}),(g==="read"||g==="done")&&s.jsx("span",{className:"hint",children:v(g==="done"?x.unit.done:x.unit.read,n)})]})]},p.id)}),s.jsx("div",{className:"mark-row",children:(()=>{const p=e.map(g=>f[g.id]).find(g=>g!==void 0);return s.jsx("button",{type:"button","data-video-slot":!0,disabled:p===void 0,onClick:()=>{p!==void 0&&kd(p)},children:v(x.teaching.videoSlot,n)})})()})]})]})}function Kr(e){const t=e.slice(e.lastIndexOf(".")+1),n=/^q(\d+)$/.exec(t);if(n!==null)return{kind:"quarter",n:Number(n[1])};const a=/^(?:y?)(\d+)$/.exec(t);if(a!==null)return{kind:"year",n:Number(a[1])}}function Rm(e){const t=e.lastIndexOf(".");return t>0?e.slice(0,t):e}function bC(e){const t=[];let n=[],a=Number.NaN;for(const r of e.drivers){const i=Kr(r.id),l=(i==null?void 0:i.kind)==="quarter"?1:(i==null?void 0:i.n)??1;l!==a&&(n.length>0&&t.push(n),n=[],a=l),n.push(r)}return n.length>0&&t.push(n),t}function xC(e,t){let n=0;const a=Math.min(e.length,t.length);for(;n<a&&e[n]===t[n];)n+=1;return e.slice(0,n)}function zx(e,t){if(e.length===0)return"";const n=e.map(f=>v(f.label,t));let a=n.reduce((f,h)=>xC(f,h),n[0]);const r=Math.max(a.lastIndexOf("("),a.lastIndexOf("（")),i=Math.max(a.lastIndexOf(")"),a.lastIndexOf("）"));r>i&&(a=a.slice(0,r));const l=Math.max(a.lastIndexOf(","),a.lastIndexOf("，"));l>0&&(a=a.slice(0,l));const c=a.lastIndexOf(" ");return c>0&&(a=a.slice(0,c)),a=a.replace(/[\s,，、·:：\-—（(]+$/,"").replace(/第$/,""),a=a.replace(/[\s,，、·:：\-—（(]+$/,""),a!==""?a:n[0]}function SC({values:e,width:t=96,height:n=28}){const a=e.filter(S=>typeof S=="number"&&Number.isFinite(S));if(a.length===0)return null;const r=Math.min(0,...a),l=Math.max(0,...a)-r||1,c=2,f=n-3,h=f-c,p=f-(0-r)/l*h,g=t/e.length,y=g*.6;return s.jsx("svg",{className:"sparkline",width:t,height:n,"aria-hidden":"true","data-testid":"sparkline",children:e.map((S,w)=>{if(typeof S!="number"||!Number.isFinite(S))return null;const z=f-(S-r)/l*h,R=Math.min(z,p),N=Math.abs(p-z);return s.jsx("rect",{x:Number((w*g+(g-y)/2).toFixed(1)),y:Number(R.toFixed(1)),width:Number(y.toFixed(1)),height:Number(N.toFixed(1)),fill:"currentColor"},w)})})}function jx({series:e,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:l,teaching:c}){const f=l??zx(e.drivers,a),h=bC(e),p=e.drivers[0].question,g=e.drivers.map(S=>{const w=n==null?void 0:n[S.id];return typeof w=="number"&&Number.isFinite(w)?w:void 0}),y=(c==null?void 0:c.lessonsFor(e.drivers.map(S=>S.id)))??[];return s.jsxs("div",{"data-series-base":e.base,className:"field series-row",children:[s.jsxs("div",{className:"field-head",children:[s.jsx("span",{className:"field-label",children:f}),y.length>0&&c!==void 0&&s.jsx(Ex,{lessons:y,progress:c.progress,lang:a,onMark:c.onMark})]}),s.jsx("p",{className:"field-question",children:v(p,a)}),s.jsx(SC,{values:g}),s.jsx("div",{className:"series-cells",children:h.map((S,w)=>{const z=S[0],R=Kr(z.id),N=(R==null?void 0:R.kind)==="quarter"?1:(R==null?void 0:R.n)??1;return s.jsxs("div",{className:"series-group",children:[s.jsx("span",{className:"series-year",children:v(x.summary.yearN,a).replace("{n}",String(N))}),s.jsx("div",{className:"series-cells-row",children:S.map(j=>s.jsx(TC,{driver:j,value:t[j.id]??wC(j),lang:a,violations:r.filter(M=>M.driverId===j.id),onChange:M=>i(j.id,M)},j.id))})]},`group-${String(w)}`)})})]})}function wC(e){return Array.isArray(e.default)?e.default[0]??0:e.default}function TC({driver:e,value:t,lang:n,violations:a,onChange:r}){const l=`${H.useId()}-error`,[c,f]=e.validRange??[void 0,void 0],h=a.filter(w=>w.level==="error"),p=a.filter(w=>w.level==="warning"),g=Kr(e.id),y=(g==null?void 0:g.kind)==="quarter"?v(x.form.quarterCol,n).replace("{n}",String(g.n)):void 0,S=c!==void 0&&f!==void 0?`${v(x.form.range,n)}: ${jr(c,e,n)} – ${jr(f,e,n)}`:void 0;return s.jsxs("div",{"data-driver-id":e.id,className:["series-cell",h.length>0?"field-error":""].filter(Boolean).join(" "),children:[y!==void 0&&s.jsx("span",{className:"series-sub","aria-hidden":"true",children:y}),e.unit==="percent"?s.jsxs("span",{className:"pct-input",children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Ir,value:typeof t=="number"?String(Math.round(t*1e8)/1e6):"","aria-label":v(e.label,n),"aria-describedby":h.length>0||p.length>0?l:void 0,title:S,min:c===void 0?void 0:Math.round(c*1e8)/1e6,max:f===void 0?void 0:Math.round(f*1e8)/1e6,step:1,onChange:w=>{const z=w.currentTarget.valueAsNumber;r(Number.isNaN(z)?z:z/100)}}),s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"})]}):s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Ir,value:typeof t=="number"?t:"","aria-label":v(e.label,n),"aria-describedby":h.length>0||p.length>0?l:void 0,title:S,min:c,max:f,step:e.unit==="ratio"?.01:1,onChange:w=>r(w.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[h.map(w=>s.jsx("p",{className:"msg-error",children:v(w.message,n)},w.ruleId)),p.map(w=>s.jsx("p",{className:"msg-warning",children:v(w.message,n)},w.ruleId))]})]})}function xi({rows:e,values:t,filled:n,lang:a,violations:r,onChange:i,labelFor:l,teaching:c,dense:f=!1}){return e.length===0?null:s.jsx(s.Fragment,{children:e.map(h=>h.kind==="series"?s.jsx(jx,{series:h.series,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:l==null?void 0:l(h.series.drivers[0].id),teaching:c},h.series.base):s.jsxs("div",{className:"field-row",children:[s.jsx(No,{driver:h.driver,value:t[h.driver.id]??EC(h.driver),lang:a,violations:r.filter(p=>p.driverId===h.driver.id),onChange:p=>i(h.driver.id,p),displayLabel:l==null?void 0:l(h.driver.id),dense:f}),!f&&c!==void 0&&(()=>{const p=c.lessonsFor([h.driver.id]);return p.length>0?s.jsx(Ex,{lessons:p,progress:c.progress,lang:a,onMark:c.onMark}):null})()]},h.driver.id))})}function EC(e){const t=e.default;return Array.isArray(t)?t[0]??0:t}function Co(e,t){const n=new Map;for(const i of t){const l=Rm(i.id),c=n.get(l);c!==void 0?c.push(i):n.set(l,[i])}const a=[],r=new Set;for(const i of e){const l=Rm(i.id);if(r.has(l))continue;const c=n.get(l);c!==void 0&&c.length>=2&&Kr(i.id)!==void 0?(r.add(l),a.push({kind:"series",series:{base:l,drivers:[...c].sort((f,h)=>{const p=g=>{const y=Kr(g);return y===void 0?0:y.kind==="quarter"?y.n:1e3+y.n};return p(f.id)-p(h.id)})}})):(r.add(i.id),a.push({kind:"single",driver:i}))}return a}function zC(e,t,n){return t.filter(a=>a.session===e&&!n.has(a.id))}function ag({drivers:e,values:t,lang:n,violations:a,onChange:r,labelFor:i}){if(e.length===0)return null;const l="advanced-heading",c=e.map(f=>({kind:"single",driver:f}));return s.jsxs("details",{className:"advanced",children:[s.jsxs("summary",{id:l,className:"advanced-summary",children:[v(x.form.advanced,n),s.jsx("span",{className:"advanced-count","aria-hidden":"true",children:e.length})]}),s.jsx("p",{className:"hint",children:v(x.form.advancedHint,n)}),s.jsx(xi,{rows:c,values:t,lang:n,violations:a,onChange:r,labelFor:i,dense:!0})]})}function Bl(e){return`product.stream.${e}.name`}const rg=[{category:"mainProduct"}];function lh(e,t){var n;return e.length<=Ai?!0:((n=e[t])==null?void 0:n.category)!=="mainProduct"?!1:e.filter(a=>a.category==="mainProduct").length<=1}function jC(e,t){const n=[];return e.every(a=>a.category!=="mainProduct")&&n.push(v(x.revenue.validationCoreTech,t)),e.some(a=>(a.why??"").trim().length===0)&&n.push(v(x.revenue.validationWhy,t)),n}function Ku({lang:e,title:t,hint:n,children:a}){const[r,i]=H.useState(!1);return s.jsxs("div",{className:"question",children:[s.jsxs("div",{className:"question-head",children:[s.jsx("p",{className:"question-title",children:t}),s.jsx("button",{type:"button",className:"teach-btn","aria-expanded":r,onClick:()=>i(l=>!l),children:v(x.teaching.button,e)})]}),s.jsx("p",{className:"hint","data-hint":!0,children:n}),r&&s.jsxs("div",{className:"tutorial-popover","data-tutorial-popover":!0,role:"dialog",children:[s.jsx("button",{type:"button",className:"balloon-close","data-balloon-close":!0,"aria-label":v(x.teaching.close,e),onClick:()=>i(!1),children:v(x.teaching.closeGlyph,e)}),s.jsx("button",{type:"button","data-tutorial-slot":!0,disabled:!0,children:v(x.teaching.videoSlot,e)}),s.jsx("p",{className:"hint",children:v(x.revenue.tutorialPlaceholder,e)})]}),a]})}function NC({planId:e,lang:t,values:n,onChange:a,bundlingState:r,unfilledStreams:i}){const l=wx(e),{bundling:c,loading:f,update:h}=r??l,[p,g]=H.useState(1),[y,S]=H.useState(0),[w,z]=H.useState(null),[R,N]=H.useState({}),j=c.streamCount,M=Array.from({length:j},(W,de)=>de+1),_=Math.min(p,j),$=ml(c,_),P=Math.min(y,$.length-1),I=$[P],ee=W=>{h({...c,streamWhy:{...c.streamWhy,[String(_)]:W}})},he=W=>{h({...c,elements:{...c.elements,[String(_)]:W}})},re=(W,de)=>{he($.map((V,ie)=>ie===W?{...V,...de}:V))},Ce=()=>{if(j>=La)return;z(null);const W=j+1,de=String(W);h({...c,streamCount:W,streamWhy:{...c.streamWhy,[de]:""},elements:{...c.elements,[de]:rg.map(ie=>({...ie}))}});const V=Bl(W);N(ie=>({...ie,[V]:""})),a(V,""),g(W),S(0)},st=W=>{if(j<=Ai)return;const de=j-1,V=String(W);h({...c,streamCount:de,streamWhy:{...c.streamWhy,[V]:""},elements:{...c.elements,[V]:rg.map(xe=>({...xe}))}});const ie=Bl(W);N(xe=>({...xe,[ie]:""})),a(ie,""),g(xe=>Math.min(xe,de)),S(0),z(null)},yt=()=>{$.length>=La||(z(null),he(aC($,$.length+1)),S($.length))},tt=W=>{lh($,W)||(he($.filter((de,V)=>V!==W)),S(de=>Math.max(0,Math.min(de,$.length-2))),z(null))},De=jC($,t),ne=W=>{const de=Bl(W);if(de in R)return R[de]??"";const V=n[de];return typeof V=="string"?V:""},pe=ne(_).trim();return s.jsxs("div",{className:"bundling","data-bundling-screen":!0,"data-unit-id":ya,"data-ready":f?"false":"true",children:[s.jsx("section",{className:"bundling-count","data-stream-create-question":!0,children:s.jsx(Ku,{lang:t,title:v(x.revenue.createTitle,t),hint:v(x.revenue.createHint,t),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-rs":!0,disabled:j>=La,onClick:Ce,children:v(x.revenue.addRS,t)}),s.jsx("div",{className:"rs-tablist","data-rs-tab-list":!0,role:"tablist",children:M.map(W=>{const de=v(x.bundling.streamTab,t).replace("{n}",String(W)),V=ne(W).trim(),ie=(w==null?void 0:w.kind)==="stream"&&w.slot===W;return s.jsxs("span",{className:"rs-tab-wrap",children:[s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-rs-tab":W,"aria-selected":W===_,onClick:()=>{g(W),S(0),z(null)},children:[(i==null?void 0:i[W])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),V.length>0?V:de]}),s.jsx("button",{type:"button",className:"rs-tab-del","data-rs-delete":W,"aria-label":v(x.revenue.deleteRS,t),title:v(x.revenue.deleteRS,t),disabled:j<=Ai,onClick:()=>{j>Ai&&z({kind:"stream",slot:W})},children:"×"}),ie&&s.jsxs("span",{className:"rs-confirm-bubble","data-rs-confirm-bubble":W,children:[s.jsx("span",{className:"rs-bubble-msg",children:v(x.revenue.deleteRS,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-rs-bubble-confirm":!0,onClick:()=>st(W),children:v(x.revenue.confirmDelete,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-rs-bubble-cancel":!0,onClick:()=>z(null),children:v(x.version.cancel,t)})]})]},W)})})]})})}),s.jsxs("fieldset",{className:"bundling-stream","data-stream-section":_,children:[s.jsx("legend",{children:pe.length>0?pe:v(x.bundling.streamTab,t).replace("{n}",String(_))}),s.jsx("div",{"data-stream-name-question":!0,children:s.jsx(Ku,{lang:t,title:v(x.bundling.streamName,t),hint:v(x.revenue.nameHint,t),children:s.jsx("input",{type:"text","data-driver-id":Bl(_),"data-stream-field":"name",value:ne(_),placeholder:v(x.bundling.streamNamePlaceholder,t),onChange:W=>{const de=Bl(_);N(V=>({...V,[de]:W.target.value})),a(de,W.target.value)}})})}),s.jsx("div",{"data-stream-why-question":!0,children:s.jsx(Ku,{lang:t,title:v(x.revenue.valueProp,t),hint:v(x.revenue.whyHint,t),children:s.jsx("textarea",{"data-stream-field":"why",value:c.streamWhy[String(_)]??"",placeholder:v(x.revenue.valuePropPlaceholder,t),onChange:W=>ee(W.target.value)})})}),s.jsx("div",{"data-component-question":!0,children:s.jsx(Ku,{lang:t,title:v(x.revenue.componentHeading,t),hint:v(x.revenue.componentHint,t),children:s.jsxs("div",{className:"rs-actions",children:[s.jsx("button",{type:"button",className:"add-rs","data-add-component":!0,disabled:$.length>=La,onClick:yt,children:v(x.revenue.addComponent,t)}),s.jsx("div",{className:"rs-tablist","data-component-tablist":!0,role:"tablist",children:$.map((W,de)=>s.jsxs("button",{type:"button",role:"tab",className:"rs-tab","data-component-tab":`${_}.${de+1}`,"aria-selected":de===P,onClick:()=>{S(de),z(null)},children:[s.jsx("span",{className:"cat-dot","data-cat-dot":W.category,"aria-hidden":"true"}),v(x.revenue.componentTab,t).replace("{i}",String(de+1))]},de))})]})})}),I!==void 0&&s.jsxs("div",{className:"bundling-entry","data-component-entry":`${_}.${P+1}`,children:[s.jsxs("div",{className:"bundling-entry-head",children:[s.jsx("span",{className:"bundling-entry-no",children:P+1}),s.jsx("select",{"data-component-category":!0,value:I.category,onChange:W=>re(P,{category:W.target.value}),children:Pr.map(W=>s.jsx("option",{value:W,children:v(x.bundling.elements[W],t)},W))}),s.jsx("button",{type:"button",className:"rs-tab-del","data-component-delete":!0,"aria-label":v(x.revenue.deleteComponent,t),title:v(x.revenue.deleteComponent,t),disabled:lh($,P),onClick:()=>{lh($,P)||z({kind:"component",slot:P})},children:"×"}),(w==null?void 0:w.kind)==="component"&&w.slot===P&&s.jsxs("span",{className:"rs-confirm-bubble","data-component-confirm-bubble":!0,children:[s.jsx("span",{className:"rs-bubble-msg",children:v(x.revenue.deleteComponent,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-confirm","data-component-bubble-confirm":!0,onClick:()=>tt(P),children:v(x.revenue.confirmDelete,t)}),s.jsx("button",{type:"button",className:"rs-bubble-btn rs-bubble-cancel","data-component-bubble-cancel":!0,onClick:()=>z(null),children:v(x.version.cancel,t)})]})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:v(x.revenue.entryName,t)}),s.jsx("input",{type:"text","data-component-name":!0,value:I.name??"",placeholder:v(x.bundling.elementNamePlaceholder,t),onChange:W=>re(P,{name:W.target.value})})]}),s.jsxs("label",{className:"bundling-field",children:[s.jsx("span",{children:v(x.revenue.entryWhy,t)}),s.jsx("textarea",{"data-component-why":!0,value:I.why??"",placeholder:v(x.revenue.entryWhyPlaceholder,t),onChange:W=>re(P,{why:W.target.value})})]})]}),s.jsx("div",{"data-rs-validation":!0,"aria-live":"polite",children:De.map(W=>s.jsx("p",{className:"validation",children:W},W))})]})]})}const ui="product.capex.method",CC="product.capex.pctOfRevenue",OC="product.capex.floor",_C="product.capex.manual";function AC({rows:e,values:t,filled:n,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const w of e)w.kind==="single"?l.set(w.driver.id,w.driver):w.series.base===_C&&(c=w.series);const f=l.get(ui),h=l.get(CC),p=l.get(OC),g=String(t[ui]??"N")!=="Y",y=r.filter(w=>w.driverId===ui&&w.level==="error"),S=r.filter(w=>w.driverId===ui&&w.level==="warning");return s.jsxs("div",{"data-capex-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":ui,"data-capex-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:v(f.label,a)})}),s.jsx("p",{className:"field-question",children:v(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":v(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"system",checked:g,onChange:()=>i(ui,"N")}),s.jsx("span",{children:v(x.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"capex-method","data-capex-choice":"manual",checked:!g,onChange:()=>i(ui,"Y")}),s.jsx("span",{children:v(x.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[y.map(w=>s.jsx("p",{className:"msg-error",children:v(w.message,a)},w.ruleId)),S.map(w=>s.jsx("p",{className:"msg-warning",children:v(w.message,a)},w.ruleId))]})]}),g?s.jsxs(s.Fragment,{children:[h!==void 0&&s.jsx(No,{driver:h,value:t[h.id]??h.default,lang:a,violations:r.filter(w=>w.driverId===h.id),onChange:w=>i(h.id,w),noSlider:!0}),p!==void 0&&s.jsx(No,{driver:p,value:t[p.id]??p.default,lang:a,violations:r.filter(w=>w.driverId===p.id),onChange:w=>i(p.id,w),noSlider:!0})]}):c!==void 0&&s.jsx(jx,{series:c,values:t,filled:n,lang:a,violations:r,onChange:i,displayLabel:v(x.capex.budgetHeading,a)})]})}function MC(e){return`product.stream.${e}.name`}function RC(e,t,n){const a=t[MC(e)],r=typeof a=="string"?a.trim():"";return r.length>0?r:v(x.bundling.streamTab,n).replace("{n}",String(e))}function DC(e,t){const n=typeof e.name=="string"?e.name.trim():"";return n.length>0?n:v(x.bundling.elements[e.category],t)}function kC({bundling:e,values:t,lang:n}){const a=(e==null?void 0:e.streamCount)??1,r=[1,2,3].slice(0,Math.min(3,Math.max(1,a)));return s.jsxs("div",{className:"revenue-tree","data-revenue-tree":!0,role:"region","aria-label":v(x.tree.ariaLabel,n),children:[s.jsx("div",{className:"rs-col-head revenue-tree-head","data-tree-root":!0,children:v(x.tree.root,n)}),s.jsx("div",{className:"revenue-tree-card",children:s.jsx("ul",{className:"revenue-tree-streams","data-tree-streams":!0,children:r.map(i=>{const l=(e==null?void 0:e.elements[String(i)])??[];return s.jsxs("li",{"data-tree-stream":i,children:[s.jsx("span",{className:"revenue-tree-node revenue-tree-node--stream","data-tree-stream-label":!0,children:RC(i,t,n)}),s.jsx("ul",{className:"revenue-tree-elements","data-tree-elements":`stream-${i}`,children:l.map((c,f)=>s.jsx("li",{"data-tree-element":c.category,children:s.jsx("span",{className:"revenue-tree-node",children:DC(c,n)})},`${c.category}-${f}`))})]},i)})})}),s.jsx("div",{className:"revenue-tree-legend","data-tree-legend":!0,children:Pr.map(i=>s.jsxs("span",{className:"revenue-tree-legend-item","data-tree-legend-item":i,children:[s.jsx("span",{className:"revenue-tree-legend-swatch","data-legend-swatch":i}),v(x.bundling.elements[i],n)]},i))})]})}function Nx({streams:e,active:t,names:n,lang:a,onSelect:r,unfilled:i}){return s.jsx("div",{className:"stream-tabs","data-stream-tablist":!0,role:"tablist","aria-label":v(x.bundling.streamTablistAria,a),children:e.map(l=>{var c;return s.jsxs("button",{type:"button",role:"tab","data-stream-tab":l.index,"aria-selected":l.index===t,disabled:l.locked===!0,title:l.locked===!0?v(x.bundling.streamLocked,a):void 0,onClick:()=>r(l.index),style:{opacity:l.locked===!0?.55:1},children:[(i==null?void 0:i[l.index])===!0&&s.jsx("span",{className:"rs-dot","data-rs-unfilled":!0,"aria-hidden":"true"}),((c=n==null?void 0:n[l.index])==null?void 0:c.trim())||v(x.bundling.streamTab,a).replace("{n}",String(l.index))]},l.index)})})}const ig=[1,2,3,4,5];function sg(e){return typeof e=="number"&&Number.isFinite(e)?e:void 0}function BC(e,t){const n=Kr(e.id),a=Kr(t.id);return((n==null?void 0:n.n)??0)-((a==null?void 0:a.n)??0)}function UC(e){var a;const t=new Map;for(const r of e){if(((a=Kr(r.id))==null?void 0:a.kind)!=="year")continue;const i=Rm(r.id),l=t.get(i);l!==void 0?l.push(r):t.set(i,[r])}const n=[];for(const[r,i]of t)i.length>=2&&n.push({base:r,drivers:[...i].sort(BC)});return n}function HC(e,t=Po){const n=ig.map(()=>{});for(const a of UC(t)){if(!a.base.endsWith("Change"))continue;const r=a.base.slice(0,-6);if(r===a.base)continue;const i=sg(e[r]);if(i===void 0)continue;let l=1;return ig.map(c=>{if(c>=2){const f=sg(e[`${a.base}.${String(c)}`]);f!==void 0&&(l*=1+f)}return i*l})}return n}const lg={mainProduct:"#4f46e5",service:"#0f766e",thirdParty:"#b45309"},is=300,ci=150,vn={left:42,right:12,top:10,bottom:36},og=[1,2,3,4,5];function er(e){const t=e>0?e:1;return[0,.25,.5,.75,1].map(n=>n*t)}const $C=e=>`${Math.round(e*100)}%`;function Cx(e,t,n){return e.map((a,r)=>a===void 0?null:`${t(r).toFixed(1)},${n(a).toFixed(1)}`).filter(a=>a!==null).join(" ")}function LC({kind:e,lines:t,lang:n,yTitle:a,yTick:r}){const i=t.filter(w=>w.points.some(z=>z!==void 0)),l=Math.max(...i.flatMap(w=>w.points.filter(z=>z!==void 0)),0),c=l>0?l:1,f=r??(w=>String(Math.round(w))),h=is-vn.left-vn.right,p=ci-vn.top-vn.bottom,g=vn.top+p,y=w=>vn.left+w*h/(og.length-1),S=w=>g-w/c*p;return s.jsx("div",{className:"trend-chart","data-trend-chart":e,"aria-label":v(x.bundling.chartAria,n),children:i.length===0?s.jsx("p",{className:"hint","data-chart-empty":!0,children:v(x.bundling.chartEmpty,n)}):s.jsxs(s.Fragment,{children:[s.jsxs("svg",{viewBox:`0 0 ${is} ${ci}`,width:is,height:ci,role:"img",children:[er(l).map((w,z)=>s.jsxs("g",{children:[s.jsx("line",{x1:vn.left,x2:is-vn.right,y1:S(w),y2:S(w),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:vn.left-6,y:S(w)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:f(w)})]},z)),s.jsx("line",{x1:vn.left,x2:is-vn.right,y1:g,y2:g,stroke:"#d1d5db",strokeWidth:1}),i.map(w=>s.jsx("polyline",{"data-chart-line":w.elementKey,...e==="grossMargin"?{"data-gm-line":w.elementKey}:{},fill:"none",stroke:lg[w.elementKey]??"#64748b",strokeWidth:2,points:Cx(w.points,y,S)},w.elementKey)),og.map((w,z)=>s.jsx("text",{x:y(z),y:ci-vn.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${w}`},w)),s.jsx("text",{x:is/2,y:ci-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(x.pricing.axisYear,n)}),a!==void 0&&s.jsx("text",{transform:`rotate(-90 ${vn.left-32} ${ci/2})`,x:vn.left-32,y:ci/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:a})]}),s.jsx("ul",{"data-chart-legend":!0,className:"chart-legend",children:i.map(w=>s.jsxs("li",{"data-legend-item":w.elementKey,children:[s.jsx("span",{className:"chart-swatch","data-gm-swatch":w.elementKey,...w.elementKey.startsWith("stream-")?{}:{style:{background:lg[w.elementKey]??"#64748b"}},"aria-hidden":"true"}),w.label]},w.elementKey))})]})})}const qC=["price","priceChange.2","priceChange.3","priceChange.4","priceChange.5"],YC=["grossMargin.1","grossMargin.2","grossMargin.3","grossMargin.4","grossMargin.5"],PC=["resellerDiscount","onlineCommission","storeCommission"],IC=["contractTerm"],KC=["price","margin","channel","model"],GC={price:x.pricing.groupPrice,margin:x.pricing.groupMargin,channel:x.pricing.groupChannel,model:x.pricing.groupModel};function VC({lang:e,values:t,filled:n,violations:a,onChange:r,bundlingState:i,activeStream:l,onSelectStream:c,sessionDrivers:f,unfilledStreams:h}){var ae,jt,Nn;const p=i.bundling,g=n??{},y=H.useMemo(()=>{const ye=[];for(let ge=1;ge<=La;ge+=1){const Ue=ge;ye.push({index:Ue,complete:rC(Ue,p,g),locked:Ue>p.streamCount})}return ye},[p,g]),S=Math.min(l,p.streamCount),w=H.useMemo(()=>{const ye={};for(let ge=1;ge<=La;ge+=1){const Ue=t[`product.stream.${String(ge)}.name`];typeof Ue=="string"&&Ue.trim().length>0&&(ye[ge]=Ue)}return ye},[t]),z=ml(p,S),R=Go(p,S),[N,j]=H.useState(0),M=Math.min(N,Math.max(0,z.length-1)),_=R[M]??"mainProduct",[$,P]=H.useState("price"),I=H.useMemo(()=>new Map(f.map(ye=>[ye.id,ye])),[f]),ee=`product.stream.${String(S)}.element.${_}.`,he=`product.stream.${String(S)}.`,re=ye=>{var ge;return((ge=ye.name)==null?void 0:ge.trim())||v(x.bundling.elements[ye.category],e)},Ce=ye=>{const ge=t[`product.stream.${String(ye)}.name`];return typeof ge=="string"&&ge.trim().length>0?ge.trim():v(x.bundling.streamTab,e).replace("{n}",String(ye))},st=ye=>{const ge=R.indexOf(ye),Ue=ge>=0?z[ge]:void 0;return Ue!==void 0?re(Ue):v(x.bundling.elements[ye],e)},yt=ye=>{if(ye===`${he}renewalRate`)return Ce(S);const ge=".element.",Ue=ye.indexOf(ge);if(Ue<0)return;const te=ye.slice(Ue+ge.length),Be=te.slice(0,te.indexOf("."));if(Be!=="")return`${Ce(S)}-${st(Be)}`},tt=ye=>Co(ye.map(ge=>I.get(`${ee}${ge}`)).filter(ge=>ge!==void 0),f),De=tt(qC),ne=tt(YC),pe=tt(PC),W=R[0]??"mainProduct",de=`product.stream.${String(S)}.element.${W}.`,V=Co([`${de}${IC[0]}`,`${he}${xx[0]}`].map(ye=>I.get(ye)).filter(ye=>ye!==void 0),f),ie=(ye,ge)=>{if(r(ye,ge),ye===`${de}contractTerm`)for(const Ue of R)Ue!==W&&r(`product.stream.${String(S)}.element.${Ue}.contractTerm`,ge)},xe=((jt=(ae=p.pricingWhy)==null?void 0:ae[String(S)])==null?void 0:jt[_])??{},Ve=(ye,ge)=>{const Ue=String(S),te=p.pricingWhy??{},Be=te[Ue]??{};i.update({...p,pricingWhy:{...te,[Ue]:{...Be,[_]:{...Be[_],[ye]:ge}}}})},Pe=(ye,ge)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:v(ge,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":ye,"data-pricing-why-for":`${String(S)}.${_}`,value:xe[ye]??"",onChange:Ue=>Ve(ye,Ue.currentTarget.value)})]}),nt=((Nn=p.pricingWhyRs)==null?void 0:Nn[String(S)])??{},Pt=(ye,ge)=>{const Ue=String(S),te=p.pricingWhyRs??{};i.update({...p,pricingWhyRs:{...te,[Ue]:{...te[Ue],[ye]:ge}}})},ft=(ye,ge)=>s.jsxs("label",{className:"pricing-why",children:[s.jsx("span",{children:v(ge,e)}),s.jsx("textarea",{rows:3,"data-pricing-why-field":ye,"data-pricing-why-for":String(S),value:nt[ye]??"",onChange:Ue=>Pt(ye,Ue.currentTarget.value)})]}),sn={values:t,filled:g,lang:e,violations:a,labelFor:yt};return s.jsxs("div",{"data-pricing-screen":!0,className:"pricing-screen",children:[s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"streams",children:v(x.pricing.levelStreams,e)}),s.jsx(Nx,{streams:y,active:S,names:w,lang:e,onSelect:c,unfilled:h}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"components",children:v(x.pricing.levelComponents,e)}),s.jsx("div",{className:"stream-tabs","data-component-tablist":!0,role:"tablist","aria-label":v(x.pricing.componentTablistAria,e),children:z.map((ye,ge)=>s.jsxs("button",{type:"button",role:"tab","data-component-tab":String(ge),"data-component-tab-category":ye.category,"aria-selected":ge===M,disabled:$==="model",title:$==="model"?v(x.pricing.sharedNote,e):void 0,onClick:()=>j(ge),children:[s.jsx("span",{className:"cat-dot","data-cat-dot":ye.category,"aria-hidden":"true"}),re(ye)]},`${ye.category}-${String(ge)}`))}),s.jsx("div",{className:"pricing-tab-label","data-pricing-tab-label":"pricing",children:v(x.pricing.levelPricing,e)}),s.jsx("div",{className:"stream-tabs","data-pricing-group-tablist":!0,role:"tablist","aria-label":v(x.pricing.groupTablistAria,e),children:KC.map(ye=>s.jsx("button",{type:"button",role:"tab","data-pricing-group-tab":ye,"aria-selected":ye===$,onClick:()=>P(ye),children:v(GC[ye],e)},ye))}),s.jsxs("div",{"data-pricing-panel":!0,"data-component-panel":!0,"data-component-key":_,"data-pricing-group":$,role:"tabpanel",children:[$==="price"&&s.jsxs(s.Fragment,{children:[s.jsx(xi,{rows:De,onChange:r,...sn}),ft("priceWhy",x.pricing.whyPrice),ft("changeStrategy",x.pricing.whyChange)]}),$==="margin"&&s.jsxs(s.Fragment,{children:[s.jsx(xi,{rows:ne,onChange:r,...sn}),Pe("marginWhy",x.pricing.whyMargin)]}),$==="channel"&&s.jsxs(s.Fragment,{children:[s.jsx(xi,{rows:pe,onChange:r,...sn}),Pe("channelWhy",x.pricing.whyChannel)]}),$==="model"&&s.jsxs(s.Fragment,{children:[s.jsx(xi,{rows:V,onChange:ie,...sn}),s.jsx("p",{"data-shared-note":!0,className:"hint",children:v(x.pricing.sharedNote,e)}),Pe("modelWhy",x.pricing.whyModel)]})]})]})}const Ec=[1,2,3,4,5];function QC(e,t,n){const a=Go(t,n);return Ec.map(r=>{const i=[];for(const l of a){const c=e[`product.stream.${String(n)}.element.${l}.grossMargin.${String(r)}`];typeof c=="number"&&Number.isFinite(c)&&i.push(c)}return i.length>0?i.reduce((l,c)=>l+c,0)/i.length:void 0})}const ss=340,di=190,gn={left:44,right:12,top:12,bottom:40},ZC=e=>Math.round(e).toLocaleString("en-US");function XC({series:e,lang:t}){const n=Math.max(...Ec.flatMap((h,p)=>e.map(g=>g.points[p]??0)),0),a=n>0?n:1,r=ss-gn.left-gn.right,i=di-gn.top-gn.bottom,l=gn.top+i,c=h=>gn.left+h*r/(Ec.length-1),f=h=>l-h/a*i;return s.jsxs("svg",{viewBox:`0 0 ${ss} ${di}`,width:ss,height:di,"data-price-lines-chart":!0,role:"img","aria-label":v(x.pricing.priceChartTitle,t),children:[er(n).map((h,p)=>s.jsxs("g",{children:[s.jsx("line",{x1:gn.left,x2:ss-gn.right,y1:f(h),y2:f(h),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:gn.left-6,y:f(h)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:ZC(h)})]},p)),s.jsx("line",{x1:gn.left,x2:ss-gn.right,y1:l,y2:l,stroke:"#d1d5db",strokeWidth:1}),e.filter(h=>h.points.some(p=>p!==void 0)).map(h=>s.jsx("polyline",{"data-price-line":h.key,fill:"none",points:Cx(h.points,c,f)},h.key)),Ec.map((h,p)=>s.jsx("text",{x:c(p),y:di-gn.bottom+14,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:`Y${h}`},h)),s.jsx("text",{x:ss/2,y:di-6,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(x.pricing.axisYear,t)}),s.jsx("text",{transform:`rotate(-90 ${gn.left-34} ${di/2})`,x:gn.left-34,y:di/2,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(x.pricing.axisPrice,t)})]})}function FC({lang:e,values:t,filled:n,bundling:a,sessionDrivers:r,activeStream:i}){const l=n??{},c=Math.min(i,a.streamCount),f=z=>{const R=t[`product.stream.${String(z)}.name`];return typeof R=="string"&&R.trim().length>0?R.trim():v(x.bundling.streamTab,e).replace("{n}",String(z))},h=ml(a,c),p=Go(a,c),g=z=>{var R;return((R=z.name)==null?void 0:R.trim())||v(x.bundling.elements[z.category],e)},y=p.map(z=>({key:z,points:HC(l,r.filter(R=>R.id.startsWith(`product.stream.${String(c)}.element.${z}.`)))})),S=y.some(z=>z.points.some(R=>R!==void 0)),w=[];for(let z=1;z<=a.streamCount;z+=1){const R=z;w.push({elementKey:`stream-${String(R)}`,label:f(R),points:QC(l,a,R)})}return s.jsxs("div",{className:"pricing-charts",children:[s.jsxs("section",{"data-price-chart-card":!0,children:[s.jsxs("h4",{children:[s.jsx("span",{"data-price-chart-stream":!0,children:f(c)})," ·"," ",v(x.pricing.priceChartTitle,e)]}),s.jsx(XC,{series:y,lang:e}),!S&&s.jsx("p",{className:"hint","data-chart-empty":!0,children:v(x.bundling.chartEmpty,e)}),s.jsx("ul",{className:"chart-legend","data-price-legend":!0,children:h.map((z,R)=>s.jsxs("li",{"data-price-legend-item":String(R),"data-price-legend-category":z.category,children:[s.jsx("span",{className:"chart-swatch","data-legend-swatch":p[R],"aria-hidden":"true"}),g(z)]},`${z.category}-${String(R)}`))})]}),s.jsxs("section",{"data-gm-average-card":!0,children:[s.jsx("h4",{children:v(x.pricing.gmChartTitle,e)}),s.jsx(LC,{kind:"grossMargin",lines:w,lang:e,yTitle:v(x.pricing.axisGrossMargin,e),yTick:$C})]})]})}function WC(e){const t=[];for(let n=1;n<=e.streamCount;n+=1){for(const a of Go(e,n))for(const r of ZN)t.push(`product.stream.${String(n)}.element.${a}.${r}`);for(const a of xx)t.push(`product.stream.${String(n)}.${a}`)}return t}const Ul=360,ls=210,On={left:60,right:16,top:16,bottom:56};function JC({lang:e,series:t,labels:n,barDataAttr:a,axisTitle:r,yAxisTitle:i}){const l=t.filter(N=>N!==void 0),c=Math.max(...l,0),f=c>0?c:1,h=N=>String(Math.round(N)),p=Ul-On.left-On.right,g=ls-On.top-On.bottom,y=On.top+g,S=N=>y-N/f*g,w=p/t.length,z=w*.55,R=N=>On.left+N*w+(w-z)/2;return s.jsx("div",{className:"tir-chart","aria-label":v(x.bundling.chartAria,e),children:s.jsxs("svg",{viewBox:`0 0 ${Ul} ${ls}`,role:"img",children:[er(f).map((N,j)=>s.jsxs("g",{children:[s.jsx("line",{x1:On.left,x2:Ul-On.right,y1:S(N),y2:S(N),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:On.left-8,y:S(N)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:h(N)})]},j)),s.jsx("line",{x1:On.left,x2:Ul-On.right,y1:y,y2:y,stroke:"#d1d5db",strokeWidth:1}),t.map((N,j)=>N===void 0?null:s.jsx("rect",{...a(j),x:R(j),y:S(N),width:z,height:Math.max(y-S(N),0),fill:"#4f46e5"},j)),t.map((N,j)=>s.jsx("text",{x:On.left+j*w+w/2,y:ls-On.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:n[j]},j)),r!==void 0&&s.jsx("text",{x:Ul/2,y:ls-4,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:r}),i!==void 0&&s.jsx("text",{x:16,y:ls/2,transform:`rotate(-90 16 ${ls/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:i})]})})}function e5({lang:e,values:t,filled:n,projection:a}){var g,y;const r=String(t["product.capex.method"]??"N")==="Y",i=[1,2,3,4,5].map(S=>{const w=n==null?void 0:n[`product.capex.manual.${String(S)}`];return typeof w=="number"&&Number.isFinite(w)?w:void 0}),l=(((g=a==null?void 0:a.result)==null?void 0:g.annual.revenue)??[]).some(S=>S>0),c=((y=a==null?void 0:a.result)==null?void 0:y.annual.capex.slice(0,5))??[],f=(a==null?void 0:a.result)!=null&&l&&c.length>0,h=r?i:c,p=h.some(S=>S!==void 0);return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:v(x.tir.capexChartTitle,e)}),!r&&!f?s.jsx("p",{className:"hint","data-chart-pending":!0,children:v(x.tir.capexPending,e)}):p?s.jsx(JC,{lang:e,series:h,labels:["Y1","Y2","Y3","Y4","Y5"],barDataAttr:S=>({"data-capex-bar":String(S+1)}),axisTitle:v(x.pricing.axisYear,e),yAxisTitle:v(x.tir.capexYAxis,e)}):s.jsx("p",{className:"hint","data-chart-empty":!0,children:v(x.bundling.chartEmpty,e)})]})}const Gr=60,ug=12;function ep(e){if(!Number.isInteger(e)||e<1||e>5)throw new RangeError(`monthRangeOfYear: year must be 1..5, got ${e}`);return[(e-1)*ug+1,e*ug]}function Ge(){return new Array(Gr).fill(0)}function t5(e){if(!Array.isArray(e)||e.length!==4)throw new TypeError("expandQuarterly: expected exactly 4 quarterly values (Q1..Q4)");const t=Ge();let n=0;for(let a=1;a<=Gr;a++)a<=12&&(a-1)%3===0&&(n=e[(a-1)/3]),t[a-1]=n;return t}function Bd(e,t=[]){if(t.length>4)throw new RangeError(`expandPeriods: annual covers Y2..Y5, got ${t.length} values`);const n=t5(e);for(let a=2;a<=5;a++){const r=a-2<t.length?t[a-2]:0,[i,l]=ep(a);for(let c=i;c<=l;c++)n[c-1]=r}return n}function Zn(e){const t={y1:0,y2:0,y3:0,y4:0,y5:0};for(let n=1;n<=5;n=n+1){const[a,r]=ep(n);let i=0;for(let l=a;l<=r;l++)i+=e[l-1];t[`y${n}`]=i}return t}function n5(e){const t={y1:0,y2:0,y3:0,y4:0,y5:0};for(let n=1;n<=5;n=n+1){const[,a]=ep(n);t[`y${n}`]=e[a-1]}return t}const mn=[1,2,3],Oo=["mainProduct","service","thirdParty"],Vo=["renewal","direct","online","store","channel"],Qo=["direct","ownSite","3rdSite","ownStore","3rdStore","reseller"],a5={direct:"direct",ownSite:"online","3rdSite":"online",ownStore:"store","3rdStore":"store",reseller:"channel"};function me(e,t){const n=e[t];if(n==null||n==="")return 0;if(typeof n=="number"){if(!Number.isFinite(n))throw new TypeError(`driver "${t}": expected a finite number, got ${n}`);return n}if(typeof n=="boolean")throw new TypeError(`driver "${t}": expected a number, got boolean ${n}`);const a=Number(n);if(!Number.isFinite(a))throw new TypeError(`driver "${t}": expected a number, got "${n}"`);return a}function gr(...e){if(e.length===0)return Ge();const[t,...n]=e;return n.reduce((a,r)=>a.map((i,l)=>i*r[l]),[...t])}function cg(...e){return e.reduce((t,n)=>t.map((a,r)=>a+n[r]),Ge())}function vt(e,t){return Bd([me(e,`${t}.q1`),me(e,`${t}.q2`),me(e,`${t}.q3`),me(e,`${t}.q4`)],[me(e,`${t}.y2`),me(e,`${t}.y3`),me(e,`${t}.y4`),me(e,`${t}.y5`)])}function il(e,t){const n=l=>`gtm.stream.${e}.${l}`,a=gr(vt(t,n("direct.local.salesHC")),vt(t,n("direct.local.unitsPerHC"))),r=gr(vt(t,n("direct.overseas.cities")),vt(t,n("direct.overseas.hcPerCity")),vt(t,n("direct.overseas.unitsPerHC"))),i={direct:cg(a,r),ownSite:vt(t,n("online.ownUnitsPerMonth")),"3rdSite":gr(vt(t,n("online.thirdPartyChannels")),vt(t,n("online.unitsPerChannel"))),ownStore:gr(vt(t,n("store.ownCount")),vt(t,n("store.ownUnitsPerStore"))),"3rdStore":gr(vt(t,n("store.thirdPartyCount")),vt(t,n("store.thirdPartyUnitsPerStore"))),reseller:gr(vt(t,n("reseller.cities")),vt(t,n("reseller.perCity")),vt(t,n("reseller.unitsPerReseller")))};return{bySub:i,directLocal:a,directOverseas:r,total:cg(...Qo.map(l=>i[l]))}}function r5(e,t){const n=a=>`gtm.stream.${e}.${a}`;return{directLocalHC:vt(t,n("direct.local.salesHC")),directOverseasHC:gr(vt(t,n("direct.overseas.cities")),vt(t,n("direct.overseas.hcPerCity"))),thirdSiteChannels:vt(t,n("online.thirdPartyChannels")),ownStores:vt(t,n("store.ownCount")),thirdStores:vt(t,n("store.thirdPartyCount")),resellerCount:gr(vt(t,n("reseller.cities")),vt(t,n("reseller.perCity")))}}const dg=1,fg=60,i5=12;function Ox(e,t){if(!Number.isInteger(t)||t<dg||t>fg)throw new RangeError(`${e}: contract term must be a whole number of months from ${dg} to ${fg} (1 = one-off sale, 12 = a one-year contract), got ${t}`);return t}function tp(e,t){let n=0,a=Oo[0];for(const r of Oo){const i=`product.stream.${e}.element.${r}.contractTerm`,l=t[i];if(l==null||l==="")continue;const c=Ox(i,me(t,i));if(c!==1){if(n===0){n=c,a=r;continue}if(c!==n)throw new RangeError(`product.stream.${e}: element.${a} has contractTerm ${n} but element.${r} has contractTerm ${c}. One revenue stream renews as a single line, so its contract products must share one term. Make them equal, or keep one-off sales at 1.`)}}return n===0?i5:n}function Zi(e,t,n){const a=me(n,`product.stream.${e}.renewalRate`),r=tp(e,n),i=Ge();for(let l=r+1;l<=60;l++)i[l-1]=(t.total[l-r-1]+i[l-r-1])*a;return i}function s5(e,t,n){const a=Zi(e,t,n),r=tp(e,n),i=Ge();let l=0;for(let c=1;c<=60;c++){const f=c>r?a[c-r-1]:0;l=a[c-1]+l-f,i[c-1]=l}return i}function Dm(e,t){const n=me(t,`product.stream.${e}.churnRate`);if(n<0||n>=1)throw new RangeError(`churnMonthly: product.stream.${e}.churnRate must be in [0, 1), got ${n}`);return n===0?0:1-Math.pow(1-n,1/12)}function np(e,t,n,a){const r=1-Dm(e,a),i=tp(e,a),l=Math.pow(r,i),c={};for(const f of Qo){const h=Ge();let p=0;for(let g=1;g<=60;g++){const y=g>i?t.bySub[f][g-i-1]*l:0;p=p*r+t.bySub[f][g-1]-y,h[g-1]=p}c[f]=h}return c}function Ud(e,t,n){const a=`product.stream.${e}.element.${t}.contractTerm`;return Ox(a,me(n,a))}function l5(e,t,n,a){const r=n==="3rdSite"||n==="3rdStore"?"onlineCommission":n==="reseller"?"resellerDiscount":null;return r===null?0:me(a,`product.stream.${e}.element.${t}.${r}`)}function _x(e,t,n,a,r){const l=Ud(e,t,r)===1?a.bySub:n,c={};for(const f of Qo)c[f]=[...l[f]];return c}function Ax(e,t,n){const a=me(n,`product.stream.${e}.element.${t}.price`),r=Ge();let i=1,l=1;for(let c=1;c<=60;c++){const f=Math.ceil(c/12);for(;l<f;l++)i*=1+me(n,`product.stream.${e}.element.${t}.priceChange.${l+1}`);r[c-1]=a*i}return r}function ap(e,t,n,a,r){const i=_x(e,t,n,a,r),l={};for(const c of Vo)l[c]=Ge();for(const c of Qo){const f=1-l5(e,t,c,r),h=a5[c];l[h]=l[h].map((p,g)=>p+i[c][g]*f)}return l.renewal=Ud(e,t,r)===1?Zi(e,a,r):s5(e,a,r),l}function rp(e,t,n,a){const r=Ud(e,t,a),i=Ax(e,t,a),l=[...i];e===1&&(l[47]=i[47]*(1+me(a,`product.stream.${e}.element.${t}.priceChange.5`)));const c={};for(const f of Vo){const h=f==="store"?l:i;c[f]=n[f].map((p,g)=>p*h[g]/r)}return c}function o5(e,t){const n=il(e,t),a=Zi(e,n,t),r=np(e,n,a,t),i=Ge();for(const l of Oo){const c=ap(e,l,r,n,t),f=rp(e,l,c,t);for(let h=0;h<60;h++)i[h]+=f.renewal[h]}return i}function Mx(e){const t=Ge();for(const a of[1,2,3]){const r=Rx(a,e);for(let i=0;i<60;i++)t[i]+=r[i]}const n=o5(2,e);for(let a=0;a<60;a++)t[a]-=n[a];return t}function Rx(e,t){const n=il(e,t),a=Zi(e,n,t),r=np(e,n,a,t),i=Ge();for(const l of Oo){const c=ap(e,l,r,n,t),f=rp(e,l,c,t);for(const h of Vo){const p=f[h];for(let g=0;g<60;g++)i[g]+=p[g]}}return i}const Hs=["q1","q2","q3","q4","y2","y3","y4","y5"],u5={q1:1,q2:4,q3:7,q4:10,y2:13,y3:25,y4:37,y5:49},js=e=>Math.ceil(e);function c5(e,t){const n=e[t];return n==null?"":String(n)}function d5(e){return e==="product.dev.management"?"product.dev.managementSalary":e==="product.support.management"?"product.support.managementSalary":`${e}.salary`}function f5(e,t){return Math.pow(1+me(e,"hr.salaryAdjustmentPct"),t-1)}function h5(e,t,n,a,r){const i=t*(1+a)*r;return i===0?1:js(Math.max(1,e*n/i))}function ip(e){const t=[e.q1,e.q2,e.q3,e.q4],n=[e.y2,e.y3,e.y4,e.y5];return Bd(t,n)}function Dx(e){const t=ip(e);return t[47]=e.y5,t}const m5=[1,2,3,4,5,6,7];function p5(e,t){const n=Ge();for(const a of m5){const r=`hq.role.${a}`,i={};for(const c of Hs)i[c]=me(e,`${r}.headcount.${c}`);const l=ip(i);t[r]=l;for(let c=0;c<60;c++)n[c]+=l[c]}return n}const y5=[1,2,3,4];function hg(e,t,n,a){const r=me(e,"hr.benefitOverheadPct"),i=Ge();for(const h of y5){const p=`product.${t}.role.${h}`,g=c5(e,`${p}.manualFlag`)==="Y",y={};for(const w of Hs){const z=me(e,`${p}.headcount.${w}`);if(g){y[w]=z;continue}const R=me(e,`${p}.pctOfRevenue`),N=me(e,`${p}.salary`);if(R===0){y[w]=1;continue}const j=u5[w],M=Math.ceil(j/12);y[w]=h5(n()[j-1],N,R,r,f5(e,M))}const S=ip(y);a[p]=S;for(let w=0;w<60;w++)i[w]+=S[w]}const l=me(e,`product.${t}.spanOfControl`),c=i.map(h=>l===0?0:js(h/l));if(t==="support"){const h=a["product.support.role.1"];for(let p=6;p<=8;p++)c[p]=h[6];for(let p=12;p<=23;p++)c[p]=h[12]}if(t==="dev"){const h=a["product.support.management"];if(h)for(let p=0;p<=2;p++)c[p]=h[0]}a[`product.${t}.management`]=c;const f=Ge();for(let h=0;h<60;h++)f[h]=i[h]+c[h];return f}const v5=[{market:"mainMarket",role:"salesDirector"},{market:"mainMarket",role:"accountManager"},{market:"mainMarket",role:"channelManager"},{market:"mainMarket",role:"insideSales"},{market:"mainMarket",role:"other1"},{market:"mainMarket",role:"other2"},{market:"overseas",role:"salesDirector"},{market:"overseas",role:"accountManager"},{market:"overseas",role:"other1"},{market:"overseas",role:"other2"}];function g5(e,t,n){const a=(l,c)=>`gtm.salesStaffing.${l}.${c}`,r={};for(const l of Hs)r[l]={};for(const l of Hs){let c=0,f=0,h=0;for(const w of mn)c+=me(e,`gtm.stream.${w}.direct.local.salesHC.${l}`),f+=me(e,`gtm.stream.${w}.reseller.cities.${l}`)*me(e,`gtm.stream.${w}.reseller.perCity.${l}`),h+=me(e,`gtm.stream.${w}.direct.overseas.cities.${l}`)*me(e,`gtm.stream.${w}.direct.overseas.hcPerCity.${l}`);const p=r[l];p["mainMarket.accountManager"]=js(c);const g=me(e,"gtm.salesStaffing.mainMarket.channelManager.spanOfControl");p["mainMarket.channelManager"]=g===0?0:js(Math.max(1,f/g));const y=me(e,"gtm.salesStaffing.mainMarket.salesDirector.spanOfControl");p["mainMarket.salesDirector"]=y===0?0:js(Math.max(1,(p["mainMarket.accountManager"]+p["mainMarket.channelManager"])/y)),p["overseas.accountManager"]=h;const S=me(e,"gtm.salesStaffing.overseas.salesDirector.spanOfControl");p["overseas.salesDirector"]=S===0?0:js(p["overseas.accountManager"]/S)}const i=Ge();for(const{market:l,role:c}of v5){const f=a(l,c);if(l==="mainMarket"&&c==="insideSales"){t[f]=[...n];for(let g=0;g<60;g++)i[g]+=n[g];continue}const h={};for(const g of Hs)c==="other1"||c==="other2"?h[g]=me(e,`${f}.headcount.${g}`):h[g]=r[g][`${l}.${c}`];const p=Dx(h);t[f]=p;for(let g=0;g<60;g++)i[g]+=p[g]}return i}const b5=["marketingDirector","marketingManager","other1","other2"];function x5(e,t){const n=Ge();for(const a of b5){const r=`gtm.marketing.staff.${a}`,i={};for(const c of Hs)i[c]=me(e,`${r}.headcount.${c}`);const l=Dx(i);t[r]=l;for(let c=0;c<60;c++)n[c]+=l[c]}return n}function sp(e,t){const n={},a=t??Ge();if(!Array.isArray(a)||a.length!==60){const f=Array.isArray(a)?`length ${a.length}`:typeof a;throw new TypeError(`headcount: insideSales must be a 60-month Series, got ${f}`)}let r;const i=()=>(r===void 0&&(r=Mx(e)),r),l={headquarter:p5(e,n),support:hg(e,"support",i,n),development:hg(e,"dev",i,n),sales:g5(e,n,a),marketing:x5(e,n)},c=Ge();for(const f of Object.keys(l)){const h=l[f];for(let p=0;p<60;p++)c[p]+=h[p]}return{byRole:n,byGroup:l,total:c}}function lp({planId:e,slot:t,prefix:n,lang:a}){const[r,i]=H.useState(null),l=H.useRef(null),c=S=>typeof URL.createObjectURL=="function"?URL.createObjectURL(S):"",f=S=>{S&&typeof URL.revokeObjectURL=="function"&&URL.revokeObjectURL(S)};H.useEffect(()=>{let S=!0;return sx(e,t).then(w=>{if(!S||(w==null?void 0:w.blob)===void 0)return;const z=c(w.blob);l.current=z,i({name:w.name??"",url:z})}),()=>{S=!1,f(l.current),l.current=null}},[e,t]);const h={[`data-${n}-strategy-file`]:""},p={[`data-${n}-strategy-file-empty`]:""},g={[`data-${n}-strategy-file-link`]:""},y={[`data-${n}-strategy-file-remove`]:""};return s.jsxs("div",{className:"gtm-strategy-file",children:[r===null?s.jsx("span",{className:"hint",...p,children:v(x.gtm.fileEmpty,a)}):s.jsxs(s.Fragment,{children:[s.jsx("a",{...g,href:r.url,download:r.name,children:r.name}),s.jsx("button",{type:"button",className:"gtm-strategy-file-remove",...y,onClick:()=>{dj(e,t).then(()=>{f(l.current),l.current=null,i(null)})},children:v(x.gtm.fileRemove,a)})]}),s.jsxs("label",{className:"gtm-strategy-file-upload",children:[s.jsx("span",{children:v(r===null?x.gtm.fileUpload:x.gtm.fileReplace,a)}),s.jsx("input",{type:"file",...h,onChange:S=>{var z;const w=(z=S.target.files)==null?void 0:z[0];w!==void 0&&cj(e,w,w.name,t).then(()=>{f(l.current);const R=c(w);l.current=R,i({name:w.name,url:R})}),S.target.value=""}})]})]})}function op(e,t){const n=e[t];return n==null?"":String(n)}function Ns(e,t){const n=e[t];return typeof n=="number"&&Number.isFinite(n)?n:0}function up(e){var a;const t=((a=e.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g))==null?void 0:a.length)??0,n=e.replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g," ").split(/\s+/).filter(Boolean).length;return t+n}const nn=["q1","q2","q3","q4","y2","y3","y4","y5"],S5={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},cp={key:"dev",roles:[1,2,3,4].map(e=>`product.dev.role.${e}`),mgmtKey:"product.dev.management",mgmtNameId:"product.dev.managementName",mgmtSalaryId:"product.dev.managementSalary",spanId:"product.dev.spanOfControl",strategyId:"product.dev.strategyNote",strategyTitle:x.devteam.strategyTitle,strategyAsk:x.devteam.strategyAsk},mg={key:"support",roles:[1,2,3,4].map(e=>`product.support.role.${e}`),mgmtKey:"product.support.management",mgmtNameId:"product.support.managementName",mgmtSalaryId:"product.support.managementSalary",spanId:"product.support.spanOfControl",strategyId:"product.support.strategyNote",strategyTitle:x.devteam.strategyTitleSupport,strategyAsk:x.devteam.strategyAskSupport},pg=200,oh=()=>nn.map(()=>0);function kx(e,t=cp){const n=t.roles.map(l=>op(e,`${l}.manualFlag`)==="Y"),a=t.roles.map((l,c)=>!n[c]&&Ns(e,`${l}.pctOfRevenue`)>0),r=l=>nn.map(c=>Ns(e,`${l}.headcount.${c}`));let i=!1;try{for(const l of mn)if(Rx(l,e).some(c=>c>0)){i=!0;break}}catch{i=!1}try{const l=sp(e),c=y=>nn.map(S=>y[S5[S]]),f=t.roles.map((y,S)=>({id:y,manual:n[S],chartReady:n[S]||!a[S]||i,periods:n[S]?r(y):c(l.byRole[y]??[])})),h=nn.map((y,S)=>f.reduce((w,z)=>w+(z.periods[S]??0),0)),p=c(l.byRole[t.mgmtKey]??[]);return{ok:!(a.some(Boolean)&&!i),revenueReady:i,roles:f,staff:h,management:p}}catch{return{ok:!1,revenueReady:i,roles:t.roles.map((l,c)=>({id:l,manual:n[c],chartReady:n[c],periods:n[c]?r(l):oh()})),staff:oh(),management:oh()}}}function fi({driver:e,value:t,lang:n,violations:a,onChange:r,percent:i,disabled:l}){const c=(e==null?void 0:e.id)??"",f=a.filter(y=>y.driverId===c),h=(e==null?void 0:e.unit)==="text",p=!h&&(e==null?void 0:e.validRange)!==void 0?i?[Math.round(e.validRange[0]*1e8)/1e6,Math.round(e.validRange[1]*1e8)/1e6]:e.validRange:void 0,g=i?typeof t=="number"&&Number.isFinite(t)?String(Math.round(t*1e8)/1e6):"":String(typeof t=="number"?t:t??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":c,children:[s.jsx("input",{type:h?"text":"number",inputMode:h?void 0:"decimal",onFocus:Ir,value:g,disabled:l===!0,"aria-label":e===void 0?c:v(e.label,n),min:p==null?void 0:p[0],max:p==null?void 0:p[1],step:h?void 0:1,onChange:y=>{if(h){r(c,y.currentTarget.value);return}const S=y.currentTarget.valueAsNumber;r(c,Number.isNaN(S)?S:i?S/100:S)}}),i&&s.jsx("span",{className:"pct-suffix","data-percent-suffix":!0,"aria-hidden":"true",children:"%"}),f.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:f.map(y=>s.jsx("p",{className:y.level==="error"?"msg-error":"msg-warning",children:v(y.message,n)},y.ruleId))})]})}function uh({tag:e,value:t,pending:n}){return n?s.jsx("span",{className:"devteam-sys-pending","data-dev-hc":e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(t),"data-dev-hc":e,tabIndex:-1,"aria-hidden":"true"})}function yg({group:e,planId:t,rows:n,values:a,filled:r,lang:i,violations:l,onChange:c}){const f=new Map;for(const z of n)if(z.kind==="single")f.set(z.driver.id,z.driver);else for(const R of z.series.drivers)f.set(R.id,R);const h=e??cp,p=kx(a,h),g=!p.ok,y=String((r==null?void 0:r[h.strategyId])??""),S=up(y),w=nn.map(z=>s.jsx("span",{className:"devteam-colhead",children:z.toUpperCase()},z));return s.jsxs("div",{"data-devteam-panel":!0,children:[s.jsxs("section",{className:"devteam-section","data-devteam-section":"management",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:v(x.devteam.sectionMgmt,i)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:v(x.devteam.groupY1,i)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colName,i)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colSalary,i)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colSpan,i)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colMode,i)}),w]}),s.jsxs("div",{className:"devteam-row","data-devteam-management":!0,children:[s.jsx(fi,{driver:f.get(h.mgmtNameId),value:a[h.mgmtNameId]??"",lang:i,violations:l,onChange:c}),s.jsx(fi,{driver:f.get(h.mgmtSalaryId),value:Ns(a,h.mgmtSalaryId),lang:i,violations:l,onChange:c}),s.jsx(fi,{driver:f.get(h.spanId),value:Ns(a,h.spanId),lang:i,violations:l,onChange:c}),s.jsx("span",{className:"devteam-cell devteam-source-s","data-devteam-source-s":!0,children:"S"}),nn.map(z=>s.jsx(uh,{tag:`management-${z}`,value:p.management[nn.indexOf(z)],pending:g},z))]})]})]}),s.jsxs("section",{className:"devteam-section","data-devteam-section":"staff",children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-section-title":!0,children:v(x.devteam.sectionStaff,i)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1","data-dev-group-y1":!0,children:v(x.devteam.groupY1,i)})]}),s.jsxs("div",{className:"devteam-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colName,i)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colSalary,i)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colPct,i)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colMode,i)}),w]}),h.roles.map((z,R)=>{const N=`${z}.manualFlag`,j=op(a,N)==="Y",M=p.roles[R];return s.jsxs("div",{className:"devteam-row","data-devteam-role":z,children:[s.jsx(fi,{driver:f.get(`${z}.name`),value:a[`${z}.name`]??"",lang:i,violations:l,onChange:c}),s.jsx(fi,{driver:f.get(`${z}.salary`),value:Ns(a,`${z}.salary`),lang:i,violations:l,onChange:c}),s.jsx(fi,{driver:f.get(`${z}.pctOfRevenue`),value:a[`${z}.pctOfRevenue`],lang:i,violations:l,onChange:c,percent:!0,disabled:j}),s.jsxs("span",{className:"devteam-cell devteam-mode","data-driver-id":N,"data-dev-mode":N,role:"radiogroup",children:[s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:N,value:"Y",checked:j,"aria-label":v(x.devteam.modeManual,i),onChange:()=>c(N,"Y")}),s.jsx("span",{"aria-hidden":"true",children:"M"})]}),s.jsxs("label",{className:"devteam-mode-choice",children:[s.jsx("input",{type:"radio",name:N,value:"N",checked:!j,"aria-label":v(x.devteam.modeAuto,i),onChange:()=>c(N,"N")}),s.jsx("span",{"aria-hidden":"true",children:"S"})]})]}),nn.map(_=>j?s.jsx(fi,{driver:f.get(`${z}.headcount.${_}`),value:Ns(a,`${z}.headcount.${_}`),lang:i,violations:l,onChange:c},_):s.jsx(uh,{tag:`role-${R+1}-${_}`,value:M.periods[nn.indexOf(_)],pending:g},_))]},z)}),s.jsxs("div",{className:"devteam-row","data-devteam-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:v(x.devteam.staffSubtotal,i)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),nn.map(z=>s.jsx(uh,{tag:`staff-${z}`,value:p.staff[nn.indexOf(z)],pending:g},z))]})]}),s.jsx("p",{className:"devteam-legend-ms","data-dev-legend":!0,children:v(x.devteam.legendMS,i)})]}),s.jsxs("section",{className:"devteam-section","data-devteam-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-devteam-strategy-title":!0,children:v(h.strategyTitle,i)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:v(h.strategyAsk,i)}),s.jsx("textarea",{rows:5,"data-dev-strategy-input":!0,"data-driver-id":h.strategyId,value:y,onChange:z=>c(h.strategyId,z.currentTarget.value)}),s.jsxs("span",{"data-dev-strategy-count":!0,className:S>pg?"devteam-wordcount over":"devteam-wordcount",children:[S," / ",pg]})]}),s.jsx(lp,{planId:t,slot:h.key,prefix:"dev",lang:i})]})]})}const Nr=360,Xn=210,Et={left:60,right:16,top:16,bottom:56};function w5({title:e,series:t,color:n,lang:a,pending:r}){if(r)return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:v(x.devteam.pending,a)})]});const i=nn.map(p=>p.toUpperCase()),l=Math.max(1,...t),c=p=>Et.top+(1-p/l)*(Xn-Et.top-Et.bottom),f=p=>Et.left+p*(Nr-Et.left-Et.right)/(i.length-1),h=t.map((p,g)=>`${f(g)},${c(p)}`).join(" ");return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsx("div",{className:"tir-chart","data-dev-chart":"management","aria-label":e,children:s.jsxs("svg",{viewBox:`0 0 ${Nr} ${Xn}`,role:"img",children:[er(l).map((p,g)=>s.jsxs("g",{children:[s.jsx("line",{x1:Et.left,x2:Nr-Et.right,y1:c(p),y2:c(p),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:Et.left-8,y:c(p)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(p))})]},g)),i.map((p,g)=>s.jsx("text",{x:f(g),y:Xn-Et.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:p},p)),s.jsx("text",{x:Nr/2,y:Xn-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(x.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Xn/2,transform:`rotate(-90 16 ${Xn/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(x.devteam.yAxis,a)}),s.jsx("polyline",{points:h,fill:"none",stroke:n,strokeWidth:2,"data-dev-line":"management"})]})})]})}const Gu=["#1d4ed8","#0d9488","#b45309","#6d28d9"];function T5({title:e,roles:t,incomplete:n,lang:a}){const r=nn.map(y=>y.toUpperCase()),i=nn.map((y,S)=>t.reduce((w,z)=>w+(z.chartReady?z.periods[S]??0:0),0)),l=Math.max(1,...i),c=y=>Et.top+(1-y/l)*(Xn-Et.top-Et.bottom),f=(Nr-Et.left-Et.right)/r.length,h=22,p=y=>Et.left+y*f+(f-h)/2,g=[];for(let y=0;y<nn.length;y++){let S=0;t.forEach((w,z)=>{if(!w.chartReady)return;const R=w.periods[y]??0;R>0&&(g.push({key:`${w.id}-${nn[y]}`,x:p(y),y:c(S+R),h:c(S)-c(S+R),fill:Gu[z%Gu.length],role:w.id,label:`${w.name} ${r[y]} ${Math.round(R)}`}),S+=R)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart","data-dev-chart":"staff","aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${Nr} ${Xn}`,role:"img",children:[er(l).map((y,S)=>s.jsxs("g",{children:[s.jsx("line",{x1:Et.left,x2:Nr-Et.right,y1:c(y),y2:c(y),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:Et.left-8,y:c(y)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(y))})]},S)),r.map((y,S)=>s.jsx("text",{x:Et.left+S*f+f/2,y:Xn-Et.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:y},y)),s.jsx("text",{x:Nr/2,y:Xn-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(x.devteam.xAxis,a)}),s.jsx("text",{x:16,y:Xn/2,transform:`rotate(-90 16 ${Xn/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(x.devteam.yAxis,a)}),g.map(y=>s.jsx("rect",{x:y.x,y:y.y,width:h,height:y.h,fill:y.fill,"data-dev-seg":!0,"data-dev-seg-role":y.role,"aria-label":y.label},y.key))]}),s.jsx("div",{className:"dev-stack-legend","data-dev-stack-legend":!0,children:t.map((y,S)=>s.jsxs("span",{"data-dev-stack-chip":y.id,className:y.chartReady?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:Gu[S%Gu.length]},"aria-hidden":"true"}),y.name]},y.id))}),n&&s.jsx("p",{className:"dev-chart-note","data-dev-chart-incomplete":!0,children:v(x.devteam.incomplete,a)})]})]})}function E5({lang:e,values:t,group:n}){const a=kx(t,n??cp),r=!a.ok,i=a.roles.map(c=>({id:c.id,name:op(t,`${c.id}.name`)||c.id,chartReady:c.chartReady,periods:c.periods})),l=a.roles.filter(c=>c.chartReady).length;return s.jsxs(s.Fragment,{children:[s.jsx(w5,{chartKey:"management",title:v(x.devteam.chartMgmt,e),series:a.management,color:"#2563eb",lang:e,pending:r}),l>0?s.jsx(T5,{title:v(x.devteam.chartStaff,e),roles:i,incomplete:l<a.roles.length,lang:e}):s.jsxs("section",{"data-tir-chart-card":!0,children:[s.jsx("h4",{children:v(x.devteam.chartStaff,e)}),s.jsx("p",{className:"hint","data-chart-pending":!0,children:v(x.devteam.pending,e)})]})]})}const z5=["q1","q2","q3","q4","y2","y3","y4","y5"],j5={q1:2,q2:5,q3:8,q4:11,y2:18,y3:30,y4:42,y5:54};function N5(e){return e<0?-Math.round(-e):Math.round(e)}function dp(e,t){for(const r of mn){const i=t[r];if(!Array.isArray(i)||i.length!==Gr){const l=i===void 0?"undefined":`length ${i.length}`;throw new TypeError(`insideSalesHeadcount: renewals[${r}] must be a ${Gr}-month Series, got ${l}`)}}const n={};for(const r of z5){const i=j5[r];let l=0;for(const c of mn){if(r==="y2"&&c===1)continue;const f=me(e,`gtm.stream.${c}.insideSales.renewalsPerHC.${r}`);f!==0&&(l+=t[c][i-1]/f)}n[r]=N5(l)}const a=Bd([n.q1,n.q2,n.q3,n.q4],[n.y2,n.y3,n.y4,n.y5]);return a[47]=n.y5,a}const km=[1,2,3,4,5];function C5(e,t,n){const a=me(n,"finance.dsoDays"),r=me(n,"finance.inventoryDays"),i=me(n,"finance.dpoDays"),l=[],c=[],f=[],h=[];for(const y of km){const S=y-1;l.push(e[S]*a/365),c.push(t[S]*r/365),f.push(t[S]*i/365),h.push(l[S]+c[S]-f[S])}const p=[];let g=0;for(const y of km.map(S=>S-1))p.push(h[y]-g),g=h[y];return{ar:l,inventory:c,ap:f,nwc:h,changeInNwc:p}}function O5(e,t){let n=0;e[0]>0&&(n+=6);for(let a=1;a<5;a++)e[a]>0&&e[a-1]<0&&(n+=12+e[a]/t[a]*12);return n}function _5(e,t,n,a,r,i){const l=C5(a,r,i),c=[...e],f=[];for(const p of km){const g=p-1;f.push(c[g]+t[g]-n[g]-l.changeInNwc[g])}const h=[];for(let p=0;p<f.length;p++)h.push(f[p]+(p>0?f[p-1]:0));return{cfo:c,ar:l.ar,inventory:l.inventory,ap:l.ap,nwc:l.nwc,changeInNwc:l.changeInNwc,freeCashflow:f,cumCashflow:h,paybackMonths:O5(h,f)}}const Bm=[1,2,3,4,5];function A5(e,t){const n=[];for(const a of Bm){const r=a-1;n.push(t[r]===0?NaN:e[r]/t[r])}return n}function M5(e){for(let t=1;t<=5;t++){const n=e[t-1];if(n>=0)continue;const a=t===1?0:e[t-2];return 12*(t-1)+-a/(n-a)*12}return 60}function R5(e){let t=e[0];for(const n of e)n<t&&(t=n);return Math.max(0,-t)}function D5(e,t){for(const r of mn)if(Dm(r,e)===0)return null;let n=0;for(const r of mn)for(const i of t.newAdds[r])n+=i;if(!(n>0))return null;let a=0;for(const r of mn){let i=0;for(const S of t.newAdds[r])i+=S;const l=[];for(let S=0;S<60;S++)t.installedBase[r][S]>0&&l.push(S);if(l.length===0)continue;let c=0,f=0,h=0;for(const S of l)c+=t.revenue[r][S],f+=t.installedBase[r][S],h+=t.grossProfit[r][S];const p=c/f,y=(c===0?0:h/c)*p/Dm(r,e);a+=i/n*y}return a}function k5(e,t){const n=Zn(t.marketing),a=[0,0,0,0,0];for(const p of mn){const g=Zn(t.newAdds[p]);for(const y of Bm)a[y-1]+=g[`y${y}`]}const r=A5(Bm.map(p=>n[`y${p}`]),a);let i=0;for(const p of t.marketing)i+=p;let l=0;for(const p of a)l+=p;const c=l===0?NaN:i/l,f=D5(e,t),h=f===null||!Number.isFinite(c)||c===0?null:f/c;return{cac:r,ltv:f,ltvToCac:h,runwayMonths:M5(t.cumCashflow),peakFunding:R5(t.cumCashflow)}}function B5(e,t,n){const a=Ge();for(let r=1;r<=60;r++){const i=Math.ceil(r/12);a[r-1]=me(n,`product.stream.${e}.element.${t}.grossMargin.${i}`)}return a}function U5(e,t,n,a,r){const i=B5(e,t,r),l=Ud(e,t,r),c=Ax(e,t,r),f={};for(const h of Vo){if(h==="renewal"||h==="direct"){f[h]=n[h].map((w,z)=>w*i[z]);continue}const p=h==="online"?a.ownSite:h==="store"?a.ownStore:Ge(),g=h==="online"?a["3rdSite"]:h==="store"?a["3rdStore"]:a.reseller,S=me(r,`product.stream.${e}.element.${t}.${h==="online"?"onlineCommission":h==="store"?"storeCommission":"resellerDiscount"}`);f[h]=p.map((w,z)=>(w+g[z])*(c[z]/l)*i[z]-g[z]*(c[z]/l)*S)}return f}const H5=[1,2,3];function $5(e,t){const n=e[t];return n==null?"":String(n)}function L5(e,t){return Math.pow(1+me(e,"hr.salaryAdjustmentPct"),t-1)}const q5=new Set(["product.support.role.2","product.support.role.3","product.support.role.4","gtm.salesStaffing.mainMarket.other1","gtm.salesStaffing.mainMarket.other2"]);function Y5(e,t){const n=me(t,"hr.benefitOverheadPct"),a=Ge();for(const r of Object.keys(e.byRole)){if(q5.has(r))continue;const i=me(t,d5(r));if(i===0)continue;const l=e.byRole[r];for(let c=0;c<60;c++)a[c]+=l[c]*i}for(let r=0;r<60;r++)a[r]*=(1+n)*L5(t,Math.ceil((r+1)/12));return a}function Bx(e,t){const n=Zn(e),a=Ge(),r=$5(t,"gtm.marketing.budget.method")==="Y",i=me(t,"gtm.marketing.budget.floor"),l=me(t,"gtm.marketing.budget.pctOfRevenue");for(let c=1;c<=5;c++){const f=me(t,`gtm.marketing.budget.manual.${c}`),h=r?f:Math.max(i,l*n[`y${c}`])+f;for(let p=(c-1)*12+1;p<=c*12;p++)a[p-1]=h/12}return a}function P5(e){const t=me(e,"gtm.store.rentPerStorePerMonth"),n=Ge();for(const a of H5){const r=Bd([me(e,`gtm.stream.${a}.store.ownCount.q1`),me(e,`gtm.stream.${a}.store.ownCount.q2`),me(e,`gtm.stream.${a}.store.ownCount.q3`),me(e,`gtm.stream.${a}.store.ownCount.q4`)],[me(e,`gtm.stream.${a}.store.ownCount.y2`),me(e,`gtm.stream.${a}.store.ownCount.y3`),me(e,`gtm.stream.${a}.store.ownCount.y4`),me(e,`gtm.stream.${a}.store.ownCount.y5`)]);for(let i=0;i<60;i++)n[i]+=r[i]}return n.map(a=>a*t)}function vg(e,t,n){const a=Ge();for(let r=1;r<=60;r++)a[r-1]=e[r-1]*me(t,`finance.${n}.${Math.ceil(r/12)}`);return a}function I5(e,t,n,a){const r=Y5(e,a),i=Bx(t,a),l=P5(a),c=vg(n,a,"gnaPct"),f=vg(n,a,"badDebtPct"),h=Ge();for(let p=0;p<60;p++)h[p]=r[p]+i[p]+l[p]+c[p]+f[p];return{salary:r,marketing:i,storeRental:l,ga:c,badDebt:f,total:h}}function K5(e,t){const n=e[t];return n==null?"":String(n)}function G5(e,t){const n=Zn(e),a=K5(t,"product.capex.method")==="Y",r=me(t,"product.capex.floor"),i=me(t,"product.capex.pctOfRevenue");return[1,2,3,4,5].map(l=>a?me(t,`product.capex.manual.${l}`):Math.max(r,i*n[`y${l}`]))}function V5(e,t){const n=me(t,"finance.depreciationYears"),a=Ge();if(n===0)return a;let r=0;for(let i=1;i<=60;i++){const l=e[Math.ceil(i/12)-1];r+=l/(144*n),a[i-1]=r}return a}function Q5(e,t,n,a){const r=Ge();for(let w=0;w<60;w++)r[w]=e[w]-t.total[w];const i=V5(n,a),l=Ge();for(let w=0;w<60;w++)l[w]=r[w]-i[w]-0;const c=Zn(l),f=me(a,"finance.taxRate"),h=me(a,"finance.nolExpiryYears"),p=[],g=[],y=[];let S=[];for(let w=1;w<=5;w++){const z=c[`y${w}`]*f,R=z<0?z:0;h>0&&(S=S.filter(I=>w-I.origin<=h));let N=0;for(const I of S)N+=-I.amount;const j=z<0?0:Math.min(N,z),M=z<0?0:z-j;let _=j;const $=[];for(const I of S){if(_<=0){$.push(I);continue}const ee=Math.min(-I.amount,_);_-=ee;const he=I.amount+ee;he<0&&$.push({origin:I.origin,amount:he})}R<0&&$.push({origin:w,amount:R}),S=$;let P=0;for(const I of S)P+=I.amount;p.push(M),g.push(c[`y${w}`]-M),y.push(P)}return{ebitda:r,depreciation:i,ebit:l,taxAnnual:p,netIncomeAnnual:g,cumLossBalance:y}}const Z5=["l1","l2","l3"];function vi(e,t){let n=0;for(let a=0;a<t.length;a++)n+=t[a]/Math.pow(1+e,a+1);return n}function X5(e,t){let n=0;for(let a=0;a<t.length;a++)n-=(a+1)*t[a]/Math.pow(1+e,a+2);return n}function F5(e,t=.1){const n=e.some(g=>g>0),a=e.some(g=>g<0);if(!n||!a)return null;let r=1;for(const g of e)r=Math.max(r,Math.abs(g));const i=1e-9*r;let l=t;for(let g=0;g<200;g++){const y=vi(l,e),S=X5(l,e);if(!Number.isFinite(y)||!Number.isFinite(S)||S===0)break;const w=l-y/S;if(!Number.isFinite(w)||w<=-.999)break;if(Math.abs(w-l)<1e-15){l=w;break}l=w}if(Number.isFinite(l)&&Math.abs(vi(l,e))<=i)return l;let c=-.99,f=10;const h=vi(c,e),p=vi(f,e);if(!Number.isFinite(h)||!Number.isFinite(p)||h*p>0)return null;for(let g=0;g<200;g++){const y=(c+f)/2,S=vi(y,e);if(Math.abs(S)<=i)return y;h*S<=0?f=y:c=y}return(c+f)/2}function W5(e,t,n){const a=[];for(let r=1;r<=5;r++)a.push(e*Math.pow(1+t,r));return vi(n,a)}function J5(e,t){const n=e[t];if(n==null||n==="")return!1;if(typeof n=="boolean")return n;throw new TypeError(`driver "${t}": expected a boolean, got ${typeof n}`)}function e4(e,t){const n=me(t,"valuation.terminalGrowth"),a=J5(t,"valuation.includeTerminalValue"),r={},i={},l={},c={};for(const f of Z5){const h=me(t,`finance.discountRate.${f}`),p=vi(h,e);if(r[f]=p,!a){i[f]=0,l[f]=p,c[f]=0;continue}const g=W5(e[4],n,h),y=g/Math.pow(1+h,6);i[f]=g,l[f]=p+y,c[f]=l[f]>0?y/l[f]:0}return{irr:F5(e),npv:r,terminalValue:i,enterpriseValue:l,terminalValueShare:c}}function pr(e){return[1,2,3,4,5].map(t=>e[`y${t}`])}function Ux(e){const t=Ge();for(const n of mn){const a=Hx(n,e).revenue;for(let r=0;r<Gr;r++)t[r]+=a[r]}return pr(Zn(Bx(t,e)))}function Hx(e,t){const n=il(e,t),a=Zi(e,n,t),r=np(e,n,a,t),i=Ge(),l=Ge();for(const f of Oo){const h=ap(e,f,r,n,t),p=rp(e,f,h,t),g=U5(e,f,p,_x(e,f,r,n,t),t);for(const y of Vo)for(let S=0;S<Gr;S++)i[S]+=p[y][S],l[S]+=g[y][S]}const c=Ge();for(const f of Qo)for(let h=0;h<Gr;h++)c[h]+=r[f][h];return{adds:n,renew:a,bySub:r,revenue:i,grossProfit:l,base:c}}function t4(e){const t=[];let n=!1;for(const a of mn)me(e,`product.stream.${a}.churnRate`)>0&&(n=!0);return n&&t.push("R1.1-churn"),(me(e,"finance.dsoDays")>0||me(e,"finance.inventoryDays")>0||me(e,"finance.dpoDays")>0)&&t.push("R1.4-working-capital"),me(e,"finance.nolExpiryYears")>0&&t.push("R1.5-nol-expiry"),me(e,"valuation.terminalGrowth")!==.02&&t.push("R1.6-terminal-growth"),t}function n4(e){const t={...e.values};if(e.scenario)for(const[re,Ce]of Object.entries(e.scenario))Ce!==void 0&&(t[re]=Ce);const n={},a={},r={},i={},l={};for(const re of mn){const Ce=Hx(re,t);n[re]=Ce.adds,a[re]=Ce.renew,r[re]=Ce.revenue,i[re]=Ce.grossProfit,l[re]=Ce.base}const c=Ge(),f=Ge();for(const re of mn)for(let Ce=0;Ce<Gr;Ce++)c[Ce]+=r[re][Ce],f[Ce]+=i[re][Ce];const h=sp(t,dp(t,a)),p=I5(h,c,Mx(t),t),g=G5(c,t),y=Q5(f,p,g,t),S=pr(Zn(c)),w=pr(Zn(f)),z=pr(Zn(y.depreciation)),R=pr(Zn(p.total)),N=pr(Zn(y.ebitda)),j=pr(Zn(y.ebit)),M=S.map((re,Ce)=>re-w[Ce]),_=_5(y.netIncomeAnnual,z,g,S,M,t),$=e4(_.freeCashflow,t),P={revenue:r,grossProfit:i,installedBase:l,newAdds:Object.fromEntries(mn.map(re=>[re,n[re].total])),marketing:p.marketing,cumCashflow:_.cumCashflow},I=k5(t,P),ee=pr(n5(h.total)),he=S.map((re,Ce)=>re===0?NaN:w[Ce]/re);return{monthly:{revenue:c,grossProfit:f,opex:p.total,ebitda:y.ebitda,ebit:y.ebit,headcount:h.total},annual:{revenue:S,grossProfit:w,grossMargin:he,opex:R,ebitda:N,ebit:j,tax:y.taxAnnual,netIncome:y.netIncomeAnnual,capex:g,depreciation:z,changeInNwc:_.changeInNwc,freeCashflow:_.freeCashflow,cumCashflow:_.cumCashflow,headcount:ee},metrics:{irr:$.irr,paybackMonths:_.paybackMonths,npv:$.npv,enterpriseValue:$.enterpriseValue,terminalValueShare:$.terminalValueShare,cac:I.cac,ltv:I.ltv,ltvToCac:I.ltvToCac,runwayMonths:I.runwayMonths,peakFunding:I.peakFunding},divergences:t4(t)}}const a4=Object.freeze(Object.defineProperty({__proto__:null,annualMarketingBudget:Ux,runProjection:n4},Symbol.toStringTag,{value:"Module"}));function r4(e,t){const n=e[t];return typeof n=="number"&&Number.isFinite(n)?n:0}const Si=["q1","q2","q3","q4","y2","y3","y4","y5"],i4={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48},sa=()=>Si.map(()=>0),Vu=nd.map(e=>`gtm.salesStaffing.${e.market}.${e.role}`),gg=Rd.map(e=>`gtm.marketing.staff.${e.role}`),s4=e=>e.endsWith(".other1")||e.endsWith(".other2"),fr=(e,t)=>{if(t)for(let n=0;n<e.length;n++)e[n]+=t[n]??0};function Hd(e){const t=Vu.map(s4),n=a=>Si.map(r=>r4(e,`${a}.headcount.${r}`));try{const a={};for(const g of mn){const y=e;a[g]=Zi(g,il(g,y),y)}const r=sp(e,dp(e,a)),i=g=>Si.map(y=>g[i4[y]]??0),l={};for(const g of Vu)l[g]=i(r.byRole[g]??[]);const c=sa(),f=sa(),h=sa(),p=sa();for(const g of["gtm.salesStaffing.mainMarket.salesDirector","gtm.salesStaffing.mainMarket.accountManager","gtm.salesStaffing.mainMarket.channelManager","gtm.salesStaffing.mainMarket.insideSales","gtm.salesStaffing.mainMarket.other1","gtm.salesStaffing.mainMarket.other2"])fr(c,l[g]);for(const g of["gtm.salesStaffing.overseas.salesDirector","gtm.salesStaffing.overseas.accountManager","gtm.salesStaffing.overseas.other1","gtm.salesStaffing.overseas.other2"])fr(f,l[g]);for(const g of["gtm.salesStaffing.mainMarket.other1","gtm.salesStaffing.mainMarket.other2","gtm.salesStaffing.overseas.other1","gtm.salesStaffing.overseas.other2"])fr(p,l[g]);for(const g of["gtm.salesStaffing.mainMarket.salesDirector","gtm.salesStaffing.mainMarket.channelManager"])fr(h,l[g]);return fr(h,l["gtm.salesStaffing.overseas.salesDirector"]),fr(p,l["gtm.salesStaffing.mainMarket.accountManager"]),fr(p,l["gtm.salesStaffing.mainMarket.insideSales"]),fr(p,l["gtm.salesStaffing.overseas.accountManager"]),{ok:!0,roles:Vu.map((g,y)=>({key:g,manual:t[y],periods:t[y]?n(g):l[g]})),salesTotal:i(r.byGroup.sales??[]),mainTotal:c,overseasTotal:f,mgmtTotal:h,nonMgmtTotal:p,marketingRoles:gg.map(g=>({key:g,manual:!0,periods:n(g)})),marketingTotal:i(r.byGroup.marketing??[])}}catch{return{ok:!1,roles:Vu.map((a,r)=>({key:a,manual:t[r],periods:t[r]?n(a):sa()})),salesTotal:sa(),mainTotal:sa(),overseasTotal:sa(),mgmtTotal:sa(),nonMgmtTotal:sa(),marketingRoles:gg.map(a=>({key:a,manual:!0,periods:n(a)})),marketingTotal:sa()}}}const wi=360,Ha=210,St={left:60,right:16,top:16,bottom:56},l4=["#1d4ed8","#0d9488","#b45309","#7c3aed"];function oo({title:e,chartKey:t,roles:n,colors:a,lang:r,attrs:i,pendingText:l,incompleteText:c,yAxisText:f,header:h}){const p=Si.map(_=>_.toUpperCase()),g=n.filter(_=>_.ready).length;if(g===0)return s.jsxs("section",{"data-tir-chart-card":!0,children:[h??s.jsx("h4",{children:e}),s.jsx("p",{className:"hint","data-gtm-chart-pending":!0,children:l??v(x.devteam.pending,r)})]});const y=i??(t==="staff"?{"data-gtm-chart-staff":""}:{"data-gtm-chart-marketing":""}),S=Si.map((_,$)=>n.reduce((P,I)=>P+(I.ready?I.periods[$]??0:0),0)),w=Math.max(1,...S),z=_=>St.top+(1-_/w)*(Ha-St.top-St.bottom),R=(wi-St.left-St.right)/p.length,N=22,j=_=>St.left+_*R+(R-N)/2,M=[];for(let _=0;_<Si.length;_++){let $=0;n.forEach((P,I)=>{if(!P.ready)return;const ee=P.periods[_]??0;ee>0&&(M.push({key:`${P.key}-${Si[_]}`,x:j(_),y:z($+ee),h:z($)-z($+ee),fill:a[I%a.length],role:P.key,label:`${P.name} ${p[_]} ${Math.round(ee)}`}),$+=ee)})}return s.jsxs("section",{"data-tir-chart-card":!0,children:[h??s.jsx("h4",{children:e}),s.jsxs("div",{className:"tir-chart",...y,"aria-label":e,children:[s.jsxs("svg",{viewBox:`0 0 ${wi} ${Ha}`,role:"img",children:[er(w).map((_,$)=>s.jsxs("g",{children:[s.jsx("line",{x1:St.left,x2:wi-St.right,y1:z(_),y2:z(_),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:St.left-8,y:z(_)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(_))})]},$)),p.map((_,$)=>s.jsx("text",{x:St.left+$*R+R/2,y:Ha-St.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:_},_)),s.jsx("text",{x:wi/2,y:Ha-8,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-x":!0,children:v(x.devteam.xAxis,r)}),s.jsx("text",{x:16,y:Ha/2,transform:`rotate(-90 16 ${Ha/2})`,textAnchor:"middle",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:f??v(x.devteam.yAxis,r)}),M.map(_=>s.jsx("rect",{x:_.x,y:_.y,width:N,height:_.h,fill:_.fill,"data-gtm-seg":!0,"data-gtm-seg-role":_.role,"aria-label":_.label},_.key))]}),s.jsx("div",{className:"dev-stack-legend","data-gtm-stack-legend":!0,children:n.map((_,$)=>s.jsxs("span",{"data-gtm-stack-chip":_.key,className:_.ready?"dev-stack-chip":"dev-stack-chip dim",children:[s.jsx("span",{className:"dev-stack-swatch",style:{background:a[$%a.length]},"aria-hidden":"true"}),_.name]},_.key))}),g<n.length&&s.jsx("p",{className:"dev-chart-note","data-gtm-chart-incomplete":!0,children:c??v(x.devteam.incomplete,r)})]})]})}const o4=["total","main","overseas"],u4={total:x.gtm.staffTabTotal,main:x.gtm.staffTabMain,overseas:x.gtm.staffTabOverseas},c4="#2563eb",bg="#ea580c",d4="#1d4ed8",f4="#0d9488";function h4({lang:e,values:t}){const[n,a]=H.useState("total"),r=Hd(t),i=v(x.gtm.netPending,e),l=v(x.gtm.staffTabMain,e),c=v(x.gtm.staffTabOverseas,e),f=n==="overseas"?[{key:"overseas",name:c,ready:r.ok,periods:r.overseasTotal}]:[{key:"mainMarket",name:l,ready:r.ok,periods:r.mainTotal},...n==="total"?[{key:"overseas",name:c,ready:r.ok,periods:r.overseasTotal}]:[]],h=s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:v(x.gtm.chartStaffOverall,e)}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":v(x.gtm.staffTabAria,e),children:o4.map(p=>s.jsx("button",{type:"button","data-gtm-stafftab":p,className:n===p?"gtm-net-pill active":"gtm-net-pill","aria-pressed":n===p,onClick:()=>a(p),children:v(u4[p],e)},p))})]});return s.jsxs(s.Fragment,{children:[s.jsx(oo,{title:v(x.gtm.chartStaffOverall,e),chartKey:"staff",attrs:{"data-gtm-chart-staff-total":""},roles:f,colors:n==="overseas"?[bg]:[c4,bg],lang:e,header:h,pendingText:i,incompleteText:i}),s.jsx(oo,{title:v(x.gtm.chartStaffMgmt,e),chartKey:"staff",attrs:{"data-gtm-chart-staff-mgmt":""},roles:[{key:"management",name:v(x.gtm.chartStaffMgmt,e),ready:r.ok,periods:r.mgmtTotal}],colors:[d4],lang:e,pendingText:i,incompleteText:i}),s.jsx(oo,{title:v(x.gtm.chartStaffNonMgmt,e),chartKey:"staff",attrs:{"data-gtm-chart-staff-nonmgmt":""},roles:[{key:"nonManagement",name:v(x.gtm.chartStaffNonMgmt,e),ready:r.ok,periods:r.nonMgmtTotal}],colors:[f4],lang:e,pendingText:i,incompleteText:i})]})}function m4({lang:e,values:t}){const n=Hd(t);return s.jsx(oo,{title:v(x.gtm.chartMarketingStaff,e),chartKey:"marketing",roles:n.marketingRoles.map(a=>{const r=Rd.find(i=>`gtm.marketing.staff.${i.role}`===a.key);return{key:a.key,name:r?e==="en"?r.roleEn:r.roleZh:a.key,ready:n.ok,periods:a.periods}}),colors:l4,lang:e})}const zc=["y1","y2","y3","y4","y5"];function p4(e){try{return{ok:!0,years:Ux(e)}}catch{return{ok:!1,years:zc.map(()=>0)}}}function y4({lang:e,values:t}){const{ok:n,years:a}=p4(t),r=Math.max(1,...a),i=h=>St.top+(1-h/r)*(Ha-St.top-St.bottom),l=26,c=(wi-St.left-St.right)/zc.length,f=h=>St.left+h*c+(c-l)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-chart-budget-trend":!0,children:[s.jsx("div",{className:"gtm-net-chart-head",children:s.jsx("h4",{children:v(x.gtm.chartBudgetTrend,e)})}),n?s.jsx("div",{className:"tir-chart","aria-label":v(x.gtm.chartBudgetTrend,e),children:s.jsxs("svg",{viewBox:`0 0 ${wi} ${Ha}`,role:"img",children:[er(r).map((h,p)=>s.jsxs("g",{children:[s.jsx("line",{x1:St.left,x2:wi-St.right,y1:i(h),y2:i(h),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:St.left-8,y:i(h)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:String(Math.round(h))})]},p)),zc.map((h,p)=>{const g=a[p]??0;return s.jsxs("g",{"data-gtm-budget-bar":h,children:[s.jsx("rect",{x:f(p),y:i(g),width:l,height:i(0)-i(g),fill:"#0f766e"}),s.jsx("text",{x:f(p)+l/2,y:i(g)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:String(Math.round(g))})]},h)}),zc.map((h,p)=>s.jsx("text",{x:St.left+p*c+c/2,y:Ha-St.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:h.toUpperCase()},h))]})}):s.jsx("p",{className:"hint",children:v(x.gtm.netPending,e)})]})}const Ia=["q1","q2","q3","q4","y2","y3","y4","y5"],v4={q1:0,q2:3,q3:6,q4:9,y2:12,y3:24,y4:36,y5:48};function g4(e,t){const n=e[t];return typeof n=="number"&&Number.isFinite(n)?n:0}const ch=()=>Ia.map(()=>0),b4=()=>Ia.map(()=>1),x4={prodLocal:"directLocal",prodOverseas:"directOverseas",prodOwnSite:"onlineOwn",prodThirdSite:"onlineThird",prodOwnStore:"storeOwn",prodThirdStore:"storeThird",prodReseller:"reseller",prodInside:"insideSales"},xg={localHC:{zh:"本地業務人數",en:"Local sales HC"},overseasHC:{zh:"海外業務人數",en:"Overseas sales HC"},ownSiteHC:{zh:"自有官網",en:"Own site"},localProd:{zh:"本地每人每月成交",en:"Local units per HC·month"},overseasProd:{zh:"海外每人每月成交",en:"Overseas units per HC·month"},localUnits:{zh:"本地成交件數",en:"Local units sold"},overseasUnits:{zh:"海外成交件數",en:"Overseas units sold"},thirdChannels:{zh:"第三方平台數",en:"3rd-party channels"},ownSiteProd:{zh:"自有官網每月件數",en:"Own-site units per month"},thirdSiteProd:{zh:"第三方每平台每月件數",en:"Units per 3rd-party channel"},ownSiteUnits:{zh:"自有官網成交",en:"Own-site units sold"},thirdSiteUnits:{zh:"第三方平台成交",en:"3rd-party units sold"},ownStores:{zh:"自有店數",en:"Own stores"},thirdStores:{zh:"第三方店數",en:"3rd-party stores"},ownStoreProd:{zh:"自有店每月件數",en:"Own-store units per month"},thirdStoreProd:{zh:"第三方店每月件數",en:"3rd-party store units per month"},ownStoreUnits:{zh:"自有店成交",en:"Own-store units sold"},thirdStoreUnits:{zh:"第三方店成交",en:"3rd-party store units sold"},resellerCount:{zh:"經銷商數",en:"Resellers"},resellerProd:{zh:"每經銷商每月件數",en:"Units per reseller·month"},resellerUnits:{zh:"經銷成交件數",en:"Reseller units sold"},insideHC:{zh:"內勤人數",en:"Inside sales HC"},insideProd:{zh:"每人每月續約件數",en:"Renewals per HC·month"},renewUnits:{zh:"續約成交件數",en:"Renewal units sold"}},$x=["prodLocal","prodOverseas","prodOwnSite","prodThirdSite","prodOwnStore","prodThirdStore","prodReseller","prodInside"],S4={prodLocal:{zh:"直接—本地",en:"Direct·Local"},prodOverseas:{zh:"直接—海外",en:"Direct·Overseas"},prodOwnSite:{zh:"官網",en:"Own site"},prodThirdSite:{zh:"第三方平台",en:"3rd party"},prodOwnStore:{zh:"自有店",en:"Own store"},prodThirdStore:{zh:"第三方店",en:"3rd store"},prodReseller:{zh:"經銷",en:"Reseller"},prodInside:{zh:"內勤",en:"Inside"}},w4=["resources","productivity","units"],T4={resources:{zh:"資源數",en:"Resources"},productivity:{zh:"產能",en:"Productivity"},units:{zh:"賣出件數",en:"Units sold"}},Sg={direct:["#2563eb","#ea580c"],online:["#16a34a","#ca8a04"],retail:["#dc2626","#0d9488"],reseller:["#7c3aed"],inside:["#1d4ed8"]};function wg(e,t){const n=a=>Ia.map(r=>g4(e,`gtm.stream.${t}.${a}.${r}`));return{prodLocal:n("direct.local.unitsPerHC"),prodOverseas:n("direct.overseas.unitsPerHC"),prodOwnSite:n("online.ownUnitsPerMonth"),prodThirdSite:n("online.unitsPerChannel"),prodOwnStore:n("store.ownUnitsPerStore"),prodThirdStore:n("store.thirdPartyUnitsPerStore"),prodReseller:n("reseller.unitsPerReseller"),prodInside:n("insideSales.renewalsPerHC")}}function E4(e,t){const n=l=>Ia.map(c=>l[v4[c]]??0),a=(l,c,f)=>({key:l,ready:c,periods:f}),r={};for(const l of $x)r[l]=e[`gtm.stream.${t}.channelMix.${x4[l]}`]===!0;const i=a("ownSiteHC",!0,r.prodOwnSite?b4():ch());try{const l=e,c={};for(const y of mn)c[y]=Zi(y,il(y,l),l);const f=il(t,l),h=r5(t,l),p=dp(l,c),g=wg(e,t);return{ok:!0,productivity:g,total:n(f.total),deployed:r,channels:{direct:{resources:{roles:[a("localHC",!0,n(h.directLocalHC)),a("overseasHC",!0,n(h.directOverseasHC))]},productivity:{roles:[a("localProd",!0,g.prodLocal),a("overseasProd",!0,g.prodOverseas)]},units:{roles:[a("localUnits",!0,n(f.directLocal)),a("overseasUnits",!0,n(f.directOverseas))]}},online:{resources:{roles:[i,a("thirdChannels",!0,n(h.thirdSiteChannels))]},productivity:{roles:[a("ownSiteProd",!0,g.prodOwnSite),a("thirdSiteProd",!0,g.prodThirdSite)]},units:{roles:[a("ownSiteUnits",!0,n(f.bySub.ownSite)),a("thirdSiteUnits",!0,n(f.bySub["3rdSite"]))]}},retail:{resources:{roles:[a("ownStores",!0,n(h.ownStores)),a("thirdStores",!0,n(h.thirdStores))]},productivity:{roles:[a("ownStoreProd",!0,g.prodOwnStore),a("thirdStoreProd",!0,g.prodThirdStore)]},units:{roles:[a("ownStoreUnits",!0,n(f.bySub.ownStore)),a("thirdStoreUnits",!0,n(f.bySub["3rdStore"]))]}},reseller:{resources:{roles:[a("resellerCount",!0,n(h.resellerCount))]},productivity:{roles:[a("resellerProd",!0,g.prodReseller)]},units:{roles:[a("resellerUnits",!0,n(f.bySub.reseller))]}},inside:{resources:{roles:[a("insideHC",!0,n(p))]},productivity:{roles:[a("insideProd",!0,g.prodInside)]},units:{roles:[a("renewUnits",!0,n(c[t]))]}}}}}catch{const c=h=>({key:h,ready:!1,periods:ch()}),f=wg(e,t);return{ok:!1,productivity:f,total:ch(),deployed:r,channels:{direct:{resources:{roles:[c("localHC"),c("overseasHC")]},productivity:{roles:[a("localProd",!0,f.prodLocal),a("overseasProd",!0,f.prodOverseas)]},units:{roles:[c("localUnits"),c("overseasUnits")]}},online:{resources:{roles:[i,c("thirdChannels")]},productivity:{roles:[a("ownSiteProd",!0,f.prodOwnSite),a("thirdSiteProd",!0,f.prodThirdSite)]},units:{roles:[c("ownSiteUnits"),c("thirdSiteUnits")]}},retail:{resources:{roles:[c("ownStores"),c("thirdStores")]},productivity:{roles:[a("ownStoreProd",!0,f.prodOwnStore),a("thirdStoreProd",!0,f.prodThirdStore)]},units:{roles:[c("ownStoreUnits"),c("thirdStoreUnits")]}},reseller:{resources:{roles:[c("resellerCount")]},productivity:{roles:[a("resellerProd",!0,f.prodReseller)]},units:{roles:[c("resellerUnits")]}},inside:{resources:{roles:[c("insideHC")]},productivity:{roles:[a("insideProd",!0,f.prodInside)]},units:{roles:[c("renewUnits")]}}}}}}const $s=360,Ls=210,gt={left:40,right:12,top:18,bottom:56},qs=26,ud=e=>e.toFixed(2);function z4({computed:e,lang:t}){const n=e.total,a=Math.max(1,...n),r=c=>gt.top+(1-c/a)*(Ls-gt.top-gt.bottom),i=($s-gt.left-gt.right)/Ia.length,l=c=>gt.left+c*i+(i-qs)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-total":!0,children:[s.jsx("div",{className:"gtm-net-chart-head",children:s.jsx("h4",{children:v(x.gtm.chartTotalSales,t)})}),e.ok?s.jsx("div",{className:"tir-chart","aria-label":v(x.gtm.chartTotalSales,t),children:s.jsxs("svg",{viewBox:`0 0 ${$s} ${Ls}`,role:"img",children:[er(a).map((c,f)=>s.jsxs("g",{children:[s.jsx("line",{x1:gt.left,x2:$s-gt.right,y1:r(c),y2:r(c),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:gt.left-6,y:r(c)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:ud(c)})]},f)),Ia.map((c,f)=>{const h=n[f]??0;return s.jsxs("g",{"data-gtm-net-total-bar":c,children:[s.jsx("rect",{x:l(f),y:r(h),width:qs,height:r(0)-r(h),fill:"#0f766e"}),s.jsx("text",{x:l(f)+qs/2,y:r(h)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:ud(h)})]},c)}),Ia.map((c,f)=>s.jsx("text",{x:gt.left+f*i+i/2,y:Ls-gt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:c.toUpperCase()},c))]})}):s.jsx("p",{className:"hint",children:v(x.gtm.netPending,t)})]})}function j4({computed:e,lang:t}){const[n,a]=H.useState("q1"),r=Ia.indexOf(n),i=$x.filter(g=>e.deployed[g]===!0),l=i.map(g=>{var y;return((y=e.productivity[g])==null?void 0:y[r])??0}),c=Math.max(1,...l),f=g=>gt.top+(1-g/c)*(Ls-gt.top-gt.bottom),h=($s-gt.left-gt.right)/Math.max(1,i.length),p=g=>gt.left+g*h+(h-qs)/2;return s.jsxs("section",{className:"gtm-net-chart-card","data-gtm-net-productivity":!0,children:[s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:v(x.gtm.productivityHeading,t)}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":v(x.gtm.periodAria,t),children:Ia.map(g=>s.jsx("button",{type:"button","data-gtm-net-period-pill":g,className:n===g?"gtm-net-pill active":"gtm-net-pill","aria-pressed":n===g,onClick:()=>a(g),children:g.toUpperCase()},g))})]}),i.length===0?s.jsx("p",{className:"hint","data-gtm-net-prod-empty":!0,children:v(x.gtm.netProdEmpty,t)}):s.jsx("div",{className:"tir-chart","data-gtm-net-productivity-chart":!0,"aria-label":v(x.gtm.productivityHeading,t),children:s.jsxs("svg",{viewBox:`0 0 ${$s} ${Ls}`,role:"img",children:[s.jsx("text",{x:gt.left,y:12,textAnchor:"start",fontSize:10,fill:"#374151","data-axis-title-y":!0,children:v(x.gtm.netProdYAxis,t)}),er(c).map((g,y)=>s.jsxs("g",{children:[s.jsx("line",{x1:gt.left,x2:$s-gt.right,y1:f(g),y2:f(g),stroke:"#e5e7eb",strokeWidth:1}),s.jsx("text",{x:gt.left-6,y:f(g)+3,textAnchor:"end",fontSize:9,fill:"#6b7280","data-axis-y-tick":!0,children:ud(g)})]},y)),i.map((g,y)=>{const S=l[y]??0;return s.jsxs("g",{"data-gtm-net-prod-bar":g,children:[s.jsx("rect",{x:p(y),y:f(S),width:qs,height:f(0)-f(S),fill:"#0284c7"}),s.jsx("text",{x:p(y)+qs/2,y:f(S)-4,textAnchor:"middle",fontSize:9,fill:"#374151",children:ud(S)})]},g)}),i.map((g,y)=>s.jsx("text",{x:gt.left+y*h+h/2,y:Ls-gt.bottom+18,textAnchor:"middle",fontSize:9,fill:"#6b7280","data-axis-x-tick":!0,children:v(S4[g],t)},g))]})})]})}function N4({channelKey:e,title:t,channel:n,lang:a}){const[r,i]=H.useState("resources"),l=n[r],c=v(x.gtm.netPending,a),f=v(x.gtm.netYAxis,a),h=l.roles.map(g=>{var y,S;return{key:g.key,name:a==="en"?((y=xg[g.key])==null?void 0:y.en)??g.key:((S=xg[g.key])==null?void 0:S.zh)??g.key,ready:g.ready,periods:g.periods}}),p=s.jsxs("div",{className:"gtm-net-chart-head",children:[s.jsx("h4",{children:t}),s.jsx("div",{className:"gtm-net-view-pills",role:"tablist","aria-label":v(x.gtm.viewAria,a),children:w4.map(g=>s.jsx("button",{type:"button","data-gtm-net-view-pill":g,className:r===g?"gtm-net-pill active":"gtm-net-pill","aria-pressed":r===g,onClick:()=>i(g),children:v(T4[g],a)},g))})]});return s.jsx("section",{className:"gtm-net-chart-card","data-gtm-net-channel-card":e,children:s.jsx(oo,{title:"",chartKey:"staff",attrs:{"data-gtm-chart-network":e},roles:h,colors:Sg[e]??Sg.direct,lang:a,header:p,pendingText:c,incompleteText:c,yAxisText:f})})}function C4({lang:e,values:t,stream:n}){const a=H.useMemo(()=>E4(t,n),[t,n]),r={direct:x.gtm.chartDirect,online:x.gtm.chartOnline,retail:x.gtm.chartRetail,reseller:x.gtm.chartReseller,inside:x.gtm.chartInside};return s.jsxs("div",{"data-gtm-net-charts":!0,children:[s.jsx(z4,{computed:a,lang:e}),s.jsx(j4,{computed:a,lang:e}),s.jsxs("div",{className:"gtm-net-charts-resources","data-gtm-net-resources":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:v(x.gtm.resourcesHeading,e)}),["direct","online","retail","reseller","inside"].map(i=>s.jsx(N4,{channelKey:i,title:e==="en"?r[i].en:r[i].zh,channel:a.channels[i],lang:e},i))]})]})}const Um={"s2.01-channel-is-a-promise":"network","s2.02-capacity-not-demand":"network","s2.04-channel-discount":"network","s2.05-own-vs-third-party":"network","s2.07-store-rent-only-own":"network","s2.03-sales-ramp":"staffing","s2.08-flat-output-rising-headcount":"staffing","s2.06-marketing-floor":"marketing"},dh={network:"sales-network",staffing:"sales-staffing",marketing:"marketing-resources"};function O4(e){var n;const t=(n=Qi.find(a=>a.id==="gtm"))==null?void 0:n.items.find(a=>a.id===dh[e]);return(t==null?void 0:t.title)??{zh:dh[e],en:dh[e]}}function _4({planId:e,tab:t,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,streamCount:f,activeStream:h,onSelectStream:p,onChange:g}){const y=H.useMemo(()=>Zr.filter(z=>Um[z.id]===t),[t]),S=H.useMemo(()=>{const z={};for(let R=1;R<=3;R+=1){const N=a[`product.stream.${String(R)}.name`];typeof N=="string"&&N.trim().length>0&&(z[R]=N)}return z},[a]),w=H.useMemo(()=>{const z=[];for(let R=1;R<=f;R+=1)z.push({index:R,complete:!0});return z},[f]);return s.jsxs(s.Fragment,{children:[t==="network"&&s.jsx(Nx,{streams:w,active:h,names:S,lang:n,onSelect:p}),s.jsxs("div",{className:"rs-layout rs-layout--pricing","data-rs-layout":!0,"data-gtm-layout":!0,"data-gtm-tab":t,children:[s.jsxs("div",{className:"wizard-form",children:[s.jsx("div",{className:"unit-slim rs-col-head","data-gtm-head":!0,children:s.jsx("h2",{children:v(O4(t),n)})}),s.jsxs(Yi,{className:"wizard-card",children:[t==="network"&&s.jsx(A4,{planId:e,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,activeStream:h,onChange:g}),t==="staffing"&&s.jsx(R4,{planId:e,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,onChange:g}),t==="marketing"&&s.jsx(D4,{planId:e,lang:n,values:a,filled:r,violations:i,teaching:l,sessionDrivers:c,onChange:g})]}),t==="network"&&s.jsx(M4,{planId:e,filled:r,lang:n,onChange:g})]}),s.jsxs("div",{className:"rs-charts-col","data-gtm-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-gtm-charts-head":!0,children:v(x.tir.chartsHeading,n)}),s.jsxs(Yi,{className:"wizard-card",children:[t==="network"&&s.jsx(C4,{lang:n,values:a,stream:h}),t==="staffing"&&s.jsx(h4,{lang:n,values:a}),t==="marketing"&&s.jsxs(s.Fragment,{children:[s.jsx(m4,{lang:n,values:a}),s.jsx(y4,{lang:n,values:a})]})]})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(x.tree.tutorialHeading,n)}),y.map(z=>s.jsx(U4,{unit:z,lang:n},z.id))]})]})]})}const qa=["q1","q2","q3","q4","y2","y3","y4","y5"];function Tg({driver:e,value:t,lang:n,violations:a,onChange:r}){const l=`${H.useId()}-msg`,[c,f]=e.validRange??[void 0,void 0],h=a.filter(y=>y.driverId===e.id&&y.level==="error"),p=a.filter(y=>y.driverId===e.id&&y.level==="warning"),g=c!==void 0&&f!==void 0?`${v(x.form.range,n)}: ${jr(c,e,n)} – ${jr(f,e,n)}`:void 0;return s.jsxs("span",{"data-driver-id":e.id,className:["gtm-net-cell",h.length>0?"field-error":""].filter(Boolean).join(" "),children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Ir,value:typeof t=="number"?t:"","aria-label":v(e.label,n),"aria-describedby":h.length>0||p.length>0?l:void 0,title:g,min:c,max:f,step:1,onChange:y=>r(e.id,y.currentTarget.valueAsNumber)}),s.jsxs("div",{id:l,className:"field-messages",role:"status","aria-live":"polite",children:[h.map(y=>s.jsx("p",{className:"msg-error",children:v(y.message,n)},y.ruleId)),p.map(y=>s.jsx("p",{className:"msg-warning",children:v(y.message,n)},y.ruleId))]})]})}function A4({lang:e,values:t,violations:n,sessionDrivers:a,activeStream:r,onChange:i}){const{byId:l}=H.useMemo(()=>{const y=new Map;for(const S of a)y.set(S.id,S);return{byId:y}},[a]),c=H.useMemo(()=>Nm.map(y=>l.get(`gtm.stream.${r}.channelMix.${y.slug}`)).filter(y=>y!==void 0),[l,r]),f=H.useMemo(()=>Nm.filter(y=>t[`gtm.stream.${r}.channelMix.${y.slug}`]===!0),[t,r]),h=l.get("gtm.store.rentPerStorePerMonth"),p=H.useMemo(()=>f.map(y=>({def:y,rows:y.bases.map(S=>({base:S,drivers:qa.map(w=>l.get(`gtm.stream.${r}.${S}.${w}`)).filter(w=>w!==void 0)})).filter(S=>S.drivers.length>0)})).filter(y=>y.rows.length>0),[f,l,r]),g=y=>t[y.id]??(Array.isArray(y.default)?y.default[0]??0:y.default);return s.jsxs("div",{"data-gtm-network":!0,children:[s.jsxs("div",{"data-gtm-channel-mix":!0,children:[s.jsx("h4",{className:"gtm-section-heading",children:v(x.gtm.channelMixHeading,e)}),c.map(y=>s.jsxs("label",{className:"gtm-tick","data-driver-id":y.id,title:v(y.question,e),children:[s.jsx("span",{className:"gtm-tick-label",children:v(y.label,e)}),s.jsx("input",{type:"checkbox",checked:t[y.id]===!0,onChange:S=>i(y.id,S.currentTarget.checked)})]},y.id))]}),f.length===0&&s.jsx("p",{className:"hint","data-gtm-channel-empty":!0,children:v(x.gtm.channelMixEmpty,e)}),p.map(({def:y,rows:S})=>s.jsxs("div",{"data-gtm-channel-section":y.slug,children:[s.jsx("h4",{className:"gtm-section-heading",children:v(y.label,e)}),s.jsxs("div",{className:"gtm-net-scroll",children:[s.jsxs("div",{className:"gtm-net-row gtm-net-band","aria-hidden":"true","data-gtm-net-band":!0,children:[s.jsx("span",{}),s.jsx("span",{className:"gtm-net-group-y1",children:v(x.devteam.groupY1,e)})]}),s.jsxs("div",{className:"gtm-net-row gtm-net-head","data-gtm-net-head":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:v(y.label,e)}),qa.map(w=>s.jsx("span",{className:"gtm-net-colhead",children:w.toUpperCase()},w))]}),S.map(({base:w,drivers:z})=>s.jsxs("div",{className:"gtm-net-row","data-series-base":`gtm.stream.${r}.${w}`,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:zx(z,e)}),z.map(R=>s.jsx(Tg,{driver:R,value:g(R),lang:e,violations:n,onChange:i},R.id))]},w))]}),y.slug==="storeOwn"&&h!==void 0&&s.jsxs("div",{className:"gtm-net-rentline","data-gtm-rent-section":!0,children:[s.jsx("span",{className:"gtm-net-rowlabel",children:v(x.gtm.networkRentHeading,e)}),s.jsx(Tg,{driver:h,value:g(h),lang:e,violations:n,onChange:i})]})]},y.slug))]})}function Ys({driver:e,value:t,lang:n,violations:a,onChange:r}){const i=(e==null?void 0:e.id)??"",l=a.filter(p=>p.driverId===i),[c,f]=(e==null?void 0:e.validRange)??[void 0,void 0],h=String(typeof t=="number"?t:t??"");return s.jsxs("span",{className:"devteam-cell","data-driver-id":i,children:[s.jsx("input",{type:"number",inputMode:"decimal",onFocus:Ir,value:h,"aria-label":e===void 0?i:v(e.label,n),min:c,max:f,step:1,onChange:p=>{const g=p.currentTarget.valueAsNumber;r(i,g)}}),l.length>0&&s.jsx("div",{className:"field-messages",role:"status","aria-live":"polite",children:l.map(p=>s.jsx("p",{className:p.level==="error"?"msg-error":"msg-warning",children:v(p.message,n)},p.ruleId))})]})}function Hm({attrs:e,value:t,pending:n}){return n?s.jsx("span",{className:"devteam-sys-pending",...e,"data-pending":!0,children:"—"}):s.jsx("input",{className:"devteam-sys",type:"number",inputMode:"decimal",readOnly:!0,disabled:!0,value:String(t),...e,tabIndex:-1,"aria-hidden":"true"})}const cd=200,fh="gtm.network.strategyNote";function M4({planId:e,filled:t,lang:n,onChange:a}){const r=String(t[fh]??""),i=up(r);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:v(x.gtm.networkStrategyTitle,n)}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:v(x.gtm.networkStrategyAsk,n)}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":fh,value:r,onChange:l=>a(fh,l.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:i>cd?"devteam-wordcount over":"devteam-wordcount",children:[i," / ",cd]})]}),s.jsx(lp,{planId:e,slot:"network",prefix:"gtm",lang:n})]})}function Lx({planId:e,slot:t,strategyId:n,title:a,ask:r,filled:i,lang:l,onChange:c}){const f=String(i[n]??""),h=up(f);return s.jsxs("section",{className:"devteam-section","data-gtm-strategy":!0,children:[s.jsx("h5",{className:"devteam-section-title","data-gtm-strategy-title":!0,children:a}),s.jsxs("label",{className:"devteam-strategy",children:[s.jsx("span",{className:"devteam-strategy-ask",children:r}),s.jsx("textarea",{rows:5,"data-gtm-strategy-input":!0,"data-driver-id":n,value:f,onChange:p=>c(n,p.currentTarget.value)}),s.jsxs("span",{"data-gtm-strategy-count":!0,className:h>cd?"devteam-wordcount over":"devteam-wordcount",children:[h," / ",cd]})]}),s.jsx(lp,{planId:e,slot:t,prefix:"gtm",lang:l})]})}function R4({planId:e,lang:t,values:n,filled:a,violations:r,sessionDrivers:i,onChange:l}){const{byId:c}=H.useMemo(()=>{const y=new Map;for(const S of i)y.set(S.id,S);return{byId:y}},[i]),f=Hd(n),h=(y,S)=>{const w=n[`${y}.title`],z=c.get(`${y}.title`),R=t==="en"?S.roleEn:S.roleZh;return s.jsx("span",{className:"gtm-net-rowlabel gtm-staff-titlecell",children:s.jsx("input",{type:"text",className:"gtm-role-title-input","data-gtm-role-title":`${S.market}.${S.role}`,value:typeof w=="string"&&w!=="—"?w:"",placeholder:R,"aria-label":z?v(z.label,t):R,onChange:N=>l(`${y}.title`,N.currentTarget.value)})})},p=y=>{const S=nd.filter(R=>R.market===y),w=y==="mainMarket"?x.gtm.salesSubtotalMain:x.gtm.salesSubtotalOverseas,z=y==="mainMarket"?f.mainTotal:f.overseasTotal;return s.jsxs("div",{"data-gtm-section":y,children:[s.jsx("h4",{className:"gtm-section-heading",children:v(y==="mainMarket"?x.gtm.staffingMarketMain:x.gtm.staffingMarketOverseas,t)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"gtm-staff-row devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:v(x.devteam.groupY1,t)})]}),s.jsxs("div",{className:"gtm-staff-row devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:v(x.gtm.colRole,t)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colSalary,t)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colSpan,t)}),qa.map(R=>s.jsx("span",{className:"devteam-colhead",children:R.toUpperCase()},R))]}),S.map(R=>{const N=`gtm.salesStaffing.${y}.${R.role}`,j=f.roles[nd.indexOf(R)];return s.jsxs("div",{className:"gtm-staff-row","data-gtm-role":`${y}.${R.role}`,children:[h(N,R),s.jsx(Ys,{driver:c.get(`${N}.salary`),value:n[`${N}.salary`],lang:t,violations:r,onChange:l}),R.spanRow!==void 0?s.jsx(Ys,{driver:c.get(`${N}.spanOfControl`),value:n[`${N}.spanOfControl`],lang:t,violations:r,onChange:l}):s.jsx("span",{className:"devteam-cell","data-gtm-nospan":!0,children:"—"}),R.role==="other1"||R.role==="other2"?qa.map(M=>s.jsx(Ys,{driver:c.get(`${N}.headcount.${M}`),value:n[`${N}.headcount.${M}`],lang:t,violations:r,onChange:l},M)):qa.map((M,_)=>s.jsx(Hm,{attrs:{"data-gtm-hc":`${N}.headcount.${M}`},value:(j==null?void 0:j.periods[_])??0,pending:!f.ok},M))]},R.role)}),g(y,w,z)]})]},y)},g=(y,S,w)=>s.jsxs("div",{className:"gtm-staff-row","data-gtm-subtotal":y,children:[s.jsx("span",{className:"devteam-subtotal-label",children:v(S,t)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),qa.map((z,R)=>s.jsx(Hm,{attrs:{"data-gtm-subtotal-cell":`${y}:${z}`},value:w[R]??0,pending:!f.ok},z))]});return s.jsxs("div",{"data-gtm-staffing":!0,children:[p("mainMarket"),p("overseas"),s.jsx("div",{className:"devteam-scroll",children:g("total",x.gtm.salesSubtotalTotal,f.salesTotal)}),s.jsx("p",{className:"hint","data-gtm-derived-hint":!0,children:v(x.gtm.staffingDerivedHint,t)}),s.jsx(Lx,{planId:e,slot:"staffing",strategyId:"gtm.salesStaffing.strategyNote",title:v(x.gtm.staffingStrategyTitle,t),ask:v(x.gtm.staffingStrategyAsk,t),filled:a,lang:t,onChange:l})]})}function D4({planId:e,lang:t,values:n,filled:a,violations:r,sessionDrivers:i,onChange:l}){const{byId:c,budgetRows:f}=H.useMemo(()=>{const p=new Map;for(const S of i)p.set(S.id,S);const y=Co((S=>S.map(w=>p.get(w)).filter(w=>w!==void 0))(["gtm.marketing.budget.method","gtm.marketing.budget.floor","gtm.marketing.budget.pctOfRevenue","gtm.marketing.budget.manual.1"]),i);return{byId:p,budgetRows:y}},[i]),h=Hd(n);return s.jsxs("div",{"data-gtm-marketing":!0,children:[s.jsxs("div",{"data-gtm-section":"marketingStaff",children:[s.jsx("h4",{className:"gtm-section-heading",children:v(x.gtm.marketingStaffHeading,t)}),s.jsxs("div",{className:"devteam-scroll",children:[s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-band","aria-hidden":"true",children:[s.jsx("span",{}),s.jsx("span",{}),s.jsx("span",{className:"devteam-group-y1",children:v(x.devteam.groupY1,t)})]}),s.jsxs("div",{className:"devteam-row devteam-row-2lead devteam-head",children:[s.jsx("span",{className:"devteam-colhead",children:v(x.gtm.colRole,t)}),s.jsx("span",{className:"devteam-colhead",children:v(x.devteam.colSalary,t)}),qa.map(p=>s.jsx("span",{className:"devteam-colhead",children:p.toUpperCase()},p))]}),Rd.map(p=>{const g=`gtm.marketing.staff.${p.role}`,y=n[`${g}.title`],S=c.get(`${g}.title`),w=t==="en"?p.roleEn:p.roleZh;return s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-role":g,children:[p.titleSource!==void 0?s.jsx("span",{className:"gtm-net-rowlabel gtm-staff-titlecell",children:s.jsx("input",{type:"text",className:"gtm-role-title-input","data-gtm-role-title":g,value:typeof y=="string"&&y!=="—"?y:"",placeholder:w,"aria-label":S?v(S.label,t):w,onChange:z=>l(`${g}.title`,z.currentTarget.value)})}):s.jsx("span",{className:"gtm-net-rowlabel",children:t==="en"?p.roleEn:p.roleZh}),s.jsx(Ys,{driver:c.get(`${g}.salary`),value:n[`${g}.salary`],lang:t,violations:r,onChange:l}),qa.map(z=>s.jsx(Ys,{driver:c.get(`${g}.headcount.${z}`),value:n[`${g}.headcount.${z}`],lang:t,violations:r,onChange:l},z))]},p.role)}),s.jsxs("div",{className:"devteam-row devteam-row-2lead","data-gtm-marketing-subtotal":!0,children:[s.jsx("span",{className:"devteam-subtotal-label",children:v(x.gtm.marketingSubtotal,t)}),s.jsx("span",{className:"devteam-cell","aria-hidden":"true"}),qa.map((p,g)=>s.jsx(Hm,{attrs:{"data-gtm-subtotal-cell":p},value:h.marketingTotal[g]??0,pending:!h.ok},p))]})]})]}),s.jsxs("div",{"data-gtm-section":"marketingBudget",children:[s.jsx("h4",{className:"gtm-section-heading",children:v(x.gtm.marketingBudgetHeading,t)}),s.jsx(B4,{rows:f,values:n,filled:a,lang:t,violations:r,onChange:l})]}),s.jsx(Lx,{planId:e,slot:"marketing",strategyId:"gtm.marketing.strategyNote",title:v(x.gtm.marketingStrategyTitle,t),ask:v(x.gtm.marketingStrategyAsk,t),filled:a,lang:t,onChange:l})]})}const hi="gtm.marketing.budget.method",k4="gtm.marketing.budget.manual";function B4({rows:e,values:t,filled:n,lang:a,violations:r,onChange:i}){const l=new Map;let c;for(const w of e)w.kind==="single"?l.set(w.driver.id,w.driver):w.series.base===k4&&(c=w.series);const f=l.get(hi),h=l.get("gtm.marketing.budget.pctOfRevenue"),p=l.get("gtm.marketing.budget.floor"),g=String(t[hi]??"N")!=="Y",y=r.filter(w=>w.driverId===hi&&w.level==="error"),S=r.filter(w=>w.driverId===hi&&w.level==="warning");return s.jsxs("div",{"data-gtm-budget-form":!0,children:[f!==void 0&&s.jsxs("div",{className:"field","data-driver-id":hi,"data-gtm-budget-method":!0,children:[s.jsx("div",{className:"field-head",children:s.jsx("span",{className:"field-label",children:v(f.label,a)})}),s.jsx("p",{className:"field-question",children:v(f.question,a)}),s.jsxs("div",{className:"capex-method-choice",role:"radiogroup","aria-label":v(f.label,a),children:[s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"system",checked:g,onChange:()=>i(hi,"N")}),s.jsx("span",{children:v(x.capex.yes,a)})]}),s.jsxs("label",{className:"capex-choice",children:[s.jsx("input",{type:"radio",name:"gtm-budget-method","data-gtm-budget-choice":"manual",checked:!g,onChange:()=>i(hi,"Y")}),s.jsx("span",{children:v(x.capex.no,a)})]})]}),s.jsxs("div",{className:"field-messages",role:"status","aria-live":"polite",children:[y.map(w=>s.jsx("p",{className:"msg-error",children:v(w.message,a)},w.ruleId)),S.map(w=>s.jsx("p",{className:"msg-warning",children:v(w.message,a)},w.ruleId))]})]}),g?s.jsxs(s.Fragment,{children:[h!==void 0&&s.jsx(No,{driver:h,value:t[h.id]??h.default,lang:a,violations:r.filter(w=>w.driverId===h.id),onChange:w=>i(h.id,w),noSlider:!0}),p!==void 0&&s.jsx(No,{driver:p,value:t[p.id]??p.default,lang:a,violations:r.filter(w=>w.driverId===p.id),onChange:w=>i(p.id,w),noSlider:!0})]}):c!==void 0&&s.jsxs("div",{className:"field gtm-budget-yearrow","data-gtm-budget-yearrow":!0,"data-series-base":c.base,children:[s.jsx("span",{className:"field-label",children:v(x.gtm.budgetHeading,a)}),c.drivers.map(w=>{const z=w.id.slice(-1);return s.jsxs("span",{className:"gtm-budget-yearcell",children:[s.jsx("span",{className:"gtm-budget-yearhead","data-gtm-budget-yearhead":z,children:v(x.summary.yearN,a).replace("{n}",z)}),s.jsx(Ys,{driver:w,value:t[w.id]??w.default,lang:a,violations:r.filter(R=>R.driverId===w.id),onChange:i})]},w.id)})]})]})}function U4({unit:e,lang:t}){return s.jsx(Yi,{className:"wizard-card gtm-guide",children:s.jsxs("div",{"data-gtm-guide":!0,"data-gtm-guide-unit":e.id,children:[s.jsx("h4",{children:v(e.title,t)}),s.jsxs("p",{className:"hint",children:[e.runtimeMinutes," ",v(x.unit.runtime,t)]}),s.jsx("p",{children:v(e.learningOutcome,t)})]})})}function H4(e){return typeof URL.createObjectURL=="function"?URL.createObjectURL(e):""}function $4({topicId:e,lang:t}){const[n,a]=H.useState(null);H.useEffect(()=>{let i=!1;const l=[];return(async()=>{const c=await rl(bc(e));let f=xN[e][t];if(c!==void 0)try{const y=JSON.parse(c),S=t==="zh"?y.zh:y.en;typeof S=="string"&&S.length>0&&(f=S)}catch{}const h={guide:f},p=await fn(vc(e));if((p==null?void 0:p.blob)!==void 0){const y=H4(p.blob);y!==""&&l.push(y),h.doc={href:y}}else if((p==null?void 0:p.url)!==void 0)p.url!==""&&(h.doc={href:p.url});else{const y=Mm[e];y!==void 0&&(h.doc={href:y})}const g=await fn(gc(e));if(g!==void 0&&(h.video=g),!i)a(h);else for(const y of l)URL.revokeObjectURL(y)})(),()=>{i=!0}},[e,t]);const r=bx[e];return s.jsxs("section",{className:"tutorial-card","data-topic-card":e,"data-loaded":n!==null,children:[s.jsx("h3",{children:v(r,t)}),s.jsxs("div",{"data-topic-guide":!0,children:[s.jsx("p",{className:"tutorial-label",children:v(x.tutorial.guideHeading,t)}),s.jsx("p",{className:"tutorial-guide-text",children:(n==null?void 0:n.guide)??""})]}),(n==null?void 0:n.doc)!==void 0&&s.jsxs("div",{"data-topic-doc-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:v(x.tutorial.docHeading,t)}),s.jsx("a",{"data-topic-doc":!0,href:n.doc.href,target:"_blank",rel:"noreferrer",children:v(x.tutorial.openDoc,t)})]}),(n==null?void 0:n.video)!==void 0&&s.jsxs("div",{"data-topic-video-slot":!0,children:[s.jsx("p",{className:"tutorial-label",children:v(x.tutorial.videoHeading,t)}),s.jsx("button",{type:"button","data-topic-video":!0,onClick:()=>kd(n.video),children:v(x.tutorial.playVideo,t)})]})]})}const qx=[1,2,3],L4={1:x.sessions.s1,2:x.sessions.s2,3:x.sessions.s3};function q4({current:e,lang:t,blocked:n,onGo:a}){const r=n.has(e);return s.jsxs("nav",{className:"session-nav","aria-label":v(x.a11y.mainNav,t),children:[s.jsx("ol",{className:"session-list",children:qx.map(i=>s.jsx("li",{children:s.jsxs("button",{type:"button",className:["session-pill",i===e?"session-pill-current":"",n.has(i)?"session-pill-blocked":""].filter(Boolean).join(" "),onClick:()=>a(i),"aria-current":i===e?"step":void 0,children:[v(L4[i],t),n.has(i)&&s.jsxs("span",{className:"session-flag",children:[" · ",v(x.nav.blocked,t)]})]})},i))}),s.jsx("p",{className:"nav-status",role:"status","aria-live":"polite",children:r?v(x.nav.blocked,t):""})]})}const Eg=new Map;function Y4(e){const t=Eg.get(e.test);if(t!==void 0)return t;const n=new Function("value","plan",`return (${e.test});`);return Eg.set(e.test,n),n}function P4(e,t,n,a){if(a===void 0||a.length===0)return[];const r=[];for(const i of a){let l;try{l=Y4(i)(t,n)}catch(c){r.push({ruleId:i.id,level:"error",driverId:e,message:{zh:`驗證規則 ${i.id} 無法執行：${c instanceof Error?c.message:String(c)}`,en:`Validation rule ${i.id} could not run: ${c instanceof Error?c.message:String(c)}`}});continue}l===!0&&r.push({ruleId:i.id,level:i.level,driverId:e,message:i.message})}return r}function I4(e,t,n){const a=[];for(const r of e)a.push(...P4(r,t[r],t,n.get(r)));return a}function K4(e){return e.some(t=>t.level==="error")}const zg={1:"product",2:"gtm",3:"operation"},G4=new Set(["s1.08-rd-investment","s1.09-team-and-span","s1.10-service-cost-to-serve"]),Qu="s1.08-rd-investment",V4="s1.09-team-and-span",jg="s1.10-service-cost-to-serve",Q4=new Set(["s3.02-span-of-control"]),Z4={"s1.08-rd-investment":{zh:"資本支出",en:"Capital Expenditure"},"s1.09-team-and-span":{zh:"發展團隊",en:"Development Team"},"s3.02-span-of-control":{zh:"支援服務對你生意的角色",en:"The Role of Support & Service to Your Business"}};function Ng(e){const t=new Set;for(const n of Qi)for(const a of n.items)if(a.lessons.includes(e))for(const r of a.lessons)t.add(r);return[...t]}function Cg({tabs:e,activeUnitId:t,lang:n,onPick:a}){return e.length<2?null:s.jsx("div",{className:"unit-tabs","data-unit-tabs":!0,role:"tablist",children:e.map(r=>{var c;const i=Z4[r]??((c=Zr.find(f=>f.id===r))==null?void 0:c.title)??{zh:r,en:r},l=Q4.has(r)&&r!==t;return s.jsx("button",{type:"button",className:l?"unit-tab unit-tab--reserved":"unit-tab","data-unit-tab":r,"aria-current":r===t?"true":void 0,"aria-disabled":l?"true":void 0,onClick:l?void 0:()=>a(r),children:v(i,n)},r)})})}const X4=(()=>{var n;const e={1:"product",2:"gtm",3:"operation"},t={};for(const a of qx){const r=Qi.find(c=>c.id===e[a]),i=(n=r==null?void 0:r.items[0])==null?void 0:n.lessons[0],l=i!==void 0?F0(i):void 0;t[a]=(l==null?void 0:l.unitIndex)??0}return t})(),F4={zh:"回選單",en:"Back to menu"};function Zu(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function hh(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function W4({planId:e,initialProgress:t={},initialSession:n=1,initialUnit:a=0,onExit:r,onJump:i,lang:l="zh",onLangChange:c=()=>{},onLogout:f,planInfo:h,companyName:p,userName:g,onSave:y,onSaveAs:S}){const[w,z]=H.useState(n),[R,N]=H.useState(t),[j,M]=H.useState(!1),[_,$]=H.useState(()=>{const ve=wc(n).length;return ve===0?0:Math.min(Math.max(a,0),ve-1)}),P=uC(e),I=wx(e),[ee,he]=H.useState(1),re=Math.min(ee,I.bundling.streamCount),[Ce,st]=H.useState(1),yt=Math.min(Ce,I.bundling.streamCount),tt=H.useMemo(()=>{var ve;return((ve=W0(Qi,{progress:R,values:P.values}).sections.find(Oe=>Oe.section.id===zg[w]))==null?void 0:ve.rows)??[]},[R,P.values,w]),De=H.useMemo(()=>({...gj(),...P.values}),[P.values]),ne=H.useMemo(()=>wc(w),[w]),pe=H.useMemo(()=>$v(w),[w]),{rowsFor:W,memberIds:de,advanced:V}=H.useMemo(()=>{const ve=new Map;for(const At of pe)ve.set(At.id,At);const Oe=new Set,It=new Map;for(const At of ne){const na=[];for(const ze of At.drivers){const Ut=ve.get(ze);Ut!==void 0&&(na.some(Kt=>Kt.id===ze)||na.push(Ut))}const K=eg[At.id];if(K!==void 0)for(const ze of pe)ze.id.startsWith(K)&&!na.some(Ut=>Ut.id===ze.id)&&na.push(ze);const le=Co(na,pe);It.set(At.id,le);for(const ze of le){const Ut=ze.kind==="series"?ze.series.drivers:[ze.driver];for(const Kt of Ut)Oe.add(Kt.id)}}return{rowsFor:It,memberIds:[...Oe],advanced:zC(w,pe,new Set([...Oe,...pe.filter(At=>WN(At.id)).map(At=>At.id)]))}},[ne,pe,w]),ie=H.useMemo(()=>WC(I.bundling),[I.bundling]),xe=H.useMemo(()=>{const ve=P.values,Oe=le=>{const ze=ve[le];return ze===void 0||ze===""},It=new Set,At=$v(1),na=new Map(At.map(le=>[le.id,le]));for(const le of wc(1)){const ze=new Set(le.drivers),Ut=new Set(le.drivers),Kt=le.drivers.map(ln=>na.get(ln)).filter(ln=>ln!==void 0);for(const ln of Co(Kt,At)){const nr=ln.kind==="series"?ln.series.drivers:[ln.driver];for(const Fr of nr)ze.has(Fr.id)||Ut.add(Fr.id)}for(const ln of Ut)It.add(ln)}for(const le of ie)It.add(le);const K={};for(const le of It){const ze=/^product\.stream\.([123])\./.exec(le);ze!==null&&Oe(le)&&(K[Number(ze[1])]=!0)}return K},[P.values,ie]),Ve=H.useMemo(()=>{const ve=new Map;for(const Oe of pe)ve.set(Oe.id,Oe.sanityRules);return ve},[pe]),Pe=H.useMemo(()=>I4([...new Set([...de,...V.map(ve=>ve.id),...ie])],De,Ve),[de,V,ie,De,Ve]),nt=H.useMemo(()=>K4(Pe)?new Set([w]):new Set,[Pe,w]),Pt=H.useMemo(()=>({values:De}),[De]),ft=J0(Pt),sn=H.useRef(w);H.useEffect(()=>{sn.current!==w&&(sn.current=w,$(X4[w]??0))},[w]);const ae=ne[_],jt=(ae!==void 0?W.get(ae.id):void 0)??[],Nn=(()=>{const ve=ae!==void 0?R[ae.id]??"todo":"todo";return ve in mh?ve:"todo"})(),{dirty:ye,save:ge}=P;H.useEffect(()=>{ye&&ge().catch(()=>{})},[ye,ge]);const Ue=P.flushPending;H.useEffect(()=>()=>{Ue()},[Ue]);const te=H.useCallback(ve=>{(async()=>{try{await P.save()}catch{}ve()})()},[P]),Be=H.useCallback(ve=>{N(Oe=>{const It={...Oe,...ve};return X0(e,{tutorialProgress:It}),It})},[e]),ht=H.useCallback((ve,Oe)=>Be({[ve]:Oe}),[Be]),_t=H.useMemo(()=>({lessonsFor(ve){const Oe=new Set;for(const It of ve)for(const At of mN(It))Oe.add(At);return Zr.filter(It=>Oe.has(It.id))},progress:R,onMark:ht}),[R,ht]),Se=H.useCallback(ve=>{M(!1),z(ve),Be({[Aj]:String(ve)})},[Be]),Xr=H.useCallback(ve=>{const Oe=F0(ve);Oe!==void 0&&(i??(()=>{}))(Oe)},[i]),tr=ae!==void 0&&(ae.id===ya||ae.id===Ba||ae.id in eg),yn=ae!==void 0&&G4.has(ae.id),Ie=w===2&&ae!==void 0&&Um[ae.id]!==void 0,qn=tr&&ae!==void 0?SN[ae.id]??[]:[];return s.jsxs("div",{className:tr||Ie?"shell shell--full":"shell",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("span",{className:"shell-brand",children:v(x.brand,l)}),s.jsx("span",{"data-wizard-designed-by":!0,style:{fontSize:12,color:"#6b7280"},children:v(x.home.designedBy,l)}),s.jsx(Ko,{companyName:p,userName:g})]}),s.jsx("span",{className:"header-spacer"}),r!==void 0&&s.jsx(qi,{onClick:r,children:v(F4,l)}),h!==void 0&&s.jsx("div",{"data-wizard-savebar":!0,style:{marginLeft:8},children:s.jsx(QN,{lang:l,name:h.name,version:h.version,compact:!0,completion:{preparedByName:h.preparedByName,preparedByTitle:h.preparedByTitle},onSave:y!==void 0?ve=>te(()=>y(ve)):void 0,onSaveAs:S!==void 0?ve=>te(()=>S(ve)):void 0,saveError:P.error??I.error??null,lastSavedAt:P.lastSavedAt,filledCount:Object.keys(P.values).length})}),s.jsxs("label",{className:"lang-switch lang-switch--compact",htmlFor:"wizard-lang",children:[v(x.language,l),s.jsxs("select",{id:"wizard-lang",value:l,onChange:ve=>c(ve.currentTarget.value),children:[s.jsx("option",{value:"zh",children:"中文"}),s.jsx("option",{value:"en",children:"English"})]})]}),s.jsx("button",{type:"button","data-wizard-logout":!0,onClick:f,style:{fontSize:12,padding:"4px 10px",marginLeft:8},children:v(x.home.logout,l)})]}),h!==void 0&&s.jsxs("div",{"data-plan-heading":!0,style:{fontSize:22,fontWeight:700,padding:"0 16px",marginTop:8},children:[h.name,h.version!==void 0?` · v${h.version}`:""]}),s.jsx(q4,{current:w,lang:l,blocked:nt,onGo:Se}),tt.length>0&&s.jsx(GN,{sectionId:zg[w],rows:tt,current:{session:w,unitIndex:_},lang:l,onJump:i??(()=>{})}),s.jsxs("main",{className:"shell-main wizard-main",children:[j?s.jsx(tO,{lang:l,projection:ft,onRestart:()=>Se(1)}):Ie?s.jsx(_4,{planId:e,tab:Um[ae.id]??"network",lang:l,values:De,filled:P.values,violations:Pe,teaching:_t,sessionDrivers:pe,streamCount:I.bundling.streamCount,activeStream:yt,onSelectStream:st,onChange:(ve,Oe)=>P.setValue(ve,Oe)}):tr?s.jsxs(s.Fragment,{children:[ae!==void 0&&s.jsx(Cg,{tabs:Ng(ae.id),activeUnitId:ae.id,lang:l,onPick:Xr}),s.jsxs("div",{className:(ae==null?void 0:ae.id)===ya?"rs-layout rs-layout--tree":(ae==null?void 0:ae.id)===Ba||yn?"rs-layout rs-layout--pricing":"rs-layout","data-rs-layout":!0,children:[s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:v(ae.title,l)}),ae.id===ya||ae.id===Ba||ae.id===Qu?s.jsx(J4,{unitId:ae.id,lang:l,...ae.id===Qu?{label:x.tir.lessonRnD}:{}}):s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",v(x.unit.runtime,l)," ·"," ",v(mh[Nn],l)]})]}),s.jsxs(Yi,{className:"wizard-card",children:[(ae==null?void 0:ae.id)===Qu?s.jsx(AC,{rows:jt,values:De,filled:P.values,lang:l,violations:Pe,onChange:(ve,Oe)=>P.setValue(ve,Oe)}):(ae==null?void 0:ae.id)===V4?s.jsx(yg,{planId:e,rows:jt,values:De,filled:P.values,lang:l,violations:Pe,onChange:(ve,Oe)=>P.setValue(ve,Oe)}):(ae==null?void 0:ae.id)===jg?s.jsx(yg,{group:mg,planId:e,rows:jt,values:De,filled:P.values,lang:l,violations:Pe,onChange:(ve,Oe)=>P.setValue(ve,Oe)}):(ae==null?void 0:ae.id)===Ba?s.jsx(VC,{planId:e,lang:l,values:De,filled:P.values,violations:Pe,onChange:(ve,Oe)=>P.setValue(ve,Oe),bundlingState:I,activeStream:re,onSelectStream:he,sessionDrivers:pe,unfilledStreams:xe}):(ae==null?void 0:ae.id)===ya?s.jsx(NC,{planId:e,lang:l,values:De,onChange:(ve,Oe)=>P.setValue(ve,Oe),bundlingState:I,unfilledStreams:xe}):s.jsx(xi,{rows:jt,values:De,filled:P.values,lang:l,violations:Pe,teaching:_t,onChange:(ve,Oe)=>P.setValue(ve,Oe)}),jt.length===0&&(ae==null?void 0:ae.id)!==ya&&(ae==null?void 0:ae.id)!==Ba&&s.jsx("p",{className:"hint",children:v(x.form.noUnitDrivers,l)})]}),s.jsx(ag,{drivers:V,values:De,lang:l,violations:Pe,onChange:(ve,Oe)=>P.setValue(ve,Oe)})]}),(ae==null?void 0:ae.id)===ya&&s.jsx(kC,{bundling:I.bundling,values:De,lang:l}),(ae==null?void 0:ae.id)===Ba&&s.jsxs("div",{className:"rs-charts-col","data-pricing-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-pricing-charts-head":!0,children:v(x.pricing.chartsHeading,l)}),s.jsx(FC,{lang:l,values:De,filled:P.values,bundling:I.bundling,sessionDrivers:pe,activeStream:re})]}),yn&&s.jsxs("div",{className:"rs-charts-col","data-tir-charts":!0,children:[s.jsx("div",{className:"rs-col-head","data-tir-charts-head":!0,children:v(x.tir.chartsHeading,l)}),(ae==null?void 0:ae.id)===Qu?s.jsx(e5,{lang:l,values:De,filled:P.values,projection:ft}):s.jsx(E5,{lang:l,values:De,group:(ae==null?void 0:ae.id)===jg?mg:void 0})]}),s.jsxs("div",{className:"rs-right","data-tutorial-column":!0,children:[((ae==null?void 0:ae.id)===ya||(ae==null?void 0:ae.id)===Ba||yn)&&s.jsx("div",{className:"rs-col-head tutorial-col-head","data-tutorial-head":!0,children:v(x.tree.tutorialHeading,l)}),qn.map(ve=>s.jsx($4,{topicId:ve,lang:l},ve)),ae!==void 0&&!yn&&ae.id!==ya&&ae.id!==Ba&&s.jsx(_o,{lang:l,projection:ft})]})]})]}):s.jsxs("div",{className:"wizard-form",children:[ae!==void 0&&s.jsx(Cg,{tabs:Ng(ae.id),activeUnitId:ae.id,lang:l,onPick:Xr}),ae!==void 0&&s.jsxs("div",{className:"unit-slim rs-col-head","data-unit-id":ae.id,children:[s.jsx("h2",{children:v(ae.title,l)}),s.jsxs("p",{className:"hint",children:[ae.runtimeMinutes," ",v(x.unit.runtime,l)," ·"," ",v(mh[Nn],l)]})]}),s.jsxs(Yi,{className:"wizard-card",children:[s.jsx(xi,{rows:jt,values:De,filled:P.values,lang:l,violations:Pe,teaching:_t,onChange:(ve,Oe)=>P.setValue(ve,Oe)}),jt.length===0&&(ae==null?void 0:ae.id)!==ya&&(ae==null?void 0:ae.id)!==Ba&&s.jsx("p",{className:"hint",children:v(x.form.noUnitDrivers,l)})]}),s.jsx(ag,{drivers:V,values:De,lang:l,violations:Pe,onChange:(ve,Oe)=>P.setValue(ve,Oe)})]}),s.jsx("aside",{className:"wizard-summary","aria-label":v(x.a11y.summaryRegion,l),children:!tr&&!Ie&&s.jsx(_o,{lang:l,projection:ft})})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:v(x.localFirst,l)})})]})}const mh={todo:x.unit.todo,read:x.unit.read,done:x.unit.done};function J4({unitId:e,lang:t,label:n}){const[a,r]=H.useState(void 0);return H.useEffect(()=>{let i=!1;return(async()=>{const l=await fn(Pl(e));i||r(c=>(c==null?void 0:c.url)===(l==null?void 0:l.url)&&(c==null?void 0:c.blob)===(l==null?void 0:l.blob)?c:l)})(),()=>{i=!0}}),s.jsx("button",{type:"button",className:"lesson-video-btn","data-lesson-video":e,disabled:a===void 0,onClick:()=>{a!==void 0&&kd(a)},style:{fontSize:12,padding:"2px 10px"},children:v(n??x.unit.lessonVideo,t)})}function _o({lang:e,projection:t}){const{result:n,loading:a,error:r}=t;return s.jsxs(Yi,{className:"summary-card",children:[s.jsx("h2",{children:v(x.summary.title,e)}),r!==null&&s.jsxs("p",{className:"msg-error",role:"status","aria-live":"polite",children:[v(x.summary.error,e),": ",r]}),r===null&&n===null&&a&&s.jsx("p",{role:"status","aria-live":"polite",children:v(x.summary.computing,e)}),r===null&&n===null&&!a&&s.jsx("p",{role:"status","aria-live":"polite",children:v(x.summary.waiting,e)}),n!==null&&s.jsx(eO,{lang:e,result:n})]})}function eO({lang:e,result:t}){const n=Math.min(...t.annual.cumCashflow),a=t.metrics.runwayMonths,r=[{label:v(x.summary.revenue,e),value:Zu(t.annual.revenue[0]??0,e)},{label:v(x.summary.grossProfit,e),value:Zu(t.annual.grossProfit[0]??0,e)},{label:v(x.summary.ebitda,e),value:Zu(t.annual.ebitda[0]??0,e)},{label:v(x.summary.cashTrough,e),value:Zu(n,e)},{label:v(x.summary.runway,e),value:a>0?v(x.summary.months,e).replace("{n}",String(a)):v(x.summary.never,e)}];return s.jsx("dl",{className:"summary-rows",children:r.map(i=>s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:i.label}),s.jsx("dd",{className:"tabular",children:i.value})]},i.label))})}function tO({lang:e,projection:t,onRestart:n}){const a="finish-title",r=t.result;return s.jsxs(Yi,{labelledBy:a,className:"wizard-card finish-card",children:[s.jsx("h2",{id:a,children:v(x.finish.title,e)}),s.jsx("p",{children:v(x.finish.lede,e)}),r!==null&&s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:v(x.summary.year,e)}),s.jsx("th",{scope:"col",children:v(x.summary.revenue,e)}),s.jsx("th",{scope:"col",children:v(x.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:v(x.summary.ebitda,e)})]})}),s.jsx("tbody",{children:r.annual.revenue.map((i,l)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(x.summary.yearN,e).replace("{n}",String(l+1))}),s.jsx("td",{className:"tabular",children:hh(r.annual.revenue[l]??0,e)}),s.jsx("td",{className:"tabular",children:hh(r.annual.grossProfit[l]??0,e)}),s.jsx("td",{className:"tabular",children:hh(r.annual.ebitda[l]??0,e)})]},l))})]})}),s.jsx("h3",{children:v(x.finish.nextSteps,e)}),s.jsxs("ul",{children:[s.jsx("li",{children:v(x.finish.step1,e)}),s.jsx("li",{children:v(x.finish.step2,e)}),s.jsx("li",{children:v(x.finish.step3,e)})]}),s.jsx(qi,{disabled:!0,hint:v(x.finish.exportPlaceholder,e),children:v(x.finish.exportPlaceholder,e)}),s.jsx(qi,{onClick:n,children:v(x.finish.restart,e)})]})}function fs(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{style:"currency",currency:"TWD",maximumFractionDigits:0}).format(e)}function Ti(e,t){return new Intl.NumberFormat(t==="zh"?"zh-TW":"en-US",{maximumFractionDigits:0}).format(e)}function nO({values:e,lang:t,onBack:n,onLogout:a,companyName:r,userName:i}){const l=J0({values:e}),c=l.result;return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:v(x.tools.simulation,t)}),s.jsx(Ko,{companyName:r,userName:i})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(qi,{onClick:n,children:v(x.home.backToMenu,t)}),a&&s.jsx("button",{type:"button","data-sim-logout":!0,onClick:a,style:{fontSize:12,padding:"4px 10px"},children:v(x.home.logout,t)})]}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(x.simulation.hint,t)}),s.jsx(_o,{lang:t,projection:l}),l.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[v(x.summary.error,t),": ",l.error]}),s.jsx("h2",{style:{marginTop:20},children:v(x.simulation.tableHeading,t)}),c!==null&&s.jsx(Yx,{lang:t,result:c}),c===null&&s.jsx("p",{role:"status","aria-live":"polite",children:l.loading?v(x.summary.computing,t):v(x.summary.waiting,t)}),s.jsx("h2",{style:{marginTop:20},children:v(x.simulation.curves,t)}),c!==null&&s.jsx(Px,{lang:t,result:c})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:v(x.home.footer,t)})})]})}function Yx({lang:e,result:t}){const n=a=>t.annual.cumCashflow[a]??0;return s.jsxs("div",{className:"wide-scroll",children:[s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:v(x.summary.year,e)}),s.jsx("th",{scope:"col",children:v(x.summary.revenue,e)}),s.jsx("th",{scope:"col",children:v(x.summary.grossProfit,e)}),s.jsx("th",{scope:"col",children:v(x.summary.ebitda,e)}),s.jsx("th",{scope:"col",children:v(x.simulation.cumCash,e)})]})}),s.jsx("tbody",{children:t.annual.revenue.map((a,r)=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(x.summary.yearN,e).replace("{n}",String(r+1))}),s.jsx("td",{className:"tabular",children:Ti(t.annual.revenue[r]??0,e)}),s.jsx("td",{className:"tabular",children:Ti(t.annual.grossProfit[r]??0,e)}),s.jsx("td",{className:"tabular",children:Ti(t.annual.ebitda[r]??0,e)}),s.jsx("td",{className:"tabular",children:Ti(n(r),e)})]},r))})]}),s.jsxs("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:[v(x.summary.cashTrough,e),"：",fs(Math.min(...t.annual.cumCashflow),e)]})]})}function Px({lang:e,result:t}){const n=[{label:v(x.summary.revenue,e),color:"#4f46e5",points:[...t.annual.revenue]},{label:v(x.summary.grossProfit,e),color:"#0f766e",points:[...t.annual.grossProfit]},{label:v(x.summary.ebitda,e),color:"#b45309",points:[...t.annual.ebitda]},{label:v(x.simulation.cumCash,e),color:"#dc2626",points:[...t.annual.cumCashflow]}],a=480,r=120,i=8,l=n.flatMap(y=>y.points),c=Math.min(...l),h=Math.max(...l)-c||1,p=(y,S)=>i+y/Math.max(1,S-1)*(a-2*i),g=y=>r-i-(y-c)/h*(r-2*i);return s.jsxs("div",{"data-curve-chart":!0,children:[s.jsx("svg",{viewBox:`0 0 ${a} ${r}`,width:a,height:r,role:"img",children:n.map(y=>s.jsx("polyline",{points:y.points.map((S,w)=>`${p(w,y.points.length)},${g(S)}`).join(" "),fill:"none",stroke:y.color,strokeWidth:2},y.label))}),s.jsx("div",{style:{display:"flex",gap:12,flexWrap:"wrap",fontSize:12},children:n.map(y=>s.jsx("span",{style:{color:y.color},children:y.label},y.label))})]})}const Xu=["l1","l2","l3"],Og=[{slot:"dev",id:"product.dev.strategyNote"},{slot:"support",id:"product.support.strategyNote"},{slot:"network",id:"gtm.network.strategyNote"},{slot:"staffing",id:"gtm.salesStaffing.strategyNote"},{slot:"marketing",id:"gtm.marketing.strategyNote"}];function aO({plan:e,lang:t,companyName:n,userName:a}){const[r,i]=H.useState({});H.useEffect(()=>{let h=!0;const p=g=>typeof URL.createObjectURL=="function"?URL.createObjectURL(g):"";for(const{slot:g}of Og)sx(e.id,g).then(y=>{!h||(y==null?void 0:y.blob)===void 0||y.name===void 0||i(S=>({...S,[g]:{name:y.name??"",url:p(y.blob)}}))});return()=>{h=!1}},[e.id]);const l=e.company?e.company:n,c=e.owner?e.owner:a,f=e.savedAt??e.updatedAt;return s.jsxs("section",{"data-bp-strategy":!0,style:{marginTop:12},children:[s.jsx("p",{className:"hint",children:v(x.gtm.bpHint,t)}),s.jsxs("section",{"data-bp-strategy-identity":!0,children:[s.jsx("h2",{children:v(x.reporting.infoHeading,t)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reporting.planName,t)}),s.jsxs("dd",{children:[e.name,e.version!==void 0&&e.version!==""?s.jsxs(s.Fragment,{children:[" ","— ",v(x.version.label,t)," ",e.version,e.versionNote!==void 0&&e.versionNote!==""?`（${e.versionNote}）`:""]}):null]})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reporting.company,t)}),s.jsx("dd",{children:l??v(x.reporting.notFilled,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.startup.name,t)}),s.jsx("dd",{children:c??v(x.reporting.notFilled,t)})]}),e.preparedByName?s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.gtm.bpPreparedBy,t)}),s.jsx("dd",{children:e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName})]}):null,f?s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.gtm.bpSavedAt,t)}),s.jsx("dd",{children:new Date(f).toLocaleString()})]}):null]})]}),Og.map(({slot:h,id:p})=>{const g=Po.find(w=>w.id===p),y=e.values[p],S=r[h];return s.jsxs("section",{"data-bp-strategy-item":h,style:{marginTop:16},children:[s.jsx("h3",{children:g!==void 0?v(g.label,t):p}),typeof y=="string"&&y!==""&&y!=="—"?s.jsx("p",{"data-bp-strategy-note":h,style:{whiteSpace:"pre-wrap"},children:y}):s.jsx("p",{"data-bp-strategy-empty":!0,className:"hint",children:v(x.gtm.bpUnfilled,t)}),S!==void 0?s.jsx("p",{children:s.jsx("a",{"data-bp-strategy-file-link":!0,href:S.url,download:S.name,children:S.name})}):s.jsx("p",{className:"hint","data-bp-strategy-file-empty":!0,children:v(x.gtm.fileEmpty,t)})]},h)})]})}function rO({plan:e,lang:t,onBack:n,section:a,onLogout:r,companyName:i,userName:l}){const c=W0(Qi,{progress:e.tutorialProgress,values:e.values}),f=J0({values:e.values}),h=Po.filter(w=>e.values[w.id]!==void 0),p=f.result,g=a===void 0,y=v(a===void 0?x.tools.reporting:x.reports[a],t),S=s.jsx("p",{role:"status","aria-live":"polite",children:f.loading?v(x.summary.computing,t):v(x.summary.waiting,t)});return s.jsxs("div",{className:"shell",children:[s.jsxs("main",{className:"shell-main",children:[s.jsxs("header",{className:"shell-header",children:[s.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[s.jsx("h1",{style:{margin:0},children:y}),s.jsx(Ko,{companyName:i,userName:l})]}),s.jsx("span",{className:"header-spacer"}),s.jsx(qi,{onClick:n,children:v(x.home.backToMenu,t)}),r&&s.jsx("button",{type:"button","data-report-logout":!0,onClick:r,style:{fontSize:12,padding:"4px 10px"},children:v(x.home.logout,t)})]}),g&&s.jsxs("section",{"data-report-info":!0,style:{marginTop:12},children:[s.jsx("h2",{children:v(x.reporting.infoHeading,t)}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reporting.planName,t)}),s.jsx("dd",{children:e.name!==""?e.name:v(x.reporting.notFilled,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reporting.company,t)}),s.jsx("dd",{children:e.company?e.company:v(x.reporting.notFilled,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reporting.preparedBy,t)}),s.jsx("dd",{children:e.preparedByName?e.preparedByTitle?`${e.preparedByName}（${e.preparedByTitle}）`:e.preparedByName:v(x.reporting.notFilled,t)})]}),e.version!==void 0&&s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.version.label,t)}),s.jsxs("dd",{children:[e.version,e.versionNote!==void 0&&e.versionNote!==""?` — ${e.versionNote}`:""]})]})]})]}),a==="kpi"&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:12},children:[s.jsx(_o,{lang:t,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[v(x.summary.error,t),": ",f.error]})]}),(g||a==="kpi")&&s.jsxs("section",{"data-report-progress":!0,style:{marginTop:20},children:[s.jsx("h2",{children:v(x.reporting.progressHeading,t)}),s.jsxs("p",{children:[v(x.home.totalProgress,t)," ",s.jsxs("strong",{children:[c.overallDone," / ",c.overallTotal]}),"（",c.overallPct,"%）"]})]}),g&&s.jsxs("section",{"data-report-figures":!0,style:{marginTop:20},children:[s.jsx("h2",{children:v(x.reporting.figuresHeading,t)}),s.jsx(_o,{lang:t,projection:f}),f.error!==null&&s.jsxs("p",{className:"msg-error",role:"alert",children:[v(x.summary.error,t),": ",f.error]})]}),a==="projection"&&s.jsxs(s.Fragment,{children:[s.jsx("h2",{style:{marginTop:20},children:v(x.simulation.tableHeading,t)}),p!==null?s.jsx(Yx,{lang:t,result:p}):S,s.jsx("h2",{style:{marginTop:20},children:v(x.simulation.curves,t)}),p!==null&&s.jsx(Px,{lang:t,result:p})]}),a==="investment"&&s.jsx("section",{"data-report-investment":!0,style:{marginTop:12},children:p===null?S:s.jsxs(s.Fragment,{children:[s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reportMetrics.irr,t)}),s.jsx("dd",{className:"tabular",children:p.metrics.irr===null?"—":`${(p.metrics.irr*100).toFixed(1)}%`})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reportMetrics.payback,t)}),s.jsx("dd",{className:"tabular",children:v(x.summary.months,t).replace("{n}",Ti(p.metrics.paybackMonths,t))})]})]}),s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),Xu.map(w=>s.jsx("th",{scope:"col",children:w.toUpperCase()},w))]})}),s.jsxs("tbody",{children:[s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(x.reportMetrics.npv,t)}),Xu.map(w=>s.jsx("td",{className:"tabular",children:fs(p.metrics.npv[w],t)},w))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(x.reportMetrics.ev,t)}),Xu.map(w=>s.jsx("td",{className:"tabular",children:fs(p.metrics.enterpriseValue[w],t)},w))]}),s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(x.reportMetrics.tvs,t)}),Xu.map(w=>s.jsx("td",{className:"tabular",children:`${(p.metrics.terminalValueShare[w]*100).toFixed(1)}%`},w))]})]})]})}),s.jsx("p",{className:"hint",style:{fontSize:12,color:"#6b7280"},children:v(x.reportMetrics.tiersHint,t)})]})}),a==="customers"&&s.jsx("section",{"data-report-customers":!0,style:{marginTop:12},children:p===null?S:s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col","aria-hidden":"true"}),p.metrics.cac.map((w,z)=>s.jsx("th",{scope:"col",children:v(x.summary.yearN,t).replace("{n}",String(z+1))},z))]})}),s.jsx("tbody",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(x.reportMetrics.cac,t)}),p.metrics.cac.map((w,z)=>s.jsx("td",{className:"tabular",children:Number.isNaN(w)?"—":fs(w,t)},z))]})})]})}),s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reportMetrics.ltv,t)}),s.jsx("dd",{className:"tabular",children:p.metrics.ltv===null?"—":fs(p.metrics.ltv,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reportMetrics.ltvToCac,t)}),s.jsx("dd",{className:"tabular",children:p.metrics.ltvToCac===null?"—":p.metrics.ltvToCac.toFixed(2)})]})]})]})}),a==="funding"&&s.jsx("section",{"data-report-funding":!0,style:{marginTop:12},children:p===null?S:s.jsxs("dl",{className:"summary-rows",children:[s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.summary.runway,t)}),s.jsx("dd",{className:"tabular",children:p.metrics.runwayMonths>0?v(x.summary.months,t).replace("{n}",Ti(p.metrics.runwayMonths,t)):v(x.summary.never,t)})]}),s.jsxs("div",{className:"summary-row",children:[s.jsx("dt",{children:v(x.reportMetrics.peakFunding,t)}),s.jsx("dd",{className:"tabular",children:fs(p.metrics.peakFunding,t)})]})]})}),a==="strategy"&&s.jsx(aO,{plan:e,lang:t,companyName:i,userName:l}),g&&s.jsxs("section",{"data-report-drivers":!0,style:{marginTop:20},children:[s.jsx("h2",{children:v(x.reporting.driversHeading,t)}),h.length===0?s.jsx("p",{children:v(x.reporting.noDrivers,t)}):s.jsx("div",{className:"wide-scroll",children:s.jsxs("table",{className:"md-table",children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx("th",{scope:"col",children:v(x.form.driverLabel,t)}),s.jsx("th",{scope:"col",children:v(x.summary.year,t)})]})}),s.jsx("tbody",{children:h.map(w=>s.jsxs("tr",{children:[s.jsx("th",{scope:"row",children:v(w.label,t)}),s.jsx("td",{className:"tabular",children:iO(e.values[w.id],t)})]},w.id))})]})})]})]}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:v(x.home.footer,t)})})]})}function iO(e,t){return typeof e=="number"?Ti(e,t):String(e)}function sO(){const[e,t]=H.useState(null),[n,a]=H.useState(null),[r,i]=H.useState(null),[l,c]=H.useState(null),[f,h]=H.useState(void 0),p=()=>{(async()=>{const V=await fn(yc);(V==null?void 0:V.blob)!==void 0&&typeof URL.createObjectURL=="function"?h(URL.createObjectURL(V.blob)):h(void 0)})()},[g,y]=H.useState(void 0),[S,w]=H.useState([]),[z,R]=H.useState(!1),[N,j]=H.useState(()=>zj()),M=V=>{j(V),Gv(V),r!==null&&Sj(r,V)},_=yx,$=V=>(async()=>{try{i(V),R(!1);const ie=await Kl(V),xe=(ie==null?void 0:ie.role)==="admin";c(xe?"admin":"user"),y(ie==null?void 0:ie.company),(ie==null?void 0:ie.lang)!==void 0&&ie.lang!==N&&(j(ie.lang),Gv(ie.lang)),await vj();const Pe=(await va()).filter(nt=>nt.savedAt!==void 0&&(!nt.owner||nt.owner===V))[0]??await ah(v(x.brand,(ie==null?void 0:ie.lang)??N),V,(ie==null?void 0:ie.company)!==void 0?ie.company:void 0);t(Pe),w(await va()),yt(),p(),he(xe?{kind:"admin"}:{kind:"menu"}),localStorage.setItem(_,JSON.stringify({username:V}))}catch(ie){a(ie instanceof Error?ie.message:String(ie))}})(),P=H.useRef(!1);H.useEffect(()=>{P.current||(P.current=!0,(async()=>{const V=localStorage.getItem(_);if(V===null)return;let ie="";try{ie=JSON.parse(V).username??""}catch{localStorage.removeItem(_);return}if(ie===""){localStorage.removeItem(_);return}if(await Kl(ie)===void 0){localStorage.removeItem(_);return}await $(ie)})())},[]);const I=()=>{localStorage.removeItem(_),i(null),c(null),he({kind:"menu"})},[ee,he]=H.useState({kind:"menu"}),[re,Ce]=H.useState({intro:!1,modules:{},handouts:{}}),st=async()=>{const V=await fn(rx)!==void 0,ie={};for(const Ve of jo)ie[Ve.id]=await fn(ix(Ve.id))!==void 0;const xe={};for(const Ve of jo)xe[Ve.id]=await fn(lo(Ve.id))!==void 0;return{intro:V,modules:ie,handouts:xe}},yt=()=>{st().then(Ce)},[tt,De]=H.useState(void 0),ne=()=>{rl("disclaimer").then(De)},pe=V=>{(async()=>{const ie=await fn(V);ie!==void 0&&kd(ie)})()},W=V=>{(async()=>{const ie=await fn(lo(V));if((ie==null?void 0:ie.blob)!==void 0&&typeof URL.createObjectURL=="function"){const xe=URL.createObjectURL(ie.blob),Ve=document.createElement("a");Ve.href=xe,Ve.download=`${V}.pdf`,document.body.appendChild(Ve),Ve.click(),Ve.remove(),URL.revokeObjectURL(xe)}})()},de=()=>{yt(),ne(),p(),(async()=>{if(r!==null){const V=await Kl(r);y(V==null?void 0:V.company)}})()};return H.useEffect(()=>{yt(),ne(),p()},[]),ee.kind==="admin"?s.jsx(TN,{lang:N,onBack:()=>he({kind:"menu"}),onChanged:de,onLogout:I,userName:r??"",companyName:g}):r===null?s.jsx(Ej,{lang:N,logoUrl:f,onSignedIn:V=>{$(V)}}):n!==null?s.jsxs("div",{className:"shell",children:[s.jsx("main",{className:"shell-main",children:s.jsx("p",{className:"msg-error",role:"alert",children:n})}),s.jsx("footer",{className:"shell-footer",children:s.jsx("span",{children:x.localFirst.zh})})]}):e===null?s.jsx("div",{className:"shell",children:s.jsx("main",{className:"shell-main",children:s.jsx("p",{role:"status","aria-live":"polite",children:x.summary.computing.zh})})}):ee.kind==="wizard"?s.jsx(W4,{planId:e.id,initialProgress:e.tutorialProgress,initialSession:ee.target.session,initialUnit:ee.target.unitIndex,planInfo:{name:e.name,version:e.version,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle,updatedAt:e.updatedAt},companyName:g,userName:r??"",onSave:V=>{(async()=>{const ie=await X0(e.id,V!==void 0?{preparedByName:V.preparedByName,preparedByTitle:V.preparedByTitle,savedAt:new Date().toISOString()}:{savedAt:new Date().toISOString()});ie!==void 0&&t(ie),w(await va())})()},onSaveAs:V=>{(async()=>{const ie=await mj(e,V);w(await va()),t(ie)})()},onExit:()=>{(async()=>{await id();const V=await xc(e.id);V!==void 0&&t(V),w(await va()),he({kind:"menu"})})()},onJump:V=>{(async()=>{await id();const ie=await xc(e.id);ie!==void 0&&t(ie),he({kind:"wizard",target:V})})()},lang:N,onLangChange:M,onLogout:I},`${String(e.id)}:${String(ee.target.session)}:${String(ee.target.unitIndex)}`):ee.kind==="simulation"||ee.kind==="reporting"?ee.kind==="simulation"?s.jsx(nO,{values:e.values,lang:N,onBack:()=>he({kind:"menu"}),onLogout:I,companyName:g,userName:r??""}):s.jsx(rO,{plan:e,lang:N,section:ee.section,onBack:()=>he({kind:"menu"}),onLogout:I,companyName:g,userName:r??""}):s.jsx(gN,{progress:e.tutorialProgress,values:e.values,lang:N,onLangChange:M,companyName:g,userName:r??"",planOpened:z,isAdmin:l==="admin",logoUrl:f,onOpenItem:V=>he({kind:"wizard",target:V}),onOpenTool:V=>he({kind:V}),planInfo:{id:e.id,name:e.name,version:e.version,updatedAt:e.updatedAt,versionFamilyId:e.versionFamilyId,company:e.company,preparedByName:e.preparedByName,preparedByTitle:e.preparedByTitle},plansList:S.filter(V=>V.savedAt!==void 0&&(!V.owner||V.owner===r)).map(V=>({id:V.id,name:V.name,version:V.version,updatedAt:V.updatedAt,versionFamilyId:V.versionFamilyId,versionNote:V.versionNote,preparedByName:V.preparedByName})),onLogout:I,onSwitchPlan:V=>{(async()=>{const ie=await xc(V);ie!==void 0&&(t(ie),R(!0))})()},onNewPlan:V=>{(async()=>{const ie=r!==null?await Kl(r):void 0,xe=await ah(V.name,r??void 0,ie==null?void 0:ie.company,{version:V.version.trim()!==""?V.version.trim():"0.0",versionNote:V.usage,preparedByName:V.completedBy,saved:!0});w(await va()),t(xe),R(!0)})()},onDeletePlan:(V,ie)=>(async()=>{if(!await dx(r??"",ie))return!1;const Ve=(e==null?void 0:e.id)===V;await pj(V);const Pe=await va();if(w(Pe),Ve){const Pt=Pe.filter(ft=>ft.savedAt!==void 0&&(!ft.owner||ft.owner===r))[0]??await ah(v(x.brand,N),r??void 0,g!==void 0&&g!==""?g:void 0);t(Pt)}return!0})(),mediaHasVideo:re,onPlayVideo:pe,mediaHasHandout:re.handouts,onOpenHandout:W,onOpenAdmin:()=>he({kind:"admin"}),onOpenReport:V=>he({kind:"reporting",section:V}),disclaimer:tt})}typeof document<"u"&&IE(LE,document);const Ix=document.getElementById("root");if(Ix===null)throw new Error("main: #root is missing from index.html");$E.createRoot(Ix).render(s.jsx(H.StrictMode,{children:s.jsx(sO,{})}));
